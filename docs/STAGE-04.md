# 阶段 4 — 敌人 AI / 玩家生存

> 截图：`shots/s4-01-idle.jpg` ~ `shots/s4-05-chase.jpg`
> 自检：`node tools/stage4-check.mjs`（需本地 dev server 已启动）

---

## 1. 交付了什么

| 需求 | 实现 | 文件 |
| --- | --- | --- |
| 真正的状态机（不是 if-else 堆） | `STATE` 枚举 + `EnemyAI` 类，每个状态一个 `case`，进入/离开状态集中在 `setState()` | `src/game/EnemyAI.js` |
| 六个状态 | Idle / Alert / Chase / Attack / Search / Dead | 同上 |
| 动画过渡不硬切 | 全部走 `crossFadeTo(clip, 0.18~0.28s)`；`Dead` 用 0.1s 快速收尾 | 同上 |
| 移动不用改 position | `CANNON.Cylinder` 动态刚体（`fixedRotation`），每帧只写 `body.velocity`，撞墙交给 cannon-es | `src/physics/PhysicsWorld.js` `addCharacterBody()` |
| 直接转向 + 简单避障 | 朝目标的单位向量 → 前方 2.4 m 射线探测 → 命中则取法线切线滑走；无 navmesh（单层 44×42 m 场地，不需要） | `EnemyAI.steerTowards()` |
| 群体分离 | `EnemySystem.separationFor()`，2.1 m 内互推，避免叠在一起 | `src/game/EnemySystem.js` |
| 感知绝不只看距离 | **距离 + 视野点积 + 射线遮挡** 三条件同时满足才算看见 | `EnemyAI.sense()` |
| 听觉 | 玩家开枪广播 `enemies.hear(pos, loudness)`，42 m 内的敌人转 Alert 并记住枪声位置 | `ShotSystem.onNoise` → `EnemyAI.hear()` |
| 分帧轮询 | 每个敌人 `(frame + i) % 3 === 0` 才做视觉感知；实测一帧只有 2~3 个体做感知 | `EnemySystem.update()` |
| 敌人开火复用阶段 3 系统 | 复用 `TracerPool` / 火花池 / 新的敌人枪口 sprite（同一个 flipbook 贴图） | `Game._enemyMuzzleFlash()` |
| 玩家受伤反馈 | 血条 + 屏幕边缘红色暗角 + 方向扇形指示 | `src/game/PlayerHealth.js` + `index.html` + `main.css` |
| 死亡 / 重生 | 归零 → `MISSION FAILED` 遮罩 → 2.6 s 后满血重生 | 同上 |
| 死亡彻底清理 | 刚体移除 + mixer 停止 & 解绑 + AI 实例置空 + 代理几何释放 + 从 units 摘除 | `EnemySystem._disposeUnit()` |

新文件 3 个：`src/game/EnemyAI.js`、`src/game/PlayerHealth.js`、`tools/stage4-check.mjs`。
改动的文件：`PhysicsWorld.js`、`EnemySystem.js`、`Game.js`、`ShotSystem.js`、`HUD.js`、`Config.js`、`index.html`、`src/styles/main.css`。

---

## 2. 顺手修掉的两个阶段 3 遗留 bug（必须先说）

这两个都是「阶段 3 的测试恰好没覆盖到」而不是「新写坏的」，不修的话阶段 4 完全跑不起来。

### bug 1：静态刚体的 AABB 永远是原点包围盒 → 物理射线打不到墙

`addStaticBox()` 里顺序是：`new CANNON.Body({ shape })` → `body.position.set(...)`。
cannon-es 在 `addShape()` 里就把 AABB 算了一次（那时位置还是 `(0,0,0)`），
而 `position` 是普通字段、set 完不会把 `aabbNeedsUpdate` 置回 true，
于是 SAP 宽相位里这堵墙的 AABB 一直停在原点附近。

