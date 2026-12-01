/**
 * EnemyAI.js — 敌人状态机（阶段 4）
 *
 * 状态：
 *   Idle    ── 原地待机（`Idle` 动画）。之后若装上巡逻点，会在 home 附近游走
 *   Alert   ── 听到枪声/瞥见玩家：停下、转向可疑方向（`Idle` 动画 + 快速转身）
 *   Chase   ── 追击（`Run` 动画），朝玩家 direct steering + 前方射线避障 + 同伴分离力
 *   Attack  ── 进入射程且有视线：站定射击（`Shoot` 动画），按节奏扣玩家血
 *   Search  ── 丢失目标：转向最后已知位置搜索一段时间，超时回 Idle
 *   Dead    ── 死亡（死亡动画 + 彻底清理）
 *
 * 设计要点：
 *   - 移动靠 kinematic（cannon-es 刚体写 velocity），不是每帧改 position
 *   - 感知 = 距离 + 视野夹角(dot) + 射线遮挡；三条件缺一不可
 *   - 感知/状态评估做**分帧轮询**：每个敌人按 `i % SENSE_STRIDE` 分摊到不同帧
 *   - 动画全部 crossFadeTo 过渡，不硬切
 *   - 攻击复用阶段 3 的特效/音效挂点，不另起一套
 */
import * as THREE from 'three';
import { CONFIG } from '../config/Config.js';

export const STATE = {
  Idle: 'Idle',
  Alert: 'Alert',
  Chase: 'Chase',
  Attack: 'Attack',
  Search: 'Search',
  Dead: 'Dead',
};

export class EnemyAI {
  /**
   * @param {object} unit EnemySystem 里的 unit 对象
   * @param {object} ctx  { player, physics, clips, fx, audio, senseStride, index }
   */
  constructor(unit, ctx) {
    this.unit = unit;
    this.player = ctx.player;
    this.physics = ctx.physics;
    this.fx = ctx.fx ?? {};
    this.audio = ctx.audio ?? null;
    this.index = ctx.index ?? 0;
    this.senseStride = ctx.senseStride ?? 3;
    this.cfg = CONFIG.ai;

    this.state = STATE.Idle;
    this.stateTime = 0;
    // 【阶段 6】距离分档：远处敌人降频更新（见 EnemySystem.update）
    this.lodTier = 0; // 0 = 近（全速），1 = 中（1/2），2 = 远（1/3）
    this.distToPlayer = 0;
    this.target = new THREE.Vector3();
    this.lastKnown = new THREE.Vector3();
    this.hasTarget = false;
    this.canSeePlayer = false;
    this.alertLevel = 0;

    this.attackCooldown = 0;
    this.burstLeft = 0;
    // 命中统计（验收/调参用）
    this.stats = { shots: 0, hits: 0, blocked: 0, missed: 0 };
    this.burstTimer = 0;
    this.facing = unit.root.rotation.y;

    this._forward = new THREE.Vector3();
    this._toTarget = new THREE.Vector3();
    this._move = new THREE.Vector3();
    this._probe = new THREE.Vector3();

    // 帧内阶段：每个敌人错开，避免同一帧全部做感知
    this._phase = this.index % this.senseStride;

    // 感知计时（每 senseStride 帧才真正算一次）
    this._senseTimer = Math.random() * 0.2;
  }

  // ------------------------------------------------------------ 状态切换
  setState(next) {
    if (this.state === next) return;
    const prev = this.state;
    this.state = next;
    this.stateTime = 0;

    // 动画过渡（crossFade，不硬切）
    const anim = {
      [STATE.Idle]: 'Idle',
      [STATE.Alert]: 'Idle',
      [STATE.Chase]: 'Run',
      [STATE.Attack]: 'Shoot',
      [STATE.Search]: 'Walk',
      [STATE.Dead]: 'Death',
    }[next];
    if (anim) this.crossFadeTo(anim, next === STATE.Dead ? 0.1 : 0.22);

    // 进出状态的副作用
    if (next === STATE.Attack) this.attackCooldown = 0.35 + Math.random() * 0.25;
    if (next === STATE.Alert) this.alertLevel = 0.6;
    this.onStateChange?.(prev, next, this.unit);
  }

  /** 动画交叉淡入（同状态不重复触发） */
  crossFadeTo(suffix, duration = 0.22) {
    const clips = this.unit.clips;
    if (!clips) return;
    const clip = clips.find((c) => c.name.endsWith(`|${suffix}`)) ?? clips.find((c) => c.name.endsWith(suffix));
    if (!clip) return;
    if (this.unit.currentClip === clip && this.unit.action?.isRunning()) return;

    const next = this.unit.mixer.clipAction(clip);
    next.enabled = true;
    next.setEffectiveTimeScale(1);
    next.setEffectiveWeight(1);
    next.setLoop(THREE.LoopRepeat, Infinity);
    if (this.unit.action && this.unit.action !== next) {
      next.reset().play();
      this.unit.action.crossFadeTo(next, duration, false);
    } else {
      next.reset().play();
    }
    this.unit.action = next;
    this.unit.currentClip = clip;
  }

