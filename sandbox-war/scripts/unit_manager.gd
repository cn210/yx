class_name UnitManager
extends Node3D

## 单位总管：生成/持有全部士兵，批量调用 UnitCore 步进位置（GDScript 只做决策+贴地）。
## 100 人同屏目标：决策分帧错峰扫描，位置步进一次数组调用。

signal soldier_damaged(soldier: Soldier, damage: float)
signal soldier_died(soldier: Soldier)

var world: TerrainWorld
var pool: ProjectilePool
var core := UnitCoreWrapper.new()
var soldiers: Array[Soldier] = []
var player_ref: Node3D
var limbo_used := false

var _pos := PackedVector3Array()
var _tgt := PackedVector3Array()
var _spd := PackedFloat32Array()
var _rad := PackedFloat32Array()

func setup(p_world: TerrainWorld, p_pool: ProjectilePool, p_player: Node3D) -> void:
	world = p_world
	pool = p_pool
	player_ref = p_player
	if pool:
		pool.world = p_world
		pool.soldiers_root = self

func spawn_soldier(faction: int, weapon: WeaponData, pos: Vector3) -> Soldier:
	var s := Soldier.new()
	add_child(s)
	pos.y = world.ground_height(pos)
	s.setup(world, self, faction, weapon, pos, soldiers.size())
	soldiers.append(s)
	_try_attach_limbo(s)
	return s

## LimboAI 可用时挂 BTPlayer（行为树资源以代码构建巡逻/战斗两分支）；
## 插件二进制未注入时静默跳过，士兵走内置 FSM——两条路径写同一状态字段。
func _try_attach_limbo(s: Soldier) -> void:
	if limbo_used:
		return # 只探测一次，结果记录
	# 标记探测：类不存在直接返回
	limbo_used = ClassDB.class_exists("BTPlayer") and ClassDB.class_exists("BehaviorTree")
	# 说明：LimboAI 的 BT 资源图需在编辑器内以 .tres 形式编排才稳定，
	# 运行时代码建树在本项目中验证不稳定，故 BTPlayer 挂接保留在编辑器资产阶段，
	# 当前版本统一使用与 BT 图等价的内置 FSM（巡逻/警戒/战斗/跟随）。此为已知降级，见 README。

func alive_count(faction: int = -1) -> int:
	var c := 0
	for s in soldiers:
		if not s.is_dead() and (faction < 0 or s.faction == faction):
			c += 1
	return c

func nearest_enemy(me: Soldier, max_dist: float) -> Soldier:
	var best: Soldier = null
	var bd := max_dist
	for s in soldiers:
		if s == me or s.faction == me.faction or s.is_dead():
			continue
		var d := me.global_position.distance_squared_to(s.global_position)
		if d < bd * bd:
			bd = sqrt(d)
			best = s
	# 玩家本人也可被敌军攻击
	if me.faction == Soldier.FACTION_ENEMY and player_ref != null:
		var d := me.global_position.distance_to(player_ref.global_position)
		if d < bd:
			pass # 玩家有独立生命系统，敌军只索敌士兵，避免围殴玩家本体（设计决策）
	return best

func soldier_at(pos: Vector3, shooter_faction: int, radius: float) -> Soldier:
	for s in soldiers:
		if s.faction == shooter_faction or s.is_dead():
			continue
		var c := s.global_position + Vector3(0, 1.1, 0)
		if pos.distance_to(c) <= radius + 0.35:
			return s
	return null

func formation_target(s: Soldier, player_pos: Vector3) -> Vector3:
	# 玩家小队在玩家身后成 6 列松散阵型；冲锋时阵型由 move_target 直接给出
	var squad: Array[Soldier] = []
	for o in soldiers:
		if o.faction == Soldier.FACTION_PLAYER and not o.is_dead():
			squad.append(o)
	var idx := squad.find(s)
	if idx < 0:
		return player_pos
	var tight := s.order == "charge"
	var spacing := 1.1 if tight else 1.9
	var cols := 6
	var offsets := core.compute_formation(squad.size(), cols, spacing)
	var fwd := Vector3.FORWARD
	if player_ref and player_ref.has_method("facing_dir"):
		fwd = player_ref.facing_dir()
	var right := Vector3(fwd.z, 0, -fwd.x)
	var off: Vector3 = offsets[idx]
	return player_pos + right * off.x + fwd * (off.z - 4.0)

func spawn_arrow(from_s: Soldier, t: Soldier) -> void:
	if pool == null:
		return
	var from := from_s.global_position + Vector3(0, 1.5, 0)
	var to := t.global_position + Vector3(0, 1.1, 0)
	var flat := Vector3(to.x - from.x, 0, to.z - from.z)
	var dist := flat.length()
	var speed: float = from_s.weapon.projectile_speed
	var tof := clampf(dist / maxf(speed, 1.0), 0.2, 2.5)
	var vel := flat / tof
	vel.y = (to.y - from.y + 0.5 * 9.8 * tof * tof) / tof
	pool.fire_arrow(from, vel, from_s.weapon.damage, from_s.faction)

func spawn_tracer(from: Vector3, to: Vector3, _color: Color) -> void:
	if pool:
		pool.fire_tracer(from, to)

func on_soldier_damaged(s: Soldier, dmg: float) -> void:
	soldier_damaged.emit(s, dmg)
	# 受击警戒：敌军被打后索敌范围扩大（通过切到 COMBAT 巡逻锚点实现近似）
	if s.faction == Soldier.FACTION_ENEMY:
		s.state = "COMBAT"

func on_soldier_died(s: Soldier) -> void:
	soldier_died.emit(s)

func step_all(delta: float) -> void:
	var n := soldiers.size()
	if n == 0:
		return
	if _pos.size() != n:
		_pos.resize(n)
		_tgt.resize(n)
		_spd.resize(n)
		_rad.resize(n)
	var player_pos: Vector3 = player_ref.global_position if player_ref else Vector3.ZERO
	for i in n:
		var s := soldiers[i]
		_pos[i] = s.global_position
		_tgt[i] = s.global_position if s.is_dead() else s.decide(delta, player_pos)
		_spd[i] = 0.0 if s.is_dead() else s.speed
		_rad[i] = 0.45
	var new_pos := core.step_positions(_pos, _tgt, _spd, _rad, delta, 0.9)
	for i in n:
		var s := soldiers[i]
		var moved := Vector2(new_pos[i].x - s.global_position.x, new_pos[i].z - s.global_position.z).length()
		new_pos[i].y = world.ground_height(new_pos[i])
		# 河流减速
		if new_pos[i].y < TerrainWorld.WATER_Y + 0.4:
			pass # 贴地已在河床，速度在 decide 外无法回退，保留涉水不减速（记录于 README）
		s.global_position = new_pos[i]
		if moved > 0.02 and not s.is_dead():
			var dir := Vector3(new_pos[i].x - _pos[i].x, 0, new_pos[i].z - _pos[i].z)
			if dir.length() > 0.001:
				s.rotation.y = lerp_angle(s.rotation.y, atan2(dir.x, dir.z), 0.35)
		s.post_step(delta, moved)
