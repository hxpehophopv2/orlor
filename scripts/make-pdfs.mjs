// Prints every INT161 page to PDF in Thai and English. Run after a build: npm run pdf
// Pass a slug to print just one page: node scripts/make-pdfs.mjs class12
import fs from 'node:fs';
import { preview } from 'vite';
import puppeteer from 'puppeteer';
import { INT161, INT161_CLASSES, INT161_WALKTHROUGH, INT161_SIMULATION, INT161_LABEXAM } from '../src/data/int161.js';

const OUT = 'public/pdf/int161';
const only = process.argv[2];
const pages = [
  ...INT161_CLASSES.map((n) => ({ slug: `class${n}`, title: INT161[n].title })),
  { slug: 'lab-exam', title: INT161_LABEXAM.title },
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

// The lab exam prints as a sheet in the INT182 cheat sheet style: .cheat brings its print rules from index.css,
// then this resets them to one roomier column.
const SHEET_CSS = `
  @page { margin: 10mm; }
  .loading-screen-wrap, .term-pop, .copy-btn { display: none !important; }
  .cheat { columns: auto; font-size: 9.3pt; line-height: 1.4; }
  .cheat #starter { break-before: page; margin-top: 0; }
  .cheat section.lesson { margin-top: 5mm; }
  .cheat h2.section-title { color: #fff !important; font-size: 11.5pt; padding: 1.2mm 3mm; margin: 0 0 2.5mm; }
  .cheat h3 { font-size: 10pt; margin: 3mm 0 1mm; break-after: avoid; }
  .cheat p, .cheat ul { margin: 0 0 1.8mm; }
  .cheat ul { padding-left: 5mm; }
  .cheat li { margin: 0 0 0.6mm; }
  .cheat .compare-grid { display: block; margin: 0; }
  .cheat .compare-card { border: 0; padding: 0; background: none; box-shadow: none; }
  .cheat .term { border: 0 !important; color: inherit; font: inherit; text-decoration: none; }
  .cheat table { font-size: 9pt; break-inside: auto; margin: 0; }
  .cheat th { font-size: 9pt; }
  .cheat th, .cheat td { padding: 0.8mm 2mm; }
  .cheat tr { break-inside: avoid; }
  .cheat code { font-size: 8pt; }
  .cheat .tbl-wrap { margin: 0 0 2mm; }
  .cheat .terminal { margin: 0 0 2.5mm; border: 0.3pt solid var(--line); border-radius: 1.5mm; box-shadow: none; break-inside: avoid; }
  .cheat .terminal-bar { padding: 1mm 3mm; }
  .cheat .terminal-bar span:not(.terminal-title) { display: none; }
  .cheat .terminal-title { font-size: 8pt; margin: 0; }
  .cheat .terminal-body { padding: 2mm 3mm; font-size: 8pt; line-height: 1.35; white-space: pre-wrap; overflow: visible; }
  .cheat .terminal-body .ln { min-height: 1.35em; line-height: 1.35; margin: 0; }
  .cheat dl { margin: 0; font-size: 8.2pt; line-height: 1.3; }
  .cheat dt, .cheat dd { display: inline; margin: 0; }
  .cheat dd::after { content: ''; display: block; }
  .cheat dt::after { content: ': '; }
  * { animation: none !important; }
`;

const toSheet = () => {
  const main = document.querySelector('main');
  main.classList.add('cheat');
  // keep the two rules that cost marks: no other repo or structure, and the checking engine
  const rules = [...main.querySelectorAll('#given .compare-card:nth-child(3) li')].slice(0, 2);
  main.querySelector('#format .compare-card:last-child ul').append(...rules);
  main.querySelectorAll('#given, #graded, #before, #format .callout, #format .compare-card:first-child').forEach((n) => n.remove());
  // flow diagram, timed checklist and links to class pages
  main.querySelectorAll('#steps :has(> svg), #steps .vis, #steps p:has(a)').forEach((n) => n.remove());
  main.querySelector('#steps svg')?.closest('#steps > *').remove();
  main.querySelectorAll('.terminal-title').forEach((n) => { if (n.textContent === 'terminal') n.parentElement.remove(); });
  ['format', 'steps', 'starter', 'breaks'].forEach((id, i) => main.querySelector(`#${id}`).classList.add(`g${i + 1}`));
};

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
        const sheet = slug === 'lab-exam';
        await page.addStyleTag({ content: sheet ? SHEET_CSS : PRINT_CSS });
        if (sheet) await page.evaluate(toSheet);
        await page.evaluate(addGlossary, lang);
        if (sheet) await page.evaluate(() => document.querySelector('#glossary').classList.add('g1'));
        await page.pdf(sheet ? { path: file, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true } : {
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
