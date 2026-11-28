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
    target: 'es2022',
    assetsInlineLimit: 0,
    // 打包 three / cannon-es 进 bundle：WebView 里不必再加载 vendor/ 的裸模块
    // （index.html 的 import map 保留给 `npm run dev` 使用）
    rollupOptions: { external: [] },
  },
  optimizeDeps: { include: ['three', 'cannon-es'] },
});
