/**
 * DecalPool.js — 弹孔贴花对象池
 *
 * 为什么不用 DecalGeometry：
 *   DecalGeometry 每次命中都要对目标网格做一次裁剪 + 生成新几何体（编译期开销大），
 *   连续扫射时会产生大量一次性 geometry，导致明显的帧时间尖峰和内存增长。
 *   这里改为「预分配固定数量的贴片 Mesh，命中时就地更新位置与朝向」：
 *     - 零运行时分配（几何体和材质全程复用）
 *     - 贴片按命中表面的法线朝向摆放，并沿法线偏移 0.004 m 避免 z-fighting
 *     - 环形复用（最老的先被覆盖），上限可配，默认 32
 *
 * 是否贴合表面：贴片用命中点的世界法线构造朝向矩阵，法线方向即贴片 +Z，
 * 所以它一定躺在被击中的表面上，不会漂浮。
 */
import * as THREE from 'three';

const _m = new THREE.Matrix4();
const _xAxis = new THREE.Vector3(1, 0, 0);
const _yAxis = new THREE.Vector3(0, 1, 0);

export class DecalPool {
  constructor(scene, { size = 32, map = null, radius = 0.14 } = {}) {
    this.scene = scene;
    this.size = size;
    this.radius = radius;
    this.cursor = 0;
    this.count = 0; // 当前激活数量（不超过 size）

    const material = new THREE.MeshStandardMaterial({
      map,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      roughness: 0.92,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      side: THREE.DoubleSide,
    });
    material.alphaTest = 0.02;
    this.material = material;

    const geo = new THREE.PlaneGeometry(1, 1);
    this.meshes = [];
    this.free = [];
    // 预分配 —— 之后不再 new
    for (let i = 0; i < size; i++) {
      const m = new THREE.Mesh(geo, material);
      m.visible = false;
      m.matrixAutoUpdate = false;
      m.frustumCulled = true;
      m.renderOrder = 2;
      this.scene.add(m);
      this.meshes.push(m);
      this.free.push(m);
    }
    this.stats = { spawned: 0, recycled: 0 };
  }

  /**
   * 在世界坐标 point、沿表面法线 normal 贴一个弹孔。
   * @param {THREE.Vector3} point
   * @param {THREE.Vector3} normal
   * @param {number} scale 直径（米）
   */
  spawn(point, normal, scale = this.radius) {
    const mesh = this.free.pop() ?? this.meshes[this.cursor];
    if (!this.free.length && this.count >= this.size) this.stats.recycled += 1;
    this.cursor = (this.cursor + 1) % this.size;
    this.stats.spawned += 1;

    // 朝向：贴片 +Z 对齐表面法线，再随机滚转避免花纹重复。
    // ⚠️ 曾经用 compose(quaternion, scale) 直接拼，结果随机滚转让矩阵首元素变负、
    //    面片被当成反面剔除（从正面看什么也没有）。用 makeBasis 显式构造三个正交轴最稳。
    const n = normal.clone().normalize();
    // 任选一个与法线不平行的参考轴来构造切线
    const ref = Math.abs(n.y) > 0.9 ? _xAxis : _yAxis;
    const tangent = new THREE.Vector3().crossVectors(ref, n).normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();
    // 随机滚转：让切线绕法线旋转
    const roll = Math.random() * Math.PI * 2;
    const cos = Math.cos(roll);
    const sin = Math.sin(roll);
    const tx = tangent.clone().multiplyScalar(cos).addScaledVector(bitangent, sin);
    const ty = bitangent.clone().multiplyScalar(cos).addScaledVector(tangent, -sin);

    const p = point.clone().addScaledVector(n, 0.003); // 偏移 6mm→3mm 减少悬浮感（仍有 polygonOffset 防 z-fighting）
    _m.makeBasis(
      tx.multiplyScalar(scale),
      ty.multiplyScalar(scale),
      n,
    );
    _m.setPosition(p);
    mesh.matrix.copy(_m);
    mesh.matrixWorldNeedsUpdate = true;
    mesh.visible = true;
    this.count = Math.min(this.count + 1, this.size);
    return mesh;
  }

  /** 清空所有弹孔（换关 / 调试用） */
  clear() {
    for (const m of this.meshes) m.visible = false;
    this.free = this.meshes.slice();
    this.count = 0;
    this.cursor = 0;
  }
}
