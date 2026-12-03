# 用 GitLab CI 构建 Sandbox War（替代 GitHub Actions）

GitHub Actions 因账号计费上限（spending limit）暂停后，同一套构建已移植到仓库根目录
`.gitlab-ci.yml`，逻辑与 `.github/workflows/sandbox-war.yml` 等价，拆成 3 个 job
（unitcore / benchmark / android）以避开 GitLab 免费 runner 的单 job 时长上限。

## 你需要做的（约 5 分钟，一次性）

1. 注册/登录 https://gitlab.com （免费）。
2. 新建项目并导入本仓库，任选其一：
   - **GitHub 一键导入**：New project → Import project → GitHub，授权后选 `cn210/yx`；
   - **手动镜像推送**：在本地仓库执行
     ```bash
     git remote add gitlab https://gitlab.com/<你的用户名>/yx.git
     git push gitlab arena/ee845e7d-yx:main
     ```
3. 确认流水线已启用：项目 Settings → General → Visibility, project features → CI/CD 打开
   （新建项目默认打开）。
4. 打开项目 CI/CD → Pipelines，应能看到导入后自动触发的流水线；没有的话点
   **Run pipeline** 手动跑一次（选包含 `.gitlab-ci.yml` 的分支——若用手动镜像推到 main 即默认分支）。

## 产物在哪

流水线完成后在 CI/CD → Pipelines → 对应 run 的右侧下载 artifacts：
- `sandbox-war-apk-*`：**可侧载安装的 APK**（debug keystore 签名，非商店签名）；
- `sandbox-war-evidence-*`：`benchmark.txt`（100 人帧率）、`screenshot_battle.png`（战场截图）、
  `charge.mp4`（冲锋录屏，由真实截图帧合成）、各步日志、`sandbox-war.x86_64`（Linux 包）。

## 注意（诚实说明）
- 这份 GitLab 流水线**未经实跑验证**（开发沙盒连不上 gitlab.com，也没有你的账号）。
  它与已在 GitHub 上实证通过大半的版本逻辑等价，但首次运行可能有个别环境差异需要按
  日志微调；跑一次后把失败 job 的日志发我，我来改。
- GitLab 免费额度为每月 400 CI 分钟，本流水线一次约 40–60 分钟，够用但别频繁全量重跑。
- GitHub 侧的 workflow 保留不动，计费恢复后两边都能用。
