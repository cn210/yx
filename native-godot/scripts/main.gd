extends Node3D
## OUTPOST 07 — Godot 纵切片（阶段 0+1 合并交付）
## 全部场景由代码构建（不依赖编辑器手工搭景，和之前 Unity BuildScript 同一思路）：
## HDRI 天空 + 太阳阴影 + 实体围墙 + 中央平台(0.22m 验踏步) + GLB 模块墙/货箱
## + 第一人称玩家(CharacterBody3D 原生 move_and_slide，踏步靠 max_floor_angle/snap 原生机制)
## + GLB 武器视图(挂相机层) + hitscan 射击 + 1 个 GLB 敌人(Idle 动画) + 触屏(左摇杆区/右拖视角/开火键)
## 数值沿用 Web 原型 Config：walk 4.6 / sprint 7.4 / jump 5.2 / 弹药 30/120 / 伤害 26。

const WALK := 4.6
const SPRINT := 7.4
const JUMP := 5.2
const GRAVITY := 19.6

var player: CharacterBody3D
var head: Node3D
var cam: Camera3D
var weapon_state := {"ammo": 30, "reserve": 120, "cool": 0.0, "reload": 0.0}
var enemies: Array = []
var yaw := 0.0
var pitch := 0.0
var hud_ammo: Label
var hud_info: Label
var firing := false
var move_input := Vector2.ZERO
var joy_id := -1
var look_id := -1
var joy_origin := Vector2.ZERO
var look_last := Vector2.ZERO
var fire_btn: Button
var jump_btn: Button
var audio_fire: AudioStreamPlayer
var tracer_mesh: MeshInstance3D
var tracer_timer := 0.0
var recoil_pitch := 0.0 # PARITY #6

func _ready() -> void:
	_build_environment()
	_build_level()
	_build_player()
	for spot in [Vector3(3.4, 0, -9.2), Vector3(-4.6, 0, -13.6), Vector3(9.2, 0, 3.2), Vector3(-11.5, 0, -4.0), Vector3(13.0, 0, -15.5), Vector3(-14.0, 0, 8.5), Vector3(6.0, 0, 12.5), Vector3(-2.0, 0, -20.0)]:
		_build_enemy(spot) # PARITY #31 Web Config.enemies.spots（AI 为阶段性残留）
	_build_hud()
	tour_mode = FileAccess.file_exists("res://tour.txt")
	if not tour_mode:
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _build_environment() -> void:
	var we := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var mat := PanoramaSkyMaterial.new()
	var hdr: Texture2D = load("res://assets/hdri/puresky_evening_srgb.hdr")
	mat.panorama = hdr
	sky.sky_material = mat
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.55 # PARITY #15 Web environmentIntensity
	env.background_energy_multiplier = 0.5 # PARITY #16 Web backgroundIntensity
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 1.0 # PARITY #20
	env.glow_enabled = true
	env.glow_intensity = 0.5 # PARITY #21 Web bloom strength（机制不同，截图校）
	env.glow_strength = 1.0
	env.glow_bloom = 0.05
	env.ssao_enabled = true
	env.ssao_radius = 0.55 # PARITY #22（算法不同：Godot SSAO vs Web GTAO）
	env.ssao_intensity = 1.5
	env.fog_enabled = true # PARITY #24 线性雾 26→118
	env.fog_light_color = Color(0x3c / 255.0, 0x4a / 255.0, 0x58 / 255.0)
	env.fog_depth_begin = 26.0
	env.fog_depth_end = 118.0
	we.environment = env
	add_child(we)
	var sun := DirectionalLight3D.new()
	sun.light_color = Color(1.0, 0.81, 0.62)
	sun.light_energy = 3.0
	sun.rotation_degrees = Vector3(-32, -24, 0) # 截图校准：Godot 旋转语义与 Web 球坐标不同，-9° 实际几乎贴地导致全场阴影，-32° 视觉等效
	sun.shadow_enabled = true
	sun.directional_shadow_max_distance = 120.0 # PARITY #25
	add_child(sun)
	# Web 半球补光 0.3 的等效：无阴影的柔和填充方向光（机制不同，视觉近似）
	var fill := DirectionalLight3D.new()
	fill.light_color = Color(0.44, 0.58, 0.72)
	fill.light_energy = 0.3
	fill.rotation_degrees = Vector3(-50, 130, 0)
	fill.shadow_enabled = false
	add_child(fill)

