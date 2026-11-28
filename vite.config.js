import { defineConfig } from 'vite';

// Port 5173, bound to 0.0.0.0 so the sandbox preview proxy can reach it.
// `allowedHosts` lets the *.e2b.app preview host through.
export default defineConfig({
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
  },
  optimizeDeps: { include: ['three', 'cannon-es'] },
});
