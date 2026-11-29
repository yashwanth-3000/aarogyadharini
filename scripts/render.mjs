import { copy, local, homePath, issuePath } from "./i18n.mjs";

export const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const drawings = {
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a4 4 0 0 0-4-2H4V4Z"/><path d="M20 4h-4a3 3 0 0 0-3 3v13a4 4 0 0 1 4-2h3V4Z"/>',
  archive: '<path d="M4 4h16v4H4zM6 8v12h12V8M10 12h4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4V3Z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  arrow: '<path d="m9 5 7 7-7 7"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  theme:
    '<circle cx="12" cy="12" r="8"/><path d="M12 4v16"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/>',
  fullscreen: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  share: '<path d="M12 16V3m-5 5 5-5 5 5M5 12v9h14v-9"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
};
export const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`;
const pdf = (issue) => `/issues/${issue.slug}/original.pdf`;
const date = (issue, locale) =>
  locale === "en" ? issue.dateEnglish : issue.dateLabel;
const cover = (issue, locale, eager = false) =>
  `<img src="${esc(issue.cover)}" alt="${esc(copy[locale].publication + " — " + date(issue, locale))}" width="650" height="903" loading="${eager ? "eager" : "lazy"}" ${eager ? 'fetchpriority="high"' : ""}>`;
const brand = (locale) =>
  `<a class="brand" href="${homePath(locale)}" translate="no"><span class="brand-symbol" aria-hidden="true"><span></span><span></span></span><span>${copy[locale].publication}<small>${copy[locale].tagline}</small></span></a>`;
const languageSwitch = (locale, issue) =>
  `<nav class="language-switch" aria-label="${copy[locale].language}">${["en", "te"].map((lang) => `<a href="${issue ? issuePath(issue, lang) : homePath(lang)}" lang="${lang}" hreflang="${lang}" data-language-link ${lang === locale ? 'aria-current="page"' : ""}>${lang === "en" ? "EN" : "తెలుగు"}</a>`).join("")}</nav>`;
const saveButton = (issue, t, className = "") =>
  `<button class="save-button ${className}" type="button" data-save="${issue.slug}" data-save-context="${esc(date(issue, t === copy.en ? "en" : "te"))}" aria-label="${esc(t.save + ": " + date(issue, t === copy.en ? "en" : "te"))}" aria-pressed="false">${icon("bookmark")}<span data-save-label>${t.saveShort}</span></button>`;
const download = (issue, t, className = "download-link") =>
  `<a class="${className}" href="${pdf(issue)}" download="aarogyadarshini-${issue.slug}.pdf">${icon("download")}<span>${t.download}</span><small>${issue.sizeMB}&nbsp;MB</small></a>`;
const clientCopy = (locale) =>
  `<script type="application/json" id="ui-copy">${JSON.stringify(copy[locale]).replace(/</g, "\\u003c")}</script><div class="toast" id="toast" role="status" aria-live="polite"></div>`;

function head(site, locale, title, description, path, otherPath) {
  return `<!doctype html>
<html lang="${locale}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${esc(title)} | ${copy[locale].publication}</title>
  <meta name="description" content="${esc(description)}"><meta name="theme-color" content="#ffffff">
  ${site.url ? `<link rel="canonical" href="${esc(site.url + path)}"><link rel="alternate" hreflang="${locale}" href="${esc(site.url + path)}"><link rel="alternate" hreflang="${locale === "en" ? "te" : "en"}" href="${esc(site.url + otherPath)}">` : '<meta name="robots" content="noindex,nofollow">'}
  <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  ${locale === "en" ? '<link rel="preload" href="/assets/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossorigin>' : ""}
  <link rel="stylesheet" href="/assets/style.css"><script src="/assets/app.js" defer></script>
