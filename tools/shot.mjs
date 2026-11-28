import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2];
const out = process.argv[3] || '.tmp/shot.png';
const waitMs = Number(process.argv[4] || 8000);
const w = Number(process.env.SHOT_W || 1280), h = Number(process.env.SHOT_H || 720);

chromium.setGraphicsMode = true;
const execPath = await chromium.executablePath();
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', `--window-size=${w},${h}`],
  defaultViewport: { width: w, height: h, deviceScaleFactor: 1 },
  executablePath: execPath,
  headless: 'shell',
});
const page = await browser.newPage();
const logs = [];
page.on('console', m => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', e => logs.push(`[pageerror] ${e.message}`));
page.on('requestfailed', r => logs.push(`[reqfail] ${r.url()} ${r.failure()?.errorText}`));
await page.goto(url, { waitUntil: 'networkidle2', timeout: 120000 });
await new Promise(r => setTimeout(r, waitMs));
await page.screenshot({ path: out });
const info = await page.evaluate(() => window.__diag ? window.__diag() : null);
console.log(logs.slice(0, 80).join('\n'));
if (info) console.log('DIAG', JSON.stringify(info, null, 1));
await browser.close();
