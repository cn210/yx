class_name Player
extends CharacterBody3D

signal player_shot
signal shout_used

## 第三人称玩家：WASD/左虚拟摇杆移动，鼠标拖动/右摇杆区转相机，空格跳跃（触屏按钮）。
## 横屏安卓优先：所有输入同时支持键鼠与触屏（HUD 提供摇杆与按钮，写入 move_input/jump_pressed）。

var hp := 100.0
var speed := 6.2
var move_input := Vector2.ZERO # HUD 摇杆写入 (-1..1)
var jump_pressed := false
var attack_pressed := false
var shout_pressed := false
var _shout_cd := 0.0
var _attack_cd := 0.0
var manager_ref: Node = null # UnitManager，由 main 注入

var cam_dist := 7.5
var _yaw := 0.0
var _pitch := -0.42
var _world: TerrainWorld
var _rig: Node3D
var _cam: Camera3D
var _body_mesh: MeshInstance3D
var _leg_l: Node3D
var _leg_r: Node3D
var _arm_r: Node3D
var _cape: MeshInstance3D
var _banner: MeshInstance3D
var _walk_phase := 0.0
var _attack_anim := 0.0

func setup(p_world: TerrainWorld, spawn: Vector3) -> void:
	_world = p_world
	global_position = spawn
	_build()

func _build() -> void:
	var col := CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.35
	cap.height = 1.7
	col.shape = cap
	col.position.y = 0.9
	add_child(col)
	# 分体造型：躯干（金）+ 双腿 + 头盔 + 红披风，一眼区分于士兵
	_body_mesh = MeshInstance3D.new()
	var cm := BoxMesh.new()
	cm.size = Vector3(0.55, 0.65, 0.32)
	_body_mesh.mesh = cm
	_body_mesh.position.y = 1.06
	var mat := StandardMaterial3D.new()
	mat.albedo_color = Color(0.95, 0.8, 0.25)
	mat.metallic = 0.7
	mat.roughness = 0.35
	_body_mesh.material_override = mat
	add_child(_body_mesh)
	# 肩甲
	for sx in [-0.36, 0.36]:
		var pad := MeshInstance3D.new()
		var pm := BoxMesh.new()
		pm.size = Vector3(0.24, 0.14, 0.3)
		pad.mesh = pm
		pad.position = Vector3(sx, 1.36, 0)
		pad.material_override = mat
		add_child(pad)
	# 双腿（枢轴，行走摆动）
	var lm := BoxMesh.new()
	lm.size = Vector3(0.16, 0.55, 0.16)
	var lmat := StandardMaterial3D.new()
	lmat.albedo_color = Color(0.3, 0.25, 0.2)
	for lx in [-0.14, 0.14]:
		var pivot := Node3D.new()
		pivot.position = Vector3(lx, 0.72, 0)
		var leg := MeshInstance3D.new()
		leg.mesh = lm
		leg.position = Vector3(0, -0.26, 0)
		leg.material_override = lmat
		pivot.add_child(leg)
		var boot := MeshInstance3D.new()
		var btm := BoxMesh.new()
		btm.size = Vector3(0.17, 0.09, 0.28)
		boot.mesh = btm
		boot.position = Vector3(0, -0.5, 0.05)
		var btmat := StandardMaterial3D.new()
		btmat.albedo_color = Color(0.16, 0.12, 0.09)
		boot.material_override = btmat
		pivot.add_child(boot)
		add_child(pivot)
		if lx < 0.0:
			_leg_l = pivot
		else:
			_leg_r = pivot
	# 右臂 + 金柄长剑
	_arm_r = Node3D.new()
	_arm_r.position = Vector3(0.36, 1.3, 0)
	var arm := MeshInstance3D.new()
	var am := BoxMesh.new()
	am.size = Vector3(0.15, 0.52, 0.15)
	arm.mesh = am
	arm.position = Vector3(0, -0.24, 0)
	arm.material_override = lmat
	_arm_r.add_child(arm)
	var blade := MeshInstance3D.new()
	var blm := BoxMesh.new()
	blm.size = Vector3(0.045, 0.85, 0.11)
	blade.mesh = blm
	blade.position = Vector3(0, -0.85, 0.1)
	var blmat := StandardMaterial3D.new()
	blmat.albedo_color = Color(0.8, 0.82, 0.86)
	blmat.metallic = 0.85
	blmat.roughness = 0.3
	blade.material_override = blmat
	_arm_r.add_child(blade)
	add_child(_arm_r)
	var cape := MeshInstance3D.new()
	var cpm := BoxMesh.new()
	cpm.size = Vector3(0.5, 0.95, 0.06)
	cape.mesh = cpm
	cape.position = Vector3(0, 1.05, -0.22)
	cape.rotation.x = 0.12
	_cape = cape
	var cpmat := StandardMaterial3D.new()
	cpmat.albedo_color = Color(0.75, 0.15, 0.2)
	cape.material_override = cpmat
	add_child(cape)
	var head := MeshInstance3D.new()
	var sm := SphereMesh.new()
	sm.radius = 0.22
	sm.height = 0.44
	head.mesh = sm
	head.position.y = 1.6
	var hm := StandardMaterial3D.new()
	hm.albedo_color = Color(0.92, 0.78, 0.65)
	head.material_override = hm
	add_child(head)
	var helm := MeshInstance3D.new()
	var hlm := SphereMesh.new()
	hlm.radius = 0.24
	hlm.height = 0.3
	helm.mesh = hlm
	helm.position.y = 1.7
	var hlmat := StandardMaterial3D.new()
	hlmat.albedo_color = Color(0.85, 0.65, 0.2)
	hlmat.metallic = 0.8
	hlmat.roughness = 0.32
	helm.material_override = hlmat
	add_child(helm)
	# 背负小队军旗（蓝旗，随风摆动见 _physics_process）
	var pole := MeshInstance3D.new()
	var pom := CylinderMesh.new()
	pom.top_radius = 0.03
	pom.bottom_radius = 0.03
	pom.height = 1.7
	pom.radial_segments = 6
	pole.mesh = pom
	pole.position = Vector3(0.18, 1.9, -0.2)
	var pmat := StandardMaterial3D.new()
	pmat.albedo_color = Color(0.3, 0.22, 0.14)
	pole.material_override = pmat
	add_child(pole)
	_banner = MeshInstance3D.new()
	var bnm := BoxMesh.new()
	bnm.size = Vector3(0.62, 0.42, 0.03)
	_banner.mesh = bnm
	_banner.position = Vector3(0.5, 2.55, -0.2)
	var bnmat := StandardMaterial3D.new()
	bnmat.albedo_color = Color(0.25, 0.5, 1.0)
	bnmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_banner.material_override = bnmat
	add_child(_banner)
	var plume := MeshInstance3D.new()
	var plm := BoxMesh.new()
	plm.size = Vector3(0.05, 0.16, 0.36)
	plume.mesh = plm
	plume.position.y = 1.9
	var plmat := StandardMaterial3D.new()
	plmat.albedo_color = Color(0.8, 0.16, 0.2)
	plume.material_override = plmat
	add_child(plume)
	_rig = Node3D.new()
	add_child(_rig)
	_cam = Camera3D.new()
	_cam.position = Vector3(0, 3.2, cam_dist)
	_cam.fov = 62.0
	_rig.add_child(_cam)
	_cam.look_at_from_position(_cam.global_position, global_position + Vector3(0, 1.6, 0), Vector3.UP)

