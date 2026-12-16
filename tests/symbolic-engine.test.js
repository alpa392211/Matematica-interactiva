'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadSymbolicEnv() {
  const sandbox = {
    console, Math, Date, Number, String, Array, Object, RegExp, Error, Set, Map, JSON,
    isFinite, isNaN, parseFloat, parseInt,
    window: null, globalThis: null
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.MatInteractiva = {};

  const ctx = vm.createContext(sandbox);
  for (const rel of [
    'vendor/katex/katex.min.js',
    'js/engine/math-parser.js',
    'js/engine/math-renderer.js',
    'js/engine/math-input.js',
    'js/engine/symbolic-diff.js',
    'js/engine/poly.js',
    'js/engine/radicals.js',
    'js/engine/step-solver.js',
    'js/engine/method-registry.js'
  ]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), ctx, { filename: rel });
  }
  return {
    ns: sandbox.window.MatInteractiva,
    katex: sandbox.katex
  };
}

function assertSolutionValidKatex(sol, label, katex) {
  assert.ok(sol && typeof sol === 'object', `${label}: solución debe ser objeto`);
  assert.ok(Array.isArray(sol.steps) && sol.steps.length >= 2, `${label}: debe tener >= 2 pasos`);
  assert.ok(sol.problemMath && typeof sol.problemMath === 'string', `${label}: falta problemMath`);
  assert.ok(sol.finalMath && typeof sol.finalMath === 'string', `${label}: falta finalMath`);

  assert.doesNotThrow(
    () => katex.renderToString(sol.problemMath, { displayMode: true, throwOnError: true }),
    `${label}.problemMath KaTeX inválido: ${sol.problemMath}`
  );
  assert.doesNotThrow(
    () => katex.renderToString(sol.finalMath, { displayMode: true, throwOnError: true }),
    `${label}.finalMath KaTeX inválido: ${sol.finalMath}`
  );
  sol.steps.forEach((st, idx) => {
    assert.ok(st.title && st.math && st.reason, `${label}.steps[${idx}]: campos faltantes`);
    assert.doesNotThrow(
      () => katex.renderToString(st.math, { displayMode: true, throwOnError: true }),
      `${label}.steps[${idx}].math KaTeX inválido: ${st.math}`
    );
  });
}

function approxEq(a, b, tol = 1e-3, msg = '') {
  assert.ok(
    Math.abs(a - b) <= tol,
    `${msg ? msg + ': ' : ''}esperado ${a} ≈ ${b} (diff=${Math.abs(a - b)})`
  );
}

test('SymbolicDiff: derivación simbólica verificada numéricamente en potencia, producto, cociente, cadena, trig, exp y ln', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { SymbolicDiff: SD, MathParser: MP } = ns;

  const cases = [
    { expr: '3*x^4 - 5*x^2 + 2*x - 7', pts: [-2, 0, 1.5, 3] },
    { expr: '(x^2 + 1)*exp(x)', pts: [-1, 0, 1.2] },
    { expr: '(2*x - 1)/(x + 3)', pts: [-1, 0, 2, 4] },
    { expr: 'sin(3*x^2)', pts: [0.3, 1.1, 2] },
    { expr: 'cos(2*x) + tan(x)', pts: [0.2, 0.7] },
    { expr: 'ln(x^2 + 4)', pts: [-2, 0, 1.5] },
    { expr: 'sqrt(2*x + 5)', pts: [0, 2, 4] },
    { expr: '2^x', pts: [-1, 0, 2] },
    { expr: 'atan(3*x)', pts: [-1, 0, 1.5] }
  ];

  for (const c of cases) {
    const sol = SD.differentiateWithSteps(c.expr, 'x');
    assertSolutionValidKatex(sol, `diff(${c.expr})`, katex);
    const numFn = MP.compileFunction(c.expr, 'RAD');
    for (const x of c.pts) {
      const symVal = SD.evaluateAst(sol.derivativeAst, { x });
      const numVal = MP.numericalDerivative(numFn, x);
      approxEq(symVal, numVal, 1e-3, `d/dx[${c.expr}] en x=${x}`);
    }
  }
});

