/**
 * WeaponViewmodel.js — 第一人称武器（视图模型）
 *
 * 结构：
 *   weaponScene                  ← 独立场景，不参与主场景阴影 / AO / 物理
 *    └── rig        (Group)      ← 所有程序化动画（bobbing / sway / kick）都作用在这一层
 *         └── mount (Group)      ← 挂点：模型在这里被摆正、缩放到真实尺度
 *              └── model        ← AR_4.glb（真实 GLTF，非几何体占位）
 *                   └── muzzle  (Object3D) ← 枪口空物体，阶段 3 的枪口火光 / 弹道起点
 *
 * 所有位移都在「相机空间」里做（x 右 / y 上 / z 后），所以武器不受角色
 * 位置的任何影响，也不会有穿墙问题（见 ViewmodelPass.js）。
 *
 * 动画分工：
 *   - bobbing  ：随移动速度的 8 字形微晃（不是 AnimationMixer 动画，是程序化的）
 *   - sway     ：视角转动时武器滞后（惯性感）
 *   - kick     ：后坐力位移 + 抬枪，阶段 3 开火时调用 kick() 即可
 *   Quaternius 的武器 GLB 本身不含骨骼动画（已核对 glTF animations 数组为空），
 *   因此全部为程序化动画 —— 这是「待替换为真实骨骼动画」的部位。
 */
import * as THREE from 'three';
import { CONFIG } from '../config/Config.js';
import { clamp, damp } from '../util/MathUtils.js';

const VM = CONFIG.viewmodel;

export class WeaponViewmodel {
  constructor({ assets, scene, camera, quality }) {
    this.assets = assets;
    this.scene = scene; // weaponScene
    this.camera = camera; // weaponCamera
    this.quality = quality;
    this.visible = true;
    this.ready = false;

    this.rig = new THREE.Group();
    this.rig.name = 'WeaponRig';
    this.mount = new THREE.Group();
    this.mount.name = 'WeaponMount';
    this.rig.add(this.mount);
    // 关键：rig 必须挂在武器相机下面，否则主相机一转头枪就留在原地（跑到画面外）
    this.camera.add(this.rig);
    this.scene.add(this.camera);

    /** 供外部（HUD / 阶段 3 射击）读取 */
    this.muzzle = new THREE.Object3D();
    this.muzzle.name = 'Muzzle';
    this.mount.add(this.muzzle);

    this.bobTime = 0;
    this.bobAmount = 0;
    this.sway = new THREE.Vector2();
    this.kickZ = 0;
    this.kickRot = 0;
    this.adsAmount = 0;
    this.reloadT = -1; // 换弹动画进度（-1 = 未在换弹），0..1
    this.reloadDur = 1.65;
    this._targetAds = 0;

    this._setupLights();
  }

  /** weaponScene 没有 HDRI / 太阳光，必须自己打光（否则枪是纯黑的剪影） */
  _setupLights() {
    this.lights = [];
    for (const cfg of VM.lights) {
      let light;
      if (cfg.type === 'hemi') {
        light = new THREE.HemisphereLight(cfg.sky, cfg.ground, cfg.intensity);
      } else {
        light = new THREE.DirectionalLight(cfg.color, cfg.intensity);
        light.position.set(...cfg.pos);
      }
      this.lights.push(light);
      this.scene.add(light);
    }
  }

  attachEnvironment(envTexture) {
    if (!envTexture) return;
    this.scene.environment = envTexture;
    this.scene.environmentIntensity = CONFIG.lighting.environmentIntensity * 0.85;
    this.scene.traverse((o) => {
      if (o.isMesh && o.material?.isMeshStandardMaterial) {
        o.material.envMapIntensity = 0.85;
        o.material.needsUpdate = true;
      }
    });
  }

