class_name Soldier
extends Node3D

## 单个士兵：低模原语拼装（零贴图）、统一武器、简易状态机
## 状态：IDLE/PATROL/FOLLOW/MOVE(charge/hold point)/COMBAT/RETREAT/DEAD
## LimboAI 可用时由 UnitManager 挂 BTPlayer 驱动同一套状态变量；不可用时走内置 FSM。
## 两条路径写同一组字段，避免双份逻辑。

const FACTION_PLAYER := 0
const FACTION_ENEMY := 1

var faction := FACTION_ENEMY
var hp := 100.0
var max_hp := 100.0
var weapon: WeaponData
var speed := 3.4
var state := "PATROL"
var order := "follow" # 玩家小队指令: follow/charge/hold/retreat
var move_target := Vector3.ZERO
var has_move_target := false
var slot_offset := Vector3.ZERO # 冲锋/驻守阵型槽位（下令时由 HUD 分配）
var slot_yaw := 0.0
var _flee_t := 0.0
var target: Soldier = null
var home := Vector3.ZERO
var patrol_seed := 0.0
# LimboAI 行为树写入的意图（use_limbo 时敌军分支读取；否则走内置 FSM）
var use_limbo := false
var ai_intent := "patrol"
var ai_ticks := 0 # BT 任务执行计数（验证行为树真在跑）
var ai_target_pos := Vector3.ZERO
var selected := false
var unit_index := -1

var _world: TerrainWorld
var _manager: Node # UnitManager
var _attack_cd := 0.0
var _scan_t := 0.0
var _walk_phase := 0.0
var _body: MeshInstance3D
var _head: MeshInstance3D
var _leg_l: Node3D
var _leg_r: Node3D
var _arm_l: Node3D
var _arm_r: Node3D
var _pulse := 0.0
var _fall := -1.0 # 死亡倒地进度（-1 未死）
var elite := false
var armor := 0.0 # 平甲减伤（精锐 3），被 pierce 武器无视
var mounted := false # 骑兵（weapon.id == "lance" 时坐骑建模/高速）
var buff_t := 0.0 # 战吼增益剩余秒（移速 x1.3，UnitManager 读取）
var _horse_legs: Array[Node3D] = []
var _horse_body: MeshInstance3D = null
var _base_scale := 1.0
var last_attacker_faction := -1
var _weapon_mesh: MeshInstance3D
var _bar_bg: MeshInstance3D
var _bar_fg: MeshInstance3D
var _ring: MeshInstance3D
var _rng := RandomNumberGenerator.new()

static var _mat_cache := {}
# 类级共享网格（300 人时避免每人新建 Mesh 资源）
static var _mesh_body: CapsuleMesh = null
static var _mesh_head: SphereMesh = null
static var _mesh_bar: BoxMesh = null
static var _mesh_ring: CylinderMesh = null
static var _mesh_weapons := {}
static var _mesh_limb: BoxMesh = null
static var _mesh_torso: BoxMesh = null
static var _mesh_helm: SphereMesh = null
static var _mesh_blob: CylinderMesh = null
static var _mesh_helm_top: CylinderMesh = null
static var _mesh_brim: CylinderMesh = null
static var _mesh_foot: BoxMesh = null
static var _mesh_shield: BoxMesh = null
static var _mesh_chest: BoxMesh = null
static var _mesh_barrel: CylinderMesh = null
static var _metal_cache := {}

