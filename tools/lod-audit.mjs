// LOD 现状盘点（只测量，不改动任何 LOD 设置）
// 目的：给"要不要做 LOD"这个决定提供数据，而不是凭感觉。
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 900, height: 520 },
  executablePath: await chromium.executablePath(), headless: 'shell', protocolTimeout: 600000,
});
const page = await browser.newPage();
await page.goto(process.argv[2] || 'http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 180000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 2000));

const out = await page.evaluate(() => {
  const g = window.__game;
  const r = g.renderer;
  const trisOf = (o) => (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position?.count ?? 0) / 3;

  // 单个敌人：面数 / 材质 / 骨骼
  const u = g.enemies.units[0];
  const enemy = { meshes: [], bones: 0, totalTris: 0 };
  u.root.traverse((o) => {
    if (o.isMesh) {
      const t = Math.round(trisOf(o));
      enemy.meshes.push({ name: o.name, tris: t, skinned: !!o.isSkinnedMesh });
      enemy.totalTris += t;
    }
    if (o.isBone) enemy.bones += 1;
  });

  // 场景里面数最多的几组（按 mesh 名归类）
  const byGroup = new Map();
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const base = (o.name || '(anon)').replace(/_merged$/, '').replace(/_\d+$/, '');
    const cur = byGroup.get(base) ?? { count: 0, tris: 0 };
    cur.count += 1;
    cur.tris += Math.round(trisOf(o));
    byGroup.set(base, cur);
  });
  const groups = [...byGroup.entries()]
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.tris - a.tris)
    .slice(0, 12);

  // 一个"最坏视角"（面向北墙+中央平台，敌人全在前方）
  g.debugSetCamera([0, 1.7, 16], [0, 1.5, -20]);
  g.camera.updateMatrixWorld(true);
  r.shadowMap.enabled = false;
  r.info.reset();
  r.render(g.scene, g.camera);
  const worst = { calls: r.info.render.calls, tris: r.info.render.triangles };
  r.shadowMap.enabled = true;

  return {
    enemyTemplate: enemy,
    sceneGroupsByTris: groups,
    worstView: worst,
    cameraFar: g.camera.far,
    fog: g.scene.fog ? { near: g.scene.fog.near, far: g.scene.fog.far } : null,
  };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
