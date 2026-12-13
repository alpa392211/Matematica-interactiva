'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadEnv() {
  const sandbox = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, navigator: { deviceMemory: 8 }, document: undefined, window: null };
  sandbox.window = sandbox;
  for (const rel of [
    'js/engine/math-parser.js',
    'js/engine/symbolic-diff.js',
    'js/engine/poly.js',
    'js/engine/radicals.js',
    'js/engine/step-solver.js',
    'js/engine/native-bridge.js',
    'js/data/curriculum-registry.js',
    'js/engine/ai-orchestrator.js'
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }
  return sandbox.MatInteractiva;
}

test('AIOrchestrator: normaliza lenguaje natural en español a sintaxis matemática', () => {
  const O = loadEnv().AIOrchestrator;
  assert.equal(O.normalizeNaturalMath('x a la 5'), 'x^5');
  assert.equal(O.normalizeNaturalMath('x a la numero 5'), 'x^5');
  assert.equal(O.normalizeNaturalMath('x elevado a la 3'), 'x^3');
  assert.equal(O.normalizeNaturalMath('x al cuadrado mas 3x'), 'x^2 + 3x');
  assert.equal(O.normalizeNaturalMath('x a la cinco'), 'x^5');
  assert.equal(O.normalizeNaturalMath('x a la menos 2'), 'x^(-2)');
  assert.equal(O.normalizeNaturalMath('x a la menos dos'), 'x^(-2)');
  assert.equal(O.normalizeNaturalMath('x a la quinta'), 'x^5');
  assert.equal(O.normalizeNaturalMath('seno de x'), 'sin(x)');
  assert.equal(O.normalizeNaturalMath('x por seno de x'), 'x * sin(x)');
});

test('AIOrchestrator: entiende "derivada de x a la 5" y variantes en texto natural', () => {
  const O = loadEnv().AIOrchestrator;
  for (const q of ['derivada de x a la 5', 'derivada de x a la cinco', 'Cuál es la derivada de x a la numero 5?', 'deriva x elevado a la 5', 'la derivada de x a la quinta']) {
    const r = O.solveDeterministically(q, {});
    assert.ok(!r.cannotSolveDirectly, `Debe resolver: ${q}`);
    assert.match(r.answerText, /5x\^?\{?4|5\s*x\^\{?4|5x\^4|5\\,?x/, `Resultado con 5x^4 para: ${q} -> ${r.answerText}`);
  }
});

test('AIOrchestrator: exponentes negativos y expresiones compuestas en texto natural', () => {
  const O = loadEnv().AIOrchestrator;
  const neg = O.solveDeterministically('derivada de x a la menos 2', {});
  assert.ok(!neg.cannotSolveDirectly, 'Debe resolver derivada de x^(-2)');
  assert.match(neg.answerText, /-2.*x\^?\{?-3\}?|\\frac\{-2\}\{x\^3\}/);

  const comp = O.solveDeterministically('derivada de 3x al cuadrado mas 2x', {});
  assert.ok(!comp.cannotSolveDirectly, 'Debe resolver derivada de 3x^2 + 2x');
  assert.match(comp.answerText, /6x\s*\+\s*2/);
});

test('AIOrchestrator: regla de la potencia con exponente simbólico y consulta ilegible sin divagar', () => {
  const O = loadEnv().AIOrchestrator;
  const sym = O.solveDeterministically('derivada de x a la n', {});
  assert.ok(!sym.cannotSolveDirectly);
  assert.match(sym.answerText, /n\\,x\^\{n-1\}/);
  const bad = O.solveDeterministically('derivada de la cosa rara', {});
  assert.equal(bad.cannotSolveDirectly, true);
  assert.doesNotMatch(JSON.stringify(bad), /sumator/i);
});
