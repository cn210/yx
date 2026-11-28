// Copies a minimal, dependency-complete set of three.js addons into /vendor so the
// game runs as plain ES modules (no bundler / no node_modules required at runtime).
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'node_modules/three/examples/jsm';
const DEST = 'vendor/three/addons';
const entries = [
  'controls/PointerLockControls.js',
  'loaders/GLTFLoader.js',
  'loaders/RGBELoader.js',
  'utils/BufferGeometryUtils.js',
  'postprocessing/EffectComposer.js',
  'postprocessing/RenderPass.js',
  'postprocessing/ShaderPass.js',
  'postprocessing/MaskPass.js',
  'postprocessing/OutputPass.js',
  'postprocessing/UnrealBloomPass.js',
  'postprocessing/SSAOPass.js',
  'postprocessing/SimplexNoise.js',
  'postprocessing/GTAOPass.js',
];

const seen = new Set();
function copy(rel) {
  if (seen.has(rel)) return;
  seen.add(rel);
  const src = path.join(SRC, rel);
  if (!fs.existsSync(src)) { console.warn('missing', rel); return; }
  const code = fs.readFileSync(src, 'utf8');
  const dst = path.join(DEST, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, code);
  for (const m of code.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
    const spec = m[1];
    if (spec.startsWith('.')) {
      const r = path.normalize(path.join(path.dirname(rel), spec));
      if (!r.startsWith('..')) copy(r);
    } else if (spec !== 'three') {
      console.warn('external import', spec, 'in', rel);
    }
  }
}
entries.forEach(copy);
fs.mkdirSync('vendor/three', { recursive: true });
fs.copyFileSync('node_modules/three/build/three.module.js', 'vendor/three/three.module.js');
fs.copyFileSync('node_modules/cannon-es/dist/cannon-es.js', 'vendor/cannon-es.js');
console.log('vendored', seen.size, 'addons');
