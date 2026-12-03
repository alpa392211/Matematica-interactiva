'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadCurriculumInOrder(reverseTopics = false) {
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
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/data/curriculum-registry.js'), 'utf8'), ctx);

  const topicsDir = path.join(ROOT_DIR, 'js', 'data', 'topics');
  let files = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.js')).sort();
  if (reverseTopics) files = files.reverse();

  for (const f of files) {
    vm.runInContext(fs.readFileSync(path.join(topicsDir, f), 'utf8'), ctx, { filename: `js/data/topics/${f}` });
  }

  return {
    curriculum: sandbox.window.MatInteractiva.Curriculum,
    registry: sandbox.window.MatInteractiva.CurriculumRegistry,
    katex: sandbox.katex,
    mathRenderer: sandbox.window.MatInteractiva.MathRenderer
  };
}

function assertStrictKatex(str, label, katex, mathRenderer) {
  assert.equal(typeof str, 'string', `${label}: debe ser string`);
  assert.ok(str.trim().length > 0, `${label}: no debe estar vacío`);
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

test('Fase 0: No existen copias fantasma (.js/.css) obsoletas en la raíz del repositorio', () => {
  const rootFiles = fs.readdirSync(ROOT_DIR);
  const allowedRootJs = new Set(['sw.js']);
  for (const f of rootFiles) {
    if (f.endsWith('.js')) {
      assert.ok(allowedRootJs.has(f), `Archivo JS fantasma inesperado en raíz: ${f}`);
    }
    assert.equal(f.endsWith('.css'), false, `Archivo CSS fantasma inesperado en raíz: ${f}`);
  }
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'DISENO_LIQUID_GLASS.md')), false, 'No duplicar DISENO_LIQUID_GLASS.md en raíz');
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'INFORME_ANALISIS.md')), false, 'No duplicar INFORME_ANALISIS.md en raíz');
});

test('Fase 1: Los 54 temas autónomos cargan en orden canónico sin importar el orden de carga de archivos', () => {
  const forward = loadCurriculumInOrder(false).curriculum;
  const reversed = loadCurriculumInOrder(true).curriculum;

  assert.equal(forward.length, 13);
  assert.equal(reversed.length, 13);
  assert.equal(
    JSON.stringify(forward.map((s) => ({ id: s.id, topics: s.topics.map((t) => t.id) }))),
    JSON.stringify(reversed.map((s) => ({ id: s.id, topics: s.topics.map((t) => t.id) })))
  );

  const totalTopics = forward.reduce((acc, s) => acc + s.topics.length, 0);
  assert.equal(totalTopics, 54);
});