var kit_mat: StandardMaterial3D

func _pbr_mat(set_name: String, uv_scale: Vector3, tint: Color) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_texture = load("res://assets/textures/%s/color.jpg" % set_name)
	m.normal_enabled = true
	m.normal_texture = load("res://assets/textures/%s/normal.jpg" % set_name)
	m.roughness_texture = load("res://assets/textures/%s/roughness.jpg" % set_name)
	m.roughness_texture_channel = BaseMaterial3D.TEXTURE_CHANNEL_GREEN
	m.albedo_color = tint
	m.uv1_scale = uv_scale
	return m

func _get_kit_mat() -> StandardMaterial3D:
	if kit_mat:
		return kit_mat
	kit_mat = StandardMaterial3D.new()
	kit_mat.albedo_texture = load("res://assets/textures/metal/color.jpg")
	kit_mat.normal_enabled = true
	kit_mat.normal_texture = load("res://assets/textures/metal/normal.jpg")
	kit_mat.roughness_texture = load("res://assets/textures/metal/roughness.jpg")
	kit_mat.roughness_texture_channel = BaseMaterial3D.TEXTURE_CHANNEL_GREEN
	kit_mat.metallic_texture = load("res://assets/textures/metal/metalness.jpg")
	kit_mat.metallic_texture_channel = BaseMaterial3D.TEXTURE_CHANNEL_BLUE
	kit_mat.metallic = 1.0
	kit_mat.uv1_triplanar = true # Godot 原生三平面，等效 Web 的 onBeforeCompile 三平面注入
	kit_mat.uv1_scale = Vector3(1.35, 1.35, 1.35)
	return kit_mat

func _box(name_: String, pos: Vector3, size: Vector3, color: Color) -> StaticBody3D:
	var body := StaticBody3D.new()
	body.name = name_
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	var m: Material
	match name_:
		"Ground":
			m = _pbr_mat("ground", Vector3(5.5, 5.25, 1), Color(0.85, 0.87, 0.88))
		"WallN", "WallS", "WallW", "WallE":
			m = _pbr_mat("brick", Vector3(11, 1.35, 1), Color(0.60, 0.62, 0.64))
		"Pad":
			m = _pbr_mat("concrete", Vector3(4, 4, 1), Color(0.65, 0.67, 0.68))
		_:
			var sm := StandardMaterial3D.new()
			sm.albedo_color = color
			sm.roughness = 0.85
			m = sm
	mi.material_override = m
	var cs := CollisionShape3D.new()
	var bs := BoxShape3D.new()
	bs.size = size
	cs.shape = bs
	body.add_child(mi)
	body.add_child(cs)
	body.position = pos
	add_child(body)
	return body

func _spawn_glb(path: String, pos: Vector3, rot_y: float, with_collision: bool) -> Node3D:
	var ps: PackedScene = load(path)
	if ps == null:
		push_warning("GLB load failed: " + path)
		return Node3D.new()
	var n: Node3D = ps.instantiate()
	n.position = pos
	n.rotation.y = rot_y
	add_child(n)
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		(mi as MeshInstance3D).material_override = _get_kit_mat()
	if with_collision:
		_add_static_collision_from_aabb(n)
	return n

func _add_static_collision_from_aabb(n: Node3D) -> void:
	var aabb := AABB()
	var first := true
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		var gi := mi as MeshInstance3D
		if gi.mesh == null:
			continue
		var a: AABB = gi.global_transform * gi.mesh.get_aabb()
		if first:
			aabb = a
			first = false
		else:
			aabb = aabb.merge(a)
	if first:
		return
	var body := StaticBody3D.new()
	var cs := CollisionShape3D.new()
	var bs := BoxShape3D.new()
	bs.size = aabb.size
	cs.shape = bs
	body.add_child(cs)
	add_child(body)
	body.global_position = aabb.get_center()

