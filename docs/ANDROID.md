# 在手机端编译（Code on the Go）

本仓库根目录本身就是**完整的 Gradle 工程**（已按你上传的模板改好，没有套子目录），
所以把仓库克隆到 Code on the Go 后，直接编译即可。

---

## 1. 仓库结构（Android 相关部分）

```
/                          ← 仓库根 = Gradle 根工程
├── settings.gradle.kts    ← rootProject.name = "OUTPOST 07"，include(":app")
├── build.gradle.kts       ← AGP 9.3.1
├── gradle.properties
├── gradlew / gradle/      ← Gradle 9.6.1 wrapper
├── release.keystore       ← 你上传的签名文件（已就位）
├── release.properties     ← 签名口令（已就位）
├── app/
│   ├── build.gradle.kts   ← WebView 宿主，**零第三方依赖**、minSdk 26、关闭 R8
│   └── src/main/
│       ├── AndroidManifest.xml         ← 全屏 Activity + GLES3 要求
│       ├── java/com/cn210/outpost07/MainActivity.java
│       ├── res/values/{themes,colors,strings}.xml   ← 主题父级用 framework 的 Theme.Material
│       └── assets/www/                 ← 网页游戏产物（已生成，13 MB）
│           ├── index.html
│           └── assets/{hdri,models,textures,audio,index-*.js,index-*.css}
└── src/ public/ vendor/ …              ← 网页游戏源码（改代码用，编译 APK 不需要）
```

> ⚠️ `app/src/main/assets/www/` 是 **vite build 的产物，已经提交进仓库**，
> 因为 Code on the Go 里没有 Node 环境。只有当你修改了 `src/` 里的网页代码，
> 才需要在电脑上执行 `npm run android:web` 重新生成并提交。

---

## 2. 一句话流程

| 场景 | 操作 |
| --- | --- |
| **只编译 APK（手机）** | Code on the Go 打开仓库 → 运行 `assembleDebug` 或 `assembleRelease` |
| **改了网页代码后重新打包** | 电脑上 `npm run android:web` → commit → 手机上再编译 |

---

## 3. Code on the Go 里的具体步骤

1. **克隆仓库**：Clone → 填 `https://github.com/cn210/yx`，分支选 `arena/ee845e7d-yx`
   （或先合并到 main 再克隆 main）。
2. 打开后确认是 **Gradle 项目**（能看到 `settings.gradle.kts`、`app/`）。
3. 首次同步会下载 Gradle 9.6.1 + AGP 9.3.1，**需要联网**，耐心等。
   （本工程零第三方依赖，不再拉取 appcompat / core / Kotlin 等 AAR，同步很快）
4. 构建：
   - Debug（可直接装）：`assembleDebug`
     → 产物 `app/build/outputs/apk/debug/app-debug.apk`
   - Release（用你的 keystore 签名）：`assembleRelease`
     → 产物 `app/build/outputs/apk/release/app-release.apk`
5. 安装到手机后打开即为全屏游戏。

> 如果 Code on the Go 的构建面板只给"Build / Run"按钮，点 Build 即可；
> 输出目录同上。APK 体积约 **16 MB**（13 MB 资源 + 代码）。

---

## 4. 这个 App 做了什么

* 一个全屏 `WebView`（`MainActivity.java`），加载
  `https://appassets.androidplatform.net/assets/www/index.html`。
* 这个域名由 `WebViewClient.shouldInterceptRequest` 拦截，直接读 `assets/www/`，
  所以：**完全离线、无需 INTERNET 权限、无需 file:// 访问**，
  同时处于 https 安全上下文，ES Module / WebGL2 / fetch 全部正常。
* 沉浸式全屏（隐藏状态栏与导航栏）、屏幕常亮、横竖屏自由旋转、
  禁用双指缩放与滚动回弹。

---

## 5. 手机操作说明

| 区域 | 作用 |
| --- | --- |
| 屏幕左 42% | **虚拟摇杆**：按住并推动移动，推得越远走得越快；松手即停 |
| 屏幕右侧 | **拖拽环视**：手指滑动转视角（有轻微平滑） |
| 右下 ⚡ | **冲刺**（点击切换，亮起表示开启） |
| 右下 ↑ | **跳跃**（按住/点击） |
| 右上 ⏸ | **暂停**，回到菜单 |

游戏内默认画质为 **MEDIUM**（手机上关掉高开销的 GTAO，改用轻量 SSAO，
并把 Bloom/AO 的渲染目标降到 50% 分辨率）；如果手机仍然吃力，
游戏会在启动 4 秒后自动再降一档（关闭 AO + 渲染缩放 0.78）。

想在手机上手动切换画质，可在网页端用 `?quality=low` 访问；
APK 里固定使用默认值（如需我加一个画质设置按钮，告诉我即可）。

