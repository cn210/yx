class_name UnitManager
extends Node3D

## 单位总管：生成/持有全部士兵，批量调用 UnitCore 步进位置（GDScript 只做决策+贴地）。
## 100 人同屏目标：决策分帧错峰扫描，位置步进一次数组调用。

signal soldier_damaged(soldier: Soldier, damage: float)
signal soldier_died(soldier: Soldier)

var world: TerrainWorld
var strongholds_ref: Array = []

func get_strongholds() -> Array:
	return strongholds_ref
var pool: ProjectilePool
var core := UnitCoreWrapper.new()
var soldiers: Array[Soldier] = []
var player_ref: Node3D
var limbo_used := false

var deaths := 0
var kills := [0, 0] # 按击杀方阵营计
var perf_step_ms := 0.0
var _perf_calls := 0
var _perf_accum_ms := 0.0
var total_damage := 0.0
var _corpse_t := 0.0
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

func spawn_soldier(faction: int, weapon: WeaponData, pos: Vector3, elite: bool = false) -> Soldier:
	var s := Soldier.new()
	add_child(s)
	pos.y = world.ground_height(pos)
	s.setup(world, self, faction, weapon, pos, soldiers.size(), elite)
	soldiers.append(s)
	_squad_dirty = true
	_try_attach_limbo(s)
	return s

var _form_cache := {}
var _squad_cache: Array[Soldier] = []
var _squad_dirty := true
var _limbo_tree: Resource = null
var _limbo_probed := false

## LimboAI：首次生成士兵时探测并以代码构建行为树
##   Selector
##   ├─ Sequence[BTSense]  感知到敌人 -> 写 ai_intent=combat
##   └─ Sequence[BTPatrol] 无敌人     -> 写巡逻锚点
## 构建成功后给每个敌军士兵挂 BTPlayer；任何一步失败则全体走内置 FSM。
func _try_attach_limbo(s: Soldier) -> void:
	if s.faction != Soldier.FACTION_ENEMY:
		return
	if not _limbo_probed:
		_limbo_probed = true
		_limbo_tree = _build_limbo_tree()
		limbo_used = _limbo_tree != null
		print("[LimboAI] behavior tree built: ", limbo_used)
	if _limbo_tree == null:
		return
	var bt_player: Object = ClassDB.instantiate("BTPlayer")
	if bt_player == null:
		_limbo_tree = null
		limbo_used = false
		return
	bt_player.set("behavior_tree", _limbo_tree)
	# 运行时生成节点无 owner，BTPlayer 无法推断 scene root，必须显式给 hint 才会初始化
	var sr := get_tree().current_scene
	if sr != null and bt_player.has_method("set_scene_root_hint"):
		bt_player.call("set_scene_root_hint", sr)
	s.add_child(bt_player as Node)
	s.use_limbo = true

func _build_limbo_tree() -> Resource:
	for cls in ["BehaviorTree", "BTPlayer", "BTSelector", "BTSequence"]:
		if not ClassDB.class_exists(cls):
			return null
	var sense_script: GDScript = load("res://scripts/ai/bt_sense.gd")
	var patrol_script: GDScript = load("res://scripts/ai/bt_patrol.gd")
	if sense_script == null or patrol_script == null:
		return null
	var sense_task: Object = sense_script.new()
	var patrol_task: Object = patrol_script.new()
	if sense_task == null or patrol_task == null:
		return null
	var seq_combat: Object = ClassDB.instantiate("BTSequence")
	var seq_patrol: Object = ClassDB.instantiate("BTSequence")
	var root: Object = ClassDB.instantiate("BTSelector")
	if seq_combat == null or seq_patrol == null or root == null:
		return null
	if not seq_combat.has_method("add_child") or not root.has_method("add_child"):
		return null
	seq_combat.add_child(sense_task)
	seq_patrol.add_child(patrol_task)
	root.add_child(seq_combat)
	root.add_child(seq_patrol)
	var bt: Object = ClassDB.instantiate("BehaviorTree")
	if bt == null:
		return null
	bt.set("root_task", root)
	return bt as Resource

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
	# 设计决策：敌军只索敌士兵，不围殴玩家本体（玩家血量独立，见 README）
	return best

func soldier_at(pos: Vector3, shooter_faction: int, radius: float) -> Soldier:
	for s in soldiers:
		if s.faction == shooter_faction or s.is_dead():
			continue
		var c := s.global_position + Vector3(0, 1.1, 0)
		if pos.distance_to(c) <= radius + 0.35:
			return s
	return null

