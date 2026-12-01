// native_engine.cpp — OUTPOST 07 原生 C++ 渲染引擎（N1a 骨架）
//
// 为什么要这一层：WebView 的 WebGL 上下文由系统 GPU 进程托管，显存压力/驱动复位时
// 会 webglcontextlost 且 WebView 无独立 GPU 进程可重启，只能整页重载、还可能卡在恢复页。
// 原生路径自己持有 EGL 上下文：Surface 被销毁/重建、切后台回来，都由渲染线程自己
// teardown + recreate，不存在"卡在恢复画面"。Web 与 Godot 都不参与本路径的显示；
// Godot 仍按原融合方式作为 1x1 探针留在宿主里。
//
// N1a 范围：EGL/GLES3 管线、程序化竞技场（地面网格+围墙+掩体墙+中央平台，与网页版
// LevelBuilder 的 AREA/PLATFORM 尺寸对齐）、第一人称相机（左半屏虚拟摇杆移动、
// 右半屏拖拽视角）、FPS 回调。玩法系统（敌人/射击/物理）按里程碑后续移植。

#include <jni.h>
#include <android/native_window.h>
#include <android/native_window_jni.h>
#include <android/log.h>
#include <EGL/egl.h>
#include <GLES3/gl3.h>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <mutex>
#include <thread>
#include <vector>

#define LOG_TAG "OutpostNative"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, __VA_ARGS__)

// ---------------------------------------------------------------- 数学（最小集）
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
static Mat4 mul(const Mat4& a, const Mat4& b) {
  Mat4 r{};
  for (int c = 0; c < 4; c++) for (int row = 0; row < 4; row++) {
    float s = 0; for (int k = 0; k < 4; k++) s += a.m[k*4+row] * b.m[c*4+k];
    r.m[c*4+row] = s;
  }
  return r;
}
static Mat4 translate(float x, float y, float z) {
  Mat4 r = Mat4::identity(); r.m[12]=x; r.m[13]=y; r.m[14]=z; return r;
}
static Mat4 scaleM(float x, float y, float z) {
  Mat4 r = Mat4::identity(); r.m[0]=x; r.m[5]=y; r.m[10]=z; return r;
}
static Mat4 rotY(float a) {
  Mat4 r = Mat4::identity(); float c=std::cos(a), s=std::sin(a);
  r.m[0]=c; r.m[2]=-s; r.m[8]=s; r.m[10]=c; return r;
}

// ---------------------------------------------------------------- 场景数据
struct Box { float cx, cy, cz, sx, sy, sz, r, g, b; };
static const std::vector<Box>& sceneBoxes() {
  static const std::vector<Box> boxes = [] {
    std::vector<Box> v;
    const float wallC[3] = {0.42f, 0.46f, 0.50f};
    // 围墙（与网页版 AREA minX-22 maxX22 minZ-24 maxZ18、高 3.6、厚 0.5 对齐）
    v.push_back({0, 1.8f, -24, 44, 3.6f, 0.5f, wallC[0], wallC[1], wallC[2]});
    v.push_back({0, 1.8f,  18, 44, 3.6f, 0.5f, wallC[0], wallC[1], wallC[2]});
    v.push_back({-22, 1.8f, -3, 0.5f, 3.6f, 42, wallC[0], wallC[1], wallC[2]});
    v.push_back({ 22, 1.8f, -3, 0.5f, 3.6f, 42, wallC[0], wallC[1], wallC[2]});
    // 中央平台（PLATFORM x0 z-5 half8 y0.22）
    v.push_back({0, 0.11f, -5, 16, 0.22f, 16, 0.36f, 0.38f, 0.40f});
    // 掩体墙（对应网页版 CoverWall 的几个代表位置）
    const float cov[3] = {0.50f, 0.44f, 0.36f};
    v.push_back({-10.4f, 0.9f, -8, 0.4f, 1.8f, 4.2f, cov[0], cov[1], cov[2]});
    v.push_back({-10.4f, 0.9f, -4, 0.4f, 1.8f, 4.2f, cov[0], cov[1], cov[2]});
    v.push_back({ 10.4f, 0.9f, -8, 0.4f, 1.8f, 4.2f, cov[0], cov[1], cov[2]});
    v.push_back({ 10.4f, 0.9f, -4, 0.4f, 1.8f, 4.2f, cov[0], cov[1], cov[2]});
    v.push_back({-2, 0.9f, -15, 4.4f, 1.8f, 0.4f, cov[0], cov[1], cov[2]});
    v.push_back({ 2, 0.9f, -15, 4.4f, 1.8f, 0.4f, cov[0], cov[1], cov[2]});
    // 几个道具箱（点缀 + 后续射击/可破坏的目标位）
    v.push_back({3.2f, 0.31f, -6.5f, 0.62f, 0.62f, 0.62f, 0.54f, 0.44f, 0.30f});
    v.push_back({-3.6f, 0.31f, -5.2f, 0.62f, 0.62f, 0.62f, 0.54f, 0.44f, 0.30f});
    v.push_back({6.8f, 0.31f, 3.4f, 0.62f, 0.62f, 0.62f, 0.54f, 0.44f, 0.30f});
    v.push_back({-7.5f, 0.31f, 4.6f, 0.62f, 0.62f, 0.62f, 0.54f, 0.44f, 0.30f});
    return v;
  }();
  return boxes;
}

