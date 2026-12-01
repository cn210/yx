// native_engine.cpp — OUTPOST 07 原生 C++ 渲染引擎（N1b：真实关卡与画面对齐）
//
// 执行环境在应用进程内（NDK + EGL/OpenGL ES 3），WebView 与 Godot 都不参与显示。
// 自己持有 EGL 上下文：Surface 销毁/重建、切后台回来，渲染线程自己 teardown+recreate，
// 不存在 WebView 版"GPU 进程被回收 → 上下文丢失卡恢复页"的问题。
//
// N1b 已对齐网页版的：
//   - 关卡摆放 1:1 复刻 LevelBuilder（围墙/平台/地砖/掩体墙/立柱/货箱/货架/终端/楼梯/门）
//   - 4 套 PBR 贴图（地面/混凝土/砖墙/金属：color+normal+roughness）世界空间平面 UV
//   - HDRI 天空（同一张 puresky .hdr）+ 太阳方向光（同方位角/高度角/暖色）+ 半球环境光
//   - 2048 方向光阴影贴图（跟随玩家）、雾效（同 near/far/颜色）、ACES 色调映射 + sRGB
// 待后续里程碑：敌人（含骨骼动画）、武器视图模型、射击/物理/粒子/弹孔、Bloom/GTAO、音效、HUD/菜单。

#include <jni.h>
#include <android/asset_manager.h>
#include <android/asset_manager_jni.h>
#include <android/native_window.h>
#include <android/native_window_jni.h>
#include <android/log.h>
#include <EGL/egl.h>
#include <GLES3/gl3.h>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <mutex>
#include <string>
#include <thread>
#include <vector>
#include "native_assets.h"

#define LOG_TAG "OutpostNative"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, __VA_ARGS__)

// ---------------------------------------------------------------- 数学
struct Mat4 {
  float m[16];
  static Mat4 identity() { Mat4 r{}; r.m[0]=r.m[5]=r.m[10]=r.m[15]=1.f; return r; }
};
static Mat4 perspective(float fovY, float aspect, float nearZ, float farZ) {
  Mat4 r{}; float f = 1.f / std::tan(fovY * 0.5f);
  r.m[0] = f / aspect; r.m[5] = f;
  r.m[10] = (farZ + nearZ) / (nearZ - farZ); r.m[11] = -1.f;
  r.m[14] = 2.f * farZ * nearZ / (nearZ - farZ);
  return r;
}
static Mat4 ortho(float l, float rgt, float b, float t, float n, float f) {
  Mat4 r = Mat4::identity();
  r.m[0] = 2/(rgt-l); r.m[5] = 2/(t-b); r.m[10] = -2/(f-n);
  r.m[12] = -(rgt+l)/(rgt-l); r.m[13] = -(t+b)/(t-b); r.m[14] = -(f+n)/(f-n);
  return r;
}
static Mat4 mul(const Mat4& a, const Mat4& b) {
  Mat4 r{};
  for (int c = 0; c < 4; c++) for (int row = 0; row < 4; row++) {
    float s = 0; for (int k = 0; k < 4; k++) s += a.m[k*4+row] * b.m[c*4+k];
    r.m[c*4+row] = s;
  }
  return r;
}
static Mat4 translate(float x, float y, float z) { Mat4 r = Mat4::identity(); r.m[12]=x; r.m[13]=y; r.m[14]=z; return r; }
static Mat4 scaleM(float x, float y, float z) { Mat4 r = Mat4::identity(); r.m[0]=x; r.m[5]=y; r.m[10]=z; return r; }
static Mat4 rotY(float a) { Mat4 r = Mat4::identity(); float c=std::cos(a), s=std::sin(a); r.m[0]=c; r.m[2]=-s; r.m[8]=s; r.m[10]=c; return r; }
static Mat4 rotX(float a) { Mat4 r = Mat4::identity(); float c=std::cos(a), s=std::sin(a); r.m[5]=c; r.m[6]=s; r.m[9]=-s; r.m[10]=c; return r; }
struct V3 { float x, y, z; };
static V3 norm(V3 v) { float l = std::sqrt(v.x*v.x+v.y*v.y+v.z*v.z); return l > 1e-6f ? V3{v.x/l, v.y/l, v.z/l} : v; }
static V3 cross(V3 a, V3 b) { return {a.y*b.z-a.z*b.y, a.z*b.x-a.x*b.z, a.x*b.y-a.y*b.x}; }
static float dot(V3 a, V3 b) { return a.x*b.x + a.y*b.y + a.z*b.z; }
static Mat4 lookAt(V3 eye, V3 center, V3 up) {
  V3 f = norm({center.x-eye.x, center.y-eye.y, center.z-eye.z});
  V3 s = norm(cross(f, up));
  V3 u = cross(s, f);
  Mat4 r = Mat4::identity();
  r.m[0]=s.x; r.m[4]=s.y; r.m[8]=s.z;
  r.m[1]=u.x; r.m[5]=u.y; r.m[9]=u.z;
  r.m[2]=-f.x; r.m[6]=-f.y; r.m[10]=-f.z;
  r.m[12] = -dot(s, eye); r.m[13] = -dot(u, eye); r.m[14] = dot(f, eye);
  return r;
}

// 太阳：网页版 elevation 9° / azimuth -24° / 颜色 0xffcf9e
static const V3 kSunDir = norm({-0.398f, 0.156f, 0.902f});  // 指向太阳
static const V3 kSunColor = {1.0f, 0.812f, 0.620f};

