# Sandbox War — 小型开放世界战争沙盒（Godot 4.7）

安卓横屏。Godot 4.7.2 + Terrain3D v1.1.0 + LimboAI v1.8.1 + 自建 GDExtension C++ 模块 **UnitCore**。
在本仓库独立目录 `sandbox-war/` 内，与旧项目互不干扰（平台限制无法另开分支，见文末说明）。

## 玩法
- 1.5km×1.5km 单图（解析高度函数生成：丘陵/平原/一条蜿蜒河，边缘抬高成盆地），常驻加载、无流式。
- 4 个据点（河畔村庄 / 中央堡垒 / 北山哨塔 / 东原村庄）为巡逻与争夺锚点，人数优势持续 5 秒易主。
- 玩家第三人称，指挥 **30 人混编小队**（剑士/弓手/火枪手各 10）：左键拖框选（上限 30），
  右键呼出环形菜单或右下按钮下达 **跟随 / 冲锋 / 驻守 / 撤退**；冲锋/驻守需再点选地面目标点。
- 敌军 70 人分驻据点巡逻/警戒，受击或接敌进入战斗。**同屏总计 100 人**。
- 战争持续运转：每 45 秒增援波次（据点按归属补兵）、敌军攻势波（随机据点派兵向我方推进）、
  据点夺点进度条、胜负判定；玩家本人可射击（F 键/射击按钮，前方锥内索敌）；程序化音效（零音频文件）。
- 统一武器数据 `WeaponData`（melee/bow/firearm 混编）：近战直击、弓箭抛物线+对象池（160）、
  火枪瞬时射线+曳光（保守实现：固定命中判定，未做遮挡/逐弹道，见"已知降级"）。

## 架构
| 模块 | 实现 |
|---|---|
| 地形 | Terrain3D（高度图 769×769@2m，由解析函数生成）；插件不可用时自动降级静态网格，二者与单位贴地共用同一 `height_at()` |
| 大规模单位 | **UnitCore (C++)**：阵型偏移、批量位置步进、空间哈希粗分离；未加载扩展时自动降级 GDScript 等价实现 |
| AI | LimboAI 行为树（Selector→[感知→战斗 / 巡逻]，自定义 BTAction 任务写意图）+ 内置状态机；扩展不可用时自动回退 FSM，两条路径共用同一套移动/开火执行层 |
| 群体 | GSAI 式处理：阵型槽位（跟随松散 1.9m / 冲锋收拢 1.1m）+ UnitCore 分离推挤 |
| UI | **零贴图**：全部 Control + StyleBoxFlat + `_draw()`（血条、小地图、框选、环形菜单、伤害飘字、摇杆） |
| 美术 | 全部低模原语拼装（胶囊/盒/球/圆柱）+ 程序摆动动画，无外部模型与贴图文件；因此 glTF "-loop" 命名约定不适用（无 glTF 资源） |

## 构建（CI）
`.github/workflows/sandbox-war.yml`（手动触发或 push 本目录）：
1. CI 下载 Godot 4.7.2 编辑器+模板、Terrain3D/LimboAI 官方 release 二进制并注入 addons；
2. 克隆 godot-cpp（4.5 分支，向前兼容 4.7）以 scons 构建 UnitCore 的 Linux/Android 库；
3. 导出 Linux 包并以 `--benchmark` 跑 100 人冲锋基准（12 秒帧率统计 + 每 0.5s 截图帧 → ffmpeg 合成录屏）；
4. 导出 Android APK 并以 debug keystore 签名（可侧载，非商店签名）。
产物：Actions artifact `sandbox-war-build`（APK、Linux 包、evidence/ 基准与截图与录屏）。

## 本地实跑验证（2026-12-04，开发沙盒内完成，不依赖 CI）
- 沙盒从源码编译 Godot 4.7 模板（x11/vulkan 全关的无头构建）+ 从源码编译 UnitCore/Terrain3D/LimboAI
  三个 GDExtension，手工 PCK 打包（tools/pack_pck.py）后无头实跑：
  **100 单位、零 SCRIPT ERROR、平均 143 FPS（无头逻辑帧率，非渲染帧率）、20 秒内 27+ 人阵亡、
  总伤害约 3500、中央堡垒被夺取**；120 秒浸泡测试验证增援/攻势/夺点/尸体清理全循环稳定。
  原始输出见 `evidence/benchmark-headless.txt` 与 `evidence/soak-120s.txt`。
- 复现：`tools/run_headless_test.sh <Godot二进制>`（基准）；`--soak` 参数跑浸泡测试。
- UnitCore 步进耗时实测（每帧 1 次批量调用，沙盒 2 核无头）：100 人 原生 0.041ms vs GDScript 降级 0.301ms；
  300 人（`--stress`）原生 0.085ms vs 降级 0.986ms。C++ 后端约 7–12 倍余量，GDScript 降级在 100 人规模亦可用。
  注意：无头模式帧率被引擎上限锁定在约 144，avg_fps 不作渲染性能结论，真机帧率仍需 APK 实测。

## 已知降级 / 未实现（如实列明）
1. **LimboAI 行为树为代码构建而非 .tres 资产**：BT 图（Selector→感知/巡逻两个 Sequence）在运行时以代码
   构建并挂 BTPlayer（自定义任务 `scripts/ai/bt_sense.gd`、`bt_patrol.gd`），构建任一步失败即全体回退内置
   状态机；启动日志 `[LimboAI] behavior tree built: true/false` 与基准输出的 `limbo_available` 可验证走的是哪条路径。
2. **火枪为瞬时命中**：固定命中判定盒，未做墙体遮挡与弹丸飞行（按需求方"保守采用"口径实现并在此注明）。
3. **帧率证据为 CI 软件渲染数字**（xvfb + lavapipe/OpenGL3），代表 CPU 逻辑与提交开销下限参考，**不是安卓真机帧率**；真机数据需安装 APK 后实测。
4. **玩家本体不受伤**：敌军只索敌士兵，避免 70 人围殴玩家；玩家血条为占位状态显示。
5. 二进制体积：Terrain3D/LimboAI/UnitCore 库使 APK 大于纯 GDScript 工程，属预期代价。
6. 本项目按平台限制建在当前分支的独立目录 `sandbox-war/`，**未另开 git 分支**（平台单分支约束），旧项目文件未改动。

## 操作
- WASD 移动（或左下虚拟摇杆），Q/E 或中键拖动转相机，空格跳跃（或跳跃按钮）。
- 左键拖拽框选友军（≤30）→ 右键环形菜单 / 右下按钮下令；冲锋/驻守后点选地面。
- 触屏：左半屏下部为摇杆，右半屏拖动转相机，按钮下令。