// ---------------------------------------------------------------- 著色器
static const char* kVert = R"GLSL(#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
uniform mat4 uMVP;
uniform mat4 uModel;
out vec3 vNormal;
out vec3 vWorld;
void main(){
  vec4 w = uModel * vec4(aPos,1.0);
  vWorld = w.xyz;
  vNormal = mat3(uModel) * aNormal;
  gl_Position = uMVP * vec4(aPos,1.0);
}
)GLSL";
static const char* kFrag = R"GLSL(#version 300 es
precision mediump float;
in vec3 vNormal;
in vec3 vWorld;
uniform vec3 uColor;
uniform vec3 uCamPos;
out vec4 fragColor;
void main(){
  vec3 n = normalize(vNormal);
  vec3 sunDir = normalize(vec3(-0.45, 0.75, 0.35));
  float diff = max(dot(n, sunDir), 0.0);
  vec3 col = uColor * (0.32 + 0.75 * diff);
  // 地面网格线（世界坐标程序化生成，免贴图先验证管线）
  if (abs(n.y) > 0.9 && vWorld.y < 0.05) {
    vec2 g = abs(fract(vWorld.xz) - 0.5);
    float line = smoothstep(0.48, 0.5, max(g.x, g.y));
    col = mix(col, col * 1.6 + vec3(0.02, 0.05, 0.06), line * 0.7);
  }
  float dist = length(vWorld - uCamPos);
  float fog = smoothstep(30.0, 110.0, dist);
  col = mix(col, vec3(0.24, 0.29, 0.35), fog);
  fragColor = vec4(col, 1.0);
}
)GLSL";

static GLuint compileShader(GLenum type, const char* src) {
  GLuint s = glCreateShader(type);
  glShaderSource(s, 1, &src, nullptr);
  glCompileShader(s);
  GLint ok = 0; glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
  if (!ok) { char buf[512]; glGetShaderInfoLog(s, sizeof(buf), nullptr, buf); LOGE("shader: %s", buf); }
  return s;
}

// ---------------------------------------------------------------- 引擎状态
struct Engine {
  std::thread thread;
  std::atomic<bool> running{false};
  ANativeWindow* window = nullptr;
  std::mutex windowMutex;
  JavaVM* vm = nullptr;
  jobject activity = nullptr;  // global ref（FPS 回调用）

  // 相机/输入（触摸线程写、渲染线程读，用 mutex 保护小结构体）
  struct Input {
    float yaw = 0.f;   // 出生点 (0,14) 朝 -Z 看向中央平台
    float pitch = 0.f;
    float moveX = 0.f, moveY = 0.f;  // 摇杆（-1..1）
    int movePointer = -1; float moveOx = 0, moveOy = 0;
    int lookPointer = -1; float lookLx = 0, lookLy = 0;
  } input;
  std::mutex inputMutex;
  float camX = 0.f, camZ = 14.f;
  static constexpr float kEye = 1.72f;
};
static Engine g;

