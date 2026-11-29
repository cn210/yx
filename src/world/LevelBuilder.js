/**
 * LevelBuilder.js — 关卡搭建
 *
 * 场景主题：黄昏时分的「工业训练场 OUTPOST 07」。
 *
 * 结构分层（从近到远）：
 *   1. 地面   ：asphalt PBR（albedo + normalMap + roughnessMap，8m 平铺一次）
 *   2. 中央平台：混凝土 PBR + 模块化地砖（Quaternius GLTF）
 *   3. 掩体   ：集装箱/货箱/矮墙（GLTF）+ 立柱
 *   4. 围墙   ：混凝土 PBR（3.4 m 高，顶部护栏）
 *   5. 远景   ：仓库/水塔剪影 + 城市天际线（几何体辅助物件，被雾吞没）
 *
 * 所有 GLTF 结构件的材质都被替换为「三平面投影 PBR」：
 * 法线贴图 + 粗糙度贴图 + 金属细节反照率，避免纯色。
 */
import * as THREE from 'three';
import { CONFIG, PALETTE } from '../config/Config.js';
import { applyTriplanar, makePBRMaterial, makeEmissiveMaterial } from '../util/PBRMaterials.js';
import { mergeStaticMeshes } from '../util/StaticMerge.js';

const AREA = { minX: -22, maxX: 22, minZ: -24, maxZ: 18 }; // 竞技场范围
const WALL_HEIGHT = 3.6;
const PLATFORM = { x: 0, z: -5, half: 8, y: 0.22 };

export class LevelBuilder {
  constructor(scene, assets, quality) {
    this.scene = scene;
    this.assets = assets;
    this.quality = quality;
    this.group = new THREE.Group();
    this.group.name = 'Level';
    this.scene.add(this.group);
    this.colliders = [];
    this.ammoSpots = []; // 弹药补给点（Game 轮询拾取）
    this.stats = { meshes: 0, triangles: 0 };
    this.texSets = {};
    this.pbrMaterials = [];
  }

  async build(onProgress = () => {}) {
    onProgress(0.06, '加载 PBR 贴图 (albedo / normal / roughness)…');
    await this._loadTextures();

    onProgress(0.28, '构建地面与围墙 (PBR + 法线贴图)…');
    this._buildGround();
    this._buildPerimeter();
    this._buildSkyline();

    onProgress(0.5, '加载模块化模型 (GLTF)…');
    await this._buildStructures();

    onProgress(0.82, '布置道具与自发光细节…');
    this._buildProps();
    this._buildSignage();

    // ---------- 阶段 6：静态几何合并 ----------
    // GLTF 模块是逐个克隆摆放的，120+ 个物件 → 300+ draw call（实测主场景前向 314 次）。
    // 按"材质 + 是否投影"合并后每组只剩 1 次 draw call。远景 skyline 不参与（它本来就被雾吞掉，
    // 合并成一个大包围盒反而失去视锥剔除能力）。
    onProgress(0.94, '合并静态几何体（降低 draw call）…');
    this.mergeStats = mergeStaticMeshes(this.group, {
      name: 'LevelMerged',
      cellSize: 10,
      filter: (o) => {
        let p = o.parent;
        while (p) {
          if (p.name === 'Skyline' || p.name === 'AmmoPickup') return false; // 补给箱要能旋转/隐藏，不能被静态合并吞掉
          p = p.parent;
        }
        return true;
      },
    });

    // 远景也合并，但格子开大（远景是环形排布，太小的格子会被切成上百份，
    // 反而比合并前更多 draw call —— 32m 一格后圆周上大约剩十来份）
    this.skylineMergeStats = mergeStaticMeshes(this.skyline, {
      name: 'SkylineMerged',
      cellSize: 32,
    });

    this._finalizeStats();
    onProgress(1, '场景就绪');
    return this.stats;
  }

  // ------------------------------------------------------------ 贴图
  async _loadTextures() {
    const [ground, concrete, metal, brick] = await Promise.all([
      this.assets.textureSet('assets/textures/ground'),
      this.assets.textureSet('assets/textures/concrete'),
      this.assets.textureSet('assets/textures/metal'),
      this.assets.textureSet('assets/textures/brick'),
    ]);
    this.texSets = { ground, concrete, metal, brick };
  }

