'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

test('Fase 3: Preferences persiste methodByTopic y levelByTopic en la clave existente sin tocar progreso', () => {
  const store = {
    matematica_interactiva_progreso_v1: JSON.stringify({ xp: 80 }),
    matematica_interactiva_preferencias_v1: JSON.stringify({ hapticsEnabled: true })
  };

  const sandbox = {
    console,
    navigator: {},
    matchMedia: () => ({ matches: false }),
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; }
    },
    window: null
  };
  sandbox.window = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/haptics.js'), 'utf8'), sandbox);

  const Prefs = sandbox.MatInteractiva.Preferences;
  assert.equal(Prefs.STORAGE_KEY, 'matematica_interactiva_preferencias_v1');
  assert.equal(Prefs.getTopicMethod('der-3'), 'todos');
  assert.equal(Prefs.getTopicLevel('der-3'), 'todos');

  Prefs.setTopicMethod('der-3', 'derivacion-logaritmica');
  Prefs.setTopicLevel('der-3', 'avanzado');
  assert.equal(Prefs.getTopicMethod('der-3'), 'derivacion-logaritmica');
  assert.equal(Prefs.getTopicLevel('der-3'), 'avanzado');

  const persisted = JSON.parse(store.matematica_interactiva_preferencias_v1);
  assert.equal(persisted.methodByTopic['der-3'], 'derivacion-logaritmica');
  assert.equal(persisted.levelByTopic['der-3'], 'avanzado');

  // Seleccionar 'todos' limpia la entrada
  Prefs.setTopicMethod('der-3', 'todos');
  assert.equal(Prefs.getTopicMethod('der-3'), 'todos');

  // Progreso intacto
  assert.equal(JSON.parse(store.matematica_interactiva_progreso_v1).xp, 80);
});

test('Fase 2: Views.Components implementa carga perezosa real de acordeones (solo renderiza al abrir)', () => {
  const sandbox = {
    console,
    window: null
  };
  sandbox.window = sandbox;
  sandbox.window.MatInteractiva = {
    MathRenderer: {
      formatRichText: (s) => s,
      renderMath: (s) => s
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/views/components.js'), 'utf8'), sandbox);
  const Comp = sandbox.window.MatInteractiva.Views.Components;

  // Acordeón cerrado no incluye bodyHtml
  const closedHtml = Comp.Accordion({
    id: 'acc-1',
    lazyKey: 'deep',
    title: 'Teoría profunda',
    open: false,
    bodyHtml: '<p>PESADO</p>'
  });
  assert.equal(closedHtml.includes('PESADO'), false, 'Un acordeón cerrado no debe renderizar bodyHtml por adelantado');

  // Simular hidratación perezosa en evento toggle
  let buildCalls = 0;
  let mountedCalls = 0;
  const listeners = {};
  const bodyNode = {
    innerHTML: '',
    querySelectorAll: () => []
  };
  const detailsNode = {
    open: false,
    dataset: {},
    getAttribute: (k) => (k === 'data-lazy-section' ? 'deep' : null),
    querySelector: (sel) => (sel === '[data-lazy-body="deep"]' ? bodyNode : null),
    addEventListener: (ev, fn) => { listeners[ev] = fn; }
  };
  const fakeContainer = {
    querySelectorAll: (sel) => (sel === 'details[data-lazy-section]' ? [detailsNode] : []),
    querySelector: (sel) => (sel === '#acc-1' ? detailsNode : null)
  };

  Comp.bindLazyAccordions(fakeContainer, {
    deep: {
      html: () => { buildCalls++; return '<p>HIDRATADO</p>'; },
      afterMount: () => { mountedCalls++; }
    }
  });

  assert.equal(buildCalls, 0, 'No debe construir HTML mientras el acordeón está cerrado');
  assert.equal(mountedCalls, 0);

  // Abrir acordeón y disparar toggle
  detailsNode.open = true;
  listeners.toggle();
  assert.equal(buildCalls, 1);
  assert.equal(mountedCalls, 1);
  assert.equal(bodyNode.innerHTML, '<p>HIDRATADO</p>');

  // Re-disparar toggle no debe reconstruir (idempotente)
  listeners.toggle();
  assert.equal(buildCalls, 1);
});

test('Fase 2 y 3: TopicPractice selecciona pistas específicas del método activo (hintsByMethod)', () => {
  const sandbox = { console, window: null };
  sandbox.window = sandbox;
  sandbox.window.MatInteractiva = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/views/topic-practice.js'), 'utf8'), sandbox);
  const { getHintsForExercise } = sandbox.window.MatInteractiva.Views.TopicPractice;

  const ex = {
    id: 'der-3-ex1',
    methodId: 'derivacion-implicita',
    hints: ['Pista base 1', 'Pista base 2'],
    hintsByMethod: {
      'derivacion-implicita': ['Pista base 1', 'Pista base 2'],
      'derivacion-logaritmica': ['Pista logarítmica 1', 'Pista base 2']
    }
  };

  assert.deepEqual(getHintsForExercise(ex, 'todos'), ['Pista base 1', 'Pista base 2']);
  assert.deepEqual(getHintsForExercise(ex, 'derivacion-logaritmica'), ['Pista logarítmica 1', 'Pista base 2']);
  assert.deepEqual(getHintsForExercise(ex, 'metodo-sin-pista-propia'), ['Pista base 1', 'Pista base 2']);
});

test('Fases 2 y 6: app.js fue dividido en vistas modulares y guided-solver lee dinámicamente de MethodRegistry', () => {
  const appLines = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8').split(/\r?\n/).length;
  assert.ok(appLines < 2400, `js/app.js debe ser un orquestador liviano (< 2400 líneas), tiene ${appLines}`);

  const requiredViews = [
    'js/views/components.js',
    'js/views/dashboard.js',
    'js/views/subject.js',
    'js/views/topic-theory.js',
    'js/views/topic-practice.js',
    'js/views/quiz.js'
  ];
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  for (const rel of requiredViews) {
    assert.ok(fs.existsSync(path.join(ROOT_DIR, rel)), `Falta vista modular: ${rel}`);
    assert.ok(html.includes(rel), `index.html debe cargar ${rel}`);
  }

  const solverCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/guided-solver.js'), 'utf8');
  assert.match(solverCode, /ns\.MethodRegistry/);
  assert.match(solverCode, /data-solver-sub/);
  assert.match(solverCode, /data-solver-cat/);
});
