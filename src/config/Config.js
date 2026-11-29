/**
 * Config.js — 全局可调参数（唯一数据源）
 * 阶段 1：渲染管线 / 光照 / 材质强度 的所有旋钮都集中在这里，方便后续阶段调参。
 */

export const CONFIG = {
  /**
   * 后坐力总开关（0 = 完全不后坐，1 = 使用 weapons.*.recoil 的原始值，2 = 翻倍）。
   * 调手感时只改这一个数，不用去翻武器配置。
   */
  recoilScale: 1,

  renderer: {
    // ACESFilmic 色调映射（在 OutputPass 中执行，见 Renderer.js）
    toneMapping: 'ACESFilmic',
    exposure: 1.0,
    pixelRatioCap: 1.75,
    shadowMapSize: 2048,
    // PCF 阴影（three r187 已移除 PCFSoft 实现）；柔化通过 shadow.radius 实现
    shadowType: 'PCF',
  },

  postfx: {
    enabled: true,
    // --- Bloom（辉光）：只让高光/发光物体溢出 ---
    bloom: { strength: 0.32, radius: 0.55, threshold: 1.05 }, // 光污染治理：辉光强度下调
    // --- SSAO / GTAO（环境光遮蔽）---
    // 'GTAO' = 地平线基础 AO（质量更高），'SSAO' = 经典屏幕空间 AO
    ao: { enabled: true, type: 'GTAO', radius: 0.55, scale: 1.5, thickness: 1.0, blendIntensity: 1.0 },
    // --- 轻微暗角 Vignette + 胶片颗粒 + 色差 ---
    grade: { vignette: 0.58, grain: 0.008, chromatic: 0.0007, saturation: 1.1, contrast: 1.06 },
  },

  scene: {
    fogColor: 0x3c4a58,
    fogNear: 26,
    fogFar: 118,
  },

  lighting: {
    // 太阳（方向光）方位：按「艺术化低角度光」设定，用于拉长投影、强化体积感。
    // 如需与 HDRI 太阳严格对齐：node tools/analyze-hdr.mjs public/assets/hdri/puresky_evening_srgb.hdr
    sun: { intensity: 3.0, color: 0xffcf9e, elevationDeg: 9, azimuthDeg: -24, shadowBias: -0.00028, normalBias: 0.02 },
    // 环境补光（半球光），只用来托底，主要环境光来自 HDRI
    hemi: { sky: 0x6f93b8, ground: 0x241d17, intensity: 0.3 },
    // 环境贴图反射强度
    environmentIntensity: 0.55,
    // 补充动态点光（阶段 1 用：场景边缘的应急灯，带来明暗层次）
    practicals: [
      { pos: [11.6, 1.0, -9.4], color: 0x64d8ff, intensity: 17, distance: 16 },
      { pos: [-11.9, 0.9, 8.2], color: 0xff7a3c, intensity: 19, distance: 16 },
      { pos: [0.0, 1.1, -14.6], color: 0xa9c8ff, intensity: 10, distance: 13 },
      { pos: [0.0, 9.2, -19.5], color: 0xffd9a0, intensity: 52, distance: 34 },
      { pos: [30.0, 15.0, 22.0], color: 0xfff0d0, intensity: 150, distance: 58 },
      { pos: [-30.0, 15.0, 22.0], color: 0xfff0d0, intensity: 150, distance: 58 },
    ],
  },

  camera: {
    fov: 74,
    near: 0.08,
    far: 260,
    eyeHeight: 1.72,
    // 阶段 1：鼠标灵敏度
    sensitivity: 0.62,
    bob: { amplitude: 0.035, frequency: 9.4 },
  },

  /**
   * 第一人称武器视图模型（阶段 2）
   * hip    = 腰射时的静止位姿（相机空间：x 右 / y 上 / z 后）
   * 位置单位：米。数值来自 AR_4.glb 的 boundingBox 实测（0.65 m 长）。
   */
  viewmodel: {
    fov: 62,
    near: 0.01,
    // 位姿来自 tools/vm-probe.mjs 的 NDC 投影搜索（枪身上沿 -0.18、右沿 0.87、
    // 左沿 0.31、枪托出画面下缘——标准 FPS 腰射构图）
    hip: { pos: [0.40, -0.22, -0.46], rot: [0.02, 0.0, 0.02] },
    // 机瞄：让枪的顶导轨（准星）正好压在画面中心 —— 枪身顶面上沿 = 0 高度
    ads: { pos: [0.045, -0.075, -0.46], rot: [-0.01, -0.02, 0.0] },
    sway: 0.055, // 视角拖动时武器的滞后位移（米/弧度）
    bob: { x: 0.014, y: 0.011, roll: 0.012 },
    // 武器自身位移（读作"枪在跳"而不是"镜头在跳"）
    kick: { z: 0.028, rot: 0.05, recover: 14 },
    // 武器在 weaponScene 里的观感补光（weaponScene 无环境光/HDRI）
    lights: [
      { type: 'hemi', sky: 0x9ec7ff, ground: 0x2a1c12, intensity: 1.15 },
      { type: 'dir', color: 0xffd6a8, intensity: 2.4, pos: [-1.2, 1.6, 0.9] },
      { type: 'dir', color: 0x7fb2ff, intensity: 0.85, pos: [1.4, -0.5, -0.8] },
    ],
  },

  /** 武器与射击（阶段 3） */
  weapons: {
    rifle: {
      name: 'AR-07',
      magSize: 30,
      reserve: 120,
      maxReserve: 360, // 备弹上限（拾取补给时封顶）
      fireInterval: 0.098, // ≈ 612 RPM
      reloadTime: 1.65,
      damage: 26,
      spread: { hip: 0.016, ads: 0.004, moving: 0.02 }, // 弧度
      range: 120,
      auto: true,
      // 后坐力（每发）：相机上抬 + 武器位移
      //
      // 【手感调参说明】原值 { pitch: 0.011, yaw: 0.004, kick: 0.55 } 在真机上被判定
      // "后坐力太大，严重影响体验"。量化如下：
      //   单发 = 0.011 rad ≈ 0.63°，射速 10.2 发/秒，弹匣 30 发全部打光 ≈ 16°，
      //   而且准星不会自动回位（recoil 只是把相机 pitch 永久推上去）。
      // 现在改为：单发 0.0042 rad ≈ 0.24°，yaw 0.0012，回复速度 9 → 14，
      // 满弹匣连射累计 ≈ 6°，配合"开火时 22% 比例的武器/准星位移"读作后坐，
      // 不再读作"镜头被拽走"。
      recoil: { pitch: 0.0042, yaw: 0.0012, kick: 0.34 },
      tracer: { width: 0.016, life: 0.055 },
      muzzle: { scale: 0.13, lightIntensity: 7 },
    },
  },

  /** 命中特效（阶段 3） */
  fx: {
    // 【阶段 6】弹孔上限 32 → 20：移动端少 12 个透明面片的 overdraw，视觉上仍然"打过的墙有痕迹"
    // —— 基于经验阈值的下调，未经真机验证
    decals: { max: 20, size: 0.105 }, // 用户反馈弹孔太显眼/悬浮感：直径缩小，配合贴花透明度下调
    sparks: { count: 12, speed: 3.4, size: 0.075, life: 0.4 },
    // 敌人被击中的"命中点"效果：偏红的血雾/装甲碎屑（机械敌人用火花+红闪）
    enemySparks: { count: 8, speed: 2.4, size: 0.055, life: 0.3, color: 0xff8a5a },
    hitMarker: { duration: 0.16 },
  },

  /**
   * 性能（阶段 6）
   * 所有阈值都是**移动端 WebGL 的保守经验值**，没有真机数据支撑（沙盒是 SwiftShader 软件渲染，
   * 测出来的帧时间没有参考意义）。理由写在每一项旁边。
   */
  performance: {
    // 敌人距离分档（米）：<=tier1 全速；tier1~tier2 半速；>tier2 三分之一速
    // 8m 内敌人要保证反应灵敏；22m 外已接近攻击距离上限，动作变化几乎看不出
    enemyLod: {
      tier1Distance: 8,
      tier2Distance: 22,
      tier1Stride: 2,   // AI 决策：每 2 帧一次
      tier2Stride: 3,   // AI 决策：每 3 帧一次
      animStride1: 2,   // 动画 mixer：每 2 帧一次
      animStride2: 3,   // 动画 mixer：每 3 帧一次
    },
    // 阴影：只让"近处会动/有轮廓"的东西投影（远处天际线、碎屑不投影）
    shadowCasters: { maxDistance: 34 },
    // 贴图：单张上限（移动端 2K 上限是常识阈值；本工程最大 1024，暂不触发）
    maxTextureSize: 2048,
  },

  /** 敌人 AI（阶段 4） */
  ai: {
    // --- 感知 ---
    sightRange: 34,          // 视觉距离上限（米）
    fovDeg: 118,             // 视野夹角（度，总角）
    hearRange: 42,           // 听到枪声的半径（米）
    eyeHeight: 1.45,         // 敌人眼睛高度（射线遮挡起点）
    senseInterval: 0.18,     // 单个敌人两次感知之间的间隔（秒）
    senseStride: 3,          // 分帧轮询：每帧只处理 1/3 的敌人
    // --- 移动 ---
    chaseSpeed: 3.9,
    searchSpeed: 2.2,
    turnSpeed: 4.2,          // 弧度/秒
    avoidProbe: 2.4,         // 前方避障探测距离（米）
    separationRadius: 2.1,   // 同伴分离半径（米）
    // --- 战斗 ---
    attackRange: 22,         // 进入 Attack 的距离
    attackInterval: 1.9,     // 两次点射之间的间隔（秒）
    burstCount: 3,           // 每轮点射几发
    burstInterval: 0.12,
    spread: 0.052,       // 弹道最大偏转角（弧度）≈ 3.0°
    hitRadius: 0.6,      // 玩家受弹胶囊半径（m）
    hitCenterY: 1.0,     // 玩家受弹判定中心高度（m）
    damage: 5,               // 每发伤害
    muzzleHeight: 1.15,
    // --- 状态计时 ---
    alertDuration: 1.1,
    chaseMemory: 2.2,        // 丢失视线后仍追击多久
    searchDuration: 6.0,
  },

  /** 玩家生存（阶段 4） */
  survival: {
    maxHealth: 100,
    regenDelay: 6.0,         // 脱战多少秒后开始回血
    regenRate: 9,            // HP/秒
    respawnDelay: 2.6,
    hitFlashDuration: 0.55,
  },

  /** 敌人（阶段 2 仅静态摆放 + idle 动画，AI 留阶段 4） */
  enemies: {
    model: 'assets/models/enemies/Enemy_2Legs_Gun.glb',
    targetHeight: 1.78, // 目标身高（米）：略低于玩家眼高 1.72，读作矮壮机械步兵
    // 阶段 4：8 个敌人撒在场地各处，开局就能形成多方向压力
    spots: [
      { pos: [3.4, 0, -9.2], rotY: -2.55, anim: 'Idle' },
      { pos: [-4.6, 0, -13.6], rotY: 0.55, anim: 'Idle' },
      { pos: [9.2, 0, 3.2], rotY: 2.2, anim: 'Idle' },
      { pos: [-11.5, 0, -4.0], rotY: 1.2, anim: 'Idle' },
      { pos: [13.0, 0, -15.5], rotY: -1.1, anim: 'Idle' },
      { pos: [-14.0, 0, 8.5], rotY: 0.35, anim: 'Idle' },
      { pos: [6.0, 0, 12.5], rotY: -0.6, anim: 'Idle' },
      { pos: [-2.0, 0, -20.0], rotY: 0.1, anim: 'Idle' },
    ],
    castShadow: true,
    // --- 阶段 3：战斗 ---
    health: 100,
    headshotMultiplier: 2.2,
    deathDuration: 2.6, // 死亡动作播完 + 停留后隐藏
  },

  player: {
    radius: 0.36,
    walkSpeed: 4.6,
    sprintSpeed: 7.4,
    accel: 46,
    friction: 12,
    jumpVelocity: 5.2,
    stepHeight: 0.42, // 矮台阶自动踏步高度（米）：低于此高度直接走上去，不用跳
    stepForward: 0.5, // 踏步前探距离（半径+余量）
    gravity: -19.6,
  },
};

export const PALETTE = {
  accent: 0xff8a2b,
  cyan: 0x5de3ff,
  steel: 0x8d959b,
  dark: 0x14181c,
};
