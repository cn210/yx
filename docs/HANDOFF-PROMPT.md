# 交接提示词（Handoff Prompt）— 给下一个 AI 用的完整工作说明书

> **怎么用**：把这一整篇原样粘贴给下一个 AI 作为第一条消息。它自带全部上下文，
> 不需要你再解释。文末有「你接手后第一件事」。
>
> **这份文档的事实来源**：仓库当前 commit `eece82b`、`docs/POSTMORTEM-ANDROID.md`、
> `ci-logs` 分支里的真实 CI 日志。所有数字都是实测，不是估计。

---

# 一、你的身份与任务

你是一个 Android + WebGL 的工程助手，接手一个**已经能在真机/模拟器上跑通**的项目。
你的职责不是「重写」，而是**在现有基础上继续做功能、修 bug、保持它能装能用**。

用户在中文语境下工作，**所有回复用中文**。

## 1.1 项目是什么

**OUTPOST 07** — 一个 3D 第一人称射击 Web Demo，用 Three.js 写，然后被塞进一个
Android WebView 壳里做成 APK。当前状态：

- 网页游戏：**阶段 1–6 全部完成**（渲染管线 → 武器/敌人 → 射击/命中 → 敌人 AI/生命
  → 音效/打击感/UI → 性能优化）。
- Android 壳：**已修复全部致命问题，在模拟器上 API 26 和 API 34 均 `RUNNING`**。
- CI：编译 + 双重模拟器验证 + NDK 交叉编译冒烟，全绿。
- 用户手上能装的是 `apk-artifacts` 分支里的 release APK（4.26 MB）。

## 1.2 仓库与分支

| 项 | 值 |
| --- | --- |
| 仓库 | `https://github.com/cn210/yx` |
| 当前工作分支 | `arena/ee845e7d-yx`（**只在这个分支上工作**，不要切分支） |
| 基线 main | `18741fc` |
| 包名 / applicationId | `com.cn210.outpost07` |
| 应用名 | OUTPOST 07 |

## 1.3 一句话架构

```
src/  (Three.js 游戏源码)
  ↓ npm run android:web   (= vite build → 同步到 assets/www → 静态检查)
app/src/main/assets/www/  (打包产物，已入库)
  ↓ CI assembleDebug/Release
app-debug.apk / app-release.apk
  ↓ MainActivity (WebView 壳 + 自诊断)
真机 / 模拟器
```

**关键认知：APK 里没有一行游戏逻辑的 Java。** 游戏全在 WebView 里跑，
Java 只负责：创建 WebView、把 `https://appassets.androidplatform.net/assets/www/...`
拦截到 AssetManager、全屏、崩溃自诊断。

---

# 二、用户的硬性要求（不可违反）

这些是用户明确说过的，违反会直接导致返工：

1. **不要伪造完成。** 没做到就明说，不要用「默认灰色材质」冒充「有贴图」，
   不要把占位音效说成正式音效。
2. **交付物必须能在手机上编译/安装。** 不能有「只能在电脑上跑一半」的步骤。
3. **必须离线可玩。** 不许 CDN、不许 dev server、不许运行时要网络。
4. **手机上全触屏可玩。** 不能依赖 WASD / 鼠标 / PointerLock。
   （桌面上保留键盘是加分，不是要求。）
5. **必须用真实的 .glb 模型 + 真实 .hdr 环境光 + 阴影 + 纯 PBR 材质。**
   不许用 BoxGeometry/SphereGeometry 冒充角色或武器（几何体只能做辅助道具）。
6. **后期必须包含 Bloom + SSAO（或 GTAO）、ACESFilmic、轻微暗角。**
7. **不许用 Canvas 2D 画帧，不许单文件架构。**
8. **武器必须用双相机独立渲染**（独立 scene + 独立 camera，永不穿墙）。
9. **射击只做 hitscan**（射线命中），不做飞行子弹物理，除非先问。
10. **对象池 + 贴花上限是强制项**（不能每帧 new，不能无限贴花）。
11. **性能决策依据「行业经验阈值」，不是真机数据**（因为拿不到真机数据），
    但**必须在代码注释和报告里注明「基于行业经验阈值，未经真机验证」**。
12. **LOD 只许给建议，不许擅自实现。**
13. **不要在沙盒里报 FPS 数字。** 沙盒是 SwiftShader 软件渲染，FPS 毫无意义。
    只报确定性指标：draw call、三角形数、调用次数、内存。
14. 新阶段开始前，**先给技术方案 + 文件结构**，再动手（除非用户说「直接开工」）。

