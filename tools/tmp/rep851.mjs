import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
const b = await puppeteer.launch({
  args: [...chromium.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],
  defaultViewport: { width: 851, height: 393, deviceScaleFactor: 2.75, isMobile: true, hasTouch: true },
  executablePath: await chromium.executablePath(), headless:'shell', protocolTimeout:600000,
});
const p = await b.newPage();
await p.goto('http://127.0.0.1:4173/', { waitUntil:'domcontentloaded' });
await p.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 240000 });
await new Promise(r=>setTimeout(r,2500));
const info = await p.evaluate(() => {
  const c = document.querySelector('canvas');
  const menu = document.getElementById('menu');
  const cs = getComputedStyle(menu);
  const inner = document.querySelector('.menu-inner');
  return {
    innerW: innerWidth, innerH: innerHeight, dpr: devicePixelRatio,
    canvas: c ? { w: c.width, h: c.height, cssW: c.clientWidth, cssH: c.clientHeight } : null,
    menu: { w: Math.round(menu.getBoundingClientRect().width), h: Math.round(menu.getBoundingClientRect().height), display: cs.display },
    menuInnerW: inner ? Math.round(inner.getBoundingClientRect().width) : null,
  };
});
console.log(JSON.stringify(info, null, 1));
await p.screenshot({ path: '/tmp/rep851.png' });
await b.close();
