// 阶段 4 验收：敌人 AI 状态机 / 感知遮挡 / 分帧轮询 / 玩家受击 / 死亡彻底清理
//
// 关键：**不测帧率**。沙盒是 SwiftShader 软件光栅化，同一段渲染代码在不同分钟能测出
// 21ms 和 1976ms，帧时间数据没有意义（阶段 3 已记录该结论）。这里只用确定性指标：
//   ① 模拟时间步进（update(1/60) 循环）而非真实 rAF
//   ② 堆内存 performance.memory（同步）
//   ③ 场景对象 / 几何 / 纹理 / mixer / cannon 刚体计数
//   ④ 状态机 & 攻击计数的纯 JS 计数
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--js-flags=--expose-gc'],
  defaultViewport: { width: 1024, height: 576 },
  executablePath: await chromium.executablePath(), headless: 'shell', protocolTimeout: 600000,
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.log('[console.error]', m.text()); });
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 1500));

// ---------- 0. 环境自检 ----------
const env = await page.evaluate(() => {
  const g = window.__game;
  return {
    units: g.enemies.units.length,
    allHaveAI: g.enemies.units.every((u) => !!u.ai),
    allHaveBody: g.enemies.units.every((u) => !!u.body),
    bodiesAreKinematicDriven: g.enemies.units.every((u) => u.body.type === 2 /* CANNON.Body.KINEMATIC? */ || u.body.mass > 0),
    playerHP: g.health.hp,
    domOK: ['damage-vignette', 'damage-direction', 'death-screen'].every((id) => !!document.getElementById(id)),
  };
});
console.log('--- 0. 环境 ---');
console.log(JSON.stringify(env, null, 1));

// ---------- 1. 感知：距离 / 视野 / 遮挡 三条件 ----------
// 注意：EnemySystem 每帧结束后会把 root.position 同步成物理刚体位置，
// 所以这里必须**顺手改刚体**，否则下一帧就被拉回原处。
const teleport = (u, x, z) => {
  u.root.position.set(x, u.root.position.y, z);
  u.body.position.set(x, u.body.position.y, z);
  u.body.velocity.set(0, 0, 0);
  u.body.previousPosition.copy(u.body.position);
  u.body.interpolatedPosition.copy(u.body.position);
};

const perception = await page.evaluate(() => {
  const g = window.__game;
  const teleport = (u, x, z) => {
    u.root.position.set(x, u.root.position.y, z);
    u.body.position.set(x, u.body.position.y, z);
    u.body.velocity.set(0, 0, 0);
    u.body.previousPosition.copy(u.body.position);
    u.body.interpolatedPosition.copy(u.body.position);
  };
  const u = g.enemies.units[0];
  const ai = u.ai;
  // 挪到场地中央空地，避开掩体
  teleport(u, 0, 0);
  g.player.position.set(0, 0, 0);
  ai.facing = 0; u.root.rotation.y = 0;   // 面向 +Z

  // (a) 正前方 12m，无遮挡
  teleport(u, 0, 0);
  g.player.position.set(0, 0, 12);
  ai.sense();
  const frontVisible = ai.canSeePlayer;

  // (b) 背后 12m（超出 FOV 118° 半角 59°，且远于近距听觉 0.55×42=23m??? 12<23 会绕过 FOV）
  //     → 用 26m 保证既在视野外又在"无视 FOV"的近距半径外
  teleport(u, 0, 0);
  g.player.position.set(0, 0, -26);
  ai.sense();
  const backVisible = ai.canSeePlayer;

  // (c) 距离 40m > sightRange 34
  teleport(u, 0, 0);
  g.player.position.set(0, 0, 40);
  ai.sense();
  const farVisible = ai.canSeePlayer;

  // (d) 遮挡：CoverWall 在 x=-10.4，墙厚 0.55m；敌人站 x=-13、玩家站 x=-7.5，正对穿墙
  teleport(u, -13, -8);
  g.player.position.set(-7.5, 0, -8);
  ai.facing = Math.PI / 2;            // 面向 +X
  u.root.rotation.y = ai.facing;
  ai.sense();
  const occludedByGeometry = ai.canSeePlayer === false;
  const V = u.root.position.constructor;
  const probeHit = g.physics.raycast(new V(-13, 1.55, -8), new V(1, 0, 0), 5.5);

  // (e) 反证：把玩家挪到墙侧边开阔处，同样距离应该能看见
  g.player.position.set(-13, 0, -3.6);
  ai.facing = 0; u.root.rotation.y = 0;
  ai.sense();
  const besideWallVisible = ai.canSeePlayer;

  return {
    frontVisible, backVisible, farVisible,
    occludedByGeometry, blockerName: probeHit.name ?? null,
    probeDistance: +(probeHit.distance ?? -1).toFixed(2),
    besideWallVisible,
    fovDeg: ai.cfg.fovDeg, sightRange: ai.cfg.sightRange,
  };
});
console.log('--- 1. 感知三重判定 ---');
console.log(JSON.stringify(perception, null, 1));

