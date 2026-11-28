/**
 * tools/repro-deep.mjs — 深入定位四个问题的根因
 *   A. 跳跃为什么不触发（grounded 判定）
 *   B. 后坐力实际数值（相机 pitch 漂移、viewmodel 位移）
 *   C. 墙面单双面（GLTF 模块墙 vs 程序化围墙）
 *   D. 冲刺按钮是否生效
 */
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:4173/';

const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 412, height: 915, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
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

// ---------------- A. grounded 判定 ----------------
const groundedDiag = await page.evaluate(() => {
  const p = window.__game.player;
  const ph = window.__game.physics;
  const b = p.body;
  const r = p.physics.raycastDown(
    { x: b.position.x, y: b.position.y, z: b.position.z },
    5.0,
  );
  // 手动复现 raycastDown，换各种参数看谁挡了谁
  const CANNON = p.physics.world.constructor;
  void CANNON;
  const world = ph.world;
  const variants = {};
  const tryRay = (label, opts) => {
    const res = new (world.raycastClosest.length >= 0 ? Object : Object)();
    void res;
    const rr = new (window.__cannon ? window.__cannon.RaycastResult : Object)();
    void rr;
    try {
      const out = { hasHit: null };
      const start = { x: b.position.x, y: b.position.y, z: b.position.z };
      const end = { x: b.position.x, y: b.position.y - 5, z: b.position.z };
      // 用 cannon 的 Vec3 需要实例，这里用 world 内部 API 的宽松支持
      void start; void end;
      out.note = 'skip';
      variants[label] = out;
    } catch (e) {
      variants[label] = { error: String(e) };
    }
  };
  tryRay('noop', {});
  return {
    bodyY: +b.position.y.toFixed(4),
    radius: 0.36,
    groundedFlag: p.grounded,
    raycastDown_5m: r,
    bodies: world.bodies.length,
    bodyList: world.bodies.map((bb) => ({
      name: bb.userData?.name ?? (bb.mass === 0 ? 'static' : 'dynamic'),
      group: bb.collisionFilterGroup,
      mask: bb.collisionFilterMask,
      y: +bb.position.y.toFixed(2),
      shape: bb.shapes?.[0]?.constructor?.name,
    })),
  };
});
console.log('--- A. 地面检测 ---');
console.log(JSON.stringify(groundedDiag, null, 1));

// ---------------- B. 后坐力 ----------------
const recoilDiag = await page.evaluate(async () => {
  const g = window.__game;
  const p = g.player;
  const cam = g.camera;
  const THREE_Euler = cam.rotation.constructor;
  const readPitch = () => {
    const e = new THREE_Euler().setFromQuaternion(cam.quaternion, 'YXZ');
    return e.x * 180 / Math.PI;
  };
  const pitch0 = readPitch();
  const vm0 = { z: g.weapon.model?.position?.z };
  // 按住开火 2 秒（真实走 _loop 的射击分支）
  g.input.mouse.left = true;
  const samples = [];
  const t0 = performance.now();
  while (performance.now() - t0 < 2000) {
    await new Promise((r) => setTimeout(r, 100));
    samples.push(+readPitch().toFixed(2));
  }
  g.input.mouse.left = false;
  const afterFire = readPitch();
  // 停止 1.5 秒，看能不能回正
  await new Promise((r) => setTimeout(r, 1500));
  const recovered = readPitch();
  return {
    pitchStart: +pitch0.toFixed(2),
    pitchSamplesDuringFire: samples,
    pitchMaxDriftDeg: +(Math.max(...samples.map((s) => Math.abs(s - pitch0)))).toFixed(2),
    pitchAfterFire: +afterFire.toFixed(2),
    pitchAfterRecover: +recovered.toFixed(2),
    shotsFired: g.weaponState.shotsFired,
    weaponKickSetting: g.weaponState.cfg.recoil,
    vmZstart: vm0.z,
    camShakeAmpSetting: 0.0035,
  };
});
console.log('\n--- B. 后坐力（按住开火 2 秒） ---');
console.log(JSON.stringify(recoilDiag, null, 1));

// ---------------- C. 墙面单双面 ----------------
const wallDiag = await page.evaluate(async () => {
  const g = window.__game;
  const sides = {};
  let total = 0;
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    total += 1;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) {
      if (!m) continue;
      const k = `side=${m.side}`;
      sides[k] = (sides[k] || 0) + 1;
    }
  });
  const mods = {};
  for (const f of ['Wall_1.glb', 'Wall_2.glb', 'Wall_3.glb', 'Wall_4.glb', 'FloorTile_Basic.glb', 'Props_Crate.glb', 'Column_1.glb']) {
    try {
      const gltf = await g.assets.model(`assets/models/modular/${f}`);
      const info = [];
      gltf.scene.traverse((o) => {
        if (!o.isMesh) return;
        const pos = o.geometry.attributes.position;
        // 包围盒体积 / 开放边检测：判断是不是"单层面片"
        const p = o.geometry.attributes.position.array;
        let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, minZ = 1e9, maxZ = -1e9;
        for (let i = 0; i < p.length; i += 3) {
          minX = Math.min(minX, p[i]); maxX = Math.max(maxX, p[i]);
          minY = Math.min(minY, p[i + 1]); maxY = Math.max(maxY, p[i + 1]);
          minZ = Math.min(minZ, p[i + 2]); maxZ = Math.max(maxZ, p[i + 2]);
        }
        info.push({
          verts: pos.count,
          tris: (o.geometry.index ? o.geometry.index.count : pos.count) / 3,
          side: o.material.side,
          bbox: [+(maxX - minX).toFixed(2), +(maxY - minY).toFixed(2), +(maxZ - minZ).toFixed(2)],
        });
      });
      mods[f] = info;
    } catch (e) {
      mods[f] = { error: String(e).slice(0, 120) };
    }
  }
  return { totalMeshes: total, materialSideHistogram: sides, modularWallMeshes: mods };
});
console.log('\n--- C. 墙面 side（0=Front 1=Back 2=Double） ---');
console.log(JSON.stringify(wallDiag, null, 2).slice(0, 5000));

// ---------------- D. 冲刺 ----------------
const sprintDiag = await page.evaluate(() => {
  const g = window.__game;
  const b = g.player.body;
  const speed0 = Math.hypot(b.velocity.x, b.velocity.z);
  // 直接按冲刺按钮
  const btn = document.querySelector('[data-btn="sprint"]');
  const ev = (t) => btn.dispatchEvent(new TouchEvent(t, { bubbles: true, cancelable: true }));
  ev('touchstart');
  const sprintOn = g.input.virtual.sprint;
  ev('touchend');
  return { speed0: +speed0.toFixed(2), sprintToggled: sprintOn };
});
console.log('\n--- D. 冲刺按钮 ---');
console.log(JSON.stringify(sprintDiag, null, 1));

await browser.close();
