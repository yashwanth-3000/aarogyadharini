// Build both interface languages from the same publication templates.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { seoTags } from './seo.mjs';
import { issueDate, localePrefix } from './home.mjs';

const phrases = {
  'అన్ని సంచికలు': 'All issues',
  'పత్రికకు వెళ్లండి': 'Skip to the magazine',
  'షేర్ చేయండి': 'Share issue',
  'పత్రిక రీడర్': 'Magazine reader',
  'పేజీ ఎంచుకోండి': 'Choose a page',
  'ముందు పేజీ': 'Previous page',
  'తరువాతి పేజీ': 'Next page',
  'పేజీ పెద్దగా చూడండి': 'Enlarge page',
  'సాధారణ పరిమాణం': 'Fit page',
  'చీకటి నేపథ్యం': 'Use dark background',
  'వెలుతురు నేపథ్యం': 'Use light background',
  'పూర్తి తెరలో చూడండి': 'Enter fullscreen',
  'పూర్తి తెర నుంచి బయటకు': 'Exit fullscreen',
  'పత్రిక పేజీ. బాణం కీలతో పేజీలు మార్చవచ్చు.': 'Magazine page. Use the arrow keys to turn pages.',
  'పేజీలు తిప్పడానికి JavaScript అవసరం.': 'Page controls need JavaScript.',
  'పూర్తి PDF తెరవండి': 'Open the full PDF',
  'ప్రతి పేజీ విడిగా లోడ్ అవుతుంది. డౌన్‌లోడ్ కోసం': 'Pages load one at a time. To download,',
  'అసలు PDF తెరవండి': 'open the original PDF',
  'పత్రికలోని వ్యాసాలు రచయితల అభిప్రాయాలు. వ్యక్తిగత వైద్య సలహా కోసం అర్హత కలిగిన వైద్యులను సంప్రదించండి.': 'The magazine articles express their authors’ views. Consult a qualified doctor for personal medical advice.',
  'పేజీ కనిపించలేదు': 'Page not found',
  'ఈ పేజీ': 'This page',
  'కనిపించలేదు.': 'could not be found.',
  'సంచికల జాబితాకు తిరిగి వెళ్లండి.': 'Return to the issue library.',
  'సంచికలకు తిరిగి వెళ్లండి': 'Back to issues',
  'సంపుటి': 'Volume',
  'పేజీలు': 'pages',
  'పేజీ': 'Page',
  'ఉచితం': 'Free',
  'పేజీ లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్ చూసి, మళ్లీ ప్రయత్నించండి లేదా PDF తెరవండి.': 'This page could not load. Check your connection and try again, or open the PDF.',
  'ఈ బ్రౌజర్‌లో పూర్తి తెర అందుబాటులో లేదు.': 'Fullscreen is unavailable in this browser.',
  'లింక్ కాపీ చేయబడింది.': 'Link copied.',
  'చిరునామా బార్‌లోని లింక్‌ను కాపీ చేసి పంపండి.': 'Copy the address-bar link to share this page.',
};

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const regexEscape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function addLanguages(site, issues, copy, renderHome) {
  const dictionary = { ...phrases, [site.title]: 'Aarogyadarshini', [site.author]: site.authorEnglish, [site.description]: 'Aarogyadarshini Telugu health fortnightly. Read free issues and download original PDFs.' };
  for (const value of Object.values(copy)) dictionary[value.te]=value.en;
  for (const issue of issues) {
    for (const key of ['title', 'description', 'tag']) {
      if (!issue[`${key}English`]) throw new Error(`Missing ${key}English: ${issue.slug}`);
      dictionary[issue[key]] = issue[`${key}English`];
    }
    dictionary[issueDate(issue,'te')] = issueDate(issue,'en');
  }
  const encoded = Object.fromEntries(Object.entries(dictionary).flatMap(([key,value])=>[[key,escape(value)],[escape(key),escape(value)]]));
  const matcher = new RegExp(Object.keys(encoded).sort((a,b)=>b.length-a.length).map(regexEscape).join('|'), 'g');
  const translate = html => html.replace(matcher, match => encoded[match]);
  const pages = ['/', ...issues.map(issue=>`/issues/${issue.slug}/`), '/404.html'];
  const originals = await Promise.all(pages.map(path=>path==='/' ? null : readFile(`dist${path.endsWith('/')?path+'index.html':path}`,'utf8')));
  const script=await readFile('public/assets/app.js','utf8');
  const clientKeys=[...new Set([...script.matchAll(/\bt\('([^']*)'\)/g)].map(match=>match[1]))];
  const clientCopy=Object.fromEntries(clientKeys.map(key=>[key,dictionary[key] || key]));

  for (const locale of ['te','en']) {
    const prefix = localePrefix(locale);
    for (let i=0; i<pages.length; i++) {
      const path = pages[i];
      let html = path === '/' ? renderHome(locale) : locale === 'en' ? translate(originals[i]) : originals[i];
      html = html.replace('<html lang="te">',`<html lang="${locale}">`);
      // Localize page navigation; PDF files and images remain shared and untouched.
      html = html.replace(/href="(\/[^"#?]*)([^\"]*)"/g, (match,target,suffix) => {
        if (target === '/' || /^\/issues\/\d{4}-\d{2}-\d{2}\/$/.test(target)) return `href="${prefix}${target}${suffix}"`;
        return match;
      });
      const pagePath = path === '/404.html' ? '/' : path;
      const englishPath = localePrefix('en') + pagePath;
      const teluguPath = localePrefix('te') + pagePath;
      const switcher = `<div class="language-switch" role="group" aria-label="${locale==='en'?'Website language':'వెబ్‌సైట్ భాష'}"><a href="${englishPath}" lang="en" hreflang="en" data-language-link ${locale==='en'?'aria-current="page"':''}>EN</a><span aria-hidden="true">|</span><a href="${teluguPath}" lang="te" hreflang="te" data-language-link ${locale==='te'?'aria-current="page"':''}>తెలుగు</a></div>`;
      html = html.includes('<!-- language-switch -->')
        ? html.replace('<!-- language-switch -->',switcher)
        : html.replace('</header>',switcher+'</header>');
      if(path.startsWith('/issues/')) {
        html=html.replace('</body>',`<script type="application/json" id="language-copy">${JSON.stringify(locale==='en'?clientCopy:{}).replace(/</g,'\\u003c')}</script></body>`);
      }
      if(path==='/404.html') html=html.replace(/<link rel="canonical"[^>]*>/,'');
      if(site.url && path!=='/404.html') {
        html=html.replace(/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${escape(site.url+prefix+pagePath)}"><link rel="alternate" hreflang="en" href="${escape(site.url+englishPath)}"><link rel="alternate" hreflang="te" href="${escape(site.url+teluguPath)}">`);
      }
      html=html.replace('</head>',seoTags(site,issues,copy,locale,path)+'</head>');
      const output=`dist${prefix}${path.endsWith('/')?path+'index.html':path}`;
      await mkdir(output.slice(0,output.lastIndexOf('/')),{recursive:true});
      await writeFile(output,html);
      if(locale==='en'){
        const legacy=`dist/en${path.endsWith('/')?path+'index.html':path}`;
        await mkdir(legacy.slice(0,legacy.lastIndexOf('/')),{recursive:true});
        await writeFile(legacy,html);
      }
    }

  }
  if(site.url) await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['en','te'].map(localePrefix).flatMap(prefix=>pages.filter(path=>path!=='/404.html').map(path=>`<url><loc>${escape(site.url+prefix+path)}</loc></url>`)).join('')}</urlset>`);
}
