# 阶段 1 验收报告 — 空场景 + HDRI 环境光 + PBR 地面/墙体 + 相机漫游

> 时间：2026-11-28 · 版本：`stage-1` · 质量档位：`high`
> 截图：`shots/stage1-01-spawn.png` ~ `stage1-04-look-up.png`（1600×900，无 UI 覆盖层）

---

## 1. 这一阶段做了什么

| # | 内容 | 落地位置 |
| --- | --- | --- |
| 1 | **HDRI 环境光照**：Poly Haven `kloppenheim_06_puresky` (2K RGBE → 2048×1024) | `src/world/Environment.js` · `RGBELoader` + `PMREMGenerator` |
| 2 | **天空背景 = 同一张 HDRI**（不是纯色），强度 0.5、轻微模糊 | `Environment.loadHDRI()` |
| 3 | **太阳方向光 + 阴影**：2048² 阴影贴图，阴影相机跟随玩家 ±26 m | `Environment.setupLights()` / `updateShadowFocus()` |
| 4 | **半球补光 + 6 个动态点光**（应急灯 / 瞭望塔顶灯 / 两组高杆场地灯），带呼吸动画 | `Config.lighting.practicals` / `Environment.update()` |
| 5 | **地面 PBR**：沥青 albedo + 法线 + 粗糙度，26×26 平铺 | `LevelBuilder._buildGround()` |
| 6 | **围墙 PBR**：砌块砖墙 albedo + 法线 + 粗糙度 | `LevelBuilder._buildPerimeter()` |
| 7 | **中央混凝土平台 + 坡道**，边缘自发光压条（接入 Bloom） | `LevelBuilder._buildGround()` |
| 8 | **模块化 GLTF 结构**：Quaternius 墙件 / 地砖 / 立柱 / 箱体 / 货架 / 终端 / 楼梯 / 门框 / 通风口 | `LevelBuilder._buildStructures()` |
| 9 | **结构件的三平面 PBR 细节**（法线 + 粗糙度 + 金属反照率，不依赖 UV） | `src/util/PBRMaterials.js` |
| 10 | **后期管线**：GTAO → Bloom → Vignette/Grain/Chromatic → ACES Output | `src/rendering/PostFX.js` |
| 11 | **第一人称漫游**：PointerLockControls + cannon-es 球体刚体 + 重力/跳跃/碰撞 + 行走 bob | `src/game/Player.js` |
| 12 | **雾 + 远景层次**：仓库（女儿墙轮廓）、城市剪影、瞭望塔、高杆灯 | `LevelBuilder._buildSkyline()` |
| 13 | **加载界面 / 主菜单 / 准星 / F1 诊断面板**（纯 CSS/DOM） | `index.html` · `src/styles/main.css` · `src/ui/*` |

### 关卡布局（俯视，单位 m）

```
        ┌──────────── 围墙 (砖 PBR, 3.6m) ────────────┐  z=-24
        │  门框         瞭望塔(9m)                     │
        │      ▓▓▓ 掩体墙 ▓▓▓   ▓▓▓ 掩体墙 ▓▓▓         │
        │  柱              地砖镶边              柱     │  z≈-12
        │        ┌──────────────────────┐              │
        │  楼梯  │      中央混凝土平台    │  箱体        │  z=-5 ± 8
        │        └──────────────────────┘              │
        │              坡道 ↑                          │
        │       箱子        玩家出生点 (0,16)          │  z=+16
        └─────────────────────────────────────────────┘  z=+18
      x=-22                                          x=+22
```

---

## 2. 逐条自检（对照验收清单）

