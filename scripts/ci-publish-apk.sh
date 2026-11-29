#!/usr/bin/env bash
# 把编好的 APK 推到独立分支 apk-artifacts，手机浏览器可直接下载安装：
#   https://github.com/<owner>/<repo>/raw/apk-artifacts/app-release.apk
#
# 每个 commit 覆盖式推送（orphan + force），分支里永远只有最新一次的产物。
set -uo pipefail

# G1a 分包后产物名带 ABI：分发用 arm64-v8a 的 release 包（改回通用名发布）
DBG=$(find app/build/outputs/apk/debug -name 'app-*-debug.apk' | head -1)
REL=$(find app/build/outputs/apk/release -name 'app-arm64-v8a-release.apk' | head -1)
[ -n "$DBG" ] || DBG=app/build/outputs/apk/debug/app-debug.apk
[ -n "$REL" ] || REL=app/build/outputs/apk/release/app-release.apk
[ -f "$DBG" ] && [ -f "$REL" ] || { echo "没有 APK，跳过"; exit 0; }
[ -n "${GITHUB_TOKEN:-}" ] || { echo "缺少 GITHUB_TOKEN，跳过"; exit 0; }

BRANCH="apk-artifacts"
TMP=$(mktemp -d)
REMOTE="https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"

cp "$DBG" "$TMP/app-debug.apk"
cp "$REL" "$TMP/app-release.apk"

cat > "$TMP/README.md" <<INFO
# OUTPOST 07 — 最新构建产物

由 GitHub Actions 自动推送，**每次构建覆盖**，不要在这个分支上做任何修改。

| 文件 | 说明 |
| --- | --- |
| [app-release.apk](./app-release.apk) | 正式签名，体积更小，推荐安装这个 |
| [app-debug.apk](./app-debug.apk) | debug 签名，可接 logcat |

- 构建：\`${GITHUB_SHA:0:7}\`（${GITHUB_REF_NAME:-?}）
- 时间：$(date -u +%FT%TZ)
- 运行：[GitHub Actions run ${GITHUB_RUN_ID:-?}](https://github.com/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID:-})

手机安装：点上面的 .apk 链接下载，允许"安装未知来源应用"后打开即可。
系统要求：Android 8.0 (API 26) 及以上，WebView 需支持 WebGL2。
INFO

(
  cd "$TMP" || exit 1
  git init -q
  git config user.name  "ci-artifact-bot"
  git config user.email "ci-artifact-bot@users.noreply.github.com"
  git checkout -q --orphan "$BRANCH" 2>/dev/null || true
  git add -A
  git -c commit.gpgsign=false commit -q -m "apk: ${GITHUB_SHA:0:7} $(date -u +%FT%TZ)" || exit 0
  git rev-parse HEAD > "$GITHUB_WORKSPACE/.pub-sha" 2>/dev/null || true
  git push -f "$REMOTE" "$BRANCH" && echo "APK 已发布到 $BRANCH 分支"
) || echo "APK 发布失败"
# 发布后校验：远端分支 sha 必须等于刚推送的 commit，否则视为失败（禁止假绿）。
# 已知硬限制：APK 单文件 >100MB 时 GitHub 会拒收推送（G0 后 APK 约 294MB，见 docs/G0-REPORT.md）。
EXPECTED=$(cat "$GITHUB_WORKSPACE/.pub-sha" 2>/dev/null || echo "")
ACTUAL=$(git ls-remote "https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" "$BRANCH" 2>/dev/null | cut -f1)
echo "publish check: expected=$EXPECTED actual=$ACTUAL"
if [ -z "$EXPECTED" ] || [ "$EXPECTED" != "$ACTUAL" ]; then
  echo "::error::APK 发布校验失败（远端未更新，常见原因：APK 超过 GitHub 100MB 单文件上限）"
  exit 1
fi
# 远程可读诊断：把发布后分支的真实 sha 写进 step summary（沙盒读不到 step 日志）
{
  echo "### Publish APK 诊断"
  echo "remote apk-artifacts sha after publish:"
  git ls-remote "https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" "$BRANCH" || true
  ls -la app/build/outputs/apk/debug/app-debug.apk app/build/outputs/apk/release/app-release.apk || true
} >> "${GITHUB_STEP_SUMMARY:-/dev/null}" 2>&1 || true

rm -rf "$TMP"
