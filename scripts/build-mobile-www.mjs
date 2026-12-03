#!/usr/bin/env node
/* ==========================================================================
   MATETIC - Generador de carpeta www/ para empaquetado APK (Capacitor/Cordova)
   Uso:  node scripts/build-mobile-www.mjs [--out www] [--minify]
   - Copia SOLO los archivos servidos (index.html, manifest, sw.js, js/, css/,
     vendor/, icons/) y excluye tests/, docs/, scripts/, .git/ y node_modules/.
   - --minify: si esbuild está disponible (npx esbuild / dependencia local),
     minifica JS y CSS propios (vendor/ ya viene minificado). Si no está,
     copia sin minificar y lo avisa. El código fuente NUNCA se modifica.
   ========================================================================== */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const outArgIdx = args.indexOf('--out');
const OUT = join(ROOT, outArgIdx >= 0 ? args[outArgIdx + 1] : 'www');
const MINIFY = args.includes('--minify');

const ENTRIES = ['index.html', 'manifest.webmanifest', 'sw.js', 'js', 'css', 'vendor', 'icons'];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function hasEsbuild() {
  try {
    execFileSync('npx', ['--no-install', 'esbuild', '--version'], { stdio: 'ignore' });
    return true;
  } catch (_) {
    return false;
  }
}

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const entry of ENTRIES) {
  const src = join(ROOT, entry);
  if (!existsSync(src)) continue;
  cpSync(src, join(OUT, entry), { recursive: true });
}

let before = 0;
let after = 0;
const files = walk(OUT);
files.forEach((f) => { before += statSync(f).size; });

if (MINIFY) {
  if (!hasEsbuild()) {
    console.warn('⚠️  esbuild no está instalado: se copió sin minificar. Instala con "npm i -D esbuild" y repite con --minify.');
  } else {
    const targets = files.filter((f) => {
      const rel = relative(OUT, f).replace(/\\/g, '/');
      return !rel.startsWith('vendor/') && ['.js', '.css'].includes(extname(f));
    });
    for (const f of targets) {
      try {
        const loader = extname(f) === '.css' ? 'css' : 'js';
        const code = readFileSync(f, 'utf8');
        const min = execFileSync('npx', ['--no-install', 'esbuild', `--loader=${loader}`, '--minify', '--target=es2019,chrome80'], { input: code, maxBuffer: 64 * 1024 * 1024 });
        writeFileSync(f, min);
      } catch (err) {
        console.warn(`⚠️  No se pudo minificar ${relative(OUT, f)}; se conserva el original.`);
      }
    }
  }
}

walk(OUT).forEach((f) => { after += statSync(f).size; });
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
console.log(`✅ Carpeta lista para APK: ${relative(ROOT, OUT) || OUT}`);
console.log(`   Archivos: ${files.length} · Tamaño: ${kb(before)}${MINIFY ? ` → ${kb(after)}` : ''}`);
console.log('   Siguiente paso: npx cap sync android (ver docs/EMPAQUETADO_MOVIL.md)');
