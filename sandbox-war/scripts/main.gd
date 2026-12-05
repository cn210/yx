extends Node3D

## Sandbox War 主装配：地形/水/光照/据点/100 单位/玩家/HUD/指令/基准模式。
## 基准模式： --benchmark （或 OS.has_feature 检测参数）自动冲锋并在 12 秒后
## 写 user://benchmark.txt（平均帧率/最差1%帧时/UnitCore 后端），供 CI 产出真实证据。

var world: TerrainWorld
var manager: UnitManager
var pool: ProjectilePool
var player: Player
var hud: HUD
var strongholds: Array[Stronghold] = []
var _bench := false
var _bench_t := 0.0
var _frame_times: Array[float] = []
var _bench_phase := 0
var _cap_t := 0.0
var _cap_idx := 0
var _headless := false
var _soak := false
var _stress := false
var _respawn_t := -1.0
var _slow_t := 0.0
var _auto_quality_done := false
var _soak_t := 0.0
var _soak_log: Array[String] = []
var _end_shown := false
var _end_check_t := 0.0
var _wave_t := 45.0
var _wave_count := 0
var _kill_milestone := 10
var sound: SoundBank
var _sync_t := 0.0

func _ready() -> void:
	_bench = "--benchmark" in OS.get_cmdline_user_args() or "--benchmark" in OS.get_cmdline_args()
	_headless = DisplayServer.get_name() == "headless"
	if _bench or _soak:
		Engine.max_fps = 0 # 解除无头帧率上限，测真实逻辑吞吐
	_soak = "--soak" in OS.get_cmdline_user_args() or "--soak" in OS.get_cmdline_args()
	if "--stress" in OS.get_cmdline_user_args():
		_stress = true
	_build_environment()
	world = TerrainWorld.new()
	add_child(world)
	var use_fallback := "--fallback-terrain" in OS.get_cmdline_user_args()
	world.build(self, use_fallback)
	world.build_water(self)
	_scatter_vegetation()
	_build_bridges()
	_build_strongholds()
	pool = ProjectilePool.new()
	add_child(pool)
	player = Player.new()
	add_child(player)
	var spawn := Vector3(-120, 0, TerrainWorld.river_center_z(-120) + 130.0)
	spawn.y = world.ground_height(spawn) + 0.2
	player.setup(world, spawn)
	manager = UnitManager.new()
	add_child(manager)
	manager.setup(world, pool, player)
	manager.strongholds_ref = strongholds
	player.manager_ref = manager
	sound = SoundBank.new()
	add_child(sound)
	manager.soldier_died.connect(func(_s): sound.play("die", -18.0))
	manager.soldier_damaged.connect(func(_s, _d): sound.play("hit", -22.0))
	player.player_shot.connect(func(): sound.play("shoot", -14.0))
	player.shout_used.connect(func(): sound.play("horn", -10.0))
	_spawn_armies()
	hud = HUD.new()
	add_child(hud)
	var hs: Array = []
	for h in strongholds:
		hs.append({"name": h.display_name, "pos": h.global_position, "owner": h.owner_faction})
	hud.strongholds = hs
	hud.bind(manager, player, world)
	hud.order_given.connect(func(): sound.play("order", -14.0))
	hud.show_message("Sandbox War：拖框选兵 → 右键环形菜单/按钮下令；WASD+中键拖动相机")
	if _bench:
		_run_benchmark_setup()
	if _soak:
		_run_benchmark_setup()
		print("[SOAK] start")