func facing_dir() -> Vector3:
	return Vector3(-sin(_yaw), 0, -cos(_yaw))

func camera() -> Camera3D:
	return _cam

## HUD/Commander 调用：拖动旋转视角
func rotate_camera(dyaw: float, dpitch: float) -> void:
	_yaw -= dyaw
	_pitch = clampf(_pitch - dpitch, -1.2, 0.35)

## 玩家射击：前方 60° 锥内最近敌军，火枪手武器参数（与士兵统一 WeaponData 口径）
func try_attack() -> void:
	if _attack_cd > 0.0 or manager_ref == null:
		return
	_attack_cd = 0.38
	_attack_anim = 1.0 # 无论是否命中都有明确挥剑动作和按钮反馈
	var fwd := facing_dir()
	var best: Soldier = null
	var bd := 65.0
	var near: Soldier = null
	var nd := 14.0
	for s in manager_ref.soldiers:
		if s.faction != Soldier.FACTION_ENEMY or s.is_dead():
			continue
		var to: Vector3 = s.global_position - global_position
		to.y = 0
		var d := to.length()
		if d < nd:
			nd = d
			near = s
		if d < bd and to.normalized().dot(fwd) > 0.35: # 放宽瞄准锥，触屏更好命中
			bd = d
			best = s
	if best == null:
		best = near # 身边有敌人时自动转身攻击，不再要求必须先对准 60 度锥
	if best != null:
		var aim: Vector3 = best.global_position - global_position
		aim.y = 0
		if aim.length() > 0.01:
			rotation.y = atan2(aim.x, aim.z)
		player_shot.emit()
		best.take_damage(16.0, Soldier.FACTION_PLAYER)
		if manager_ref.pool:
			manager_ref.pool.fire_tracer(global_position + Vector3(0, 1.5, 0), best.global_position + Vector3(0, 1.2, 0))

## 战吼（G）：20 秒冷却，18m 内友军 +15 血并获 4 秒移速增益，带扩散光环
func try_shout() -> void:
	if _shout_cd > 0.0 or manager_ref == null:
		return
	_shout_cd = 20.0
	for s in manager_ref.soldiers:
		if s.faction == Soldier.FACTION_PLAYER and not s.is_dead() \
				and s.global_position.distance_to(global_position) <= 18.0:
			s.buff_t = 4.0
			s.hp = minf(s.hp + 15.0, s.max_hp)
	shout_used.emit()
	var ring := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = 1.0
	cm.bottom_radius = 1.0
	cm.height = 0.06
	cm.radial_segments = 40
	ring.mesh = cm
	ring.position = Vector3(0, 0.25, 0)
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(1.0, 0.85, 0.4, 0.55)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	ring.material_override = m
	add_child(ring)
	var tw := create_tween()
	tw.set_parallel(true)
	tw.tween_property(ring, "scale", Vector3(18.0, 1.0, 18.0), 0.7)
	tw.tween_property(ring, "transparency", 1.0, 0.7)
	tw.chain().tween_callback(ring.queue_free)

