#!/usr/bin/env bash
# 把大 APK 切成分卷推到独立分支（每个分卷 <100MB，绕开 GitHub 单文件上限）。
# 用法: ci-publish-apk-parts.sh <apk路径> <分支名> <显示名>
# 手机端合包: 下载全部分卷到同一目录，用 Termux 执行 cat <显示名>.apk.part* > <显示名>.apk 后安装。
set -uo pipefail
APK="${1:?apk path}"
BRANCH="${2:?branch}"
NAME="${3:?display name}"
[ -f "$APK" ] || { echo "没有 APK: $APK"; exit 1; }
[ -n "${GITHUB_TOKEN:-}" ] || { echo "缺少 GITHUB_TOKEN"; exit 1; }

TMP=$(mktemp -d)
cp "$APK" "$TMP/${NAME}.apk"
cd "$TMP"
SIZE=$(stat -c%s "${NAME}.apk")
SHA=$(sha256sum "${NAME}.apk" | cut -d' ' -f1)
echo "splitting ${NAME}.apk ($SIZE bytes, sha256=$SHA) into 45MB parts"
split -b 45M -d -a 3 "${NAME}.apk" "${NAME}.apk.part"
rm -f "${NAME}.apk"
ls -la

cat > README.md <<INFO
# OUTPOST 07 — G0 合体包（分卷下载）

APK 太大（约 $(python3 -c "print(f'{$SIZE/1048576:.0f}')") MB，超过 GitHub 单文件 100MB 上限），所以切成了分卷。
**必须把全部分卷都下载下来，合包后才能安装。**少一个都会安装失败。

## 第一步：下载全部分卷
把本页面里所有 \`${NAME}.apk.part*\` 文件逐个下载到手机的同一个文件夹（建议都存到「下载/Download」）。

## 第二步：合包（Termux，一条命令）
1. 打开 Termux（没有的话从 F-Droid 或 GitHub 的 Termux Releases 装一个，免费、无需 root）
2. 逐行输入（第一次会弹存储授权，点允许）：
\`\`\`
termux-setup-storage
cd /sdcard/Download
cat ${NAME}.apk.part* > ${NAME}.apk
\`\`\`
3. 合完检查大小：\`ls -la ${NAME}.apk\` 应为 ${SIZE} 字节左右。

## 第三步：安装
用文件管理器点开合好的 \`${NAME}.apk\` 安装（与你现在的版本同签名，可直接覆盖安装，不用卸载）。

## 校验（可选）
原包 SHA-256：\`${SHA}\`
Termux 里执行 \`sha256sum ${NAME}.apk\` 应与上面一致，不一致说明有分卷没下全/下坏了，重新下缺的那个。

- 构建：${GITHUB_SHA:-?} / run ${GITHUB_RUN_ID:-?} / $(date -u +%FT%TZ)
INFO

git init -q
git config user.name "ci-artifact-bot"
git config user.email "ci-artifact-bot@users.noreply.github.com"
git checkout -q --orphan "$BRANCH" 2>/dev/null || true
git add -A
git -c commit.gpgsign=false commit -q -m "apk parts: ${NAME} ${GITHUB_SHA:0:7} $(date -u +%FT%TZ)"
REMOTE="https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
git push -f "$REMOTE" "$BRANCH"
ACTUAL=$(git ls-remote "$REMOTE" "$BRANCH" | cut -f1)
EXPECTED=$(git rev-parse HEAD)
echo "parts publish check: expected=$EXPECTED actual=$ACTUAL"
[ "$EXPECTED" = "$ACTUAL" ] || { echo "::error::分卷发布校验失败"; exit 1; }
echo "分卷已发布到 $BRANCH"
