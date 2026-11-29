extends Node3D
## 融合能力测试：在 Godot 里纯代码程序化建模一只新怪物（无外部素材）。
## CI 无头截图验证（monster-shot job）。不进入游戏主线。

func _mat(color: Color, emission := 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = 0.55
	m.metallic = 0.35
	if emission > 0.0:
		m.emission_enabled = true
		m.emission = color
		m.emission_energy_multiplier = emission
	return m

func _part(parent: Node3D, mesh: Mesh, pos: Vector3, mat: Material, scl := Vector3.ONE, rot := Vector3.ZERO) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.position = pos
	mi.scale = scl
	mi.rotation_degrees = rot
	mi.material_override = mat
	parent.add_child(mi)
	return mi

func _ready() -> void:
	print("MonsterTest: building procedural monster")
	var world_env := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.05, 0.07, 0.10)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.45, 0.55, 0.7)
	env.ambient_light_energy = 0.7
	world_env.environment = env
	add_child(world_env)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-38, -28, 0)
	sun.light_energy = 2.4
	sun.shadow_enabled = true
	add_child(sun)
	var ground := MeshInstance3D.new()
	var gm := PlaneMesh.new()
	gm.size = Vector2(30, 30)
	ground.mesh = gm
	ground.material_override = _mat(Color(0.16, 0.17, 0.19))
	add_child(ground)

	# ---------- 怪物本体（程序化建模） ----------
	var mon := Node3D.new()
	mon.position = Vector3(0, 0, 0)
	add_child(mon)
	var hide := _mat(Color(0.23, 0.16, 0.28))        # 紫灰甲壳
	var bone := _mat(Color(0.75, 0.72, 0.62))        # 骨质
	var glow := _mat(Color(1.0, 0.25, 0.12), 3.2)    # 熔火发光
	var dark := _mat(Color(0.08, 0.07, 0.09))
	var sphere := SphereMesh.new()
	var box := BoxMesh.new()
	var cyl := CylinderMesh.new()
	var prism := PrismMesh.new()
	# 躯干：压扁球壳 + 脊刺
	_part(mon, sphere, Vector3(0, 1.55, 0), hide, Vector3(0.95, 1.15, 0.72))
	_part(mon, sphere, Vector3(0, 1.15, 0.08), _mat(Color(0.55, 0.2, 0.14)), Vector3(0.7, 0.75, 0.55)) # 腹部熔核
	for i in 5:
		var f := float(i)
		_part(mon, prism, Vector3(0, 2.45 - f * 0.28, -0.42 + f * 0.1), bone, Vector3(0.16, 0.42 - f * 0.04, 0.16), Vector3(-18, 0, 0))
	# 头：方颅 + 双角 + 发光眼 + 下颌
	_part(mon, box, Vector3(0, 2.85, 0.28), hide, Vector3(0.62, 0.5, 0.66))
	_part(mon, cyl, Vector3(-0.42, 3.22, 0.12), bone, Vector3(0.09, 0.55, 0.09), Vector3(0, 0, 38))
	_part(mon, cyl, Vector3(0.42, 3.22, 0.12), bone, Vector3(0.09, 0.55, 0.09), Vector3(0, 0, -38))
	_part(mon, sphere, Vector3(-0.16, 2.9, 0.62), glow, Vector3(0.075, 0.075, 0.075))
	_part(mon, sphere, Vector3(0.16, 2.9, 0.62), glow, Vector3(0.075, 0.075, 0.075))
	_part(mon, box, Vector3(0, 2.58, 0.42), dark, Vector3(0.44, 0.14, 0.4))
	for i in 4:
		_part(mon, prism, Vector3(-0.15 + float(i) * 0.1, 2.48, 0.55), bone, Vector3(0.05, 0.16, 0.05), Vector3(180, 0, 0))
	# 手臂：长臂 + 三爪
	for side in [-1.0, 1.0]:
		_part(mon, cyl, Vector3(side * 0.85, 2.0, 0), hide, Vector3(0.14, 0.95, 0.14), Vector3(0, 0, side * 24))
		_part(mon, cyl, Vector3(side * 1.18, 1.25, 0.1), hide, Vector3(0.11, 0.85, 0.11), Vector3(0, 0, side * -14))
		for c in 3:
			_part(mon, prism, Vector3(side * 1.3 + (float(c) - 1.0) * 0.11, 0.78, 0.18), bone, Vector3(0.05, 0.3, 0.05), Vector3(24, 0, side * 10))
	# 腿：反关节
	for side in [-1.0, 1.0]:
		_part(mon, cyl, Vector3(side * 0.42, 0.85, 0), hide, Vector3(0.16, 0.8, 0.16), Vector3(0, 0, side * -10))
		_part(mon, cyl, Vector3(side * 0.55, 0.3, 0.12), dark, Vector3(0.11, 0.6, 0.11), Vector3(-16, 0, 0))
	# 尾：分节锥尾 + 尾刺发光
	for i in 4:
		var f := float(i)
		_part(mon, cyl, Vector3(0, 1.15 - f * 0.2, -0.75 - f * 0.42), hide, Vector3(0.14 - f * 0.025, 0.5, 0.14 - f * 0.025), Vector3(72 - f * 8, 0, 0))
	_part(mon, prism, Vector3(0, 0.52, -2.6), glow, Vector3(0.1, 0.42, 0.1), Vector3(115, 0, 0))
	mon.rotation.y = 0.5

	var cam := Camera3D.new()
	cam.position = Vector3(3.4, 2.3, 5.2)
	add_child(cam)
	cam.look_at(Vector3(0, 1.6, 0), Vector3.UP)
	cam.current = true
	# CI 截图：停稳后存图退出
	await get_tree().create_timer(2.0).timeout
	await RenderingServer.frame_post_draw
	var img := get_viewport().get_texture().get_image()
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path("user://shots"))
	img.save_png(ProjectSettings.globalize_path("user://shots") + "/monster.png")
	print("MonsterTest: screenshot saved")
	get_tree().quit()
