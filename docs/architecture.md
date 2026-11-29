# Static publishing with low ongoing cost

## Decision

Use static HTML, CSS and small browser JavaScript. Generate English as the default UI and Telugu at `/te/`. Both language routes share the same PDF/page assets and browser reading preferences, so bilingual navigation adds no translation API, database, or request-time compute. Store issue metadata in Git. Generate page images when an issue is published; serve them and the originals from a CDN. A new issue every 15 days means roughly 24–25 updates annually, so rebuilding on publication is a better starting point than querying a database for every visitor.

```text
Publisher's PDF → one-time local image preparation
               → issue metadata + static assets in private Git
               → static build → Cloudflare Pages CDN → readers

Browser storage → saved issues, last page, reader background
```

The reader requests only the selected image. It does not embed or automatically fetch a whole 19–20 MB PDF. Original files are fetched only when a visitor chooses the PDF link. There is no per-reader application execution or database query. CDN delivery still involves hosting infrastructure; “no runtime server” refers to our application.

## Database

**Start without one.** `content/issues.json` stores publication dates, volume/issue numbers, titles, cover paths, page counts, and manually verified contents links. Git supplies version history and recovery. This is metadata storage, not a multi-user database.

Reader preferences remain on each device. There are no reader accounts or subscriptions. Adding a managed database now would introduce credentials, backups, authentication, and quotas without serving a current requirement.

If a browser-based publishing dashboard is wanted later, start with a Git-backed editor that commits the catalogue and triggers a build. Add D1/SQLite only if editorial workflows need concurrent durable records; continue generating public pages so a database is not in the reading path. Avoid storing large PDFs as database blobs.

## Hosting cost

Checked 29 November 2026 against official Cloudflare documentation:

| Component | Initial choice | Cost boundary |
| --- | --- | --- |
| Website and page delivery | Cloudflare Pages static hosting | Free and unlimited static-asset requests under current pricing; no Functions used |
| Database | None | No database service charge |
| Application compute | Build on publication | No request-time application compute |
| Domain | Existing domain or a new one | Registrar renewal separate; not purchased or configured here |
| Large archive later | R2 Standard storage, custom domain | Currently 10 GB-month free, 1 million Class A and 10 million Class B operations/month free; storage and operations beyond allowances are billed, direct egress free |

This is a $0/month hosting starting plan, not a promise of zero total cost forever. It excludes domain registration, optional services, and future changes to provider terms. No paid services are enabled.

The two current issues and their prepared images occupy about 72 MB combined on disk. At a similar size and 24 issues/year, plan for roughly 0.85 GB/year of publication assets. This is a projection from the supplied files, not a measured annual workload.

Cloudflare Pages Free currently allows 500 builds/month, 20,000 files/site, and 25 MiB/file. Both PDFs fit the per-file limit. Approximately 54 files/issue means the archive will eventually need external asset storage even if request delivery stays free. Move originals and page images to R2 before approaching the limits or when Git clone size becomes inconvenient. At that point update image URLs and CSP to the chosen asset domain; do not treat `r2.dev` as production hosting. Public R2 caching requires a custom domain.

## Publication and privacy

The source repository is private; the eventual public site will make its included issue PDFs and images publicly readable. A private Git repository does not make deployed assets private. No deployment or DNS changes are included in this version.

Preserve the original print PDFs. The web catalogue is metadata-searchable, but article bodies are image-based because the supplied text extraction produces legacy encoded glyphs. Proper Unicode text can be added later from the publisher's source files; no OCR or unreviewed medical paraphrasing is used.

## Sources

- [Cloudflare Pages static request pricing](https://developers.cloudflare.com/pages/functions/pricing/)
- [Cloudflare Pages build, file and asset limits](https://developers.cloudflare.com/pages/platform/limits/)
- [R2 Standard storage and operation pricing](https://developers.cloudflare.com/r2/pricing/)
- [R2 public buckets and custom-domain caching](https://developers.cloudflare.com/r2/buckets/public-buckets/)
