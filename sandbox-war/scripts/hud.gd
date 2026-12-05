class_name HUD
extends Control

## 全部 UI 纯矢量：Control + StyleBoxFlat + _draw()，零贴图文件。
## 含：血条/小地图/框选矩形/环形指令菜单/伤害飘字/虚拟摇杆/指令按钮/据点状态。

signal order_given
var manager: UnitManager
var player: Player
var world: TerrainWorld
var strongholds: Array = [] # {name:String, pos:Vector3, owner:int}

var selected: Array[Soldier] = []
var _dragging := false
var _drag_start := Vector2.ZERO
var _drag_now := Vector2.ZERO
var _radial_open := false
var _radial_pos := Vector2.ZERO
var _pending_ground_order := "" # charge/hold 等待点选地面
var _floaters: Array = [] # {pos:Vector3, text:String, life:float, color:Color}
var _joy_id := -1
var _joy_vec := Vector2.ZERO
var _joy_anchor := Vector2.ZERO
var _cam_drag_id := -1
var _cam_last := Vector2.ZERO
var external_status := "" # main 写入（增援倒计时等）
var ground_marker := Vector3.ZERO
var marker_t := 0.0
var _message := ""
var _msg_t := 0.0
var font: Font

const ORDERS := ["follow", "charge", "hold", "retreat"]
const ORDER_LABELS := {"follow": "跟随", "charge": "冲锋", "hold": "驻守", "retreat": "撤退"}

var _elapsed := 0.0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS # 暂停时仍可接收输入取消暂停
	set_anchors_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	font = ThemeDB.fallback_font
	_build_buttons()
	_build_settings()
	if manager:
		_connect_manager()

func bind(p_manager: UnitManager, p_player: Player, p_world: TerrainWorld) -> void:
	manager = p_manager
	player = p_player
	world = p_world
	_connect_manager()

func _connect_manager() -> void:
	if manager and not manager.soldier_damaged.is_connected(_on_damaged):
		manager.soldier_damaged.connect(_on_damaged)

func _on_damaged(s: Soldier, dmg: float) -> void:
	_floaters.append({"pos": s.global_position + Vector3(0, 2.4, 0), "text": "-%d" % int(round(dmg)),
		"life": 0.9, "color": Color(1, 0.45, 0.4) if s.faction == 1 else Color(0.6, 0.85, 1)})

func show_message(t: String) -> void:
	_message = t
	_msg_t = 3.0

# ---------------- 按钮（StyleBoxFlat，零贴图） ----------------
func _style(color: Color) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = color
	s.corner_radius_top_left = 10
	s.corner_radius_top_right = 10
	s.corner_radius_bottom_left = 10
	s.corner_radius_bottom_right = 10
	s.border_color = Color(1, 1, 1, 0.35)
	s.set_border_width_all(1)
	return s

func _make_button(text: String, pos: Vector2, on_press: Callable) -> Button:
	var b := Button.new()
	b.text = text
	b.position = pos
	b.size = Vector2(92, 46)
	b.add_theme_stylebox_override("normal", _style(Color(0.1, 0.14, 0.2, 0.85)))
	b.add_theme_stylebox_override("hover", _style(Color(0.2, 0.3, 0.45, 0.9)))
	b.add_theme_stylebox_override("pressed", _style(Color(0.25, 0.5, 0.3, 0.95)))
	b.add_theme_color_override("font_color", Color.WHITE)
	if on_press.is_valid():
		b.pressed.connect(on_press)
	add_child(b)
	return b

