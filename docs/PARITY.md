# PARITY.md — Web 版 → Godot 版数值对照（复原修复第一步：数值考古）

> Web 值全部读自本仓库 `src/` 源码（Config.js 为唯一参数源），非记忆。
> 状态列在第二步对齐后更新。截图/手感验证在文末追加。

| # | 项目 | Web 版数值（出处） | Godot 当前（对齐前） | 差异/换算 | 状态 |
|---|---|---|---|---|---|
| 1 | 主相机 FOV | 74°（Config.camera.fov，垂直 FOV） | 74°（Camera3D.fov 也是垂直） | 定义相同，直接同值 | 已对齐 |
| 2 | 武器相机 FOV | 62°，独立武器相机+clearDepth（Config.viewmodel） | 无独立相机，武器挂主相机(74°) | **机制不同**：Godot 需 SubViewport+第二 Camera3D 才能等效；本轮先记录，见残留清单 | 机制不同 |
| 3 | 眼高 | 1.72m（camera.eyeHeight） | head y=1.62 + 胶囊中心换算 ≈1.62 | 差 0.10 → 改 1.72 | 已对齐 |
| 4 | 触屏拖拽灵敏度 | 2.4×0.0032×0.55 ≈ 0.00422 rad/px（TouchControls×Player.applyLookDelta） | 0.0042 rad/px | 等效 | 已对齐 |
| 5 | 桌面鼠标灵敏度 | PointerLock pointerSpeed 0.62（相对系数） | 0.0022 rad/px（自选） | 机制不同（相对灵敏度 vs 弧度/像素），桌面非主输入，标注 | 机制不同 |
| 6 | 后坐力 | 单发 pitch 0.0042 rad(×0.75~1.25随机)、yaw ±0.0012，回复 damp 14；满匣累计≈5.4° | 无后坐 | 缺失 → 补：开火 pitch 累积+回弹 | 已对齐(补实现) |
| 7 | 开火相机微震 | 0.0018 view offset（Game._camShake） | 无 | 纵切片以 pitch 微震近似 | 已对齐(近似) |
| 8 | 走速/冲刺 | walk 4.6 / sprint 7.4 m/s（绝对值，非倍率） | 4.6 / 7.4 | 同值 | 已对齐 |
| 9 | 加速度/摩擦 | accel 46、friction 12（指数趋近） | 瞬时速度 | 手感差异 → 改指数趋近近似 | 已对齐(近似) |
| 10 | 跳跃初速 | 5.2 m/s | 5.2 | 同值 | 已对齐 |
| 11 | 重力 | -19.6 m/s² | 19.6 | 同值 | 已对齐 |
| 12 | 玩家半径/身高 | 半径 0.36、球体；眼高 1.72 | 胶囊 r0.36 h1.8 | 机制不同（球 vs 胶囊），半径对齐 | 已对齐 |
| 13 | 台阶 | stepHeight 0.42（自写前探射线，Web 后加） | floor_snap_length 0.45 原生 | 机制不同，原生等效或更好 | 换算等效 |
| 14 | 摇杆死区 | 0.14（归一化） | 0.14 | 同值 | 已对齐 |
| 15 | HDRI 环境光强度 | environmentIntensity 0.55 | 默认 1.0 | → ambient_light_energy 0.55 | 已对齐 |
| 16 | 天空背景强度 | backgroundIntensity 0.5 | 默认 1.0 | → background_energy_multiplier 0.5 | 已对齐 |
| 17 | 太阳 | 强度 3.0、色 0xffcf9e、仰角 9°/方位 -24° | 3.0、同色、(-9,-24) 旋转 | 注意 Godot 方向光旋转语义：rotation_degrees(-9,-24,0) 与 Web 球坐标近似等效 | 已对齐 |
| 18 | 半球补光 | 0.3（天蓝/地褐） | 无（仅天空环境光） | 天空环境光已含半球分量，标注近似 | 换算等效 |
| 19 | 补充点光 | 6 盏 practicals（青/橙，呼吸调光） | 无 | 纵切片未补 → 残留清单 | 未对齐(阶段性) |
| 20 | 色调映射 | ACESFilmic、exposure 1.0（OutputPass 一次） | ACES、默认曝光 | → tonemap_exposure 1.0 | 已对齐 |
| 21 | Bloom | strength 0.5 / radius 0.6 / threshold 1.05(HDR) | glow 开、无参 | 机制不同：Godot glow 无 HDR threshold 同义参数，用 glow_bloom≈0.05+intensity 0.5 近似，靠截图调 | 换算等效(截图校) |
| 22 | AO | GTAO：radius 0.55 / scale 1.5 / blend 1.0 | SSAO 开、无参 | **算法不同**（GTAO vs Godot SSAO）：ssao_radius 0.55、intensity 1.5 起调，截图校 | 机制不同 |
| 23 | 暗角/颗粒/色差 | vignette 0.58 / grain 0.008 / chromatic 0.0007 | 无 | Godot 无内置等效（需 canvas shader），残留清单 | 机制不同 |
| 24 | 雾 | 线性雾 26→118m、色 0x3c4a58 | 无 | → fog depth 26/118 同色 | 已对齐 |
| 25 | 阴影 | 2048、PCF、bias -0.00028 / normalBias 0.02、正交半幅 26m 跟随玩家 | 默认 | Godot 阴影参数体系不同：directional_shadow max_distance 120、shadow_bias 近似，截图校浓度 | 换算等效(截图校) |
| 26 | 材质 | 贴图集 albedo+normal+roughness（地面 ground、墙 brick、平台 concrete、套件 metal 三平面） | 纯色 StandardMaterial（**画面全变的主因**） | → 接真实贴图集；GLB 套件用 Godot 原生 uv1_triplanar 等效三平面 | 已对齐 |
| 27 | 武器数值 | 伤害 26、射速 0.098s、弹匣 30/备弹 120、换弹 1.65s | 同值 | 同值 | 已对齐 |
| 28 | 散布 | 腰射 0.016 / 机瞄 0.004 / 移动 0.02 rad | 无散布（正中） | → 补腰射 0.016 随机散布 | 已对齐(补实现) |
| 29 | 曳光 | 宽 0.016m、寿命 0.055s、从真枪口出发 | 同尺寸/同寿命，相机右下近似枪口 | 枪口无独立相机时为近似点，标注 | 换算等效 |
| 30 | 敌人生命/爆头 | 100 HP、爆头 ×2.2 | 100、无爆头区分 | 纵切片单敌人先补倍率判定（按命中高度近似） | 已对齐(近似) |
| 31 | 敌人数量/布点 | 8 个（spots 坐标见 Config.enemies） | 1 个 (0,0,-12) | 纵切片 1 个 → 按 spots 补到 8（静态+Idle，AI 在后阶段） | 已对齐(布点) |
| 32 | 敌人身高 | 1.78m | 1.78m | 同值 | 已对齐 |
| 33 | 敌人 AI 感知 | 距离 34m、视野 118°、听觉 42m、感知间隔 0.18s | 无 AI（静态） | 阶段差（Web 阶段4 vs Godot 纵切片），残留清单，非本轮数值问题 | 未对齐(阶段性) |
| 34 | 敌人移动 | 追击 3.9 / 搜索 2.2 m/s、转向 4.2 rad/s | 无 | 同上 | 未对齐(阶段性) |
| 35 | 敌人攻击 | 间隔 1.9s、3 发点射（0.12s）、伤害 5/发、散布 0.052 rad、攻击距离 22m | 无 | 同上 | 未对齐(阶段性) |
| 36 | 玩家生存 | 100 HP、脱战 6s 后 9HP/s 回复、重生延迟 2.6s | 无 | 同上 | 未对齐(阶段性) |
| 37 | 画质自动降级 | 无（用户要求已删除，菜单四档手动） | 无 | 一致（Godot 同样不做自动降级） | 已对齐 |
| 38 | 弹药补给 | 4 点、+60、25s 刷新（Web 后加） | 无 | 阶段性，残留清单 | 未对齐(阶段性) |

## 对齐改动记录（第二步，代码落点：native-godot/scripts/main.gd）
- 材质：地面=ground 贴图集、围墙=brick、平台=concrete（BoxMesh + uv1_scale 平铺）；
  GLB 套件统一换 metal 贴图集 + `uv1_triplanar`（Godot 原生三平面，等效 Web 的 onBeforeCompile 三平面）。
- 环境：ambient_light_energy 0.55、background_energy_multiplier 0.5、tonemap_exposure 1.0、
  glow 近似参数、ssao_radius 0.55 / ssao_intensity 1.5、线性雾 26/118。
- 玩家：眼高 1.72、水平速度指数趋近（近似 accel 46/friction 12）。
- 武器：补散布 0.016 rad、后坐 pitch 累积（0.0042×随机）+ 14/s 回弹、爆头倍率近似。
- 敌人：按 Config.enemies.spots 补齐 8 个布点（静态 Idle，AI 为阶段性残留）。
