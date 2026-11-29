/**
 * MonsterModel.js — 新怪物「熔核撕裂者 Ravager」程序化建模（three.js 版）
 * 与 Godot 探针里的程序化怪物同一设计（紫灰甲壳/脊刺/方颅双角/发光眼/獠牙/
 * 三爪长臂/反关节腿/分节锥尾/腹部熔核），零外部素材，全部基础几何拼装。
 * 返回 { group, parts }，parts 供 EnemySystem 做程序化动画（摆臂/摆尾/熔核脉冲）。
 */
import * as THREE from 'three';

function mat(color, { emissive = 0, rough = 0.55, metal = 0.35 } = {}) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  if (emissive > 0) { m.emissive = new THREE.Color(color); m.emissiveIntensity = emissive; }
  return m;
}

export function buildMonster() {
  const g = new THREE.Group();
  const hide = mat(0x3b2950);
  const bone = mat(0xbfb89e);
  const glow = mat(0xff4012, { emissive: 3.0 });
  const coreMat = mat(0xff5a26, { emissive: 1.6 });
  const dark = mat(0x141216);
  const sphere = new THREE.SphereGeometry(1, 20, 14);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
  const cone = new THREE.ConeGeometry(0.5, 1, 8);
  const parts = { glowMats: [glow, coreMat] };
  const add = (mesh, parent, pos, scl, rot = [0, 0, 0], material) => {
    const m = new THREE.Mesh(mesh, material);
    m.position.set(...pos); m.scale.set(...scl); m.rotation.set(...rot);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  // 躯干 + 熔核
  add(sphere, g, [0, 1.55, 0], [0.95, 1.15, 0.72], [0, 0, 0], hide);
  parts.core = add(sphere, g, [0, 1.12, 0.3], [0.62, 0.68, 0.4], [0, 0, 0], coreMat);
  // 脊刺
  for (let i = 0; i < 5; i++) add(cone, g, [0, 2.5 - i * 0.27, -0.4 + i * 0.09], [0.3, 0.5 - i * 0.05, 0.3], [-0.35, 0, 0], bone);
  // 头 + 角 + 眼 + 獠牙
  parts.head = new THREE.Group(); parts.head.position.set(0, 2.85, 0.28); g.add(parts.head);
  add(box, parts.head, [0, 0, 0], [0.62, 0.5, 0.66], [0, 0, 0], hide);
  add(cyl, parts.head, [-0.42, 0.38, -0.1], [0.16, 0.6, 0.16], [0, 0, 0.65], bone);
  add(cyl, parts.head, [0.42, 0.38, -0.1], [0.16, 0.6, 0.16], [0, 0, -0.65], bone);
  add(sphere, parts.head, [-0.16, 0.05, 0.34], [0.075, 0.075, 0.075], [0, 0, 0], glow);
  add(sphere, parts.head, [0.16, 0.05, 0.34], [0.075, 0.075, 0.075], [0, 0, 0], glow);
  add(box, parts.head, [0, -0.3, 0.12], [0.44, 0.13, 0.4], [0, 0, 0], dark);
  for (let i = 0; i < 4; i++) add(cone, parts.head, [-0.15 + i * 0.1, -0.42, 0.26], [0.09, 0.18, 0.09], [Math.PI, 0, 0], bone);
  // 手臂（肩部枢轴，便于摆动）
  parts.arms = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.8, 2.25, 0);
    arm.rotation.z = side * 0.35;
    g.add(arm);
    add(cyl, arm, [0, -0.5, 0], [0.26, 1.0, 0.26], [0, 0, 0], hide);
    add(cyl, arm, [side * 0.12, -1.25, 0.06], [0.2, 0.8, 0.2], [0, 0, side * -0.2], hide);
    for (let c = 0; c < 3; c++) add(cone, arm, [side * 0.16 + (c - 1) * 0.11, -1.85, 0.1], [0.09, 0.34, 0.09], [Math.PI + 0.4, 0, 0], bone);
    parts.arms.push(arm);
  }
  // 反关节腿
  for (const side of [-1, 1]) {
    add(cyl, g, [side * 0.42, 0.82, 0], [0.3, 0.85, 0.3], [0, 0, side * -0.16], hide);
    add(cyl, g, [side * 0.56, 0.28, 0.14], [0.2, 0.62, 0.2], [-0.3, 0, 0], dark);
  }
  // 分节锥尾
  parts.tail = [];
  for (let i = 0; i < 4; i++) {
    const seg = add(cyl, g, [0, 1.12 - i * 0.19, -0.72 - i * 0.4], [0.26 - i * 0.04, 0.48, 0.26 - i * 0.04], [1.25 - i * 0.14, 0, 0], hide);
    parts.tail.push(seg);
  }
  add(cone, g, [0, 0.5, -2.55], [0.18, 0.45, 0.18], [2.0, 0, 0], glow);
  g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
  return { group: g, parts };
}