func _build_environment() -> void:
	var sun := DirectionalLight3D.new()
	sun.add_to_group("sun_light")
	sun.rotation_degrees = Vector3(-52, -38, 0)
	sun.light_color = Color(1.0, 0.94, 0.85)
	sun.shadow_enabled = true
	sun.light_energy = 1.15
	sun.shadow_opacity = 0.38
	sun.shadow_blur = 1.2
	sun.directional_shadow_max_distance = 260.0
	add_child(sun)
	var we := WorldEnvironment.new()
	var env := Environment.new()
	# 渐变天空（程序天空材质，零贴图）+ ACES 色调 + 轻雾
	var sky := Sky.new()
	var sky_mat := ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color(0.25, 0.46, 0.78)
	sky_mat.sky_horizon_color = Color(0.72, 0.82, 0.92)
	sky_mat.ground_bottom_color = Color(0.3, 0.32, 0.3)
	sky_mat.ground_horizon_color = Color(0.68, 0.74, 0.8)
	sky_mat.sun_angle_max = 25.0
	sky_mat.energy_multiplier = 1.15
	sky_mat.sky_curve = 0.12
	sky_mat.ground_curve = 0.08
	sky.sky_material = sky_mat
	env.sky = sky
	env.background_mode = Environment.BG_SKY
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.65
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.adjustment_enabled = true
	env.adjustment_brightness = 1.02
	env.adjustment_contrast = 1.05
	env.adjustment_saturation = 1.12
	env.fog_enabled = true
	env.fog_light_color = Color(0.62, 0.72, 0.86)
	env.fog_density = 0.0016
	we.environment = env
	we.add_to_group("world_env")
	add_child(we)

func _stronghold_spots() -> Array:
	return [
		{"name": "河畔村庄", "pos": Vector3(-260, 0, TerrainWorld.river_center_z(-260) + 70.0), "kind": "village"},
		{"name": "中央堡垒", "pos": Vector3(30, 0, TerrainWorld.river_center_z(30) - 120.0), "kind": "fort"},
		{"name": "北山哨塔", "pos": Vector3(300, 0, -330), "kind": "tower"},
		{"name": "东原村庄", "pos": Vector3(430, 0, 190), "kind": "village"},
		{"name": "湖畔哨所", "pos": Vector3(330, 0, 400), "kind": "tower"},
	]

## 木桥：两处跨河点（纯原语；涉水减速仍按河床判定，桥为视觉地标与行军参考线）
func _build_bridges() -> void:
	for bx in [-260.0, 30.0, 430.0]:
		var cz := TerrainWorld.river_center_z(bx)
		var bridge := Node3D.new()
		bridge.position = Vector3(bx, TerrainWorld.WATER_Y + 0.55, cz)
		bridge.rotation.y = 0.35
		add_child(bridge)
		var wood := StandardMaterial3D.new()
		wood.albedo_color = Color(0.45, 0.32, 0.18)
		var dark := StandardMaterial3D.new()
		dark.albedo_color = Color(0.35, 0.24, 0.13)
		for i in 9:
			var plank := MeshInstance3D.new()
			var pm := BoxMesh.new()
			pm.size = Vector3(1.1, 0.12, 7.2)
			plank.mesh = pm
			plank.position = Vector3((float(i) - 4.0) * 1.15, sin(float(i) / 8.0 * PI) * 0.35, 0)
			plank.material_override = wood if i % 2 == 0 else dark
			bridge.add_child(plank)
		for side in [-3.4, 3.4]:
			var rail := MeshInstance3D.new()
			var rm := BoxMesh.new()
			rm.size = Vector3(10.4, 0.14, 0.14)
			rail.mesh = rm
			rail.position = Vector3(0, 0.85, side)
			rail.material_override = dark
			bridge.add_child(rail)
			for px in [-4.6, 0.0, 4.6]:
				var post := MeshInstance3D.new()
				var pom := BoxMesh.new()
				pom.size = Vector3(0.16, 0.9, 0.16)
				post.mesh = pom
				post.position = Vector3(px, 0.4, side)
				post.material_override = dark
				bridge.add_child(post)

