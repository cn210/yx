// native_assets.h — APK assets 读取 + 图片解码 + GLB 模型加载（原生移植资源管线）
// 网页版资产原样复用：www/assets/ 下的 .glb / .jpg / .hdr 一个都不改。
#pragma once
#include <android/asset_manager.h>
#include <android/log.h>
#include <GLES3/gl3.h>
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <string>
#include <vector>

#define CGLTF_IMPLEMENTATION
#include "vendor/cgltf.h"
#define STB_IMAGE_IMPLEMENTATION
#define STBI_NO_STDIO
#include "vendor/stb_image.h"

namespace nassets {

inline std::vector<uint8_t> readAsset(AAssetManager* mgr, const char* path) {
  std::vector<uint8_t> out;
  if (!mgr) return out;
  AAsset* a = AAssetManager_open(mgr, path, AASSET_MODE_BUFFER);
  if (!a) { __android_log_print(ANDROID_LOG_ERROR, "OutpostNative", "asset missing: %s", path); return out; }
  off_t len = AAsset_getLength(a);
  out.resize((size_t)len);
  AAsset_read(a, out.data(), (size_t)len);
  AAsset_close(a);
  return out;
}

inline GLuint makeTex(const uint8_t* rgba, int w, int h, bool srgb) {
  GLuint t; glGenTextures(1, &t); glBindTexture(GL_TEXTURE_2D, t);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_REPEAT);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_REPEAT);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
  glTexImage2D(GL_TEXTURE_2D, 0, srgb ? GL_SRGB8_ALPHA8 : GL_RGBA8, w, h, 0, GL_RGBA, GL_UNSIGNED_BYTE, rgba);
  glGenerateMipmap(GL_TEXTURE_2D);
  return t;
}

inline GLuint loadImageTex(AAssetManager* mgr, const char* path, bool srgb) {
  auto bytes = readAsset(mgr, path);
  if (bytes.empty()) return 0;
  int w, h, ch;
  stbi_set_flip_vertically_on_load(1);
  uint8_t* px = stbi_load_from_memory(bytes.data(), (int)bytes.size(), &w, &h, &ch, 4);
  if (!px) { __android_log_print(ANDROID_LOG_ERROR, "OutpostNative", "stb decode FAILED: %s", path); return 0; }
  {
    long sum = 0; long n = (long)w * h * 4;
    for (long i = 0; i < n; i += 4096) sum += px[i];
    __android_log_print(ANDROID_LOG_INFO, "OutpostNative", "tex %s %dx%d bytes=%zu avgR~%ld", path, w, h, bytes.size(), n > 0 ? sum * 4096 / n : 0);
  }
  GLuint t = makeTex(px, w, h, srgb);
  stbi_image_free(px);
  return t;
}

// HDRI 天空（.hdr 浮点等距全景）→ GL_RGB16F 纹理
inline GLuint loadHdrTex(AAssetManager* mgr, const char* path) {
  auto bytes = readAsset(mgr, path);
  if (bytes.empty()) return 0;
  int w, h, ch;
  // 与 three.js flipY=true 对齐：v=1 采样到图像顶部（天顶），否则天空会采到地平线亮带而发白
  stbi_set_flip_vertically_on_load(1);
  float* px = stbi_loadf_from_memory(bytes.data(), (int)bytes.size(), &w, &h, &ch, 3);
  if (!px) { __android_log_print(ANDROID_LOG_ERROR, "OutpostNative", "hdr decode FAILED: %s", path); return 0; }
  {
    double sum = 0; long n = (long)w * h * 3;
    for (long i = 0; i < n; i += 3000) sum += px[i];
    __android_log_print(ANDROID_LOG_INFO, "OutpostNative", "hdr %s %dx%d bytes=%zu avg~%.3f", path, w, h, bytes.size(), n > 0 ? sum * 3000.0 / n : 0);
  }
  GLuint t; glGenTextures(1, &t); glBindTexture(GL_TEXTURE_2D, t);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_REPEAT);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
  glTexImage2D(GL_TEXTURE_2D, 0, GL_RGB16F, w, h, 0, GL_RGB, GL_FLOAT, px);
  stbi_image_free(px);
  __android_log_print(ANDROID_LOG_INFO, "OutpostNative", "HDRI loaded %dx%d", w, h);
  return t;
}

