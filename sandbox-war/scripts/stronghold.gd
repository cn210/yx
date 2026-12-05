class_name Stronghold
extends Node3D

## 据点：原语建筑（村庄/堡垒/哨塔，零贴图）+ 占领判定（半径内阵营人数优势持续 5 秒易主）。

var display_name := "据点"
var owner_faction := 1 # 0 玩家 1 敌方 -1 中立
var radius := 22.0
var _hold_time := 0.0
var contest_faction := -1 # 正在夺点的阵营
var contest_frac := 0.0 # 0..1 夺点进度
var _flag_mat: StandardMaterial3D
var _ring_mat: StandardMaterial3D
var _flag: MeshInstance3D

func setup(p_name: String, pos: Vector3, world: TerrainWorld, kind: String) -> void:
	display_name = p_name
	global_position = Vector3(pos.x, world.ground_height(pos), pos.z)
	_build(kind)

func _box(size: Vector3, pos: Vector3, color: Color, parent: Node3D = null) -> MeshInstance3D:
	if parent == null:
		parent = self
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	mi.position = pos
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	mi.material_override = m
	parent.add_child(mi)
	return mi

func _build(kind: String) -> void:
	var stone := Color(0.55, 0.53, 0.5)
	var wood := Color(0.45, 0.32, 0.18)
	var roof := Color(0.6, 0.25, 0.15)
	match kind:
		"fort":
			_box(Vector3(14, 5, 1.2), Vector3(0, 2.5, -7), stone)
			_box(Vector3(14, 5, 1.2), Vector3(0, 2.5, 7), stone)
			_box(Vector3(1.2, 5, 14), Vector3(-7, 2.5, 0), stone)
			_box(Vector3(1.2, 5, 14), Vector3(7, 2.5, 0), stone)
			# 城门（南墙开口意象：双柱+门楣，中央留空用双段墙实现）
			_box(Vector3(4.5, 5, 1.2), Vector3(-4.75, 2.5, 7), stone)
			_box(Vector3(4.5, 5, 1.2), Vector3(4.75, 2.5, 7), stone)
			_box(Vector3(5.0, 1.2, 1.4), Vector3(0, 4.6, 7), wood)
			for cx in [-7.0, 7.0]:
				for cz in [-7.0, 7.0]:
					_box(Vector3(2.4, 9, 2.4), Vector3(cx, 4.5, cz), stone)
					var cone := MeshInstance3D.new()
					var cm := CylinderMesh.new()
					cm.top_radius = 0.05
					cm.bottom_radius = 2.1
					cm.height = 2.6
					cone.mesh = cm
					cone.position = Vector3(cx, 10.3, cz)
					var cmat := StandardMaterial3D.new()
					cmat.albedo_color = roof
					cone.material_override = cmat
					add_child(cone)
			_box(Vector3(6, 4, 6), Vector3(0, 2, 0), wood)
			_box(Vector3(7.5, 0.6, 7.5), Vector3(0, 4.3, 0), roof)
		"tower":
			_box(Vector3(3.2, 13, 3.2), Vector3(0, 6.5, 0), stone)
			_box(Vector3(4.6, 0.7, 4.6), Vector3(0, 13.3, 0), wood)
			_box(Vector3(5.2, 1.8, 5.2), Vector3(0, 14.5, 0), roof)
		_: # village
			for i in 5:
				var a := TAU * float(i) / 5.0
				var hx := cos(a) * 9.0
				var hz := sin(a) * 9.0
				var h := Node3D.new()
				h.position = Vector3(hx, 0, hz)
				h.rotation.y = a
				add_child(h)
				_box(Vector3(4, 2.6, 3.4), Vector3(0, 1.3, 0), Color(0.75, 0.68, 0.55), h)
				_box(Vector3(4.8, 0.5, 4.2), Vector3(0, 2.9, 0), roof, h)
				_box(Vector3(0.5, 1.1, 0.5), Vector3(1.2, 3.4, 0.8), stone, h) # 烟囱
				_box(Vector3(0.9, 1.4, 0.1), Vector3(0, 0.9, 1.75), wood, h) # 门
			# 中央水井
			var well := MeshInstance3D.new()
			var wm := CylinderMesh.new()
			wm.top_radius = 0.9
			wm.bottom_radius = 0.9
			wm.height = 0.9
			well.mesh = wm
			well.position.y = 0.45
			var wmat := StandardMaterial3D.new()
			wmat.albedo_color = stone
			well.material_override = wmat
			add_child(well)
	# 占领圈：贴地薄 disc，颜色随归属，争夺时加亮（纯几何，无贴图）
	var ring := MeshInstance3D.new()
	var disc := CylinderMesh.new()
	disc.top_radius = radius
	disc.bottom_radius = radius
	disc.height = 0.06
	ring.mesh = disc
	ring.position.y = 0.12
	_ring_mat = StandardMaterial3D.new()
	_ring_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	_ring_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_ring_mat.albedo_color = Color(0.95, 0.35, 0.3, 0.16)
	ring.material_override = _ring_mat
	add_child(ring)
	# 旗杆 + 旗（颜色随 owner_faction 变）
	var pole := MeshInstance3D.new()
	var cyl := CylinderMesh.new()
	cyl.top_radius = 0.07
	cyl.bottom_radius = 0.07
	cyl.height = 8.0
	pole.mesh = cyl
	pole.position = Vector3(0, 4, 0)
	add_child(pole)
	_flag = MeshInstance3D.new()
	var fb := BoxMesh.new()
	fb.size = Vector3(1.9, 1.1, 0.05)
	_flag.mesh = fb
	_flag.position = Vector3(1.0, 7.3, 0)
	_flag_mat = StandardMaterial3D.new()
	_flag_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_flag_mat.albedo_color = Color(0.95, 0.35, 0.3)
	_flag.material_override = _flag_mat
	add_child(_flag)