## 植被/岩石散布：MultiMesh 批量实例（2 个 draw call 量级），纯原语零贴图。
## 确定性随机（种子固定），避开河流、据点与出生点；仅装饰无碰撞。
func _scatter_vegetation() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 20261204
	var trunk_xf: Array[Transform3D] = []
	var leaf_xf: Array[Transform3D] = []
	var rock_xf: Array[Transform3D] = []
	var spawn := Vector3(-120, 0, TerrainWorld.river_center_z(-120) + 130.0)
	var tries := 0
	while trunk_xf.size() < 200 and tries < 3000:
		tries += 1
		var x := rng.randf_range(-720.0, 720.0)
		var z := rng.randf_range(-720.0, 720.0)
		if absf(z - TerrainWorld.river_center_z(x)) < 26.0:
			continue # 河中不种
		var p := Vector3(x, 0, z)
		if p.distance_to(spawn) < 25.0:
			continue
		var bad := false
		for spot in _stronghold_spots():
			if p.distance_to(spot["pos"]) < 30.0:
				bad = true
				break
		if bad:
			continue
		p.y = world.ground_height(p)
		if p.y < TerrainWorld.WATER_Y + 0.5:
			continue
		var sc := rng.randf_range(0.8, 1.5)
		var basis := Basis(Vector3.UP, rng.randf_range(0.0, TAU)).scaled(Vector3.ONE * sc)
		trunk_xf.append(Transform3D(basis, p + Vector3(0, 0.9 * sc, 0)))
		leaf_xf.append(Transform3D(basis, p + Vector3(0, (1.8 + 1.1) * sc, 0)))
	while rock_xf.size() < 90 and tries < 6000:
		tries += 1
		var x2 := rng.randf_range(-720.0, 720.0)
		var z2 := rng.randf_range(-720.0, 720.0)
		var p2 := Vector3(x2, 0, z2)
		p2.y = world.ground_height(p2)
		if p2.y < TerrainWorld.WATER_Y + 0.3:
			continue
		var sc2 := rng.randf_range(0.5, 2.2)
		var b2 := Basis(Vector3.UP, rng.randf_range(0.0, TAU)).scaled(Vector3(sc2, sc2 * 0.7, sc2))
		rock_xf.append(Transform3D(b2, p2 + Vector3(0, 0.2, 0)))
	_add_multimesh(CylinderMesh.new(), Color(0.4, 0.28, 0.16), trunk_xf, Vector2(0.16, 1.8))
	_add_multimesh(CylinderMesh.new(), Color(0.16, 0.38, 0.14), leaf_xf, Vector2(1.5, 3.4)) # 锥形树冠（圆柱顶半径小）
	# 第二层小树冠（更高更窄，深绿）增加轮廓层次
	var leaf2_xf: Array[Transform3D] = []
	for xf in leaf_xf:
		leaf2_xf.append(Transform3D(xf.basis.scaled(Vector3(0.62, 0.62, 0.62)), xf.origin + Vector3(0, 1.7 * xf.basis.get_scale().y, 0)))
	_add_multimesh(CylinderMesh.new(), Color(0.11, 0.3, 0.11), leaf2_xf, Vector2(1.5, 3.4))
	# 阔叶树：取每第 3 棵的树冠位换球冠，与针叶锥冠混交
	var broad_xf: Array[Transform3D] = []
	for i in range(0, leaf_xf.size(), 3):
		broad_xf.append(leaf_xf[i])
	_add_multimesh(SphereMesh.new(), Color(0.21, 0.43, 0.15), broad_xf, Vector2(1.35, 1.35))
	_add_multimesh(CylinderMesh.new(), Color(0.5, 0.5, 0.52), rock_xf, Vector2(1.2, 1.0))
	# 灌木：150 簇低矮深绿球冠，填充林下空间
	var bush_xf: Array[Transform3D] = []
	var btries := 0
	while bush_xf.size() < 150 and btries < 1200:
		btries += 1
		var bx := rng.randf_range(-700.0, 700.0)
		var bz := rng.randf_range(-700.0, 700.0)
		if absf(bz - TerrainWorld.river_center_z(bx)) < 24.0:
			continue
		var bp := Vector3(bx, 0, bz)
		bp.y = world.ground_height(bp)
		if bp.y < TerrainWorld.WATER_Y + 0.5:
			continue
		var bs := rng.randf_range(0.7, 1.6)
		bush_xf.append(Transform3D(Basis(Vector3.UP, rng.randf_range(0.0, TAU)).scaled(Vector3(bs, bs * 0.62, bs)), bp + Vector3(0, 0.35 * bs, 0)))
	_add_multimesh(SphereMesh.new(), Color(0.13, 0.33, 0.12), bush_xf, Vector2(1.1, 1.1))
	# 草丛：1200 小锥 MultiMesh 一次绘制，近地表细节
	var grass_xf: Array[Transform3D] = []
	var gtries := 0
	while grass_xf.size() < 1200 and gtries < 4000:
		gtries += 1
		var gx := rng.randf_range(-700.0, 700.0)
		var gz := rng.randf_range(-700.0, 700.0)
		var gp := Vector3(gx, 0, gz)
		gp.y = world.ground_height(gp)
		if gp.y < TerrainWorld.WATER_Y + 0.4:
			continue
		var gs := rng.randf_range(0.6, 1.3)
		grass_xf.append(Transform3D(Basis(Vector3.UP, rng.randf_range(0.0, TAU)).scaled(Vector3.ONE * gs), gp + Vector3(0, 0.3 * gs, 0)))
	_add_multimesh(CylinderMesh.new(), Color(0.24, 0.44, 0.16), grass_xf, Vector2(0.5, 0.7))
	# 遗迹石基：26 处残垣方块（古战场叙事）
	var ruin_xf: Array[Transform3D] = []
	var rtries := 0
	while ruin_xf.size() < 26 and rtries < 900:
		rtries += 1
		var rx := rng.randf_range(-680.0, 680.0)
		var rz := rng.randf_range(-680.0, 680.0)
		if absf(rz - TerrainWorld.river_center_z(rx)) < 22.0:
			continue
		var rp := Vector3(rx, 0, rz)
		rp.y = world.ground_height(rp)
		if rp.y < TerrainWorld.WATER_Y + 0.5:
			continue
		var rs := rng.randf_range(0.8, 1.9)
		ruin_xf.append(Transform3D(Basis(Vector3.UP, rng.randf_range(0.0, TAU)).scaled(Vector3(rs, rs * rng.randf_range(0.5, 1.1), rs)), rp + Vector3(0, 0.5, 0)))
	_add_multimesh(BoxMesh.new(), Color(0.52, 0.5, 0.47), ruin_xf, Vector2(3.4, 2.2))
	print("[Scatter] trees=", trunk_xf.size(), " rocks=", rock_xf.size(), " grass=", grass_xf.size())

