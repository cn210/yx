/**
 * Game.js — 顶层编排（bootstrap → 主循环）
 *
 * 阶段 1：渲染器 / HDRI 环境 / 关卡 / 第一人称控制器 / 后期 / 诊断
 * 移动端：触屏摇杆 + 拖拽视角 + 自动画质降级
 */
import * as THREE from 'three';
import { Renderer } from '../core/Renderer.js';
import { PostFX } from '../rendering/PostFX.js';
import { Assets } from '../util/Assets.js';
import { Environment } from '../world/Environment.js';
import { LevelBuilder } from '../world/LevelBuilder.js';
import { PhysicsWorld } from '../physics/PhysicsWorld.js';
import { Player } from './Player.js';
import { Input } from './Input.js';
import { TouchControls, isTouchDevice } from './TouchControls.js';
import { WeaponViewmodel } from './WeaponViewmodel.js';
import { EnemySystem } from './EnemySystem.js';
import { Weapon } from './Weapon.js';
import { ShotSystem } from './ShotSystem.js';
import { Destructibles } from './Destructibles.js';
import { DecalPool } from '../fx/DecalPool.js';
import { ParticlePool } from '../fx/ParticlePool.js';
import { TracerPool } from '../fx/TracerPool.js';
import { MuzzleFlash } from '../fx/MuzzleFlash.js';
import { AudioBus } from '../audio/AudioBus.js';
import { HUD } from '../ui/HUD.js';
import { PlayerHealth } from './PlayerHealth.js';
import { LoadingScreen } from '../ui/LoadingScreen.js';
import { DebugPanel } from '../ui/DebugPanel.js';
import { CONFIG } from '../config/Config.js';
import { resolveQuality } from '../config/Quality.js';

const _eulerA = new THREE.Euler(0, 0, 0, 'YXZ');
const _eulerB = new THREE.Euler(0, 0, 0, 'YXZ');

export class Game {
  constructor(canvas, qualityName = 'high', options = {}) {
    this.canvas = canvas;
    this.qualityName = qualityName;
    this.quality = resolveQuality(qualityName);
    // 阶段 2 调试参数：?vm=1 只显示武器 / ?skeletons=1 显示骨骼 / ?enemies=0 不加载敌人
    const q = new URLSearchParams(location.search);
    this.flags = {
      viewmodelOnly: q.get('vm') === '1',
      skeletons: q.get('skeletons') === '1',
      noEnemies: q.get('enemies') === '0',
    };
    this.elapsed = 0;
    this._lastTime = 0;
    this.frameTimes = [];
    this.fps = 60;
    this.loading = new LoadingScreen();
    this.debugPanel = new DebugPanel();
    this.touchMode = options.touchMode ?? isTouchDevice();
    this.paused = true; // 进入游戏前处于暂停（菜单）状态
    this._adaptive = { enabled: false }; // 已废弃：画质只由用户选择，禁止自动降质（保留字段防旧引用报错）
    window.__game = this;
  }