func _build_buttons() -> void:
	# 右下指令按钮组（与环形菜单等效，触屏友好）
	var labels := ["跟随", "冲锋", "驻守", "撤退"]
	for i in 4:
		var pos := Vector2(-420 + i * 102, -64)
		var b := _make_button(labels[i], pos, Callable())
		b.pressed.connect(_order_pressed.bind(ORDERS[i]))
		b.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
		b.position = pos
	var pos_all := Vector2(-420, -118)
	var b_all := _make_button("全选小队", pos_all, Callable())
	b_all.pressed.connect(_select_all)
	b_all.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	b_all.position = pos_all
	var pos_jump := Vector2(-110, -128)
	var b_jump := _make_button("跳跃", pos_jump, Callable())
	b_jump.pressed.connect(_on_jump)
	b_jump.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	b_jump.position = pos_jump
	var pos_fire := Vector2(-110, -186)
	var b_fire := _make_button("射击", pos_fire, Callable())
	b_fire.pressed.connect(_on_fire)
	b_fire.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	b_fire.position = pos_fire
	var pos_shout := Vector2(-212, -186)
	var b_shout := _make_button("战吼", pos_shout, Callable())
	b_shout.pressed.connect(_on_shout)
	b_shout.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	b_shout.position = pos_shout
	# 大号攻击键：触屏上必须一眼可见，士兵会自动接敌，玩家本体用这个键主动攻击。
	var b_attack := _make_button("攻击 ATK", Vector2(-356, -286), Callable())
	b_attack.size = Vector2(132, 76)
	b_attack.add_theme_font_size_override("font_size", 24)
	b_attack.add_theme_stylebox_override("normal", _style(Color(0.62, 0.16, 0.12, 0.94)))
	b_attack.add_theme_stylebox_override("hover", _style(Color(0.78, 0.22, 0.16, 0.96)))
	b_attack.add_theme_stylebox_override("pressed", _style(Color(0.95, 0.35, 0.2, 0.98)))
	b_attack.pressed.connect(_on_fire)
	b_attack.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	b_attack.position = Vector2(-356, -286)

var _setting_btns: Array[Button] = []

func _build_settings() -> void:
	var defs := [["阴影：开", "_toggle_shadow"], ["音效：开", "_toggle_sound"], ["清晰度：100%", "_toggle_scale"], ["黄昏：关", "_toggle_dusk"]]
	for i in defs.size():
		var b := _make_button(defs[i][0], Vector2(0, 0), Callable())
		b.size = Vector2(170, 48)
		b.visible = false
		b.pressed.connect(Callable(self, defs[i][1]).bind(b))
		_setting_btns.append(b) # _make_button 内部已 add_child

func _layout_settings() -> void:
	var vp := get_viewport_rect().size
	var show := get_tree().paused
	for i in _setting_btns.size():
		var b := _setting_btns[i]
		b.visible = show
		if show:
			b.position = Vector2(vp.x * 0.5 - 85, vp.y * 0.5 + 20 + i * 58)

func _toggle_shadow(b: Button) -> void:
	var sun := get_tree().get_first_node_in_group("sun_light") as DirectionalLight3D
	if sun:
		sun.shadow_enabled = not sun.shadow_enabled
		b.text = "阴影：开" if sun.shadow_enabled else "阴影：关"

func _toggle_sound(b: Button) -> void:
	var idx := AudioServer.get_bus_index("Master")
	AudioServer.set_bus_mute(idx, not AudioServer.is_bus_mute(idx))
	b.text = "音效：关" if AudioServer.is_bus_mute(idx) else "音效：开"

func _toggle_scale(b: Button) -> void:
	var vp := get_viewport()
	var cur := vp.scaling_3d_scale
	var nxt := 0.75 if cur > 0.9 else (0.5 if cur > 0.6 else 1.0)
	vp.scaling_3d_scale = nxt
	b.text = "清晰度：%d%%" % int(nxt * 100.0)

var _dusk := false

func _toggle_dusk(b: Button) -> void:
	_dusk = not _dusk
	b.text = "黄昏：开" if _dusk else "黄昏：关"
	var sun := get_tree().get_first_node_in_group("sun_light") as DirectionalLight3D
	var we := get_tree().get_first_node_in_group("world_env") as WorldEnvironment
	if sun:
		if _dusk:
			sun.rotation_degrees = Vector3(-16, -55, 0)
			sun.light_color = Color(1.0, 0.52, 0.28)
			sun.light_energy = 0.95
		else:
			sun.rotation_degrees = Vector3(-52, -38, 0)
			sun.light_color = Color(1.0, 0.94, 0.85)
			sun.light_energy = 1.15
	if we and we.environment and we.environment.sky:
		var env := we.environment
		var sm := env.sky.sky_material as ProceduralSkyMaterial
		if sm:
			if _dusk:
				sm.sky_top_color = Color(0.16, 0.22, 0.45)
				sm.sky_horizon_color = Color(0.96, 0.55, 0.32)
				sm.ground_horizon_color = Color(0.55, 0.4, 0.35)
			else:
				sm.sky_top_color = Color(0.25, 0.46, 0.78)
				sm.sky_horizon_color = Color(0.72, 0.82, 0.92)
				sm.ground_horizon_color = Color(0.68, 0.74, 0.8)
		env.fog_light_color = Color(0.85, 0.6, 0.48) if _dusk else Color(0.62, 0.72, 0.86)
		env.ambient_light_energy = 0.45 if _dusk else 0.65