test('SymbolicDiff: derivación logarítmica, implícita y orden superior verificadas', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { SymbolicDiff: SD, MathParser: MP } = ns;

  // Logarítmica: x^x => x^x (ln(x) + 1)
  const logSol = SD.differentiateLogarithmic('x^x', 'x');
  assertSolutionValidKatex(logSol, 'diffLog(x^x)', katex);
  for (const x of [0.5, 1, 2, 3]) {
    const symVal = SD.evaluateAst(logSol.derivativeAst, { x });
    const exact = Math.pow(x, x) * (Math.log(x) + 1);
    approxEq(symVal, exact, 1e-6, `d/dx[x^x] en x=${x}`);
  }

  // Implícita: x^2 + y^2 = 25 en (3, 4) => dy/dx = -3/4 = -0.75
  const impSol = SD.differentiateImplicit('x^2 + y^2', '25', { x0: 3, y0: 4 });
  assertSolutionValidKatex(impSol, 'diffImplicit(circulo)', katex);
  const impSlope = SD.evaluateAst(impSol.derivativeAst, { x: 3, y: 4 });
  approxEq(impSlope, -0.75, 1e-9, 'dy/dx círculo en (3,4)');

  // Orden superior: d^3/dx^3 [x^4 + 2x^2] = 24x
  const nth = SD.nthDerivative('x^4 + 2*x^2', 3, 'x');
  assertSolutionValidKatex(nth, 'nthDerivative', katex);
  approxEq(SD.evaluateAst(nth.derivativeAst, { x: 2 }), 48, 1e-9);
});

test('SymbolicDiff: recta tangente y recta normal incluyendo casos horizontal y vertical', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { SymbolicDiff: SD } = ns;

  // Caso estándar: f(x) = x^2 en x0 = 2 -> P(2,4), mT = 4, mN = -0.25
  const std = SD.tangentAndNormal('x^2', 2);
  assertSolutionValidKatex(std, 'tangentNormal(x^2, 2)', katex);
  approxEq(std.slopeTangent, 4, 1e-9);
  approxEq(std.slopeNormal, -0.25, 1e-9);
  assert.match(std.normalLatex, /-0\.25x/);

  // Caso tangente horizontal -> normal vertical: f(x) = x^2 - 4x + 5 en x0 = 2
  const horiz = SD.tangentAndNormal('x^2 - 4*x + 5', 2);
  assertSolutionValidKatex(horiz, 'tangentNormal(horizontal)', katex);
  approxEq(horiz.slopeTangent, 0, 1e-9);
  assert.equal(horiz.tangentLatex, 'y = 1');
  assert.equal(horiz.normalLatex, 'x = 2');

  // Caso tangente vertical -> normal horizontal: f(x) = cbrt(x) en x0 = 0
  const vert = SD.tangentAndNormal('cbrt(x)', 0);
  assertSolutionValidKatex(vert, 'tangentNormal(vertical)', katex);
  assert.equal(vert.tangentLatex, 'x = 0');
  assert.equal(vert.normalLatex, 'y = 0');

  // StepSolver.solveCalculusFunction ahora incluye paso de Recta Normal
  const calc = ns.StepSolver.solveCalculusFunction('x^2 + 2*x + 1', 1, 0, 3);
  assertSolutionValidKatex(calc, 'solveCalculusFunction', katex);
  assert.ok(calc.steps.some((s) => /normal/i.test(s.title)), 'solveCalculusFunction debe incluir la recta normal');
});

