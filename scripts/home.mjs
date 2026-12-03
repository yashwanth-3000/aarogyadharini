// Bilingual publication homepage and shared footer.
export const questionKeys = ['Free', 'Schedule', 'Archive', 'Language', 'Download', 'Medical'];
export const localePrefix = locale => locale === 'te' ? '/te' : '';

const externalIcon = '<span class="external-arrow" aria-hidden="true">↗</span>';
const downloadIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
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
    ${site.contactEmail ? `<div class="footer-contact"><h2 data-reveal="words">${c('contactTitle')}</h2><a class="button primary" data-reveal="copy" href="mailto:${esc(site.contactEmail)}">${c('emailUs')} ${externalIcon}</a></div>` : ''}
    <div class="footer-columns" data-reveal="copy">
      <div>${publicationBrand(site, locale, esc)}<p>${c('footerTagline')}</p></div>
      <nav aria-label="${c('footerNavigation')}">${navItems(copy, site, locale).map(([id, label]) => `<a href="/#${id}">${esc(label)}</a>`).join('')}</nav>
      ${site.contactEmail ? `<address><p>${c('basedInValue')}</p><a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a></address>` : ''}
    </div>
    <div class="footer-bottom"><p>© ${year} ${esc(locale === 'te' ? site.title : 'Aarogyadarshini')}</p><p>${c('medicalDisclaimer')}</p></div>
  </div>
</footer>`;
}

function cover(issue, esc, eager = false) {
  return `<img src="${esc(issue.cover)}" alt="" width="${issue.coverWidth}" height="${issue.coverHeight}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export function issueDate(issue, locale) {
  return locale === 'te'
    ? issue.dateLabel.replace(/^0/, '').replace(', ', ' ')
    : issue.dateEnglish.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]+\b/g, '$1');
}

