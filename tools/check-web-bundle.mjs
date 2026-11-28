/**
 * tools/check-web-bundle.mjs — 静态校验 vite 产物，防止"装上去黑屏"这类问题再溜进 APK
 *
 * 检查项：
 *   1. dist/index.html 的每段内联 <script> 都能被 Node 解析（坏转义 / 截断会立刻发现）
 *   2. 主 bundle 里不残留 ?? / ?. / class field 等新语法（老 WebView 会 SyntaxError）
 *   3. index.html 引用的 JS/CSS 文件确实存在
 *   4. 关键资源（hdri / glb / 贴图 / 音频）都在产物目录里
 *   5. main.js 仍然上报心跳（window.__hb），否则宿主的超时自检会误报
 *
 * 用法：node tools/check-web-bundle.mjs [distDir]
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(ROOT, process.argv[2] ?? 'dist');
const problems = [];
const ok = [];

function fail(msg) {
  problems.push(msg);
}

// ---------- 1. index.html 内联脚本可解析 ----------
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
// 只挑普通脚本；importmap（JSON）由浏览器解析，不是 JS
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="(?:module|importmap)")[^>]*>([\s\S]*?)<\/script>/g)];
scripts.forEach(([, body], i) => {
  try {
    new vm.Script(body, { filename: `index.html#inline-${i}` });
    ok.push(`内联脚本 #${i} 语法正确（${body.trim().length} 字符）`);
  } catch (e) {
    fail(`index.html 内联脚本 #${i} 语法错误：${e.message}`);
  }
});
if (scripts.length === 0) fail('index.html 里找不到内联 boot 脚本（黑屏兜底丢失）');

// ---------- 2. 主 bundle 语法目标 ----------
const bundleName = (html.match(/src="\.\/(assets\/[^"]+\.js)"/) || [])[1];
if (!bundleName) {
  fail('index.html 没有引用任何打包后的 JS');
} else {
  const bundlePath = path.join(DIST, bundleName);
  if (!fs.existsSync(bundlePath)) {
    fail(`index.html 引用的 ${bundleName} 不存在`);
  } else {
    const code = fs.readFileSync(bundlePath, 'utf8');
    // 注意：'x?.5:y' 这种是三元表达式（可选链的属性名不能以数字开头），要排除
    const optionalChain = /[\w$)\]]\?\.(?!\d)[\w$[("`]/g;
    const nullish = /[^?]\?\?[^?]/g;
    const hits = [
      ['??', (code.match(nullish) || []).length],
      ['?.', (code.match(optionalChain) || []).length],
    ].filter(([, n]) => n > 0);
    if (hits.length) {
      fail(`bundle 里残留新语法：${hits.map(([k, n]) => `${k}×${n}`).join(', ')}（老 WebView 会 SyntaxError）`);
    } else {
      ok.push(`bundle 无 ?? / ?. 残留（${(code.length / 1024).toFixed(0)} KB）`);
    }
    // 老 WebView（Android 8 出厂那版 = Chromium 69）缺这些运行时 API，
    // esbuild 不会补，只能在 index.html 里 polyfill。这里断言二者至少有一个。
    const runtimeApis = [
      'globalThis', 'Object.fromEntries', 'Promise.allSettled', 'matchAll', 'queueMicrotask',
      // three.js 直接依赖；Chrome 69（Android 8 出厂 WebView）没有
      'FinalizationRegistry', 'WeakRef', 'requestIdleCallback', 'ResizeObserver', 'IntersectionObserver',
    ];
    const inlineCode = scripts.map(([, body]) => body).join('\n');
    const missing = runtimeApis.filter((api) => code.includes(api) && !inlineCode.includes(api));
    if (missing.length) {
      fail(`bundle 用到了 ${missing.join(', ')}，但 index.html 没有对应 polyfill（Chromium 69 会 ReferenceError）`);
    } else {
      ok.push('运行时 API 在 index.html 都有 polyfill 兜底');
    }

    // 心跳必须存在，否则宿主会误判"没启动"
    if (/__hb/.test(code)) ok.push('bundle 中有启动心跳 window.__hb');
    else fail('bundle 里找不到 window.__hb 心跳（宿主的启动超时自检会误报）');
    // bundle 自己也应该是合法 JS
    try {
      new vm.Script(code, { filename: bundleName });
      ok.push('bundle 语法正确');
    } catch (e) {
      fail(`bundle 语法错误：${e.message}`);
    }
  }
}

// ---------- 3. 引用的静态文件存在 ----------
const refs = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (!fs.existsSync(path.join(DIST, ref))) fail(`index.html 引用的 ${ref} 不存在`);
}
ok.push(`index.html 引用的 ${refs.length} 个静态文件都存在`);

// ---------- 3.5 CSS 兼容性（Chromium 69 = Android 8 出厂 WebView） ----------
// 这些是"新语法/新属性"，老内核会**整条丢弃**，症状极隐蔽：
// 例如 inset:0 被丢弃 → #app 宽高塌成 0 → 画面只剩一条竖条 + 纯黑。
// 特别注意：源码里写四向属性没用，esbuild 的 CSS 压缩会把它们合并回 inset:0。
//
// 检查前必须先剥掉注释（cssMinify:false 会保留注释，注释里的说明文字会被正则误伤），
// 并且要区分两种"inset"：
//   inset: 22%                    ← 缩进简写属性，Chrome 87+，必须拦
//   env(safe-area-inset-top)      ← 环境变量名，Chrome 69 就支持，不能误伤
const cssFiles = fs.readdirSync(path.join(DIST, 'assets'))
  .filter((f) => f.endsWith('.css'))
  .map((f) => path.join(DIST, 'assets', f));
const cssProblems = [];
let dvhAllowed = 0;
for (const f of cssFiles) {
  const css = fs.readFileSync(f, 'utf8');
  const name = path.basename(f);
  const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, '');

  // inset 简写：冒号前不能是 "safe-area-" 之类的前缀
  const insetHits = [...cssNoComments.matchAll(/(?:^|[;{\s])inset\s*:/gm)];
  if (insetHits.length) {
    cssProblems.push(`${name} 里出现 ${insetHits.length} 处 inset 简写（Chrome 87+）。老内核会丢弃整条声明 → 布局塌陷`);
  }

  // dvh：只允许出现在 @supports (height: 100dvh) 的**条件**里（那是特性检测，安全）；
  // 出现在属性值里（height: 100dvh）则老内核直接丢弃，也不能算错——但要在报告里点出来。
  const dvhInValue = [...cssNoComments.matchAll(/[a-z-]+\s*:\s*[^;{}]*\bdvh\b/g)]
    .filter((m) => !/^\s*height\s*:\s*100dvh/.test(m[0]));
  if (/\(height:\s*100dvh\)/.test(cssNoComments)) dvhAllowed += 1;
  if (dvhInValue.length) {
    cssProblems.push(
      `${name} 里有用 dvh 作为属性值的地方（${dvhInValue.length} 处，Chrome 108+）。` +
      '若该属性是布局关键尺寸，老内核会丢弃整条 → 请改用 % 并用 @supports 覆盖',
    );
  }
}
if (cssProblems.length) {
  for (const m of cssProblems) fail(m);
} else {
  ok.push(`CSS 无 inset 简写 / 危险的 dvh（${cssFiles.length} 个文件，@supports 特性检测 ${dvhAllowed} 处）`);
}

// ---------- 4. 关键资源 ----------
const required = [
  'assets/hdri/puresky_evening_srgb.hdr',
  'assets/models/weapons/AR_4.glb',
  'assets/models/enemies/Enemy_2Legs_Gun.glb',
  'assets/textures/fx/bullet_hole.png',
  'assets/audio/blaster_repeater.ogg',
];
for (const rel of required) {
  if (!fs.existsSync(path.join(DIST, rel))) fail(`缺少关键资源：${rel}`);
}
ok.push(`关键资源 ${required.length} 项齐全`);

// ---------- 输出 ----------
const bytes = (dir) => {
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    n += e.isDirectory() ? bytes(p) : fs.statSync(p).size;
  }
  return n;
};
console.log(`\n检查目录：${DIST}（${(bytes(DIST) / 1024 / 1024).toFixed(2)} MB）\n`);
for (const line of ok) console.log(`  ✔ ${line}`);
if (problems.length) {
  console.log('');
  for (const p of problems) console.log(`  ✘ ${p}`);
  console.log(`\n共 ${problems.length} 个问题。`);
  process.exit(1);
}
console.log('\nweb 产物检查通过。');
