/**
 * ViewmodelPass.js — 第一人称武器视图模型专用渲染 Pass
 *
 * 为什么需要它（FPS 的核心细节，不能用"把枪塞进主场景"糊弄）：
 *   1. 枪在主场景里就会穿墙、被玩家碰撞体挤压、被 AO/SSAO 覆盖出脏边
 *   2. 关掉 depthTest 又会导致枪自身的零件互相穿模（弹匣穿枪身）
 *
 * 正确做法（本实现）：
 *   - 武器只存在于 weaponScene，用独立的 weaponCamera（更小 FOV、0.01 近裁剪）渲染
 *   - 在主场景渲染完成之后，清空深度缓冲（clearDepth），再画武器
 *   - 不交换 read/write buffer（needsSwap = false），武器直接叠加在主场景颜色上
 *   - 因为武器是 HDR 线性空间绘制，枪口火光能吃到后面的 Bloom，不会有"贴纸感"
 *
 * 结果：武器永远在最上层，自身零件之间的深度关系正确，且完全不受墙体遮挡。
 */
import * as THREE from 'three';
import { Pass } from 'three/addons/postprocessing/Pass.js';

export class ViewmodelPass extends Pass {
  constructor(quality) {
    super();
    this.needsSwap = false;
    this.clear = false;
    /** 由 Game 注入的 WeaponViewmodel 实例（含 scene / camera / visible） */
    this.model = null;
    // 手机上武器稍微"缩"一点，避免屏幕上占比过大
    this.fovScale = quality?.viewmodelFovScale ?? 1;
  }

  setSize(width, height) {
    const cam = this.model?.camera;
    if (!cam) return;
    cam.aspect = width / height;
    cam.updateProjectionMatrix();
  }

  /** 主渲染 → 清深度 → 画武器 */
  _draw(renderer, target) {
    const model = this.model;
    if (!model || !model.visible || !model.camera) return;
    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;

    renderer.autoClear = false; // 不要清掉主场景的颜色
    renderer.setRenderTarget(target);
    renderer.clearDepth(); // ← 关键：让武器无视场景深度
    renderer.render(model.scene, model.camera);

    renderer.autoClear = prevAutoClear;
    renderer.setRenderTarget(prevTarget);
  }

  render(renderer, writeBuffer, readBuffer) {
    // 不 swap：直接画进 readBuffer（= 主场景刚渲染完的那张）
    this._draw(renderer, this.renderToScreen ? null : readBuffer);
  }

  /** postfx 关闭时的兜底路径：直接叠到屏幕上 */
  renderStandalone(renderer) {
    this._draw(renderer, null);
  }
}

/** 便于调试：把武器相机的视锥画进主场景 */
export function makeWeaponCameraHelper(camera) {
  const helper = new THREE.CameraHelper(camera);
  helper.visible = false;
  return helper;
}
