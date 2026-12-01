/**
 * Renderer.js — WebGL 渲染器 + 场景相机 + 阴影配置
 * 关键点：
 *  - ACESFilmicToneMapping（曝光控制）
 *  - 阴影贴图开启（PCFSoft），太阳方向光投影
 *  - 输出色彩空间 sRGB
 */
import * as THREE from 'three';
import { CONFIG } from '../config/Config.js';
import { resolveQuality } from '../config/Quality.js';

export const SHADOW_TYPE = {
  PCFSoft: THREE.PCFSoftShadowMap,
  PCF: THREE.PCFShadowMap,
  VSM: THREE.VSMShadowMap,
};

export class Renderer {
  constructor(canvas, qualityName = 'high') {
    this.quality = resolveQuality(qualityName);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      // 后期开启时场景渲染进 EffectComposer 的 MSAA 渲染目标（samples 由画质档决定），最终
      // 画到默认帧缓冲的只是一个全屏四边形——默认帧缓冲再开 antialias 纯属白占显存/带宽，
      // 是移动端显存压力（上下文丢失）的一个来源。仅后期关闭的直渲兜底路径才需要它。
      antialias: !CONFIG.postfx.enabled,
      powerPreference: 'high-performance',
      stencil: false,
    });

    const r = this.renderer;
    r.setPixelRatio(Math.min(window.devicePixelRatio, this.quality.pixelRatioCap));
    // 手机浏览器（iOS Safari / Chrome Android）限制显存，按需开启抗锯齿的替代方案由 PostFX 处理
    r.setSize(window.innerWidth, window.innerHeight, false);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = CONFIG.renderer.exposure;
    r.shadowMap.enabled = true;
    r.shadowMap.type = SHADOW_TYPE[CONFIG.renderer.shadowType];
    r.shadowMap.autoUpdate = true;
    // 后期处理会多次 render，手动重置统计才能反映整帧开销
    r.info.autoReset = false;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      CONFIG.camera.fov,
      window.innerWidth / window.innerHeight,
      CONFIG.camera.near,
      CONFIG.camera.far,
    );
    this.camera.position.set(0, CONFIG.camera.eyeHeight, 16);

    /**
     * 武器视图模型专用相机 + 场景（阶段 2）
     * - 独立 weaponScene：里面的东西不参与主场景的阴影/AO/物理，永远不会穿墙
     * - FOV 比主相机小（长焦压缩感），近裁剪面 0.01 让枪身贴脸也不裁
     * - 每帧同步主相机姿态；因为武器只依赖相机姿态，不依赖世界坐标
     */
    this.weaponCamera = new THREE.PerspectiveCamera(
      CONFIG.viewmodel.fov,
      window.innerWidth / window.innerHeight,
      CONFIG.viewmodel.near,
      5.0,
    );
    this.weaponScene = new THREE.Scene();

    this.scale = 1; // 由性能监视器动态调整（阶段 6）
  }

  /** 相机当前渲染分辨率缩放（用于动态分辨率） */
  applyRenderScale(scale) {
    this.scale = scale;
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, this.quality.pixelRatioCap) * scale,
    );
  }

  resize(width, height) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.weaponCamera.aspect = width / height;
    this.weaponCamera.updateProjectionMatrix();
    // 第三个参数 updateStyle=false 时 canvas 的 CSS 尺寸不会被 three 改写，
    // 完全依赖样式表 —— 而老内核（API 26 的 Chromium 69）在"旋转后不重建"的
    // 场景里会把 absolute + 100% 算成 0 宽。这里显式写像素尺寸，绕开百分比。
    this.renderer.setSize(width, height, false);
    const c = this.renderer.domElement;
    if (c && c.style) {
      c.style.width = `${width}px`;
      c.style.height = `${height}px`;
    }
  }

  setExposure(value) {
    this.renderer.toneMappingExposure = value;
  }

  get info() {
    const gl = this.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown',
      drawCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      programs: this.renderer.info.programs?.length ?? 0,
      textures: this.renderer.info.memory.textures,
    };
  }
}