func _physics_process(delta: float) -> void:
	_cam.position = Vector3(0, 3.2, cam_dist)
	_attack_cd = maxf(_attack_cd - delta, 0.0)
	_shout_cd = maxf(_shout_cd - delta, 0.0)
	if shout_pressed or Input.is_physical_key_pressed(KEY_G):
		shout_pressed = false
		try_shout()
	if attack_pressed or Input.is_physical_key_pressed(KEY_F):
		attack_pressed = false
		try_attack()
	var input_dir := move_input
	if Input.is_physical_key_pressed(KEY_A): input_dir.x -= 1.0
	if Input.is_physical_key_pressed(KEY_D): input_dir.x += 1.0
	if Input.is_physical_key_pressed(KEY_W): input_dir.y -= 1.0
	if Input.is_physical_key_pressed(KEY_S): input_dir.y += 1.0
	input_dir = input_dir.limit_length(1.0)
	# 键盘相机
	if Input.is_physical_key_pressed(KEY_Q): _yaw += 1.8 * delta
	if Input.is_physical_key_pressed(KEY_E): _yaw -= 1.8 * delta
	var fwd := facing_dir()
	var right := Vector3(fwd.z, 0, -fwd.x)
	var wish := (right * input_dir.x - fwd * input_dir.y)
	wish.y = 0
	wish = wish.normalized() if wish.length() > 0.01 else Vector3.ZERO
	var run_speed := speed * (1.6 if Input.is_physical_key_pressed(KEY_SHIFT) else 1.0)
	velocity.x = wish.x * run_speed
	velocity.z = wish.z * run_speed
	if _world:
		var gy := _world.ground_height(global_position)
		if is_on_floor() or global_position.y <= gy + 0.1:
			velocity.y = 0.0
			if jump_pressed or Input.is_physical_key_pressed(KEY_SPACE):
				velocity.y = 6.5
		else:
			velocity.y -= 18.0 * delta
	jump_pressed = false
	move_and_slide()
	# 行走动画：腿摆 + 披风后扬 + 持剑臂轻摆
	var hspeed := Vector2(velocity.x, velocity.z).length()
	if hspeed > 0.4:
		_walk_phase += delta * hspeed * 1.6
		var sw := sin(_walk_phase) * 0.5
		if _leg_l: _leg_l.rotation.x = sw
		if _leg_r: _leg_r.rotation.x = -sw
		if _arm_r: _arm_r.rotation.x = -sw * 0.5
		if _cape: _cape.rotation.x = 0.12 + clampf(hspeed / 9.0, 0.0, 1.0) * 0.45
	if _banner:
		var bt := Time.get_ticks_msec() / 1000.0
		_banner.rotation.y = sin(bt * 2.6) * 0.22
		_banner.position.y = 2.55 + sin(bt * 3.4) * 0.02
	if _attack_anim > 0.0 and _arm_r:
		_attack_anim = maxf(_attack_anim - delta * 4.5, 0.0)
		_arm_r.rotation.x = -0.25 - sin(clampf(_attack_anim, 0.0, 1.0) * PI) * 1.25
	elif _leg_l:
		_leg_l.rotation.x = lerpf(_leg_l.rotation.x, 0.0, delta * 8.0)
		_leg_r.rotation.x = lerpf(_leg_r.rotation.x, 0.0, delta * 8.0)
		if _cape: _cape.rotation.x = lerpf(_cape.rotation.x, 0.12, delta * 4.0)
	# 地图边界钳制（盆地边缘内）
	global_position.x = clampf(global_position.x, -742.0, 742.0)
	global_position.z = clampf(global_position.z, -742.0, 742.0)
	if _world:
		var gy2 := _world.ground_height(global_position)
		if global_position.y < gy2:
			global_position.y = gy2
	# 身体朝向：人物必须朝实际移动方向，而不是永远朝相机方向。
	if wish.length() > 0.01:
		rotation.y = lerp_angle(rotation.y, atan2(wish.x, wish.z), minf(delta * 14.0, 1.0))
	# 相机臂 + 防穿地（相机低于地形时抬升 Rig）
	# Rig 是玩家子节点：用相对偏航抵消人物转身，镜头方向只由玩家拖动/相机输入控制。
	_rig.rotation = Vector3(_pitch, _yaw - rotation.y, 0)
	if _world and _cam:
		var cp := _cam.global_position
		var gy := _world.ground_height(cp)
		_rig.position.y = maxf(_rig.position.y + (gy + 0.5 - cp.y), 0.0) if cp.y < gy + 0.5 else maxf(_rig.position.y - delta * 2.0, 0.0)
