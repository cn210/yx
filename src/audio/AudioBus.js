/**
 * AudioBus.js — WebAudio 播放总线
 *
 * 设计要点：
 *  - 首次用户手势（点击 TAP TO START）后才 resume AudioContext，符合浏览器自动播放策略
 *    （Android WebView 也一样，静音状态下 resume 会失败）
 *  - 音效全部走 AudioBuffer 缓存 + BufferSource，同一个音效可以重叠播放
 *  - 复用同一组 GainNode，避免每次播放 new 节点导致 GC 抖动
 *  - 三个挂点：fire / reload / hit，外加 enemy_hurt / enemy_death / land
 *  - 【阶段 5】空间化：可选传入世界坐标，按 PannerNode(HRTF) + 距离衰减摆位；
 *    玩家相机位置/朝向每帧写入 AudioContext.listener，形成左右声道定位。
 *    没有 PannerNode 能力的环境自动退化为普通的 2D 播放（不报错）。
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
    // HRTF 更真实但 CPU 更贵；移动端默认用 equalpower（便宜且左右定位够用）
    // —— 这是基于行业经验的取舍，未经真机验证。
    this.spatialModel = 'equalpower';
    this._lastListenerPos = null;
    this._lastListenerQuat = null;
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

  /**
   * 播放音效。返回 source 便于外部停止
   *
   * @param {object} opts
   * @param {number} opts.volume  线性音量
   * @param {number} opts.rate    播放速率（随机音高用）
   * @param {number} opts.detune  音分微调
   * @param {THREE.Vector3|{x,y,z}} opts.pos  世界坐标：给了就走空间化（HRTF + 距离衰减）
   * @param {number} opts.refDistance / maxDistance / rolloff  覆盖默认衰减参数
   */
  /** 同时发声数上限（含空间化）。超过就把最老的停掉 —— 8 个敌人齐射 + 命中音效时
   *  AudioContext 里同时挂 30+ 条音源是移动端的真实卡顿源，这是保守的经验值。 */
  get VOICE_CAP() {
    return 24;
  }

  play(name, opts = {}) {
    const { volume = 1, rate = 1, detune = 0, pos = null } = opts;
    if (!this.enabled || !this.ctx || !this.unlocked) return null;
    const buf = this.buffers.get(name);
    if (!buf) return null;
    // 并发声源上限（经验阈值，未经真机验证）
    this._voices = this._voices ?? [];
    while (this._voices.length >= this.VOICE_CAP) {
      const old = this._voices.shift();
      try { old?.stop?.(); } catch (e) { /* 已经停了 */ }
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    if (detune) src.detune.value = detune;

    const gain = this.ctx.createGain();
    gain.gain.value = volume;

    let out = gain;
    if (pos && this.ctx.createPanner) {
      const panner = this.ctx.createPanner();
      panner.panningModel = this.spatialModel;
      panner.distanceModel = 'inverse';
      panner.refDistance = opts.refDistance ?? 4;
      panner.maxDistance = opts.maxDistance ?? 60;
      panner.rolloffFactor = opts.rolloff ?? 1.4;
      if (panner.positionX) {
        panner.positionX.value = pos.x;
        panner.positionY.value = pos.y;
        panner.positionZ.value = pos.z;
      } else {
        panner.setPosition(pos.x, pos.y, pos.z);
      }
      gain.connect(panner).connect(this.master);
      out = panner;
    } else {
      gain.connect(this.master);
    }

    src.connect(gain);
    src.start();
    src.onended = () => {
      const i = this._voices.indexOf(src);
      if (i >= 0) this._voices.splice(i, 1);
    };
    this._voices.push(src);
    // 让调用方还能拿到 panner（外部停止时用）
    if (out !== gain) src.panner = out;
    return src;
  }

  /**
   * 【阶段 5】写入听者位姿。每帧调用一次即可（内部做了位置变化阈值判断）。
   * @param {{x,y,z}} position 相机世界坐标
   * @param {{x,y,z,w}} quaternion 相机世界四元数（用于朝向/上方向）
   */
  setListener(position, quaternion) {
    if (!this.ctx) return;
    const L = this.ctx.listener;
    if (!L) return;
    // 上一帧位置几乎没变就不重写（相机站着不动时省一次属性写入）
    if (
      this._lastListenerPos &&
      Math.abs(position.x - this._lastListenerPos.x) < 0.02 &&
      Math.abs(position.z - this._lastListenerPos.z) < 0.02 &&
      Math.abs(position.y - this._lastListenerPos.y) < 0.02 &&
      this._lastListenerQuat &&
      Math.abs(quaternion.x - this._lastListenerQuat.x) < 1e-3 &&
      Math.abs(quaternion.y - this._lastListenerQuat.y) < 1e-3 &&
      Math.abs(quaternion.z - this._lastListenerQuat.z) < 1e-3 &&
      Math.abs(quaternion.w - this._lastListenerQuat.w) < 1e-3
    ) {
      return;
    }
    this._lastListenerPos = { x: position.x, y: position.y, z: position.z };
    this._lastListenerQuat = {
      x: quaternion.x, y: quaternion.y, z: quaternion.z, w: quaternion.w,
    };

    if (L.positionX) {
      L.positionX.value = position.x;
      L.positionY.value = position.y;
      L.positionZ.value = position.z;
    } else {
      L.setPosition(position.x, position.y, position.z);
    }

    // 相机默认朝 -Z：把四元数作用到 (0,0,-1) 得 forward，作用到 (0,1,0) 得 up
    const { x, y, z, w } = quaternion;
    const fx = -2 * (x * z + w * y);
    const fy = -2 * (y * z - w * x);
    const fz = -(1 - 2 * (x * x + y * y));
    const ux = 2 * (x * y - w * z);
    const uy = 1 - 2 * (x * x + z * z);
    const uz = 2 * (y * z + w * x);
    if (L.forwardX) {
      L.forwardX.value = fx; L.forwardY.value = fy; L.forwardZ.value = fz;
      L.upX.value = ux; L.upY.value = uy; L.upZ.value = uz;
    } else {
      L.setOrientation(fx, fy, fz, ux, uy, uz);
    }
  }

  /**
   * 材质撞击声（程序化合成，不依赖素材文件）：
   *   metal    高频带通噪声 + 金属泛音 ping（叮）
   *   wood     低通闷响 + 低频 thump（笃）
   *   concrete 中频带通 + 短促粉尘噪声（噗）
   * 走与 play() 相同的空间化出口（pos 给了就带方位）。
   */
  playImpact(material = 'concrete', opts = {}) {
    if (!this.enabled || !this.ctx || !this.unlocked) return null;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    if (!this._noiseBuf) {
      const len = ctx.sampleRate * 0.5;
      this._noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this._noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    const vol = opts.volume ?? 0.5;
    const out = ctx.createGain();
    out.gain.value = vol;
    let dest = out;
    if (opts.pos && ctx.createPanner) {
      const panner = ctx.createPanner();
      panner.panningModel = this.spatialModel;
      panner.distanceModel = 'inverse';
      panner.refDistance = opts.refDistance ?? 3;
      panner.maxDistance = opts.maxDistance ?? 40;
      panner.rolloffFactor = 1.4;
      if (panner.positionX) { panner.positionX.value = opts.pos.x; panner.positionY.value = opts.pos.y; panner.positionZ.value = opts.pos.z; }
      else panner.setPosition(opts.pos.x, opts.pos.y, opts.pos.z);
      out.connect(panner); panner.connect(this.master);
    } else out.connect(this.master);

    const noise = ctx.createBufferSource();
    noise.buffer = this._noiseBuf;
    noise.playbackRate.value = 0.9 + Math.random() * 0.25;
    const filter = ctx.createBiquadFilter();
    const ng = ctx.createGain();
    let dur = 0.12;
    if (material === 'metal') { filter.type = 'bandpass'; filter.frequency.value = 2600 + Math.random() * 600; filter.Q.value = 7; dur = 0.16; }
    else if (material === 'wood') { filter.type = 'lowpass'; filter.frequency.value = 480; dur = 0.11; }
    else { filter.type = 'bandpass'; filter.frequency.value = 850; filter.Q.value = 1.1; dur = 0.13; }
    ng.gain.setValueAtTime(0.9, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
    noise.connect(filter); filter.connect(ng); ng.connect(dest);
    noise.start(t); noise.stop(t + dur + 0.02);

    // 谐波成分：金属是高频 ping，木头是低频 thump，混凝土弱一点的中频敲击
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    if (material === 'metal') { osc.type = 'sine'; osc.frequency.value = 4200 + Math.random() * 900; og.gain.setValueAtTime(0.22, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.22); }
    else if (material === 'wood') { osc.type = 'sine'; osc.frequency.value = 135 + Math.random() * 25; og.gain.setValueAtTime(0.5, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.13); }
    else { osc.type = 'triangle'; osc.frequency.value = 300 + Math.random() * 60; og.gain.setValueAtTime(0.18, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.09); }
    osc.connect(og); og.connect(dest);
    osc.start(t); osc.stop(t + 0.26);
    return noise;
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
