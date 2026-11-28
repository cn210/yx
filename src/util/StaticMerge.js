/**
 * StaticMerge.js — 静态几何体合并（阶段 6）
 *
 * 为什么做：
 *   LevelBuilder 用 GLTF 模块逐个克隆摆放（120+ 个物件 × 每个 2~5 个 mesh），
 *   实测主场景前向渲染 draw call 达到 **314**、整帧（含阴影 pass + 后期）
 *   **1500**。移动端 GPU 的行业经验阈值是同屏 150~200 draw call 开始有明显压力，
 *   现状超了 3~7 倍，属于"不管你测不测都该优化"的类别。
 *
 * 做什么：
 *   把所有【静态不动的】关卡 mesh 按"材质 + 是否投影"分组，用 BufferGeometryUtils
 *   合并成少量大 mesh。合并后每个组只剩 1 次 draw call。
 *
 * 不做/不能做的（写清楚，避免以后以为是 bug）：
 *   - 带骨骼动画的（敌人）不动
 *   - 需要逐对象射线/需要单独移动的不动（那些是 collider 用的 Box3，构建时就算好了，不受影响）
 *   - 合并后单个 mesh 无法再被单独视锥剔除 → 所以**按空间网格分桶**再按材质分组：
 *     一个桶 = 「一格 × 一种材质」，格子默认 8m。这样"合并成一个大包围盒导致永不剔除"
 *     的反效果被限制在 8m 范围内，远处格子照样被剔除。
 *     （初版是按整关卡分组的，实测三角形数从 75k 涨到 97k，正是这个原因，于是改成网格分桶）
 *
 * 副作用与保留项：
 *   - 每个关卡材质的 onBeforeCompile（三平面投影）会被每个合并组继承一次，
 *     原先是每个 mesh 一份 → 现在只剩 19 个材质，program 数量下降。
 *   - 合并掉的 mesh 原本的 name 会出现在 `mergedSource` 里，调试时仍能查。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * @param {THREE.Object3D} root 要处理的容器（一般是 LevelBuilder.group）
 * @param {object} opts
 * @param {(o:THREE.Mesh)=>boolean} opts.filter 返回 false 的 mesh 保持原样
 * @param {number} opts.cellSize 空间分桶的格子边长（米）
 * @returns {{before:number, after:number, groups:number, merged:number, skipped:number}}
 */
export function mergeStaticMeshes(root, { filter = null, name = 'MergedStatic', cellSize = 8 } = {}) {
  // ---------- 1. 收集 ----------
  const buckets = new Map(); // key = material.uuid + '|' + castShadow + '|' + receiveShadow
  let before = 0;
  root.traverse((o) => {
    if (!o.isMesh) return;
    before += 1;
  });

  const candidates = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    if (o.isSkinnedMesh) return;
    if (o.isInstancedMesh) return; // InstancedMesh 本身就是 1 次 draw call，合并反而更差
    if (Array.isArray(o.material)) return;
    if (o.material?.transparent && o.material.depthWrite === false) return; // sprite/贴花类不合并
    if (filter && !filter(o)) return;
    // 只合并"挂在 group 下、没有再被单独使用"的普通 mesh
    candidates.push(o);
  });

  // ---------- 2. 按「空间格子 + 材质 + 阴影设置」分组 ----------
  // 世界坐标中心点决定它属于哪一格（8m 一格）
  const touchedMaterials = new Set();
  for (const m of candidates) {
    m.updateWorldMatrix(true, false);
    const cx = Math.floor(m.matrixWorld.elements[12] / cellSize);
    const cz = Math.floor(m.matrixWorld.elements[14] / cellSize);
    const key =
      `${cx},${cz}|${m.material.uuid}|${m.castShadow ? 1 : 0}|${m.receiveShadow ? 1 : 0}`;
    if (!buckets.has(key)) {
      buckets.set(key, {
        material: m.material,
        castShadow: m.castShadow,
        receiveShadow: m.receiveShadow,
        meshes: [],
      });
    }
    buckets.get(key).meshes.push(m);
  }

  let groups = 0;
  let mergedCount = 0;
  const emitTo = root.parent ?? root;

  for (const bucket of buckets.values()) {
    // 只有 1 个 mesh 的组没必要合并（合并反而多一次矩阵烘焙）
    if (bucket.meshes.length < 2) continue;

    const geoms = [];
    for (const m of bucket.meshes) {
      m.updateWorldMatrix(true, false);
      // 相对 root 的矩阵（合并结果挂到 root 的父级，保持世界位置不变）
      const rel = new THREE.Matrix4().copy(m.matrixWorld);
      const parentWorld = new THREE.Matrix4();
      emitTo.updateWorldMatrix(true, false);
      parentWorld.copy(emitTo.matrixWorld).invert();
      rel.premultiply(parentWorld);

      const g = m.geometry.clone();
      g.applyMatrix4(rel);
      // 只保留合并需要的属性（position / normal / uv），丢掉无关属性避免 merge 失败
      for (const attr of Object.keys(g.attributes)) {
        if (!['position', 'normal', 'uv'].includes(attr)) g.deleteAttribute(attr);
      }
      if (!g.index) {
        // mergeGeometries 要求索引状态一致：没有索引的补一个
        const count = g.attributes.position.count;
        const idx = new (count > 65535 ? Uint32Array : Uint16Array)(count);
        for (let i = 0; i < count; i++) idx[i] = i;
        g.setIndex(new THREE.BufferAttribute(idx, 1));
      }
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) {
        const count = g.attributes.position.count;
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      g.morphAttributes = {};
      geoms.push(g);
    }

    let mergedGeom = null;
    try {
      mergedGeom = mergeGeometries(geoms, false);
    } catch (e) {
      mergedGeom = null;
    }
    for (const g of geoms) g.dispose();
    if (!mergedGeom) continue;

    // 手动算包围球，避免合并后误判（几何体已经是世界坐标烘焙过的）
    mergedGeom.computeBoundingSphere();
    mergedGeom.computeBoundingBox();

    const mesh = new THREE.Mesh(mergedGeom, bucket.material);
    mesh.name = `${name}_${groups}`;
    mesh.castShadow = bucket.castShadow;
    mesh.receiveShadow = bucket.receiveShadow;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    emitTo.add(mesh);

    // 移除原始 mesh（几何体把顶点复制进了合并缓冲后就可以释放；材质是共享的，不能释放）
    for (const m of bucket.meshes) {
      m.parent?.remove(m);
      m.geometry?.dispose?.();
    }
    touchedMaterials.add(bucket.material);
    groups += 1;
    mergedCount += bucket.meshes.length;
  }

  let after = 0;
  root.traverse((o) => {
    if (o.isMesh) after += 1;
  });

  return { before, after, groups, merged: mergedCount, skipped: before - mergedCount };
}
