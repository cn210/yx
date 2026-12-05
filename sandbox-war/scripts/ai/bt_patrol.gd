class_name BTPatrol
extends BTAction

## LimboAI 自定义任务：巡逻意图。以据点 home 为锚缓慢移动巡逻点，
## 写入 agent.ai_target_pos，供 Soldier.decide 作为移动目标。恒返回 SUCCESS。

func _tick(_delta: float) -> Status:
	var soldier = agent as Soldier
	if soldier == null:
		return FAILURE
	soldier.ai_intent = "patrol"
	soldier.ai_ticks += 1
	var t: float = Time.get_ticks_msec() / 1000.0 + soldier.patrol_seed
	var anchor: Vector3 = soldier.home + Vector3(sin(t * 0.11) * 16.0, 0, cos(t * 0.09) * 16.0)
	if soldier.global_position.distance_to(soldier.home) > 60.0:
		anchor = soldier.home
	soldier.ai_target_pos = anchor
	return SUCCESS
