/**
 * EnemySystem.js — 敌人角色（阶段 2：静态摆放 + idle 循环）
 *
 * 职责边界（严格遵守阶段划分）：
 *   阶段 2：加载真实 GLTF、骨骼动画跑起来、比例/阴影校准
 *   阶段 3：受击判定（碰撞代理胶囊 + 头/身分区）、受击反馈、死亡流程、血条数据
 *   阶段 4：kinematic 刚体移动、状态机（EnemyAI）、分离力、死亡彻底清理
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
import { EnemyAI, STATE } from './EnemyAI.js';

const _ray = new THREE.Raycaster();

/** 受击闪白用的临时色（避免每帧 new Color） */
const _hitColor = new THREE.Color(1.0, 0.28, 0.12);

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
    // --- 阶段 4 ---
    this.player = null;
    this.aiFx = null;
    this.audio = null;
    this.onPlayerHit = null;
    this.stateLog = [];
    this.elapsed = 0;
    this.graveyard = []; // 已清理的敌人计数（诊断用）
    this._sep = new THREE.Vector3();
  }

  /** 由 Game 注入（玩家引用 / 特效 / 音效 / 受伤回调） */
  attach({ player, aiFx, audio, onPlayerHit }) {
    this.player = player;
    this.aiFx = aiFx ?? null;
    this.audio = audio ?? null;
    this.onPlayerHit = onPlayerHit ?? null;
    for (const u of this.units) {
      if (!u.ai) continue;
      u.ai.player = player;
      u.ai.fx = this.aiFx ?? {};
      u.ai.audio = this.audio;
      u.ai.onHitPlayer = onPlayerHit
        ? (dmg, from) => onPlayerHit(dmg, from)
        : null;
    }
  }

  /**
   * 同伴分离力：返回把该敌人推离其他敌人的水平向量（归一化，量级 0..1）。
   * 只算半径内的邻居，O(n²) 但 n 很小（≤12），比 Octree 更省。
   */
  separationFor(unit) {
    const r = CONFIG.ai.separationRadius;
    const p = unit.root.position;
    let sx = 0;
    let sz = 0;
    for (const other of this.units) {
      if (other === unit || !other.alive) continue;
      const dx = p.x - other.root.position.x;
      const dz = p.z - other.root.position.z;
      const d2 = dx * dx + dz * dz;
      if (d2 > r * r || d2 < 1e-6) continue;
      const d = Math.sqrt(d2);
      const w = 1 - d / r;
      sx += (dx / d) * w;
      sz += (dz / d) * w;
    }
    const l = Math.hypot(sx, sz);
    if (l < 1e-4) return null;
    return this._sep.set(sx / l, 0, sz / l);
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

    this._clips = gltf.animations;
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

      // ---- 碰撞代理（阶段 3 命中判定只用它，绝不 raycast 蒙皮网格）----
      // 身体胶囊：半径按模型肩宽，高度按实测身高；头部单独一个小胶囊，命中倍率 2.2×
      const mbox2 = this._measureSkinned(root);
      const proxy = this._buildProxy(root, mbox2, scale);
      root.updateMatrixWorld(true);
      proxy.group.position.copy(root.position);
      proxy.group.updateMatrixWorld(true);

      // ---- 阶段 4：kinematic 刚体（不是每帧改 position，撞墙由 cannon 处理）----
      const body = this.physics?.addCharacterBody?.({
        radius: proxy.radius * 1.05,
        height: proxy.height * 0.82,
        mass: 72,
        position: [root.position.x, root.position.y + proxy.height * 0.45, root.position.z],
      });

      const cfgE = CONFIG.enemies;
      const unit = {
        root,
        mixer,
        action,
        currentClip: clip,
        clips: gltf.animations,
        clipName: clip?.name ?? null,
        home: root.position.clone(),
        rotY: spot.rotY,
        body,
        system: this,
        ai: null,
        // --- 阶段 3：战斗状态 ---
        health: cfgE.health,
        maxHealth: cfgE.health,
        alive: true,
        hitFlash: 0,
        deathTimer: 0,
        proxy,
        // 受击材质：缓存基础 emissive，方便闪白后还原
        flashMats: this._collectFlashMats(root),
      };
      // ---- 阶段 4：状态机 ----
      unit.ai = new EnemyAI(unit, {
        player: this.player,
        physics: this.physics,
        index: i,
        senseStride: CONFIG.ai.senseStride,
      });
      unit.ai.onStateChange = (prev, next, u) => {
        if (next === STATE.Alert) {
          // 警觉音效（复用阶段 3 挂点，没有专用素材时用 enemy_attack 降调很轻地播）
          this.audio?.play('enemy_hurt', { volume: 0.18, rate: 0.72 });
        }
        this.stateLog.push({ name: u.root.name, from: prev, to: next, t: this.elapsed });
        if (this.stateLog.length > 40) this.stateLog.shift();
      };
      unit.ai.onHitPlayer = (damage, from) => this.onPlayerHit?.(damage, from);
      unit.ai.fx = this.aiFx ?? {};
      unit.ai.audio = this.audio ?? null;

      this.units.push(unit);
    }

    onProgress(1, '敌人就位');
    return this.meta;
  }

  // ============================================================ 阶段 3：战斗
  /**
   * 构建碰撞代理：一个身体胶囊 + 一个头部胶囊（都挂世界空间，不随骨骼动画抖动）
   * 只用于射线检测，不进物理世界、不参与碰撞解算。
   */
  _buildProxy(root, mbox, modelScale) {
    const height = mbox.max.y - mbox.min.y;
    const width = Math.max(mbox.max.x - mbox.min.x, mbox.max.z - mbox.min.z);
    const radius = Math.max(0.22, Math.min(width * 0.34, height * 0.19));
    const headR = radius * 0.62;

    const bodyH = Math.max(height - headR * 2.2, 0.4);
    // 材质必须「可见但全透明」：不可见材质会被 Raycaster 直接跳过
    const bodyMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
      side: THREE.DoubleSide,
    });

    const bodyMesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, bodyH, 4, 8), bodyMat);
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(headR, 10, 8), bodyMat);

    const proxyGroup = new THREE.Group();
    proxyGroup.name = `Proxy_${root.name}`;
    // 代理放在敌人脚下（世界坐标），不跟随骨骼
    proxyGroup.position.copy(root.position);
    proxyGroup.add(bodyMesh, headMesh);

    bodyMesh.position.y = bodyH * 0.5;
    headMesh.position.y = height - headR;

    bodyMesh.userData = { enemyPart: 'body' };
    headMesh.userData = { enemyPart: 'head' };
    // 关键：visible 必须为 true（Raycaster 会跳过不可见物体），
    // 但用 colorWrite=false 保证它一个像素都不画。
    bodyMesh.visible = true;
    headMesh.visible = true;

    this.group.add(proxyGroup);
    proxyGroup.updateMatrixWorld(true);
    return {
      group: proxyGroup,
      body: bodyMesh,
      head: headMesh,
      radius,
      height,
      bodyH,
      headR,
    };
  }

  /** 收集敌人的 PBR 材质（受击闪白用） */
  _collectFlashMats(root) {
    const mats = [];
    root.traverse((o) => {
      if (!o.isMesh) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of list) {
        if (!m || m.name === 'Eye') continue;
        if (m.userData._baseEmissive === undefined) {
          m.userData._baseEmissive = m.emissive ? m.emissive.clone() : new THREE.Color(0, 0, 0);
          m.userData._baseEmissiveIntensity = m.emissiveIntensity ?? 1;
        }
        mats.push(m);
      }
    });
    return mats;
  }

  /** 射线与所有存活敌人的碰撞代理求交（stage 3 核心 API） */
  raycast(origin, direction, maxDistance = 200) {
    let best = null;
    for (const u of this.units) {
      if (!u.alive) continue;
      for (const mesh of [u.proxy.body, u.proxy.head]) {
        const hit = this._rayMesh(origin, direction, maxDistance, mesh);
        if (hit && (!best || hit.distance < best.distance)) {
          best = {
            ...hit,
            unit: u,
            part: mesh.userData.enemyPart,
          };
        }
      }
    }
    return best;
  }

  /**
   * 射线-碰撞代理求交（世界空间）。
   *
   * ⚠️ 两个坑（都踩过）：
   *   1. 不能把射线先变换到局部空间再调 intersectObject —— 它内部还会用
   *      matrixWorld 的逆再变换一次，双重变换直接全部脱靶。
   *      直接把世界空间射线交给它，它会自己算局部射线，返回的 point 也是世界空间。
   *   2. 代理网格的 material 不能用 `visible: false`（Raycaster 会跳过），
   *      必须 visible=true + colorWrite=false。
   */
  _rayMesh(origin, direction, maxDistance, mesh) {
    _ray.set(origin, direction);
    _ray.near = 0;
    _ray.far = maxDistance;
    const isect = _ray.intersectObject(mesh, false)[0];
    if (!isect) return null;
    return {
      point: isect.point.clone(), // 世界空间
      normal: isect.face
        ? isect.face.normal.clone().transformDirection(mesh.matrixWorld)
        : new THREE.Vector3(0, 1, 0),
      distance: isect.distance,
    };
  }

  /**
   * 对敌人造成伤害。
   * @returns {{dead:boolean, killed:boolean, damage:number, part:string}|null}
   */
  damage(unit, amount, part = 'body') {
    if (!unit.alive) return null;
    const cfg = CONFIG.enemies;
    const multiplier = part === 'head' ? cfg.headshotMultiplier : 1;
    const dmg = Math.round(amount * multiplier);
    unit.health -= dmg;
    unit.hitFlash = 1;
    // 受击位移（程序化，模型没有 flinch 动作；有的话优先播动作）
    unit.hitKick = 1;

    const did = this._playOnce(unit, 'Hit') || this._playOnce(unit, 'Idle');
    void did;

    const killed = unit.health <= 0;
    if (killed) this.kill(unit);
    return { dead: unit.health <= 0, killed, damage: dmg, part };
  }

  /** 死亡：播死亡动作（有则播），关闭碰撞代理，从职责链里摘除 */
  kill(unit) {
    if (!unit.alive) return;
    unit.alive = false;
    unit.health = 0;
    unit.deathTimer = CONFIG.enemies.deathDuration;

    // 关闭碰撞代理（死后不能再被打）
    unit.proxy.group.visible = false;
    unit.proxy.body.userData.enemyPart = null;
    this.group.remove(unit.proxy.group);
    // 立刻移除物理刚体：尸体不能再挡路、也不能再被推动
    if (unit.body) {
      this.physics?.removeBody?.(unit.body);
      unit.body = null;
    }

    // 有 Death 动作就播（一次性，播完停在最后一帧）
    const played = this._playOnce(unit, 'Death');
    if (!played) {
      // 没有 Death 动作：程序化倒地（绕 X 轴前倾 + 下沉，在 update 里插值）
      unit.proceduralFall = true;
    }
  }

  /** 播一次性动作（不循环，冻结在最后一帧） */
  _playOnce(unit, suffix) {
    const clip = this._clips?.find((a) => a.name.endsWith(suffix));
    if (!clip) return false;
    const act = unit.mixer.clipAction(clip);
    act.setLoop(THREE.LoopOnce, 1);
    act.clampWhenFinished = true;
    act.reset();
    act.fadeIn(0.08).play();
    if (unit.action) unit.action.fadeOut(0.12);
    unit.currentAction = act;
    return true;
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

  /**
   * 每帧推进：状态机 → 刚体同步 → 动画 → 受击/死亡表现。
   * 感知采用分帧轮询：第 i 个敌人只在 (frame + i) % stride === 0 的帧做完整感知。
   */
  update(dt) {
    this.elapsed += dt;
    this._frame = (this._frame ?? 0) + 1;
    const stride = CONFIG.ai.senseStride;

    // 倒序遍历：_disposeUnit 会 splice 当前元素，正序会漏掉一个
    for (let i = this.units.length - 1; i >= 0; i--) {
      const u = this.units[i];
      if (u.disposed) continue;

      // --- 状态机（感知分帧）---
      if (u.ai) {
        const allowSense = (this._frame + i) % stride === 0;
        u.ai.update(dt, allowSense);
      }

      // --- 刚体 → 模型位置 ---
      if (u.body && u.alive) {
        u.root.position.set(
          u.body.position.x,
          u.root.position.y, // 高度保持在出生时贴地的高度
          u.body.position.z,
        );
        // 碰撞代理跟随（阶段 3 的代理要跟着敌人移动）
        u.proxy.group.position.copy(u.root.position);
        u.proxy.group.rotation.y = 0;
        u.proxy.group.updateMatrixWorld(true);
      }

      u.mixer.update(dt);

      // --- 受击闪白 ---
      if (u.hitFlash > 0) {
        u.hitFlash = Math.max(0, u.hitFlash - dt * 4.2);
        const t = u.hitFlash;
        for (const m of u.flashMats) {
          if (!m.emissive) continue;
          m.emissive.copy(m.userData._baseEmissive).lerp(_hitColor, t);
          m.emissiveIntensity = m.userData._baseEmissiveIntensity + t * 1.6;
        }
      }

      // --- 受击后仰（程序化微量；敌人现在会移动，所以不能改写 root 位置 ---）
      if (u.hitKick > 0) u.hitKick = Math.max(0, u.hitKick - dt * 5.5);

      // --- 死亡：程序化倒地 + 到时淡出 ---
      if (!u.alive) {
        u.deathTimer -= dt;
        if (u.proceduralFall) {
          u.root.rotation.x = Math.min(u.root.rotation.x + dt * 2.4, Math.PI * 0.42);
          u.root.position.y = Math.max(u.root.position.y - dt * 0.42, -0.15);
        }
        if (u.deathTimer <= 0) this._disposeUnit(u);
      }
    }
  }

  /**
   * 彻底清理一个敌人（验收要求：不是只隐藏，是真正销毁）
   *   ① 物理刚体从 cannon world 移除
   *   ② 动画 mixer 停止 + 解绑所有 action
   *   ③ 状态机置 Dead 并断开引用
   *   ④ 碰撞代理从场景移除并释放几何
   *   ⑤ 模型从场景移除，材质/几何引用断开（材质是 clone 出来的共享实例，只解引用不 dispose）
   *   ⑥ 从 units 数组里摘掉 → 之后不再参与更新、感知、分离力、射线
   */
  _disposeUnit(u) {
    if (u.disposed) return;
    u.disposed = true;

    // ① 物理
    if (u.body) {
      this.physics?.removeBody?.(u.body);
      u.body = null;
    }

    // ② 动画
    if (u.mixer) {
      u.mixer.stopAllAction();
      u.mixer.uncacheRoot(u.root);
    }
    u.action = null;
    u.currentClip = null;

    // ③ 状态机
    if (u.ai) {
      u.ai.state = STATE.Dead;
      u.ai.unit = null;
      u.ai = null;
    }

    // ④ 碰撞代理
    if (u.proxy?.group) {
      this.group.remove(u.proxy.group);
      u.proxy.body.geometry?.dispose?.();
      u.proxy.head.geometry?.dispose?.();
      u.proxy.group = null;
    }

    // ⑤ 模型
    this.group.remove(u.root);

    // ⑥ 从活跃列表摘除
    const i = this.units.indexOf(u);
    if (i >= 0) this.units.splice(i, 1);
    this.graveyard.push(u.root.name);
    u.root = null;
  }

  /** 存活数量（HUD / 验收用） */
  get alive() {
    return this.units.filter((u) => u.alive).length;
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
