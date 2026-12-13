'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadMathRendererEnv() {
  const sandbox = {
    console,
    Math,
    katex: {
      renderToString: (latex, opts) => `<span class="katex">${latex}</span>`
    },
    window: null
  };
  sandbox.window = sandbox;

  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'math-renderer.js'), 'utf8');
  vm.runInNewContext(code, sandbox);
  return sandbox.MatInteractiva.MathRenderer;
}

test('formatRichText agrupa paréntesis y puntuación adheridos a matemáticas en línea con .math-inline-group', () => {
  const mr = loadMathRendererEnv();
  const res1 = mr.formatRichText('los Naturales ($\\mathbb{N} = \\{1, 2, 3\\}$) y $f\'(a)$).');
  assert.match(res1, /<span class="math-inline-group">\(<span class="math-inline">.*?<\/span>\)<\/span>/);
  assert.match(res1, /<span class="math-inline-group"><span class="math-inline">.*?<\/span>\)\.<\/span>/);

  // Sin puntuación adherida no envuelve innecesariamente en .math-inline-group
  const res2 = mr.formatRichText('Sea $x = 5$ un número.');
  assert.doesNotMatch(res2, /math-inline-group/);
  assert.match(res2, /<span class="math-inline">.*?<\/span>/);
});

test('Haptics registra wasRecentlyTriggered para evitar vibraciones duplicadas', () => {
  const vibratedCalls = [];
  const sandbox = {
    console,
    Date,
    navigator: {
      vibrate(p) {
        vibratedCalls.push(p);
        return true;
      }
    },
    window: null,
    matchMedia(q) {
      if (q.includes('pointer: coarse')) return { matches: true };
      return { matches: false };
    },
    localStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {}
    }
  };
  sandbox.window = sandbox;

  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'haptics.js'), 'utf8');
  vm.runInNewContext(code, sandbox);

  const Haptics = sandbox.MatInteractiva.Haptics;
  assert.equal(Haptics.wasRecentlyTriggered(120), false);
  assert.equal(Haptics.confirm(), true);
  assert.equal(Haptics.wasRecentlyTriggered(120), true);
  assert.equal(vibratedCalls.length, 1);
});

test('PrepMatTool expone hasActiveExam y abandonActiveExam para proteger exámenes en curso', () => {
  const prepCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'tools', 'prepmat.js'), 'utf8');
  assert.match(prepCode, /function hasActiveExam\(\)/);
  assert.match(prepCode, /function abandonActiveExam\(\)/);
  assert.match(prepCode, /#btn-pm-exit-exam[\s\S]{0,600}confirmAction/);
  assert.match(prepCode, /hasActiveExam,\s*\n\s*abandonActiveExam/);
});

