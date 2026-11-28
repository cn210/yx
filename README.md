# OUTPOST 07 — 3D FPS Web Demo

一个真正意义上的 3D 第一人称射击网页 demo，视觉目标对齐现代独立游戏：真实 GLTF 模型、HDRI 环境光照、PBR 材质（法线 / 粗糙度贴图）、阴影、Bloom + AO 后期管线、ACES 色调映射。

> **当前进度：阶段 1-6 全部完成。**
> 阶段 1：HDRI 环境光 + PBR 地面/墙体 + 相机漫游 + 后期管线。
> 阶段 2：真实 GLTF 第一人称武器（双相机视图模型）+ 敌人骨骼角色。
> 阶段 3：射击 / 命中判定 / 三层视觉反馈 / 弹药换弹 / 敌人受击死亡。
> 阶段 4：敌人 AI 状态机 / 感知（距离+视野+遮挡+听觉）/ 分帧轮询 / 玩家生存。
> 阶段 5：音效空间化 / 受击打击感（硬直+抖动）/ 弹孔贴图重绘 / UI 缓动。
> 阶段 6：视锥剔除 / 几何合并 / 距离降频 / 贴图降分辨率 / ORM 合并 —— 整帧 draw call 1500 → 377。
>
> 性能取舍全部标注了「基于经验阈值、未经真机验证」，清单见 **[docs/PERF-NOTES.md](docs/PERF-NOTES.md)**。
> LOD 尚未做（现状与建议见 [docs/STAGE-05-06.md](docs/STAGE-05-06.md) §6.5），等你决定。

![stage 5/6 — 几何合并后的场地](shots/s5-01-merged.jpg)

---

## 交接文档

- **[docs/HANDOFF-PROMPT.md](docs/HANDOFF-PROMPT.md)** — 给下一个 AI 的完整工作说明书
  （架构、CI 工作流、WebView 兼容铁律、13 个已修 bug、已知占位清单）
- **[docs/FIXES-2026-11.md](docs/FIXES-2026-11.md)** — 最近一轮真机反馈四项问题
  （后坐力 / 跳跃 / 墙背面 / 竖屏）的根因与修复
- **[docs/POSTMORTEM-ANDROID.md](docs/POSTMORTEM-ANDROID.md)** — 本轮"装不上/闪退/黑屏"
  的完整排障记录与可复用经验

---

## 快速开始

### A. 直接装 Android APK（手机端）

**最快**：手机浏览器打开
`https://github.com/cn210/yx/raw/apk-artifacts/app-release.apk` 直接下载安装
（每次 CI 构建成功后自动更新）。

或者本仓库根目录本身就是完整的 **Gradle 工程**，用 **Code on the Go** 打开仓库，
运行 `assembleDebug`（或 `assembleRelease`）即可，详见 **[docs/ANDROID.md](docs/ANDROID.md)**。
签名文件与 `assets/www/` 网页产物都已就位，无需 Node 环境。

> 每次 push 都会在 GitHub Actions 上跑一遍真实编译（debug + release + APK 校验），
> 绿色运行页的 **Artifacts** 里可以直接下 `app-debug.apk` / `app-release.apk`。
>
> APK 是纯 **WebView 外壳，零第三方依赖**（无 AppCompat / androidx）：
> 首次同步只需 Gradle + AGP，不会因为手机上缺少某个 AAR 而构建失败。
> 原因见 docs/ANDROID.md §7。

### B. 网页调试（电脑）

```bash
npm install          # 安装 three / cannon-es / vite
npm run dev          # → http://localhost:5173
```

| 操作 | 桌面 | 手机 |
| --- | --- | --- |
| 移动 | `W` `A` `S` `D` | 左侧虚拟摇杆 |
| 视角 | 鼠标（点击锁定） | 右侧拖拽 |
| 冲刺 | `Shift` | 右下 ⚡（切换） |
| 跳跃 | `Space` | 右下 ↑ |
| 暂停 | `Esc` | 右上 ⏸ |
| 调试面板 | `F1` | — |

URL 参数：`?quality=low\|medium\|high`、`?touch=1`（在电脑上预览手机布局）、`?debug=1`。

### C. 重新生成 APK 内的网页产物

```bash
npm run android:web   # vite build + 同步到 app/src/main/assets/www/
```

### 运行方式

| 方式 | 命令 | 说明 |
| --- | --- | --- |
| Vite dev server | `npm run dev` | 推荐，热更新 |
| 生产构建预览 | `npm run build && SERVE_ROOT=dist npm run serve` | 验证 build 产物 |
| 零依赖静态服务器 | `npm run serve` | `node tools/static-server.mjs 4173` |
| 同步到 Android | `npm run android:web` | 生成 APK 内嵌的 `assets/www/` |

运行时不依赖打包器：`index.html` 用 **import map** 把 `three`、`three/addons/`、`cannon-es` 指向 `vendor/` 中的 ES Module 副本（`tools/vendor.mjs` 生成）。所以直接起静态服务器也能跑。

