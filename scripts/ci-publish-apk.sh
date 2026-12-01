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
[ -f "$REL" ] || { echo "没有 release APK，跳过"; exit 0; }
BRANCH="apk-artifacts"
# 同一 commit 已发布过（快速通道先发、全量 CI 后到）就跳过，保证补丁链只有一个发布者顺序
if git clone -q --depth 1 --branch "$BRANCH" "https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" /tmp/already 2>/dev/null; then
  if grep -q "${GITHUB_SHA:0:7}" /tmp/already/README.md 2>/dev/null; then
    echo "commit ${GITHUB_SHA:0:7} 已发布过，跳过重复发布"
    exit 0
  fi
fi
[ -n "${GITHUB_TOKEN:-}" ] || { echo "缺少 GITHUB_TOKEN，跳过"; exit 0; }

TMP=$(mktemp -d)
REMOTE="https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"

[ -f "$DBG" ] && cp "$DBG" "$TMP/app-debug.apk" || true
cp "$REL" "$TMP/app-release.apk"
[ -f "$GITHUB_WORKSPACE/update-delta.apk" ] && cp "$GITHUB_WORKSPACE/update-delta.apk" "$TMP/update-delta.apk"
# 一键更新脚本（Termux）：用户下载到与 base.apk 同目录后，每次只需 bash update.sh
cp "$GITHUB_WORKSPACE/scripts/update-onekey.sh" "$TMP/update.sh" 2>/dev/null || true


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
# 增量补丁（bsdiff）：用户本地留着上一版 APK 时，只需下载这个小文件在手机上打补丁。
# 文件名带 .apk 后缀是用户定的分发约定（浏览器对 .apk 下载不限速），它不是真 APK，不要直接点安装。
if [ -f "$GITHUB_WORKSPACE/update-delta.apk" ]; then
  {
    echo ""
    echo "## 增量升级（本地有上一版 APK 时优先用这个，只下几百 KB）"
    echo ""
    echo "1. 不要删掉你上次下载的 app-release.apk（它就是打补丁的原料）"
    echo "2. 下载 [update-delta.apk](./update-delta.apk) 到同一个文件夹（这是补丁文件，不能直接安装）"
    echo "3. Termux 里执行（第一次先装 Python 版 bsdiff4，Termux 镜像里没有 bsdiff 包，已实测格式互通）："
    echo '   `pkg install -y python && pip install bsdiff4`'
    echo '   `python -c "import bsdiff4; bsdiff4.file_patch('"'"'app-release.apk'"'"','"'"'update-delta.apk'"'"','"'"'app-new.apk'"'"')"`'
    echo "4. 把 app-new.apk 改名覆盖 app-release.apk（保持补丁链），点开覆盖安装即可（同签名，不用卸载）"
    echo ""
    echo "补丁基于的旧版 SHA-256 / 目标新版 SHA-256 见构建日志；对不上版本打了也会失败，不会装坏现有游戏。"
  } >> "$TMP/README.md"
fi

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
