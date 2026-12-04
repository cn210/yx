# Changelog — Sandbox War

## 2026-12-04（沙盒本地开发轮）
- LimboAI 行为树真实接入：代码构建 Selector→[感知/巡逻]，自定义 BTAction 任务，失败回退 FSM。
- 玩家可射击（F/按钮，锥内索敌，统一武器口径）+ 程序化音效（射击/死亡/号令，零音频文件）。
- 战争循环：45 秒增援波次、敌军攻势波、夺点进度条、据点计数、胜负判定、指令落点标记。
- 远程兵种风筝走位、冲锋提速 25%、涉水减速 55%、尸体 8 秒清理、阵型偏移缓存。
- 新增本地一键构建脚本 tools/build_all.sh 与 GitLab CI 流水线。
- 沙盒本地从源码编译 Godot 模板进行无头实跑验证（进行中，见 README 交付状态）。

## 2026-12-03（首版）
- 项目骨架：Godot 4.7.2 + Terrain3D 1.1.0 + LimboAI 1.8.1 + UnitCore(C++)。
- 1.5km 地形/河流/4 据点、100 人混编、统一 WeaponData、矢量 UI、基准模式。
- GitHub Actions 流水线（后被账号计费上限暂停，见 GITLAB.md）。