// ---------------------------------------------------------------- 着色器
static const char* kLitVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUv;
uniform mat4 uMVP;
uniform mat4 uModel;
uniform mat4 uLightVP;
out vec3 vNormal;
out vec3 vWorld;
out vec2 vUv;
out vec4 vLightPos;
void main(){
  vec4 w = uModel * vec4(aPos, 1.0);
  vWorld = w.xyz;
  vNormal = mat3(uModel) * aNormal;
  vUv = aUv;
  vLightPos = uLightVP * w;
  gl_Position = uMVP * vec4(aPos, 1.0);
}
)GLSL";

static const char* kLitFrag = R"GLSL(#version 300 es
precision mediump float;
in vec3 vNormal;
in vec3 vWorld;
in vec2 vUv;
in vec4 vLightPos;
uniform sampler2D uColorMap;
uniform sampler2D uNormalMap;
uniform sampler2D uRoughMap;
uniform sampler2D uShadowMap;
uniform vec4 uBaseColor;
uniform float uMetalness;
uniform float uRoughness;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uCamPos;
uniform float uTexWorld;   // >0 时用世界空间平面 UV（盒体），=0 用顶点 UV（GLB）
out vec4 fragColor;

vec3 perturbNormal(vec3 n, vec3 wp, vec2 uv) {
  vec3 q0 = dFdx(wp), q1 = dFdy(wp);
  vec2 st0 = dFdx(uv), st1 = dFdy(uv);
  vec3 s = normalize(q0 * st1.t - q1 * st0.t);
  vec3 t = normalize(-q0 * st1.s + q1 * st0.s);
  vec3 mapN = texture(uNormalMap, uv).xyz * 2.0 - 1.0;
  return normalize(s * mapN.x + t * mapN.y + n * mapN.z);
}

float shadowFactor(vec4 lp) {
  vec3 p = lp.xyz / lp.w * 0.5 + 0.5;
  if (p.z > 1.0 || p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 1.0;
  float bias = 0.0006;
  float sum = 0.0;
  vec2 texel = vec2(1.0 / 2048.0);
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
    float d = texture(uShadowMap, p.xy + vec2(x, y) * texel).r;
    sum += (p.z - bias > d) ? 0.0 : 1.0;
  }
  return sum / 9.0;
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main(){
  vec3 n0 = normalize(vNormal);
  vec2 uv;
  if (uTexWorld > 0.0) {
    vec3 an = abs(n0);
    if (an.y >= an.x && an.y >= an.z) uv = vWorld.xz / uTexWorld;
    else if (an.x >= an.z) uv = vWorld.zy / uTexWorld;
    else uv = vWorld.xy / uTexWorld;
  } else {
    uv = vUv;
  }
  vec3 albedo = texture(uColorMap, uv).rgb * uBaseColor.rgb;
  vec3 n = (uTexWorld > 0.0) ? perturbNormal(n0, vWorld, uv) : n0;
  float rough = clamp(texture(uRoughMap, uv).g * uRoughness, 0.05, 1.0);
  float metal = uMetalness;

  vec3 viewDir = normalize(uCamPos - vWorld);
  vec3 sun = normalize(uSunDir);
  float ndl = max(dot(n, sun), 0.0);
  float shadow = shadowFactor(vLightPos);
  vec3 hemi = mix(vec3(0.14, 0.12, 0.09), vec3(0.44, 0.58, 0.72), n.y * 0.5 + 0.5) * 0.55;
  vec3 ambSky = vec3(0.30, 0.36, 0.44) * 0.35;
  vec3 col = albedo * (hemi + ambSky + uSunColor * 3.0 * ndl * shadow * (1.0 - metal * 0.85));
  // 金属高光（简化 GGX 代用品：Blinn-Phong 按粗糙度调幂次）
  vec3 hv = normalize(sun + viewDir);
  float spec = pow(max(dot(n, hv), 0.0), mix(220.0, 18.0, rough)) * mix(0.06, 1.0, metal) * shadow * ndl;
  col += uSunColor * spec;

  float dist = length(vWorld - uCamPos);
  float fogF = smoothstep(26.0, 118.0, dist);
  col = mix(col, vec3(0.235, 0.29, 0.345) * 0.6, fogF);
  col = aces(col * 1.05);
  col = pow(col, vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}
)GLSL";

static const char* kSkyVert = R"GLSL(#version 300 es
out vec2 vNdc;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vNdc = p * 2.0 - 1.0;
  gl_Position = vec4(vNdc, 0.9999, 1.0);
}
)GLSL";
static const char* kSkyFrag = R"GLSL(#version 300 es
precision mediump float;
in vec2 vNdc;
uniform sampler2D uHdr;
uniform float uYaw;
uniform float uPitch;
uniform float uTanFov;
uniform float uAspect;
out vec4 fragColor;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec3 d = normalize(vec3(vNdc.x * uAspect * uTanFov, vNdc.y * uTanFov, -1.0));
  float cp = cos(uPitch), sp = sin(uPitch);
  d = vec3(d.x, cp * d.y - sp * d.z, sp * d.y + cp * d.z);
  float cy = cos(uYaw), sy = sin(uYaw);
  d = vec3(cy * d.x + sy * d.z, d.y, -sy * d.x + cy * d.z);
  float u = atan(d.z, d.x) / 6.2831853 + 0.5;
  float v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5;
  vec3 col = texture(uHdr, vec2(u, v)).rgb * 0.62;
  col = aces(col * 1.05);
  col = pow(col, vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}
)GLSL";

