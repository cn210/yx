// Headless 截图工具（自检 / 阶段验收截图）
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:4173/';
const out = process.argv[3] || 'shots/stage1.png';
const waitMs = Number(process.argv[4] || 6000);
const camArg = process.argv[5]; // "x,y,z:lx,ly,lz" optional
const w = Number(process.env.SHOT_W || 1600), h = Number(process.env.SHOT_H || 900);

const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', `--window-size=${w},${h}`],
  defaultViewport: { width: w, height: h, deviceScaleFactor: 1 },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => logs.push(`[reqfail] ${r.url()} ${r.failure()?.errorText}`));

await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
// 等待游戏初始化
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 120000 }).catch(() => {});
await page.evaluate(() => window.__game?.setUIHidden(true)).catch(() => {});
if (camArg) {
  const [p, l] = camArg.split(':');
  const pos = p.split(',').map(Number); const look = l.split(',').map(Number);
  await page.evaluate((pos, look) => window.__game.debugSetCamera(pos, look), pos, look);
}
await new Promise((r) => setTimeout(r, waitMs));
await page.screenshot({ path: out });
const diag = await page.evaluate(() => (window.__diag ? window.__diag() : null));
console.log(logs.slice(0, 60).join('\n'));
if (diag) console.log('DIAG', JSON.stringify(diag));
await browser.close();