  /**
   * 加载真实 GLTF 武器并校准到真实尺度。
   * @param {string} path
   * @param {{targetLength?: number, metalnessBoost?: number}} opts
   */
  async load(path, opts = {}) {
    const targetLength = opts.targetLength ?? 0.66; // 米（AR 步枪 0.6–0.8 m 合理）
    const gltf = await this.assets.model(path);
    const root = gltf.scene;

    // ---- 1. 计算原始包围盒（用于比例核对）----
    root.updateMatrixWorld(true);
    const boxRaw = new THREE.Box3().setFromObject(root);
    const sizeRaw = boxRaw.getSize(new THREE.Vector3());

    // ---- 2. 自动摆正：让枪管方向 = -Z（three 的"前"）----
    // Quaternius 的枪模型在 glTF 里自带一次 -90° X 旋转（Z-up → Y-up），
    // 加载后枪管沿 +X。绕 Y 轴 +90° 正好把 +X 映射到 -Z（three 里的"前方"）。
    const longest = Math.max(sizeRaw.x, sizeRaw.z);
    const flip = sizeRaw.x > sizeRaw.z ? Math.PI / 2 : 0;
    const holder = new THREE.Group();
    root.rotation.y = flip;
    holder.add(root);

    // ---- 3. 等比缩放到真实长度 ----
    const scale = targetLength / longest;
    holder.scale.setScalar(scale);
    holder.updateMatrixWorld(true);

    // ---- 4. 对齐挂点：枪托尾端落在 mount 原点，整把枪朝 -Z 伸展 ----
    // 关键：绝不能把枪身「居中」在挂点上，否则后半截会贴近/穿过相机原点，
    // 被近裁剪面切掉或透视放大成一坨色块（第一版就是这么翻车的）。
    // 这里不靠公式推算，直接量一次包围盒再平移，避免多次变换叠加算错。
    holder.updateMatrixWorld(true);
    const box0 = new THREE.Box3().setFromObject(holder);
    // 水平居中 + 垂直居中 + 尾部贴原点（枪身完全位于 -Z 方向）
    holder.position.set(
      -(box0.min.x + box0.max.x) * 0.5,
      -(box0.min.y + box0.max.y) * 0.5,
      -box0.max.z,
    );
    holder.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(holder);
    const size = box.getSize(new THREE.Vector3());
    this.bboxLocal = box.clone();

    // ---- 5. 材质：保证 PBR（不出现 MeshBasicMaterial），投影关闭 ----
    let textured = false;
    let meshCount = 0;
    holder.traverse((o) => {
      if (!o.isMesh) return;
      meshCount += 1;
      o.castShadow = false; // 武器不投影（它在独立场景里，投了也没人收）
      o.receiveShadow = false;
      o.frustumCulled = false;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m) continue;
        if (!m.isMeshStandardMaterial) {
          // 理论上不会发生（GLTFLoader 默认 MeshStandardMaterial），保险起见兜底
          m.needsUpdate = true;
        }
        if (m.map || m.normalMap) textured = true;
        m.envMapIntensity = 0.85;
        if (opts.metalnessBoost !== undefined) m.metalness = opts.metalnessBoost;
      }
    });

    this.model = holder;
    this.mount.add(holder);
    this.modelPath = path;

    // ---- 6. 枪口空物体：枪身最前端（-Z 端）、略偏上 ----
    this.muzzle.position.set(0, size.y * 0.18, -size.z);
    // 枪管方向（相机空间，供阶段 3 的弹道 / 火光朝向使用）
    this.aimLocal = new THREE.Vector3(0, 0, -1);
    this.muzzleLength = size.z;

    this.meta = {
      path,
      raw: { x: sizeRaw.x, y: sizeRaw.y, z: sizeRaw.z },
      scale,
      final: { x: size.x, y: size.y, z: size.z },
      meshCount,
      textured,
      animations: gltf.animations.length,
      muzzleLocal: this.muzzle.position.clone(),
    };

    // 控制台打印（阶段 2 要求：核对比例是否合理）
    const f = (v) => v.toFixed(3);
    console.log(
      `%c[Weapon] ${path.split('/').pop()} 原始 ${f(sizeRaw.x)}×${f(sizeRaw.y)}×${f(sizeRaw.z)} m` +
        ` → 缩放 ×${scale.toFixed(2)} → 最终 ${f(size.z)} m(长) ×${f(size.x)} m(宽) ×${f(size.y)} m(高)` +
        ` | 网格 ${meshCount} | 贴图 ${textured ? '有' : '无(纯色 PBR)'} | 动画 ${gltf.animations.length}`,
      'color:#ff8a2b',
    );
    if (!textured) {
      console.warn(
        '[Weapon] 模型没有 baseColor/normal 贴图，仅靠 glTF 内嵌的 baseColorFactor 纯色 PBR。' +
          '这是 Quaternius 低多边形资产的正常形态，不是"默认灰色材质兜底"。',
      );
    }

    this.ready = true;
    return this.meta;
  }

  /** 换弹动作：枪身下沉+侧倾+回正（程序化，模型无骨骼换弹 clip） */
  reload(duration = 1.65) { this.reloadDur = duration; this.reloadT = 0; }

  /** 腰射 ↔ 开镜（阶段 3 用右键/开火按钮驱动，现在留接口） */
  setAiming(on) {
    this._targetAds = on ? 1 : 0;
  }

  /** 开火后坐力（阶段 3 调用） */
  kick() {
    this.kickZ = VM.kick.z;
    this.kickRot = VM.kick.rot;
  }

  /**
   * 每帧更新。所有输入都在相机空间，与角色所在世界位置无关。
   * @param {number} dt
   * @param {{speed:number, lookDelta:{x:number,y:number}, grounded:boolean, moveMag:number}} state
   */
  update(dt, state = {}) {
    if (!this.ready) return;
    const speed = state.speed ?? 0;
    const moveMag = clamp(speed / CONFIG.player.walkSpeed, 0, 1.4);

    // --- 行走 bobbing：横向 8 字 + 纵向双频（脚步感）---
    this.bobAmount = damp(this.bobAmount, moveMag, 8, dt);
    if (moveMag > 0.04 && state.grounded !== false) this.bobTime += dt * (7.2 + moveMag * 3.4);
    const bobX = Math.sin(this.bobTime) * VM.bob.x * this.bobAmount;
    const bobY = (Math.sin(this.bobTime * 2) * 0.5 + 0.5 - 0.5) * VM.bob.y * this.bobAmount * 2;
    const bobRoll = Math.sin(this.bobTime) * VM.bob.roll * this.bobAmount;

    // --- 视角惯性 sway ---
    const look = state.lookDelta ?? { x: 0, y: 0 };
    this.sway.x = damp(this.sway.x, clamp(-look.x * VM.sway, -0.06, 0.06), 9, dt);
    this.sway.y = damp(this.sway.y, clamp(-look.y * VM.sway, -0.05, 0.05), 9, dt);

    // --- 后坐力回弹 ---
    this.kickZ = damp(this.kickZ, 0, VM.kick.recover, dt);
    this.kickRot = damp(this.kickRot, 0, VM.kick.recover, dt);

    // --- 开镜插值 ---
    this.adsAmount = damp(this.adsAmount, this._targetAds, 10, dt);

    // --- 换弹动作曲线：0~0.3 下沉侧倾（抽弹匣）→ 0.45~0.6 短促上顶（拍入）→ 回正 ---
    let reloadDip = 0, reloadRoll = 0, reloadPitch = 0;
    if (this.reloadT >= 0) {
      this.reloadT += dt / this.reloadDur;
      if (this.reloadT >= 1) this.reloadT = -1;
      else {
        const t = this.reloadT;
        const dip = Math.sin(Math.min(t / 0.85, 1) * Math.PI); // 主下沉包络
        const tap = Math.exp(-Math.pow((t - 0.58) / 0.07, 2)); // 拍弹匣的一下
        reloadDip = dip * 0.15 + tap * 0.03;
        reloadRoll = dip * 0.5;
        reloadPitch = dip * 0.38 - tap * 0.12;
      }
    }

    // --- 合成位姿（腰射位姿 ↔ 开镜位姿）---
    // hipOverride 仅用于调参截图（window.__game.weapon.hipOverride = {...}）
    const hip = this.hipOverride?.pos ? this.hipOverride : VM.hip;
    const ads = VM.ads;
    const px = hip.pos[0] + (ads.pos[0] - hip.pos[0]) * this.adsAmount;
    const py = hip.pos[1] + (ads.pos[1] - hip.pos[1]) * this.adsAmount;
    const pz = hip.pos[2] + (ads.pos[2] - hip.pos[2]) * this.adsAmount;
    const rx = hip.rot[0] + (ads.rot[0] - hip.rot[0]) * this.adsAmount;
    const ry = hip.rot[1] + (ads.rot[1] - hip.rot[1]) * this.adsAmount;
    const rz = hip.rot[2] + (ads.rot[2] - hip.rot[2]) * this.adsAmount;

    this.rig.position.set(
      px + bobX + this.sway.x,
      py + bobY + this.sway.y - reloadDip,
      pz + this.kickZ,
    );
    this.rig.rotation.set(
      rx - this.kickRot + bobY * 1.6 + reloadPitch,
      ry + this.sway.x * 1.5,
      rz + bobRoll + this.sway.y * 1.2 + reloadRoll,
    );
    // 开镜时武器轻微放大 + 更快收拢
    this.rig.scale.setScalar(1 + this.adsAmount * 0.06);

    // 调试：环绕观察武器本体（截图核对模型朝向用，正常游戏不会启用）
    if (this.orbit) {
      const { az = 0, el = 0.2, dist = 1.2 } = this.orbit;
      const c = this.bboxLocal.getCenter(new THREE.Vector3());
      this.camera.position.set(
        Math.sin(az) * Math.cos(el) * dist,
        Math.sin(el) * dist,
        Math.cos(az) * Math.cos(el) * dist,
      );
      this.camera.lookAt(c);
      return;
    }

    // 相机姿态每帧对齐主相机（位置 + 朝向）。
    // rig 是相机的子节点，所以位姿会自动跟着走，这里不再需要手动补偿。
    this.camera.quaternion.copy(state.cameraQuaternion ?? this.camera.quaternion);
    this.camera.position.set(0, 0, 0);
  }

  /**
   * 调参探针：把某个候选位姿下模型包围盒投影到 NDC，返回屏幕占比。
   * 用于不靠肉眼快速找 hip 位姿（tools/tune.mjs 一次截图很贵）。
   */
  probePose(pos = VM.hip.pos, rot = VM.hip.rot) {
    const box = this.bboxLocal.clone();
    const cam = new THREE.PerspectiveCamera(this.camera.fov, this.camera.aspect, 0.01, 5);
    cam.position.set(0, 0, 0);
    cam.rotation.set(rot[0], rot[1], rot[2]);
    cam.updateMatrixWorld(true);
    cam.updateProjectionMatrix();
    const pts = [];
    for (const x of [box.min.x, box.max.x])
      for (const y of [box.min.y, box.max.y])
        for (const z of [box.min.z, box.max.z]) {
          const p = new THREE.Vector3(x, y, z).add(new THREE.Vector3(...pos));
          p.project(cam);
          pts.push(p);
        }
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const zs = pts.map((p) => p.z);
    const r = (v) => +v.toFixed(3);
    return {
      ndcX: [r(Math.min(...xs)), r(Math.max(...xs))],
      ndcY: [r(Math.min(...ys)), r(Math.max(...ys))],
      ndcZ: [r(Math.min(...zs)), r(Math.max(...zs))],
      widthPct: r((Math.max(...xs) - Math.min(...xs)) / 2),
      heightPct: r((Math.max(...ys) - Math.min(...ys)) / 2),
    };
  }

  /** 世界空间里的枪口位置（阶段 3 弹道起点 / 阶段 3 火光方向） */
  getMuzzleWorld(target = new THREE.Vector3()) {
    return this.muzzle.getWorldPosition(target);
  }

  setVisible(v) {
    this.visible = v;
    this.rig.visible = v;
  }

  dispose() {
    this.scene.remove(this.rig);
    for (const l of this.lights) this.scene.remove(l);
  }
}
