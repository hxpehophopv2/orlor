// Run after a build: node scripts/check-cheatsheet.mjs
// Prints the INT182 cheat sheet in both languages and fails if it needs more than 2 A4 pages (one sheet, both sides).
// Needs pdfinfo (poppler) to count the pages.
import { preview } from 'vite';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import puppeteer from 'puppeteer';

const server = await preview({ preview: { port: 4174, open: false } });
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
let failed = false;
try {
  for (const lang of ['en', 'th']) {
    const page = await browser.newPage();
    await page.evaluateOnNewDocument((l) => localStorage.setItem('site_lang', l), lang);
    await page.goto(`${base}int182/cheatsheet`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => !document.querySelector('.loading-screen-wrap') && getComputedStyle(document.querySelector('.cheat .lesson:last-of-type')).opacity === '1', { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMediaType('print');
    const buf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    const file = join(mkdtempSync(join(tmpdir(), 'cheat-')), `${lang}.pdf`);
    writeFileSync(file, buf);
    const pages = +/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [file]).toString())[1];
    console.log(`${lang}: ${pages} page(s)`);
    if (pages > 2) failed = true;
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
if (failed) { console.error('FAILED: the cheat sheet must print on at most 2 pages'); process.exit(1); }
console.log('ok: at most 2 pages in EN and TH');