export function homePage({head, site, issues, copy, locale, esc, year}) {
  const c = key => esc(copy[key][locale]);
  const [latest] = issues;
  const name = locale === 'te' ? site.title : 'Aarogyadarshini';
  const title = issue => esc(locale === 'te' ? issue.title : issue.titleEnglish);
  const date = issue => `<time datetime="${issue.published}">${esc(issueDate(issue, locale))}</time>`;
  const segmenter = new Intl.Segmenter(locale, {granularity: 'grapheme'});
  const heroGlyphs = [...segmenter.segment(name)]
    .map(({segment}) => `<span class="hero-glyph">${esc(segment)}</span>`).join('');
  const deck = [
    ['center', latest], ['left', issues[1]], ['right', issues[2]],
  ].filter(([, issue]) => issue);
  const issueCard = issue => `<li class="issue-card" data-issue="${issue.slug}" data-reveal="rise">
    <a class="cover-link" href="${issuePath(issue)}">
      <div class="cover-stage">
        ${cover(issue, esc)}
        <span class="cover-tag">${esc(locale === 'te' ? issue.tag : issue.tagEnglish)}</span>
        <span class="cover-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="issue-caption"><h3>${title(issue)}</h3>${date(issue)}</div>
    </a>
    <div class="issue-actions">
      <a href="${original(issue)}" target="_blank" rel="noopener">${c('viewPdf')} ${externalIcon}<span class="sr-only"> (${title(issue)}, ${c('opensNewTab')})</span></a>
      <a href="${original(issue)}" download="aarogyadarshini-${issue.slug}.pdf">${downloadIcon}${c('downloadShort')}<span class="sr-only"> · ${title(issue)} · ${issue.sizeMB} MB</span></a>
    </div>
  </li>`;
  const channels = site.youtube || [];
  const videos = channels.flatMap(channel => channel.videos.map(video => ({...video, channel})));
  const external = (url, label) => `<a class="external-link" href="${esc(url)}">${esc(label)} ${externalIcon}</a>`;
  const channelName = channel => esc(locale === 'te' ? channel.nameTelugu : channel.name);
  const videoCard = video => `<li data-reveal="tilt"><a class="video-link" href="${esc(video.url)}">
    <div class="video-thumbnail">
      <img src="${esc(video.thumbnail)}" alt="" width="${video.width}" height="${video.height}" loading="lazy" decoding="async">
      <span class="video-play" aria-hidden="true"></span>
      <span class="video-duration">${esc(video.duration)}</span>
    </div>
    <div class="video-info">
      <h3>${esc(locale === 'te' ? video.title : video.titleEnglish)}</h3>
      <p>${channelName(video.channel)}</p>
    </div>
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
<header class="floating-header">
  <a class="masthead-brand" href="/">${esc(name)}</a>
  <!-- language-switch -->
  <details class="site-menu">
    <summary><span class="sr-only">${c('menu')}</span><span class="menu-icon" aria-hidden="true"></span></summary>
    <div class="menu-panel">
      <nav aria-label="${c('mainNavigation')}">
        ${navItems(copy, site, locale).map(([id, label]) => `<a href="#${id}">${esc(label)}<span aria-hidden="true">↗</span></a>`).join('')}
      </nav>
    </div>
  </details>
</header>
<main id="main" tabindex="-1">
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-copy">
      <h1 id="hero-title" aria-label="${esc(name)}"><span aria-hidden="true">${heroGlyphs}</span></h1>
      <p class="hero-description">${c('heroDescription')}</p>
      <a class="button primary" href="#library">${c('browseIssues')}<span class="direction-arrow" aria-hidden="true">→</span></a>
    </div>
    ${deck.length ? `<div class="featured-deck" role="group" aria-label="${c('browseIssues')}">
      ${deck.map(([position, issue]) => `<div class="deck-card" data-position="${position}">
        <a class="featured-issue" href="${issuePath(issue)}" draggable="false">
          <div class="featured-art">${cover(issue, esc, issue === latest)}</div>
          <div class="featured-caption"><strong>${title(issue)}</strong>${date(issue)}</div>
        </a>
      </div>`).join('')}
    </div>` : ''}
  </section>
  <section class="issues-section section" id="library" tabindex="-1" aria-labelledby="library-title"><div class="wrap">
    <div class="library-heading">
      <img src="/assets/logo.svg" alt="" width="46" height="54" loading="lazy" data-reveal="copy">
      <h2 id="library-title" data-reveal="words">${c('libraryTitle')}</h2>
      <p data-reveal="copy">${c('archivePeriod')}</p>
    </div>
    ${issues.length ? `<ul class="issue-grid">${issues.map(issueCard).join('')}</ul>` : `<p class="empty-library">${c('noIssues')}</p>`}
  </div></section>
  <section class="about-section section" id="about" tabindex="-1" aria-labelledby="about-title"><div class="wrap editorial-grid">
    <figure class="editor-profile" data-reveal="tilt">
      <img src="/assets/editor-portrait.webp" alt="" width="576" height="720" loading="lazy" decoding="async">
      <figcaption><p class="editor-name">${esc(locale === 'te' ? site.author : site.authorEnglish)}</p><p class="editor-role">${c('editorRole')}</p></figcaption>
    </figure>
    <div class="section-copy">
      <h2 id="about-title" data-reveal="words">${c('aboutTitle')}</h2>
      <p data-reveal="copy">${c('aboutIntro')}</p>
      <dl class="publication-facts">${facts.map(([label, value]) => `<div data-reveal="copy"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>
  </div></section>
  ${channels.length ? `<section class="youtube-section section" id="youtube" tabindex="-1" aria-labelledby="youtube-title"><div class="wrap">
    <h2 id="youtube-title" data-reveal="words">${c('videoTitle')}</h2>
    ${videos.length ? `<ul class="video-list">${videos.map(videoCard).join('')}</ul>` : ''}
    <div class="channel-links" data-reveal="copy">
      <p>${c('videoChannels')}</p>
      ${channels.map(channel => external(channel.url, locale === 'te' ? channel.nameTelugu : channel.name)).join('')}
    </div>
  </div></section>` : ''}
  <section class="questions-section section" id="questions" tabindex="-1" aria-labelledby="questions-title"><div class="wrap editorial-grid">
    <div class="questions-heading"><h2 id="questions-title" data-reveal="words">${c('faqTitle')}</h2><p data-reveal="copy">${c('faqIntro')}</p></div>
    <div class="section-copy faq-list">${questionKeys.map(key => `<details data-reveal="copy">
      <summary>${c('faq' + key + 'Q')}${questionIcon}</summary>
      <p>${c('faq' + key + 'A')}</p>
    </details>`).join('')}</div>
  </div></section>
</main>
${publicationFooter({site, copy, locale, esc, year})}
</body></html>`;
}