func _on_shout() -> void:
	if player:
		player.shout_pressed = true

func _on_fire() -> void:
	if player:
		player.attack_pressed = true

func _on_jump() -> void:
	if player:
		player.jump_pressed = true

func _select_all() -> void:
	selected.clear()
	for s in manager.soldiers:
		if s.faction == Soldier.FACTION_PLAYER and not s.is_dead():
			selected.append(s)
			if selected.size() >= 30:
				break
	_apply_selection_flags()
	show_message("已选中 %d 人（上限30）" % selected.size())

func _apply_selection_flags() -> void:
	for s in manager.soldiers:
		s.selected = selected.has(s)

func _order_pressed(order: String) -> void:
	if selected.is_empty():
		_select_all()
	if order == "charge" or order == "hold":
		_pending_ground_order = order
		show_message("点选地面：%s 目标点" % ORDER_LABELS[order])
	else:
		_apply_order(order, player.global_position if player else Vector3.ZERO)

func _apply_order(order: String, ground: Vector3) -> void:
	if order == "charge" or order == "hold":
		ground_marker = ground
		marker_t = 5.0
		# 阵型槽位：以玩家朝向为正前方，选中者成 6 列落位到目标点周边
		var yaw := 0.0
		if player:
			yaw = atan2(player.facing_dir().x, player.facing_dir().z)
		for i in selected.size():
			var col := i % 6
			var row := i / 6
			selected[i].slot_offset = Vector3((float(col) - 2.5) * 1.6, 0, -float(row) * 1.6)
			selected[i].slot_yaw = yaw
	order_given.emit()
	for s in selected:
		s.order = order
		if order == "charge" or order == "hold":
			s.move_target = ground
			s.has_move_target = true
		if order == "retreat":
			s.has_move_target = false
	show_message("指令：%s（%d 人）" % [ORDER_LABELS[order], selected.size()])

# ---------------- 输入：框选/环形/相机/摇杆 ----------------
func _input(event: InputEvent) -> void:
	if manager == null or player == null:
		return
	if event is InputEventKey:
		var k := event as InputEventKey
		if k.pressed and not k.echo:
			match k.keycode:
				KEY_P, KEY_ESCAPE:
					get_tree().paused = not get_tree().paused
					show_message("已暂停（P 继续）" if get_tree().paused else "继续战斗")
				KEY_1: _order_pressed("follow")
				KEY_2: _order_pressed("charge")
				KEY_3: _order_pressed("hold")
				KEY_4: _order_pressed("retreat")
				KEY_F:
					if player:
						player.attack_pressed = true
				KEY_G:
					if player:
						player.shout_pressed = true
		return
	if event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		if mb.pressed and (mb.button_index == MOUSE_BUTTON_WHEEL_UP or mb.button_index == MOUSE_BUTTON_WHEEL_DOWN):
			player.cam_dist = clampf(player.cam_dist + (-0.8 if mb.button_index == MOUSE_BUTTON_WHEEL_UP else 0.8), 4.0, 14.0)
			return
		if mb.button_index == MOUSE_BUTTON_RIGHT and mb.pressed:
			_radial_open = true
			_radial_pos = mb.position
			get_viewport().set_input_as_handled()
		elif mb.button_index == MOUSE_BUTTON_LEFT:
			if _radial_open:
				if mb.pressed:
					_radial_click(mb.position)
				get_viewport().set_input_as_handled()
				return
			if mb.pressed:
				if _pending_ground_order != "":
					var g: Variant = _screen_to_ground(mb.position)
					if g != null:
						_apply_order(_pending_ground_order, g)
						_pending_ground_order = ""
					return
				_dragging = true
				_drag_start = mb.position
				_drag_now = mb.position
			else:
				if _dragging:
					_finish_drag()
				_dragging = false
	elif event is InputEventMouseMotion and _dragging:
		_drag_now = (event as InputEventMouseMotion).position
	elif event is InputEventScreenTouch:
		var st := event as InputEventScreenTouch
		var vp := get_viewport_rect().size
		if st.pressed:
			if st.position.x < vp.x * 0.32 and st.position.y > vp.y * 0.55:
				_joy_id = st.index
				_joy_anchor = st.position
			elif st.position.x > vp.x * 0.45:
				_cam_drag_id = st.index
				_cam_last = st.position
		else:
			if st.index == _joy_id:
				_joy_id = -1
				_joy_vec = Vector2.ZERO
			if st.index == _cam_drag_id:
				_cam_drag_id = -1
	elif event is InputEventScreenDrag:
		var sd := event as InputEventScreenDrag
		if sd.index == _joy_id:
			_joy_vec = ((sd.position - _joy_anchor) / 55.0).limit_length(1.0)
		elif sd.index == _cam_drag_id:
			player.rotate_camera(sd.relative.x * 0.005, sd.relative.y * 0.005)
	elif event is InputEventMouseMotion and Input.is_mouse_button_pressed(MOUSE_BUTTON_MIDDLE):
		var mm := event as InputEventMouseMotion
		player.rotate_camera(mm.relative.x * 0.005, mm.relative.y * 0.005)

