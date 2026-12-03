/* ==========================================================================
   MATETIC - Registro Unificado de Métodos Interactivos de Resolución
   Archivo: js/engine/method-registry.js
   Conecta los motores simbólicos (SymbolicDiff, Poly, Radicals) y StepSolver
   con los temas del currículo y la herramienta de Resolución Guiada.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  function casToTex(casStr) {
    const raw = String(casStr || '').trim();
    if (!raw) return '\\square';
    if (ns.MathInput && typeof ns.MathInput.casStringToLatex === 'function') {
      const ltx = ns.MathInput.casStringToLatex(raw);
      if (ltx) return ltx;
    }
    if (ns.MathRenderer && typeof ns.MathRenderer.algebraicToLatex === 'function') {
      return ns.MathRenderer.algebraicToLatex(raw);
    }
    return raw;
  }

  function safeTex(raw, def = '?') {
    const s = String(raw ?? '').trim();
    return s ? casToTex(s) : def;
  }

  function opTerm(raw, sym = '') {
    const s = String(raw || '').trim();
    const n = Number(s);
    if (!Number.isNaN(n) && isFinite(n)) {
      return n >= 0 ? `+ ${n}${sym}` : `- ${Math.abs(n)}${sym}`;
    }
    return `+ \\left(${casToTex(s)}\\right)${sym}`;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  const CATEGORIES = [
    { id: 'calculo', label: '∂ Cálculo y Derivadas' },
    { id: 'algebra', label: 'x² Álgebra y Polinomios' },
    { id: 'aritmetica-geometria', label: '÷ Aritmética y Geometría' }
  ];

  const ENTRIES = [
    /* ======================== CÁLCULO Y DERIVADAS ======================== */
    {
      id: 'symbolic-diff',
      category: 'calculo',
      label: 'Derivada Simbólica',
      badge: 'Motor Simbólico',
      bannerRich: 'Deriva simbólicamente $f(x)$ paso a paso (potencia, producto, cociente, cadena, trig, $\\ln$, $e^x$).',
      topicIds: ['der-1', 'der-2', 'der-3', 'der-4', 'lim-2', 'int-1', 'calc-2'],
      subMethods: [
        { id: 'directa', label: 'Reglas directas / Cadena', hint: 'Aplica potencia, producto, cociente y regla de la cadena.' },
        { id: 'orden-2', label: 'Segunda derivada f\'\'(x)', hint: 'Calcula $f\'(x)$ y luego $f\'\'(x)$ para concavidad e inflexiones.' },
        { id: 'logaritmica', label: 'Derivación logarítmica', hint: 'Ideal para $x^x$, $(x+1)^{2x}$ o productos/cocientes con potencias.' }
      ],
      layout: 'stack',
      fields: [
        { id: 'sd-fn', labelRich: 'Función $f(x)$', ariaLabel: 'Función f(x)', defaultValue: 'x^3*sin(x) + ln(x^2 + 1)', type: 'expr', keyboard: true },
        { id: 'sd-x0', labelRich: 'Evaluar en $x_0$ (opcional)', ariaLabel: 'Punto de evaluación x0', defaultValue: '', type: 'math' }
      ],
      previewLatex: (v, sub) => {
        const fnTex = safeTex(v['sd-fn'], 'f(x)');
        if (sub === 'orden-2') return `\\frac{d^2}{dx^2}\\left(${fnTex}\\right)`;
        if (sub === 'logaritmica') return `y = ${fnTex} \\implies \\ln(y) = \\ln\\left(${fnTex}\\right)`;
        return `\\frac{d}{dx}\\left(${fnTex}\\right)`;
      },
      randomize: (sub) => {
        if (sub === 'logaritmica') {
          return {
            'sd-fn': pickRandom(['x^x', '(x + 1)^x', '(2*x + 1)^3*(x - 2)^2', 'x^(2*x)', '(sin(x))^x']),
            'sd-x0': ''
          };
        }
        return {
          'sd-fn': pickRandom([
            '3*x^4 - 5*x^2 + 2*x',
            '(x^2 + 1)*exp(x)',
            'sin(3*x^2)',
            '(2*x - 1)/(x + 3)',
            'ln(x^2 + 4)',
            'sqrt(2*x + 5)',
            'x^2*cos(x)'
          ]),
          'sd-x0': pickRandom(['', '1', '2'])
        };
      },
      solve: (v, sub) => {
        const expr = v['sd-fn'] || 'x^2';
        if (sub === 'logaritmica') return ns.SymbolicDiff.differentiateLogarithmic(expr, 'x');
        if (sub === 'orden-2') return ns.SymbolicDiff.nthDerivative(expr, 2, 'x');
        return ns.SymbolicDiff.differentiateWithSteps(expr, 'x', v['sd-x0']);
      }
    },

    {
      id: 'tangent-normal',
      category: 'calculo',
      label: 'Recta Tangente y Normal',
      badge: 'Geometría + Derivada',
      bannerRich: 'Calcula simbólicamente $f\'(x)$, la **recta tangente** y la **recta normal** (incluyendo casos horizontal y vertical).',
      topicIds: ['geo-2', 'der-1', 'der-3'],
      subMethods: [
        { id: 'explicita', label: 'Curva explícita y = f(x)', hint: 'Calcula $m_T = f\'(x_0)$ y $m_N = -1/m_T$ con casos especiales.' },
        { id: 'implicita', label: 'Curva implícita F(x, y) = 0', hint: 'Usa derivadas parciales $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ en $(x_0, y_0)$.' }
      ],
      layout: 'stack',
      fields: [
        { id: 'tn-fn', labelRich: 'Función $f(x)$ o lado izq. $F_{\\text{izq}}(x,y)$', ariaLabel: 'Función o ecuación', defaultValue: 'x^2 - 4*x + 5', type: 'expr', keyboard: true },
        { id: 'tn-rhs', labelRich: 'Lado der. (solo implícita, ej. $25$)', ariaLabel: 'Lado derecho implícita', defaultValue: '0', type: 'math', onlyForSub: 'implicita' },
        { id: 'tn-x0', labelRich: 'Abscisa $x_0$', ariaLabel: 'Valor de x0', defaultValue: '3', type: 'math' },
        { id: 'tn-y0', labelRich: 'Ordenada $y_0$ (solo implícita)', ariaLabel: 'Valor de y0', defaultValue: '4', type: 'math', onlyForSub: 'implicita' }
      ],
      previewLatex: (v, sub) => {
        const fnTex = safeTex(v['tn-fn'], 'x^2');
        const x0 = safeTex(v['tn-x0'], '1');
        if (sub === 'implicita') {
          const rhs = safeTex(v['tn-rhs'], '25');
          const y0 = safeTex(v['tn-y0'], '4');
          return `${fnTex} = ${rhs} \\quad \\text{en } (${x0},\\; ${y0})`;
        }
        return `f(x) = ${fnTex} \\quad \\text{en } x_0 = ${x0}`;
      },
      randomize: (sub) => {
        if (sub === 'implicita') {
          return pickRandom([
            { 'tn-fn': 'x^2 + y^2', 'tn-rhs': '25', 'tn-x0': '3', 'tn-y0': '4' },
            { 'tn-fn': 'x^2 + x*y + y^2', 'tn-rhs': '7', 'tn-x0': '1', 'tn-y0': '2' },
            { 'tn-fn': 'x^3 + y^3', 'tn-rhs': '9', 'tn-x0': '1', 'tn-y0': '2' }
          ]);
        }
        return pickRandom([
          { 'tn-fn': 'x^2 - 4*x + 5', 'tn-x0': '2' }, // tangente horizontal -> normal vertical!
          { 'tn-fn': 'x^3 - 3*x + 1', 'tn-x0': '2' },
          { 'tn-fn': 'sqrt(x)', 'tn-x0': '4' },
          { 'tn-fn': 'cbrt(x)', 'tn-x0': '0' }, // tangente vertical -> normal horizontal!
          { 'tn-fn': '1/x', 'tn-x0': '2' }
        ]);
      },
      solve: (v, sub) => {
        if (sub === 'implicita') {
          const lhs = v['tn-fn'] || 'x^2 + y^2';
          const rhs = v['tn-rhs'] || '25';
          return ns.SymbolicDiff.differentiateImplicit(lhs, rhs, { x0: v['tn-x0'], y0: v['tn-y0'] });
        }
        return ns.SymbolicDiff.tangentAndNormal(v['tn-fn'] || 'x^2', v['tn-x0'] ?? '1');
      }
    },

    {
      id: 'diff-implicit',
      category: 'calculo',
      label: 'Derivación Implícita',
      badge: '-Fₓ / Fᵧ',
      bannerRich: 'Deriva curvas $F(x, y) = 0$ usando parciales simbólicas $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$.',
      topicIds: ['der-3'],
      subMethods: [],
      layout: 'stack',
      fields: [
        { id: 'di-lhs', labelRich: 'Miembro izquierdo $L(x, y)$', ariaLabel: 'Miembro izquierdo', defaultValue: 'x^2 + y^2', type: 'expr', keyboard: true },
        { id: 'di-rhs', labelRich: 'Miembro derecho $R(x, y)$', ariaLabel: 'Miembro derecho', defaultValue: '25', type: 'math' },
        { id: 'di-x0', labelRich: '$x_0$ (opcional)', ariaLabel: 'Punto x0', defaultValue: '3', type: 'math' },
        { id: 'di-y0', labelRich: '$y_0$ (opcional)', ariaLabel: 'Punto y0', defaultValue: '4', type: 'math' }
      ],
      previewLatex: (v) => `${safeTex(v['di-lhs'], 'x^2 + y^2')} = ${safeTex(v['di-rhs'], '25')}`,
      randomize: () => pickRandom([
        { 'di-lhs': 'x^2 + y^2', 'di-rhs': '25', 'di-x0': '3', 'di-y0': '4' },
        { 'di-lhs': 'x^2*y + y^3', 'di-rhs': '10', 'di-x0': '1', 'di-y0': '2' },
        { 'di-lhs': 'x*exp(y) + 2*y', 'di-rhs': '3*x', 'di-x0': '0', 'di-y0': '0' }
      ]),
      solve: (v) => {
        const hasPoint = String(v['di-x0'] || '').trim() !== '' && String(v['di-y0'] || '').trim() !== '';
        return ns.SymbolicDiff.differentiateImplicit(
          v['di-lhs'] || 'x^2 + y^2',
          v['di-rhs'] || '25',
          hasPoint ? { x0: v['di-x0'], y0: v['di-y0'] } : null
        );
      }
    },

    {
      id: 'calculus',
      category: 'calculo',
      label: 'Análisis Integral y Límite',
      badge: 'Completo',
      bannerRich: 'Límite, derivada simbólica, recta tangente, recta normal e integral definida $\\int_a^b f(x)\\,dx$.',
      topicIds: ['lim-1', 'int-3', 'calc-1'],
      subMethods: [],
      layout: 'stack',
      fields: [
        { id: 'sc-fn', labelRich: 'Función $f(x)$', ariaLabel: 'Función f(x)', defaultValue: 'x^2 + 2*x + 1', type: 'expr', keyboard: true },
        { id: 'sc-x0', labelRich: 'Punto $x_0$', ariaLabel: 'Punto x0', defaultValue: '1', type: 'math' },
        { id: 'sc-a', labelRich: 'Límite inf. $a$', ariaLabel: 'Límite inferior a', defaultValue: '0', type: 'math' },
        { id: 'sc-b', labelRich: 'Límite sup. $b$', ariaLabel: 'Límite superior b', defaultValue: '3', type: 'math' }
      ],
      previewLatex: (v) => `f(x) = ${safeTex(v['sc-fn'], 'x^2 + 2x + 1')}, \\quad x_0 = ${safeTex(v['sc-x0'], '1')}, \\quad \\int_{${safeTex(v['sc-a'], '0')}}^{${safeTex(v['sc-b'], '3')}} f(x)\\,dx`,
      randomize: () => ({
        'sc-fn': `${randInt(1, 3)}*x^2 + (${randInt(-4, 4)})*x + 1`,
        'sc-x0': String(randInt(1, 3)),
        'sc-a': '0',
        'sc-b': String(randInt(2, 4))
      }),
      solve: (v) => ns.StepSolver.solveCalculusFunction(v['sc-fn'], v['sc-x0'], v['sc-a'], v['sc-b'])
    },

    /* ======================== ÁLGEBRA Y POLINOMIOS ======================== */
    {
      id: 'poly-factor',
      category: 'algebra',
      label: 'Factorización y Ruffini',
      badge: 'Motor Polinomial',
      bannerRich: 'Factoriza automáticamente polinomios (factor común, cuadrados, cubos, TCP, método $ac$, Ruffini) o ejecuta división sintética.',
      topicIds: ['alg-1', 'lim-2'],
      subMethods: [
        { id: 'factorizar', label: 'Factorización automática', hint: 'Detecta el método óptimo (factor común, TCP, cubos, $ac$, Ruffini).' },
        { id: 'ruffini', label: 'División sintética (Ruffini)', hint: 'Divide $P(x) \\div (x - r)$ y aplica el Teorema del Residuo.' }
      ],
      layout: 'stack',
      fields: [
        { id: 'pf-poly', labelRich: 'Polinomio $P(x)$', ariaLabel: 'Polinomio P(x)', defaultValue: 'x^3 - 6*x^2 + 11*x - 6', type: 'expr', keyboard: true },
        { id: 'pf-r', labelRich: 'Valor $r$ en $(x - r)$', ariaLabel: 'Raíz candidata r', defaultValue: '2', type: 'math', onlyForSub: 'ruffini' }
      ],
      previewLatex: (v, sub) => {
        const pTex = safeTex(v['pf-poly'], 'x^3 - 6x^2 + 11x - 6');
        if (sub === 'ruffini') {
          const r = Number(v['pf-r'] || 2);
          const div = r >= 0 ? `(x - ${r})` : `(x + ${Math.abs(r)})`;
          return `\\frac{${pTex}}{${div}}`;
        }
        return `\\text{Factorizar: } ${pTex}`;
      },
      randomize: (sub) => {
        if (sub === 'ruffini') {
          return pickRandom([
            { 'pf-poly': 'x^3 - 6*x^2 + 11*x - 6', 'pf-r': '2' },
            { 'pf-poly': 'x^3 - 7*x + 6', 'pf-r': '1' },
            { 'pf-poly': '2*x^3 - 3*x^2 - 8*x + 12', 'pf-r': '2' },
            { 'pf-poly': 'x^3 + 2*x^2 - 5*x - 6', 'pf-r': '-1' }
          ]);
        }
        return pickRandom([
          { 'pf-poly': 'x^3 - 6*x^2 + 11*x - 6' },
          { 'pf-poly': '2*x^2 + 5*x - 3' },
          { 'pf-poly': '9*x^2 - 25' },
          { 'pf-poly': '8*x^3 - 27' },
          { 'pf-poly': 'x^3 + 8' },
          { 'pf-poly': '4*x^2 + 12*x + 9' },
          { 'pf-poly': '3*x^3 - 12*x' }
        ]);
      },
      solve: (v, sub) => {
        const poly = v['pf-poly'] || 'x^2 - 9';
        if (sub === 'ruffini') return ns.Poly.syntheticDivision(poly, v['pf-r'] ?? '1', 'x');
        return ns.Poly.factorPolynomial(poly, 'x');
      }
    },

    {
      id: 'rad-rationalize',
      category: 'algebra',
      label: 'Racionalización y Conjugado',
      badge: 'Radicales',
      bannerRich: 'Racionaliza denominadores (monomio, binomio con conjugado, raíz cúbica) o el numerador en límites $0/0$.',
      topicIds: ['alg-2', 'lim-2'],
      subMethods: [
        { id: 'binomio', label: 'Binomio conjugado (√a ± √b)', hint: 'Multiplica por el conjugado para aplicar diferencia de cuadrados.' },
        { id: 'monomio', label: 'Monomio (N / c√b)', hint: 'Elimina una raíz simple o cúbica del denominador.' },
        { id: 'cubica', label: 'Raíz cúbica (∛a ± ∛b)', hint: 'Usa el factor cúbico $u^2 \\mp uv + v^2$.' },
        { id: 'numerador', label: 'Racionalizar numerador (límite)', hint: 'Elimina la indeterminación $0/0$ en $\\lim_{x\\to c} \\frac{\\sqrt{x+a}-\\sqrt{c+a}}{x-c}$.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'rr-num', labelRich: 'Numerador $N$', ariaLabel: 'Numerador N', defaultValue: '6', type: 'math', hideForSub: 'numerador' },
        { id: 'rr-a', labelRich: 'Valor $a$', ariaLabel: 'Valor a', defaultValue: '5', type: 'math' },
        { id: 'rr-b', labelRich: 'Valor $b$ (o punto $c$)', ariaLabel: 'Valor b o c', defaultValue: '2', type: 'math' },
        { id: 'rr-sign', labelRich: 'Signo ($+$ o $-$)', ariaLabel: 'Signo', defaultValue: '-', type: 'select', options: [{ value: '-', label: '− (resta)' }, { value: '+', label: '+ (suma)' }], hideForSub: ['monomio', 'numerador'] }
      ],
      previewLatex: (v, sub) => {
        const n = safeTex(v['rr-num'], '6');
        const a = safeTex(v['rr-a'], '5');
        const b = safeTex(v['rr-b'], '2');
        const sgn = v['rr-sign'] === '+' ? '+' : '-';
        if (sub === 'monomio') return `\\frac{${n}}{${a}\\sqrt{${b}}}`;
        if (sub === 'cubica') return `\\frac{${n}}{\\sqrt[3]{${a}} ${sgn} \\sqrt[3]{${b}}}`;
        if (sub === 'numerador') {
          const aNum = Number(v['rr-a'] || 4);
          const cNum = Number(v['rr-b'] || 5);
          const k = Math.max(1, aNum + cNum);
          return `\\lim_{x \\to ${cNum}} \\frac{\\sqrt{x + ${aNum}} - \\sqrt{${k}}}{x - ${cNum}}`;
        }
        return `\\frac{${n}}{\\sqrt{${a}} ${sgn} \\sqrt{${b}}}`;
      },
      randomize: (sub) => {
        if (sub === 'monomio') return { 'rr-num': String(randInt(2, 12)), 'rr-a': String(randInt(1, 3)), 'rr-b': String(pickRandom([2, 3, 5, 6, 7])) };
        if (sub === 'cubica') return { 'rr-num': String(randInt(2, 10)), 'rr-a': String(pickRandom([5, 7, 9, 10])), 'rr-b': String(pickRandom([2, 3, 4])), 'rr-sign': pickRandom(['-', '+']) };
        if (sub === 'numerador') return pickRandom([{ 'rr-a': '4', 'rr-b': '5' }, { 'rr-a': '1', 'rr-b': '3' }, { 'rr-a': '7', 'rr-b': '9' }, { 'rr-a': '0', 'rr-b': '4' }]);
        return { 'rr-num': String(randInt(2, 12)), 'rr-a': String(pickRandom([5, 6, 7, 8, 10])), 'rr-b': String(pickRandom([2, 3, 4])), 'rr-sign': pickRandom(['-', '+']) };
      },
      solve: (v, sub) => {
        const sgn = v['rr-sign'] === '+' ? '+' : '-';
        if (sub === 'monomio') return ns.Radicals.rationalizeMonomial(v['rr-num'] || 6, v['rr-a'] || 1, v['rr-b'] || 3, 2);
        if (sub === 'cubica') return ns.Radicals.rationalizeCubic(v['rr-num'] || 6, v['rr-a'] || 5, v['rr-b'] || 2, sgn, true, true);
        if (sub === 'numerador') return ns.Radicals.rationalizeNumeratorLimit(v['rr-a'] ?? 4, v['rr-b'] ?? 5);
        return ns.Radicals.rationalizeBinomial(v['rr-num'] || 6, v['rr-a'] || 5, v['rr-b'] || 2, sgn, true, true);
      }
    },

    {
      id: 'quadratic',
      category: 'algebra',
      label: 'Ecuación Cuadrática',
      badge: '3 Métodos',
      bannerRich: 'Resuelve $ax^2 + bx + c = 0$ eligiendo el método: **Fórmula General**, **Completar Cuadrados** o **Factorización / Vieta**.',
      topicIds: ['alg-3'],
      subMethods: [
        { id: 'formula', label: 'Fórmula General', hint: 'Funciona siempre, incluyendo raíces irracionales y complejas.' },
        { id: 'completar-cuadrado', label: 'Completar Cuadrados (TCP)', hint: 'Transforma a $(x + h)^2 = k$ mostrando el vértice.' },
        { id: 'factorizacion', label: 'Factorización / Vieta', hint: 'Ideal cuando el discriminante es cuadrado perfecto.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'sq-a', labelRich: 'Coeficiente $a$ ($x^2$)', ariaLabel: 'Coeficiente cuadrático a', defaultValue: '1', type: 'math' },
        { id: 'sq-b', labelRich: 'Coeficiente $b$ ($x$)', ariaLabel: 'Coeficiente lineal b', defaultValue: '-5', type: 'math' },
        { id: 'sq-c', labelRich: 'Término indep. $c$', ariaLabel: 'Término independiente c', defaultValue: '6', type: 'math' }
      ],
      previewLatex: (v) => `${safeTex(v['sq-a'], '1')}x^2 ${opTerm(v['sq-b'] ?? '-5', 'x')} ${opTerm(v['sq-c'] ?? '6')} = 0`,
      randomize: () => {
        const r1 = randInt(-5, 6);
        const r2 = randInt(-4, 7);
        return { 'sq-a': '1', 'sq-b': String(-(r1 + r2)), 'sq-c': String(r1 * r2) };
      },
      solve: (v, sub) => ns.StepSolver.solveQuadraticByMethod(v['sq-a'], v['sq-b'], v['sq-c'], sub || 'formula')
    },

    {
      id: 'linear',
      category: 'algebra',
      label: 'Ecuación Lineal',
      badge: '1.er Grado',
      bannerRich: 'Ecuación lineal de primer grado: $$ax + b = cx + d$$',
      topicIds: ['alg-3'],
      subMethods: [],
      layout: 'grid-2',
      fields: [
        { id: 'sl-a', labelRich: 'Coeficiente $a$ ($ax$)', ariaLabel: 'Coeficiente a', defaultValue: '5', type: 'math' },
        { id: 'sl-b', labelRich: 'Constante $b$ (izq.)', ariaLabel: 'Constante b', defaultValue: '-3', type: 'math' },
        { id: 'sl-c', labelRich: 'Coeficiente $c$ ($cx$)', ariaLabel: 'Coeficiente c', defaultValue: '2', type: 'math' },
        { id: 'sl-d', labelRich: 'Constante $d$ (der.)', ariaLabel: 'Constante d', defaultValue: '9', type: 'math' }
      ],
      previewLatex: (v) => `${safeTex(v['sl-a'], '5')}x ${opTerm(v['sl-b'] ?? '-3')} = ${safeTex(v['sl-c'], '2')}x ${opTerm(v['sl-d'] ?? '9')}`,
      randomize: () => {
        const xSol = randInt(-6, 9);
        const a = randInt(3, 8);
        const c = randInt(1, a - 1);
        const b = randInt(-10, 10);
        return { 'sl-a': String(a), 'sl-b': String(b), 'sl-c': String(c), 'sl-d': String((a - c) * xSol + b) };
      },
      solve: (v) => ns.StepSolver.solveLinearEquation(v['sl-a'], v['sl-b'], v['sl-c'], v['sl-d'])
    },

    {
      id: 'system2x2',
      category: 'algebra',
      label: 'Sistema 2×2',
      badge: '3 Métodos',
      bannerRich: 'Sistema lineal $2 \\times 2$ con selector de método: **Regla de Cramer**, **Sustitución** o **Reducción / Eliminación**.',
      topicIds: ['alg-3'],
      subMethods: [
        { id: 'cramer', label: 'Regla de Cramer', hint: 'Determinantes $\\Delta_s, \\Delta_x, \\Delta_y$.' },
        { id: 'sustitucion', label: 'Sustitución', hint: 'Despeja una incógnita y sustituye en la otra ecuación.' },
        { id: 'reduccion', label: 'Reducción / Eliminación', hint: 'Combina múltiplos de ecuaciones para cancelar una variable.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'ss-a1', labelRich: 'Coef. $a_1$', ariaLabel: 'Coeficiente a1', defaultValue: '2', type: 'math' },
        { id: 'ss-b1', labelRich: 'Coef. $b_1$', ariaLabel: 'Coeficiente b1', defaultValue: '1', type: 'math' },
        { id: 'ss-c1', labelRich: 'Término $c_1$', ariaLabel: 'Término c1', defaultValue: '8', type: 'math' },
        { id: 'ss-a2', labelRich: 'Coef. $a_2$', ariaLabel: 'Coeficiente a2', defaultValue: '1', type: 'math' },
        { id: 'ss-b2', labelRich: 'Coef. $b_2$', ariaLabel: 'Coeficiente b2', defaultValue: '-1', type: 'math' },
        { id: 'ss-c2', labelRich: 'Término $c_2$', ariaLabel: 'Término c2', defaultValue: '1', type: 'math' }
      ],
      previewLatex: (v) => `\\begin{cases} ${safeTex(v['ss-a1'], '2')}x ${opTerm(v['ss-b1'] ?? '1', 'y')} = ${safeTex(v['ss-c1'], '8')} \\\\ ${safeTex(v['ss-a2'], '1')}x ${opTerm(v['ss-b2'] ?? '-1', 'y')} = ${safeTex(v['ss-c2'], '1')} \\end{cases}`,
      randomize: () => {
        const x = randInt(1, 6);
        const y = randInt(1, 6);
        return { 'ss-a1': '2', 'ss-b1': '1', 'ss-c1': String(2 * x + y), 'ss-a2': '1', 'ss-b2': '-1', 'ss-c2': String(x - y) };
      },
      solve: (v, sub) => ns.StepSolver.solveSystem2x2ByMethod(v['ss-a1'], v['ss-b1'], v['ss-c1'], v['ss-a2'], v['ss-b2'], v['ss-c2'], sub || 'cramer')
    },

    /* ======================== ARITMÉTICA Y GEOMETRÍA ======================== */
    {
      id: 'fractions',
      category: 'aritmetica-geometria',
      label: 'Fracciones',
      badge: '2 Métodos',
      bannerRich: 'Operación fraccionaria $\\frac{a}{b} \\;(\\text{op})\\; \\frac{c}{d}$ por **MCM** o **Método Cruzado («la X»)**.',
      topicIds: ['arit-2'],
      subMethods: [
        { id: 'mcm', label: 'Por MCM de denominadores', hint: 'Mantiene números pequeños y limpios.' },
        { id: 'cruzado', label: 'Método cruzado («la X»)', hint: 'Calcula $(ad \\pm bc)/(bd)$ directo y simplifica al final.' }
      ],
      layout: 'fraction',
      fields: [
        { id: 'sf-a', labelRich: 'Numerador $a$', ariaLabel: 'Numerador a', defaultValue: '3', type: 'math' },
        { id: 'sf-b', labelRich: 'Denominador $b$', ariaLabel: 'Denominador b', defaultValue: '4', type: 'math' },
        { id: 'sf-c', labelRich: 'Numerador $c$', ariaLabel: 'Numerador c', defaultValue: '5', type: 'math' },
        { id: 'sf-d', labelRich: 'Denominador $d$', ariaLabel: 'Denominador d', defaultValue: '6', type: 'math' },
        { id: 'sf-op', labelRich: 'Operación', ariaLabel: 'Operación', defaultValue: '+', type: 'op' }
      ],
      previewLatex: (v) => {
        const op = v['sf-op'] || '+';
        const opTex = op === '*' ? '\\cdot' : op === '/' ? '\\div' : op;
        return `\\frac{${safeTex(v['sf-a'], '3')}}{${safeTex(v['sf-b'], '4')}} ${opTex} \\frac{${safeTex(v['sf-c'], '5')}}{${safeTex(v['sf-d'], '6')}}`;
      },
      randomize: () => ({
        'sf-a': String(randInt(1, 7)),
        'sf-b': String(randInt(2, 8)),
        'sf-c': String(randInt(1, 7)),
        'sf-d': String(randInt(2, 8))
      }),
      solve: (v, sub) => {
        const op = v['sf-op'] || '+';
        if (sub === 'cruzado' && (op === '+' || op === '-')) {
          return ns.StepSolver.solveFractionsCross(v['sf-a'], v['sf-b'], op, v['sf-c'], v['sf-d']);
        }
        return ns.StepSolver.solveFractions(v['sf-a'], v['sf-b'], op, v['sf-c'], v['sf-d']);
      }
    },

    {
      id: 'gcd',
      category: 'aritmetica-geometria',
      label: 'MCD y MCM',
      badge: 'Factores + Euclides',
      bannerRich: 'Descomposición en factores primos y Algoritmo de Euclides para $\\text{MCD}(a, b)$ y $\\text{MCM}(a, b)$.',
      topicIds: ['arit-2'],
      subMethods: [],
      layout: 'grid-2',
      fields: [
        { id: 'sg-a', labelRich: 'Primer entero $a$', ariaLabel: 'Primer entero a', defaultValue: '36', type: 'math' },
        { id: 'sg-b', labelRich: 'Segundo entero $b$', ariaLabel: 'Segundo entero b', defaultValue: '48', type: 'math' }
      ],
      previewLatex: (v) => `\\text{MCD}(${safeTex(v['sg-a'], '36')},\\; ${safeTex(v['sg-b'], '48')}) \\quad \\text{y} \\quad \\text{MCM}(${safeTex(v['sg-a'], '36')},\\; ${safeTex(v['sg-b'], '48')})`,
      randomize: () => {
        const base = randInt(4, 12);
        return { 'sg-a': String(base * randInt(2, 5)), 'sg-b': String(base * randInt(3, 7)) };
      },
      solve: (v) => ns.StepSolver.solveGcdLcm(v['sg-a'], v['sg-b'])
    },

    {
      id: 'triangle',
      category: 'aritmetica-geometria',
      label: 'Pitágoras y Trigonometría',
      badge: 'Triángulo Rectángulo',
      bannerRich: 'Teorema de Pitágoras y razones trigonométricas: $$c = \\sqrt{a^2 + b^2}, \\quad \\tan(\\alpha) = \\frac{a}{b}$$',
      topicIds: ['geo-1', 'trig-1'],
      subMethods: [],
      layout: 'grid-2',
      fields: [
        { id: 'st-a', labelRich: 'Cateto opuesto $a$', ariaLabel: 'Cateto opuesto a', defaultValue: '6', type: 'math' },
        { id: 'st-b', labelRich: 'Cateto adyacente $b$', ariaLabel: 'Cateto adyacente b', defaultValue: '8', type: 'math' }
      ],
      previewLatex: (v) => `a = ${safeTex(v['st-a'], '6')}, \\quad b = ${safeTex(v['st-b'], '8')}, \\quad c = \\sqrt{${safeTex(v['st-a'], '6')}^2 + ${safeTex(v['st-b'], '8')}^2}`,
      randomize: () => {
        const pair = pickRandom([[3, 4], [5, 12], [6, 8], [8, 15], [9, 12]]);
        return { 'st-a': String(pair[0]), 'st-b': String(pair[1]) };
      },
      solve: (v) => ns.StepSolver.solveRightTriangle(v['st-a'], v['st-b'])
    }
  ];

  // Alias prácticos para enlaces desde los temas (ej. diff-logarithmic -> symbolic-diff con subMethod 'logaritmica')
  const ALIASES = {
    'diff-logarithmic': { id: 'symbolic-diff', subMethod: 'logaritmica' },
    'poly-ruffini': { id: 'poly-factor', subMethod: 'ruffini' },
    'calculus-full': { id: 'calculus', subMethod: '' }
  };

  function resolveRef(idOrRef) {
    if (!idOrRef) return { entry: ENTRIES[0], subMethod: '' };
    if (typeof idOrRef === 'object' && idOrRef.solverId) {
      const base = resolveRef(idOrRef.solverId);
      return {
        entry: base.entry,
        subMethod: idOrRef.subMethod || base.subMethod || ''
      };
    }
    const key = String(idOrRef);
    if (ALIASES[key]) {
      const a = ALIASES[key];
      return {
        entry: ENTRIES.find((e) => e.id === a.id) || ENTRIES[0],
        subMethod: a.subMethod || ''
      };
    }
    const found = ENTRIES.find((e) => e.id === key);
    return {
      entry: found || ENTRIES[0],
      subMethod: found && found.subMethods && found.subMethods[0] ? found.subMethods[0].id : ''
    };
  }

  function list() {
    return ENTRIES.slice();
  }

  function listByCategory() {
    return CATEGORIES.map((cat) => ({
      ...cat,
      items: ENTRIES.filter((e) => e.category === cat.id)
    }));
  }

  function get(id) {
    return resolveRef(id).entry;
  }

  function getForTopic(topicId) {
    return ENTRIES.filter((e) => Array.isArray(e.topicIds) && e.topicIds.includes(topicId));
  }

  function solve(id, values = {}, subMethod = '') {
    const resolved = resolveRef(id);
    const activeSub = subMethod || resolved.subMethod || (resolved.entry.subMethods[0]?.id || '');
    return resolved.entry.solve(values, activeSub);
  }

  ns.MethodRegistry = {
    CATEGORIES,
    list,
    listByCategory,
    get,
    resolveRef,
    getForTopic,
    solve
  };
})(window.MatInteractiva);