test('Fases 1, 7 y 8: Esquema unificado methods[], integridad de methodId, hintsByMethod y 4-5 preguntas de quiz con KaTeX válido', () => {
  const { curriculum, katex, mathRenderer } = loadCurriculumInOrder(false);

  let totalMethods = 0;
  let totalExercises = 0;
  let totalQuizzes = 0;

  for (const subj of curriculum) {
    for (const topic of subj.topics) {
      const prefix = `${subj.id}/${topic.id}`;

      assert.ok(Array.isArray(topic.methods) && topic.methods.length >= 5, `${prefix}: debe tener >= 5 métodos (tiene ${topic.methods?.length})`);
      assert.strictEqual(topic.solvingApproaches, topic.methods, `${prefix}: solvingApproaches debe apuntar a methods`);
      totalMethods += topic.methods.length;

      const methodIds = new Set();
      for (const m of topic.methods) {
        assert.ok(typeof m.id === 'string' && m.id.trim().length > 1, `${prefix}: método sin id estable`);
        assert.equal(methodIds.has(m.id), false, `${prefix}: método duplicado ${m.id}`);
        methodIds.add(m.id);
        assert.ok(Array.isArray(m.tags) && m.tags.length >= 1, `${prefix}.${m.id}: faltan tags`);
        assert.ok(Array.isArray(m.moreExamples) && m.moreExamples.length >= 2, `${prefix}.${m.id}: faltan moreExamples (>=2)`);
      }

      // Referential integrity on examples and alternativeMethods
      for (const [eIdx, ex] of (topic.examples || []).entries()) {
        assert.ok(methodIds.has(ex.methodId) || ex.methodId === 'todos', `${prefix}.examples[${eIdx}]: methodId inválido "${ex.methodId}"`);
        for (const [aIdx, am] of (ex.alternativeMethods || []).entries()) {
          assert.ok(methodIds.has(am.methodId) || am.methodId === 'todos', `${prefix}.examples[${eIdx}].alt[${aIdx}]: methodId inválido "${am.methodId}"`);
        }
      }

      // Referential integrity + hintsByMethod on exercises (preserving original IDs + pure-math direct exercises)
      assert.ok(Array.isArray(topic.exercises) && topic.exercises.length >= 10, `${prefix}: debe tener >= 10 ejercicios (tiene ${topic.exercises?.length})`);
      const directExercisesCount = topic.exercises.filter((ex) => ex.style === 'directo').length;
      assert.ok(directExercisesCount >= 4, `${prefix}: debe incluir >= 4 ejercicios puramente matemáticos con style="directo" (tiene ${directExercisesCount})`);
      for (const ex of topic.exercises) {
        totalExercises++;
        assert.ok(ex.id && ex.id.startsWith(topic.id + '-ex'), `${prefix}: ID de ejercicio alterado "${ex.id}"`);
        assert.ok(methodIds.has(ex.methodId), `${prefix}.${ex.id}: methodId inválido "${ex.methodId}"`);
        assert.ok(ex.hintsByMethod && typeof ex.hintsByMethod === 'object', `${prefix}.${ex.id}: falta hintsByMethod`);
        assert.ok(Array.isArray(ex.hintsByMethod[ex.methodId]) && ex.hintsByMethod[ex.methodId].length >= 1, `${prefix}.${ex.id}: hintsByMethod sin pistas para ${ex.methodId}`);
        for (const [hKey, hList] of Object.entries(ex.hintsByMethod)) {
          assert.ok(methodIds.has(hKey), `${prefix}.${ex.id}: clave inválida en hintsByMethod "${hKey}"`);
          hList.forEach((h, hi) => assertStrictKatex(h, `${prefix}.${ex.id}.hintsByMethod[${hKey}][${hi}]`, katex, mathRenderer));
        }
      }

      // Referential integrity on commonMistakes
      for (const [mIdx, cm] of (topic.commonMistakes || []).entries()) {
        assert.ok(cm.methodId === 'todos' || methodIds.has(cm.methodId), `${prefix}.commonMistakes[${mIdx}]: methodId inválido "${cm.methodId}"`);
      }

      // Quiz expanded to 4-5 questions per topic, linked to methodId, KaTeX valid
      assert.ok(Array.isArray(topic.quiz) && topic.quiz.length >= 4, `${prefix}: se esperaban >= 4 preguntas de quiz (tiene ${topic.quiz?.length})`);
      totalQuizzes += topic.quiz.length;
      for (const [qIdx, q] of topic.quiz.entries()) {
        const qp = `${prefix}.quiz[${qIdx}]`;
        assert.ok(methodIds.has(q.methodId) || q.methodId === 'todos', `${qp}: methodId inválido "${q.methodId}"`);
        assert.ok(Array.isArray(q.options) && q.options.length === 4, `${qp}: debe tener 4 opciones`);
        assert.equal(new Set(q.options).size, 4, `${qp}: opciones duplicadas`);
        assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4, `${qp}: correctIndex inválido`);
        assertStrictKatex(q.question, `${qp}.question`, katex, mathRenderer);
        assertStrictKatex(q.explanation, `${qp}.explanation`, katex, mathRenderer);
        q.options.forEach((opt, oi) => assertStrictKatex(opt, `${qp}.options[${oi}]`, katex, mathRenderer));
      }
    }
  }

  assert.ok(totalMethods >= 140, `Se esperaban >= 140 formas de resolver totales, hay ${totalMethods}`);
  assert.ok(totalExercises >= 540, `Se esperaban >= 540 ejercicios (54 temas × 10), hay ${totalExercises}`);
  assert.ok(totalQuizzes >= 96, `Se esperaban >= 96 preguntas de quiz totales, hay ${totalQuizzes}`);
});
