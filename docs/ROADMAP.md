# 开发路线图（阶段 3-6）

阶段 1 已完成（见 `STAGE-01.md`），阶段 2 已完成（见 `STAGE-02.md`）。下面每一阶段完成后都会：截图 + 说明 + 等待确认。

---

## 阶段 2：武器与第一人称手持 ✅ 已完成

详见 [STAGE-02.md](STAGE-02.md)。

- [x] `WeaponViewmodel`：GLTF 加载 `AR_4.glb`，独立 `weaponScene` + 独立 `weaponCamera`，
      `ViewmodelPass` 里 `clearDepth()` 后叠加（不 swap），永不穿墙
- [x] 武器姿态系统：行走 bobbing、视角 sway、开镜位移、后坐力 kick
- [ ] 手臂模型与武器握持对齐（Quaternius 武器包不含手部，留到阶段 5 打磨）
- [ ] 武器材质：金属 PBR + 磨损法线（现行资产无位图贴图）
- [x] 敌人角色：GLTF + 骨骼 idle（AI 在阶段 4）
- [ ] 弹药/换弹的动画骨架（阶段 3 填充时间轴）

## 阶段 3：射击

- [ ] 射击射线：`PhysicsWorld.raycast()`（cannon-es）+ 敌人骨骼包围盒二次命中
- [ ] 后坐力：`Player.addRecoil()` 已预留接口，接上武器动画 + 相机冲击
- [ ] 枪口火光：PointLight（瞬时高亮）+ 粒子 sprite + 法线闪光
- [ ] 弹壳抛出（刚体 + 落地音效）、弹孔贴花（DecalGeometry）、火花粒子
- [ ] 命中反馈：准星命中标记、伤害数字（CSS HUD）、敌人受击闪白

## 阶段 4：敌人 AI

- [x] `Enemy` 类：GLTF 克隆（`SkeletonUtils.clone`）+ AnimationMixer（阶段 2 已完成）
- [ ] 状态机：Idle → Patrol → Chase → Attack → Hit → Death
- [ ] 寻路：竞技场内 A*（网格 1m）+ 障碍物避让 + 群体分离
- [ ] 命中判定：分部位（头/躯干，倍率 2.0 / 1.0）
- [ ] 生成器：波次（wave）与难度递增

## 阶段 5：后期打磨

- [ ] 后期：加入运动模糊（速度向量）、命中时的径向模糊、受伤时的红色色差
- [ ] 音效：WebAudio 空间音频（PannerNode）、随机音高、脚步与换弹节奏
- [ ] HUD：血条、弹药、准星动态扩散、击杀提示、低血量脉冲
- [ ] 武器切换 UI、拾取提示

## 阶段 6：性能

- [ ] 模块化结构件合并（`BufferGeometryUtils.mergeGeometries`）→ draw call −80%
- [ ] InstancedMesh 用于重复道具（已用于碎屑）
- [ ] LOD：远景建筑 / 敌人三级
- [ ] 贴图 KTX2 + Basis 压缩，法线/粗糙度合并为 ORM 单张
- [ ] 动态分辨率 + 帧率自适应（`Renderer.applyRenderScale`）
- [ ] 目标：1080p / 60 fps（集显 30+）
