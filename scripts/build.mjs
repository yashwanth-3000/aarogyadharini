import { readFile, writeFile, mkdir, rm, cp, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { languages, copy, local, homePath, issuePath } from "./i18n.mjs";
import { esc, renderHome, renderReader, render404 } from "./render.mjs";

const site = JSON.parse(await readFile("content/site.json", "utf8"));
site.url = process.env.SITE_URL || site.url;
const issues = JSON.parse(await readFile("content/issues.json", "utf8")).sort(
  (a, b) => b.published.localeCompare(a.published),
);
const seen = new Set();
if (!issues.length) throw new Error("At least one issue is required.");
if (site.url && new URL(site.url).origin !== site.url)
  throw new Error("SITE_URL must be an HTTPS origin without a trailing slash.");
if (site.url && !site.url.startsWith("https://"))
  throw new Error("SITE_URL must use HTTPS.");

for (const issue of issues) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(issue.slug) || seen.has(issue.slug))
    throw new Error("Invalid or duplicate issue slug");
  seen.add(issue.slug);
  for (const key of [
    "title",
    "titleEnglish",
    "dateLabel",
    "dateEnglish",
    "published",
    "description",
    "descriptionEnglish",
    "tag",
    "tagEnglish",
  ]) {
    if (typeof issue[key] !== "string" || !issue[key].trim())
      throw new Error(`Missing ${key}: ${issue.slug}`);
  }
  if (!Number.isInteger(issue.pages) || issue.pages < 1)
    throw new Error("Invalid page count");
  if (!/^\/(assets|issues)\/[a-zA-Z0-9/_.-]+$/.test(issue.cover))
    throw new Error("Invalid cover path");
  await stat(`public${issue.cover}`);
  const pdf = await stat(`public/issues/${issue.slug}/original.pdf`);
  if (pdf.size > 25 * 1024 * 1024)
    throw new Error(
      "PDF exceeds the Pages 25 MiB asset limit; use object storage.",
    );
  issue.sizeMB = (pdf.size / 1_000_000).toFixed(1);
  for (let i = 1; i <= issue.pages; i++)
    await stat(`public/issues/${issue.slug}/pages/${i}.webp`);
  for (const topic of issue.topics) {
    if (
      !Number.isInteger(topic.page) ||
      topic.page < 1 ||
      topic.page > issue.pages ||
      !topic.titleEnglish ||
      !topic.title
    )
      throw new Error("Invalid bilingual contents entry");
  }
}

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("public", "dist", { recursive: true });
for (const locale of languages) {
  const base = `dist${homePath(locale)}`;
  await mkdir(base, { recursive: true });
  await writeFile(`${base}index.html`, renderHome(site, issues, locale));
  await writeFile(`${base}404.html`, render404(site, locale));
  for (const issue of issues) {
    const directory = `dist${issuePath(issue, locale)}`;
    await mkdir(directory, { recursive: true });
    await writeFile(
      `${directory}index.html`,
      renderReader(site, issue, locale),
    );
  }
  const t = copy[locale];
  await writeFile(
    `${base}feed.xml`,
    `<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel><title>${t.publication}</title><link>${esc(site.url + homePath(locale))}</link><description>${esc(t.homeDescription)}</description><language>${locale}</language>${issues.map((issue) => `<item><title>${esc(local(issue, "title", locale))}</title><link>${esc(site.url + issuePath(issue, locale))}</link><guid isPermaLink="false">aarogyadarshini-${issue.slug}-${locale}</guid><description>${esc(local(issue, "description", locale))}</description><pubDate>${new Date(`${issue.published}T00:00:00Z`).toUTCString()}</pubDate></item>`).join("")}</channel></rss>`,
  );
}
await writeFile(
  "dist/robots.txt",
  site.url
    ? `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
if (site.url) {
  const paths = languages.flatMap((locale) => [
    homePath(locale),
    ...issues.map((issue) => issuePath(issue, locale)),
  ]);
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${esc(site.url + path)}</loc></url>`).join("")}</urlset>`,
  );
}
await writeFile(
  "dist/_headers",
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
/assets/*
  Cache-Control: public, max-age=3600
/issues/*
  Cache-Control: public, max-age=3600
`,
);
const html = await readFile("dist/index.html");
console.log(
  `Built English + Telugu, ${issues.length} issues, ${issues.reduce((n, issue) => n + issue.pages, 0)} shared page images. English homepage HTML: ${(html.length / 1024).toFixed(1)} KB / ${(gzipSync(html).length / 1024).toFixed(1)} KB gzip.`,
);
