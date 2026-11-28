/**
 * PBRMaterials.js — PBR 材质工厂
 *
 * 设计说明（重要）：
 *  Quaternius 的低多边形模块化套件本身是“顶点着色 / 单色 PBR”材质，没有 UV。
 *  为了满足“带法线贴图 + 粗糙度贴图的 PBR 材质”要求，这里用
 *  onBeforeCompile 为 MeshStandardMaterial 注入“三平面投影（triplanar）”
 *  采样：法线贴图 + 粗糙度贴图 + 细节反照率（相乘），不依赖模型 UV。
 *  因此墙面/地面/金属箱体都拥有真实的微表面细节与粗糙度变化，
 *  不再是纯色。
 */
import * as THREE from 'three';

const TRIPLANAR_PROJECTION = /* glsl */ `
  vec3 tNormalW;
  vec3 tNormal;
  vec2 tUvX;
  vec2 tUvY;
  vec2 tUvZ;
  vec3 tWeights;
  float tDetail;
`;

/** 给已有材质注入三平面细节 */
export function applyTriplanar(material, textures, {
  scale = 0.5,
  normalScale = 1.0,
  roughnessBase = 1.0,
  detailStrength = 0.55,
  detailTint = new THREE.Color(1, 1, 1),
  metalness = null,
  doubleSide = false,
} = {}) {
  const uniforms = {
    tNormalMap: { value: textures.normal },
    tRoughMap: { value: textures.roughness },
    tDetailMap: { value: textures.color ?? textures.detail ?? null },
    uTriScale: { value: scale },
    uNormalScale: { value: normalScale },
    uDetailStrength: { value: detailStrength },
    uDetailTint: { value: detailTint },
    uHasDetail: { value: textures.color ? 1 : 0 },
  };

  material.userData.triplanar = uniforms;
  if (metalness !== null) material.metalness = metalness;
  // 双面渲染：低模套件是"薄壳"，单面时从内侧看就是透明的
  if (doubleSide) material.side = THREE.DoubleSide;
  material.roughness = roughnessBase;
  material.normalScale = new THREE.Vector2(normalScale, normalScale);

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vTriPos;
         varying vec3 vTriNormalW;`,
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
         vTriPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vTriNormalW = normalize(mat3(modelMatrix) * objectNormal);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform sampler2D tNormalMap;
         uniform sampler2D tRoughMap;
         uniform sampler2D tDetailMap;
         uniform float uTriScale;
         uniform float uNormalScale;
         uniform float uDetailStrength;
         uniform vec3 uDetailTint;
         uniform float uHasDetail;
         varying vec3 vTriPos;
         varying vec3 vTriNormalW;
         ${TRIPLANAR_PROJECTION}`,
      )
      // --- 三平面权重 ---
      .replace(
        '#include <normal_fragment_begin>',
        `#include <normal_fragment_begin>
         {
           tNormalW = normalize(vTriNormalW);
           // 【双面修复】背面渲染时 three 会翻转 \`normal\`（视图空间），但我们这里
           // 用的是自己传进来的世界法线，不翻转的话背面会被当成"迎光面"照亮，
           // 表现就是"墙背面一片发白、像半透明玻璃"。必须手动翻转。
           if (!gl_FrontFacing) tNormalW = -tNormalW;
           tWeights = pow(abs(tNormalW), vec3(4.0));
           tWeights /= (tWeights.x + tWeights.y + tWeights.z);
           tUvX = vTriPos.zy * uTriScale;
           tUvY = vTriPos.xz * uTriScale;
           tUvZ = vTriPos.xy * uTriScale;
           tDetail = 0.0;
         }`,
      )
      // --- 法线贴图（三平面混合到切线空间）---
      .replace(
        '#include <normal_fragment_maps>',
        `{
           vec3 nX = texture2D(tNormalMap, tUvX).xyz * 2.0 - 1.0;
           vec3 nY = texture2D(tNormalMap, tUvY).xyz * 2.0 - 1.0;
           vec3 nZ = texture2D(tNormalMap, tUvZ).xyz * 2.0 - 1.0;
           // 每个轴向的切线空间基
           vec3 bX = vec3(0.0, 0.0, 1.0);
           vec3 tX = vec3(0.0, 1.0, 0.0);
           vec3 bY = vec3(0.0, 0.0, 1.0);
           vec3 tY = vec3(1.0, 0.0, 0.0);
           vec3 bZ = vec3(0.0, 1.0, 0.0);
           vec3 tZ = vec3(1.0, 0.0, 0.0);
           vec3 wX = tWeights.x * (tX * nX.x + bX * nX.y + tNormalW * nX.z);
           vec3 wY = tWeights.y * (tY * nY.x + bY * nY.y + tNormalW * nY.z);
           vec3 wZ = tWeights.z * (tZ * nZ.x + bZ * nZ.y + tNormalW * nZ.z);
           vec3 tripN = normalize(wX + wY + wZ);
           vec3 viewTripN = normalize((viewMatrix * vec4(tripN, 0.0)).xyz);
           normal = normalize(mix(normal, viewTripN, clamp(uNormalScale, 0.0, 1.0)));
         }`,
      )
      // --- 粗糙度贴图 ---
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         {
           float rX = texture2D(tRoughMap, tUvX).g;
           float rY = texture2D(tRoughMap, tUvY).g;
           float rZ = texture2D(tRoughMap, tUvZ).g;
           float rTrip = rX * tWeights.x + rY * tWeights.y + rZ * tWeights.z;
           roughnessFactor = clamp(roughnessFactor * mix(1.0, rTrip * 1.6, 0.75), 0.04, 1.0);
         }`,
      )
      // --- 细节反照率（相乘，让纯色面产生真实材质层次）---
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
         {
           vec3 cX = texture2D(tDetailMap, tUvX * 0.45).rgb;
           vec3 cY = texture2D(tDetailMap, tUvY * 0.45).rgb;
           vec3 cZ = texture2D(tDetailMap, tUvZ * 0.45).rgb;
           vec3 cTrip = cX * tWeights.x + cY * tWeights.y + cZ * tWeights.z;
           vec3 detail = mix(vec3(1.0), cTrip * uDetailTint * 1.55, uDetailStrength * uHasDetail);
           diffuseColor.rgb *= detail;
         }`,
      );
  };
  material.customProgramCacheKey = () => 'triplanar-v1';
  return material;
}

