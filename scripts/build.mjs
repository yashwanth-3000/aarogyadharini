import { readFile, writeFile, mkdir, rm, cp, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { addLanguages } from './languages.mjs';
import { homePage } from './home.mjs';
const site=JSON.parse(await readFile('content/site.json','utf8'));
site.url=process.env.SITE_URL || site.url;
const issues=JSON.parse(await readFile('content/issues.json','utf8')).sort((a,b)=>b.published.localeCompare(a.published));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seen=new Set();
if(!issues.length) throw new Error('At least one issue is required.');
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
const mark='<svg class="brand-mark" aria-hidden="true" width="30" height="34" viewBox="0 0 30 34" fill="none"><path d="M3 5h9c4 0 6 3 6 6v19c-2-3-4-4-8-4H3V5Z" stroke="currentColor" stroke-width="2"/><path d="M18 11c1-4 4-6 9-6v21c-4 0-7 1-9 4" stroke="currentColor" stroke-width="2"/><path d="M8 10h4M8 14h5" stroke="currentColor" stroke-width="1.5"/></svg>';
const brand=`<a class="brand" href="/" aria-label="ఆరోగ్యదర్శిని హోమ్">${mark}<span>${esc(site.title)}<small>AAROGYADARSHINI</small></span></a>`;
const href=i=>`/issues/${i.slug}/`;
const original=i=>`/issues/${i.slug}/original.pdf`;
const meta=i=>`సంపుటి ${i.volume} <span aria-hidden="true">·</span> సంచిక ${String(i.issue).padStart(2,'0')} <span aria-hidden="true">·</span> ${i.pages} పేజీలు`;
const head=(title,description,path='/')=>`<!doctype html><html lang="te"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | ${esc(site.title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#fbf7f4">${!site.url?'<meta name="robots" content="noindex,nofollow">':`<link rel="canonical" href="${esc(site.url+path)}">`}<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website">${site.url?`<meta property="og:image" content="${esc(site.url+'/assets/latest-cover.webp')}">`:''}<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/style.css"><script src="/assets/app.js" defer></script></head>`;
const footer=`<footer class="footer wrap"><div>${brand}<p>తెలుగులో. ప్రతి పక్షం. అందరికీ.</p></div><div class="footer-links"><a href="/#library">సంచికలు</a><a href="/#about">మా గురించి</a><a href="/feed.xml">RSS ${arrow}</a></div><p class="footer-note">© ${new Date().getUTCFullYear()} ఆరోగ్యదర్శిని<br>డిజిటల్ సంచికలు పూర్తిగా ఉచితం.</p></footer>`;
const toast='<div class="toast" id="toast" role="status" aria-live="polite"></div>';
const image=(i,cls='',eager=false)=>`<img class="${cls}" src="${esc(i.cover)}" alt="ఆరోగ్యదర్శిని — ${esc(i.dateLabel)} ముఖచిత్రం" width="650" height="903" loading="${eager?'eager':'lazy'}" ${eager?'fetchpriority="high"':''}>`;
const card=(i,n)=>`<article class="issue-card" data-issue="${i.slug}" data-search="${esc(`${i.title} ${i.dateLabel} ${i.dateEnglish} ${i.volume} ${i.issue}`.toLowerCase())}" data-date="${i.published}"><div class="card-art"><a class="cover-link" href="${href(i)}">${image(i)}</a><button class="save-button" type="button" data-save="${i.slug}" aria-label="${esc(i.dateLabel)} సంచికను దాచుకోండి" aria-pressed="false"><svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" fill="none"><path d="M4 2h10v15l-5-3-5 3V2Z" stroke="currentColor" stroke-width="1.4"/></svg></button>${n===0?'<span class="new-badge">తాజా సంచిక</span>':''}</div><div class="book-meta"><span>${esc(i.tag)}</span><span>${i.pages} పేజీలు</span></div><h3><a href="${href(i)}">${esc(i.title)}</a></h3><p class="issue-date">${esc(i.dateLabel)}</p><div class="card-bottom"><a class="text-link" href="${href(i)}">చదవండి <span aria-hidden="true">→</span></a><a class="download-small" href="${original(i)}" download="aarogyadarshini-${i.slug}.pdf" aria-label="${esc(i.dateLabel)} PDF డౌన్‌లోడ్">PDF <span aria-hidden="true">↓</span></a></div></article>`;

await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
await writeFile('dist/index.html',homePage({head,site,latest,issues,brand,mark,arrow,href,image,esc,card,footer,toast}));

for(const issue of issues) {
  const path=href(issue);
  await mkdir(`dist${path}`,{recursive:true});
  await writeFile(`dist${path}index.html`,`${head(issue.title+' — '+issue.dateLabel,issue.description,path)}<body class="reader-page" data-reader="${issue.slug}" data-pages="${issue.pages}"><a class="skip" href="#reader">పత్రికకు వెళ్లండి</a><header class="reader-header wrap">${brand}<a class="text-link" href="/#library"><span aria-hidden="true">←</span> అన్ని సంచికలు</a></header><main><section class="reader-intro wrap"><div class="eyebrow">${esc(issue.dateLabel)} · ${issue.pages} పేజీలు · ఉచితం</div><h1>${esc(issue.title)}</h1><p>${meta(issue)}</p><div class="reader-intro-actions"><a class="text-link" href="${original(issue)}" download="aarogyadarshini-${issue.slug}.pdf">PDF డౌన్‌లోడ్ <span aria-hidden="true">↓</span><small>${issue.sizeMB} MB</small></a><button class="text-link" id="share-issue" type="button">షేర్ చేయండి ${arrow}</button><button class="text-link" type="button" data-save="${issue.slug}" aria-label="ఈ సంచికను దాచుకోండి" aria-pressed="false">దాచుకోండి <span aria-hidden="true">⌑</span></button></div></section><section id="reader" class="reader-shell" aria-label="పత్రిక రీడర్"><div class="reader-toolbar"><div class="wrap"><div class="page-navigation"><button type="button" id="previous-page" aria-label="ముందు పేజీ">←</button><label><span class="sr-only">పేజీ ఎంచుకోండి</span><select id="page-select">${Array.from({length:issue.pages},(_,i)=>`<option value="${i+1}">పేజీ ${i+1} / ${issue.pages}</option>`).join('')}</select></label><button type="button" id="next-page" aria-label="తరువాతి పేజీ">→</button></div><div class="reading-controls"><button type="button" id="zoom-toggle" aria-label="పేజీ పెద్దగా చూడండి" aria-pressed="false">Zoom +</button><button type="button" id="reader-theme" aria-label="చీకటి నేపథ్యం" aria-pressed="false"><span aria-hidden="true">◐</span></button><button type="button" id="fullscreen" aria-label="పూర్తి తెరలో చూడండి"><span aria-hidden="true">⛶</span></button></div></div></div><div class="page-status" id="page-status" role="status" aria-live="polite">పేజీ 1 / ${issue.pages}</div><p class="resume-note" id="resume-note" hidden></p><div class="page-viewport" id="page-viewport" tabindex="0" aria-label="పత్రిక పేజీ. బాణం కీలతో పేజీలు మార్చవచ్చు."><img id="magazine-page" src="/assets/reader-placeholder.svg" alt="${esc(issue.dateLabel)} — పేజీ 1" width="1545" height="2000" fetchpriority="high"></div><div class="reader-bottom-nav"><button type="button" data-prev>← ముందు పేజీ</button><span id="bottom-page-number">1 / ${issue.pages}</span><button type="button" data-next>తరువాతి పేజీ →</button></div><noscript><p class="wrap">పేజీలు తిప్పడానికి JavaScript అవసరం. <a href="${original(issue)}">పూర్తి PDF తెరవండి</a>.</p></noscript><div class="reader-help wrap"><p>ప్రతి పేజీ విడిగా లోడ్ అవుతుంది. డౌన్‌లోడ్ కోసం <a href="${original(issue)}">అసలు PDF తెరవండి</a>.</p><p>పత్రికలోని వ్యాసాలు రచయితల అభిప్రాయాలు. వ్యక్తిగత వైద్య సలహా కోసం అర్హత కలిగిన వైద్యులను సంప్రదించండి.</p></div></section></main>${footer}${toast}</body></html>`);
}
await writeFile('dist/404.html',`${head('పేజీ కనిపించలేదు','సంచికల జాబితాకు తిరిగి వెళ్లండి.')}<body><header class="header wrap">${brand}</header><main class="not-found wrap"><div class="eyebrow">PAGE 404</div><h1>ఈ పేజీ<br><em>కనిపించలేదు.</em></h1><a class="button primary" href="/">సంచికలకు తిరిగి వెళ్లండి ${arrow}</a></main>${footer}</body></html>`);
await writeFile('dist/robots.txt',site.url?`User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
await writeFile('dist/feed.xml',`<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel><title>${esc(site.title)}</title><link>${esc(site.url||'/')}</link><description>${esc(site.description)}</description><language>te</language>${issues.map(i=>`<item><title>${esc(i.title+' — '+i.dateLabel)}</title><link>${esc(site.url+href(i))}</link><guid isPermaLink="false">aarogyadarshini-${i.slug}</guid><description>${esc(i.description)}</description><pubDate>${new Date(i.published+'T00:00:00Z').toUTCString()}</pubDate></item>`).join('')}</channel></rss>`);
if(site.url) await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/',...issues.map(href)].map(p=>`<url><loc>${esc(site.url+p)}</loc></url>`).join('')}</urlset>`);
await writeFile('dist/_headers',`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\n/assets/*\n  Cache-Control: public, max-age=3600\n/issues/*\n  Cache-Control: public, max-age=3600\n`);
await addLanguages(site,issues);
const html=await readFile('dist/index.html');
console.log(`Built ${issues.length} real issues, ${issues.reduce((a,i)=>a+i.pages,0)} reader pages. Homepage HTML: ${(html.length/1024).toFixed(1)} KB raw / ${(gzipSync(html).length/1024).toFixed(1)} KB gzip. Zero runtime dependencies.`);
