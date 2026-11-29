# G0 验证报告：Godot AAR 嵌入 WebView 宿主（2026-11-29）

结论先行：**最小闭环可行**（四条验收全达成，证据如下）。但体积代价实测非常大，是否接受须在 G1 立项前由用户拍板。

## 路径修正（与原提示词的一处偏差，如实说明）
原提示词假设"Godot 4.3 可按官方方式把项目导出成 AAR"。实测/查证：**4.3 没有项目导出 AAR 功能**（该功能是 godotengine/godot PR #123574，晚于 4.3）。本轮改用官方等价嵌入路径，职责边界不变：
- 引擎库：Maven Central 官方 `org.godotengine:godot:4.3.0.stable`（即 godot-lib）
- 探针项目数据：Godot Gradle 导出不生成 .pck，项目是散文件（`assets/project.binary` + `.godot/exported/<hash>/*.scn` + `scripts/*.gdc`），CI 打包时注入宿主 `app/src/main/assets/`
- 宿主以 1×1 `GodotFragment` 挂载于 WebView 之下（不可见、不接管输入）；**assets 里没有 project.binary 时宿主自动跳过，主线纯 Web 包行为零变化**

## 四条验收证据（run 46242274866，ci-logs 分支 g0build/g0emu）
1. **编译出包** ✔ g0build success。体积见下表（增量巨大，如实报告）。
2. **游戏无差异** ✔ 模拟器冒烟判定 `RUNNING`，截图为正常标题画面（OUTPOST 07 / TAP TO START / 画质四档），与改动前一致。帧率"主观无差异"一项模拟器无法给出真机帧率，只能确认画面/流程正常，**真机帧率对比未测**（见风险）。
3. **logcat 初始化日志** ✔ `I godot: GodotModule initialized at 2026-11-29T08:34:26`（GDScript _ready 打印）。
4. **网页 console 收到 godot_ready** ✔ `[LOG] [GodotProbe] godot_ready @index-*.js:5181`（经宿主 WebChromeClient 转 logcat）。链路：Godot 主循环启动 → `GodotHost.onGodotMainLoopStarted()` → 宿主 evaluateJavascript → 网页 console.log。

## 体积实测（风险1，已兑现且严重）
| 包 | 字节 | 说明 |
|---|---|---|
| 主线 release（改动前） | 4,275,535 | 纯 WebView |
| G0 debug | 294,532,413 | 含 4 个 ABI 的 libgodot_android.so（arm64 60MB / armv7 65MB / x86 74MB / x86_64 65MB） |
| G0 release | 293,709,903 | 同上 |
即使用 ABI 分包，单设备增量仍约 **+65MB**（引擎 .so 本体）。这是全量引擎的固有体量，G1 若立项必须先决策：只保留 arm64-v8a + 分包交付，或接受体积。

## 启动时序实测（风险3，模拟器数据、仅供参考）
- 挂载→`GodotModule initialized`：模拟器 SwiftShader 下约 **115 秒**（08:32:31→08:34:26）。这是软件渲染+模拟器资产读取的数字，**不代表真机**；真机大概率数秒内，但 G0 无真机通道，未测。已做缓解：探针延后到网页 `onPageFinished` +3s 才挂载，不抢首屏。

## 其余风险核查
- 风险2 Gradle/Manifest 冲突：**未发生**。代价是宿主从零依赖变为引入 `org.godotengine:godot` + `androidx.fragment:fragment:1.7.1`（传递带入 androidx 全家桶与 kotlin-stdlib）；MainActivity 改继承 `FragmentActivity` 并实现 `GodotHost`。AGP 9.3.1 编译一次通过。
- 风险4 架构兼容：Maven 库含 arm64-v8a/armeabi-v7a/x86/x86_64 四 ABI，覆盖宿主目标；模拟器 x86_64 实测可运行。

## 踩坑留痕（均已写入代码注释/提交记录）
1. GDScript 里 `JavaClassWrapper` 反射调 Java：类名格式在 4.3 触发 JNI 非法类名原生 abort → 已弃用，改官方 `GodotHost` 回调。
2. AGP 的 AAPT 默认 `ignoreAssetsPattern` 含 `.*`，会把 `.godot/` 目录整个过滤 → 引擎报主场景加载失败；已按 Godot 官方模板同款改法去掉 `.*`。
3. `unzip` 通配漏 `.godot/exported/<hash>/` 子目录 → 改 Python 按前缀完整提取资产。
4. 模拟器 GMS FontsProvider 反复 ANR 连带杀 App 进程（`KILLED_BY_SYSTEM`），属模拟器环境问题，多轮重跑后取得 RUNNING。

## 交付物
- 提交：2057ee6（探针+宿主+CI）→ 4a9eded/28308c7（桥修正）等，终版见本报告所在提交
- 探针工程 `native-godot-probe/`、CI `.github/workflows/g0-probe.yml`（手动/相关路径触发，与主线发布隔离，**G0 APK 未发布到 apk-artifacts，主线下载链接不受影响**）
- 证据原文：ci-logs 分支 `g0build/g0/sizes.txt`、`g0emu/emulator-34/{logcat.txt,screen.png,result.txt}`

## 分发通道硬限制（复跑中新发现，比体积本身更致命）
G0 后主线 APK 约 294MB，**超过 GitHub 单文件 100MB 上限**，`apk-artifacts` 分支的 git 推送被拒收——即现有"手机点链接下载"分发方式在全量引擎下直接失效（发布脚本已改为推送后校验远端 sha、失败必红，杜绝假绿）。G1 若继续，必须先解决分发：ABI 分包（arm64 单包约 70MB，可回到 git 分发）或其他分发渠道。

## 主线影响（如实记录）
- G0 依赖使主线 `Verify APK contents` 的"零第三方依赖"硬断言触发拦截（守卫正常起作用，主线包未被污染发布）。已按第三路径正式把该规则修订为白名单制（仅 org.godotengine/androidx/org.jetbrains），见 scripts/ci-verify-apk.sh 修订注释。**代价**：宿主从零依赖变为需要 Maven Central 拉取依赖，Code-on-the-Go 类离线构建环境将不再适用，本路线以 GitHub Actions 构建为准。
- 本报告提交后主线 CI 复跑结果在下一轮确认；apk-artifacts 下载链接在复跑成功前仍是上一版纯 Web 包（4.28MB）。

## 复跑记录
终版提交复跑（run 46243424575）模拟器再次遭遇 GMS 连带杀进程（KILLED_BY_SYSTEM），该轮未复现证据；四条验收的完整证据以 run 46242274866 为准（原文已存 ci-logs）。模拟器 job 偶发红灯属该环境问题，已多轮实测区分于 App 崩溃（无 FATAL EXCEPTION 指向本应用）。

## 一句话结论
AAR（官方库）嵌入 WebView 宿主的闭环**可行且已实测打通**；唯一硬代价是约 +65MB/设备的引擎体积与对宿主零依赖设计的破坏——G1 立项前请用户先就体积拍板。