---

## 6. 常见问题

**Q: 打开后黑屏？**
先在手机上确认系统 WebView 已更新（设置 → 应用 → Android System WebView）。
游戏需要 WebGL2 + ES Module，Android 8 (API 26) 以上的系统 WebView 都支持。
如果黑屏且有声，先确认 APK 里的 `assets/www/index.html` 存在（`npm run android:web` 是否跑过）。
Logcat 里用 tag `OUTPOST07` 可以看到网页的控制台输出（加载进度、报错都在里面）。

**Q: 编译报 `Could not resolve all files for configuration ':app:debugCompileClasspath'` / `Failed to transform drawerlayout-1.0.0.aar`？**
这是旧版本依赖配置留下的问题（appcompat 会同接拉 `androidx.drawerlayout` / `androidx.customview`
等老 AAR，而 Code on the Go 的本地 maven 仓库里没有这几个 AAR，网络又不可用）。
**已在本次修复中彻底移除**：本工程现在零第三方依赖，不再需要这个仓库里的任何 androidx 文件。
如果你手上是旧 clone，`git pull` 到最新分支后 **Build → Clean Project** 再 `assembleDebug`。

**Q: 编译报内存不足？**
`gradle.properties` 里 `org.gradle.jvmargs=-Xmx2048m`；低配手机可改成 `-Xmx1536m`。

**Q: 改了网页代码，APK 里没变化？**
必须重新执行 `npm run android:web` 并提交 `app/src/main/assets/www/`，再编译。

**Q: 想改应用名 / 图标？**
- 名字：`app/src/main/res/values/strings.xml` → `app_name`
- 图标：替换 `app/src/main/res/mipmap-*/ic_launcher.webp`
- 包名：`com.cn210.outpost07`（`app/build.gradle.kts` 的 `namespace` + `applicationId`）。
  改包名时必须同时改 `MainActivity.java` 的 `package` 语句、以及它所在的目录名
  （Android Gradle 要求 Java 源码目录与 package 一致）。

---

## 7. 为什么不用 AppCompat / 零 androidx 依赖

这个 App 只是一个 **WebView 外壳**：一个 `Activity`、一个 `WebView`、全部 UI 在网页里。
也就是说 AppCompat / Material Components / core-ktx 一个类都用不上，它们唯一的"贡献"是：

1. 让首次同步多下 20+ 个 AAR（体积 a few MB，时间几分钟起步）；
2. 让 AGP 注册 `dataBindingMergeDependencyArtifacts*` 任务 —— 只要 `viewBinding = true`，
   这个任务就会去解析 android 库的 `android-databinding` 变体；
3. 在 **Code on the Go / AndroidIDE** 里，maven 缓存是本机离线的 partial 镜像，
   `androidx.drawerlayout:1.0.0`、`androidx.customview:1.0.0` 这类老 AAR 常常不存在，
   于是构建直接死在：

```
> Failed to transform drawerlayout-1.0.0.aar
> Could not resolve all files for configuration ':app:debugCompileClasspath'
```

### 现在的做法

| 项目 | 旧 | 新 |
| --- | --- | --- |
| 依赖 | `appcompat:1.6.1` + `core-ktx:1.12.0` | **无**（`dependencies {}` 空块） |
| Activity 基类 | `AppCompatActivity` | `android.app.Activity` |
| 沉浸式全屏 | `WindowCompat` / `WindowInsetsControllerCompat` | framework `WindowInsetsController`（API 30+）+ `setSystemUiVisibility`（API 26–29） |
| 主题父级 | `Theme.Material3.DayNight.NoActionBar` | `@android:style/Theme.Material.NoActionBar` |
| `buildFeatures` | `viewBinding = true` | `viewBinding = false` |
| `configurations.all { force(...) }` | 强制 Kotlin/androidx 版本 | 整块删除（没有依赖可锁） |

> ⚠️ **主题父级是一个容易踩的坑**：`Theme.Material3.*` / `Theme.AppCompat.*` 来自
> com.google.android.material / appcompat，**不是** framework 资源。移除依赖后如果不改父级，
> 资源链接阶段会报 `resource style/Theme.Material3.DayNight.NoActionBar not found`。
> 现在用的是 `@android:style/Theme.Material.NoActionBar`（API 21 起就有，minSdk 26 完全覆盖）。

### 换来什么

* 首次同步只拉 Gradle + AGP，手机上好等；
* 构建链上再没有任何"离线仓库缺文件"的可能；
* APK 变薄（少一层 support 库 dex）。

代价：失去 AppCompat 的 `AppCompatActivity` 兼容行为，但本工程没有任何 View 需要它
（唯一的 View 是代码里 `new` 出来的 `WebView`）。

