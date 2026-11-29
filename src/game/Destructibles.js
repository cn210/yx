/**
 * Destructibles.js — 可破坏物（用户需求：用枪打碎物品，物理碎片）
 * 设计：少量专用可破坏箱（不碰关卡静态合并网格），各自带静态刚体与 HP。
 * 被打碎时：移除静态刚体+网格 → 生成 8 块 cannon-es 动态刚体碎片（真实弹跳/滚动），
 * 4 秒后自清理。命中判定复用 ShotSystem 的场景射线（刚体名 Destructible）。
 */
import * as THREE from 'three';

const SPOTS = [
  [3.2, -6.5, 0.4], [-3.6, -5.2, 1.2], [6.8, 3.4, 0.9], [-7.5, 4.6, 0.2], [1.8, 8.8, 1.5],
];

export class Destructibles {
  constructor(scene, physics, audio) {
    this.scene = scene;
    this.physics = physics;
    this.audio = audio;
    this.byBody = new Map();
    this.debris = []; // { mesh, body, life }
    const geo = new THREE.BoxGeometry(0.62, 0.62, 0.62);
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a6f4d, roughness: 0.8, metalness: 0.08 });
    this._fragGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    this._fragMat = new THREE.MeshStandardMaterial({ color: 0x77572f, roughness: 0.85 });
    for (const [x, z, rot] of SPOTS) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0.31, z);
      mesh.rotation.y = rot;
      mesh.castShadow = true; mesh.receiveShadow = true;
      this.scene.add(mesh);
      const body = this.physics.addStaticBox(new THREE.Box3().setFromObject(mesh), 'Destructible');
      if (body) this.byBody.set(body, { mesh, hp: 30, alive: true });
    }
  }

  /** @returns {boolean} 是否命中了可破坏物 */
  damage(result, dmg, dir) {
    const item = result.body ? this.byBody.get(result.body) : null;
    if (!item || !item.alive) return false;
    item.hp -= dmg;
    this.audio?.playImpact?.('wood', { volume: 0.5, pos: result.point });
    if (item.hp > 0) {
      item.mesh.position.y += 0.01; // 受击轻颤反馈
      return true;
    }
    item.alive = false;
    const p = item.mesh.position.clone();
    this.scene.remove(item.mesh);
    this.physics.removeBody(result.body);
    this.byBody.delete(result.body);
    // 碎片：动态刚体 + 弹道方向冲量
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(this._fragGeo, this._fragMat);
      m.castShadow = true;
      this.scene.add(m);
      const vel = [
        (dir?.x ?? 0) * (2 + Math.random() * 3) + (Math.random() - 0.5) * 2.4,
        2.2 + Math.random() * 2.4,
        (dir?.z ?? 0) * (2 + Math.random() * 3) + (Math.random() - 0.5) * 2.4,
      ];
      const body = this.physics.addDynamicBox({
        position: [p.x + (Math.random() - 0.5) * 0.4, p.y + Math.random() * 0.4, p.z + (Math.random() - 0.5) * 0.4],
        velocity: vel,
      });
      this.debris.push({ mesh: m, body, life: 4 });
    }
    this.audio?.play?.('wood_break', { volume: 0.9, pos: p, refDistance: 3, maxDistance: 45 });
    this.audio?.playImpact?.('wood', { volume: 0.5, pos: p });
    return true;
  }

  update(dt) {
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.life -= dt;
      d.mesh.position.copy(d.body.position);
      d.mesh.quaternion.copy(d.body.quaternion);
      if (d.life <= 0) {
        this.scene.remove(d.mesh);
        this.physics.removeBody(d.body);
        this.debris.splice(i, 1);
      }
    }
  }
}
