/**
 * ParticlePool.js — 火花 / 粉尘粒子对象池（GPU 友好的单 Points 系统）
 *
 * 做法：一次分配固定容量（默认 256）的 BufferGeometry，
 * 每个粒子只是 attributes 里的一行数据；发射时写入数据、死亡时把 size 归零。
 * 全程没有 new 对象、没有 add/remove scene，所以连续扫射也不会有 GC 抖动。
 *
 * 粒子行为：初速 + 重力 + 阻力 + 生命期淡出，CPU 端积分（粒子数很少，成本可忽略）。
 */
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aLife;   // 0..1 剩余生命（用于淡出）
  attribute vec3 aColor;
  attribute vec3 aVel;
  uniform float uPixelRatio;
  varying float vLife;
  varying vec3 vColor;
  void main() {
    vLife = aLife;
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (300.0 / max(-mv.z, 0.001));
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uAdditive;
  varying float vLife;
  varying vec3 vColor;
  void main() {
    if (vLife <= 0.0) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * vLife;
    if (a < 0.01) discard;
    vec3 rgb = uAdditive > 0.5 ? vColor * (0.6 + vLife * 0.9) : vColor;
    gl_FragColor = vec4(rgb, a);
  }
`;

export class ParticlePool {
  constructor(scene, { capacity = 256, map, additive = true, gravity = -9.8 } = {}) {
    this.scene = scene;
    this.capacity = capacity;
    this.gravity = gravity;
    this.cursor = 0;
    this.alive = 0;

    this.pos = new Float32Array(capacity * 3);
    this.vel = new Float32Array(capacity * 3);
    this.col = new Float32Array(capacity * 3);
    this.size = new Float32Array(capacity);
    this.life = new Float32Array(capacity); // 剩余时间（秒）
    this.maxLife = new Float32Array(capacity);
    this.size0 = new Float32Array(capacity);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aVel', new THREE.BufferAttribute(this.vel, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aLife', new THREE.BufferAttribute(this.life, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: map },
        uAdditive: { value: additive ? 1 : 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    this.geo = geo;
    this.mat = mat;
    scene.add(this.points);
  }

  setPixelRatio(pr) {
    this.mat.uniforms.uPixelRatio.value = Math.min(pr, 2);
  }

  /**
   * 发射一簇粒子
   * @param {THREE.Vector3} origin
   * @param {THREE.Vector3} normal 表面法线（粒子朝法线半球喷）
   * @param {object} opt
   */
  burst(origin, normal, opt = {}) {
    const count = opt.count ?? 10;
    const speed = opt.speed ?? 3.2;
    const spread = opt.spread ?? 0.85;
    const size = opt.size ?? 0.06;
    const life = opt.life ?? 0.42;
    const color = opt.color ?? new THREE.Color(1.0, 0.72, 0.32);

    for (let i = 0; i < count; i++) {
      const idx = this.cursor;
      this.cursor = (this.cursor + 1) % this.capacity;

      const i3 = idx * 3;
      this.pos[i3] = origin.x;
      this.pos[i3 + 1] = origin.y;
      this.pos[i3 + 2] = origin.z;

      // 以法线为中心做锥形散射
      const rx = (Math.random() - 0.5) * 2 * spread;
      const ry = (Math.random() - 0.5) * 2 * spread;
      const rz = (Math.random() - 0.5) * 2 * spread;
      const vx = normal.x + rx;
      const vy = normal.y + ry;
      const vz = normal.z + rz;
      const len = Math.hypot(vx, vy, vz) || 1;
      const sp = speed * (0.45 + Math.random() * 0.9);
      this.vel[i3] = (vx / len) * sp;
      this.vel[i3 + 1] = (vy / len) * sp;
      this.vel[i3 + 2] = (vz / len) * sp;

      const c = color;
      const jitter = 0.75 + Math.random() * 0.5;
      this.col[i3] = c.r * jitter;
      this.col[i3 + 1] = c.g * jitter;
      this.col[i3 + 2] = c.b * jitter;

      this.size0[idx] = size * (0.5 + Math.random());
      this.size[idx] = this.size0[idx];
      const l = life * (0.6 + Math.random() * 0.8);
      this.life[idx] = l;
      this.maxLife[idx] = l;
    }
    this._dirty = true;
  }

  update(dt) {
    let alive = 0;
    const g = this.gravity;
    for (let i = 0; i < this.capacity; i++) {
      const l = this.life[i];
      if (l <= 0) continue;
      alive += 1;
      const i3 = i * 3;
      const nl = l - dt;
      this.life[i] = nl > 0 ? nl : 0;
      if (nl <= 0) {
        this.size[i] = 0;
        continue;
      }
      // 积分
      this.vel[i3 + 1] += g * dt;
      const drag = Math.exp(-2.4 * dt);
      this.vel[i3] *= drag;
      this.vel[i3 + 1] *= drag;
      this.vel[i3 + 2] *= drag;
      this.pos[i3] += this.vel[i3] * dt;
      this.pos[i3 + 1] += this.vel[i3 + 1] * dt;
      this.pos[i3 + 2] += this.vel[i3 + 2] * dt;
      // 生命归一化（shader 里用于淡出 + 缩小）
      const t = this.life[i] / this.maxLife[i];
      this.size[i] = this.size0[i] * (0.25 + t * 0.75);
    }
    this.alive = alive;
    // 只有活着或刚死（需要把 life=0 写回 GPU）时才上传
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aVel.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aLife.needsUpdate = true;
  }
}
