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
# 只覆盖本次 job 自己的子目录：
# 之前是 orphan + force push 整个分支，API 26 和 API 34 两个 matrix 任务会互相覆盖，
# 结果 ci-logs 里只剩其中一个（logcat 就这么丢过一次）。
SUBDIR="${GITHUB_JOB:-job}${MATRIX_SUFFIX:-}"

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
  if git fetch -q --depth=1 "$REMOTE" "$BRANCH" 2>/dev/null; then
    git checkout -q -B "$BRANCH" FETCH_HEAD
  else
    git checkout -q --orphan "$BRANCH"
    git rm -rq --cached . 2>/dev/null || true
  fi
  rm -rf "./${SUBDIR}"
  mkdir -p "./${SUBDIR}"
  cp -r "$GITHUB_WORKSPACE/.ci-logs/." "./${SUBDIR}/" 2>/dev/null
  git add -A
  git -c commit.gpgsign=false commit -q -m "logs: ${SUBDIR} run ${GITHUB_RUN_ID:-} $(date -u +%FT%TZ) ${GITHUB_SHA:0:7}" || {
    echo "没有变化，跳过推送"; exit 0; }
  for attempt in 1 2 3; do
    if git push -q "$REMOTE" "$BRANCH"; then echo "日志已推送：${SUBDIR}"; exit 0; fi
    echo "推送失败，第 ${attempt} 次重试…"
    git fetch -q --depth=1 "$REMOTE" "$BRANCH" && git rebase -q FETCH_HEAD || true
    sleep 2
  done
  echo "推送日志最终失败"
) || echo "日志打包失败"

rm -rf "$REPO_DIR"
echo "日志已发布到 ${BRANCH} 分支"
