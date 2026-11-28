/**
 * TracerPool.js — 弹道曳光线对象池
 *
 * 命中判定是瞬时（hitscan），但玩家需要「子弹飞出去」的视觉暗示。
 * 做法：预分配若干细长面片，命中时记录 A 端（枪口）/ B 端（命中点），
 * 每帧用矩阵直接构造成「沿弹道延展、正面朝相机」的 billboard，60ms 内淡出。
 *
 * 为什么不用 LineSegments：多数平台 lineWidth 只能为 1px，高分辨率下几乎看不见。
 *
 * ⚠️ 不能用 lookAt + rotateZ/rotateY 拼朝向 —— 那样面片会被转成侧对相机，
 * 屏幕上出现一大块白色方片（第一版就翻车在这里）。直接用矩阵基向量最稳：
 *   x 轴 = 垂直于弹道且垂直于视线（宽度方向）
 *   y 轴 = 弹道方向（长度方向）
 *   z 轴 = 面法线 = 指向相机
 */
import * as THREE from 'three';

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _view = new THREE.Vector3();
const _side = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _mat = new THREE.Matrix4();

export class TracerPool {
  constructor(scene, { size = 16, color = 0xffd9a0 } = {}) {
    this.scene = scene;
    this.size = size;
    this.items = [];
    this.cursor = 0;

    const geo = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < size; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: true,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 4;
      mesh.matrixAutoUpdate = false;
      this.scene.add(mesh);
      this.items.push({
        mesh,
        mat,
        from: new THREE.Vector3(),
        to: new THREE.Vector3(),
        life: 0,
        maxLife: 0.06,
        width: 0.02,
      });
    }
  }

  /**
   * 从 from 到 to 画一条曳光
   * @param {THREE.Vector3} from
   * @param {THREE.Vector3} to
   */
  spawn(from, to, opt = {}) {
    if (from.distanceToSquared(to) < 0.09) return null;
    const item = this.items[this.cursor];
    this.cursor = (this.cursor + 1) % this.size;

    item.from.copy(from);
    item.to.copy(to);
    item.width = opt.width ?? 0.02;
    item.life = opt.life ?? 0.06;
    item.maxLife = item.life;
    item.mesh.visible = true;
    item.mat.opacity = opt.opacity ?? 0.8;
    if (opt.color) item.mat.color.copy(opt.color);
    return item;
  }

  /** 每帧重算 billboard 矩阵 + 淡出 @param {THREE.Camera} camera */
  update(dt, camera) {
    for (const it of this.items) {
      if (!it.mesh.visible) continue;
      it.life -= dt;
      if (it.life <= 0) {
        it.mesh.visible = false;
        it.mat.opacity = 0;
        continue;
      }
      const t = it.life / it.maxLife;
      it.mat.opacity = 0.8 * t;
      // 末段收窄，视觉上像"烧完"
      const w = it.width * (0.35 + t * 0.65);

      _dir.subVectors(it.to, it.from);
      const len = _dir.length();
      if (len < 1e-4) {
        it.mesh.visible = false;
        continue;
      }
      _dir.divideScalar(len);
      _mid.addVectors(it.from, it.to).multiplyScalar(0.5);

      // 视线方向：相机 → 线段中点
      if (camera) camera.getWorldPosition(_view);
      else _view.set(0, 0, 0);
      _view.subVectors(_view, _mid).normalize();

      // x = 垂直于弹道且垂直于视线 → 面片宽度方向
      _side.crossVectors(_dir, _view);
      if (_side.lengthSq() < 1e-6) _side.set(1, 0, 0);
      _side.normalize();
      // z = 面法线（朝相机）
      _normal.crossVectors(_side, _dir).normalize();

      _mat.makeBasis(
        _side.clone().multiplyScalar(w),
        _dir.clone().multiplyScalar(len),
        _normal,
      );
      _mat.setPosition(_mid);
      it.mesh.matrix.copy(_mat);
      it.mesh.matrixWorldNeedsUpdate = true;
    }
  }

  get active() {
    return this.items.filter((i) => i.mesh.visible).length;
  }
}