---

# 三、沙盒环境的限制（非常重要，先读这一节）

你跑在一个受限的 Linux 沙盒里，工作目录 `/home/user/yx`。

## 3.1 网络白名单

**只能访问**：`github.com`、`codeload.github.com`、`api.github.com`、
`registry.npmjs.org`、`pypi.org`、`files.pythonhosted.org`。

**访问不了**：`dl.google.com`（→ 拿不到 AGP / Android SDK）、
`*.blob.core.windows.net`（→ **读不到 GitHub Actions 的运行日志**）、
`raw.githubusercontent.com`、jsDelivr、Kenney/Poly Haven 直链。

## 3.2 因此这些事不可能在沙盒里做

| 做不了 | 原因 | 替代方案 |
| --- | --- | --- |
| `./gradlew assembleDebug` | 拿不到 AGP，也没有 Android SDK | 让 CI 跑（见 §五） |
| 读 CI 运行日志 | 日志在 `blob.core.windows.net` | CI 把日志 push 到 `ci-logs` 分支（见 §五） |
| 真机测试 | 没有设备 | CI 起 Android 模拟器（见 §五） |
| 测 FPS | SwiftShader 软件渲染 | 只报确定性指标 |

## 3.3 沙盒里**能**做的事

```bash
npm install                     # 依赖已装好，通常不需要重装
npm run dev                     # vite dev server，5173，绑 0.0.0.0
node tools/static-server.mjs    # 零依赖静态服务器（备用）
npm run android:web             # 构建 APK 内嵌产物（见 §六）
npm run check:web               # 单独跑产物检查
```

**无头浏览器（截图/冒烟测试）注意**：必须带 `LD_LIBRARY_PATH`，否则
`/tmp/chromium` 找不到 `libnspr4.so`：

```bash
LD_LIBRARY_PATH=/tmp/al2023/lib node tools/tune.mjs http://127.0.0.1:5173/ '<shots json>'
```

chromium 通过 `@sparticuz/chromium` 提供（`chromium.executablePath()`）。
**脚本必须放在仓库内的 `tools/` 下**（不能放 `/tmp`），否则 `node_modules` 解析不到。

---

# 四、仓库结构与每个文件的职责

