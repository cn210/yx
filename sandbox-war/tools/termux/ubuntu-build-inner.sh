#!/usr/bin/env bash
# Sandbox War — Ubuntu(proot) 内层构建：在无头环境导出 Android APK
# 由 termux-build-apk.sh 拷入 Ubuntu 后执行；也可单独在任何 arm64 Ubuntu 里跑。
# 路线与桌面一致：Godot 官方 arm64 编辑器 + 导出模板 + Android SDK，无头 --export-release。
# UnitCore(C++) 不在手机上编译：删掉 .gdextension 后游戏自动走 GDScript 降级（功能一致，慢速步进）。
set -euo pipefail

GODOT_VER=4.7.2
BRANCH=arena/ee845e7d-yx
ROOT=/root/swbuild
mkdir -p "$ROOT" /root/out
cd "$ROOT"

echo "== [1/6] 系统依赖 =="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq git wget unzip python3 openjdk-17-jre-headless \
  libgl1 libegl1 libglvnd0 libx11-6 libxcursor1 libxinerama1 libxrandr2 libxi6 libasound2t64 || \
apt-get install -y -qq git wget unzip python3 openjdk-17-jre-headless \
  libgl1 libegl1 libx11-6 libxcursor1 libxinerama1 libxrandr2 libxi6 libasound2

echo "== [2/6] 拉取项目（分支 $BRANCH） =="
if [ -d yx/.git ]; then
  cd yx && git fetch origin "$BRANCH" && git checkout "$BRANCH" && git pull --ff-only; cd ..
else
  git clone --depth 1 -b "$BRANCH" https://github.com/cn210/yx.git yx
fi
PROJ="$ROOT/yx/sandbox-war"

echo "== [3/6] Godot $GODOT_VER (linux arm64) + 导出模板 =="
if [ ! -x "$ROOT/godot" ]; then
  wget -q "https://github.com/godotengine/godot/releases/download/${GODOT_VER}-stable/Godot_v${GODOT_VER}-stable_linux.arm64.zip" -O godot.zip
  unzip -q -o godot.zip
  mv "Godot_v${GODOT_VER}-stable_linux.arm64" godot
  chmod +x godot
fi
TPL_DIR="$HOME/.local/share/godot/export_templates/${GODOT_VER}.stable"
if [ ! -f "$TPL_DIR/android_release.apk" ] && [ ! -f "$TPL_DIR/android_source.zip" ]; then
  wget -q "https://github.com/godotengine/godot/releases/download/${GODOT_VER}-stable/Godot_v${GODOT_VER}-stable_export_templates.tpz" -O templates.tpz
  mkdir -p "$TPL_DIR" tpz && unzip -q -o templates.tpz -d tpz
  cp -r tpz/templates/* "$TPL_DIR/"
fi

echo "== [4/6] 注入 Terrain3D / LimboAI 官方二进制（含 Android arm64 库） =="
[ -d terrain_x ] || { wget -q "https://github.com/TokisanGames/Terrain3D/releases/download/v1.1.0-stable/Terrain3D_v1.1.0-stable.zip" -O terrain.zip && mkdir terrain_x && unzip -q terrain.zip -d terrain_x; }
[ -d limbo_x ] || { wget -q "https://github.com/limbonaut/limboai/releases/download/v1.8.1/limboai+v1.8.1.gdextension-4.6.zip" -O limbo.zip && mkdir limbo_x && unzip -q limbo.zip -d limbo_x; }
cp -r terrain_x/addons/terrain_3d/. "$PROJ/addons/terrain_3d/"
cp -r limbo_x/addons/limboai/. "$PROJ/addons/limboai/"
# UnitCore 走 GDScript 降级：移除扩展声明，避免真机加载缺失的原生库报错
rm -f "$PROJ/unit_core.gdextension"

echo "== [5/6] Android SDK + 调试签名 =="
export ANDROID_HOME="$ROOT/android-sdk"
if [ ! -x "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" ]; then
  mkdir -p "$ANDROID_HOME/cmdline-tools"
  wget -q "https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip" -O cmdtools.zip
  unzip -q cmdtools.zip -d "$ANDROID_HOME/cmdline-tools"
  mv "$ANDROID_HOME/cmdline-tools/cmdline-tools" "$ANDROID_HOME/cmdline-tools/latest"
fi
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
yes | sdkmanager --licenses >/dev/null 2>&1 || true
sdkmanager "platforms;android-34" "build-tools;34.0.0" "platform-tools" >/dev/null
if [ ! -f /root/debug.keystore ]; then
  keytool -genkeypair -keystore /root/debug.keystore -storepass android -keypass android \
    -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
fi

echo "== [6/6] 导入并导出 APK =="
cd "$PROJ"
"$ROOT/godot" --headless --editor --import --path "$PROJ" --quit >/dev/null 2>&1 || true
# 写导出所需的编辑器设置（SDK 路径 + 调试 keystore）
python3 - <<'PY'
import glob, os, re
files = glob.glob(os.path.expanduser("~/.config/godot/editor_settings-*.tres"))
settings = {
    "export/android/android_sdk_path": "/root/swbuild/android-sdk",
    "export/android/debug_keystore": "/root/debug.keystore",
    "export/android/debug_keystore_user": "androiddebugkey",
    "export/android/debug_keystore_password": "android",
}
for f in files:
    s = open(f).read()
    for k, v in settings.items():
        line = '%s = "%s"' % (k, v)
        if re.search(r"^%s = .*$" % re.escape(k), s, re.M):
            s = re.sub(r"^%s = .*$" % re.escape(k), line, s, flags=re.M)
        else:
            s = s.replace("[resource]", "[resource]\n" + line, 1) if "[resource]" in s else s + "\n" + line + "\n"
    open(f, "w").write(s)
    print("editor settings updated:", f)
PY
mkdir -p build
"$ROOT/godot" --headless --export-release "Android" build/sandbox-war.apk --path "$PROJ"
# 兜底手动签名（preset 里 package/signed=false 时产物可能未签名）
BT="$ANDROID_HOME/build-tools/34.0.0"
if ! "$BT/apksigner" verify build/sandbox-war.apk >/dev/null 2>&1; then
  "$BT/zipalign" -f 4 build/sandbox-war.apk /tmp/aligned.apk
  "$BT/apksigner" sign --ks /root/debug.keystore --ks-pass pass:android \
    --key-pass pass:android --out /root/out/sandbox-war.apk /tmp/aligned.apk
else
  cp build/sandbox-war.apk /root/out/sandbox-war.apk
fi
"$BT/apksigner" verify /root/out/sandbox-war.apk
ls -la /root/out/
echo "DONE: /root/out/sandbox-war.apk"