- 现象：射线只有**穿过世界原点附近**时才碰巧命中，其它方向的射线一律 `miss`。
- 阶段 3 没暴露的原因：所有命中测试都朝南墙 `[0,1.72,8] → [0,1.55,-20]`，正好经过原点。
- 修法：`addStaticBox()` / `addCharacterBody()` 里加 `body.updateAABB(); body.aabbNeedsUpdate = true;`

### bug 2：射击射线会打中「敌人刚体」和「玩家自己的刚体」

AABB 修好以后，射线真的能打到东西了，于是暴露第二层问题：
`world.raycastClosest` 默认对**所有**刚体求交，而阶段 4 新增了两类角色刚体：

- 敌人刚体（组 2）—— 命中判定本该走 `EnemySystem.raycast()` 的胶囊代理；
- **玩家自己的刚体** —— 就钉在相机脚下，于是每一枪都先“打中自己”，`shots.stats.hits` 永远是 0。

修法：`PhysicsWorld.raycast()` 默认加 `collisionFilterGroup: 1, collisionFilterMask: 1`，
只和静态场景求交（组 1 = 场景，组 2 = 角色）。修完后阶段 3 的验收数字原样复现（见 §6）。

> 这两条也写进了 `docs/STAGE-03.md` 的末尾「后续修复」里，避免以为阶段 3 的数字是假的。

---

## 3. 感知：三条件同时成立才算「看见」

```js
// ① 距离
if (dist > cfg.sightRange) return false;            // 34 m

// ② 视野夹角（点积，不是用两个 atan2 相减）
const dot = (dx/dist)*sin(facing) + (dz/dist)*cos(facing);
const inFov = dot >= Math.cos(118° / 2);            // 半角 59°
if (!inFov && !close) return false;                 // close = 近距离感知（仍要无遮挡）

// ③ 遮挡：敌人眼睛 → 玩家胸口，射线撞到静态体就看不清
const hit = physics.raycast(eye, dir, len - 0.35);
canSeePlayer = !hit.hit;
```

分帧轮询：`(this._frame + i) % CONFIG.ai.senseStride` 才允许这个敌人本帧做感知，
再叠加 `senseInterval = 0.18 s` 的节流。8 个敌人时一帧最多 3 个跑感知（见验收 §4.2）。

---

## 4. 验收（`tools/stage4-check.mjs`）

**没有帧率数字。** 沙盒是 SwiftShader 软件光栅化，同一段渲染代码能在不同分钟测出 21 ms 和 1976 ms，
帧时间在这个环境里没有意义（阶段 3 已记录该结论）。这里全部用确定性指标。

### 4.1 环境自检

```json
{ "units": 8, "allHaveAI": true, "allHaveBody": true, "playerHP": 100, "domOK": true }
```

### 4.2 感知三重判定

| 场景 | 结果 |
| --- | --- |
| 正前方 12 m，无遮挡 | `canSeePlayer true` |
| 背后 26 m（视野外 + 超出近距感知） | `false` |
| 正前方 40 m（> sightRange 34） | `false` |
| 隔着 CoverWall（墙心距 2.31 m） | `false`，射线命中的就是 `CoverWall` |
| 同样距离但挪到墙侧边开阔处 | `true`（说明是遮挡判出来的，不是距离） |

分帧轮询：连续两帧的 `sense()` 调用数 = **2 / 3**（stride 3，8 个敌人），不是 8。

### 4.3 状态机迁移 + 动画 clip

| 触发 | 状态 | 播放 clip |
| --- | --- | --- |
| 初始 | Idle | `CharacterArmature|Idle` |
| 听到枪声 `hear()` | Alert | `CharacterArmature|Idle`（播 Idle 并转身） |
| 看见玩家 | Chase | `CharacterArmature|Run` |
| 进入 22 m 内 | Attack | `CharacterArmature|Shoot` |

全部经 `crossFadeTo`，没有一次 `stop()/play()` 硬切。

### 4.4 敌人命中率（每个距离 300 发，实测值）

