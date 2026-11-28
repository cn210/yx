/**
 * TouchControls.js — 手机端触屏操控
 *
 * 左侧 1/3 屏幕：虚拟摇杆（模拟量，推动幅度决定速度）
 * 右侧 2/3 屏幕：拖拽环视（手指滑动 → 视角增量，带阻尼平滑）
 * 右下按钮组：跳跃 / 冲刺（切换）/ 开火（阶段 3 接入）
 */
export class TouchControls {
  constructor(input, opts = {}) {
    this.input = input;
    this.root = document.getElementById('touch-ui');
    this.enabled = opts.enabled ?? isTouchDevice();
    this.lookSensitivity = opts.lookSensitivity ?? 2.4;

    this.moveTouchId = null;
    this.lookTouchId = null;
    this.joyOrigin = { x: 0, y: 0 };
    this.joyVector = { x: 0, y: 0 };
    this.lookSmooth = { x: 0, y: 0 };

    if (!this.root) return;
    this.knob = this.root.querySelector('#joy-knob');
    this.stick = this.root.querySelector('#joy-base');
    this.btnSprint = this.root.querySelector('[data-btn="sprint"]');
    /** 由 Game 注入：开火按钮按下的回调（阶段 3 换成自动武器持续开火） */
    this.onFire = null;

    this.root.classList.toggle('hidden', !this.enabled);
    if (!this.enabled) return;

    this._bind();
  }

  _bind() {
    const zone = document.getElementById('touch-zones');
    const target = zone ?? window;

    const onStart = (e) => {
      for (const t of e.changedTouches) {
        const x = t.clientX;
        const y = t.clientY;
        if (x < window.innerWidth * 0.42 && this.moveTouchId === null) {
          this.moveTouchId = t.identifier;
          this.joyOrigin = { x, y };
          this._placeStick(x, y);
          this.root.classList.add('joy-active');
        } else if (this.lookTouchId === null) {
          this.lookTouchId = t.identifier;
          this.lookStart = { x, y, time: performance.now() };
        }
      }
      e.preventDefault();
    };

    const onMove = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.moveTouchId) {
          this._updateStick(t.clientX, t.clientY);
        } else if (t.identifier === this.lookTouchId) {
          // 拖拽灵敏度：1px ≈ 0.004 rad
          const dx = (t.clientX - this.lookStart.x) * this.lookSensitivity * 0.0032;
          const dy = (t.clientY - this.lookStart.y) * this.lookSensitivity * 0.0032;
          this.lookStart.x = t.clientX;
          this.lookStart.y = t.clientY;
          this.lookSmooth.x += dx;
          this.lookSmooth.y += dy;
        }
      }
      e.preventDefault();
    };

    const onEnd = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.moveTouchId) {
          this.moveTouchId = null;
          this.input.setVirtualMove(0, 0);
          this.root.classList.remove('joy-active');
          this._placeStick(window.innerWidth * 0.18, window.innerHeight - 110);
        }
        if (t.identifier === this.lookTouchId) this.lookTouchId = null;
      }
    };

    target.addEventListener('touchstart', onStart, { passive: false });
    target.addEventListener('touchmove', onMove, { passive: false });
    target.addEventListener('touchend', onEnd, { passive: false });
    target.addEventListener('touchcancel', onEnd, { passive: false });

    // 按钮
    this.root.querySelectorAll('[data-btn]').forEach((btn) => {
      const name = btn.dataset.btn;
      const press = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.add('pressed');
        if (name === 'sprint') {
          this.sprintToggled = !this.sprintToggled;
          this.input.setVirtualButton('sprint', this.sprintToggled);
          this.btnSprint?.classList.toggle('active', this.sprintToggled);
        } else {
          this.input.setVirtualButton(name, true);
          // fire 走「按住连发」：setVirtualButton('fire', true) 会让 Input.firing 为真，
          // 这里只补一次首帧触发（自动武器），不必等下一帧
          if (name === 'fire') this.onFire?.();
        }
      };
      const release = (e) => {
        e.preventDefault();
        btn.classList.remove('pressed');
        if (name !== 'sprint') this.input.setVirtualButton(name, false);
      };
      btn.addEventListener('touchstart', press, { passive: false });
      btn.addEventListener('touchend', release, { passive: false });
      btn.addEventListener('touchcancel', release, { passive: false });
    });
  }

  _placeStick(x, y) {
    if (!this.stick) return;
    this.stick.style.left = `${x}px`;
    this.stick.style.top = `${y}px`;
    if (this.knob) this.knob.style.transform = 'translate(-50%, -50%)';
  }

  _updateStick(x, y) {
    const maxR = 62;
    let dx = x - this.joyOrigin.x;
    let dy = y - this.joyOrigin.y;
    const len = Math.hypot(dx, dy);
    if (len > maxR) {
      dx = (dx / len) * maxR;
      dy = (dy / len) * maxR;
    }
    if (this.knob) this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    // 归一化：上推 = 前进（-Z）
    const nx = dx / maxR;
    const ny = dy / maxR;
    const dead = 0.14;
    const mag = Math.hypot(nx, ny);
    if (mag < dead) {
      this.input.setVirtualMove(0, 0);
      return;
    }
    const scale = Math.min(1, (mag - dead) / (1 - dead)) / mag;
    this.input.setVirtualMove(nx * scale, -ny * scale);
  }

  /** 每帧把平滑后的视角增量交给 Input */
  update(dt) {
    if (!this.enabled) return;
    if (this.lookSmooth.x !== 0 || this.lookSmooth.y !== 0) {
      this.input.addLook(this.lookSmooth.x, this.lookSmooth.y);
      this.lookSmooth.x = 0;
      this.lookSmooth.y = 0;
    }
  }

  setVisible(v) {
    this.root?.classList.toggle('hidden', !(v && this.enabled));
  }
}

export function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}
