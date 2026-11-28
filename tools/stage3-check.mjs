// 阶段 3 验收：射击 / 命中 / 对象池 / 弹药 / 帧率（含 30 秒连射压测）
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 1024, height: 576 },
  executablePath: await chromium.executablePath(), headless: 'shell', protocolTimeout: 600000,
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.log('[console.error]', m.text()); });
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 1200));

// 【阶段 4 兼容】敌人现在会追击玩家。阶段 3 的验收是"固定靶"测试，
// 这里把敌人系统冻结，让每个断言依旧可复现（阶段 4 的移动/感知在 stage4-check 里测）。
await page.evaluate(() => {
  const g = window.__game;
  g.enemies.update = () => {};
  g.enemies.units.forEach((u) => {
    u.ai.state = 'Idle';
    u.body.velocity.set(0, 0, 0);
  });
});

// ---------- 1. 基础命中 ----------
const aim = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[0];
  const p = u.root.position;
  g.debugSetCamera([p.x, 1.4, p.z + 5], [p.x, 1.0, p.z]);
  return { enemy: p.toArray() };
});
await new Promise((r) => setTimeout(r, 900));

const result = await page.evaluate(() => {
  const g = window.__game;
  const before = { ...g.shots.stats };
  const hBefore = g.enemies.units[0].health;
  for (let i = 0; i < 6; i++) { g.shots.fire(); g.weaponState.cooldown = 0; }
  return {
    before, after: { ...g.shots.stats },
    enemyHealth: [hBefore, g.enemies.units[0].health],
    ammo: g.weaponState.ammo,
    diag: g.shots.diagnosis,
  };
});
console.log('--- 射击 6 发 ---');
console.log(JSON.stringify(result, null, 1));

// ---------- 2. 爆头 ----------
const head = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[1];
  const p = u.root.position;
  const h = u.proxy.head.getWorldPosition(new g.camera.position.constructor());
  g.debugSetCamera([p.x, h.y, p.z + 4.2], [p.x, h.y, p.z]);
  return { headY: +h.y.toFixed(2), hp: u.health };
});
await new Promise((r) => setTimeout(r, 900));
const headShot = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[1];
  const hpBefore = u.health;
  g.shots.fire();
  return { hpBefore, hpAfter: u.health, headshots: g.shots.stats.headshots, part: g.shots.lastShot?.part };
});
console.log('--- 爆头 ---');
console.log(JSON.stringify({ ...head, ...headShot }, null, 1));

// ---------- 3. 打死一个 ----------
const killRes = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[1];
  let n = 0;
  while (u.alive && n < 40) { g.shots.fire(); g.weaponState.cooldown = 0; n++; }
  return {
    shotsToKill: n,
    alive: u.alive,
    proxyInScene: !!u.proxy.group.parent,
    rootVisible: u.root.visible,
    kills: g.shots.stats.kills,
    enemiesAlive: g.enemies.alive,
  };
});
console.log('--- 击杀 ---');
console.log(JSON.stringify(killRes, null, 1));

// 死后还能不能打中？
const afterDeath = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[1];
  const p = u.root.position;
  g.debugSetCamera([p.x, 1.2, p.z + 3], [p.x, 1.0, p.z]);
  return new Promise((res) => setTimeout(() => {
    const hitsBefore = g.shots.stats.hits;
    for (let i = 0; i < 4; i++) { g.shots.fire(); g.weaponState.cooldown = 0; }
    res({ hitsAdded: g.shots.stats.hits - hitsBefore, lastType: g.shots.lastShot?.type ?? null });
  }, 600));
});
console.log('--- 死后判定 ---');
console.log(JSON.stringify(afterDeath, null, 1));

// ---------- 4. 弹药 / 换弹 ----------
const ammo = await page.evaluate(async () => {
  const g = window.__game;
  const w = g.weaponState;
  w.refill();
  w.ammo = 2;
  const out = { startAmmo: w.ammo };
  g.shots.fire(); w.cooldown = 0;
  g.shots.fire(); w.cooldown = 0;
  g.weaponState.reloadTimer = 0;
  out.afterDry = w.ammo;
  const blocked = g.shots.fire();
  out.fireWhileEmpty = blocked;
  out.autoReloadStarted = w.reloading;
  // 手动推进换弹计时（确定性，不依赖游戏主循环的帧率）
  w.update(1.7);
  out.reloadDone = !w.reloading;
  out.ammoAfterReload = w.ammo;
  out.reserveAfter = w.reserve;
  out.firedWhileReloading = (() => {
    w.ammo = 5;
    w.startReload();
    const ok = w.tryFire(); // 换弹中必须被禁止 → 期望 false
    w.update(2.0);
    return ok;
  })();
  g.hud.syncWeapon(w);
  out.hudAfterSync = document.getElementById('ammo-current').textContent +
    ' ' + document.getElementById('ammo-reserve').textContent;
  out.hudText = document.getElementById('ammo-current').textContent + ' ' + document.getElementById('ammo-reserve').textContent;
  return out;
});
console.log('--- 弹药 / 换弹 ---');
console.log(JSON.stringify(ammo, null, 1));

