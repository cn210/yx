# 主线回退决议（2026-11-29）

## 决议
**主线 = 内嵌网页（WebView）版**，即冻结的 Web 原型 APK（three.js + WebView 壳）。
**Godot = 辅助/实验线**：工程、PARITY 对照表、CI 全部保留，但不再作为交付物，不随 push 自动构建（仅 workflow_dispatch 手动触发）。

## 原因
- Godot 版经纵切片交付 + 六步复原流程后，用户真机反馈**仍然失败**（此前已出现画面全变、脚本解析错误导致整体不可玩等问题）。
- Web 版是三轮真机反馈逐项修完的稳定基线：`tools/verify-fixes*.mjs` 9/9、12/12、12/12，CI run 46203998183 四 job 全 success，API 26/34 模拟器 RUNNING。
- 用户只有手机、无电脑，主线必须选已在真机验证过的路线；Godot 的真机问题（Vulkan 兼容/性能/渲染差异）在无真机调试通道的条件下无法闭环。

## 主线交付物
- APK 分支：`apk-artifacts`，文件 `app-release.apk`（正式签名，推荐）
- 下载：https://github.com/cn210/yx/raw/apk-artifacts/app-release.apk
- 包名 `com.cn210.outpost07`，Android 8.0+，需 WebView 支持 WebGL2
- 源码：`src/` + Android 壳工程，CI `.github/workflows/android-build.yml`（push 自动构建并发布到 apk-artifacts）

## Godot 辅助线现状（保留不删）
- 工程 `native-godot/`、对照表 `docs/PARITY.md`（38 项 Web 数值考古，后续任何原生迁移直接复用）、截图 `shots/parity-compare/`
- 包名 `com.cn210.outpost07g` 与主线共存，APK 仍在 `apk-godot-artifacts` 分支，仅作存档
- 已知未闭环项见 PARITY.md「已知残留差异清单」，其中敌人 AI/生存/补给未迁移、武器独立相机/ADS 未迁移

## 恢复条件（何时再考虑原生主线）
用户有电脑可做真机调试，或 Godot 版能在 CI 模拟器 + 至少一台真机上通过画面冒烟后再议。在此之前新功能一律做在 Web 主线。