const FOLIAGE_SHADER := """
shader_type spatial;
render_mode diffuse_lambert, specular_disabled;
uniform vec4 albedo : source_color = vec4(0.16, 0.38, 0.14, 1.0);
uniform float sway : hint_range(0.0, 0.3) = 0.06;
void vertex() {
	float h = clamp(VERTEX.y / 3.0 + 0.5, 0.0, 1.0);
	VERTEX.x += sin(TIME * 1.6 + float(INSTANCE_ID) * 1.7) * sway * h;
	VERTEX.z += cos(TIME * 1.3 + float(INSTANCE_ID) * 2.3) * sway * 0.6 * h;
}
void fragment() { ALBEDO = albedo.rgb * COLOR.rgb; ROUGHNESS = 1.0; }
"""

func _foliage_mat(color: Color, sway: float) -> ShaderMaterial:
	var sh := Shader.new()
	sh.code = FOLIAGE_SHADER
	var m := ShaderMaterial.new()
	m.shader = sh
	m.set_shader_parameter("albedo", color)
	m.set_shader_parameter("sway", sway)
	return m

func _add_multimesh(mesh: Mesh, color: Color, xforms: Array, top_scale: Vector2) -> void:
	if xforms.is_empty():
		return
	if mesh is SphereMesh:
		var sph := mesh as SphereMesh
		sph.radius = top_scale.x
		sph.height = top_scale.x * 2.0
		sph.radial_segments = 8
		sph.rings = 4
	elif mesh is CylinderMesh:
		var cyl := mesh as CylinderMesh
		if absf(color.r - color.g) < 0.03 and absf(color.g - color.b) < 0.04: # 岩块：六棱柱
			cyl.top_radius = top_scale.x * 0.55
			cyl.bottom_radius = top_scale.x * 0.8
			cyl.height = top_scale.y
			cyl.radial_segments = 6
		elif top_scale.x < 0.5: # 树干
			cyl.top_radius = 0.13
			cyl.bottom_radius = 0.18
			cyl.height = top_scale.y
		else: # 树冠锥
			cyl.top_radius = 0.05
			cyl.bottom_radius = top_scale.x
			cyl.height = top_scale.y
	elif mesh is BoxMesh:
		(mesh as BoxMesh).size = Vector3(top_scale.x, top_scale.y, top_scale.x)
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.use_colors = true
	mm.mesh = mesh
	mm.instance_count = xforms.size()
	var crng := RandomNumberGenerator.new()
	crng.seed = 777 + xforms.size()
	for i in xforms.size():
		mm.set_instance_transform(i, xforms[i])
		var v := crng.randf_range(0.82, 1.18) # 实例色差，打破整齐划一
		mm.set_instance_color(i, Color(v, v * crng.randf_range(0.92, 1.08), v))
	var mmi := MultiMeshInstance3D.new()
	mmi.multimesh = mm
	if color.g > color.r + 0.05 and mesh is CylinderMesh: # 绿色植被走风吹 shader
		mmi.material_override = _foliage_mat(color, 0.05 if top_scale.y > 1.0 else 0.12)
	else:
		var mat := StandardMaterial3D.new()
		mat.albedo_color = color
		mat.vertex_color_use_as_albedo = true
		mat.roughness = 0.95
		mmi.material_override = mat
	add_child(mmi)

