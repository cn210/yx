# POSTMORTEM：从「装不上 / 一开就闪退」到「模拟器上真的跑起来」

> 这份文档记录 2026-11-28 这一轮排障的**全部事实**：用了什么、怎么用的、踩了什么、
> 哪些是真的、哪些只是看起来有用。数字都来自仓库里的实际文件和 CI 日志，不是回忆。

---

## 0. 一句话总结

问题不是「WebView 不行」，而是 **4 个只在真机上才暴露的致命 bug**：

1. `onCreate` 里在 `setContentView` 之前取 `WindowInsetsController` → NPE → **闪退**；
2. `AssetManager.open()` 用了带 `assets/` 前缀的路径 → 永远 404 → **永久黑屏**；
3. 打包目标 `es2022` 把 `??` / `?.` 留在产物里 → Chromium 69 **SyntaxError，整包不执行** → 黑屏；
4. three.js 依赖的 `globalThis` / `FinalizationRegistry` 等**运行时 API** 在老 WebView 里不存在 → 同样整包不执行。

**这些编译器一个都发现不了**，只能靠「在真正的 Android 上跑一遍」才发现。
所以这一轮真正的工作量不在修 bug（每个都只有几行），而在**把「真机跑一遍」这件事自动化**。

---

## 1. 关于 NDK：先说清楚，**这个项目不需要 NDK**

老实交代：

- **APK 的编译完全没用 NDK。** `app/build.gradle.kts` 里没有 `externalNativeBuild`、
  没有 `ndkVersion`、没有 CMakeLists，整个工程一行 C/C++ 都没有。
  产物里也没有 `lib/*.so`（`mergeDebugNativeLibs` 在构建日志里是 `NO-SOURCE`）。
- 我确实在 CI 里加了一个 `ndk-toolchain` job，装 **NDK r27c（`27.2.12479018`）**，
  然后做一次交叉编译冒烟测试：

  ```bash
  CC=$ANDROID_NDK_HOME/toolchains/llvm/prebuilt/linux-x86_64/bin/aarch64-linux-android26-clang++
  "$CC" -O2 -fPIC -shared -o probe.so probe.cpp      # 编译一个 .so
  "$CC" -O2 -static-libstdc++ -o probe probe.cpp      # 再编一个可执行文件
  file probe.so | grep -q "ARM aarch64"               # 断言产物确实是 AArch64 ELF
  ```

  这个 job 的作用是**证明交叉编译链可用**（你之前提过要用它审 `.so`、编 C），
  以及万一以后要加原生库时路径是通的。它标了 `continue-on-error: true`，
  **不参与 APK 能否安装的判定**。

- 你给的版本号 `30.0.16248370` 和 SHA-1 我**没有采用**：沙盒网络到不了 `dl.google.com`，
  我无法核实那个哈希。手抄一个不确定的哈希，等于给流水线埋一个「假绿」——
  更糟的是它可能在任何时候变成「假红」而无法排查。改用 `sdkmanager --install "ndk;…"`，
  由 sdkmanager 自己校验 zip 的 checksum，再用 `source.properties` 二次确认版本，
  最后用 `file` 断言架构。**机制和你要的一样，只是校验源换成官方工具。**

---

## 2. 我是怎么「接入构建出来的 APK」的

三条通道，全都是 git / GitHub API，因为沙盒只能访问
`github.com`、`api.github.com`、`codeload.github.com`、npm、PyPI：

### 2.1 构建产物 → `apk-artifacts` 分支（你手机上点的那个链接）

`scripts/ci-publish-apk.sh`：构建成功后把两个 APK 推到一个**独立分支**，
分支里永远只有最新一次的产物 + 一个说明 README：

```
https://github.com/cn210/yx/raw/apk-artifacts/app-release.apk
```

实现细节（踩过的坑都在这）：

- 用 **orphan 分支 + `git push -f`**，分支里不残留历史，只有一次提交；
- 推送 URL 里带 token：`https://x-access-token:${GITHUB_TOKEN}@github.com/...`；
  但 **`GITHUB_TOKEN` 不是自动注入到 `env` 的**，必须在 step 里显式写
  `env: GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}`，否则脚本里 `[ -n "$GITHUB_TOKEN" ]`
  判断失败、静默跳过（我第一版就是这么白跑一轮的）；