// 立方体几何（位置+法线）
static const float kCube[] = {
  // -Z
  -0.5f,-0.5f,-0.5f, 0,0,-1,  0.5f,-0.5f,-0.5f, 0,0,-1,  0.5f,0.5f,-0.5f, 0,0,-1,
  -0.5f,-0.5f,-0.5f, 0,0,-1,  0.5f,0.5f,-0.5f, 0,0,-1,  -0.5f,0.5f,-0.5f, 0,0,-1,
  // +Z
  -0.5f,-0.5f,0.5f, 0,0,1,  0.5f,0.5f,0.5f, 0,0,1,  0.5f,-0.5f,0.5f, 0,0,1,
  -0.5f,-0.5f,0.5f, 0,0,1,  -0.5f,0.5f,0.5f, 0,0,1,  0.5f,0.5f,0.5f, 0,0,1,
  // -X
  -0.5f,-0.5f,-0.5f, -1,0,0,  -0.5f,0.5f,0.5f, -1,0,0,  -0.5f,-0.5f,0.5f, -1,0,0,
  -0.5f,-0.5f,-0.5f, -1,0,0,  -0.5f,0.5f,-0.5f, -1,0,0,  -0.5f,0.5f,0.5f, -1,0,0,
  // +X
  0.5f,-0.5f,-0.5f, 1,0,0,  0.5f,-0.5f,0.5f, 1,0,0,  0.5f,0.5f,0.5f, 1,0,0,
  0.5f,-0.5f,-0.5f, 1,0,0,  0.5f,0.5f,0.5f, 1,0,0,  0.5f,0.5f,-0.5f, 1,0,0,
  // -Y
  -0.5f,-0.5f,-0.5f, 0,-1,0,  0.5f,-0.5f,0.5f, 0,-1,0,  0.5f,-0.5f,-0.5f, 0,-1,0,
  -0.5f,-0.5f,-0.5f, 0,-1,0,  -0.5f,-0.5f,0.5f, 0,-1,0,  0.5f,-0.5f,0.5f, 0,-1,0,
  // +Y
  -0.5f,0.5f,-0.5f, 0,1,0,  0.5f,0.5f,-0.5f, 0,1,0,  0.5f,0.5f,0.5f, 0,1,0,
  -0.5f,0.5f,-0.5f, 0,1,0,  0.5f,0.5f,0.5f, 0,1,0,  -0.5f,0.5f,0.5f, 0,1,0,
};

