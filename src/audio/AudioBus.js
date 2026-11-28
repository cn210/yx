/**
 * AudioBus.js — WebAudio 播放总线
 *
 * 设计要点：
 *  - 首次用户手势（点击 TAP TO START）后才 resume AudioContext，符合浏览器自动播放策略
 *    （Android WebView 也一样，静音状态下 resume 会失败）
 *  - 音效全部走 AudioBuffer 缓存 + BufferSource，同一个音效可以重叠播放
 *  - 复用同一组 GainNode，避免每次播放 new 节点导致 GC 抖动
 *  - 三个挂点：fire / reload / hit，外加 enemy_hurt / enemy_death / land
 *
 * 若某个音效文件缺失，对应挂点会退化为静音（不会抛错、不会阻塞游戏）。
 */
export class AudioBus {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.buffers = new Map();
    this.enabled = true;
    this.volume = 0.55;
    this._pending = new Map();
    this.unlocked = false;
  }

  /** 必须在用户手势回调里调用（浏览器策略） */
  unlock() {
    if (this.unlocked) return Promise.resolve();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      console.warn('[Audio] 当前环境不支持 WebAudio，音效挂点静音');
      this.enabled = false;
      return Promise.resolve();
    }
    if (!this.ctx) {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    const p = this.ctx.state === 'suspended' ? this.ctx.resume() : Promise.resolve();
    return p.then(() => {
      this.unlocked = true;
      // 补发在解锁前请求过的音效
      for (const [name, url] of this._pending) this.load(name, url);
      this._pending.clear();
    });
  }

  /** 预加载音频文件（失败静默降级） */
  async load(name, url) {
    if (!this.enabled) return null;
    if (this.buffers.has(name)) return this.buffers.get(name);
    if (!this.ctx) {
      this._pending.set(name, url);
      return null;
    }
    try {
      const res = await fetch(url);
      const arr = await res.arrayBuffer();
      const buf = await this.ctx.decodeAudioData(arr);
      this.buffers.set(name, buf);
      return buf;
    } catch (e) {
      console.warn(`[Audio] 音效加载失败 ${url}（该挂点静音）`, e.message);
      this.buffers.set(name, null);
      return null;
    }
  }

  /** 播放音效。返回 source 便于外部停止 */
  play(name, { volume = 1, rate = 1, detune = 0 } = {}) {
    if (!this.enabled || !this.ctx || !this.unlocked) return null;
    const buf = this.buffers.get(name);
    if (!buf) return null;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    if (detune) src.detune.value = detune;
    const gain = this.ctx.createGain();
    gain.gain.value = volume;
    src.connect(gain).connect(this.master);
    src.start();
    return src;
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.value = v;
  }

  /** 当前已加载的音效名（用于诊断面板） */
  get loaded() {
    return [...this.buffers.entries()].filter(([, b]) => b).map(([n]) => n);
  }
}