  async init() {
    const t0 = performance.now();
    const log = (msg) => this.loading.line(msg);

    // ---------- 渲染器 ----------
    this.loading.setProgress(3, '创建 WebGL 渲染器…');
    this.rendererOwner = new Renderer(this.canvas, this.qualityName);
    // 【稳定性修复】WebGL 上下文丢失（webglcontextlost）——真机游玩中触发的主因是 GPU 显存
    // 压力/驱动复位（KHR_robustness），Chromium 官方 issue 40249037 亦确认 WebView 无独立 GPU
    // 进程、丢上下文后很难原地恢复。旧逻辑的坑：①丢了还每帧继续 render 抛错；②500ms 就
    // forceContextRestore，驱动刚复位时原地恢复基本失败；③等不到 restored 就永远卡在
    // 「画面恢复中」。新逻辑：丢上下文立刻停渲染 → 给驱动 2.5s 自行 restored → 没恢复就整页
    // 重载拿全新上下文（资源都在本地 APK，重载可靠）→ 60s 内重载已 ≥2 次则停在恢复页等用户
    // 点按手动重试，防死循环。每次丢失都记账（次数/显存占用）写 localStorage 供事后定位。
    const recoverOverlay = document.getElementById('recover-overlay');
    recoverOverlay?.addEventListener('click', () => location.reload());
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (this._contextLost) return;
      this._contextLost = true;
      let diag = `textures=${this.renderer?.info?.memory?.textures ?? '?'} geometries=${this.renderer?.info?.memory?.geometries ?? '?'} programs=${this.renderer?.info?.programs?.length ?? '?'}`;
      try {
        const rec = JSON.parse(localStorage.getItem('outpost-ctxlost') || '{"count":0}');
        rec.count += 1; rec.lastAt = Date.now(); rec.diag = diag;
        localStorage.setItem('outpost-ctxlost', JSON.stringify(rec));
        diag += ` totalLost=${rec.count}`;
      } catch { /* localStorage 不可用不影响恢复 */ }
      console.error(`[Game] WebGL context lost — 停渲染，等待恢复/重载 (${diag})`);
      try { window.AndroidHost?.log?.('error', `[ctxlost] ${diag}`); } catch { /* ignore */ }
      recoverOverlay?.classList.remove('hidden');
      // 2.5 秒内驱动没能 restored → 整页重载（带防循环计数）
      setTimeout(() => {
        if (!this._contextLost) return;
        let reloads = [];
        try {
          reloads = JSON.parse(sessionStorage.getItem('outpost-ctx-reloads') || '[]')
            .filter((t) => Date.now() - t < 60000);
        } catch { /* ignore */ }
        if (reloads.length >= 2) {
          console.error('[Game] 60s 内已重载 2 次仍丢上下文，停在恢复页等用户点按重试');
          const inner = recoverOverlay?.querySelector('.recover-inner');
          if (inner) inner.innerHTML = '画面恢复失败，点屏幕重试<span>TAP TO RETRY</span>';
          return;
        }
        reloads.push(Date.now());
        try { sessionStorage.setItem('outpost-ctx-reloads', JSON.stringify(reloads)); } catch { /* ignore */ }
        location.reload();
      }, 2500);
    });
    this.canvas.addEventListener('webglcontextrestored', () => location.reload());
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this._contextLost) location.reload();
    });
    this.renderer = this.rendererOwner.renderer;
    this.scene = this.rendererOwner.scene;
    this.camera = this.rendererOwner.camera;
    this.assets = new Assets(this.renderer);
    log(`WebGL2 — ${this.rendererOwner.info.renderer.substring(0, 40)}`);
    if (this.touchMode) log('移动端模式：触屏摇杆 + 拖拽视角');

    // ---------- HDRI ----------
    this.loading.setProgress(12, '加载 HDRI 环境贴图…');
    this.environment = new Environment(this.renderer, this.scene);
    const hdriInfo = await this.environment.loadHDRI('assets/hdri/puresky_evening_srgb.hdr');
    this.environment.setupLights(this.quality);
    log('HDRI 环境光 + PMREM 预滤波完成 (Poly Haven, CC0)');
    log(`太阳方向光 elevation ${CONFIG.lighting.sun.elevationDeg}° · 阴影 ${CONFIG.renderer.shadowMapSize}²`);

    // ---------- 关卡 ----------
    this.loading.setProgress(28, '构建关卡几何体与 PBR 材质…');
    this.level = new LevelBuilder(this.scene, this.assets, this.quality);
    const stats = await this.level.build((pct, label) => {
      this.loading.setProgress(28 + pct * 46, label);
    });
    log(`场景 ${stats.meshes} 个网格 / ${stats.triangles.toLocaleString()} 三角形`);
    log('PBR：albedo + normalMap + roughnessMap（三平面投影）');

    // ---------- 物理 ----------
    this.loading.setProgress(78, '初始化物理世界 (cannon-es)…');
    this.physics = new PhysicsWorld();
    this.physics.addGroundPlane();
    let colliders = 0;
    for (const c of this.level.colliders) {
      if (this.physics.addStaticBox(c.box, c.name)) colliders += 1;
    }
    log(`静态碰撞体 ${colliders} 个`);

    // ---------- 玩家 ----------
    this.input = new Input(window);
    this.player = new Player(this.camera, this.canvas, this.physics, this.input, {
      touchMode: this.touchMode,
    });
    this.touch = new TouchControls(this.input, {
      enabled: this.touchMode,
      lookSensitivity: 2.4,
    });
    this.touch.onFire = () => {
      this.touchFirePressed = true;
    };

    // ---------- 第一人称武器（阶段 2）----------
    this.loading.setProgress(80, '加载第一人称武器 (GLTF 视图模型)…');
    this.weapon = new WeaponViewmodel({
      assets: this.assets,
      scene: this.rendererOwner.weaponScene,
      camera: this.rendererOwner.weaponCamera,
      quality: this.quality,
    });
    const weaponMeta = await this.weapon.load('assets/models/weapons/AR_4.glb', {
      targetLength: 0.66,
    });
    this.weapon.attachEnvironment(this.environment.envMap ?? null);
    this.weaponMetaLength = weaponMeta.final.z;
    // 先把当前相机姿态同步一次（初始化阶段 loop 还没跑）
    this.weapon.update(0, { speed: 0, lookDelta: { x: 0, y: 0 }, grounded: true });
    log(`武器 ${weaponMeta.path.split('/').pop()} — 长 ${weaponMeta.final.z.toFixed(2)} m，枪口挂点就绪`);

    // ---------- 敌人角色（阶段 2：静态 + idle）----------
    if (!this.flags.noEnemies) {
      this.loading.setProgress(84, '加载敌人角色 (GLTF + 骨骼动画)…');
      this.enemies = new EnemySystem(this.scene, this.assets, this.physics);
      await this.enemies.load((pct, label) => {
        this.loading.setProgress(84 + pct * 3, label);
      });
      if (this.flags.skeletons) {
        const n = this.enemies.showSkeletonHelpers();
        console.info(`[Enemy] SkeletonHelper ×${n} 已显示（?skeletons=1）`);
      }
      log(`敌人 ${this.enemies.count} 个 — idle 动画循环中（AI 留阶段 4）`);
    }

    // ---------- 战斗系统（阶段 3）----------
    this.loading.setProgress(87, '构建射击与命中反馈系统…');
    await this._initCombat();

    // ---------- 后期 ----------
    this.loading.setProgress(90, '构建后期处理管线 (AO + Bloom + 调色)…');
    this.postfx = new PostFX(this.renderer, this.scene, this.camera, this.quality);
    this.postfx.setViewmodel(this.weapon);
    log(`后期：Render → ${CONFIG.postfx.ao.type} → Bloom → Vignette → ACES`);
    log(`Pass 数量 ${this.postfx.composer.passes.length}`);

    this._bindUI();
    // 尺寸监听只挂一份（原来这里有两份 resize 监听，会各跑一次重排）。
    // 老 WebView（API 26 的 Chromium 69）在"Activity 自行处理旋转"时
    // 不保证触发 orientationchange，但一定会 resize 视口，两种事件都接。
    this._lastResizeW = window.innerWidth;
    this._lastResizeH = window.innerHeight;
    const onViewportChange = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w === this._lastResizeW && h === this._lastResizeH) return;
      this._lastResizeW = w;
      this._lastResizeH = h;
      setTimeout(() => this._onResize(), 120);
    };
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', () => setTimeout(onViewportChange, 260));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._setPaused(true);
    });

    this.loading.setProgress(97, '编译着色器…');
    this.player.updateCamera(0.016);
    this.postfx.render(0);

    await this.loading.done();
    document.getElementById('menu')?.classList.remove('hidden');
    document.getElementById('crosshair')?.classList.add('hidden');
    document.getElementById('hud')?.classList.add('hidden');
    this.touch.setVisible(false);

    const initSeconds = (performance.now() - t0) / 1000;
    console.info(`[Game] 初始化完成，用时 ${initSeconds.toFixed(2)}s`);
    this.ready = true;
    this._lastTime = performance.now();
    this._loop();
    return { initSeconds, stats, hdriInfo };
  }

  /**
   * 阶段 3：武器状态机 / 特效对象池 / 音频总线 / HUD / ShotSystem
   */
  async _initCombat() {
    const log = (m) => this.loading.line(m);

    this.hud = new HUD();
    this.audio = new AudioBus();
    // 音效挂点：fire / impact / enemy_hurt / enemy_destroy / reload
    // 注意 impact 目前没有独立素材，用 weapon_change 的低速播放做占位（不影响手感）
    const AUDIO = {
      fire: 'assets/audio/blaster_repeater.ogg',
      impact: 'assets/audio/weapon_change.ogg',
      // 生成音效组（DSP 合成落盘素材）：按材质区分的命中声 + 木料碎裂 + 怪物咆哮
      impact_metal: 'assets/audio/impact_metal.wav',
      impact_wood: 'assets/audio/impact_wood.wav',
      impact_concrete: 'assets/audio/impact_concrete.wav',
      wood_break: 'assets/audio/wood_break.wav',
      monster_growl: 'assets/audio/monster_growl.wav',
      reload: 'assets/audio/weapon_change.ogg',
      enemy_hurt: 'assets/audio/enemy_hurt.ogg',
      enemy_destroy: 'assets/audio/enemy_destroy.ogg',
      enemy_attack: 'assets/audio/enemy_attack.ogg',
    };
    this.audioAssetMap = AUDIO;
    for (const [name, url] of Object.entries(AUDIO)) this.audio.load(name, url);

    // --- 特效对象池（全部预分配，运行时零 new）---
    const fxTex = await Promise.all([
      this.assets.texture('assets/textures/fx/bullet_hole.png', { srgb: true }),
      this.assets.texture('assets/textures/fx/spark.png', { srgb: false }),
      this.assets.texture('assets/textures/fx/muzzle_flash.png', { srgb: true }),
    ]);
    const [holeTex, sparkTex, flashTex] = fxTex;
    // 弹孔贴花：只在命中的表面上贴，需要各向异性过滤避免斜视糊成一片
    holeTex.anisotropy = this.assets.maxAnisotropy;

    this.fx = {
      decals: new DecalPool(this.scene, { size: CONFIG.fx.decals.max, map: holeTex }),
      sparks: new ParticlePool(this.scene, {
        capacity: 320,
        map: sparkTex,
        additive: true,
      }),
      tracers: new TracerPool(this.scene, { size: 16 }),
      muzzleFlash: new MuzzleFlash(this.rendererOwner.weaponScene, this.weapon.muzzle, {
        map: flashTex,
        scale: CONFIG.weapons.rifle.muzzle.scale,
      }),
      audio: this.audio,
    };

    // --- 武器状态机 ---
    this.weaponState = new Weapon(CONFIG.weapons.rifle);
    this.weaponState.onReloadStart = () => {
      this.weapon.reload?.(this.weaponState.cfg.reloadTime);
      this.audio.play('reload', { volume: 0.55 });
      this.hud.setReloading(true);
    };
    this.weaponState.onReloadEnd = () => this.hud.setReloading(false);

    // --- 射击系统 ---
    this.shots = new ShotSystem({
      scene: this.scene,
      camera: this.camera,
      physics: this.physics,
      enemies: this.enemies,
      weapon: this.weaponState,
      viewmodel: this.weapon,
      fx: this.fx,
      hud: this.hud,
      quality: this.quality,
    });
    // 打击感：命中顿帧（普通 45ms / 爆头 60ms / 击杀 110ms，时间近乎凝固）
    // + 触屏震动 + 击杀时准星冲击。顿帧只压缩游戏 dt，不动真实时钟。
    this.shots.onHitConfirm = (headshot, killed) => {
      this._hitStop = killed ? 0.11 : headshot ? 0.06 : 0.045;
      this._camShake = Math.max(this._camShake ?? 0, killed ? 0.004 : 0.0025);
      try { navigator.vibrate?.(killed ? [18, 30, 24] : headshot ? 16 : 9); } catch { /* 非触屏忽略 */ }
    };
    this.shots.onRecoil = (pitch, yaw) => {
      this.player.addRecoil(pitch, yaw);
      // 【阶段 5】打击感：开火时相机做一次极短的纵向抖动（0.35 cm），
      // 比纯后坐更"实在"，但幅度小到不会晕。overlay 在 setViewOffset 之外叠加，不污染 recoil 状态。
      this._camShake = 0.0018; // 感知抖动：0.0035 → 0.0018（真机反馈"开枪晃得看不清"）
    };
    // 可破坏物：专用箱子可被打碎，碎片走 cannon-es 动态刚体
    this.destructibles = new Destructibles(this.scene, this.physics, this.audio);
    this.shots.onWorldHit = (result, dmg, dir) => this.destructibles.damage(result, dmg, dir);
    // 枪声传播：附近敌人听到后进入 Alert（阶段 4 听觉）
    this.shots.onNoise = (pos, loudness) => {
      for (const u of this.enemies?.units ?? []) u.ai?.hear(pos, loudness);
    };
    this.shots.isMoving = () =>
      Math.hypot(this.player.body.velocity.x, this.player.body.velocity.z) > 1.4;

    // --- 玩家生命（阶段 4）---
    this.health = new PlayerHealth({ hud: this.hud });

    // --- 敌人 AI：注入玩家 / 特效挂点 / 受伤回调 ---
    this.enemies?.attach({
      player: this.player,
      audio: this.audio,
      // 复用阶段 3 的特效对象：敌人枪口火光 + 曳光 + 命中火花
      aiFx: {
        enemyMuzzle: (pos, dir) => this._enemyMuzzleFlash(pos, dir),
        tracer: (from, to, hostile) =>
          this.fx.tracers.spawn(from, to, {
            width: hostile ? 0.02 : CONFIG.weapons.rifle.tracer.width,
            life: 0.07,
            color: hostile ? new THREE.Color(1, 0.42, 0.25) : undefined,
          }),
        impact: (point, normal, color) =>
          this.fx.sparks.burst(point, normal, {
            count: 7,
            speed: 2.4,
            size: 0.05,
            life: 0.3,
            color,
          }),
      },
      onPlayerHit: (dmg, from) => this.health.damage(dmg, from, this.camera),
    });

    log('命中判定：碰撞代理胶囊 + cannon-es 静态体（不 raycast 蒙皮网格）');
    log(`敌人 AI：${this.enemies?.units.length ?? 0} 个体 · 状态机 Idle/Alert/Chase/Attack/Search/Dead · 感知分帧 1/${CONFIG.ai.senseStride}`);
    log(`对象池：弹孔 ${CONFIG.fx.decals.max} / 火花 320 / 曳光 16（运行时零分配）`);
    log('音效挂点：fire / impact / reload / enemy_hurt / enemy_destroy');
  }

  _bindUI() {
    document.getElementById('btn-play')?.addEventListener('click', () => {
      this.player.requestLock();
      this.audio?.unlock();
      this._setPaused(false);
    });

    document.getElementById('btn-pause')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this._setPaused(true);
    });

    // 画布点击（桌面端掉锁后重新锁定）
    this.canvas.addEventListener('click', () => {
      if (!this.touchMode && !this.player.controls.isLocked && this.player.isGameplayStarted) {
        this.player.requestLock();
      }
    });

    this.player.controls.addEventListener('unlock', () => {
      if (!this.touchMode) this._setPaused(true);
    });
    this.player.controls.addEventListener('lock', () => this._setPaused(false));

    window.addEventListener('keydown', (e) => {
      if (e.code === 'F1') {
        e.preventDefault();
        this.debugPanel.toggle();
      }
      if (e.code === 'KeyP') console.info('[Game] FPS', this.fps.toFixed(1));
    });
  }

  _setPaused(paused) {
    if (this.paused === paused && paused) return;
    this.paused = paused;
    const menu = document.getElementById('menu');
    menu?.classList.toggle('hidden', !paused);
    document.getElementById('crosshair')?.classList.toggle('hidden', paused);
    document.getElementById('hud')?.classList.toggle('hidden', paused);
    document.body.classList.toggle('playing', !paused);
    this.touch.setVisible(!paused);
    if (paused) {
      this.touch.input.resetVirtual();
      // 冲刺是 toggle 型按钮，必须和 virtual.sprint 一起清（见 TouchControls.resetSprint）
      this.touch.resetSprint?.();
      if (!this.touchMode) this.player.controls.unlock();
    }
    const btn = document.getElementById('btn-play');
    if (btn && paused) {
      btn.textContent = this.player.isGameplayStarted ? '继续 CONTINUE' : '点击进入 TAP TO START';
    }
  }

  _onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.rendererOwner.resize(w, h);
    this.postfx.setSize(w, h);
    this._forceReflow();
    // 手机端：横竖屏都保证画面比例正确（CSS 用 100dvh 已处理）
  }

  /**
   * 强制一次布局重排。
   *
   * 【为什么需要】AndroidManifest 里声明了 configChanges=orientation|screenSize，
   * Activity 会自己处理旋转、**不重建** WebView。而在 API 26 出厂那版 WebView
   * （Chromium 69）上实测：WebView 被 resize 之后，`position: fixed` 的元素尺寸、
   * `vw` 单位不会重新计算 —— 于是出现"innerWidth 已经是 851×393（横屏），
   * 但主菜单还按竖屏排版、canvas.clientWidth 仍然是 0、背景纯黑"。
   * display:none → 读 offsetHeight → 恢复，是唯一能让老内核把布局脏标记清干净的
   * 硬重排手法；只在 resize 时执行一次，代价可以忽略。
   */
  _forceReflow() {
    const app = document.getElementById('app');
    if (!app) return;
    app.style.display = 'none';
    void app.offsetHeight;
    app.style.display = '';
  }

  /** 敌人枪口火光（复用 MuzzleFlash 的 sprite 数据，但独立实例 + 世界坐标） */
  _enemyMuzzleFlash(pos, dir) {
    if (!this._enemyFlash) {
      const tex = this.fx.muzzleFlash._map;
      const mat = new THREE.SpriteMaterial({
        map: tex ? tex.clone() : null,
        color: 0xffb27a,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        opacity: 0,
      });
      if (mat.map) {
        mat.map.repeat.set(0.5, 1);
        mat.map.needsUpdate = true;
      }
      this._enemyFlash = new THREE.Sprite(mat);
      this._enemyFlash.scale.setScalar(0.34);
      this._enemyFlash.visible = false;
      this.scene.add(this._enemyFlash);
      this._enemyFlashTimer = 0;
    }
    this._enemyFlash.position.copy(pos).addScaledVector(dir, 0.12);
    if (this._enemyFlash.material.map) {
      this._enemyFlash.material.map.offset.x = Math.random() < 0.5 ? 0 : 0.5;
    }
    this._enemyFlash.material.opacity = 1;
    this._enemyFlash.visible = true;
    this._enemyFlashTimer = 0.06;
  }

  _loop = () => {
    requestAnimationFrame(this._loop);
    const now = performance.now();
    let dt = Math.min((now - this._lastTime) / 1000, 0.05);
    this._lastTime = now;
    // 命中顿帧：用真实时间递减计时，游戏内 dt 压到 8%（子弹时间一瞬）
    if (this._hitStop > 0) { this._hitStop -= dt; dt *= 0.08; }
    if (this.paused) {
      this.input.endFrame();
      return;
    }
    this.elapsed += dt;
    this._updateFPS(dt);
    this.renderer.info.reset();

    this.touch.update(dt);
    this.player.update(dt);
    this.physics.step(dt);
    this.player.updateCamera(dt);

    // ---------- 射击（阶段 3）----------
    this.weaponState.update(dt);
    const trigger = this.input.firing || this.touchFirePressed;
    if (trigger && (this.weaponState.auto || this.input.consumePressed('Mouse0'))) {
      this.shots.fire();
    }
    if (this.input.consumePressed('KeyR')) this.weaponState.startReload();
    this.touchFirePressed = false;
    this.shots.update(dt);
    this.destructibles?.update(dt);
    this.hud.syncWeapon(this.weaponState);
    this.hud.syncObjective?.(this.enemies?.alive ?? 0, this.shots.stats.kills);
    this.hud.update(dt);

    // 武器视图模型：输入只有相机姿态 + 玩家速度
    const body = this.player.body;
    this.weapon.update(dt, {
      speed: Math.hypot(body.velocity.x, body.velocity.z),
      lookDelta: this._consumeLookDelta(),
      grounded: this.player.grounded,
      cameraQuaternion: this.camera.quaternion,
    });

    if (this.enemies) this.enemies.update(dt);
    this._updateAmmoPickups(dt);
    this.health.update(dt, this.camera);

    if (this._enemyFlashTimer > 0) {
      this._enemyFlashTimer -= dt;
      const t = Math.max(0, this._enemyFlashTimer / 0.06);
      this._enemyFlash.material.opacity = t;
      if (this._enemyFlashTimer <= 0) this._enemyFlash.visible = false;
    }

    this.environment.update(this.elapsed);
    this.environment.updateShadowFocus(
      new THREE.Vector3(this.camera.position.x, 0, this.camera.position.z),
    );

    // 相机抖动（阶段 5）：用 setViewOffset 做亚像素级位移，恢复时清零。
    // 为什么不用改 camera.position：位置会被 Player.updateCamera 每帧覆盖，改了也留不住。
    if (this._camShake > 0) {
      this._camShake = Math.max(0, this._camShake - dt * 0.055);
      const amp = this._camShake;
      const ox = (Math.random() - 0.5) * amp * this.renderer.domElement.width;
      const oy = (Math.random() - 0.5) * amp * this.renderer.domElement.height;
      this.camera.setViewOffset(
        this.renderer.domElement.width, this.renderer.domElement.height,
        ox, oy,
        this.renderer.domElement.width, this.renderer.domElement.height,
      );
    } else if (this.camera.view?.enabled) {
      this.camera.clearViewOffset();
    }

    // 空间音频：把相机位姿写给 AudioContext.listener（阶段 5）
    this.audio?.setListener?.(this.camera.position, this.camera.quaternion);

    // 渲染崩溃自愈：正常游玩中突然白/黑屏多半是 GPU 驱动把上下文打丢了。
    // render 抛错时整页重载一次（10 秒内已重载过则停在恢复提示，避免死循环）。
    try {
      this.postfx.render(this.elapsed);
    } catch (err) {
      console.error('[Game] render failed, recovering', err);
      const last = Number(sessionStorage.getItem('outpost-recover-at') || 0);
      if (Date.now() - last > 10000) {
        sessionStorage.setItem('outpost-recover-at', String(Date.now()));
        location.reload();
      } else {
        document.getElementById('recover-overlay')?.classList.remove('hidden');
      }
      return;
    }

    this._frameStats = {
      calls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
    };

    // 【已移除自动降质】原先 FPS<34 会私自关 AO + 渲染缩放 0.78，用户反馈画质被偷偷降低。
    // 画质只由用户在菜单里选（见 main.js 的画质选择），游戏不再自行更改。

    if (this.debugPanel.visible && this.elapsed - this._lastDebug > 0.15) {
      this._lastDebug = this.elapsed;
      this._updateDebug();
    }

    this.input.endFrame();
  };

  /** 手机端自动降级：连续 2.5s 低于 34fps 就降一档（最多一次），提升到 55fps 以上不回升 */
  /** 弹药补给：走近亮着的弹药箱自动拾取 +60 备弹，25 秒后刷新 */
  _updateAmmoPickups(dt) {
    const spots = this.level?.ammoSpots;
    if (!spots?.length || !this.weaponState) return;
    const pp = this.player.body.position;
    for (const spot of spots) {
      if (!spot.active) {
        spot.timer -= dt;
        if (spot.timer <= 0) { spot.active = true; spot.group.visible = true; }
        continue;
      }
      spot.group.rotation.y += dt * 0.7;
      const d = Math.hypot(pp.x - spot.position.x, pp.z - spot.position.z);
      if (d < 1.7 && Math.abs(pp.y - spot.position.y) < 2.2) {
        const got = this.weaponState.addReserve(60);
        if (got > 0) {
          spot.active = false; spot.timer = 25; spot.group.visible = false;
          this.hud?.notify?.(`+${got} 弹药补给 AMMO`);
          console.info(`[Ammo] 拾取补给 +${got}，备弹 ${this.weaponState.reserve}`);
          if (this.weaponState.ammo === 0) this.weaponState.startReload();
        }
      }
    }
  }

  /** 用相机四元数的一帧差分得到"视角位移"，武器 sway 用（桌面/触屏通用） */
  _consumeLookDelta() {
    const q = this.camera.quaternion;
    if (!this._prevQuat) {
      this._prevQuat = q.clone();
      return { x: 0, y: 0 };
    }
    _eulerA.setFromQuaternion(this._prevQuat);
    _eulerB.setFromQuaternion(q);
    let dy = _eulerB.y - _eulerA.y;
    // 处理 ±π 环绕
    if (dy > Math.PI) dy -= Math.PI * 2;
    if (dy < -Math.PI) dy += Math.PI * 2;
    const delta = { x: dy, y: _eulerB.x - _eulerA.x };
    this._prevQuat.copy(q);
    return delta;
  }


  _updateFPS(dt) {
    this.frameTimes.push(dt);
    if (this.frameTimes.length > 45) this.frameTimes.shift();
    const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    this.fps = 1 / avg;
  }

  _updateDebug() {
    const st = this.shots?.diagnosis;
    const env = this.environment.flags;
    const pos = this.camera.position;
    this.debugPanel.update([
      ['FPS', `${this.fps.toFixed(0)} (${(1000 / this.fps).toFixed(1)} ms)`, this.fps > 45 ? 'ok' : 'warn'],
      ['Draw calls', String(this._frameStats.calls)],
      ['Triangles', this._frameStats.triangles.toLocaleString()],
      ['Meshes', String(this.level.stats.meshes)],
      ['HDRI 环境光', env.hdri ? 'YES (PMREM)' : 'NO', env.hdri ? 'ok' : 'warn'],
      ['阴影', this.renderer.shadowMap.enabled ? `YES ${CONFIG.renderer.shadowMapSize}²` : 'NO', this.renderer.shadowMap.enabled ? 'ok' : 'warn'],
      ['PBR 法线', 'YES (triplanar)', 'ok'],
      ['Bloom', this.postfx.bloomPass ? `YES ${this.postfx.bloomPass.strength.toFixed(2)}` : 'NO', this.postfx.bloomPass ? 'ok' : 'warn'],
      ['AO', this.postfx.aoPass?.enabled ? CONFIG.postfx.ao.type : 'OFF', this.postfx.aoPass?.enabled ? 'ok' : 'warn'],
      ['色调映射', 'ACESFilmic', 'ok'],
      ['动态光源', String(this.environment.practicalLights.length + 1), 'ok'],
      ['合并', this.level?.mergeStats ? `${this.level.mergeStats.merged} 件 → ${this.level.mergeStats.groups} 组` : '—'],
      ['敌人分档', this.enemies ? this.enemies.units.map((u) => u.ai?.lodTier ?? 0).join('') : '—'],
      ['武器', this.weapon?.ready ? `GLTF ${(this.weaponMetaLength ?? 0).toFixed(2)}m` : 'NO', this.weapon?.ready ? 'ok' : 'warn'],
      ['武器相机', `FOV ${Math.round(this.rendererOwner.weaponCamera.fov)} · clearDepth`, 'ok'],
      ['敌人', this.enemies ? `${this.enemies.count} (idle)` : 'OFF', this.enemies ? 'ok' : 'warn'],
      ['弹药', this.weaponState ? `${this.weaponState.ammo}/${this.weaponState.reserve}${this.weaponState.reloading ? ' 换弹中' : ''}` : '—', this.weaponState?.ammo > 0 ? 'ok' : 'warn'],
      ['命中', st ? `${st.hits}/${st.shots} 发 (爆头 ${st.headshots})` : '—', st?.hits > 0 ? 'ok' : ''],
      ['击杀', st ? `${st.kills} · 存活敌人 ${this.enemies?.alive ?? 0}` : '—'],
      ['对象池', st ? `弹孔 ${st.decalsActive}/${st.decalsInPool} · 火花 ${st.sparksAlive}` : '—'],
      ['输入', this.touchMode ? 'TOUCH' : 'MOUSE+KB'],
      ['位置', `${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}, ${pos.z.toFixed(1)}`],
    ]);
  }

  /** 截图工具：隐藏所有 UI */
  setUIHidden(hidden) {
    for (const id of ['menu', 'loading-screen', 'crosshair', 'touch-ui', 'hud']) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (hidden) el.classList.add('force-hidden');
      else el.classList.remove('force-hidden');
    }
  }

  /** 截图工具：设置相机位姿 */
  debugSetCamera(pos, lookAt) {
    this.camera.position.set(...pos);
    this.camera.lookAt(new THREE.Vector3(...lookAt));
    this.player.body.position.set(pos[0], pos[1] - CONFIG.camera.eyeHeight + CONFIG.player.radius, pos[2]);
    this.player.body.velocity.setZero();
  }
}

