import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
const url = process.argv[2];
const waitMs = Number(process.argv[3] || 6000);
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 1000, height: 600 },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, waitMs));
const uniq = [...new Set(logs)];
console.log(uniq.join('\n---\n').slice(0, 12000));
await browser.close();
