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
  let toastTimer;
  function toast(message) {const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500);}
  $('#issue-sort')?.addEventListener('change',event=>{
    const direction=event.target.value==='oldest'?1:-1;
    $$('[data-issue]').sort((a,b)=>direction*a.dataset.date.localeCompare(b.dataset.date)).forEach(card=>$('.book-grid').append(card));
  });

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