| 距离 | 命中率 | 打偏 | 被掩体挡 | 每轮点射伤害 | 持续 DPS | 理论值* |
| --- | --- | --- | --- | --- | --- | --- |
| 6 m | 1.000 | 0 | 0 | 15.0 | 7.9 | 1.000 |
| 10 m | 0.977 | 0.023 | 0 | 14.7 | 7.7 | 1.000 |
| 14 m | 0.697 | 0.303 | 0 | 10.4 | 5.5 | 0.679 |
| 18 m | 0.413 | 0.587 | 0 | 6.2 | 3.3 | 0.411 |

\* 理论值 = `min(1, (hitRadius / (spread·d))²)`，实测吻合，说明散布模型按设计工作。

掩体验证：躲在 CoverWall 后面连打 **60 发，60 发全被挡，玩家掉血 0**。

### 4.5 玩家受击反馈 / 死亡 / 重生

| 断言 | 结果 |
| --- | --- |
| 血条宽度 | 100 → 70 → 19 → `HP 19`（颜色从绿转橙转红） |
| 受击红边（CSS 实测 opacity） | 峰值 **0.82** |
| 方向指示（CSS 实测 opacity） | 峰值 **0.73**，`rotate(90deg)`（从左侧受击 → 指示在左侧） |
| 脱战回血 | 掉到 88，静置 6 s 后以 9 HP/s 回满 100 |
| 死亡 | `dead true`、`MISSION FAILED` 遮罩 `.show`、`body.player-dead` |
| 死亡后继续受伤 | HP 保持 0（不会变成负血，也不会重复计死） |
| 重生 | HP 100、遮罩隐藏、受击残留特效清零 |

### 4.6 60 秒 × 8 敌人压测（关键验收，确定性指标）

玩家站在场地中央，8 个敌人全部 Chase/Attack，模拟 3600 帧，每 2 秒打死一个（共 8 个），
之后空转 8 秒等死亡动画播完并触发清理：

| 指标 | 前 | 后 |
| --- | --- | --- |
| 堆内存 `usedJSHeapSize` | 40.1 MB | 40.1 MB（**Δ 0**） |
| `enemies.units` | 8 | 0 |
| 动画 mixer 数 | 8 | **0** |
| cannon-es `world.bodies` | 41 | **33**（8 个敌人刚体全部移除） |
| `scene.children` | 61 | 61（尸体没有偷偷留在场景里） |
| 场景里名字以 `enemy_` 开头的对象 | 0 | 0 |
| 几何体 / 纹理 | 199 / 96 | 186 / 96（降 13 = 代理胶囊+头部球被释放） |
| `graveyard.length` | — | 8（每个名字只进来一次） |
| 60 s 模拟耗时 | — | 118~190 ms（`0.033~0.053 ms`/帧/全部敌人） |

状态分布采样（每 0.5 s 一次）落在 `Attack 58 / Chase 30 / Search 20 / Idle 12`，
说明四个状态在真实交火里都走到了，不是只有 Idle 挂着跑。

清理断言：`deadStillInUnits 0`、`unitsWithoutMixer 0`。

---

## 5. 平衡数值（放在 `Config.js` 里，改完刷新即生效）