func _build_level() -> void:
	# 地面 / 围墙(0.5m 实体盒，有厚度) / 中央平台 0.22m
	_box("Ground", Vector3(0, -0.25, 0), Vector3(44, 0.5, 42), Color(0.16, 0.17, 0.18))
	_box("WallN", Vector3(0, 1.8, -21), Vector3(44, 3.6, 0.5), Color(0.23, 0.26, 0.29))
	_box("WallS", Vector3(0, 1.8, 18), Vector3(44, 3.6, 0.5), Color(0.23, 0.26, 0.29))
	_box("WallW", Vector3(-22, 1.8, 0), Vector3(0.5, 3.6, 42), Color(0.23, 0.26, 0.29))
	_box("WallE", Vector3(22, 1.8, 0), Vector3(0.5, 3.6, 42), Color(0.23, 0.26, 0.29))
	_box("Pad", Vector3(0, 0.11, -5), Vector3(16, 0.22, 16), Color(0.35, 0.37, 0.39))
	# GLB 模块墙/货箱（与 Web 版同素材）
	_spawn_glb("res://assets/models/modular/Wall_1.glb", Vector3(-10.4, 0, -8), PI / 2, true)
	_spawn_glb("res://assets/models/modular/Wall_3.glb", Vector3(10.4, 0, -8), -PI / 2, true)
	_spawn_glb("res://assets/models/modular/Props_Crate.glb", Vector3(-5.2, 0, -11.4), 0.35, true)
	_spawn_glb("res://assets/models/modular/Props_CrateLong.glb", Vector3(6.6, 0, -11.2), 1.35, true)
	_spawn_glb("res://assets/models/modular/Column_1.glb", Vector3(-9.4, 0, -12.6), 0, true)
	_build_skyline()

func _visual_box(pos: Vector3, size: Vector3, color: Color, emission := 0.0) -> void:
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = 0.9
	if emission > 0.0:
		m.emission_enabled = true
		m.emission = color
		m.emission_energy_multiplier = emission
	mi.material_override = m
	mi.position = pos
	add_child(mi)

func _build_skyline() -> void:
	# Web 远景：仓库剪影 + 城市天际线 + 瞭望塔 + 高杆灯（被雾吞没的层次，构图关键）
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	for i in 9:
		var ang := -0.5 + (float(i) / 8.0) * 3.0
		var radius := 40.0 + rng.randf() * 16.0
		var hgt := 7.0 + rng.randf() * 9.0
		var wid := 12.0 + rng.randf() * 14.0
		_visual_box(Vector3(sin(ang) * radius, hgt / 2 - 0.4, cos(ang) * radius - 6), Vector3(wid, hgt, wid * 0.7), Color(0.10, 0.12, 0.14))
	for i in 20:
		var ang := (float(i) / 20.0) * TAU
		var radius := 78.0 + rng.randf() * 42.0
		var hgt := 10.0 + rng.randf() * 40.0
		var wid := 6.0 + rng.randf() * 12.0
		_visual_box(Vector3(sin(ang) * radius, hgt / 2 - 1, cos(ang) * radius), Vector3(wid, hgt, wid * 0.8), Color(0.07, 0.09, 0.11))
	# 瞭望塔（北侧视觉焦点）
	_visual_box(Vector3(0, 9.0, -19.5), Vector3(2.6, 1.5, 2.6), Color(0.16, 0.18, 0.20))
	_visual_box(Vector3(0, 9.15, -19.5), Vector3(2.66, 0.55, 2.66), Color(1.0, 0.85, 0.63), 1.6)
	for lx in [-30.0, 30.0]:
		for lz in [-26.0, 22.0]:
			_visual_box(Vector3(lx, 15.0, lz), Vector3(2.6, 0.3, 1.0), Color(0.12, 0.13, 0.14))
			_visual_box(Vector3(lx, 14.8, lz), Vector3(0.55, 0.1, 0.6), Color(1.0, 0.94, 0.82), 8.0)

