#!/data/data/com.termux/files/usr/bin/bash
# OUTPOST 07 一键增量更新（Termux）
# 用法：把 update-delta.apk 下载到本脚本所在文件夹，执行 bash update.sh
# 做的事：补齐 Python/bsdiff4 环境 → 给 base.apk 打补丁 → 新包存回 base.apk（保持补丁链）
#         → 删除补丁文件 → 调起系统安装器。全程成功才往下走，失败会停在出错那一步。
set -e
cd "$(dirname "$0")"
echo "== OUTPOST 07 一键更新 =="
echo "目录: $(pwd)"

if [ ! -f base.apk ]; then
  echo "!! 找不到 base.apk（原料包）。请先把全量 app-release.apk 下载到本文件夹并改名为 base.apk"
  exit 1
fi
if [ ! -f update-delta.apk ]; then
  echo "!! 找不到 update-delta.apk（补丁）。请先把补丁下载到本文件夹"
  exit 1
fi

# 环境（已装好就秒过）
command -v python > /dev/null 2>&1 || { echo "安装 Python..."; pkg install -y python; }
python -c "import bsdiff4" > /dev/null 2>&1 || { echo "安装 bsdiff4..."; pip install bsdiff4; }

echo "打补丁中（73MB 左右的包需要几十秒）..."
python -c "import bsdiff4; bsdiff4.file_patch('base.apk','new.apk','update-delta.apk')"

if [ ! -s new.apk ]; then
  echo "!! 补丁失败：没有生成新包。base.apk 和补丁都原样保留，把上面的报错发给开发者"
  exit 1
fi
ls -la new.apk

# 新包存回原料名（下次补丁接着打），删补丁，调安装
mv -f new.apk base.apk
rm -f update-delta.apk
echo "更新完成，调起安装器..."
termux-open base.apk
