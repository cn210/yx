/**
 * ShotSystem.js — 射击命中判定 + 三层视觉反馈（阶段 3 核心）
 *
 * 命中判定（严格按方案）：
 *   1. 瞬时弹道 hitscan，不生成飞行子弹刚体
 *   2. 射线只对【敌人碰撞代理胶囊】+【场景静态碰撞体】求交，绝不 raycast 蒙皮网格
 *      场景用 cannon-es 的 raycastClosest（静态盒体/地面已在物理世界）
 *      敌人用 EnemySystem.raycast()（只测 Capsule/Sphere 代理）
 *   3. 取两者中更近的那个作为命中
 *
 * 三层反馈：
 *   枪口层  MuzzleFlash（weaponScene 内 sprite + 40ms 点光）+ 后坐力
 *   弹道层  TracerPool（细面片，60ms 淡出）
 *   命中层  场景 → 弹孔贴花（沿法线）+ 火花；敌人 → 闪红 + 受击位移 + 火花 + HUD 命中标记
 *
 * 全部特效对象都是【预分配池】，连续扫射也不会 new。
 */
import * as THREE from 'three';
import { CONFIG } from '../config/Config.js';

const _origin = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _muzzle = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _quat = new THREE.Quaternion();

export class ShotSystem {
  constructor({
    scene,
    camera,
    physics,
    enemies,
    weapon, // Weapon（弹药状态）
    viewmodel, // WeaponViewmodel（枪口 + 后坐力）
    fx, // { decals, sparks, tracers, muzzleFlash, audio }
    hud, // { hitMarker(), damage(), killingBlow(), setAmmo(...) }
    quality,
  }) {
    this.scene = scene;
    this.camera = camera;
    this.physics = physics;
    this.enemies = enemies;
    this.weapon = weapon;
    this.viewmodel = viewmodel;
    this.decals = fx.decals;
    this.sparks = fx.sparks;
    this.tracers = fx.tracers;
    this.muzzleFlash = fx.muzzleFlash;
    this.audio = fx.audio;
    this.hud = hud;
    this.quality = quality;

    this.stats = {
      shots: 0,
      hits: 0,
      headshots: 0,
      kills: 0,
      decals: 0,
      blocked: 0,
    };
    this.lastShot = null; // 调试用
    this._hitSceneLight = null;
    this._hitLightTimer = 0;
    this._tmpColor = new THREE.Color();
  }

  /** 单发 */
  fire() {
    const w = this.weapon;
    if (!w.tryFire()) {
      this.stats.blocked += 1;
      return false;
    }
    this.stats.shots += 1;
    const cfg = w.cfg;

    // ---------- 1. 方向（腰射散布，移动时更大）----------
    this.camera.getWorldDirection(_dir);
    const spread = this._currentSpread();
    if (spread > 0) this._applySpread(_dir, spread);

    // ---------- 2. 起点：命中判定从【相机】出发（准星对齐）----------
    // 视觉曳光从【枪口】出发（枪口在视野右下方，直接从枪口判定会和准星错位）
    this.camera.getWorldPosition(_origin);
    // 【子弹起点修复】枪口在 weaponScene 里，getWorldPosition 拿到的是"武器相机空间"坐标
    // （武器相机在自己场景的原点），直接拿去主场景画曳光，起点会落在世界原点附近——
    // 视觉上就是"子弹从旁边/地下冒出来"。两个相机姿态相同、武器相机位于自身原点，
    // 所以主世界枪口 = 主相机位置 + 武器相机空间枪口坐标。
    this.viewmodel.getMuzzleWorld(_muzzle).add(_origin);

    // ---------- 3. 求交 ----------
    const maxDist = cfg.range;
    const sceneHit = this.physics.raycast(_origin, _dir, maxDist);
    const enemyHit = this.enemies ? this.enemies.raycast(_origin, _dir, maxDist) : null;

    let result = null;
    if (enemyHit && (!sceneHit.hit || enemyHit.distance < sceneHit.distance)) {
      result = { type: 'enemy', ...enemyHit };
    } else if (sceneHit.hit) {
      result = { type: 'world', ...sceneHit };
    }
    this.lastShot = result;

    // ---------- 4. 枪口层 ----------
    this.muzzleFlash?.fire(cfg.muzzle.lightIntensity);
    this.viewmodel.kick();
    // 玩家自己的枪声不空间化（第一人称贴近听者，空间化反而会左右偏移）
    this.audio?.play('fire', { rate: 0.94 + Math.random() * 0.12, volume: 0.8 });
    // 弹壳/机械声细节：极轻的重复音
    this.viewmodel.kickPitch = cfg.recoil.kick;
    // 枪声传播（阶段 4 听觉）：附近敌人即使看不见也会进入警戒
    this.onNoise?.(_origin, 1);

    // 相机后坐力（阶段 2 已有接口）
    // 兜底：整个后坐系统可以被 CONFIG.recoilScale 统一缩放（默认 1）。
    // 用户实测"后坐力严重影响体验"之后，Config 里的基础值已经下调，
    // 这里再留一个全局旋钮，方便后续只改一个数就整体调手感。
    const rec = cfg.recoil;
    const recoilScale = CONFIG.recoilScale ?? 1;
    this.onRecoil?.(
      -rec.pitch * (0.75 + Math.random() * 0.5) * recoilScale,
      (Math.random() - 0.5) * rec.yaw * recoilScale,
    );

    // ---------- 5. 弹道层 ----------
    const endPoint = result ? result.point : _origin.clone().addScaledVector(_dir, maxDist);
    this.tracers?.spawn(_muzzle, endPoint, {
      width: cfg.tracer.width,
      life: cfg.tracer.life,
    });

    // ---------- 6. 命中层 ----------
    if (!result) return true;

    if (result.type === 'enemy') {
      this.stats.hits += 1;
      if (result.part === 'head') this.stats.headshots += 1;
      // 传弹道方向：受击硬直会沿这个方向给敌人一个推力（打击感）
      const dmg = this.enemies.damage(result.unit, cfg.damage, result.part, _dir);
      if (dmg?.killed) {
        this.stats.kills += 1;
        this.hud?.kill();
        this.audio?.play('enemy_destroy', { volume: 0.85, pos: result.point });
      } else {
        this.audio?.play('enemy_hurt', {
          rate: 0.9 + Math.random() * 0.25,
          volume: 0.7,
          pos: result.point,
        });
      }
      // 敌人身上：火花 + 红闪
      const cfgE = CONFIG.fx.enemySparks;
      this.sparks?.burst(result.point, result.normal, {
        count: cfgE.count,
        speed: cfgE.speed,
        size: cfgE.size,
        life: cfgE.life,
        color: this._tmpColor.setHex(cfgE.color).clone(),
      });
      this.hud?.hitMarker(result.part === 'head', dmg?.damage ?? 0);
      // 打击感回调（顿帧/震动/击杀爆点在 Game 里统一处理）
      this.onHitConfirm?.(result.part === 'head', !!dmg?.killed, result.point);
      return true;
    }

    // 打在场景/掩体上
    const fxCfg = CONFIG.fx;
    this.decals?.spawn(
      result.point,
      result.normal,
      fxCfg.decals.size * (0.82 + Math.random() * 0.36),
    );
    this.stats.decals += 1;
    this.sparks?.burst(result.point, result.normal, {
      count: fxCfg.sparks.count,
      speed: fxCfg.sparks.speed,
      size: fxCfg.sparks.size,
      life: fxCfg.sparks.life,
    });
    this._flashImpact(result.point);
    // 材质撞击声（金属/木头/混凝土程序化合成 + 原素材低速垫底）→ 空间化（左墙命中声音在左耳）
    const matName = String(result.name ?? '').toLowerCase();
    const material = /crate|wood|shelf/.test(matName) ? 'wood'
      : /wall|column|metal|door|terminal|vent|base|stair/.test(matName) ? 'metal'
      : 'concrete';
    this.audio?.play('impact_' + material, {
      volume: 0.65,
      rate: 0.92 + Math.random() * 0.18,
      pos: result.point,
      refDistance: 3,
      maxDistance: 40,
    });
    this.audio?.playImpact?.(material, {
      volume: 0.25,
      pos: result.point,
      refDistance: 3,
      maxDistance: 40,
    });
    this.audio?.play('impact', {
      volume: 0.22,
      rate: material === 'metal' ? 1.25 : material === 'wood' ? 0.7 : 0.95,
      pos: result.point,
      refDistance: 3,
      maxDistance: 40,
    });
    // 可破坏物钩子（Game 注入：按刚体查可破坏登记表）
    this.onWorldHit?.(result, cfg.damage, _dir);
    return true;
  }