static func _shared_meshes() -> void:
	if _mesh_body != null:
		return
	_mesh_body = CapsuleMesh.new()
	_mesh_body.radius = 0.32
	_mesh_body.height = 1.15
	_mesh_head = SphereMesh.new()
	_mesh_head.radius = 0.21
	_mesh_head.height = 0.42
	_mesh_bar = BoxMesh.new()
	_mesh_bar.size = Vector3(0.9, 0.09, 0.02)
	_mesh_ring = CylinderMesh.new()
	_mesh_ring.top_radius = 0.62
	_mesh_ring.bottom_radius = 0.62
	_mesh_ring.height = 0.04
	var sizes := {WeaponData.Kind.MELEE: Vector3(0.05, 0.8, 0.12), WeaponData.Kind.BOW: Vector3(0.05, 1.05, 0.05), WeaponData.Kind.FIREARM: Vector3(0.07, 0.16, 0.9)}
	for k in sizes:
		var bm := BoxMesh.new()
		bm.size = sizes[k]
		_mesh_weapons[k] = bm
	_mesh_limb = BoxMesh.new()
	_mesh_limb.size = Vector3(0.15, 0.52, 0.15)
	_mesh_torso = BoxMesh.new()
	_mesh_torso.size = Vector3(0.52, 0.62, 0.3)
	_mesh_helm = SphereMesh.new()
	_mesh_helm.radius = 0.23
	_mesh_helm.height = 0.3
	_mesh_blob = CylinderMesh.new()
	_mesh_blob.top_radius = 0.48
	_mesh_blob.bottom_radius = 0.48
	_mesh_blob.height = 0.02
	_mesh_helm_top = CylinderMesh.new()
	_mesh_helm_top.top_radius = 0.06
	_mesh_helm_top.bottom_radius = 0.235
	_mesh_helm_top.height = 0.24
	_mesh_helm_top.radial_segments = 10
	_mesh_brim = CylinderMesh.new()
	_mesh_brim.top_radius = 0.30
	_mesh_brim.bottom_radius = 0.30
	_mesh_brim.height = 0.045
	_mesh_brim.radial_segments = 10
	_mesh_foot = BoxMesh.new()
	_mesh_foot.size = Vector3(0.17, 0.09, 0.28)
	_mesh_shield = BoxMesh.new()
	_mesh_shield.size = Vector3(0.07, 0.78, 0.52)
	_mesh_chest = BoxMesh.new()
	_mesh_chest.size = Vector3(0.56, 0.4, 0.06)
	_mesh_barrel = CylinderMesh.new()
	_mesh_barrel.top_radius = 0.035
	_mesh_barrel.bottom_radius = 0.035
	_mesh_barrel.height = 0.85
	_mesh_barrel.radial_segments = 8

static func _mat(color: Color) -> StandardMaterial3D:
	if _mat_cache.has(color):
		return _mat_cache[color]
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED if color.a < 0.99 else BaseMaterial3D.SHADING_MODE_PER_PIXEL
	m.roughness = 0.92
	_mat_cache[color] = m
	return m

static func _mat_metal(color: Color) -> StandardMaterial3D:
	if _metal_cache.has(color):
		return _metal_cache[color]
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.metallic = 0.85
	m.roughness = 0.38
	_metal_cache[color] = m
	return m

func setup(p_world: TerrainWorld, p_manager: Node, p_faction: int, p_weapon: WeaponData, pos: Vector3, p_index: int, p_elite: bool = false) -> void:
	elite = p_elite
	mounted = (p_weapon.id == "lance")
	if mounted:
		max_hp = 140.0
		hp = 140.0
		speed = 7.8
	if elite:
		armor = 3.0
		max_hp = 170.0
		hp = 170.0
		_base_scale = 1.1
		scale = Vector3.ONE * _base_scale
		p_weapon.damage *= 1.25
	_world = p_world
	_manager = p_manager
	faction = p_faction
	weapon = p_weapon
	unit_index = p_index
	home = pos
	patrol_seed = randf() * 100.0
	global_position = pos
	_rng.randomize()
	_build_visuals()

func _limb(parent: Node3D, x: float, y: float, color: Color) -> Node3D:
	var pivot := Node3D.new()
	pivot.position = Vector3(x, y, 0)
	var m := MeshInstance3D.new()
	m.mesh = _mesh_limb
	m.position = Vector3(0, -0.24, 0)
	m.material_override = _mat(color)
	pivot.add_child(m)
	if y < 1.0: # 腿：末端加鞋
		var foot := MeshInstance3D.new()
		foot.mesh = _mesh_foot
		foot.position = Vector3(0, -0.47, 0.05)
		foot.material_override = _mat(Color(0.16, 0.12, 0.09))
		pivot.add_child(foot)
	parent.add_child(pivot)
	return pivot