test('Poly: factorización automática, Ruffini, Teorema del Residuo y Completar Cuadrados', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { Poly, MathParser: MP } = ns;

  const polyCases = [
    { expr: 'x^2 - 9', expectedMethod: 'diferencia-cuadrados' },
    { expr: '4*x^2 + 12*x + 9', expectedMethod: 'tcp' },
    { expr: '2*x^2 + 5*x - 3', expectedMethod: 'metodo-ac' },
    { expr: '8*x^3 - 27', expectedMethod: 'diferencia-cubos' },
    { expr: 'x^3 + 8', expectedMethod: 'suma-cubos' },
    { expr: 'x^3 - 6*x^2 + 11*x - 6', expectedMethod: 'ruffini' },
    { expr: '3*x^3 - 12*x', expectedMethod: 'diferencia-cuadrados' }
  ];

  for (const c of polyCases) {
    const sol = Poly.factorPolynomial(c.expr, 'x');
    assertSolutionValidKatex(sol, `factor(${c.expr})`, katex);
    assert.equal(sol.methodUsed, c.expectedMethod, `Método esperado en ${c.expr}`);

    // Verificar equivalencia algebraica en 5 puntos
    const origFn = MP.compileFunction(c.expr, 'RAD');
    const facFn = MP.compileFunction(sol.factoredCas, 'RAD');
    for (const x of [-3, -1, 0.5, 2.5, 4]) {
      approxEq(origFn(x), facFn(x), 1e-6, `factor(${c.expr}) en x=${x}`);
    }
  }

  // División sintética de Ruffini + Teorema del Residuo
  const ruf = Poly.syntheticDivision('x^3 - 6*x^2 + 11*x - 6', 2);
  assertSolutionValidKatex(ruf, 'ruffini', katex);
  assert.equal(ruf.remainder, 0);
  assert.equal(ruf.isFactor, true);

  const rufRem = Poly.syntheticDivision('x^3 - 2*x + 5', 3);
  assertSolutionValidKatex(rufRem, 'ruffini-residuo', katex);
  assert.equal(rufRem.remainder, 26); // 27 - 6 + 5 = 26

  // Completar el cuadrado: x^2 - 6x + 5 = 0 => raíces 5 y 1
  const tcp = Poly.completeSquare(1, -6, 5);
  assertSolutionValidKatex(tcp, 'completeSquare', katex);
  assert.equal(tcp.finalAnswer, '5, 1');
});

test('Radicals: simplificación y racionalización (monomio, binomio, cúbica, numerador) verificadas numéricamente', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { Radicals, MathParser: MP } = ns;

  const simp = Radicals.simplifyRadical(72, 2);
  assertSolutionValidKatex(simp, 'simplifyRadical(72)', katex);
  assert.equal(simp.outside, 6);
  assert.equal(simp.inside, 2);

  const mono = Radicals.rationalizeMonomial(6, 1, 3, 2);
  assertSolutionValidKatex(mono, 'rationalizeMonomial', katex);
  approxEq(MP.evaluate(mono.finalAnswer), 6 / Math.sqrt(3), 1e-9);

  const binom = Radicals.rationalizeBinomial(6, 5, 2, '-', true, true);
  assertSolutionValidKatex(binom, 'rationalizeBinomial', katex);
  approxEq(MP.evaluate(binom.finalAnswer), 6 / (Math.sqrt(5) - Math.sqrt(2)), 1e-9);

  const cubic = Radicals.rationalizeCubic(6, 5, 2, '-', true, true);
  assertSolutionValidKatex(cubic, 'rationalizeCubic', katex);
  approxEq(MP.evaluate(cubic.finalAnswer), 6 / (Math.cbrt(5) - Math.cbrt(2)), 1e-9);

  const numLim = Radicals.rationalizeNumeratorLimit(4, 5);
  assertSolutionValidKatex(numLim, 'rationalizeNumeratorLimit', katex);
  approxEq(MP.evaluate(numLim.finalAnswer), 1 / 6, 1e-9);
});

