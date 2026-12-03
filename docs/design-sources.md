# Issue covers

The homepage uses the editorial layout of [Neueframe’s Rhys template](https://www.framer.com/marketplace/templates/rhys/) as its design reference, with Aarogyadarshini’s own imagery and content. The display face is [Coconat by Sara Lavazza](https://www.collletttivo.it/typefaces/coconat), bundled with its SIL Open Font License.

The library includes every available edition in two columns on desktop and one on phones. Its cover assets are 900px-wide WebPs rendered from page one of each original PDF with blank print margins trimmed. The full-bleed 1 August 2026 cover has no print margins to trim.

# Editor portrait and YouTube

The editor portrait is a 4:5 crop from the official [Dr. Pavushetty Sreedhar YouTube channel](https://www.youtube.com/@DrPavushettySreedhar) profile photo. The publication contact is the magazine email printed in the 16–30 November 2026 issue.

The curated video links and durations come from the publisher’s two channels:

- Aarogyadarshini, [Understanding nasal polyps](https://www.youtube.com/watch?v=_wwZXsRMQeQ), 3:38.
- Aarogyadarshini, [Why knees click](https://www.youtube.com/watch?v=EJASN8KRP28), 8:35.
- Dr. P. Sreedhar, [Scalp itching and dandruff](https://www.youtube.com/watch?v=AM9WsHHGOfU), 4:21.

The original video titles are recorded in `content/site.json`. The local thumbnail and portrait receipts are recorded in `content/youtube-sources.json`.

# Additional issues

The publisher supplied volume 12, issues 16–24, from the external drive's `ad books` folder. Their dates were checked against rendered PDF covers: 1 July through 15 November 2026. Issue 24 is byte-identical to the previously imported 1 November issue and is not duplicated. Eight new issues retain their original PDFs and receive local cover/reader WebPs through `scripts/import-issue.mjs`. Original-file receipts are recorded in `content/sources.json`.

The large TIFF print assets are not copied into the public website. Website covers come from the corresponding PDFs. Historical 2021/2023 montages are not published as current issues. The existing six-month build window remains in effect.
