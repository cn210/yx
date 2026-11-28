/**
 * tools/analyze-hdr.mjs — 解析 Radiance .hdr (RGBE) 找出最亮像素（太阳），
 * 用于把方向光的方位角/仰角与 HDRI 太阳位置对齐。
 *
 * 用法: node tools/analyze-hdr.mjs public/assets/hdri/puresky_evening_srgb.hdr
 *
 * 输出约定：
 *   u = x / width   → 方位角 azimuth = (u * 360 + 180) mod 360 - 180（0°=北/-Z，+90°=东/+X）
 *   v = y / height  → 仰角 elevation = (0.5 - v) * 180
 */
import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('usage: node tools/analyze-hdr.mjs <file.hdr>');
  process.exit(1);
}
const buf = fs.readFileSync(file);

// --- header ---
let ptr = 0;
const readLine = () => {
  let s = '';
  while (buf[ptr] !== 0x0a) s += String.fromCharCode(buf[ptr++]);
  ptr++;
  return s;
};
let line = readLine();
if (!line.startsWith('#?')) throw new Error('not a Radiance HDR file');
while (true) {
  line = readLine();
  if (line === '') break;
}
const res = readLine().trim().split(/\s+/);
const height = parseInt(res[1], 10);
const width = parseInt(res[3], 10);

// --- RLE scanlines ---
const px = new Float32Array(width * height * 3);
const chan = [new Uint8Array(width), new Uint8Array(width), new Uint8Array(width), new Uint8Array(width)];

for (let y = 0; y < height; y++) {
  if (buf[ptr] === 2 && buf[ptr + 1] === 2 && ((buf[ptr + 2] << 8) | buf[ptr + 3]) === width) {
    ptr += 4;
    for (let c = 0; c < 4; c++) {
      let i = 0;
      while (i < width) {
        const cnt = buf[ptr++];
        if (cnt > 128) {
          const v = buf[ptr++];
          chan[c].fill(v, i, i + (cnt - 128));
          i += cnt - 128;
        } else {
          chan[c].set(buf.subarray(ptr, ptr + cnt), i);
          ptr += cnt;
          i += cnt;
        }
      }
    }
  } else {
    for (let x = 0; x < width; x++) {
      for (let c = 0; c < 4; c++) chan[c][x] = buf[ptr++];
    }
  }
  for (let x = 0; x < width; x++) {
    const e = chan[3][x];
    const k = (y * width + x) * 3;
    if (e === 0) continue;
    const m = Math.pow(2, e - 128) / 256;
    px[k] = chan[0][x] * m;
    px[k + 1] = chan[1][x] * m;
    px[k + 2] = chan[2][x] * m;
  }
}

let best = -1;
let bx = 0;
let by = 0;
let sum = 0;
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const k = (y * width + x) * 3;
    const l = 0.2126 * px[k] + 0.7152 * px[k + 1] + 0.0722 * px[k + 2];
    sum += l;
    if (l > best) {
      best = l;
      bx = x;
      by = y;
    }
  }
}

const u = (bx + 0.5) / width;
const azimuth = ((u * 360 + 180) % 360 + 360) % 360 - 180;
const elevation = (0.5 - (by + 0.5) / height) * 180;

console.log(`file      : ${file}`);
console.log(`size      : ${width} x ${height}`);
console.log(`peak lum  : ${best.toFixed(3)}  at (${bx}, ${by})`);
console.log(`mean lum  : ${(sum / (width * height)).toFixed(3)}`);
console.log(`azimuth   : ${azimuth.toFixed(1)} deg   (0 = north/-Z, +90 = east/+X)`);
console.log(`elevation : ${elevation.toFixed(1)} deg`);
console.log(`\n→ 把 azimuth / elevation 填入 src/config/Config.js 的 lighting.sun`);