/** 阶段 2 自检：一次性回答验收清单里的每个问题（数据来自运行时真实对象） */
window.__stage2 = () => {
  const g = window.__game;
  if (!g?.ready) return { ready: false };
  const w = g.weapon;
  const e = g.enemies;
  const vp = g.postfx.viewmodelPass;
  const enemyMeshShadow = e
    ? e.units.every((u) => {
        let ok = true;
        u.root.traverse((o) => {
          if (o.isMesh && !o.castShadow) ok = false;
        });
        return ok;
      })
    : false;
  return {
    ready: true,
    weaponIsGLTF: w.meta?.path?.endsWith('.glb') ?? false,
    weaponPath: w.meta?.path ?? null,
    weaponLength: +(w.meta?.final?.z ?? 0).toFixed(3),
    weaponTextured: w.meta?.textured ?? false,
    weaponAnimations: w.meta?.animations ?? 0,
    separateWeaponCamera: !!w.camera && vp?.needsSwap === false,
    weaponCameraFov: w.camera?.fov ?? null,
    mainCameraFov: g.camera?.fov ?? null,
    clearDepthOnRender: vp?.constructor?.name === 'ViewmodelPass',
    muzzleAttached: !!w.muzzle?.parent,
    enemyIsGLTF: e?.meta?.path?.endsWith('.glb') ?? false,
    enemyHeight: +((e?.meta?.raw?.y ?? 0) * (e?.meta?.scale ?? 1)).toFixed(2),
    enemyClips: e?.meta?.clips ?? [],
    enemiesIdlePlaying: e ? e.units.every((u) => u.action?.isRunning?.() ?? false) : false,
    enemyCastShadow: enemyMeshShadow,
    passes: g.postfx.composer.passes.map((p) => p.constructor.name),
  };
};

window.__diag = () => {
  const g = window.__game;
  if (!g?.ready) return { ready: false };
  return {
    ready: true,
    fps: Math.round(g.fps),
    drawCalls: g._frameStats?.calls ?? 0,
    triangles: g._frameStats?.triangles ?? 0,
    passes: g.postfx.composer.passes.length,
    hdri: g.environment.flags.hdri,
    shadows: g.renderer.shadowMap.enabled,
    bloom: !!g.postfx.bloomPass,
    ao: g.postfx.aoPass?.enabled ?? false,
    quality: g.qualityName,
    touch: g.touchMode,
  };
};
