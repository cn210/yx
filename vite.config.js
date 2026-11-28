import { defineConfig } from 'vite';

// Port 5173, bound to 0.0.0.0 so the sandbox preview proxy can reach it.
// `allowedHosts` lets the *.e2b.app preview host through.
export default defineConfig({
  root: '.',
  publicDir: 'public',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: { host: '0.0.0.0', port: 5173, strictPort: true, allowedHosts: true },
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