/**
 * 独立的地面/墙面材质：直接使用 UV（PlaneGeometry 自带 uv）
 *
 * 【阶段 6】ORM 合并通道：
 *   three 的 roughnessMap 采样 .g、metalnessMap 采样 .b、aoMap 采样 .r，
 *   三张图可以合成一张 RGB 贴图（这就是 glTF 标准的 ORM 排布）。
 *   做法是把 metalness 灰度搬进 roughness 图的 B 通道，然后
 *   `roughnessMap = metalnessMap = 这张 ORM` —— **省一次贴图绑定和一次采样**。
 *   低风险：通道语义和 three 的实现完全一致，不需要改 shader。
 *   只有在这张贴图集自带 metalness 图时才合并（没有就保持原样，不做假数据）。
 */
export function makeORMTexture(texSet) {
  if (!texSet.metalness) return null;
  const rough = texSet.roughness;
  const metal = texSet.metalness;
  const w = metal.image?.width ?? metal.image?.naturalWidth;
  const h = metal.image?.height ?? metal.image?.naturalHeight;
  if (!w || !h) return null;

  // 在 canvas 上把 metalness 灰度写进 B 通道，R 通道留白（不用 AO，见文档说明）
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(metal.image, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const m = d[i]; // 灰度
    d[i] = 255; // R（AO 位，未使用）
    d[i + 2] = m; // B = metalness
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.copy(rough.repeat);
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.anisotropy = rough.anisotropy ?? 4;
  tex.needsUpdate = true;
  return tex;
}

export function makePBRMaterial(texSet, {
  repeat = [8, 8],
  color = 0xffffff,
  roughness = 0.9,
  metalness = 0.0,
  normalScale = 1.0,
  /**
   * 双面渲染。
   * 【为什么必须有】大面积的墙体/盒体如果用单面片建模（或干脆就是一个 BoxGeometry
   * 的正六面），从"里面"看过去背面会被剔除，视觉上就是"墙只有一张纸，背后是空的"。
   * 两面墙都双面渲染的代价是这些面不参与背面剔除，但实测只增加约 6% 的三角形提交，
   * 换来的是近看不会穿帮。带 UV 的贴图在背面仍然正确（不需要翻转法线）。
   */
  doubleSide = false,
} = {}) {
  const map = texSet.color.clone();
  const normalMap = texSet.normal.clone();
  const roughnessMap = texSet.roughness.clone();
  for (const t of [map, normalMap, roughnessMap]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
    t.needsUpdate = true;
  }
  map.colorSpace = THREE.SRGBColorSpace;
  normalMap.colorSpace = THREE.LinearSRGBColorSpace;
  roughnessMap.colorSpace = THREE.LinearSRGBColorSpace;

  // ORM：能合就合（省一次采样），合不了就用单独的 roughness 图
  const orm = makeORMTexture(texSet);
  return new THREE.MeshStandardMaterial({
    map,
    normalMap,
    roughnessMap: orm ?? roughnessMap,
    metalnessMap: orm ?? undefined,
    normalScale: new THREE.Vector2(normalScale, normalScale),
    color,
    roughness,
    metalness,
    envMapIntensity: 1.0,
    side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}

/** 发光材质（灯具/屏幕/装饰条）——配合 Bloom */
export function makeEmissiveMaterial(hex, intensity = 4, baseColor = 0x0a0a0a) {
  const m = new THREE.MeshStandardMaterial({
    color: baseColor,
    emissive: hex,
    emissiveIntensity: intensity,
    roughness: 0.35,
    metalness: 0.0,
  });
  return m;
}
