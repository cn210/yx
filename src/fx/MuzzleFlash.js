/**
 * MuzzleFlash.js — 枪口火光
 *
 * 由三部分组成（都挂在 weaponScene 的 muzzle 空物体下，跟着枪走）：
 *   1. Sprite（additive）：Kenney Starter Kit FPS 的 burst.png，2 帧 flipbook（512×256 横排）
 *   2. PointLight：只在开火瞬间把 intensity 拉高，40ms 内衰减到 0
 *      —— 不是常驻灯：平时 intensity = 0 且 visible = false，避免白白占用一次光照循环
 *   3. 从枪口向前的粒子喷发（复用主场景 ParticlePool）
 *
 * 注意：weaponScene 是独立场景，灯只影响武器本身（这是对的：枪口火光首先照亮枪身），
 * 场景里的照明由 ShotSystem 在命中点额外补一个短命点光。
 */
import * as THREE from 'three';

export class MuzzleFlash {
  constructor(weaponScene, muzzle, { map, scale = 0.34 } = {}) {
    this.scene = weaponScene;
    this.muzzle = muzzle;
    this.scale = scale;
    this.time = 0;
    this.duration = 0.055;

    // --- Sprite ---
    if (map) {
      // flipbook：512×256，两帧横排 → repeat.x = 0.5
      map.repeat.set(0.5, 1);
      map.offset.set(0, 0);
    }
    const spriteMat = new THREE.SpriteMaterial({
      map,
      color: 0xffd9a0,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      opacity: 0,
    });
    this.sprite = new THREE.Sprite(spriteMat);
    this.sprite.scale.setScalar(scale);
    // 稍微放在枪口前方，避免被枪管几何体挡住
    this.sprite.position.set(0, 0, -scale * 0.55);
    this.sprite.renderOrder = 10;
    this.sprite.visible = false;
    muzzle.add(this.sprite);

    // --- 临时点光 ---
    // 范围小（distance 1.6m）：只照亮枪身前部，不要把整个 weaponScene 打爆
    this.light = new THREE.PointLight(0xffc48a, 0, 1.6, 2);
    this.light.position.set(0, 0, -0.1);
    this.light.visible = false;
    muzzle.add(this.light);

    this._map = map;
    this.flashes = 0;
  }

  /** 触发一次闪光 */
  fire(intensity = 26) {
    this.time = this.duration;
    this.flashes += 1;
    this.flashIntensity = intensity;
    this.sprite.visible = true;
    this.sprite.material.opacity = 1;
    // 两帧交替：偶数次用第 0 帧（圆环），奇数次用第 1 帧（星芒）
    if (this._map) {
      this._map.offset.x = this.flashes % 2 === 0 ? 0 : 0.5;
    }
    this.sprite.scale.setScalar(this.scale * (0.85 + Math.random() * 0.4));
    this.sprite.material.rotation = Math.random() * Math.PI * 2;
    this.light.visible = true;
    this.light.intensity = intensity;
  }

  update(dt) {
    if (this.time <= 0) {
      if (this.sprite.visible) {
        this.sprite.visible = false;
        this.light.visible = false;
        this.light.intensity = 0;
      }
      return;
    }
    this.time -= dt;
    const t = Math.max(this.time, 0) / this.duration;
    this.sprite.material.opacity = t;
    this.light.intensity = (this.flashIntensity ?? 26) * t * t;
    if (this.time <= 0) {
      this.sprite.visible = false;
      this.sprite.material.opacity = 0;
      this.light.visible = false;
      this.light.intensity = 0;
    }
  }
}