- `permissions:` 必须给 `contents: write`，默认是只读。

### 2.2 构建日志 → `ci-logs` 分支

这是这一轮最关键的一环。**Actions 的运行日志我读不到**：

```
$ gh run view <id> --log-failed
failed to get run log: Get "https://results-receiver.actions.githubusercontent.com/..."
→ EOF
```

因为日志实际存放在 `*.blob.core.windows.net`，不在沙盒网络白名单里。
第一次遇到时我手上只有「某个 step 失败」这一条信息，等于瞎猜。

解决办法：**让 CI 把日志自己 git push 出来**。`scripts/ci-publish-logs.sh`
把 `.ci-logs/*.log` 提交到 `ci-logs` 分支，我在沙盒里 `git fetch origin ci-logs`
就能读到完整日志。

这一版脚本踩了三个坑，值得单独记：

| 坑 | 现象 | 修法 |
| --- | --- | --- |
| 并行任务互相覆盖 | API 26 / API 34 两个 matrix job 同时 orphan + force push 整个分支，最后只剩一个的日志 | 改成 **按 job 子目录提交**（`emulator-api26/`、`emulator-api34/`），fetch 后 checkout 已有分支再叠加，push 冲突重试 3 次 |
| 没有变化就失败 | 第二次跑内容一样，`git commit` 返回非 0，脚本以为出错 | `commit || exit 0`，把「无变化」当成功 |
| token 没注入 | 脚本静默跳过，看起来「成功」但分支没更新 | step 里显式 `env: GITHUB_TOKEN: …` |

### 2.3 APK 产物 → Actions Artifacts（备用）

`actions/upload-artifact@v4` 上传 `app-debug.apk` + `app-release.apk`，
保留 14 天。emulator job 用 `download-artifact` 把它取回来装到模拟器里
——所以「编译」和「真机验证」是两个 job，靠 artifact 串起来。

---

## 3. 我是怎么「让这个项目过一遍真实编译器」的

### 3.1 关键约束：AGP 9 装不上

沙盒里连不上 `dl.google.com`，Gradle 拿不到 AGP，所以**在沙盒里根本跑不了
`assembleDebug`**。`ls /usr/lib/android-sdk` 是空的，`which javac` 也没有。

### 3.2 于是把编译搬到 CI

`.github/workflows/android-build.yml`：

```yaml
- uses: actions/checkout@v5
- uses: actions/setup-java@v5          # JDK 17
- name: Inspect preinstalled Android SDK   # runner 镜像自带 SDK，不要去装
- name: Ensure SDK packages                # platforms;android-36 / build-tools;36.0.0
- run: ./gradlew --no-daemon --stacktrace assembleDebug
- run: ./gradlew --no-daemon --stacktrace assembleRelease
- run: ./gradlew --no-daemon --stacktrace lintDebug      # continue-on-error
- run: ./gradlew --no-daemon --stacktrace testDebugUnitTest
- run: ./scripts/ci-verify-apk.sh
```

两个坑：

1. **`android-actions/setup-android@v3` 在 runner 镜像上直接失败**（它的 internals
   和镜像里已有的 SDK 冲突）。改成直接用预装的 `ANDROID_HOME`，只补缺的包。
2. **`gradlew` 在仓库里没有可执行位**（`100644`）。CI 和手机上执行 `./gradlew` 都会
   `Permission denied`。这个 bug 只有真跑一次才会发现 —— 修法：
   `chmod +x gradlew && git update-index --chmod=+x gradlew`，CI 里再兜底一次
   `chmod +x gradlew`。

### 3.3 判定「编译成功」不能只看 exit code

`scripts/ci-verify-apk.sh` 做了 5 类断言，任何一条不满足就 **硬失败**：

```bash
unzip -l "$APK" | grep -q "assets/www/index.html"        # 否则装上黑屏
unzip -l "$APK" | grep -q "androidx/"  && fail           # 零依赖被破坏
aapt2 dump badging → 包名 / minSdk 26 / targetSdk 36 / 启动 Activity / GLES3
apksigner verify  → debug + release 两个包签名都有效
./gradlew :app:dependencies --configuration debugRuntimeClasspath → 必须是 "No dependencies"
```