  // ------------------------------------------------------------ 地面
  _buildGround() {
    const w = AREA.maxX - AREA.minX;
    const d = AREA.maxZ - AREA.minZ;
    const cx = (AREA.minX + AREA.maxX) / 2;
    const cz = (AREA.minZ + AREA.maxZ) / 2;

    // --- 沥青地面 ---
    const groundMat = makePBRMaterial(this.texSets.ground, {
      repeat: [w / 8, d / 8],
      roughness: 1.0,
      metalness: 0.03,
      normalScale: 1.0,
      color: 0xb8bcbe,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(w, d), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(cx, 0, cz);
    ground.receiveShadow = true;
    ground.name = 'Ground';
    this.group.add(ground);
    this.pbrMaterials.push(groundMat);

    // --- 中央混凝土平台 ---
    const padMat = makePBRMaterial(this.texSets.concrete, {
      repeat: [PLATFORM.half * 2 / 4, PLATFORM.half * 2 / 4],
      roughness: 0.94,
      metalness: 0.02,
      normalScale: 1.1,
      color: 0xa6aaad,
    });
    const padSize = PLATFORM.half * 2;
    const pad = new THREE.Mesh(new THREE.BoxGeometry(padSize, PLATFORM.y, padSize), padMat);
    pad.position.set(PLATFORM.x, PLATFORM.y / 2, PLATFORM.z);
    pad.castShadow = true;
    pad.receiveShadow = true;
    pad.name = 'CenterPad';
    this.group.add(pad);
    this.pbrMaterials.push(padMat);
    this.colliders.push({ box: new THREE.Box3().setFromObject(pad), name: 'CenterPad' });

    // --- 平台边缘金属压条 + 危险警示条 ---
    const trimMat = makeEmissiveMaterial(PALETTE.cyan, 1.15, 0x0c1214);
    const trimGeo = new THREE.BoxGeometry(padSize - 0.2, 0.035, 0.05);
    const h = PLATFORM.half;
    for (const e of [
      { pos: [PLATFORM.x, PLATFORM.y + 0.02, PLATFORM.z + h - 0.06], rot: 0 },
      { pos: [PLATFORM.x, PLATFORM.y + 0.02, PLATFORM.z - h + 0.06], rot: 0 },
      { pos: [PLATFORM.x + h - 0.06, PLATFORM.y + 0.02, PLATFORM.z], rot: Math.PI / 2 },
      { pos: [PLATFORM.x - h + 0.06, PLATFORM.y + 0.02, PLATFORM.z], rot: Math.PI / 2 },
    ]) {
      const trim = new THREE.Mesh(trimGeo, trimMat);
      trim.position.set(...e.pos);
      trim.rotation.y = e.rot;
      this.group.add(trim);
    }

    // --- 进出平台的坡道（避免只能跳上去）---
    const rampMat = makePBRMaterial(this.texSets.concrete, {
      repeat: [3, 1.5],
      roughness: 0.95,
      normalScale: 1.0,
      color: 0x8b8f92,
    });
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.16, 3.6), rampMat);
    ramp.position.set(PLATFORM.x, PLATFORM.y / 2, PLATFORM.z + h + 1.75);
    ramp.rotation.x = -Math.atan2(PLATFORM.y, 3.6);
    ramp.receiveShadow = true;
    ramp.castShadow = true;
    ramp.name = 'Ramp';
    this.group.add(ramp);
    this.pbrMaterials.push(rampMat);
  }