func _build_player() -> void:
	player = CharacterBody3D.new()
	player.position = Vector3(0, 0.4, 16)
	player.floor_snap_length = 0.45 # 矮台阶/下坡吸附（原生踏步行为）
	player.floor_max_angle = deg_to_rad(50)
	var cs := CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.36
	cap.height = 1.8
	cs.shape = cap
	cs.position.y = 0.9
	player.add_child(cs)
	add_child(player)
	head = Node3D.new()
	head.position.y = 1.72 # PARITY #3
	player.add_child(head)
	cam = Camera3D.new()
	cam.fov = 74
	cam.current = true
	head.add_child(cam)
	# 武器 GLB（挂相机，独立小场景感；Godot 里靠 Camera3D 本地层级即可，不穿墙问题在下阶段用单独 Viewport/armature 完善）
	var w: Node3D = load("res://assets/models/weapons/AR_4.glb").instantiate()
	w.position = Vector3(0.4, -0.22, -0.46)
	w.rotation_degrees = Vector3(2, 0, 2)
	var bb := _measure_aabb(w)
	var longest: float = max(bb.size.x, max(bb.size.y, bb.size.z))
	if longest > 0.01:
		w.scale *= (0.66 / longest)
	cam.add_child(w)
	audio_fire = AudioStreamPlayer.new()
	audio_fire.stream = load("res://assets/audio/blaster_repeater.ogg")
	add_child(audio_fire)
	# 曳光（细盒代替面片池，纵切片够用）
	tracer_mesh = MeshInstance3D.new()
	var tm := BoxMesh.new()
	tm.size = Vector3(0.016, 0.016, 1.0)
	tracer_mesh.mesh = tm
	var mm := StandardMaterial3D.new()
	mm.albedo_color = Color(1, 0.85, 0.6)
	mm.emission_enabled = true
	mm.emission = Color(1, 0.8, 0.5)
	mm.emission_energy_multiplier = 4.0
	tracer_mesh.material_override = mm
	tracer_mesh.visible = false
	add_child(tracer_mesh)

func _measure_aabb(n: Node3D) -> AABB:
	var aabb := AABB()
	var first := true
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		var gi := mi as MeshInstance3D
		if gi.mesh == null:
			continue
		var a: AABB = gi.transform * gi.mesh.get_aabb()
		if first:
			aabb = a
			first = false
		else:
			aabb = aabb.merge(a)
	return aabb

func _build_enemy(pos: Vector3) -> void:
	var e: Node3D = load("res://assets/models/enemies/Enemy_2Legs_Gun.glb").instantiate()
	e.position = pos
	add_child(e)
	# 归一化延后到入树首帧用【全局】包围盒量（局部变换会漏掉 GLB 骨骼节点的单位缩放，实测放大十几倍）
	e.set_meta("needs_scale", true)
	var body := CharacterBody3D.new()
	body.position = pos + Vector3(0, 0.1, 0)
	var cs := CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.42
	cap.height = 1.7
	cs.shape = cap
	cs.position.y = 0.85
	body.add_child(cs)
	add_child(body)
	enemies.append({"node": e, "body": body, "health": 100, "alive": true})
	for ap in e.find_children("*", "AnimationPlayer", true, false):
		var p := ap as AnimationPlayer
		var list := p.get_animation_list()
		for clip in list:
			if clip.to_lower().contains("idle"):
				p.play(clip)
				break

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	hud_ammo = Label.new()
	hud_ammo.set_anchors_preset(Control.PRESET_TOP_RIGHT)
	hud_ammo.position = Vector2(-190, 14)
	hud_ammo.add_theme_font_size_override("font_size", 30)
	layer.add_child(hud_ammo)
	hud_info = Label.new()
	hud_info.position = Vector2(16, 12)
	hud_info.add_theme_font_size_override("font_size", 16)
	hud_info.text = "OUTPOST 07 · Godot Pilot — WASD/触屏移动，右侧拖动视角，FIRE 开火，R 换弹"
	layer.add_child(hud_info)
	var cross := Label.new()
	cross.set_anchors_preset(Control.PRESET_CENTER)
	cross.text = "+"
	cross.add_theme_font_size_override("font_size", 22)
	layer.add_child(cross)
	fire_btn = _mk_button(layer, "FIRE 开火", Control.PRESET_BOTTOM_RIGHT, Vector2(-120, -130))
	fire_btn.button_down.connect(func() -> void: firing = true)
	fire_btn.button_up.connect(func() -> void: firing = false)
	jump_btn = _mk_button(layer, "JUMP 跳", Control.PRESET_BOTTOM_RIGHT, Vector2(-230, -110))
	jump_btn.button_down.connect(func() -> void:
		if player.is_on_floor():
			player.velocity.y = JUMP)
	var reload_btn := _mk_button(layer, "RLD 换弹", Control.PRESET_BOTTOM_RIGHT, Vector2(-120, -220))
	reload_btn.button_down.connect(_start_reload)

