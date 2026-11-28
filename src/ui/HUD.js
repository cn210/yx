/**
 * HUD.js — 战斗 HUD（阶段 3）
 *
 * 只管 DOM，不碰 WebGL：
 *   - 弹药计数 / 备弹 / 换弹进度条 / 空弹警示
 *   - 准星：命中放大 + 变红（爆头更明显）、空弹变暗、换弹时旋转
 *   - 命中标记（hit marker）与伤害数字
 *   - 击杀提示
 *
 * 性能：所有 DOM 只在数值变化时写，命中标记用 CSS class 切换 + 定时器清理，
 * 连续扫射不会产生 DOM 抖动。
 */
export class HUD {
  constructor() {
    this.root = document.getElementById('hud');
    this.ammoEl = document.getElementById('ammo-current');
    this.reserveEl = document.getElementById('ammo-reserve');
    this.reloadBar = document.getElementById('reload-bar');
    this.reloadWrap = document.getElementById('reload-wrap');
    this.crosshair = document.getElementById('crosshair');
    this.hitMarkerEl = document.getElementById('hitmarker');
    this.killEl = document.getElementById('kill-banner');
    this.damageLayer = document.getElementById('damage-layer');

    this.hitMarkers = 0;
    this.kills = 0;
    this._lastAmmo = -1;
    this._lastReserve = -1;
    this._hitTimer = 0;
    this._killTimer = 0;
    this._crossTimer = 0;
    this._lastHealthPct = -1;
    this.healthBar = document.querySelector('#hud .meter.health .bar > i');
    this.healthLabel = document.querySelector('#hud .meter.health .label');
  }

  /** 玩家血条（阶段 4） */
  syncHealth(pct, hp) {
    if (this.healthBar && pct !== this._lastHealthPct) {
      this._lastHealthPct = pct;
      this.healthBar.style.width = `${Math.max(0, pct) * 100}%`;
      this.healthBar.style.background =
        pct > 0.55
          ? 'linear-gradient(90deg, #7be0a5, #c8f06a)'
          : pct > 0.28
            ? 'linear-gradient(90deg, #ffc46b, #ff9a3c)'
            : 'linear-gradient(90deg, #ff6b52, #ff3b25)';
      this.healthBar.style.boxShadow =
        pct > 0.28 ? '0 0 10px rgba(140, 230, 160, 0.6)' : '0 0 12px rgba(255, 70, 40, 0.8)';
      if (this.healthLabel) this.healthLabel.textContent = `HP ${Math.round(hp)}`;
      // 阶段 5：低血量时 HUD 进入临界态（血条脉冲 + 标签变色）
      document.getElementById('hud')?.classList.toggle('critical', pct > 0 && pct < 0.28);
    }
  }

  /** 每帧同步弹药与换弹进度（只在变化时触碰 DOM） */
  /** 顶部任务面板：剩余敌人 / 击杀数 */
  syncObjective(alive, kills) {
    const el = document.getElementById('hud-objective');
    if (!el) return;
    const txt = `HOSTILES ${String(alive).padStart(2, '0')} · KILLS ${String(kills).padStart(2, '0')}`;
    if (txt !== this._lastObj) { this._lastObj = txt; el.textContent = txt; }
  }

  syncWeapon(weapon) {
    if (!this.ammoEl) return;
    if (weapon.ammo !== this._lastAmmo) {
      this._lastAmmo = weapon.ammo;
      this.ammoEl.textContent = String(weapon.ammo).padStart(2, '0');
      this.ammoEl.classList.toggle('empty', weapon.ammo === 0);
      this.ammoEl.classList.toggle('low', weapon.ammo > 0 && weapon.ammo <= 6);
    }
    if (weapon.reserve !== this._lastReserve) {
      this._lastReserve = weapon.reserve;
      if (this.reserveEl) this.reserveEl.textContent = `/ ${weapon.reserve}`;
    }
    if (this.reloadWrap) {
      this.reloadWrap.classList.toggle('active', weapon.reloading);
      if (this.reloadBar) {
        this.reloadBar.style.transform = `scaleX(${weapon.reloading ? weapon.reloadProgress : 0})`;
      }
    }
    // 空弹 + 无备弹 → 准星变暗提示
    this.crosshair?.classList.toggle('dry', weapon.ammo === 0 && weapon.reserve === 0);
  }

  /** 命中反馈（crosshair 放大变色 + 命中标记 + 伤害数字） */
  hitMarker(headshot = false, damage = 0) {
    this.hitMarkers += 1;
    this._hitTimer = 0.18;
    this._crossTimer = 0.12;
    if (this.hitMarkerEl) {
      this.hitMarkerEl.classList.toggle('head', headshot);
      this.hitMarkerEl.classList.add('show');
    }
    this.crosshair?.classList.add(headshot ? 'hit-head' : 'hit');
    if (damage > 0 && this.damageLayer) this._popDamage(damage, headshot);
  }

  /** 击杀提示 */
  kill() {
    this.kills += 1;
    this._killTimer = 1.1;
    if (this.killEl) {
      this.killEl.textContent = 'ELIMINATED';
      this.killEl.classList.add('show');
    }
  }

  /** 通用提示横幅（拾取补给等，复用击杀横幅的动画但自带文案） */
  notify(text) {
    if (!this.killEl) return;
    this._killTimer = 1.4;
    this.killEl.textContent = text;
    this.killEl.classList.add('show');
  }

  _popDamage(amount, headshot) {
    const el = document.createElement('span');
    el.className = `dmg-num${headshot ? ' head' : ''}`;
    el.textContent = headshot ? `${amount} 爆头` : String(amount);
    el.style.left = `${42 + Math.random() * 16}%`;
    el.style.top = `${40 + Math.random() * 12}%`;
    this.damageLayer.appendChild(el);
    // 单次动画结束后移除（数量很少：一次命中 1 个）
    setTimeout(() => el.remove(), 700);
  }

  update(dt) {
    if (this._hitTimer > 0) {
      this._hitTimer -= dt;
      if (this._hitTimer <= 0) {
        this.hitMarkerEl?.classList.remove('show', 'head');
        this.crosshair?.classList.remove('hit', 'hit-head');
      }
    }
    if (this._crossTimer > 0) this._crossTimer -= dt;
    if (this._killTimer > 0) {
      this._killTimer -= dt;
      if (this._killTimer <= 0) this.killEl?.classList.remove('show');
    }
  }

  /** 换弹开始/结束的准星状态 */
  setReloading(on) {
    this.crosshair?.classList.toggle('reloading', on);
  }
}