// ---------------------------------------------------------------- 渲染线程
static void renderLoop() {
  EGLDisplay display = EGL_NO_DISPLAY;
  EGLContext context = EGL_NO_CONTEXT;
  EGLSurface surface = EGL_NO_SURFACE;
  ANativeWindow* currentWindow = nullptr;
  GLuint program = 0, vbo = 0, vao = 0;
  GLint uMVP = -1, uModel = -1, uColor = -1, uCamPos = -1;

  auto teardownGL = [&]() {
    if (display != EGL_NO_DISPLAY) {
      eglMakeCurrent(display, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT);
      if (program) glDeleteProgram(program);
      if (vbo) glDeleteBuffers(1, &vbo);
      if (vao) glDeleteVertexArrays(1, &vao);
      if (surface != EGL_NO_SURFACE) eglDestroySurface(display, surface);
      if (context != EGL_NO_CONTEXT) eglDestroyContext(display, context);
      eglTerminate(display);
    }
    display = EGL_NO_DISPLAY; context = EGL_NO_CONTEXT; surface = EGL_NO_SURFACE;
    program = vbo = vao = 0; currentWindow = nullptr;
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

    GLuint vs = compileShader(GL_VERTEX_SHADER, kVert);
    GLuint fs = compileShader(GL_FRAGMENT_SHADER, kFrag);
    program = glCreateProgram();
    glAttachShader(program, vs); glAttachShader(program, fs);
    glLinkProgram(program);
    glDeleteShader(vs); glDeleteShader(fs);
    uMVP = glGetUniformLocation(program, "uMVP");
    uModel = glGetUniformLocation(program, "uModel");
    uColor = glGetUniformLocation(program, "uColor");
    uCamPos = glGetUniformLocation(program, "uCamPos");

    glGenVertexArrays(1, &vao);
    glGenBuffers(1, &vbo);
    glBindVertexArray(vao);
    glBindBuffer(GL_ARRAY_BUFFER, vbo);
    glBufferData(GL_ARRAY_BUFFER, sizeof(kCube), kCube, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 6 * sizeof(float), (void*)0);
    glEnableVertexAttribArray(1);
    glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, 6 * sizeof(float), (void*)(3 * sizeof(float)));
    glEnable(GL_DEPTH_TEST);
    currentWindow = win;
    LOGI("EGL/GLES3 context created (self-owned, recreatable)");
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
      if (win && !setupGL(win)) {
        LOGE("EGL setup failed, will retry");
        std::this_thread::sleep_for(std::chrono::milliseconds(200));
        continue;
      }
    }
    if (!currentWindow) { std::this_thread::sleep_for(std::chrono::milliseconds(50)); continue; }

    auto now = std::chrono::steady_clock::now();
    float dt = std::chrono::duration<float>(now - last).count();
    last = now;
    if (dt > 0.1f) dt = 0.1f;

    // --- 输入快照 + 移动（带竞技场范围钳制，避免穿出围墙） ---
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
    glViewport(0, 0, w, h);
    glClearColor(0.24f, 0.29f, 0.35f, 1.f);
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);

    Mat4 proj = perspective(74.f * 3.14159f / 180.f, h > 0 ? (float)w / (float)h : 1.7f, 0.08f, 260.f);
    // 视图矩阵：先转 pitch/yaw 再平移到相机
    float cp = std::cos(in.pitch), sp = std::sin(in.pitch);
    Mat4 rotX = Mat4::identity(); rotX.m[5]=cp; rotX.m[6]=sp; rotX.m[9]=-sp; rotX.m[10]=cp;
    Mat4 view = mul(rotX, mul(rotY(in.yaw), translate(-g.camX, -Engine::kEye, -g.camZ)));
    Mat4 vp = mul(proj, view);

    glUseProgram(program);
    glUniform3f(uCamPos, g.camX, Engine::kEye, g.camZ);
    glBindVertexArray(vao);

    auto drawBox = [&](const Box& b) {
      Mat4 model = mul(translate(b.cx, b.cy, b.cz), scaleM(b.sx, b.sy, b.sz));
      Mat4 mvp = mul(vp, model);
      glUniformMatrix4fv(uMVP, 1, GL_FALSE, mvp.m);
      glUniformMatrix4fv(uModel, 1, GL_FALSE, model.m);
      glUniform3f(uColor, b.r, b.g, b.b);
      glDrawArrays(GL_TRIANGLES, 0, 36);
    };
    // 地面（大薄盒，顶面 y=0）
    drawBox({0, -0.05f, -3, 44, 0.1f, 42, 0.30f, 0.33f, 0.36f});
    for (const Box& b : sceneBoxes()) drawBox(b);

    if (!eglSwapBuffers(display, surface)) {
      EGLint err = eglGetError();
      if (err == EGL_BAD_SURFACE || err == EGL_CONTEXT_LOST || err == EGL_BAD_NATIVE_WINDOW) {
        // 这正是原生路径的优势点：上下文/表面丢了自己重建，不劳烦用户看恢复页
        LOGI("EGL surface/context lost (0x%x) — recreating", err);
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
Java_com_cn210_outpost07_NativeGameActivity_nativeStart(JNIEnv* env, jobject thiz, jobject surface) {
  if (g.running) return;
  env->GetJavaVM(&g.vm);
  g.activity = env->NewGlobalRef(thiz);
  ANativeWindow* win = ANativeWindow_fromSurface(env, surface);
  { std::lock_guard<std::mutex> lk(g.windowMutex); g.window = win; }
  g.running = true;
  g.thread = std::thread(renderLoop);
  LOGI("native engine started");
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

// action: 0=down 1=up 2=move; pointerId 由 Java 传入；坐标为像素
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
