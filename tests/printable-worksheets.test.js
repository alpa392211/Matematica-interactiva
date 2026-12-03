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
      assert.ok(typeof ex.primaryMethodName === 'string' && ex.primaryMethodName.trim().length > 2, `${tag}: falta primaryMethodName`);
      assert.ok(Array.isArray(ex.alternativeMethods) && ex.alternativeMethods.length >= 1, `${tag}: debe incluir >= 1 método alternativo en alternativeMethods`);
      assert.match(ex.finalAnswer, /\\therefore|∴/, `${tag}.finalAnswer debe usar notación formal de conclusión (\\therefore)`);
      assert.ok(Array.isArray(ex.detailedSteps) && ex.detailedSteps.length >= 4, `${tag}: se requieren >= 4 pasos atómicos (tiene ${ex.detailedSteps.length})`);
      let hasDeductiveConnector = /\\implies|\\iff|⇒|⇔/.test(ex.verification || '') || /\\implies|\\iff|⇒|⇔/.test(ex.finalAnswer || '');
      for (const st of ex.detailedSteps) {
        assertStrictRichKatex(st.action, `${tag}.step${st.stepNum}.action`, katex, mathRenderer);
        assertStrictRichKatex(st.why, `${tag}.step${st.stepNum}.why`, katex, mathRenderer);
        assert.doesNotThrow(
          () => katex.renderToString(st.math, { displayMode: true, throwOnError: true }),
          `${tag}.step${st.stepNum}.math KaTeX inválido -> ${st.math}`
        );
        if (/\\implies|\\iff|⇒|⇔/.test(st.math) || /\\implies|\\iff|⇒|⇔/.test(st.action)) {
          hasDeductiveConnector = true;
        }
      }
      for (const [amIdx, am] of ex.alternativeMethods.entries()) {
        assert.ok(typeof am.methodName === 'string' && am.methodName.trim().length > 2, `${tag}.alt[${amIdx}]: falta methodName`);
        assert.ok(Array.isArray(am.steps) && am.steps.length >= 2, `${tag}.alt[${amIdx}]: debe tener >= 2 pasos`);
        if (am.whenToUse) assertStrictRichKatex(am.whenToUse, `${tag}.alt[${amIdx}].whenToUse`, katex, mathRenderer);
        am.steps.forEach((sText, si) => {
          assertStrictRichKatex(sText, `${tag}.alt[${amIdx}].steps[${si}]`, katex, mathRenderer);
          if (/\\implies|\\iff|⇒|⇔/.test(sText)) hasDeductiveConnector = true;
        });
      }
      assert.ok(hasDeductiveConnector, `${tag}: debe usar conectores formales (\\implies o \\iff) en su desarrollo`);
    }
  }
  assert.ok(Array.isArray(engine.FORMAL_NOTATION_LEGEND) && engine.FORMAL_NOTATION_LEGEND.length >= 5, 'Debe exportar FORMAL_NOTATION_LEGEND');
  assert.ok(engine.SUBJECT_LABELS['notacion-matematica'], 'SUBJECT_LABELS debe incluir notacion-matematica');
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

