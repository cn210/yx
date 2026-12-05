class_name TerrainWorld
extends Node3D

## 世界地形：解析高度函数为唯一真相源，三处共用同一公式，保证视觉与玩法贴地一致：
##   1) Terrain3D 高度图生成（插件可用时）
##   2) 后备静态网格（插件缺失/无头模式时）
##   3) 所有单位的 ground_height() 贴地采样
## 地图 1500x1500m：丘陵 + 一条蜿蜒河流（水面 y=WATER_Y）+ 平原战场。

const MAP_SIZE := 1500.0
const HALF := 750.0
const WATER_Y := 6.0

var _noise := FastNoiseLite.new()
var _terrain3d: Node = null
var terrain_ok := false

func _init() -> void:
	_noise.seed = 1337
	_noise.noise_type = FastNoiseLite.TYPE_SIMPLEX_SMOOTH
	_noise.frequency = 0.0016
	_noise.fractal_octaves = 4
	_noise.fractal_gain = 0.55

static func river_center_z(x: float) -> float:
	return 170.0 * sin(x * 0.0016) + 110.0 * cos(x * 0.0009)

## 解析高度（米）。平原约 9~16，丘陵最高约 55，河道压到约 2。
func height_at(x: float, z: float) -> float:
	var n := _noise.get_noise_2d(x, z) # -1..1
	var hills := pow(maxf(n, 0.0), 1.6) * 52.0
	var base := 10.0 + n * 3.0 + hills
	# 边缘抬高成天然边界（盆地战场）
	var edge := maxf(absf(x), absf(z)) / HALF
	if edge > 0.78:
		base += pow((edge - 0.78) / 0.22, 2.0) * 60.0
	# 河流雕刻：距河心越近越深
	var d := absf(z - river_center_z(x))
	var carve := smoothstep(46.0, 6.0, d)
	base = lerpf(base, 2.0, carve * 0.92)
	# 东南湖泊（洼地蓄水，与河流同水面）
	var ld := Vector2(x, z).distance_to(Vector2(480.0, 470.0))
	if ld < 140.0:
		base = lerpf(base, 1.2, smoothstep(140.0, 55.0, ld) * 0.95)
	return base

func ground_height(pos: Vector3) -> float:
	if terrain_ok and _terrain3d != null:
		var data = _terrain3d.get("data")
		if data != null and data.has_method("get_height"):
			var h: float = data.get_height(pos)
			if not is_nan(h):
				return h
	return height_at(pos.x, pos.z)

## 地表颜色（高度+坡度驱动，两条渲染路径共用）：深水沙滩/草地渐变/岩石/雪线
## 据点间土路（颜色驱动）：点到线段距离场，宽约 7m 渐变土色
static var _paths: Array = []

static func _seg_dist(px: float, pz: float, a: Vector2, b: Vector2) -> float:
	var ab := b - a
	var t := clampf((Vector2(px, pz) - a).dot(ab) / maxf(ab.length_squared(), 0.001), 0.0, 1.0)
	return (a + ab * t).distance_to(Vector2(px, pz))

static func _path_dist(x: float, z: float) -> float:
	if _paths.is_empty():
		var spawn := Vector2(-120, river_center_z(-120) + 130.0)
		var v1 := Vector2(-260, river_center_z(-260) + 70.0)
		var fort := Vector2(30, river_center_z(30) - 120.0)
		var tower := Vector2(300, -330)
		var v2 := Vector2(430, 190)
		var lake := Vector2(330, 400)
		_paths = [[v1, spawn], [spawn, fort], [v1, fort], [fort, tower], [fort, v2], [fort, lake], [v2, lake]]
	var d := 1e9
	for seg in _paths:
		d = minf(d, _seg_dist(x, z, seg[0], seg[1]))
	return d

