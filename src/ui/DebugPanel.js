/**
 * DebugPanel.js — F1 渲染诊断面板
 * 用于阶段验收：直接显示是否启用 HDRI / 阴影 / PBR 法线 / Bloom / AO 等。
 */
export class DebugPanel {
  constructor() {
    this.root = document.getElementById('debug');
    this.list = document.getElementById('debug-list');
    this.visible = false;
    this.rows = new Map();
    this._lastUpdate = 0;
  }

  toggle() {
    this.visible = !this.visible;
    this.root.classList.toggle('hidden', !this.visible);
  }

  setRows(defs) {
    this.list.innerHTML = '';
    this.rows.clear();
    for (const [label, value, flag] of defs) {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      if (flag) dd.classList.add(flag);
      this.list.append(dt, dd);
      this.rows.set(label, dd);
    }
  }

  update(defs) {
    if (this.rows.size === 0) {
      this.setRows(defs);
      return;
    }
    for (const [label, value, flag] of defs) {
      const dd = this.rows.get(label);
      if (!dd) continue;
      dd.textContent = value;
      dd.className = flag ?? '';
    }
  }
}
