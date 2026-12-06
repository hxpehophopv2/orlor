// Prints every INT161 page to PDF in Thai and English. Run after a build: npm run pdf
// Pass a slug to print just one page: node scripts/make-pdfs.mjs class12
import fs from 'node:fs';
import { preview } from 'vite';
import puppeteer from 'puppeteer';
import { INT161, INT161_CLASSES, INT161_WALKTHROUGH, INT161_SIMULATION } from '../src/data/int161.js';

const OUT = 'public/pdf/int161';
const only = process.argv[2];
const pages = [
  ...INT161_CLASSES.map((n) => ({ slug: `class${n}`, title: INT161[n].title })),
  { slug: 'walkthrough', title: INT161_WALKTHROUGH.title },
  { slug: 'simulation', title: INT161_SIMULATION.title },
].filter((p) => !only || p.slug === only);
const LANGS = ['th', 'en'];

// Print-only rules live here so the site CSS stays untouched.
const PRINT_CSS = `
  .topbar, .sidebar, .overlay, #toTop, .scroll-progress, footer, .loading-screen-wrap { display: none !important; }
  .term-pop { display: none !important; }
  .layout { display: block !important; padding: 0 !important; max-width: none !important; }
  main { max-width: none !important; }
  .terminal, .callout, .compare-card, pre, tr { break-inside: avoid; }
  h2, h3 { break-after: avoid; }
  * { animation: none !important; }
`;

const addGlossary = (lang) => {
  const main = document.querySelector('main');
  const seen = new Map();
  for (const el of main.querySelectorAll('.term')) {
    const pop = el.querySelector('.term-pop');
    const word = el.firstChild?.textContent?.trim();
    if (word && pop && !seen.has(word.toLowerCase())) seen.set(word.toLowerCase(), [word, pop.textContent]);
  }
  if (!seen.size) return;
  const th = lang === 'th';
  const sec = document.createElement('section');
  sec.className = 'lesson';
  sec.id = 'glossary';
  const rows = [...seen.values()].sort((a, b) => a[0].localeCompare(b[0]))
    .map(([w, d]) => `<dt><strong>${w}</strong></dt><dd>${d}</dd>`).join('');
  const label = th ? 'อภิธานศัพท์' : 'Glossary';
  sec.innerHTML = `<h2 class="section-title">${label}</h2><dl>${rows}</dl>`;
  main.appendChild(sec);
};

const server = await preview({ preview: { port: 4173, open: false } });
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
fs.mkdirSync(OUT, { recursive: true });
const failures = [];

try {
  for (const { slug, title } of pages) {
    for (const lang of LANGS) {
      const file = `${OUT}/${slug}.${lang}.pdf`;
      const page = await browser.newPage();
      try {
        await page.evaluateOnNewDocument((l) => localStorage.setItem('site_lang', l), lang);
        await page.goto(`${base}int161/${slug}`, { waitUntil: 'networkidle0' });
        // Boot screen gone and the GSAP reveal finished on the last section.
        await page.waitForFunction(() => {
          const last = [...document.querySelectorAll('.lesson')].pop();
          return !document.querySelector('.loading-screen-wrap') && last && getComputedStyle(last).opacity === '1';
        }, { timeout: 20000 });
        const thaiFont = await page.evaluate(async () => { await document.fonts.ready; return document.fonts.check('16px "Noto Sans Thai"'); });
        if (!thaiFont) console.warn(`warn: Noto Sans Thai not loaded for ${slug}.${lang}, Thai may use a fallback font`);
        await page.emulateMediaType('print');
        await page.addStyleTag({ content: PRINT_CSS });
        await page.evaluate(addGlossary, lang);
        await page.pdf({
          path: file, format: 'A4', printBackground: true, outline: true, tagged: true,
          displayHeaderFooter: true, margin: { top: '16mm', bottom: '18mm', left: '14mm', right: '14mm' },
          headerTemplate: '<span></span>',
          footerTemplate: `<div style="width:100%;font-size:8px;color:#666;padding:0 14mm;display:flex;justify-content:space-between"><span>INT161 · ${title}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
        });
        console.log('wrote', file);
      } catch (e) {
        failures.push(`${slug}.${lang}: ${e.message}`);
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
  server.httpServer.close();
}

// Self-check: every file exists, is not tiny, and carries bookmarks.
for (const { slug } of pages) for (const lang of LANGS) {
  const file = `${OUT}/${slug}.${lang}.pdf`;
  if (!fs.existsSync(file)) { failures.push(`${file} missing`); continue; }
  const buf = fs.readFileSync(file);
  if (buf.length < 20000) failures.push(`${file} too small (${buf.length} bytes)`);
  if (!buf.includes('/Outlines')) failures.push(`${file} has no outline`);
}
if (failures.length) { console.error('FAILED:\n' + failures.join('\n')); process.exit(1); }
console.log(`ok: ${pages.length * LANGS.length} PDFs in ${OUT}`);