实测输出（`ci-logs/build/apk-verify.log`）：

```
package: name='com.cn210.outpost07'  minSdkVersion:'26'  targetSdkVersion:'36'
launchable-activity: name='com.cn210.outpost07.MainActivity'
签名有效 ✔  签名有效 ✔  依赖树为空 ✔
```

---

## 4. 依赖层是怎么解决的

### 4.1 问题的真相

你手机上的原始报错：

```
> Failed to transform drawerlayout-1.0.0.aar
> Could not resolve all files for configuration ':app:debugCompileClasspath'
```

查下来是 `appcompat:1.6.1` 的**传递依赖**（`androidx.drawerlayout` / `androidx.customview`）
在 Code on the Go 的离线 maven 镜像里不存在。那个镜像是
`/data/data/com.itsaky.androidide/files/home/maven/localMvnRepository/`，
是个**残缺的本地仓库**，网络又不通，修不了。

### 4.2 决策：不是「修依赖」，而是「删依赖」

这个 App 是纯 WebView 壳，`AppCompatActivity` / `core-ktx` / `ViewBinding` 一个类都用不上。
所以直接把整条依赖链砍掉：

| 项目 | 旧 | 新 |
| --- | --- | --- |
| 依赖 | `appcompat:1.6.1` + `core-ktx:1.12.0` | **空**（`dependencies {}`） |
| Activity 基类 | `AppCompatActivity` | `android.app.Activity` |
| 全屏 | `WindowCompat` / `WindowInsetsControllerCompat` | framework `WindowInsetsController`（API 30+）+ `setSystemUiVisibility`（26–29） |
| 主题父级 | `Theme.Material3.DayNight.NoActionBar` | **`@android:style/Theme.Material.NoActionBar`** |
| `viewBinding` | `true` | `false` |
| `configurations.all { force(...) }` | 锁 Kotlin / androidx 版本 | 整块删除 |

**这里有个很多人会漏的坑**：`Theme.Material3.*` / `Theme.AppCompat.*` 是
Material Components / appcompat 提供的**库主题**，不是 framework 资源。
删了依赖却不改主题父级，会在资源链接阶段报
`resource style/Theme.Material3.DayNight.NoActionBar not found`。

### 4.3 还有一层「隐形依赖」

删完之后 `debugRuntimeClasspath` 仍然不是空的：

```
\--- org.jetbrains.kotlin:kotlin-stdlib:2.2.10
     \--- org.jetbrains:annotations:13.0
```

这是 **AGP 9 默认开启的「内置 Kotlin 支持」**，会给每个 Android 模块自动挂 kotlin-stdlib。
本项目一行 Kotlin 都没有。关掉：

```properties
android.builtInKotlin=false
```

之后：

```
debugRuntimeClasspath - Resolved configuration for runtime for variant: debug
No dependencies
```

效果：`classes.dex` 从 2.4 MB 消失，APK 11 MB → **4.26 MB**，
而且构建链上再没有任何「离线仓库缺文件」的可能。

> 代价：AGP 10 会移除这个开关，届时需要换别的方式（例如显式
> `kotlin-stdlib` 走 `compileOnly`）。这条记在 `gradle.properties` 注释里了。

---

## 5. GitHub Actions 的 runner 怎么跑起真正的 Android 模拟器

### 5.1 原理

GitHub 的 `ubuntu-latest` runner 是**完整虚拟机**，带嵌套虚拟化，
所以 `/dev/kvm` 可用 → x86_64 的 Android 模拟器能以接近原生的速度启动
（冷启动约 60–90 秒，不是「软件模拟要好几分钟」那种）。

用现成的 action 简化启动流程：

```yaml
- name: Enable KVM
  run: |
    echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' \
      | sudo tee /etc/udev/rules.d/99-kvm4all.rules
    sudo udevadm control --reload-rules
    sudo udevadm trigger --name-match=kvm
    ls -l /dev/kvm

- uses: reactivecircus/android-emulator-runner@v2
  with:
    api-level: ${{ matrix.api }}
    target: google_apis
    arch: x86_64
    profile: pixel_5
    disable-animations: true
    emulator-options: -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -no-snapshot
    script: |
      adb wait-for-device
      API_LEVEL=${{ matrix.api }} ./scripts/ci-emulator-smoke.sh
```