func _radial_click(pos: Vector2) -> void:
	var d := pos - _radial_pos
	if d.length() < 24.0:
		_radial_open = false
		return
	var idx := int(floor(((atan2(d.y, d.x) + PI) / TAU) * 4.0)) % 4
	_radial_open = false
	_order_pressed(ORDERS[idx])

func _finish_drag() -> void:
	var rect := Rect2(_drag_start, _drag_now - _drag_start).abs()
	if rect.size.length() < 12.0:
		return
	selected.clear()
	var cam := player.camera()
	for s in manager.soldiers:
		if s.faction != Soldier.FACTION_PLAYER or s.is_dead():
			continue
		if cam.is_position_behind(s.global_position):
			continue
		var sp := cam.unproject_position(s.global_position + Vector3(0, 1.2, 0))
		if rect.has_point(sp):
			selected.append(s)
			if selected.size() >= 30:
				break
	_apply_selection_flags()
	show_message("框选 %d 人" % selected.size())

func _screen_to_ground(screen: Vector2) -> Variant:
	var cam := player.camera()
	var from := cam.project_ray_origin(screen)
	var dir := cam.project_ray_normal(screen)
	var prev := from
	for i in range(1, 120):
		var p := from + dir * float(i) * 2.0
		if p.y <= world.ground_height(p):
			return prev.lerp(p, 0.5)
		prev = p
	return null

# ---------------- 每帧 ----------------
func _process(delta: float) -> void:
	_elapsed += delta
	if player:
		player.move_input = _joy_vec
		if _joy_id == -1:
			# 无触摸时摇杆归零（键鼠走 player 内部）
			player.move_input = Vector2.ZERO
	_layout_settings()
	_msg_t = maxf(_msg_t - delta, 0.0)
	for i in range(_floaters.size() - 1, -1, -1):
		_floaters[i]["life"] = float(_floaters[i]["life"]) - delta
		_floaters[i]["pos"] = (_floaters[i]["pos"] as Vector3) + Vector3(0, delta * 0.9, 0)
		if float(_floaters[i]["life"]) <= 0.0:
			_floaters.remove_at(i)
	queue_redraw()

