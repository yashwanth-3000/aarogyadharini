# Verification — 29 November 2026

## Current follow-up: full collection from the supplied reference

The clarified reference is the full collection grid: all ten PDFs appear in normal rows, five columns on desktop, three on tablets and two on phones. Removed the uncommitted horizontal shelf, arrow controls and navigation JavaScript. Covers have small corner radii; compact titles/dates and quiet View PDF / Download links are centered underneath. There is no pagination, carousel or show-more step. Existing colors and typography remain. This follows the reference's collection arrangement without adding prices, ratings, background lines or extra controls.

Build and integrity checks pass. Both locale outputs contain all ten covers and original-PDF view/download actions. Other homepage sections and their styles remain unchanged. Browser screenshots and measured mobile overflow remain blocked by the existing local-preview policy; no visual execution is claimed.

## Earlier follow-up: simplified magazine archive

Reduced the whole catalogue to a heading, brief description and a quiet three-column cover grid (two columns on phones). Each entry shows only its cover, title, date, View PDF link and Download link. Removed the issue-count badge, sorting controls/handler, latest/volume labels, page/file-size metadata, document icons, cover shadows and colored/outlined action buttons. Download filenames and original-PDF destinations are preserved; the file size remains available in the download link's accessible name. Both links retain at least 44px height. No new library, runtime request or image is added.

Build/integrity checks pass. Other homepage sections, palette and hero remain unchanged. As before, source checks do not establish visual rendering: browser screenshots and measured mobile overflow remain unavailable under the existing policy.

## Earlier follow-up: complete cover-led catalogue layout

Replaced the full-width horizontal issue rows with a cover-led magazine grid: four columns on large desktops, three on narrower screens, and two on phones. Covers are the leading element, followed by the latest badge or volume/issue label, title, date, page count/file size and distinct View PDF / Download PDF actions. Phone actions stack into full-width targets of at least 44px. The section header now groups the count beside the title and incorporates the sort controls without a separate full-width toolbar. Adapted 21st.dev's retrieved Product Listing Card composition to native HTML/CSS; see `docs/design-sources.md`.

Build and integrity checks pass: ten issues, 574 internal links/assets, ten original PDF hashes, 588 output files and about 63.3 KB raw combined homepage HTML/CSS/JavaScript. Both locale outputs were checked for all ten cards, unique/linked heading IDs, localized visible text, original-PDF view/download actions and a single latest badge. Source comparison confirms all other homepage sections and their styles, including the hero, are unchanged. No runtime dependency or image was added.

Browser visual verification remains blocked by the existing policy. The new responsive layout is implemented and source-checked; no new website screenshots or measured phone overflow are claimed.

## Earlier follow-up: library heading and sort controls

Simplified the library introduction, grouped the count into a compact badge, and replaced the native dropdown with visible Newest first / Oldest first radio options. Phones receive two equal-width touch targets. The controls use the existing sort handler, native radio keyboard behavior, checked styling and explicit keyboard focus. Sorting is still omitted for zero/one issue. Catalogue cards and other sections are unchanged. 21st.dev's metadata-only segmented-control search informed this choice; no component-code retrieval or AI generation was used.

Build/integrity checks pass at about 63.4 KB raw combined homepage HTML/CSS/JavaScript. A JavaScript smoke check confirmed both chronological orders across all ten cards; both locale outputs include two labelled native radios with newest selected. This is not a browser interaction test. The existing browser policy still prevents screenshots and measured mobile layout verification.


## Earlier follow-up: 21st.dev YouTube section and supplied archive

Rebuilt the YouTube section using the composition of the Video Thumbnail Player retrieved through 21st.dev MCP, adapted to native HTML/CSS. Both channels now have their actual avatars, a verified video thumbnail with play affordance and duration, a short bilingual topic title, and distinct Browse videos / Visit channel actions. Video links open the verified original on YouTube. There is no iframe, autoplay, React runtime or background YouTube request. Four lazily loaded local WebP assets total 157,058 bytes; source receipts and design attribution are in `content/youtube-sources.json` and `docs/design-sources.md`.