要点：

- `arch: x86_64` + KVM 才能快；`arm64` 镜像在 x86 runner 上只能软件模拟，慢到不可用；
- `-gpu swiftshader_indirect`：无头环境没有真 GPU，必须软件渲染
  （所以画面能验证，**但不能用来测性能**）；
- matrix `api: [26, 34]`：26 是 minSdk（最容易暴露 API 兼容问题），34 是当前主流。
  **26 那个特别值钱** —— 它的 WebView 是 Chromium 69（2018 年 Android 8 出厂版本），
  直接把 `globalThis` 那一类问题全炸出来了。
- `continue-on-error: true`：模拟器任务挂掉不应该挡住「APK 能编出来」这个结论，
  但结果会记录、会推送日志。

### 5.2 脚本做什么（`scripts/ci-emulator-smoke.sh`）

```bash
adb install -r -t app-debug.apk
adb logcat -c
adb shell am start -W -n com.cn210.outpost07/.MainActivity
# 每秒检查：进程还活着吗？logcat 里出现 heartbeat: ready 了吗？
for i in $(seq 1 150); do
  adb shell pidof com.cn210.outpost07 >/dev/null || { echo 闪退; break; }
  adb logcat -d -s OUTPOST07 | grep -q "heartbeat: ready" && break
done
adb exec-out screencap -p > screen.png
adb logcat -d -v threadtime > logcat.txt
```

最后按优先级判定：

| 结果 | 含义 |
| --- | --- |
| `CRASHED` | 进程死了 + `FATAL EXCEPTION`，且堆栈里有 `com.cn210.outpost07` |
| `DIED_NO_FATAL` | 进程死了但没有 Java 堆栈（native crash / 被杀） |
| `RUNNING_WITH_ERRORS` | 进程活着，原生层报错 |
| `RUNNING_WEB_ERRORS` | 进程活着，网页侧报错（黑屏的典型形态） |
| `BLACK_SCREEN` | 进程活着、无报错，但截图**92% 面积是同一颜色** |
| `RUNNING` | 正常运行 |

### 5.3 三个「测量工具自己出错」的教训

自动化验证也会骗人，这一轮被骗了三次：

1. **`FATAL EXCEPTION` 不是我的** —— API 34 报 `CRASHED`，堆栈追下去是
   `Process: com.google.android.gm`（模拟器镜像里的 Gmail 自己崩了）。
   修法：`grep -A 12 "FATAL EXCEPTION" | grep -q "com.cn210.outpost07"` 才算我们的。
2. **`net::ERR` 不是我的** —— `RUNNING_WEB_ERRORS` 是匹配到了 Chrome/GMS 的日志。
   修法：网页错误只在 `grep OUTPOST07` 的行里找。
3. **截图被系统浮层盖住** —— 第一张截图永远是 Android 的
   「Viewing full screen / Got it」提示。修法：
   `adb shell settings put secure immersive_mode_confirmations confirmed`，
   再 `adb shell input tap` 兜底。

---

## 6. 遇到的具体问题与修法（按发现顺序）

