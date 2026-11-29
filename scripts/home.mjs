// The earlier five-card hero, with the current PDF library and information sections.
export function homePage({head,site,issues,brand,href,original,image,esc,card,footer,toast,copy,downloadIcon,pdfIcon}) {
  const c=key=>copy[key].te;
  const latest=issues[0];
  const previous=issues[1];
  const fanLink=(issue,position,topic=null,eager=false)=>{
    if(!issue) return '';
    const visual=topic?`<img src="/issues/${issue.slug}/pages/${topic.page}.webp" alt="${esc(topic.title)}" width="1545" height="2000" loading="lazy" decoding="async" fetchpriority="low">`:image(issue,'',eager);
    return `<a class="fan-card ${position}" href="${original(issue)}${topic?'#page='+topic.page:''}" target="_blank" rel="noopener" aria-label="${esc(topic?topic.title:issue.dateLabel)} — ${c('viewPdf')}">${visual}<span class="fan-action">${pdfIcon}<strong>${c('viewPdf')}</strong></span></a>`;
  };
  const previews=latest?[
    latest.topics[1]?fanLink(latest,'fan-outer-left',latest.topics[1]):'',
    previous?fanLink(previous,'fan-inner-left'):'',
    fanLink(latest,'fan-center',null,true),
    latest.topics[0]?fanLink(latest,'fan-inner-right',latest.topics[0]):'',
    latest.topics.length>2?fanLink(latest,'fan-outer-right',latest.topics.at(-1)):''
  ].filter(Boolean):[];
  const aboutSections=[['purposeTitle','purposeBody'],['editorTitle','editorBody'],['pdfTitle','pdfBody'],['archiveTitle','archiveBody'],['accessTitle','accessBody'],['languageTitle','languageBody']];
  const questions=['Free','Schedule','Archive','Language','Download'];
  const video=site.youtube?.length ? site.youtube : null;
  return `${head(c('pageTitle'),c('pageDescription'))}<body class="catalogue-page"><a class="skip" href="#main">విషయానికి వెళ్లండి</a>
<header class="header wrap">${brand}<nav aria-label="ప్రధాన నావిగేషన్"><a href="#library">సంచికలు</a><a href="#about">మా గురించి</a>${video?`<a href="#youtube">${c('youtubeNav')}</a>`:''}<a href="#questions">${c('faqNav')}</a></nav></header>
<main id="main" class="page-grid">
<section class="hero" aria-labelledby="hero-title"><div class="wrap"><div class="hero-copy"><h1 id="hero-title">${c('heroTitle')}<br>${c('heroTitleSecond')}</h1><p class="hero-description">${c('heroDescription')}</p></div>
<div class="hero-fan" data-count="${previews.length}" role="group" aria-label="${c('heroLabel')}">${previews.join('')}</div>
</div></section>
<section class="library wrap" id="library" aria-labelledby="library-title"><div class="library-heading"><div class="section-heading"><h2 id="library-title">చదవడానికి కొత్తవి</h2><p>${c('libraryDescription')}</p></div><div class="library-toolbar"><p><strong>${issues.length}</strong> ${c(issues.length===1?'singleIssue':'issueCount')}</p>${issues.length>1?`<label class="sort-label"><span>${c('sortBy')}</span><select id="issue-sort"><option value="newest">కొత్తవి ముందు</option><option value="oldest">పాతవి ముందు</option></select></label>`:''}</div></div><div class="book-grid" data-count="${issues.length}">${issues.map(card).join('')}</div>${!issues.length?`<p class="empty-state">${c('noIssues')}</p>`:''}</section>
<section class="about-section wrap" id="about" aria-labelledby="about-title"><div class="about-heading"><h2 id="about-title">${c('aboutTitle')}</h2><p>${c('aboutIntro')}</p></div><div class="about-editor"><div class="editor-portrait"><img src="/assets/editor-anniversary.webp" alt="${esc(site.author)}" width="680" height="1020" loading="lazy"></div><div><h3>${esc(site.author)}</h3><p>సంపాదకులు & ప్రచురణకర్త</p><p class="publication-details">2015 · Warangal, Telangana<br>RNI TELTEL/2015/61261</p><a class="text-link" href="https://prgi.gov.in/index.php/hi/our-services/registration-title-details?page=98" target="_blank" rel="noopener">${c('publicationRecord')} <span aria-hidden="true">↗</span></a></div></div><div class="about-grid">${aboutSections.map(([title,body])=>`<article><h3>${c(title)}</h3><p>${c(body)}</p></article>`).join('')}</div></section>
${video?`<section class="youtube-section wrap" id="youtube"><div class="youtube-heading"><div class="youtube-mark" aria-hidden="true"><svg width="56" height="40" viewBox="0 0 72 52" fill="none"><rect x="1" y="1" width="70" height="50" rx="13" fill="#c5302b"/><path d="m29 16 20 10-20 10V16Z" fill="white"/></svg></div><div><h2>${c('videoTitle')}</h2><p>${c('videoBody')}</p></div></div><div class="channel-grid">${video.map(channel=>`<article class="channel-card"><span class="channel-platform">YouTube</span><h3>${esc(channel.name)}</h3><p>${esc(channel.presenter)}</p><div class="youtube-actions"><a class="button primary" href="${esc(channel.url)}" target="_blank" rel="noopener">${c('visitChannel')} <span aria-hidden="true">↗</span></a><a class="text-link" href="${esc(channel.videosUrl)}" target="_blank" rel="noopener">${c('watchVideos')}</a></div></article>`).join('')}</div></section>`:''}
<section class="reader-questions wrap" id="questions"><div><h2>${c('faqTitle')}</h2><p>${c('faqIntro')}</p></div><div class="faq-list">${questions.map(key=>`<details><summary>${c('faq'+key+'Q')}<span aria-hidden="true">+</span></summary><p>${c('faq'+key+'A')}</p></details>`).join('')}</div></section>
</main>${footer}${toast}</body></html>`;
}
