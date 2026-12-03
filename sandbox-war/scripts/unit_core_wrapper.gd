class_name UnitCoreWrapper
extends RefCounted

## UnitCore (C++ GDExtension) 的 GDScript 入口。扩展未加载时自动降级为
## 纯 GDScript 等价实现，保证编辑器/无扩展环境也能运行（性能差异如实记录在 README）。

var _core: Object = null
var using_native := false

func _init() -> void:
	if ClassDB.class_exists("UnitCore"):
		_core = ClassDB.instantiate("UnitCore")
		using_native = _core != null

func compute_formation(count: int, columns: int, spacing: float) -> PackedVector3Array:
	if using_native:
		return _core.compute_formation(count, columns, spacing)
	var out := PackedVector3Array()
	out.resize(count)
	for i in count:
		var col := i % maxi(columns, 1)
		var row := i / maxi(columns, 1)
		out[i] = Vector3((float(col) - float(maxi(columns, 1) - 1) * 0.5) * spacing, 0, -float(row) * spacing)
	return out

func step_positions(positions: PackedVector3Array, targets: PackedVector3Array,
		speeds: PackedFloat32Array, radii: PackedFloat32Array, delta: float, min_dist: float) -> PackedVector3Array:
	if using_native:
		return _core.step_positions(positions, targets, speeds, radii, delta, min_dist)
	# GDScript 降级：同一算法的直译（网格分离），仅作无扩展环境兜底。
	var out := positions.duplicate()
	var n := positions.size()
	var cell := maxf(min_dist, 0.01)
	var grid := {}
	for i in n:
		var k := Vector2i(floori(positions[i].x / cell), floori(positions[i].z / cell))
		if not grid.has(k): grid[k] = []
		grid[k].append(i)
	for i in n:
		var p := positions[i]
		var to: Vector3 = targets[i] - p
		to.y = 0
		var dist := to.length()
		var np := p
		if dist > 0.05:
			np += to / dist * minf(dist, speeds[i] * delta)
		var c := Vector2i(floori(p.x / cell), floori(p.z / cell))
		for gx in range(c.x - 1, c.x + 2):
			for gz in range(c.y - 1, c.y + 2):
				for j in grid.get(Vector2i(gx, gz), []):
					if j == i: continue
					var d: Vector3 = p - positions[j]
					d.y = 0
					var dd := d.length()
					var want := radii[i] + radii[j]
					if dd > 0.0001 and dd < want:
						np += d / dd * (want - dd) * 0.5
		np.y = targets[i].y
		out[i] = np
	return out