static const char* kDepthVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
uniform mat4 uMVP;
void main(){ gl_Position = uMVP * vec4(aPos, 1.0); }
)GLSL";
static const char* kDepthFrag = R"GLSL(#version 300 es
precision mediump float;
void main(){}
)GLSL";

static GLuint compile(GLenum type, const char* src) {
  GLuint s = glCreateShader(type);
  glShaderSource(s, 1, &src, nullptr);
  glCompileShader(s);
  GLint ok = 0; glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
  if (!ok) { char buf[1024]; glGetShaderInfoLog(s, sizeof(buf), nullptr, buf); LOGE("shader: %s", buf); }
  return s;
}
static GLuint linkProg(const char* vs, const char* fs) {
  GLuint p = glCreateProgram();
  GLuint a = compile(GL_VERTEX_SHADER, vs), b = compile(GL_FRAGMENT_SHADER, fs);
  glAttachShader(p, a); glAttachShader(p, b); glLinkProgram(p);
  glDeleteShader(a); glDeleteShader(b);
  GLint ok = 0; glGetProgramiv(p, GL_LINK_STATUS, &ok);
  if (!ok) { char buf[1024]; glGetProgramInfoLog(p, sizeof(buf), nullptr, buf); LOGE("link: %s", buf); }
  return p;
}

// ---------------------------------------------------------------- 引擎状态
struct TexSet { GLuint color = 0, normal = 0, rough = 0; };
struct Instance { const nassets::Model* model; Mat4 mat; float metal = 0.35f, rough = 0.55f; };

struct Engine {
  std::thread thread;
  std::atomic<bool> running{false};
  ANativeWindow* window = nullptr;
  std::mutex windowMutex;
  JavaVM* vm = nullptr;
  jobject activity = nullptr;
  AAssetManager* assets = nullptr;

  struct Input {
    float yaw = 0.f, pitch = 0.f;
    float moveX = 0.f, moveY = 0.f;
    int movePointer = -1; float moveOx = 0, moveOy = 0;
    int lookPointer = -1; float lookLx = 0, lookLy = 0;
  } input;
  std::mutex inputMutex;
  float camX = 0.f, camZ = 14.f;
  static constexpr float kEye = 1.72f;
};
static Engine g;

// 立方体顶点 pos+normal+uv（UV 在着色器里按世界坐标重算，盒体只用 pos/normal）
static const float kCube[] = {
  -0.5f,-0.5f,-0.5f, 0,0,-1, 0,0,  0.5f,-0.5f,-0.5f, 0,0,-1, 1,0,  0.5f,0.5f,-0.5f, 0,0,-1, 1,1,
  -0.5f,-0.5f,-0.5f, 0,0,-1, 0,0,  0.5f,0.5f,-0.5f, 0,0,-1, 1,1,  -0.5f,0.5f,-0.5f, 0,0,-1, 0,1,
  -0.5f,-0.5f,0.5f, 0,0,1, 0,0,  0.5f,0.5f,0.5f, 0,0,1, 1,1,  0.5f,-0.5f,0.5f, 0,0,1, 1,0,
  -0.5f,-0.5f,0.5f, 0,0,1, 0,0,  -0.5f,0.5f,0.5f, 0,0,1, 0,1,  0.5f,0.5f,0.5f, 0,0,1, 1,1,
  -0.5f,-0.5f,-0.5f, -1,0,0, 0,0,  -0.5f,0.5f,0.5f, -1,0,0, 1,1,  -0.5f,-0.5f,0.5f, -1,0,0, 1,0,
  -0.5f,-0.5f,-0.5f, -1,0,0, 0,0,  -0.5f,0.5f,-0.5f, -1,0,0, 0,1,  -0.5f,0.5f,0.5f, -1,0,0, 1,1,
  0.5f,-0.5f,-0.5f, 1,0,0, 0,0,  0.5f,-0.5f,0.5f, 1,0,0, 1,0,  0.5f,0.5f,0.5f, 1,0,0, 1,1,
  0.5f,-0.5f,-0.5f, 1,0,0, 0,0,  0.5f,0.5f,0.5f, 1,0,0, 1,1,  0.5f,0.5f,-0.5f, 1,0,0, 0,1,
  -0.5f,-0.5f,-0.5f, 0,-1,0, 0,0,  0.5f,-0.5f,0.5f, 0,-1,0, 1,1,  0.5f,-0.5f,-0.5f, 0,-1,0, 1,0,
  -0.5f,-0.5f,-0.5f, 0,-1,0, 0,0,  -0.5f,-0.5f,0.5f, 0,-1,0, 0,1,  0.5f,-0.5f,0.5f, 0,-1,0, 1,1,
  -0.5f,0.5f,-0.5f, 0,1,0, 0,0,  0.5f,0.5f,-0.5f, 0,1,0, 1,0,  0.5f,0.5f,0.5f, 0,1,0, 1,1,
  -0.5f,0.5f,-0.5f, 0,1,0, 0,0,  0.5f,0.5f,0.5f, 0,1,0, 1,1,  -0.5f,0.5f,0.5f, 0,1,0, 0,1,
};