## 骑兵建模：马（体/颈/头/四腿枢轴/尾）+ 鞍 + 骑手上身（复用 _body/_arm_r/_head 供动画与武器挂载）
func _build_horse(team: Color, team_dark: Color) -> void:
	var coat := _mat(Color(0.42, 0.3, 0.2))
	var dark := _mat(Color(0.25, 0.18, 0.12))
	_horse_body = MeshInstance3D.new()
	var hbm := BoxMesh.new()
	hbm.size = Vector3(0.66, 0.66, 1.75)
	_horse_body.mesh = hbm
	_horse_body.position = Vector3(0, 1.08, 0)
	_horse_body.material_override = coat
	add_child(_horse_body)
	var neck := MeshInstance3D.new()
	var nm := BoxMesh.new()
	nm.size = Vector3(0.3, 0.85, 0.42)
	neck.mesh = nm
	neck.position = Vector3(0, 1.55, 0.95)
	neck.rotation.x = -0.7
	neck.material_override = coat
	add_child(neck)
	var mhead := MeshInstance3D.new()
	var mm2 := BoxMesh.new()
	mm2.size = Vector3(0.26, 0.32, 0.62)
	mhead.mesh = mm2
	mhead.position = Vector3(0, 1.95, 1.25)
	mhead.rotation.x = 0.5
	mhead.material_override = coat
	add_child(mhead)
	for ex in [-0.09, 0.09]: # 双耳
		var ear := MeshInstance3D.new()
		var em := BoxMesh.new()
		em.size = Vector3(0.07, 0.18, 0.07)
		ear.mesh = em
		ear.position = Vector3(ex, 2.18, 1.05)
		ear.material_override = dark
		add_child(ear)
	var tail := MeshInstance3D.new()
	var tm := BoxMesh.new()
	tm.size = Vector3(0.12, 0.8, 0.12)
	tail.mesh = tm
	tail.position = Vector3(0, 1.15, -0.95)
	tail.rotation.x = 0.5
	tail.material_override = dark
	add_child(tail)
	_horse_legs.clear()
	for lx in [-0.22, 0.22]:
		for lz in [0.62, -0.62]:
			var pivot := Node3D.new()
			pivot.position = Vector3(lx, 0.92, lz)
			var leg := MeshInstance3D.new()
			var lm := BoxMesh.new()
			lm.size = Vector3(0.13, 0.92, 0.13)
			leg.mesh = lm
			leg.position = Vector3(0, -0.44, 0)
			leg.material_override = coat if lz > 0.0 else dark
			pivot.add_child(leg)
			add_child(pivot)
			_horse_legs.append(pivot)
	# 鞍（队色）+ 骑手：腿静态跨鞍、躯干/臂/头复用人形件并整体抬高
	var saddle := MeshInstance3D.new()
	var sm := BoxMesh.new()
	sm.size = Vector3(0.6, 0.14, 0.7)
	saddle.mesh = sm
	saddle.position = Vector3(0, 1.47, -0.05)
	saddle.material_override = _mat(team)
	add_child(saddle)
	for lx in [-0.3, 0.3]:
		var rleg := MeshInstance3D.new()
		var rm := BoxMesh.new()
		rm.size = Vector3(0.14, 0.62, 0.14)
		rleg.mesh = rm
		rleg.position = Vector3(lx, 1.25, 0.12)
		rleg.rotation.x = -0.5
		rleg.material_override = _mat(Color(0.23, 0.2, 0.18))
		add_child(rleg)
	_body = MeshInstance3D.new()
	_body.mesh = _mesh_torso
	_body.position.y = 1.98
	_body.material_override = _mat(team)
	add_child(_body)
	_arm_l = _limb(self, -0.34, 2.22, team_dark)
	_arm_r = _limb(self, 0.34, 2.22, team_dark)
	_head = MeshInstance3D.new()
	_head.mesh = _mesh_head
	_head.position.y = 2.5
	_head.material_override = _mat(Color(0.92, 0.78, 0.65))
	add_child(_head)
	var helm := MeshInstance3D.new()
	helm.mesh = _mesh_helm_top
	helm.position.y = 2.64
	helm.material_override = _mat_metal(Color(0.62, 0.64, 0.68))
	add_child(helm)

