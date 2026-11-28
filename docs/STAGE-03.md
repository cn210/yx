# 阶段 3 — 射击 / 命中反馈 / 弹药

> 截图：`shots/s3-01-hipfire.jpg` ~ `shots/s3-05-decal-close.jpg`
> 自检：`node tools/stage3-check.mjs`（需本地 dev server）

---

## 1. 资源盘点（先说缺什么）

### ✅ 本地已有、直接用了

| 用途 | 文件 | 来源 | 说明 |
| --- | --- | --- | --- |
| 枪口火光 | `public/assets/textures/fx/muzzle_flash.png` | Kenney Starter-Kit-FPS (MIT) | **512×256 两帧 flipbook**：左帧圆环、右帧四角星芒。开火时两帧交替，比单帧有生气 |
| 命中火花 | `public/assets/textures/fx/spark.png` | Kenney Starter-Kit-FPS (MIT) | 256×256 atlas（4 个图案）。粒子系统用其中整张，靠 `gl_PointCoord` 随机取区域 |
| 开火音效 | `public/assets/audio/blaster_repeater.ogg` | Kenney (CC0) | 自动步枪点射 |
| 敌人受击 / 死亡 | `enemy_hurt.ogg` / `enemy_destroy.ogg` | Kenney (CC0) | |
| 换弹 / 命中环境音 | `weapon_change.ogg` | Kenney (CC0) | 见下方「占位说明」 |

### ⚠️ 缺的 / 占位的（不糊弄，明确标注）

1. **弹孔贴花纹理：本地没有。**
   Kenney 的 Particle Pack / Smoke Particles **没有下载到本地**，`/tmp/kfps`（Starter-Kit-FPS）里只有
   `burst.png`、`hit.png`、`blob_shadow.png`、`crosshair*.png`，没有弹孔。
   我自己下了决定：**程序化合成了一张** `public/assets/textures/fx/bullet_hole.png`（256×256，带 alpha，
   圆孔 + 12 条随机裂纹 + 碎屑环），生成脚本逻辑写在提交说明里。
   → 标注 **「待替换真实弹孔贴图」**。它看起来是对的（截图 `s3-05`），但花纹是我生成的，
   想要更写实的可以在拿到 PNG 后直接覆盖同一个文件、不用改代码。

2. **`impact`（打在墙上的音效）没有独立素材。**
   现在用 `weapon_change.ogg` 降调 + 低音量播放做占位，标注 **「待替换」**。

3. **音效挂点**已全部搭好（`src/audio/AudioBus.js`），缺文件时该挂点自动静音、不抛错。

---

## 2. 命中判定：碰撞代理（关键）

**绝不 raycast 蒙皮网格** —— SkinnedMesh 的 geometry 是 bind pose，命中的是"模型摆姿势之前"的身体，
而且骨骼变换后的三角形求交成本高、结果还会随动画跳变。

实现（`src/game/EnemySystem.js`）：

```
敌人根节点（骨骼动画）
└── Proxy_Enemy_0（世界空间，不跟随骨骼）
     ├── CapsuleMesh  半径 0.34 m / 长 1.32 m   命中倍率 ×1
     └── SphereMesh   半径 0.21 m（头部）        命中倍率 ×2.2
```

- 代理用 `CapsuleGeometry` / `SphereGeometry`，**只做射线求交，不进物理世界**
- 材质用 `colorWrite:false` + `visible:true` → 一个像素都不画，但 Raycaster 不会跳过它
- 死亡时把代理 `remove()` 出场景 → 死后打不中（验收项）

### 场景 / 掩体

直接复用 cannon-es 的静态盒体（阶段 1 已建好）：`physics.raycast()` 走 `world.raycastClosest`。

### 合并

```js
const sceneHit = physics.raycast(origin, dir, range);   // 墙 / 掩体 / 地面
const enemyHit = enemies.raycast(origin, dir, range);   // 只测代理胶囊
取两者 distance 更小的那个 → 命中
```

### 两个必须记住的坑（都踩过并修了）

1. **射线不能先变换到局部空间再调 `intersectObject`** —— 它内部还会用 `matrixWorld` 的逆再变换一次，
   双重变换导致所有敌人全部脱靶（初版 6 发 0 命中）。
2. **代理材质不能用 `visible: false`** —— Raycaster 会跳过不可见材质，同样全部脱靶。
   正确做法是 `visible: true` + `colorWrite: false`。

### 弹道

