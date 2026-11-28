# 素材清单（阶段 1 已就位 + 后续阶段备用）

所有资源均为 **CC0 / 可商用**，且已下载到 `public/assets/` 内随仓库分发，运行时**不依赖外网**。

## 1. HDRI 环境贴图

| 文件 | 用途 | 原始尺寸 | 来源 |
| --- | --- | --- | --- |
| `assets/hdri/puresky_evening_srgb.hdr` | 天空背景 + IBL 环境光（黄昏/蓝调时段） | 2048×1024, RGBE | Poly Haven — `kloppenheim_06_puresky` (CC0) |

处理方式：原图为 2K RGBE（6.7 MB），用 ImageMagick 重采样到 2048×1024 并保留 32-bit 浮点
（`-colorspace RGB`），体积 3.6 MB，肉眼无损、RGBELoader 直接可读。

> 备选（已试拍对比后淘汰）：`urban_street_01`（正午过亮）、`san_giuseppe_bridge`（夕阳烘焙导致
> 地面纹理过曝）、`752-hdri-skies-com`（夜空但地平线偏低）。黄昏 puresky 的明暗节奏最适合
> 展示 PBR + 阴影 + Bloom。

## 2. PBR 材质贴图（ambientCG, CC0）

每个材质三张图：`color.jpg`(sRGB) / `normal.jpg`(OpenGL 版法线) / `roughness.jpg`(灰度)，
统一缩放到 **1024×1024**、JPEG 质量 85-90。

| 目录 | 原素材 | 用在哪里 |
| --- | --- | --- |
| `assets/textures/asphalt/` | Asphalt021 | 竞技场地面（26×26 平铺） |
| `assets/textures/concrete/` | Concrete012 | 中央平台、坡道、旧版外墙 |
| `assets/textures/brick/` | Bricks066 | 四面围墙（可辨识的砌块） |
| `assets/textures/metal/` | Metal063 | 模块化结构件的**三平面细节**（法线/粗糙度/金属反照率） |
| `assets/textures/ground/` | Ground037 | 外围土地/远景基底（备用） |

## 3. 3D 模型（Quaternius, CC0）

`public/assets/models/`

### modular/（Modular Sci-Fi Kit）— 阶段 1 已使用
| 文件 | 尺寸（m） | 用途 |
| --- | --- | --- |
| `Wall_1 / Wall_3 / Wall_4.glb` | 4.0 × 4.43 | 掩体墙 / 通道隔断 |
| `FloorTile_Basic / Basic2.glb` | 2.0 × 2.0 | 平台金属地砖 |
| `Column_1 / Column_3.glb` | 0.68 / 1.37 宽，4.46 高 | 承重立柱 |
| `Props_Crate / Props_CrateLong.glb` | 0.8 / 1.6 | 掩体箱、场景道具 |
| `Props_Shelf / Props_Computer / Props_Base` | — | 场景陈设 |
| `Staircase.glb` | 3.78 × 1.45 | 通往围墙边的台阶 |
| `Door_Single.glb` | 1.67 × 2.79 | 北侧门框 |
| `Details_Vent_1 / Details_Plate_Large` | — | 墙面细节 |

### weapons/（Modular Sci-Fi Guns）— 阶段 2 使用
`AR_4.glb`（1.79 m 长，主力突击步枪）、`AR_1.glb`、`SMG_1.glb`、`Sniper_3.glb`、`Pistol_3.glb`

### enemies/（Cyberpunk Pack）— 阶段 4 使用
`Enemy_2Legs_Gun.glb`（含 Idle/Run/Walk/Shoot/Death 动画）、`Enemy_Large_Gun.glb`、
`Enemy_Flying_Gun.glb`、`Pickup_Health.glb`、`Light_Street_1.glb`

## 4. 音效（Kenney Starter-Kit-FPS, CC0）

`public/assets/audio/`：`blaster.ogg`、`blaster_repeater.ogg`、`enemy_hurt.ogg`、`enemy_destroy.ogg`、
`enemy_attack.ogg`、`land.ogg`、`weapon_change.ogg`（许可证文本：`KENNEY-LICENSE.md`）。
阶段 5 接入 WebAudio（带空间衰减与音高随机化）。

## 5. 还需要在后续阶段补充的素材

| 阶段 | 缺失项 | 计划来源 |
| --- | --- | --- |
| 2 | 第一人称手臂/手套模型 | Quaternius `modular_men`（Swat/Worker）裁出手臂；或用手套+袖子局部模型 |
| 3 | 枪口火光、弹壳、弹孔贴花 | 程序化纹理（canvas 生成 ≤ 512px）→ 贴图，非游戏画面绘制 |
| 4 | 敌人受击闪光 / 死亡碎片 | 复用 GLTF 部件 + 实例化碎片 |
| 5 | 环境音（风声/机械嗡鸣） | Kenney 音效 + 程序化 WebAudio 合成 |
| 6 | KTX2 压缩贴图、LOD | `KhronosGroup/BasisU` + 简化网格 |