func _build_visuals() -> void:
	_shared_meshes()
	var team_base := Color(0.25, 0.5, 1.0) if faction == FACTION_PLAYER else Color(0.9, 0.3, 0.25)
	var team := team_base.lightened([0.0, 0.07, -0.07][unit_index % 3]) # 个体色差，打破克隆感
	var team_dark := team.darkened(0.35)
	var pants := Color(0.23, 0.2, 0.18)
	# 脚下接触阴影（贴地黑 disc，解决悬浮感）
	var blob := MeshInstance3D.new()
	blob.mesh = _mesh_blob
	blob.position.y = 0.03
	blob.material_override = _mat(Color(0, 0, 0, 0.32))
	if mounted:
		blob.scale = Vector3(1.7, 1.0, 1.7)
	add_child(blob)
	if mounted:
		_build_horse(team, team_dark)
	# 双腿（枢轴摆动）
	if not mounted:
		_leg_l = _limb(self, -0.13, 0.74, pants)
		_leg_r = _limb(self, 0.13, 0.74, pants)
	if not mounted:
		# 躯干
		_body = MeshInstance3D.new()
		_body.mesh = _mesh_torso
		_body.position.y = 1.06
		_body.material_override = _mat(team)
		add_child(_body)
		# 胸甲（剑士金属/远程皮革）+ 腰带
		var chest := MeshInstance3D.new()
		chest.mesh = _mesh_chest
		chest.position = Vector3(0, 1.12, 0.16)
		if weapon.kind == WeaponData.Kind.MELEE:
			chest.material_override = _mat_metal(Color(0.58, 0.6, 0.64))
		else:
			chest.material_override = _mat(Color(0.35, 0.25, 0.16))
		add_child(chest)
		var belt := MeshInstance3D.new()
		var bm2 := BoxMesh.new()
		bm2.size = Vector3(0.54, 0.09, 0.32)
		belt.mesh = bm2
		belt.position.y = 0.78
		belt.material_override = _mat(Color(0.25, 0.18, 0.12))
		add_child(belt)
		# 双臂（右臂持武器）
		_arm_l = _limb(self, -0.34, 1.3, team_dark)
		_arm_r = _limb(self, 0.34, 1.3, team_dark)
		# 头 + 头盔
		_head = MeshInstance3D.new()
		_head.mesh = _mesh_head
		_head.position.y = 1.58
		_head.material_override = _mat(Color(0.92, 0.78, 0.65))
		add_child(_head)
		var helm := MeshInstance3D.new()
		helm.mesh = _mesh_helm_top
		helm.position.y = 1.72
		helm.material_override = _mat_metal(Color(0.62, 0.64, 0.68))
		add_child(helm)
		var brim := MeshInstance3D.new()
		brim.mesh = _mesh_brim
		brim.position.y = 1.615
		brim.material_override = _mat_metal(Color(0.5, 0.52, 0.56))
		add_child(brim)
		var crest := MeshInstance3D.new()
		var cm := BoxMesh.new()
		cm.size = Vector3(0.05, 0.12, 0.34)
		crest.mesh = cm
		crest.position.y = 1.88
		crest.material_override = _mat_metal(Color(0.9, 0.72, 0.25)) if elite else _mat(team)
		add_child(crest)
	# 武器挂右臂末端
	_weapon_mesh = MeshInstance3D.new()
	_weapon_mesh.mesh = _mesh_weapons[weapon.kind]
	_weapon_mesh.position = Vector3(0, -0.48, 0.12)
	_weapon_mesh.material_override = _mat(weapon.color)
	_arm_r.add_child(_weapon_mesh)
	if weapon.kind == WeaponData.Kind.FIREARM:
		_weapon_mesh.material_override = _mat(Color(0.3, 0.2, 0.12))
		var barrel := MeshInstance3D.new()
		barrel.mesh = _mesh_barrel
		barrel.rotation_degrees.x = 90.0
		barrel.position = Vector3(0, -0.48, 0.45)
		barrel.material_override = _mat_metal(Color(0.25, 0.25, 0.28))
		_arm_r.add_child(barrel)
	elif weapon.id == "crossbow":
		# 弩：横置弩臂 + 短弩身
		_weapon_mesh.rotation_degrees.z = 90.0
		_weapon_mesh.material_override = _mat(Color(0.35, 0.25, 0.15))
		var stock := MeshInstance3D.new()
		var stm := BoxMesh.new()
		stm.size = Vector3(0.07, 0.09, 0.62)
		stock.mesh = stm
		stock.position = Vector3(0, -0.48, 0.3)
		stock.material_override = _mat(Color(0.4, 0.28, 0.15))
		_arm_r.add_child(stock)
	elif weapon.kind == WeaponData.Kind.BOW:
		_weapon_mesh.material_override = _mat(Color(0.4, 0.28, 0.15))
		for sgn in [-1.0, 1.0]:
			var seg := MeshInstance3D.new()
			var sm := BoxMesh.new()
			sm.size = Vector3(0.045, 0.55, 0.045)
			seg.mesh = sm
			seg.position = Vector3(0, -0.48 + sgn * 0.62, 0.12)
			seg.rotation_degrees.x = sgn * 18.0
			seg.material_override = _mat(Color(0.4, 0.28, 0.15))
			_arm_r.add_child(seg)
	if weapon.id == "spear" or weapon.id == "lance":
		# 长矛/骑枪：加长杆身 + 金属矛尖（替换剑形网格）
		var sm := BoxMesh.new()
		sm.size = Vector3(0.045, 2.6 if weapon.id == "lance" else 1.9, 0.045)
		_weapon_mesh.mesh = sm
		_weapon_mesh.position = Vector3(0, -1.3 if weapon.id == "lance" else -0.95, 0.12)
		_weapon_mesh.material_override = _mat(Color(0.5, 0.36, 0.2))
		var st := MeshInstance3D.new()
		var stm := CylinderMesh.new()
		stm.top_radius = 0.0
		stm.bottom_radius = 0.04
		stm.height = 0.3
		stm.radial_segments = 6
		st.mesh = stm
		st.position = Vector3(0, -2.65 if weapon.id == "lance" else -1.95, 0.12)
		st.material_override = _mat_metal(Color(0.8, 0.82, 0.86))
		_arm_r.add_child(st)
	elif weapon.kind == WeaponData.Kind.MELEE:
		_weapon_mesh.material_override = _mat_metal(Color(0.78, 0.8, 0.84))
		var shield: MeshInstance3D = null
		if weapon.id != "spear":
			shield = MeshInstance3D.new()
		shield.mesh = _mesh_shield
		shield.position = Vector3(-0.1, -0.3, 0.05)
		shield.material_override = _mat(team_dark)
		_arm_l.add_child(shield)
		var boss := MeshInstance3D.new()
		var bom := BoxMesh.new()
		bom.size = Vector3(0.05, 0.2, 0.2)
		boss.mesh = bom
		boss.position = Vector3(-0.15, -0.3, 0.05)
		boss.material_override = _mat_metal(Color(0.7, 0.72, 0.76))
		_arm_l.add_child(boss)
		var guard := MeshInstance3D.new()
		var gm := BoxMesh.new()
		gm.size = Vector3(0.2, 0.05, 0.16)
		guard.mesh = gm
		guard.position = Vector3(0, -0.48, 0.12)
		guard.material_override = _mat(Color(0.85, 0.7, 0.3))
		_arm_r.add_child(guard)
	# 兵种标记：弓兵箭囊 / 枪兵帽 / 剑士肩甲
	var mark := MeshInstance3D.new()
	var mb := BoxMesh.new()
	match weapon.kind:
		WeaponData.Kind.BOW:
			mb.size = Vector3(0.22, 0.5, 0.14)
			mark.position = Vector3(0, 1.1, -0.24)
			mark.material_override = _mat(Color(0.4, 0.28, 0.15))
		WeaponData.Kind.FIREARM:
			mb.size = Vector3(0.46, 0.08, 0.46)
			mark.position = Vector3(0, 1.72, 0)
			mark.material_override = _mat(Color(0.2, 0.22, 0.3))
		_:
			mb.size = Vector3(0.62, 0.12, 0.4)
			mark.position = Vector3(0, 1.34, 0)
			mark.material_override = _mat(Color(0.75, 0.77, 0.8))
	mark.mesh = mb
	add_child(mark)
	# 血条
	_bar_bg = MeshInstance3D.new()
	_bar_bg.mesh = _mesh_bar
	_bar_bg.position.y = 2.15
	_bar_bg.material_override = _mat(Color(0.25, 0.05, 0.05, 0.9))
	add_child(_bar_bg)
	_bar_fg = MeshInstance3D.new()
	_bar_fg.mesh = _mesh_bar
	_bar_fg.position.y = 2.15
	_bar_fg.material_override = _mat(Color(0.3, 0.95, 0.35, 0.95))
	add_child(_bar_fg)
	# 选中圈
	_ring = MeshInstance3D.new()
	_ring.mesh = _mesh_ring
	_ring.position.y = 0.05
	_ring.material_override = _mat(Color(0.4, 1.0, 0.5, 0.85))
	_ring.visible = false
	add_child(_ring)

