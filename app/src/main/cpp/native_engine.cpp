// native_engine.cpp — OUTPOST 07 原生 C++ 游戏引擎（全迁版）
//
// 执行环境在应用进程内（NDK + EGL/OpenGL ES 3），WebView 与 Godot 都不参与显示。
// 自己持有 EGL 上下文：Surface 销毁/重建、切后台回来，渲染线程自己 teardown+recreate。
//
// 已对齐网页版：关卡 1:1 摆放、PBR 贴图、HDRI 天空、太阳+阴影、雾、ACES；
// 玩家碰撞/跳跃、步枪（弹药/换弹/后坐/散布）、士兵（骨骼动画 Idle/Run/Shoot/Death）
// + 熔核撕裂者（程序化建模与动画）、AI 状态机（Idle/Alert/Chase/Attack/Search，
// 含"开火前刷新感知 + 胸口视线复核"防隔墙攻击）、可打碎木箱、弹药补给、
// 粒子/曳光/弹孔/枪口火光、Bloom 后期、音效与 HUD 回调（Java SoundPool/TextView）。

#include <jni.h>
#include <android/asset_manager.h>
#include <android/asset_manager_jni.h>
#include <android/native_window.h>
#include <android/native_window_jni.h>
#include <android/log.h>
#include <EGL/egl.h>
#include <GLES3/gl3.h>
#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <mutex>
#include <random>
#include <string>
#include <thread>
#include <vector>
// 注意顺序：native_skin.h 先包含 cgltf 声明，native_assets.h 再定义
// CGLTF_IMPLEMENTATION 引入实现；反过来会让实现段被重复包含而编译失败。
#include "native_skin.h"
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
static Mat4 rotZ(float a) { Mat4 r = Mat4::identity(); float c=std::cos(a), s=std::sin(a); r.m[0]=c; r.m[1]=s; r.m[4]=-s; r.m[5]=c; return r; }
struct V3 { float x = 0, y = 0, z = 0; };
static V3 operator+(V3 a, V3 b) { return {a.x+b.x, a.y+b.y, a.z+b.z}; }
static V3 operator-(V3 a, V3 b) { return {a.x-b.x, a.y-b.y, a.z-b.z}; }
static V3 operator*(V3 a, float s) { return {a.x*s, a.y*s, a.z*s}; }
static float vlen(V3 v) { return std::sqrt(v.x*v.x + v.y*v.y + v.z*v.z); }
static V3 norm(V3 v) { float l = vlen(v); return l > 1e-6f ? V3{v.x/l, v.y/l, v.z/l} : V3{0,0,0}; }
static V3 cross(V3 a, V3 b) { return {a.y*b.z-a.z*b.y, a.z*b.x-a.x*b.z, a.x*b.y-a.y*b.x}; }
static float dot(V3 a, V3 b) { return a.x*b.x + a.y*b.y + a.z*b.z; }
static Mat4 lookAt(V3 eye, V3 center, V3 up) {
  V3 f = norm(center - eye);
  V3 s = norm(cross(f, up));
  V3 u = cross(s, f);
  Mat4 r = Mat4::identity();
  r.m[0]=s.x; r.m[4]=s.y; r.m[8]=s.z;
  r.m[1]=u.x; r.m[5]=u.y; r.m[9]=u.z;
  r.m[2]=-f.x; r.m[6]=-f.y; r.m[10]=-f.z;
  r.m[12] = -dot(s, eye); r.m[13] = -dot(u, eye); r.m[14] = dot(f, eye);
  return r;
}
static V3 xformP(const Mat4& m, V3 p) {
  return {m.m[0]*p.x + m.m[4]*p.y + m.m[8]*p.z + m.m[12],
          m.m[1]*p.x + m.m[5]*p.y + m.m[9]*p.z + m.m[13],
          m.m[2]*p.x + m.m[6]*p.y + m.m[10]*p.z + m.m[14]};
}

static const V3 kSunDir = norm({-0.4017f, 0.1564f, -0.9023f});
static const V3 kSunColor = {1.0f, 0.812f, 0.620f};
static std::mt19937 gRng{std::random_device{}()};
static float randf(float a, float b) { std::uniform_real_distribution<float> d(a, b); return d(gRng); }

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

static const char* kSkinVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUv;
layout(location=3) in vec4 aJointsW;
layout(location=4) in uvec4 aJoints;
uniform mat4 uMVP;
uniform mat4 uModel;
uniform mat4 uLightVP;
uniform mat4 uJoints[32];
out vec3 vNormal;
out vec3 vWorld;
out vec2 vUv;
out vec4 vLightPos;
void main(){
  mat4 skin = aJointsW.x * uJoints[aJoints.x] + aJointsW.y * uJoints[aJoints.y]
            + aJointsW.z * uJoints[aJoints.z] + aJointsW.w * uJoints[aJoints.w];
  vec4 local = skin * vec4(aPos, 1.0);
  vec4 w = uModel * local;
  vWorld = w.xyz;
  vNormal = mat3(uModel) * (mat3(skin) * aNormal);
  vUv = aUv;
  vLightPos = uLightVP * w;
  gl_Position = uMVP * vec4(w.xyz, 1.0);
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
uniform vec3 uEmissive;
uniform float uMetalness;
uniform float uRoughness;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uCamPos;
uniform float uTexWorld;
uniform vec4 uPtPos[6];
uniform vec3 uPtCol[6];
uniform float uVm;
uniform float uEnvInt;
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
void main(){
  if (uVm > 0.5) {
    vec3 n = normalize(vNormal);
    vec3 albedo = texture(uColorMap, vUv).rgb * uBaseColor.rgb;
    vec3 hemiVm = mix(vec3(0.024, 0.012, 0.005), vec3(0.345, 0.578, 1.0), n.y * 0.5 + 0.5) * 0.95;
    float d1 = max(dot(n, normalize(vec3(-1.2, 1.6, 0.9) - vWorld)), 0.0);
    float d2 = max(dot(n, normalize(vec3(1.4, -0.5, -0.8) - vWorld)), 0.0);
    vec3 col = albedo * (hemiVm + vec3(0.30, 0.38, 0.50) * 0.42 + vec3(1.0, 0.671, 0.408) * 2.4 * d1 + vec3(0.216, 0.455, 1.0) * 0.85 * d2) * 0.62 + uEmissive;
    fragColor = vec4(col, 1.0);
    return;
  }
  vec3 n0 = normalize(vNormal);
  vec2 uv;
  if (uTexWorld > 0.0) {
    vec3 an = abs(n0);
    if (an.y >= an.x && an.y >= an.z) uv = vWorld.xz / uTexWorld;
    else if (an.x >= an.z) uv = vWorld.zy / uTexWorld;
    else uv = vWorld.xy / uTexWorld;
  } else uv = vUv;
  vec3 albedo = texture(uColorMap, uv).rgb * uBaseColor.rgb;
  vec3 n = (uTexWorld > 0.0) ? perturbNormal(n0, vWorld, uv) : n0;
  float rough = clamp(texture(uRoughMap, uv).g * uRoughness, 0.05, 1.0);
  vec3 viewDir = normalize(uCamPos - vWorld);
  vec3 sun = normalize(uSunDir);
  float ndl = max(dot(n, sun), 0.0);
  float shadow = shadowFactor(vLightPos);
  vec3 hemi = mix(vec3(0.017, 0.011, 0.007), vec3(0.163, 0.294, 0.482), n.y * 0.5 + 0.5) * 0.30;
  vec3 ambSky = vec3(0.09, 0.115, 0.145) * 0.38;
  vec3 col = albedo * (hemi + ambSky + uSunColor * 3.0 * ndl * shadow * (1.0 - uMetalness * 0.85));
  for (int i = 0; i < 6; i++) {
    vec3 lv = uPtPos[i].xyz - vWorld;
    float dl = length(lv);
    float att = pow(clamp(1.0 - pow(dl / uPtPos[i].w, 4.0), 0.0, 1.0), 2.0) / max(dl * dl, 0.05);
    col += albedo * uPtCol[i] * att * max(dot(n, lv / max(dl, 0.001)), 0.0);
  }
  vec3 hv = normalize(sun + viewDir);
  float spec = pow(max(dot(n, hv), 0.0), mix(220.0, 18.0, rough)) * mix(0.06, 1.0, uMetalness) * shadow * ndl;
  col += uSunColor * spec + uEmissive;
  {
    vec3 rdir = reflect(-viewDir, n);
    vec3 envCol = mix(vec3(0.13, 0.115, 0.095), vec3(0.36, 0.43, 0.53), rdir.y * 0.5 + 0.5);
    float fres = pow(1.0 - max(dot(n, viewDir), 0.0), 5.0);
    vec3 f0 = mix(vec3(0.04), albedo, uMetalness);
    col += envCol * mix(f0, vec3(1.0), fres) * (1.0 - rough * 0.85) * uEnvInt;
  }
  {
    vec3 irr = mix(vec3(0.13, 0.115, 0.095), vec3(0.36, 0.43, 0.53), n.y * 0.5 + 0.5);
    col += albedo * irr * uEnvInt * (1.0 - uMetalness) * 0.35 * (1.0 - rough * 0.5);
  }
  float dist = length(vWorld - uCamPos);
  float fogF = smoothstep(26.0, 118.0, dist);
  col = mix(col, vec3(0.047, 0.069, 0.100), fogF);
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
void main(){
  vec3 d = normalize(vec3(vNdc.x * uAspect * uTanFov, vNdc.y * uTanFov, -1.0));
  float cp = cos(uPitch), sp = sin(uPitch);
  d = vec3(d.x, cp * d.y - sp * d.z, sp * d.y + cp * d.z);
  float cy = cos(uYaw), sy = sin(uYaw);
  d = vec3(cy * d.x + sy * d.z, d.y, -sy * d.x + cy * d.z);
  float u = atan(d.z, d.x) / 6.2831853 + 0.5;
  float v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5;
  vec3 sc = texture(uHdr, vec2(u, v)).rgb * 0.36;
  fragColor = vec4(mix(sc, vec3(dot(sc, vec3(0.3333))), 0.15), 1.0);
}
)GLSL";

static const char* kDepthVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
uniform mat4 uMVP;
void main(){ gl_Position = uMVP * vec4(aPos, 1.0); }
)GLSL";
static const char* kDepthSkinVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
layout(location=3) in vec4 aJointsW;
layout(location=4) in uvec4 aJoints;
uniform mat4 uMVP;
uniform mat4 uModel;
uniform mat4 uJoints[32];
void main(){
  mat4 skin = aJointsW.x * uJoints[aJoints.x] + aJointsW.y * uJoints[aJoints.y]
            + aJointsW.z * uJoints[aJoints.z] + aJointsW.w * uJoints[aJoints.w];
  gl_Position = uMVP * uModel * skin * vec4(aPos, 1.0);
}
)GLSL";
static const char* kDepthFrag = R"GLSL(#version 300 es
precision mediump float;
void main(){}
)GLSL";

static const char* kFxVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 aColor;
layout(location=2) in float aSize;
uniform mat4 uVP;
uniform float uPointScale;
out vec4 vColor;
void main(){
  vColor = aColor;
  vec4 cs = uVP * vec4(aPos, 1.0);
  gl_Position = cs;
  gl_PointSize = aSize * uPointScale / max(cs.w, 0.1);
}
)GLSL";
static const char* kFxFrag = R"GLSL(#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 fragColor;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  if (dot(d, d) > 0.25) discard;
  fragColor = vColor;
}
)GLSL";

static const char* kQuadVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUv;
uniform mat4 uMVP;
out vec2 vUv;
void main(){ vUv = aUv; gl_Position = uMVP * vec4(aPos, 1.0); }
)GLSL";
static const char* kQuadFrag = R"GLSL(#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec4 uTint;
out vec4 fragColor;
void main(){
  vec4 t = texture(uTex, vUv);
  fragColor = vec4(t.rgb * uTint.rgb, t.a * uTint.a);
  if (fragColor.a < 0.01) discard;
}
)GLSL";

static const char* kPostVert = R"GLSL(#version 300 es
out vec2 vUv;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
)GLSL";
static const char* kBrightFrag = R"GLSL(#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uTex;
out vec4 fragColor;
void main(){
  vec3 c = texture(uTex, vUv).rgb;
  float l = max(max(c.r, c.g), c.b);
  fragColor = vec4(c * smoothstep(1.05, 1.7, l), 1.0);
}
)GLSL";
static const char* kBlurFrag = R"GLSL(#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uDir;
out vec4 fragColor;
void main(){
  vec3 c = texture(uTex, vUv).rgb * 0.296;
  c += texture(uTex, vUv + uDir * 1.0).rgb * 0.194;
  c += texture(uTex, vUv - uDir * 1.0).rgb * 0.194;
  c += texture(uTex, vUv + uDir * 2.2).rgb * 0.121;
  c += texture(uTex, vUv - uDir * 2.2).rgb * 0.121;
  c += texture(uTex, vUv + uDir * 3.6).rgb * 0.037;
  c += texture(uTex, vUv - uDir * 3.6).rgb * 0.037;
  fragColor = vec4(c, 1.0);
}
)GLSL";
static const char* kCompositeFrag = R"GLSL(#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
out vec4 fragColor;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec3 c = texture(uScene, vUv).rgb + texture(uBloom, vUv).rgb * 0.32;
  c = aces(c * 1.0);
  c = pow(c, vec3(1.0 / 2.2));
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(luma), c, 1.1);
  c = clamp((c - 0.5) * 1.06 + 0.5, 0.0, 1.0);
  float d = distance(vUv, vec2(0.5));
  c *= mix(0.55, 1.0, smoothstep(0.95, 0.35, d));
  fragColor = vec4(c, 1.0);
}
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

