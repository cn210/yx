/**
 * tools/repro-touch.mjs — 复现"手机端跳跃/技能用不了"与"后坐力过大"
 *
 * 思路：不靠真机，用 Chromium 的移动端模拟（touch events + 移动 UA + 竖屏视口）
 * 把页面跑起来，然后用真实 DOM 事件去点触屏按钮，读运行时状态判断"按下去有没有生效"。
 *
 * 用法：
 *   LD_LIBRARY_PATH=/tmp/al2023/lib node tools/repro-touch.mjs [url]
 */
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:4173/';

const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 412, height: 915, deviceScaleFactor: 2, isMobile: true, hasTouch: true, isLandscape: false },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  protocolTimeout: 600000,
});

const page = await browser.newPage();
// 伪装成手机：否则 isTouchDevice() 在 headless 里可能为 false，走不到触屏分支
await page.setUserAgent(
  'Mozilla/5.0 (Linux; Android 13; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
);
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('console', (m) => {
  if (m.type() === 'error') console.log('[console.error]', m.text());
});

await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 240000 });

const diag0 = await page.evaluate(() => window.__diag());
console.log('--- 0. 启动状态 ---');
console.log(JSON.stringify(diag0, null, 1));

// 进入游戏
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 1500));

// ---------- 1. 触屏按钮是否真的存在且可点 ----------
const buttons = await page.evaluate(() => {
  const ui = document.getElementById('touch-ui');
  const list = [...document.querySelectorAll('#touch-buttons [data-btn]')];
  return {
    touchUiHidden: ui?.classList.contains('hidden'),
    buttonNames: list.map((b) => b.dataset.btn),
    // 每个按钮的可见性/可点击性（旧内核里 pointer-events 被父层吃掉是常见问题）
    rects: list.map((b) => {
      const r = b.getBoundingClientRect();
      const cs = getComputedStyle(b);
      return {
        name: b.dataset.btn,
        w: Math.round(r.width), h: Math.round(r.height),
        x: Math.round(r.x), y: Math.round(r.y),
        pointerEvents: cs.pointerEvents,
        display: cs.display,
      };
    }),
  };
});
console.log('\n--- 1. 触屏按钮 DOM ---');
console.log(JSON.stringify(buttons, null, 1));

// ---------- 2. 真实触摸"跳跃"按钮 → 看 player 有没有跳 ----------
async function touchTap(name) {
  const box = await page.evaluate((n) => {
    const b = document.querySelector(`[data-btn="${n}"]`);
    if (!b) return null;
    const r = b.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }, name);
  if (!box) return { ok: false, reason: 'button not found' };
  await page.touchscreen.touchStart(box.x, box.y);
  await new Promise((r) => setTimeout(r, 60));
  await page.touchscreen.touchEnd();
  return { ok: true, at: box };
}

const before = await page.evaluate(() => ({
  y: window.__game.player.body.position.y,
  grounded: window.__game.player.grounded,
  active: window.__game.player.active,
  touchMode: window.__game.touchMode,
}));
console.log('\n--- 2. 跳跃前 ---');
console.log(JSON.stringify(before, null, 1));

const tapRes = await touchTap('jump');
console.log('tap:', JSON.stringify(tapRes));

// 连续采样 1.2s，看 y 是否上升
let maxY = before.y;
for (let i = 0; i < 24; i++) {
  await new Promise((r) => setTimeout(r, 50));
  const y = await page.evaluate(() => window.__game.player.body.position.y);
  if (y > maxY) maxY = y;
}
console.log(`跳跃结果：起跳高度 ${before.y.toFixed(3)} → 峰值 ${maxY.toFixed(3)} （差 ${(maxY - before.y).toFixed(3)} m）`);

// ---------- 3. 输入层是否收到 jump（拆开"事件到没到"和"逻辑对不对"） ----------
const inputState = await page.evaluate(() => {
  const inp = window.__game.input;
  // 主动注入一次，看 Input → Player 这一层通不通
  inp.setVirtualButton('jump', true);
  const queued = inp._jumpQueued;
  inp.setVirtualButton('jump', false);
  return {
    jumpQueuedAfterVirtual: queued,
    active: window.__game.player.active,
    grounded: window.__game.player.grounded,
    virtualKeys: Object.keys(inp.virtual),
  };
});
console.log('\n--- 3. 直接注入虚拟跳跃 ---');
console.log(JSON.stringify(inputState, null, 1));

// ---------- 4. 竖屏/横屏 ----------
const orient = await page.evaluate(() => ({
  innerW: window.innerWidth,
  innerH: window.innerHeight,
  isPortrait: window.innerHeight > window.innerWidth,
  screenOrientLock: typeof screen.orientation?.lock,
}));
console.log('\n--- 4. 视口方向 ---');
console.log(JSON.stringify(orient, null, 1));

// ---------- 5. 后坐力量化：连开 10 枪，量相机 pitch 漂移 ----------
const recoil = await page.evaluate(() => {
  const g = window.__game;
  // 直接用 Player 的接口测：单发后坐叠加多少弧度
  const p = g.player;
  p.recoil.pitch = 0; p.recoil.yaw = 0;
  const cfg = g.weaponState.cfg.recoil;
  const before = { pitch: p.recoil.pitch, yaw: p.recoil.yaw };
  g.shots.fire();
  const after = { pitch: p.recoil.pitch, yaw: p.recoil.yaw };
  return {
    cfgRecoil: cfg,
    singleShotPitchDeg: +(after.pitch * 180 / Math.PI).toFixed(2),
    singleShotYawDeg: +(after.yaw * 180 / Math.PI).toFixed(2),
    firePerSecond: +(1 / g.weaponState.cfg.fireInterval).toFixed(1),
    magDumpPitchDeg: +(Math.abs(after.pitch) * 30 * 180 / Math.PI).toFixed(1),
    note: '单发数值 × 连发发数 = 枪口上抛总量',
    before, after,
  };
});
console.log('\n--- 5. 后坐力量化 ---');
console.log(JSON.stringify(recoil, null, 1));

// ---------- 6. 围墙背面（法线/双面） ----------
const walls = await page.evaluate(() => {
  const g = window.__game;
  const out = [];
  g.level.group.traverse((o) => {
    if (o.isMesh && (o.name === 'PerimeterWall' || o.name === 'LevelMerged')) {
      const m = o.material;
      out.push({
        name: o.name,
        side: m?.side,             // 0 = FrontSide
        doubleSided: m?.side === 2,
        // BoxGeometry 有 24 个位置顶点 → 6 个面各 1 个四边形
        positions: o.geometry?.attributes?.position?.count ?? 0,
        castShadow: o.castShadow,
      });
    }
  });
  return out.slice(0, 6);
});
console.log('\n--- 6. 围墙材质 ---');
console.log(JSON.stringify(walls, null, 1));

// 截一张竖屏图
await page.screenshot({ path: '/tmp/repro-portrait.png' });

await browser.close();
console.log('\n完成。截图：/tmp/repro-portrait.png');
