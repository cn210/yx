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
	return base

func ground_height(pos: Vector3) -> float:
	if terrain_ok and _terrain3d != null:
		var data = _terrain3d.get("data")
		if data != null and data.has_method("get_height"):
			var h: float = data.get_height(pos)
			if not is_nan(h):
				return h
	return height_at(pos.x, pos.z)

## 构建地形。返回 true 表示 Terrain3D 路径成功，false 走后备网格。
func build(parent: Node3D, force_fallback: bool) -> bool:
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
	t.set("vertex_spacing", 2.0)
	parent.add_child(t)
	# 生成高度图（769x769 @2m）并导入 Terrain3D 数据
	var res := 769
	var img := Image.create(res, res, false, Image.FORMAT_RH)
	for j in res:
		for i in res:
			var x := -HALF + float(i) / float(res - 1) * MAP_SIZE
			var z := -HALF + float(j) / float(res - 1) * MAP_SIZE
			img.set_pixel(i, j, Color(height_at(x, z), 0, 0))
	var data = t.get("data")
	if data == null or not data.has_method("import_images"):
		parent.remove_child(t)
		t.queue_free()
		return false
	# import_images(images, global_position, offset, scale)：global_position 为导入区中心，
	# 水平覆盖 = 图像尺寸 x vertex_spacing(769x2=1538m)，scale 为高度倍率（RH 已是米，用 1.0）
	data.import_images([img, null, null], Vector3.ZERO, 0.0, 1.0) # 数组须满 TYPE_MAX(3)，其余可 null
	if data.has_method("get_height"):
		var probe: float = data.get_height(Vector3(0, 0, 0))
		if is_nan(probe):
			parent.remove_child(t)
			t.queue_free()
			return false
	_terrain3d = t
	# 材质：用工程内程序纹理（草地/岩石双色噪声），无外部贴图依赖也可跑
	var mat_res = load("res://data/terrain_material.tres")
	if mat_res != null:
		t.set("material", mat_res)
	return true

func _build_fallback_mesh(parent: Node3D) -> void:
	var step := 6.0
	var n := int(MAP_SIZE / step)
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var verts: PackedVector3Array = []
	for j in n:
		for i in n:
			var x0 := -HALF + i * step
			var z0 := -HALF + j * step
			var quad := [
				Vector3(x0, 0, z0), Vector3(x0 + step, 0, z0), Vector3(x0 + step, 0, z0 + step),
				Vector3(x0, 0, z0), Vector3(x0 + step, 0, z0 + step), Vector3(x0, 0, z0 + step),
			]
			for v in quad:
				verts.append(Vector3(v.x, height_at(v.x, v.z), v.z))
	for v in verts:
		st.set_normal(Vector3.UP)
		st.add_vertex(v)
	# 用简单法线重算（逐面）交给 generate_normals 近似
	var mesh := st.commit()
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	var smat := StandardMaterial3D.new()
	smat.albedo_color = Color(0.32, 0.42, 0.24)
	smat.roughness = 1.0
	mi.material_override = smat
	parent.add_child(mi)

## 河流水面（半透明蓝面，无贴图）
func build_water(parent: Node3D) -> void:
	var plane := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(MAP_SIZE, MAP_SIZE)
	plane.mesh = pm
	plane.position.y = WATER_Y
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(0.15, 0.35, 0.55, 0.78)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.roughness = 0.15
	m.metallic = 0.1
	plane.material_override = m
	parent.add_child(plane)