// ---------------------------------------------------------------- 全局状态
struct TexSet { GLuint color = 0, normal = 0, rough = 0; };
struct Instance { const nassets::Model* model; Mat4 mat; float metal = 0.35f, rough = 0.55f; };
struct AABB { V3 mn, mx; };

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
    bool firing = false;
    bool reloadPressed = false;
    bool jumpPressed = false;
  } input;
  std::mutex inputMutex;
};
static Engine g;

struct AssetReaderImpl : nskin::AssetReader {
  bool read(const char* path, std::vector<uint8_t>& out) override {
    out = nassets::readAsset(g.assets, path);
    return !out.empty();
  }
};

// 立方体顶点 pos+normal+uv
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
  for (int i = -3; i <= 3; i++) {
    float off = i * 2.0f;
    const char* tile = (i % 2) ? "FloorTile_Basic" : "FloorTile_Basic2";
    add(tile, off, PLAT_Y, PLAT_Z - 6.2f, 0, 1, 0.18f, 0.72f);
    add(tile, off, PLAT_Y, PLAT_Z + 6.2f, 0, 1, 0.18f, 0.72f);
    add(tile, -6.2f, PLAT_Y, PLAT_Z + off, 0, 1, 0.18f, 0.72f);
    add(tile, 6.2f, PLAT_Y, PLAT_Z + off, 0, 1, 0.18f, 0.72f);
  }
  add("Wall_1", -10.4f, 0, PLAT_Z - 3.0f, 1.5708f, 1, 0.25f, 0.62f);
  add("Wall_1", -10.4f, 0, PLAT_Z + 1.0f, 1.5708f, 1, 0.25f, 0.62f);
  add("Wall_3", 10.4f, 0, PLAT_Z - 3.0f, -1.5708f, 1, 0.25f, 0.62f);
  add("Wall_3", 10.4f, 0, PLAT_Z + 1.0f, -1.5708f, 1, 0.25f, 0.62f);
  add("Wall_4", -2.0f, 0, -15.0f, 0, 1, 0.25f, 0.62f);
  add("Wall_4", 2.0f, 0, -15.0f, 0, 1, 0.25f, 0.62f);
  add("Column_3", -9.4f, 0, PLAT_Z - 7.6f, 0, 1, 0.4f, 0.45f);
  add("Column_3", 9.4f, 0, PLAT_Z - 7.6f, 0, 1, 0.4f, 0.45f);
  add("Column_1", -9.4f, 0, PLAT_Z + 5.6f, 0, 1, 0.4f, 0.45f);
  add("Column_1", 9.4f, 0, PLAT_Z + 5.6f, 0, 1, 0.4f, 0.45f);
  add("Staircase", -16.4f, 0, -6.0f, 1.5708f, 1, 0.35f, 0.55f);
  add("Door_Single", 0, 0, -23.2f, 0, 1.3f, 0.3f, 0.5f);
  struct C { const char* k; float x, z, r; };
  const C crates[] = {
    {"Props_Crate", -5.2f, -11.4f, 0.35f}, {"Props_Crate", -4.4f, -11.9f, 1.1f},
    {"Props_CrateLong", -6.6f, -12.6f, 0.15f}, {"Props_Crate", 5.6f, -12.2f, -0.4f},
    {"Props_CrateLong", 7.4f, -11.2f, 1.35f}, {"Props_Crate", 14.2f, 2.6f, 0.6f},
    {"Props_Crate", -14.6f, 6.4f, -0.9f}, {"Props_CrateLong", 0.0f, 11.0f, 0.1f},
    {"Props_Crate", -8.8f, 9.6f, 0.8f},
  };
  for (auto& c : crates) add(c.k, c.x, 0, c.z, c.r, 1, 0.42f, 0.48f);
  add("Props_Shelf", -19.2f, 0, -12.0f, 1.5708f, 1, 0.35f, 0.55f);
  add("Props_Shelf", 19.2f, 0, -9.0f, -1.5708f, 1, 0.35f, 0.55f);
  add("Props_Computer", -8.2f, PLAT_Y, PLAT_Z - 6.6f, 0.6f, 1, 0.35f, 0.55f);
  add("Props_Computer", 8.4f, PLAT_Y, PLAT_Z - 6.4f, -0.7f, 1, 0.35f, 0.55f);
  add("Props_Base", 0, PLAT_Y, PLAT_Z - 7.1f, 0, 1, 0.35f, 0.55f);
}

// ---------------------------------------------------------------- 碰撞/射线
static bool rayAABB(V3 o, V3 d, const AABB& b, float& tOut) {
  float tmin = 0.f, tmax = 1e9f;
  const float oa[3] = {o.x, o.y, o.z}, da[3] = {d.x, d.y, d.z};
  const float mn[3] = {b.mn.x, b.mn.y, b.mn.z}, mx[3] = {b.mx.x, b.mx.y, b.mx.z};
  for (int i = 0; i < 3; i++) {
    if (std::fabs(da[i]) < 1e-8f) { if (oa[i] < mn[i] || oa[i] > mx[i]) return false; }
    else {
      float t1 = (mn[i] - oa[i]) / da[i], t2 = (mx[i] - oa[i]) / da[i];
      if (t1 > t2) std::swap(t1, t2);
      tmin = std::max(tmin, t1); tmax = std::min(tmax, t2);
      if (tmin > tmax) return false;
    }
  }
  tOut = tmin;
  return true;
}

struct HitInfo { bool hit = false; float dist = 0; V3 point; V3 normal; int collider = -1; };

static HitInfo raycastWorld(const std::vector<AABB>& cols, V3 o, V3 d, float maxDist) {
  HitInfo best;
  best.dist = maxDist;
  // 地面 y=0
  if (d.y < -1e-6f) {
    float t = -o.y / d.y;
    if (t > 0 && t < best.dist) { best.hit = true; best.dist = t; best.normal = {0, 1, 0}; best.collider = -2; }
  }
  for (size_t i = 0; i < cols.size(); i++) {
    float t;
    if (rayAABB(o, d, cols[i], t) && t > 0.001f && t < best.dist) {
      best.hit = true; best.dist = t; best.collider = (int)i;
      V3 p = o + d * t;
      // 法线：取离盒面最近的轴
      const AABB& b = cols[i];
      float dx = std::min(std::fabs(p.x - b.mn.x), std::fabs(p.x - b.mx.x));
      float dy = std::min(std::fabs(p.y - b.mn.y), std::fabs(p.y - b.mx.y));
      float dz = std::min(std::fabs(p.z - b.mn.z), std::fabs(p.z - b.mx.z));
      if (dx <= dy && dx <= dz) best.normal = {p.x < (b.mn.x + b.mx.x) * 0.5f ? -1.f : 1.f, 0, 0};
      else if (dy <= dz) best.normal = {0, p.y < (b.mn.y + b.mx.y) * 0.5f ? -1.f : 1.f, 0};
      else best.normal = {0, 0, p.z < (b.mn.z + b.mx.z) * 0.5f ? -1.f : 1.f};
    }
  }
  if (best.hit) best.point = o + d * best.dist;
  return best;
}

// 圆柱（XZ 圆） vs AABB 群的挤出（玩家/敌人共用）
static void resolveCircle(std::vector<AABB>& cols, float& x, float& z, float feetY, float height, float radius) {
  for (auto& b : cols) {
    if (feetY + height < b.mn.y || feetY > b.mx.y - 0.3f) continue;  // 高度不重叠（含可踏上的矮台）
    float nx = std::max(b.mn.x, std::min(x, b.mx.x));
    float nz = std::max(b.mn.z, std::min(z, b.mx.z));
    float dx = x - nx, dz = z - nz;
    float d2 = dx * dx + dz * dz;
    if (d2 > radius * radius) continue;
    if (d2 > 1e-9f) {
      float d = std::sqrt(d2);
      x = nx + dx / d * radius;
      z = nz + dz / d * radius;
    } else {
      // 圆心在盒内：沿最小穿透轴推出
      float pl = x - b.mn.x, pr = b.mx.x - x, pb = z - b.mn.z, pf = b.mx.z - z;
      float m = std::min(std::min(pl, pr), std::min(pb, pf));
      if (m == pl) x = b.mn.x - radius; else if (m == pr) x = b.mx.x + radius;
      else if (m == pb) z = b.mn.z - radius; else z = b.mx.z + radius;
    }
  }
}
static float groundHeight(const std::vector<AABB>& cols, float x, float z, float feetY) {
  float g = 0.f;
  for (auto& b : cols) {
    if (x >= b.mn.x - 0.2f && x <= b.mx.x + 0.2f && z >= b.mn.z - 0.2f && z <= b.mx.z + 0.2f) {
      if (b.mx.y <= feetY + 0.55f && b.mx.y > g) g = b.mx.y;
    }
  }
  return g;
}

// ---------------------------------------------------------------- 游戏实体
struct Enemy {
  int kind = 0;  // 0 士兵 1 撕裂者
  V3 pos; float yaw = 0;
  int hp = 100; bool alive = true;
  int state = 0;  // 0 Idle 1 Alert 2 Chase 3 Attack 4 Search 5 Dead
  float stateTime = 0, senseTimer = 0, animTime = 0, walkPhase = 0;
  bool canSee = false; bool hasTarget = false;
  V3 lastKnown;
  float attackCd = 0; int burstLeft = 0; float burstTimer = 0;
  float deathTimer = 0, flash = 0;
  float scale = 1; float radius = 0.44f; float height = 1.78f;
  std::string clip = "Idle";
};
struct Particle { V3 pos, vel; float life = 0, maxLife = 1, size = 1; float r = 1, g = 1, b = 1, a = 1; };
struct Tracer { V3 a, b; float life = 0; bool enemy = false; };
struct Decal { V3 pos, normal, right; float size = 0.14f, rot = 0; };
struct Crate { V3 pos; float yaw = 0; int hp = 30; bool alive = true; };
struct Pickup { V3 pos; bool active = true; float timer = 0; };

// 撕裂者部件（复刻 MonsterModel.js 的构成，单位同源文件，高约 3.1 后整体缩放）
struct MonsterPart { int geo; V3 pivot, pos, scale; V3 color; V3 emissive; int anim; };
// anim: 0 静态 1 臂摆(左) 2 臂摆(右) 3 尾节 4 头
static const std::vector<MonsterPart>& monsterParts() {
  static const std::vector<MonsterPart> parts = [] {
    std::vector<MonsterPart> v;
    V3 hide = {0.23f, 0.16f, 0.13f}, bone = {0.55f, 0.48f, 0.38f}, dark = {0.10f, 0.09f, 0.10f};
    auto add = [&](int geo, V3 pivot, V3 pos, V3 scl, V3 col, int anim) {
      v.push_back({geo, pivot, pos, scl, col, {0,0,0}, anim});
    };
    // 腿
    add(1, {0,0,0}, {-0.42f, 0.82f, 0}, {0.30f, 0.85f, 0.30f}, hide, 0);
    add(1, {0,0,0}, {0.42f, 0.82f, 0}, {0.30f, 0.85f, 0.30f}, hide, 0);
    add(1, {0,0,0}, {-0.56f, 0.28f, 0.14f}, {0.20f, 0.62f, 0.20f}, dark, 0);
    add(1, {0,0,0}, {0.56f, 0.28f, 0.14f}, {0.20f, 0.62f, 0.20f}, dark, 0);
    // 躯干 + 熔核
    add(0, {0,0,0}, {0, 1.62f, 0}, {1.05f, 1.15f, 0.66f}, hide, 0);
    { MonsterPart core{0, {0,0,0}, {0, 1.62f, 0.34f}, {0.55f, 0.60f, 0.30f}, {1, 0.45f, 0.12f}, {2.2f, 0.8f, 0.25f}, 5}; v.push_back(core); }
    // 脊刺
    for (int i = 0; i < 5; i++)
      add(2, {0,0,0}, {0, 2.5f - i * 0.27f, -0.4f + i * 0.09f}, {0.30f, 0.5f - i * 0.05f, 0.30f}, bone, 0);
    // 头（枢轴在头组原点）
    add(0, {0, 2.85f, 0.28f}, {0, 2.85f, 0.28f}, {0.62f, 0.5f, 0.66f}, hide, 4);
    add(1, {0, 2.85f, 0.28f}, {-0.42f, 3.23f, 0.18f}, {0.16f, 0.6f, 0.16f}, bone, 4);
    add(1, {0, 2.85f, 0.28f}, {0.42f, 3.23f, 0.18f}, {0.16f, 0.6f, 0.16f}, bone, 4);
    { MonsterPart eye{0, {0, 2.85f, 0.28f}, {-0.16f, 2.90f, 0.62f}, {0.11f, 0.11f, 0.11f}, {1, 0.3f, 0.1f}, {3.f, 0.6f, 0.2f}, 4}; v.push_back(eye); }
    { MonsterPart eye{0, {0, 2.85f, 0.28f}, {0.16f, 2.90f, 0.62f}, {0.11f, 0.11f, 0.11f}, {1, 0.3f, 0.1f}, {3.f, 0.6f, 0.2f}, 4}; v.push_back(eye); }
    // 手臂（肩枢轴摆动）
    add(1, {-0.8f, 2.25f, 0}, {-0.8f, 1.75f, 0}, {0.26f, 1.0f, 0.26f}, hide, 1);
    add(1, {-0.8f, 2.25f, 0}, {-0.92f, 1.0f, 0.06f}, {0.20f, 0.8f, 0.20f}, hide, 1);
    add(2, {-0.8f, 2.25f, 0}, {-0.95f, 0.45f, 0.1f}, {0.28f, 0.34f, 0.28f}, bone, 1);
    add(1, {0.8f, 2.25f, 0}, {0.8f, 1.75f, 0}, {0.26f, 1.0f, 0.26f}, hide, 2);
    add(1, {0.8f, 2.25f, 0}, {0.92f, 1.0f, 0.06f}, {0.20f, 0.8f, 0.20f}, hide, 2);
    add(2, {0.8f, 2.25f, 0}, {0.95f, 0.45f, 0.1f}, {0.28f, 0.34f, 0.28f}, bone, 2);
    // 尾（分节，枢轴在躯干后）
    for (int i = 0; i < 4; i++)
      add(1, {0, 1.3f, -0.5f}, {0, 1.12f - i * 0.19f, -0.72f - i * 0.4f}, {0.26f - i * 0.04f, 0.48f, 0.26f - i * 0.04f}, hide, 3);
    { MonsterPart tip{2, {0, 1.3f, -0.5f}, {0, 0.5f, -2.55f}, {0.18f, 0.45f, 0.18f}, {1, 0.5f, 0.15f}, {2.5f, 1.f, 0.3f}, 3}; v.push_back(tip); }
    return v;
  }();
  return parts;
}