# ---------------- 矢量绘制 ----------------
func _draw() -> void:
	if manager == null or player == null:
		return
	# 剪除已死亡/已释放的选中引用（尸体清理会 queue_free，避免悬空引用逐帧报错）
	if not selected.is_empty():
		var before := selected.size()
		selected = selected.filter(func(su): return is_instance_valid(su) and not su.is_dead())
		if selected.size() != before:
			_apply_selection_flags()
	var vp := get_viewport_rect().size
	# 顶部状态条
	draw_rect(Rect2(8, 8, 330, 54), Color(0.05, 0.08, 0.12, 0.78))
	draw_string(font, Vector2(18, 32), "我方存活 %d  敌方存活 %d  击杀 %d:%d" % [manager.alive_count(0), manager.alive_count(1), manager.kills[0], manager.kills[1]], HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color.WHITE)
	if selected.is_empty():
		draw_string(font, Vector2(18, 54), "已选 0/30  FPS %d" % Engine.get_frames_per_second(), HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color(0.75, 0.85, 1))
	else:
		var ns := 0
		var nb := 0
		var nr := 0
		var nsp := 0
		for su in selected:
			if su.weapon.id == "spear":
				nsp += 1
			elif su.weapon.kind == WeaponData.Kind.MELEE:
				ns += 1
			elif su.weapon.kind == WeaponData.Kind.BOW:
				nb += 1
			else:
				nr += 1
		draw_string(font, Vector2(18, 54), "已选 %d/30（剑%d 矛%d 弓%d 枪%d） FPS %d" % [selected.size(), ns, nsp, nb, nr, Engine.get_frames_per_second()], HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color(0.75, 0.85, 1))
	# 玩家血条
	draw_rect(Rect2(8, 68, 220, 12), Color(0.3, 0.05, 0.05, 0.9))
	draw_rect(Rect2(8, 68, 220 * clampf(player.hp / 100.0, 0, 1), 12), Color(0.3, 0.95, 0.4, 0.95))
	# 据点状态
	var y := 92.0
	for h in strongholds:
		var owner: int = h["owner"]
		var col := Color(0.3, 0.6, 1) if owner == 0 else (Color(0.95, 0.35, 0.3) if owner == 1 else Color(0.8, 0.8, 0.8))
		draw_circle(Vector2(20, y + 5), 6, col)
		draw_string(font, Vector2(32, y + 10), String(h["name"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color.WHITE)
		var prog: float = float(h.get("progress", 0.0))
		if prog > 0.01:
			var cf: int = int(h.get("contest", -1))
			draw_rect(Rect2(32, y + 13, 90, 5), Color(0.2, 0.2, 0.2, 0.85))
			draw_rect(Rect2(32, y + 13, 90 * prog, 5), Color(0.35, 0.65, 1) if cf == 0 else Color(0.95, 0.4, 0.3))
			y += 8.0
		y += 20.0
	# 罗盘条（顶部中央）：按玩家朝向滚动刻度
	var yaw := 0.0
	if player:
		var fd := player.facing_dir()
		yaw = atan2(fd.x, fd.z)
	var comp := Rect2(vp.x * 0.5 - 130, 8, 260, 22)
	draw_rect(comp, Color(0.04, 0.07, 0.11, 0.7))
	var dirs := [[0.0, "北"], [PI * 0.5, "东"], [PI, "南"], [-PI * 0.5, "西"]]
	for d in dirs:
		var rel := wrapf(float(d[0]) - yaw, -PI, PI)
		if absf(rel) < 1.15:
			var tx := comp.get_center().x + rel / 1.15 * 120.0
			draw_string(font, Vector2(tx - 7, 24), String(d[1]), HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color(1, 0.9, 0.5) if absf(rel) < 0.12 else Color(0.85, 0.9, 1))
	draw_line(comp.get_center() + Vector2(0, -8), comp.get_center() + Vector2(0, 2), Color(1, 0.4, 0.3), 2.0)
	# 小地图（右上）
	var mm := Rect2(vp.x - 208, 8, 200, 200)
	draw_rect(mm, Color(0.04, 0.09, 0.05, 0.85))
	draw_rect(mm, Color(1, 1, 1, 0.4), false, 1.5)
	var to_map := func(p: Vector3) -> Vector2:
		return mm.position + Vector2((p.x + 750.0) / 1500.0, (p.z + 750.0) / 1500.0) * mm.size
	# 河流近似线
	for i in range(0, 40):
		var x0 := -750.0 + i * 37.5
		draw_line(to_map.call(Vector3(x0, 0, TerrainWorld.river_center_z(x0))), to_map.call(Vector3(x0 + 37.5, 0, TerrainWorld.river_center_z(x0 + 37.5))), Color(0.3, 0.55, 0.95, 0.8), 3.0)
	for h in strongholds:
		var hoc: int = int(h.get("owner", -1))
		draw_rect(Rect2(to_map.call(h["pos"]) - Vector2(4, 4), Vector2(8, 8)), Color(0.35, 0.65, 1) if hoc == 0 else (Color(1, 0.4, 0.35) if hoc == 1 else Color(1, 0.9, 0.3)))
	for s in manager.soldiers:
		if s.is_dead():
			continue
		draw_circle(to_map.call(s.global_position), 2.2, Color(0.35, 0.65, 1) if s.faction == 0 else Color(1, 0.4, 0.35))
	draw_circle(to_map.call(player.global_position), 4, Color(1, 0.9, 0.3))
	# 开局操作提示（30 秒后自动隐藏）
	if _elapsed < 30.0:
		var hy := vp.y - 190.0
		draw_rect(Rect2(8, hy, 300, 76), Color(0.04, 0.07, 0.11, 0.72))
		draw_string(font, Vector2(16, hy + 20), "左键拖拽框选小队（≤30）", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color(0.9, 0.93, 1))
		draw_string(font, Vector2(16, hy + 40), "右键环形菜单 / 按钮 / 数字键1-4 下令", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color(0.9, 0.93, 1))
		draw_string(font, Vector2(16, hy + 60), "WASD移动 Q/E转相机 F射击 P暂停", HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color(0.9, 0.93, 1))
	if get_tree().paused:
		draw_rect(Rect2(0, 0, vp.x, vp.y), Color(0, 0, 0, 0.45))
		draw_string(font, Vector2(vp.x * 0.5 - 60, vp.y * 0.5), "已暂停", HORIZONTAL_ALIGNMENT_LEFT, -1, 34, Color.WHITE)
	# 框选矩形
	if _dragging:
		draw_rect(Rect2(_drag_start, _drag_now - _drag_start).abs(), Color(0.4, 1, 0.5, 0.18))
		draw_rect(Rect2(_drag_start, _drag_now - _drag_start).abs(), Color(0.4, 1, 0.5, 0.9), false, 1.5)
	# 环形菜单
	if _radial_open:
		var labels := ["跟随", "冲锋", "驻守", "撤退"]
		for i in 4:
			var a0 := -PI + i * TAU / 4.0 + 0.06
			var a1 := -PI + (i + 1) * TAU / 4.0 - 0.06
			var pts := PackedVector2Array([_radial_pos])
			for k in range(9):
				var a := lerpf(a0, a1, k / 8.0)
				pts.append(_radial_pos + Vector2(cos(a), sin(a)) * 86.0)
			draw_colored_polygon(pts, Color(0.12, 0.2, 0.34, 0.92) if i % 2 == 0 else Color(0.2, 0.16, 0.1, 0.92))
			var mid := (a0 + a1) * 0.5
			var lp := _radial_pos + Vector2(cos(mid), sin(mid)) * 56.0
			draw_string(font, lp - Vector2(16, -5), labels[i], HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color.WHITE)
		draw_circle(_radial_pos, 20, Color(0.05, 0.07, 0.1, 0.95))
	# 指令落点标记（冲锋/驻守目标，5 秒）
	if marker_t > 0.0:
		marker_t -= get_process_delta_time()
		var cam2 := player.camera()
		if not cam2.is_position_behind(ground_marker):
			var mp := cam2.unproject_position(ground_marker + Vector3(0, 0.4, 0))
			draw_circle(mp, 10, Color(1, 0.85, 0.3, 0.9), false, 2.5)
			draw_line(mp + Vector2(-14, 0), mp + Vector2(14, 0), Color(1, 0.85, 0.3, 0.9), 2.0)
			draw_line(mp + Vector2(0, -14), mp + Vector2(0, 14), Color(1, 0.85, 0.3, 0.9), 2.0)
	# 伤害飘字
	var cam := player.camera()
	for f in _floaters:
		if cam.is_position_behind(f["pos"]):
			continue
		var sp := cam.unproject_position(f["pos"])
		var a: float = clampf(float(f["life"]) / 0.9, 0.0, 1.0)
		var c: Color = f["color"]
		c.a = a
		draw_string(font, sp, String(f["text"]), HORIZONTAL_ALIGNMENT_LEFT, -1, 18, c)
	# 摇杆（触摸中以触点为原点，否则画默认位置）
	var joy_base := _joy_anchor if _joy_id != -1 else Vector2(110, vp.y - 110)
	draw_circle(joy_base, 52, Color(1, 1, 1, 0.12))
	draw_circle(joy_base, 52, Color(1, 1, 1, 0.35), false, 2)
	draw_circle(joy_base + _joy_vec * 34.0, 22, Color(1, 1, 1, 0.35))
	# 消息
	if _msg_t > 0.0:
		draw_string(font, Vector2(vp.x * 0.5 - 120, 36), _message, HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color(1, 0.95, 0.6))
	if external_status != "":
		draw_string(font, Vector2(10, vp.y - 14), external_status, HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color(0.85, 0.9, 1))
	if _pending_ground_order != "":
		draw_string(font, Vector2(vp.x * 0.5 - 140, 62), "点选地面设置%s点" % ORDER_LABELS.get(_pending_ground_order, ""), HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color(0.6, 1, 0.7))