// ---------- 2. 分帧轮询：同一帧里只有 1/stride 的敌人做感知 ----------
const stagger = await page.evaluate(async () => {
  const g = window.__game;
  // 打桩：统计一次 enemies.update 里 sense 被调用的次数
  let senseCalls = 0;
  const orig = g.enemies.units.map((u) => u.ai);
  const patched = orig.map((ai) => {
    const f = ai.sense.bind(ai);
    ai.sense = () => { senseCalls++; return f(); };
    return f;
  });
  // sense 由 senseInterval 节流，这里把计时器清零保证本帧都会到期；
  // 真正限制「一帧只做 1/stride」的是 EnemySystem 里的 (frame + i) % stride 门控
  orig.forEach((ai) => { ai._senseTimer = 0; });
  g.enemies.update(1 / 60);
  const first = senseCalls;
  senseCalls = 0;
  orig.forEach((ai) => { ai._senseTimer = 0; });
  g.enemies.update(1 / 60);
  const second = senseCalls;
  // 还原
  orig.forEach((ai, i) => { ai.sense = patched[i]; });
  return { frame1SenseCalls: first, frame2SenseCalls: second, stride: g.enemies.senseStride ?? 3 };
});
console.log('--- 2. 感知分帧轮询 ---');
console.log(JSON.stringify(stagger, null, 1));

// ---------- 3. 状态机迁移：Idle → Alert（听觉） → Chase → Attack ----------
const transitions = await page.evaluate(async () => {
  const g = window.__game;
  const u = g.enemies.units[2];
  const ai = u.ai;
  ai.state = 'Idle'; ai.stateTime = 0; ai.canSeePlayer = false; ai.hasTarget = false;
  const log = [];
  const snap = (tag) => log.push({ tag, state: ai.state, clip: u.currentClip?.name ?? null });

  snap('init');

  // 听觉：远处开枪
  const far = new g.player.position.constructor(u.root.position.x, 1.5, u.root.position.z);
  ai.hear(far, 1);
  snap('afterHear');

  // 让 Alert → Chase 需要看见：把玩家放正前方
  ai.facing = 0; u.root.rotation.y = 0;
  g.player.position.set(u.root.position.x, 0, u.root.position.z + 5);
  ai._senseTimer = 0;
  ai.update(1 / 60, true);
  snap('afterSee');
  // Chase → Attack 需要 dist <= attackRange
  for (let i = 0; i < 4; i++) { ai.stateTime = 9; ai._senseTimer = 0; ai.update(1 / 60, true); }
  snap('afterChase');

  return { log, attackRange: ai.cfg.attackRange, clipsUsed: log.map((l) => l.clip) };
});
console.log('--- 3. 状态机迁移 + 动画 clip ---');
console.log(JSON.stringify(transitions, null, 1));