## 返回是否刚易主
func tick(delta: float, manager: UnitManager) -> bool:
	if _flag:
		var t := Time.get_ticks_msec() / 1000.0
		_flag.rotation.y = sin(t * 2.2 + global_position.x) * 0.28
		_flag.position.y = 7.3 + sin(t * 3.1 + global_position.z) * 0.06
	var mine := 0
	var theirs := 0
	for s in manager.soldiers:
		if s.is_dead():
			continue
		# 守军回防：据点被夺时，周边本方士兵把巡逻锚点收缩到旗点
		if contest_faction != -1 and contest_faction != owner_faction and s.faction == owner_faction 				and s.global_position.distance_to(global_position) <= 48.0:
			s.home = global_position
		if s.global_position.distance_to(global_position) <= radius:
			if s.faction == 0:
				mine += 1
			else:
				theirs += 1
	var attacker := -2
	if mine > theirs + 2:
		attacker = 0
	elif theirs > mine + 2:
		attacker = 1
	if _ring_mat:
		var base_col := Color(0.3, 0.6, 1) if owner_faction == 0 else Color(0.95, 0.35, 0.3)
		var contested := contest_faction != -1 and contest_faction != owner_faction
		_ring_mat.albedo_color = Color(base_col.r, base_col.g, base_col.b, 0.34 if contested else 0.16)
	if attacker != -2 and attacker != owner_faction:
		_hold_time += delta
		contest_faction = attacker
		contest_frac = clampf(_hold_time / 5.0, 0.0, 1.0)
		if _hold_time >= 5.0:
			owner_faction = attacker
			_hold_time = 0.0
			_flag_mat.albedo_color = Color(0.3, 0.6, 1) if owner_faction == 0 else Color(0.95, 0.35, 0.3)
			return true
	else:
		_hold_time = maxf(_hold_time - delta, 0.0)
		contest_frac = clampf(_hold_time / 5.0, 0.0, 1.0)
		if _hold_time <= 0.0:
			contest_faction = -1
	return false