  /** 命中点临时补光（30ms），让火花照亮周围墙面；复用同一个灯对象，不 new */
  _flashImpact(point) {
    if (!this._hitSceneLight) {
      this._hitSceneLight = new THREE.PointLight(0xffb066, 0, 3.2, 2);
      this._hitSceneLight.visible = false;
      this.scene.add(this._hitSceneLight);
    }
    this._hitSceneLight.position.copy(point).addScaledVector(this.lastShot.normal, 0.08);
    this._hitSceneLight.visible = true;
    this._hitSceneLight.intensity = 3.2;
    this._hitLightTimer = 0.05;
  }

  _currentSpread() {
    const cfg = this.weapon.cfg;
    const moving = this.isMoving?.() ?? false;
    const base = this.viewmodel?.adsAmount > 0.5 ? cfg.spread.ads : cfg.spread.hip;
    return base + (moving ? cfg.spread.moving : 0);
  }

  _applySpread(dir, spread) {
    // 以弹道为轴做小角度抖动（不需要完全均匀分布，够用）
    _right.crossVectors(dir, THREE.Object3D.DEFAULT_UP).normalize();
    if (_right.lengthSq() < 1e-4) _right.set(1, 0, 0);
    _up.crossVectors(_right, dir).normalize();
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * spread;
    dir.addScaledVector(_right, Math.cos(a) * r).addScaledVector(_up, Math.sin(a) * r);
    dir.normalize();
  }

  update(dt) {
    if (this._hitLightTimer > 0) {
      this._hitLightTimer -= dt;
      if (this._hitLightTimer <= 0 && this._hitSceneLight) {
        this._hitSceneLight.visible = false;
        this._hitSceneLight.intensity = 0;
      } else if (this._hitSceneLight) {
        this._hitSceneLight.intensity = 3.2 * (this._hitLightTimer / 0.05);
      }
    }
    this.decals?.update?.(dt);
    this.sparks?.update(dt);
    this.tracers?.update(dt, this.camera);
    this.muzzleFlash?.update(dt);
  }

  /** 诊断（验收用） */
  get diagnosis() {
    return {
      ...this.stats,
      accuracy: this.stats.shots ? +(this.stats.hits / this.stats.shots).toFixed(3) : 0,
      ammo: this.weapon.ammo,
      reserve: this.weapon.reserve,
      reloading: this.weapon.reloading,
      decalsInPool: this.decals?.meshes?.length ?? 0,
      decalsActive: this.decals?.count ?? 0,
      sparksAlive: this.sparks?.alive ?? 0,
      hudHitMarkers: this.hud?.hitMarkers ?? 0,
    };
  }
}
