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
│   ├── build.gradle.kts   ← 已改：WebView 宿主依赖、minSdk 26、关闭 R8
│   └── src/main/
│       ├── AndroidManifest.xml         ← 全屏 Activity + GLES3 要求
│       ├── java/com/example/myapplication/MainActivity.java
│       ├── res/values/{themes,colors,strings}.xml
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
3. 首次同步会下载 Gradle 9.6.1 + AGP 9.3.1 + appcompat/core，**需要联网**，耐心等。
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
Logcat 里用 tag `OUTPOST07` 可以看到网页的控制台输出（加载进度、报错都在里面）。

**Q: 编译报内存不足？**
`gradle.properties` 里 `org.gradle.jvmargs=-Xmx2048m`；低配手机可改成 `-Xmx1536m`。

**Q: 改了网页代码，APK 里没变化？**
必须重新执行 `npm run android:web` 并提交 `app/src/main/assets/www/`，再编译。

**Q: 想改应用名 / 图标？**
- 名字：`app/src/main/res/values/strings.xml` → `app_name`
- 图标：替换 `app/src/main/res/mipmap-*/ic_launcher.webp`
- 包名：`app/build.gradle.kts` 的两处 `applicationId` / `namespace`
  （包名同时要改 `MainActivity.java` 的 `package` 与 Manifest 里的 `.MainActivity`）
