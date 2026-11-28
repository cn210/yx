/**
 * Player.js — 第一人称控制器（阶段 1：视角 + 移动 + 碰撞 + 视角抖动）
 *
 *  - PointerLockControls：鼠标锁定环视
 *  - cannon-es：球体动态刚体 + 静态碰撞盒（墙/平台/箱子），提供真实重力与滑动碰撞
 *  - 视角抖动：行走时轻微 bob，落地时下沉，为后续后坐力预留 recoil 接口
 */
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { CONFIG } from '../config/Config.js';
import { clamp, damp } from '../util/MathUtils.js';

export class Player {
  constructor(camera, canvas, physics, input) {
    this.camera = camera;
    this.canvas = canvas;
    this.physics = physics; // PhysicsWorld 实例
    this.input = input;
    this.enabled = true;

    this.controls = new PointerLockControls(camera, canvas);
    this.controls.pointerSpeed = CONFIG.camera.sensitivity;
    this.controls.minPolarAngle = Math.PI * 0.12;
    this.controls.maxPolarAngle = Math.PI * 0.88;

    this.eyeHeight = CONFIG.camera.eyeHeight;
    // 初始朝向：面向场景中心（-Z 方向）
    camera.rotation.set(0, 0, 0, 'YXZ');
    this.bobTime = 0;
    this.bobOffset = 0;
    this.landDip = 0;
    this.recoil = { pitch: 0, yaw: 0, kick: 0 }; // 阶段 3 射击后坐力用
    this.velocityInput = new THREE.Vector2(0, 0);
    this.grounded = false;
    this._tmpVec = new THREE.Vector3();
    this._wasGrounded = true;
    this.stepDistance = 0;

    this._createBody();
    this._bindLockEvents();
  }

  _createBody() {
    const p = CONFIG.player;
    const shape = new CANNON.Sphere(p.radius);
    const body = new CANNON.Body({
      mass: 78,
      shape,
      material: this.physics.playerMaterial,
      linearDamping: 0.0,
      fixedRotation: true,
      allowSleep: false,
    });
    body.position.set(0, p.radius + 0.02, 16);
    body.updateMassProperties();
    this.physics.world.addBody(body);
    this.body = body;

    // 防止穿透：限制最大速度
    this.maxSpeed = p.sprintSpeed * 1.15;
  }

  _bindLockEvents() {
    this._onLock = () => {
      document.getElementById('menu')?.classList.add('hidden');
      document.getElementById('crosshair')?.classList.remove('hidden');
    };
    this._onUnlock = () => {
      if (this.isGameplayStarted) {
        document.getElementById('menu')?.classList.remove('hidden');
        document.getElementById('crosshair')?.classList.add('hidden');
      }
    };
    this.controls.addEventListener('lock', this._onLock);
    this.controls.addEventListener('unlock', this._onUnlock);
  }

  get isLocked() {
    return this.controls.isLocked;
  }

  get position() {
    return this.body.position;
  }

  requestLock() {
    this.isGameplayStarted = true;
    this.controls.lock();
  }

  /** 阶段 3 预留：开火后坐力 */
  addRecoil(pitchKick, yawKick = 0) {
    this.recoil.pitch += pitchKick;
    this.recoil.yaw += yawKick;
    this.recoil.kick = 1;
  }

  update(dt) {
    if (!this.enabled) return;

    const p = CONFIG.player;
    const body = this.body;
    const input = this.input;

    // --- 移动方向（水平，基于相机朝向）---
    const axis = input.moveAxis;
    const speed = input.sprinting ? p.sprintSpeed : p.walkSpeed;

    const forward = this._tmpVec.set(0, 0, -1).applyQuaternion(this.camera.quaternion);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3(forward.z, 0, -forward.x); // 右向量（水平）

    const desired = new THREE.Vector3()
      .addScaledVector(forward, axis.z)
      .addScaledVector(right, axis.x);
    if (desired.lengthSq() > 0) desired.normalize().multiplyScalar(speed);

    // --- 加速/减速（地面响应强，空中较弱）---
    const accel = this.grounded ? p.accel : p.accel * 0.22;
    const vx = body.velocity.x;
    const vz = body.velocity.z;
    const targetX = desired.x;
    const targetZ = desired.z;
    const rate = 1 - Math.exp(-accel * dt * 0.12);
    body.velocity.x = vx + (targetX - vx) * rate;
    body.velocity.z = vz + (targetZ - vz) * rate;

    // 没有输入时更强的摩擦，防止“滑冰”
    if (desired.lengthSq() === 0 && this.grounded) {
      const f = Math.exp(-p.friction * dt);
      body.velocity.x *= f;
      body.velocity.z *= f;
    }

    // --- 跳跃 ---
    if (this.grounded && input.consumePressed('Space')) {
      body.velocity.y = p.jumpVelocity;
      this.grounded = false;
    }

    // --- 地面检测（向下短射线）---
    this.grounded = this.physics.raycastDown(
      new THREE.Vector3(body.position.x, body.position.y, body.position.z),
      p.radius + 0.18,
    );

    // --- 落地反馈 ---
    if (this.grounded && !this._wasGrounded) {
      this.landDip = clamp(Math.abs(body.velocity.y) * 0.01, 0, 0.14);
    }
    this._wasGrounded = this.grounded;

    if (body.position.y < -8) this.respawn();
  }

  /** 相机跟随（在物理步进之后调用，避免抖动） */
  updateCamera(dt) {
    const body = this.body;
    const cam = this.camera;

    // 行走 bob
    const horizontalSpeed = Math.hypot(body.velocity.x, body.velocity.z);
    const moving = horizontalSpeed > 0.6 && this.grounded;
    if (moving) this.bobTime += dt * CONFIG.camera.bob.frequency * (horizontalSpeed / 4.6);
    const bobAmp = CONFIG.camera.bob.amplitude * clamp(horizontalSpeed / 6, 0, 1.2);
    const bobTarget = moving ? Math.sin(this.bobTime) * bobAmp : 0;
    this.bobOffset = damp(this.bobOffset, bobTarget, 12, dt);

    // 落地下沉
    this.landDip = damp(this.landDip, 0, 7, dt);

    // 后坐力回复（阶段 3 使用）
    this.recoil.pitch = damp(this.recoil.pitch, 0, 9, dt);
    this.recoil.yaw = damp(this.recoil.yaw, 0, 9, dt);
    this.recoil.kick = damp(this.recoil.kick, 0, 12, dt);

    cam.position.set(
      body.position.x,
      body.position.y + this.eyeHeight - CONFIG.player.radius + this.bobOffset - this.landDip,
      body.position.z,
    );

    // 侧向摇摆（走路时镜头轻微横摆）
    const swayX = moving ? Math.cos(this.bobTime * 0.5) * 0.006 : 0;
    cam.rotation.z = damp(cam.rotation.z, swayX, 9, dt);

    if (this.recoil.pitch !== 0 || this.recoil.yaw !== 0) {
      const e = new THREE.Euler().setFromQuaternion(cam.quaternion, 'YXZ');
      e.x = clamp(e.x + this.recoil.pitch, -1.4, 1.4);
      e.y += this.recoil.yaw;
      cam.quaternion.setFromEuler(e);
    }
  }

  respawn() {
    this.body.position.set(0, 1.2, 16);
    this.body.velocity.setZero();
  }
}