</head>`;
}

function footer(site, locale, latest) {
  const t = copy[locale];
  return `<footer class="site-footer container"><div>${brand(locale)}<p>${t.rights}</p></div><div class="footer-links"><a href="${homePath(locale)}#library">${t.issues}</a><a href="${homePath(locale)}#about">${t.about}</a><a href="${homePath(locale)}feed.xml">RSS</a></div><span class="copyright">© ${new Date().getUTCFullYear()} ${t.publication}</span></footer>
  <nav class="mobile-nav" aria-label="${t.navigation}"><a href="${issuePath(latest, locale)}">${icon("book")}<span>${t.readNav}</span></a><a href="${homePath(locale)}#library" data-nav="all">${icon("archive")}<span>${t.issuesNav}</span></a><a href="${homePath(locale)}?view=saved#library" data-nav="saved">${icon("bookmark")}<span>${t.saved}</span><span class="saved-count" data-saved-count hidden></span></a></nav>`;
}

function articleList(issue, locale, className = "") {
  const t = copy[locale];
  return `<div class="article-list ${className}">${issue.topics.map((topic) => `<a class="article-link" href="${issuePath(issue, locale)}?page=${topic.page}" data-jump="${topic.page}"><span><strong>${esc(local(topic, "title", locale))}</strong><small>${t.page} ${topic.page}</small></span>${icon("arrow")}</a>`).join("")}</div>`;
}

function issueCard(issue, locale) {
  const t = copy[locale];
  return `<article class="issue-card" data-issue="${issue.slug}" data-date="${issue.published}" data-search="${esc([issue.title, issue.titleEnglish, issue.dateLabel, issue.dateEnglish, issue.volume, issue.issue, ...issue.topics.flatMap(topic => [topic.title, topic.titleEnglish])].join(" ").toLocaleLowerCase())}">
    <a class="archive-cover" href="${issuePath(issue, locale)}">${cover(issue, locale)}</a>
    <div class="archive-copy"><div class="issue-date">${esc(date(issue, locale))}</div><h3><a href="${issuePath(issue, locale)}">${esc(local(issue, "title", locale))}</a></h3><p>${t.volume} ${issue.volume} <span>/</span> ${t.issue} ${String(issue.issue).padStart(2, "0")} <span>/</span> ${issue.pages} ${t.pages}</p><a class="archive-read" href="${issuePath(issue, locale)}">${t.read} ${icon("arrow")}</a></div>
    ${saveButton(issue, t, "archive-save")}
  </article>`;
}

export function renderHome(site, issues, locale) {
  const t = copy[locale],
    latest = issues[0],
    other = locale === "en" ? "te" : "en";
  const topics = articleList(latest, locale);
  return `${head(site, locale, t.homeTitle, t.homeDescription, homePath(locale), homePath(other))}
