# 在手机上出 APK（Termux 路线，不需要电脑、不需要预装 Godot）

游戏本体是之前的 Godot 项目（`sandbox-war/`），用下面任意一条路线都能在手机上打出 APK。
推荐路线一（全自动）。

## 路线一：Termux 全自动导出（推荐）

在 Termux 里依次执行：

```bash
pkg install -y git
git clone -b arena/ee845e7d-yx https://github.com/cn210/yx.git
bash yx/sandbox-war/tools/termux/termux-build-apk.sh
```

脚本做的事：装 proot Ubuntu → 在 Ubuntu 里下载 Godot 4.7.2 (arm64) + 导出模板 +
Terrain3D/LimboAI 官方二进制 + Android SDK → 无头执行 `--export-release Android` →
签名 → APK 复制到 **内部存储/Download/SandboxWar.apk**，点开即可安装。

说明与取舍（如实）：
- 第一次要下载约 1.5~2GB，20~60 分钟；中断重跑同一命令可续。
- 手机上不编 UnitCore 的 C++：导出前脚本会移除它的 `.gdextension`，
  游戏自动走 GDScript 降级路径（玩法一致，批量步进慢数倍，100 人规模无感）。
- 签名用的是自动生成的调试证书，自用安装没问题；如装过旧版提示签名冲突，先卸载再装。

## 路线二：Godot 安卓编辑器（打开就玩/预览）

1. 在 Termux 里下载官方 Godot 安卓编辑器并调起安装：
   ```bash
   pkg install -y wget git
   wget https://github.com/godotengine/godot/releases/download/4.7.2-stable/Godot_v4.7.2-stable_android_editor.apk
   termux-open Godot_v4.7.2-stable_android_editor.apk
   ```
   （链接失效时到 godotengine.org/download/android 手动下 APK。）
2. 把项目放到共享存储，并注入两个插件的官方二进制：
   ```bash
   termux-setup-storage
   git clone -b arena/ee845e7d-yx https://github.com/cn210/yx.git ~/storage/shared/yx
   cd ~/storage/shared/yx/sandbox-war
   wget https://github.com/TokisanGames/Terrain3D/releases/download/v1.1.0-stable/Terrain3D_v1.1.0-stable.zip
   wget "https://github.com/limbonaut/limboai/releases/download/v1.8.1/limboai+v1.8.1.gdextension-4.6.zip" -O limbo.zip
   unzip -o Terrain3D_v1.1.0-stable.zip && unzip -o limbo.zip
   rm -f unit_core.gdextension   # C++ 扩展走 GDScript 降级，同上
   ```
3. 打开 Godot 安卓编辑器 → 导入 `/storage/emulated/0/yx/sandbox-war/project.godot` →
   点运行即可直接在编辑器里玩；要导出 APK 时在编辑器里下载导出模板
   （Editor → Manage Export Templates）后再 Project → Export → Android。
   安卓编辑器自带导出的限制比桌面版多，若导出卡住，用路线一。

## 和 Code on the Go 的关系

Code on the Go 是 Gradle 安卓工程的 IDE，打不了 Godot 工程（两套完全不同的运行时）。
之前那套网页版/FPS 壳子路线已按你的要求不用；本目录就是给你在 Termux 里直出
Godot 版 APK 的通道。
