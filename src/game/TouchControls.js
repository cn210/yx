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

    const isOnButton = (target) => !!(target && target.closest?.('#touch-buttons, #btn-pause'));

    const onStart = (e) => {
      for (const t of e.changedTouches) {
        // 落在按钮上的触摸不参与摇杆/视角判定（按钮自己处理，见下方 btn 监听）
        if (isOnButton(t.target) || isOnButton(e.target)) continue;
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
      // 按钮已经 stopPropagation，这里再兜一层：不是自己认领的触摸一律不处理
      for (const t of e.changedTouches) {
        if (isOnButton(t.target) || isOnButton(e.target)) continue;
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
      /**
       * 【修复「按着开火键拖动视角 = 视角自己乱飘」】
       *
       * 手指按在按钮上时，touchstart 被按钮的 e.stopPropagation() 吞掉了，
       * 于是 TouchControls 的 lookTouchId 仍然是 null。
       * 但手指只要开始滑动，touchmove 是从整个 document 冒泡上来的
       * （按钮上并没有监听 move），onMove 里看到 lookTouchId === null
       * 就会把这次"拖按钮"当成新的视角触摸，从按钮位置开始连续累积视角增量 ——
       * 玩家按住开火再挪一下手指，画面就会甩出去。
       * 真机上这个手感会被读成"后坐力太大 / 镜头控制不住"。
       *
       * 修法：按钮自己接管 touchmove（阻断冒泡），
       * 并且在按住按钮期间记录它的 identifier，滑动一律不参与视角。
       */
      let heldId = null;
      let lastX = 0, lastY = 0;
      const press2 = (e) => {
        const t = e.changedTouches?.[0];
        if (t) { heldId = t.identifier; lastX = t.clientX; lastY = t.clientY; }
        press(e);
      };
      const release2 = (e) => {
        heldId = null;
        release(e);
      };
      const swallowMove = (e) => {
        e.preventDefault();
        e.stopPropagation();
        // 【长按开火滑动调方向】开火键不能只是"吞掉滑动"（上一版为了防视角乱飘把 move 全吞了，
        // 结果按住开火就转不了向）。现在：开火键上的滑动直接转成视角增量——
        // 按住开火 + 滑动 = 边打边瞄，这才是 FPS 的手感；且增量只来自这根手指，不会乱飘。
        if (name !== 'fire') return;
        const t = [...e.changedTouches].find((c) => c.identifier === heldId) ?? e.changedTouches[0];
        if (!t) return;
        const dx = (t.clientX - lastX) * this.lookSensitivity * 0.0032;
        const dy = (t.clientY - lastY) * this.lookSensitivity * 0.0032;
        lastX = t.clientX; lastY = t.clientY;
        this.lookSmooth.x += dx; this.lookSmooth.y += dy;
      };
      btn.addEventListener('touchstart', press2, { passive: false });
      btn.addEventListener('touchmove', swallowMove, { passive: false });
      btn.addEventListener('touchend', release2, { passive: false });
      btn.addEventListener('touchcancel', release2, { passive: false });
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

  /**
   * 【修复「冲刺（右下角闪电按钮）点了没反应」】
   *
   * 冲刺是 toggle 型按钮：内部状态有**两份** ——
   *   this.sprintToggled（按钮高亮用） 和 input.virtual.sprint（玩家速度用）。
   * 而 Game._setPaused(true) 会调 input.resetVirtual() 把后者清成 false，
   * 却没人动前者。结果：
   *   开一局 → 点闪电（高亮、生效）→ 暂停 → 继续
   *   → 按钮看起来还亮着，但 virtual.sprint 已经是 false
   *   → 玩家再点一次反而把它"关掉" → 表现就是"技能用不了"。
   * 所以暂停时必须两边一起清。
   */
  resetSprint() {
    this.sprintToggled = false;
    this.input.setVirtualButton('sprint', false);
    this.btnSprint?.classList.remove('active');
  }
}

export function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}
