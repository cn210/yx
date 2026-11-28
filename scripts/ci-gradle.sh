#!/usr/bin/env bash
# 跑一个 Gradle 任务，失败时把日志末尾写进 GITHUB_STEP_SUMMARY。
#
# 原因：沙盒侧无法下载 Actions 的运行日志（走 *.blob.core.windows.net，被网络白名单挡），
# 但 api.github.com 的 check-runs 能读到 job summary，所以把关键日志塞进 summary。
set -uo pipefail

TASK="${1:?usage: ci-gradle.sh <gradle-task>}"
mkdir -p .ci-logs
LOG=".ci-logs/${TASK}.log"

echo "::group::./gradlew ${TASK}"
./gradlew --no-daemon --stacktrace --console=plain "${TASK}" 2>&1 | tee "$LOG"
STATUS="${PIPESTATUS[0]}"
echo "::endgroup::"

{
  echo "### ${TASK} → exit ${STATUS}"
  if [ "$STATUS" -ne 0 ]; then
    echo ""
    echo "<details><summary>日志末尾 150 行（失败）</summary>"
    echo ""
    echo '```'
    tail -n 150 "$LOG"
    echo '```'
    echo "</details>"
  fi
} >> "${GITHUB_STEP_SUMMARY:-/dev/null}"

if [ "$STATUS" -ne 0 ]; then
  # 让失败原因直接出现在 PR / commit 的注解里
  tail -n 20 "$LOG" | sed 's/^/ /' | while IFS= read -r line; do
    echo "::error::${line}"
  done
fi

exit "$STATUS"
