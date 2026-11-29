# Verification — 29 November 2026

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