| # | 发现方式 | 现象 | 根因 | 修法 |
| --- | --- | --- | --- | --- |
| 1 | 你贴的 Gradle 日志 | `Failed to transform drawerlayout-1.0.0.aar` | 离线 maven 镜像缺 appcompat 的传递依赖 | 删掉全部 androidx 依赖（§4） |
| 2 | 你贴的安装日志 | 安装最后一刻失败 | 包名 `com.example.myapplication` 是 AndroidIDE 模板默认值，与已安装 App 签名冲突 | 改 `com.cn210.outpost07`，Java 包目录同步改 |
| 3 | 模拟器 logcat | **一打开就闪退** | `getInsetsController()` 在 `setContentView` 之前调用 → `DecorView` null → NPE | 移到 `setContentView` 之后 + try/catch |
| 4 | 模拟器 logcat | 进程活着但应用内日志 `asset not found: assets/www/index.html` | `AssetManager.open()` 路径**相对 `assets/`**，我把 URL 的 `/assets/www/...` 原样传了进去，实际找 `assets/assets/www/...` | 剥掉 `assets/` 前缀 |
| 5 | 模拟器 logcat（API 26） | `SyntaxError`（隐式，整包不执行） | `vite target: 'es2022'` 保留 `??` / `?.`，Chromium 69 不认识 | `target: 'es2018'`；`tools/check-web-bundle.mjs` 断言零残留 |
| 6 | 模拟器 logcat（API 26） | `ReferenceError: globalThis is not defined` | esbuild 只降**语法**，不补**运行时 API** | `index.html` 在 module 前 polyfill |
| 7 | 模拟器 logcat（API 26） | `ReferenceError: FinalizationRegistry is not defined` | three.js 的 `WebGLRenderer` 用了它 | 空实现 polyfill（只是资源回收优化，不影响正确性） |
| 8 | 模拟器截图 | 游戏已经跑起来，但屏幕上还留着错误面板 | 看门狗固定 20 秒超时，软件渲染下 `87%→100%` 要 95 秒（编译着色器） | 改成「每 2 秒上报阶段+进度，连续 90 秒无进展才报错」，收到 `ready` 自动收起面板 |
| 9 | CI | `permission denied: ./gradlew` | 仓库里没有可执行位 | `git update-index --chmod=+x` |
| 10 | CI | emulator job `Locate APK` 失败 | `mv "$A" "$A"` 报 same file | 先比较路径再 mv |
| 11 | CI | `ci-logs` 里 `emulator-26` 消失 | 两个 matrix job orphan + force push 互相覆盖 | 按 job 子目录提交 + fetch 后叠加 |
| 12 | 我自己写的代码 | 内联 boot 脚本 SyntaxError | 字符串里的 `\n` 被写成了**真换行**，JS 变成 `'[BOOT] ' + title + '` + `' + detail'` | 改成单行拼接；`check-web-bundle` 用 `vm.Script` 校验每段内联脚本 |
| 13 | 用户反馈 | 「黑屏时什么信息都没有」 | 诊断面板画在 Activity 里，进程在 `onCreate` 崩溃就来不及显示 | `Application` 级 `UncaughtExceptionHandler` 落盘，下次启动首屏显示 |

---

## 7. WebView 内嵌应用：可复用的检查清单

这一轮踩的坑基本覆盖了「WebView 壳」的常见全坑。**下次做同类项目，按这个顺序过一遍：**

### A. 资源路径

- `AssetManager.open()` / `assets.open()` 的路径**相对 `assets/`**。
  用 `https://appassets.androidplatform.net/assets/...` 做拦截时，记得剥掉 `assets/`。
- 用 `WebViewClient.shouldInterceptRequest` 提供 `WebResourceResponse` 时，
  **MIME 和 charset 必须给对**：`.js` 要给 `text/javascript`（不是 `application/javascript`
  也能用，但老内核认前者），`.wasm` 给 `application/wasm`，`.hdr` 给 `application/octet-stream`。
- 404 不要返回 `null`（那会走真实网络，等 30 秒超时）——返回一个明确的 404 响应。

### B. 语法与运行时兼容性（最容易翻车）

**两件不同的事，必须分开处理：**

1. **语法**：`??`、`?.`、class fields、`import.meta`…… 由打包器降级。
   `vite`/`esbuild` 的 `build.target` 决定。**默认值往往偏高**，一定要显式设。
   想要覆盖 Android 8 出厂 WebView（Chromium 69），`es2018` 是安全值。
2. **运行时 API**：`globalThis`、`Object.fromEntries`、`Promise.allSettled`、
   `String.prototype.matchAll`、`FinalizationRegistry`、`WeakRef`、`queueMicrotask`……
   打包器**不会**帮你补。这些必须在 HTML 里用一段普通 `<script>`（非 module）提前 polyfill。

自动化检查（这就是 `tools/check-web-bundle.mjs` 做的事）：

```js
// 语法：产物里不许有 ?? 和 ?.
const nullish = /[^?]\?\?[^?]/g;
const optionalChain = /[\w$)\]]\?\.(?!\d)[\w$[("`]/g;   // 注意排掉 'x?.5:y' 三元

