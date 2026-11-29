# ఆరోగ్యదర్శిని · Aarogyadarshini

A static, mobile-first website for the free digital editions of the Aarogyadarshini health fortnightly, edited and published by Dr. Pavushetty Sreedhar. English is the default website language, with a complete Telugu interface at `/te/`. The original magazine pages remain in Telugu. Includes the two supplied November 2026 issues, each with 52 pages, and the supplied anniversary images.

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

## What works

- English and Telugu static pages, an explicit language switch, localized metadata search, date sorting, and saved issues. Language switching retains the selected page and archive filters.
- Both complete 52-page editions; one prepared WebP page is requested at a time.
- Phone-first reading actions, a thumb-reachable bottom navigation, a contents dialog, fixed phone paging controls, page selector, keyboard arrows, enlargement up to 400%, dark reader background, fullscreen on supported desktop browsers, and page-specific sharing.
- Resume position, bookmarks, and reader background saved in the reader's browser. These do not sync between devices.
- Original, unchanged PDF downloads. The supplied PDFs contain legacy Telugu text encoding; the reader preserves the visual pages without claiming searchable article text.
- HTML catalogue and PDF links work without JavaScript. Interactive page turning needs JavaScript.
- Localized RSS, production canonical and language alternate URLs, sitemap, custom 404 pages, and security headers for Cloudflare Pages. Typography is self-hosted; there are no external font requests.

## Cost and deployment

See [the architecture and cost plan](docs/architecture.md) and [the fortnightly publishing guide](docs/publishing.md).

Build command: `npm run build`. Output directory: `dist`. Set `SITE_URL` to the final HTTPS origin, for example `https://your-domain.example` with no trailing slash, when connecting Cloudflare Pages. This creates correct canonical URLs, absolute RSS links, and sitemap. Without it, builds deliberately send `noindex` and disallow crawling as a preview safeguard. **No deployment has been performed.**

There is no API, server function, database, login, tracking service, or payment integration. Ordinary reading needs only CDN-served static files.

## Content and provenance

`content/issues.json` is the catalogue. `content/site.json` holds identity and site configuration. `public/issues/<date>/original.pdf` preserves each supplied PDF; `content/sources.json` records its SHA-256. The corresponding `pages/` images and `cover.webp` are prepared locally once. The build only copies assets and generates HTML.

`scripts/i18n.mjs` holds paired English/Telugu interface copy. Issue titles, descriptions, tags, and contents links have English companion fields in the catalogue. `scripts/render.mjs` renders both languages. Fonts include their SIL Open Font License files in `public/assets/fonts/`. See [the design direction](docs/design-direction.md) for the redesign decisions and references.

The original publications include printed subscription prices and advertising. The website presents the **digital editions** as free, per the publisher's instructions. All publication assets retain their owners' rights; no open-source content license is assumed.
