# 提示词：在 GitHub Actions 里生成 Unity 手动激活文件（.alf）

> 用法：把下面代码块整段复制，发给任何 AI agent（要求它有仓库读写 + 能推送触发 CI）。
> ⚠️ **先读限制**：`.alf` → `license.unity3d.com/manual` 的离线激活**只对 Unity Enterprise / Industry（企业/行业版）开放**，
> 免费 **Personal 版无权离线激活**（会提示"您无权离线激活许可证"）。Personal 想要 CI 许可证，
> 只能在电脑上用 Unity Hub 登录激活后，把本机许可证文件（Windows: `C:\ProgramData\Unity\Unity_lic.ulf`；
> Linux: `~/.local/share/unity3d/Unity/Unity_lic.ulf`）的内容存入仓库 Secret `UNITY_LICENSE`。
> 所以：**企业版/行业版序列号用户**才走下面这套；Personal 用户直接看上一句，别生成 .alf。

---

```
任务：在 GitHub Actions 中生成 Unity 2022.3.48f1 的手动激活文件（.alf），并把它带出到我能下载的地方。

## 背景与已验证的事实（不要重复试错，直接照做）
1. 不要用 game-ci 的任何激活 action：`game-ci/unity-activation-file-requester` 仓库已删除，
   `game-ci/unity-request-activation-file` 已被官方弃用（运行会直接报 deprecation 错误）。
   唯一可靠的方法是直接用 `unityci/editor` Docker 镜像里的编辑器生成。
2. 镜像用 base 版即可，不要用 android 版：`unityci/editor:ubuntu-2022.3.48f1-base-3.2.1`。
   android 版体积太大，会把 GitHub runner 的磁盘撑爆（报 No space left on device）。
3. Unity 编辑器进程在无头容器里**可能挂死且不退出**：`timeout 600 docker run ...` 杀不掉它
   （timeout 只杀 docker 客户端）。必须用**命名容器 + EXIT trap 强杀**，见下面命令。
4. 生成命令必须带 xvfb 的 server-args，且在容器内用 bash -c 包一层并回显 EXIT 码，
   否则失败时看不到任何输出。
5. workflow 必须声明 `permissions: contents: write`，否则后续把产物推到分支时会被 git 拒，
   而且失败容易被 `|| true` 吞掉，看起来"成功"实则什么都没带出来。
6. 产物不能只靠 actions/upload-artifact：如果沙盒/代理读不到 Actions 日志与产物
   （blob.core.windows.net 不可达），必须把 .alf 和编辑器日志**通过 git 推到一个日志分支**带出。
7. 每一步都要做磁盘清理，runner 默认可用空间不够装 Unity 镜像。

## 要你做的事
写一个 GitHub Actions workflow 文件 `.github/workflows/unity-activate.yml`，要求：

- 触发：workflow_dispatch + push（paths 只含该 workflow 自身，方便在非默认分支上也能触发；
  注意非默认分支上 workflow_dispatch 不可用，所以必须带 push 触发）
- `permissions: contents: write`
- job 级 `timeout-minutes: 25`
- 步骤顺序固定为：
  1. actions/checkout（后面的发布脚本在仓库里，必须先 checkout）
  2. 清磁盘：`sudo rm -rf /usr/share/dotnet /usr/local/lib/android /opt/ghc /opt/hostedtoolcache/CodeQL`
  3. 单独一步拉镜像（进度可见，与生成分开，出问题能定位）：
     `timeout 900 docker pull unityci/editor:ubuntu-2022.3.48f1-base-3.2.1`
  4. 生成 .alf（核心命令，逐字照抄结构）：
     ```bash
     mkdir -p .ci-logs
     cleanup() { docker rm -f alfgen >/dev/null 2>&1 || true; }
     trap cleanup EXIT
     timeout --signal=KILL 420 docker run --name alfgen -v "$PWD:/work" -w /work \
       unityci/editor:ubuntu-2022.3.48f1-base-3.2.1 \
       bash -c "which unity-editor; xvfb-run --auto-servernum --server-args='-screen 0 640x480x24' unity-editor -batchmode -nographics -quit -createManualActivationFile -logFile /work/unity-alf.log; echo EXIT=\$?; ls -la /work" \
       > .ci-logs/generate-output.txt 2>&1 || true
     cp *.alf .ci-logs/ 2>/dev/null || true
     cp unity-alf.log .ci-logs/ 2>/dev/null || true
     ```
     要点：容器命名 alfgen；trap 保证超时/失败都强删容器；全部输出重定向到宿主机
     `.ci-logs/generate-output.txt`（不要只依赖容器内日志或 Actions 日志）。
  5. 把 `.ci-logs/` 推到独立分支（如 ci-logs）带出产物：参考做法是临时目录 git init →
     fetch 该分支 → 只覆盖本 job 的子目录 → commit → push（带 3 次 rebase 重试）。
     同时保留 actions/upload-artifact 作为双保险（path: *.alf + unity-alf.log，if: always()）。
- 跑完后**验证产物真的存在**（.alf 约几百字节的 XML，含 MachineBindings / UnityVersion 2022.3.48），
  不要只看 job 绿勾就宣布成功——upload-artifact 在没文件时默认只 warning 不报错。

## 成功后告诉用户的话（照这个交代，不要让用户装 Unity）
- .alf 的下载链接（日志分支 raw 链接，如
  https://github.com/<owner>/<repo>/raw/ci-logs/activation/Unity_v2022.3.48f1.alf）
- 下一步（仅限企业/行业版）：手机/电脑浏览器打开 https://license.unity3d.com/manual 上传 .alf →
  下载 .ulf → 把 .ulf 全文存入仓库 Secret `UNITY_LICENSE`（提醒：许可证不要发到聊天里）
- 如果用户是 Personal 版：直接说明离线激活无权限，改走 Unity Hub 本机激活路线（见文件头），不要继续生成 .alf。

## 禁止事项
- 禁止让用户提供 Unity 账号密码、让用户把许可证内容贴到聊天里
- 禁止用任何已弃用的 game-ci 激活 action
- 禁止只报"workflow 成功"而不核对 .alf 文件本体存在
- 禁止在没有 `permissions: contents: write` 的情况下调试"为什么推不上分支"
```
