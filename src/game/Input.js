/**
 * Input.js — 输入状态（键盘/鼠标 + 虚拟摇杆/触屏共用一套接口）
 *
 * 设计：所有"意图"统一收敛到这里，
 *  - 桌面：WASD + 鼠标（PointerLock）
 *  - 手机：左侧虚拟摇杆（移动）+ 右侧拖拽（视角）+ 右下按钮（跳跃/冲刺/开火）
 * 上层（Player / WeaponSystem）只读 intent，不关心输入来源。
 */

export class Input {
  constructor(domElement = window) {
    this.keys = new Set();
    this.justPressed = new Set();
    this.mouse = { dx: 0, dy: 0, left: false, right: false };

    // --- 虚拟输入（触屏写入）---
    this.virtual = {
      moveX: 0,
      moveZ: 0,
      lookX: 0,
      lookY: 0,
      sprint: false,
      fire: false,
      jump: false,
    };
    /**
     * 跳跃缓冲。
     *
     * 【修复的两个真机 bug】
     * ① 原来是 `_jumpQueued = true`，而 Player 只在 `active && grounded` 时
     *    才会 consumePressed('Space')，于是腾空时按下的跳被永久保存，
     *    等下一次落地突然自己起跳 —— "跳一下没反应，过一会儿自己跳了"。
     * ② 换成"按毫秒计数"也不行：真机/软件渲染下单帧可能长达 200~900 ms，
     *    150 ms 的窗口会在两个事件之间就过期，按键直接丢失（已实测复现）。
     * → 最终用「帧」计量：一个带计数的触发器，逐帧衰减，被取走即清零。
     */
    this._jumpQueuedAt = 0;
    /**
     * 跳跃缓冲的有效帧数。用「帧」而不是「毫秒」计量，原因是低端设备/软件渲染下
     * 一帧可能长达 200~900 ms，毫秒窗口会让按键直接失效（实测印证过）。
     * 12 帧：60 fps 下约 200 ms（标准跳跃缓冲），4 fps 下仍不会漏。
     */
    this._jumpBufferFrames = 0;
    this.JUMP_BUFFER_FRAMES = 12;
    this._dom = domElement;

    this._onKeyDown = (e) => {
      const code = e.code;
      if (!this.keys.has(code)) this.justPressed.add(code);
      this.keys.add(code);
      if (['Space', 'ArrowUp', 'ArrowDown'].includes(code)) e.preventDefault();
    };
    this._onKeyUp = (e) => this.keys.delete(e.code);
    this._onMouseMove = (e) => {
      this.mouse.dx += e.movementX || 0;
      this.mouse.dy += e.movementY || 0;
    };
    this._onMouseDown = (e) => {
      if (e.button === 0) {
        this.mouse.left = true;
        this.justPressed.add('Mouse0');
      }
      if (e.button === 2) this.mouse.right = true;
    };
    this._onMouseUp = (e) => {
      if (e.button === 0) this.mouse.left = false;
      if (e.button === 2) this.mouse.right = false;
    };
    this._onBlur = () => {
      this.keys.clear();
      this.mouse.left = false;
      this.mouse.right = false;
      this.resetVirtual();
    };

    this._dom.addEventListener('keydown', this._onKeyDown);
    this._dom.addEventListener('keyup', this._onKeyUp);
    document.addEventListener('mousemove', this._onMouseMove);
    document.addEventListener('mousedown', this._onMouseDown);
    document.addEventListener('mouseup', this._onMouseUp);
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('blur', this._onBlur);
  }

  // ---------------------------------------------------------------- 虚拟输入 API
  setVirtualMove(x, z) {
    this.virtual.moveX = x;
    this.virtual.moveZ = z;
  }

  addLook(dx, dy) {
    this.virtual.lookX += dx;
    this.virtual.lookY += dy;
  }

  setVirtualButton(name, down) {
    if (name === 'jump') {
      if (down && !this.virtual.jump) {
        this._jumpQueuedAt = performance.now();
        this._jumpBufferFrames = this.JUMP_BUFFER_FRAMES;
      }
      this.virtual.jump = down;
      return;
    }
    if (name === 'fire') {
      if (down && !this.virtual.fire) this.justPressed.add('Mouse0');
      this.virtual.fire = down;
      return;
    }
    if (name === 'sprint') {
      this.virtual.sprint = down;
      return;
    }
  }

  resetVirtual() {
    this.virtual.moveX = 0;
    this.virtual.moveZ = 0;
    this.virtual.lookX = 0;
    this.virtual.lookY = 0;
    this.virtual.sprint = false;
    this.virtual.fire = false;
    this.virtual.jump = false;
  }

  // ---------------------------------------------------------------- 查询
  isDown(code) {
    return this.keys.has(code);
  }

  consumePressed(code) {
    if (code === 'Space' && this._jumpBufferFrames > 0) {
      this._jumpBufferFrames = 0;
      this._jumpQueuedAt = 0;
      return true;
    }
    if (this.justPressed.has(code)) {
      this.justPressed.delete(code);
      return true;
    }
    return false;
  }

  /** 消费掉本帧的视角增量（触屏用），返回 {x, y} */
  consumeLookDelta() {
    const d = { x: this.virtual.lookX, y: this.virtual.lookY };
    this.virtual.lookX = 0;
    this.virtual.lookY = 0;
    return d;
  }

  get moveAxis() {
    const kx = (this.isDown('KeyD') ? 1 : 0) - (this.isDown('KeyA') ? 1 : 0);
    const kz = (this.isDown('KeyW') ? 1 : 0) - (this.isDown('KeyS') ? 1 : 0);
    if (kx !== 0 || kz !== 0) return { x: kx, z: kz };
    return { x: this.virtual.moveX, z: this.virtual.moveZ };
  }

  get sprinting() {
    return this.isDown('ShiftLeft') || this.isDown('ShiftRight') || this.virtual.sprint;
  }

  get firing() {
    return this.mouse.left || this.virtual.fire;
  }

  endFrame() {
    // 跳跃缓冲逐帧衰减：还没被 Player 取走就说明当时不在地面，等落地再算，
    // 但只等这么多帧，避免"隔了很久突然自己跳一下"。
    if (this._jumpBufferFrames > 0) this._jumpBufferFrames -= 1;
    this.justPressed.clear();
    this.mouse.dx = 0;
    this.mouse.dy = 0;
  }

  dispose() {
    this._dom.removeEventListener('keydown', this._onKeyDown);
    this._dom.removeEventListener('keyup', this._onKeyUp);
    document.removeEventListener('mousemove', this._onMouseMove);
    document.removeEventListener('mousedown', this._onMouseDown);
    document.removeEventListener('mouseup', this._onMouseUp);
  }
}
