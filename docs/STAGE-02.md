# 阶段 2 — 角色与武器模型

> 目标：真实 GLTF 模型到位、第一人称武器用**双相机 + 独立场景**正确渲染、比例/材质/挂点全部校准，为阶段 3 的射击逻辑打好地基。
>
> 截图：`shots/s2-01-weapon-hip.jpg` ~ `shots/s2-08-touch-fire.jpg`

---

## 1. 资源清单（全部已入库，CC0）

| 用途 | 来源 | 文件 | 原始尺寸 | 说明 |
| --- | --- | --- | --- | --- |
| 第一人称武器（主武器） | Quaternius · Ultimate Weapons (CC0) | `public/assets/models/weapons/AR_4.glb` | 1.79 × 0.65 × 0.15 m | 低多边形步枪，5 个网格 / 4 个 PBR 材质 |
| 备选武器 | 同上 | `Pistol_3.glb` / `SMG_1.glb` / `Sniper_3.glb` / `AR_1.glb` | — | 同一套挂点逻辑可直接换枪 |
| 敌人（双足持枪） | Quaternius · Cyberpunk Characters (CC0) | `assets/models/enemies/Enemy_2Legs_Gun.glb` | 身高 0.910 m（蒙皮实测） | 2 个蒙皮网格，**7 个动作** |
| 敌人（大型） | 同上 | `Enemy_Large_Gun.glb` | — | 8 个动作，阶段 4 做精英怪 |
| 飞行敌人 | 同上 | `Enemy_Flying_Gun.glb` | — | 6 个动作 |
| 场景道具 / 掩体 | Quaternius · Modular Sci-Fi (CC0) | `assets/models/modular/*.glb` | 4 m 模块 | 阶段 1 已用 |
| 贴图（PBR） | ambientCG (CC0) | `assets/textures/{ground,concrete,metal,brick}` | — | albedo + normal + roughness |
| HDRI | Poly Haven (CC0) | `assets/hdri/puresky_evening_srgb.hdr` | — | 环境光 + 反射 |

**诚实说明**：Quaternius 这批资产**不含位图贴图**，材质是 glTF 里内嵌的 `baseColorFactor` 纯色 PBR（金属度 0.4，粗糙度 0.27~0.42）。这不是「默认灰色材质兜底」——
我核对过每个材质都有明确的手调颜色（白/黑/灰/橙四色方案，正好和场景配色一致）。
代码里会打日志 `贴图 无(纯色 PBR)`，不会假装有贴图。

---

## 2. 第一人称武器：双相机 + 独立场景（核心）

```
weaponScene（独立 THREE.Scene，不加入主场景）
 └── weaponCamera（PerspectiveCamera，FOV 62°，near 0.01，far 5）
      └── rig      ← 所有程序化动画作用在这一层（bobbing / sway / kick）
           └── mount
                ├── model    ← AR_4.glb，已摆正 + 缩放到 0.66 m
                └── Muzzle   ← 枪口空物体（阶段 3 弹道 / 火光起点）
```

三个必须做对的点，缺一个就会翻车：

1. **武器只存在于 `weaponScene`**，不进主场景 → 永远不会穿墙、不会被主角碰撞体顶开、不吃场景 AO。
2. **渲染时先 `renderer.clearDepth()`** 再画武器（`src/rendering/ViewmodelPass.js`），
   且 `needsSwap = false` —— 武器直接叠加在已渲染的主场景颜色上。
   这样既「永远在最上层」，又保留枪身零件之间的正确深度（弹匣不会穿过枪身）。
3. **`rig` 必须挂在 `weaponCamera` 下面**。这是本轮踩到的最隐蔽的 bug：
   最初 rig 挂在场景原点、相机跟着主相机旋转，结果只要转头，枪就留在原地飞出画面。
   修复后武器位姿天然跟随视角。

Pass 顺序（`src/rendering/PostFX.js`）：

```
RenderPass → GTAO/SSAO → ViewmodelPass → UnrealBloom → Grade(Vignette) → Output(ACES)
```

放在 AO **之后**（武器像素不被场景 AO 弄脏）、Bloom **之前**（阶段 3 的枪口火光是 HDR，
能吃到真实辉光，而不是贴纸）。

### 摆正 & 缩放（`src/game/WeaponViewmodel.js`）

- 模型在 glTF 里自带 -90° X 旋转（Z-up → Y-up），加载后枪管沿 **+X**，绕 Y 转 +90° 让它指向 **-Z**（three 的「前」）。
- 按包围盒最长边等比缩放到 **0.66 m**（步枪合理长度 0.6–0.8 m）。
- **枪托尾端对齐挂点原点**，整把枪朝 -Z 伸展。
  ⚠️ 千万别把枪「居中」在挂点上：后半截会跑到相机背后，被近裁剪面切掉、透视放大成一坨色块（第一版就是这么翻的）。

### 运行时日志（浏览器 console）

```
[Weapon] AR_4.glb 原始 1.792×0.648×0.146 m → 缩放 ×0.37
         → 最终 0.660 m(长) ×0.054 m(宽) ×0.238 m(高)
         | 网格 5 | 贴图 无(纯色 PBR) | 动画 0
```