// ---------- 4. 敌人攻击：按距离的命中率表 + 玩家掉血 ----------
const accuracy = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[2];
  const ai = u.ai;
  const teleport = (x, z) => {
    u.root.position.set(x, u.root.position.y, z);
    u.body.position.set(x, u.body.position.y, z);
    u.body.velocity.set(0, 0, 0);
    u.body.previousPosition.copy(u.body.position);
  };
  teleport(0, 0);
  ai.facing = 0; u.root.rotation.y = 0;
  g.health.respawn();

  const table = [];
  const N = 300;
  for (const d of [6, 10, 14, 18]) {
    g.player.position.set(0, 0, d);
    ai.stats = { shots: 0, hits: 0, blocked: 0, missed: 0 };
    g.health.respawn();
    for (let i = 0; i < N; i++) ai.fire();
    const st = ai.stats;
    table.push({
      distance: d,
      hitRate: +(st.hits / N).toFixed(3),
      missRate: +(st.missed / N).toFixed(3),
      blockedRate: +(st.blocked / N).toFixed(3),
      dmgPerBurst: +(st.hits / N * ai.cfg.burstCount * ai.cfg.damage).toFixed(1),
      dps: +((st.hits / N) * ai.cfg.burstCount * ai.cfg.damage / ai.cfg.attackInterval).toFixed(1),
      theoretical: +Math.min(1, (ai.cfg.hitRadius / (ai.cfg.spread * d)) ** 2).toFixed(3),
    });
    g.health.respawn();
  }
  return { table, cfg: { damage: ai.cfg.damage, spread: ai.cfg.spread, hitRadius: ai.cfg.hitRadius, burst: ai.cfg.burstCount, interval: ai.cfg.attackInterval } };
});
console.log('--- 4a. 敌人命中率（每个距离 300 发）---');
console.log(JSON.stringify(accuracy, null, 1));

// ---------- 4b. 真实交火：掩体后打不中 + 受击 UI 反馈 ----------
const playerHit = await page.evaluate(() => {
  const g = window.__game;
  const u = g.enemies.units[2];
  const ai = u.ai;
  const teleport = (x, z) => {
    u.root.position.set(x, u.root.position.y, z);
    u.body.position.set(x, u.body.position.y, z);
    u.body.velocity.set(0, 0, 0);
  };
  g.health.respawn();
  g.health.damageTaken = 0;
  g.health.hitsTaken = 0;

  // 敌人 x=-13，玩家躲到 CoverWall（x=-10.4）后面
  teleport(-13, -8);
  ai.facing = Math.PI / 2; u.root.rotation.y = ai.facing;
  g.player.position.set(-7.5, 0, -8);
  ai.stats = { shots: 0, hits: 0, blocked: 0, missed: 0 };
  for (let i = 0; i < 60; i++) ai.fire();
  const behindCover = { ...ai.stats, hp: g.health.hp };

  // 挪到开阔处，正面对射，边打边看 UI
  teleport(0, 0);
  ai.facing = 0; u.root.rotation.y = 0;
  g.player.position.set(0, 0, 9);
  const hp0 = g.health.hp;
  ai.stats = { shots: 0, hits: 0, blocked: 0, missed: 0 };
  ai.state = 'Attack'; ai.stateTime = 0; ai.attackCooldown = 0; ai.burstLeft = 0; ai.canSeePlayer = true;
  for (let i = 0; i < 220; i++) {
    ai.update(1 / 60, true);
    g.health.update(1 / 60, g.camera);
  }
  // CSS transition 需要真实时间推进才会插值 —— 这里分帧等真实时间后再读 computed style
  return {
    behindCover: { shots: behindCover.shots, blocked: behindCover.blocked, hits: behindCover.hits, hpLost: +(100 - behindCover.hp).toFixed(0) },
    openField: {
      hpBefore: hp0, hpAfter: +g.health.hp.toFixed(0),
      shots: ai.stats.shots, hits: ai.stats.hits, missed: ai.stats.missed,
      hitRate: +(ai.stats.hits / Math.max(1, ai.stats.shots)).toFixed(2),
      _pendingUiSample: true,
      hudBarWidth: document.querySelector('#hud .meter.health .bar > i')?.style.width ?? null,
      hudLabel: document.querySelector('#hud .meter.health .label')?.textContent ?? null,
      regenShown: +(g.health.hp).toFixed(0),
    },
  };
});
console.log('--- 4b. 掩体 & 受击反馈 ---');
console.log(JSON.stringify(playerHit, null, 1));

