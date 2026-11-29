// The five-cover hero, PDF library and publication information sections.
export function homePage({head,site,issues,brand,href,original,image,esc,card,footer,toast,copy,downloadIcon,pdfIcon}) {
  const c=key=>copy[key].te;
  const latest=issues[0];
  const previous=issues[1];
  const fanLink=(issue,position,eager=false)=>{
    if(!issue) return '';
    return `<a class="fan-card ${position}" href="${original(issue)}" target="_blank" rel="noopener" aria-label="${esc(issue.dateLabel)} — ${c('viewPdf')}">${image(issue,'',eager)}<span class="fan-action">${pdfIcon}<strong>${c('viewPdf')}</strong></span></a>`;
  };
  const previews=latest?[
    issues[3]?fanLink(issues[3],'fan-outer-left'):'',
    previous?fanLink(previous,'fan-inner-left'):'',
    fanLink(latest,'fan-center',true),
    issues[2]?fanLink(issues[2],'fan-inner-right'):'',
    issues[4]?fanLink(issues[4],'fan-outer-right'):''
  ].filter(Boolean):[];
  const aboutSections=[['purposeTitle','purposeBody'],['editorTitle','editorBody'],['pdfTitle','pdfBody'],['archiveTitle','archiveBody'],['accessTitle','accessBody'],['languageTitle','languageBody']];
  const questions=['Free','Schedule','Archive','Language','Download'];
  const video=site.youtube?.length ? site.youtube : null;
  const playIcon='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 5 11 7-11 7V5Z"/></svg>';
  const externalIcon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // Adapted from 21st.dev's Video Thumbnail Player into native, external links.
  const channelCard=channel=>{
    const feature=channel.featuredVideo;
    return `<article class="channel-card"><div class="channel-identity"><img class="channel-avatar" src="${esc(channel.avatar)}" alt="" width="48" height="48" loading="lazy" decoding="async"><div><h3><a href="${esc(channel.url)}" target="_blank" rel="noopener">${esc(channel.name)}</a></h3><p>${esc(channel.presenter)}</p></div></div><a class="channel-preview" href="${esc(feature.url)}" target="_blank" rel="noopener" aria-label="${c('watchOnYoutube')}: ${esc(feature.title)} (${c('opensNewTab')})"><img src="${esc(feature.thumbnail)}" alt="" width="720" height="404" loading="lazy" decoding="async"><span class="channel-play">${playIcon}</span><span class="video-duration">${esc(feature.duration)}</span><span class="preview-caption">${c('watchOnYoutube')}${externalIcon}</span></a><h4 class="channel-video-title"><a href="${esc(feature.url)}" target="_blank" rel="noopener">${esc(feature.title)}</a></h4><div class="youtube-actions"><a class="button primary" href="${esc(channel.videosUrl)}" target="_blank" rel="noopener" aria-label="${c('watchVideos')}: ${esc(channel.name)}">${playIcon}${c('watchVideos')}</a><a class="text-link" href="${esc(channel.url)}" target="_blank" rel="noopener" aria-label="${c('visitChannel')}: ${esc(channel.name)}">${c('visitChannel')}${externalIcon}</a></div></article>`;
  };
  return `${head(c('pageTitle'),c('pageDescription'))}<body class="catalogue-page"><a class="skip" href="#main">విషయానికి వెళ్లండి</a>
<header class="header wrap">${brand}<nav aria-label="ప్రధాన నావిగేషన్"><a href="#library">సంచికలు</a><a href="#about">మా గురించి</a>${video?`<a href="#youtube">${c('youtubeNav')}</a>`:''}<a href="#questions">${c('faqNav')}</a></nav></header>
<main id="main" class="page-grid">
<section class="hero" aria-labelledby="hero-title"><div class="wrap"><div class="hero-copy"><h1 id="hero-title">${c('heroTitle')}<br>${c('heroTitleSecond')}</h1><p class="hero-description">${c('heroDescription')}</p></div>
<div class="hero-fan" data-count="${previews.length}" role="group" aria-label="${c('heroLabel')}">${previews.join('')}</div>
</div></section>
<section class="library wrap" id="library" aria-labelledby="library-title"><div class="library-heading"><div class="section-heading"><div class="library-title-row"><h2 id="library-title">చదవడానికి కొత్తవి</h2><p class="library-count"><strong>${issues.length}</strong> <span>${c(issues.length===1?'singleIssue':'issueCount')}</span></p></div><p>${c('libraryDescription')}</p></div><div class="library-toolbar">${issues.length>1?`<fieldset class="sort-options" id="issue-sort"><legend class="sr-only">${c('sortBy')}</legend><label><input class="sr-only" type="radio" name="issue-order" value="newest" checked><span>కొత్తవి ముందు</span></label><label><input class="sr-only" type="radio" name="issue-order" value="oldest"><span>పాతవి ముందు</span></label></fieldset>`:''}</div></div><div class="book-grid" data-count="${issues.length}">${issues.map(card).join('')}</div>${!issues.length?`<p class="empty-state">${c('noIssues')}</p>`:''}</section>
<section class="about-section wrap" id="about" aria-labelledby="about-title"><div class="about-heading"><h2 id="about-title">${c('aboutTitle')}</h2><p>${c('aboutIntro')}</p></div><div class="about-editor"><div class="editor-portrait"><img src="/assets/editor-anniversary.webp" alt="${esc(site.author)}" width="680" height="1020" loading="lazy"></div><div><h3>${esc(site.author)}</h3><p>సంపాదకులు & ప్రచురణకర్త</p><p class="publication-details">2015 · Warangal, Telangana<br>RNI TELTEL/2015/61261</p><a class="text-link" href="https://prgi.gov.in/index.php/hi/our-services/registration-title-details?page=98" target="_blank" rel="noopener">${c('publicationRecord')} <span aria-hidden="true">↗</span></a></div></div><div class="about-grid">${aboutSections.map(([title,body])=>`<article><h3>${c(title)}</h3><p>${c(body)}</p></article>`).join('')}</div></section>
${video?`<section class="youtube-section wrap" id="youtube" aria-labelledby="youtube-title"><div class="youtube-heading"><div><h2 id="youtube-title">${c('videoTitle')}</h2><p>${c('videoBody')}</p></div><span class="youtube-wordmark" aria-hidden="true"><svg width="30" height="22" viewBox="0 0 30 22" fill="none"><rect y="1" width="30" height="20" rx="6" fill="#c5302b"/><path d="m12 6 9 5-9 5V6Z" fill="white"/></svg>YouTube</span></div><div class="channel-grid">${video.map(channelCard).join('')}</div></section>`:''}
<section class="reader-questions wrap" id="questions"><div><h2>${c('faqTitle')}</h2><p>${c('faqIntro')}</p></div><div class="faq-list">${questions.map(key=>`<details><summary>${c('faq'+key+'Q')}<span aria-hidden="true">+</span></summary><p>${c('faq'+key+'A')}</p></details>`).join('')}</div></section>
</main>${footer}${toast}</body></html>`;
}