---

## 技术栈（严格遵守）

| 环节 | 实现 |
| --- | --- |
| 渲染 | Three.js **r187**（`vendor/three/three.module.js`） |
| 物理 | **cannon-es** 0.20（重力、玩家胶囊碰撞、静态盒体、射线检测） |
| 模型 | **GLTFLoader** 加载 Quaternius `.glb` 模块化套件（墙体/地砖/立柱/箱体/终端/楼梯） |
| 后期 | `three/addons/postprocessing`：EffectComposer + **GTAO/SSAO** + **UnrealBloom** + 自定义 Vignette/Grade + OutputPass（ACES） |
| 光照 | **RGBELoader** 加载 Poly Haven `.hdr` → PMREM 环境贴图；方向光太阳 + 阴影贴图 |
| 材质 | `MeshStandardMaterial`（PBR）+ normalMap + roughnessMap；**全部使用三平面投影**，不依赖低模 UV |

### 关键实现说明

1. **PBR 贴图如何用在不带 UV 的低模上**
   Quaternius 套件是“单色 + 顶点色”的低多边形资产，没有 UV。`src/util/PBRMaterials.js` 用 `onBeforeCompile`
   给 `MeshStandardMaterial` 注入**三平面（triplanar）采样**：世界坐标沿 X/Y/Z 投影分别采样
   法线贴图、粗糙度贴图、金属/混凝土细节反照率，再按法线权重混合。所以墙面、箱体、地砖都有真实的
   微表面凹凸与粗糙度变化，而不是纯色。
2. **HDR 管线的顺序**
   场景渲染到 `HalfFloatType` 目标（线性 HDR）→ AO → Bloom（在线性空间判断阈值，光晕干净）→
   Grade（暗角/颗粒/色差）→ OutputPass（ACESFilmic + sRGB）。色调映射放在最后一步，避免先
   映射再泛光导致的高光裁切。
3. **方向光与 HDRI 的关系**
   `tools/analyze-hdr.mjs` 会解析 `.hdr` 的 RGBE 扫描线，找出最亮像素（太阳）并换算成方位角/仰角。
   当前场景为了“长投影 + 强明暗节奏”采用了 9° 的低角度光（比 HDRI 里的太阳更低），
   这是一个刻意的艺术化选择；把工具输出的角度填进 `src/config/Config.js` 即可严格对齐。
4. **阴影跟随玩家**
   太阳的阴影相机每帧平移到玩家周围（±26 m 正交范围），2048² 贴图在有限范围内保持锐利。
5. **命中判定用碰撞代理，不 raycast 蒙皮网格**
   每个敌人挂一个 `CapsuleGeometry`（身体）+ `SphereGeometry`（头部，×2.2 伤害）的不可见代理，
   材质疑似 `visible:true` 但 `colorWrite:false`（Raycaster 会跳过不可见材质）。
   场景命中走 cannon-es 静态盒体。详见 [docs/STAGE-03.md](docs/STAGE-03.md)。
6. **第一人称武器用「双相机 + 独立场景」渲染**
   武器只存在于 `weaponScene`，由独立 `weaponCamera`（FOV 62°，主相机 74°）绘制；
   渲染时先 `clearDepth()` 再叠加（`needsSwap = false`），所以武器永远压在最上层、不会穿墙，
   同时保留枪身零件之间的正确深度。详见 [docs/STAGE-02.md](docs/STAGE-02.md)。
7. **敌人 AI：状态机 + 三条件感知 + 分帧轮询**
   `EnemyAI` 是独立类（`STATE` 枚举，每个状态一个 `case`），移动只写 cannon-es 刚体的
   `velocity`（不直接改 position，撞墙交给物理）。感知必须「距离 + 视野点积 + 射线遮挡」
   三条同时成立，另加听觉（玩家开枪 42 m 内转 Alert）。视觉感知按 `i % 3` 分帧，一帧最多
   3 个敌人算视线。死亡走 6 步彻底清理（刚体 / mixer / AI / 代理几何 / 场景节点 / units 数组）。
   详见 [docs/STAGE-04.md](docs/STAGE-04.md)。
8. **物理射线的两个坑（阶段 4 修复）**
   ① 静态刚体的 AABB 在构造时算过一次就不再更新 → 必须 `updateAABB()`，否则射线只在原点附近命中；
   ② 射线默认会打到玩家/敌人自己的角色刚体 → `raycast()` 加了碰撞组过滤（只测组 1 静态场景）。

---

## 目录结构