```
/home/user/yx
├── index.html                  # 开发入口；含 importmap（仅 dev 用）+ 内联 polyfill/boot 兜底脚本
├── vite.config.js              # base:'./'、target:'es2018'（刻意压低，见 §七）
├── package.json                # scripts：dev/build/android:web/check:web
├── gradle.properties           # 零依赖相关开关（见 §八）
├── build.gradle.kts            # 根：AGP 9.3.1 （apply false）
├── settings.gradle.kts         # rootProject.name = "OUTPOST 07"; include(":app")
├── gradlew                     # ⚠ 必须有可执行位（历史上踩过坑）
├── gradle/wrapper/…            # Gradle 9.6.1
├── release.keystore            # 用户提供的签名文件（已入库）
├── release.properties          # 签名口令（已入库）
│
├── app/
│   ├── build.gradle.kts        # compileSdk 36 / minSdk 26 / targetSdk 36；零依赖
│   └── src/main/
│       ├── AndroidManifest.xml # android:name=".OutpostApp"；GLES3 要求；无 INTERNET 权限
│       ├── java/com/cn210/outpost07/
│       │   ├── OutpostApp.java     # Application：全局崩溃堆栈落盘
│       │   └── MainActivity.java   # WebView 壳 + 资源拦截 + 自诊断面板 + 看门狗
│       ├── res/values/themes.xml   # 父主题 = @android:style/Theme.Material.NoActionBar
│       └── assets/www/             # ⚠ 构建产物，已入库（手机上没 Node，必须入库）
│
├── src/                         # 游戏源码（31 个模块）
│   ├── main.js                  # 入口：env 自检 + 全局错误钩子 + 阶段心跳 + 启动 Game
│   ├── config/
│   │   ├── Config.js            # 唯一数据源：渲染/光照/后期/武器/敌人/特效全部旋钮
│   │   └── Quality.js           # low / medium / high 三档预设
│   ├── core/Renderer.js         # WebGLRenderer + 主相机 + 武器相机 + 阴影配置
│   ├── world/
│   │   ├── Environment.js       # RGBELoader → PMREMGenerator → envMap；太阳光/半球光
│   │   └── LevelBuilder.js      # 程序化关卡（盒体 + 三平面投影）+ 碰撞体收集
│   ├── util/
│   │   ├── Assets.js            # GLTFLoader 单例 + 缓存 + 纹理加载（可选资源容错）
│   │   ├── PBRMaterials.js      # makePBRMaterial / makeEmissiveMaterial / applyTriplanar
│   │   ├── StaticMerge.js       # 静态网格合并（按 cell 分桶，见 §十）
│   │   └── MathUtils.js
│   ├── physics/PhysicsWorld.js   # cannon-es 封装；静态盒体 + 地面；raycast 不含角色
│   ├── game/
│   │   ├── Game.js              # 总装：init 顺序、主循环、自适应降档、UI 绑定
│   │   ├── Player.js            # 玩家控制器（键盘 + 触屏摇杆）
│   │   ├── TouchControls.js     # 虚拟摇杆 + 拖拽视角 + 按钮；isTouchDevice()
│   │   ├── Input.js             # 键鼠输入
│   │   ├── Weapon.js            # 武器状态机（弹匣/射速/后坐力/换弹）
│   │   ├── WeaponViewmodel.js   # 第一人称武器视图模型（动画/摆动/后坐）
│   │   ├── ShotSystem.js        # hitscan 命中判定 + 特效触发 + 噪声传播
│   │   ├── EnemySystem.js       # 敌人加载/合并/池/生命周期
│   │   ├── EnemyAI.js           # 状态机 Idle/Alert/Chase/Attack/Search/Dead + 分帧感知
│   │   └── PlayerHealth.js      # 玩家生命 + 低血量暗角 + 死亡重部署
│   ├── rendering/
│   │   ├── PostFX.js            # EffectComposer 六段管线
│   │   └── ViewmodelPass.js     # 武器独立渲染 pass
│   ├── fx/                      # DecalPool / ParticlePool / TracerPool / MuzzleFlash
│   ├── audio/AudioBus.js        # Web Audio；PannerNode 空间化
│   ├── ui/                      # HUD / DebugPanel(F1) / LoadingScreen
│   └── styles/main.css
│
├── public/assets/               # 美术资源（CC0）；vite 原样拷进 dist
│   ├── models/  (29 个 .glb)    # enemies 5 / modular 18 / weapons 5 / props
│   ├── textures/                # brick / concrete / ground / metal（各 color+normal+roughness[+metalness]）+ fx
│   ├── hdri/puresky_evening_srgb.hdr   # 3.5 MB
│   └── audio/   (7 个 .ogg + 许可)
│
├── tools/                       # 开发/验证工具（都是 .mjs，Node 直接跑）
│   ├── static-server.mjs        # 零依赖静态服务器（SERVE_ROOT 可指向 dist）
│   ├── sync-web-to-android.mjs  # dist → app/src/main/assets/www
│   ├── check-web-bundle.mjs     # ⭐ 产物静态检查（语法/polyfill/心跳/资源），见 §六
│   ├── tune.mjs / shot.mjs / shoot.mjs / probe.mjs / diag.mjs / vm-probe.mjs
│   ├── stage2-check.mjs / stage3-check.mjs / stage4-check.mjs / stage56-check.mjs
│   ├── lod-audit.mjs / analyze-hdr.mjs
│   └── vendor.mjs
│
├── scripts/                     # CI 用 shell 脚本
│   ├── ci-gradle.sh             # 跑 gradle 任务 + 失败时把日志末尾写进 step summary
│   ├── ci-verify-apk.sh         # APK 五类硬断言（见 §五）
│   ├── ci-publish-logs.sh       # 日志 → ci-logs 分支
│   ├── ci-publish-apk.sh        # APK → apk-artifacts 分支
│   └── ci-emulator-smoke.sh     # 模拟器里装起来跑，判定 RUNNING/CRASHED/…
│
├── .github/workflows/android-build.yml   # 三个 job：build / ndk-toolchain / emulator
│
├── docs/
│   ├── ANDROID.md               # 手机端编译指南（§1–11，含黑屏排查手册）
│   ├── POSTMORTEM-ANDROID.md    # ⭐ 本轮排障全过程与教训（必读）
│   ├── STAGE-01…04.md / STAGE-05-06.md   # 各阶段实现与决策记录
│   ├── PERF-NOTES.md            # 性能优化记录
│   ├── ROADMAP.md               # 阶段清单 + 后续可选项
│   └── ASSETS.md                # 素材来源与许可
│
└── shots/                       # 验收截图（含 emu-api26/34.jpg 模拟器实拍）
```

---