static var _cam_cache: Camera3D = null
static var _cam_frame := -1

func _cached_camera() -> Camera3D:
	var f := Engine.get_process_frames()
	if _cam_frame != f:
		_cam_frame = f
		_cam_cache = get_viewport().get_camera_3d() if is_inside_tree() else null
	return _cam_cache

func is_dead() -> bool:
	return hp <= 0.0

func take_damage(dmg: float, from_faction: int, pierce: bool = false) -> void:
	if is_dead():
		return
	last_attacker_faction = from_faction
	hp -= maxf(dmg - (0.0 if pierce else armor), 1.0)
	_pulse = 1.0
	if _manager != null and _manager.has_method("on_soldier_damaged"):
		_manager.on_soldier_damaged(self, dmg)
	if hp <= 0.0:
		state = "DEAD"
		_fall = 0.0 # post_step 中渐进倒地（替代瞬间翻转）
		position.y = _world.ground_height(global_position) + 0.25
		_bar_bg.visible = false
		_bar_fg.visible = false
		if _manager != null and _manager.has_method("on_soldier_died"):
			_manager.on_soldier_died(self)

## 由 UnitManager 每帧调用（位置最终由 UnitCore 批量步进写回，这里只做决策与朝向/动画）
func decide(delta: float, player_pos: Vector3) -> Vector3:
	if is_dead():
		return global_position
	buff_t = maxf(buff_t - delta, 0.0)
	_attack_cd = maxf(_attack_cd - delta, 0.0)
	_scan_t -= delta
	if _scan_t <= 0.0:
		_scan_t = 0.25 + _rng.randf_range(0.0, 0.1)
		target = _manager.nearest_enemy(self, weapon.range_m + 26.0) if _manager else null
	var desired := global_position
	var want_state := state
	if target != null and is_instance_valid(target) and not target.is_dead():
		var d := global_position.distance_to(target.global_position)
		if d <= weapon.range_m + 0.4:
			want_state = "COMBAT"
			_face(target.global_position, delta)
			if _attack_cd <= 0.0:
				_attack_cd = 1.0 / maxf(weapon.attacks_per_sec, 0.05)
				_do_attack(target)
			desired = global_position
		else:
			want_state = "COMBAT"
			# 远程兵种风筝：目标贴得太近时后撤保持距离
			if weapon.kind != WeaponData.Kind.MELEE and d < weapon.range_m * 0.45:
				var away: Vector3 = global_position - target.global_position
				away.y = 0
				desired = global_position + away.normalized() * 6.0
			else:
				desired = target.global_position
	elif faction == FACTION_ENEMY and hp < 22.0:
		# 残血溃逃：远离战场回据点，脱战 4 秒后恢复（仅敌军，制造追击/放跑的战场感）
		_flee_t = 4.0
		want_state = "RETREAT"
		desired = home
	elif _flee_t > 0.0:
		_flee_t -= delta
		want_state = "RETREAT"
		desired = home
	elif faction == FACTION_PLAYER:
		match order:
			"follow":
				want_state = "FOLLOW"
				desired = _manager.formation_target(self, player_pos) if _manager else player_pos
			"charge":
				want_state = "MOVE"
				desired = (move_target + slot_offset.rotated(Vector3.UP, slot_yaw)) if has_move_target else player_pos
			"hold":
				want_state = "MOVE"
				desired = (move_target + slot_offset.rotated(Vector3.UP, slot_yaw)) if has_move_target else global_position
			"retreat":
				want_state = "RETREAT"
				desired = home
	else:
		# 敌军：据点巡逻，超出据点半径则回防。
		# LimboAI 已挂接时巡逻锚点由行为树（BTPatrol）写入 ai_target_pos；
		# 未挂接时用内置等价公式。战斗目标仍走上方统一索敌，避免双份逻辑。
		want_state = "PATROL"
		if use_limbo:
			desired = ai_target_pos
		else:
			var t := Time.get_ticks_msec() / 1000.0 + patrol_seed
			var anchor := home + Vector3(sin(t * 0.11) * 16.0, 0, cos(t * 0.09) * 16.0)
			if global_position.distance_to(home) > 60.0:
				anchor = home
			desired = anchor
	state = want_state
	# 据点回血：站在己方据点半径内缓慢恢复
	if hp < max_hp:
		for h in _manager_strongholds():
			if h.owner_faction == faction and global_position.distance_to(h.global_position) <= h.radius:
				hp = minf(hp + 3.0 * delta, max_hp)
				break
	desired.y = _world.ground_height(desired)
	return desired

