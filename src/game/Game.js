/**
 * Game.js — 顶层编排（bootstrap → loop）
 *
 * 阶段 1 职责：
 *   渲染器/后期/HDRI 环境 → 关卡 → 第一人称控制器 → 主循环 + 诊断
 * 后续阶段在这里挂载：武器（阶段 2）、射击（阶段 3）、敌人 AI（阶段 4）、打磨（阶段 5）。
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
import { LoadingScreen } from '../ui/LoadingScreen.js';
import { DebugPanel } from '../ui/DebugPanel.js';
import { CONFIG } from '../config/Config.js';
import { resolveQuality } from '../config/Quality.js';

export class Game {
  constructor(canvas, qualityName = 'high') {
    this.canvas = canvas;
    this.qualityName = qualityName;
    this.quality = resolveQuality(qualityName);
    this.elapsed = 0;
    this._lastTime = 0;
    this.frameTimes = [];
    this.fps = 0;
    this.loading = new LoadingScreen();
    this.debugPanel = new DebugPanel();
    this.ready = false;
    this.paused = false;

    // 截图/自动化测试钩子
    window.__game = this;
  }

  async init() {
    const t0 = performance.now();
    const log = (msg) => this.loading.line(msg);

    this.loading.setProgress(3, '创建 WebGL 渲染器…');
    const { Renderer: R } = await import('../core/Renderer.js');
    this.rendererOwner = new R(this.canvas, this.qualityName);
    this.renderer = this.rendererOwner.renderer;
    this.scene = this.rendererOwner.scene;
    this.camera = this.rendererOwner.camera;
    this.assets = new Assets(this.renderer);
    log(`WebGL2 上下文就绪 — ${this.rendererOwner.info.renderer.substring(0, 42)}`);

    // ---------- HDRI 环境光 ----------
    this.loading.setProgress(12, '加载 HDRI 环境贴图 (2048×1024)…');
    this.environment = new Environment(this.renderer, this.scene);
    const hdriInfo = await this.environment.loadHDRI('assets/hdri/puresky_evening_srgb.hdr');
    this.environment.setupLights();
    log(`HDRI 环境光已启用 (Poly Haven kloppenheim_06_puresky) — PMREM 预滤波完成`);
    log(`方向光太阳：elevation ${CONFIG.lighting.sun.elevationDeg}° / azimuth ${CONFIG.lighting.sun.azimuthDeg}° — 阴影 2048²`);

    // ---------- 关卡 ----------
    this.loading.setProgress(28, '构建关卡几何体与 PBR 材质…');
    this.level = new LevelBuilder(this.scene, this.assets, this.quality);
    const stats = await this.level.build((pct, label) => {
      this.loading.setProgress(28 + pct * 46, label);
    });
    log(`场景网格 ${stats.meshes} 个 / ${stats.triangles.toLocaleString()} 三角形`);
    log('PBR 贴图：albedo + normalMap + roughnessMap（三平面投影）');

    // ---------- 物理 ----------
    this.loading.setProgress(78, '初始化物理世界 (cannon-es)…');
    this.physics = new PhysicsWorld();
    this.physics.addGroundPlane();
    let colliderCount = 0;
    for (const c of this.level.colliders) {
      if (this.physics.addStaticBox(c.box, c.name)) colliderCount += 1;
    }
    log(`静态碰撞体 ${colliderCount} 个（墙/平台/箱体/立柱）`);

    // ---------- 玩家 ----------
    this.input = new Input(window);
    this.player = new Player(this.camera, this.canvas, this.physics, this.input);
    this.player.body.material = this.physics.playerMaterial;

    // ---------- 后期处理 ----------
    this.loading.setProgress(88, '构建后期处理管线 (AO + Bloom + 调色)…');
    this.postfx = new PostFX(this.renderer, this.scene, this.camera, this.quality);
    log(`后期链路：Render → ${CONFIG.postfx.ao.type} → Bloom → Grade(Vignette) → ACES Output`);
    log(`后期 Pass 数量 ${this.postfx.composer.passes.length}`);

    // ---------- 输入绑定 ----------
    this._bindUI();

    window.addEventListener('resize', () => this._onResize());

    this.loading.setProgress(97, '编译着色器…');
    // 预热一帧，触发所有 shader 编译（避免进入游戏时卡顿）
    this.player.updateCamera(0.016);
    this.postfx.render(0);

    await this.loading.done();
    document.getElementById('menu')?.classList.remove('hidden');

    const dt = (performance.now() - t0) / 1000;
    console.info(`[Game] 初始化完成，用时 ${dt.toFixed(2)}s`);
    this.ready = true;
    this._lastTime = performance.now();
    this._loop();
    return { initSeconds: dt, stats, hdriInfo };
  }

  _bindUI() {
    const play = document.getElementById('btn-play');
    play?.addEventListener('click', () => {
      this.player.requestLock();
    });
    // 点击画布也能进入（首次）
    this.canvas.addEventListener('click', () => {
      if (!this.player.controls.isLocked && this.player.isGameplayStarted) this.player.requestLock();
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'F1') {
        e.preventDefault();
        this.debugPanel.toggle();
      }
      if (e.code === 'KeyP') {
        console.info('[Game] FPS', this.fps.toFixed(1));
      }
    });
  }

  _onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.rendererOwner.resize(w, h);
    this.postfx.setSize(w, h);
  }

  _loop = () => {
    requestAnimationFrame(this._loop);
    const now = performance.now();
    const dt = Math.min((now - this._lastTime) / 1000, 0.05);
    this._lastTime = now;
    this.elapsed += dt;

    this._updateFPS(dt);
    this.renderer.info.reset();

    // 物理 + 玩家
    if (this.player.isLocked) {
      this.player.update(dt);
    } else {
      // 未锁定时也允许重力下落（例如从平台边缘掉下）
      this.player.update(dt);
    }
    this.physics.step(dt);
    this.player.updateCamera(dt);

    this.environment.update(this.elapsed);
    this.environment.updateShadowFocus(
      new THREE.Vector3(this.camera.position.x, 0, this.camera.position.z),
    );

    this.postfx.render(this.elapsed);

    // 一帧结束后抓取累计统计（用于 F1 面板与自检输出）
    this._frameStats = {
      calls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
    };

    if (this.debugPanel.visible && this.elapsed - this._lastDebug > 0.15) {
      this._lastDebug = this.elapsed;
      this._updateDebug();
    }

    this.input.endFrame();
  };

  _updateFPS(dt) {
    this.frameTimes.push(dt);
    if (this.frameTimes.length > 45) this.frameTimes.shift();
    const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    this.fps = 1 / avg;
  }

  _updateDebug() {
    const info = this.rendererOwner.info;
    const env = this.environment.flags;
    const meshes = this.level.stats.meshes;
    const pos = this.camera.position;
    this.debugPanel.update([
      ['FPS', `${this.fps.toFixed(0)} (${(1000 / this.fps).toFixed(1)} ms)`, this.fps > 50 ? 'ok' : 'warn'],
      ['Draw calls', String(this._frameStats.calls)],
      ['Triangles', this._frameStats.triangles.toLocaleString()],
      ['Meshes', String(meshes)],
      ['HDRI 环境光', env.hdri ? 'YES (PMREM)' : 'NO', env.hdri ? 'ok' : 'warn'],
      ['阴影 ShadowMap', this.renderer.shadowMap.enabled ? `YES ${CONFIG.renderer.shadowMapSize}²` : 'NO', this.renderer.shadowMap.enabled ? 'ok' : 'warn'],
      ['PBR 法线贴图', 'YES (triplanar)', 'ok'],
      ['Bloom', this.postfx.bloomPass ? `YES ${this.postfx.bloomPass.strength.toFixed(2)}` : 'NO', this.postfx.bloomPass ? 'ok' : 'warn'],
      ['AO', this.postfx.aoPass?.enabled ? CONFIG.postfx.ao.type : 'NO', this.postfx.aoPass?.enabled ? 'ok' : 'warn'],
      ['色调映射', 'ACESFilmic', 'ok'],
      ['动态光源', String(this.environment.practicalLights.length + 1), 'ok'],
      ['位置', `${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}, ${pos.z.toFixed(1)}`],
      ['锁定鼠标', this.player.isLocked ? 'LOCKED' : 'FREE'],
    ]);
  }

  /** 供自动化截图使用：隐藏/显示所有 HUD 覆盖层 */
  setUIHidden(hidden) {
    for (const id of ['menu', 'loading-screen', 'crosshair']) {
      document.getElementById(id)?.classList.toggle('hidden', hidden);
    }
  }

  /** 供自动化截图使用：设置相机位姿 */
  debugSetCamera(pos, lookAt) {
    this.camera.position.set(...pos);
    this.camera.lookAt(new THREE.Vector3(...lookAt));
    this.player.body.position.set(pos[0], pos[1] - CONFIG.camera.eyeHeight + CONFIG.player.radius, pos[2]);
    this.player.body.velocity.setZero();
  }
}

// 供截图工具读取渲染诊断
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
  };
};
