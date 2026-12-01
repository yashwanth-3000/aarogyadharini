// Bilingual publication homepage and shared footer.
export const questionKeys = ['Free', 'Schedule', 'Archive', 'Language', 'Download', 'Medical'];
export const localePrefix = locale => locale === 'te' ? '/te' : '';

const externalIcon = '<span class="external-arrow" aria-hidden="true">↗</span>';
const downloadIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
const pdfIcon = '<svg width="16" height="18" viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 1h10l6 6v20H4V1Z"/><path d="M14 1v7h6M8 14h8M8 18h8M8 22h5"/></svg>';
const questionIcon = '<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 8h10"/><path class="question-plus" d="M8 3v10"/></svg>';
const issuePath = issue => `/issues/${issue.slug}/`;
const original = issue => `${issuePath(issue)}original.pdf`;

function navItems(copy, site, locale) {
  return [['library', copy.issuesNav], ['about', copy.aboutNav], ['youtube', copy.youtubeNav], ['questions', copy.faqNav]]
    .filter(([id]) => id !== 'youtube' || site.youtube?.length)
    .map(([id, label]) => [id, label[locale]]);
}

export function publicationBrand(site, locale, esc) {
  const name = locale === 'te' ? site.title : 'Aarogyadarshini';
  return `<a class="brand" href="/" aria-label="${esc(name)}"><img class="brand-mark" src="/assets/logo.svg" alt="" width="32" height="37"><span>${esc(name)}</span></a>`;
}

export function publicationFooter({site, copy, locale, esc, year}) {
  const c = key => esc(copy[key][locale]);
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-columns">
      <div>${publicationBrand(site, locale, esc)}<p>${c('footerTagline')}</p></div>
      <nav aria-label="${c('footerNavigation')}">${navItems(copy, site, locale).map(([id, label]) => `<a href="/#${id}">${esc(label)}</a>`).join('')}</nav>
      ${site.contactEmail ? `<address><p>${c('basedInValue')}</p><a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a></address>` : ''}
    </div>
    <div class="footer-bottom"><p>© ${year} ${esc(locale === 'te' ? site.title : 'Aarogyadarshini')}</p><p>${c('medicalDisclaimer')}</p></div>
  </div>
</footer>`;
}

function cover(issue, locale, esc, eager = false) {
  const alt = locale === 'te'
    ? `ఆరోగ్యదర్శిని ముఖచిత్రం, ${issue.dateLabel}`
    : `Aarogyadarshini cover, ${issue.dateEnglish}`;
  return `<img src="${esc(issue.cover)}" alt="${esc(alt)}" width="${issue.coverWidth}" height="${issue.coverHeight}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export function issueDate(issue, locale) {
  return locale === 'te'
    ? issue.dateLabel.replace(/^0/, '').replace(', ', ' ')
    : issue.dateEnglish.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]+\b/g, '$1');
}

