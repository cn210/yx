/**
 * PlayerHealth.js — 玩家生命 / 受击反馈 / 死亡与重生（阶段 4）
 *
 * 只做状态与 UI 数据，不碰 WebGL：
 *   - damage(amount, fromPos)：扣血 + 记录受击方向（屏幕边缘指示）
 *   - 脱战 regenDelay 秒后按 regenRate 回血
 *   - 归零 → 死亡遮罩（"MISSION FAILED"）→ respawnDelay 后原地满血重生
 *
 * 受击方向指示：把世界坐标的击打方向转到相机空间，算出屏幕上的角度，
 * 用 CSS 的 conic-gradient 画一个扇形红边。
 */
import { CONFIG } from '../config/Config.js';

export class PlayerHealth {
  constructor({ hud }) {
    const cfg = CONFIG.survival;
    this.max = cfg.maxHealth;
    this.hp = cfg.maxHealth;
    this.dead = false;
    this.deadTimer = 0;
    this.sinceDamage = 999;
    this.hud = hud;
    this.hitsTaken = 0;
    this.damageTaken = 0;
    this.deaths = 0;
    this._flash = 0;
    this._indicator = 0;
    this._indicatorAngle = 0;
    this.root = document.getElementById('damage-vignette');
    this.angleEl = document.getElementById('damage-direction');
  }

  get healthPct() {
    return Math.max(0, this.hp / this.max);
  }

  /**
   * @param {number} amount
   * @param {THREE.Vector3|null} fromPos 攻击者位置（用于方向指示）
   * @param {THREE.Camera} camera
   */
  damage(amount, fromPos = null, camera = null) {
    if (this.dead) return;
    this.hp = Math.max(0, this.hp - amount);
    this.hitsTaken += 1;
    this.damageTaken += amount;
    this.sinceDamage = 0;
    this._flash = CONFIG.survival.hitFlashDuration;

    if (fromPos && camera) {
      // 世界方向 → 相机空间 → 屏幕角度（0 = 正前方，顺时针）
      const dx = fromPos.x - camera.position.x;
      const dz = fromPos.z - camera.position.z;
      const camAngle = Math.atan2(-dx, -dz); // 注意 three 的 -Z 是前
      const euler = camera.rotation;
      this._indicatorAngle = camAngle - euler.y;
      this._indicator = 0.75;
    }

    if (this.hp <= 0) this._die();
  }

  _die() {
    this.dead = true;
    this.deaths += 1;
    this.deadTimer = CONFIG.survival.respawnDelay;
    document.getElementById('death-screen')?.classList.add('show');
    document.body.classList.add('player-dead');
  }

  respawn() {
    this.dead = false;
    this.hp = this.max;
    this.sinceDamage = 999;
    this.deadTimer = 0;
    // 重生时把残留的受击特效一并清掉，否则新一局一开场就是红边
    this._flash = 0;
    this._indicator = 0;
    if (this.root) this.root.style.opacity = '0';
    if (this.angleEl) this.angleEl.style.opacity = '0';
    document.getElementById('death-screen')?.classList.remove('show');
    document.body.classList.remove('player-dead');
  }

  update(dt, camera) {
    if (this.dead) {
      this.deadTimer -= dt;
      if (this.deadTimer <= 0) this.respawn();
      return;
    }

    this.sinceDamage += dt;
    // 脱战回血
    if (this.sinceDamage > CONFIG.survival.regenDelay && this.hp < this.max) {
      this.hp = Math.min(this.max, this.hp + CONFIG.survival.regenRate * dt);
    }

    // 受击红闪
    // 注意：_flash 从 hitFlashDuration 起算、倒计时到 0，所以 t = _flash/duration 是 1→0。
    // 边缘常驻红边只跟血量有关，两者取最大值。血量 16% 时约 0.40，低血量时肉眼可辨。
    if (this._flash > 0) {
      this._flash = Math.max(0, this._flash - dt);
      const t = this._flash / CONFIG.survival.hitFlashDuration;
      if (this.root) {
        this.root.style.opacity = String(t * 0.85);
        // 血量越低，常驻红边越明显（阶段 5：从 0.7 提到 1.15，低血量时才"看得见危险"）
        const lowHp = 1 - this.healthPct;
        this.root.style.opacity = String(
          Math.max(t * 0.85, lowHp > 0.5 ? Math.min(0.5, (lowHp - 0.5) * 1.15) : 0),
        );
      }
    } else if (this.root) {
      const lowHp = 1 - this.healthPct;
      this.root.style.opacity = String(
        lowHp > 0.5 ? Math.min(0.5, (lowHp - 0.5) * 1.15) : 0,
      );
    }

    // 方向指示
    if (this._indicator > 0 && this.angleEl) {
      this._indicator = Math.max(0, this._indicator - dt * 1.4);
      this.angleEl.style.opacity = String(this._indicator);
      this.angleEl.style.transform = `rotate(${(this._indicatorAngle * 180) / Math.PI}deg)`;
    }

    this.hud?.syncHealth(this.healthPct, this.hp);
  }

  get diagnosis() {
    return {
      hp: Math.round(this.hp),
      dead: this.dead,
      hitsTaken: this.hitsTaken,
      damageTaken: Math.round(this.damageTaken),
      deaths: this.deaths,
    };
  }
}
