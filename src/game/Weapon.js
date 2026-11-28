/**
 * Weapon.js — 武器状态机（阶段 3：射击 / 弹药 / 换弹）
 *
 * 只负责"能不能开火、还有几发、要不要换弹"，不负责渲染和特效。
 * 射击命中与特效在 ShotSystem 里，两边通过回调解耦，方便阶段 5/6 换枪。
 *
 * 状态：ready → firing(cooldown) → reloading → ready
 * 换弹期间 canFire 一律为 false（这是验收清单里的硬性要求）。
 */
import { CONFIG } from '../config/Config.js';

export class Weapon {
  constructor(cfg = CONFIG.weapons.rifle) {
    this.cfg = cfg;
    this.magSize = cfg.magSize;
    this.ammo = cfg.magSize;
    this.reserve = cfg.reserve;
    this.reloading = false;
    this.reloadTimer = 0;
    this.cooldown = 0;
    this.auto = cfg.auto ?? true;
    this.shotsFired = 0;
    this.reloads = 0;
    this.onEmpty = null;
    this.onReloadStart = null;
    this.onReloadEnd = null;
  }

  /** 是否可以开火（换弹中 / 冷却中 / 空弹都不行） */
  get canFire() {
    return !this.reloading && this.cooldown <= 0 && this.ammo > 0;
  }

  get isDry() {
    return this.ammo <= 0;
  }

  /** 尝试开火，成功返回 true 并扣弹 */
  tryFire() {
    if (!this.canFire) {
      // 空弹时按扳机自动换弹（体验更好，也符合"没弹药自动触发换弹"）
      if (!this.reloading && this.ammo <= 0 && this.reserve > 0) this.startReload();
      return false;
    }
    this.ammo -= 1;
    this.cooldown = this.cfg.fireInterval;
    this.shotsFired += 1;
    if (this.ammo === 0) this.onEmpty?.();
    return true;
  }

  startReload() {
    if (this.reloading) return false;
    if (this.ammo >= this.magSize) return false;
    if (this.reserve <= 0) return false;
    this.reloading = true;
    this.reloadTimer = this.cfg.reloadTime;
    this.onReloadStart?.();
    return true;
  }

  update(dt) {
    if (this.cooldown > 0) this.cooldown -= dt;
    if (!this.reloading) return;
    this.reloadTimer -= dt;
    if (this.reloadTimer > 0) return;

    // 换弹完成：从备弹里补
    const need = this.magSize - this.ammo;
    const take = Math.min(need, this.reserve);
    this.ammo += take;
    this.reserve -= take;
    this.reloading = false;
    this.reloadTimer = 0;
    this.reloads += 1;
    this.onReloadEnd?.();
  }

  /** 换弹进度 0..1（HUD 进度条用） */
  get reloadProgress() {
    if (!this.reloading) return 1;
    return 1 - this.reloadTimer / this.cfg.reloadTime;
  }

  /** 拾取补给：增加备弹，返回实际增加量（上限 maxReserve） */
  addReserve(amount) {
    const cap = this.cfg.maxReserve ?? this.cfg.reserve * 3;
    const before = this.reserve;
    this.reserve = Math.min(cap, this.reserve + amount);
    return this.reserve - before;
  }

  refill() {
    this.ammo = this.magSize;
    this.reserve = this.cfg.reserve;
    this.reloading = false;
    this.reloadTimer = 0;
  }
}
