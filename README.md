# OUTPOST 07 — 最新构建产物

由 GitHub Actions 自动推送，**每次构建覆盖**，不要在这个分支上做任何修改。

| 文件 | 说明 |
| --- | --- |
| [app-release.apk](./app-release.apk) | 正式签名，体积更小，推荐安装这个 |
| [app-debug.apk](./app-debug.apk) | debug 签名，可接 logcat |

- 构建：`626e7c2`（arena/ee845e7d-yx）
- 时间：2026-12-03T21:27:14Z
- 运行：[GitHub Actions run 47206179284](https://github.com/cn210/yx/actions/runs/47206179284)

手机安装：点上面的 .apk 链接下载，允许"安装未知来源应用"后打开即可。
系统要求：Android 8.0 (API 26) 及以上，WebView 需支持 WebGL2。

## 增量升级（本地有上一版 APK 时优先用这个，只下几百 KB）

1. 不要删掉你上次下载的 app-release.apk（它就是打补丁的原料）
2. 下载 [update-delta.apk](./update-delta.apk) 到同一个文件夹（这是补丁文件，不能直接安装）
3. Termux 里执行（第一次先装 Python 版 bsdiff4，Termux 镜像里没有 bsdiff 包，已实测格式互通）：
   `pkg install -y python && pip install bsdiff4`
   `python -c "import bsdiff4; bsdiff4.file_patch('app-release.apk','update-delta.apk','app-new.apk')"`
4. 把 app-new.apk 改名覆盖 app-release.apk（保持补丁链），点开覆盖安装即可（同签名，不用卸载）

补丁基于的旧版 SHA-256 / 目标新版 SHA-256 见构建日志；对不上版本打了也会失败，不会装坏现有游戏。