// 运行时：bundle 里用到的 API，index.html 里必须有同名 polyfill
const runtimeApis = ['globalThis','Object.fromEntries','Promise.allSettled','matchAll',
                     'FinalizationRegistry','WeakRef','queueMicrotask'];
```

还有一个细节：**`new vm.Script(code)` 是免费又高效的语法检查**，
对内联脚本尤其有用 —— 我那个「`\n` 写成真换行」的 bug 就是这么抓到的。

### C. 首帧与黑屏

- **黑屏不等于崩溃**。三件事要分开定位：
  1. 进程死了吗（`pidof`）；
  2. JS 执行了吗（心跳）；
  3. 画面出来了吗（截图取色）。
- 做法：让网页每 2 秒往宿主上报「阶段 + 进度」，宿主只在**长时间没有新进展**时告警。
  固定超时一定会误报（慢设备、软件渲染、着色器编译都可能是几十秒）。
- 兜底文案要写人话：把「可能的原因」直接列在屏幕上，别只写 `ERROR: undefined`。

### D. 诊断信息要能「不靠电脑」拿到

真机用户没有 adb、不会看 logcat。所以：

- `Application` 级 `UncaughtExceptionHandler` → 堆栈落盘 → 下次启动显示；
- 屏幕上放一个**可手动打开**的诊断面板（左上角连点三次），显示
  **System WebView 的包名与版本**、`webgl2` 可用性、最近 N 行 console；
- 「复制日志」按钮比「请截图」靠谱得多；
- 打开 `WebView.setWebContentsDebuggingEnabled(true)`，愿意接电脑的人可以
  `chrome://inspect` 直接调试。

### E. 全屏与生命周期

- **`getWindow().getInsetsController()` 必须在 `setContentView` 之后调用**，
  否则 `DecorView` 为 null → NPE。（这一轮的头号 bug。）
- 更稳的写法：`ViewCompat.setOnApplyWindowInsetsListener` 那种思路，
  但零依赖工程里就用 `contentView.post { ... }` 或 `onWindowFocusChanged` 兜底。
- `WebView` 自己的 `onPause()/onResume()/pauseTimers()` 要和 Activity 生命周期挂上，
  否则切后台还在跑 `requestAnimationFrame`。
- `onRenderProcessGone` 要处理：WebView 的渲染进程会被系统回收（低内存/显存不足），
  不处理的话整个 App 会跟着崩。

### F. 构建与依赖

- WebView 壳子**不要用 AppCompat**。`android.app.Activity` + framework 主题就够，
  能少掉一整套「离线仓库缺 AAR」的风险。
- 主题父级用 `@android:style/Theme.Material.NoActionBar`，不要用 `Theme.Material3.*`。
- AGP 9 的 `android.builtInKotlin=false` 能省掉 2.4 MB 的 kotlin-stdlib。
- **`gradlew` 要有可执行位**，这条能恶心人一整天。

---

## 8. 这套「真机验证」的思路，适用范围

任何「在这台机器上跑不了目标平台」的场景都适用：

| 场景 | 本轮的对应物 |
| --- | --- |
| 本地跑不了 Android | GitHub Actions runner + KVM 模拟器 |
| 读不到 CI 日志 | 让 CI 把日志 `git push` 到独立分支 |
| 拿不到构建产物 | 让 CI 把 APK 推到 `apk-artifacts` 分支（还可当分发渠道） |
| 不知道该看什么 | 在程序里埋「心跳 + 阶段 + 进度」，而不是只靠 exit code |
| 自动化结果不可信 | 判定条件要**限定到自己的包名**，别被环境日志污染 |

一句话：**当「观察」这件事本身不可用时，就把观察结果变成可被 git 拉取的产物。**

---

## 9. 这个游戏（Three.js）的技术要点

> 详细分阶段记录在 `docs/STAGE-01..04.md`、`docs/STAGE-05-06.md`、`docs/PERF-NOTES.md`，
> 这里只讲「怎么做出来的」和「为什么这么做」。

### 9.1 硬性技术基线