func _build_strongholds() -> void:
	for spot in _stronghold_spots():
		var h := Stronghold.new()
		add_child(h)
		h.setup(spot["name"], spot["pos"], world, spot["kind"])
		strongholds.append(h)

func _spawn_armies() -> void:
	# 玩家小队 30：剑10/弓10/枪10（混编）
	var p0 := player.global_position
	var weapons: Array[WeaponData] = []
	for i in 4: weapons.append(WeaponData.make_sword())
	for i in 4: weapons.append(WeaponData.make_spear())
	for i in 4: weapons.append(WeaponData.make_lance())
	for i in 10: weapons.append(WeaponData.make_bow())
	for i in 6: weapons.append(WeaponData.make_rifle())
	for i in 2: weapons.append(WeaponData.make_crossbow())
	for i in weapons.size():
		var off := Vector3((i % 6 - 2.5) * 2.0, 0, -4.0 - float(i / 6) * 2.0)
		var s := manager.spawn_soldier(Soldier.FACTION_PLAYER, weapons[i], p0 + off, i == 0) # 首兵为队长（精锐规格）
		s.home = p0
	# 敌军 70：分驻 4 据点（18/22/12/18），同混编
	var per := [15, 19, 11, 15, 10] # 五据点驻军（总敌军仍为 70）
	for hi in strongholds.size():
		var h := strongholds[hi]
		for i in per[hi]:
			var w: WeaponData
			match i % 4:
				0: w = WeaponData.make_sword()
				1: w = WeaponData.make_bow()
				2: w = WeaponData.make_rifle()
				_: w = WeaponData.make_spear()
			if (hi == 0 or hi == 3) and i % 5 == 4:
				w = WeaponData.make_lance() # 村庄骑兵巡逻队
			elif hi == 2 and i % 3 == 0:
				w = WeaponData.make_crossbow() # 哨塔弩手
			var a := TAU * float(i) / float(per[hi])
			var pos := h.global_position + Vector3(cos(a) * (6.0 + float(i % 4) * 2.5), 0, sin(a) * (6.0 + float(i % 4) * 2.5))
			var elite: bool = (hi == 1 and i % 5 == 0) or (hi == 2 and i < 4) # 堡垒/哨塔精锐守军
			manager.spawn_soldier(Soldier.FACTION_ENEMY, w, pos, elite)
	# 压力模式：额外 200 敌军（总 300 人）测 UnitCore 扩展性
	if _stress:
		for k in 200:
			var h2 := strongholds[k % strongholds.size()]
			var w3: WeaponData = [WeaponData.make_sword(), WeaponData.make_bow(), WeaponData.make_rifle()][k % 3]
			var a3 := TAU * float(k % 40) / 40.0
			manager.spawn_soldier(Soldier.FACTION_ENEMY, w3, h2.global_position + Vector3(cos(a3) * (14.0 + float(k % 5) * 3.0), 0, sin(a3) * (14.0 + float(k % 5) * 3.0)))
		print("[STRESS] total units=", manager.soldiers.size())

