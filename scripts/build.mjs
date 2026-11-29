import { readFile, writeFile, mkdir, rm, cp, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { addLanguages } from './languages.mjs';
import { homePage } from './home.mjs';
import { archiveWindow, activeIssues } from './archive.mjs';
const site=JSON.parse(await readFile('content/site.json','utf8'));
site.url=process.env.SITE_URL || site.url;
const copy=JSON.parse(await readFile('content/copy.json','utf8'));
const catalogue=JSON.parse(await readFile('content/issues.json','utf8'));
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const window=archiveWindow(process.env.BUILD_DATE || today,site.retentionMonths || 6);
const issues=activeIssues(catalogue,window);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seen=new Set();
if(site.url && !/^https:\/\/[^/]+$/.test(site.url)) throw new Error('Set site.url to an HTTPS origin without trailing slash.');
for(const issue of issues) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(issue.slug)||seen.has(issue.slug)) throw new Error('Invalid or duplicate issue slug');
  seen.add(issue.slug);
  for(const key of ['title','dateLabel','dateEnglish','published','description','tag']) if(!issue[key]) throw new Error(`Missing ${key}: ${issue.slug}`);
  if(!Number.isInteger(issue.pages)||issue.pages<1) throw new Error('Invalid page count');
  if(!/^\/(assets|issues)\/[a-zA-Z0-9/_.-]+$/.test(issue.cover)) throw new Error('Invalid cover path');
  await stat(`public${issue.cover}`);
  const pdf=await stat(`public/issues/${issue.slug}/original.pdf`);
  if(pdf.size>25*1024*1024) throw new Error('PDF exceeds Cloudflare Pages 25 MiB asset limit; use object storage.');
  issue.sizeMB=(pdf.size/1024/1024).toFixed(1);
  for(let i=1;i<=issue.pages;i++) await stat(`public/issues/${issue.slug}/pages/${i}.webp`);
  for(const topic of issue.topics) if(!Number.isInteger(topic.page)||topic.page<1||topic.page>issue.pages) throw new Error('Invalid contents page');
}
const latest=issues[0];
const arrow='<span aria-hidden="true">↗</span>';
const downloadIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const pdfIcon='<svg width="22" height="25" viewBox="0 0 24 28" fill="none" aria-hidden="true"><path d="M4 1h10l6 6v20H4V1Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 1v7h6M8 14h8M8 18h8M8 22h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const mark='<img class="brand-mark" src="/assets/logo.svg" alt="" width="43" height="50">';
const brand=`<a class="brand" href="/" aria-label="ఆరోగ్యదర్శిని హోమ్">${mark}<span>${esc(site.title)}<small>AAROGYADARSHINI</small></span></a>`;
const href=i=>`/issues/${i.slug}/`;
const original=i=>`/issues/${i.slug}/original.pdf`;
const meta=i=>`సంపుటి ${i.volume} <span aria-hidden="true">·</span> సంచిక ${String(i.issue).padStart(2,'0')} <span aria-hidden="true">·</span> ${i.pages} పేజీలు`;
const socialImage=path=>issues.find(issue=>href(issue)===path)?.cover || latest?.cover || '/assets/logo.svg';
const head=(title,description,path='/')=>`<!doctype html><html lang="te"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}${path==='/'?'':' | '+esc(site.title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#fbf7f4">${!site.url || path==='/404.html'?'<meta name="robots" content="noindex,nofollow">':`<link rel="canonical" href="${esc(site.url+path)}">`}<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website">${site.url?`<meta property="og:image" content="${esc(site.url+socialImage(path))}">`:''}<link rel="icon" type="image/svg+xml" href="/assets/logo.svg"><link rel="stylesheet" href="/assets/style.css"><script src="/assets/app.js" defer></script></head>`;
const footer=`<footer class="footer wrap"><div>${brand}<p>తెలుగులో. ప్రతి పక్షం. అందరికీ.</p></div><div class="footer-links"><a href="/#library">సంచికలు</a><a href="/#about">మా గురించి</a><a href="/#youtube">యూట్యూబ్</a><a href="/#questions">ప్రశ్నలు</a></div><p class="footer-note">© ${new Date().getUTCFullYear()} ఆరోగ్యదర్శిని<br>డిజిటల్ సంచికలు పూర్తిగా ఉచితం.</p></footer>`;
const toast='<div class="toast" id="toast" role="status" aria-live="polite"></div>';
const image=(i,cls='',eager=false)=>`<img class="${cls}" src="${esc(i.cover)}" alt="ఆరోగ్యదర్శిని — ${esc(i.dateLabel)} ముఖచిత్రం" width="650" height="903" loading="${eager?'eager':'lazy'}" ${eager?'fetchpriority="high"':''}>`;
const card=(i,n)=>`<article class="issue-card" data-issue="${i.slug}" data-date="${i.published}" aria-labelledby="issue-${i.slug}"><a class="cover-link" href="${original(i)}" target="_blank" rel="noopener" aria-label="${esc(i.dateLabel)} — ${copy.viewPdf.te}">${image(i)}</a><div class="issue-details"><div class="issue-topline">${n===0?'<span class="new-badge">తాజా సంచిక</span>':`<span class="edition-label">సంపుటి ${i.volume} · సంచిక ${i.issue}</span>`}</div><h3 id="issue-${i.slug}"><a href="${original(i)}" target="_blank" rel="noopener">${esc(i.title)}</a></h3><time class="issue-date" datetime="${i.published}">${esc(i.dateLabel)}</time></div><p class="issue-format"><span>${i.pages} పేజీలు</span><span>${i.sizeMB} MB</span></p><div class="card-bottom"><a class="button primary pdf-view" href="${original(i)}" target="_blank" rel="noopener" aria-label="${copy.viewPdf.te}: ${esc(i.title)} (${copy.opensNewTab.te})">${pdfIcon}${copy.viewPdf.te}</a><a class="button pdf-download" href="${original(i)}" download="aarogyadarshini-${i.slug}.pdf" aria-label="${copy.downloadPdf.te}: ${esc(i.title)}">${downloadIcon}${copy.downloadPdf.te}</a></div></article>`;