func color_at(x: float, z: float, h: float, slope: float) -> Color:
	if h < WATER_Y + 0.7:
		return Color(0.55, 0.48, 0.32) # 河岸沙
	var n := _noise.get_noise_2d(x * 0.02, z * 0.02) * 0.5 + 0.5
	var grass := Color(0.19 + n * 0.1, 0.34 + n * 0.12, 0.13)
	var dry := Color(0.45, 0.4, 0.22)
	var rock := Color(0.36, 0.34, 0.32)
	var c := grass.lerp(dry, clampf((h - 18.0) / 30.0, 0.0, 1.0))
	var n2 := _noise.get_noise_2d(x * 0.008 + 500.0, z * 0.008) * 0.5 + 0.5
	c = c.lerp(Color(0.13, 0.26, 0.1), n2 * 0.35) # 苔藓斑块
	c = c.lerp(Color(0.5, 0.44, 0.3), smoothstep(0.75, 0.95, _noise.get_noise_2d(x * 0.05 - 300.0, z * 0.05) * 0.5 + 0.5) * 0.3) # 细土斑
	c = c.lerp(rock, clampf((slope - 0.45) / 0.6, 0.0, 1.0))
	var pd := _path_dist(x, z)
	if pd < 7.0 and slope < 0.5:
		c = c.lerp(Color(0.52, 0.44, 0.3), smoothstep(7.0, 2.5, pd) * 0.75) # 土路
	if h > 46.0:
		c = c.lerp(Color(0.9, 0.92, 0.95), clampf((h - 46.0) / 12.0, 0.0, 1.0))
	return c

## 构建地形。返回 true 表示 Terrain3D 路径成功，false 走后备网格。
func build(parent: Node3D, force_fallback: bool) -> bool:
	# Android（含安卓编辑器）上 Terrain3D 的编辑器库/材质链不稳定，曾出现地表不可见；
	# 手机端直接使用同源高度/颜色生成的自建地形网格，保证土地可见且与玩法高度一致。
	if OS.has_feature("android"):
		force_fallback = true
	if not force_fallback and ClassDB.class_exists("Terrain3D"):
		if _build_terrain3d(parent):
			terrain_ok = true
			return true
		push_warning("Terrain3D 构建失败，降级为静态高度网格")
	_build_fallback_mesh(parent)
	return false

func _build_terrain3d(parent: Node3D) -> bool:
	var script_res := load("res://addons/terrain_3d/terrain_3d.gd") if ResourceLoader.exists("res://addons/terrain_3d/terrain_3d.gd") else null
	var t: Node = null
	if ClassDB.class_exists("Terrain3D"):
		t = ClassDB.instantiate("Terrain3D")
	if t == null:
		return false
	t.set("region_size", 256)
	t.set("vertex_spacing", 1500.0 / 1024.0)
	parent.add_child(t)
	# 生成高度图+颜色图（1025x1025 @1.46m）并导入 Terrain3D 数据
	var res := 1025
	var img := Image.create(res, res, false, Image.FORMAT_RH)
	var cimg := Image.create(res, res, false, Image.FORMAT_RGBA8)
	var heights := PackedFloat32Array()
	heights.resize(res * res)
	for j in res:
		for i in res:
			var x := -HALF + float(i) / float(res - 1) * MAP_SIZE
			var z := -HALF + float(j) / float(res - 1) * MAP_SIZE
			var h := height_at(x, z)
			heights[j * res + i] = h
			img.set_pixel(i, j, Color(h, 0, 0))
	for j in res:
		for i in res:
			var x := -HALF + float(i) / float(res - 1) * MAP_SIZE
			var z := -HALF + float(j) / float(res - 1) * MAP_SIZE
			var h := heights[j * res + i]
			var hx := heights[j * res + mini(i + 1, res - 1)] - heights[j * res + maxi(i - 1, 0)]
			var hz := heights[mini(j + 1, res - 1) * res + i] - heights[maxi(j - 1, 0) * res + i]
			var slope := sqrt(hx * hx + hz * hz) / (2.0 * (MAP_SIZE / float(res - 1)))
			cimg.set_pixel(i, j, color_at(x, z, h, slope))
	var data = t.get("data")
	if data == null or not data.has_method("import_images"):
		parent.remove_child(t)
		t.queue_free()
		return false
	# import_images(images, global_position, offset, scale)：global_position 为导入区中心，
	# 水平覆盖 = 图像尺寸 x vertex_spacing(1025x1.4648≈1500m)，scale 为高度倍率（RH 已是米，用 1.0）
	data.import_images([img, null, cimg], Vector3.ZERO, 0.0, 1.0) # [高度, 控制(可空), 颜色]
	if data.has_method("get_height"):
		var probe: float = data.get_height(Vector3(0, 0, 0))
		if is_nan(probe):
			parent.remove_child(t)
			t.queue_free()
			return false
	_terrain3d = t
	# 上色走导入的颜色图（见上），不加载外部材质资源
	return true