func _process(delta: float) -> void:
	manager.step_all(delta)
	# 自动降质：真实渲染下持续慢帧（>24ms 超 3 秒）自动关阴影保帧率（仅一次，无头不触发）
	if not _headless and not _auto_quality_done and delta > 0.024:
		_slow_t += delta
		if _slow_t > 3.0:
			_auto_quality_done = true
			var sun := get_tree().get_first_node_in_group("sun_light") as DirectionalLight3D
			if sun and sun.shadow_enabled:
				sun.shadow_enabled = false
				hud.show_message("已自动关闭阴影以保帧率（暂停菜单可重开）")
	elif delta <= 0.024:
		_slow_t = maxf(_slow_t - delta, 0.0)
	_sync_t += delta
	if _sync_t >= 0.25:
		_sync_t = 0.0
		for i in strongholds.size():
			hud.strongholds[i]["progress"] = strongholds[i].contest_frac
			hud.strongholds[i]["contest"] = strongholds[i].contest_faction
	_wave_t -= delta
	hud.external_status = "第 %d 波 · 增援倒计时 %ds   据点 我方 %d / 敌方 %d" % [_wave_count + 1, maxi(int(ceil(_wave_t)), 0),
		strongholds.filter(func(h): return h.owner_faction == 0).size(),
		strongholds.filter(func(h): return h.owner_faction == 1).size()]
	if _wave_t <= 0.0:
		_wave_t = 45.0
		_wave_count += 1
		_reinforce()
		_enemy_assault()
	if manager.kills[0] >= _kill_milestone:
		hud.show_message("战况：我方击杀达 %d！" % _kill_milestone)
		_kill_milestone += 15
	_end_check_t += delta
	if not _end_shown and _end_check_t >= 1.0:
		_end_check_t = 0.0
		if manager.alive_count(Soldier.FACTION_ENEMY) <= 0:
			_end_shown = true
			hud.show_message("胜利！敌军已被全歼，据点尽归我方。")
		elif strongholds.all(func(h): return h.owner_faction == Soldier.FACTION_PLAYER):
			_end_shown = true
			hud.show_message("胜利！全部据点已被我方占领。")
		elif manager.alive_count(Soldier.FACTION_PLAYER) <= 0 and not _bench:
			_end_shown = true
			hud.show_message("小队全灭……5 秒后在出发点重整旗鼓。")
			_respawn_t = 5.0
	if _respawn_t > 0.0:
		_respawn_t -= delta
		if _respawn_t <= 0.0:
			_end_shown = false
			var home0 := Vector3(-120, 0, TerrainWorld.river_center_z(-120) + 130.0)
			for i in 12:
				var w4: WeaponData = [WeaponData.make_sword(), WeaponData.make_bow(), WeaponData.make_rifle()][i % 3]
				var s2 := manager.spawn_soldier(Soldier.FACTION_PLAYER, w4, home0 + Vector3((i % 4 - 1.5) * 2.2, 0, -float(i / 4) * 2.2))
				s2.home = home0
			player.global_position = home0 + Vector3(0, 0, 6)
			player.global_position.y = world.ground_height(player.global_position) + 0.2
			hud.show_message("新小队抵达出发点，全选小队重新指挥！")
	for i in strongholds.size():
		if strongholds[i].tick(delta, manager):
			hud.strongholds[i]["owner"] = strongholds[i].owner_faction
			hud.show_message("据点易主：%s" % strongholds[i].display_name)
			# 夺点犒赏：新占领方圈内士兵补满状态
			for s in manager.soldiers:
				if not s.is_dead() and s.faction == strongholds[i].owner_faction \
						and s.global_position.distance_to(strongholds[i].global_position) <= strongholds[i].radius:
					s.hp = s.max_hp
	if _bench:
		_bench_tick(delta)
	if _soak:
		_soak_tick(delta)

## 增援波次：每 45 秒，各据点按归属补充兵力（有上限，长局可持续交战）
func _reinforce() -> void:
	for h in strongholds:
		if h.owner_faction == Soldier.FACTION_ENEMY and manager.alive_count(1) < 85:
			for i in mini(4 + _wave_count / 2, 7): # 波次越深增援越多（上限7/据点）
				var w: WeaponData
				match i % 3:
					0: w = WeaponData.make_sword()
					1: w = WeaponData.make_bow()
					_: w = WeaponData.make_rifle()
				var a := TAU * float(i) / 4.0
				manager.spawn_soldier(Soldier.FACTION_ENEMY, w, h.global_position + Vector3(cos(a) * 8.0, 0, sin(a) * 8.0))
			hud.show_message("敌军增援抵达：%s" % h.display_name)
		elif h.owner_faction == Soldier.FACTION_PLAYER and manager.alive_count(0) < 40:
			for i in 3:
				var w2: WeaponData = [WeaponData.make_sword(), WeaponData.make_bow(), WeaponData.make_rifle()][i % 3]
				var s := manager.spawn_soldier(Soldier.FACTION_PLAYER, w2, h.global_position + Vector3(float(i - 1) * 2.5, 0, 6.0))
				s.home = h.global_position
			hud.show_message("我方增援抵达：%s（全选小队可纳入指挥）" % h.display_name)

