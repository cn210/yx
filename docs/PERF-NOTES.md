# 性能决策清单 —— 全部「基于经验阈值、未经真机验证」

> 沙盒是 SwiftShader 软件光栅化，帧时间没有参考意义，所以本工程的性能取舍全部按
> **移动端 WebGL 的行业经验阈值**做，而不是按测出来的数字。
>
> 这张表是给以后真机测试用的：**按优先级从上往下查**，每一条都写了
> 「我假设了什么」「如果假设错了会怎样」「怎么改回去」。

图例：`P0` = 最可能踩坑 / 最该先测；`P1` = 值得测；`P2` = 影响很小，测不测都行。

| # | 决策 | 我假设的经验阈值 | 如果假设错了的症状 | 怎么调 | 优先级 |
| --- | --- | --- | --- | --- | --- |
| 1 | 敌人距离分档（8m 全速 / 22m 1/3 速） | 移动端 CPU 是主要瓶颈之一；远处敌人的动画与 AI 逻辑不可见 | 近处敌人反应发木（阈值太近）；远处敌人动作"一跳一跳"（降频太狠） | `CONFIG.performance.enemyLod.tier1Distance / tier2Distance / animStride*` | **P0** |
| 2 | 阴影投射者削减到 149 个 | 阴影 pass 的成本 ≈ 投射者数量 × 三角形 | 某些物体该有影子却没影子（比如地砖、灯柱、碎屑） | `LevelBuilder` 里 `castShadow` 的几处开关 | **P0** |
| 3 | 静态几何按 10m 格子合并 | 单网格超过 ~50k 三角形合并会让剔除失效 | 转身时 draw call 不降（合并格子太大）；模型突然整体消失（包围盒算错） | `LevelBuilder.build()` 里 `cellSize: 10` | **P0** |
| 4 | AO 默认 GTAO（high）/ SSAO（medium）/ 关（low） | 手机上 SSAO 类效果是每像素 16 采样 + 全屏模糊，明显吃填充率 | 中低端机发烫/掉帧 | `QUALITY_PRESETS.medium.ao.type` 改 `false` | **P0** |
| 5 | 像素比上限 1.35（medium）/ 1.75（high）/ 1.0（low） | 移动端填充率是首要瓶颈；>1.5 的像素比收益远小于代价 | high 档在 1080p 手机上掉帧；画面偏软（上限太低） | `QUALITY_PRESETS.*.pixelRatioCap` | **P0** |
| 6 | 各向异性 2 / 4 / 8 | 8× 各向异性在手机上有明显纹理带宽开销 | 地面斜视时纹理糊成一片（设太低） | `QUALITY_PRESETS.*.anisotropy` | **P0** |
| 7 | 弹孔池 32 → 20 | 12 个透明双面贴片的 overdraw 在移动端 tiler 上是真金白银 | 连射时墙上孔不够密 | `CONFIG.fx.decals.max` | P1 |
| 8 | 贴图降到 512²（albedo/normal）/ 256²（roughness） | 一张图铺 8m，屏幕上约 300px，1024 是 3.4 倍过度采样 | 贴地看地面纹理偏糊 | 重新放大 `public/assets/textures/*/` 里的 jpg | P1 |
| 9 | 敌人模型 7 → 2 个 mesh（材质级合并） | 同骨架同材质合并 100% 安全 | 受击闪红只亮半个身体（材质没一起合） | `EnemySystem.mergeSkinnedByMaterial` | P1 |
| 10 | 敌人视锥剔除（包围球每帧跟随） | 角色 1.6m 半径包围球足够覆盖所有姿势 | 敌人走到屏幕边缘时整个消失（包围球太小） | `u.cullRadius` 系数 0.9 → 1.2 | P1 |
| 11 | 空间音频用 equalpower 而非 HRTF | HRTF 每条音源每帧做头部卷积，移动端 CPU 开销明显 | 方位感不够强（听不出左右） | `AudioBus.spatialModel = 'HRTF'` | P1 |
| 12 | 同时音源上限 24 | WebAudio 同时 30+ 条音源是移动端真实卡顿源 | 密集交火时某些音效被截断 | `AudioBus.VOICE_CAP` | P1 |
| 13 | 火花池 320 / 曳光 16（未下调） | 单 draw call 的点精灵，容量不是瓶颈 | 密集命中时火花不够 | `ParticlePool.capacity` | P2 |
| 14 | 雾 near 26 / far 118 + 相机 far 260 | 远景用雾吞掉，比 LOD 便宜 | 远处建筑"糊成一片"（雾太浓） | `CONFIG.scene.fogNear/fogFar` | P2 |
| 15 | 远景窗户用共享 emissive 材质 | 单色自发光网格合批即可 | 窗户亮度不一致（现在是一致的，正常） | `LevelBuilder._buildSkyline` | P2 |

## 真机测试建议流程

1. 先在**中端安卓机**（骁龙 6xx/7xx 级别，1080p 屏）上跑 `high` 档，用 F1 面板看：
   `Draw calls` / `Triangles` / `AO` / `敌人分档`。
   - Draw call 应该落在 **150~400**（整帧含阴影与后期）。如果超过 600，先查 #3。
2. 切 `medium` 档再跑一次：应该明显更省（AO 从 GTAO 换 SSAO、像素比 1.35）。
3. 重点看 #1（敌人分档）：站在场地中央看 8 个敌人，走进 8m 内看有没有"反应变木"。
4. 密集交火时听 #11/#12：能不能听出左右，音效有没有被截断。
5. 低端机（或模拟 4x CPU 降速）跑 `low` 档，确认能玩。

## 关于「自动降级」

`Game._maybeAdaptQuality()` 逻辑是：连续测到 fps < 34 就关 AO + 渲染缩放 0.78。
**这条完全依赖真机帧率**，在沙盒里跑不到、也没法调阈值。真机测试时如果发现
「一直在降级」或「该降不降」，改这里：

```js
// src/game/Game.js
if (this.fps < 34) { ... }   // 触发阈值
this.rendererOwner.applyRenderScale(0.78);  // 降级幅度
```