```js
ai: {
  sightRange: 34,         // 视觉距离上限（m）
  fovDeg: 118,            // 视野全角（半角 59°）
  hearRange: 42,          // 听觉半径（玩家开枪广播）
  senseStride: 3,         // 每 3 帧做一次视觉感知
  senseInterval: 0.18,    // 感知节流（s）
  eyeHeight: 1.45,        // 敌人眼睛高度（射线遮挡起点）

  chaseSpeed: 3.9,        // 追击速度（m/s，玩家冲刺 7.4 / 走路 4.6）
  searchSpeed: 2.2,
  turnSpeed: 4.2,         // 转身角速度（rad/s）
  avoidProbe: 2.4,        // 前方避障探测距离（m）
  separationRadius: 2.1,  // 同伴分离半径（m）

  attackRange: 22,        // 进入 Attack 的距离（m）
  attackInterval: 1.9,    // 两轮点射间隔（s，±20% 抖动）
  burstCount: 3,          // 每轮几发
  burstInterval: 0.12,    // 点射内每发间隔（s）
  spread: 0.052,          // 弹道最大偏转角（rad，≈3.0°）
  hitRadius: 0.6,         // 玩家受弹判定半径（m）
  hitCenterY: 1.0,        // 受弹判定中心高度（m，相对玩家脚底）
  damage: 5,              // 每发伤害
  muzzleHeight: 1.15,

  alertDuration: 1.1,     // Alert 停留时间（s）
  chaseMemory: 2.2,       // 丢失视线后仍追击多久（s）
  searchDuration: 6.0,    // Search 最长时间（s）
},

survival: {
  maxHealth: 100,
  regenDelay: 6.0,        // 脱战多少秒开始回血
  regenRate: 9,           // HP/s
  respawnDelay: 2.6,      // 死亡到重生的时间（s）
  hitFlashDuration: 0.55, // 受击红边衰减时间（s）
},
```

**单敌人压力**：6 m 处 ≈ 7.9 DPS、18 m 处 ≈ 3.3 DPS，躲掩体 = 0 DPS。
**8 敌人同时开火**：理论峰值 ~60 DPS，实际因为掩体和站位的遮挡显著低于此
（玩家要同时承受 8 条无遮挡的射线才会到峰值）。觉得太难的调法，按先后顺序：

1. `ai.damage` 5 → 4（每轮点射从 15 降到 12）
2. `ai.burstCount` 3 → 2
3. `ai.attackInterval` 1.9 → 2.4
4. `survival.regenDelay` 6 → 4（回血更早）

觉得太简单：把 `ai.spread` 调到 0.035（更准）或 `ai.attackRange` 提到 26。

---

## 6. 回归：阶段 3 的验收数字全部原样复现

（`tools/stage4-check.mjs` 之外另跑 `node tools/stage3-check.mjs`）

```
6 发 4 命中 1 杀 / accuracy 0.667
爆头 part "head"，hp 100 → 43
3 发击杀，死后 hitsAdded 0
自动换弹 ammo 30 / reserve 90
1000 发：heap 40.1 → 40.1 MB（Δ0），sceneObjects 61 → 61，
        geometries 199 → 199，textures 96 → 96，
        msPerShot 0.228，decals spawned 1012 / recycled 980 / active 32，
        tracers 16 / active 0，sparks 0 alive / cap 320
弹孔法线 [0,0,1]，贴在北墙 z=-14.74
```

> 为了让阶段 3 的「固定靶」断言继续可复现，`stage3-check.mjs` 开头会冻结敌人系统
> （`enemies.update = () => {}`）。阶段 4 的移动/感知在 `stage4-check.mjs` 里单独测。

---

## 7. 已知限制（不糊弄）

1. **敌人不会自己巡逻。** Idle 状态是真的原地待机。巡逻点/波次生成在 ROADMAP 的阶段 5。
2. **没有导航网格。** 单层 44×42 m 场地 + 前方射线避障够用；一旦加多层平台，就得上 A* 或 navmesh。
3. **敌人没有 Hit 动画。** Quaternius 这套资产只有 `Attack / Attack.001 / Death / Idle / Jump / Run / Shoot / Walk`，
   受击只有材质闪红 + 受击音效，没有硬直动作。要加硬直得自己 K 帧或换一套带 Hit 的资产。
4. **敌人音效是同一段 `enemy_attack.ogg` 换 pitch 播放**，没有空间化（PannerNode）—— 阶段 5 做。
5. **物理射线和视觉射线共用一个物理世界。** 弹孔/火花落在物理体上，物理体是 3~5 cm 内外扩的盒体，
   所以斜射墙面时弹孔可能离视觉表面有 1~3 cm 的偏差。当前视觉上不明显，阶段 6 做「视觉射线」再修。
6. **受击方向指示只判断水平方向**（左/右/前/后），不区分高度（上方/下方来的子弹）。
