// 阶段 5（打磨）+ 阶段 6（性能）验收
//
// 【重要】本脚本**不输出任何帧率/FPS/帧时间数字**。
//   沙盒是 SwiftShader 软件光栅化，同一段渲染代码能在不同分钟测出 21ms 和 1976ms
//   （阶段 3 已经记录过这个结论）。这里只用确定性指标：
//     - draw call / 三角形数（renderer.info，同步、可复现）
//     - 场景对象 / 几何 / 贴图 / 材质数量
//     - 堆内存（performance.memory）
//     - 逻辑层面的计数器（mixer 调用次数、AI update 次数、音效 panner 数量）
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 900, height: 520 },
  executablePath: await chromium.executablePath(), headless: 'shell', protocolTimeout: 600000,
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.log('[console.error]', m.text()); });
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 2000));

// ---------- 1. 合并 / 材质 / 资源统计 ----------
const assets = await page.evaluate(() => {
  const g = window.__game;
  const r = g.renderer;
  let meshes = 0, skinned = 0, casters = 0, materials = new Set(), geometries = new Set();
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    meshes += 1;
    if (o.isSkinnedMesh) skinned += 1;
    if (o.castShadow) casters += 1;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of list) if (m) materials.add(m.uuid);
    if (o.geometry) geometries.add(o.geometry.uuid);
  });
  return {
    sceneMeshes: meshes,
    skinnedMeshes: skinned,
    shadowCasters: casters,
    uniqueMaterials: materials.size,
    uniqueGeometries: geometries.size,
    rendererGeometries: r.info.memory.geometries,
    rendererTextures: r.info.memory.textures,
    programs: r.info.programs?.length ?? null,
    levelMerge: g.level.mergeStats,
    skylineMerge: g.level.skylineMergeStats,
    enemyMeshesPerUnit: g.enemies.units.map((u) => {
      let n = 0;
      u.root.traverse((o) => { if (o.isMesh) n += 1; });
      return n;
    }),
  };
});
console.log('--- 1. 几何合并 / 材质统计 ---');
console.log(JSON.stringify(assets, null, 1));

// ---------- 2. draw call（6 个朝向，关阴影的前向 pass） ----------
const calls = await page.evaluate(() => {
  const g = window.__game;
  const r = g.renderer;
  const probe = (dir) => {
    g.camera.lookAt(dir[0], dir[1], dir[2]);
    g.camera.updateMatrixWorld(true);
    r.shadowMap.enabled = false;
    r.info.reset();
    r.render(g.scene, g.camera);
    const out = { calls: r.info.render.calls, tris: r.info.render.triangles };
    r.shadowMap.enabled = true;
    return out;
  };
  g.debugSetCamera([0, 1.7, 0], [0, 1.6, -1]);
  const views = {
    north: probe([0, 1.6, -100]),
    south: probe([0, 1.6, 100]),
    east: probe([100, 1.6, 0]),
    west: probe([-100, 1.6, 0]),
    sky: probe([0, 100, 0.01]),
    ground: probe([0, -100, 0.01]),
  };
  r.info.reset();
  g.postfx.render(0);
  const fullFrame = { calls: r.info.render.calls, tris: r.info.render.triangles };
  return { views, fullFrame };
});
console.log('--- 2. draw call（关阴影的前向 pass）---');
console.log(JSON.stringify(calls, null, 1));

// ---------- 3. 视锥剔除：转到背后时敌人不再绘制 ----------
const culling = await page.evaluate(() => {
  const g = window.__game;
  const r = g.renderer;
  const count = () => {
    r.shadowMap.enabled = false;
    r.info.reset();
    r.render(g.scene, g.camera);
    const n = r.info.render.calls;
    r.shadowMap.enabled = true;
    return n;
  };
  // 相机站在场地最南端（z=16）：面向北 → 8 个敌人有 7 个在视野里
  g.debugSetCamera([0, 1.7, 16], [0, 1.5, -20]);
  const facingEnemies = count();
  // 同一位置转身面向南墙（背后只有一面墙，敌人全在身后）
  g.debugSetCamera([0, 1.7, 16], [0, 1.5, 40]);
  const facingAway = count();
  return {
    facingEnemies,
    facingAway,
    cullFlagged: g.enemies.units.map((u) => {
      let all = true;
      u.root.traverse((o) => { if (o.isMesh && !o.frustumCulled) all = false; });
      return all;
    }),
    cullRadius: g.enemies.units[0]?.cullRadius ?? null,
  };
});
console.log('--- 3. 视锥剔除 ---');
console.log(JSON.stringify(culling, null, 1));