Imported eight newly supplied volume-12 PDFs (issues 16–23, July–October). The supplied issue 24 matches the existing November original by SHA-256 and is not duplicated. All eight covers were rendered and visually checked for edition dates. Representative final-page WebPs from July, August, September and October were visually inspected. Original PDFs remain unchanged; large print TIFFs are not served. The archive now has ten real issues and 520 reader images. The existing hero layout, typography, palette and animation CSS are retained; its five preview images now show five distinct issue covers instead of article pages.

Build/integrity checks pass: 574 internal links/assets, ten original PDF hashes, 588 output files, all assets below 25 MiB, and about 63.1 KB combined homepage HTML/CSS/JavaScript (images/PDFs excluded). This is a source-size budget, not a load-time measurement. English and Telugu output checks cover unique IDs, localized text, video destinations and local images. The six-month archive tests remain passing.

Browser visual verification remains blocked by the existing preview security policy. No newly rendered website screenshots, executed hover/touch checks or measured phone overflow are claimed. The local static preview is rebuilt for user review; no production deployment is performed.

## Earlier follow-up: compact issue catalogue

Replaced the two narrow cover cards with full-width magazine rows. Each entry groups its cover, publication date, title, page count and file size, with a filled View PDF button and a separate outlined Download PDF button. The latest badge sits beside the date rather than over the cover. On phones, the cover and details share the first row and both actions occupy a separate full-width row with at least 46px touch targets. The heading now groups the issue count and labelled native sort control; sorting is omitted when fewer than two issues are available. Existing colors, typography, hero markup, hero CSS and animations are unchanged. Background grid lines remain absent.

Build and integrity checks pass: 182 internal links/assets, both original PDF hashes, 128 output files and about 44.8 KB combined homepage HTML/CSS/JavaScript. Both language outputs were parsed for unique IDs, correctly linked issue headings, localized text, dated entries and separate PDF actions. Source comparison confirms the hero template and hero CSS are unchanged. No runtime dependency, database, storage or extra image was added.

Browser visual verification remains blocked by the existing preview security policy. Responsive styles were reviewed in source; no new screenshots, measured mobile overflow, or executed browser interactions are claimed.

## Earlier follow-up: restore the earlier hero only

Restored the cream/orange centered headline and five-card fan from the earlier `cbb52a8` hero. The latest cover is centered, alongside the previous cover and three actual article-page previews. Removed the new dark hover scrim; retained a small PDF affordance on hover/focus and direct original-PDF links (with page fragments for article previews). The removed reading CTA is not reintroduced. The current aligned catalogue, About, FAQ, SEO, YouTube channels, storage removal and six-month retention are preserved. The prior CSS entrance is restored; the pronounced hover lift is not reintroduced. Browser visual verification remains blocked by the existing policy. Earlier performance/image figures below describe that earlier revision, not this restored five-image hero.


## Current revision: free six-month PDF library

The hero now renders only actual issue covers and links directly to each original PDF. Pointer hover or keyboard focus applies a dark scrim behind the fan, dims the other covers and reveals “View PDF” on the selected cover. Touch layouts keep that label visible. The previous fan entrance/lift sequence and reading CTAs were removed. The catalogue has consistent title space and explicit document/download icons with labelled buttons. Save controls and all local/session storage were removed, as were the homepage article list, history block and RSS output.

A detailed bilingual About section explains the publication/editor, original PDFs, six-month retention, free access and language options. A visible native FAQ supports reader questions. Both YouTube channels supplied by the user are linked, attributed to Dr. P. Sreedhar, without video embeds or API requests. Publication facts are sourced in `docs/seo.md`; no channel statistics or medical claims were invented.

Build-time retention was checked at the current date, a future date with one expired issue, and a fully empty window. Expired directories/PDFs/readers were absent from `dist/` and the production sitemap; private originals still match their receipts. Unit assertions cover inclusive cutoffs, future exclusion and leap-year/month-end clamping. Production English/Telugu builds were parsed for canonical/hreflang/x-default links, valid JSON-LD, publication/FAQ data, channel attribution and noindex error pages. The final build is restored to the current preview date.