<body class="home-page" data-locale="${locale}">
<a class="skip" href="#main">${t.skip}</a>
<header class="site-header container"><div class="masthead">${brand(locale)}${languageSwitch(locale)}</div><div class="publication-nav"><nav aria-label="${t.navigation}"><a href="${issuePath(latest, locale)}">${t.latest}</a><a href="#library">${t.issues}</a><a href="#about">${t.about}</a></nav><span>${t.nextIssue}</span></div></header>
<main id="main">
  <section class="current-issue container" aria-labelledby="current-title">
    <div class="edition-bar"><span class="latest-badge"><span></span>${t.latest}</span><span>${esc(date(latest, locale))}</span><span class="edition-free">${t.free}</span></div>
    <div class="feature-layout"><div class="feature-primary">
      <a class="feature-cover" href="${issuePath(latest, locale)}">${cover(latest, locale, true)}<span>${t.volume} ${latest.volume} <span>/</span> ${t.issue} ${String(latest.issue).padStart(2, "0")}</span></a>
      <div class="feature-copy"><p class="edition-type">${esc(local(latest, "tag", locale))}</p><h1 id="current-title">${esc(local(latest, "title", locale))}</h1><p class="feature-description">${esc(local(latest, "description", locale))}</p><div class="edition-details"><span>${latest.pages} ${t.pages}</span><span>${t.inTelugu}</span></div><div class="editor-credit"><span>${t.editorRole}</span><strong>${esc(locale === "en" ? site.authorEnglish : site.author)}</strong></div></div>
      <div class="feature-actions"><a class="button button-primary" data-resume-link="${latest.slug}" href="${issuePath(latest, locale)}">${icon("book")}<span data-resume-label>${t.read}</span>${icon("arrow")}</a><div class="secondary-actions">${download(latest, t)}${saveButton(latest, t)}</div><p class="free-note">${t.freeNote}</p><a class="resume-link" data-continue="${latest.slug}" href="${issuePath(latest, locale)}" hidden></a></div>
    </div><aside class="inside-issue"><div class="section-title"><h2>${t.inside}</h2><span>${latest.pages} ${t.pages}</span></div>${topics}<a class="all-pages-link" href="${issuePath(latest, locale)}">${t.allPages} ${icon("arrow")}</a></aside></div>
  </section>
  <section class="library container" id="library" aria-labelledby="library-title"><div class="library-heading"><div><h2 id="library-title">${t.libraryTitle}</h2><p>${t.libraryDescription}</p></div><label class="search-field">${icon("search")}<span class="sr-only">${t.librarySearch}</span><input id="issue-search" name="q" type="search" placeholder="${t.searchPlaceholder}" autocomplete="off"></label></div><div class="library-toolbar"><div class="filters" role="group" aria-label="${t.issues}"><button type="button" class="active" data-filter="all" aria-pressed="true">${t.all}<span>${issues.length}</span></button><button type="button" data-filter="saved" aria-pressed="false">${icon("bookmark")}${t.saved}</button></div><label class="sort-field"><span class="sr-only">${t.sort}</span><select id="issue-sort" name="sort"><option value="newest">${t.newest}</option><option value="oldest">${t.oldest}</option></select></label></div><p id="results-status" class="sr-only" role="status" aria-live="polite"></p><div class="issue-grid">${issues.map((issue) => issueCard(issue, locale)).join("")}</div><div class="empty-state" id="empty-state" hidden><span class="empty-icon">${icon("bookmark")}</span><h3 id="empty-title">${t.noResults}</h3><p id="empty-help">${t.noResultsHelp}</p><button class="button button-secondary" type="button" id="reset-filters">${t.reset}</button></div><noscript><p>${t.noJsLibrary}</p></noscript></section>
  <section class="editor-section container" id="about"><div class="editor-photo"><img src="/assets/editor-portrait.webp" alt="${t.editorAlt}" width="400" height="504" loading="lazy"></div><div class="editor-body"><h2>${t.editorHeading}</h2><p>${t.editorDescription}</p><div class="editor-signature"><strong>${esc(locale === "en" ? site.authorEnglish : site.author)}</strong><span>${t.editorRole}</span></div></div><details class="history-details"><summary><span>${t.history}<small>${t.historyNote}</small></span>${icon("plus")}</summary><a href="/assets/anniversary-history.webp" target="_blank" rel="noopener"><img src="/assets/anniversary-history.webp" alt="${t.historyAlt}" width="1000" height="1390" loading="lazy"></a></details></section>
</main>${footer(site, locale, latest)}${clientCopy(locale)}</body></html>`;
}

export function renderReader(site, issue, locale) {
  const t = copy[locale],
    other = locale === "en" ? "te" : "en";
  return `${head(site, locale, local(issue, "title", locale) + " — " + date(issue, locale), local(issue, "description", locale), issuePath(issue, locale), issuePath(issue, other))}