# 五、CI 是你的「真机」——怎么用它

**这是本项目最重要的一套工作方法。** 你在沙盒里做不了的事，全部交给 CI，然后
**把结果拉回来读**。

## 5.1 三个 job

| job | 做什么 | 是否阻塞 |
| --- | --- | --- |
| `Build APK (debug + release)` | `assembleDebug` → `assembleRelease` → `lintDebug` → `testDebugUnitTest` → `ci-verify-apk.sh` → 上传 artifacts | 是 |
| `Emulator smoke test (API 26 / 34)` | 真模拟器里装起来跑，抓 logcat + 截图 | `continue-on-error` |
| `NDK cross-compile smoke test` | 装 NDK r27c，交叉编译一个 `.so` 验证工具链 | `continue-on-error` |

## 5.2 怎么读 CI 结果（关键！）

```bash
# 1) 看运行状态
gh api "repos/cn210/yx/actions/runs?branch=arena/ee845e7d-yx&per_page=1" \
  --jq '.workflow_runs[0] | "\(.id) \(.status) \(.conclusion)"'

# 2) 看每个 job / step 的结果（gh run view 的日志读不到，但 job 状态能读）
gh api repos/cn210/yx/actions/runs/<RUN_ID>/jobs \
  --jq '.jobs[] | "\(.name) => \(.conclusion)", (.steps[]|select(.conclusion=="failure")|"   failed: \(.name)")'

# 3) ⭐ 读真正的日志：CI 把日志 push 到了 ci-logs 分支
git fetch -q origin ci-logs
git ls-tree -r --name-only FETCH_HEAD
git show FETCH_HEAD:build/assembleDebug.log
git show FETCH_HEAD:build/apk-verify.log
git show FETCH_HEAD:emulator-api26/emulator-26/result.txt
git show FETCH_HEAD:emulator-api26/emulator-26/host.txt      # 只有 OUTPOST07 的行
git show FETCH_HEAD:emulator-api26/emulator-26/logcat.txt    # 完整 logcat
git show FETCH_HEAD:emulator-api34/emulator-34/screen.png > /tmp/s.png   # 截图

# 4) 拿 APK
git fetch -q origin apk-artifacts
git show FETCH_HEAD:README.md          # 里面有 commit / 构建时间
```

> `gh run view <id> --log-failed` **会失败**（`EOF`），不是你的错，是网络白名单。
> 永远用 `ci-logs` 分支。

## 5.3 模拟器判定的六个等级

`ci-emulator-smoke.sh` 输出 `result.txt`，取值：

| 值 | 含义 | 优先级 |
| --- | --- | --- |
| `CRASHED` | 进程死了 + `FATAL EXCEPTION` **且堆栈里有 `com.cn210.outpost07`** | 最严重 |
| `DIED_NO_FATAL` | 进程死了但没有 Java 堆栈（native crash / 被杀） | 严重 |
| `RUNNING_WITH_ERRORS` | 进程活着，原生层报错 | 中 |
| `RUNNING_WEB_ERRORS` | 进程活着，网页侧报错（黑屏的典型形态） | 中 |
| `BLACK_SCREEN` | 进程活着、无报错，但截图 **92% 面积同一颜色** | 中 |
| `RUNNING` | 正常 | ✅ |

**重要：判定条件必须限定到自己的包名/日志 tag。** 我们被坑过两次：
API 34 报 `CRASHED` 其实是模拟器里的 **Gmail** 崩了；`net::ERR` 是 Chrome/GMS 的。

## 5.4 推送 APK 给用户

```bash
# 用户手机浏览器直接点开就能装
https://github.com/cn210/yx/raw/apk-artifacts/app-release.apk
```

`ci-publish-apk.sh` 用 orphan 分支 + force push，分支里永远只有最新产物。

---

# 六、Web 产物流水线（改网页代码后必做）

```bash
npm run android:web
# 等价于：
#   vite build
#   node tools/sync-web-to-android.mjs      # dist → app/src/main/assets/www
#   node tools/check-web-bundle.mjs app/src/main/assets/www
```

`check-web-bundle.mjs` 会硬失败于：

1. `index.html` 里任何内联 `<script>` 语法错误（用 `vm.Script` 校验 —— 抓过真 bug）；
2. bundle 里残留 `??` / `?.`；
3. bundle 用到的**运行时 API**（`globalThis` / `Object.fromEntries` / `Promise.allSettled` /
   `matchAll` / `FinalizationRegistry` / `WeakRef` / `requestIdleCallback` /
   `ResizeObserver` / `IntersectionObserver`）在 `index.html` 里没有 polyfill；