func _get_squad() -> Array[Soldier]:
	if _squad_dirty:
		_squad_dirty = false
		_squad_cache.clear()
		for o in soldiers:
			if o.faction == Soldier.FACTION_PLAYER and not o.is_dead():
				_squad_cache.append(o)
	return _squad_cache

func formation_target(s: Soldier, player_pos: Vector3) -> Vector3:
	# 玩家小队在玩家身后成 6 列松散阵型；冲锋时阵型由 move_target 直接给出
	var squad := _get_squad()
	var idx := squad.find(s)
	if idx < 0:
		return player_pos
	var tight := s.order == "charge"
	var spacing := 1.1 if tight else 1.9
	var cols := 6
	var key := "%d_%s" % [squad.size(), str(tight)]
	if not _form_cache.has(key):
		_form_cache[key] = core.compute_formation(squad.size(), cols, spacing)
	var offsets: PackedVector3Array = _form_cache[key]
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
	pool.fire_arrow(from, vel, from_s.weapon.damage, from_s.faction, from_s.weapon.pierce)

func spawn_tracer(from: Vector3, to: Vector3, _color: Color) -> void:
	if pool:
		pool.fire_tracer(from, to)

func on_soldier_damaged(s: Soldier, dmg: float) -> void:
	total_damage += dmg
	soldier_damaged.emit(s, dmg)
	# 受击警戒：敌军被打后索敌范围扩大（通过切到 COMBAT 巡逻锚点实现近似）
	if s.faction == Soldier.FACTION_ENEMY:
		s.state = "COMBAT"

func on_soldier_died(s: Soldier) -> void:
	deaths += 1
	if s.last_attacker_faction >= 0 and s.last_attacker_faction != s.faction:
		kills[s.last_attacker_faction] += 1
	_squad_dirty = true
	soldier_died.emit(s)

## 尸体 8 秒后沉入地面并释放，避免长局积累
func cleanup_corpses(delta: float) -> void:
	_corpse_t += delta
	if _corpse_t < 1.0:
		return
	_corpse_t = 0.0
	for i in range(soldiers.size() - 1, -1, -1):
		var s := soldiers[i]
		if s.is_dead():
			s.set_meta("corpse_age", float(s.get_meta("corpse_age", 0.0)) + 1.0)
			if float(s.get_meta("corpse_age", 0.0)) > 8.0:
				soldiers.remove_at(i)
				_squad_dirty = true
				s.queue_free()
	# 数组尺寸变化后强制重建批量缓冲
	if _pos.size() != soldiers.size():
		_pos.resize(soldiers.size())
		_tgt.resize(soldiers.size())
		_spd.resize(soldiers.size())
		_rad.resize(soldiers.size())

func step_all(delta: float) -> void:
	cleanup_corpses(delta)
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
		if s.faction == Soldier.FACTION_PLAYER and s.order == "charge":
			_spd[i] *= 1.25 # 冲锋提速
		if s.buff_t > 0.0:
			_spd[i] *= 1.3 # 战吼增益
		# 掉队追赶：离目标超过 12m 时加速，避免玩家疾跑甩掉小队
		if not s.is_dead() and _tgt[i].distance_squared_to(_pos[i]) > 144.0:
			_spd[i] *= 1.45
		# 涉水减速：脚下地面低于水面+0.3 视为在河中，速度 55%
		if not s.is_dead() and world.ground_height(s.global_position) < TerrainWorld.WATER_Y + 0.3:
			_spd[i] *= 0.55
		_rad[i] = 0.45
	var _t0 := Time.get_ticks_usec()
	var new_pos := core.step_positions(_pos, _tgt, _spd, _rad, delta, 0.9)
	_perf_accum_ms += float(Time.get_ticks_usec() - _t0) / 1000.0
	_perf_calls += 1
	perf_step_ms = _perf_accum_ms / float(maxi(_perf_calls, 1))
	for i in n:
		var s := soldiers[i]
		var moved := Vector2(new_pos[i].x - s.global_position.x, new_pos[i].z - s.global_position.z).length()
		new_pos[i].x = clampf(new_pos[i].x, -745.0, 745.0)
		new_pos[i].z = clampf(new_pos[i].z, -745.0, 745.0)
		new_pos[i].y = world.ground_height(new_pos[i])
		s.global_position = new_pos[i]
		if moved > 0.02 and not s.is_dead():
			var dir := Vector3(new_pos[i].x - _pos[i].x, 0, new_pos[i].z - _pos[i].z)
			if dir.length() > 0.001:
				s.rotation.y = lerp_angle(s.rotation.y, atan2(dir.x, dir.z), 0.35)
		s.post_step(delta, moved)