// ---------- 4c. 受击 UI：等真实时间让 CSS transition 生效 ----------
const ui = await page.evaluate(async () => {
  const g = window.__game;
  const u = g.enemies.units[2];
  const ai = u.ai;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  g.health.respawn();
  // 让玩家从左侧受击，方向指示应指向屏幕左侧
  g.health.damage(12, g.camera.position.clone().add(new g.camera.position.constructor(-6, 0, 0)), g.camera);
  const samples = [];
  for (let i = 0; i < 4; i++) {
    g.health.update(1 / 60, g.camera);
    await sleep(40);
    samples.push({
      vignette: +getComputedStyle(document.getElementById('damage-vignette')).opacity,
      indicator: +getComputedStyle(document.getElementById('damage-direction')).opacity,
    });
  }
  const rot = document.getElementById('damage-direction').style.transform;
  // 快进到脱战回血
  const hpAfterHit = g.health.hp;
  for (let i = 0; i < 60 * 8; i++) g.health.update(1 / 60, g.camera);
  return {
    peakVignette: Math.max(...samples.map((s) => s.vignette)),
    peakIndicator: Math.max(...samples.map((s) => s.indicator)),
    indicatorTransform: rot,
    hpAfterHit: +hpAfterHit.toFixed(0),
    hpAfterRegen: +g.health.hp.toFixed(0),
    regenDelay: 6, regenRate: 9,
    hudBarWidth: document.querySelector('#hud .meter.health .bar > i')?.style.width ?? null,
    healthLabel: document.querySelector('#hud .meter.health .label')?.textContent ?? null,
    _aiUnused: !!ai,
  };
});
console.log('--- 4c. 受击 UI + 回血 ---');
console.log(JSON.stringify(ui, null, 1));

// ---------- 5. 玩家死亡逻辑 ----------
const death = await page.evaluate(async () => {
  const g = window.__game;
  g.health.respawn();
  g.health.damage(999, null, g.camera);
  const atDeath = {
    dead: g.health.dead,
    hp: g.health.hp,
    screenShown: document.getElementById('death-screen').classList.contains('show'),
    bodyClass: document.body.classList.contains('player-dead'),
  };
  // 死亡期间不能再掉血
  g.health.damage(50, null, g.camera);
  const hpAfterExtraDamage = g.health.hp;
  // 推进到重生
  for (let i = 0; i < 200; i++) g.health.update(1 / 60, g.camera);
  return {
    ...atDeath, hpAfterExtraDamage,
    respawnedHP: g.health.hp,
    respawnedDead: g.health.dead,
    screenHidden: !document.getElementById('death-screen').classList.contains('show'),
    deaths: g.health.deaths,
  };
});
console.log('--- 5. 死亡 / 重生 ---');
console.log(JSON.stringify(death, null, 1));

