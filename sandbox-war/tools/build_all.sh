#!/usr/bin/env bash
# Sandbox War 本地一键构建（Linux；Windows 请在 WSL2 里跑，或参照同样步骤用 Godot 编辑器导出）
# 做四件事：下载 Godot 4.7.2+模板 -> 注入 Terrain3D/LimboAI 二进制 -> 编译 UnitCore -> 导出 APK/Linux 包
# 依赖：curl unzip git python3(+pip scons) g++；编 Android 还需 JDK17 与 Android SDK（设 ANDROID_HOME，
#       脚本会用 sdkmanager 装 NDK 27 与 build-tools；没有 SDK 时自动跳过 Android 导出）
set -euo pipefail

GODOT_VER=4.7.2
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK=/tmp/sandbox-war-build
mkdir -p "$WORK" "$ROOT/build"
cd "$WORK"

GODOT=$WORK/Godot_v${GODOT_VER}-stable_linux.x86_64
if [ ! -x "$GODOT" ]; then
  echo "== 下载 Godot $GODOT_VER 编辑器与模板 =="
  curl -L -o godot.zip "https://github.com/godotengine/godot/releases/download/${GODOT_VER}-stable/Godot_v${GODOT_VER}-stable_linux.x86_64.zip"
  curl -L -o templates.tpz "https://github.com/godotengine/godot/releases/download/${GODOT_VER}-stable/Godot_v${GODOT_VER}-stable_export_templates.tpz"
  unzip -q -o godot.zip
  chmod +x "$GODOT"
  mkdir -p ~/.local/share/godot/export_templates/${GODOT_VER}.stable
  unzip -q -o templates.tpz -d tpz && cp -r tpz/templates/* ~/.local/share/godot/export_templates/${GODOT_VER}.stable/
fi

echo "== 注入 Terrain3D / LimboAI 官方二进制 =="
[ -d terrain_x ] || { curl -L -o terrain.zip "https://github.com/TokisanGames/Terrain3D/releases/download/v1.1.0-stable/Terrain3D_v1.1.0-stable.zip" && mkdir terrain_x && unzip -q terrain.zip -d terrain_x; }
[ -d limbo_x ] || { curl -L -o limbo.zip "https://github.com/limbonaut/limboai/releases/download/v1.8.1/limboai+v1.8.1.gdextension-4.6.zip" && mkdir limbo_x && unzip -q limbo.zip -d limbo_x; }
cp -r terrain_x/addons/terrain_3d/. "$ROOT/addons/terrain_3d/"
cp -r limbo_x/addons/limboai/. "$ROOT/addons/limboai/"

echo "== 编译 UnitCore (C++/GDExtension) =="
cd "$ROOT/unit_core"
[ -d godot-cpp ] || git clone --depth 1 -b 4.5 https://github.com/godotengine/godot-cpp.git godot-cpp
command -v scons >/dev/null || pip install scons
scons platform=linux target=template_release arch=x86_64 -j"$(nproc)"
scons platform=linux target=template_debug arch=x86_64 -j"$(nproc)"
if [ -n "${ANDROID_HOME:-}" ]; then
  yes | "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" --licenses >/dev/null 2>&1 || true
  "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" "ndk;27.2.12479018" "build-tools;34.0.0" || true
  scons platform=android target=template_release arch=arm64 ndk_version=27.2.12479018 -j"$(nproc)" || echo "Android 版 UnitCore 编译失败，跳过"
else
  echo "未设 ANDROID_HOME，跳过 Android 版 UnitCore（APK 将缺少原生加速，自动走 GDScript 降级）"
fi

echo "== 导入并导出 =="
cd "$ROOT"
"$GODOT" --headless --editor --import --quit || true
"$GODOT" --headless --export-release "Linux" build/sandbox-war.x86_64 || true
ls -la build/
if [ -n "${ANDROID_HOME:-}" ] && [ -f unit_core/bin/libunit_core.android.template_release.arm64.so ]; then
  "$GODOT" --headless --export-release "Android" build/sandbox-war.apk
  BT=$(ls "$ANDROID_HOME/build-tools" | sort -V | tail -1)
  keytool -genkeypair -keystore /tmp/debug.keystore -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US" 2>/dev/null || true
  "$ANDROID_HOME/build-tools/$BT/zipalign" -f 4 build/sandbox-war.apk /tmp/aligned.apk
  "$ANDROID_HOME/build-tools/$BT/apksigner" sign --ks /tmp/debug.keystore --ks-pass pass:android --key-pass pass:android --out build/sandbox-war.apk /tmp/aligned.apk
  "$ANDROID_HOME/build-tools/$BT/apksigner" verify build/sandbox-war.apk && echo "APK 已签名: $ROOT/build/sandbox-war.apk"
fi

echo "== 可选：跑 100 人基准（需图形环境；输出在 ~/.local/share/godot/app_userdata/Sandbox War/）=="
echo "  ./build/sandbox-war.x86_64 --benchmark"
echo "完成。产物在 $ROOT/build/"
