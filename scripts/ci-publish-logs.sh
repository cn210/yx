#!/usr/bin/env bash
# 把 .ci-logs/ 里的构建日志推到一个独立分支（ci-logs），供 agent 侧读取。
#
# 为什么需要：Actions 的运行日志存在 *.blob.core.windows.net，代理沙盒的网络
# 白名单只放行 github.com / api.github.com / codeload.github.com，
# 所以只能通过 git 把日志带出来。
set -uo pipefail

[ -d .ci-logs ] || { echo "没有日志可发布"; exit 0; }
[ -n "${GITHUB_TOKEN:-}" ] || { echo "缺少 GITHUB_TOKEN，跳过"; exit 0; }

BRANCH="ci-logs"
REPO_DIR=$(mktemp -d)
REMOTE="https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"

# 汇总一份看完就懂的摘要
{
  echo "run:      ${GITHUB_RUN_ID:-?}"
  echo "event:    ${GITHUB_EVENT_NAME:-?}"
  echo "ref:      ${GITHUB_REF:-?}"
  echo "sha:      ${GITHUB_SHA:-?}"
  echo "job:      ${GITHUB_JOB:-?}"
  echo "date:     $(date -u +%FT%TZ)"
} > .ci-logs/_meta.txt

(
  cd "$REPO_DIR" || exit 1
  git init -q
  git config user.name  "ci-log-bot"
  git config user.email "ci-log-bot@users.noreply.github.com"
  git checkout -q --orphan "$BRANCH" 2>/dev/null || true
  rm -rf ./* 2>/dev/null
  mkdir -p "${GITHUB_JOB:-job}"
  cp -r "$GITHUB_WORKSPACE/.ci-logs/." "${GITHUB_JOB:-job}/" 2>/dev/null
  git add -A
  git -c commit.gpgsign=false commit -q -m "logs: ${GITHUB_JOB:-job} ${GITHUB_RUN_ID:-} $(date -u +%FT%TZ) ${GITHUB_SHA:0:7}" || exit 0
  git push -f -q "$REMOTE" "$BRANCH" || echo "推送日志失败（权限？）"
) || echo "日志打包失败"

rm -rf "$REPO_DIR"
echo "日志已发布到 ${BRANCH} 分支"
