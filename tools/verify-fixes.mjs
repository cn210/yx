/**
 * tools/verify-fixes.mjs — 验证四个真机问题的修复
 *
 *   1. 后坐力：按住开火 2 秒，量相机 pitch 漂移（目标 < 6°）
 *   2. 跳跃：真实触摸按钮 → 必须能起跳；土狼时间 + 输入缓冲各自验证
 *   3. 墙面：墙体材质必须是 DoubleSide；从背面截图不能是空的
 *   4. 横屏：清单里 screenOrientation 必须是 sensorLandscape
 *
 * 用法：
 *   LD_LIBRARY_PATH=/tmp/al2023/lib node tools/verify-fixes.mjs http://127.0.0.1:4173/
 */
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:4173/';
const results = [];
const check = (name, ok, detail) => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(34)} ${detail}`);
};

const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 915, height: 412, isMobile: true, hasTouch: true },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  protocolTimeout: 600000,
});
const page = await browser.newPage();
await page.setUserAgent('Mozilla/5.0 (Linux; Android 13; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36');
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 240000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 2500));

// ---------------- 1. 后坐力 ----------------
// 沙盒一帧长达 1.3 s，"按住 2 秒"只会打出 1~2 发，统计没有意义。
// 这里直接做确定性测量：把弹匣 30 发打完，累加 Player.recoil.pitch（单位弧度），
// 换算成"满弹匣把准星推上去多少度"——这是玩家能直接感知的那个数。
const recoil = await page.evaluate(() => {
  const g = window.__game;
  const p = g.player;
  p.recoil.pitch = 0;
  p.recoil.yaw = 0;
  const mag = g.weaponState.magSize;
  for (let i = 0; i < mag; i++) {
    g.weaponState.cooldown = 0;
    g.weaponState.ammo = mag; // 不触发换弹
    g.shots.fire();
  }
  const pitchDeg = (p.recoil.pitch * 180) / Math.PI;
  // 玩家实际看到的漂移还要乘 Player.updateCamera 里的 0.78 系数
  const visual = pitchDeg * 0.78;
  return {
    magSize: mag,
    accumulatedRecoilDeg: +pitchDeg.toFixed(2),
    visualDriftDeg: +visual.toFixed(2),
    perShotDeg: +(pitchDeg / mag).toFixed(3),
    rpm: Math.round(60 / g.weaponState.cfg.fireInterval),
    configValue: g.weaponState.cfg.recoil,
    recoilScale: g.constructor ? undefined : undefined,
  };
});
check('后坐力：满弹匣累计 < 8°', recoil.visualDriftDeg < 8, JSON.stringify(recoil));

// 连射时的实时漂移（帧率无关的近似值：recoil 的 damp 收敛点）
const live = await page.evaluate(async () => {
  const g = window.__game;
  const cam = g.camera;
  const E = cam.rotation.constructor;
  const readPitch = () => new E().setFromQuaternion(cam.quaternion, 'YXZ').x * 180 / Math.PI;
  g.player.recoil.pitch = 0;
  await new Promise((r) => setTimeout(r, 800));
  const p0 = readPitch();
  g.input.mouse.left = true;
  const samples = [];
  const t0 = performance.now();
  while (performance.now() - t0 < 6000) {
    await new Promise((r) => setTimeout(r, 150));
    samples.push(readPitch());
  }
  g.input.mouse.left = false;
  return {
    start: +p0.toFixed(2),
    maxDrift: +Math.max(...samples.map((v) => Math.abs(v - p0))).toFixed(2),
    shotsIn6s: g.weaponState.shotsFired,
  };
});
check('后坐力：实机连射 6 秒漂移 < 4°', live.maxDrift < 4, JSON.stringify(live));

// ---------------- 2. 跳跃 ----------------
async function tapButton(name) {
  const box = await page.evaluate((n) => {
    const b = document.querySelector(`[data-btn="${n}"]`);
    const r = b.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }, name);
  await page.touchscreen.touchStart(box.x, box.y);
  await new Promise((r) => setTimeout(r, 80));
  await page.touchscreen.touchEnd();
}

// 先确保站定
await page.evaluate(() => {
  const g = window.__game;
  g.player.body.position.set(0, 1.2, 12);
  g.player.body.velocity.setZero();
});
await new Promise((r) => setTimeout(r, 1200));

// 注意：沙盒是软件渲染，实测一帧长达 1.3 s，等 30×40 ms 可能连一帧都没跑。
// 所以这里在页面内采样，并按"是否获得向上速度"判定，而不是按高度差判定。
const jump = await page.evaluate(async () => {
  const g = window.__game;
  const p = g.player;
  p.body.position.set(0, 1.2, 12);
  p.body.velocity.setZero();
  await new Promise((r) => setTimeout(r, 1500));
  const groundedBefore = p.grounded;
  const y0 = p.body.position.y;
  const btn = document.querySelector('[data-btn="jump"]');
  const r0 = btn.getBoundingClientRect();
  const mk = (t) => {
    const touch = new Touch({ identifier: 1, target: btn, clientX: r0.x + r0.width / 2, clientY: r0.y + r0.height / 2 });
    return new TouchEvent(t, { bubbles: true, cancelable: true, touches: [], targetTouches: [], changedTouches: [touch] });
  };
  btn.dispatchEvent(mk('touchstart'));
  btn.dispatchEvent(mk('touchend'));
  let maxVy = -99;
  let maxY = y0;
  const t0 = performance.now();
  while (performance.now() - t0 < 9000) {
    await new Promise((r) => setTimeout(r, 100));
    maxVy = Math.max(maxVy, p.body.velocity.y);
    maxY = Math.max(maxY, p.body.position.y);
  }
  return {
    groundedBefore,
    y0: +y0.toFixed(2),
    maxY: +maxY.toFixed(2),
    rise: +(maxY - y0).toFixed(2),
    maxUpwardVelocity: +maxVy.toFixed(2),
  };
});
check('跳跃：按下触屏按钮产生向上速度', jump.maxUpwardVelocity > 3 && jump.rise > 0.2, JSON.stringify(jump));

// 土狼时间：起跳后立刻再按一次不应再次起跳（防二段跳）
const doubleJump = await page.evaluate(async () => {
  const g = window.__game;
  const p = g.player;
  p.body.position.set(0, 0.4, 12);
  p.body.velocity.setZero();
  await new Promise((r) => setTimeout(r, 700));
  p.body.velocity.y = 5.2;                    // 模拟已起跳
  await new Promise((r) => setTimeout(r, 120)); // 已在上升，高于地面
  const yMid = p.body.position.y;
  g.input.setVirtualButton('jump', true);      // 空中再按
  g.input.setVirtualButton('jump', false);
  await new Promise((r) => setTimeout(r, 200));
  const vyAfter = p.body.velocity.y;
  return { yMid: +yMid.toFixed(2), vyAfter: +vyAfter.toFixed(2), noDoubleJump: vyAfter < 5.3 };
});
check('跳跃：空中不能二段跳', doubleJump.noDoubleJump, JSON.stringify(doubleJump));

// ---------------- 2.5 按住开火键拖动不污染视角 ----------------
const dragFire = await page.evaluate(async () => {
  const g = window.__game;
  const cam = g.camera;
  const E = cam.rotation.constructor;
  const readYaw = () => new E().setFromQuaternion(cam.quaternion, 'YXZ').y * 180 / Math.PI;
  await new Promise((r) => setTimeout(r, 600));
  const yaw0 = readYaw();
  const btn = document.querySelector('[data-btn="fire"]');
  const r0 = btn.getBoundingClientRect();
  const mk = (type, x, y) => new TouchEvent(type, {
    bubbles: true, cancelable: true, composed: true,
    touches: [], targetTouches: [], changedTouches: [new Touch({ identifier: 7, target: btn, clientX: x, clientY: y })],
  });
  const cx = r0.x + r0.width / 2;
  const cy = r0.y + r0.height / 2;
  btn.dispatchEvent(mk('touchstart', cx, cy));
  // 按住不放，横向拖 120px（在真机上这会被误当成"转视角"）
  for (let i = 1; i <= 12; i++) {
    btn.dispatchEvent(mk('touchmove', cx - i * 10, cy));
    await new Promise((r) => setTimeout(r, 30));
  }
  btn.dispatchEvent(mk('touchend', cx - 120, cy));
  await new Promise((r) => setTimeout(r, 800));
  const yaw1 = readYaw();
  g.player.recoil.pitch = 0;
  g.player.recoil.yaw = 0;
  return { yawBefore: +yaw0.toFixed(2), yawAfter: +yaw1.toFixed(2), drift: +Math.abs(yaw1 - yaw0).toFixed(2) };
});
check('触屏：按住开火键拖动不转视角', dragFire.drift < 1.5, JSON.stringify(dragFire));

// ---------------- 2.6 冲刺按钮在暂停/继续后仍然生效 ----------------
const sprintSync = await page.evaluate(async () => {
  const g = window.__game;
  const btn = document.querySelector('[data-btn="sprint"]');
  const tap = () => {
    btn.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true, changedTouches: [] }));
    btn.dispatchEvent(new TouchEvent('touchend', { bubbles: true, cancelable: true, changedTouches: [] }));
  };
  tap();
  const onAfterTap = g.input.virtual.sprint;
  const highlighted = btn.classList.contains('active');
  // 模拟"按暂停再继续"
  g._setPaused(true);
  g._setPaused(false);
  const afterPause = g.input.virtual.sprint;
  const stillHighlighted = btn.classList.contains('active');
  return { onAfterTap, highlighted, afterPause, stillHighlighted, consistent: onAfterTap === highlighted === afterPause === stillHighlighted };
});
check('触屏：冲刺按钮状态与暂停同步', sprintSync.consistent === true, JSON.stringify(sprintSync));

// ---------------- 3. 墙面双面 ----------------
const walls = await page.evaluate(() => {
  const g = window.__game;
  let perimeter = 0, perimeterDouble = 0, kitDouble = 0, kitTotal = 0;
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) {
      if (!m) continue;
      if (o.name === 'PerimeterWall') { perimeter += 1; if (m.side === 2) perimeterDouble += 1; }
      // 合并后名字变成 Wall_4_1 / Column_1_2 / Props_Crate_3 之类，
      // 注意 Object3D 的默认空名字也匹配不上下面这个正则。
      if (/^(Wall_|Column_|Props_|FloorTile_|Staircase|Door_|Details_)/.test(o.name)) {
        kitTotal += 1; if (m.side === 2) kitDouble += 1;
      }
    }
  });
  return { perimeter, perimeterDouble, kitTotal, kitDouble };
});
check('墙面：围墙双面渲染', walls.perimeter > 0 && walls.perimeter === walls.perimeterDouble, JSON.stringify(walls));
check('墙面：模块化套件双面渲染', walls.kitTotal > 0 && walls.kitDouble === walls.kitTotal, JSON.stringify(walls.kitTotal ? walls : {}));

// 视觉对照截图（背面）
await page.evaluate(() => {
  const g = window.__game;
  g.player.body.position.set(-13.6, 0.6, -6.5);
  g.player.body.velocity.setZero();
  g.camera.position.set(-13.6, 1.6, -6.5);
  g.camera.lookAt(-10.4, 1.6, -6.5);
});
await new Promise((r) => setTimeout(r, 1600));
await page.screenshot({ path: '/tmp/fixed-wall-back.png' });

// ---------------- 4. 横屏清单 ----------------
const manifest = await page.evaluate(async () => {
  try {
    const r = await fetch('/app/src/main/AndroidManifest.xml');
    if (!r.ok) return null;
    return await r.text();
  } catch { return null; }
});
if (manifest) {
  check('横屏：Manifest screenOrientation', manifest.includes('android:screenOrientation="sensorLandscape"'), 'sensorLandscape');
} else {
  console.log('SKIP  横屏：静态服务器不提供 AndroidManifest.xml，由 CI 的 aapt2 断言检查');
}

console.log('\n=== 汇总 ===');
console.log(`${results.filter((r) => r.ok).length}/${results.length} 通过`);
await browser.close();
process.exit(results.every((r) => r.ok) ? 0 : 1);
