// native_skin.h — 蒙皮模型加载与骨骼动画采样（士兵 Enemy_2Legs_Gun.glb 用）
// 基于 cgltf：解析 skin（joints+逆绑定矩阵）、animation（TRS 通道+线性插值采样），
// 每帧算出关节矩阵供顶点蒙皮着色器使用。只做游戏需要的子集：单 skin、线性插值。
#pragma once
#include <android/log.h>
#include <GLES3/gl3.h>
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <map>
#include <string>
#include <vector>
#include "vendor/cgltf.h"

namespace nskin {

struct SkinVertex {
  float px, py, pz, nx, ny, nz, u, v;
  float jw[4];
  uint16_t joints[4];
};
struct SkinSub {
  uint32_t firstIndex = 0, indexCount = 0;
  float color[4] = {1,1,1,1};
  float metal = 0.3f, rough = 0.6f;
  float emissive[3] = {0,0,0};
};

struct Channel {
  int node = -1;
  int path = 0;  // 0=T 1=R 2=S
  int sampler = -1;
};
struct Sampler {
  std::vector<float> times;
  std::vector<float> values;  // T/S: 3 floats, R: 4 floats per key
  int stride = 3;
};
struct Clip {
  std::string name;
  float duration = 0;
  std::vector<Channel> channels;
  std::vector<Sampler> samplers;
};

struct NodeInfo {
  int parent = -1;
  float t[3] = {0,0,0};
  float r[4] = {0,0,0,1};
  float s[3] = {1,1,1};
  bool hasMatrix = false;
  float matrix[16] = {1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1};
};

struct SkinnedModel {
  GLuint vao = 0, vbo = 0, ebo = 0;
  std::vector<SkinSub> subs;
  std::vector<NodeInfo> nodes;         // cgltf node 索引 → 信息
  std::vector<int> nodeOrder;          // 父先于子的遍历序
  std::vector<int> joints;             // skin joints（cgltf node 索引）
  std::vector<std::vector<float>> ibms;  // 每关节 16 floats
  std::map<std::string, Clip> clips;   // 以动画名（或 |后缀）索引
  float height = 1.8f;                 // bind pose 包围盒高度（缩放对齐用）
  bool ok = false;
};

inline void mulM(const float* a, const float* b, float* out) {
  for (int c = 0; c < 4; c++) for (int r = 0; r < 4; r++) {
    float s = 0; for (int k = 0; k < 4; k++) s += a[k*4+r] * b[c*4+k];
    out[c*4+r] = s;
  }
}
inline void composeTRS(const float* t, const float* q, const float* s, float* out) {
  float x=q[0], y=q[1], z=q[2], w=q[3];
  float x2=x+x, y2=y+y, z2=z+z;
  float xx=x*x2, xy=x*y2, xz=x*z2, yy=y*y2, yz=y*z2, zz=z*z2, wx=w*x2, wy=w*y2, wz=w*z2;
  out[0]=(1-(yy+zz))*s[0]; out[1]=(xy+wz)*s[0]; out[2]=(xz-wy)*s[0]; out[3]=0;
  out[4]=(xy-wz)*s[1]; out[5]=(1-(xx+zz))*s[1]; out[6]=(yz+wx)*s[1]; out[7]=0;
  out[8]=(xz+wy)*s[2]; out[9]=(yz-wx)*s[2]; out[10]=(1-(xx+yy))*s[2]; out[11]=0;
  out[12]=t[0]; out[13]=t[1]; out[14]=t[2]; out[15]=1;
}

// 从 accessor 原始内存读 vec4（处理 ubyte/ushort/float、归一化）
inline void readJointVec(const cgltf_accessor* acc, size_t i, float* out4, bool isJoint) {
  const cgltf_buffer_view* bv = acc->buffer_view;
  const uint8_t* base = (const uint8_t*)bv->buffer->data + bv->offset + acc->offset;
  size_t stride = acc->stride;
  const uint8_t* p = base + i * stride;
  int n = isJoint ? 4 : 4;
  for (int c = 0; c < n; c++) {
    switch (acc->component_type) {
      case cgltf_component_type_r_8u: out4[c] = ((const uint8_t*)p)[c] / (isJoint ? 1.f : 255.f); break;
      case cgltf_component_type_r_16u: out4[c] = ((const uint16_t*)p)[c] / (isJoint ? 1.f : 65535.f); break;
      case cgltf_component_type_r_32f: out4[c] = ((const float*)p)[c]; break;
      default: out4[c] = 0; break;
    }
  }
}

struct AssetReader {
  virtual bool read(const char* path, std::vector<uint8_t>& out) = 0;
  virtual ~AssetReader() = default;
};

inline SkinnedModel load(AssetReader& reader, const char* path) {
  SkinnedModel model;
  std::vector<uint8_t> bytes;
  if (!reader.read(path, bytes) || bytes.empty()) return model;
  cgltf_options opts{};
  cgltf_data* data = nullptr;
  if (cgltf_parse(&opts, bytes.data(), bytes.size(), &data) != cgltf_result_success) return model;
  if (cgltf_load_buffers(&opts, data, nullptr) != cgltf_result_success) { cgltf_free(data); return model; }

  model.nodes.resize(data->nodes_count);
  for (size_t i = 0; i < data->nodes_count; i++) {
    const cgltf_node* n = &data->nodes[i];
    NodeInfo& info = model.nodes[i];
    info.parent = n->parent ? (int)(n->parent - data->nodes) : -1;
    if (n->has_translation) memcpy(info.t, n->translation, sizeof(info.t));
    if (n->has_rotation) memcpy(info.r, n->rotation, sizeof(info.r));
    if (n->has_scale) memcpy(info.s, n->scale, sizeof(info.s));
    if (n->has_matrix) { info.hasMatrix = true; memcpy(info.matrix, n->matrix, sizeof(info.matrix)); }
  }
  // 遍历序（父先于子）
  std::vector<int> stack;
  if (data->scene) for (size_t i = 0; i < data->scene->nodes_count; i++)
    stack.push_back((int)(data->scene->nodes[i] - data->nodes));
  while (!stack.empty()) {
    int cur = stack.back(); stack.pop_back();
    model.nodeOrder.push_back(cur);
    const cgltf_node* n = &data->nodes[cur];
    for (size_t c = 0; c < n->children_count; c++) stack.push_back((int)(n->children[c] - data->nodes));
  }

  // skin
  if (data->skins_count > 0) {
    const cgltf_skin* skin = &data->skins[0];
    for (size_t j = 0; j < skin->joints_count; j++) {
      model.joints.push_back((int)(skin->joints[j] - data->nodes));
      float ibm[16] = {1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1};
      if (skin->inverse_bind_matrices) {
        float vals[16];
        for (int k = 0; k < 16; k++) {
          float v = 0; cgltf_accessor_read_float(skin->inverse_bind_matrices, j * 16 + k, &v, 1);
          vals[k] = v;
        }
        memcpy(ibm, vals, sizeof(ibm));
      }
      model.ibms.emplace_back(ibm, ibm + 16);
    }
  }

  // 动画
  for (size_t a = 0; a < data->animations_count; a++) {
    const cgltf_animation* anim = &data->animations[a];
    Clip clip;
    clip.name = anim->name ? anim->name : "";
    for (size_t s = 0; s < anim->samplers_count; s++) {
      const cgltf_animation_sampler* smp = &anim->samplers[s];
      Sampler out;
      out.stride = (smp->output->type == cgltf_type_vec4) ? 4 : 3;
      out.times.resize(smp->input->count);
      for (size_t k = 0; k < smp->input->count; k++) cgltf_accessor_read_float(smp->input, k, &out.times[k], 1);
      out.values.resize(smp->output->count * out.stride);
      for (size_t k = 0; k < smp->output->count; k++) cgltf_accessor_read_float(smp->output, k, &out.values[k * out.stride], out.stride);
      if (!out.times.empty()) clip.duration = std::max(clip.duration, out.times.back());
      clip.samplers.push_back(std::move(out));
    }
    for (size_t c = 0; c < anim->channels_count; c++) {
      const cgltf_animation_channel* ch = &anim->channels[c];
      if (!ch->target_node) continue;
      Channel out;
      out.node = (int)(ch->target_node - data->nodes);
      out.sampler = (int)(ch->sampler - anim->samplers);
      out.path = ch->target_path == cgltf_animation_path_type_rotation ? 1
               : ch->target_path == cgltf_animation_path_type_scale ? 2 : 0;
      clip.channels.push_back(out);
    }
    std::string key = clip.name;
    model.clips[key] = clip;
    // 也按 | 后缀建索引（CharacterArmature|Idle → Idle），和网页版 endsWith 查找一致
    auto pos = key.rfind('|');
    if (pos != std::string::npos) model.clips[key.substr(pos + 1)] = clip;
  }

  // 网格（蒙皮顶点）
  std::vector<SkinVertex> verts;
  std::vector<uint32_t> indices;
  float bmin[3] = {1e9f, 1e9f, 1e9f}, bmax[3] = {-1e9f, -1e9f, -1e9f};
  std::vector<float> nodeWorld(data->nodes_count * 16);
  {
    std::vector<NodeInfo> pose = model.nodes;
    for (int ni : model.nodeOrder) {
      float local[16];
      if (pose[ni].hasMatrix) memcpy(local, pose[ni].matrix, sizeof(local));
      else composeTRS(pose[ni].t, pose[ni].r, pose[ni].s, local);
      float* w = &nodeWorld[ni * 16];
      int p = pose[ni].parent;
      if (p >= 0) mulM(&nodeWorld[p * 16], local, w); else memcpy(w, local, sizeof(local));
    }
  }
  for (size_t ni = 0; ni < data->nodes_count; ni++) {
    const cgltf_node* node = &data->nodes[ni];
    if (!node->mesh) continue;
    const float* world = &nodeWorld[ni * 16];
    for (size_t p = 0; p < node->mesh->primitives_count; p++) {
      const cgltf_primitive* prim = &node->mesh->primitives[p];
      const cgltf_accessor *posA = nullptr, *nrmA = nullptr, *uvA = nullptr, *jA = nullptr, *wA = nullptr;
      for (size_t ai = 0; ai < prim->attributes_count; ai++) {
        auto& at = prim->attributes[ai];
        if (at.type == cgltf_attribute_type_position) posA = at.data;
        else if (at.type == cgltf_attribute_type_normal) nrmA = at.data;
        else if (at.type == cgltf_attribute_type_texcoord) uvA = at.data;
        else if (at.type == cgltf_attribute_type_joints) jA = at.data;
        else if (at.type == cgltf_attribute_type_weights) wA = at.data;
      }
      if (!posA) continue;
      SkinSub sub;
      sub.firstIndex = (uint32_t)indices.size();
      if (prim->material && prim->material->has_pbr_metallic_roughness) {
        const float* c = prim->material->pbr_metallic_roughness.base_color_factor;
        sub.color[0]=c[0]; sub.color[1]=c[1]; sub.color[2]=c[2]; sub.color[3]=c[3];
        sub.metal = prim->material->pbr_metallic_roughness.metallic_factor;
        sub.rough = prim->material->pbr_metallic_roughness.roughness_factor;
        // 网页版：Eye 材质改自发光红（0xff2a10 × 2.2）
        if (prim->material->name && std::strcmp(prim->material->name, "Eye") == 0) {
          sub.emissive[0] = 2.2f; sub.emissive[1] = 0.36f; sub.emissive[2] = 0.14f;
        }
      }
      uint32_t base = (uint32_t)verts.size();
      for (size_t vi = 0; vi < posA->count; vi++) {
        float pos[3] = {0,0,0}, nrm[3] = {0,1,0}, uv[2] = {0,0};
        cgltf_accessor_read_float(posA, vi, pos, 3);
        if (nrmA) cgltf_accessor_read_float(nrmA, vi, nrm, 3);
        if (uvA) cgltf_accessor_read_float(uvA, vi, uv, 2);
        // bind pose 世界坐标（原样烘焙，关节矩阵以同一世界空间定义，蒙皮后还原）
        float wp[3] = {
          world[0]*pos[0] + world[4]*pos[1] + world[8]*pos[2] + world[12],
          world[1]*pos[0] + world[5]*pos[1] + world[9]*pos[2] + world[13],
          world[2]*pos[0] + world[6]*pos[1] + world[10]*pos[2] + world[14]};
        float wn[3] = {
          world[0]*nrm[0] + world[4]*nrm[1] + world[8]*nrm[2],
          world[1]*nrm[0] + world[5]*nrm[1] + world[9]*nrm[2],
          world[2]*nrm[0] + world[6]*nrm[1] + world[10]*nrm[2]};
        for (int k = 0; k < 3; k++) { bmin[k] = std::min(bmin[k], wp[k]); bmax[k] = std::max(bmax[k], wp[k]); }
        SkinVertex v{};
        v.px=wp[0]; v.py=wp[1]; v.pz=wp[2]; v.nx=wn[0]; v.ny=wn[1]; v.nz=wn[2]; v.u=uv[0]; v.v=uv[1];
        float jv[4] = {0,0,0,0}, wv[4] = {0,0,0,0};
        if (jA) readJointVec(jA, vi, jv, true);
        if (wA) readJointVec(wA, vi, wv, false);
        for (int k = 0; k < 4; k++) { v.joints[k] = (uint16_t)jv[k]; v.jw[k] = wv[k]; }
        verts.push_back(v);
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
  cgltf_free(data);
  if (verts.empty() || model.joints.empty()) return model;
  model.height = bmax[1] - bmin[1];

  glGenVertexArrays(1, &model.vao);
  glGenBuffers(1, &model.vbo);
  glGenBuffers(1, &model.ebo);
  glBindVertexArray(model.vao);
  glBindBuffer(GL_ARRAY_BUFFER, model.vbo);
  glBufferData(GL_ARRAY_BUFFER, verts.size() * sizeof(SkinVertex), verts.data(), GL_STATIC_DRAW);
  glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, model.ebo);
  glBufferData(GL_ELEMENT_ARRAY_BUFFER, indices.size() * sizeof(uint32_t), indices.data(), GL_STATIC_DRAW);
  glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, sizeof(SkinVertex), (void*)0);
  glEnableVertexAttribArray(1); glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, sizeof(SkinVertex), (void*)(3*sizeof(float)));
  glEnableVertexAttribArray(2); glVertexAttribPointer(2, 2, GL_FLOAT, GL_FALSE, sizeof(SkinVertex), (void*)(6*sizeof(float)));
  glEnableVertexAttribArray(3); glVertexAttribPointer(3, 4, GL_FLOAT, GL_FALSE, sizeof(SkinVertex), (void*)(8*sizeof(float)));
  glEnableVertexAttribArray(4); glVertexAttribIPointer(4, 4, GL_UNSIGNED_SHORT, sizeof(SkinVertex), (void*)(12*sizeof(float)));
  glBindVertexArray(0);
  model.ok = true;
  __android_log_print(ANDROID_LOG_INFO, "OutpostNative", "skinned model ok: joints=%zu clips=%zu height=%.2f",
                      model.joints.size(), model.clips.size(), model.height);
  return model;
}

// 采样动画 → 写出 joints*16 floats 的关节矩阵（modelMatrix 由调用方再左乘）
inline void pose(const SkinnedModel& model, const std::string& clipName, float time, float* outJointMats) {
  std::vector<NodeInfo> pose = model.nodes;
  auto it = model.clips.find(clipName);
  if (it != model.clips.end()) {
    const Clip& clip = it->second;
    float t = clip.duration > 0 ? std::fmod(time, clip.duration) : 0;
    for (const Channel& ch : clip.channels) {
      if (ch.node < 0 || ch.sampler < 0) continue;
      const Sampler& s = clip.samplers[ch.sampler];
      if (s.times.empty()) continue;
      size_t k = 0;
      while (k + 1 < s.times.size() && s.times[k + 1] < t) k++;
      size_t k2 = std::min(k + 1, s.times.size() - 1);
      float span = s.times[k2] - s.times[k];
      float f = span > 1e-6f ? (t - s.times[k]) / span : 0.f;
      const float* a = &s.values[k * s.stride];
      const float* b = &s.values[k2 * s.stride];
      NodeInfo& n = pose[ch.node];
      if (ch.path == 0) { for (int i = 0; i < 3; i++) n.t[i] = a[i] + (b[i] - a[i]) * f; }
      else if (ch.path == 2) { for (int i = 0; i < 3; i++) n.s[i] = a[i] + (b[i] - a[i]) * f; }
      else {
        // 四元数 slerp（近似 nlerp，游戏够用）
        float q[4];
        float d = a[0]*b[0] + a[1]*b[1] + a[2]*b[2] + a[3]*b[3];
        float sgn = d < 0 ? -1.f : 1.f;
        for (int i = 0; i < 4; i++) q[i] = a[i] + (b[i] * sgn - a[i]) * f;
        float l = std::sqrt(q[0]*q[0] + q[1]*q[1] + q[2]*q[2] + q[3]*q[3]);
        if (l > 1e-6f) for (int i = 0; i < 4; i++) q[i] /= l;
        memcpy(n.r, q, sizeof(q));
      }
    }
  }
  std::vector<float> world(model.nodes.size() * 16);
  for (int ni : model.nodeOrder) {
    float local[16];
    if (pose[ni].hasMatrix) memcpy(local, pose[ni].matrix, sizeof(local));
    else composeTRS(pose[ni].t, pose[ni].r, pose[ni].s, local);
    float* w = &world[ni * 16];
    int p = pose[ni].parent;
    if (p >= 0) mulM(&world[p * 16], local, w); else memcpy(w, local, sizeof(local));
  }
  for (size_t j = 0; j < model.joints.size(); j++) {
    float tmp[16];
    mulM(&world[model.joints[j] * 16], model.ibms[j].data(), tmp);
    memcpy(outJointMats + j * 16, tmp, sizeof(tmp));
  }
}

}  // namespace nskin