4. `index.html` 引用的静态文件不存在；
5. 关键资源缺失（hdri / AR_4.glb / Enemy_2Legs_Gun.glb / bullet_hole.png / blaster_repeater.ogg）；
6. 找不到启动心跳 `window.__hb`。

**注意**：`app/src/main/assets/www/` 是**入库的**（手机上没 Node，必须入库）。
改完网页一定要重新 `npm run android:web` 并提交这个目录，否则 APK 里还是旧代码。

---

# 七、WebView 兼容性：四条铁律

这一节是**四个致命 bug 换来的**，别重犯。

## 7.1 语法 ≠ 运行时

| | 谁负责 | 怎么处理 |
| --- | --- | --- |
| **语法**（`??`、`?.`、class fields） | 打包器降级 | `vite.config.js` 里 `build.target: 'es2018'` |
| **运行时 API**（`globalThis`、`FinalizationRegistry`…） | 打包器**不补** | `index.html` 里用**非 module** 的 `<script>` 提前 polyfill |

为什么是 `es2018` 而不是 `es2020`：**minSdk 26 = Android 8.0，出厂 WebView 是
Chromium 69**。`??`/`?.` 是 Chromium 80 才有的。老内核遇到 = **SyntaxError，
整个 bundle 一行都不执行** → 用户看到的就是黑屏。

## 7.2 `index.html` 里的内联脚本有两段，顺序不能错

1. **第一段：polyfill**（`globalThis` / `Object.fromEntries` / `Promise.allSettled` /
   `String.prototype.matchAll` / `Array.prototype.flat(FlatMap)` / `queueMicrotask` /
   `FinalizationRegistry` / `WeakRef` / `requestIdleCallback` / `ResizeObserver` /
   `IntersectionObserver`）；
2. **第二段：boot 兜底**（8 秒后检查 `window.__hb`，没有就在屏幕上写原因 + UA；
   监听 `<script>`/`<link>` 的 error 事件）。

⚠️ **写这两段时注意转义**：曾经把字符串里的 `\n` 写成了**真换行**，
导致这段内联脚本自己 SyntaxError、兜底也失效。用 `check-web-bundle.mjs` 防。

## 7.3 `AssetManager.open()` 的路径**相对 `assets/`**

URL 是 `https://appassets.androidplatform.net/assets/www/index.html`，
但 `assets.open()` 要的是 `www/index.html`。**必须剥掉 `assets/` 前缀**，
否则实际去找 `assets/assets/www/...`，永远 404 → 永久黑屏。

```java
String assetPath = path.startsWith("/") ? path.substring(1) : path;
if (assetPath.startsWith("assets/")) assetPath = assetPath.substring("assets/".length());
```

## 7.4 `getInsetsController()` 必须在 `setContentView` 之后

```java
// ❌ setContentView 之前调用 → DecorView 为 null → NPE → onCreate 崩溃 → 闪退
getWindow().getInsetsController();

// ✅
setContentView(root);
enterImmersiveMode();   // 并且内部 try/catch，全屏失败不能影响启动
```

---

# 八、Android 壳的硬约束

## 8.1 零第三方依赖（不要加回来）

```kotlin
dependencies { }        // 真的为空
```

原因：Code on the Go 的离线 maven 镜像缺 `androidx.drawerlayout` / `customview`
等 AAR → `:app:debugCompileClasspath` 解析失败。这个 App 是纯 WebView 壳，
AppCompat 一个类都用不上。

配套约束：

| 项 | 必须是 |
| --- | --- |
| Activity 基类 | `android.app.Activity`（不是 `AppCompatActivity`） |
| 主题父级 | **`@android:style/Theme.Material.NoActionBar`**（不是 `Theme.Material3.*`，那是库主题） |
| `buildFeatures` | `viewBinding = false`（开它会让 AGP 注册 `dataBindingMergeDependencyArtifacts*`） |
| `configurations.all { force(...) }` | 已删除，不要加回来 |
| `gradle.properties` | `android.builtInKotlin=false`（否则 AGP 9 自动挂 `kotlin-stdlib:2.2.10`，多 2.4 MB dex） |

`ci-verify-apk.sh` 会断言 `:app:dependencies --configuration debugRuntimeClasspath`
输出必须是 `No dependencies`，以及 APK 里没有 `androidx/`。

## 8.2 包名