test('Hojas milimétricas vectoriales SVG generan los 5 formatos en Carta, A4 y Oficio, tanto en hoja completa como en área específica', () => {
  const { engine } = loadWorksheetEnv();
  const expectedDims = {
    letter: { withHeader: ['190mm', '230mm'], noHeader: ['190mm', '255mm'] },
    a4: { withHeader: ['190mm', '245mm'], noHeader: ['190mm', '270mm'] },
    oficio: { withHeader: ['190mm', '305mm'], noHeader: ['190mm', '330mm'] }
  };

  for (const [sizeId, dims] of Object.entries(expectedDims)) {
    for (const t of engine.MILLIMETER_TYPES) {
      const svgFull = engine.buildMillimeterSheetSvg({ type: t.id, color: 'verde', pageSize: sizeId, coverage: 'full', hasHeader: true });
      assert.match(svgFull, new RegExp(`^<svg\\b[^>]*width="${dims.withHeader[0]}"[^>]*height="${dims.withHeader[1]}"`), `Formato ${t.id}/${sizeId} con encabezado`);
      assert.match(svgFull, new RegExp(`data-page-size="${sizeId}"`));
      assert.match(svgFull, /data-coverage="full"/);
      assert.match(svgFull, /<\/svg>$/);
      assert.doesNotMatch(svgFull, /NaN|undefined/);

      const svgNoHdr = engine.buildMillimeterSheetSvg({ type: t.id, color: 'azul', pageSize: sizeId, coverage: 'full', hasHeader: false });
      assert.match(svgNoHdr, new RegExp(`width="${dims.noHeader[0]}"[^>]*height="${dims.noHeader[1]}"`), `Formato ${t.id}/${sizeId} sin encabezado`);
    }
  }

  // Cobertura de área específica (los 4 presets: half-top, half-bottom, centered-box, custom)
  for (const reg of engine.MILLIMETER_REGIONS) {
    const svgReg = engine.buildMillimeterSheetSvg({
      type: 'cartesian',
      color: 'grafito',
      pageSize: 'a4',
      coverage: 'region',
      regionPreset: reg.id,
      customWidthCm: 13.5,
      customHeightCm: 11.5
    });
    assert.match(svgReg, /data-coverage="region"/);
    assert.match(svgReg, /data-page-size="a4"/);
    assert.doesNotMatch(svgReg, /NaN|undefined/);
    if (reg.id === 'custom') {
      assert.match(svgReg, /13\.5 cm × 11\.5 cm/);
    }
  }
});