### 动画

| 动画 | 实现 | 状态 |
| --- | --- | --- |
| 行走 bobbing | 程序化：横向 8 字 + 纵向双频，幅度随速度 | ✅ |
| 视角 sway | 程序化：相机四元数逐帧差分 → 武器滞后 | ✅ |
| 开镜 ADS | 程序化：hip ↔ ads 位姿插值 + 轻微放大 | ✅ |
| 后坐力 kick | 程序化：`weapon.kick()` → 位移 + 抬枪 + 回弹 | ✅（阶段 3 接开火） |
| 骨骼动画 | **模型不含动画（glTF animations 为空）** | ⏳ 待替换为真实骨骼动画 |

---

## 3. 敌人角色

- `SkeletonUtils.clone()` 复制骨骼（普通 `clone()` 会共享骨骼导致所有敌人同步动作）。
- 每个敌人独立 `AnimationMixer`，动作相位错开 → 三个敌人不会同步摆臂。
- **比例校准**：这里有个坑——`Box3.setFromObject()` 对蒙皮网格只取 bind pose 的几何包围盒，
  和摆好姿势后的实际高度能差 4 倍（第一次量出 0.910 m，实际渲染却有 2.3 m 高）。
  正确做法：逐 `SkinnedMesh.computeBoundingBox()`（含骨骼变换）后合并。
  现在按 **1.78 m** 目标身高反算缩放（×1.96）。
- **脚踩地面**：用 cannon-es 向下射线取脚下地面高度，包围盒最低点对齐地面（站平台上就贴平台）。
- `castShadow = true`、`receiveShadow = false`（角色接收自身阴影会脏）；`frustumCulled = false`（蒙皮包围盒不准，避免边缘闪烁消失）。
- 眼睛材质加自发光（红色，识别度高）。
- 用 `SkeletonHelper` 验证骨骼在动，验证完删掉：`window.__game.enemies.showSkeletonHelpers()` / `hideSkeletonHelpers()`。

**本阶段不做 AI 移动**（留到阶段 4）：只站在原地循环 idle。

---

## 4. 触屏

右下角新增 **开火按钮**（86 px，暖红色），阶段 2 只驱动后坐力 + 抬枪；命中判定阶段 3 接入。
按钮走 `TouchControls.onFire` 回调，桌面端左键同样生效。

---

## 5. 验收自检

浏览器 console 里执行 `window.__stage2()`，或用 `node tools/stage2-check.mjs`（需要本地 dev server）。
实测结果（1280×720，high 画质）：

| 检查项 | 结果 |
| --- | --- |
| 武器是真实 GLTF 而非几何体占位 | ✅ `assets/models/weapons/AR_4.glb` |
| 武器用独立 weaponCamera 渲染、不会穿墙 | ✅ `weaponCamera` FOV 62°（主相机 74°）、`ViewmodelPass.needsSwap = false`、`clearDepth()` |
| 尺寸经 boundingBox 核对 | ✅ 0.660 m 长 × 0.238 m 高（步枪合理区间） |
| 材质贴图正确显示（不是默认灰） | ⚠️ 模型本身**无位图贴图**，用 glTF 内嵌纯色 PBR（白/黑/灰/橙）。不是兜底灰 |
| 敌人骨骼 idle 正常播放 | ✅ 7 个动作，idle 循环，相位错开 |
| 角色/武器有正确阴影 | ✅ 敌人 `castShadow = true`（武器不投影，符合 FPS 惯例） |

Pass 链：`RenderPass → GTAOPass → ViewmodelPass → UnrealBloomPass → ShaderPass(Grade) → OutputPass`

---

## 6. 调试开关 / 工具

| 入口 | 作用 |
| --- | --- |
| `?vm=1` | 只保留视图模型相关路径 |
| `?skeletons=1` | 启动即显示敌人骨骼线框 |
| `?enemies=0` | 不加载敌人（排查性能用） |
| `window.__game.weapon.setAiming(bool)` | 开镜 |
| `window.__game.weapon.kick()` | 后坐力 |
| `window.__game.weapon.getMuzzleWorld()` | 枪口世界坐标（阶段 3 用） |
| `window.__game.weapon.orbit = {az,el,dist}` | 环绕观察武器本体（截图核对模型朝向） |
| `node tools/vm-probe.mjs <url> hip\|ads` | NDC 投影搜索，自动选出「右下角、不糊屏」的位姿 |
| `node tools/stage2-check.mjs` | 阶段 2 验收自检 |
| `node tools/vm-probe.mjs <url> ads` | 搜索机瞄（ADS）位姿 |

---

## 7. 已知限制 / 阶段 3 待办

1. 武器没有骨骼动画 → bobbing / sway / kick 全是程序化（已在代码注释标注「待替换为真实骨骼动画」）。
2. 武器无位图贴图 → 观感是干净的低多边形风格；若要更写实，可后续换成带 PBR 贴图的枪模。
3. 敌人只有 idle，没有 AI（阶段 4）。
4. 开火只是后坐力反馈，没有射线命中 / 弹孔 / 枪口火光（阶段 3）。