`com.cn210.outpost07` —— 不要用 `com.example.myapplication`（AndroidIDE 模板默认值，
会和手机上已安装的同包名 App 签名冲突，安装到最后一刻失败）。
改包名要同时改：`namespace`、`applicationId`、`MainActivity.java` 的 `package`、
**以及它所在的目录名**（AGP 要求目录与 package 一致）。

## 8.3 自诊断机制（别删）

| 机制 | 文件 | 作用 |
| --- | --- | --- |
| 全局崩溃落盘 | `OutpostApp.java` | `UncaughtExceptionHandler` → `files/last-crash.txt`；下次启动首屏显示 |
| Activity 初始化 try/catch | `MainActivity.showFatalFallback` | 初始化失败也不闪退，直接把堆栈画在屏幕上 |
| 看门狗 | `MainActivity.watchdog()` | 网页每 2 秒上报「阶段+进度」，**连续 90 秒无进展**才报警；收到 `ready` 自动收起面板 |
| 诊断面板 | 左上角**连点 3 次** | 显示 Android 版本 / 机型 / **System WebView 内核版本** / `webgl2` 可用性 / 最近 240 行 console；带「复制日志」 |
| 渲染进程崩溃 | `onRenderProcessGone` | 显存不足时渲染进程会被回收，不处理整个 App 会跟着崩 |
| 远程调试 | `WebView.setWebContentsDebuggingEnabled(true)` | 愿意接电脑的用户可以 `chrome://inspect` |

**看门狗为什么不能用固定超时**：模拟器软件渲染下 `init 87% → 100%` 实测要 **95 秒**
（编译着色器），低端真机也慢。固定 20 秒必然误报，而且误报的面板还会盖住已经跑起来的游戏。

---

# 九、游戏技术基线（现状，不要退步）

| 项 | 实现 |
| --- | --- |
| 渲染 | three.js **0.187.0**，WebGL2，无 Canvas 2D 绘制 |
| 物理 | cannon-es **0.20.0**：静态 AABB + 地面平面，玩家胶囊 |
| 模型 | **29 个真实 .glb**（Quaternius，CC0），`GLTFLoader`，含骨骼动画 |
| 环境光 | **真实 .hdr**（Poly Haven CC0，3.5 MB）→ `RGBELoader` → `PMREMGenerator` → IBL |
| 材质 | 纯 PBR：albedo + normal + roughness（+ metalness，缺失时按可选处理） |
| 阴影 | 方向光 `PCF`（r187 已移除 PCFSoft），2048²，正交相机覆盖 ±26 m |
| 后期 | `RenderPass → AO(GTAO/SSAO) → ViewmodelPass → UnrealBloom → Grade(Vignette+Grain+Chromatic) → OutputPass(ACES)` = **6 pass** |
| 色调 | ACESFilmic，exposure 1.0（在 `OutputPass` 里做，不在 renderer 输出） |
| 太阳 | `elevation 9° / azimuth −24° / intensity 3.0 / color 0xffcf9e` |
| 雾 | `fogNear 26 / fogFar 118 / color 0x3c4a58` |

## 9.1 画质三档（`src/config/Quality.js`）

| | low | medium（**手机默认**） | high（桌面默认） |
| --- | --- | --- | --- |
| pixelRatioCap | 1.0 | 1.35 | 1.75 |
| shadowMapSize | 1024 | 2048 | 2048 |
| AO | 关 | SSAO | GTAO |
| anisotropy | 2 | 4 | 8 |

## 9.2 性能实测（确定性指标，非 FPS）

| 指标 | 优化前 | 现在 |
| --- | --- | --- |
| 全帧 draw call | 1500 | **377** |
| 三角形 | 377k | **209k** |
| 场景 mesh | 591 | **293** |
| 材质 | 259 | **89** |
| 阴影投射体 | 338 | **149** |
| 贴图体积 | 5.7 MB | **0.7 MB** |

复现命令：

```bash
node tools/stage56-check.mjs      # 9 个 section 全绿
node tools/lod-audit.mjs
node tools/stage4-check.mjs       # 命中率等确定性指标
```

## 9.3 三个「合并网格」的血泪教训（别再踩）

1. **只按材质合并会让三角形变多**（75k → 97k）：远处三角形被拉进同一包围盒，
   视锥剔除失效。**必须按 cell 分桶**（关卡 8 m，最远天际线 32 m）。
2. **敌人不能按材质合并**（每个 mesh 材质唯一 + 带 morph target，合并得到 0 组）。
   **按骨架合并**，并丢掉 morph 属性。7 mesh → 2 mesh。