// 关卡实例表：1:1 复刻 LevelBuilder 的 spawn 清单
static void buildInstances(const std::vector<nassets::Model>& models,
                           const std::vector<std::string>& names,
                           std::vector<Instance>& out) {
  auto find = [&](const char* n) -> const nassets::Model* {
    for (size_t i = 0; i < names.size(); i++) if (names[i] == n) return models[i].ok ? &models[i] : nullptr;
    return nullptr;
  };
  auto add = [&](const char* n, float x, float y, float z, float ry, float scale, float metal, float rough) {
    const nassets::Model* m = find(n);
    if (!m) return;
    Mat4 mat = mul(translate(x, y, z), mul(rotY(ry), scaleM(scale, scale, scale)));
    out.push_back({m, mat, metal, rough});
  };
  const float PLAT_Y = 0.22f, PLAT_Z = -5.f;
  // 平台地砖（四条边）
  for (int i = -3; i <= 3; i++) {
    float off = i * 2.0f;
    const char* tile = (i % 2) ? "FloorTile_Basic" : "FloorTile_Basic2";
    add(tile, off, PLAT_Y, PLAT_Z - 6.2f, 0, 1, 0.18f, 0.72f);
    add(tile, off, PLAT_Y, PLAT_Z + 6.2f, 0, 1, 0.18f, 0.72f);
    add(tile, -6.2f, PLAT_Y, PLAT_Z + off, 0, 1, 0.18f, 0.72f);
    add(tile, 6.2f, PLAT_Y, PLAT_Z + off, 0, 1, 0.18f, 0.72f);
  }
  // 掩体墙
  add("Wall_1", -10.4f, 0, PLAT_Z - 3.0f, 1.5708f, 1, 0.25f, 0.62f);
  add("Wall_1", -10.4f, 0, PLAT_Z + 1.0f, 1.5708f, 1, 0.25f, 0.62f);
  add("Wall_3", 10.4f, 0, PLAT_Z - 3.0f, -1.5708f, 1, 0.25f, 0.62f);
  add("Wall_3", 10.4f, 0, PLAT_Z + 1.0f, -1.5708f, 1, 0.25f, 0.62f);
  add("Wall_4", -2.0f, 0, -15.0f, 0, 1, 0.25f, 0.62f);
  add("Wall_4", 2.0f, 0, -15.0f, 0, 1, 0.25f, 0.62f);
  // 立柱 / 楼梯 / 门
  add("Column_3", -9.4f, 0, PLAT_Z - 7.6f, 0, 1, 0.4f, 0.45f);
  add("Column_3", 9.4f, 0, PLAT_Z - 7.6f, 0, 1, 0.4f, 0.45f);
  add("Column_1", -9.4f, 0, PLAT_Z + 5.6f, 0, 1, 0.4f, 0.45f);
  add("Column_1", 9.4f, 0, PLAT_Z + 5.6f, 0, 1, 0.4f, 0.45f);
  add("Staircase", -16.4f, 0, -6.0f, 1.5708f, 1, 0.35f, 0.55f);
  add("Door_Single", 0, 0, -23.2f, 0, 1.3f, 0.3f, 0.5f);
  // 货箱
  struct C { const char* k; float x, z, r; };
  const C crates[] = {
    {"Props_Crate", -5.2f, -11.4f, 0.35f}, {"Props_Crate", -4.4f, -11.9f, 1.1f},
    {"Props_CrateLong", -6.6f, -12.6f, 0.15f}, {"Props_Crate", 5.6f, -12.2f, -0.4f},
    {"Props_CrateLong", 7.4f, -11.2f, 1.35f}, {"Props_Crate", 14.2f, 2.6f, 0.6f},
    {"Props_Crate", -14.6f, 6.4f, -0.9f}, {"Props_CrateLong", 0.0f, 11.0f, 0.1f},
    {"Props_Crate", -8.8f, 9.6f, 0.8f},
  };
  for (auto& c : crates) add(c.k, c.x, 0, c.z, c.r, 1, 0.42f, 0.48f);
  // 货架/终端/基座
  add("Props_Shelf", -19.2f, 0, -12.0f, 1.5708f, 1, 0.35f, 0.55f);
  add("Props_Shelf", 19.2f, 0, -9.0f, -1.5708f, 1, 0.35f, 0.55f);
  add("Props_Computer", -8.2f, PLAT_Y, PLAT_Z - 6.6f, 0.6f, 1, 0.35f, 0.55f);
  add("Props_Computer", 8.4f, PLAT_Y, PLAT_Z - 6.4f, -0.7f, 1, 0.35f, 0.55f);
  add("Props_Base", 0, PLAT_Y, PLAT_Z - 7.1f, 0, 1, 0.35f, 0.55f);
}

