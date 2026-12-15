'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadAiInstantEnv() {
  const topicFiles = fs.readdirSync(path.join(ROOT_DIR, 'js/data/topics'))
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => path.join('js/data/topics', f));

  const sandbox = {
    console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON,
    performance: { now: () => Date.now() },
    window: null
  };
  sandbox.window = sandbox;

  const files = [
    'js/data/curriculum-registry.js',
    ...topicFiles,
    'js/engine/math-parser.js',
    'js/engine/symbolic-diff.js',
    'js/engine/poly.js',
    'js/engine/radicals.js',
    'js/engine/ai-domain-guard.js',
    'js/engine/ai-context-builder.js',
    'js/engine/ai-instant-kb.js',
    'js/data/ai-prompts-bank.js',
    'js/engine/ai-orchestrator.js'
  ];

  for (const rel of files) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }
  return sandbox.MatInteractiva;
}

test('AIInstantKB: supera 2,000 entradas únicas verificadas, cubre las 13 materias y sin duplicados', () => {
  const ns = loadAiInstantEnv();
  const KB = ns.AIInstantKB;
  assert.ok(KB, 'Debe exponer ns.AIInstantKB');

  const stats = KB.getStats();
  assert.ok(stats.totalUnique >= 2000, `Debe tener >= 2000 entradas únicas (actual: ${stats.totalUnique})`);
  assert.equal(stats.subjectsCount, 13, `Debe cubrir las 13 materias (actual: ${stats.subjectsCount})`);

  const all = KB.getAllEntries();
  const idSet = new Set(all.map((e) => e.id));
  assert.equal(idSet.size, all.length, 'No debe haber IDs duplicados');
});

test('AIInstantKB: evaluación independiente (sinónimos, errores tipográficos, fórmulas, ejemplos, abstención y latencia)', async () => {
  const ns = loadAiInstantEnv();
  const KB = ns.AIInstantKB;
  const Orch = ns.AIOrchestrator;

  // Consultas de evaluación independientes (formulaciones distintas, coloquialismos y typos)
  const positiveEval = [
    { q: 'como funciona la chicharronera', expectSubject: 'algebra' },
    { q: 'que son los quebrados y como se suman', expectSubject: 'aritmetica' },
    { q: 'teorema de pitgoras hipotenusa', expectSubject: 'geometria' }, // typo pitgoras
    { q: 'regla de lhopital indeterminacion', expectSubject: 'limites' },
    { q: 'criterio de la segunda derivada maximo minimo', expectSubject: 'derivadas' },
    { q: 'integracion por partes ilate', expectSubject: 'integrales' },
    { q: 'teorema de bayes probabilidad condicional', expectSubject: 'probabilidad' },
    { q: 'producto cruz vectores ortogonales', expectSubject: 'algebra-lineal' },
    { q: 'ecuacion de la elipse y excentricidad', expectSubject: 'geometria-analitica' },
    { q: 'conectores logicos implica si y solo si', expectSubject: 'notacion-matematica' }
  ];

  KB.getStats(); // warm index once before measuring search latency
  const t0 = Date.now();
  for (const item of positiveEval) {
    const hits = KB.search(item.q, { limit: 3 });
    assert.ok(hits.length > 0, `Debe encontrar respuesta para "${item.q}"`);
    assert.equal(hits[0].entry.subjectId, item.expectSubject, `Materia esperada ${item.expectSubject} para "${item.q}", obtuvo ${hits[0].entry.subjectId}`);
  }
  const avgMs = (Date.now() - t0) / positiveEval.length;
  assert.ok(avgMs < 25, `Tiempo promedio por consulta debe ser rápido (actual: ${avgMs.toFixed(2)} ms)`);

  // Abstención honesta ante consultas ambiguas / sin sentido
  const abstentionQueries = ['asdfghjkl zxcvbnm', 'xzq 99999 www', '???'];
  for (const aq of abstentionQueries) {
    const hits = KB.search(aq, { limit: 1 });
    assert.equal(hits.length, 0, `Debe abstenerse ante consulta sin sentido: "${aq}"`);
  }

  // Integración con AIOrchestrator.ask (cálculo exacto sigue funcionando y KB responde conceptos)
  const calcRes = await Orch.ask({ query: 'Derivada de x^3 + 2x' });
  assert.equal(calcRes.ok, true);
  assert.match(calcRes.answerText, /3x\^\{?2\}?/);

  const conceptRes = await Orch.ask({ query: 'que es el teorema de bayes' });
  assert.equal(conceptRes.ok, true);
  assert.match(conceptRes.answerText, /Bayes|P\(A\\mid B\)/i);

  const fDeriv = await Orch.ask({ query: 'Fórmulas de derivadas', mode: 'structured' });
  assert.equal(fDeriv.ok, true);
  assert.ok(Array.isArray(fDeriv.structured.pasos) && fDeriv.structured.pasos.length >= 2, 'Debe devolver fórmulas reales del tema');
  assert.match(fDeriv.structured.pasos.join(' '), /\$\$|\\frac|d\/dx/, 'Debe incluir notación matemática');
  assert.ok(fDeriv.topicJump && fDeriv.topicJump.subjectId === 'derivadas', 'Debe enlazar al tema de derivadas');

  const fTrig = await Orch.ask({ query: 'Identidades de trigonometría', mode: 'structured' });
  assert.equal(fTrig.ok, true);
  assert.ok(Array.isArray(fTrig.structured.pasos) && fTrig.structured.pasos.length >= 2);

  // 100% de las sugerencias curadas pre-cargadas responden en IA instantánea sin depender de Qwen
  const Bank = ns.AIPromptsBank;
  const unresolved = [];
  for (const prompt of Bank.CURATED_PROMPTS) {
    const res = await Orch.ask({ query: prompt, mode: 'structured' });
    if (!res.ok || res.cannotSolveDirectly || /No puedo resolver directamente/i.test(res.answerText || '')) {
      unresolved.push(prompt);
    }
  }
  assert.deepEqual(unresolved, [], 'Todas las sugerencias curadas deben resolverse con IA instantánea');
});
