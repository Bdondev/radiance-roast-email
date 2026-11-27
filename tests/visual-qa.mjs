#!/usr/bin/env node
// Browser-only visual QA; this does not emulate Gmail, Apple Mail, Outlook, or dark mode.
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {resolve, dirname, join} from 'node:path';
import {pathToFileURL} from 'node:url';

const viewports = [320, 390, 600, 1440];
const htmlFile = resolve(process.argv[2] || 'dist/email.html');
const screenshotDir = resolve(process.argv[3] || 'tests/screenshots');
const reportPath = resolve('docs/QA_REPORT.md');

let chromium;
try { ({chromium} = await import('playwright')); }
catch { console.error('Playwright is not installed. Run npm install and npx playwright install chromium.'); process.exit(2); }

let browser;
try {
  const html = await readFile(htmlFile);
  await mkdir(screenshotDir, {recursive: true});
  await mkdir(dirname(reportPath), {recursive: true});
  browser = await chromium.launch({headless: true});
  const result = [];
  for (const width of viewports) {
    const page = await browser.newPage({viewport: {width, height: 900}, deviceScaleFactor: 1});
    await page.goto(pathToFileURL(htmlFile).href, {waitUntil: 'load'});
    await page.evaluate(() => document.fonts?.ready);
    const info = await page.evaluate(() => {
      const doc = document.documentElement;
      const images = [...document.images].map(img => ({src: img.getAttribute('src') || '', altPresent: img.hasAttribute('alt'), loaded: img.complete && img.naturalWidth > 0}));
      const links = [...document.querySelectorAll('a')].map(a => a.getAttribute('href') || '');
      return {overflow: doc.scrollWidth > innerWidth + 1, images, links};
    });
    const filename = join(screenshotDir, `email-${width}px.png`);
    await page.screenshot({path: filename, fullPage: true});
    result.push({width, filename, ...info});
    await page.close();
  }
  const lines = ['# Browser visual QA', '', `Source: \`${htmlFile}\``, `Compiled HTML bytes: **${html.byteLength}**`, '', '**Important:** Browser screenshots do not prove Gmail, Apple Mail, Outlook, or ESP compatibility.', '', '| Width | Overflow | Unloaded images | Images missing alt | Links | Screenshot |', '|---:|---|---:|---:|---:|---|'];
  for (const item of result) lines.push(`| ${item.width}px | ${item.overflow ? 'YES' : 'No'} | ${item.images.filter(image => !image.loaded).length} | ${item.images.filter(image => !image.altPresent).length} | ${item.links.length} | \`${item.filename}\` |`);
  lines.push('', '## Manual review', '', '- [ ] Compare the section to the reference screenshot.', '- [ ] Inspect images-off behavior.', '- [ ] Review spacing and typography at every target width.', '');
  await writeFile(reportPath, lines.join('\n'));
  console.log(`Wrote ${reportPath} and ${result.length} screenshots.`);
  if (result.some(item => item.overflow || item.images.some(image => !image.loaded))) process.exitCode = 1;
} catch (error) {
  console.error('Visual QA failed:', error.message);
  process.exitCode = 2;
} finally { if (browser) await browser.close(); }
