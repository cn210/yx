/**
 * Player.js — 第一人称控制器
 *
 * 支持两套输入，行为一致：
 *  - 桌面：PointerLockControls（鼠标锁定）+ WASD
 *  - 手机：TouchControls 写入 Input（虚拟摇杆 + 拖拽视角），不调用 Pointer Lock
 *
 * 物理：cannon-es 球体刚体（固定旋转），地面检测用向下射线；视角抖动 / 落地下沉 / 后坐力接口。
 */
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { CONFIG } from '../config/Config.js';
import { clamp, damp } from '../util/MathUtils.js';

const _euler = new THREE.Euler(0, 0, 0, 'YXZ');

export class Player {
  constructor(camera, canvas, physics, input, options = {}) {
    this.camera = camera;
    this.canvas = canvas;
    this.physics = physics;
    this.input = input;
    this.enabled = true;
    this.touchMode = options.touchMode ?? false;

    // 桌面：Pointer Lock 控制器（手机端不启用，避免 requestPointerLock 失败）
    this.controls = new PointerLockControls(camera, canvas);
    this.controls.pointerSpeed = CONFIG.camera.sensitivity;
    this.controls.minPolarAngle = Math.PI * 0.1;
    this.controls.maxPolarAngle = Math.PI * 0.9;
    if (this.touchMode) this.controls.disconnect();

    this.eyeHeight = CONFIG.camera.eyeHeight;
    this.pitch = 0;
    camera.rotation.set(0, 0, 0, 'YXZ');

    this.bobTime = 0;
    this.bobOffset = 0;
    this.landDip = 0;
    this.recoil = { pitch: 0, yaw: 0, kick: 0 };
    this.grounded = false;
    this._wasGrounded = true;
    /** 土狼时间：刚离地后的 120 ms 内仍允许起跳（跳跃手感的关键） */
    this._lastGroundedAt = -1e9;
    this._tmpVec = new THREE.Vector3();
    this._forward = new THREE.Vector3();

    this._createBody();
    this._bindLockEvents();
  }

  _createBody() {
    const p = CONFIG.player;
    const body = new CANNON.Body({
      mass: 78,
      shape: new CANNON.Sphere(p.radius),
      material: this.physics.playerMaterial,
      linearDamping: 0,
      fixedRotation: true,
      allowSleep: false,
    });
    body.position.set(0, p.radius + 0.02, 16);
    body.updateMassProperties();
    this.physics.world.addBody(body);
    this.body = body;
  }

  _bindLockEvents() {
    // 只做状态标记，DOM 显隐统一由 Game._setPaused 处理
    this._onLock = () => {};
    this._onUnlock = () => {};
    this.controls.addEventListener('lock', this._onLock);
    this.controls.addEventListener('unlock', this._onUnlock);
  }

  /** 桌面：锁定鼠标；手机：直接开始（无需锁定） */
  requestLock() {
    this.isGameplayStarted = true;
    if (this.touchMode) return;
    this.controls.lock();
  }

  /** 是否处于可操控状态 */
  get isLocked() {
    return this.touchMode ? this.isGameplayStarted === true : this.controls.isLocked;
  }

  get active() {
    return this.touchMode ? !!this.isGameplayStarted : this.controls.isLocked;
  }

  get position() {
    return this.body.position;
  }

  addRecoil(pitchKick, yawKick = 0) {
    this.recoil.pitch += pitchKick;
    this.recoil.yaw += yawKick;
    this.recoil.kick = 1;
  }

  /** 触屏视角：直接改相机朝向（与 PointerLock 的欧拉角约定一致） */
  applyLookDelta(dx, dy) {
    _euler.setFromQuaternion(this.camera.quaternion);
    _euler.y -= dx * 0.55;
    _euler.x -= dy * 0.55;
    const limit = Math.PI * 0.5 - 0.08;
    _euler.x = clamp(_euler.x, -limit, limit);
    this.camera.quaternion.setFromEuler(_euler);
  }