test('MethodRegistry: todos los solucionadores registrados y sus sub-métodos ejecutan con LaTeX válido', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { MethodRegistry: MR } = ns;

  const all = MR.list();
  assert.ok(all.length >= 20, 'MethodRegistry debe registrar >= 20 tipos de problemas interactivos');
  assert.equal(MR.CATEGORIES.length, 5, 'MethodRegistry debe organizar los temas en 5 categorías');

  for (const entry of all) {
    const subs = entry.subMethods && entry.subMethods.length ? entry.subMethods : [{ id: '' }];
    for (const sub of subs) {
      const defaults = {};
      for (const f of entry.fields) defaults[f.id] = f.defaultValue;
      const sol = MR.solve(entry.id, defaults, sub.id);
      assertSolutionValidKatex(sol, `Registry(${entry.id}/${sub.id || 'default'})`, katex);

      const preview = entry.previewLatex(defaults, sub.id);
      assert.doesNotThrow(
        () => katex.renderToString(preview, { displayMode: true, throwOnError: true }),
        `Preview KaTeX inválido en ${entry.id}/${sub.id}: ${preview}`
      );
    }
  }
});

test('Regresión MathLive + español: x^3*sin(x) en ida y vuelta (\\operatorname{sen}) y 2sen(x) derivan como sin/cos y nunca como variable sen', () => {
  const { ns, katex } = loadSymbolicEnv();
  const { MathInput, MathParser, SymbolicDiff } = ns;

  const original = 'x^3*sin(x) + ln(x^2 + 1)';
  const latex = MathInput.casStringToLatex(original);
  const roundTrip = MathInput.latexToCasString(latex);
  const sol = SymbolicDiff.differentiateWithSteps(roundTrip);
  assertSolutionValidKatex(sol, 'roundTrip(x^3*sin(x)+ln(x^2+1))', katex);

  assert.doesNotMatch(sol.problemMath, /\\cdot\s*sen\b/, 'sen(x) no debe parsearse como producto de variable sen');
  assert.match(sol.derivativeLatex, /\\sin|\\cos/, 'La derivada debe contener \\sin y \\cos reales');

  const derivFn = MathParser.compileFunction(sol.derivativeCas, 'RAD');
  for (const x of [0.5, 1.2, 2.0]) {
    const expected = 3 * x * x * Math.sin(x) + x * x * x * Math.cos(x) + (2 * x) / (x * x + 1);
    approxEq(derivFn(x), expected, 1e-6, `derivada round-trip en x=${x}`);
  }

  // También expresiones directas sin asterisco como 2sen(x) y x^2tg(x)
  const solEs = SymbolicDiff.differentiateWithSteps('2sen(x) + 3tg(x)');
  assertSolutionValidKatex(solEs, '2sen(x)+3tg(x)', katex);
  const fnEs = MathParser.compileFunction(solEs.derivativeCas, 'RAD');
  for (const x of [0.3, 0.8]) {
    const expected = 2 * Math.cos(x) + 3 / (Math.cos(x) ** 2);
    approxEq(fnEs(x), expected, 1e-6, `derivada 2sen(x)+3tg(x) en x=${x}`);
  }
});

