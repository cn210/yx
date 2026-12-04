class_name BTSense
extends BTAction

## LimboAI 自定义任务：感知最近的敌人，写入 agent 的 ai_* 字段。
## 找到返回 SUCCESS（走战斗分支），没有返回 FAILURE（走巡逻分支）。
## agent 预期为 Soldier（有 _manager / ai_intent / ai_target_pos 字段）。

func _tick(_delta: float) -> Status:
	var soldier = agent as Soldier
	if soldier == null or soldier._manager == null:
		return FAILURE
	var enemy: Soldier = soldier._manager.nearest_enemy(soldier, 60.0)
	if enemy != null and is_instance_valid(enemy) and not enemy.is_dead():
		soldier.ai_intent = "combat"
		soldier.ai_target_pos = enemy.global_position
		return SUCCESS
	return FAILURE