// ---------- 6. 60 秒多敌人压测（确定性指标，无帧率） ----------
const stress = await page.evaluate(async () => {
  const g = window.__game;
  const heap = () => (performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null);
  const sample = () => ({
    heapMB: heap(),
    units: g.enemies.units.length,
    alive: g.enemies.units.filter((u) => u.alive).length,
    sceneChildren: g.scene.children.length,
    geometries: g.renderer.info.memory.geometries,
    textures: g.renderer.info.memory.textures,
    mixers: g.enemies.units.filter((u) => u.mixer).length,
    worldBodies: g.physics.world.bodies.length,
    corpsesInScene: (() => { let n = 0; g.scene.traverse((o) => { if (o.name?.startsWith('enemy_')) n++; }); return n; })(),
  });

  // 玩家站在场地中央，8 个敌人全部进入交战
  g.player.position.set(0, 0, 4);
  g.health.respawn();
  g.health.max = 1e9; g.health.hp = 1e9;   // 压测期间不死，专心测敌人侧
  for (const u of g.enemies.units) {
    u.ai.state = 'Chase'; u.ai.stateTime = 0; u.ai.hasTarget = true;
    u.ai.lastKnown.set(0, 1, 4);
  }
  await new Promise((r) => setTimeout(r, 600));
  const before = sample();

  // 60 秒模拟：每步 1/60s，同时每 2 秒打死一个（杀满一轮后重生一轮）
  const STEPS = 60 * 60;
  const t0 = performance.now();
  const statesSeen = {};
  const killed = [];
  let killsPending = 0;
  for (let i = 0; i < STEPS; i++) {
    g.enemies.update(1 / 60);
    g.health.update(1 / 60, g.camera);
    // 状态分布采样
    if (i % 30 === 0) {
      for (const u of g.enemies.units) {
        if (!u.alive) continue;
        statesSeen[u.ai.state] = (statesSeen[u.ai.state] ?? 0) + 1;
      }
    }
    // 每 120 步（2 秒）杀一个还活着的
    if (i % 120 === 0) {
      const target = g.enemies.units.find((u) => u.alive);
      if (target) { g.enemies.kill(target); killed.push(target.root.name ?? 'unit'); killsPending++; }
    }
  }
  const simMs = performance.now() - t0;

  // 死亡动画播完 + 彻底清理（deathTimer 走完才 _disposeUnit）
  for (let i = 0; i < 60 * 8; i++) g.enemies.update(1 / 60);
  await new Promise((r) => setTimeout(r, 500));
  if (globalThis.gc) globalThis.gc();
  await new Promise((r) => setTimeout(r, 500));

  const after = sample();
  return {
    simulatedSeconds: 60,
    simMs: +simMs.toFixed(0),
    msPerEnemyFrame: +(simMs / STEPS).toFixed(4),
    heapBeforeMB: before.heapMB, heapAfterMB: after.heapMB,
    heapDeltaMB: before.heapMB != null ? +(after.heapMB - before.heapMB).toFixed(1) : null,
    units: [before.units, after.units],
    alive: [before.alive, after.alive],
    sceneChildren: [before.sceneChildren, after.sceneChildren],
    geometries: [before.geometries, after.geometries],
    textures: [before.textures, after.textures],
    mixers: [before.mixers, after.mixers],
    worldBodies: [before.worldBodies, after.worldBodies],
    corpsesInScene: [before.corpsesInScene, after.corpsesInScene],
    graveyard: g.enemies.graveyard.length,
    stateDistribution: statesSeen,
    killCalls: killed.length,
  };
});
console.log('--- 6. 60 秒 8 敌人压测（确定性指标）---');
console.log(JSON.stringify(stress, null, 1));

// ---------- 7. 清理证明：死亡敌人不在 units / 无 mixer / 无刚体 ----------
const cleanup = await page.evaluate(() => {
  const g = window.__game;
  const bodies = new Set(g.physics.world.bodies.map((b) => b.id));
  const danglingBodies = g.enemies.graveyard.length;
  const leftoverMixers = g.enemies.units.filter((u) => u.mixer === undefined && u.alive).length;
  const deadInUnits = g.enemies.units.filter((u) => !u.alive).length;
  return {
    graveyardCount: danglingBodies,
    deadStillInUnits: deadInUnits,
    unitsWithoutMixer: leftoverMixers,
    stateLogSize: g.enemies.stateLog?.length ?? null,
    stateLogTail: (g.enemies.stateLog ?? []).slice(-6),
  };
});
console.log('--- 7. 死亡清理 ---');
console.log(JSON.stringify(cleanup, null, 1));

await browser.close();
