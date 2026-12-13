'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

test('Rendimiento KaTeX: MathRenderer usa caché LRU y output:"html" para reducir nodos DOM ~50 %', () => {
  let calls = 0;
  let lastOpts = null;
  const sandbox = {
    console,
    Math,
    Map,
    katex: {
      renderToString(latex, opts) {
        calls++;
        lastOpts = opts;
        return `<span class="katex-html">${latex}</span>`;
      }
    },
    window: null
  };
  sandbox.window = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/math-renderer.js'), 'utf8'), sandbox);

  const mr = sandbox.MatInteractiva.MathRenderer;
  assert.equal(typeof mr.clearRenderCache, 'function', 'MathRenderer debe exponer clearRenderCache()');

  const first = mr.renderMath('\\frac{x^2 - 1}{x - 1}', true);
  const second = mr.renderMath('\\frac{x^2 - 1}{x - 1}', true);
  assert.equal(first, second);
  assert.equal(calls, 1, 'La segunda llamada idéntica a renderMath debe servirse desde caché LRU');
  assert.equal(lastOpts.output, 'html', 'KaTeX debe renderizar con output:"html" para evitar nodos MathML duplicados');

  const rt1 = mr.formatRichText('Evaluar $x^2 + 1$ y $x^2 + 1$');
  const rt2 = mr.formatRichText('Evaluar $x^2 + 1$ y $x^2 + 1$');
  assert.equal(rt1, rt2);
  assert.equal(calls, 2, 'formatRichText repetido debe resolverse desde caché LRU sin recompilar KaTeX');

  mr.clearRenderCache();
  mr.renderMath('\\frac{x^2 - 1}{x - 1}', true);
  assert.equal(calls, 3, 'clearRenderCache debe limpiar el caché LRU');
});

test('Preparación móvil y WebView empaquetable: defer en scripts, viewport-fit=cover, content-visibility, 24 FPS, debounce, SW Cache-First e íconos ligeros', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');
  const dashCode = fs.readFileSync(path.join(ROOT_DIR, 'js/views/dashboard.js'), 'utf8');
  const fsCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/formula-sheets.js'), 'utf8');
  const ambCode = fs.readFileSync(path.join(ROOT_DIR, 'js/engine/ambient-bg.js'), 'utf8');
  const swCode = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
  const compCss = fs.readFileSync(path.join(ROOT_DIR, 'css/components.css'), 'utf8');
  const printCss = fs.readFileSync(path.join(ROOT_DIR, 'css/print.css'), 'utf8');

  // 1) Todos los <script src="..."> en index.html deben llevar defer
  const scriptTags = [...html.matchAll(/<script\b[^>]*src="[^"]+"[^>]*>/g)].map((m) => m[0]);
  assert.ok(scriptTags.length >= 90);
  const nonDeferred = scriptTags.filter((tag) => !/\bdefer\b/.test(tag));
  assert.equal(nonDeferred.length, 0, `Todos los scripts de index.html deben tener defer; faltan en: ${nonDeferred.join(', ')}`);

  // 2) Viewport cover y status bar para móvil/Capacitor
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /apple-mobile-web-app-status-bar-style/);

  // 3) Virtualización CSS content-visibility: auto + reset en @media print + overscroll/touch-action
  assert.match(compCss, /content-visibility:\s*auto/);
  assert.match(compCss, /overscroll-behavior-y:\s*contain/);
  assert.match(compCss, /touch-action:\s*manipulation/);
  assert.match(printCss, /content-visibility:\s*visible\s*!important/);

  // 4) Tope de FPS y pausa bajo modales en ambient-bg.js
  assert.match(ambCode, /TARGET_FPS\s*=\s*24/);
  assert.match(ambCode, /FRAME_INTERVAL_MS/);
  assert.match(ambCode, /isOverlayBlockingBackground/);

  // 5) Delegación de eventos y debounce en buscadores
  assert.match(fsCode, /fsDelegated/);
  assert.match(fsCode, /searchDebounceTimer/);
  assert.match(dashCode, /mapFilterTimer/);
  assert.match(appCode, /globalSearchTimer/);

  // 6) Empaquetado móvil en app.js: detección WebView y hook handleNativeBack
  assert.match(appCode, /function isNativePackagedWebView\(/);
  assert.match(appCode, /function handleNativeBack\(/);
  assert.match(appCode, /handleNativeBack/);

  // 7) SW Cache-First para js/ y css/ versionados
  assert.match(swCode, /reqUrl\.pathname\.includes\('\/js\/'\)/);
  assert.match(swCode, /reqUrl\.pathname\.includes\('\/css\/'\)/);

  // 8) Peso optimizado de íconos PNG (< 80 KB en total los 4 archivos)
  const iconFiles = ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
  const totalIconBytes = iconFiles.reduce((sum, f) => sum + fs.statSync(path.join(ROOT_DIR, 'icons', f)).size, 0);
  assert.ok(totalIconBytes < 80 * 1024, `Los 4 íconos PNG deben pesar < 80 KB combinados (actual: ${(totalIconBytes / 1024).toFixed(1)} KB)`);

  // 9) Diferenciación Celular vs Tablet y carga defer de MateTic AI
  const respCss = fs.readFileSync(path.join(ROOT_DIR, 'css', 'responsive.css'), 'utf8');
  assert.match(respCss, /@media \(max-width: 767px\)[\s\S]*?min-height:\s*50px/);
  assert.match(respCss, /@media \(min-width: 768px\) and \(max-width: 1024px\)/);
  assert.match(html, /<script defer src="js\/engine\/ai-domain-guard\.js"><\/script>/);
  assert.match(html, /<script defer src="js\/engine\/ai-context-builder\.js"><\/script>/);
  assert.match(html, /<script defer src="js\/engine\/ai-orchestrator\.js"><\/script>/);
});
