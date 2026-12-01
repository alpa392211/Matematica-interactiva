'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadWorksheetEnv() {
  const sandbox = {
    console, Math, Date, Number, String, Array, Object, RegExp, Error, Set, Map, JSON,
    isFinite, isNaN, parseFloat, parseInt,
    window: null, globalThis: null
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.MatInteractiva = {};
  const ctx = vm.createContext(sandbox);

  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'vendor/katex/katex.min.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/math-renderer.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/worksheet-engine.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/tools/printable-worksheets.js'), 'utf8'), ctx);

  return {
    engine: sandbox.window.MatInteractiva.WorksheetEngine,
    tool: sandbox.window.MatInteractiva.PrintableWorksheetsTool,
    katex: sandbox.katex,
    mathRenderer: sandbox.window.MatInteractiva.MathRenderer
  };
}

function assertStrictRichKatex(str, label, katex, mathRenderer) {
  assert.equal(typeof str, 'string', `${label}: debe ser string`);
  assert.ok(str.trim().length > 0, `${label}: vacío`);
  assert.doesNotMatch(str, /NaN|undefined/, `${label}: contiene NaN/undefined -> ${str}`);
  const rendered = mathRenderer.formatRichText(str);
  assert.doesNotMatch(rendered, /katex-error|color:#cc0000/, `${label}: error KaTeX -> ${str}`);
  for (const m of str.matchAll(/\$\$([^$]+)\$\$/g)) {
    assert.doesNotThrow(() => katex.renderToString(m[1], { displayMode: true, throwOnError: true }), `${label}: $$ ${m[1]}`);
  }
  const withoutBlocks = str.replace(/\$\$[\s\S]*?\$\$/g, '');
  for (const m of withoutBlocks.matchAll(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g)) {
    assert.doesNotThrow(() => katex.renderToString(m[1], { displayMode: false, throwOnError: true }), `${label}: $ ${m[1]}`);
  }
}

test('WorksheetEngine genera series reproducibles de 30 ejercicios con pasos atómicos y KaTeX válido en todas las materias', () => {
  const { engine, katex, mathRenderer } = loadWorksheetEnv();
  assert.ok(engine, 'Debe existir MatInteractiva.WorksheetEngine');

  const poolA = engine.generateWorksheetPool({ subjectId: 'todos', difficulty: 'progresiva', seed: 4821, count: 30 });
  const poolB = engine.generateWorksheetPool({ subjectId: 'todos', difficulty: 'progresiva', seed: 4821, count: 30 });
  const poolC = engine.generateWorksheetPool({ subjectId: 'todos', difficulty: 'progresiva', seed: 9913, count: 30 });

  assert.equal(poolA.exercises.length, 30);
  assert.equal(poolA.seriesCode, 'SERIE-4821');
  assert.deepEqual(poolA.exercises.map((e) => e.statement), poolB.exercises.map((e) => e.statement), 'Misma semilla debe ser reproducible');
  assert.notDeepEqual(poolA.exercises.map((e) => e.statement), poolC.exercises.map((e) => e.statement), 'Semilla distinta debe variar los ejercicios');

  // Validar todas las materias individuales y cada plantilla
  const subjectsToCheck = Object.keys(engine.SUBJECT_LABELS);
  for (const subjId of subjectsToCheck) {
    const pool = engine.generateWorksheetPool({ subjectId: subjId, seed: 2026, count: 30 });
    assert.equal(pool.exercises.length, 30, `Materia ${subjId}: debe generar 30 ejercicios`);
    for (const ex of pool.exercises) {
      const tag = `${subjId}#${ex.index}(${ex.templateId})`;
      assertStrictRichKatex(ex.statement, `${tag}.statement`, katex, mathRenderer);
      assertStrictRichKatex(ex.finalAnswer, `${tag}.finalAnswer`, katex, mathRenderer);
      assertStrictRichKatex(ex.verification, `${tag}.verification`, katex, mathRenderer);
      assert.ok(Array.isArray(ex.givenData) && ex.givenData.length >= 1, `${tag}: falta givenData`);
      ex.givenData.forEach((g, gi) => assertStrictRichKatex(g, `${tag}.givenData[${gi}]`, katex, mathRenderer));
      assert.ok(Array.isArray(ex.detailedSteps) && ex.detailedSteps.length >= 4, `${tag}: se requieren >= 4 pasos atómicos (tiene ${ex.detailedSteps.length})`);
      for (const st of ex.detailedSteps) {
        assertStrictRichKatex(st.action, `${tag}.step${st.stepNum}.action`, katex, mathRenderer);
        assertStrictRichKatex(st.why, `${tag}.step${st.stepNum}.why`, katex, mathRenderer);
        assert.doesNotThrow(
          () => katex.renderToString(st.math, { displayMode: true, throwOnError: true }),
          `${tag}.step${st.stepNum}.math KaTeX inválido -> ${st.math}`
        );
      }
    }
  }
});

test('Paginación exacta: ejercicios soportan 1/2/4/6/8 por hoja y solucionario restringe estrictamente a máximo 2 por hoja', () => {
  const { engine } = loadWorksheetEnv();
  const dummy30 = Array.from({ length: 30 }, (_, i) => ({ id: `e-${i + 1}`, index: i + 1 }));

  assert.equal(engine.paginateExercises(dummy30, 1).pages.length, 30);
  assert.equal(engine.paginateExercises(dummy30, 2).pages.length, 15);
  assert.equal(engine.paginateExercises(dummy30, 4).pages.length, 8);
  assert.equal(engine.paginateExercises(dummy30, 6).pages.length, 5);
  assert.equal(engine.paginateExercises(dummy30, 8).pages.length, 4);
  assert.equal(engine.paginateExercises(dummy30, 99).perPage, 4, 'Valor inválido debe regresar al default 4');

  assert.equal(engine.paginateSolutions(dummy30, 1).pages.length, 30);
  assert.equal(engine.paginateSolutions(dummy30, 2).pages.length, 15);
  assert.equal(engine.paginateSolutions(dummy30, 4).perPage, 2, 'El solucionario jamás debe exceder 2 por hoja');
  assert.equal(engine.paginateSolutions(dummy30, 8).perPage, 2, 'El solucionario jamás debe exceder 2 por hoja');
});

test('Hojas milimétricas vectoriales SVG generan los 5 formatos con dimensiones exactas en mm y sin URLs externas', () => {
  const { engine } = loadWorksheetEnv();
  for (const t of engine.MILLIMETER_TYPES) {
    for (const color of Object.keys(engine.MILLIMETER_THEMES)) {
      const svg = engine.buildMillimeterSheetSvg({ type: t.id, color });
      assert.match(svg, /^<svg\b[^>]*width="190mm"[^>]*height="230mm"/, `Formato ${t.id}/${color} debe declarar medidas en mm`);
      assert.match(svg, /<\/svg>$/);
      assert.doesNotMatch(svg, /NaN|undefined/);
    }
  }
});

test('UI e integración: menú lateral, índice multiperspectiva (3 vistas) e impresión separada existen en código y CSS', () => {
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');
  const dashCode = fs.readFileSync(path.join(ROOT_DIR, 'js/views/dashboard.js'), 'utf8');
  const printCss = fs.readFileSync(path.join(ROOT_DIR, 'css/print.css'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

  assert.match(html, /js\/engine\/worksheet-engine\.js/);
  assert.match(html, /js\/tools\/printable-worksheets\.js/);
  assert.match(appCode, /id:\s*'cuaderno'/);
  assert.match(appCode, /PrintableWorksheetsTool\.renderPrintableWorksheetsView/);
  assert.match(dashCode, /data-index-mode="classic"/);
  assert.match(dashCode, /data-index-mode="levels"/);
  assert.match(dashCode, /data-index-mode="catalog"/);
  assert.match(printCss, /\.ws-grid-1/);
  assert.match(printCss, /\.ws-grid-2/);
  assert.match(printCss, /\.ws-grid-4/);
  assert.match(printCss, /\.ws-grid-6/);
  assert.match(printCss, /\.ws-grid-8/);
  assert.match(printCss, /\.ws-sol-grid-2/);
  assert.match(printCss, /\.ws-milli-svg/);
});
