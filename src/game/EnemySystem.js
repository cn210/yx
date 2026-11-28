/**
 * EnemySystem.js — 敌人角色（阶段 2：静态摆放 + idle 循环）
 *
 * 职责边界（严格遵守阶段划分）：
 *   阶段 2：加载真实 GLTF、骨骼动画跑起来、比例/阴影校准 —— 不做 AI、不做受伤
 *   阶段 4：追击/寻路/受击反馈
 *
 * 关键实现：
 *   - 每个敌人 clone 一份 GLTF scene（SkeletonUtils.clone 才能正确复制骨骼）
 *   - 每个敌人一个 AnimationMixer + 独立的动作实例（不能共用 mixer）
 *   - 模型原始身高 ~0.95 m → 按 CONFIG.enemies.scale 放大到 ~1.85 m
 *   - castShadow = true，并显式 receiveShadow = false（角色自己接收自己的阴影会脏）
 */
import * as THREE from 'three';
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js';
import { CONFIG } from '../config/Config.js';

export class EnemySystem {
  constructor(scene, assets, physics = null) {
    this.scene = scene;
    this.assets = assets;
    this.physics = physics;
    this.group = new THREE.Group();
    this.group.name = 'Enemies';
    this.scene.add(this.group);
    this.units = [];
    this.helpers = [];
    this.meta = null;
    this._tmp = new THREE.Vector3();
  }

  /**
   * @param {(pct:number, label:string)=>void} onProgress
   */
  async load(onProgress = () => {}) {
    const cfg = CONFIG.enemies;
    onProgress(0.1, '加载敌人角色模型 (GLTF + 骨骼)…');
    const gltf = await this.assets.model(cfg.model);
    const clipNames = gltf.animations.map((a) => a.name);
    if (!clipNames.length) {
      console.warn('[Enemy] 模型不含动画，静止站立（无 idle）—— 请检查资源');
    }

    // ---- 比例校准 ----
    // 注意：蒙皮网格的 Box3.setFromObject() 只取 bind pose 的几何包围盒，
    // 和实际摆好姿势后的高度差很多（这个模型会差 4 倍）。所以先把模型放进场景
    // 播一帧 idle，再用 SkinnedMesh.computeBoundingBox()（含骨骼变换）量真实高度。
    const targetHeight = cfg.targetHeight ?? 1.78;
    gltf.scene.updateMatrixWorld(true);
    const rawSize = this._measureSkinned(gltf.scene).getSize(new THREE.Vector3());
    const scale = targetHeight / Math.max(rawSize.y, 0.001);

    this.meta = {
      path: cfg.model,
      raw: { x: rawSize.x, y: rawSize.y, z: rawSize.z },
      targetHeight,
      scale,
      clips: clipNames,
      units: cfg.spots.length,
    };
    const f = (v) => v.toFixed(3);
    console.log(
      `%c[Enemy] ${cfg.model.split('/').pop()} 蒙皮实测身高 ${f(rawSize.y)} m → 缩放 ×${scale.toFixed(2)} → ${f(rawSize.y * scale)} m` +
        ` | 动画 ${clipNames.length} 个：${clipNames.join(', ')}`,
      'color:#ff8a2b',
    );

    onProgress(0.6, '实例化敌人并播放 idle…');
    for (let i = 0; i < cfg.spots.length; i++) {
      const spot = cfg.spots[i];
      const root = cloneSkeleton(gltf.scene);
      root.name = `Enemy_${i}`;
      root.position.set(...spot.pos);
      root.rotation.y = spot.rotY;
      root.scale.setScalar(scale);
      // 脚踩地面：用含骨骼的包围盒把最低点对齐到地面高度（平台上的点就贴平台）
      const mbox = this._measureSkinned(root);
      const groundY = this._groundHeight(spot.pos);
      root.position.y += groundY - mbox.min.y;

      root.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = cfg.castShadow;
        o.receiveShadow = false;
        o.frustumCulled = false; // 蒙皮包围盒不准，避免边缘闪烁消失
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) if (m) m.envMapIntensity = 0.8;
      });

      // 眼睛用自发光（敌人识别度）：Eye 材质 → emissive
      root.traverse((o) => {
        if (!o.isMesh) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m && m.name === 'Eye') {
            m.emissive = new THREE.Color(0xff2a10);
            m.emissiveIntensity = 2.2;
            m.toneMapped = true;
          }
        }
      });

      const mixer = new THREE.AnimationMixer(root);
      const wanted = spot.anim ?? 'Idle';
      const clip =
        gltf.animations.find((a) => a.name.endsWith(wanted)) ?? gltf.animations[0];
      let action = null;
      if (clip) {
        action = mixer.clipAction(clip);
        action.setLoop(THREE.LoopRepeat, Infinity);
        // 每个实例错开相位，三个敌人不会同步摆臂
        action.time = (i * 1.37) % Math.max(clip.duration, 0.001);
        action.play();
      }

      this.group.add(root);
      this.units.push({
        root,
        mixer,
        action,
        clipName: clip?.name ?? null,
        home: root.position.clone(),
        rotY: spot.rotY,
      });
    }

    onProgress(1, '敌人就位');
    return this.meta;
  }

  /** 用物理向下射线找脚下地面高度（平台 / 地面都能贴住） */
  _groundHeight(pos) {
    if (!this.physics?.world) return 0;
    const start = new THREE.Vector3(pos[0], pos[1] + 6, pos[2]);
    const hit = this.physics.raycast(start, new THREE.Vector3(0, -1, 0), 20);
    return hit.hit ? hit.point.y : 0;
  }

  /**
   * 含骨骼变换的包围盒：逐 SkinnedMesh 调 computeBoundingBox() 后变换到世界空间再合并。
   * @param {THREE.Object3D} root 已加入场景或已 updateMatrixWorld 的对象
   */
  _measureSkinned(root) {
    root.updateMatrixWorld(true);
    const box = new THREE.Box3();
    const tmp = new THREE.Box3();
    root.traverse((o) => {
      if (!o.isMesh) return;
      if (o.isSkinnedMesh) {
        o.computeBoundingBox();
        tmp.copy(o.boundingBox);
      } else {
        o.geometry.computeBoundingBox();
        tmp.copy(o.geometry.boundingBox);
      }
      tmp.applyMatrix4(o.matrixWorld);
      box.union(tmp);
    });
    return box;
  }

  /** 每帧推进动画（AI 留阶段 4） */
  update(dt) {
    for (const u of this.units) u.mixer.update(dt);
  }

  /** 调试用：显示骨骼线框（验证骨骼动画是否真的在动），之后调用 hideSkeletonHelpers() */
  showSkeletonHelpers() {
    for (const u of this.units) {
      const helper = new THREE.SkeletonHelper(u.root);
      helper.material.depthTest = false;
      helper.material.transparent = true;
      helper.material.opacity = 0.85;
      helper.setColors?.(new THREE.Color(0x5de3ff), new THREE.Color(0xff8a2b));
      this.scene.add(helper);
      this.helpers.push(helper);
    }
    return this.helpers.length;
  }

  hideSkeletonHelpers() {
    for (const h of this.helpers) {
      this.scene.remove(h);
      h.geometry?.dispose?.();
      h.material?.dispose?.();
    }
    this.helpers.length = 0;
  }

  get count() {
    return this.units.length;
  }
}
