/**
 * main.js — 入口（带回真机可读的启动诊断）
 *
 * URL 参数：
 *   ?quality=low|medium|high   画质档位（手机默认 medium，桌面默认 high）
 *   ?touch=1|0                 强制开启/关闭触屏界面（便于桌面调试手机布局）
 *   ?debug=1                   启动后自动打开 F1 诊断面板
 *
 * 【自诊断】真机上黑屏时用户没有任何信息，所以这里做三件事：
 *   1. 尽早挂 window.onerror / unhandledrejection，任何未捕获错误都上报宿主；
 *   2. 打包期静态 import 失败（SyntaxError / 子资源 404）由内联 boot 脚本兜底；
 *   3. 每个初始化阶段都在 window.__stage 上打点，宿主超时会把它读出来。
 * 宿主（Android WebView 外壳）通过 window.AndroidHost 接收；浏览器里自动降级为 DOM 打印。
 */
import { Game } from './game/Game.js';
import { isTouchDevice } from './game/TouchControls.js';

// ---------------------------------------------------------------- 宿主桥
const host = window.AndroidHost ?? null;

// G0 探针入口：宿主（最终来自 Godot 模块）转交的字符串原样打到 console，不影响任何玩法/画质逻辑
window.__onGodotProbe = (msg) => {
  console.log('[GodotProbe] ' + String(msg));
};
const stageEl = () => document.getElementById('load-status');

/** 上报一条日志：宿主 logcat + 屏幕诊断面板都能看到 */
export function report(level, message) {
  const text = String(message);
  try {
    host?.log?.(level, text);
  } catch {
    /* 宿主接口不可用时忽略 */
  }
  if (level === 'error' || level === 'fatal') console.error(`[boot] ${text}`);
}

/** 标记当前阶段，宿主超时探测时能读到卡在哪一步 */
function stage(name) {
  window.__stage = name;
  window.__hb = true;
  window.__lastStageAt = Date.now();
  try {
    host?.heartbeat?.(name);
  } catch {
    /* ignore */
  }
}

/** 致命错误：屏幕上直接显示，同时上报宿主（宿主会弹出可复制的诊断面板） */
function fatal(title, detail) {
  window.__fatal = { title, detail };
  report('fatal', `${title}: ${detail}`);
  try {
    host?.fatal?.(title, String(detail));
  } catch {
    /* ignore */
  }
  // 浏览器里没有宿主面板，至少把原因写到加载界面上
  const el = stageEl();
  if (el) {
    el.textContent = `ERROR: ${title}`;
    el.style.color = '#ff6b5a';
  }
  const box = document.getElementById('load-log');
  if (box) {
    const div = document.createElement('div');
    div.style.color = '#ff6b5a';
    div.textContent = `[ERR] ${title} — ${detail}`;
    box.appendChild(div);
  }
}

// ---------------------------------------------------------------- 全局错误钩子
window.addEventListener('error', (e) => {
  const detail = e?.error?.stack || e?.message || 'unknown error';
  fatal('运行时错误', detail);
});
window.addEventListener('unhandledrejection', (e) => {
  const r = e?.reason;
  fatal('未处理的 Promise 拒绝', r?.stack || r?.message || String(r));
});

stage('script-start');

// 每 2 秒上报一次「阶段 + 加载进度」：
// 宿主的看门狗靠这个区分「卡死了」和「只是慢」——
// 模拟器/低端机上初始化要 30 秒以上是正常的，不能一刀切超时。
setInterval(() => {
  const bar = document.getElementById('load-bar');
  const pct = bar ? bar.style.width || '0%' : '0%';
  try {
    host?.heartbeat?.(`${window.__stage || 'unknown'} ${pct}`);
  } catch {
    /* ignore */
  }
}, 2000);

// ---------------------------------------------------------------- 环境自检
function checkEnvironment() {
  const c = document.createElement('canvas');
  const gl2 = c.getContext('webgl2');
  if (!gl2) {
    // 老设备只有 WebGL1：本工程用了 WebGL2 专属特性（MRT / 浮点 RT），无法降级
    const gl1 = c.getContext('webgl');
    fatal(
      '设备不支持 WebGL2',
      gl1
        ? 'WebView 只能创建 WebGL1 上下文。请在应用商店更新「Android System WebView」后重试。'
        : 'WebGL 完全不可用：WebView 版本过旧，或系统禁用了硬件加速。',
    );
    return false;
  }
  report('info', `WebGL2 OK — ${gl2.getParameter(gl2.VERSION)}`);
  return true;
}

if (!checkEnvironment()) {
  // 明确失败，不再往下初始化（避免在无 WebGL2 的环境里继续抛一堆更难懂的错）
  throw new Error('WebGL2 unavailable');
}

// ---------------------------------------------------------------- 启动
const params = new URLSearchParams(location.search);
const isTouch = params.get('touch') === '1' || (params.get('touch') !== '0' && isTouchDevice());
// 画质：只听用户的（URL 参数 > 上次选择 > 默认高清）。游戏内绝不自动降质——FPS 低也不动，
// 这是用户明确的要求：负载是用户自己的选择。
let storedQuality = null;
try { storedQuality = localStorage.getItem('outpost-quality'); } catch { /* WebView 禁用存储时忽略 */ }
const quality = params.get('quality') ?? storedQuality ?? 'high';

// 菜单画质按钮：点选即保存并带参数重载（画质涉及像素比/阴影/AO，重建渲染管线最可靠）
document.querySelectorAll('[data-quality]').forEach((b) => {
  b.classList.toggle('active', b.dataset.quality === quality);
  b.addEventListener('click', () => {
    try { localStorage.setItem('outpost-quality', b.dataset.quality); } catch { /* ignore */ }
    const u = new URL(location.href);
    u.searchParams.set('quality', b.dataset.quality);
    location.href = u.toString();
  });
});

if (isTouch) document.body.classList.add('touch-ui');

stage('creating-game');
const canvas = document.getElementById('viewport');
let game;
try {
  game = new Game(canvas, quality, { touchMode: isTouch });
} catch (err) {
  fatal('创建 Game 失败', err?.stack || err?.message || String(err));
  throw err;
}

// 初始化过程中的阶段打点：宿主超时检查读的是 window.__stage
const origInit = game.init.bind(game);
game.init = async function initTraced() {
  stage('init');
  const result = await origInit();
  stage('ready');
  return result;
};

game
  .init()
  .then(() => {
    if (params.get('debug') === '1') game.debugPanel.toggle();
    report('info', 'OUTPOST 07 — ready');
    console.info('%c OUTPOST 07 — ready', 'color:#5de3ff;font-weight:bold');
  })
  .catch((err) => {
    fatal('启动失败', err?.stack || err?.message || String(err));
  });

// 浏览器调试用：控制台里直接看最后一次致命错误
window.__lastError = () => window.__fatal ?? null;
