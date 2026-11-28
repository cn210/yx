// 同一浏览器会话内多次截图 + 动态改参数（快速调光工具）
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:4321/';
const shotsJson = process.argv[3]; // JSON string: [{out, cam:[x,y,z,lx,ly,lz], js:"...", wait}]
const shots = JSON.parse(shotsJson);
const w = Number(process.env.SHOT_W || 1280), h = Number(process.env.SHOT_H || 720);

const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', `--window-size=${w},${h}`],
  defaultViewport: { width: w, height: h, deviceScaleFactor: 1 },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  protocolTimeout: 240000,
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => { if (m.type() !== 'warning') logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
if (process.env.SKIP_START !== '1') {
  await page.evaluate(() => document.getElementById('btn-play')?.click());
  await new Promise((r) => setTimeout(r, 1500));
}
if (process.env.HIDE_UI !== '0') await page.evaluate(() => window.__game.setUIHidden(true));
for (const s of shots) {
  if (s.js) await page.evaluate(s.js);
  if (s.cam) await page.evaluate((p, l) => window.__game.debugSetCamera(p, l), s.cam.slice(0, 3), s.cam.slice(3, 6));
  await new Promise((r) => setTimeout(r, s.wait ?? 1800));
  try {
    await page.screenshot({ path: s.out, captureBeyondViewport: false });
  } catch (e) {
    console.error(`[shot failed] ${s.out}: ${e.message}`);
  }
}
const diag = await page.evaluate(() => window.__diag());
console.log(JSON.stringify(diag));
console.log([...new Set(logs)].slice(0, 30).join('\n'));
await browser.close();
