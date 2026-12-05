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
var _pennants: Array[MeshInstance3D] = []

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
	mi.material_override = _mat(color)
	parent.add_child(mi)
	return mi

static var _mat_cache := {}

static func _mat(color: Color) -> StandardMaterial3D:
	if _mat_cache.has(color):
		return _mat_cache[color]
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = 0.95
	_mat_cache[color] = m
	return m

func _cyl(top_r: float, bot_r: float, h: float, pos: Vector3, color: Color, parent: Node3D = null) -> MeshInstance3D:
	if parent == null:
		parent = self
	var mi := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = top_r
	cm.bottom_radius = bot_r
	cm.height = h
	cm.radial_segments = 12
	mi.mesh = cm
	mi.position = pos
	mi.material_override = _mat(color)
	parent.add_child(mi)
	return mi

func _build(kind: String) -> void:
	_flag_mat = StandardMaterial3D.new()
	_flag_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_flag_mat.albedo_color = Color(0.95, 0.35, 0.3)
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
			# 城墙垛口（四面等距小石块）
			for k in 7:
				var off := -6.0 + float(k) * 2.0
				_box(Vector3(0.9, 0.7, 0.5), Vector3(off, 5.35, -7.3), stone)
				_box(Vector3(0.9, 0.7, 0.5), Vector3(off, 5.35, 7.3), stone)
				_box(Vector3(0.5, 0.7, 0.9), Vector3(-7.3, 5.35, off), stone)
				_box(Vector3(0.5, 0.7, 0.9), Vector3(7.3, 5.35, off), stone)
			# 城门双扇木门（半开）
			var dl := _box(Vector3(1.6, 3.4, 0.18), Vector3(-1.5, 1.7, 7.6), wood)
			dl.rotation.y = 0.5
			var dr := _box(Vector3(1.6, 3.4, 0.18), Vector3(1.5, 1.7, 7.6), wood)
			dr.rotation.y = -0.5
			# 角楼三角旗（与主旗共材质，随归属变色）
			for cx in [-7.0, 7.0]:
				for cz in [-7.0, 7.0]:
					var pen := MeshInstance3D.new()
					var pm := BoxMesh.new()
					pm.size = Vector3(0.9, 0.5, 0.04)
					pen.mesh = pm
					pen.position = Vector3(cx + 0.45, 12.2, cz)
					pen.material_override = _flag_mat
					add_child(pen)
					_pennants.append(pen)
			# 石板广场
			_cyl(10.5, 10.5, 0.08, Vector3(0, 0.04, 0), Color(0.48, 0.46, 0.43))
			# 木瞭望台（四腿+平台+小顶）
			for lx in [-0.9, 0.9]:
				for lz in [-0.9, 0.9]:
					_box(Vector3(0.22, 6.0, 0.22), Vector3(4.5 + lx, 3.0, -4.5 + lz), wood)
			_box(Vector3(2.6, 0.25, 2.6), Vector3(4.5, 6.1, -4.5), wood)
			_cyl(0.05, 1.9, 1.4, Vector3(4.5, 6.9, -4.5), roof)
			# 粮仓（圆筒+锥顶+横梁纹）
			_cyl(1.6, 1.7, 2.6, Vector3(-4.2, 1.3, -4.0), Color(0.6, 0.48, 0.3))
			_cyl(0.05, 2.1, 1.3, Vector3(-4.2, 3.25, -4.0), roof)
			_box(Vector3(3.3, 0.25, 0.3), Vector3(-4.2, 1.9, -2.55), wood)
		"tower":
			_cyl(3.4, 3.8, 0.5, Vector3(0, 0.25, 0), Color(0.48, 0.46, 0.43))
			_box(Vector3(3.2, 13, 3.2), Vector3(0, 6.5, 0), stone)
			_box(Vector3(0.5, 1.6, 0.15), Vector3(0, 9.5, 1.62), Color(0.12, 0.1, 0.1)) # 射箭窗
			_box(Vector3(0.5, 1.6, 0.15), Vector3(0, 6.0, 1.62), Color(0.12, 0.1, 0.1))
			_box(Vector3(4.6, 0.7, 4.6), Vector3(0, 13.3, 0), wood)
			for k in 5:
				var off2 := -2.0 + float(k) * 1.0
				_box(Vector3(0.55, 0.6, 0.4), Vector3(off2, 13.95, -2.1), stone)
				_box(Vector3(0.55, 0.6, 0.4), Vector3(off2, 13.95, 2.1), stone)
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
				# 双坡屋顶（两片斜板 + 屋脊）
				var rl := _box(Vector3(2.9, 0.22, 4.4), Vector3(-1.05, 3.35, 0), roof, h)
				rl.rotation.z = 0.62
				var rr := _box(Vector3(2.9, 0.22, 4.4), Vector3(1.05, 3.35, 0), roof, h)
				rr.rotation.z = -0.62
				_box(Vector3(0.3, 0.25, 4.4), Vector3(0, 3.95, 0), wood, h)
				_box(Vector3(0.5, 1.1, 0.5), Vector3(1.2, 3.4, 0.8), stone, h) # 烟囱
				_box(Vector3(0.9, 1.4, 0.1), Vector3(0, 0.9, 1.75), wood, h) # 门
				# 烟囱炊烟（CPU 粒子，移动端安全）
				var smoke := CPUParticles3D.new()
				smoke.amount = 7
				smoke.lifetime = 3.0
				smoke.emission_shape = CPUParticles3D.EMISSION_SHAPE_SPHERE
				smoke.emission_sphere_radius = 0.15
				smoke.direction = Vector3(0.15, 1, 0.1)
				smoke.spread = 12.0
				smoke.initial_velocity_min = 0.9
				smoke.initial_velocity_max = 1.4
				smoke.gravity = Vector3(0.1, 0.35, 0)
				smoke.scale_amount_min = 0.6
				smoke.scale_amount_max = 1.3
				smoke.position = Vector3(1.2, 4.1, 0.8)
				var sm := SphereMesh.new()
				sm.radius = 0.22
				sm.height = 0.44
				sm.radial_segments = 8
				sm.rings = 4
				smoke.mesh = sm
				var smat := StandardMaterial3D.new()
				smat.albedo_color = Color(0.75, 0.76, 0.78, 0.32)
				smat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
				smat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
				smoke.material_override = smat
				h.add_child(smoke)
				_box(Vector3(0.7, 0.7, 0.08), Vector3(-1.1, 1.5, 1.72), Color(0.95, 0.8, 0.5), h) # 亮窗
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
			# 井架 + 干草堆 + 外围栅栏段
			_box(Vector3(0.18, 1.6, 0.18), Vector3(-0.8, 1.4, 0), wood)
			_box(Vector3(0.18, 1.6, 0.18), Vector3(0.8, 1.4, 0), wood)
			_box(Vector3(2.0, 0.4, 1.4), Vector3(0, 2.3, 0), roof)
			_cyl(0.1, 1.1, 1.3, Vector3(6.5, 0.65, -5.0), Color(0.8, 0.68, 0.35))
			# 市集摊位（双色篷布）
			for si in 2:
				var stall := Node3D.new()
				stall.position = Vector3(5.5 - float(si) * 4.5, 0, 6.0)
				stall.rotation.y = 0.4 + float(si) * 0.5
				add_child(stall)
				for px in [-1.1, 1.1]:
					for pz in [-0.7, 0.7]:
						_box(Vector3(0.12, 2.0, 0.12), Vector3(px, 1.0, pz), wood, stall)
				_box(Vector3(2.6, 0.15, 1.8), Vector3(0, 1.55, 0), Color(0.55, 0.4, 0.25), stall) # 货台
				var canopy := _box(Vector3(2.9, 0.12, 2.1), Vector3(0, 2.15, 0), Color(0.75, 0.3, 0.25) if si == 0 else Color(0.9, 0.85, 0.75), stall)
				canopy.rotation.z = 0.09
				_box(Vector3(0.5, 0.4, 0.5), Vector3(-0.6, 1.85, 0.2), Color(0.7, 0.55, 0.3), stall) # 货箱
				_box(Vector3(0.45, 0.35, 0.45), Vector3(0.5, 1.82, -0.3), Color(0.5, 0.6, 0.35), stall)
			for k in 8:
				var fa := TAU * float(k) / 8.0
				_box(Vector3(0.16, 1.0, 0.16), Vector3(cos(fa) * 13.0, 0.5, sin(fa) * 13.0), wood)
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
	_flag.material_override = _flag_mat
	add_child(_flag)

## 返回是否刚易主
func tick(delta: float, manager: UnitManager) -> bool:
	if _flag:
		var t := Time.get_ticks_msec() / 1000.0
		_flag.rotation.y = sin(t * 2.2 + global_position.x) * 0.28
		_flag.position.y = 7.3 + sin(t * 3.1 + global_position.z) * 0.06
		for pi in _pennants.size():
			_pennants[pi].rotation.y = sin(t * 2.6 + float(pi) * 1.7 + global_position.x) * 0.35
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
