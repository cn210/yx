/**
 * LoadingScreen.js — 加载界面（进度条 + 终端风格日志）
 * 纯 CSS/DOM 实现，不参与 WebGL 渲染。
 */
export class LoadingScreen {
  constructor() {
    this.root = document.getElementById('loading-screen');
    this.bar = document.getElementById('load-bar');
    this.status = document.getElementById('load-status');
    this.log = document.getElementById('load-log');
    this.steps = 0;
  }

  setProgress(pct, label) {
    this.bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    if (label) this.status.textContent = label.toUpperCase();
  }

  /** 在日志区追加一行，最多保留 6 行 */
  line(text) {
    this.steps += 1;
    const el = document.createElement('div');
    el.innerHTML = `<b>[${String(this.steps).padStart(2, '0')}]</b> ${text}`;
    this.log.appendChild(el);
    while (this.log.childElementCount > 6) this.log.firstElementChild.remove();
  }

  async done() {
    this.setProgress(100, 'READY');
    await new Promise((r) => setTimeout(r, 260));
    this.root.classList.add('fade');
    setTimeout(() => this.root.classList.add('hidden'), 800);
  }
}
