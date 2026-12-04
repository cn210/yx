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
var _soak_t := 0.0
var _soak_log: Array[String] = []
var _end_shown := false
var _end_check_t := 0.0
var _wave_t := 45.0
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
	player.player_shot.connect(func(): sound.play("shoot", -14.0))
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
	sun.rotation_degrees = Vector3(-52, -38, 0)
	sun.shadow_enabled = true
	sun.light_energy = 1.15
	add_child(sun)
	var we := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.45, 0.62, 0.82)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.55, 0.62, 0.72)
	env.ambient_light_energy = 0.7
	env.fog_enabled = true
	env.fog_light_color = Color(0.62, 0.72, 0.86)
	env.fog_density = 0.0016
	we.environment = env
	add_child(we)

func _stronghold_spots() -> Array:
	return [
		{"name": "河畔村庄", "pos": Vector3(-260, 0, TerrainWorld.river_center_z(-260) + 70.0), "kind": "village"},
		{"name": "中央堡垒", "pos": Vector3(30, 0, TerrainWorld.river_center_z(30) - 120.0), "kind": "fort"},
		{"name": "北山哨塔", "pos": Vector3(300, 0, -330), "kind": "tower"},
		{"name": "东原村庄", "pos": Vector3(430, 0, 190), "kind": "village"},
	]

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
	for i in 10: weapons.append(WeaponData.make_sword())
	for i in 10: weapons.append(WeaponData.make_bow())
	for i in 10: weapons.append(WeaponData.make_rifle())
	for i in weapons.size():
		var off := Vector3((i % 6 - 2.5) * 2.0, 0, -4.0 - float(i / 6) * 2.0)
		var s := manager.spawn_soldier(Soldier.FACTION_PLAYER, weapons[i], p0 + off)
		s.home = p0
	# 敌军 70：分驻 4 据点（18/22/12/18），同混编
	var per := [18, 22, 12, 18]
	for hi in strongholds.size():
		var h := strongholds[hi]
		for i in per[hi]:
			var w: WeaponData
			match i % 3:
				0: w = WeaponData.make_sword()
				1: w = WeaponData.make_bow()
				_: w = WeaponData.make_rifle()
			var a := TAU * float(i) / float(per[hi])
			var pos := h.global_position + Vector3(cos(a) * (6.0 + float(i % 4) * 2.5), 0, sin(a) * (6.0 + float(i % 4) * 2.5))
			manager.spawn_soldier(Soldier.FACTION_ENEMY, w, pos)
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
	_sync_t += delta
	if _sync_t >= 0.25:
		_sync_t = 0.0
		for i in strongholds.size():
			hud.strongholds[i]["progress"] = strongholds[i].contest_frac
			hud.strongholds[i]["contest"] = strongholds[i].contest_faction
	_wave_t -= delta
	hud.external_status = "增援倒计时 %ds   据点 我方 %d / 敌方 %d" % [maxi(int(ceil(_wave_t)), 0),
		strongholds.filter(func(h): return h.owner_faction == 0).size(),
		strongholds.filter(func(h): return h.owner_faction == 1).size()]
	if _wave_t <= 0.0:
		_wave_t = 45.0
		_reinforce()
		_enemy_assault()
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
	if _bench:
		_bench_tick(delta)
	if _soak:
		_soak_tick(delta)

## 增援波次：每 45 秒，各据点按归属补充兵力（有上限，长局可持续交战）
func _reinforce() -> void:
	for h in strongholds:
		if h.owner_faction == Soldier.FACTION_ENEMY and manager.alive_count(1) < 85:
			for i in 4:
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
		if moved >= 6:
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
			text += "sample_enemy pos=%s state=%s hp=%.0f dist_to_fort=%.1f\n" % [str(e0.global_position), e0.state, e0.hp, e0.global_position.distance_to(strongholds[1].global_position)]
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
