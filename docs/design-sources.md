# Issue catalogue

The catalogue layout began from [Product Listing Card by shadcnstore](https://21st.dev/@shadcnstore/components/product-card-1), demo 28227, retrieved through 21st.dev MCP. The clarified screenshot supplied by the user shows a full collection grid. The implementation now displays all ten PDFs in ordinary rows: five columns on desktop, three on tablets and two on phones, with compact centered titles/dates and native View PDF / Download links. There is no carousel, pagination or show-more step. Product data, prices, ratings, shopping actions, React/shadcn dependencies and hover shadows are not used. Sorting, badges, extra metadata and filled/outlined buttons remain removed for a quiet presentation.

# YouTube section

The layout was researched through the connected 21st.dev MCP tools and adapted from [Video Thumbnail Player by ravikatiyar162](https://21st.dev/@ravikatiyar162/components/video-thumbnail-player), demo 4586. Its thumbnail, play affordance and video caption composition informed the section. The implementation uses native HTML/CSS links to YouTube rather than the component's React modal, iframe, Lucide or shadcn runtime. Existing typography and palette are retained.

Both supplied channels were read on 29 November 2026 to verify their identities and select one real video from each:

- [Aarogyadarshini](https://www.youtube.com/@aarogyadarshini/videos): [nasal polyps video](https://www.youtube.com/watch?v=_wwZXsRMQeQ), 3:38.
- [Dr. Pavushetty Sreedhar](https://www.youtube.com/@DrPavushettySreedhar/videos): [scalp itching video](https://www.youtube.com/watch?v=AM9WsHHGOfU), 4:21.

Display titles are short English/Telugu topic labels; original source titles remain in `content/site.json`. The selected videos are curated entries, not a live latest-video feed. Local WebP thumbnails and avatars total 157,058 bytes and load lazily. There are no YouTube requests, embeds, autoplay or API calls until a visitor opens a link. Asset sources, dimensions and hashes are recorded in `content/youtube-sources.json`. Refresh those entries when changing the selected videos.

# Additional issues

The publisher supplied volume 12, issues 16–24, from the external drive's `ad books` folder. Their dates were checked against rendered PDF covers: 1 July through 15 November 2026. Issue 24 is byte-identical to the previously imported 1 November issue and is not duplicated. Eight new issues retain their original PDFs and receive local cover/reader WebPs through `scripts/import-issue.mjs`. Original-file receipts are recorded in `content/sources.json`.

The large TIFF print assets are not copied into the public website. Website covers come from the corresponding PDFs. Historical 2021/2023 montages are not published as current issues. The existing six-month build window remains in effect.