// ---------------------------------------------------------------- 渲染线程
static void renderLoop() {
  EGLDisplay display = EGL_NO_DISPLAY;
  EGLContext context = EGL_NO_CONTEXT;
  EGLSurface surface = EGL_NO_SURFACE;
  ANativeWindow* currentWindow = nullptr;

  GLuint litProg = 0, skyProg = 0, depthProg = 0;
  GLuint cubeVao = 0, cubeVbo = 0, skyVao = 0;
  GLuint shadowFbo = 0, shadowTex = 0;
  GLuint whiteTex = 0, flatNormalTex = 0;
  TexSet texGround, texConcrete, texBrick, texMetal;
  GLuint hdrTex = 0;
  std::vector<nassets::Model> models;
  std::vector<Instance> instances;
  bool assetsLoaded = false;

  GLint uLitMVP = -1, uLitModel = -1, uLitLightVP = -1, uLitBase = -1, uLitMetal = -1, uLitRough = -1, uLitTexWorld = -1, uLitCam = -1;
  GLint uSkyYaw = -1, uSkyPitch = -1, uSkyTan = -1, uSkyAspect = -1;
  GLint uDepthMVP = -1;

  auto teardownGL = [&]() {
    if (display != EGL_NO_DISPLAY) {
      eglMakeCurrent(display, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT);
      // GL 对象随上下文销毁自动失效，只需删 EGL 侧
      if (surface != EGL_NO_SURFACE) eglDestroySurface(display, surface);
      if (context != EGL_NO_CONTEXT) eglDestroyContext(display, context);
      eglTerminate(display);
    }
    display = EGL_NO_DISPLAY; context = EGL_NO_CONTEXT; surface = EGL_NO_SURFACE;
    litProg = skyProg = depthProg = 0; currentWindow = nullptr; assetsLoaded = false;
    models.clear(); instances.clear();
  };

  auto loadAssets = [&]() {
    using namespace nassets;
    auto loadSet = [&](const char* dir) {
      TexSet s;
      std::string base = std::string("www/assets/textures/") + dir + "/";
      s.color = loadImageTex(g.assets, (base + "color.jpg").c_str(), true);
      s.normal = loadImageTex(g.assets, (base + "normal.jpg").c_str(), false);
      s.rough = loadImageTex(g.assets, (base + "roughness.jpg").c_str(), false);
      return s;
    };
    texGround = loadSet("ground");
    texConcrete = loadSet("concrete");
    texBrick = loadSet("brick");
    texMetal = loadSet("metal");
    hdrTex = loadHdrTex(g.assets, "www/assets/hdri/puresky_evening_srgb.hdr");

    const char* names[] = {"Wall_1", "Wall_3", "Wall_4", "FloorTile_Basic", "FloorTile_Basic2",
      "Column_1", "Column_3", "Props_Crate", "Props_CrateLong", "Props_Shelf",
      "Props_Computer", "Staircase", "Door_Single", "Props_Base"};
    std::vector<std::string> nameList;
    for (auto* n : names) {
      std::string path = std::string("www/assets/models/modular/") + n + ".glb";
      models.push_back(loadGlb(g.assets, path.c_str()));
      nameList.emplace_back(n);
    }
    buildInstances(models, nameList, instances);
    LOGI("assets: instances=%zu hdr=%u groundTex=%u", instances.size(), hdrTex, texGround.color);
    assetsLoaded = true;
  };

  auto setupGL = [&](ANativeWindow* win) -> bool {
    display = eglGetDisplay(EGL_DEFAULT_DISPLAY);
    if (display == EGL_NO_DISPLAY || !eglInitialize(display, nullptr, nullptr)) return false;
    const EGLint cfgAttrs[] = {EGL_SURFACE_TYPE, EGL_WINDOW_BIT, EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT,
                               EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8, EGL_DEPTH_SIZE, 16, EGL_NONE};
    EGLConfig cfg; EGLint num = 0;
    if (!eglChooseConfig(display, cfgAttrs, &cfg, 1, &num) || num < 1) return false;
    const EGLint ctxAttrs[] = {EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE};
    context = eglCreateContext(display, cfg, EGL_NO_CONTEXT, ctxAttrs);
    if (context == EGL_NO_CONTEXT) return false;
    surface = eglCreateWindowSurface(display, cfg, win, nullptr);
    if (surface == EGL_NO_SURFACE) return false;
    if (!eglMakeCurrent(display, surface, surface, context)) return false;

    litProg = linkProg(kLitVert, kLitFrag);
    skyProg = linkProg(kSkyVert, kSkyFrag);
    depthProg = linkProg(kDepthVert, kDepthFrag);
    uLitMVP = glGetUniformLocation(litProg, "uMVP");
    uLitModel = glGetUniformLocation(litProg, "uModel");
    uLitLightVP = glGetUniformLocation(litProg, "uLightVP");
    uLitBase = glGetUniformLocation(litProg, "uBaseColor");
    uLitMetal = glGetUniformLocation(litProg, "uMetalness");
    uLitRough = glGetUniformLocation(litProg, "uRoughness");
    uLitTexWorld = glGetUniformLocation(litProg, "uTexWorld");
    uLitCam = glGetUniformLocation(litProg, "uCamPos");
    glUseProgram(litProg);
    glUniform1i(glGetUniformLocation(litProg, "uColorMap"), 0);
    glUniform1i(glGetUniformLocation(litProg, "uNormalMap"), 1);
    glUniform1i(glGetUniformLocation(litProg, "uRoughMap"), 2);
    glUniform1i(glGetUniformLocation(litProg, "uShadowMap"), 3);
    glUniform3f(glGetUniformLocation(litProg, "uSunDir"), kSunDir.x, kSunDir.y, kSunDir.z);
    glUniform3f(glGetUniformLocation(litProg, "uSunColor"), kSunColor.x, kSunColor.y, kSunColor.z);
    uSkyYaw = glGetUniformLocation(skyProg, "uYaw");
    uSkyPitch = glGetUniformLocation(skyProg, "uPitch");
    uSkyTan = glGetUniformLocation(skyProg, "uTanFov");
    uSkyAspect = glGetUniformLocation(skyProg, "uAspect");
    glUseProgram(skyProg);
    glUniform1i(glGetUniformLocation(skyProg, "uHdr"), 0);
    uDepthMVP = glGetUniformLocation(depthProg, "uMVP");

    // 立方体
    glGenVertexArrays(1, &cubeVao);
    glGenBuffers(1, &cubeVbo);
    glBindVertexArray(cubeVao);
    glBindBuffer(GL_ARRAY_BUFFER, cubeVbo);
    glBufferData(GL_ARRAY_BUFFER, sizeof(kCube), kCube, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)0);
    glEnableVertexAttribArray(1); glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(3 * sizeof(float)));
    glEnableVertexAttribArray(2); glVertexAttribPointer(2, 2, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(6 * sizeof(float)));
    glBindVertexArray(0);
    // 天空全屏三角形（顶点在着色器里由 aPos 直接生成）
    glGenVertexArrays(1, &skyVao);
    // 兜底纹理
    const uint8_t whitePx[4] = {255, 255, 255, 255};
    whiteTex = nassets::makeTex(whitePx, 1, 1, false);
    const uint8_t flatN[4] = {128, 128, 255, 255};
    flatNormalTex = nassets::makeTex(flatN, 1, 1, false);
    // 阴影贴图
    glGenTextures(1, &shadowTex);
    glBindTexture(GL_TEXTURE_2D, shadowTex);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_DEPTH_COMPONENT24, 2048, 2048, 0, GL_DEPTH_COMPONENT, GL_UNSIGNED_INT, nullptr);
    glGenFramebuffers(1, &shadowFbo);
    glBindFramebuffer(GL_FRAMEBUFFER, shadowFbo);
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_TEXTURE_2D, shadowTex, 0);
    { GLenum none = GL_NONE; glDrawBuffers(1, &none); } glReadBuffer(GL_NONE);
    glBindFramebuffer(GL_FRAMEBUFFER, 0);

    glEnable(GL_DEPTH_TEST);
    loadAssets();
    currentWindow = win;
    LOGI("EGL context + N1b assets ready");
    return true;
  };

  auto last = std::chrono::steady_clock::now();
  int frames = 0;
  auto fpsLast = last;
  JNIEnv* env = nullptr;
  if (g.vm) g.vm->AttachCurrentThread(&env, nullptr);

  while (g.running) {
    ANativeWindow* win = nullptr;
    { std::lock_guard<std::mutex> lk(g.windowMutex); win = g.window; }
    if (win != currentWindow) {
      teardownGL();
      if (win && !setupGL(win)) { std::this_thread::sleep_for(std::chrono::milliseconds(200)); continue; }
    }
    if (!currentWindow) { std::this_thread::sleep_for(std::chrono::milliseconds(50)); continue; }

    auto now = std::chrono::steady_clock::now();
    float dt = std::chrono::duration<float>(now - last).count();
    last = now;
    if (dt > 0.1f) dt = 0.1f;

    Engine::Input in;
    { std::lock_guard<std::mutex> lk(g.inputMutex); in = g.input; }
    {
      float speed = 6.0f;
      float fwdX = -std::sin(in.yaw), fwdZ = -std::cos(in.yaw);
      float rightX = -fwdZ, rightZ = fwdX;
      g.camX += (rightX * in.moveX + fwdX * -in.moveY) * speed * dt;
      g.camZ += (rightZ * in.moveX + fwdZ * -in.moveY) * speed * dt;
      g.camX = std::max(-20.5f, std::min(20.5f, g.camX));
      g.camZ = std::max(-22.5f, std::min(16.5f, g.camZ));
    }

    int32_t w = ANativeWindow_getWidth(currentWindow);
    int32_t h = ANativeWindow_getHeight(currentWindow);
    if (w <= 0 || h <= 0) { std::this_thread::sleep_for(std::chrono::milliseconds(30)); continue; }

    Mat4 proj = perspective(74.f * 3.14159f / 180.f, (float)w / (float)h, 0.08f, 260.f);
    float cp = std::cos(in.pitch), sp = std::sin(in.pitch);
    Mat4 rotXp = Mat4::identity(); rotXp.m[5]=cp; rotXp.m[6]=sp; rotXp.m[9]=-sp; rotXp.m[10]=cp;
    Mat4 view = mul(rotXp, mul(rotY(in.yaw), translate(-g.camX, -Engine::kEye, -g.camZ)));
    Mat4 vp = mul(proj, view);
    V3 camPos = {g.camX, Engine::kEye, g.camZ};

    // ---- 光源 VP（阴影相机跟随玩家，52m 正交范围与网页版一致） ----
    V3 sunPos = {camPos.x + kSunDir.x * 60.f, kSunDir.y * 60.f + 20.f, camPos.z + kSunDir.z * 60.f};
    Mat4 lightView = lookAt(sunPos, {camPos.x, 0, camPos.z}, {0, 1, 0});
    Mat4 lightVP = mul(ortho(-30, 30, -30, 30, 1, 140), lightView);

    // 几何绘制 lambda（盒体与 GLB 共用 lit 管线）
    auto drawBox = [&](const Mat4& model, const TexSet& ts, float texWorld, float metal, float rough,
                       float r, float gg, float b, bool forDepth, const Mat4& mvpBase) {
      if (forDepth) {
        Mat4 mvp = mul(mvpBase, model);
        glUniformMatrix4fv(uDepthMVP, 1, GL_FALSE, mvp.m);
        glBindVertexArray(cubeVao);
        glDrawArrays(GL_TRIANGLES, 0, 36);
        return;
      }
      glUniformMatrix4fv(uLitMVP, 1, GL_FALSE, mul(mvpBase, model).m);
      glUniformMatrix4fv(uLitModel, 1, GL_FALSE, model.m);
      glUniform4f(uLitBase, r, gg, b, 1.f);
      glUniform1f(uLitMetal, metal);
      glUniform1f(uLitRough, rough);
      glUniform1f(uLitTexWorld, texWorld);
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, ts.color ? ts.color : whiteTex);
      glActiveTexture(GL_TEXTURE1); glBindTexture(GL_TEXTURE_2D, ts.normal ? ts.normal : flatNormalTex);
      glActiveTexture(GL_TEXTURE2); glBindTexture(GL_TEXTURE_2D, ts.rough ? ts.rough : whiteTex);
      glBindVertexArray(cubeVao);
      glDrawArrays(GL_TRIANGLES, 0, 36);
    };
    auto drawInstances = [&](bool forDepth, const Mat4& mvpBase) {
      for (const Instance& inst : instances) {
        if (!inst.model) continue;
        const nassets::Model& m = *inst.model;
        if (!forDepth) {
          glUniformMatrix4fv(uLitMVP, 1, GL_FALSE, mul(mvpBase, inst.mat).m);
          glUniformMatrix4fv(uLitModel, 1, GL_FALSE, inst.mat.m);
          glUniform1f(uLitMetal, inst.metal);
          glUniform1f(uLitRough, inst.rough);
          glUniform1f(uLitTexWorld, 0.f);
          glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, whiteTex);
          glActiveTexture(GL_TEXTURE1); glBindTexture(GL_TEXTURE_2D, flatNormalTex);
          glActiveTexture(GL_TEXTURE2); glBindTexture(GL_TEXTURE_2D, whiteTex);
        } else {
          glUniformMatrix4fv(uDepthMVP, 1, GL_FALSE, mul(mvpBase, inst.mat).m);
        }
        glBindVertexArray(m.vao);
        for (const auto& sub : m.subs) {
          if (!forDepth) glUniform4f(uLitBase, sub.color[0], sub.color[1], sub.color[2], sub.color[3]);
          glDrawElements(GL_TRIANGLES, sub.indexCount, GL_UNSIGNED_INT, (void*)(uintptr_t)(sub.firstIndex * 4));
        }
      }
    };
    // 大地盒/围墙/平台等纹理盒体清单
    struct TB { Mat4 model; const TexSet* ts; float texWorld, metal, rough; };
    auto texBoxes = [&]() {
      std::vector<TB> v;
      auto box = [&](float cx, float cy, float cz, float sx, float sy, float sz, const TexSet* ts, float tw, float metal, float rough) {
        v.push_back({mul(translate(cx, cy, cz), scaleM(sx, sy, sz)), ts, tw, metal, rough});
      };
      box(0, -0.05f, -3, 44, 0.1f, 42, &texGround, 7.f, 0.0f, 0.95f);
      box(0, 1.8f, -24, 44, 3.6f, 0.5f, &texBrick, 5.f, 0.02f, 0.96f);
      box(0, 1.8f, 18, 44, 3.6f, 0.5f, &texBrick, 5.f, 0.02f, 0.96f);
      box(-22, 1.8f, -3, 0.5f, 3.6f, 42, &texBrick, 5.f, 0.02f, 0.96f);
      box(22, 1.8f, -3, 0.5f, 3.6f, 42, &texBrick, 5.f, 0.02f, 0.96f);
      box(0, 0.11f, -5, 16, 0.22f, 16, &texConcrete, 5.f, 0.05f, 0.9f);
      // 坡道（PLATFORM 南侧，网页版 rotX -atan2(0.22,3.6)）
      Mat4 ramp = mul(translate(0, 0.11f, 3.75f), rotX(-std::atan2(0.22f, 3.6f)));
      ramp = mul(ramp, scaleM(4.2f, 0.16f, 3.6f));
      v.push_back({ramp, &texConcrete, 5.f, 0.05f, 0.9f});
      return v;
    };

    // ================= 阴影 pass =================
    glBindFramebuffer(GL_FRAMEBUFFER, shadowFbo);
    glViewport(0, 0, 2048, 2048);
    glClear(GL_DEPTH_BUFFER_BIT);
    glUseProgram(depthProg);
    {
      auto boxes = texBoxes();
      for (auto& b : boxes) drawBox(b.model, *b.ts, b.texWorld, b.metal, b.rough, 1, 1, 1, true, lightVP);
      drawInstances(true, lightVP);
    }
    glBindFramebuffer(GL_FRAMEBUFFER, 0);

    // ================= 主 pass =================
    glViewport(0, 0, w, h);
    // 天空
    if (hdrTex) {
      glDisable(GL_DEPTH_TEST);
      glUseProgram(skyProg);
      glUniform1f(uSkyYaw, in.yaw);
      glUniform1f(uSkyPitch, in.pitch);
      glUniform1f(uSkyTan, std::tan(74.f * 3.14159f / 360.f));
      glUniform1f(uSkyAspect, (float)w / (float)h);
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, hdrTex);
      glBindVertexArray(skyVao);
      glDrawArrays(GL_TRIANGLES, 0, 3);
      glEnable(GL_DEPTH_TEST);
    } else {
      glClearColor(0.24f, 0.29f, 0.35f, 1.f);
    }
    glClear(GL_DEPTH_BUFFER_BIT | (hdrTex ? 0 : GL_COLOR_BUFFER_BIT));

    glUseProgram(litProg);
    glUniformMatrix4fv(uLitLightVP, 1, GL_FALSE, lightVP.m);
    glUniform3f(uLitCam, camPos.x, camPos.y, camPos.z);
    glActiveTexture(GL_TEXTURE3); glBindTexture(GL_TEXTURE_2D, shadowTex);
    {
      auto boxes = texBoxes();
      for (auto& b : boxes) drawBox(b.model, *b.ts, b.texWorld, b.metal, b.rough, 1, 1, 1, false, vp);
      drawInstances(false, vp);
    }

    if (!eglSwapBuffers(display, surface)) {
      EGLint err = eglGetError();
      if (err == EGL_BAD_SURFACE || err == EGL_CONTEXT_LOST || err == EGL_BAD_NATIVE_WINDOW) {
        LOGI("EGL lost (0x%x) — recreating", err);
        teardownGL();
        continue;
      }
    }

    frames++;
    if (std::chrono::duration<float>(now - fpsLast).count() >= 0.5f) {
      int fps = (int)std::lround(frames / std::chrono::duration<float>(now - fpsLast).count());
      frames = 0; fpsLast = now;
      if (env && g.activity) {
        jclass cls = env->GetObjectClass(g.activity);
        jmethodID mid = env->GetMethodID(cls, "onNativeFps", "(I)V");
        if (mid) env->CallVoidMethod(g.activity, mid, fps);
        env->DeleteLocalRef(cls);
      }
    }
  }
  teardownGL();
  if (g.vm) g.vm->DetachCurrentThread();
  LOGI("render thread exit");
}

