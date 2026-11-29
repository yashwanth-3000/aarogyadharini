# ఆరోగ్యదర్శిని · Aarogyadarshini

A static website for the free digital editions of the Aarogyadarshini health fortnightly, edited and published by Dr. Pavushetty Sreedhar. Its centered hero and fanned magazine cards follow the supplied layout reference while retaining the original cream/orange palette and typography, with English as the default website language and a Telugu switch at `/te/`. The magazine pages remain in their original Telugu. Includes the two supplied November 2026 issues, each with 52 pages, and the supplied anniversary images.

## Run locally

Requires Node.js 22 or newer. No package installation, framework, or runtime dependencies.

```sh
npm run dev
```

Open http://127.0.0.1:4173. After changing source, rebuild with `npm run build` and reload. `npm run preview` serves an existing build. This is a development server, not a production server.

```sh
npm run build
npm run check
```

A clean outline SVG redraw of the supplied winged medical emblem is used for the shared header/footer brand and browser icon. The hero opens the latest issue directly, without a search form. Its five static cards link to the two real issue covers and three articles from the latest edition; they do not represent five different issues. A short CSS opening sequence fans the cards out; hover/focus interactions lift the selected card. Reduced-motion preferences disable animation.

## What works

- English and Telugu catalogue and reader, direct links to the latest issue, date sorting, and shared saved issues. Language switching preserves the selected reader page.
- Both complete 52-page editions; one prepared WebP page is requested at a time.
- Page selector, previous/next buttons, keyboard arrows, zoom, dark reader background, fullscreen where supported, page-specific sharing.
- Resume position, bookmarks, and reader background saved in the reader's browser. These do not sync between devices.
- Original, unchanged PDF downloads. The supplied PDFs contain legacy Telugu text encoding; the reader preserves the visual pages without claiming searchable article text.
- HTML catalogue and PDF links work without JavaScript. Interactive page turning needs JavaScript.
- RSS, production canonical URLs and sitemap, custom 404, security headers for Cloudflare Pages.

## Cost and deployment

See [the architecture and cost plan](docs/architecture.md) and [the fortnightly publishing guide](docs/publishing.md).

Build command: `npm run build`. Output directory: `dist`. Set `SITE_URL` to the final HTTPS origin, for example `https://your-domain.example` with no trailing slash, when connecting Cloudflare Pages. This creates correct canonical URLs, absolute RSS links, and sitemap. Without it, builds deliberately send `noindex` and disallow crawling as a preview safeguard. **No deployment has been performed.**

There is no API, server function, database, login, tracking service, or payment integration. Ordinary reading needs only CDN-served static files.

## Content and provenance

`content/issues.json` is the catalogue. `content/site.json` holds identity and site configuration. `public/issues/<date>/original.pdf` preserves each supplied PDF; `content/sources.json` records its SHA-256. The corresponding `pages/` images and `cover.webp` are prepared locally once. The build only copies assets and generates HTML.

The original publications include printed subscription prices and advertising. The website presents the **digital editions** as free, per the publisher's instructions. All publication assets retain their owners' rights; no open-source content license is assumed.