### 什么情况下会重新引入依赖

* 要做**原生游戏内 UI**（设置页、排行榜）→ 那时建议直接上 Compose，而不是往回退到 AppCompat；
* 要在网页里做原生 Toast / 分享 / 振动桥接 → 只用 `WebView.addJavascriptInterface`，
  仍然不需要任何库。

引入前请确认 Code on the Go 的 maven 仓库里确实存在对应 AAR，否则会回到本文档开头那个报错。

---

## 8. CI 真实编译（GitHub Actions）

`.github/workflows/android-build.yml` 每次 push / PR 都会在 GitHub 的 runner 上
**真正跑一遍 Gradle**（同一份 `build.gradle.kts`、同一个 `gradle-wrapper.properties`），
所以「这个 APK 到底能不能编出来」不再靠猜。

| Job | 做什么 | 失败意味着 |
| --- | --- | --- |
| `Build APK (debug + release)` | `assembleDebug` → `assembleRelease` → `lintDebug` → 单测 → APK 校验 → 上传产物 | 代码或资源有编译错误 |
| `NDK cross-compile smoke test` | 装 NDK r27c，用 `aarch64-linux-android26-clang++` 编一个 `.so`，`file` 确认是 AArch64 ELF | NDK 工具链不可用（本项目没有 native 代码，这个 job 不阻塞） |

`scripts/ci-verify-apk.sh` 会做这些**真机级**校验（不是"编译过了就算"）：

1. `assets/www/index.html` 和打包后的 JS 在包里（否则装上是黑屏）；
2. 包里没有 `androidx/`（依赖被重新引入就会重演 §7 的老问题）；
3. `aapt2 dump badging`：包名、`minSdk 26`、`targetSdk 36`、启动 Activity、GLES 3.0 声明；
4. `apksigner verify`：debug 和 release 的签名都有效；
5. `:app:dependencies` 的 `debugRuntimeClasspath` 必须是 **No dependencies**。

### 怎么拿编好的 APK（三种方式，任选）

| 方式 | 地址 | 适合 |
| --- | --- | --- |
| **手机直接下载** | `https://github.com/cn210/yx/raw/apk-artifacts/app-release.apk` | 手机浏览器点开就能装 |
| Actions Artifacts | 运行页底部 → `outpost07-apk`（保留 14 天） | 留存历史版本 |
| 自己编 | Code on the Go 里 `assembleDebug` | 改了代码后 |

`apk-artifacts` 分支由 CI 每次成功后**覆盖推送**，里面永远只有最新一次的
`app-debug.apk` + `app-release.apk` + 一个说明 README；纯产物、无源码，可随时删。
手机上推荐装 release（约 4.25 MB，正式签名）。

### 为什么 CI 会写 `ci-logs` 分支

Actions 的运行日志存在 `*.blob.core.windows.net`，部分受限网络环境读不到。
所以 workflow 在每个 job 结束（包括失败）时，把 `assembleDebug.log` 等日志推到
`ci-logs` 分支；排障时 `git fetch origin ci-logs` 就能看到完整日志。
这个分支是**纯日志、无源码**，可以随时删。

### 关键数字（最近一次绿色构建）

| 项 | 值 |
| --- | --- |
| `assembleDebug` | 33 个 task，约 28 s |
| debug APK | 4.4 MB / 82 条目 / 58 个 www 文件 |
| release APK | 4.25 MB |
| 运行时依赖 | 无（`classes.dex` 只剩本工程自己的类） |
| 签名 | debug = Android Debug；release = `release.keystore`（v2 scheme） |

> `gradle.properties` 里的 `android.builtInKotlin=false` 很关键：AGP 9 默认会给
> 每个模块塞 `kotlin-stdlib:2.2.10` + `org.jetbrains:annotations:13.0`，
> 这两个包会让 APK 多出 2.4 MB 的 dex，并且是手机上离线 maven 仓库的不确定项。
> 本工程一行 Kotlin 都没有，关掉后 classpath 真正归零。

---

## 9. 包名与"装不上"的排查

本 App 的包名是 **`com.cn210.outpost07`**。

### 为什么不用 `com.example.myapplication`

那是 AndroidIDE / Android Studio「新建工程」的**默认包名**。你手机上只要装过任何一个
同样从模板新建的 App，包名就撞了。而两个包名相同、**签名不同**的 App 不能互相覆盖，
系统会在安装的最后一刻（走完所有校验之后）才报错，所以看起来像"安装程序跑完了但失败了"：

| 报错 | 含义 | 处理 |
| --- | --- | --- |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | 同包名已有 App，签名不同 | 卸载旧的那个，或者换包名（本工程已换） |
| `INSTALL_FAILED_ALREADY_EXISTS` | 同包名已存在，且没加 `-r` | 同上 |
| `INSTALL_PARSE_FAILED_NO_CERTIFICATES` | APK 没签名 | 用 CI 产物，别用 `app/build/intermediates` 里的中间文件 |