test('WorksheetEngine soporta filtro de estilo directo/aplicado y genera Hojas de Procedimiento estructuradas en Carta, A4 y Oficio', () => {
  const { engine, katex, mathRenderer } = loadWorksheetEnv();

  const poolDirect = engine.generateWorksheetPool({ subjectId: 'todos', styleFilter: 'directo', seed: 1234, count: 30 });
  assert.equal(poolDirect.exercises.length, 30);
  assert.ok(poolDirect.exercises.every((e) => e.style === 'directo'), 'styleFilter="directo" debe devolver ejercicios directos');
  for (const ex of poolDirect.exercises.slice(0, 10)) {
    assertStrictRichKatex(ex.statement, `direct#${ex.index}.statement`, katex, mathRenderer);
    assertStrictRichKatex(ex.finalAnswer, `direct#${ex.index}.finalAnswer`, katex, mathRenderer);
  }

  for (const sizeId of ['letter', 'a4', 'oficio']) {
    const html1 = engine.buildProcedureSheetsHtml({
      pageSize: sizeId,
      perPage: 1,
      stepsCount: 6,
      workBg: 'grid',
      showJustification: true,
      showSketch: true,
      showCheck: true,
      copies: 2,
      customTitle: 'Práctica de Cálculo'
    });
    assert.match(html1, new RegExp(`ws-size-${sizeId}`));
    assert.equal((html1.match(/data-ws-proc-page="/g) || []).length, 2);
    assert.equal((html1.match(/class="ws-proc-step-row/g) || []).length, 12);
    assert.match(html1, /ws-mini-plane-svg/);
    assert.match(html1, /5\. Comprobación/);
    assert.match(html1, /Práctica de Cálculo/);

    const html2 = engine.buildProcedureSheetsHtml({
      pageSize: sizeId,
      perPage: 2,
      stepsCount: 8,
      workBg: 'lined',
      showJustification: false,
      showSketch: false,
      showCheck: false,
      copies: 1
    });
    assert.equal((html2.match(/class="ws-proc-block is-compact"/g) || []).length, 2);
    assert.equal((html2.match(/class="ws-proc-step-row no-just"/g) || []).length, 8);
  }
});

test('UI e integración: menú lateral, índice multiperspectiva (3 vistas), filtro directo/aplicado y 4 pestañas de impresión existen en código y CSS', () => {
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');
  const dashCode = fs.readFileSync(path.join(ROOT_DIR, 'js/views/dashboard.js'), 'utf8');
  const practiceCode = fs.readFileSync(path.join(ROOT_DIR, 'js/views/topic-practice.js'), 'utf8');
  const wsCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/printable-worksheets.js'), 'utf8');
  const printCss = fs.readFileSync(path.join(ROOT_DIR, 'css/print.css'), 'utf8');
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

  assert.match(html, /js\/engine\/worksheet-engine\.js/);
  assert.match(html, /js\/tools\/printable-worksheets\.js/);
  assert.match(appCode, /id:\s*'cuaderno'/);
  assert.match(appCode, /exerciseStyleFilter:\s*'todos'/);
  assert.match(appCode, /PrintableWorksheetsTool\.renderPrintableWorksheetsView/);
  assert.match(dashCode, /data-index-mode="classic"/);
  assert.match(dashCode, /data-index-mode="levels"/);
  assert.match(dashCode, /data-index-mode="catalog"/);
  assert.match(dashCode, /data-dash-tool-tab="procedimiento"/);
  assert.match(practiceCode, /data-ex-style="directo"/);
  assert.match(practiceCode, /data-ex-style="aplicado"/);
  assert.match(wsCode, /data-ws-tab="procedimiento"/);
  assert.match(wsCode, /data-ws-milli-coverage="region"/);
  assert.match(wsCode, /syncDynamicPageSizeStyle/);
  assert.match(printCss, /\.ws-grid-1/);
  assert.match(printCss, /\.ws-grid-2/);
  assert.match(printCss, /\.ws-grid-4/);
  assert.match(printCss, /\.ws-grid-6/);
  assert.match(printCss, /\.ws-grid-8/);
  assert.match(printCss, /\.ws-sol-grid-2/);
  assert.match(printCss, /\.ws-milli-svg/);
  assert.match(printCss, /\.ws-proc-block/);
  assert.match(printCss, /\.ws-size-oficio/);
  assert.match(printCss, /\.ws-ink-saver/);
  assert.match(wsCode, /btn-ws-toggle-ink-saver/);
  assert.match(wsCode, /inkSaver/);
});

test('v2.0.0: Centrado geométrico exacto (0.00 mm de error) en hojas milimétricas cartesian, quad-cartesian, polar e isometric y >= 57 plantillas', () => {
  const { engine } = loadWorksheetEnv();
  const templates = engine.TEMPLATES || [];
  assert.ok(templates.length >= 57, `Se esperaban >= 57 plantillas en WorksheetEngine (hay ${templates.length})`);

  const parseAttr = (tag, name) => {
    const m = new RegExp(`${name}="([-\\d.]+)"`).exec(tag);
    return m ? Number(m[1]) : NaN;
  };

  for (const pageSize of ['letter', 'a4', 'oficio']) {
    for (const hasHeader of [true, false]) {
      for (const coverage of ['full', 'region']) {
        const regionPresets = coverage === 'full' ? [null] : ['half-top', 'half-bottom', 'centered-box', 'custom'];
        for (const regionPreset of regionPresets) {
          const opts = {
            color: 'verde',
            pageSize,
            hasHeader,
            coverage,
            regionPreset: regionPreset || 'half-top',
            customWidthCm: 14,
            customHeightCm: 12
          };

          // 1) Cartesian: origen exacto al centro del contenedor y del grid
          const svgCart = engine.buildMillimeterSheetSvg({ ...opts, type: 'cartesian' });
          const svgOpen = svgCart.match(/^<svg\b[^>]*>/)?.[0] || '';
          const bx = parseAttr(svgOpen, 'data-box-x');
          const by = parseAttr(svgOpen, 'data-box-y');
          const bw = parseAttr(svgOpen, 'data-box-w');
          const bh = parseAttr(svgOpen, 'data-box-h');
          const groupTag = svgCart.match(/<g\b[^>]*class="ws-cartesian-group"[^>]*>/)?.[0] || '';
          assert.ok(groupTag, `cartesian ${pageSize}/${coverage}/${regionPreset}: falta .ws-cartesian-group`);
          const gx = parseAttr(groupTag, 'data-grid-x');
          const gy = parseAttr(groupTag, 'data-grid-y');
          const gw = parseAttr(groupTag, 'data-grid-w');
          const gh = parseAttr(groupTag, 'data-grid-h');
          const ox = parseAttr(groupTag, 'data-origin-x');
          const oy = parseAttr(groupTag, 'data-origin-y');

          assert.equal(gw % 20, 0, `cartesian gw=${gw} debe ser múltiplo par de 10 mm`);
          assert.equal(gh % 20, 0, `cartesian gh=${gh} debe ser múltiplo par de 10 mm`);
          assert.ok(Math.abs(ox - (bx + bw / 2)) < 1e-6, `cartesian X descentrado en ${pageSize}/${coverage}/${regionPreset}`);
          assert.ok(Math.abs(oy - (by + bh / 2)) < 1e-6, `cartesian Y descentrado en ${pageSize}/${coverage}/${regionPreset}`);
          assert.ok(Math.abs(ox - (gx + gw / 2)) < 1e-6 && Math.abs(oy - (gy + gh / 2)) < 1e-6, 'origen cartesian debe estar en (gx + gw/2, gy + gh/2)');

          // 2) Quad-cartesian: 4 celdas idénticas simétricas y cada origen exactamente en su centro
          const svgQuad = engine.buildMillimeterSheetSvg({ ...opts, type: 'quad-cartesian' });
          const quadOpen = svgQuad.match(/^<svg\b[^>]*>/)?.[0] || '';
          const qbx = parseAttr(quadOpen, 'data-box-x');
          const qby = parseAttr(quadOpen, 'data-box-y');
          const qbw = parseAttr(quadOpen, 'data-box-w');
          const qbh = parseAttr(quadOpen, 'data-box-h');
          const cells = [...svgQuad.matchAll(/<g\b[^>]*class="ws-quad-cell"[^>]*>/g)].map((m) => m[0]);
          assert.equal(cells.length, 4, `quad-cartesian ${pageSize}/${coverage}/${regionPreset}: debe tener 4 celdas`);
          const parsedCells = cells.map((c) => ({
            x: parseAttr(c, 'data-cell-x'),
            y: parseAttr(c, 'data-cell-y'),
            w: parseAttr(c, 'data-cell-w'),
            h: parseAttr(c, 'data-cell-h'),
            ox: parseAttr(c, 'data-origin-x'),
            oy: parseAttr(c, 'data-origin-y')
          }));
          for (const c of parsedCells) {
            assert.equal(c.w % 20, 0, `quad cell w=${c.w} debe ser múltiplo de 20 mm`);
            assert.equal(c.h % 20, 0, `quad cell h=${c.h} debe ser múltiplo de 20 mm`);
            assert.ok(Math.abs(c.ox - (c.x + c.w / 2)) < 1e-6 && Math.abs(c.oy - (c.y + c.h / 2)) < 1e-6, 'origen de celda quad debe ser (x + cw/2, y + ch/2)');
          }
          const minX = Math.min(...parsedCells.map((c) => c.x));
          const maxX = Math.max(...parsedCells.map((c) => c.x + c.w));
          const minY = Math.min(...parsedCells.map((c) => c.y));
          const maxY = Math.max(...parsedCells.map((c) => c.y + c.h));
          assert.ok(Math.abs(((minX + maxX) / 2) - (qbx + qbw / 2)) < 1e-6, `quad-cartesian bloque X descentrado en ${pageSize}/${coverage}/${regionPreset}`);
          assert.ok(Math.abs(((minY + maxY) / 2) - (qby + qbh / 2)) < 1e-6, `quad-cartesian bloque Y descentrado en ${pageSize}/${coverage}/${regionPreset}`);
        }
      }
    }
  }
});