Both-language HTML checks cover unique IDs, no untranslated English-page Telugu apart from the language switch, direct PDF hero links, a single high-priority cover, no article images/PDF preloads in the homepage, and removed features. Build/integrity checks pass. Homepage HTML is about 14.2 KB raw / 4.1 KB gzip; combined HTML/CSS/JS about 41.7 KB raw, excluding images/PDFs. The two hero covers total about 193 KiB, down from about 982 KiB for the previous cover/article fan; these are source asset sizes, not measured load times.

**Visual verification limit:** the existing local-browser security block still prevents new browser screenshots, executed hover/touch interactions and measured mobile overflow checks. Source/build/HTTP checks do not establish visual rendering or production performance. No deployment has been performed.


## Current revision: original styling with fan layout and motion

Per the user’s correction, only the reference’s centered/fanned arrangement is retained. The original cream `#fbf7f4`, ink `#30302e`, orange `#ff8758`, native sans-serif typography and 650 headline weight are restored, along with the earlier headline/description and rectangular orange CTA. The reference’s black header/background, white text, italic phrase and outlined pill button are removed. The SVG logo uses its normal blue without a brightness filter.

CSS adds one short entrance: the copy settles in and the five cards spread from a centered stack with a small stagger. Pointer hover lifts a card and nudges the CTA arrow; keyboard focus lifts the selected card and cancels its entrance animation. The entrance uses backwards fill, so it releases transform control when finished and does not override subsequent hover/focus transforms. There is no continuous motion or animation dependency. Reduced-motion preferences disable all animations/transitions and display the final fan immediately.

Build and static checks pass; local browser access remains blocked by the prior preview policy. Actual animation playback, screenshots and mobile rendering have not been newly verified.

## Earlier revision: centered fan hero reference

The hero follows the newly supplied screenshot: dark background, centered two-line headline with a muted italic phrase, brief description, one outlined pill CTA, and five overlapping cards. The latest cover is centered and upright; the previous cover and three real article pages fan out around it. Every card links to its actual issue or page. There are still two actual editions. Header colors match the hero, while the catalogue below retains its cream bookstore style. English, Telugu, SVG branding and the removal of search are retained.

The fan uses responsive CSS transforms, smaller dimensions on phones, visible keyboard focus and reduced-motion handling; no new JavaScript, dependency, backend or database was added. Article preview cards reuse existing static page images at low fetch priority, and the latest cover is the sole high-priority image. No full PDFs are preloaded. Five hero images total about 982 KiB before transfer headers/caching; this is an asset-size figure, not a measured loading time.

Build/link integrity, English/Telugu text and hero structure checks passed. This revision remains unverified in a browser because the local preview security block still applies; no screenshots, measured overflow or executed interactions are claimed.

## Earlier revision: supplied emblem and hero follow-up

At the user’s request, the supplied emblem is redrawn as a transparent outline vector in `public/assets/logo.svg`, with swept wings, an open circular shield and the medical staff/serpents. This SVG is reused in the header, footer, reader and 404 pages and favicon. Neither the generic book logo nor the screenshot PNG is used. The hero now uses a direct latest-issue CTA, an all-issues link and a larger cover stage with date/title; the ambiguous issue/volume numbers were removed from the hero. The search form, search JavaScript and obsolete empty-state search copy were removed. Saved filtering, date sorting, localized links and PDF downloads remain.

Build and static integrity checks pass: 194 internal links/assets, both original PDF hashes, all assets under 25 MiB, and 51.8 KB raw combined homepage HTML/CSS/JavaScript. The logo is a code-native SVG redraw, with no embedded bitmap, scripts or external references. Generated pages were checked for the shared logo, SVG browser icon, both language links, absence of search inputs, and English visible-text coverage. Browser visual verification remains unavailable under the existing preview security block; no new screenshots or measured mobile overflow results are claimed.

## Earlier revision: supplied bookstore reference