// 生成圆柱/圆锥几何（与 kCube 同布局 pos+normal+uv，单位高 1、半径 0.5，沿 Y）
static void genPrimitive(int kind, std::vector<float>& out) {
  const int seg = 10;
  auto push = [&](V3 p, V3 n) { out.insert(out.end(), {p.x, p.y, p.z, n.x, n.y, n.z, 0.f, 0.f}); };
  if (kind == 1) {  // 圆柱
    for (int i = 0; i < seg; i++) {
      float a0 = i * 6.28318f / seg, a1 = (i + 1) * 6.28318f / seg;
      V3 n0 = {std::cos(a0), 0, std::sin(a0)}, n1 = {std::cos(a1), 0, std::sin(a1)};
      V3 p00 = {n0.x * .5f, -.5f, n0.z * .5f}, p01 = {n0.x * .5f, .5f, n0.z * .5f};
      V3 p10 = {n1.x * .5f, -.5f, n1.z * .5f}, p11 = {n1.x * .5f, .5f, n1.z * .5f};
      push(p00, n0); push(p10, n1); push(p11, n1);
      push(p00, n0); push(p11, n1); push(p01, n0);
      push({0, .5f, 0}, {0, 1, 0}); push(p11, {0, 1, 0}); push(p01, {0, 1, 0});
      push({0, -.5f, 0}, {0, -1, 0}); push(p00, {0, -1, 0}); push(p10, {0, -1, 0});
    }
  } else {  // 圆锥（尖朝 +Y）
    for (int i = 0; i < seg; i++) {
      float a0 = i * 6.28318f / seg, a1 = (i + 1) * 6.28318f / seg;
      V3 n0 = {std::cos(a0), 0, std::sin(a0)}, n1 = {std::cos(a1), 0, std::sin(a1)};
      V3 tip = {0, .5f, 0};
      V3 p0 = {n0.x * .5f, -.5f, n0.z * .5f}, p1 = {n1.x * .5f, -.5f, n1.z * .5f};
      V3 nm = norm({n0.x + n1.x, 0.8f, n0.z + n1.z});
      push(p0, nm); push(p1, nm); push(tip, nm);
      push({0, -.5f, 0}, {0, -1, 0}); push(p0, {0, -1, 0}); push(p1, {0, -1, 0});
    }
  }
}