改成独占包名后，本 App 可以和你之前装的模板 App **并存**。

### 用 adb 确认到底是哪种

```bash
adb install -r app-release.apk          # -r 允许覆盖安装
adb shell pm list packages | grep outpost
adb uninstall com.example.myapplication # 如果确实想删掉旧模板
```

### 包名换了以后要注意

- 首次安装是一个**新 App**，不会继承旧包名的数据（本工程本来也不存数据）；
- 桌面图标可能出现两个（旧的模板 App + 新的 OUTPOST 07），确认后可以删掉旧的；
- CI 的 `ci-verify-apk.sh` 现在会断言包名必须是 `com.cn210.outpost07`，
  以后谁再改回去会直接红。

---

## 11. 模拟器真机验证（CI）

`.github/workflows/android-build.yml` 里的 `emulator` job 会**在真正的 Android 模拟器里
把 APK 装起来跑**（runner 有 KVM 硬件加速），跑两个 API：`26`（minSdk）和 `34`（主流）。
结果（`run.log` / `logcat.txt` / `screen.png`）推到 `ci-logs` 分支：

```
ci-logs/
├── build/                    ← assembleDebug 等构建日志
├── emulator-api26/emulator-26/
│   ├── run.log               ← 安装/启动/存活采样/判定
│   ├── logcat.txt            ← 完整 logcat
│   ├── host.txt              ← 只挑 OUTPOST07 的行（最关键）
│   ├── screen.png            ← 截图
│   └── result.txt            ← RUNNING / CRASHED / BLACK_SCREEN / ...
└── emulator-api34/emulator-34/…
```

判定等级：`RUNNING` < `BLACK_SCREEN` < `RUNNING_WEB_ERRORS` < `DIED_NO_FATAL` < `CRASHED`。
（`FATAL EXCEPTION` 只有在堆栈里出现 `com.cn210.outpost07` 时才算我们的 ——
模拟器镜像里的 Gmail / GMS 自己会崩，不能误判。）

### 这套东西查出来的 4 个真实致命 bug

这 4 个都是**只在真机上才暴露**的，全部会导致"打开就闪退"或"永久黑屏"：

| # | 现象 | 根因 | 修法 |
| --- | --- | --- | --- |
| 1 | 一打开就闪退 | `getWindow().getInsetsController()` 在 `setContentView` **之前**调用 → `DecorView` 为 null → `onCreate` NPE | 移到 `setContentView` 之后，并且自身 try/catch |
| 2 | 启动正常但永久黑屏 | `AssetManager.open("assets/www/index.html")` —— AssetManager 的路径**相对 `assets/`**，实际去找 `assets/assets/www/...`，永远 404 | 剥掉 `assets/` 前缀 |
| 3 | 黑屏（Android 8） | `SyntaxError`：打包目标 `es2022`，产物里留着 `??` / `?.`，Chromium 69 不认识 | `vite target` 降到 `es2018`，CI 断言产物零残留 |
| 4 | 黑屏（Android 8） | `ReferenceError: globalThis is not defined` 然后是 `FinalizationRegistry` —— esbuild 只降**语法**，不补**运行时 API** | `index.html` 在 module 之前 polyfill `globalThis / Object.fromEntries / Promise.allSettled / matchAll / FinalizationRegistry / WeakRef / requestIdleCallback / ResizeObserver` 等 |

第 3、4 条解释了为什么"装得上但一开就黑"：bundle 第一行就抛异常，整个模块不执行，
页面永远停在初始状态 —— 看起来和"闪退"几乎一样，但进程其实活着。

### 宿主的看门狗（不再是固定超时）

网页每 2 秒上报一次「阶段 + 进度」（`init 30.76%` …），宿主只在
**连续 90 秒没有新进展**时才判定"卡住"。原因：模拟器软件渲染下
`init 87% → 100%` 实测要 95 秒（着色器编译），低端真机也不快，固定超时必然误报。
一旦收到 `heartbeat: ready`，之前弹出的告警面板会自动收起。

### 本轮实测结果

| API | WebView | 结果 | 说明 |
| --- | --- | --- | --- |
| 26 | Chrome 69（Android 8.0 出厂版） | `RUNNING` | 加载完成，`heartbeat: ready` |
| 34 | Chrome 113 | `RUNNING` | 截图见 `ci-logs` 分支，主菜单正常渲染 |

> 注意：模拟器用 SwiftShader 软件渲染，**首帧要 1–2 分钟**，这不是性能问题；
> 真机有 GPU 会快一个数量级。