// ---------------------------------------------------------------- GLB 静态模型
struct SubMesh {
  uint32_t firstIndex = 0;
  uint32_t indexCount = 0;
  float color[4] = {1, 1, 1, 1};
  float metal = -1.f;  // <0 表示用调用方的实例参数
  float rough = -1.f;
};
struct Model {
  GLuint vao = 0, vbo = 0, ebo = 0;
  std::vector<SubMesh> subs;
  bool ok = false;
  float bmin[3] = {0, 0, 0};
  float bmax[3] = {0, 0, 0};
};

// 交错顶点 pos(3) + normal(3) + uv(2)
struct Vertex { float px, py, pz, nx, ny, nz, u, v; };

inline void appendNode(const cgltf_data* data, const cgltf_node* node, const float* parent, std::vector<Vertex>& verts, std::vector<uint32_t>& idx, Model& model, bool dimKit);

inline Model loadGlb(AAssetManager* mgr, const char* path, bool dimKit = true) {
  Model model;
  auto bytes = readAsset(mgr, path);
  if (bytes.empty()) return model;
  cgltf_options opts{};
  cgltf_data* data = nullptr;
  if (cgltf_parse(&opts, bytes.data(), bytes.size(), &data) != cgltf_result_success) return model;
  if (cgltf_load_buffers(&opts, data, nullptr) != cgltf_result_success) { cgltf_free(data); return model; }

  std::vector<Vertex> verts;
  std::vector<uint32_t> indices;
  float identity[16] = {1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1};
  const cgltf_scene* scene = data->scene;
  if (scene) {
    for (size_t i = 0; i < scene->nodes_count; i++)
      appendNode(data, scene->nodes[i], identity, verts, indices, model, dimKit);
  }
  cgltf_free(data);
  if (verts.empty() || indices.empty()) return model;
  {
    float mn[3] = {1e9f, 1e9f, 1e9f}, mx[3] = {-1e9f, -1e9f, -1e9f};
    for (auto& v : verts) {
      const float p[3] = {v.px, v.py, v.pz};
      for (int k = 0; k < 3; k++) { mn[k] = std::min(mn[k], p[k]); mx[k] = std::max(mx[k], p[k]); }
    }
    memcpy(model.bmin, mn, sizeof(mn));
    memcpy(model.bmax, mx, sizeof(mx));
  }

  glGenVertexArrays(1, &model.vao);
  glGenBuffers(1, &model.vbo);
  glGenBuffers(1, &model.ebo);
  glBindVertexArray(model.vao);
  glBindBuffer(GL_ARRAY_BUFFER, model.vbo);
  glBufferData(GL_ARRAY_BUFFER, verts.size() * sizeof(Vertex), verts.data(), GL_STATIC_DRAW);
  glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, model.ebo);
  glBufferData(GL_ELEMENT_ARRAY_BUFFER, indices.size() * sizeof(uint32_t), indices.data(), GL_STATIC_DRAW);
  glEnableVertexAttribArray(0);
  glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)0);
  glEnableVertexAttribArray(1);
  glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)(3 * sizeof(float)));
  glEnableVertexAttribArray(2);
  glVertexAttribPointer(2, 2, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)(6 * sizeof(float)));
  glBindVertexArray(0);
  model.ok = true;
  return model;
}

