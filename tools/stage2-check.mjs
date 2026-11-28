// 阶段 2 验收自检：跑真实页面，输出 __stage2() 的结构化结果
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 1280, height: 720 },
  executablePath: await chromium.executablePath(), headless: 'shell', protocolTimeout: 240000,
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(process.argv[2] || 'http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 1500));
console.log(JSON.stringify(await page.evaluate(() => window.__stage2()), null, 2));
await browser.close();