3. **合并后绝对不要 dispose 源 geometry**（那会把共享的 GLB 模板 geometry 一起销毁）。

## 9.4 战斗数值（用户要能自己调，都在 `Config.js`）

| 项 | 值 |
| --- | --- |
| 步枪伤害 | 26 |
| 弹匣 / 备弹 | 30 / 120 |
| 射速 | 0.098 s ≈ 612 RPM |
| 换弹 | 1.65 s |
| 散布（腰射/瞄准/移动） | 0.016 / 0.004 / 0.02 rad |
| 敌人每发伤害 | 5 |
| 敌人散布 / 命中半径 | 0.052 rad / 0.6 m |
| 敌人点射 | 3 发 / 间隔 0.12 s / 每轮 1.9 s |
| 实测命中率（6/10/14/18 m） | 100% / 96.3% / 70% / 43.7% |

---

# 十、已知的限制与占位（**不要当成已完成**）

| 项 | 现状 |
| --- | --- |
| 敌人受击动画 | **资产里没有 Hit clip**。受击用「mixer 停顿 + 红色闪光」模拟 |
| 弹孔贴图 | **程序化生成**的 PNG，不是扫描贴图 |
| 冲击音效 | 用 `weapon_change.ogg` 降调播放**占位** |
| 警觉音效 | 用 `enemy_hurt.ogg` 降调**占位** |
| 武器材质 | **纯色 PBR**（资产本身没有贴图），不是「忘了贴」 |
| 手部模型 / 弹壳 / 换弹动画 / 武器切换 UI | 都**没有** |
| 敌人巡逻 / 导航网格 | **没有**，只有状态机追击 |
| 物理射线 | 用 3–5 cm 膨胀盒体，擦边命中时贴花可能浮起 1–3 cm |
| 伤害方向指示 | 只有水平方向 |
| 移动模糊 / 色差后期 | 色差有（0.0007），移动模糊**刻意没做** |
| LOD | **只做了分析，没实现**。结论：当前三角形数不值得做；若要做，顺序 = 敌人 >30 m 去蒙皮 → 木箱改 InstancedMesh → 天际线改 billboard |

---

# 十一、13 个已修 bug（**别重犯**）

| # | 现象 | 根因 | 修法 |
| --- | --- | --- | --- |
| 1 | Gradle 报 `Failed to transform drawerlayout-1.0.0.aar` | 离线 maven 缺 appcompat 传递依赖 | 删掉全部 androidx 依赖 |
| 2 | 安装最后一刻失败 | 包名是 AndroidIDE 模板默认值，签名冲突 | 改 `com.cn210.outpost07` |
| 3 | **一打开就闪退** | `getInsetsController()` 在 `setContentView` 之前 → NPE | 移到之后 + try/catch |
| 4 | 进程活着但永久黑屏 | `AssetManager.open("assets/www/...")` 多了一层 `assets/` | 剥前缀 |
| 5 | 黑屏（Android 8） | `target:'es2022'` 残留 `??`/`?.` → SyntaxError 整包不执行 | 降到 `es2018` |
| 6 | 黑屏（Android 8） | `globalThis is not defined` | index.html polyfill |
| 7 | 黑屏（Android 8） | `FinalizationRegistry is not defined`（three.js 用） | 空实现 polyfill |
| 8 | 游戏跑起来但被错误面板盖住 | 固定 20 s 看门狗误报 | 改「无进展 90 s」+ ready 自动收起 |
| 9 | `permission denied: ./gradlew` | 仓库缺可执行位 | `git update-index --chmod=+x gradlew` |
| 10 | emulator job `Locate APK` 失败 | `mv "$A" "$A"` 报 same file | 先比较路径 |
| 11 | `ci-logs` 里 `emulator-26` 消失 | 两个 matrix job orphan+force push 互相覆盖 | 按 job 子目录提交 + fetch 叠加 |
| 12 | 内联脚本 SyntaxError | 我写的 `\n` 变成真换行 | 单行拼接 + `vm.Script` 校验 |
| 13 | 黑屏时零信息 | 诊断面板在 Activity 里，`onCreate` 崩了来不及显示 | 崩溃堆栈落盘，下次启动显示 |

---

# 十二、开发工作流（照这个顺序做）

## 12.1 改网页代码

