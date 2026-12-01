# Search visibility and publication metadata

## Implemented

- Crawlable English and Telugu HTML with explicit document languages, one clear H1, descriptive section headings, an expanded About section and native reader FAQs.
- Descriptive homepage and issue titles/descriptions. The publication name is Aarogyadarshini / ఆరోగ్యదర్శిని; the editor is Dr. Pavushetty Sreedhar. No invented keywords, awards, medical outcomes or channel statistics.
- With `SITE_URL`: self-canonical pages, reciprocal English/Telugu alternates, an English `x-default`, social URLs/locale and issue-specific cover images, sitemap and an indexable robots file.
- JSON-LD describes the publisher, editor, Telugu periodical, current issue collection, original PDF encodings and the visible FAQ. Publisher and personal YouTube channels are attributed to their respective entities. Structured-data validity does not guarantee a particular search appearance.
- Only active six-month editions enter the public HTML and sitemap. Missing/expired routes have a custom 404; error pages are `noindex` and have no canonical to the homepage.
- PDFs have descriptive download filenames and explicit view/download links. The supplied print text uses legacy glyph encodings; no searchable Unicode article body is claimed.

## Deployment requirement

Set `SITE_URL=https://your-final-origin.example` without a trailing slash and deploy the resulting `dist/`. Without a final origin, the local preview is intentionally `noindex,nofollow` and has no production sitemap/JSON-LD. No public deployment, Search Console verification, indexing request or search-ranking measurement has been performed.

After deployment, verify the live HTTP status, cache/security headers, robots file, sitemap, canonical/language links, PDFs and structured data at the actual origin. Use the publisher’s verified account for Search Console. Rebuild/redeploy whenever the six-month archive advances.

## Editorial sources

- Publisher background: [Aarogyadarshini’s existing website](https://arogyadarshini.com/).
- Name, editor, Telugu fortnightly registration and 2015 registration date: [Press Registrar General of India publication listing](https://prgi.gov.in/registration-title-details-data/0b90c00c-e74b-11ee-ab0e-00155d022d0b).
- Channel URLs: explicitly supplied by the publisher in this conversation. YouTube’s returned public page confirmed the Dr. Pavushetty Sreedhar channel title; the web fetch did not expose the full video lists. No video counts or recent-upload claims were added.

Implementation references: [Google localized page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [MDN relational selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/:has).
