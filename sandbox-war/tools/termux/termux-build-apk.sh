#!/data/data/com.termux/files/usr/bin/bash
# Sandbox War — Termux 一键出 APK（在 Termux 里跑这一条即可）
#
#   pkg install -y git
#   git clone -b arena/ee845e7d-yx https://github.com/cn210/yx.git
#   bash yx/sandbox-war/tools/termux/termux-build-apk.sh
#
# 它会：装 proot Ubuntu → 把内层脚本拷进去无头导出 → APK 复制到内部存储 Download 目录。
# 全程约下载 1.5~2GB（Ubuntu/Godot/模板/安卓 SDK），第一次可能要 20~60 分钟，看网速与机型。
# 中途断了重跑同一命令即可，已下载的部分会跳过。
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"

echo "== Termux 依赖 =="
pkg install -y proot-distro git

echo "== 准备共享存储（APK 最后落到 Download） =="
termux-setup-storage || true
mkdir -p "$HOME/storage/shared/Download" 2>/dev/null || true

echo "== 准备 Ubuntu =="
if ! proot-distro list | grep -q "ubuntu.*installed"; then
  proot-distro install ubuntu
fi
UBUNTU_FS="$PREFIX/var/lib/proot-distro/installed-rootfs/ubuntu"
cp "$HERE/ubuntu-build-inner.sh" "$UBUNTU_FS/root/inner.sh"

echo "== 在 Ubuntu 里构建（时间最长的一步） =="
proot-distro login ubuntu -- bash /root/inner.sh

echo "== 拷出 APK =="
OUT="$UBUNTU_FS/root/out/sandbox-war.apk"
DEST="$HOME/storage/shared/Download/SandboxWar.apk"
cp "$OUT" "$DEST"
ls -la "$DEST"
echo ""
echo "完成！APK 在：内部存储/Download/SandboxWar.apk"
echo "直接点开安装（需允许浏览器/文件管理器安装未知应用）。如提示签名冲突，先卸载旧版本再装。"