  // ------------------------------------------------------------ 围墙
  _buildPerimeter() {
    // 【修复「墙背面是空的」】围墙是 0.5 m 厚的 Box，本身有六个面，
    // 但材质默认 FrontSide —— 玩家一旦贴到墙上或从围墙外侧/上方看，
    // 背面被剔除就露出"空的"。这里双面渲染。
    const mat = makePBRMaterial(this.texSets.brick, {
      repeat: [11, 1.35],
      roughness: 0.96,
      metalness: 0.02,
      normalScale: 1.3,
      color: 0x9a9fa2,
      doubleSide: true,
    });
    const w = AREA.maxX - AREA.minX;
    const d = AREA.maxZ - AREA.minZ;
    const walls = [
      { size: [w, WALL_HEIGHT, 0.5], pos: [0, WALL_HEIGHT / 2, AREA.minZ] },
      { size: [w, WALL_HEIGHT, 0.5], pos: [0, WALL_HEIGHT / 2, AREA.maxZ] },
      { size: [0.5, WALL_HEIGHT, d], pos: [AREA.minX, WALL_HEIGHT / 2, 0] },
      { size: [0.5, WALL_HEIGHT, d], pos: [AREA.maxX, WALL_HEIGHT / 2, 0] },
    ];
    for (const cfg of walls) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(...cfg.size), mat);
      wall.position.set(...cfg.pos);
      wall.castShadow = true;
      wall.receiveShadow = true;
      wall.name = 'PerimeterWall';
      this.group.add(wall);
      this.colliders.push({ box: new THREE.Box3().setFromObject(wall), name: 'wall' });
    }
    this.pbrMaterials.push(mat);

    // 墙顶压顶 + 护栏柱（金属）
    const capMat = new THREE.MeshStandardMaterial({ color: 0x4a5157, roughness: 0.45, metalness: 0.85 });
    const postGeo = new THREE.BoxGeometry(0.09, 0.75, 0.09);
    const railGeo = new THREE.BoxGeometry(1, 0.06, 0.06);
    const edge = [
      { axis: 'x', x: 0, z: AREA.minZ, len: w },
      { axis: 'x', x: 0, z: AREA.maxZ, len: w },
      { axis: 'z', x: AREA.minX, z: 0, len: d },
      { axis: 'z', x: AREA.maxX, z: 0, len: d },
    ];
    for (const e of edge) {
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(e.axis === 'x' ? e.len : 0.62, 0.1, e.axis === 'x' ? 0.62 : e.len),
        capMat,
      );
      cap.position.set(e.x, WALL_HEIGHT + 0.05, e.z);
      cap.castShadow = true;
      this.group.add(cap);

      const count = Math.floor(e.len / 2);
      for (let i = 0; i <= count; i++) {
        const t = -e.len / 2 + (i * e.len) / count;
        const post = new THREE.Mesh(postGeo, capMat);
        post.position.set(
          e.axis === 'x' ? e.x + t : e.x,
          WALL_HEIGHT + 0.45,
          e.axis === 'x' ? e.z : e.z + t,
        );
        this.group.add(post);
      }
      const rail = new THREE.Mesh(railGeo, capMat);
      rail.scale.x = e.len;
      rail.rotation.y = e.axis === 'x' ? 0 : Math.PI / 2;
      rail.position.set(e.x, WALL_HEIGHT + 0.82, e.z);
      this.group.add(rail);
    }
  }

  // ------------------------------------------------------------ 远景
  _buildSkyline() {
    const rng = seededRandom(11);
    // 远景单独挂一个 group：这些"全场都能看到、永远不会动"的剪影不参与合并，
    // 也不投射阴影（它们离场地 30~120m，阴影相机只覆盖 ±26m，投了也是浪费 —— 阶段 6）
    const skyline = new THREE.Group();
    skyline.name = 'Skyline';
    this.group.add(skyline);
    this.skyline = skyline;

    // 围墙外的仓储建筑（较低，露出天际线）
    const warehouseMat = new THREE.MeshStandardMaterial({
      color: 0x2b333a,
      roughness: 0.78,
      metalness: 0.25,
      envMapIntensity: 0.7,
    });
    const windowMat = makeEmissiveMaterial(0xffc07a, 1.4, 0x0e1214);

    for (let i = 0; i < 9; i++) {
      const angle = -0.5 + (i / 8) * 3.0; // 环绕北侧
      const radius = 40 + rng() * 16;
      const hgt = 7 + rng() * 9;
      const wid = 12 + rng() * 14;
      const b = new THREE.Mesh(new THREE.BoxGeometry(wid, hgt, wid * 0.7), warehouseMat);
      b.position.set(Math.sin(angle) * radius, hgt / 2 - 0.4, Math.cos(angle) * radius - 6);
      b.rotation.y = angle;
      skyline.add(b);

      // 屋顶女儿墙（四面矮墙）+ 阴影，让建筑轮廓更有层次
      for (const [ox, oz, w2, d2] of [
        [0, -wid * 0.35, wid * 1.04, 0.3],
        [0, wid * 0.35, wid * 1.04, 0.3],
        [-wid * 0.52, 0, 0.3, wid * 0.74],
        [wid * 0.52, 0, 0.3, wid * 0.74],
      ]) {
        const parapet = new THREE.Mesh(new THREE.BoxGeometry(w2, 0.9, d2), warehouseMat);
        parapet.position.set(
          b.position.x + Math.cos(angle) * ox - Math.sin(angle) * oz,
          hgt - 0.1,
          b.position.z - Math.sin(angle) * ox - Math.cos(angle) * oz,
        );
        parapet.rotation.y = angle;
        parapet.castShadow = false; // 远景不投影（阴影相机只覆盖 ±26m，投了纯浪费）
        skyline.add(parapet);
      }

      // 亮着的窗
      const winCount = 2 + Math.floor(rng() * 4);
      for (let k = 0; k < winCount; k++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.8), windowMat);
        win.position
          .copy(b.position)
          .add(new THREE.Vector3(
            Math.cos(angle) * (wid * 0.36) - Math.sin(angle) * (k - winCount / 2) * 2.2,
            -hgt * 0.18 + k * 0.9,
            -Math.sin(angle) * (wid * 0.36) - Math.cos(angle) * (k - winCount / 2) * 2.2,
          ));
        win.rotation.y = angle;
        skyline.add(win);
      }
    }

    // 远处城市剪影（更远、更暗，形成层次）
    const farMat = new THREE.MeshStandardMaterial({
      color: 0x1c242a,
      roughness: 0.9,
      metalness: 0.1,
      envMapIntensity: 0.35,
    });
    for (let i = 0; i < 34; i++) {
      const angle = (i / 34) * Math.PI * 2;
      const radius = 78 + rng() * 42;
      const hgt = 10 + rng() * 40;
      const wid = 6 + rng() * 12;
      const b = new THREE.Mesh(new THREE.BoxGeometry(wid, hgt, wid * (0.7 + rng() * 0.7)), farMat);
      b.position.set(Math.sin(angle) * radius, hgt / 2 - 1, Math.cos(angle) * radius);
      b.rotation.y = rng() * Math.PI;
      skyline.add(b);
    }

    // 场内瞭望塔（在竞技场北侧，提供画面纵深与视觉焦点）
    const towerMat = new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: 0.55, metalness: 0.7 });
    const tower = new THREE.Group();
    for (const [ox, oz] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 8.4, 0.22), towerMat);
      leg.position.set(ox, 4.2, oz);
      leg.castShadow = true;
      tower.add(leg);
    }
    for (let y = 1.4; y < 8; y += 1.6) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 0.1), towerMat);
      brace.position.set(0, y, -1.1);
      brace.castShadow = true;
      tower.add(brace);
      const brace2 = brace.clone();
      brace2.position.z = 1.1;
      tower.add(brace2);
      const brace3 = brace.clone();
      brace3.rotation.y = Math.PI / 2;
      brace3.position.set(-1.1, y, 0);
      tower.add(brace3);
      const brace4 = brace3.clone();
      brace4.position.x = 1.1;
      tower.add(brace4);
    }
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 2.6), towerMat);
    cabin.position.y = 9.0;
    cabin.castShadow = true;
    tower.add(cabin);
    const cabinGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.66, 0.55, 2.66),
      makeEmissiveMaterial(0xffd9a0, 1.6, 0x141414),
    );
    cabinGlass.position.y = 9.15;
    tower.add(cabinGlass);
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 14, 10),
      makeEmissiveMaterial(0xff3b30, 6, 0x1a0a0a),
    );
    beacon.position.y = 10.1;
    tower.add(beacon);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6), towerMat);
    mast.position.y = 11.4;
    tower.add(mast);
    tower.position.set(0, 0, -19.5);
    skyline.add(tower);
    this.tower = tower;

    // 高杆照明塔（场外，剪影 + 顶部小光点）
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x30363b, roughness: 0.5, metalness: 0.8 });
    const lampMat = makeEmissiveMaterial(0xfff0d0, 8, 0x121212);
    const lamps = [
      [-30, -26], [30, -26], [-30, 22], [30, 22],
    ];
    for (const [x, z] of lamps) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 15, 8), poleMat);
      pole.position.set(x, 7.5, z);
      skyline.add(pole);
      const head = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.3, 1.0), poleMat);
      head.position.set(x, 15, z);
      skyline.add(head);
      for (const dx of [-0.9, 0, 0.9]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.6), lampMat);
        lamp.position.set(x + dx, 14.8, z);
        skyline.add(lamp);
      }
    }
  }

  // ------------------------------------------------------------ 模块化结构
  async _buildStructures() {
    const kitTextures = {
      normal: this.texSets.metal.normal,
      roughness: this.texSets.metal.roughness,
      color: this.texSets.metal.color,
    };

    const names = [
      'Wall_1', 'Wall_3', 'Wall_4', 'FloorTile_Basic', 'FloorTile_Basic2',
      'Column_1', 'Column_3', 'Props_Crate', 'Props_CrateLong', 'Props_Shelf',
      'Props_Computer', 'Staircase', 'Door_Single', 'Details_Vent_1', 'Props_Base',
    ];
    const gltfs = await Promise.all(
      names.map((n) => this.assets.model(`assets/models/modular/${n}.glb`)),
    );
    const M = Object.fromEntries(names.map((n, i) => [n, gltfs[i]]));

    // ---- 阶段 6：材质缓存 ----
    // 原先每个克隆出来的 mesh 都 new 一份 MeshStandardMaterial（实测 259 个唯一材质），
    // 直接后果是：① draw call 无法合并（按材质分组会碎成上百组）
    //             ② 每个材质一份 uniform，shader program 也要多编译
    // 材质只依赖"源颜色 + metalness + roughness"，所以按这三者做键复用。
    const matCache = new Map();
    const kitMaterial = (src, metalness, roughness) => {
      const color = src.color.clone().multiplyScalar(0.62);
      const key = `${color.getHexString()}|${metalness}|${roughness}`;
      if (matCache.has(key)) return matCache.get(key);
      const mat = new THREE.MeshStandardMaterial({
        color,
        metalness,
        roughness,
        envMapIntensity: 0.85,
      });
      // 金属/白色部件更暗一点，避免在太阳下大面积过曝（游戏感来自明暗节奏）
      applyTriplanar(mat, kitTextures, {
        scale: 1.35,
        normalScale: 0.9,
        detailStrength: 0.5,
        detailTint: new THREE.Color(0.62, 0.62, 0.62),
        // 【设计确认 2026-11-29：墙背面半透明科幻透视感为用户明确认可并要求保留的效果，勿当 bug 修掉】
        // 原理：薄壳墙体双面渲染 + 内侧受光弱，呈半透科技感；正面科技面板不受影响。
        // 【修复「墙背面是空的」】Quaternius 的模块化套件是薄壳低模
        // （边界边实测：Wall_1=234 条、Props_Crate=848 条），
        // 单面渲染时从内侧看过去整面消失。双面后内壁可见。
        doubleSide: true,
      });
      matCache.set(key, mat);
      this.pbrMaterials.push(mat);
      return mat;
    };

    const spawn = (key, {
      pos, rotY = 0, scale = 1, name = key, collide = true,
      metalness = 0.35, roughness = 0.55, castShadow = true,
    }) => {
      const obj = M[key].scene.clone(true);
      obj.position.set(...pos);
      obj.rotation.y = rotY;
      obj.scale.setScalar(scale);
      obj.name = name;
      obj.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = castShadow;
        o.receiveShadow = true;
        o.material = kitMaterial(o.material, metalness, roughness);
        this.stats.triangles += o.geometry.index
          ? o.geometry.index.count / 3
          : o.geometry.attributes.position.count / 3;
        this.stats.meshes += 1;
      });
      this.group.add(obj);
      // 【墙体厚度 v2】上一版塞了整块混凝土芯，结果把科技感外壳盖成了土墙（用户实测反馈）。
      // 改法：不填充整面，只沿四边加金属边框梁（顶/底/两侧）+ 顶部青色发光条。
      // 从侧面看有 0.28m 厚度的金属骨架，正面的科技面板一丝不遮——厚度靠"骨架"读出来，
      // 不是靠一堵实心墙。边框用金属三平面材质，和套件本身同一套细节，不会跳戏。
      if (key.startsWith('Wall_')) {
        const bb = new THREE.Box3().setFromObject(obj);
        const sz = bb.getSize(new THREE.Vector3());
        const ct = bb.getCenter(new THREE.Vector3());
        if (!this._wallFrameMat) {
          this._wallFrameMat = new THREE.MeshStandardMaterial({ color: 0x39424a, metalness: 0.78, roughness: 0.38, envMapIntensity: 0.9 });
          applyTriplanar(this._wallFrameMat, kitTextures, { scale: 1.2, normalScale: 0.7, detailStrength: 0.35, detailTint: new THREE.Color(0.5, 0.55, 0.6) });
          this._wallGlowMat = makeEmissiveMaterial(PALETTE.cyan, 1.8, 0x0a1214);
          this.pbrMaterials.push(this._wallFrameMat);
        }
        const alongX = sz.x >= sz.z;
        const thick = Math.max(Math.min(sz.x, sz.z), 0.28);
        const len = alongX ? sz.x : sz.z;
        const frame = new THREE.Group(); frame.name = 'WallFrame';
        const beamH = new THREE.BoxGeometry(alongX ? len : thick, 0.16, alongX ? thick : len);
        const beamV = new THREE.BoxGeometry(alongX ? 0.16 : thick, sz.y, alongX ? thick : 0.16);
        for (const sy of [-1, 1]) {
          const b = new THREE.Mesh(beamH, this._wallFrameMat);
          b.position.set(ct.x, ct.y + sy * (sz.y / 2 - 0.08), ct.z);
          b.castShadow = true; b.receiveShadow = true; frame.add(b);
        }
        for (const sx of [-1, 1]) {
          const b = new THREE.Mesh(beamV, this._wallFrameMat);
          b.position.set(ct.x + (alongX ? sx * (len / 2 - 0.08) : 0), ct.y, ct.z + (alongX ? 0 : sx * (len / 2 - 0.08)));
          b.castShadow = true; b.receiveShadow = true; frame.add(b);
        }
        const glow = new THREE.Mesh(new THREE.BoxGeometry(alongX ? len * 0.92 : 0.05, 0.045, alongX ? 0.05 : len * 0.92), this._wallGlowMat);
        glow.position.set(ct.x, ct.y + sz.y / 2 + 0.02, ct.z);
        frame.add(glow);
        this.group.add(frame);
      }
      if (collide) {
        const box = new THREE.Box3().setFromObject(obj);
        this.colliders.push({ box, name });
      }
      return obj;
    };

    // ---- 中央平台上的地砖（只在四条边上铺，中间保留混凝土，避免大片高光）----
    for (let i = -3; i <= 3; i++) {
      const off = i * 2.0;
      for (const [x, z] of [
        [PLATFORM.x + off, PLATFORM.z - 6.2],
        [PLATFORM.x + off, PLATFORM.z + 6.2],
        [PLATFORM.x - 6.2, PLATFORM.z + off],
        [PLATFORM.x + 6.2, PLATFORM.z + off],
      ]) {
        spawn(i % 2 ? 'FloorTile_Basic' : 'FloorTile_Basic2', {
          pos: [x, PLATFORM.y, z],
          collide: false,
          metalness: 0.18,
          roughness: 0.72,
        });
      }
    }

    // ---- 平台两侧的掩体矮墙（4m 模块，成对放置形成通道）----
    const wallSpots = [
      { key: 'Wall_1', pos: [PLATFORM.x - 10.4, 0, PLATFORM.z - 3.0], rotY: Math.PI / 2 },
      { key: 'Wall_1', pos: [PLATFORM.x - 10.4, 0, PLATFORM.z + 1.0], rotY: Math.PI / 2 },
      { key: 'Wall_3', pos: [PLATFORM.x + 10.4, 0, PLATFORM.z - 3.0], rotY: -Math.PI / 2 },
      { key: 'Wall_3', pos: [PLATFORM.x + 10.4, 0, PLATFORM.z + 1.0], rotY: -Math.PI / 2 },
      { key: 'Wall_4', pos: [PLATFORM.x - 2.0, 0, -15.0], rotY: 0 },
      { key: 'Wall_4', pos: [PLATFORM.x + 2.0, 0, -15.0], rotY: 0 },
    ];
    for (const w of wallSpots) spawn(w.key, { pos: w.pos, rotY: w.rotY, name: 'CoverWall', metalness: 0.25, roughness: 0.62 });

    // ---- 立柱 ----
    for (const [x, z, tall] of [
      [PLATFORM.x - 9.4, PLATFORM.z - 7.6, true],
      [PLATFORM.x + 9.4, PLATFORM.z - 7.6, true],
      [PLATFORM.x - 9.4, PLATFORM.z + 5.6, false],
      [PLATFORM.x + 9.4, PLATFORM.z + 5.6, false],
    ]) {
      spawn(tall ? 'Column_3' : 'Column_1', { pos: [x, 0, z], name: 'Column', metalness: 0.4, roughness: 0.45 });
    }

    // ---- 左侧台阶（上到围墙边的观察位）----
    spawn('Staircase', { pos: [-16.4, 0, -6.0], rotY: Math.PI / 2, name: 'Staircase' });

    // ---- 后侧门框（作为背景结构）----
    spawn('Door_Single', { pos: [0, 0, -23.2], rotY: 0, scale: 1.3, name: 'DoorFrame', metalness: 0.3, roughness: 0.5 });

    // ---- 货箱：形成掩体节奏 ----
    const crates = [
      ['Props_Crate', -5.2, -11.4, 0.35],
      ['Props_Crate', -4.4, -11.9, 1.1],
      ['Props_CrateLong', -6.6, -12.6, 0.15],
      ['Props_Crate', 5.6, -12.2, -0.4],
      ['Props_CrateLong', 7.4, -11.2, 1.35],
      ['Props_Crate', 14.2, 2.6, 0.6],
      ['Props_Crate', -14.6, 6.4, -0.9],
      ['Props_CrateLong', 0.0, 11.0, 0.1],
      ['Props_Crate', -8.8, 9.6, 0.8],
    ];
    for (const [key, x, z, r] of crates) {
      spawn(key, { pos: [x, 0, z], rotY: r, name: 'Crate', metalness: 0.42, roughness: 0.48 });
    }

    // ---- 货架 / 终端 / 通风口细节 ----
    spawn('Props_Shelf', { pos: [-19.2, 0, -12.0], rotY: Math.PI / 2, name: 'Shelf' });
    spawn('Props_Shelf', { pos: [19.2, 0, -9.0], rotY: -Math.PI / 2, name: 'Shelf' });
    spawn('Props_Computer', { pos: [-8.2, PLATFORM.y, PLATFORM.z - 6.6], rotY: 0.6, name: 'Terminal' });
    spawn('Props_Computer', { pos: [8.4, PLATFORM.y, PLATFORM.z - 6.4], rotY: -0.7, name: 'Terminal' });
    spawn('Props_Base', { pos: [0, PLATFORM.y, PLATFORM.z - 7.1], rotY: 0, name: 'Base' });

    for (const [x, y, z, r] of [
      [-29.0, 2.0, -17.0, Math.PI / 2],
      [28.0, 2.2, -9.0, -Math.PI / 2],
      [-12.0, 1.9, 17.6, Math.PI],
      [9.0, 2.1, 17.6, Math.PI],
    ]) {
      spawn('Details_Vent_1', { pos: [x, y, z], rotY: r, name: 'Vent', collide: false });
    }
  }

  // ------------------------------------------------------------ 道具 / 灯
  _buildProps() {
    const glowCyan = makeEmissiveMaterial(PALETTE.cyan, 1.6, 0x0a1012);
    const glowOrange = makeEmissiveMaterial(PALETTE.accent, 1.4, 0x100a06);
    // 阶段 6：灯柱/弹药箱各自共享一个材质（原先每个物件 new 一份，导致合并时碎成很多组）
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a3035, roughness: 0.5, metalness: 0.8 });
    const ammoMat = new THREE.MeshStandardMaterial({ color: 0x4a4f3f, roughness: 0.6, metalness: 0.35 });

    // 地面应急灯柱（自发光头 + 点光源在 Environment 中）
    for (const [x, z, color, hgt] of [
      [11.6, -9.4, glowCyan, 0.85],
      [-11.9, 8.2, glowOrange, 0.7],
      [0, -14.6, glowCyan, 1.0],
      [-7.2, -15.4, glowCyan, 0.8],
      [7.4, -15.0, glowCyan, 0.85],
      [-16.0, -1.0, glowOrange, 0.75],
    ]) {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, hgt, 8), poleMat);
      body.position.set(x, hgt / 2, z);
      // 阶段 6：6cm 粗的灯柱投影在阴影贴图里几乎看不出来，省掉这次阴影 pass 绘制
      body.castShadow = false;
      this.group.add(body);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), color);
      cap.position.set(x, hgt + 0.05, z);
      this.group.add(cap);
    }

    // 地面碎屑（辅助物件，InstancedMesh 一次绘制）
    const debrisMat = new THREE.MeshStandardMaterial({ color: 0x3f464c, roughness: 0.55, metalness: 0.6 });
    const rng = seededRandom(23);
    const count = 120;
    const debris = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.04, 0.24), debrisMat, count);
    debris.castShadow = true;
    debris.receiveShadow = true;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    for (let i = 0; i < count; i++) {
      const x = AREA.minX + 1.2 + rng() * (AREA.maxX - AREA.minX - 2.4);
      const z = AREA.minZ + 1.2 + rng() * (AREA.maxZ - AREA.minZ - 2.4);
      e.set(rng() * 0.3, rng() * Math.PI, rng() * 0.3);
      q.setFromEuler(e);
      m.compose(new THREE.Vector3(x, 0.025, z), q, new THREE.Vector3(1, 1, 1).multiplyScalar(0.5 + rng() * 0.9));
      debris.setMatrixAt(i, m);
    }
    this.group.add(debris);

    // 弹药补给箱（可拾取，见 Game._updateAmmoPickups）：军绿箱体 + 橙色发光条，走近自动拾取
    const stripeMat = makeEmissiveMaterial(PALETTE.accent, 2.2, 0x140c04);
    for (const [x, z, baseY] of [[-3.6, -3.0, PLATFORM.y], [3.4, -7.4, PLATFORM.y], [13.5, 4.5, 0], [-13.0, 11.0, 0]]) {
      const g = new THREE.Group();
      g.position.set(x, baseY, z);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.4), ammoMat);
      box.position.y = 0.18;
      box.castShadow = true; box.receiveShadow = true;
      g.add(box);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.07, 0.42), stripeMat);
      stripe.position.y = 0.3;
      g.add(stripe);
      g.name = 'AmmoPickup';
      this.group.add(g);
      this.ammoSpots.push({ position: new THREE.Vector3(x, baseY, z), group: g, active: true, timer: 0 });
    }
  }

  _buildSignage() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0b1013';
    ctx.fillRect(0, 0, 1024, 256);
    ctx.strokeStyle = '#2b4451';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, 1004, 236);
    ctx.fillStyle = '#ff8a2b';
    ctx.font = 'bold 104px system-ui, "PingFang SC", sans-serif';
    ctx.fillText('OUTPOST 07', 40, 126);
    ctx.fillStyle = '#5de3ff';
    ctx.font = '34px system-ui, "PingFang SC", sans-serif';
    ctx.fillText('TRAINING SECTOR / 训练区', 42, 196);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.55,
      roughness: 0.55,
      metalness: 0.1,
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.4), signMat);
    sign.position.set(0, 2.9, AREA.minZ + 0.28);
    this.group.add(sign);
  }

  _finalizeStats() {
    let tris = 0;
    let meshes = 0;
    this.group.traverse((o) => {
      if (!o.isMesh) return;
      meshes += 1;
      const g = o.geometry;
      tris += g.index ? g.index.count / 3 : g.attributes.position.count / 3;
    });
    this.stats.meshes = meshes;
    this.stats.triangles = Math.round(tris);
  }

  static get bounds() {
    return AREA;
  }
}

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