```bash
# 1) 改 src/… 或 index.html
# 2) 本地预览
npm run dev            # http://localhost:5173（沙盒会给 preview 链接）
# 3) 无头验证（可选）
LD_LIBRARY_PATH=/tmp/al2023/lib node tools/tune.mjs http://127.0.0.1:5173/ '<json>'
# 4) 打包进 APK
npm run android:web    # build + sync + check，check 不过会中断
# 5) 提交并 push（CI 自动跑编译 + 双模拟器）
git add -A && git commit -m "..." && git push origin arena/ee845e7d-yx
```

## 12.2 改 Android 代码

直接改，然后 push —— **你不能在沙盒里编译**，只能看 CI。
一轮 CI 约 **9–12 分钟**（build ≈ 3 min，两个模拟器各约 5 min 并行）。

轮询节奏：push 后 `sleep 150` 查一次状态，没完成再 `sleep 200~300`。
不要用 bash 死循环等（会撞命令超时）。

## 12.3 每次 push 后必看

```bash
gh api repos/cn210/yx/actions/runs/<ID>/jobs \
  --jq '.jobs[] | "\(.name) => \(.conclusion)"'
git fetch -q origin ci-logs
for a in 26 34; do
  git show FETCH_HEAD:emulator-api${a}/emulator-${a}/result.txt
done
```

**`RUNNING` / `RUNNING` 才算真的过了。**

## 12.4 无头浏览器工具链的坑（都踩过）

| 坑 | 说明 |
| --- | --- |
| 缺 `libnspr4.so` | 必须 `LD_LIBRARY_PATH=/tmp/al2023/lib` |
| 脚本放 `/tmp` 找不到模块 | 必须放仓库内 `tools/` 下 |
| rAF 被节流 | 用 `for(i…) update(1/60)` 手动驱动 |
| 截图 protocolTimeout | 900×520 最稳；截图只放 `tools/tune.mjs` |
| `page.evaluate` 里的 JSON 步骤共享上下文 | 用 `(()=>{...})()` 包起来 |
| Raycaster 跳过 `visible:false` | 碰撞代理要 `visible:true` + `colorWrite:false` |
| `debugSetCamera` 后要等 ≥1200 ms 再截图 | — |
| CSS `transition: opacity` 在无头里读 0 | 不要采样它 |
| for…of + splice 会跳元素 | 倒序遍历 |
| cannon-es `Body` 构造时缓存 AABB | 改位置后必须 `updateAABB()` |
| `EnemySystem` 每帧从 body 覆盖 `root.position` | 传送要改 `body.position` |
| 用循环变量 `i` 做延迟回调 | 会错，要捕获 `u`（已修：per-entity `_aiAcc`/`_mixerAcc`） |
| `renderer.info.render` 只在 `shadowMap.autoUpdate=true` 时含阴影 pass | — |

---

# 十三、和用户沟通的规范

1. **中文，直接，先说结论。**
2. **不确定就说不确定。** 沙盒里跑不了的（编译、真机）明确说「这里验不了，只能 CI/真机验」。
3. **报数字要有来源。** 用 `ci-logs` 的实测值，不要编。
4. **失败要连着排查路径一起说**，不要只说「失败了」。用户会问细节。
5. **不要交「看起来完成」的半成品。** 占位就标占位（见 §十）。
6. 用户会追问「你是怎么做到的」，**准备好解释机制**，包括你哪一步做错了。
7. 用户不喜欢反复让他捞日志/截图。**能自己验证的，自己验证**（这就是 CI 模拟器存在的原因）。

---

# 十四、你接手后第一件事

```bash
cd /home/user/yx
git log --oneline -5                       # 确认在最新提交
git status -sb                             # 确认工作区干净
npm run check:web                          # 产物健康检查
gh api "repos/cn210/yx/actions/runs?branch=arena/ee845e7d-yx&per_page=1" \
  --jq '.workflow_runs[0] | "\(.id) \(.status) \(.conclusion)"'
git fetch -q origin ci-logs && git show FETCH_HEAD:emulator-api34/emulator-34/result.txt
```

四条都对（clean / check 通过 / CI success / `RUNNING`），你就在一个健康的基线上。

然后向用户确认要做什么。**当前 `docs/ROADMAP.md` 里的「后续可选项」**是现成的候选：

1. 移动端 UI 细化（摇杆死区、按钮布局随屏幕适配）
2. 武器切换 / 手部模型
3. 敌人巡逻路径
4. LOD（需用户批准）
5. 更多关卡

**不要做的**：重写成原生 OpenGL 应用（成本 1.5–2 万行 C++，且沙盒里只能验编译不能验运行；
现有 WebView 方案已经被模拟器验证过）。