test('CSS y App garantizan transparencia reducida, menú inicial colapsable, flechas scroll y guardias de navegación/salida', () => {
  const viewsDir = path.join(__dirname, '..', 'js', 'views');
  const viewsCode = fs.readdirSync(viewsDir)
    .filter((f) => f.endsWith('.js'))
    .map((f) => fs.readFileSync(path.join(viewsDir, f), 'utf8'))
    .join('\n');
  const appCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8') + '\n' + viewsCode;
  const varsCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'variables.css'), 'utf8');
  const layoutCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'layout.css'), 'utf8');
  const toolsCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'tools.css'), 'utf8');
  const compCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'components.css'), 'utf8');
  const respCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'responsive.css'), 'utf8');

  // Menú inicial colapsable con botón Continuar principal
  assert.match(appCode, /id="hero-more-menu"/);
  assert.match(appCode, /id="btn-hero-more-toggle"/);
  assert.match(appCode, /class="hero-primary-row"/);

  // Indicadores de scroll horizontal y sincronización de gráficas expandidas
  assert.match(appCode, /function enhanceHorizontalScrollStrips\(/);
  assert.match(appCode, /className = 'hscroll-arrow is-right'/);
  assert.match(appCode, /has-expanded-graph/);

  // Guardias de navegación interna (solo al cambiar de sección de estudio o durante examen) sin bloqueo de salida/gesto atrás del navegador
  assert.match(appCode, /function isSameStudySection\(/);
  assert.match(appCode, /function guardNavigation\(/);
  assert.match(appCode, /!willTargetChangeContext\(target\)\s*\|\|\s*isSameStudySection\(target\)/);
  assert.doesNotMatch(appCode, /function bindAppExitGuardEvents\(/);
  assert.doesNotMatch(appCode, /armExitBackGuard/);
  assert.doesNotMatch(appCode, /app-exited-overlay/);
  assert.match(appCode, /wasRecentlyTriggered/);

  // Rediseño de PrepMat y división de herramientas interactivas
  const prepCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'tools', 'prepmat.js'), 'utf8');
  assert.match(prepCode, /class="prepmat-hero-header"/);
  assert.match(appCode, /class="dash-prepmat-spotlight"/);
  assert.match(appCode, /class="dash-tools-group"/);
  assert.match(appCode, /class="nav-item nav-item-prepmat/);
  assert.match(appCode, /class="nav-subsection-label"/);
  assert.match(appCode, /class="btn btn-hero-prepmat-featured"/);

  // Reglas CSS de opacidad, gráficas expandidas sin transform atrapante, flechas sin sombra y tablet
  assert.match(varsCss, /--lg-expanded-graph-bg:/);
  assert.match(varsCss, /--bg-surface:\s*rgba\(255,\s*255,\s*255,\s*0\.94\)/);
  assert.match(layoutCss, /body\.has-expanded-graph \.floating-mobile-menu-btn/);
  assert.match(layoutCss, /animation:\s*lgViewTransitionIn[^\n]*backwards/);
  assert.match(layoutCss, /\.nav-item-prepmat \.nav-badge-prepmat/);
  assert.match(toolsCss, /body\.has-expanded-graph \.main-wrapper/);
  assert.match(toolsCss, /\.prepmat-hero-header/);
  assert.match(compCss, /\.hscroll-arrow\.is-right/);
  assert.doesNotMatch(compCss, /\.hscroll-arrow(?:\.is-left|\.is-right)?::before/);
  assert.match(compCss, /\.hscroll-arrow\s*\{[^}]*box-shadow:\s*none/);
  assert.match(compCss, /\.math-inline-group/);
  assert.match(compCss, /\.dash-prepmat-spotlight/);
  assert.match(respCss, /@media \(min-width: 768px\) and \(max-width: 1180px\)/);
});

test('Zero Floating Text, 4 apartados claros, Práctica Diaria rediseñada y pulido de modales/textos', () => {
  const compCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'components.css'), 'utf8');
  const layoutCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'layout.css'), 'utf8');
  const toolsCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'tools.css'), 'utf8');
  const subjectCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'views', 'subject.js'), 'utf8');
  const studyPlansCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'study-plans.js'), 'utf8');
  const appCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');

  // Micro-superficies en cabeceras, filtros, pie y encabezados de herramientas
  assert.match(compCss, /\.section-header\s*\{[^}]*background:\s*var\(--text-surface-bg\)/);
  assert.match(compCss, /\.difficulty-filter-bar\s*\{[^}]*background:\s*var\(--bg-surface\)/);
  assert.match(compCss, /\.lesson-nav-footer\s*\{[^}]*background:\s*var\(--text-surface-bg\)/);
  assert.match(toolsCss, /\.prepmat-section-heading\s*\{[^}]*background:\s*var\(--text-surface-bg\)/);

  // Vidas grandes y enunciado protagonista en Práctica Diaria
  assert.match(compCss, /\.dp-hearts-pill\s*\{[^}]*background:/);
  assert.match(compCss, /\.dp-heart-icon\s*\{[^}]*font-size:\s*1\.55rem/);
  assert.match(compCss, /\.dp-question-statement\s*\{[^}]*border-left:\s*4px solid/);

  // Botones flotantes ocultos en <= 1024px (header sticky)
  assert.match(layoutCss, /@media \(max-width: 1024px\)[\s\S]*?\.floating-mobile-menu-btn,\s*\.floating-mobile-calc-btn\s*\{\s*display:\s*none\s*!important;/);

  // 4 apartados claros por tema
  assert.match(subjectCode, /<span class="tab-label">Teoría<\/span>\s*<span class="tab-count">/);
  assert.match(subjectCode, /<span class="tab-label">Ejemplos<\/span>\s*<span class="tab-count">/);
  assert.match(subjectCode, /<span class="tab-label">Problemas<\/span>\s*<span class="tab-count">/);
  assert.match(subjectCode, /<span class="tab-label">Exámenes<\/span>\s*<span class="tab-count">/);

  // Modal de Plan de Estudio abre arriba y app.js usa contracción "al Panel Principal"
  assert.match(studyPlansCode, /winEl\.scrollTop\s*=\s*0/);
  assert.doesNotMatch(appCode, /cambiar a el Panel Principal/);

  // Pestaña comprimible y extraíble en lección + fix de botones en Práctica Diaria
  assert.match(subjectCode, /id="learning-tabs-dock"/);
  assert.match(subjectCode, /id="btn-learning-tabs-toggle"/);
  assert.match(compCss, /\.learning-tabs-dock\.is-dock-collapsed \.learning-tabs-pull-tab/);
  assert.match(compCss, /\.dp-lobby-main \.dp-mode-grid/);
  assert.match(toolsCss, /\.dp-mode-badge\s*\{[^}]*margin-left:\s*0;/);
});
