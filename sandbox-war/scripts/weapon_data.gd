class_name WeaponData
extends Resource

## 统一武器数据（数据驱动，不分时代）：冷兵器/弓/火枪共用同一结构，
## 士兵只是换一份 WeaponData 即可混编。参考 open-combat-engine 的
## delivery/handling/emitter/receiver/impact 分层思路用 GDScript 实现。

enum Kind { MELEE, BOW, FIREARM }
enum Ballistic { NONE, PROJECTILE_GRAVITY, HITSCAN }

@export var id: String = "sword"
@export var kind: Kind = Kind.MELEE
@export var damage: float = 12.0
@export var range_m: float = 2.2
@export var attacks_per_sec: float = 1.0
@export var ballistic: Ballistic = Ballistic.NONE
@export var projectile_speed: float = 0.0 # BOW 用，m/s
@export var spread_deg: float = 1.5
@export var color: Color = Color(0.8, 0.8, 0.85)
@export var pierce: bool = false # 破甲：无视护甲减伤（矛/骑枪/弩）

static func make_sword() -> WeaponData:
	var w := WeaponData.new()
	w.id = "sword"; w.kind = Kind.MELEE; w.damage = 14.0; w.range_m = 2.3
	w.attacks_per_sec = 1.1; w.ballistic = Ballistic.NONE
	w.color = Color(0.85, 0.87, 0.9)
	return w

static func make_spear() -> WeaponData:
	var w := WeaponData.new()
	w.id = "spear"; w.kind = Kind.MELEE; w.damage = 18.0; w.range_m = 3.4
	w.attacks_per_sec = 0.7; w.ballistic = Ballistic.NONE; w.pierce = true
	w.color = Color(0.5, 0.36, 0.2)
	return w

static func make_crossbow() -> WeaponData:
	var w := WeaponData.new()
	w.id = "crossbow"; w.kind = Kind.BOW; w.damage = 21.0; w.range_m = 58.0
	w.attacks_per_sec = 0.45; w.ballistic = Ballistic.PROJECTILE_GRAVITY
	w.projectile_speed = 72.0; w.spread_deg = 0.8; w.pierce = true
	w.color = Color(0.35, 0.25, 0.15)
	return w

static func make_lance() -> WeaponData:
	var w := WeaponData.new()
	w.id = "lance"; w.kind = Kind.MELEE; w.damage = 17.0; w.range_m = 3.1
	w.attacks_per_sec = 0.9; w.ballistic = Ballistic.NONE; w.pierce = true
	w.color = Color(0.55, 0.4, 0.22)
	return w

static func make_bow() -> WeaponData:
	var w := WeaponData.new()
	w.id = "bow"; w.kind = Kind.BOW; w.damage = 11.0; w.range_m = 46.0
	w.attacks_per_sec = 0.8; w.ballistic = Ballistic.PROJECTILE_GRAVITY
	w.projectile_speed = 42.0; w.spread_deg = 2.2
	w.color = Color(0.55, 0.38, 0.2)
	return w

static func make_rifle() -> WeaponData:
	var w := WeaponData.new()
	w.id = "rifle"; w.kind = Kind.FIREARM; w.damage = 16.0; w.range_m = 70.0
	w.attacks_per_sec = 1.6; w.ballistic = Ballistic.HITSCAN
	w.spread_deg = 1.1
	w.color = Color(0.25, 0.25, 0.28)
	return w