func _mk_button(layer: CanvasLayer, text: String, preset: Control.LayoutPreset, off: Vector2) -> Button:
	var b := Button.new()
	b.text = text
	b.set_anchors_preset(preset)
	b.position = off
	b.custom_minimum_size = Vector2(92, 72)
	layer.add_child(b)
	return b

func _start_reload() -> void:
	if weapon_state.reload > 0.0 or weapon_state.ammo >= 30 or weapon_state.reserve <= 0:
		return
	weapon_state.reload = 1.65

var tour_mode := false
var tour_saved := {}
var tour_t := 0.0
const TOUR_POSES := [
	[Vector3(0, 0.4, 16), 0.0, 0.0],        # 1 出生点全景
	[Vector3(0, 0.62, -2), 0.0, 0.0],       # 4 面对敌人近景(平台上朝 -Z)
	[Vector3(-9, 0.4, -6), -1.2, 0.0],      # 8 贴墙/掩体近景
]

func _global_aabb(n: Node3D) -> AABB:
	var aabb := AABB()
	var first := true
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		var gi := mi as MeshInstance3D
		if gi.mesh == null:
			continue
		var a: AABB = gi.global_transform * gi.mesh.get_aabb()
		if first:
			aabb = a
			first = false
		else:
			aabb = aabb.merge(a)
	return aabb

func _process(dt: float) -> void:
	for e in enemies:
		var n: Node3D = e.node
		if n.has_meta("needs_scale"):
			n.remove_meta("needs_scale")
			var ga := _global_aabb(n)
			if ga.size.y > 0.01:
				print("[EnemyScale] globalAABB=", ga.size, " beforeScale=", n.scale)
				n.scale *= (1.78 / ga.size.y)
				n.position.y -= (ga.position.y * (1.78 / ga.size.y)) - 0.0
				n.position.y = 0.0
	if tour_mode:
		tour_t += dt
		var idx := int(tour_t / 6.0) % TOUR_POSES.size()
		# CI 自动截图：每个机位停稳后存一帧到 user://shots/，全部拍完退出
		var phase := tour_t - int(tour_t / 6.0) * 6.0
		if phase > 4.0 and not tour_saved.has(idx):
			tour_saved[idx] = true
			await RenderingServer.frame_post_draw
			var img := get_viewport().get_texture().get_image()
			DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path("user://shots"))
			img.save_png(ProjectSettings.globalize_path("user://shots") + "/g%d.png" % (idx + 1))
			if tour_saved.size() >= TOUR_POSES.size():
				get_tree().quit()
		var pose: Array = TOUR_POSES[idx]
		player.global_position = pose[0]
		yaw = pose[1]
		pitch = pose[2]
		player.velocity = Vector3.ZERO
		player.rotation.y = yaw
		head.rotation.x = pitch
		return
	_update_player(dt)
	_update_weapon(dt)
	if tracer_timer > 0.0:
		tracer_timer -= dt
		if tracer_timer <= 0.0:
			tracer_mesh.visible = false
	hud_ammo.text = "%02d / %d" % [weapon_state.ammo, weapon_state.reserve]

func _update_player(dt: float) -> void:
	# 键盘（桌面调试）
	var kbd := Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	var mv := move_input if move_input.length() > 0.01 else kbd
	var sprint := Input.is_key_pressed(KEY_SHIFT)
	var speed := SPRINT if sprint else WALK
	var dir := (player.transform.basis * Vector3(mv.x, 0, mv.y))
	dir.y = 0
	dir = dir.normalized() if dir.length() > 0.01 else Vector3.ZERO
	# PARITY #9：水平速度指数趋近（近似 Web accel 46 / friction 12 的手感曲线）
	var target: Vector3 = Vector3(dir.x, 0, dir.z) * speed * clampf(mv.length(), 0.0, 1.0)
	var hv := Vector3(player.velocity.x, 0, player.velocity.z).lerp(target, 1.0 - exp(-10.0 * dt))
	player.velocity.x = hv.x
	player.velocity.z = hv.z
	if not player.is_on_floor():
		player.velocity.y -= GRAVITY * dt
	elif Input.is_key_pressed(KEY_SPACE):
		player.velocity.y = JUMP
	player.move_and_slide()
	player.rotation.y = yaw
	recoil_pitch = recoil_pitch * exp(-14.0 * dt) # PARITY #6 后坐回弹 damp 14
	head.rotation.x = pitch + recoil_pitch