瞬时 hitscan，不生成飞行刚体。
判定用**相机**位置和朝向（和准星严格对齐）；视觉曳光从**枪口**画到命中点
（枪口在视野右下，如果判定也从枪口出发会和准星错位）。

---

## 3. 三层视觉反馈

### 枪口层（`src/fx/MuzzleFlash.js`）

- Sprite，`AdditiveBlending`，flipbook 两帧交替（圆环 / 星芒），随机旋转 + 随机缩放
- **PointLight 是临时的**：`fire()` 时 `visible = true, intensity = 7`，55ms 内衰减到 0 并 `visible = false`
  —— 不是常驻灯，平时完全不参与光照循环
- 参数：sprite 0.13 m、灯 distance 1.6 m（初版 0.4m/26 强度直接被 Bloom 放大成一团白光，已调小）

### 弹道层（`src/fx/TracerPool.js`）

- 16 个预分配细面片，宽 0.016 m，60ms 淡出
- 每帧用 `Matrix4.makeBasis` 构造成「沿弹道延展 + 正面朝相机」的 billboard
- ⚠️ 初版用 `lookAt + rotateZ/rotateY` 拼朝向，面片被转成侧对相机，屏幕上出现**一大块白方块**（已修）

### 命中层

| 打在哪 | 效果 |
| --- | --- |
| 场景 / 掩体 | 弹孔贴花（沿法线）+ 12 个火花粒子 + 50ms 命中点补光 |
| 敌人 | 材质 emissive 闪红 + 程序化后仰位移 + 8 个橙色火花 + HUD 命中标记 |

**弹孔朝向**：用命中点的世界法线做 `makeBasis` 的 z 轴，所以贴片一定躺在被击中的表面上，
再沿法线偏移 6 mm 防 z-fighting。
⚠️ 这里也踩过坑：初版用 `compose(quaternion, scale)` 直接拼矩阵，随机滚转会让矩阵首元素变负，
面片被当反面剔除 —— 明明 `visible=true` 却什么都看不到。

---

## 4. 对象池（运行时零分配）

| 池 | 容量 | 说明 |
| --- | --- | --- |
| 弹孔 `DecalPool` | **32**（上限，环形复用） | 预分配 32 个 PlaneGeometry + 1 个共享材质，命中时只改 `matrix` |
| 火花 `ParticlePool` | 320 | 单个 `Points` + BufferGeometry，发射就是往 attribute 里写一行 |
| 曳光 `TracerPool` | 16 | 预分配 16 个面片 |
| 命中点补光 | 1 | 全程复用同一个 `PointLight` |

**为什么不用 `DecalGeometry`**：每次命中都要对目标网格做裁剪 + 生成新 geometry，
连续扫射会产生大量一次性对象，导致帧时间尖峰和内存增长。预分配贴片没有这个问题。

---

## 5. 敌人受击与血量

- `health = 100`，身体 ×1（26 伤害，4 发），**头部 ×2.2**（57 伤害，2 发）
- 受击：emissive 闪红（`hitFlash` 衰减）+ 程序化后仰位移
- 死亡：播 `Death` 动画（有骨骼动作，已确认 7 个动作里有），`clampWhenFinished` 停在最后一帧；
  同时 `remove()` 碰撞代理 → 打不中；2.6s 后隐藏模型
- HUD：命中标记（爆头变橙）、伤害数字、`ELIMINATED` 击杀横幅

---

## 6. 弹药 / 换弹

`src/game/Weapon.js` — 状态机：`ready → cooldown → reloading → ready`

| 参数 | 值 |
| --- | --- |
| 弹匣 / 备弹 | 30 / 120 |
| 射速 | 0.098 s（≈612 RPM，全自动） |
| 换弹 | 1.65 s，期间 `canFire === false` |
| 散布 | 腰射 0.016 rad / 开镜 0.004 / 移动 +0.02 |

- 空弹按扳机 → **自动换弹**；`R` 键手动换弹（触屏暂无换弹按钮，打空自动换）
- HUD 实时同步：弹药数字（≤6 变橙、0 变红）、`/ 备弹`、换弹进度条、准星变暗/旋转

---

## 7. 验收自检

`node tools/stage3-check.mjs` 实测输出：