## 敌军攻势：随机一个敌方据点派出约 6 人向我方小队当前位置推进（改巡逻锚点实现）
func _enemy_assault() -> void:
	var enemy_holds: Array[Stronghold] = []
	for h in strongholds:
		if h.owner_faction == Soldier.FACTION_ENEMY:
			enemy_holds.append(h)
	if enemy_holds.is_empty() or player == null:
		return
	var src: Stronghold = enemy_holds[randi() % enemy_holds.size()]
	var centroid := Vector3.ZERO
	var cnt := 0
	for s in manager.soldiers:
		if s.faction == Soldier.FACTION_PLAYER and not s.is_dead():
			centroid += s.global_position
			cnt += 1
	if cnt == 0:
		return
	centroid /= float(cnt)
	# 一半概率改夺点导向：直扑最近的我方据点而非小队本身
	var player_holds: Array[Stronghold] = []
	for h in strongholds:
		if h.owner_faction == Soldier.FACTION_PLAYER:
			player_holds.append(h)
	if not player_holds.is_empty() and randf() < 0.5:
		var ph: Stronghold = player_holds[randi() % player_holds.size()]
		centroid = ph.global_position
	var moved := 0
	for s in manager.soldiers:
		if moved >= mini(6 + _wave_count / 3, 10): # 攻势规模随波次增长
			break
		if s.faction == Soldier.FACTION_ENEMY and not s.is_dead() and s.global_position.distance_to(src.global_position) < 30.0:
			s.home = centroid + Vector3(randf_range(-8.0, 8.0), 0, randf_range(-8.0, 8.0))
			moved += 1
	if moved > 0:
		hud.show_message("敌军自 %s 向我方推进！" % src.display_name)
		sound.play("order", -16.0)

## 浸泡测试：120 秒自动战争（冲锋+增援+攻势+夺点全开），记录据点归属变化后退出
func _soak_tick(delta: float) -> void:
	_soak_t += delta
	if int(_soak_t) % 10 == 0 and not _soak_log.has("t=%d" % int(_soak_t)):
		_soak_log.append("t=%d" % int(_soak_t))
		var owners := ""
		for h in strongholds:
			owners += "%s=%d " % [h.display_name, h.owner_faction]
		print("[SOAK] t=%ds alive P=%d E=%d deaths=%d dmg=%.0f | %s" % [int(_soak_t), manager.alive_count(0), manager.alive_count(1), manager.deaths, manager.total_damage, owners])
	if _soak_t >= 120.0:
		var f := FileAccess.open("user://soak.txt", FileAccess.WRITE)
		if f:
			f.store_string("soak done\ndeaths=%d\ndamage=%.0f\nplayer_alive=%d\nenemy_alive=%d\nunits_total=%d\n" % [manager.deaths, manager.total_damage, manager.alive_count(0), manager.alive_count(1), manager.soldiers.size()])
		print("[SOAK] done deaths=", manager.deaths)
		get_tree().quit()

# ---------------- 基准/证据模式 ----------------
func _run_benchmark_setup() -> void:
	# 传送到中央堡垒 28m 外再全选冲锋，12 秒内必然接敌（原出生点距堡垒 200m 跑不到）
	var fort := strongholds[1].global_position
	player.global_position = fort + Vector3(0, 0, 28.0)
	player.global_position.y = world.ground_height(player.global_position) + 0.2
	# 小队一并传送到堡垒 26m 外环形展开，否则从出生点跑 240m 基准内接不上敌
	for i in manager.soldiers.size():
		var st := manager.soldiers[i]
		if st.faction == Soldier.FACTION_PLAYER:
			var ang := TAU * float(i) / 30.0
			st.global_position = fort + Vector3(cos(ang) * 26.0, 0, sin(ang) * 26.0)
			st.global_position.y = world.ground_height(st.global_position)
	hud._select_all()
	hud._apply_order("charge", fort)
	# 敌军向玩家推进制造混战
	for s in manager.soldiers:
		if s.faction == Soldier.FACTION_ENEMY:
			s.home = fort
	print("[BENCH] start units=", manager.soldiers.size(), " native_unitcore=", manager.core.using_native, " terrain3d=", world.terrain_ok)

