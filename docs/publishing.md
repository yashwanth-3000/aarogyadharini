# Publish the next issue

This initial workflow is intended for the person maintaining the website. A nontechnical publisher dashboard is a possible later addition, not part of the current site.

## 1. Prepare the PDF once

Install Poppler (`pdfinfo`, `pdftoppm`) and WebP (`cwebp`) on the publishing computer. They are only needed for preparing a new issue, not on the hosting service.

```sh
brew install poppler webp
node scripts/import-issue.mjs '/absolute/path/to/new-issue.pdf' 2026-12-01
```

Use a new date slug for each issue. The importer copies the original PDF unchanged, renders pages at a maximum dimension of 2000 pixels, converts them to WebP, and generates a small cover. Existing editions should retain their slugs. Inspect the cover and representative article pages before publishing; the publisher's PDF remains the high-resolution download.

## 2. Add catalogue metadata

Provide English companion fields `titleEnglish`, `descriptionEnglish`, and `tagEnglish` for each issue and `titleEnglish` for every contents entry. Keep the original Telugu fields. `scripts/languages.mjs` generates both interfaces from the original visual templates; it does not translate the PDF or call an external service.

Add an object in `content/issues.json`, matching an existing issue's fields. Set the publication date, printed date label, title, volume, issue number, page count, cover path, description, and tag. Use a cover path such as `/issues/2026-12-01/cover.webp`. List contents links only after checking their actual PDF page numbers. Use `topics: []` if no links are ready. The newest issue is selected by `published` date.

The importer updates `content/sources.json` with the original PDF's SHA-256 and byte length. You can independently verify it on macOS:

```sh
shasum -a 256 public/issues/2026-12-01/original.pdf
```

Do not infer text from garbled PDF extraction or invent missing metadata. If an individual file exceeds 25 MiB, the build fails and the asset must be moved to configured object storage or appropriately compressed with publisher approval.

## 3. Check locally

```sh
npm run build
npm run check
npm run preview
```

Check phone and desktop layouts, cover, first and last page, a dense-text page, contents links, and original PDF download. Search only covers metadata, not the page-image text. Saved issues and reading position are specific to the browser/device.

## 4. First deployment, when ready

1. In Cloudflare Pages, connect the private GitHub repository `yashwanth-3000/aarogyadharini` and allow access to that repository.
2. Production branch: `main`. Build: `npm run build`. Output: `dist`. Node: 22 or newer. No database bindings or Functions.
3. Set `SITE_URL` to the exact public HTTPS origin without a trailing slash. Until the actual domain is known, leave it unset for a noindex preview. Set it and rebuild when ready for indexing.
4. Deploy, test the actual public pages and download links, then add the chosen domain through the host. No domain/DNS changes have been made by this project.
5. Future publication: commit the new files and metadata, then push `main`. Pages rebuilds the static site from Git.

Do not check access tokens, local paths, WhatsApp temporary directories, or environment credentials into the repository. The included source receipts contain file hashes, not source-device paths.