// ---------------------------------------------------------------- JNI
extern "C" {

JNIEXPORT void JNICALL
Java_com_cn210_outpost07_NativeGameActivity_nativeStart(JNIEnv* env, jobject thiz, jobject surface, jobject assetManager) {
  if (g.running) return;
  env->GetJavaVM(&g.vm);
  g.activity = env->NewGlobalRef(thiz);
  g.assets = AAssetManager_fromJava(env, assetManager);
  ANativeWindow* win = ANativeWindow_fromSurface(env, surface);
  { std::lock_guard<std::mutex> lk(g.windowMutex); g.window = win; }
  g.running = true;
  g.thread = std::thread(renderLoop);
  LOGI("native engine N1b started");
}

JNIEXPORT void JNICALL
Java_com_cn210_outpost07_NativeGameActivity_nativeSetSurface(JNIEnv* env, jobject, jobject surface) {
  ANativeWindow* win = surface ? ANativeWindow_fromSurface(env, surface) : nullptr;
  ANativeWindow* old = nullptr;
  { std::lock_guard<std::mutex> lk(g.windowMutex); old = g.window; g.window = win; }
  if (old && old != win) ANativeWindow_release(old);
}

JNIEXPORT void JNICALL
Java_com_cn210_outpost07_NativeGameActivity_nativeStop(JNIEnv* env, jobject) {
  if (!g.running) return;
  g.running = false;
  if (g.thread.joinable()) g.thread.join();
  ANativeWindow* old = nullptr;
  { std::lock_guard<std::mutex> lk(g.windowMutex); old = g.window; g.window = nullptr; }
  if (old) ANativeWindow_release(old);
  if (g.activity) { env->DeleteGlobalRef(g.activity); g.activity = nullptr; }
  LOGI("native engine stopped");
}

JNIEXPORT void JNICALL
Java_com_cn210_outpost07_NativeGameActivity_nativeTouch(JNIEnv*, jobject, jint action, jint pointerId, jfloat x, jfloat y, jint surfaceW) {
  std::lock_guard<std::mutex> lk(g.inputMutex);
  Engine::Input& in = g.input;
  const bool leftSide = x < surfaceW * 0.5f;
  if (action == 0) {
    if (leftSide && in.movePointer < 0) { in.movePointer = pointerId; in.moveOx = x; in.moveOy = y; }
    else if (!leftSide && in.lookPointer < 0) { in.lookPointer = pointerId; in.lookLx = x; in.lookLy = y; }
  } else if (action == 1) {
    if (pointerId == in.movePointer) { in.movePointer = -1; in.moveX = 0; in.moveY = 0; }
    if (pointerId == in.lookPointer) in.lookPointer = -1;
  } else if (action == 2) {
    if (pointerId == in.movePointer) {
      const float R = 90.f;
      in.moveX = std::max(-1.f, std::min(1.f, (x - in.moveOx) / R));
      in.moveY = std::max(-1.f, std::min(1.f, (y - in.moveOy) / R));
    } else if (pointerId == in.lookPointer) {
      in.yaw -= (x - in.lookLx) * 0.0042f;
      in.pitch -= (y - in.lookLy) * 0.0042f;
      in.pitch = std::max(-1.35f, std::min(1.35f, in.pitch));
      in.lookLx = x; in.lookLy = y;
    }
  }
}

}  // extern "C"
