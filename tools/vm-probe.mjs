// 武器 viewmodel 位姿搜索：把候选位姿投影到 NDC，挑出"右下角、不糊屏"的那一组
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 1280, height: 720 },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  protocolTimeout: 240000,
});
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });

const mode = process.argv[3] === 'ads' ? 'ads' : 'hip';
const results = await page.evaluate((mode) => {
  const vm = window.__game.weapon;
  const out = [];
  const zs = mode === 'ads' ? [-0.45, -0.52, -0.58, -0.64] : [-0.40, -0.46, -0.52, -0.58];
  const xs = mode === 'ads' ? [-0.04, 0.0, 0.04, 0.08] : [0.20, 0.25, 0.30, 0.35, 0.40];
  const ys = mode === 'ads' ? [-0.02, -0.05, -0.08, -0.11] : [-0.14, -0.18, -0.22, -0.26];
  for (const z of zs)
    for (const x of xs)
      for (const y of ys)
        for (const ry of [-0.16, -0.10, -0.05, 0.0])
          out.push({ pos: [x, y, z], rot: [0.02, ry, 0.02], ...vm.probePose([x, y, z], [0.02, ry, 0.02]) });
  return out;
}, mode);
// 目标：最右 NDC 在 0.55..0.95，下沿 < -0.5，宽高占比 0.4..0.85，全部在近裁剪面之前
const scored = results
  .filter((r) => r.ndcZ[1] < 1 && r.ndcZ[0] < 1)
  .map((r) => {
    const right = r.ndcX[1];
    const bottom = r.ndcY[0];
    // 经典 FPS 构图：枪身上沿略低于画面中心、右侧贴边、枪托出画面下缘
    const score = mode === 'ads'
      ? -Math.abs(r.ndcY[1] + 0.08) * 2.0 - Math.abs(r.ndcX[0] + r.ndcX[1]) * 2.4
      : -Math.abs(r.ndcY[1] + 0.18) * 2.6 -
        Math.abs(right - 0.92) * 1.4 -
        Math.abs(r.ndcX[0] - 0.42) * 1.4;
    return { ...r, score: +score.toFixed(3) };
  })
  .sort((a, b) => b.score - a.score);

console.log('total', results.length);
console.log('TOP', JSON.stringify(scored.slice(0, 6), null, 1));
await browser.close();
