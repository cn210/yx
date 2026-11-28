/**
 * PostFX.js — 后期处理管线（EffectComposer）
 *
 * 顺序：
 *   1. RenderPass              场景主渲染（HDR，HalfFloat 目标）
 *   2. GTAOPass / SSAOPass     环境光遮蔽（Ambient Occlusion）
 *   3. UnrealBloomPass         辉光（只对高光溢出）
 *   4. GradePass               暗角 Vignette + 颗粒 + 色差 + 轻微调色
 *   5. OutputPass              ACESFilmic 色调映射 + sRGB 输出
 *
 * 注意：色调映射放在 OutputPass 而不是直接由 renderer 输出，
 * 这样 Bloom 是在 HDR 线性空间里做溢出判断，光晕更干净。
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ViewmodelPass } from './ViewmodelPass.js';
import { CONFIG } from '../config/Config.js';

/** 自定义调色 Pass：暗角 + 颗粒 + 色差 */
const GradeShader = {
  name: 'GradeShader',
  uniforms: {
    tDiffuse: { value: null },
    resolution: { value: new THREE.Vector2(1, 1) },
    time: { value: 0 },
    vignette: { value: CONFIG.postfx.grade.vignette },
    grain: { value: CONFIG.postfx.grade.grain },
    chromatic: { value: CONFIG.postfx.grade.chromatic },
    saturation: { value: CONFIG.postfx.grade.saturation },
    contrast: { value: CONFIG.postfx.grade.contrast },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 resolution;
    uniform float time;
    uniform float vignette;
    uniform float grain;
    uniform float chromatic;
    uniform float saturation;
    uniform float contrast;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float dist = length(centered);

      // --- 色差（边缘轻微 RGB 分离，提升“镜头感”）---
      vec2 offset = centered * chromatic * (0.4 + dist * 2.0);
      vec3 color;
      color.r = texture2D(tDiffuse, uv + offset).r;
      color.g = texture2D(tDiffuse, uv).g;
      color.b = texture2D(tDiffuse, uv - offset).b;

      // --- 对比度 & 饱和度 ---
      color = (color - 0.5) * contrast + 0.5;
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(vec3(luma), color, saturation);

      // --- 暗角 ---
      float vig = smoothstep(0.92, 0.18, dist * vignette * 1.35);
      color *= mix(0.62, 1.0, vig);

      // --- 胶片颗粒 ---
      float n = hash(uv * resolution.xy + fract(time) * 91.7) - 0.5;
      color += n * grain;

      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

export class PostFX {
  constructor(renderer, scene, camera, quality) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.quality = quality;
    this.composer = null;
    this.bloomPass = null;
    this.aoPass = null;
    this.gradePass = null;
    this.outputPass = null;
    this.enabled = CONFIG.postfx.enabled;
    this.viewmodelPass = null;
    // 手机上把 Bloom/AO 的渲染目标降分辨率（视觉差异很小，但省一大截带宽）
    this.effectScale = quality.effectScale ?? 1;

    this._build();
  }

  _build() {
    const { renderer, scene, camera } = this;
    const size = renderer.getSize(new THREE.Vector2());
    const pr = renderer.getPixelRatio();

    const target = new THREE.WebGLRenderTarget(size.x * pr, size.y * pr, {
      type: THREE.HalfFloatType,
      samples: this.quality.composerSamples ?? 4, // WebGL2 MSAA（档位决定：超清/高清 4，均衡 2，流畅 0）——消除锯齿闪烁
    });
    this.composer = new EffectComposer(renderer, target);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(size.x, size.y);

    // 1) 主渲染
    this.composer.addPass(new RenderPass(scene, camera));


    // 2) 环境光遮蔽
    const aoCfg = this.quality.ao ?? CONFIG.postfx.ao;
    if (aoCfg.enabled) {
      if (aoCfg.type === 'SSAO') {
        const ssao = new SSAOPass(scene, camera, size.x * this.effectScale, size.y * this.effectScale, 16);
        // SSAOPass 的 AO 结果直接乘进 readBuffer（原地修改）。这里用默认输出模式。
        ssao.kernelRadius = 9;
        ssao.minDistance = 0.0015;
        ssao.maxDistance = 0.11;
        this.aoPass = ssao;
      } else {
        const gtao = new GTAOPass(scene, camera, size.x * this.effectScale, size.y * this.effectScale);
        gtao.output = GTAOPass.OUTPUT.Default;
        gtao.blendIntensity = CONFIG.postfx.ao.blendIntensity;
        const aoParams = gtao.gtaoMaterial.uniforms;
        aoParams.radius.value = CONFIG.postfx.ao.radius;
        aoParams.scale.value = CONFIG.postfx.ao.scale;
        aoParams.thickness.value = CONFIG.postfx.ao.thickness;
        aoParams.distanceExponent.value = 1.2;
        aoParams.distanceFallOff.value = 1.0;
        this.aoPass = gtao;
      }
      this.composer.addPass(this.aoPass);
    }

    // 2.5) 武器视图模型（阶段 2）
    // 放在 AO 之后：武器的像素不参与场景 AO，不会被环境光遮蔽糊出脏边。
    // 放在 Bloom 之前：枪口火光（阶段 3）是 HDR 高亮，能吃到真实的辉光。
    this.viewmodelPass = new ViewmodelPass(this.quality);
    this.composer.addPass(this.viewmodelPass);

    // 3) Bloom
    const bloomCfg = this.quality.bloom ?? CONFIG.postfx.bloom;
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(size.x * this.effectScale, size.y * this.effectScale),
      bloomCfg.strength,
      bloomCfg.radius,
      bloomCfg.threshold,
    );
    this.composer.addPass(this.bloomPass);

    // 4) 调色 / 暗角
    this.gradePass = new ShaderPass(GradeShader);
    this.gradePass.uniforms.resolution.value.set(size.x, size.y);
    this.composer.addPass(this.gradePass);

    // 5) 色调映射 + 色彩空间输出（ACESFilmic）
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
  }

  setSize(width, height) {
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(width, height);
    this.gradePass.uniforms.resolution.value.set(width, height);
    if (this.aoPass?.setSize) {
      this.aoPass.setSize(width * this.effectScale, height * this.effectScale);
    }
    if (this.bloomPass?.setSize) {
      this.bloomPass.setSize(width * this.effectScale, height * this.effectScale);
    }
    this.viewmodelPass?.setSize(width, height);
  }

  /** 由 Game 注入武器视图模型（在 PostFX 构建完成之后） */
  setViewmodel(model) {
    if (!this.viewmodelPass) return;
    this.viewmodelPass.model = model;
    // 相机在 Renderer 里创建，这里补一次投影（FOV / aspect 由质量档 + 窗口决定）
    if (model?.camera) {
      const size = this.renderer.getSize(new THREE.Vector2());
      model.camera.aspect = size.x / size.y;
      model.camera.updateProjectionMatrix();
    }
  }

  setExposure(v) {
    this.renderer.toneMappingExposure = v;
  }

  setBloom({ strength, radius, threshold }) {
    if (!this.bloomPass) return;
    if (strength !== undefined) this.bloomPass.strength = strength;
    if (radius !== undefined) this.bloomPass.radius = radius;
    if (threshold !== undefined) this.bloomPass.threshold = threshold;
  }

  toggleAO(on) {
    if (this.aoPass) this.aoPass.enabled = on;
  }

  render(elapsed) {
    if (!this.enabled) {
      this.renderer.render(this.scene, this.camera);
      this.viewmodelPass?.renderStandalone(this.renderer);
      return;
    }
    this.gradePass.uniforms.time.value = elapsed;
    this.composer.render();
  }
}
