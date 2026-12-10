'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function loadCurriculumAndGamification() {
  const window = { MatInteractiva: {} };
  vm.runInNewContext(read('js/data/curriculum-registry.js'), { window });
  const topicFiles = fs.readdirSync(path.join(ROOT, 'js/data/topics')).filter((f) => f.endsWith('.js')).sort();
  for (const f of topicFiles) {
    vm.runInNewContext(read(path.join('js/data/topics', f)), { window });
  }
  vm.runInNewContext(read('js/engine/gamification.js'), { window });
  return window.MatInteractiva;
}

test('ningún texto visible al usuario en la UI menciona la marca registrada Duolingo', () => {
  const uiFiles = [
    'index.html',
    'js/app.js',
    'js/views/dashboard.js',
    'js/tools/daily-practice.js'
  ];
  for (const file of uiFiles) {
    const content = read(file);
    // Ignorar comentarios de bloque o línea y comprobar solo texto/cadenas visibles
    const stripped = content
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|\s)\/\/.*$/gm, '');
    assert.doesNotMatch(stripped, /duolingo/i, `Se encontró "Duolingo" en ${file}`);
  }
});

test('buildDailyPracticeQueue filtra por materia (Aritmética/Álgebra), tema específico (Factorización/Racionalización) y dificultad', () => {
  const ns = loadCurriculumAndGamification();
  const curriculum = ns.Curriculum;

  const factQueue = ns.Gamification.buildDailyPracticeQueue(curriculum, {}, {
    mode: 'materia',
    subjectId: 'algebra',
    topicId: 'alg-1',
    count: 6
  });
  assert.ok(factQueue.length >= 5, 'Factorización debe devolver al menos 5 ejercicios');
  assert.ok(factQueue.every((item) => item.topicId === 'alg-1'), 'Todos los reactivos deben ser de Factorización (alg-1)');

  const racQueue = ns.Gamification.buildDailyPracticeQueue(curriculum, {}, {
    mode: 'materia',
    subjectId: 'algebra',
    topicId: 'alg-2',
    count: 6
  });
  assert.ok(racQueue.length >= 5, 'Racionalización debe devolver al menos 5 ejercicios');
  assert.ok(racQueue.every((item) => item.topicId === 'alg-2'), 'Todos los reactivos deben ser de Racionalización (alg-2)');

  const aritBasic = ns.Gamification.buildDailyPracticeQueue(curriculum, {}, {
    mode: 'materia',
    subjectId: 'aritmetica',
    topicId: 'todos',
    difficulty: 'basico',
    count: 5
  });
  assert.ok(aritBasic.length >= 3);
  assert.ok(aritBasic.every((item) => item.subjectId === 'aritmetica' && item.exercise.level === 'basico'));

  const progQueue = ns.Gamification.buildDailyPracticeQueue(curriculum, {}, {
    mode: 'mixto',
    difficulty: 'progresivo',
    count: 8
  });
  const rank = { basico: 0, intermedio: 1, avanzado: 2 };
  for (let i = 1; i < progQueue.length; i++) {
    assert.ok(rank[progQueue[i].exercise.level] >= rank[progQueue[i - 1].exercise.level], 'Modo progresivo debe ir de básico a avanzado');
  }
});

test('Modo Práctica Diaria integra MathInput (teclado matemático visual de 6 categorías) y tarjetas de respuesta', () => {
  const dp = read('js/tools/daily-practice.js');
  assert.match(dp, /createMathFieldController/);
  assert.match(dp, /renderVisualKeyboard/);
  assert.match(dp, /dp-answer-compare/);
  assert.match(dp, /Modo Práctica Diaria/);
});

test('CSS de impresión fija altura exacta en 1 hoja Carta para ejercicios, milimétricas y procedimiento y contiene el título en móvil', () => {
  const printCss = read('css/print.css');
  assert.match(printCss, /\.ws-proc-page\s*\{\s*height:\s*255mm\s*!important;/);
  assert.match(printCss, /\.ws-proc-block[\s\S]*break-inside:\s*auto\s*!important;/);
  const compCss = read('css/components.css');
  assert.match(compCss, /\.subject-header-title-wrap\s*\{[\s\S]*min-width:\s*0;/);
});

test('Práctica Diaria incluye tarjetas clicables, opciones avanzadas con chevron, panel colapsable de logros y Dashboard aplica bloqueo semanal de meta diaria', () => {
  const dp = read('js/tools/daily-practice.js');
  assert.match(dp, /dp-mode-card-top/);
  assert.match(dp, /dp-mode-badge/);
  assert.match(dp, /dp-advanced-chevron/);
  assert.match(dp, /id="dp-badges-details"/);
  assert.match(dp, /dp-badges-grid/);
  assert.match(dp, /Logros de Práctica Diaria/);
  assert.match(dp, /recordDailyPracticeSessionMeta/);

  const dash = read('js/views/dashboard.js');
  assert.match(dash, /duo-goal-pills/);
  assert.match(dash, /duo-goal-locked-banner/);
  assert.match(dash, /duo-goal-lock-hint/);
  assert.match(dash, /getDailyGoalLockStatus/);
  assert.match(dash, /setDailyGoal/);
  assert.match(dash, /openAppConfirmDialog/);
});

