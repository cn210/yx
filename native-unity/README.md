# OUTPOST 07 — Unity 原生版（迁移主线）

路线（已定）：**Unity 2022.3 LTS + URP + IL2CPP，CI 全自动打包；Web 版冻结为原型，不再加功能。**

## 你（用户）只需要做一件事：给 CI 一张许可证
1. GitHub 仓库 → Actions → **Unity License Activation** → Run workflow
2. 下载产物 `Unity_v2022.3.48f1.alf`，打开 https://license.unity3d.com/manual 上传它（用你的 Unity 账号登录，免费 Personal 即可）
3. 下载得到的 `.ulf` 文件，用记事本打开，**全选复制**，粘贴到仓库
   Settings → Secrets and variables → Actions → New secret，名字 `UNITY_LICENSE`
4. 回到 Actions 手动跑 **Unity Android Build (pilot)**，或等下一次 native-unity 提交自动触发

> 许可证文件不是账号密码，但也不要发给任何人（包括我），只放 Secret。
> 没有这一步，任何人（包括我）都无法在 CI 里合法运行 Unity 编辑器——这是 Unity 的授权机制，不是技术问题。

## 我（agent）负责的
- 全部 C# 代码、Editor 场景生成脚本（场景代码生成，不靠人拖编辑器）
- CI 打包、产物校验、（后续）模拟器冒烟，延续 Web 时代的验证标准
- `public/assets` 的 GLB/HDRI/贴图/音效按阶段导入（Godot/three 的素材格式 Unity 直接吃 GLB 需 glTFast 包，正式阶段接入）

## 迁移阶段
- **阶段 0（当前）**：骨架 + 代码生成纵切片场景 + CI 打包打通
- 阶段 1：URP 光照/HDRI 天空/阴影/后处理 Volume 对齐 Web 版视觉
- 阶段 2：GLB 武器（双层相机→URP Camera Stack）+ 敌人骨骼动画
- 阶段 3：射击/对象池/三层反馈（复用 Web 阶段三设计与数值）
- 阶段 4：敌人 AI 状态机（Unity NavMesh 替代手写寻路）
- 阶段 5/6：触屏 UI、音效空间化、真机 Profiler 优化

## 与 Web 版的关系
- 包名沿用 `com.cn210.outpost07`（与 Web 版同签名升级还是新包名，阶段 0 完成后定）
- Web 版 APK 仍可下载游玩，直到 Unity 版纵切片在真机上全面超过它再下线