// ---------- 5. 连射压测（只测确定性指标）----------
// ⚠️ 这里刻意【不报 FPS】。沙箱用 SwiftShader 软件光栅 + CPU 争抢，
//    同一段渲染代码能在不同分钟测出 21ms 和 1976ms，帧时间数据毫无意义。
//    能确定归因的是三件事，全部不受 GPU 异步影响：
//      ① 发射逻辑的纯 CPU 成本（同步 JS）
//      ② 堆内存增长（performance.memory，同步）
//      ③ 对象池上限 + 场景对象数（证明"没有 new 一堆对象"）
//    真实设备上的帧率请用 F1 面板或 __diag().fps 观察。
const stress = await page.evaluate(async () => {
  const g = window.__game;
  const w = g.weaponState;
  w.refill();
  // 面向北墙连射，每发都会产生弹孔 + 火花，压满对象池
  g.debugSetCamera([0, 1.72, 8], [0, 1.55, -20]);
  await new Promise((r) => setTimeout(r, 800));

  const heap = () =>
    performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null;

  // --- 基线快照 ---
  const baseline = {
    heapMB: heap(),
    sceneObjects: g.scene.children.length,
    geometries: g.renderer.info.memory.geometries,
    textures: g.renderer.info.memory.textures,
    decals: g.fx.decals.stats.spawned,
  };

  // --- 连发 1000 发，只做一次极轻的让出，保证不阻塞 ---
  const TOTAL = 1000;
  const t0 = performance.now();
  for (let i = 0; i < TOTAL; i++) {
    if (w.ammo === 0) w.refill();
    w.cooldown = 0;
    g.shots.fire();
  }
  const fireMs = performance.now() - t0;
  // 让所有特效走完生命周期
  for (let i = 0; i < 60; i++) g.shots.update(0.016);

  const after = {
    heapMB: heap(),
    sceneObjects: g.scene.children.length,
    geometries: g.renderer.info.memory.geometries,
    textures: g.renderer.info.memory.textures,
    decals: g.fx.decals.stats.spawned,
  };

  const s = g.shots.stats;
  return {
    shotsFired: TOTAL,
    // ① CPU 成本
    totalFireMs: +fireMs.toFixed(0),
    msPerShot: +(fireMs / TOTAL).toFixed(3),
    // ② 堆
    heapBeforeMB: baseline.heapMB,
    heapAfterMB: after.heapMB,
    heapDeltaMB:
      baseline.heapMB != null ? +(after.heapMB - baseline.heapMB).toFixed(1) : null,
    // ③ 池与场景对象（数量不随发射次数增长 = 无泄漏）
    sceneObjects: [baseline.sceneObjects, after.sceneObjects],
    geometries: [baseline.geometries, after.geometries],
    textures: [baseline.textures, after.textures],
    decalsSpawned: after.decals,
    decalsRecycled: g.fx.decals.stats.recycled,
    decalsActive: g.fx.decals.count,
    decalsPoolSize: g.fx.decals.size,
    sparksAlive: g.fx.sparks.alive,
    sparksCapacity: g.fx.sparks.capacity,
    tracersPool: g.fx.tracers.items.length,
    tracersActive: g.fx.tracers.active,
    wallHits: s.decals,
    renderCalls: g._frameStats?.calls ?? 0,
  };
});
console.log('--- 1000 发连射压测（确定性指标）---');
console.log(JSON.stringify(stress, null, 1));

// ---------- 6. 弹孔朝向 / 光源常驻检查 ----------
const geo = await page.evaluate(() => {
  const g = window.__game;
  const d = g.fx.decals.meshes.find((m) => m.visible);
  const n = new g.camera.position.constructor();
  n.set(0, 0, 1).transformDirection(d.matrix); // 贴片 +Z = 表面法线
  const pos = new g.camera.position.constructor().setFromMatrixPosition(d.matrix);
  const light = g.shots._hitSceneLight;
  const mf = g.fx.muzzleFlash;
  return {
    decalNormal: n.toArray().map((v) => +v.toFixed(2)),
    decalPos: pos.toArray().map((v) => +v.toFixed(2)),
    decalSizeX: +new g.camera.position.constructor(d.matrix.elements[0], d.matrix.elements[1], d.matrix.elements[2]).length().toFixed(2),
    decalCount: g.fx.decals.count,
    decalLimit: g.fx.decals.size,
    impactLightVisible: light?.visible ?? null,
    impactLightIntensity: light ? +light.intensity.toFixed(2) : null,
    muzzleSpriteVisible: mf.sprite.visible,
    muzzleLightVisible: mf.light.visible,
    muzzleLightIntensity: +mf.light.intensity.toFixed(2),
  };
});
console.log('--- 弹孔朝向 / 光源 ---');
console.log(JSON.stringify(geo, null, 1));


await browser.close();
