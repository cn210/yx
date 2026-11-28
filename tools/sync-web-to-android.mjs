/**
 * tools/sync-web-to-android.mjs — 把网页游戏产物同步进 Android 工程
 *
 *   1. vite build                 → dist/
 *   2. 清空 app/src/main/assets/www
 *   3. 复制 dist/ 与 public/assets 到 www/
 *
 * 用法：
 *   npm run android:web        （= vite build && node tools/sync-web-to-android.mjs）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const DEST = path.join(ROOT, 'app', 'src', 'main', 'assets', 'www');

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('[sync] 找不到 dist/index.html，请先执行 `npm run build`');
  process.exit(1);
}

fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
fs.cpSync(DIST, DEST, { recursive: true });

// 统计体积，方便在手机上判断安装包大小
const walk = (dir) => {
  let bytes = 0;
  let files = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const r = walk(p);
      bytes += r.bytes;
      files += r.files;
    } else {
      bytes += fs.statSync(p).size;
      files += 1;
    }
  }
  return { bytes, files };
};
const { bytes, files } = walk(DEST);
console.log(
  `[sync] 已同步到 app/src/main/assets/www — ${files} 个文件, ${(bytes / 1024 / 1024).toFixed(1)} MB`,
);
