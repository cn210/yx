/**
 * Input.js — 键盘/鼠标输入状态（与具体控制器解耦）
 */
export class Input {
  constructor(domElement = window) {
    this.keys = new Set();
    this.justPressed = new Set();
    this.mouse = { dx: 0, dy: 0, left: false, right: false };
    this._dom = domElement;

    this._onKeyDown = (e) => {
      const code = e.code;
      if (!this.keys.has(code)) this.justPressed.add(code);
      this.keys.add(code);
      // 防止空格滚动页面
      if (['Space', 'ArrowUp', 'ArrowDown'].includes(code)) e.preventDefault();
    };
    this._onKeyUp = (e) => this.keys.delete(e.code);
    this._onMouseMove = (e) => {
      this.mouse.dx += e.movementX || 0;
      this.mouse.dy += e.movementY || 0;
    };
    this._onMouseDown = (e) => {
      if (e.button === 0) this.mouse.left = true;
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
    };

    this._dom.addEventListener('keydown', this._onKeyDown);
    this._dom.addEventListener('keyup', this._onKeyUp);
    document.addEventListener('mousemove', this._onMouseMove);
    document.addEventListener('mousedown', this._onMouseDown);
    document.addEventListener('mouseup', this._onMouseUp);
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('blur', this._onBlur);
  }

  isDown(code) {
    return this.keys.has(code);
  }

  /** 消费“本帧刚按下”，避免重复触发 */
  consumePressed(code) {
    if (this.justPressed.has(code)) {
      this.justPressed.delete(code);
      return true;
    }
    return false;
  }

  /** 每帧末尾清空瞬时状态 */
  endFrame() {
    this.justPressed.clear();
    this.mouse.dx = 0;
    this.mouse.dy = 0;
  }

  get moveAxis() {
    const x = (this.isDown('KeyD') ? 1 : 0) - (this.isDown('KeyA') ? 1 : 0);
    const z = (this.isDown('KeyW') ? 1 : 0) - (this.isDown('KeyS') ? 1 : 0);
    return { x, z };
  }

  get sprinting() {
    return this.isDown('ShiftLeft') || this.isDown('ShiftRight');
  }

  dispose() {
    this._dom.removeEventListener('keydown', this._onKeyDown);
    this._dom.removeEventListener('keyup', this._onKeyUp);
    document.removeEventListener('mousemove', this._onMouseMove);
    document.removeEventListener('mousedown', this._onMouseDown);
    document.removeEventListener('mouseup', this._onMouseUp);
  }
}
