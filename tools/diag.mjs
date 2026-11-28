import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 1280, height: 720 },
  executablePath: await chromium.executablePath(), headless: 'shell', protocolTimeout: 240000,
});
const page = await browser.newPage();
await page.goto(process.argv[2] || 'http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
await page.evaluate(() => { document.getElementById('btn-play').click(); window.__game.debugPanel.toggle(); window.__game.elapsed = 99; });
await new Promise(r => setTimeout(r, 1500));
console.log(await page.evaluate(() => {
  const rows = [];
  const dl = document.getElementById('debug-list');
  for (let i = 0; i < dl.children.length; i += 2) rows.push(`${dl.children[i].textContent} = ${dl.children[i+1].textContent}`);
  const w = window.__game.weapon;
  return rows.join('\n') +
    '\n--- weapon ---\n' + JSON.stringify({
      meta: w.meta, bbox: { min: w.bboxLocal.min.toArray(), max: w.bboxLocal.max.toArray() },
      muzzle: w.muzzle.position.toArray(), rigPos: w.rig.position.toArray(),
    }) +
    '\n--- enemies ---\n' + JSON.stringify({ meta: window.__game.enemies.meta,
      positions: window.__game.enemies.units.map(u => u.root.position.toArray().map(v => +v.toFixed(2))) });
}));
await browser.close();