// ---------- 4. 敌人距离分档（AI / mixer 降频） ----------
const lod = await page.evaluate(() => {
  const g = window.__game;
  g.debugSetCamera([0, 1.7, 4], [0, 1.5, -20]);
  g.player.position.set(0, 0, 4);
  const n = g.enemies.units.length;
  const aiCalls = new Array(n).fill(0);
  const mixerCalls = new Array(n).fill(0);
  g.enemies.units.forEach((u, i) => {
    const f = u.ai.update.bind(u.ai);
    u.ai.update = (dt, a) => { aiCalls[i] += 1; return f(dt, a); };
    const m = u.mixer.update.bind(u.mixer);
    u.mixer.update = (dt) => { mixerCalls[i] += 1; return m(dt); };
  });
  const FRAMES = 90;
  for (let i = 0; i < FRAMES; i++) g.enemies.update(1 / 60);
  const cfg = g.enemies.units[0].ai.cfg;
  void cfg;
  return {
    frames: FRAMES,
    tiers: g.enemies.units.map((u) => u.ai.lodTier),
    distances: g.enemies.units.map((u) => +u.ai.distToPlayer.toFixed(1)),
    aiCalls,
    mixerCalls,
    // 近档应该 = 90 次，中档 45，远档 30
    expected: g.enemies.units.map((u) =>
      u.ai.lodTier === 0 ? FRAMES : u.ai.lodTier === 1 ? FRAMES / 2 : FRAMES / 3,
    ),
  };
});
console.log('--- 4. 敌人距离分档（90 帧内 AI / mixer 调用次数）---');
console.log(JSON.stringify(lod, null, 1));

// ---------- 5. 阶段 5：空间音频 ----------
const audio = await page.evaluate(() => {
  const g = window.__game;
  const a = g.audio;
  const before = { unlocked: a.unlocked, model: a.spatialModel, hasListener: !!a.ctx?.listener };
  // 播一个带世界坐标的音效，看是否创建了 PannerNode
  const src = a.play('enemy_attack', { volume: 0.3, pos: { x: 5, y: 1, z: -5 } });
  const src2 = a.play('enemy_attack', { volume: 0.3 }); // 不传坐标 → 2D
  // 注意：listener 是**上一帧**的相机位姿（Game 每帧在 postfx 之前写入）。
  // 所以这里拿真实游戏循环跑过的值，先用 debugSetCamera 把相机放到已知位置，
  // 再等一个真实帧（见调用外的 await）—— 本函数内只能报告"有 listener 且被写入过"。
  let listenerPos = null;
  const L = a.ctx?.listener;
  if (L) {
    listenerPos = L.positionX
      ? [L.positionX.value, L.positionY.value, L.positionZ.value]
      : null;
  }
  return {
    ...before,
    spatialCreationHasPanner: !!src?.panner,
    flatHasPanner: !!src2?.panner,
    listenerPos: listenerPos?.map((v) => +v.toFixed(2)) ?? null,
    cameraPos: g.camera.position.toArray().map((v) => +v.toFixed(2)),
  };
});
console.log('--- 5. 空间音频 ---');
console.log(JSON.stringify(audio, null, 1));

// ---------- 6. 阶段 5：打击感 / UI 缓动 / 受击硬直 ----------
const feel = await page.evaluate(() => {
  const g = window.__game;
  // a) 开火 → 相机抖动 + 后坐
  g._camShake = 0;
  g.player.recoil.pitch = 0;
  g.shots.fire();
  const shakeAfterShot = g._camShake;
  const recoilAfterShot = +g.player.recoil.pitch.toFixed(4);

  // b) 敌人受击硬直：mixer.timeScale 被压到 0.25，然后缓出恢复
  const u = g.enemies.units[0];
  const tsBefore = u.mixer.timeScale;
  g.enemies.damage(u, 10, 'body', new g.camera.position.constructor(0, 0, -1));
  const tsHit = u.mixer.timeScale;
  const staggerTimer = u.staggerTimer;
  // 推进 0.3s 让硬直结束
  for (let i = 0; i < 20; i++) g.enemies.update(1 / 60);
  const tsRecovered = u.mixer.timeScale;

  // c) UI 缓动：命中标记/击杀横幅的 transition 曲线（CSS 计算值）
  const hm = getComputedStyle(document.getElementById('hitmarker')).transition;
  const kb = getComputedStyle(document.getElementById('kill-banner')).transition;
  const bar = getComputedStyle(document.querySelector('#hud .meter.health .bar > i')).transition;

  return {
    camShakeTriggered: shakeAfterShot > 0,
    recoilAfterShot,
    stagger: { tsBefore, tsHit, staggerTimer: +staggerTimer.toFixed(2), tsRecovered },
    cssHitmarkerTransition: hm,
    cssKillBannerTransition: kb,
    cssHealthBarTransition: bar,
  };
});
console.log('--- 6. 打击感 / UI 缓动 ---');
console.log(JSON.stringify(feel, null, 1));

