// Build both interface languages from the same publication templates.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { seoTags } from './seo.mjs';

const phrases = {
  'మీ ఆరోగ్య నేస్తం.': 'Your health companion.',
  'మీ ': 'Your ',
  'ఆరోగ్య నేస్తం.': 'health companion.',
  'ప్రతి పక్షం మీ కోసం.': 'Every fifteen days.',
  'ఆరోగ్యం, జీవనశైలి, సమాజం గురించి మన తెలుగులో.': 'Health, wellbeing and everyday life, in Telugu.',
  'ప్రతి సంచిక ఉచితం. నమోదు అవసరం లేదు.': 'Every issue is free. No sign-up needed.',
  'తాజా సంచికలు, ముఖ్యమైన వ్యాసాలు': 'Recent issues and featured articles',
  'ఉచిత తెలుగు ఆరోగ్య పక్షపత్రిక': 'The free Telugu health fortnightly',
  'ప్రతి పక్షం.': 'A fresh read.',
  'ఒక కొత్త పఠనం.': 'Every fifteen days.',
  'ఆరోగ్యం, జీవనశైలి, సమాజం గురించి మన తెలుగులో. ప్రతి సంచికను ఉచితంగా చదవండి, దాచుకోండి.': 'Explore health, wellbeing and everyday life in Telugu. Every issue is yours to read and keep, completely free.',
  'అందరికీ ఉచితం. నమోదు అవసరం లేదు.': 'Free for everyone. No sign-up needed.',
  'బుక్‌మార్క్ గుర్తుతో మీకు నచ్చిన సంచికలను ఇక్కడ దాచుకోండి.': 'Use the bookmark on an issue to save it here for later.',
  'అన్ని సంచికలు పైన ఉన్నాయి. బుక్‌మార్క్‌లకు JavaScript అవసరం.': 'All issues are shown above. Bookmarks need JavaScript.',
  'తెలుగు ఆరోగ్య పక్షపత్రిక': 'Your Telugu health fortnightly',
  'మీ ఆరోగ్య గ్రంథాలయం.': 'Your health library.',
  'ఎప్పుడూ మీకోసం.': 'Always open.',
  'ఆరోగ్యం, జీవనశైలి, సమాజం గురించి చదవండి.': 'Good reading on health, wellbeing and everyday life.',
  'ప్రతి 15 రోజులకు కొత్త సంచిక. అందరికీ ఉచితం.': 'A new issue every 15 days. Free for everyone.',
  'నమోదు అవసరం లేదు. చదవండి, డౌన్‌లోడ్ చేసుకోండి.': 'No sign-up. Just read, or download a copy.',
  'చదవడానికి కొత్తవి': 'Fresh from the press',
  'మంచి పఠనం.': 'Good reading.',
  'మరో కొత్త సంచికతో మళ్లీ కలుద్దాం. అప్పటివరకు మీకు నచ్చిన సంచికను చదవండి.': 'A new issue is on its way. Until then, settle into one from the collection.',
  'చదువుతూ ఉండండి.': 'Keep reading.',
  'తెలుసుకుంటూ ఉండండి.': 'Keep learning.',
  'సంపాదకుల సందేశం': 'A note from the editor',
  'సంవత్సరాల పత్రికా ప్రయాణం': 'years of Aarogyadarshini',
  'మీకు ఆసక్తి ఉన్న అంశంతో మొదలుపెట్టండి.': 'Start with something you’re curious about.',
  'పూర్తి సంచిక చదవండి': 'Read the full issue',
  'మా పేజీల వెనుక': 'Behind the pages,',
  'ఎన్నో జ్ఞాపకాలు.': 'a world of memories.',

  'ఆరోగ్యం కోసం. అందరి కోసం.': 'For your health. For everyone.',
  'ఆరోగ్యం కోసం.': 'For your health.',
  'అందరి కోసం.': 'For everyone.',
  'ఆరోగ్యదర్శిని హోమ్': 'Aarogyadarshini home',
  'తెలుగులో. ప్రతి పక్షం. అందరికీ.': 'In Telugu. Every fortnight. For everyone.',
  'డిజిటల్ సంచికలు పూర్తిగా ఉచితం.': 'Digital editions are completely free.',
  'విషయానికి వెళ్లండి': 'Skip to content',
  'ప్రధాన నావిగేషన్': 'Main navigation',
  'మా ప్రయాణం': 'Our journey',
  'మా గురించి': 'About',
  'తాజా సంచిక చదవండి': 'Read the latest issue',
  'చదవండి': 'Read issue',
  'తాజా సంచిక': 'Latest issue',
  'ఆరోగ్యం, జీవనశైలి, సమాజం — మన తెలుగులో.': 'Health, lifestyle and society — in Telugu.',
  'ప్రతి పక్షం ఒక కొత్త సంచిక. ఇప్పుడు పూర్తిగా ఉచితం.': 'A new issue every 15 days. Now completely free.',
  'ఉచితంగా చదవండి': 'Read for free',
  'నమోదు అవసరం లేదు': 'No sign-up needed',
  'ప్రతి 15 రోజులకు కొత్త సంచిక': 'A new issue every 15 days',
  'మీకు నచ్చిన వేళ చదవండి': 'Read at your own pace',
  'అందరికీ ఉచిత డిజిటల్ పఠనం': 'Free digital editions for everyone',
  'మన పత్రిక.': 'Our magazine.',
  'మన భాషలో.': 'In our language.',
  'కొత్త సంచిక నుంచి పాత జ్ఞాపకాల వరకు.': 'From the latest issue to earlier editions.',
  'మీకు నచ్చిన సంచికను ఎంచుకోండి.': 'Choose an issue and start reading.',
  'సంచికలను వడపోయండి': 'Filter issues',
  'అన్ని సంచికలు చూడండి': 'Show all issues',
  'అన్ని సంచికలు': 'All issues',
  'దాచుకున్నవి': 'Saved',
  'సంచికల క్రమం': 'Sort issues',
  'కొత్తవి ముందు': 'Newest first',
  'పాతవి ముందు': 'Oldest first',
  'మళ్లీ కలుద్దాం.': 'See you again.',
  'మరో సంచికతో.': 'With a new issue.',
  'ప్రతి పక్షం కొత్త విషయాలతో': 'Fresh reading every fortnight',
  'మీ ముందుకు ఆరోగ్యదర్శిని.': 'from Aarogyadarshini.',
  'RSS ద్వారా అనుసరించండి': 'Follow the RSS feed',
  'ఇక్కడ ఇంకా సంచికలు లేవు.': 'No issues on this shelf yet.',
  'ఈ సంచికలో': 'Inside this issue',
  'ముఖ్యమైన వ్యాసాలను': 'Open featured articles',
  'నేరుగా తెరవండి.': 'at their printed page.',
  'అక్షరాల వెనుక': 'Behind the words.',
  'ఆరోగ్య సంకల్పం.': 'A purpose in health.',
  'ఆరోగ్య, సామాజిక విషయాలను తెలుగు పాఠకులకు చేరువ చేసే పక్షపత్రిక — ఆరోగ్యదర్శిని.': 'Aarogyadarshini is a fortnightly magazine bringing health and social stories to Telugu readers.',
  'సంపాదకులు & ప్రచురణకర్త': 'Editor & publisher',
  'ప్రతి సంచికను ఇప్పుడు ఆన్‌లైన్‌లో ఉచితంగా చదవవచ్చు. మీకు నచ్చిన సంచికను డౌన్‌లోడ్ చేసుకుని, మీకు వీలైనప్పుడు చదవండి.': 'Every digital issue is now free to read online. Download a copy and return to it whenever you like.',
  'సంచికలను చూడండి': 'Explore the issues',
  'ఒక పత్రిక.': 'One magazine.',
  'వార్షికోత్సవ సంచికల ఆవిష్కరణలు, పాఠకులు, మిత్రులతో ఆరోగ్యదర్శిని ప్రయాణం — 2015 నుంచి 2026 వరకు.': 'Anniversary launches, readers and friends: a look back at Aarogyadarshini from 2015 to 2026.',
  'పూర్తి చిత్రాన్ని చూడండి': 'View the full photograph',
  '2015–2026 ఆరోగ్యదర్శిని వార్షికోత్సవాల చిత్రం తెరవండి': 'Open the 2015–2026 anniversary photographs',
  '2015 నుంచి 2026 వరకు ఆరోగ్యదర్శిని వార్షికోత్సవ సంచికల ఆవిష్కరణల ఛాయాచిత్రాలు': 'Photographs of Aarogyadarshini anniversary issue launches, 2015–2026',
  '12వ వార్షికోత్సవ సందర్భంగా ఆరోగ్యదర్శిని సంపాదకులు డా. పావుశెట్టి శ్రీధర్ సందేశం': 'An anniversary message from editor Dr. Pavushetty Sreedhar',
  'మీ సమయం.': 'Your time.',
  'మన ఆరోగ్యదర్శిని.': 'Your Aarogyadarshini.',
  'చదవడం ప్రారంభించండి': 'Start reading',
  'పత్రికకు వెళ్లండి': 'Skip to the magazine',
  'PDF డౌన్‌లోడ్': 'Download PDF',
  'షేర్ చేయండి': 'Share issue',
  'ఈ సంచికను దాచుకోండి': 'Save this issue',
  'సంచికను దాచుకోండి': 'Save issue',
  'దాచుకోండి': 'Save',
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
  'ప్రతి పేజీ విడిగా లోడ్ అవుతుంది. డౌన్‌లోడ్ కోసం': 'Pages load individually. To download a copy,',
  'అసలు PDF తెరవండి': 'open the original PDF',
  'పత్రికలోని వ్యాసాలు రచయితల అభిప్రాయాలు. వ్యక్తిగత వైద్య సలహా కోసం అర్హత కలిగిన వైద్యులను సంప్రదించండి.': 'Articles reflect their authors’ views. Consult a qualified clinician for personal medical advice.',
  'పేజీ కనిపించలేదు': 'Page not found',
  'సంచికల జాబితాకు తిరిగి వెళ్లండి.': 'Return to the issue library.',
  'ఈ పేజీ': 'This page',
  'కనిపించలేదు.': 'is missing.',
  'సంచికలకు తిరిగి వెళ్లండి': 'Back to the issues',
  'సంపుటి': 'Volume',
  'సంచికలు': 'Issues',
  'సంచిక': 'Issue',
  'పేజీలు': 'pages',
  'పేజీ': 'Page',
  'ముఖచిత్రం': 'cover',
  'ఉచితం': 'Free',
  'దాచుకున్న సంచికల నుంచి తొలగించబడింది.': 'Issue removed from saved.',
  'ఈ పరికరంలో దాచుకున్న సంచికలకు జోడించబడింది.': 'Issue saved on this device.',
  'ఈ సెషన్‌లో దాచబడింది. బ్రౌజర్ స్టోరేజ్ అందుబాటులో లేదు.': 'Saved for this visit. Browser storage is unavailable.',
  'సంచికలు కనిపిస్తున్నాయి.': 'issues shown.',
  'పేజీ లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్ చూసి, మళ్లీ ప్రయత్నించండి లేదా PDF తెరవండి.': 'This page could not load. Check your connection and try again, or open the PDF.',
  'మీరు ఆపిన పేజీ': 'Resuming from page',
  'నుంచి కొనసాగిస్తున్నారు.': '',
  'ఈ బ్రౌజర్‌లో పూర్తి తెర అందుబాటులో లేదు.': 'Fullscreen is unavailable in this browser.',
  'లింక్ కాపీ చేయబడింది.': 'Link copied.',
  'చిరునామా బార్‌లోని లింక్‌ను కాపీ చేసి పంపండి.': 'Copy the address-bar link to share this page.',
};

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const regexEscape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function addLanguages(site, issues, copy) {
  const dictionary = { ...phrases, [site.title]: 'Aarogyadarshini', [site.author]: site.authorEnglish, [site.description]: 'Aarogyadarshini Telugu health fortnightly. Read free issues and download original PDFs.' };
  for (const value of Object.values(copy)) dictionary[value.te]=value.en;
  dictionary['యూట్యూబ్']='YouTube';
  dictionary['ప్రశ్నలు']='Reader questions';
  for (const channel of site.youtube || []) {
    const feature=channel.featuredVideo;
    if (feature) dictionary[feature.title]=feature.titleEnglish;
  }
  for (const issue of issues) {
    for (const key of ['title', 'description', 'tag']) {
      if (!issue[`${key}English`]) throw new Error(`Missing ${key}English: ${issue.slug}`);
      dictionary[issue[key]] = issue[`${key}English`];
    }
    dictionary[issue.dateLabel] = issue.dateEnglish;
    for (const topic of issue.topics) {
      if (!topic.titleEnglish) throw new Error(`Missing English contents title: ${issue.slug}`);
      dictionary[topic.title] = topic.titleEnglish;
    }
  }
  const encoded = Object.fromEntries(Object.entries(dictionary).flatMap(([key,value])=>[[key,escape(value)],[escape(key),escape(value)]]));
  const matcher = new RegExp(Object.keys(encoded).sort((a,b)=>b.length-a.length).map(regexEscape).join('|'), 'g');
  const translate = html => html.replace(matcher, match => encoded[match]);
  const pages = ['/', ...issues.map(issue=>`/issues/${issue.slug}/`), '/404.html'];
  const originals = await Promise.all(pages.map(path=>readFile(`dist${path.endsWith('/')?path+'index.html':path}`,'utf8')));
  const script=await readFile('public/assets/app.js','utf8');
  const clientKeys=[...new Set([...script.matchAll(/\bt\('([^']*)'\)/g)].map(match=>match[1]))];
  const clientCopy=Object.fromEntries(clientKeys.map(key=>[key,dictionary[key] || key]));

  for (const locale of ['en','te']) {
    const prefix = locale === 'te' ? '/te' : '';
    for (let i=0; i<pages.length; i++) {
      const path = pages[i];
      let html = locale === 'en' ? translate(originals[i]) : originals[i];
      if(locale==='en') {
        html=html.replaceAll('<small>AAROGYADARSHINI</small>','<small>Telugu health fortnightly</small>');
        html=html.replace(`<span lang="en">${escape(site.authorEnglish)}</span>`,'');
      }
      html = html.replace('<html lang="te">',`<html lang="${locale}">`);
      // Localize page navigation; PDF files and images remain shared and untouched.
      html = html.replace(/href="(\/[^"#?]*)([^\"]*)"/g, (match,target,suffix) => {
        if (target === '/' || /^\/issues\/\d{4}-\d{2}-\d{2}\/$/.test(target)) return `href="${prefix}${target}${suffix}"`;
        return match;
      });
      const pagePath = path === '/404.html' ? '/' : path;
      const switcher = `<div class="language-switch" role="group" aria-label="${locale==='en'?'Website language':'వెబ్‌సైట్ భాష'}"><a href="${pagePath}" lang="en" hreflang="en" data-language-link ${locale==='en'?'aria-current="page"':''}>EN</a><a href="/te${pagePath}" lang="te" hreflang="te" data-language-link ${locale==='te'?'aria-current="page"':''}>తెలుగు</a></div>`;
      html = html.replace('</header>',switcher+'</header>');
      html = html.replace('</body>',`<script type="application/json" id="language-copy">${JSON.stringify(locale==='en'?clientCopy:{}).replace(/</g,'\\u003c')}</script></body>`);
      if(path==='/404.html') html=html.replace(/<link rel="canonical"[^>]*>/,'');
      if(site.url && path!=='/404.html') {
        html=html.replace(/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${escape(site.url+prefix+pagePath)}"><link rel="alternate" hreflang="en" href="${escape(site.url+pagePath)}"><link rel="alternate" hreflang="te" href="${escape(site.url+'/te'+pagePath)}">`);
      }
      html=html.replace('</head>',seoTags(site,issues,copy,locale,path)+'</head>');
      const output=`dist${prefix}${path.endsWith('/')?path+'index.html':path}`;
      await mkdir(output.slice(0,output.lastIndexOf('/')),{recursive:true});
      await writeFile(output,html);
    }

  }
  if(site.url) await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['','/te'].flatMap(prefix=>pages.filter(path=>path!=='/404.html').map(path=>`<url><loc>${escape(site.url+prefix+path)}</loc></url>`)).join('')}</urlset>`);
}