| 检查项 | 结果 |
| --- | --- |
| 命中用独立碰撞代理，不 raycast 蒙皮网格 | ✅ 只用 Capsule + Sphere 代理，`EnemySystem.raycast()` 里没有 SkinnedMesh |
| 贴花/粒子进对象池、有数量上限 | ✅ 弹孔 32（`decalsPoolSize: 32`，spawned 1008 / recycled 976）、火花 320、曳光 16 |
| 枪口光源是临时的 | ✅ 平时 `muzzleLightVisible: false, intensity: 0`；命中点补光同样 `visible: false, intensity: 0` |
| 弹孔贴合表面法线 | ✅ 打北墙 → `decalNormal: [0, 0, 1]`，贴片位置在墙面 `z = -14.74`，直径 0.13~0.18 m |
| 受击有视觉反馈 / 死亡移除代理 | ✅ 闪红 + 后仰；死亡后 `proxyInScene: false`，再打 4 发 `hitsAdded: 0` |
| 弹药/换弹正确阻断开火、HUD 同步 | ✅ `firedWhileReloading: false`、`fireWhileEmpty: false`、空弹自动换弹后 `ammo: 30`、HUD 文本同步 |
| 长时间连射无帧率下降 / 内存增长 | ✅ **1000 发**：堆 `35.6 → 35.6 MB`（Δ0）、场景对象 `61 → 61`、几何体 `192 → 192`、纹理 `61 → 61`、发射逻辑 0.246 ms/发 |

### 关于「帧率」这一条，必须说清楚

我没法在这个沙箱里给你可信的 FPS 数字。原因是 headless 环境用 **SwiftShader 软件光栅**，
同一段渲染代码能在不同分钟测出 21 ms 和 1976 ms 的帧时间（GPU 异步执行 + CPU 争抢），
用它算出来的 FPS 是噪声，**我不会拿这种数字糊弄你**。

所以我改测**确定性的、能真正归因的指标**：

1. 发射逻辑的纯 CPU 成本 → 0.246 ms/发（同步 JS，不受 GPU 影响）
2. 堆内存增长 → 1000 发后 **0 MB**
3. 对象池 / 场景对象 / 几何体 / 纹理数量 → **发射 1000 发后完全不变**（这直接证明"没有 new 一堆对象"）
4. 池子确实在复用：`decalsSpawned: 1008`、`decalsRecycled: 976`、`decalsActive: 32`

真实设备帧率请装 APK 后看 F1 面板（`?debug=1`）或 `__diag().fps`。

---

## 8. 主要文件

```
src/audio/AudioBus.js        WebAudio 总线（手势解锁 / 预加载 / 挂点静音降级）
src/fx/DecalPool.js          弹孔贴花池（32 上限，环形复用，makeBasis 朝法线）
src/fx/ParticlePool.js       火花粒子池（单 Points，attribute 写入，零分配）
src/fx/TracerPool.js         曳光面片池（billboard 矩阵）
src/fx/MuzzleFlash.js        枪口火光（flipbook sprite + 55ms 临时点光）
src/game/Weapon.js           弹药/换弹状态机
src/game/ShotSystem.js       hitscan 判定 + 三层反馈编排
src/ui/HUD.js                弹药 / 准星 / 命中标记 / 伤害数字 / 击杀提示
tools/stage3-check.mjs       本阶段验收脚本
```

调试入口：`window.__game.shots.diagnosis`、`window.__game.weaponState`、
`window.__game.fx.decals.stats`、`window.__game.audio.loaded`


---

## 附：阶段 4 期间修掉的两个本阶段遗留 bug

阶段 4 的敌人需要**真正的遮挡射线**，一上就发现物理射线根本打不到墙，于是挖出两个阶段 3 的坑。
阶段 3 的数字本身没有造假（当时的测试恰好都朝南墙、且朝墙上打），但判定链路是不完整的：

1. **静态刚体 AABB 不更新** —— `CANNON.Body` 在 `addShape()` 时算了一次 AABB（那时 `position` 还是原点），
   之后 `position.set()` 不会把 `aabbNeedsUpdate` 置回 true，SAP 宽相位里墙的 AABB 一直停在原点附近。
   → 射线只有穿过世界原点的方向才会命中。修法：`addStaticBox()` 里 `body.updateAABB()`。
2. **射线会打中角色刚体** —— 阶段 4 加了敌人/玩家刚体后，`world.raycastClosest` 默认和所有刚体求交，
   玩家自己的刚体钉在相机脚下 → 每一枪都“打中自己”。修法：`PhysicsWorld.raycast()` 默认
   `collisionFilterGroup/mask = 1`（只测静态场景）。

修完后阶段 3 的全部验收数字原样复现（6 发 4 命中 1 杀、accuracy 0.667、爆头 100→43、1000 发 Δheap 0），
`tools/stage3-check.mjs` 里额外加了一行「冻结敌人系统」，让固定靶断言在阶段 4 的会动的敌人下依旧可复现。
