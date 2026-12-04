#!/usr/bin/env bash
# 无头冒烟测试：用任意 Godot 4.7 模板/编辑器二进制跑一遍游戏逻辑（12 秒基准后自动退出）
# 用法： ./tools/run_headless_test.sh /path/to/Godot_binary [--with-extensions]
# 校验：benchmark.txt 生成、无 SCRIPT ERROR、LimboAI/UnitCore 后端字段。将结果打到终端。
set -uo pipefail
BIN="${1:?用法: run_headless_test.sh <Godot二进制路径>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LOG=/tmp/sandbox-war-headless.log
rm -f ~/.local/share/godot/app_userdata/"Sandbox War"/benchmark.txt
timeout 240 "$BIN" --headless --path "$ROOT" -- --benchmark > "$LOG" 2>&1
echo "--- 关键输出 ---"
grep -E "\[BENCH\]|\[LimboAI\]|benchmark|SCRIPT ERROR|ERROR" "$LOG" | head -40 || true
B=~/.local/share/godot/app_userdata/"Sandbox War"/benchmark.txt
if [ -f "$B" ]; then
  echo "--- benchmark.txt ---"
  cat "$B"
else
  echo "!! benchmark.txt 未生成，完整日志: $LOG"
  exit 1
fi
if grep -q "SCRIPT ERROR" "$LOG"; then
  echo "!! 存在脚本错误（见日志）"
  exit 2
fi
echo "HEADLESS TEST PASSED"