// ---------------------------------------------------------------- 渲染线程
static void renderLoop() {
  EGLDisplay display = EGL_NO_DISPLAY;
  EGLContext context = EGL_NO_CONTEXT;
  EGLSurface surface = EGL_NO_SURFACE;
  ANativeWindow* currentWindow = nullptr;

  GLuint litProg = 0, skinProg = 0, skyProg = 0, depthProg = 0, depthSkinProg = 0;
  GLuint fxProg = 0, quadProg = 0, brightProg = 0, blurProg = 0, compProg = 0;
  GLuint cubeVao = 0, primVao[3] = {0, 0, 0}, fxVbo = 0, quadVbo = 0, skyVao = 0;
  GLuint shadowFbo = 0, shadowTex = 0;
  GLuint sceneFbo = 0, sceneTex = 0, sceneDepth = 0;
  GLuint bloomFbo[2] = {0, 0}, bloomTex[2] = {0, 0};
  int fbW = 0, fbH = 0;
  GLuint whiteTex = 0, flatNormalTex = 0;
  TexSet texGround, texConcrete, texBrick, texMetal;
  GLuint hdrTex = 0, sparkTex = 0, holeTex = 0, flashTex = 0;
  std::vector<nassets::Model> models;
  std::vector<Instance> instances;
  nassets::Model weaponModel;
  nskin::SkinnedModel soldierModel;
  bool assetsLoaded = false;
  struct SkyBox { Mat4 mat; float col[3]; float emis[3]; };
  std::vector<SkyBox> skyBoxes;

  // 游戏状态（每上下文重置）
  std::vector<AABB> colliders;
  std::vector<Enemy> enemies;
  std::vector<Crate> crates;
  std::vector<Pickup> pickups;
  std::vector<Particle> particles;
  std::vector<Tracer> tracers;
  std::vector<Decal> decals;
  size_t decalCursor = 0;
  V3 playerPos = {0, 0, 16};
  float playerY = 0, playerVy = 0, playerHp = 100;
  bool grounded = true;
  int ammo = 30, reserve = 120;
  float fireTimer = 0, reloadTimer = 0, kick = 0, bobPhase = 0, hurtCd = 0, respawnTimer = 0;
  int kills = 0;
  float muzzleLife = 0;
  V3 muzzleWorld = {0, 0, 0};

  JNIEnv* env = nullptr;
  auto callSound = [&](const char* name, float vol) {
    if (!env || !g.activity) return;
    jclass cls = env->GetObjectClass(g.activity);
    jmethodID mid = env->GetMethodID(cls, "onNativeSound", "(Ljava/lang/String;F)V");
    if (mid) { jstring s = env->NewStringUTF(name); env->CallVoidMethod(g.activity, mid, s, vol); env->DeleteLocalRef(s); }
    env->DeleteLocalRef(cls);
  };
  auto callHud = [&]() {
    if (!env || !g.activity) return;
    int alive = 0; for (auto& e : enemies) if (e.alive) alive++;
    jclass cls = env->GetObjectClass(g.activity);
    jmethodID mid = env->GetMethodID(cls, "onNativeHud", "(IIIIII)V");
    if (mid) env->CallVoidMethod(g.activity, mid, (int)std::ceil(playerHp), ammo, reserve, alive, kills, (int)enemies.size());
    env->DeleteLocalRef(cls);
  };
  auto callHurt = [&]() {
    if (!env || !g.activity) return;
    jclass cls = env->GetObjectClass(g.activity);
    jmethodID mid = env->GetMethodID(cls, "onNativeHurt", "()V");
    if (mid) env->CallVoidMethod(g.activity, mid);
    env->DeleteLocalRef(cls);
  };

  auto teardownGL = [&]() {
    if (display != EGL_NO_DISPLAY) {
      eglMakeCurrent(display, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT);
      if (surface != EGL_NO_SURFACE) eglDestroySurface(display, surface);
      if (context != EGL_NO_CONTEXT) eglDestroyContext(display, context);
      eglTerminate(display);
    }
    display = EGL_NO_DISPLAY; context = EGL_NO_CONTEXT; surface = EGL_NO_SURFACE;
    currentWindow = nullptr; assetsLoaded = false;
    models.clear(); instances.clear(); enemies.clear(); colliders.clear();
    particles.clear(); tracers.clear(); decals.clear(); crates.clear(); pickups.clear();
    fbW = fbH = 0;
  };

  auto spawnWorld = [&]() {
    colliders.clear();
    auto addBox = [&](V3 c, V3 s) { colliders.push_back({{c.x - s.x/2, c.y - s.y/2, c.z - s.z/2}, {c.x + s.x/2, c.y + s.y/2, c.z + s.z/2}}); };
    addBox({0, 1.8f, -24}, {44, 3.6f, 0.5f});
    addBox({0, 1.8f, 18}, {44, 3.6f, 0.5f});
    addBox({-22, 1.8f, -3}, {0.5f, 3.6f, 42});
    addBox({22, 1.8f, -3}, {0.5f, 3.6f, 42});
    addBox({0, 0.11f, -5}, {16, 0.22f, 16});
    for (auto& inst : instances) {
      if (!inst.model) continue;
      V3 mn = {1e9f, 1e9f, 1e9f}, mx = {-1e9f, -1e9f, -1e9f};
      const float* b0 = inst.model->bmin; const float* b1 = inst.model->bmax;
      for (int i = 0; i < 8; i++) {
        V3 c = xformP(inst.mat, {i & 1 ? b1[0] : b0[0], i & 2 ? b1[1] : b0[1], i & 4 ? b1[2] : b0[2]});
        mn = {std::min(mn.x, c.x), std::min(mn.y, c.y), std::min(mn.z, c.z)};
        mx = {std::max(mx.x, c.x), std::max(mx.y, c.y), std::max(mx.z, c.z)};
      }
      if (mx.y - mn.y > 0.15f) colliders.push_back({mn, mx});
    }
    enemies.clear();
    const float spots[8][3] = {{3.4f,0,-9.2f},{-4.6f,0,-13.6f},{9.2f,0,3.2f},{-11.5f,0,-4.0f},{13.0f,0,-15.5f},{-14.0f,0,8.5f},{6.0f,0,12.5f},{-2.0f,0,-20.0f}};
    const float spotYaw[8] = {-2.55f, 0.55f, 2.2f, 1.2f, -1.1f, 0.35f, -0.6f, 0.1f};
    for (int i = 0; i < 8; i++) {
      Enemy e; e.kind = 0; e.pos = {spots[i][0], 0, spots[i][2]}; e.yaw = spotYaw[i];
      e.hp = 100; e.height = 1.78f; e.radius = 0.44f;
      e.scale = (soldierModel.ok && soldierModel.height > 0.1f) ? 1.78f / soldierModel.height : 1.f;
      e.senseTimer = randf(0, 0.2f);
      enemies.push_back(e);
    }
    const float mspots[3][3] = {{-11.5f, 0, -15.5f}, {12.5f, 0, -3.5f}, {-3.5f, 0, 16.5f}};
    const float mYaw[3] = {0.7f, -1.9f, 2.8f};
    for (int i = 0; i < 3; i++) {
      Enemy e; e.kind = 1; e.pos = {mspots[i][0], 0, mspots[i][2]}; e.yaw = mYaw[i];
      e.hp = 170; e.height = 2.05f; e.radius = 0.62f; e.scale = 2.05f / 3.1f;
      enemies.push_back(e);
    }
    crates.clear();
    const float cspots[5][2] = {{3.2f, -6.5f}, {-3.6f, -5.2f}, {6.8f, 3.4f}, {-7.5f, 4.6f}, {1.8f, 8.8f}};
    for (auto& c : cspots) { Crate cr; cr.pos = {c[0], 0.31f, c[1]}; cr.yaw = randf(0, 3.f); crates.push_back(cr); }
    pickups.clear();
    // 弹药补给点（网页版 ammoSpots 的代表位置）
    pickups.push_back({{-3.6f, 0.4f, -3.0f}, true, 0});
    pickups.push_back({{3.4f, 0.4f, -7.4f}, true, 0});
    pickups.push_back({{13.5f, 0.18f, 4.5f}, true, 0});
    pickups.push_back({{-13.0f, 0.18f, 11.0f}, true, 0});
    particles.clear(); tracers.clear(); decals.clear();
    playerPos = {0, 0, 16}; playerY = 0; playerVy = 0; playerHp = 100;
    ammo = 30; reserve = 120; kills = 0; fireTimer = reloadTimer = 0;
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
    texGround = loadSet("ground"); texConcrete = loadSet("concrete");
    texBrick = loadSet("brick"); texMetal = loadSet("metal");
    hdrTex = loadHdrTex(g.assets, "www/assets/hdri/puresky_evening_srgb.hdr");
    sparkTex = loadImageTex(g.assets, "www/assets/textures/fx/spark.png", true);
    holeTex = loadImageTex(g.assets, "www/assets/textures/fx/bullet_hole.png", true);
    flashTex = loadImageTex(g.assets, "www/assets/textures/fx/muzzle_flash.png", true);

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
    weaponModel = loadGlb(g.assets, "www/assets/models/weapons/AR_4.glb", false);
    AssetReaderImpl reader;
    soldierModel = nskin::load(reader, "www/assets/models/enemies/Enemy_2Legs_Gun.glb");
    // ---- 远景天际线（复刻 LevelBuilder._buildSkyline，种子 11 的 LCG 保证布局一致）----
    {
      uint32_t seed = 11;
      auto rng = [&]() { seed = seed * 1664525u + 1013904223u; return (float)(seed / 4294967296.0); };
      auto addSky = [&](Mat4 m, float r, float g, float b, float er, float eg, float eb) {
        SkyBox sb; sb.mat = m; sb.col[0]=r; sb.col[1]=g; sb.col[2]=b; sb.emis[0]=er; sb.emis[1]=eg; sb.emis[2]=eb;
        skyBoxes.push_back(sb);
      };
      auto boxAt = [&](float x, float y, float z, float ry, float sx, float sy, float sz) {
        return mul(translate(x, y, z), mul(rotY(ry), scaleM(sx, sy, sz)));
      };
      // 围墙外仓库（北侧环带）+ 女儿墙 + 亮窗
      for (int i = 0; i < 9; i++) {
        float angle = -0.5f + (i / 8.f) * 3.0f;
        float radius = 40 + rng() * 16, hgt = 7 + rng() * 9, wid = 12 + rng() * 14;
        float bx = std::sin(angle) * radius, bz = std::cos(angle) * radius - 6;
        addSky(boxAt(bx, hgt / 2 - 0.4f, bz, angle, wid, hgt, wid * 0.7f), 0.024f, 0.033f, 0.042f, 0, 0, 0);
        const float par[4][4] = {{0, -wid*0.35f, wid*1.04f, 0.3f}, {0, wid*0.35f, wid*1.04f, 0.3f},
                                 {-wid*0.52f, 0, 0.3f, wid*0.74f}, {wid*0.52f, 0, 0.3f, wid*0.74f}};
        for (auto& q : par)
          addSky(mul(translate(bx, hgt - 0.1f, bz), mul(rotY(angle), mul(translate(q[0], 0, q[1]), scaleM(q[2], 0.9f, q[3])))),
                 0.024f, 0.033f, 0.042f, 0, 0, 0);
        int winCount = 2 + (int)(rng() * 4);
        for (int k = 0; k < winCount; k++) {
          float wx = bx + std::cos(angle) * (wid * 0.36f) - std::sin(angle) * (k - winCount / 2.f) * 2.2f;
          float wz = bz - std::sin(angle) * (wid * 0.36f) - std::cos(angle) * (k - winCount / 2.f) * 2.2f;
          float wy = hgt * 0.32f - 0.4f + k * 0.9f;
          addSky(boxAt(wx, wy, wz, angle, 1.3f, 0.8f, 0.06f), 0.02f, 0.02f, 0.02f, 1.4f, 0.76f, 0.29f);
        }
      }
      // 远景城市剪影
      for (int i = 0; i < 34; i++) {
        float angle = (i / 34.f) * 6.28318f;
        float radius = 78 + rng() * 42, hgt = 10 + rng() * 40, wid = 6 + rng() * 12;
        float depth = wid * (0.7f + rng() * 0.7f);
        float ry = rng() * 3.14159f;
        addSky(boxAt(std::sin(angle) * radius, hgt / 2 - 1, std::cos(angle) * radius, ry, wid, hgt, depth),
               0.012f, 0.018f, 0.024f, 0, 0, 0);
      }
      // 瞭望塔 (0,0,-19.5)
      {
        float tx = 0, tz = -19.5f;
        for (float ox : {-1.1f, 1.1f}) for (float oz : {-1.1f, 1.1f})
          addSky(boxAt(tx + ox, 4.2f, tz + oz, 0, 0.22f, 8.4f, 0.22f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
        for (float y = 1.4f; y < 8; y += 1.6f) {
          addSky(boxAt(tx, y, tz - 1.1f, 0, 2.5f, 0.1f, 0.1f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
          addSky(boxAt(tx, y, tz + 1.1f, 0, 2.5f, 0.1f, 0.1f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
          addSky(boxAt(tx - 1.1f, y, tz, 0, 0.1f, 0.1f, 2.5f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
          addSky(boxAt(tx + 1.1f, y, tz, 0, 0.1f, 0.1f, 2.5f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
        }
        addSky(boxAt(tx, 9.0f, tz, 0, 2.6f, 1.5f, 2.6f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
        addSky(boxAt(tx, 9.15f, tz, 0, 2.66f, 0.55f, 2.66f), 0.02f, 0.02f, 0.02f, 1.6f, 1.12f, 0.57f);
        addSky(boxAt(tx, 10.1f, tz, 0, 0.36f, 0.36f, 0.36f), 0.05f, 0.01f, 0.01f, 6.f, 0.35f, 0.28f);
        addSky(boxAt(tx, 11.4f, tz, 0, 0.1f, 3.2f, 0.1f), 0.043f, 0.055f, 0.066f, 0, 0, 0);
      }
      // 场外高杆灯
      for (auto& lp : {std::pair<float,float>{-30,-26}, {30,-26}, {-30,22}, {30,22}}) {
        addSky(boxAt(lp.first, 7.5f, lp.second, 0, 0.4f, 15, 0.4f), 0.030f, 0.038f, 0.045f, 0, 0, 0);
        addSky(boxAt(lp.first, 15, lp.second, 0, 2.6f, 0.3f, 1.0f), 0.030f, 0.038f, 0.045f, 0, 0, 0);
        for (float dx : {-0.9f, 0.f, 0.9f})
          addSky(boxAt(lp.first + dx, 14.8f, lp.second, 0, 0.55f, 0.1f, 0.6f), 0.03f, 0.03f, 0.03f, 8.f, 7.f, 5.f);
      }
      // 场内灯柱（杆 + 发光帽）
      const float posts[6][4] = {{11.6f,-9.4f,0,0.85f},{-11.9f,8.2f,1,0.7f},{0,-14.6f,0,1.0f},
                                 {-7.2f,-15.4f,0,0.8f},{7.4f,-15.0f,0,0.85f},{-16.0f,-1.0f,1,0.75f}};
      for (auto& q : posts) {
        addSky(boxAt(q[0], q[3] / 2, q[1], 0, 0.12f, q[3], 0.12f), 0.025f, 0.030f, 0.034f, 0, 0, 0);
        if (q[2] < 0.5f) addSky(boxAt(q[0], q[3] + 0.05f, q[1], 0, 0.2f, 0.2f, 0.2f), 0.02f, 0.02f, 0.02f, 0.18f, 1.23f, 1.6f);
        else addSky(boxAt(q[0], q[3] + 0.05f, q[1], 0, 0.2f, 0.2f, 0.2f), 0.02f, 0.02f, 0.02f, 1.4f, 0.36f, 0.03f);
      }
      // 平台边缘青色发光压条（PLATFORM (0,0.22,-5) 半边 8）
      for (int e = 0; e < 4; e++) {
        Mat4 m = e < 2 ? boxAt(0, 0.24f, -5 + (e == 0 ? 7.94f : -7.94f), 0, 15.8f, 0.035f, 0.05f)
                       : boxAt(e == 2 ? 7.94f : -7.94f, 0.24f, -5, 0, 0.05f, 0.035f, 15.8f);
        addSky(m, 0.02f, 0.02f, 0.02f, 0.13f, 0.88f, 1.15f);
      }
    }
    spawnWorld();
    LOGI("N1 full assets: instances=%zu enemies=%zu colliders=%zu soldier=%d weapon=%d",
         instances.size(), enemies.size(), colliders.size(), (int)soldierModel.ok, (int)weaponModel.ok);
    assetsLoaded = true;
  };

  bool rtHalfFloat = true;  // setupGL 里按渲染器决定（软渲染退回 RGBA8）
  auto makeRT = [&](int w, int h, GLuint& fbo, GLuint& tex, GLuint& depthRb, bool wantDepth) {
    glGenTextures(1, &tex); glBindTexture(GL_TEXTURE_2D, tex);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    if (rtHalfFloat) glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA16F, w, h, 0, GL_RGBA, GL_HALF_FLOAT, nullptr);
    else glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA8, w, h, 0, GL_RGBA, GL_UNSIGNED_BYTE, nullptr);
    glGenFramebuffers(1, &fbo); glBindFramebuffer(GL_FRAMEBUFFER, fbo);
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, tex, 0);
    // 部分驱动/软渲染不支持 RGBA16F 渲染目标：不完整就退回 RGBA8，避免整屏黑
    if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) {
      LOGI("RT RGBA16F incomplete (%dx%d) — fallback RGBA8", w, h);
      glBindTexture(GL_TEXTURE_2D, tex);
      glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA8, w, h, 0, GL_RGBA, GL_UNSIGNED_BYTE, nullptr);
      if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE)
        LOGE("RT still incomplete (%dx%d)", w, h);
    }
    if (wantDepth) {
      glGenRenderbuffers(1, &depthRb);
      glBindRenderbuffer(GL_RENDERBUFFER, depthRb);
      glRenderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT24, w, h);
      glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, depthRb);
    }
    glBindFramebuffer(GL_FRAMEBUFFER, 0);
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

    {
      const char* vendor = (const char*)glGetString(GL_VENDOR);
      const char* renderer = (const char*)glGetString(GL_RENDERER);
      LOGI("GL vendor=%s renderer=%s", vendor ? vendor : "?", renderer ? renderer : "?");
      std::string r = renderer ? renderer : "";
      // 模拟器软渲染（SwiftShader/ANGLE）对 RGBA16F 离屏采样不可靠（会全黑），退回 RGBA8；
      // 真机 GPU 保持 HalfFloat HDR 管线不变。
      if (r.find("SwiftShader") != std::string::npos || r.find("ANGLE") != std::string::npos
          || r.find("Google") != std::string::npos) {
        rtHalfFloat = false;
        LOGI("software renderer — RT fallback to RGBA8");
      }
    }

    litProg = linkProg(kLitVert, kLitFrag);
    skinProg = linkProg(kSkinVert, kLitFrag);
    skyProg = linkProg(kSkyVert, kSkyFrag);
    depthProg = linkProg(kDepthVert, kDepthFrag);
    depthSkinProg = linkProg(kDepthSkinVert, kDepthFrag);
    fxProg = linkProg(kFxVert, kFxFrag);
    quadProg = linkProg(kQuadVert, kQuadFrag);
    brightProg = linkProg(kPostVert, kBrightFrag);
    blurProg = linkProg(kPostVert, kBlurFrag);
    compProg = linkProg(kPostVert, kCompositeFrag);
    for (GLuint p : {litProg, skinProg}) {
      glUseProgram(p);
      glUniform1i(glGetUniformLocation(p, "uColorMap"), 0);
      glUniform1i(glGetUniformLocation(p, "uNormalMap"), 1);
      glUniform1i(glGetUniformLocation(p, "uRoughMap"), 2);
      glUniform1i(glGetUniformLocation(p, "uShadowMap"), 3);
      glUniform3f(glGetUniformLocation(p, "uSunDir"), kSunDir.x, kSunDir.y, kSunDir.z);
      glUniform3f(glGetUniformLocation(p, "uSunColor"), kSunColor.x, kSunColor.y, kSunColor.z);
    }
    glUseProgram(skyProg);
    glUniform1i(glGetUniformLocation(skyProg, "uHdr"), 0);

    glGenVertexArrays(1, &cubeVao);
    GLuint cubeVboLocal; glGenBuffers(1, &cubeVboLocal);
    glBindVertexArray(cubeVao);
    glBindBuffer(GL_ARRAY_BUFFER, cubeVboLocal);
    glBufferData(GL_ARRAY_BUFFER, sizeof(kCube), kCube, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)0);
    glEnableVertexAttribArray(1); glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(3 * sizeof(float)));
    glEnableVertexAttribArray(2); glVertexAttribPointer(2, 2, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(6 * sizeof(float)));
    // 圆柱/圆锥（怪物部件、木箱）
    for (int k = 1; k <= 2; k++) {
      std::vector<float> verts;
      genPrimitive(k, verts);
      glGenVertexArrays(1, &primVao[k]);
      GLuint b; glGenBuffers(1, &b);
      glBindVertexArray(primVao[k]);
      glBindBuffer(GL_ARRAY_BUFFER, b);
      glBufferData(GL_ARRAY_BUFFER, verts.size() * sizeof(float), verts.data(), GL_STATIC_DRAW);
      glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)0);
      glEnableVertexAttribArray(1); glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(3 * sizeof(float)));
      glEnableVertexAttribArray(2); glVertexAttribPointer(2, 2, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(6 * sizeof(float)));
    }
    primVao[0] = cubeVao;
    glBindVertexArray(0);
    glGenVertexArrays(1, &skyVao);
    // FX 动态缓冲
    glGenBuffers(1, &fxVbo);
    glGenBuffers(1, &quadVbo);
    // 兜底纹理
    const uint8_t whitePx[4] = {255, 255, 255, 255};
    whiteTex = nassets::makeTex(whitePx, 1, 1, false);
    const uint8_t flatN[4] = {128, 128, 255, 255};
    flatNormalTex = nassets::makeTex(flatN, 1, 1, false);
    // 阴影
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
    { GLenum none = GL_NONE; glDrawBuffers(1, &none); }
    glBindFramebuffer(GL_FRAMEBUFFER, 0);

    glEnable(GL_DEPTH_TEST);
    loadAssets();
    currentWindow = win;
    LOGI("EGL + full game ready");
    return true;
  };

  if (g.vm) g.vm->AttachCurrentThread(&env, nullptr);
  auto last = std::chrono::steady_clock::now();
  int frames = 0;
  auto fpsLast = last;
  float hudTimer = 0;

  // Java 侧回调节流计数
  float hurtFlashCd = 0;

  while (g.running) {
    ANativeWindow* win = nullptr;
    { std::lock_guard<std::mutex> lk(g.windowMutex); win = g.window; }
    if (win != currentWindow) {
      teardownGL();
      if (win && !setupGL(win)) { std::this_thread::sleep_for(std::chrono::milliseconds(200)); continue; }
    }
    if (!currentWindow) { std::this_thread::sleep_for(std::chrono::milliseconds(50)); continue; }
    int32_t w = ANativeWindow_getWidth(currentWindow);
    int32_t h = ANativeWindow_getHeight(currentWindow);
    if (w <= 0 || h <= 0) { std::this_thread::sleep_for(std::chrono::milliseconds(30)); continue; }
    if (w != fbW || h != fbH) {
      fbW = w; fbH = h;
      makeRT(w, h, sceneFbo, sceneTex, sceneDepth, true);
      for (int i = 0; i < 2; i++) { GLuint d2 = 0; makeRT(std::max(w / 2, 1), std::max(h / 2, 1), bloomFbo[i], bloomTex[i], d2, false); }
      LOGI("framebuffers %dx%d", w, h);
    }

    auto now = std::chrono::steady_clock::now();
    float dt = std::chrono::duration<float>(now - last).count();
    last = now;
    if (dt > 0.05f) dt = 0.05f;

    Engine::Input in;
    { std::lock_guard<std::mutex> lk(g.inputMutex); in = g.input;
      g.input.reloadPressed = false; g.input.jumpPressed = false; }
    hurtFlashCd -= dt;

    // ---------------- 玩家 ----------------
    V3 camPos;
    {
      float speed = (std::fabs(in.moveX) + std::fabs(in.moveY) > 0.95f) ? 5.6f : 4.2f;
      float fwdX = -std::sin(in.yaw), fwdZ = -std::cos(in.yaw);
      float rightX = -fwdZ, rightZ = fwdX;
      playerPos.x += (rightX * in.moveX + fwdX * -in.moveY) * speed * dt;
      playerPos.z += (rightZ * in.moveX + fwdZ * -in.moveY) * speed * dt;
      resolveCircle(colliders, playerPos.x, playerPos.z, playerY, 1.7f, 0.35f);
      playerPos.x = std::max(-21.2f, std::min(21.2f, playerPos.x));
      playerPos.z = std::max(-23.2f, std::min(17.2f, playerPos.z));
      float gh = groundHeight(colliders, playerPos.x, playerPos.z, playerY);
      if (in.jumpPressed && grounded) { playerVy = 4.6f; grounded = false; callSound("land", 0.0f); }
      if (!grounded || playerY > gh) {
        playerVy -= 12.5f * dt;
        playerY += playerVy * dt;
        if (playerY <= gh) { playerY = gh; playerVy = 0; grounded = true; }
      } else playerY = gh;
      bobPhase += dt * (std::fabs(in.moveX) + std::fabs(in.moveY) > 0.1f ? 9.4f : 0.f);
      camPos = {playerPos.x, playerY + 1.72f + std::sin(bobPhase * 2) * 0.016f * std::min(1.f, std::fabs(in.moveX) + std::fabs(in.moveY)), playerPos.z};
      if (playerHp <= 0) {
        respawnTimer -= dt;
        if (respawnTimer <= 0) { playerHp = 100; playerPos = {0, 0, 16}; playerY = 0; callHud(); }
      }
    }

    // ---------------- 武器 ----------------
    fireTimer -= dt;
    if (reloadTimer > 0) {
      reloadTimer -= dt;
      if (reloadTimer <= 0) {
        int take = std::min(30 - ammo, reserve);
        ammo += take; reserve -= take; callHud();
      }
    }
    if (in.reloadPressed && reloadTimer <= 0 && ammo < 30 && reserve > 0) {
      reloadTimer = 1.65f; callSound("weapon_change", 0.7f);
    }
    kick = std::max(0.f, kick - dt * 6.f);
    muzzleLife = std::max(0.f, muzzleLife - dt);

    auto spawnSparks = [&](V3 at, V3 n, float r, float gg, float b, int count, float spd) {
      for (int i = 0; i < count; i++) {
        if ((int)particles.size() > 900) particles.erase(particles.begin());
        Particle p;
        p.pos = at;
        p.vel = {n.x * spd * randf(0.3f, 1) + randf(-1, 1), n.y * spd * randf(0.3f, 1) + randf(0, 1.4f), n.z * spd * randf(0.3f, 1) + randf(-1, 1)};
        p.maxLife = p.life = randf(0.25f, 0.6f);
        p.size = randf(0.02f, 0.05f); p.r = r; p.g = gg; p.b = b; p.a = 1;
        particles.push_back(p);
      }
    };

    V3 camFwd = {-std::sin(in.yaw) * std::cos(in.pitch), std::sin(in.pitch), -std::cos(in.yaw) * std::cos(in.pitch)};
    V3 camRight = {std::cos(in.yaw), 0, -std::sin(in.yaw)};
    V3 camUp = cross(camRight, camFwd);
    // 武器枪口（相机空间 hip 挂点近似）
    muzzleWorld = camPos + camRight * 0.40f - camUp * 0.19f + camFwd * 0.55f;

    if (in.firing && reloadTimer <= 0 && playerHp > 0) {
      if (ammo <= 0) {
        if (fireTimer <= 0) { reloadTimer = 1.65f; callSound("weapon_change", 0.7f); fireTimer = 0.3f; }
      } else if (fireTimer <= 0) {
        fireTimer = 0.098f;
        ammo--; kick = 1.f; muzzleLife = 0.05f;
        callSound("shot", 0.55f);
        // 弹道（带散布）
        V3 dir = camFwd;
        dir = norm(dir + camRight * randf(-0.016f, 0.016f) + camUp * randf(-0.016f, 0.016f));
        HitInfo wall = raycastWorld(colliders, camPos, dir, 120.f);
        // 敌人命中：胶囊（身体球+头球近似）
        Enemy* bestE = nullptr; float bestT = wall.hit ? wall.dist : 120.f; bool headshot = false;
        for (auto& e : enemies) {
          if (!e.alive) continue;
          V3 cBody = {e.pos.x, e.pos.y + e.height * 0.55f, e.pos.z};
          V3 cHead = {e.pos.x, e.pos.y + e.height * 0.92f, e.pos.z};
          auto sphereHit = [&](V3 c, float r, float& t) {
            V3 oc = c - camPos;
            float along = dot(oc, dir);
            if (along < 0 || along > bestT) return false;
            float d2 = dot(oc, oc) - along * along;
            if (d2 > r * r) return false;
            t = along;
            return true;
          };
          float t;
          if (sphereHit(cHead, e.height * 0.13f, t)) { if (t < bestT) { bestT = t; bestE = &e; headshot = true; } }
          else if (sphereHit(cBody, e.radius + 0.08f, t)) { if (t < bestT) { bestT = t; bestE = &e; headshot = false; } }
        }
        // 可碎木箱
        Crate* bestC = nullptr;
        for (auto& c : crates) {
          if (!c.alive) continue;
          float t;
          AABB b{{c.pos.x - 0.31f, 0, c.pos.z - 0.31f}, {c.pos.x + 0.31f, 0.62f, c.pos.z + 0.31f}};
          if (rayAABB(camPos, dir, b, t) && t < bestT) { bestT = t; bestC = &c; bestE = nullptr; }
        }
        V3 endP = camPos + dir * bestT;
        tracers.push_back({muzzleWorld, endP, 0.07f, false});
        if (bestE) {
          int dmg = headshot ? (int)(26 * 2.2f) : 26;
          bestE->hp -= dmg;
          bestE->flash = 1.f;
          if (!bestE->hasTarget) { bestE->hasTarget = true; bestE->lastKnown = playerPos; if (bestE->state == 0) bestE->state = 1; }
          spawnSparks(endP, dir * -1, 1.f, 0.5f, 0.3f, 6, 1.6f);
          callSound("enemy_hurt", 0.5f);
          if (bestE->hp <= 0 && bestE->alive) {
            bestE->alive = false; bestE->state = 5; bestE->deathTimer = 2.6f; kills++;
            callSound(bestE->kind == 1 ? "monster_growl" : "enemy_destroy", 0.8f);
            spawnSparks(endP, {0, 1, 0}, 1.f, 0.6f, 0.25f, 22, 2.6f);
            callHud();
          }
        } else if (bestC) {
          bestC->hp -= 26;
          callSound("impact_wood", 0.7f);
          spawnSparks(endP, wall.hit ? wall.normal : V3{0, 1, 0}, 0.65f, 0.5f, 0.3f, 8, 1.8f);
          if (bestC->hp <= 0 && bestC->alive) {
            bestC->alive = false;
            callSound("wood_break", 0.9f);
            spawnSparks(bestC->pos, {0, 1, 0}, 0.6f, 0.45f, 0.25f, 26, 3.f);
          }
        } else if (wall.hit) {
          callSound("impact_concrete", 0.35f);
          spawnSparks(wall.point, wall.normal, 1.f, 0.75f, 0.4f, 7, 2.f);
          if (wall.normal.y < 0.5f && (int)decals.size() < 200) {
            Decal dc;
            dc.pos = wall.point + wall.normal * 0.004f;
            dc.normal = wall.normal;
            dc.right = norm(cross({0, 1, 0}, wall.normal));
            dc.rot = randf(0, 6.28f);
            if ((int)decals.size() >= 64) decals.erase(decals.begin());
            decals.push_back(dc);
          }
        }
        if (ammo == 0 && reserve > 0) { reloadTimer = 1.65f; callSound("weapon_change", 0.7f); }
        callHud();
      }
    }

    // ---------------- 敌人 AI（移植 EnemyAI 状态机与数值） ----------------
    auto enemyLos = [&](Enemy& e, V3 from, V3 to) {
      V3 d = to - from;
      float len = vlen(d);
      if (len < 0.01f) return true;
      d = d * (1.f / len);
      HitInfo hh = raycastWorld(colliders, from, d, len - 0.3f);
      return !hh.hit;
    };
    for (auto& e : enemies) {
      if (!e.alive) { e.deathTimer -= dt; continue; }
      e.flash = std::max(0.f, e.flash - dt * 6);
      e.stateTime += dt;
      e.animTime += dt;
      e.senseTimer -= dt;
      V3 eEye = {e.pos.x, e.pos.y + 1.45f, e.pos.z};
      V3 pChest = {playerPos.x, playerY + 1.0f, playerPos.z};
      float distP = std::hypot(playerPos.x - e.pos.x, playerPos.z - e.pos.z);
      if (e.senseTimer <= 0) {
        e.senseTimer = 0.18f;
        bool los = distP < 34.f && enemyLos(e, eEye, {playerPos.x, playerY + 1.5f, playerPos.z});
        float fx = std::sin(e.yaw), fz = std::cos(e.yaw);
        float dotF = distP > 0.01f ? ((playerPos.x - e.pos.x) * fx + (playerPos.z - e.pos.z) * fz) / distP : 1.f;
        bool inFov = dotF >= -0.48f || distP < 23.f;  // cos(59°)≈0.51；近距听觉圈同网页版
        e.canSee = los && (inFov || distP < 2.5f);
        if (e.canSee) { e.lastKnown = playerPos; e.hasTarget = true; }
      }
      auto faceTo = [&](float tx, float tz, float speed) {
        float want = std::atan2(tx - e.pos.x, tz - e.pos.z);
        float diff = want - e.yaw;
        while (diff > 3.14159f) diff -= 6.28318f;
        while (diff < -3.14159f) diff += 6.28318f;
        float step = std::max(-1.f, std::min(1.f, diff / std::max(speed * dt, 1e-4f))) * speed * dt;
        e.yaw += step;
      };
      auto moveTo = [&](V3 target, float speed) {
        float dx = target.x - e.pos.x, dz = target.z - e.pos.z;
        float dd = std::hypot(dx, dz);
        if (dd < 0.05f) return;
        float mx = dx / dd, mz = dz / dd;
        // 前方避障：短射线探测，命中则切线滑走（同网页版 steerTowards）
        V3 probe = {e.pos.x + mx * 1.2f, e.pos.y + 0.55f, e.pos.z + mz * 1.2f};
        HitInfo ph = raycastWorld(colliders, {e.pos.x, e.pos.y + 0.55f, e.pos.z}, {mx, 0, mz}, 1.2f);
        if (ph.hit) {
          float tx = -ph.normal.z, tz = ph.normal.x;
          float side = (tx * dx + tz * dz >= 0) ? 1.f : -1.f;
          mx = tx * side + mx * 0.35f; mz = tz * side + mz * 0.35f;
          float l = std::hypot(mx, mz); mx /= l; mz /= l;
        }
        (void)probe;
        // 同伴分离
        for (auto& o : enemies) {
          if (&o == &e || !o.alive) continue;
          float sx = e.pos.x - o.pos.x, sz = e.pos.z - o.pos.z;
          float sd = std::hypot(sx, sz);
          if (sd > 0.01f && sd < 2.1f) { mx += sx / sd * 0.8f; mz += sz / sd * 0.8f; }
        }
        float l = std::hypot(mx, mz);
        if (l > 1e-4f) { mx /= l; mz /= l; }
        e.pos.x += mx * speed * dt;
        e.pos.z += mz * speed * dt;
        resolveCircle(colliders, e.pos.x, e.pos.z, e.pos.y, e.height, e.radius);
        e.pos.y = groundHeight(colliders, e.pos.x, e.pos.z, e.pos.y);
        faceTo(e.pos.x + mx * 2, e.pos.z + mz * 2, 4.2f);
        e.walkPhase += dt * speed * 2.6f;
      };
      auto setState = [&](int s) {
        if (e.state == s) return;
        e.state = s; e.stateTime = 0;
        if (s == 3) e.attackCd = 0.35f + randf(0, 0.25f);
        e.clip = s == 2 ? "Run" : s == 3 ? "Shoot" : s == 4 ? "Walk" : "Idle";
        if (s == 5) e.clip = "Death";
      };
      switch (e.state) {
        case 0:  // Idle
          if (e.canSee) setState(2);
          else if (e.hasTarget && distP < 42.f) setState(1);
          break;
        case 1:  // Alert
          faceTo(e.lastKnown.x, e.lastKnown.z, 4.2f);
          if (e.canSee) setState(2);
          else if (e.stateTime > 1.1f) setState(e.hasTarget ? 4 : 0);
          break;
        case 2:  // Chase
          if (e.canSee && distP <= 22.f) { setState(3); break; }
          if (!e.canSee && e.stateTime > 2.2f) { setState(4); break; }
          moveTo(e.canSee ? playerPos : e.lastKnown, 3.9f);
          break;
        case 3: {  // Attack
          faceTo(playerPos.x, playerPos.z, 5.9f);
          if (!e.canSee) { setState(2); break; }
          if (distP > 22.f * 1.15f) { setState(2); break; }
          e.attackCd -= dt;
          if (e.burstLeft > 0) {
            e.burstTimer -= dt;
            if (e.burstTimer <= 0) {
              e.burstTimer = 0.12f;
              e.burstLeft--;
              // 开火：先胸口视线复核（防隔墙），再散布命中判定（同网页版 fire()）
              V3 chest = {e.pos.x, e.pos.y + 1.23f, e.pos.z};
              V3 muzzle = {e.pos.x + std::sin(e.yaw) * 0.32f, e.pos.y + 1.15f, e.pos.z + std::cos(e.yaw) * 0.32f};
              float losLen = vlen(pChest - chest);
              HitInfo los = raycastWorld(colliders, chest, norm(pChest - chest), std::max(losLen - 0.3f, 0.f));
              tracers.push_back({muzzle, los.hit ? los.point : muzzle + norm(pChest - muzzle) * 30.f, 0.07f, true});
              callSound("enemy_attack", std::min(0.5f, 8.f / std::max(distP, 1.f)));
              if (!los.hit) {
                V3 aim = norm(pChest - muzzle);
                // 散布偏转
                V3 up = {0, 1, 0};
                V3 p1 = norm(cross(aim, up)), p2 = cross(aim, p1);
                float ang = randf(0, 6.283f), mag = std::sqrt(randf(0, 1)) * 0.052f;
                aim = norm(aim + p1 * (std::cos(ang) * mag) + p2 * (std::sin(ang) * mag));
                V3 oc = pChest - muzzle;
                float along = std::max(0.f, std::min(vlen(oc), dot(oc, aim)));
                V3 closest = muzzle + aim * along;
                if (vlen(closest - pChest) <= 0.6f && playerHp > 0) {
                  playerHp -= 5;
                  if (hurtFlashCd <= 0) { callHurt(); hurtFlashCd = 0.15f; }
                  callSound("hurt", 0.4f);
                  if (playerHp <= 0) { respawnTimer = 2.f; }
                  callHud();
                } else {
                  HitInfo w2 = raycastWorld(colliders, muzzle, aim, 60.f);
                  if (w2.hit) spawnSparks(w2.point, w2.normal, 1.f, 0.5f, 0.28f, 4, 1.6f);
                }
              } else {
                spawnSparks(los.point, los.normal, 1.f, 0.45f, 0.25f, 4, 1.6f);
              }
            }
          } else if (e.attackCd <= 0) {
            // 新一轮点射前强制刷新感知（防旧视线隔墙开火）
            e.canSee = enemyLos(e, eEye, {playerPos.x, playerY + 1.5f, playerPos.z});
            if (e.canSee) {
              e.burstLeft = 3; e.burstTimer = 0;
              e.attackCd = 1.9f * randf(0.85f, 1.25f);
            }
          }
          break;
        }
        case 4: {  // Search
          moveTo(e.lastKnown, 2.2f);
          float rd = std::hypot(e.lastKnown.x - e.pos.x, e.lastKnown.z - e.pos.z);
          if (e.canSee) setState(2);
          else if (rd < 1.5f || e.stateTime > 6.f) { e.hasTarget = false; setState(0); }
          break;
        }
        default: break;
      }
      // 枪声听觉：玩家开火时附近敌人警觉（简化：开火瞬间在主循环统一处理到 lastKnown）
    }

    // 玩家开火的枪声广播（听觉）
    if (in.firing && fireTimer > 0.09f) {
      for (auto& e : enemies) {
        if (!e.alive || e.state == 5) continue;
        float d = std::hypot(playerPos.x - e.pos.x, playerPos.z - e.pos.z);
        if (d < 42.f && e.state == 0) { e.hasTarget = true; e.lastKnown = playerPos; e.state = 1; e.stateTime = 0; }
      }
    }

    // 补给拾取
    for (auto& p : pickups) {
      if (!p.active) { p.timer -= dt; if (p.timer <= 0) p.active = true; continue; }
      float d = std::hypot(playerPos.x - p.pos.x, playerPos.z - p.pos.z);
      if (d < 1.7f && reserve < 360) {
        int got = std::min(60, 360 - reserve);
        if (got > 0) { reserve += got; p.active = false; p.timer = 25; callSound("pickup", 0.6f); callHud(); }
      }
    }

    // 粒子/曳光更新
    for (size_t i = particles.size(); i-- > 0;) {
      Particle& p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.erase(particles.begin() + i); continue; }
      p.vel.y -= 5.5f * dt;
      p.pos = p.pos + p.vel * dt;
      if (p.pos.y < 0.02f) { p.pos.y = 0.02f; p.vel.y *= -0.4f; }
      p.a = p.life / p.maxLife;
    }
    for (size_t i = tracers.size(); i-- > 0;) {
      tracers[i].life -= dt;
      if (tracers[i].life <= 0) tracers.erase(tracers.begin() + i);
    }

    // ---------------- 渲染 ----------------
    Mat4 proj = perspective(74.f * 3.14159f / 180.f, (float)w / (float)h, 0.08f, 260.f);
    float cp = std::cos(in.pitch), sp = std::sin(in.pitch);
    Mat4 rotXp = Mat4::identity(); rotXp.m[5]=cp; rotXp.m[6]=sp; rotXp.m[9]=-sp; rotXp.m[10]=cp;
    Mat4 view = mul(rotXp, mul(rotY(in.yaw), translate(-camPos.x, -camPos.y, -camPos.z)));
    Mat4 vp = mul(proj, view);
    V3 sunPos = {camPos.x + kSunDir.x * 70.f, camPos.y + kSunDir.y * 70.f, camPos.z + kSunDir.z * 70.f};
    Mat4 lightVP = mul(ortho(-38, 38, -38, 38, 20, 160), lookAt(sunPos, {camPos.x, camPos.y, camPos.z}, {0, 1, 0}));

    GLint uMVP, uModel, uLightVP, uBase, uEmis, uMetal, uRough, uTexW, uCam;
    auto bindLitUniforms = [&](GLuint p) {
      uMVP = glGetUniformLocation(p, "uMVP"); uModel = glGetUniformLocation(p, "uModel");
      uLightVP = glGetUniformLocation(p, "uLightVP"); uBase = glGetUniformLocation(p, "uBaseColor");
      uEmis = glGetUniformLocation(p, "uEmissive"); uMetal = glGetUniformLocation(p, "uMetalness");
      uRough = glGetUniformLocation(p, "uRoughness"); uTexW = glGetUniformLocation(p, "uTexWorld");
      uCam = glGetUniformLocation(p, "uCamPos");
      glUniformMatrix4fv(uLightVP, 1, GL_FALSE, lightVP.m);
      glUniform3f(uCam, camPos.x, camPos.y, camPos.z);
      glUniform1f(glGetUniformLocation(p, "uVm"), 0.f);
      glUniform1f(glGetUniformLocation(p, "uEnvInt"), 0.55f);
      {
        static const float ptPos[6][4] = {
          {11.6f, 1.0f, -9.4f, 16}, {-11.9f, 0.9f, 8.2f, 16}, {0.f, 1.1f, -14.6f, 13},
          {0.f, 9.2f, -19.5f, 34}, {30.f, 15.f, 22.f, 58}, {-30.f, 15.f, 22.f, 58}};
        static const float ptCol[6][3] = {
          {2.21f, 11.76f, 17.f}, {19.f, 3.87f, 0.86f}, {1.41f, 2.95f, 10.f},
          {52.f, 36.4f, 18.5f}, {150.f, 130.7f, 94.5f}, {150.f, 130.7f, 94.5f}};
        glUniform4fv(glGetUniformLocation(p, "uPtPos[0]"), 6, &ptPos[0][0]);
        glUniform3fv(glGetUniformLocation(p, "uPtCol[0]"), 6, &ptCol[0][0]);
      }
      glActiveTexture(GL_TEXTURE3); glBindTexture(GL_TEXTURE_2D, shadowTex);
    };
    auto setMaps = [&](const TexSet* ts) {
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, ts && ts->color ? ts->color : whiteTex);
      glActiveTexture(GL_TEXTURE1); glBindTexture(GL_TEXTURE_2D, ts && ts->normal ? ts->normal : flatNormalTex);
      glActiveTexture(GL_TEXTURE2); glBindTexture(GL_TEXTURE_2D, ts && ts->rough ? ts->rough : whiteTex);
    };

    struct TB { Mat4 model; const TexSet* ts; float texWorld, metal, rough; float tint[3] = {1, 1, 1}; };
    std::vector<TB> texBoxes;
    {
      auto box = [&](float cx, float cy, float cz, float sx, float sy, float sz, const TexSet* ts, float tw, float metal, float rough) {
        texBoxes.push_back({mul(translate(cx, cy, cz), scaleM(sx, sy, sz)), ts, tw, metal, rough});
      };
      texBoxes.push_back({mul(translate(0, -0.05f, -3), scaleM(44, 0.1f, 42)), &texGround, 8.f, 0.03f, 1.0f, {0.484f, 0.510f, 0.523f}});
      box(0, 1.8f, -24, 44, 3.6f, 0.5f, &texBrick, 5.f, 0.02f, 0.96f);
      box(0, 1.8f, 18, 44, 3.6f, 0.5f, &texBrick, 5.f, 0.02f, 0.96f);
      box(-22, 1.8f, -3, 0.5f, 3.6f, 42, &texBrick, 5.f, 0.02f, 0.96f);
      box(22, 1.8f, -3, 0.5f, 3.6f, 42, &texBrick, 5.f, 0.02f, 0.96f);
      texBoxes.push_back({mul(translate(0, 0.11f, -5), scaleM(16, 0.22f, 16)), &texConcrete, 4.f, 0.02f, 0.94f, {0.398f, 0.413f, 0.428f}});
      Mat4 ramp = mul(mul(translate(0, 0.11f, 3.75f), rotX(-std::atan2(0.22f, 3.6f))), scaleM(4.2f, 0.16f, 3.6f));
      texBoxes.push_back({ramp, &texConcrete, 5.f, 0.05f, 0.9f});
    }

    // 敌人关节矩阵缓存
    static float jointMats[32 * 16];

    auto drawEnemiesDepth = [&]() {
      for (auto& e : enemies) {
        if (e.deathTimer < -1.f) continue;
        if (e.kind == 0 && soldierModel.ok) {
          std::string clip = e.state == 5 ? "Death" : e.clip;
          float t = e.state == 5 ? std::min(e.animTime, 1.2f) : e.animTime;
          nskin::pose(soldierModel, clip, t, jointMats);
          Mat4 model = mul(translate(e.pos.x, e.pos.y, e.pos.z), mul(rotY(e.yaw), scaleM(e.scale, e.scale, e.scale)));
          glUniformMatrix4fv(glGetUniformLocation(depthSkinProg, "uMVP"), 1, GL_FALSE, lightVP.m);
          glUniformMatrix4fv(glGetUniformLocation(depthSkinProg, "uModel"), 1, GL_FALSE, model.m);
          glUniformMatrix4fv(glGetUniformLocation(depthSkinProg, "uJoints[0]"), (GLsizei)std::min<size_t>(soldierModel.joints.size(), 32), GL_FALSE, jointMats);
          glBindVertexArray(soldierModel.vao);
          for (auto& sub : soldierModel.subs)
            glDrawElements(GL_TRIANGLES, sub.indexCount, GL_UNSIGNED_INT, (void*)(uintptr_t)(sub.firstIndex * 4));
        }
      }
    };
    (void)drawEnemiesDepth;

    static int frameNo = 0; frameNo++;
    bool diagFrameProbe = (frameNo == 6);
    // ===== 阴影 pass =====
    glBindFramebuffer(GL_FRAMEBUFFER, shadowFbo);
    glViewport(0, 0, 2048, 2048);
    glClear(GL_DEPTH_BUFFER_BIT);
    glUseProgram(depthProg);
    {
      GLint dMVP = glGetUniformLocation(depthProg, "uMVP");
      for (auto& b : texBoxes) {
        glUniformMatrix4fv(dMVP, 1, GL_FALSE, mul(lightVP, b.model).m);
        glBindVertexArray(cubeVao);
        glDrawArrays(GL_TRIANGLES, 0, 36);
      }
      for (auto& inst : instances) {
        if (!inst.model) continue;
        glUniformMatrix4fv(dMVP, 1, GL_FALSE, mul(lightVP, inst.mat).m);
        glBindVertexArray(inst.model->vao);
        for (auto& sub : inst.model->subs)
          glDrawElements(GL_TRIANGLES, sub.indexCount, GL_UNSIGNED_INT, (void*)(uintptr_t)(sub.firstIndex * 4));
      }
      glUseProgram(depthSkinProg);
      drawEnemiesDepth();
    }
    glBindFramebuffer(GL_FRAMEBUFFER, 0);

    // ===== 场景 pass（HDR FBO） =====
    glBindFramebuffer(GL_FRAMEBUFFER, sceneFbo);
    glViewport(0, 0, w, h);
    if (hdrTex) {
      glDisable(GL_DEPTH_TEST);
      glUseProgram(skyProg);
      glUniform1f(glGetUniformLocation(skyProg, "uYaw"), in.yaw);
      glUniform1f(glGetUniformLocation(skyProg, "uPitch"), in.pitch);
      glUniform1f(glGetUniformLocation(skyProg, "uTanFov"), std::tan(74.f * 3.14159f / 360.f));
      glUniform1f(glGetUniformLocation(skyProg, "uAspect"), (float)w / (float)h);
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, hdrTex);
      glBindVertexArray(skyVao);
      glDrawArrays(GL_TRIANGLES, 0, 3);
      glEnable(GL_DEPTH_TEST);
      if (diagFrameProbe) {
        uint8_t sp[4] = {0, 0, 0, 0};
        glReadPixels(w / 2, h - 12, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, sp);
        LOGI("diag after-sky px = %d %d %d %d err=0x%x skyProg=%u", sp[0], sp[1], sp[2], sp[3], glGetError(), skyProg);
      }
    }
    glClear(GL_DEPTH_BUFFER_BIT | (hdrTex ? 0 : GL_COLOR_BUFFER_BIT));

    glUseProgram(litProg);
    bindLitUniforms(litProg);
    for (auto& b : texBoxes) {
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, b.model).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, b.model.m);
      glUniform4f(uBase, b.tint[0], b.tint[1], b.tint[2], 1);
      glUniform3f(uEmis, 0, 0, 0);
      glUniform1f(uMetal, b.metal); glUniform1f(uRough, b.rough); glUniform1f(uTexW, b.texWorld);
      setMaps(b.ts);
      glBindVertexArray(cubeVao);
      glDrawArrays(GL_TRIANGLES, 0, 36);
    }
    for (auto& inst : instances) {
      if (!inst.model) continue;
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, inst.mat).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, inst.mat.m);
      glUniform3f(uEmis, 0, 0, 0);
      glUniform1f(uTexW, 0.f);
      setMaps(nullptr);
      glBindVertexArray(inst.model->vao);
      for (auto& sub : inst.model->subs) {
        glUniform4f(uBase, sub.color[0], sub.color[1], sub.color[2], sub.color[3]);
        glUniform1f(uMetal, sub.metal >= 0 ? sub.metal : inst.metal);
        glUniform1f(uRough, sub.rough >= 0 ? sub.rough : inst.rough);
        glDrawElements(GL_TRIANGLES, sub.indexCount, GL_UNSIGNED_INT, (void*)(uintptr_t)(sub.firstIndex * 4));
      }
    }
    if (diagFrameProbe) {
      uint8_t sp[4] = {0, 0, 0, 0};
      glReadPixels(w / 2, h - 12, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, sp);
      LOGI("diag after-instances px = %d %d %d %d err=0x%x", sp[0], sp[1], sp[2], sp[3], glGetError());
    }
    for (auto& sb : skyBoxes) {
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, sb.mat).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, sb.mat.m);
      glUniform4f(uBase, sb.col[0], sb.col[1], sb.col[2], 1);
      glUniform3f(uEmis, sb.emis[0], sb.emis[1], sb.emis[2]);
      glUniform1f(uMetal, 0.25f); glUniform1f(uRough, 0.8f); glUniform1f(uTexW, 0.f);
      setMaps(nullptr);
      glBindVertexArray(cubeVao);
      glDrawArrays(GL_TRIANGLES, 0, 36);
    }
    // 可碎木箱 + 补给箱
    for (auto& c : crates) {
      if (!c.alive) continue;
      Mat4 model = mul(translate(c.pos.x, c.pos.y, c.pos.z), mul(rotY(c.yaw), scaleM(0.62f, 0.62f, 0.62f)));
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, model).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, model.m);
      glUniform4f(uBase, 0.54f, 0.42f, 0.28f, 1);
      glUniform3f(uEmis, 0, 0, 0);
      glUniform1f(uMetal, 0.08f); glUniform1f(uRough, 0.8f); glUniform1f(uTexW, 0.f);
      setMaps(nullptr);
      glBindVertexArray(cubeVao);
      glDrawArrays(GL_TRIANGLES, 0, 36);
    }
    for (auto& p : pickups) {
      if (!p.active) continue;
      float bobY = std::sin(bobPhase * 0.4f) * 0.03f;
      Mat4 model = mul(translate(p.pos.x, p.pos.y + bobY, p.pos.z), mul(rotY(bobPhase * 0.3f), scaleM(0.62f, 0.36f, 0.4f)));
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, model).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, model.m);
      glUniform4f(uBase, 0.073f, 0.085f, 0.052f, 1);
      glUniform3f(uEmis, 0, 0, 0);
      glUniform1f(uMetal, 0.35f); glUniform1f(uRough, 0.6f); glUniform1f(uTexW, 0.f);
      setMaps(nullptr);
      glBindVertexArray(cubeVao);
      glDrawArrays(GL_TRIANGLES, 0, 36);
      Mat4 stripe = mul(translate(p.pos.x, p.pos.y + bobY + 0.12f, p.pos.z), mul(rotY(bobPhase * 0.3f), scaleM(0.64f, 0.07f, 0.42f)));
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, stripe).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, stripe.m);
      glUniform4f(uBase, 0.03f, 0.02f, 0.01f, 1);
      glUniform3f(uEmis, 2.2f, 0.56f, 0.05f);
      glDrawArrays(GL_TRIANGLES, 0, 36);
    }

    // 敌人
    for (auto& e : enemies) {
      if (e.state == 5 && e.deathTimer <= 0) continue;
      float sink = (e.state == 5) ? std::max(0.f, (2.6f - e.deathTimer) - 1.8f) * 0.4f : 0.f;
      Mat4 base = mul(translate(e.pos.x, e.pos.y - sink, e.pos.z), rotY(e.yaw));
      if (e.kind == 0 && soldierModel.ok) {
        glUseProgram(skinProg);
        bindLitUniforms(skinProg);
        std::string clip = e.state == 5 ? "Death" : e.clip;
        float t = e.state == 5 ? std::min(e.animTime, 1.2f) : e.animTime;
        nskin::pose(soldierModel, clip, t, jointMats);
        Mat4 model = mul(base, scaleM(e.scale, e.scale, e.scale));
        glUniformMatrix4fv(uMVP, 1, GL_FALSE, vp.m);
        glUniformMatrix4fv(uModel, 1, GL_FALSE, model.m);
        glUniformMatrix4fv(glGetUniformLocation(skinProg, "uJoints[0]"), (GLsizei)std::min<size_t>(soldierModel.joints.size(), 32), GL_FALSE, jointMats);
        glUniform1f(glGetUniformLocation(skinProg, "uEnvInt"), 0.8f);
        glUniform1f(uTexW, 0.f);
        setMaps(nullptr);
        glBindVertexArray(soldierModel.vao);
        for (auto& sub : soldierModel.subs) {
          glUniform4f(uBase, sub.color[0], sub.color[1], sub.color[2], sub.color[3]);
          glUniform3f(uEmis, sub.emissive[0] + e.flash * 0.7f, sub.emissive[1] + e.flash * 0.15f, sub.emissive[2] + e.flash * 0.1f);
          glUniform1f(uMetal, sub.metal); glUniform1f(uRough, sub.rough);
          glDrawElements(GL_TRIANGLES, sub.indexCount, GL_UNSIGNED_INT, (void*)(uintptr_t)(sub.firstIndex * 4));
        }
        glUseProgram(litProg);
        bindLitUniforms(litProg);
      } else if (e.kind == 1) {
        // 撕裂者：程序化部件（几何 0 立方 1 圆柱 2 圆锥）
        float ph = e.walkPhase;
        for (auto& part : monsterParts()) {
          Mat4 local = Mat4::identity();
          V3 pp = part.pos, pv = part.pivot;
          Mat4 anim = Mat4::identity();
          if (part.anim == 1) anim = rotX(std::sin(ph) * 0.45f);
          else if (part.anim == 2) anim = rotX(-std::sin(ph) * 0.45f);
          else if (part.anim == 3) anim = rotY(std::sin(ph * 0.7f) * 0.18f);
          else if (part.anim == 4) anim = rotX(std::sin(ph * 0.5f) * 0.07f);
          else if (part.anim == 5) anim = scaleM(1 + std::sin(ph * 2.f) * 0.06f, 1 + std::sin(ph * 2.f) * 0.06f, 1);
          local = mul(translate(pv.x, pv.y, pv.z), mul(anim, translate(pp.x - pv.x, pp.y - pv.y, pp.z - pv.z)));
          Mat4 model = mul(mul(base, scaleM(e.scale, e.scale, e.scale)), mul(local, scaleM(part.scale.x, part.scale.y, part.scale.z)));
          glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vp, model).m);
          glUniformMatrix4fv(uModel, 1, GL_FALSE, model.m);
          glUniform4f(uBase, part.color.x, part.color.y, part.color.z, 1);
          V3 em = part.emissive;
          if (e.flash > 0) em = em + V3{e.flash * 0.6f, e.flash * 0.1f, e.flash * 0.05f};
          glUniform3f(uEmis, em.x, em.y, em.z);
          glUniform1f(uMetal, 0.25f); glUniform1f(uRough, 0.7f); glUniform1f(uTexW, 0.f);
          setMaps(nullptr);
          glBindVertexArray(primVao[part.geo]);
          glDrawArrays(GL_TRIANGLES, 0, part.geo == 0 ? 36 : 60);
        }
      }
    }

    if (diagFrameProbe) {
      uint8_t sp[4] = {0, 0, 0, 0};
      glReadPixels(w / 2, h - 12, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, sp);
      LOGI("diag after-enemies px = %d %d %d %d err=0x%x", sp[0], sp[1], sp[2], sp[3], glGetError());
    }
    // 弹孔
    if (holeTex) {
      glUseProgram(quadProg);
      glEnable(GL_POLYGON_OFFSET_FILL);
      glPolygonOffset(-2, -2);
      GLint qMVP = glGetUniformLocation(quadProg, "uMVP");
      GLint qTint = glGetUniformLocation(quadProg, "uTint");
      glUniform1i(glGetUniformLocation(quadProg, "uTex"), 0);
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, holeTex);
      std::vector<float> dv;
      for (auto& d : decals) {
        V3 up = std::fabs(d.normal.y) > 0.9f ? V3{1, 0, 0} : norm(cross(d.right, d.normal));
        V3 r = d.right * (d.size * (0.9f + 0.2f * std::sin(d.rot)));
        V3 u2 = up * (d.size * (0.9f + 0.2f * std::cos(d.rot)));
        V3 corners[4] = {d.pos - r - u2, d.pos + r - u2, d.pos + r + u2, d.pos - r + u2};
        const float uvs[4][2] = {{0, 0}, {1, 0}, {1, 1}, {0, 1}};
        int order[6] = {0, 1, 2, 0, 2, 3};
        for (int oi : order) { dv.insert(dv.end(), {corners[oi].x, corners[oi].y, corners[oi].z, uvs[oi][0], uvs[oi][1]}); }
      }
      if (!dv.empty()) {
        glBindBuffer(GL_ARRAY_BUFFER, quadVbo);
        glBufferData(GL_ARRAY_BUFFER, dv.size() * sizeof(float), dv.data(), GL_DYNAMIC_DRAW);
        GLuint tmpVao; glGenVertexArrays(1, &tmpVao); glBindVertexArray(tmpVao);
        glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 5 * sizeof(float), (void*)0);
        glEnableVertexAttribArray(1); glVertexAttribPointer(1, 2, GL_FLOAT, GL_FALSE, 5 * sizeof(float), (void*)(3 * sizeof(float)));
        glUniformMatrix4fv(qMVP, 1, GL_FALSE, vp.m);
        glUniform4f(qTint, 1, 1, 1, 0.85f);
        glDrawArrays(GL_TRIANGLES, 0, (GLsizei)(dv.size() / 5));
        glBindVertexArray(0);
        glDeleteVertexArrays(1, &tmpVao);
      }
      glDisable(GL_POLYGON_OFFSET_FILL);
    }

    // 粒子 + 曳光
    {
      glUseProgram(fxProg);
      glEnable(GL_BLEND);
      glBlendFunc(GL_SRC_ALPHA, GL_ONE);
      glDepthMask(GL_FALSE);
      GLint fVP = glGetUniformLocation(fxProg, "uVP");
      GLint fPS = glGetUniformLocation(fxProg, "uPointScale");
      glUniformMatrix4fv(fVP, 1, GL_FALSE, vp.m);
      glUniform1f(fPS, (float)h * 0.664f);
      std::vector<float> fv;
      for (auto& p : particles) fv.insert(fv.end(), {p.pos.x, p.pos.y, p.pos.z, p.r, p.g, p.b, p.a, p.size});
      for (auto& t : tracers) {
        for (int i = 0; i <= 6; i++) {
          V3 pp = t.a + (t.b - t.a) * (i / 6.f);
          fv.insert(fv.end(), {pp.x, pp.y, pp.z, 1.f, t.enemy ? 0.45f : 0.8f, t.enemy ? 0.2f : 0.45f, std::min(1.f, t.life / 0.07f), 0.035f});
        }
      }
      if (!fv.empty()) {
        glBindBuffer(GL_ARRAY_BUFFER, fxVbo);
        glBufferData(GL_ARRAY_BUFFER, fv.size() * sizeof(float), fv.data(), GL_DYNAMIC_DRAW);
        GLuint tmpVao; glGenVertexArrays(1, &tmpVao); glBindVertexArray(tmpVao);
        glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)0);
        glEnableVertexAttribArray(1); glVertexAttribPointer(1, 4, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(3 * sizeof(float)));
        glEnableVertexAttribArray(2); glVertexAttribPointer(2, 1, GL_FLOAT, GL_FALSE, 8 * sizeof(float), (void*)(7 * sizeof(float)));
        glDrawArrays(GL_POINTS, 0, (GLsizei)(fv.size() / 8));
        glBindVertexArray(0);
        glDeleteVertexArrays(1, &tmpVao);
      }
      glDepthMask(GL_TRUE);
      glDisable(GL_BLEND);
    }

    // 武器视图模型（最后画，清深度，FOV 62）
    if (weaponModel.ok) {
      glClear(GL_DEPTH_BUFFER_BIT);
      Mat4 vproj = perspective(62.f * 3.14159f / 180.f, (float)w / (float)h, 0.01f, 5.f);
      // 模型对齐：最长轴转到 -Z、缩放到 0.66m、枪托在原点（复刻 WeaponViewmodel 的摆正）
      const float* b0 = weaponModel.bmin; const float* b1 = weaponModel.bmax;
      float sizeX = b1[0] - b0[0], sizeZ = b1[2] - b0[2];
      float longest = std::max(sizeX, sizeZ);
      float flip = sizeX > sizeZ ? 1.5708f : 0.f;
      float s = longest > 1e-6f ? 0.66f / longest : 1.f;
      V3 c = {(b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2, 0};
      V3 rc = xformP(rotY(flip), c);
      float maxZ = -1e9f;
      for (int i = 0; i < 8; i++) {
        V3 cc = xformP(rotY(flip), {i & 1 ? b1[0] : b0[0], i & 2 ? b1[1] : b0[1], i & 4 ? b1[2] : b0[2]});
        maxZ = std::max(maxZ, cc.z);
      }
      float bobY = std::sin(bobPhase) * 0.008f, bobX = std::cos(bobPhase * 0.5f) * 0.006f;
      float dipY = reloadTimer > 0 ? -0.14f * std::sin(std::min((1.65f - reloadTimer) / 1.65f, 1.f) * 3.14159f) : 0.f;
      Mat4 vm = Mat4::identity();
      vm = mul(vm, translate(0.40f + bobX, -0.22f + bobY + dipY, -0.46f + kick * 0.028f));
      vm = mul(vm, rotX(0.02f - kick * 0.05f));
      vm = mul(vm, translate(-rc.x * s, -rc.y * s, -maxZ * s));
      vm = mul(vm, scaleM(s, s, s));
      vm = mul(vm, rotY(flip));
      glUseProgram(litProg);
      bindLitUniforms(litProg);
      glUniform1f(glGetUniformLocation(litProg, "uVm"), 1.f);
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mul(vproj, vm).m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, vm.m);
      glUniform3f(uEmis, muzzleLife > 0 ? 0.9f : 0.f, muzzleLife > 0 ? 0.55f : 0.f, muzzleLife > 0 ? 0.2f : 0.f);
      glUniform1f(uMetal, 0.55f); glUniform1f(uRough, 0.45f); glUniform1f(uTexW, 0.f);
      setMaps(nullptr);
      glBindVertexArray(weaponModel.vao);
      for (auto& sub : weaponModel.subs) {
        glUniform4f(uBase, sub.color[0], sub.color[1], sub.color[2], sub.color[3]);
        glDrawElements(GL_TRIANGLES, sub.indexCount, GL_UNSIGNED_INT, (void*)(uintptr_t)(sub.firstIndex * 4));
      }
      // 枪口火光（贴图四边形，相机空间）
      if (muzzleLife > 0 && flashTex) {
        glUseProgram(quadProg);
        glEnable(GL_BLEND);
        glBlendFunc(GL_SRC_ALPHA, GL_ONE);
        glDepthMask(GL_FALSE);
        std::vector<float> qv;
        V3 mz = {0.40f, -0.19f, -1.15f};
        float fs = 0.13f;
        V3 cs[4] = {{mz.x - fs, mz.y - fs, mz.z}, {mz.x + fs, mz.y - fs, mz.z}, {mz.x + fs, mz.y + fs, mz.z}, {mz.x - fs, mz.y + fs, mz.z}};
        const float uvs[4][2] = {{0, 0}, {1, 0}, {1, 1}, {0, 1}};
        int order[6] = {0, 1, 2, 0, 2, 3};
        for (int oi : order) qv.insert(qv.end(), {cs[oi].x, cs[oi].y, cs[oi].z, uvs[oi][0], uvs[oi][1]});
        glBindBuffer(GL_ARRAY_BUFFER, quadVbo);
        glBufferData(GL_ARRAY_BUFFER, qv.size() * sizeof(float), qv.data(), GL_DYNAMIC_DRAW);
        GLuint tmpVao; glGenVertexArrays(1, &tmpVao); glBindVertexArray(tmpVao);
        glEnableVertexAttribArray(0); glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 5 * sizeof(float), (void*)0);
        glEnableVertexAttribArray(1); glVertexAttribPointer(1, 2, GL_FLOAT, GL_FALSE, 5 * sizeof(float), (void*)(3 * sizeof(float)));
        glUniformMatrix4fv(glGetUniformLocation(quadProg, "uMVP"), 1, GL_FALSE, vproj.m);
        glUniform4f(glGetUniformLocation(quadProg, "uTint"), 1, 1, 1, muzzleLife / 0.05f);
        glUniform1i(glGetUniformLocation(quadProg, "uTex"), 0);
        glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, flashTex);
        glDrawArrays(GL_TRIANGLES, 0, 6);
        glBindVertexArray(0);
        glDeleteVertexArrays(1, &tmpVao);
        glDepthMask(GL_TRUE);
        glDisable(GL_BLEND);
      }
    }
    if (diagFrameProbe) {
      uint8_t sp[4] = {0, 0, 0, 0};
      glBindFramebuffer(GL_FRAMEBUFFER, sceneFbo);
      glReadPixels(w / 2, h - 12, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, sp);
      LOGI("diag after-weapon px = %d %d %d %d err=0x%x", sp[0], sp[1], sp[2], sp[3], glGetError());
      glBindFramebuffer(GL_FRAMEBUFFER, 0);
    }
    // 一次性诊断（第 6 帧）：回读场景离屏图中心像素（此刻武器已画完、仍是场景内容）
    if (diagFrameProbe) {
      glBindFramebuffer(GL_FRAMEBUFFER, sceneFbo);
      uint8_t px[4] = {0, 0, 0, 0};
      glReadPixels(w / 2, h / 2, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, px);
      LOGI("diag scene center px = %d %d %d %d (err 0x%x)", px[0], px[1], px[2], px[3], glGetError());
      uint8_t px2[4] = {0, 0, 0, 0};
      glReadPixels(w / 2, h / 4, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, px2);
      LOGI("diag scene lower px = %d %d %d %d", px2[0], px2[1], px2[2], px2[3]);
      uint8_t px3[4] = {0, 0, 0, 0};
      glReadPixels(w / 2, h - 12, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, px3);
      LOGI("diag scene sky px = %d %d %d %d", px3[0], px3[1], px3[2], px3[3]);
      uint8_t px4[4] = {0, 0, 0, 0};
      glReadPixels(12, 12, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, px4);
      LOGI("diag scene corner px = %d %d %d %d texIds ground=%u hdr=%u white=%u", px4[0], px4[1], px4[2], px4[3],
           texGround.color, hdrTex, whiteTex);
      glBindFramebuffer(GL_FRAMEBUFFER, 0);
    }
    glBindFramebuffer(GL_FRAMEBUFFER, 0);

    // ===== 后期：Bloom + 合成 =====
    glDisable(GL_DEPTH_TEST);
    glBindVertexArray(skyVao);
    glUseProgram(brightProg);
    glUniform1i(glGetUniformLocation(brightProg, "uTex"), 0);
    glBindFramebuffer(GL_FRAMEBUFFER, bloomFbo[0]);
    glViewport(0, 0, std::max(w / 2, 1), std::max(h / 2, 1));
    glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, sceneTex);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glUseProgram(blurProg);
    glUniform1i(glGetUniformLocation(blurProg, "uTex"), 0);
    for (int i = 0; i < 2; i++) {
      glBindFramebuffer(GL_FRAMEBUFFER, bloomFbo[1]);
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, bloomTex[0]);
      glUniform2f(glGetUniformLocation(blurProg, "uDir"), 1.f / std::max(w / 2, 1), 0);
      glDrawArrays(GL_TRIANGLES, 0, 3);
      glBindFramebuffer(GL_FRAMEBUFFER, bloomFbo[0]);
      glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, bloomTex[1]);
      glUniform2f(glGetUniformLocation(blurProg, "uDir"), 0, 1.f / std::max(h / 2, 1));
      glDrawArrays(GL_TRIANGLES, 0, 3);
    }
    glBindFramebuffer(GL_FRAMEBUFFER, 0);
    glViewport(0, 0, w, h);
    glUseProgram(compProg);
    glUniform1i(glGetUniformLocation(compProg, "uScene"), 0);
    glUniform1i(glGetUniformLocation(compProg, "uBloom"), 1);
    glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, sceneTex);
    glActiveTexture(GL_TEXTURE1); glBindTexture(GL_TEXTURE_2D, bloomTex[0]);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glEnable(GL_DEPTH_TEST);

    // 一次性诊断（第 6 帧）：回读最终画面中心像素，区分场景暗 vs 合成暗
    if (frameNo == 7) {
      uint8_t px[4] = {0, 0, 0, 0};
      glReadPixels(w / 2, h / 2, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, px);
      LOGI("diag composite center px = %d %d %d %d (err 0x%x)", px[0], px[1], px[2], px[3], glGetError());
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
    hudTimer -= dt;
    if (hudTimer <= 0) { hudTimer = 0.15f; callHud(); }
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
  LOGI("native engine started (full game)");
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

// 按钮：0 开火(按下/松开) 1 换弹 2 跳跃
JNIEXPORT void JNICALL
Java_com_cn210_outpost07_NativeGameActivity_nativeButton(JNIEnv*, jobject, jint id, jboolean down) {
  std::lock_guard<std::mutex> lk(g.inputMutex);
  if (id == 0) g.input.firing = down;
  else if (id == 1 && down) g.input.reloadPressed = true;
  else if (id == 2 && down) g.input.jumpPressed = true;
}

}  // extern "C"
