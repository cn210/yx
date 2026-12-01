#!/data/data/com.termux/files/usr/bin/bash
# OUTPOST 07 一键增量更新 v6（Termux）
# 用法：把补丁下载到本脚本所在文件夹，执行 bash update.sh，其余全自动。
# v2 改进（真机反馈）：
#   ① 打完补丁先验包（ZIP 完整性+CRC+关键文件），验过才覆盖 base.apk，坏包不毁原料
#   ② 兼容浏览器自动改名：base(1).apk / update-delta(1).apk 这类都认
#   ③ 文件夹有多个补丁时弹编号菜单：输数字打单个，输 A 按时间顺序全部依次打
set -u
cd "$(dirname "$0")"
echo "== OUTPOST 07 一键更新 v6 =="
echo "目录: $(pwd)"

fail() { echo "!! $1"; echo "（base.apk 未被覆盖，现有游戏不受影响）"; exit 1; }

# 失败/中途退出时清掉打补丁的中间产物 new*.apk，别在文件夹里留几十 MB 垃圾
# （成功路径在收尾已把成果 mv 成 base.apk，不受影响）
trap 'rm -f new*.apk' EXIT

# ---------- 原料：优先 base.apk，兼容 base(1).apk 等浏览器改名 ----------
# v5（用户定稿语义）：base.bin 不是原包备份，它存的是【已打好补丁的最新包】，
# 只是改个非 .apk 后缀，躲开部分手机系统"安装后自动清理安装包"对 .apk 的清理。
# 它只在打补丁成功收尾时写入（见文末）。每次启动以它为准绳自动归位原料，用户永不手动改名：
#   - base.apk 不在了（被系统清掉）→ 自动把 base.bin 转回 base.apk 当原料；
#   - base.apk 和 base.bin 都在、但 base.bin 更新（上次补丁的成果）→ 用 base.bin 覆盖 base.apk。
if [ -f base.bin ] && [ ! -f base.apk ]; then
  echo "base.apk 不在了（多半被系统安装后自动清理），把 base.bin（最新已打补丁的包）转回 base.apk..."
  cp base.bin base.apk
elif [ -f base.bin ] && [ -f base.apk ] && [ base.bin -nt base.apk ]; then
  echo "base.bin 比 base.apk 新（是上次打好补丁的最新包），转回 base.apk 当原料..."
  cp -f base.bin base.apk
fi
BASE=""
for f in base.apk "base(1).apk" "base (1).apk" base*.apk; do
  [ -f "$f" ] && { BASE="$f"; break; }
done
[ -n "$BASE" ] || fail "找不到 base.apk（原料包）。先把全量 app-release.apk 下载到本文件夹改名为 base.apk"
echo "原料: $BASE"

# ---------- 补丁候选：update-delta*.apk / *delta*.apk（兼容 (1) 改名），按时间升序 ----------
PATCHES=()
while IFS= read -r f; do PATCHES+=("$f"); done < <(
  for f in update-delta*.apk *delta*.apk; do [ -f "$f" ] && echo "$f"; done | sort -u
)
# 【v6 修复·空格文件名】旧写法 PATCHES=($(ls -tr ...)) 未加引号的命令替换会做 word splitting：
# 补丁名带空格（浏览器存的 "update-delta (1).apk" 正好被 glob 匹配到）会被拆成两个元素，
# 后面打补丁直接找不到文件。改成 mtime 打头 + tab 分隔 + cut -f2-，全程不拆词；
# mtime 相同时退回文件名次序保证确定性（浏览器批量下载几个补丁可能同一秒落地）。
if [ "${#PATCHES[@]}" -gt 1 ]; then
  mapfile -t PATCHES < <(
    for f in "${PATCHES[@]}"; do
      printf '%s\t%s\n' "$(stat -c %Y "$f" 2>/dev/null || echo 0)" "$f"
    done | sort -t "$(printf '\t')" -s -k1,1n -k2,2 | cut -f2-
  )
fi
[ "${#PATCHES[@]}" -gt 0 ] || fail "找不到补丁文件（应叫 update-delta.apk，浏览器改成 update-delta(1).apk 也行）。先把补丁下载到本文件夹"

SELECTED=()
if [ "${#PATCHES[@]}" -eq 1 ]; then
  SELECTED=("${PATCHES[0]}")
else
  echo ""
  echo "检测到 ${#PATCHES[@]} 个补丁文件："
  i=1
  for f in "${PATCHES[@]}"; do
    echo "  $i) $f  ($(stat -c%s "$f" 2>/dev/null || echo '?') 字节)"
    i=$((i + 1))
  done
  echo "  A) 全部依次执行（按时间从旧到新，补丁链连打选这个）"
  printf "输入数字或 A: "
  if ! read -r CHOICE < /dev/tty; then
    fail "无法读取输入（当前不是交互式终端）。请直接在 Termux 里运行本脚本，不要用管道/重定向方式调用"
  fi
  if [ "$CHOICE" = "A" ] || [ "$CHOICE" = "a" ]; then
    SELECTED=("${PATCHES[@]}")
  elif [[ "$CHOICE" =~ ^[0-9]+$ ]] && [ "$CHOICE" -ge 1 ] && [ "$CHOICE" -le "${#PATCHES[@]}" ]; then
    SELECTED=("${PATCHES[$((CHOICE - 1))]}")
  else
    fail "输入无效，已退出（什么都没改）"
  fi