<body class="reader-page" data-locale="${locale}" data-reader="${issue.slug}" data-pages="${issue.pages}">
<a class="skip" href="#reader">${t.skip}</a>
<header class="reader-header"><a class="back-link" aria-label="${t.archiveBack}" href="${homePath(locale)}#library">${icon("back")}<span>${t.archiveBack}</span></a><a class="reader-brand" href="${homePath(locale)}" translate="no">${t.publication}</a>${languageSwitch(locale, issue)}</header>
<main id="main"><div class="reader-heading"><div><span>${esc(date(issue, locale))}</span><h1>${esc(local(issue, "title", locale))}</h1></div><div class="reader-actions"><button type="button" id="open-contents" class="text-button">${icon("list")}<span>${t.contents}</span></button><button type="button" id="share-issue" class="icon-button" aria-label="${t.share}">${icon("share")}</button><a class="icon-button" href="${pdf(issue)}" download="aarogyadarshini-${issue.slug}.pdf" aria-label="${t.download}">${icon("download")}</a>${saveButton(issue, t, "reader-save")}</div></div>
<section class="reader-shell" id="reader" aria-label="${t.readerTitle}"><div class="reader-tools"><div class="page-choice"><label class="sr-only" for="page-select">${t.pageSelect}</label><select id="page-select" name="page">${Array.from({ length: issue.pages }, (_, i) => `<option value="${i + 1}">${t.page} ${i + 1} / ${issue.pages}</option>`).join("")}</select></div><div class="zoom-controls"><button class="icon-button" id="zoom-out" type="button" aria-label="${t.zoomOut}">${icon("minus")}</button><button id="zoom-reset" type="button" aria-label="${t.fitPage}"><span id="zoom-level">100%</span></button><button class="icon-button" id="zoom-in" type="button" aria-label="${t.zoomIn}">${icon("plus")}</button></div><div class="reader-display-controls"><button class="icon-button" id="reader-theme" type="button" aria-label="${t.dark}" aria-pressed="false">${icon("theme")}</button><button class="icon-button" id="fullscreen" type="button" aria-label="${t.fullscreen}">${icon("fullscreen")}</button></div></div>
<div class="reader-instructions"><span>${t.readerHint}</span><span class="resume-note" id="resume-note" hidden></span></div><div class="page-loading" id="page-loading" role="status" hidden>${t.pageLoading}</div><div class="page-error" id="page-error" role="alert" hidden><p>${t.pageError}</p><button class="button button-secondary" id="retry-page" type="button">${t.retry}</button><a href="${pdf(issue)}">${t.download}</a></div><div class="page-viewport" id="page-viewport" tabindex="0" aria-label="${t.readerTitle}"><img id="magazine-page" src="/assets/reader-placeholder.svg" alt="${esc(date(issue, locale))} — ${t.page} 1" width="1545" height="2000" fetchpriority="high"></div>
<div class="reader-bottom-nav"><button type="button" id="previous-page" aria-label="${t.previous}">${icon("back")}<span>${t.previous}</span></button><span id="page-status" role="status" aria-live="polite">1 / ${issue.pages}</span><button type="button" id="next-page" aria-label="${t.next}"><span>${t.next}</span>${icon("arrow")}</button></div>
<noscript><p class="nojs-reader">${t.readerNoJs} <a href="${pdf(issue)}">${t.download}</a></p></noscript><div class="reader-help"><p>${t.languageNote}</p><p>${t.medical}</p></div></section></main>
<dialog id="contents-dialog" aria-labelledby="contents-title"><div class="dialog-heading"><h2 id="contents-title">${t.inside}</h2><form method="dialog"><button class="icon-button" aria-label="${t.close}">${icon("close")}</button></form></div><p>${esc(local(issue, "title", locale))}</p>${articleList(issue, locale)}<a class="dialog-download" href="${pdf(issue)}" download="aarogyadarshini-${issue.slug}.pdf">${icon("download")}${t.download}<small>${issue.sizeMB}&nbsp;MB</small></a></dialog>${clientCopy(locale)}</body></html>`;
}

export function render404(site, locale) {
  const t = copy[locale];
  return `${head(site, locale, t.notFound, t.notFoundHelp, homePath(locale), homePath(locale === "en" ? "te" : "en"))}<body class="not-found-page" data-locale="${locale}"><header class="site-header container"><div class="masthead">${brand(locale)}${languageSwitch(locale)}</div></header><main class="not-found container"><p>404</p><h1>${t.notFound}</h1><p>${t.notFoundHelp}</p><a class="button button-primary" href="${homePath(locale)}#library">${t.issues}</a></main>${clientCopy(locale)}</body></html>`;
}
