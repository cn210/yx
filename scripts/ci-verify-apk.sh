#!/usr/bin/env bash
# 检查产出的 APK：能打开、网页产物在包里、没有 androidx 代码。
set -uo pipefail

APK=app/build/outputs/apk/debug/app-debug.apk
fail() { echo "::error::$*"; { echo "### APK 检查失败"; echo "$*"; } >> "${GITHUB_STEP_SUMMARY:-/dev/null}"; exit 1; }

[ -f "$APK" ] || fail "找不到 $APK"
unzip -l "$APK" | grep -q "assets/www/index.html" || fail "APK 里没有 assets/www/index.html（装上去会黑屏）"
unzip -l "$APK" | grep -q "assets/www/assets/index-.*\.js" || fail "APK 里没有打包后的 JS"
if unzip -l "$APK" | grep -q "androidx/"; then
  fail "APK 里出现 androidx 代码，依赖被重新引入了（见 docs/ANDROID.md §7）"
fi

mkdir -p .ci-logs
unzip -l "$APK" > .ci-logs/apk-contents.txt
{
  echo "### APK 检查通过"
  echo ""
  echo "| 项 | 值 |"
  echo "| --- | --- |"
  echo "| 文件 | \`$APK\` |"
  echo "| 大小 | $(du -h "$APK" | cut -f1) |"
  echo "| 条目数 | $(unzip -l "$APK" | tail -1 | awk '{print $2}') |"
  echo "| www 文件数 | $(unzip -l "$APK" | grep -c 'assets/www/' ) |"
} >> "${GITHUB_STEP_SUMMARY:-/dev/null}"
echo "APK 检查通过。"