func _build_fallback_mesh(parent: Node3D) -> void:
	# 先铺一层不透明大地兜底，避免任何网格/插件异常时看到透明地板。
	var under := MeshInstance3D.new()
	var upm := PlaneMesh.new()
	upm.size = Vector2(MAP_SIZE, MAP_SIZE)
	under.mesh = upm
	under.position.y = 0.0
	var umat := StandardMaterial3D.new()
	umat.albedo_color = Color(0.32, 0.34, 0.2)
	umat.roughness = 1.0
	under.material_override = umat
	parent.add_child(under)
	var step := 6.0
	var n := int(MAP_SIZE / step)
	# 预采样网格高度，避免每条边重复计算噪声。
	var heights := PackedFloat32Array()
	heights.resize((n + 1) * (n + 1))
	for j in n + 1:
		for i in n + 1:
			heights[j * (n + 1) + i] = height_at(-HALF + i * step, -HALF + j * step)
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for j in n:
		for i in n:
			var idx := [j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i, (j + 1) * (n + 1) + i + 1]
			var pts := [
				Vector3(-HALF + i * step, heights[idx[0]], -HALF + j * step),
				Vector3(-HALF + (i + 1) * step, heights[idx[1]], -HALF + j * step),
				Vector3(-HALF + i * step, heights[idx[2]], -HALF + (j + 1) * step),
				Vector3(-HALF + (i + 1) * step, heights[idx[3]], -HALF + (j + 1) * step),
			]
			# Godot 中向上可见的缠绕：a-d-b / a-c-d（旧顺序法线朝下，会被背面剔除成“透明地板”）。
			for v in [pts[0], pts[3], pts[1], pts[0], pts[2], pts[3]]:
				var sl := absf(height_at(v.x + 4.0, v.z) - v.y) + absf(height_at(v.x, v.z + 4.0) - v.y)
				st.set_color(color_at(v.x, v.z, v.y, sl * 0.35))
				st.add_vertex(v)
	st.generate_normals()
	var mesh := st.commit()
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	var smat := StandardMaterial3D.new()
	smat.vertex_color_use_as_albedo = true
	smat.roughness = 1.0
	smat.cull_mode = BaseMaterial3D.CULL_DISABLED # 双保险：任何视角都不让地表被剔除
	mi.material_override = smat
	parent.add_child(mi)

## 河流水面（半透明蓝面，无贴图）
const WATER_SHADER := """
shader_type spatial;
render_mode blend_mix, depth_prepass_alpha, specular_schlick_ggx;
uniform vec4 shallow_color : source_color = vec4(0.16, 0.38, 0.55, 0.78);
uniform vec4 deep_color : source_color = vec4(0.05, 0.18, 0.34, 0.86);
varying vec3 wp;
void vertex() {
	wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	VERTEX.y += sin(wp.x * 0.05 + TIME * 0.9) * cos(wp.z * 0.045 - TIME * 0.7) * 0.14;
}
void fragment() {
	float w1 = sin(wp.x * 0.11 + TIME * 1.3) * sin(wp.z * 0.13 - TIME * 1.1);
	float w2 = sin(wp.x * 0.021 - TIME * 0.6) * sin(wp.z * 0.017 + TIME * 0.5);
	float w3 = sin(wp.x * 0.55 - TIME * 2.2) * sin(wp.z * 0.48 + TIME * 1.9);
	float m = clamp(0.5 + w1 * 0.25 + w2 * 0.35, 0.0, 1.0);
	vec4 c = mix(deep_color, shallow_color, m);
	c.rgb += vec3(0.10, 0.12, 0.12) * smoothstep(0.75, 1.0, w3); // 细碎波光
	ALBEDO = c.rgb;
	ALPHA = c.a;
	ROUGHNESS = 0.12;
	SPECULAR = 0.65;
}
"""

func build_water(parent: Node3D) -> void:
	var plane := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(MAP_SIZE, MAP_SIZE)
	pm.subdivide_width = 96
	pm.subdivide_depth = 96
	plane.mesh = pm
	plane.position.y = WATER_Y
	var sh := Shader.new()
	sh.code = WATER_SHADER
	var m := ShaderMaterial.new()
	m.shader = sh
	plane.material_override = m
	parent.add_child(plane)
