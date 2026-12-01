# ఆరోగ్యదర్శిని · Aarogyadarshini

A free digital library for the Aarogyadarshini Telugu health fortnightly, edited and published by Dr. Pavushetty Sreedhar. English is the default at `/`, with Telugu at `/te/`. Existing English links under `/en/` still work. PDFs remain in their original Telugu.

The five covers in the hero open their original PDFs. The library starts with a moving book carousel that opens on the latest issue and includes links to view and download the selected PDF. Earlier covers appear in a responsive grid that shows every edition within the archive window. Each reader has its own PDF download.

## Run

Requires Node.js 22 or newer. No package installation or runtime dependencies.

```sh
npm run dev
```

Open `http://127.0.0.1:4173/`. Rebuild with `npm run build` and refresh after source changes. `npm run preview` serves an existing build.

```sh
npm run build
npm run check
```

## Publication and retention

`content/issues.json` holds publication metadata; `content/copy.json` holds the English/Telugu homepage text; `content/site.json` holds identity and the two publisher-supplied YouTube channel links.

Only issues published within the previous **six calendar months**, through the build date in India, are included in `dist/`. Expired and future editions are excluded from the public HTML, sitemap, PDFs and reader assets. `dist/library.json` records the build date and cutoff. Private source files and Git history are preserved; the build does not delete originals.

Rebuild and deploy when publishing a new issue so the public window advances. An already-deployed static site cannot remove old files without another deployment. `BUILD_DATE=YYYY-MM-DD` supports reproducible retention checks.

The original PDFs are fetched only after a visitor chooses a PDF link. The image reader requests one selected page at a time and supports page links, zoom, a temporary background setting, sharing and fullscreen where available. It does not store bookmarks, preferences or reading position.

## About, YouTube and search visibility

The homepage explains the publication, editor, free access, language options and retention policy. Its reader FAQ is visible HTML. The YouTube section links three selected videos and both publisher-supplied channels. It uses local thumbnails.

Production builds add localized titles/descriptions, canonical and reciprocal language links, Open Graph/social metadata, JSON-LD for the publication/editor/issues/FAQ and a sitemap. See [SEO notes](docs/seo.md). Set `SITE_URL` to the final HTTPS origin without a trailing slash. Without it, previews intentionally remain `noindex`.

No deployment has been performed. Build command: `npm run build`; output: `dist`. There is no database, payment service, login, tracking script or request-time application server. See [architecture](docs/architecture.md), [publishing](docs/publishing.md) and [verification](docs/verification.md).

## Original content

`public/issues/<date>/original.pdf` preserves each supplied PDF. `content/sources.json` records its SHA-256. The original magazines include print prices and advertising; digital access here is free. Publication assets retain their owners’ rights. No open-source content licence is assumed.