await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('public/assets','dist/assets',{recursive:true});
for(const issue of issues) await cp(`public/issues/${issue.slug}`,`dist/issues/${issue.slug}`,{recursive:true});
await writeFile('dist/library.json',JSON.stringify({...window,issues:issues.map(i=>({slug:i.slug,published:i.published}))},null,2));
await writeFile('dist/index.html',homePage({head,site,issues,brand,href,original,image,esc,card,footer,toast,copy,downloadIcon,pdfIcon}));

for(const issue of issues) {
  const path=href(issue);
  await mkdir(`dist${path}`,{recursive:true});
  await writeFile(`dist${path}index.html`,`${head(issue.title+' — '+issue.dateLabel,issue.description,path)}<body class="reader-page" data-reader="${issue.slug}" data-pages="${issue.pages}"><a class="skip" href="#reader">పత్రికకు వెళ్లండి</a><header class="reader-header wrap">${brand}<a class="text-link" href="/#library"><span aria-hidden="true">←</span> అన్ని సంచికలు</a></header><main><section class="reader-intro wrap"><div class="eyebrow">${esc(issue.dateLabel)} · ${issue.pages} పేజీలు · ఉచితం</div><h1>${esc(issue.title)}</h1><p>${meta(issue)}</p><div class="reader-intro-actions"><a class="text-link" href="${original(issue)}" download="aarogyadarshini-${issue.slug}.pdf">${copy.downloadPdf.te} ${downloadIcon}<small>${issue.sizeMB} MB</small></a><button class="text-link" id="share-issue" type="button">షేర్ చేయండి ${arrow}</button></div></section><section id="reader" class="reader-shell" aria-label="పత్రిక రీడర్"><div class="reader-toolbar"><div class="wrap"><div class="page-navigation"><button type="button" id="previous-page" aria-label="ముందు పేజీ">←</button><label><span class="sr-only">పేజీ ఎంచుకోండి</span><select id="page-select">${Array.from({length:issue.pages},(_,i)=>`<option value="${i+1}">పేజీ ${i+1} / ${issue.pages}</option>`).join('')}</select></label><button type="button" id="next-page" aria-label="తరువాతి పేజీ">→</button></div><div class="reading-controls"><button type="button" id="zoom-toggle" aria-label="పేజీ పెద్దగా చూడండి" aria-pressed="false">Zoom +</button><button type="button" id="reader-theme" aria-label="చీకటి నేపథ్యం" aria-pressed="false"><span aria-hidden="true">◐</span></button><button type="button" id="fullscreen" aria-label="పూర్తి తెరలో చూడండి"><span aria-hidden="true">⛶</span></button></div></div></div><div class="page-status" id="page-status" role="status" aria-live="polite">పేజీ 1 / ${issue.pages}</div><div class="page-viewport" id="page-viewport" tabindex="0" aria-label="పత్రిక పేజీ. బాణం కీలతో పేజీలు మార్చవచ్చు."><img id="magazine-page" src="/assets/reader-placeholder.svg" alt="${esc(issue.dateLabel)} — పేజీ 1" width="1545" height="2000" fetchpriority="high"></div><div class="reader-bottom-nav"><button type="button" data-prev>← ముందు పేజీ</button><span id="bottom-page-number">1 / ${issue.pages}</span><button type="button" data-next>తరువాతి పేజీ →</button></div><noscript><p class="wrap">పేజీలు తిప్పడానికి JavaScript అవసరం. <a href="${original(issue)}">పూర్తి PDF తెరవండి</a>.</p></noscript><div class="reader-help wrap"><p>ప్రతి పేజీ విడిగా లోడ్ అవుతుంది. డౌన్‌లోడ్ కోసం <a href="${original(issue)}">అసలు PDF తెరవండి</a>.</p><p>పత్రికలోని వ్యాసాలు రచయితల అభిప్రాయాలు. వ్యక్తిగత వైద్య సలహా కోసం అర్హత కలిగిన వైద్యులను సంప్రదించండి.</p></div></section></main>${footer}${toast}</body></html>`);
}
await writeFile('dist/404.html',`${head('పేజీ కనిపించలేదు','సంచికల జాబితాకు తిరిగి వెళ్లండి.','/404.html')}<body><header class="header wrap">${brand}</header><main class="not-found wrap"><div class="eyebrow">PAGE 404</div><h1>ఈ పేజీ<br><em>కనిపించలేదు.</em></h1><a class="button primary" href="/">సంచికలకు తిరిగి వెళ్లండి ${arrow}</a></main>${footer}</body></html>`);
await writeFile('dist/robots.txt',site.url?`User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
await writeFile('dist/_headers',`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\n/assets/*\n  Cache-Control: public, max-age=3600\n/issues/*\n  Cache-Control: public, max-age=3600\n`);
await addLanguages(site,issues,copy);
const html=await readFile('dist/index.html');
console.log(`Public window ${window.cutoff} to ${window.asOf}. Built ${issues.length} real issues, ${issues.reduce((a,i)=>a+i.pages,0)} reader pages. Homepage HTML: ${(html.length/1024).toFixed(1)} KB raw / ${(gzipSync(html).length/1024).toFixed(1)} KB gzip. Zero runtime dependencies.`);