  // ------------------------------------------------------------ 感知
  /** 距离 + 视野夹角 + 射线遮挡 三重判定（分帧调用） */
  sense() {
    const u = this.unit;
    const cfg = this.cfg;
    const pPos = this.player.position;
    const ePos = u.root.position;

    // 距离（含高度差的平方）
    const dx = pPos.x - ePos.x;
    const dz = pPos.z - ePos.z;
    const dist = Math.hypot(dx, dz);

    if (dist > cfg.sightRange) {
      this.canSeePlayer = false;
      return;
    }

    // 视野夹角：敌人朝前向量 与 指向玩家向量 的点积
    const fx = Math.sin(this.facing);
    const fz = Math.cos(this.facing);
    const inv = dist > 1e-4 ? 1 / dist : 0;
    const dot = (dx * inv) * fx + (dz * inv) * fz;
    const inFov = dot >= Math.cos(cfg.fovDeg * 0.5 * (Math.PI / 180));

    // 近距离（听觉半径内）无视视野夹角，但**仍然要求无遮挡**
    const close = dist < cfg.hearRange * 0.55;
    if (!inFov && !close) {
      this.canSeePlayer = false;
      return;
    }

    // 遮挡：从敌人眼睛朝玩家眼睛发射线，撞到静态体就看不见
    const eye = this._probe.set(ePos.x, ePos.y + cfg.eyeHeight, ePos.z);
    const tgt = this._toTarget.set(pPos.x, pPos.y + 1.5, pPos.z);
    const dir = tgt.clone().sub(eye);
    const len = dir.length();
    dir.divideScalar(len || 1);
    const hit = this.physics.raycast(eye, dir, len - 0.35);
    this.canSeePlayer = !hit.hit;

    if (this.canSeePlayer) {
      this.lastKnown.copy(pPos);
      this.hasTarget = true;
    }
  }

  /** 听到枪声（由 ShotSystem 广播） */
  hear(position, loudness = 1) {
    if (this.state === STATE.Dead) return;
    const d = this.unit.root.position.distanceTo(position);
    const range = this.cfg.hearRange * loudness;
    if (d > range) return;
    this.lastKnown.copy(position);
    this.hasTarget = true;
    if (this.state === STATE.Idle) {
      this.setState(STATE.Alert);
    }
  }

  // ------------------------------------------------------------ 移动
  /** 朝目标点移动：前方射线避障 + 同伴分离 */
  steerTowards(targetPos, dt, speed) {
    const u = this.unit;
    const body = u.body;
    if (!body) return;

    const pos = u.root.position;
    const dx = targetPos.x - pos.x;
    const dz = targetPos.z - pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.05) return;

    // 期望方向
    this._move.set(dx / dist, 0, dz / dist);

    // --- 避障：前方探测，撞到东西就往侧向偏 ---
    const cfg = this.cfg;
    const eye = this._probe.set(pos.x, pos.y + 0.55, pos.z);
    const probeDir = this._forward.copy(this._move);
    const hit = this.physics.raycast(eye, probeDir, cfg.avoidProbe);
    if (hit.hit) {
      // 用命中的法线做切线滑走（法线的水平分量旋转 ±90°，选离目标更近的一侧）
      const n = hit.normal;
      const tx = -n.z;
      const tz = n.x;
      const side = tx * dx + tz * dz >= 0 ? 1 : -1;
      this._move.set(tx * side + this._move.x * 0.35, 0, tz * side + this._move.z * 0.35);
      this._move.normalize();
    }

    // --- 同伴分离：太近就互相推开 ---
    const sep = u.system?.separationFor?.(u);
    if (sep) {
      this._move.x += sep.x * 1.6;
      this._move.z += sep.z * 1.6;
      const l = Math.hypot(this._move.x, this._move.z);
      if (l > 1e-4) {
        this._move.x /= l;
        this._move.z /= l;
      }
    }

    // --- 写 velocity（交给 cannon 处理撞墙）---
    const vx = this._move.x * speed;
    const vz = this._move.z * speed;
    // 平滑加速，避免抽搐
    const k = 1 - Math.exp(-9 * dt);
    body.velocity.x += (vx - body.velocity.x) * k;
    body.velocity.z += (vz - body.velocity.z) * k;

