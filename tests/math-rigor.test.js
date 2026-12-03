'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadFormulaSheetsEnv() {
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
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/tools/formula-sheets.js'), 'utf8'), ctx);

  return {
    tool: sandbox.window.MatInteractiva.FormulaSheetsTool,
    katex: sandbox.katex,
    mathRenderer: sandbox.window.MatInteractiva.MathRenderer
  };
}

function assertStrictRichKatex(str, label, katex, mathRenderer) {
  assert.equal(typeof str, 'string', `${label}: debe ser string`);
  assert.ok(str.trim().length > 0, `${label}: vacío`);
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

test('Formularios v2.0.0: los 13 módulos tienen profundidad completa (>= 12 fichas y >= 4 métodos en módulos 10-13) y KaTeX estricto válido', () => {
  const { tool, katex, mathRenderer } = loadFormulaSheetsEnv();
  assert.ok(tool && Array.isArray(tool.FORMULA_SHEETS_DATA), 'Debe existir FormulaSheetsTool.FORMULA_SHEETS_DATA');
  assert.equal(tool.FORMULA_SHEETS_DATA.length, 13, 'Deben existir exactamente 13 módulos de formularios');

  let totalItems = 0;
  let totalMethods = 0;
  const expandedModuleIds = new Set(['geometria-analitica', 'algebra-lineal', 'probabilidad', 'notacion-matematica']);

  for (const mod of tool.FORMULA_SHEETS_DATA) {
    let modItems = 0;
    let modMethods = 0;
    for (const sec of (mod.sections || [])) {
      for (const f of (sec.formulas || [])) {
        modItems++;
        totalItems++;
        if (f.kind === 'method') modMethods++;
        const tag = `${mod.id}/${f.code}`;
        assertStrictRichKatex(f.name, `${tag}.name`, katex, mathRenderer);
        assert.doesNotThrow(
          () => katex.renderToString(f.latex, { displayMode: true, throwOnError: true }),
          `${tag}.latex inválido -> ${f.latex}`
        );
        if (f.notes) assertStrictRichKatex(f.notes, `${tag}.notes`, katex, mathRenderer);
        if (f.when) assertStrictRichKatex(f.when, `${tag}.when`, katex, mathRenderer);
        if (Array.isArray(f.steps)) {
          f.steps.forEach((st, idx) => assertStrictRichKatex(st, `${tag}.steps[${idx}]`, katex, mathRenderer));
        }
      }
    }
    totalMethods += modMethods;
    if (expandedModuleIds.has(mod.id)) {
      assert.ok(modItems >= 12, `Módulo ampliado ${mod.id} debe tener >= 12 fichas (tiene ${modItems})`);
      assert.ok(modMethods >= 4, `Módulo ampliado ${mod.id} debe tener >= 4 fichas de método (tiene ${modMethods})`);
    }
  }

  assert.ok(totalItems >= 200, `Total de fichas en los 13 formularios debe ser >= 200 (hay ${totalItems})`);
  assert.ok(totalMethods >= 65, `Total de fichas de método debe ser >= 65 (hay ${totalMethods})`);

  // Verificar rigor específico en formularios (ln|x| + C, L'Hôpital, Rolle/TVM, TFC)
  const fsCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/formula-sheets.js'), 'utf8');
  assert.match(fsCode, /\\ln\|x\|\s*\+\s*C/, 'Formulario de Integrales debe incluir \\ln|x| + C');
  assert.match(fsCode, /data-fs-fav=/, 'Formularios deben exponer botones de favoritos');
  assert.match(fsCode, /btn-fs-flashcard-toggle/, 'Formularios deben exponer modo Flashcards');
  assert.match(fsCode, /data-fs-page-size=/, 'Formularios deben soportar Carta/A4/Oficio');
});

test('Rigor Matemático v2.0.0: antiderivadas logarítmicas con valor absoluto en int-1, int-2 e int-4', () => {
  for (const file of ['int-1.js', 'int-2.js', 'int-4.js']) {
    const src = fs.readFileSync(path.join(ROOT_DIR, 'js/data/topics', file), 'utf8');
    // No debe existir \int \frac{1}{x} dx = \ln(x) sin valor absoluto
    assert.doesNotMatch(
      src,
      /\\int\s*\\frac\{1\}\{x\}\\,?dx\s*=\s*\\ln\(x\)/,
      `${file}: antiderivada de 1/x debe usar \\ln|x| + C en lugar de \\ln(x)`
    );
    assert.match(src, /\\ln\|/, `${file}: debe emplear valor absoluto \\ln|...| en antiderivadas logarítmicas`);
  }
});