  update(dt) {
    if (!this.enabled) return;

    const p = CONFIG.player;
    const body = this.body;
    const input = this.input;
    const active = this.active;

    // 触屏视角
    if (this.touchMode) {
      const d = input.consumeLookDelta();
      if (d.x || d.y) this.applyLookDelta(d.x, d.y);
    }

    // --- 水平移动（相对相机朝向）---
    const axis = active ? input.moveAxis : { x: 0, z: 0 };
    const speed = input.sprinting ? p.sprintSpeed : p.walkSpeed;

    this._forward.set(0, 0, -1).applyQuaternion(this.camera.quaternion);
    this._forward.y = 0;
    this._forward.normalize();
    const rightX = -this._forward.z;
    const rightZ = this._forward.x;

    let desiredX = this._forward.x * axis.z + rightX * axis.x;
    let desiredZ = this._forward.z * axis.z + rightZ * axis.x;
    const mag = Math.hypot(desiredX, desiredZ);
    if (mag > 1) {
      desiredX /= mag;
      desiredZ /= mag;
    }
    desiredX *= speed;
    desiredZ *= speed;

    const accel = this.grounded ? p.accel : p.accel * 0.25;
    const t = 1 - Math.exp(-accel * dt * 0.11);
    body.velocity.x += (desiredX - body.velocity.x) * t;
    body.velocity.z += (desiredZ - body.velocity.z) * t;

    if (axis.x === 0 && axis.z === 0 && this.grounded) {
      const f = Math.exp(-p.friction * dt);
      body.velocity.x *= f;
      body.velocity.z *= f;
    }

    // --- 跳跃（带 120 ms 土狼时间 + 150 ms 输入缓冲）---
    // 为什么不是 `if (active && this.grounded && consumePressed)`：
    // ① 短路求值会让"腾空时按下的跳"留到落地才生效（旧 bug）
    // ② 只认"这一帧刚好在地面"会让落地前一瞬间的按键丢失，手感发木
    const wantJump = active && input.consumePressed('Space');
    // 土狼时间用「帧」而不是毫秒：低帧率下 120 ms 可能连一帧都不到，
    // 那样等于没有；这里让"刚离地"的这个判定至少覆盖最近 8 帧。
    this._framesSinceGrounded = this.grounded ? 0 : (this._framesSinceGrounded ?? 99) + 1;
    const canJump = this.grounded
      || (this._framesSinceGrounded <= 8 && Math.abs(body.velocity.y) < 2.5);
    if (wantJump && canJump) {
      body.velocity.y = p.jumpVelocity;
      this.grounded = false;
      this._lastGroundedAt = -1e9;
    }

    // --- 矮台阶自动踏步 ---
    // 球形刚体撞上 0.22m 平台边/矮箱边时，接触法线偏水平，会被当成墙挡住
    // （这就是"台阶这么矮却卡住"的原因）。做法：脚下前方探一根向下射线，
    // 若前方地面比脚底高出 0.04~stepHeight，就把刚体抬到那个高度——效果等同走上台阶。
    // 高于 stepHeight 的仍是墙，不会爬墙。
    if (active && this.grounded && (axis.x !== 0 || axis.z !== 0)) {
      const mvx = body.velocity.x, mvz = body.velocity.z;
      const ml = Math.hypot(mvx, mvz);
      if (ml > 0.4) {
        const dx = mvx / ml, dz = mvz / ml;
        const footY = body.position.y - p.radius;
        const aheadX = body.position.x + dx * p.stepForward;
        const aheadZ = body.position.z + dz * p.stepForward;
        const hitY = this.physics.raycastDownHit(
          new THREE.Vector3(aheadX, footY + p.stepHeight + 0.25, aheadZ),
          p.stepHeight + 0.5,
        );
        if (hitY !== null) {
          const rise = hitY - footY;
          if (rise > 0.04 && rise <= p.stepHeight) {
            body.position.y = hitY + p.radius + 0.02;
            if (body.velocity.y < 0) body.velocity.y = 0;
          }
        }
      }
    }

    // --- 地面检测 ---
    this.grounded = this.physics.raycastDown(
      new THREE.Vector3(body.position.x, body.position.y, body.position.z),
      p.radius + 0.18,
    );

    if (this.grounded && !this._wasGrounded) {
      this.landDip = clamp(Math.abs(body.velocity.y) * 0.01, 0, 0.14);
    }
    if (this.grounded) this._lastGroundedAt = performance.now();
    this._wasGrounded = this.grounded;

    if (body.position.y < -8) this.respawn();
  }

  /** 物理步进之后调用，避免相机抖动 */
  updateCamera(dt) {
    const body = this.body;
    const cam = this.camera;

    const hSpeed = Math.hypot(body.velocity.x, body.velocity.z);
    const moving = hSpeed > 0.6 && this.grounded;
    if (moving) this.bobTime += dt * CONFIG.camera.bob.frequency * (hSpeed / 4.6);
    const amp = CONFIG.camera.bob.amplitude * clamp(hSpeed / 6, 0, 1.2);
    this.bobOffset = damp(this.bobOffset, moving ? Math.sin(this.bobTime) * amp : 0, 12, dt);
    this.landDip = damp(this.landDip, 0, 7, dt);

    // 回复速度 9 → 14：连射时后坐不会持续堆叠到"抬头看天"
    this.recoil.pitch = damp(this.recoil.pitch, 0, 14, dt);
    this.recoil.yaw = damp(this.recoil.yaw, 0, 14, dt);
    this.recoil.kick = damp(this.recoil.kick, 0, 12, dt);

    cam.position.set(
      body.position.x,
      body.position.y + this.eyeHeight - CONFIG.player.radius + this.bobOffset - this.landDip,
      body.position.z,
    );

    cam.rotation.z = damp(cam.rotation.z, moving ? Math.cos(this.bobTime * 0.5) * 0.006 : 0, 9, dt);

    if (Math.abs(this.recoil.pitch) > 1e-4 || Math.abs(this.recoil.yaw) > 1e-4) {
      _euler.setFromQuaternion(cam.quaternion);
      // 只施加 78% 的相机后坐（剩下的 22% 读作"武器在跳"），并且限制单帧增量
      _euler.x = clamp(_euler.x + this.recoil.pitch * 0.78, -1.4, 1.4);
      _euler.y += this.recoil.yaw * 0.78;
      cam.quaternion.setFromEuler(_euler);
    }
  }

  respawn() {
    this.body.position.set(0, 1.2, 16);
    this.body.velocity.setZero();
  }
}
