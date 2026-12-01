/**
 * Environment.js — HDRI 环境光 + 天空背景 + 太阳方向光 + 阴影
 *
 * 实现要点：
 *  - RGBELoader 加载真实的 .hdr 全景图（Poly Haven, CC0）
 *  - PMREMGenerator 预滤波生成环境贴图，用于 PBR 材质的 IBL 反射
 *  - scene.background 使用同一张 HDRI（不做纯色背景）
 *  - 一个方向光模拟太阳，开启 castShadow，阴影相机紧贴玩家周围以提升精度
 *  - 若干动态点光（应急灯）带来局部明暗对比与 Bloom 光斑
 */
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { CONFIG } from '../config/Config.js';

export class Environment {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();
    this.hdriTexture = null;
    this.practicalLights = [];
    this.flags = { hdri: false, shadows: false, dynamicLights: false };
  }

  /** 加载 HDRI，返回用于 UI 的元信息 */
  async loadHDRI(url) {
    const loader = new RGBELoader();
    // HDR 是线性的，需要线性过滤 + 不参与 sRGB 解码
    const tex = await loader.loadAsync(url);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.LinearSRGBColorSpace;
    this.hdriTexture = tex;

    const envRT = this.pmrem.fromEquirectangular(tex);
    this.envMap = envRT.texture; // 武器视图模型场景也要用同一张 PMREM
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = CONFIG.lighting.environmentIntensity;
    // 背景直接使用 PMREM 结果（cubeUV 贴图可直接作 background，画面与反射一致）。
    // 不再让原始 2048×1024 等距 HDR 贴图常驻显存：解码后约 16MB 起（含 mipmap 链更多），
    // 与 PMREM 结果双份持有是移动端显存压力（WebGL 上下文丢失）的已知来源，PMREM 完即释放。
    this.scene.background = envRT.texture;
    this.scene.backgroundIntensity = 0.5;
    this.scene.backgroundBlurriness = 0.02;
    this.hdriTexture = null;
    tex.dispose();

    this.pmrem.dispose();
    this.flags.hdri = true;
    return {
      width: tex.image?.width ?? 0,
      height: tex.image?.height ?? 0,
      url,
    };
  }

  /** 太阳方向光（castShadow）+ 半球补光 + 若干点光 */
  setupLights(quality = null) {
    const cfg = CONFIG.lighting;

    // --- 太阳 ---
    const sun = new THREE.DirectionalLight(cfg.sun.color, cfg.sun.intensity);
    sun.castShadow = true;
    const size = quality?.shadowMapSize ?? CONFIG.renderer.shadowMapSize;
    sun.shadow.mapSize.set(size, size);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 120;
    const half = 26;
    sun.shadow.camera.left = -half;
    sun.shadow.camera.right = half;
    sun.shadow.camera.top = half;
    sun.shadow.camera.bottom = -half;
    sun.shadow.bias = cfg.sun.shadowBias;
    sun.shadow.normalBias = cfg.sun.normalBias;
    sun.shadow.radius = 2.2;
    this.scene.add(sun);
    this.scene.add(sun.target);
    this.sun = sun;
    this.flags.shadows = true;

    // 方向计算：方位角 0° = 正北(-Z)，90° = 正东(+X)，顺时针
    // 该角度由 HDRI 最亮像素反推，使方向光与天空中的太阳位置一致。
    const elev = THREE.MathUtils.degToRad(cfg.sun.elevationDeg);
    const azim = THREE.MathUtils.degToRad(cfg.sun.azimuthDeg);
    const dist = 60;
    this.sunDir = new THREE.Vector3(
      Math.cos(elev) * Math.sin(azim),
      Math.sin(elev),
      -Math.cos(elev) * Math.cos(azim),
    );
    sun.position.copy(this.sunDir).multiplyScalar(dist);

    // --- 半球补光 ---
    const hemi = new THREE.HemisphereLight(cfg.hemi.sky, cfg.hemi.ground, cfg.hemi.intensity);
    hemi.position.set(0, 30, 0);
    this.scene.add(hemi);
    this.hemi = hemi;

    // --- 动态应急灯（点光源，带衰减，产生 Bloom 光斑与高光）---
    // 手机上点光数量过多会显著增加每像素光照开销，只保留前 4 盏
    const maxPracticals = quality && quality.anisotropy <= 4 ? 4 : cfg.practicals.length;
    for (const p of cfg.practicals.slice(0, maxPracticals)) {
      const light = new THREE.PointLight(p.color, p.intensity, p.distance, 2);
      light.position.fromArray(p.pos);
      light.castShadow = false; // 点光阴影成本高，阶段 1 关闭
      this.scene.add(light);
      this.practicalLights.push(light);
    }
    this.flags.dynamicLights = this.practicalLights.length > 0;

    // --- 雾：让远处天际线融入 HDRI，制造纵深 ---
    this.scene.fog = new THREE.Fog(CONFIG.scene.fogColor, CONFIG.scene.fogNear, CONFIG.scene.fogFar);
    this.scene.fog.color.setHex(CONFIG.scene.fogColor);
    // 背景 HDRI 也要能透出雾色，保持远景统一
  }

  /** 阴影相机跟随玩家，保持贴图精度 */
  updateShadowFocus(target) {
    if (!this.sun) return;
    const offset = this.sunDir.clone().multiplyScalar(42);
    this.sun.position.copy(target).add(offset);
    this.sun.target.position.copy(target);
    this.sun.target.updateMatrixWorld();
  }

  /** 让应急灯轻微呼吸（动态光源的可见证据） */
  update(time) {
    this.practicalLights.forEach((light, i) => {
      const base = CONFIG.lighting.practicals[i].intensity;
      light.intensity = base * (0.86 + 0.14 * Math.sin(time * 1.7 + i * 2.1));
    });
  }
}
