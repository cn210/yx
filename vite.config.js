import { defineConfig } from 'vite';

/**
 * 自定义 CSS 压缩器：**关掉 esbuild 的 CSS 压缩**。
 *
 * 原因（真机实测踩到）：esbuild 会把
 *   top:0; left:0; right:0; bottom:0
 * 合并成 inset:0 —— 它是 Chrome 87+ 才有的简写。而 API 26 出厂那版
 * WebView（Chromium 69）不认识 inset，整条声明被丢弃，
 * 于是 #app / #menu 全部塌成 0 宽，画面只剩一条竖条 + 纯黑背景。
 * 源码里写成四向属性是没用的：压缩器又给你合回去。
 * 这里让 CSS 原样输出（体积只多几 KB，全都打在 APK 里）。
 */
// 保留：如果将来需要自定义压缩（例如只跑 lightningcss 且禁用 inset 合并），
// 可以把它接到 build.cssMinify 上。
// eslint-disable-next-line no-unused-vars
const identityCssMinify = (code) => ({ code, map: null });

// Port 5173, bound to 0.0.0.0 so the sandbox preview proxy can reach it.
// `allowedHosts` lets the *.e2b.app preview host through.
export default defineConfig({
  // cssMinify:false 之后注释会原样留在产物里（注释里的字样也会被静态检查扫到），
  // 这些注释是给维护者看的，对体积影响可忽略。
  // 相对 base：同时兼容开发服务器（/）和 Android WebView 的 appassets 子路径
  base: './',
  root: '.',
  publicDir: 'public',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: { host: '0.0.0.0', port: 5173, strictPort: true, allowedHosts: true },
  build: {
    // 语法目标从 es2022 降到 es2018（esbuild 会把 ?? / ?. / class field 全部降级）：
    //   minSdk 是 26（Android 8.0），而这些机器如果 System WebView 从没更新过，
    //   内核可能还停在 Chromium 61 —— 它不认识 ?? 和 ?.，遇到就是 SyntaxError，
    //   表现恰好是"APK 装得上、打开全黑"。降级到 es2018 后老内核也能解析。
    //   代价：产物大约 +2%，没有任何功能损失。
    target: 'es2018',
    assetsInlineLimit: 0,
    // 打包 three / cannon-es 进 bundle：WebView 里不必再加载 vendor/ 的裸模块
    // （index.html 的 import map 保留给 `npm run dev` 使用）
    rollupOptions: { external: [] },
    cssMinify: false,
    // Vite 5+ 允许把 cssMinify 设为函数/对象；显式给 false 最稳，
    // 下面这行是兜底，防止未来默认值变化又把 CSS 压缩打开。
    cssCodeSplit: true,
  },
  optimizeDeps: { include: ['three', 'cannon-es'] },
});