func _bench_tick(delta: float) -> void:
	_bench_t += delta
	if delta > 0:
		_frame_times.append(delta)
	# 相机缓慢环绕战场中心展示
	var fort := strongholds[1].global_position
	var t := _bench_t
	player.global_position = fort + Vector3(sin(t * 0.05) * 60.0, 0, cos(t * 0.05) * 60.0)
	player.global_position.y = world.ground_height(player.global_position) + 0.2
	# 每 0.5 秒截一帧，CI 用 ffmpeg 合成为冲锋录屏（真实帧序列，非伪造视频）
	_cap_t += delta
	if not _headless and _cap_t >= 0.5 and _cap_idx < 24:
		_cap_t = 0.0
		await get_tree().process_frame
		var fimg := get_viewport().get_texture().get_image()
		DirAccess.make_dir_recursive_absolute("user://frames")
		fimg.save_png("user://frames/frame_%03d.png" % _cap_idx)
		_cap_idx += 1
	if _bench_t >= 20.0 and _bench_phase == 0:
		_bench_phase = 1
		_write_benchmark()

func _write_benchmark() -> void:
	_frame_times.sort()
	var n := _frame_times.size()
	var sum := 0.0
	for f in _frame_times:
		sum += f
	var avg_fps := float(n) / maxf(sum, 0.001)
	var p99_idx := clampi(int(n * 0.99), 0, n - 1)
	var worst_ms := _frame_times[p99_idx] * 1000.0 if n > 0 else 0.0
	var text := "sandbox-war benchmark\nunits=%d\navg_fps=%.2f\np99_frame_ms=%.2f\nframes=%d\nunitcore_native=%s\nterrain3d=%s\nlimbo_available=%s\nrenderer=%s\nplayer_alive=%d\nenemy_alive=%d\ndeaths=%d\nlimbo_driven=%s\n" % [
		manager.soldiers.size(), avg_fps, worst_ms, n, str(manager.core.using_native), str(world.terrain_ok),
		str(ClassDB.class_exists("BTPlayer")), RenderingServer.get_current_rendering_method(),
		manager.alive_count(0), manager.alive_count(1), manager.deaths, str(manager.limbo_used)] + "\ntotal_damage=%.0f" % manager.total_damage
	if manager.soldiers.size() > 1:
		var s0 := manager.soldiers[0]
		var e0: Soldier = null
		for cand in manager.soldiers:
			if cand.faction == Soldier.FACTION_ENEMY:
				e0 = cand
				break
		text += "unit_step_avg_ms=%.3f\n" % manager.perf_step_ms
		text += "sample_player pos=%s state=%s order=%s hp=%.0f\n" % [str(s0.global_position), s0.state, s0.order, s0.hp]
		if e0:
			text += "sample_enemy pos=%s state=%s hp=%.0f dist_to_fort=%.1f ai=%s home_dist=%.1f\n" % [str(e0.global_position), e0.state, e0.hp, e0.global_position.distance_to(strongholds[1].global_position), e0.ai_intent + "/ticks=" + str(e0.ai_ticks), e0.global_position.distance_to(e0.home)]
	print(text)
	var f := FileAccess.open("user://benchmark.txt", FileAccess.WRITE)
	if f:
		f.store_string(text)
	# 截图证据（矢量 UI + 战场）；无头模式无真实渲染，跳过截图（帧率数据仍有效）
	if not _headless:
		await get_tree().create_timer(0.3).timeout
		var img := get_viewport().get_texture().get_image()
		img.save_png("user://screenshot_battle.png")
		print("[BENCH] screenshot saved ", img.get_size())
	get_tree().quit()
