/**
 * tools/probe-shelf.mjs — 决定性测试：墙/模块到底是"封闭实体"还是"单面薄壳"
 *
 * 判据不是体积（模型带 node 缩放，体积法会失真），而是【边界边】：
 *   一条边只被 1 个三角形使用 → 网格在这里是开口的。
 *   封闭实体：边界边 = 0。
 *
 * 另外做一个视觉对照：把相机放到掩体墙正背面，
 *   A. 保持材质 side=FrontSide（当前状态）
 *   B. 全部改成 DoubleSide
 * 各截一张图，肉眼即可判定"背面是不是空的"。
 */
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const url = process.argv[2] || 'http://127.0.0.1:4173/';
const browser = await puppeteer.launch({
  args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 900, height: 560 },
  executablePath: await chromium.executablePath(),
  headless: 'shell',
  protocolTimeout: 600000,
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction('window.__diag && window.__diag().ready === true', { timeout: 240000 });
await page.evaluate(() => document.getElementById('btn-play').click());
await new Promise((r) => setTimeout(r, 1200));

// ---------------- 1. 边界边统计 ----------------
const openReport = await page.evaluate(async () => {
  const g = window.__game;
  const names = ['Wall_1', 'Wall_2', 'Wall_3', 'Wall_4', 'FloorTile_Basic',
    'Column_1', 'Props_Crate', 'Staircase', 'Door_Single'];

  const boundaryEdges = (geo) => {
    const pos = geo.attributes.position;
    const idx = geo.index;
    const n = idx ? idx.count : pos.count;
    // 顶点量化到 1e-4，避免"同一位置不同顶点索引"造成假开口
    const key = (i) => `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
    const edges = new Map();
    for (let i = 0; i < n; i += 3) {
      const a = idx ? idx.getX(i) : i;
      const b = idx ? idx.getX(i + 1) : i + 1;
      const c = idx ? idx.getX(i + 2) : i + 2;
      const ks = [key(a), key(b), key(c)];
      for (let e = 0; e < 3; e++) {
        const p = ks[e], q = ks[(e + 1) % 3];
        const k = p < q ? `${p}|${q}` : `${q}|${p}`;
        edges.set(k, (edges.get(k) || 0) + 1);
      }
    }
    let boundary = 0;
    for (const cnt of edges.values()) if (cnt === 1) boundary += 1;
    return { edges: edges.size, boundary };
  };

  const out = {};
  for (const f of names) {
    const gltf = await g.assets.model(`assets/models/modular/${f}.glb`);
    let totalTri = 0, totalBoundary = 0, meshes = 0;
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      meshes += 1;
      const r = boundaryEdges(o.geometry);
      totalTri += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      totalBoundary += r.boundary;
    });
    out[f] = { meshes, tris: totalTri, boundaryEdges: totalBoundary, closed: totalBoundary === 0 };
  }
  return out;
});

console.log('=== 边界边统计（boundaryEdges=0 才是封闭实体）===');
for (const [k, v] of Object.entries(openReport)) {
  console.log(`${k.padEnd(18)} meshes=${v.meshes} tris=${String(v.tris).padEnd(5)} boundaryEdges=${String(v.boundaryEdges).padEnd(5)} ${v.closed ? 'CLOSED ✔' : 'OPEN ✘'}`);
}

// ---------------- 2. 定位中央掩体墙，从背面看 ----------------
const placement = await page.evaluate(() => {
  const g = window.__game;
  const found = [];
  const tmp = g.camera.position.clone();
  g.scene.traverse((o) => {
    if (o.name === 'CoverWall') {
      o.getWorldPosition(tmp);
      found.push({ pos: tmp.toArray().map((n) => +n.toFixed(2)) });
    }
  });
  return found;
});
console.log('\n=== CoverWall 世界位置 ===');
console.log(JSON.stringify(placement));

// ---------------- 3. 视觉对照 ----------------
// 站到“掩体墙的背面”看它：掩体墙在 x=-10.4 附近，绕 Y 旋转 90° → 法线朝 ±X。
// 把相机放到 x 更小的一侧（-13.5），朝 +X 看，正对墙的背面。
async function lookFromBack(label) {
  await page.evaluate(() => {
    const g = window.__game;
    const y = 1.6;
    g.player.body.position.set(-13.6, 0.6, -6.5);
    g.player.body.velocity.setZero();
    g.camera.position.set(-13.6, y, -6.5);
    g.camera.lookAt(-10.4, y, -6.5);
  });
  await new Promise((r) => setTimeout(r, 1400));
  await page.screenshot({ path: `/tmp/shelf-${label}.png` });
  return label;
}

await page.evaluate(() => {
  const g = window.__game;
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) if (m) m.side = 0;
  });
});
await lookFromBack('A-frontside');

await page.evaluate(() => {
  const g = window.__game;
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) if (m) { m.side = 2; m.needsUpdate = true; }
  });
});
await lookFromBack('B-doubleside');

await browser.close();
console.log('\n截图：/tmp/shelf-A-frontside.png（当前） /tmp/shelf-B-doubleside.png（双面）');