    // --- 转向（朝移动方向，带阻尼）---
    this.faceTowards(pos.x + this._move.x * 2, pos.z + this._move.z * 2, dt, cfg.turnSpeed);
  }

  faceTowards(x, z, dt, speed = 6) {
    const u = this.unit;
    const dx = x - u.root.position.x;
    const dz = z - u.root.position.z;
    if (Math.hypot(dx, dz) < 1e-3) return;
    const want = Math.atan2(dx, dz);
    let diff = want - this.facing;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.facing += Math.max(-1, Math.min(1, diff / Math.max(speed * dt, 1e-4))) * speed * dt;
    u.root.rotation.y = this.facing;
  }

  stop() {
    const b = this.unit.body;
    if (!b) return;
    b.velocity.x *= 0.82;
    b.velocity.z *= 0.82;
  }

  // ------------------------------------------------------------ 攻击
  tryAttack(dt) {
    const cfg = this.cfg;
    this.attackCooldown -= dt;

    // 连发节奏
    if (this.burstLeft > 0) {
      this.burstTimer -= dt;
      if (this.burstTimer <= 0) {
        this.fire();
        this.burstLeft -= 1;
        this.burstTimer = cfg.burstInterval;
      }
      return;
    }
    if (this.attackCooldown <= 0) {
      // 【防隔墙攻击】开新一轮点射前强制刷新一次感知：canSeePlayer 是 senseInterval 分帧
      // 轮询的缓存值（远档敌人更久才刷新），玩家刚躲进墙后时它可能还是 true，
      // 拿旧视线开火就会隔墙命中。这里在扣扳机前用最新遮挡射线复核，没视线不开火。
      this.sense();
      if (!this.canSeePlayer) return;
      this.burstLeft = cfg.burstCount;
      this.burstTimer = 0;
      this.attackCooldown = cfg.attackInterval * (0.85 + Math.random() * 0.4);
    }
  }

  fire() {
    const cfg = this.cfg;
    const u = this.unit;
    const pPos = this.player.position;

    // 枪口位置：胶囊上方偏前。前伸量从 0.45 收到 0.32 —— 内墙只有约 0.28m 厚，
    // 敌人贴墙时 0.45 的枪口会探到墙另一侧，后面的遮挡检查从墙那边起算就全绕过了。
    const origin = new THREE.Vector3(
      u.root.position.x + Math.sin(this.facing) * 0.32,
      u.root.position.y + cfg.muzzleHeight,
      u.root.position.z + Math.cos(this.facing) * 0.32,
    );
    const aim = new THREE.Vector3(pPos.x, pPos.y + 1.15, pPos.z).sub(origin);
    const len = aim.length();
    aim.divideScalar(len || 1);

    // ---------- ⓪ 胸口视线复核（防隔墙攻击的根本防线） ----------
    // 不从枪口、而从敌人胸口向玩家胸口拉一条线：枪口就算被动画/贴墙探出去，
    // 这条线只要穿墙就判定被挡，本发不开（只算 blocked，不扣血）。
    const chest = new THREE.Vector3(u.root.position.x, u.root.position.y + cfg.eyeHeight * 0.85, u.root.position.z);
    const pChest = new THREE.Vector3(pPos.x, pPos.y + cfg.hitCenterY, pPos.z);
    const losDir = pChest.clone().sub(chest);
    const losLen = losDir.length();
    losDir.divideScalar(losLen || 1);
    const los = this.physics.raycast(chest, losDir, Math.max(losLen - 0.3, 0));
    if (los.hit) {
      this.fx.impact?.(los.point, los.normal, new THREE.Color(1, 0.45, 0.25));
      this.stats.blocked += 1;
      this.stats.shots += 1;
      return { hit: false, reason: 'blocked-los' };
    }

    // ---------- ① 掩体遮挡：先用【理想弹道】判断中间有没有东西挡着 ----------
    // 这一步在散布之前做，语义才干净：躲在掩体后面 = 100% 打不中，
    // 而不是“散布让子弹撞墙上”。
    const cover = this.physics.raycast(origin, aim, len - 0.35);
    if (cover.hit) {
      this.fx.impact?.(cover.point, cover.normal, new THREE.Color(1, 0.45, 0.25));
      this.stats.blocked += 1;
      this.stats.shots += 1;
      return { hit: false, reason: 'blocked' };
    }

    // ---------- ② 散布：把弹道整体偏转一个随机小角度 ----------
    // 命中率 ≈ (hitRadius / (spread·d))²，距离越远越不准 —— 不做 100% 命中。
    const spread = cfg.spread;
    const ang = Math.random() * Math.PI * 2;
    const mag = Math.sqrt(Math.random()) * spread;
    const up = Math.abs(aim.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const perp1 = new THREE.Vector3().crossVectors(aim, up).normalize();
    const perp2 = new THREE.Vector3().crossVectors(aim, perp1).normalize();
    aim.addScaledVector(perp1, Math.cos(ang) * mag)
       .addScaledVector(perp2, Math.sin(ang) * mag)
       .normalize();
    this.stats.shots += 1;

    // ---------- ③ 曳光 + 音效（复用阶段 3 的挂点） ----------
    this.fx.enemyMuzzle?.(origin, aim);
    this.fx.tracer?.(origin, origin.clone().addScaledVector(aim, 30), true);
    // 敌人枪声带世界坐标 → 空间化，玩家能听出是哪一边开的枪
    this.audio?.play('enemy_attack', {
      volume: 0.42,
      rate: 0.92 + Math.random() * 0.16,
      pos: origin,
      refDistance: 5,
      maxDistance: 55,
    });

    // ---------- ④ 受弹判定：弹道到玩家躯干线的最近距离 ----------
    const center = new THREE.Vector3(pPos.x, pPos.y + cfg.hitCenterY, pPos.z);
    const toCenter = center.clone().sub(origin);
    const along = Math.max(0, Math.min(len, toCenter.dot(aim)));
    const closest = origin.clone().addScaledVector(aim, along);
    const missDist = closest.distanceTo(center);
    if (missDist > cfg.hitRadius) {
      // 打偏的子弹继续飞，打在墙/地面上留个火花，让玩家知道“他在打我但打偏了”
      const wall = this.physics.raycast(origin, aim, 60);
      if (wall.hit) this.fx.impact?.(wall.point, wall.normal, new THREE.Color(1, 0.5, 0.28));
      this.stats.missed += 1;
      return { hit: false, reason: 'missed', missDist: +missDist.toFixed(2) };
    }

    this.stats.hits += 1;
    this.onHitPlayer?.(cfg.damage, origin);
    return { hit: true, missDist: +missDist.toFixed(2) };
  }

  // ------------------------------------------------------------ 主循环
  update(dt, allowSense) {
    if (this.state === STATE.Dead) return;
    const u = this.unit;
    const cfg = this.cfg;
    this.stateTime += dt;

    // --- 感知（分帧轮询）---
    if (allowSense) {
      this._senseTimer -= dt;
      if (this._senseTimer <= 0) {
        this._senseTimer = cfg.senseInterval;
        this.sense();
      }
    }

    const pPos = this.player.position;
    const dist = Math.hypot(pPos.x - u.root.position.x, pPos.z - u.root.position.z);

    switch (this.state) {
      case STATE.Idle: {
        this.stop();
        if (this.canSeePlayer) this.setState(STATE.Chase);
        else if (this.hasTarget && dist < cfg.hearRange) this.setState(STATE.Alert);
        break;
      }
      case STATE.Alert: {
        this.stop();
        // 转向可疑方向
        this.faceTowards(this.lastKnown.x, this.lastKnown.z, dt, cfg.turnSpeed);
        if (this.canSeePlayer) this.setState(STATE.Chase);
        else if (this.stateTime > cfg.alertDuration) {
          this.setState(this.hasTarget ? STATE.Search : STATE.Idle);
        }
        break;
      }
      case STATE.Chase: {
        // 够近且有视线 → 开打
        if (this.canSeePlayer && dist <= cfg.attackRange) {
          this.setState(STATE.Attack);
          break;
        }
        // 丢失视线超过一定时间 → 搜索
        if (!this.canSeePlayer && this.stateTime > cfg.chaseMemory) {
          this.setState(STATE.Search);
          break;
        }
        const goal = this.canSeePlayer ? pPos : this.lastKnown;
        this.steerTowards(goal, dt, cfg.chaseSpeed);
        break;
      }
      case STATE.Attack: {
        this.stop();
        this.faceTowards(pPos.x, pPos.z, dt, cfg.turnSpeed * 1.4);
        if (!this.canSeePlayer) {
          this.setState(STATE.Chase);
          break;
        }
        if (dist > cfg.attackRange * 1.15) {
          this.setState(STATE.Chase);
          break;
        }
        this.tryAttack(dt);
        break;
      }
      case STATE.Search: {
        this.steerTowards(this.lastKnown, dt, cfg.searchSpeed);
        const reached = Math.hypot(
          this.lastKnown.x - u.root.position.x,
          this.lastKnown.z - u.root.position.z,
        ) < 1.5;
        if (this.canSeePlayer) this.setState(STATE.Chase);
        else if (reached || this.stateTime > cfg.searchDuration) {
          this.hasTarget = false;
          this.setState(STATE.Idle);
        }
        break;
      }
      default:
        break;
    }
  }

  /** 验收/诊断用快照 */
  snapshot() {
    return {
      state: this.state,
      stateTime: +this.stateTime.toFixed(2),
      canSeePlayer: this.canSeePlayer,
      dist: +this.unit.root.position.distanceTo(this.player.position).toFixed(1),
      health: this.unit.health,
    };
  }
}