func _manager_strongholds() -> Array:
	if _manager != null and _manager.has_method("get_strongholds"):
		return _manager.get_strongholds()
	return []

func _do_attack(t: Soldier) -> void:
	match weapon.ballistic:
		WeaponData.Ballistic.HITSCAN:
			# 保守实现：瞬时射线 + 固定命中（注明：未做逐弹道物理/遮挡，见 README）
			if _arm_r: _arm_r.rotation.x = -1.1
			if global_position.distance_to(t.global_position) <= weapon.range_m:
				t.take_damage(weapon.damage * _rng.randf_range(0.85, 1.15), faction, weapon.pierce)
				if _manager: _manager.spawn_tracer(global_position + Vector3(0, 1.4, 0), t.global_position + Vector3(0, 1.2, 0), weapon.color)
		WeaponData.Ballistic.PROJECTILE_GRAVITY:
			if _arm_r: _arm_r.rotation.x = -0.85
			if _manager: _manager.spawn_arrow(self, t)
		_:
			var mdmg := weapon.damage * _rng.randf_range(0.85, 1.15)
			if mounted:
				mdmg *= 1.3 # 骑兵冲锋加成
			t.take_damage(mdmg, faction, weapon.pierce)
			if _arm_r: _arm_r.rotation.x = -1.5
			if _manager: _manager.spawn_tracer(global_position + Vector3(0, 1.35, 0), t.global_position + Vector3(0, 1.1, 0), Color(0.9, 0.95, 1.0)) # 挥剑弧光