fi

# ---------- v3：已打过的补丁不再重复打（按补丁文件 SHA-256 记账） ----------
# 背景：补丁打成功后会被删，但用户可能从浏览器重下同一补丁（update-delta(4).apk 之类）
# 再跑一遍——此时 base.apk 已经是新版，拿旧补丁对新版施工必然生成坏包。
# 记账文件 .applied-patches 存已用补丁的哈希，重跑时直接告知"已是最新"，不误报坏包。
APPLIED_LOG=".applied-patches"
patch_sha() { python -c "import hashlib,sys; print(hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest())" "$1" 2>/dev/null; }
if [ -f "$APPLIED_LOG" ]; then
  KEPT=()
  for f in "${SELECTED[@]}"; do
    S="$(patch_sha "$f")"
    if [ -n "$S" ] && grep -qx "$S" "$APPLIED_LOG" 2>/dev/null; then
      echo "跳过已打过的补丁: $f"
      rm -f "$f"
    else
      KEPT+=("$f")
    fi
  done
  SELECTED=("${KEPT[@]}")
  if [ "${#SELECTED[@]}" -eq 0 ]; then
    echo ""
    echo "这个补丁之前已经打过了，base.apk 已是最新版，不用重复打。直接打开游戏玩就行。"
    # 已是最新版时也确保 base.bin 同步为这份最新包（防 base.apk 日后被系统清理后无原料）
    [ -f base.apk ] && cp -pf base.apk base.bin
    ls -la base.apk
    exit 0
  fi
fi

# ---------- 环境（已装好就秒过） ----------
command -v python > /dev/null 2>&1 || { echo "安装 Python..."; pkg install -y python || fail "Python 安装失败"; }
python -c "import bsdiff4" > /dev/null 2>&1 || { echo "安装 bsdiff4..."; python -m pip install bsdiff4 || fail "bsdiff4 安装失败"; }

# ---------- 验包函数：ZIP 结构+CRC+关键文件，防打错原料生成坏包 ----------
verify_apk() {
  python - "$1" <<'PYEOF'
import sys, zipfile
try:
    z = zipfile.ZipFile(sys.argv[1])
    bad = z.testzip()
    names = z.namelist()
    ok = bad is None and 'AndroidManifest.xml' in names and any(n.startswith('classes') and n.endswith('.dex') for n in names) and 'resources.arsc' in names
    print("验包通过" if ok else f"验包失败 bad={bad}")
    sys.exit(0 if ok else 1)
except Exception as e:
    print(f"验包失败 {e}")
    sys.exit(1)
PYEOF
}

# ---------- 依次打补丁：每步验包，全部成功才动 base ----------
WORK="$BASE"
STEP=0
for PATCH in "${SELECTED[@]}"; do
  STEP=$((STEP + 1))
  OUT="new$STEP.apk"
  echo ""
  echo "[$STEP/${#SELECTED[@]}] 打补丁: $PATCH"
  python -c "import bsdiff4; bsdiff4.file_patch('$WORK','$OUT','$PATCH')" || fail "打补丁失败在 $PATCH（多半是原料版本不对口）"
  ls -la "$OUT"
  verify_apk "$OUT" || { rm -f "$OUT"; fail "生成的包不完整（原料版本不对口，或这个补丁已经打过、base.apk 已经更新）。先确认游戏能不能正常打开最新版；确实不行再重下全量 app-release.apk 改名为 base.apk 后重试"; }
  # 中间产物清理（除最后一步外）
  [ "$WORK" != "$BASE" ] && rm -f "$WORK"
  WORK="$OUT"
done

# ---------- 收尾：存回 base.apk，删已用补丁，调安装 ----------
mv -f "$WORK" base.apk
# 原料若是浏览器改名文件（base(1).apk 之类），成果已存为 base.apk，把旧原料清掉防留几百 MB 僵尸包
[ "$BASE" != "base.apk" ] && [ "$BASE" != "base.bin" ] && rm -f "$BASE"
for PATCH in "${SELECTED[@]}"; do
  S="$(patch_sha "$PATCH")"
  [ -n "$S" ] && echo "$S" >> "$APPLIED_LOG"
  rm -f "$PATCH"
done
# 把刚打好补丁的最新包同步存一份 base.bin（内容与 base.apk 完全相同，只改后缀防系统清理）。
# 下次 base.apk 若被清掉，脚本开头会自动把 base.bin 转回 base.apk 接着打新补丁，不用用户改名。
cp -pf base.apk base.bin
echo ""
echo "更新完成: base.apk 已是最新版，补丁已清理。调起安装器..."
echo "（说明：base.apk 本身已被替换成最新版，文件名不变；同一份最新包另存为 base.bin，"
echo " 就算 base.apk 被系统当安装包清掉，下次运行脚本会自己把 base.bin 转回来，不用你改名）"
ls -la base.apk base.bin
termux-open base.apk