inline void matMul(const float* a, const float* b, float* out) {
  for (int c = 0; c < 4; c++) for (int r = 0; r < 4; r++) {
    float s = 0; for (int k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    out[c * 4 + r] = s;
  }
}
inline void xformPoint(const float* m, float x, float y, float z, float* out) {
  out[0] = m[0]*x + m[4]*y + m[8]*z + m[12];
  out[1] = m[1]*x + m[5]*y + m[9]*z + m[13];
  out[2] = m[2]*x + m[6]*y + m[10]*z + m[14];
}
inline void xformNormal(const float* m, float x, float y, float z, float* out) {
  out[0] = m[0]*x + m[4]*y + m[8]*z;
  out[1] = m[1]*x + m[5]*y + m[9]*z;
  out[2] = m[2]*x + m[6]*y + m[10]*z;
  float l = std::sqrt(out[0]*out[0] + out[1]*out[1] + out[2]*out[2]);
  if (l > 1e-6f) { out[0]/=l; out[1]/=l; out[2]/=l; }
}

inline void appendNode(const cgltf_data* data, const cgltf_node* node, const float* parent,
                       std::vector<Vertex>& verts, std::vector<uint32_t>& indices, Model& model, bool dimKit) {
  float local[16];
  cgltf_node_transform_local(node, local);
  float world[16];
  matMul(parent, local, world);

  if (node->mesh) {
    for (size_t p = 0; p < node->mesh->primitives_count; p++) {
      const cgltf_primitive* prim = &node->mesh->primitives[p];
      const cgltf_accessor* posA = nullptr; const cgltf_accessor* nrmA = nullptr; const cgltf_accessor* uvA = nullptr;
      for (size_t ai = 0; ai < prim->attributes_count; ai++) {
        if (prim->attributes[ai].type == cgltf_attribute_type_position) posA = prim->attributes[ai].data;
        else if (prim->attributes[ai].type == cgltf_attribute_type_normal) nrmA = prim->attributes[ai].data;
        else if (prim->attributes[ai].type == cgltf_attribute_type_texcoord) uvA = prim->attributes[ai].data;
      }
      if (!posA) continue;
      SubMesh sub;
      sub.firstIndex = (uint32_t)indices.size();
      if (prim->material && prim->material->has_pbr_metallic_roughness) {
        const float* c = prim->material->pbr_metallic_roughness.base_color_factor;
        // 网页版 kitMaterial 对关卡套件源颜色 ×0.62 压暗（见 LevelBuilder）；
        // 武器视图模型不压暗（WeaponViewmodel 保持 glTF 原色），故由调用方区分。
        float dim = dimKit ? 0.62f : 1.0f;
        sub.color[0] = c[0] * dim; sub.color[1] = c[1] * dim; sub.color[2] = c[2] * dim; sub.color[3] = c[3];
        sub.metal = prim->material->pbr_metallic_roughness.metallic_factor;
        sub.rough = prim->material->pbr_metallic_roughness.roughness_factor;
      }
      uint32_t base = (uint32_t)verts.size();
      for (size_t vi = 0; vi < posA->count; vi++) {
        float pos[3] = {0,0,0}, nrm[3] = {0,1,0}, uv[2] = {0,0}, wpos[3], wnrm[3];
        cgltf_accessor_read_float(posA, vi, pos, 3);
        if (nrmA) cgltf_accessor_read_float(nrmA, vi, nrm, 3);
        if (uvA) cgltf_accessor_read_float(uvA, vi, uv, 2);
        xformPoint(world, pos[0], pos[1], pos[2], wpos);
        xformNormal(world, nrm[0], nrm[1], nrm[2], wnrm);
        verts.push_back({wpos[0], wpos[1], wpos[2], wnrm[0], wnrm[1], wnrm[2], uv[0], uv[1]});
      }
      if (prim->indices) {
        for (size_t ii = 0; ii < prim->indices->count; ii++)
          indices.push_back(base + (uint32_t)cgltf_accessor_read_index(prim->indices, ii));
      } else {
        for (size_t vi = 0; vi < posA->count; vi++) indices.push_back(base + (uint32_t)vi);
      }
      sub.indexCount = (uint32_t)indices.size() - sub.firstIndex;
      if (sub.indexCount) model.subs.push_back(sub);
    }
  }
  (void)data;
  for (size_t i = 0; i < node->children_count; i++)
    appendNode(data, node->children[i], world, verts, indices, model, dimKit);
}

}  // namespace nassets