func _face(pos: Vector3, delta: float) -> void:
	var to: Vector3 = pos - global_position
	to.y = 0
	if to.length() < 0.01:
		return
	var target_yaw := atan2(to.x, to.z)
	rotation.y = lerp_angle(rotation.y, target_yaw, minf(delta * 8.0, 1.0))

func _anim_horse(delta: float, moved: float) -> void:
	if moved > 0.01:
		_walk_phase += delta * 11.0
		var s1 := sin(_walk_phase) * 0.55
		if _horse_legs.size() == 4:
			_horse_legs[0].rotation.x = s1
			_horse_legs[3].rotation.x = s1
			_horse_legs[1].rotation.x = -s1
			_horse_legs[2].rotation.x = -s1
		if _horse_body:
			_horse_body.position.y = 1.08 + absf(sin(_walk_phase)) * 0.045
		if _body:
			_body.position.y = 1.98 + absf(sin(_walk_phase)) * 0.05
	if _arm_r:
		var target := -1.15 if state == "COMBAT" else -0.35 # 战斗时骑枪放平前指
		_arm_r.rotation.x = lerpf(_arm_r.rotation.x, target, 0.12)

## UnitManager 写回位置后更新朝向/走路摆动/血条
func post_step(delta: float, moved: float) -> void:
	if is_dead():
		if _fall >= 0.0 and _fall < 1.0:
			_fall = minf(_fall + delta * 2.8, 1.0)
			var e := 1.0 - (1.0 - _fall) * (1.0 - _fall)
			rotation.z = deg_to_rad(84.0) * e
		return
	if mounted:
		_anim_horse(delta, moved)
	elif moved > 0.01:
		_walk_phase += delta * 9.0
		var sw := sin(_walk_phase) * 0.55
		if _leg_l:
			_leg_l.rotation.x = sw
			_leg_r.rotation.x = -sw
			_arm_l.rotation.x = -sw * 0.8
			_arm_r.rotation.x = lerpf(_arm_r.rotation.x, sw * 0.8, 0.4)
		_body.position.y = 1.06 + absf(sin(_walk_phase)) * 0.05
	else:
		if _leg_l:
			_leg_l.rotation.x = lerpf(_leg_l.rotation.x, 0.0, 0.2)
			_leg_r.rotation.x = lerpf(_leg_r.rotation.x, 0.0, 0.2)
			_arm_l.rotation.x = lerpf(_arm_l.rotation.x, 0.0, 0.2)
			_arm_r.rotation.x = lerpf(_arm_r.rotation.x, 0.0, 0.12)
	# 受击脉冲（缩放反馈，替代逐人材质闪烁）
	if _pulse > 0.0:
		_pulse = maxf(_pulse - delta * 5.0, 0.0)
		var sc := _base_scale * (1.0 + 0.08 * _pulse)
		scale = Vector3(sc, sc, sc)
	elif scale != Vector3.ONE * _base_scale:
		scale = Vector3.ONE * _base_scale
	_ring.visible = selected
	var frac := clampf(hp / max_hp, 0.0, 1.0)
	_bar_fg.scale.x = maxf(frac, 0.001)
	_bar_fg.position.x = -(1.0 - frac) * 0.45
	# 血条恒朝相机；远距 LOD：>130m 不摆肢体、满血隐藏血条（post_step 开头已算摆动则跳过）
	var cam := _cached_camera()
	if cam:
		var cam_dist := cam.global_position.distance_to(global_position)
		if cam_dist > 130.0:
			_bar_bg.visible = false
			_bar_fg.visible = false
			if _ring: _ring.visible = selected
			return
		var show_bar := hp < max_hp or cam_dist < 60.0
		_bar_bg.visible = show_bar
		_bar_fg.visible = show_bar
		var gp := global_position + Vector3(0, 2.15, 0)
		_bar_bg.global_position = gp
		_bar_fg.global_position = gp + (cam.global_transform.basis.x * -(1.0 - frac) * 0.45)
		_bar_bg.look_at(cam.global_position, Vector3.UP)
		_bar_fg.look_at(cam.global_position, Vector3.UP)
	if _ring:
		_ring.visible = selected
