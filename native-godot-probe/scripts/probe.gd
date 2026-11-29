extends Node
## G0 探针唯一职责：打印初始化日志 → 经 Java 静态桥通知宿主 → 宿主转交 WebView。
## 不得在此扩展任何渲染/逻辑功能（G1 基准测试另行定稿）。

func _ready() -> void:
	print("GodotModule initialized at " + Time.get_datetime_string_from_system())
	if Engine.has_singleton("JavaClassWrapper"):
		var bridge = JavaClassWrapper.wrap("com/cn210/outpost07/GodotProbeBridge") # JNI 斜杠格式，点分会触发 JNI illegal class name 原生崩溃（实测）
		if bridge:
			bridge.notifyGodotReady()
			print("GodotModule bridge notifyGodotReady() called")
		else:
			print("GodotModule bridge class not found")
	else:
		print("GodotModule JavaClassWrapper unavailable (non-Android?)")
