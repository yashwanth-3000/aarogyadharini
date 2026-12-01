(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const languageCopy=JSON.parse($('#language-copy')?.textContent || '{}');
  const t=message=>languageCopy[message] ?? message;
  function syncLanguageLinks(){
    $$('[data-language-link]').forEach(link=>{const url=new URL(link.href);url.search=location.search;url.hash=location.hash;link.href=url.href;});
  }
  syncLanguageLinks();
  window.addEventListener('hashchange', syncLanguageLinks);

  const books = $('[data-books]');
  if (books) {
    const choices = [...books.querySelectorAll('.book-choice')];
    const frame = books.querySelector('.book-window');
    const strip = frame.querySelector('.book-strip');
    const previous = books.querySelector('[data-book-prev]');
    const next = books.querySelector('[data-book-next]');
    const title = books.querySelector('[data-book-title]');
    const date = books.querySelector('[data-book-date]');
    const view = books.querySelector('[data-book-view]');
    const download = books.querySelector('[data-book-download]');
    const size = books.querySelector('[data-book-size]');
    const count = books.querySelector('[data-book-count]');
    let selected = 0;

    function positionBooks() {
      const book = choices[selected];
      const centered = (frame.clientWidth - book.offsetWidth) / 2 - book.offsetLeft;
      const inset = parseFloat(getComputedStyle(frame).getPropertyValue('--shelf-inset'));
      let offset = centered;
      if (Number.isFinite(inset)) {
        const available = frame.clientWidth - strip.offsetWidth;
        offset = available >= 0 ? available / 2 : Math.max(available - inset, Math.min(inset, centered));
      }
      strip.style.transform = `translateX(${offset}px)`;
    }

    function selectBook(index) {
      const target = Math.max(0, Math.min(choices.length - 1, index));
      if (target === selected) return;
      const previousBook = choices[selected];
      previousBook.setAttribute('aria-pressed', 'false');
      previousBook.tabIndex = -1;
      selected = target;
      const book = choices[selected];
      book.setAttribute('aria-pressed', 'true');
      book.tabIndex = 0;
      title.textContent = book.dataset.title;
      title.href = book.dataset.bookReader;
      date.textContent = book.dataset.date;
      date.dateTime = book.dataset.published;
      view.href = download.href = book.dataset.pdf;
      download.download = `aarogyadarshini-${book.dataset.published}.pdf`;
      size.textContent = ` · ${book.dataset.size}`;
      count.textContent = `${selected + 1} / ${choices.length}`;
      previous.disabled = selected === 0;
      next.disabled = selected === choices.length - 1;
      positionBooks();
    }

    choices.forEach((book, index) => book.addEventListener('click', () => selectBook(index)));
    previous.addEventListener('click', () => selectBook(selected - 1));
    next.addEventListener('click', () => selectBook(selected + 1));
    books.addEventListener('keydown', event => {
      const targets = {ArrowLeft: selected - 1, ArrowRight: selected + 1, Home: 0, End: choices.length - 1};
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      selectBook(targets[event.key]);
      choices[selected].focus({preventScroll: true});
    });
    let swipeStart;
    frame.addEventListener('touchstart', event => {
      swipeStart = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive: true});
    frame.addEventListener('touchend', event => {
      const start = swipeStart;
      swipeStart = null;
      if (!start || event.touches.length) return;
      const {clientX, clientY} = event.changedTouches[0];
      const dx = clientX - start.clientX;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(clientY - start.clientY)) {
        selectBook(selected + (dx < 0 ? 1 : -1));
      }
    }, {passive: true});
    frame.addEventListener('touchcancel', () => { swipeStart = null; });
    positionBooks();
    new ResizeObserver(positionBooks).observe(frame);
  }

  let toastTimer;
  function toast(message) {const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500);}

  const reader=$('[data-reader]');
  if(!reader)return;
  const slug=reader.dataset.reader;
  const total=Number(reader.dataset.pages);
  const shell=$('.reader-shell');
  const viewport=$('#page-viewport');
  const img=$('#magazine-page');
  const originalAlt=img.alt.split(' — ')[0];
  let current=1;
  let zoomed=false;
  const clamp=p=>Math.max(1,Math.min(total,Number.isFinite(p)?Math.round(p):1));
  function showPage(page,{scroll=false,writeHistory=true}={}) {
    current=clamp(Number(page));
    const src=`/issues/${slug}/pages/${current}.webp`;
    if(img.getAttribute('src')!==src) {
      viewport.classList.add('loading');
      img.onload=()=>viewport.classList.remove('loading');
      img.onerror=()=>{viewport.classList.remove('loading');toast(t('పేజీ లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్ చూసి, మళ్లీ ప్రయత్నించండి లేదా PDF తెరవండి.'));};
      img.src=src;
    }
    img.alt=`${originalAlt} — ${t('పేజీ')} ${current}`;
    $('#page-select').value=String(current);
    $('#page-status').textContent=`${t('పేజీ')} ${current} / ${total}`;
    $('#bottom-page-number').textContent=`${current} / ${total}`;
    $('#previous-page').disabled=current===1;
    $('#next-page').disabled=current===total;
    $('[data-prev]').disabled=current===1;
    $('[data-next]').disabled=current===total;
    if(writeHistory) {const url=new URL(location.href);url.searchParams.set('page',String(current));history.replaceState(null,'',url);}
    syncLanguageLinks();
    viewport.scrollLeft=0;
    if(scroll)shell.scrollIntoView({block:'start',behavior:'instant'});
  }
  const query=new URLSearchParams(location.search);
  showPage(query.has('page')?Number(query.get('page')):1,{writeHistory:query.has('page')});
  $('#page-select').addEventListener('change',e=>showPage(Number(e.target.value),{scroll:true}));
  $('#previous-page').addEventListener('click',()=>showPage(current-1,{scroll:true}));
  $('#next-page').addEventListener('click',()=>showPage(current+1,{scroll:true}));
  $('[data-prev]').addEventListener('click',()=>showPage(current-1,{scroll:true}));
  $('[data-next]').addEventListener('click',()=>showPage(current+1,{scroll:true}));
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||['INPUT','SELECT','TEXTAREA','BUTTON'].includes(event.target.tagName)||zoomed)return;
    if(event.key==='ArrowRight'){event.preventDefault();showPage(current+1,{scroll:true});}
    if(event.key==='ArrowLeft'){event.preventDefault();showPage(current-1,{scroll:true});}
  });
  $('#zoom-toggle').addEventListener('click',()=>{
    zoomed=!zoomed;
    viewport.classList.toggle('zoomed',zoomed);
    $('#zoom-toggle').setAttribute('aria-pressed',String(zoomed));
    $('#zoom-toggle').setAttribute('aria-label',zoomed?t('సాధారణ పరిమాణం'):t('పేజీ పెద్దగా చూడండి'));
    $('#zoom-toggle').textContent=zoomed?'Fit page':'Zoom +';
  });
  let dark=false;
  function syncTheme(){shell.classList.toggle('dark',dark);$('#reader-theme').setAttribute('aria-pressed',String(dark));$('#reader-theme').setAttribute('aria-label',dark?t('వెలుతురు నేపథ్యం'):t('చీకటి నేపథ్యం'));}
  syncTheme();
  $('#reader-theme').addEventListener('click',()=>{dark=!dark;syncTheme();});
  if(!document.fullscreenEnabled)$('#fullscreen').hidden=true;
  $('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await shell.requestFullscreen();}catch{toast(t('ఈ బ్రౌజర్‌లో పూర్తి తెర అందుబాటులో లేదు.'));}});
  document.addEventListener('fullscreenchange',()=>$('#fullscreen').setAttribute('aria-label',document.fullscreenElement?t('పూర్తి తెర నుంచి బయటకు'):t('పూర్తి తెరలో చూడండి')));
  $('#share-issue').addEventListener('click',async()=>{
    const url=new URL(location.href);url.hash='';url.searchParams.set('page',String(current));
    try {
      if(navigator.share)await navigator.share({title:document.title,url:url.href});
      else if(navigator.clipboard){await navigator.clipboard.writeText(url.href);toast(t('లింక్ కాపీ చేయబడింది.'));}
      else toast(t('చిరునామా బార్‌లోని లింక్‌ను కాపీ చేసి పంపండి.'));
    }catch(error){if(error.name!=='AbortError')toast(t('చిరునామా బార్‌లోని లింక్‌ను కాపీ చేసి పంపండి.'));}
  });
})();
