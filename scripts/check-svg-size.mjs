// Run after a build: node scripts/check-svg-size.mjs
// Visits every course page at desktop and phone widths and fails if a diagram is taller than LIMIT px
// while drawn larger than its natural size (its viewBox width). Tall diagrams at natural size are fine.
import { preview } from 'vite';
import puppeteer from 'puppeteer';

const LIMIT = 320;
const STARTS = ['int134/class1', 'int144/class1', 'int161/class1', 'int182/class1', 'int191/class6'];
const VIEWPORTS = [{ width: 1280, height: 800 }, { width: 390, height: 844 }];

const server = await preview({ preview: { port: 4176, open: false } });
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
const found = [];
let pages = 0;
try {
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    page.on('pageerror', (e) => console.log('pageerror', e.message.slice(0, 200)));
    await page.evaluateOnNewDocument(() => localStorage.setItem('site_lang', 'en'));
    await page.goto(`${base}${STARTS[0]}`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => !document.querySelector('.loading-screen-wrap'), { timeout: 30000 });
    for (const start of STARTS) {
      const course = start.split('/')[0];
      // Client-side navigation keeps the boot screen out of the way.
      const go = async (href) => {
        await page.evaluate((h) => { history.pushState({}, '', h); window.dispatchEvent(new PopStateEvent('popstate')); }, href);
        await new Promise((r) => setTimeout(r, 900));
      };
      await go(`${base}${start}`);
      const hrefs = await page.$$eval('a.class-pill', (as, c) => as.map((a) => a.getAttribute('href')).filter((h) => h && h.includes(`/${c}/`) && !h.endsWith('.pdf')), course);
      for (const href of [...new Set(hrefs)]) {
        await go(href);
        pages++;
        const bad = await page.$$eval('main svg:not([aria-hidden="true"])', (els, limit) => els
          .map((e) => ({ h: Math.round(e.getBoundingClientRect().height), w: Math.round(e.getBoundingClientRect().width), natural: e.viewBox?.baseVal?.width || 0, label: (e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || '(no label)').slice(0, 60) }))
          .filter((x) => x.h > limit && x.w > x.natural * 1.05), LIMIT);
        for (const b of bad) found.push(`${vp.width}px ${href} ${b.w}x${b.h} ${b.label}`);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
console.log(`checked ${pages} page views`);
if (found.length) { console.error(`${found.length} figure(s) taller than ${LIMIT}px:\n` + found.join('\n')); process.exit(1); }
console.log(`ok: no figure taller than ${LIMIT}px`);