// ---------- 7. 阶段 5：低血量脉冲 + 弹孔贴图 ----------
const polish = await page.evaluate(async () => {
  const g = window.__game;
  g.health.respawn();
  g.health.damage(80, null, g.camera); // 100 → 20 = 20%
  g.health.update(1 / 60, g.camera);
  const critical = document.getElementById('hud').classList.contains('critical');
  g.health.respawn();
  g.health.update(1 / 60, g.camera);
  const criticalAfterHeal = document.getElementById('hud').classList.contains('critical');
  const holeTex = g.fx.decals.meshes[0].material.map;
  return {
    criticalAtLowHp: critical,
    criticalClearedOnHeal: !criticalAfterHeal,
    decalTexSize: [holeTex.image?.width ?? 0, holeTex.image?.height ?? 0],
    decalPoolSize: g.fx.decals.size,
    sparkCapacity: g.fx.sparks.capacity,
    tracerPoolSize: g.fx.tracers.items.length,
  };
});
console.log('--- 7. 低血量脉冲 / 池上限 ---');
console.log(JSON.stringify(polish, null, 1));

// ---------- 8. 贴图清单（尺寸 vs 用途）----------
const textures = await page.evaluate(() => {
  const g = window.__game;
  const seen = new Map();
  const visit = (tex, tag) => {
    if (!tex?.image) return;
    const w = tex.image.width ?? tex.image.naturalWidth ?? 0;
    const h = tex.image.height ?? tex.image.naturalHeight ?? 0;
    if (!w) return;
    const key = `${tag}:${w}x${h}`;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  };
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of list) {
      if (!m) continue;
      visit(m.map, 'albedo');
      visit(m.normalMap, 'normal');
      visit(m.roughnessMap, 'roughness');
      visit(m.metalnessMap, 'metalness');
      visit(m.emissiveMap, 'emissive');
    }
  });
  // 环境贴图（HDRI / PMREM）
  const env = g.scene.environment?.image ?? null;
  return {
    materialTextures: [...seen.entries()],
    hdri: env ? `${env.width}x${env.height}` : null,
    hdriSourceFile: 'assets/hdri/puresky_evening_srgb.hdr (2048×1024)',
  };
});
console.log('--- 8. 贴图规格 ---');
console.log(JSON.stringify(textures, null, 1));

// ---------- 9. 60 秒无操作稳定性（堆 / 对象数） ----------
const stability = await page.evaluate(async () => {
  const g = window.__game;
  const heap = () => (performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null);
  const snap = () => {
    let meshes = 0;
    g.scene.traverse((o) => { if (o.isMesh) meshes += 1; });
    return {
      heapMB: heap(),
      sceneChildren: g.scene.children.length,
      meshes,
      geometries: g.renderer.info.memory.geometries,
      textures: g.renderer.info.memory.textures,
    };
  };
  g.debugSetCamera([0, 1.7, 6], [0, 1.5, -20]);
  g.health.respawn();
  await new Promise((r) => setTimeout(r, 500));
  const before = snap();
  // 3600 帧逻辑推进（含射击 200 次，让对象池真的转起来）
  for (let i = 0; i < 3600; i++) {
    g.enemies.update(1 / 60);
    g.health.update(1 / 60, g.camera);
    g.shots.update(1 / 60);
    if (i % 18 === 0 && g.weaponState.ammo > 0) {
      g.shots.fire();
      g.weaponState.cooldown = 0;
    }
    if (g.weaponState.ammo === 0) g.weaponState.refill?.();
  }
  await new Promise((r) => setTimeout(r, 400));
  const after = snap();
  return {
    simulatedFrames: 3600,
    heapBeforeMB: before.heapMB,
    heapAfterMB: after.heapMB,
    heapDeltaMB: before.heapMB != null ? +(after.heapMB - before.heapMB).toFixed(1) : null,
    sceneChildren: [before.sceneChildren, after.sceneChildren],
    meshes: [before.meshes, after.meshes],
    geometries: [before.geometries, after.geometries],
    textures: [before.textures, after.textures],
    decalsActive: g.fx.decals.count,
    decalsSpawned: g.fx.decals.stats.spawned,
    decalsPool: g.fx.decals.size,
  };
});
console.log('--- 9. 3600 帧稳定性（确定性指标，无帧率）---');
console.log(JSON.stringify(stability, null, 1));

await browser.close();
