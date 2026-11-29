extends Node
## G0 探针唯一职责：打印初始化日志证明 GDScript 主场景已运行。
## 就绪信号经 Godot 官方 GodotHost.onGodotMainLoopStarted() 回调通知宿主（不在 GDScript 里反射调 Java：
## JavaClassWrapper 在 4.3 上有类名格式坑，实测触发 JNI 非法类名原生崩溃，已弃用该路径）。

func _ready() -> void:
	print("GodotModule initialized at " + Time.get_datetime_string_from_system())
