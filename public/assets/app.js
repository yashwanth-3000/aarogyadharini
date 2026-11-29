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
  const storage = {
    get(key, fallback) {try {return JSON.parse(localStorage.getItem(`aarogya:${key}`)) ?? fallback;} catch {return fallback;}},
    set(key,value) {try {localStorage.setItem(`aarogya:${key}`,JSON.stringify(value));return true;} catch {return false;}}
  };
  let saved = storage.get('saved',[]);
  if(!Array.isArray(saved)) saved=[];
  let toastTimer;
  function toast(message) {const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500);}
  function syncSaved() {$$('[data-save]').forEach(button=>button.setAttribute('aria-pressed',String(saved.includes(button.dataset.save))));}
  syncSaved();
  $$('[data-save]').forEach(button=>button.addEventListener('click',()=>{
    const slug=button.dataset.save;
    const removing=saved.includes(slug);
    saved=removing?saved.filter(s=>s!==slug):[...saved,slug];
    const persisted=storage.set('saved',saved);
    syncSaved();
    filterIssues();
    toast(persisted?(removing?t('దాచుకున్న సంచికల నుంచి తొలగించబడింది.'):t('ఈ పరికరంలో దాచుకున్న సంచికలకు జోడించబడింది.')):t('ఈ సెషన్‌లో దాచబడింది. బ్రౌజర్ స్టోరేజ్ అందుబాటులో లేదు.'));
  }));
  let activeFilter='all';
  function filterIssues() {
    const cards=$$('[data-issue]');
    if(!cards.length)return;
    const query=($('#issue-search')?.value || '').trim().toLocaleLowerCase();
    let count=0;
    for(const card of cards) {
      const visible=card.dataset.search.includes(query)&&(activeFilter!=='saved'||saved.includes(card.dataset.issue));
      card.hidden=!visible;
      if(visible)count++;
    }
    $('#empty-state').hidden=count!==0;
    $('.next-issue').hidden=activeFilter!=='all'||!!query;
    $('#results-status').textContent=`${count} ${t('సంచికలు కనిపిస్తున్నాయి.')}`;
  }
  $$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.filter;
    $$('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
    filterIssues();
  }));
  $('#issue-search')?.addEventListener('input',filterIssues);
  $('#library-search')?.addEventListener('submit',event=>{
    event.preventDefault();
    filterIssues();
    $('#library').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    const heading=$('#library h2');
    heading.setAttribute('tabindex','-1');
    heading.focus({preventScroll:true});
  });
  $('#reset-filters')?.addEventListener('click',()=>{$('#issue-search').value='';$('[data-filter="all"]').click();$('#issue-search').focus();});
  $('#issue-sort')?.addEventListener('change',event=>{
    const direction=event.target.value==='oldest'?1:-1;
    $$('[data-issue]').sort((a,b)=>direction*a.dataset.date.localeCompare(b.dataset.date)).forEach(card=>$('.book-grid').insertBefore(card,$('.next-issue')));
  });
  filterIssues();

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
    storage.set(`page:${slug}`,current);
    if(writeHistory) {const url=new URL(location.href);url.searchParams.set('page',String(current));history.replaceState(null,'',url);}
    syncLanguageLinks();
    viewport.scrollLeft=0;
    if(scroll)shell.scrollIntoView({block:'start',behavior:'instant'});
  }
  const query=new URLSearchParams(location.search);
  const stored=Number(storage.get(`page:${slug}`,1));
  if(query.has('page')) showPage(Number(query.get('page')));
  else {
    showPage(stored,{writeHistory:false});
    if(current>1){$('#resume-note').hidden=false;$('#resume-note').textContent=`${t('మీరు ఆపిన పేజీ')} ${current} ${t('నుంచి కొనసాగిస్తున్నారు.')}`.trim();}
  }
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
  let dark=storage.get('reader-dark',false)===true;
  function syncTheme(){shell.classList.toggle('dark',dark);$('#reader-theme').setAttribute('aria-pressed',String(dark));$('#reader-theme').setAttribute('aria-label',dark?t('వెలుతురు నేపథ్యం'):t('చీకటి నేపథ్యం'));}
  syncTheme();
  $('#reader-theme').addEventListener('click',()=>{dark=!dark;storage.set('reader-dark',dark);syncTheme();});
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
