import * as THREE from 'three';

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
/** 与帧率无关的阻尼插值 */
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const randRange = (a, b) => a + Math.random() * (b - a);
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function randomInRect(rect) {
  return new THREE.Vector2(
    rect.minX + Math.random() * (rect.maxX - rect.minX),
    rect.minZ + Math.random() * (rect.maxZ - rect.minZ),
  );
}

/** 把模型放进一个包围盒里按目标尺寸等比缩放 */
export function fitToSize(object, targetSize, axis = 'y') {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const scale = targetSize / (size[axis] || 1);
  object.scale.multiplyScalar(scale);
  return scale;
}

export function disposeObject(root) {
  root.traverse((o) => {
    if (o.isMesh || o.isPoints || o.isSprite) {
      o.geometry?.dispose?.();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (!m) return;
        for (const key of Object.keys(m)) {
          const v = m[key];
          if (v && v.isTexture) v.dispose();
        }
        m.dispose?.();
      });
    }
  });
}
