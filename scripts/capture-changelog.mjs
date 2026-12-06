// Dev script: node scripts/capture-changelog.mjs [version]
// With a version (for example 1.0.0) it captures only that release and keeps the other sizes in changelogShots.json.
// Takes the real screenshots shown on /changelog and writes public/changelog/v<version>.webp plus
// src/data/changelogShots.json (the pixel size of each, so the page can reserve the space).
// Old releases come from the gh-pages deploys of that time, unpacked from git and served from a temp folder.
// Current releases come from `vite preview`, so run `npx vite build` first. Needs network for web fonts.
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, mkdirSync, existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';
import { preview } from 'vite';
import puppeteer from 'puppeteer';

const OUT = 'public/changelog';
const only = process.argv[2];
const want = (v) => !only || only === v;
const OLD = [
  ['0.1.0', '1afc677', '/class1'],
  ['0.2.0', '94cda18', '/class5'],
  ['0.3.0', '7063ce5', '/'],
  ['0.4.0', 'bc6fe1d', '/int144/class1'],
  ['0.5.0', '3b702fd', '/int191/class6'],
  ['0.6.0', '5a7f09c', '/int161/class5'],
  ['0.7.0', '12983bf', '/int161/walkthrough'],
];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf' };

// Serve a folder, with or without the /orlor prefix, falling back to index.html for app routes.
function serve(dir) {
  const srv = createServer((req, res) => {
    const path = decodeURIComponent(req.url.split('?')[0]).replace(/^\/orlor(?=\/|$)/, '') || '/';
    let file = join(dir, path);
    if (!file.startsWith(dir) || !existsSync(file) || statSync(file).isDirectory()) file = join(dir, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((ok) => srv.listen(0, () => ok(srv)));
}

mkdirSync(OUT, { recursive: true });
const sizes = {};
const notes = [];
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });

async function open(url, viewport) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  await page.evaluateOnNewDocument(() => localStorage.setItem('site_lang', 'en'));
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => !document.querySelector('.loading-screen-wrap'), { timeout: 45000 });
  await new Promise((r) => setTimeout(r, 1800));
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '#toTop, .scroll-progress { display: none !important; }' });
  return page;
}
// Width and height from the WebP header (lossy VP8 or extended VP8X).
function webpSize(b) {
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  throw new Error(`unknown WebP chunk ${kind}`);
}
async function save(version, shot) {
  const file = `${OUT}/v${version}.webp`;
  const buf = Buffer.from(await shot({ type: "webp", quality: 85 }));
  writeFileSync(file, buf);
  const dim = webpSize(buf);
  sizes[version] = { w: dim[0], h: dim[1] };
  console.log(`v${version}: ${dim[0]}x${dim[1]}, ${(buf.length / 1024).toFixed(0)} KB`);
}

try {
  // Old releases: the deploy of that time.
  for (const [version, commit, route] of OLD) {
    if (!want(version)) continue;
    const dir = mkdtempSync(join(tmpdir(), `orlor-${version}-`));
    execSync(`git archive ${commit} | tar -x -C ${dir}`, { shell: '/bin/bash' });
    const html = readFileSync(join(dir, 'index.html'), 'utf8');
    const base = html.includes('/orlor/assets/') ? '/orlor' : '';
    const srv = await serve(dir);
    try {
      const page = await open(`http://localhost:${srv.address().port}${base}${route === '/' ? '/' : route}`, { width: 1280, height: 800 });
      const text = await page.evaluate(() => document.body.innerText.length);
      if (text < 200) notes.push(`v${version}: the page looks empty, check the shot`);
      await save(version, (o) => page.screenshot({ ...o, clip: { x: 0, y: 0, width: 1280, height: 800 } }));
      await page.close();
    } finally { srv.close(); }
  }
  // Current releases.
  const server = await preview({ preview: { port: 4178, open: false } });
  const base = server.resolvedUrls.local[0];
  try {
    let page, vis;
    if (want('1.0.0')) {
      page = await open(`${base}int182/class9`, { width: 1280, height: 900 });
      vis = await page.$$('.vis');
      await (await vis[2].$$('button'))[5].click(); // Run to end, with A* selected by default
      await new Promise((r) => setTimeout(r, 300));
      await vis[2].scrollIntoView();
      await save('1.0.0', (o) => vis[2].screenshot({ ...o }));
      await page.close();
    }

    if (want('1.1.0')) {
      page = await open(`${base}int161/class12`, { width: 1280, height: 900 });
      vis = await page.$$('.vis');
      await vis[1].scrollIntoView();
      await save('1.1.0', (o) => vis[1].screenshot({ ...o })); // the query translator, findUnique selected by default
      await page.close();
    }
  } finally { server.httpServer.close(); }
} finally {
  await browser.close();
}
const old = existsSync('src/data/changelogShots.json') ? JSON.parse(readFileSync('src/data/changelogShots.json', 'utf8')) : {};
writeFileSync('src/data/changelogShots.json', JSON.stringify({ ...old, ...sizes }, null, 2) + '\n');
if (notes.length) console.log('check:\n' + notes.join('\n'));
console.log('done:', Object.keys(sizes).length, 'screenshots');