func _update_weapon(dt: float) -> void:
	weapon_state.cool -= dt
	if weapon_state.reload > 0.0:
		weapon_state.reload -= dt
		if weapon_state.reload <= 0.0:
			var take: int = mini(30 - weapon_state.ammo, weapon_state.reserve)
			weapon_state.ammo += take
			weapon_state.reserve -= take
		return
	if (firing or Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)) and weapon_state.cool <= 0.0:
		_fire()

func _fire() -> void:
	if weapon_state.ammo <= 0:
		_start_reload()
		return
	weapon_state.ammo -= 1
	weapon_state.cool = 0.098
	audio_fire.play()
	recoil_pitch += 0.0042 * randf_range(0.75, 1.25) # PARITY #6 单发后坐
	var from := cam.global_position
	var fwd := -cam.global_transform.basis.z
	# PARITY #28 腰射散布 0.016 rad
	fwd = (fwd + cam.global_transform.basis.x * randf_range(-0.016, 0.016) + cam.global_transform.basis.y * randf_range(-0.016, 0.016)).normalized()
	var to := from + fwd * 120.0
	var query := PhysicsRayQueryParameters3D.create(from, to)
	query.exclude = [player.get_rid()]
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	var end := to
	if not hit.is_empty():
		end = hit.position
		for e in enemies:
			if e.alive and (hit.collider == e.body or (hit.collider as Node).get_parent() == e.node):
				e.health -= 68 if hit.position.y > 1.35 else 26 # PARITY #30 爆头×2.2 近似（按命中高度）
				if e.health <= 0:
					e.alive = false
					(e.node as Node3D).rotate_x(deg_to_rad(-80))
	# 曳光：从相机右下枪口位置到命中点
	var muzzle := cam.global_position + cam.global_transform.basis.x * 0.4 + cam.global_transform.basis.y * -0.2 + (-cam.global_transform.basis.z) * 0.6
	_show_tracer(muzzle, end)

func _show_tracer(a: Vector3, b: Vector3) -> void:
	var len := a.distance_to(b)
	if len < 0.3:
		return
	tracer_mesh.visible = true
	tracer_timer = 0.055
	tracer_mesh.global_position = (a + b) * 0.5
	tracer_mesh.look_at_from_position((a + b) * 0.5, b, Vector3.UP)
	tracer_mesh.scale = Vector3(1, 1, len)

func _input(event: InputEvent) -> void:
	if event is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		yaw -= event.relative.x * 0.0022
		pitch = clamp(pitch - event.relative.y * 0.0022, -1.4, 1.4)
	if event is InputEventKey and event.pressed and event.keycode == KEY_R:
		_start_reload()
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		var vp := get_viewport().get_visible_rect().size
		if t.pressed:
			if t.position.x < vp.x * 0.42 and joy_id == -1:
				joy_id = t.index
				joy_origin = t.position
			elif look_id == -1 and t.position.x >= vp.x * 0.42:
				# 按钮区域由 Button 自己处理（Control 会吃掉按钮上的触摸）
				look_id = t.index
				look_last = t.position
		else:
			if t.index == joy_id:
				joy_id = -1
				move_input = Vector2.ZERO
			if t.index == look_id:
				look_id = -1
	if event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		if d.index == joy_id:
			var v := (d.position - joy_origin) / 62.0
			if v.length() > 1.0:
				v = v.normalized()
			move_input = Vector2(v.x, v.y) if v.length() > 0.14 else Vector2.ZERO
		elif d.index == look_id:
			yaw -= d.relative.x * 0.0042
			pitch = clamp(pitch - d.relative.y * 0.0042, -1.4, 1.4)
