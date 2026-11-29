# Verification — English / Telugu mobile redesign

29 November 2026. Local browser and build checks; the site has not been deployed. No production loading time or Lighthouse score is claimed.

## Source and build

- English is generated at `/`, Telugu at `/te/`, with both localized readers and RSS feeds. The language links are ordinary anchors and work without JavaScript.
- `npm run build` and `npm run check` pass: 162 internal links/assets, all localized readers, both source PDF hashes, and the 25 MiB per-file hosting limit.
- Production URL generation with `SITE_URL=https://example.com` also passes. The final build is restored to local preview/noindex mode.
- English homepage HTML is approximately 17.7 KB raw / 4.5 KB gzip. Homepage HTML + full CSS + JavaScript is approximately 71 KB raw / 15.4 KB gzip, excluding images and fonts. These are file sizes, not page-load measurements.
- The headline font was reduced from 129 KB to 23 KB. Both fonts are local assets with included SIL Open Font Licenses. Browser resource inspection confirmed no external font host requests.
- Both 52-page source PDFs remain unchanged. The current Telugu-route download completed and its SHA-256 matches the supplied original.

## Browser checks

- Chromium screenshots inspected for desktop (1440×1000) and phone (390×844). English and Telugu homepages have no horizontal document overflow at 320, 360, 390, 768, 1024, and 1440 pixels. Both readers also fit 320-pixel screens.
- At 390×844, the complete primary reading action appears in the first viewport. Phone bottom navigation and paging remain visible while reading or browsing.
- The language switch updates the page language, headings, labels, feedback, and accessible names. Reader page number, archive search, and saved filter survive language switching.
- Bookmark filtering, shared bookmarks between language routes, saved counts, English/Telugu searches, article-title metadata search, sort persistence in the URL, empty search and reset all pass.
- With JavaScript disabled, navigation between English and Telugu and original PDF links remain available. Interactive reading controls require JavaScript.
- Contents dialog opens, Escape closes it, and selecting the joint-pain article opens page 17. The native modal handles focus containment and restoration.
- Reader page selection, first/last-page disabled states, last-page persistence, and background persistence pass. Zoom is proportional to available image width: a 380-pixel phone page becomes 570 pixels at 150%. The 400% limit disables further enlargement; sideways scrolling stays inside the viewer.
- A deliberately aborted page-image request displays a retry state. Removing the failure and selecting “Try again” successfully loads the page. PDFs remain deferred until explicitly requested.
- The Telugu custom missing-page route returns HTTP 404 with `lang="te"`. The expected aborted-request and missing-page console messages are intentional test cases, not unhandled application exceptions.

## Review and limits

Source review using the installed web-design-guidelines skill covered semantic buttons/links, icon labels, form labels, focus visibility, modal behaviour, loading/error feedback, translated state, reduced motion, image dimensions, local fonts, URL state, and safe-area-aware phone navigation. A missing accessible label on the phone reader’s back link was fixed during review.

Not tested on a physical phone, Safari, Firefox, or production hosting. Local preview does not apply Cloudflare’s `_headers`; production security headers and caching still require deployment verification. Native sharing and desktop fullscreen remain browser-dependent. Original page images retain the publisher’s printed artifacts, including legacy-font defects. Website language switching does not translate the PDF. Search covers catalogue and verified contents metadata, not full article text.

Screenshots are in `output/playwright/v2-*` and are excluded from Git. Representative rendered pages were visually inspected; no claim is made that every page of both issues was reviewed.