```
index.html                  # 页面骨架 + import map + HUD/菜单 DOM
vite.config.js              # 0.0.0.0 绑定 + allowedHosts（沙盒预览需要）
vendor/                     # 运行时可用的 three / cannon-es ES Module 副本
  three/three.module.js
  three/addons/…            # PointerLockControls / GLTFLoader / 后期 Pass
  cannon-es.js
public/
  assets/
    hdri/                   # Poly Haven HDRI（已转为 sRGB 立方图采样友好的 2048×1024）
    textures/
      ground/  asphalt/  concrete/  brick/  metal/   # albedo + normal + roughness
    models/
      modular/              # Quaternius Modular Sci-Fi（墙/地砖/立柱/箱/梯/门…）
      weapons/              # Quaternius 武器（阶段 2：视图模型）
      enemies/              # Quaternius Cyberpunk 敌人（阶段 2 模型 / 阶段 4 AI）
    audio/                  # Kenney 音效（阶段 5 空间化）
src/
  main.js                   # 入口：读取 URL 参数 → 启动 Game
  config/
    Config.js               # 所有可调参数（光照/后期/玩家/相机）
    Quality.js              # low / medium / high 画质档位
  core/Renderer.js          # WebGLRenderer + 相机 + 阴影配置 + 统计
  rendering/PostFX.js       # 后期管线（AO / Bloom / Grade / ACES Output）
  physics/PhysicsWorld.js   # cannon-es 世界、静态盒体、射线
  world/
    Environment.js          # HDRI + PMREM + 太阳/半球/点光 + 阴影跟随 + 雾
    LevelBuilder.js         # 地面/围墙/远景/模块化结构/道具/标识
  game/
    Game.js                 # 顶层编排与主循环、调试面板数据
    Player.js               # 第一人称控制器（PointerLock + 物理 + bob/后坐力接口）
    Input.js                # 键盘/鼠标状态
  ui/
    LoadingScreen.js        # 加载进度与终端风格日志
    DebugPanel.js           # F1 渲染诊断面板（自检用）
  styles/main.css           # HUD / 菜单 / 加载界面样式
  game/WeaponViewmodel.js   # 武器视图模型（摆正/缩放/枪口挂点/bobbing/sway/ADS/kick）
  game/EnemySystem.js       # 敌人（骨骼 clone + 蒙皮测高 + idle 动画）
  rendering/ViewmodelPass.js# 武器专用后期 Pass（clearDepth + 不 swap）
  util/
    Assets.js               # GLTF / 纹理加载与缓存
    PBRMaterials.js         # 三平面 PBR 注入、地面材质、自发光材质
    MathUtils.js            # clamp / damp / 包围盒适配等
app/                        # ← Android 工程（Gradle 根工程的一部分）
  src/main/java/…/MainActivity.java   # 全屏 WebView 宿主
  src/main/assets/www/                # 网页产物（npm run android:web 生成，已入库）
tools/
  vendor.mjs                # 同步 three addons 到 vendor/
  sync-web-to-android.mjs   # vite build → assets/www/
  static-server.mjs         # 零依赖静态服务器
  shoot.mjs / tune.mjs / probe.mjs   # 无头浏览器截图与冒烟测试（开发自检）
  analyze-hdr.mjs           # 解析 .hdr 找太阳方位（用于对齐方向光）
docs/
  ANDROID.md                # 手机端（Code on the Go）编译与操作说明
  ASSETS.md                 # 资源清单 + 来源 + 许可证
  ROADMAP.md                # 阶段 5-6 完成情况 + 后续可选项
  PERF-NOTES.md             # 所有「经验阈值·未真机验证」的决策清单（真机测试用）
  STAGE-05-06.md            # 阶段 5 打磨 + 阶段 6 性能优化（含 LOD 现状与建议）
  STAGE-01.md               # 阶段 1 验收说明 + 自检清单
  STAGE-02.md               # 阶段 2：武器视图模型 / 敌人 / 比例校准
  STAGE-03.md               # 阶段 3：射击判定 / 特效对象池 / 弹药
  STAGE-04.md               # 阶段 4：敌人 AI / 感知 / 玩家生存 / 压测
```

**禁止事项自检**：没有任何 Canvas2D 绘制游戏画面（canvas 只用于两处**纹理**：场景内标牌贴图、
阶段 6 的 ORM 通道合成；都不是画面渲染）；
主角/武器/敌人/结构件全部是 GLTF；没有跳过光照和阴影；逻辑按模块拆分，无单文件巨石。

---

## 资源与许可

| 资源 | 来源 | 许可 |
| --- | --- | --- |
| HDRI 环境图 | [Poly Haven](https://polyhaven.com/) `kloppenheim_06_puresky` | CC0 |
| 模块化场景 / 武器 / 敌人模型 | [Quaternius](https://quaternius.com/)（Modular Sci-Fi、Sci-Fi Guns、Cyberpunk） | CC0 |
| PBR 贴图（concrete / brick / metal / ground） | [ambientCG](https://ambientcg.com/) | CC0 |
| 音效 | [Kenney](https://kenney.nl/) Starter-Kit-FPS | CC0 / MIT |

细节见 [docs/ASSETS.md](docs/ASSETS.md)。