| 项 | 实现 |
| --- | --- |
| 渲染 | three.js 0.187（WebGL2，无 Canvas 2D 绘制） |
| 物理 | cannon-es 0.20（静态 AABB + 地面平面，玩家用胶囊） |
| 模型 | **29 个真实 .glb**（Quaternius，CC0），`GLTFLoader` 加载，含骨骼动画 |
| 环境光 | **真实 .hdr 全景图**（Poly Haven，CC0，3.5 MB），`RGBELoader` + `PMREMGenerator` 预滤波做 IBL |
| 材质 | 纯 PBR：albedo + normalMap + roughnessMap（+ metalnessMap 有时缺失，`Assets` 里按可选处理） |
| 阴影 | 方向光 PCFSoft，正交阴影相机覆盖 ±26 m |
| 后期 | `Render → GTAO/SSAO → UnrealBloom → Vignette → OutputPass(ACES)` |
| 后期分辨率 | AO / Bloom 的 RT 降到 50%（手机上省填充率） |

### 9.2 几个真正影响观感的做法

1. **HDRI 用 `PMREMGenerator` 预滤波，而不是直接当天空盒**。
   直接贴上去只有「背景好看」，物体没有环境反射；PMREM 之后 PBR 的
   `roughness` 才有意义（粗糙表面反射模糊、光滑表面反射清晰）。这是
   「看起来像 PBR」和「真的在算 PBR」的分界线。
2. **武器用独立场景 + 独立相机渲染**（双相机）。
   武器永远不参与主场景的阴影 / AO / 物理，所以**永远不会穿墙**，
   而且可以单独调 FOV 做长焦压缩感、单独设 near=0.01 让枪贴脸不裁切。
3. **三平面投影（triplanar）处理关卡贴图**。
   关卡是程序化生成的盒体，没有 UV；用世界坐标三平面投影可以直接贴
   ambientCG 的砖 / 混凝土 / 地面贴图，不需要展开 UV。
4. **阴影只给「该投影的东西」开**。
   远景天际线 `castShadow = false` —— 阴影相机只覆盖 ±26 m，投了也是浪费。
5. **合并网格时分桶（cell bucketing），不能只按材质**。
   只按材质合并会让远处的三角形被强行拉进同一个包围盒，
   **三角形数反而从 75k 涨到 97k**（视锥剔除失效）。按 8 m 网格分桶后才真正省下来。
   最远那圈天际线用 32 m 分桶（8 m 反而更差，原因同上）。
6. **材质级合并敌人时按骨架分组，不用材质**。
   每个敌人网格材质都唯一（还带 morph target），按材质合并得到 0 组；
   按骨架合并后 7 个 mesh → 2 个，砍掉一半 draw call。

### 9.3 明确没做的事（别假装做了）

- **敌人没有 Hit 动画**（资产里就没有），受击反馈是「mixer 停顿 + 红色闪光」；
- 弹孔贴图是**程序化生成**的 PNG，不是扫描贴图；
- 冲击音效是 `weapon_change.ogg` 降调播放的占位；
- 武器模型是**纯色 PBR**（资产本身没有贴图），不是我们没贴；
- 没有手部模型、没有换弹动画、没有弹壳抛出；
- LOD **只做了分析、没实现**（分析结论：当前三角形数不值得，见 `docs/STAGE-05-06.md` §6.5）。

---

## 10. 关键数字（可核对）

| 项 | 值 | 来源 |
| --- | --- | --- |
| APK（release） | 4.26 MB | `ci-logs/build/apk-verify.log` |
| 包内条目 | 82（58 个 `assets/www/` 文件） | 同上 |
| 运行时依赖 | 无（`No dependencies`） | `:app:dependencies` |
| 签名 | debug = Android Debug；release = `release.keystore`（v2 scheme） | `apksigner verify` |
| Gradle / AGP / JDK | 9.6.1 / 9.3.1 / 17 | `gradle-wrapper.properties`、`build.gradle.kts` |
| compileSdk / minSdk / targetSdk | 36 / 26 / 36 | `app/build.gradle.kts` |
| 模拟器结果 | API 26 = `RUNNING`，API 34 = `RUNNING` | `ci-logs/emulator-*/result.txt` |
| 场景规模 | 293 个 mesh、209k 三角形、377 draw call（全帧） | `tools/stage56-check.mjs` |
| 资源体积 | models 3.0 MB / hdri 3.5 MB / textures 740 KB / audio 100 KB | `du -sh public/assets/*` |