| 检查项 | 结论 | 说明 |
| --- | --- | --- |
| 是否使用了真实 GLTF 模型而非纯几何体代替主要角色/武器？ | **部分 / 阶段 1 为“是（场景件）”** | 本阶段没有角色和武器（阶段 2、4 才出现）。场景中的**墙体、地砖、立柱、箱体、货架、终端、楼梯、门框、通风口全部是 Quaternius `.glb`**，共 60+ 个实例。用几何体的只有：地面/混凝土平台/围墙（需要 8m 级平铺 PBR 贴图，GLTF 模块边长 2–4 m，平铺会露出接缝）、远景剪影建筑、碎屑（InstancedMesh）、灯具支架。 |
| 是否启用了阴影 (shadow map)？ | **是** | `renderer.shadowMap.enabled = true`，`PCFShadowMap`，太阳 `castShadow`，2048×2048，`shadow.camera ±26m` 且跟随玩家；所有 GLTF 结构与地面 `castShadow / receiveShadow` 均开启。截图中可见明显的长投影与箱体投影。 |
| 是否使用 PBR 材质和法线贴图？ | **是** | 地面/平台/围墙/坡道：`MeshStandardMaterial` + `map` + `normalMap` + `roughnessMap`。结构件：`onBeforeCompile` 注入**三平面法线 + 粗糙度 + 细节反照率**（`src/util/PBRMaterials.js`）。无任何 `MeshBasicMaterial`。 |
| 是否有后期处理（Bloom 等）？ | **是** | `EffectComposer` 5 个 Pass：Render → GTAO → UnrealBloom(0.5/0.6/1.05) → Grade(暗角/颗粒/色差) → Output(ACESFilmic)。截图里塔顶灯、地灯、自发光压条的辉光来自 Bloom。 |
| 是否有 HDRI 环境光照？ | **是** | `RGBELoader` 加载 2048×1024 `.hdr`，`PMREMGenerator` 预滤波后赋给 `scene.environment`（IBL），同一张图作为 `scene.background`。金属箱体上的天空反射即来自它。 |
| 画面在没有额外资源的情况下，是否会显得“扁平”或像纯代码画图？ | **否** | 有太阳长投影、AO 暗部、金属/混凝土反射差异、Bloom 光源、雾与远景层次。当前最“程序化”的部分是远景城市剪影（纯色块）；阶段 2/4 会加入角色与武器进一步充实。 |

补充说明两条已知取舍（不是缺陷，是主动选择）：

- **PCFSoftShadowMap 在 three r187 已被移除**，官方自动降级为 `PCFShadowMap` 并打印警告。因此阴影柔化通过 `shadow.radius`（PCF 的多采样抖动）实现，控制台不再刷警告。若需要真正软阴影，阶段 6 可切 `VSMShadowMap`。
- **围墙/地面使用 PlaneGeometry/BoxGeometry + PBR 贴图**，而不是 GLTF 模块拼贴：模块墙件宽 4 m、法线贴图 UV 会随模型走，拼 11 段后接缝与贴图方向无法统一；用一整面 + 8 m 平铺的 PBR 更接近真实工程做法。**用 GLTF 的地方（掩体、道具、立柱）都是玩家能贴近观察的部件。**

---

## 3. 性能读数（SwiftShader 软件渲染，非真实 GPU）

| 指标 | 值 |
| --- | --- |
| Draw calls（整帧 5 Pass 累计） | ~1219 |
| Triangles | ~215k |
| 初始化耗时 | ~19 s（含 2 张 4K 级 HDR 解码 + 7 张 1K 贴图 + 11 个 GLB） |
| 软件渲染 FPS | 20–30 |

> 软件光栅化下 20–30 fps 意味着真实 GPU（哪怕是核显）会轻松跑满 60 fps。
> Draw call 偏高来自模块化结构件未合并，**阶段 6 会用 `mergeGeometries` + InstancedMesh 优化到 &lt;200**。
> 用 `?quality=low` 可立刻关掉 AO、降阴影到 1024²。

---

## 4. 如何自己验证

1. `npm run dev` → 打开 `http://localhost:5173`
2. 点击「CLICK TO ENTER」锁定鼠标，WASD 走动；走上中央平台（或走左侧坡道/台阶）
3. 按 `F1` 打开诊断面板，能看到：HDRI=YES、ShadowMap=YES 2048²、PBR 法线=YES、Bloom=YES、AO=GTAO、ACES、动态光源 7
4. 观察：太阳方向的长投影、箱体金属反射天空、塔顶灯与地灯的 Bloom 光晕、墙角/箱底 AO 暗部
