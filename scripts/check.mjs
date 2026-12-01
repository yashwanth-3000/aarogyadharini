import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { activeIssues } from './archive.mjs';
const root=resolve('dist');
const files=[];
async function walk(dir){for(const item of await readdir(dir,{withFileTypes:true})){const path=`${dir}/${item.name}`;if(item.isDirectory())await walk(path);else files.push(path);}}
await walk(root);
let linkCount=0;
for(const file of files.filter(f=>extname(f)==='.html')) {
  const html=await readFile(file,'utf8');
  const locale=file.startsWith(root+'/te/')?'te':'en';
  assert(html.includes(`<html lang="${locale}">`),`Incorrect language: ${file}`);
  assert(html.includes('data-language-link'),`Missing language switch: ${file}`);
  assert(!/<(?:script|img)[^>]+src="https?:\/\//.test(html),`Unexpected external script/image dependency: ${file}`);
  for(const match of html.matchAll(/(?:href|src|data-book-reader)="([^"]+)"/g)) {
    const value=match[1];
    if(!value.startsWith('/')&&!value.startsWith('#'))continue;
    const url=new URL(value,'http://site.local'+file.slice(root.length).replace(/index\.html$/,''));
    let target=resolve(root,`.${decodeURIComponent(url.pathname)}`);
    let s=await stat(target).catch(()=>null);
    assert(s,`Broken target ${value} in ${file}`);
    if(s.isDirectory()){target+='/index.html';assert(await stat(target),`Missing index ${target}`);}
    if(url.hash&&extname(target)==='.html')assert((await readFile(target,'utf8')).includes(`id="${url.hash.slice(1)}"`),`Missing fragment ${value}`);
    linkCount++;
  }
}
for(const file of files) assert((await stat(file)).size<=25*1024*1024,`Asset above Pages limit: ${file}`);
const sources=JSON.parse(await readFile('content/sources.json','utf8'));
const catalogue=JSON.parse(await readFile('content/issues.json','utf8'));
const window=JSON.parse(await readFile(`${root}/library.json`,'utf8'));
const issues=activeIssues(catalogue,window);
for(const issue of catalogue.filter(item=>!issues.some(active=>active.slug===item.slug))) assert(!files.some(file=>file.includes(`/issues/${issue.slug}/`)),`Expired/future issue was published: ${issue.slug}`);
for(const issue of issues) assert(sources.some(source=>source.path===`/issues/${issue.slug}/original.pdf`),`Missing original receipt: ${issue.slug}`);
for(const source of sources) {
  const digest=createHash('sha256').update(await readFile(`public${source.path}`)).digest('hex');
  assert.equal(digest,source.sha256,`Source modified: ${source.path}`);
}
const home=await readFile(`${root}/index.html`,'utf8');
const telugu=await readFile(`${root}/te/index.html`,'utf8');
assert(home.includes('<html lang="en">'),'English must be the default');
assert(telugu.includes('<html lang="te">'),'Missing Telugu homepage');
assert.equal(await readFile(`${root}/en/index.html`,'utf8'),home,'Existing English URL should keep working');
for(const [prefix,html] of [['',home],['/te',telugu]]) {
  assert.equal([...html.matchAll(/data-issue=/g)].length,Math.max(0,issues.length-1),'Missing earlier issues');
  assert.equal([...html.matchAll(/class="fan-card /g)].length,Math.min(5,issues.length),'Missing hero covers');
  assert.equal([...html.matchAll(/class="book-choice"/g)].length,issues.length,'Missing carousel books');
  assert(!/month-shelf/.test(html),'Removed month navigation returned');
  assert.equal([...html.matchAll(/<details[ >]/g)].length,6,'Missing reader questions');
  if(issues.length) {
    const latest=issues[0];
    const source=sources.find(item=>item.path===`/issues/${latest.slug}/original.pdf`);
    assert(html.includes(`· ${(source.bytes/1_000_000).toFixed(1)} MB`),'Incorrect PDF size');
  }
  for(const issue of issues) {
    assert(html.includes(`href="${prefix}/issues/${issue.slug}/"`),'Missing issue cover link');
    assert((await readFile(`${root}${prefix}/issues/${issue.slug}/index.html`,'utf8')).includes(`data-reader="${issue.slug}"`),'Missing issue reader');
  }
}
const css=await readFile(`${root}/assets/style.css`);
const js=await readFile(`${root}/assets/app.js`);
assert(home.length+css.length+js.length<80*1024,'HTML + CSS + JS should stay below 80 KB raw, on the homepage.');
assert(!home.includes('original.pdf" loading='),'Homepage must not preload full PDFs.');
assert(!home.includes('data-save')&&!home.includes('data-filter'),'Saving controls must not be published');
assert(!home.includes('hero-read')&&!home.includes('inside-section')&&!home.includes('feed.xml'),'Removed sections/CTAs returned');
assert(!js.toString().includes('localStorage')&&!js.toString().includes('sessionStorage'),'Reader storage must not be used');
assert(home.includes('id="about"')&&home.includes('id="questions"')&&home.includes('id="youtube"'),'Missing reader information');
for(const channel of JSON.parse(await readFile('content/site.json','utf8')).youtube || []) {
  assert(home.includes(channel.url),'Missing YouTube channel');
  for(const video of channel.videos) assert(home.includes(video.url),'Missing YouTube video');
}
console.log(`PASS: ${linkCount} internal links/assets; ${sources.length} original PDF hashes; all files <=25 MiB; HTML+CSS+JS ${((home.length+css.length+js.length)/1024).toFixed(1)} KB. ${files.length} output files.`);
