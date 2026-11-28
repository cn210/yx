/**
 * Quality.js — 预设画质档位（性能优化阶段的入口）
 * 每个档位控制：像素比、阴影分辨率、AO 类型、Bloom 半径、材质各向异性等。
 */

import { CONFIG } from './Config.js';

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
    viewmodelFovScale: 1,
  },
};

export function resolveQuality(name = 'high') {
  return QUALITY_PRESETS[name] ?? QUALITY_PRESETS.high;
}