test('StepSolver ampliado: 9 nuevos solucionadores (límites, integrales, inecuaciones, exp/log, cónicas, oblicuángulos, sucesiones, estadística, matrices)', () => {
  const { ns, katex } = loadSymbolicEnv();
  const S = ns.StepSolver;

  // 1. Límites
  const lim00 = S.solveLimitStep('indeterminado-00', { 'lm-a': 1, 'lm-b': -5, 'lm-c': 6, 'lm-r': 2 });
  assertSolutionValidKatex(lim00, 'limit 0/0', katex);
  assert.equal(lim00.finalAnswer, '-1');

  const limInf = S.solveLimitStep('infinito', { 'lm-a2': 3, 'lm-a1': -2, 'lm-a0': 1, 'lm-b2': 6, 'lm-b1': 5, 'lm-b0': -4 });
  assertSolutionValidKatex(limInf, 'limit inf', katex);
  assert.equal(limInf.finalAnswer, '1/2');

  // 2. Integrales
  const intDef = S.solveIntegralStep('definida-barrow', { 'in-a': 3, 'in-b': 0, 'in-c': 0, 'in-lo': 0, 'in-hi': 2 });
  assertSolutionValidKatex(intDef, 'integral barrow', katex);
  assert.equal(intDef.finalAnswer, '8');

  const intArea = S.solveIntegralStep('area-curvas', { 'in-a': 0, 'in-b': 4, 'in-c': 0, 'in-a2': 1, 'in-b2': 0, 'in-c2': 0, 'in-lo': 0, 'in-hi': 4 });
  assertSolutionValidKatex(intArea, 'area entre curvas', katex);
  approxEq(Number(intArea.finalAnswer), 32 / 3, 1e-4);

  // 3. Inecuaciones
  const ineqLin = S.solveInequality('lineal', { 'iq-a': 2, 'iq-b': -5, 'iq-c': 5, 'iq-d': 4, 'iq-op': '<=' });
  assertSolutionValidKatex(ineqLin, 'ineq lineal', katex);
  assert.equal(ineqLin.finalAnswer, 'x >= -3');

  const ineqAbs = S.solveInequality('valor-absoluto', { 'iq-a': 2, 'iq-b': -3, 'iq-c': 5, 'iq-op': '<=' });
  assertSolutionValidKatex(ineqAbs, 'ineq abs', katex);
  assert.equal(ineqAbs.finalAnswer, '[-1, 4]');

  // 4. Exponenciales y logarítmicas
  const expSol = S.solveExpLog('exponencial', { 'el-a': 2, 'el-b': 3, 'el-k': 1, 'el-c': 54 });
  assertSolutionValidKatex(expSol, 'exp', katex);
  approxEq(Number(expSol.finalAnswer), 3, 1e-6);

  const logSol = S.solveExpLog('logaritmica', { 'el-b': 2, 'el-m': 3, 'el-n': -1, 'el-k': 4 });
  assertSolutionValidKatex(logSol, 'log', katex);
  approxEq(Number(logSol.finalAnswer), 17 / 3, 1e-4);

  // 5. Geometría analítica
  const circ = S.solveAnalyticGeometry('circunferencia', { 'ga-d': -6, 'ga-e': 4, 'ga-f': -3 });
  assertSolutionValidKatex(circ, 'circunferencia', katex);
  assert.match(circ.finalAnswer, /C\(3, -2\).*r = 4/);

  // 6. Oblicuángulos
  const ob = S.solveObliqueTriangle('ley-cosenos-lal', { 'ot-a': 3, 'ot-b': 4, 'ot-angC': 90 });
  assertSolutionValidKatex(ob, 'oblicuangulo', katex);
  approxEq(Number(ob.finalAnswer), 5, 1e-6);

  // 7. Sucesiones
  const seq = S.solveSequence('aritmetica', { 'sq-a1': 2, 'sq-d': 3, 'sq-n': 5 });
  assertSolutionValidKatex(seq, 'sucesion PA', katex);
  assert.match(seq.finalAnswer, /a_5 = 14/);

  // 8. Estadística
  const norm = S.solveStatsProb('normal-z', { 'sp-x': 70, 'sp-mu': 70, 'sp-sigma': 10 });
  assertSolutionValidKatex(norm, 'normal Z', katex);
  assert.match(norm.finalAnswer, /Z = 0.*0\.5/);

  // 9. Matrices 2x2
  const matInv = S.solveMatrix2x2('inv-det-2x2', { 'mx-a': 4, 'mx-b': 1, 'mx-c': 2, 'mx-d': 3 });
  assertSolutionValidKatex(matInv, 'matrix inv', katex);
  assert.equal(matInv.finalAnswer, 'det = 10');

  const matEig = S.solveMatrix2x2('eigen-2x2', { 'mx-a': 4, 'mx-b': 1, 'mx-c': 2, 'mx-d': 3 });
  assertSolutionValidKatex(matEig, 'matrix eigen', katex);
  assert.equal(matEig.finalAnswer, '5, 2');
});