export function homePage({head, site, issues, copy, locale, esc, year}) {
  const c = key => esc(copy[key][locale]);
  const [latest, ...earlier] = issues;
  const fanPositions = ['fan-center', 'fan-inner-left', 'fan-inner-right', 'fan-outer-left', 'fan-outer-right'];
  const previews = [3, 1, 0, 2, 4].flatMap(index => {
    const issue = issues[index];
    if (!issue) return [];
    return `<a class="fan-card ${fanPositions[index]}" href="${original(issue)}" target="_blank" rel="noopener" aria-label="${esc(issueDate(issue, locale))} · ${c('viewPdf')} (${c('opensNewTab')})">
      ${cover(issue, locale, esc, index === 0)}<span class="fan-action">${pdfIcon}<strong>${c('viewPdf')}</strong></span>
    </a>`;
  });
  const issueNumber = issue => `${c('issueLabel')} ${issue.issue}`;
  const title = issue => esc(locale === 'te' ? issue.title : issue.titleEnglish);
  const bookDate = issue => esc(locale === 'te' ? issue.dateLabel : issue.dateEnglish);
  const date = issue => `<time datetime="${issue.published}">${esc(issueDate(issue, locale))}</time>`;
  const bookCarousel = latest ? `<div class="book-carousel" role="region" aria-label="${c('browseIssues')}" data-books>
    <div class="book-window"><div class="book-strip">${issues.map((issue, index) => `<button class="book-choice" type="button"
      data-title="${title(issue)}" data-date="${bookDate(issue)}" data-published="${issue.published}"
      data-pdf="${original(issue)}" data-size="${issue.sizeMB} MB" data-book-reader="${localePrefix(locale)}${issuePath(issue)}"
      aria-label="${title(issue)} · ${bookDate(issue)}" aria-pressed="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${cover(issue, locale, esc)}</button>`).join('')}</div></div>
    <div class="book-caption">
      <time data-book-date datetime="${latest.published}">${bookDate(latest)}</time>
      <h2 id="latest-title" aria-live="polite"><a data-book-title href="${issuePath(latest)}">${title(latest)}</a></h2>
      <div class="book-actions">
        <a class="book-view" data-book-view href="${original(latest)}" target="_blank" rel="noopener">${c('viewPdf')}${externalIcon}</a>
        <a data-book-download href="${original(latest)}" download="aarogyadarshini-${latest.slug}.pdf">${downloadIcon}<span>${c('downloadShort')}<span class="sr-only" data-book-size> · ${latest.sizeMB} MB</span></span></a>
      </div>
    </div>
    <div class="book-controls">
      <button type="button" data-book-prev aria-label="${c('previousIssue')}" disabled>←</button>
      <span data-book-count aria-live="polite">1 / ${issues.length}</span>
      <button type="button" data-book-next aria-label="${c('nextIssue')}"${earlier.length ? '' : ' disabled'}>→</button>
    </div>
  </div>` : '';
  const links = navItems(copy, site, locale);
  const channels = site.youtube || [];
  const videos = channels.flatMap(channel => channel.videos.map(video => ({...video, channel})));
  const external = (url, label) => `<a class="external-link" href="${esc(url)}">${esc(label)} ${externalIcon}</a>`;
  const channelName = channel => esc(locale === 'te' ? channel.nameTelugu : channel.name);
  const videoRow = video => `<li><a class="video-link" href="${esc(video.url)}">
    <div class="video-thumbnail">
      <img src="${esc(video.thumbnail)}" alt="" width="${video.width}" height="${video.height}" loading="lazy" decoding="async">
      <span class="video-duration">${esc(video.duration)}</span>
    </div>
    <div class="video-info">
      <h3>${esc(locale === 'te' ? video.title : video.titleEnglish)}</h3>
      <p>${channelName(video.channel)}</p>
    </div>
    <span class="video-play" aria-hidden="true"></span>
  </a></li>`;
  const facts = [
    [c('founded'), site.founded],
    [c('basedIn'), c('basedInValue')],
    [c('published'), c('publishedValue')],
    [c('language'), c('languageValue')],
    [c('registration'), external(site.registration.url, site.registration.number)],
  ];

  return `${head(copy.pageTitle[locale], copy.pageDescription[locale])}<body class="catalogue-page">
<a class="skip" href="#main">${c('skipToContent')}</a>
<header class="site-header"><div class="wrap header-layout">
  ${publicationBrand(site, locale, esc)}
  <nav aria-label="${c('mainNavigation')}">${links.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}</nav>
  <!-- language-switch -->
</div></header>
<main id="main">
  <section class="hero" aria-labelledby="hero-title"><div class="wrap">
    <div class="hero-copy">
      <h1 id="hero-title">${c('heroTitle')}</h1>
      <p class="hero-description">${c('heroDescription')}</p>
    </div>
    ${previews.length ? `<div class="hero-fan" role="group" aria-label="${c('heroLabel')}">${previews.join('')}</div>` : ''}
  </div></section>
  <section class="issues-section" id="library" aria-labelledby="latest-title"><div class="wrap">
    ${bookCarousel || `<h2 id="latest-title">${c('issuesNav')}</h2><p>${c('noIssues')}</p>`}
    ${earlier.length ? `<div class="earlier-issues" aria-labelledby="earlier-title">
      <div class="section-row"><h2 id="earlier-title">${c('earlierIssues')}</h2><p>${c('archivePeriod')}</p></div>
      <ul class="issue-grid">${earlier.map(issue => `<li data-issue="${issue.slug}">
        <a class="cover-link" href="${issuePath(issue)}" aria-label="${issueNumber(issue)} · ${bookDate(issue)}">
          ${cover(issue, locale, esc)}
          <div class="issue-caption">${date(issue)}<p>${issueNumber(issue)}</p></div>
        </a>
      </li>`).join('')}</ul>
    </div>` : ''}
  </div></section>
  <section class="about-section" id="about" aria-labelledby="about-title"><div class="wrap editorial-grid">
    <div class="editor-profile">
      <img src="/assets/editor-portrait.webp" alt="" width="576" height="720" loading="lazy" decoding="async">
      <p class="editor-name">${esc(locale === 'te' ? site.author : site.authorEnglish)}</p>
      <p class="editor-role">${c('editorRole')}</p>
    </div>
    <div class="section-copy">
      <h2 id="about-title">${c('aboutTitle')}</h2>
      <p>${c('aboutIntro')}</p>
      <dl class="publication-facts">${facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>
  </div></section>
  ${channels.length ? `<section class="youtube-section" id="youtube" aria-labelledby="youtube-title"><div class="wrap video-index">
    <h2 id="youtube-title"><span class="youtube-mark" aria-hidden="true"></span>${c('videoTitle')}</h2>
    ${videos.length ? `<ul class="video-list">${videos.map(videoRow).join('')}</ul>` : ''}
    <div class="channel-links">
      <p>${c('videoChannels')}</p>
      ${channels.map(channel => external(channel.url, locale === 'te' ? channel.nameTelugu : channel.name)).join('')}
    </div>
  </div></section>` : ''}
  <section class="questions-section" id="questions" aria-labelledby="questions-title"><div class="wrap editorial-grid">
    <div class="questions-heading"><h2 id="questions-title">${c('faqTitle')}</h2><p>${c('faqIntro')}</p></div>
    <div class="section-copy faq-list">${questionKeys.map((key, index) => `<details${index === 0 ? ' open' : ''}>
      <summary>${c('faq' + key + 'Q')}${questionIcon}</summary>
      <p>${c('faq' + key + 'A')}</p>
    </details>`).join('')}</div>
  </div></section>
</main>
${publicationFooter({site, copy, locale, esc, year})}
</body></html>`;
}
