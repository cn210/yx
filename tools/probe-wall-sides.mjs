/**
 * tools/probe-wall-sides.mjs — 判断"墙背面是空的"到底是
 *   ① 模型本身是开口薄壳（单层面片，背面靠 cull 掉）
 *   ② 材质 side=FrontSide 导致背面不画
 *   ③ 模型是封闭实体，问题是别的（贴图/法线）
 *
 * 方法：用散度定理算每个 mesh 的有符号体积。
 *   封闭实体        → |volume| > 0 且接近 bbox 体积
 *   开口薄壳/单层面片 → volume ≈ 0（正负相消）
 * 同时统计材质 side，并渲染"从背面看"的截图。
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

const res = await page.evaluate(async () => {
  const g = window.__game;
  const files = [
    'Wall_1', 'Wall_2', 'Wall_3', 'Wall_4',
    'FloorTile_Basic', 'Column_1', 'Column_3',
    'Props_Crate', 'Props_CrateLong', 'Staircase', 'Door_Single',
    'Props_Shelf', 'Props_Computer', 'Details_Vent_1', 'Props_Base',
  ];

  const signedVolume = (geo, matrixWorld) => {
    const pos = geo.attributes.position;
    const idx = geo.index;
    const a = { x: 0, y: 0, z: 0 }, b = { x: 0, y: 0, z: 0 }, c = { x: 0, y: 0, z: 0 };
    let vol = 0;
    const n = idx ? idx.count : pos.count;
    const get = (i, out) => {
      out.x = pos.getX(i); out.y = pos.getY(i); out.z = pos.getZ(i);
      return out;
    };
    for (let i = 0; i < n; i += 3) {
      const i0 = idx ? idx.getX(i) : i;
      const i1 = idx ? idx.getX(i + 1) : i + 1;
      const i2 = idx ? idx.getX(i + 2) : i + 2;
      get(i0, a); get(i1, b); get(i2, c);
      vol += (a.x * (b.y * c.z - b.z * c.y)
            - a.y * (b.x * c.z - b.z * c.x)
            + a.z * (b.x * c.y - b.y * c.x)) / 6;
    }
    // 缩放按矩阵行列式补偿
    const s = matrixWorld ? matrixWorld.getMaxScaleOnAxis() : 1;
    return vol * s * s * s;
  };

  const out = {};
  for (const f of files) {
    try {
      const gltf = await g.assets.model(`assets/models/modular/${f}.glb`);
      const meshes = [];
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((o) => {
        if (!o.isMesh) return;
        const vol = signedVolume(o.geometry, o.matrixWorld);
        const p = o.geometry.attributes.position;
        const bb3 = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
          if (x < bb3.min[0]) bb3.min[0] = x;
          if (y < bb3.min[1]) bb3.min[1] = y;
          if (z < bb3.min[2]) bb3.min[2] = z;
          if (x > bb3.max[0]) bb3.max[0] = x;
          if (y > bb3.max[1]) bb3.max[1] = y;
          if (z > bb3.max[2]) bb3.max[2] = z;
        }
        const size = bb3.max.map((v, i) => +(v - bb3.min[i]).toFixed(3));
        const bboxVol = size[0] * size[1] * size[2];
        meshes.push({
          name: o.name,
          tris: (o.geometry.index ? o.geometry.index.count : p.count) / 3,
          side: o.material.side,
          signedVolume: +vol.toFixed(6),
          bboxSize: size,
          bboxVolume: +bboxVol.toFixed(6),
          volRatio: bboxVol > 1e-9 ? +(Math.abs(vol) / bboxVol).toFixed(3) : null,
          verdict: bboxVol > 1e-9
            ? (Math.abs(vol) / bboxVol > 0.4 ? 'SOLID' : 'OPEN_SHELL')
            : 'FLAT',
        });
      });
      out[f] = meshes;
    } catch (e) {
      out[f] = { error: String(e).slice(0, 100) };
    }
  }
  return out;
});

console.log('=== 每个模块 mesh 是否为封闭实体 ===');
for (const [k, v] of Object.entries(res)) {
  if (Array.isArray(v)) {
    const summary = v.map((m) => `${m.name}:${m.verdict}(side=${m.side},volRatio=${m.volRatio})`).join(' | ');
    console.log(`${k.padEnd(20)} ${summary}`);
  } else {
    console.log(`${k.padEnd(20)} ${JSON.stringify(v)}`);
  }
}

// 场景里实际材质 side 直方图
const hist = await page.evaluate(() => {
  const g = window.__game;
  const h = {};
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) if (m) h[m.side] = (h[m.side] || 0) + 1;
  });
  return h;
});
console.log('\n=== 场景材质 side 直方图（0=Front 1=Back 2=Double）===');
console.log(JSON.stringify(hist));

// 从"墙背面"看一张图
const shot = await page.evaluate(() => {
  const g = window.__game;
  // 中央平台两侧的掩体矮墙在 (PLATFORM.x -10.4, z=-8 附近)。站到它背面往正面看
  g.player.body.position.set(-10.4, 1.0, -14.0);
  g.player.body.velocity.setZero();
  g.camera.position.set(-10.4, 1.6, -14.0);
  g.camera.lookAt(-10.4, 1.6, -3.0);
  return { camPos: g.camera.position.toArray() };
});
console.log('\n相机放到墙背面：', JSON.stringify(shot));
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: '/tmp/wall-back-frontside.png' });

// 全部改成 DoubleSide 再看
await page.evaluate(() => {
  const g = window.__game;
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) { if (m) { m.side = 2; m.needsUpdate = true; } }
  });
});
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: '/tmp/wall-back-doubleside.png' });

await browser.close();
console.log('\n截图：/tmp/wall-back-frontside.png  /tmp/wall-back-doubleside.png');
