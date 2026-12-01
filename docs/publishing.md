# Publishing a new fortnightly issue

1. Keep the final, approved PDF unchanged at `public/issues/YYYY-MM-DD/original.pdf`. Keep each asset below 25 MiB for the planned static host; larger originals need object storage.
2. Use `node scripts/import-issue.mjs /absolute/path/to/issue.pdf YYYY-MM-DD` to render a 900px-wide WebP cover with blank print margins trimmed and full-size numbered reader pages. The importer records the cover dimensions in the issue’s `source.json`. Add metadata to `content/issues.json`: `slug`, `published`, volume/issue numbers, page count, cover path, Telugu title/description/tag and the English companion fields. `dateLabel` is Telugu; `dateEnglish` is English. Keep topic metadata only if useful for the optional reader; the homepage no longer displays an article list.
3. Record the original’s byte length and SHA-256 in `content/sources.json`. The check verifies source originals; it does not rewrite PDFs or translate publication pages.
4. Run `npm run build` and `npm run check`. Open the English and Telugu versions. Inspect phone and desktop layouts, hover/focus highlighting, both PDF actions, the first and last reader pages, About/FAQ text and both YouTube links. A source/build pass alone does not verify visual layout or browser interactions.
5. Commit approved source changes. Build and deploy `dist/` with `SITE_URL` set to the final HTTPS origin. No production deployment is configured in this checkout yet.

## Six-month public window

Every build calculates a cutoff six calendar months before its date in `Asia/Kolkata`. The cutoff day and today are inclusive; future-dated issues stay unpublished. Calendar month ends clamp to the last valid day. The active issues are copied to `dist/`; expired issue directories, originals and page images are not copied. Local source assets and private Git history are preserved.

Publishing a new issue must include rebuilding and redeploying; this advances the public window. If publication pauses, rebuild/redeploy when an edition needs to expire. There is no per-request cleanup service. A CDN may briefly retain already-cached responses according to its cache settings.

For an audit, use `BUILD_DATE=YYYY-MM-DD npm run build` and inspect `dist/library.json`. Restore an ordinary preview build afterwards. An empty window renders an empty library without republishing old issues.

## Text, channels and SEO

Homepage copy lives in `content/copy.json` as reviewed English/Telugu pairs. The build renders English at `/` and Telugu at `/te/`. The website switch does not translate PDF contents.

The publisher supplied these exact channels:

- `https://www.youtube.com/@aarogyadarshini/videos`
- `https://www.youtube.com/@DrPavushettySreedhar`

Channel URLs and entity attribution live in `content/site.json`. There is no embedded video player or YouTube API dependency. Add individual videos only after checking their titles, source channel and URLs; do not invent statistics or descriptions.

The YouTube section displays the three curated entries in the channels’ `videos` arrays. Each entry needs a verified watch URL, short Telugu `title` and `titleEnglish`, `sourceTitle`, local `thumbnail`, thumbnail `width` and `height`, and `duration`. Update asset receipts in `content/youtube-sources.json` when changing artwork; see `docs/design-sources.md` for the selected sources. These entries do not refresh automatically.

Use the final `SITE_URL` on production builds. Preview builds intentionally disallow indexing. See `docs/seo.md` before deployment.
