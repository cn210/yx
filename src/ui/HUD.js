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
  }

  /** 每帧同步弹药与换弹进度（只在变化时触碰 DOM） */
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
