class_name ProjectilePool
extends Node3D

## 箭矢对象池（抛物线物理）+ 火枪曳光（ImmediateMesh 直线，短寿命）。
## 命中判定：箭矢逐帧扫掠到目标士兵的胶囊近似（点到中心距离），保守且稳定。

const POOL_SIZE := 160

class Arrow:
	var mesh: MeshInstance3D
	var active := false
	var pos := Vector3.ZERO
	var vel := Vector3.ZERO
	var damage := 0.0
	var faction := 0
	var life := 0.0

var arrows: Array[Arrow] = []
var world: TerrainWorld
var soldiers_root: Node3D # UnitManager 查询入口
var _tracer_mat: StandardMaterial3D

func _ready() -> void:
	var box := BoxMesh.new()
	box.size = Vector3(0.03, 0.03, 0.55)
	for i in POOL_SIZE:
		var a := Arrow.new()
		a.mesh = MeshInstance3D.new()
		a.mesh.mesh = box
		a.mesh.visible = false
		var m := StandardMaterial3D.new()
		m.albedo_color = Color(0.6, 0.45, 0.25)
		a.mesh.material_override = m
		add_child(a.mesh)
		arrows.append(a)
	_tracer_mat = StandardMaterial3D.new()
	_tracer_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_tracer_mat.albedo_color = Color(1.0, 0.85, 0.5, 0.7)
	_tracer_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA

func fire_arrow(from: Vector3, vel: Vector3, damage: float, faction: int) -> void:
	for a in arrows:
		if not a.active:
			a.active = true
			a.pos = from
			a.vel = vel
			a.damage = damage
			a.faction = faction
			a.life = 4.0
			a.mesh.visible = true
			a.mesh.global_position = from
			return

func fire_tracer(from: Vector3, to: Vector3) -> void:
	var mi := MeshInstance3D.new()
	var im := ImmediateMesh.new()
	im.surface_begin(Mesh.PRIMITIVE_LINES)
	im.surface_add_vertex(from)
	im.surface_add_vertex(to)
	im.surface_end()
	mi.mesh = im
	mi.material_override = _tracer_mat
	add_child(mi)
	var tw := create_tween()
	tw.tween_interval(0.06)
	tw.tween_callback(mi.queue_free)

func _physics_process(delta: float) -> void:
	if world == null:
		return
	for a in arrows:
		if not a.active:
			continue
		a.life -= delta
		a.vel.y -= 9.8 * delta
		a.pos += a.vel * delta
		a.mesh.global_position = a.pos
		if a.vel.length() > 0.1:
			a.mesh.look_at(a.pos + a.vel, Vector3.UP)
		var ground := world.ground_height(a.pos)
		var hit := a.life <= 0.0 or a.pos.y <= ground
		# 命中士兵（由 UnitManager 提供就近查询）
		if not hit and soldiers_root != null and soldiers_root.has_method("soldier_at"):
			var s = soldiers_root.soldier_at(a.pos, a.faction, 0.85)
			if s != null:
				s.take_damage(a.damage, a.faction)
				hit = true
		if hit:
			a.active = false
			a.mesh.visible = false
