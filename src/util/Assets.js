/**
 * Assets.js — 资源加载中心
 *  - GLTFLoader 单例 + 缓存（同一模型多处复用）
 *  - 纹理加载 + 缓存（Color / Normal / Roughness）
 *  - 统一纹理色彩空间与各向异性设置
 *
 * 用法：
 *   const gltf = await assets.model('assets/models/modular/Wall_1.glb');
 *   const map  = await assets.texture('assets/textures/concrete/color.jpg', { srgb: true });
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { LoadingManager } from 'three';

export class Assets {
  constructor(renderer) {
    this.renderer = renderer;
    this._silentUrls = new Set();
    this.manager = new LoadingManager();
    this.manager.onError = (url) => {
      // 可选资源（例如只有部分贴图集才带的 metalness.jpg）静默跳过，不当成错误刷屏
      if (this._silentUrls.has(url) || [...this._silentUrls].some((p) => url.endsWith(p))) {
        console.info('[Assets] 可选资源缺失，已跳过', url);
        return;
      }
      console.error('[Assets] failed to load', url);
    };

    this.gltfLoader = new GLTFLoader(this.manager);
    this.textureLoader = new THREE.TextureLoader(this.manager);

    this._models = new Map();
    this._textures = new Map();
    this.maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.loadedBytes = 0;
    this.loadedFiles = 0;
    this.manager.onProgress = () => {
      this.loadedFiles += 1;
    };
  }

  /**
   * 资源路径解析。
   * 这里刻意保持"相对路径"（不加前导 /），这样同一份代码可以跑在：
   *   - Vite dev server            http://host/            → assets/...
   *   - Vite build 产物            http://host/xxx/index   → assets/...
   *   - Android WebViewAssetLoader https://appassets.../    → assets/...
   */
  _url(path, { silent = false } = {}) {
    // silent 只是给"可选资源"用的标记（本工程里只有部分贴图集带 metalness.jpg）
    if (silent) this._silentUrls.add(path);
    return path;
  }

  /** 加载 GLB/GLTF，返回 { scene, animations } */
  async model(path) {
    const url = this._url(path);
    if (!this._models.has(url)) {
      this._models.set(
        url,
        this.gltfLoader.loadAsync(url).then((gltf) => {
          gltf.scene.traverse((o) => {
            if (o.isMesh) {
              o.castShadow = true;
              o.receiveShadow = true;
              o.frustumCulled = true;
            }
          });
          return gltf;
        }),
      );
    }
    return this._models.get(url);
  }

  /** 加载纹理；srgb=true 用于颜色贴图 */
  async texture(path, { srgb = false, repeat = null, anisotropy = null, optional = false } = {}) {
    const url = this._url(path, { silent: optional });
    const key = `${url}|${srgb}|${repeat ? repeat.join('x') : ''}`;
    if (!this._textures.has(key)) {
      this._textures.set(
        url + '|' + key,
        this.textureLoader.loadAsync(url).then((tex) => {
          tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
          tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace;
          tex.anisotropy = anisotropy ?? this.maxAnisotropy;
          if (repeat) tex.repeat.set(repeat[0], repeat[1]);
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          return tex;
        }),
      );
    }
    return this._textures.get(url + '|' + key);
  }

  async textureSet(basePath, repeat = [1, 1]) {
    const [color, normal, roughness, metalness] = await Promise.all([
      this.texture(basePath + '/color.jpg', { srgb: true, repeat }),
      this.texture(basePath + '/normal.jpg', { repeat }),
      this.texture(basePath + '/roughness.jpg', { repeat }),
      // 只有部分贴图集带 metalness（metal/ 有，ground/concrete/brick 没有）
      this.texture(basePath + '/metalness.jpg', { repeat, optional: true }).catch(() => null),
    ]);
    return { color, normal, roughness, metalness };
  }

  dispose() {
    this._textures.clear();
    this._models.clear();
  }
}
