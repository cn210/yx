/**
 * Quality.js — 预设画质档位（性能优化阶段的入口）
 * 每个档位控制：像素比、阴影分辨率、AO 类型、Bloom 半径、材质各向异性等。
 */

import { CONFIG } from './Config.js';

/**
 * 【阶段 6】三档画质的取舍说明（全部基于移动端经验阈值，未经真机验证）
 *
 *   - pixelRatioCap：移动端 GPU 填充率是主要瓶颈，超过 1.5 的像素比在 1080p 屏上
 *     等于渲染 2.25 倍像素，收益（锐度）远小于代价。
 *   - shadowMapSize：1024² 在 26m 正交范围里约 2.5cm/texel，足够；2048² 是桌面档。
 *   - ao：SSAO 在手机上是"每像素 16 次采样 + 一次全屏模糊"，中档只保留最省的 SSAO，
 *     低档直接关（行业普遍做法）。
 *   - anisotropy：8× 各向异性过滤在手机上有可观的纹理带宽开销，桌面才值得。
 *   - effectScale：粒子/特效密度，低档 0.6 让火花少 40% 但仍然"有反馈"。
 */
export const QUALITY_PRESETS = {
  low: {
    label: 'LOW',
    pixelRatioCap: 1.0,
    shadowMapSize: 1024,
    ao: { enabled: false },
    bloom: { strength: 0.4, radius: 0.5, threshold: 1.0 },
    anisotropy: 2,
    fogFar: 96,
    effectScale: 0.6,
    composerSamples: 0,
    viewmodelFovScale: 1,
  },
  medium: {
    label: 'MEDIUM',
    pixelRatioCap: 1.35,
    shadowMapSize: 2048,
    ao: { enabled: true, type: 'SSAO' },
    bloom: { strength: 0.5, radius: 0.55, threshold: 0.95 },
    anisotropy: 4,
    fogFar: 118,
    effectScale: 0.5,
    composerSamples: 2,
    viewmodelFovScale: 1,
  },
  high: {
    label: 'HIGH',
    pixelRatioCap: 1.75,
    shadowMapSize: 2048,
    ao: { enabled: true, type: 'GTAO' },
    bloom: CONFIG.postfx.bloom,
    anisotropy: 8,
    fogFar: CONFIG.scene.fogFar,
    effectScale: 1,
    composerSamples: 4,
    viewmodelFovScale: 1,
  },
  // 超清：原生像素比（封顶 2.0，再往上纯烧电）、各向异性 16、关闭一切特效降采样。
  // 这是用户自己选的档——选了就照此渲染，游戏绝不私自降。
  ultra: {
    label: 'ULTRA 超清',
    pixelRatioCap: 2.0,
    shadowMapSize: 2048,
    ao: { enabled: true, type: 'GTAO' },
    bloom: CONFIG.postfx.bloom,
    anisotropy: 16,
    fogFar: CONFIG.scene.fogFar,
    effectScale: 1,
    composerSamples: 4,
    viewmodelFovScale: 1,
  },
};

export function resolveQuality(name = 'high') {
  return QUALITY_PRESETS[name] ?? QUALITY_PRESETS.high;
}
