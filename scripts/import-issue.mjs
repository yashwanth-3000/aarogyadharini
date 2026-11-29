// Local preparation only. Hosting builds do not need Poppler or cwebp.
import { spawnSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readdir,
  rm,
  copyFile,
  writeFile,
  readFile,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [input, slug] = process.argv.slice(2);
if (!input || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || ""))
  throw new Error(
    "Usage: node scripts/import-issue.mjs /absolute/path/to/issue.pdf issue-slug",
  );
const run = (cmd, args) => {
  const result = spawnSync(cmd, args, { encoding: "utf8" });
  if (result.error || result.status !== 0)
    throw new Error(`${cmd}: ${result.error?.message || result.stderr}`);
  return result.stdout;
};
const info = run("pdfinfo", [input]);
const pages = Number(info.match(/Pages:\s+(\d+)/)?.[1]);
if (!pages) throw new Error("Cannot determine PDF page count.");
const out = `public/issues/${slug}`;
await mkdir(`${out}/pages`, { recursive: true });
await copyFile(input, `${out}/original.pdf`);
const temp = await mkdtemp(join(tmpdir(), "aarogya-import-"));
try {
  run("pdftoppm", [
    "-scale-to",
    "2000",
    "-jpeg",
    "-jpegopt",
    "quality=95",
    input,
    join(temp, "page"),
  ]);
  const images = (await readdir(temp)).filter((f) => f.endsWith(".jpg")).sort();
  for (let i = 0; i < images.length; i++) {
    run("cwebp", [
      "-quiet",
      "-q",
      "83",
      join(temp, images[i]),
      "-o",
      `${out}/pages/${i + 1}.webp`,
    ]);
    if (i === 0)
      run("cwebp", [
        "-quiet",
        "-q",
        "82",
        "-resize",
        "460",
        "0",
        join(temp, images[i]),
        "-o",
        `${out}/cover.webp`,
      ]);
  }
  await writeFile(
    `${out}/source.json`,
    JSON.stringify(
      {
        pages,
        preparation:
          "pdftoppm scale-to 2000, cwebp quality 83; original PDF unchanged",
      },
      null,
      2,
    ) + "\n",
  );
  const bytes = await readFile(`${out}/original.pdf`);
  const sourcePath = `/issues/${slug}/original.pdf`;
  const sources = JSON.parse(
    await readFile("content/sources.json", "utf8").catch(() => "[]"),
  ).filter((s) => s.path !== sourcePath);
  sources.push({
    path: sourcePath,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    pages,
  });
  await writeFile(
    "content/sources.json",
    JSON.stringify(sources, null, 2) + "\n",
  );
  console.log(`Prepared ${slug}: ${pages} WebP pages + cover + unchanged PDF.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