The catalogue now follows the supplied screenshot: a compact header, cream background with subtle column guides, orange controls, left-aligned split hero with search, straight magazine covers, and a charcoal editor section. The layout uses the two real supplied issues and existing editor/history assets. English remains the default; `/te/` renders Telugu. Search submission moves to the results heading; saved issues, sorting, article links and the original one-image-at-a-time reader are retained.

Build and integrity checks pass for 174 internal links/assets, both source PDF hashes, the static asset size limit, and a 52.9 KB raw HTML/CSS/JavaScript budget. Generated English and Telugu homepages, both readers and 404 pages were parsed to verify unique IDs and English visible-text coverage; both homepage URLs return HTTP 200. There is one search input per homepage, one priority image, and no PDF preload. Mobile styles cover 320px and up, with a stacked hero, two-column covers and touch controls; this is a source-level implementation check, not a measured visual result.

**Visual verification limit:** local browser access remains blocked by the browser security policy, so this revision has no new browser screenshots, interaction execution, measured overflow results or cross-browser validation. The browser observations below apply only to the earlier original design.

## Earlier language-only revision

Language-only follow-up: the rejected redesign was reverted. The original templates now generate English at `/` and Telugu at `/te/`, with localized reader pages and a header language switch. Build and source checks pass for 166 internal links/assets and both original PDF hashes. English visible text was checked for untranslated Telugu outside the language selector. The original hero, covers, sections and reader layout are retained; only language controls and text-fitting rules were added. This follow-up was not visually browser-tested because browser access to the local preview was blocked by the browser security policy. Browser checks below describe the earlier original version, not a new visual validation of the language addition.

Local browser and source checks. The site has not been deployed, and no production latency or Lighthouse score is claimed.

## Source/build checks

- `npm run build` and `npm run check` passed: 75 internal links/asset references, both original PDF SHA-256 receipts, all output assets below the 25 MiB Pages limit.
- Both default preview and `SITE_URL=https://example.com` production-URL generation were built and checked; the final local build was restored to preview/noindex mode.
- Homepage HTML is 14.6 KB raw, about 3.6 KB gzip. Homepage HTML + entire CSS + JavaScript is 41.8 KB raw. These figures exclude images and PDFs and do not represent a measured page-load time.
- Both supplied PDFs have 52 pages. All 104 prepared page images exist. The originals in the repository match the supplied PDFs byte for byte.

## Chromium browser checks

- Screenshots inspected at 1440×1000 desktop and 390×844 phone sizes. No horizontal document overflow at widths 320, 390, 768, or 1440 pixels.
- All homepage images loaded, including the publication-history collage. Full-page screenshot capture uses reduced-motion preference for deterministic scrolling.
- Telugu search returns the correct Diwali issue. Date sort, empty search, reset, save button, saved-issues filter and browser persistence work.
- Deep link `?page=7`, next page, direct selection, first/last-page disabled states, zoom and isolated horizontal pan work. Reader background and last page persist across navigation.
- A direct article link to page 17 fetched only `pages/17.webp` among magazine images. Full PDFs were not automatically fetched by catalogue or reader browsing.
- PDF download completed, with its downloaded bytes independently SHA-256 matched to the supplied original.
- The previous issue's last page loads and disables next-page navigation.
- With JavaScript disabled, both catalogue PDF-download links remain available. Interactive image-page navigation requires JavaScript.
- Missing-page navigation returns HTTP 404 and the custom page. Console inspection before the intentional 404 had zero errors or warnings; the expected missing-resource response is not an application failure.

## Limits

Not tested in Safari, Firefox, a physical phone, or production hosting. The local preview server does not apply Cloudflare's `_headers`; those need deployment verification. Fullscreen and native sharing depend on browser support and are not claimed verified across devices. Representative rendered pages were visually inspected, not every page of both publications. Existing print artifacts, including garbled glyphs in original page headers, remain intact. The web catalogue searches metadata, not article-body text.

Local screenshots are in `output/playwright/` (excluded from Git): desktop and phone homepages, library, and reader states. They are QA artifacts, not publication assets.
