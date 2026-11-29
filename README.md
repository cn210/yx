# OUTPOST 07 — G0 合体包（分卷下载）

APK 太大（约 280 MB，超过 GitHub 单文件 100MB 上限），所以切成了分卷。
**必须把全部分卷都下载下来，合包后才能安装。**少一个都会安装失败。

## 第一步：下载全部分卷
把本页面里所有 `Outpost07-g0.apk.part*` 文件逐个下载到手机的同一个文件夹（建议都存到「下载/Download」）。

## 第二步：合包（Termux，一条命令）
1. 打开 Termux（没有的话从 F-Droid 或 GitHub 的 Termux Releases 装一个，免费、无需 root）
2. 逐行输入（第一次会弹存储授权，点允许）：
```
termux-setup-storage
cd /sdcard/Download
cat Outpost07-g0.apk.part* > Outpost07-g0.apk
```
3. 合完检查大小：`ls -la Outpost07-g0.apk` 应为 293709907 字节左右。

## 第三步：安装
用文件管理器点开合好的 `Outpost07-g0.apk` 安装（与你现在的版本同签名，可直接覆盖安装，不用卸载）。

## 校验（可选）
原包 SHA-256：`ac5350141fdca7ac67cb1afc50546c6871db8410203e848cd9fefe92f6edb228`
Termux 里执行 `sha256sum Outpost07-g0.apk` 应与上面一致，不一致说明有分卷没下全/下坏了，重新下缺的那个。

- 构建：d1d8954c478ac5f7797414eccc411a63003eb7be / run 46247604286 / 2026-11-29T09:35:01Z
