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
    { id: 'calculo', label: '∂ Cálculo y Límites' },
    { id: 'algebra', label: 'x² Álgebra y Funciones' },
    { id: 'geometria-trig', label: '📐 Geometría y Trigonometría' },
    { id: 'aritmetica-estadistica', label: '÷ Aritmética y Estadística' },
    { id: 'algebra-lineal', label: '⊞ Álgebra Lineal' }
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
      category: 'aritmetica-estadistica',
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
      category: 'aritmetica-estadistica',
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
      category: 'geometria-trig',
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
    },

    /* ======================== 9 NUEVOS TEMAS GUIADOS ======================== */
    {
      id: 'limits-step',
      category: 'calculo',
      label: 'Límites Paso a Paso',
      badge: '3 Métodos',
      bannerRich: 'Resuelve límites $0/0$ por factorización, límites al infinito $\\infty/\\infty$ o evaluación lateral.',
      topicIds: ['lim-1', 'lim-2', 'lim-3', 'lim-4'],
      subMethods: [
        { id: 'indeterminado-00', label: 'Indeterminado 0/0', hint: 'Factoriza $(x - r)$ y cancela la discontinuidad evitable.' },
        { id: 'infinito', label: 'Al infinito (∞/∞)', hint: 'Compara grados y divide entre la mayor potencia de $x$.' },
        { id: 'directo', label: 'Análisis lateral f(x)', hint: 'Evalúa límites laterales $x_0^-$ y $x_0^+$ para cualquier función.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'lm-a', labelRich: 'Coef. $a$ ($x^2$)', ariaLabel: 'Coeficiente a', defaultValue: '1', type: 'math', onlyForSub: 'indeterminado-00' },
        { id: 'lm-b', labelRich: 'Coef. $b$ ($x$)', ariaLabel: 'Coeficiente b', defaultValue: '-5', type: 'math', onlyForSub: 'indeterminado-00' },
        { id: 'lm-c', labelRich: 'Término $c$', ariaLabel: 'Término c', defaultValue: '6', type: 'math', onlyForSub: 'indeterminado-00' },
        { id: 'lm-r', labelRich: 'Punto límite $r$', ariaLabel: 'Punto r', defaultValue: '2', type: 'math', onlyForSub: 'indeterminado-00' },
        { id: 'lm-a2', labelRich: 'Num. $a_2 x^2$', ariaLabel: 'Coeficiente a2', defaultValue: '3', type: 'math', onlyForSub: 'infinito' },
        { id: 'lm-a1', labelRich: 'Num. $a_1 x$', ariaLabel: 'Coeficiente a1', defaultValue: '-2', type: 'math', onlyForSub: 'infinito' },
        { id: 'lm-a0', labelRich: 'Num. $a_0$', ariaLabel: 'Coeficiente a0', defaultValue: '1', type: 'math', onlyForSub: 'infinito' },
        { id: 'lm-b2', labelRich: 'Den. $b_2 x^2$', ariaLabel: 'Coeficiente b2', defaultValue: '6', type: 'math', onlyForSub: 'infinito' },
        { id: 'lm-b1', labelRich: 'Den. $b_1 x$', ariaLabel: 'Coeficiente b1', defaultValue: '5', type: 'math', onlyForSub: 'infinito' },
        { id: 'lm-b0', labelRich: 'Den. $b_0$', ariaLabel: 'Coeficiente b0', defaultValue: '-4', type: 'math', onlyForSub: 'infinito' },
        { id: 'lm-fn', labelRich: 'Función $f(x)$', ariaLabel: 'Función f(x)', defaultValue: '(x^2 - 1)/(x - 1)', type: 'expr', keyboard: true, onlyForSub: 'directo' },
        { id: 'lm-x0', labelRich: 'Punto $x_0$', ariaLabel: 'Punto x0', defaultValue: '1', type: 'math', onlyForSub: 'directo' }
      ],
      previewLatex: (v, sub) => {
        if (sub === 'infinito') {
          return `\\lim_{x \\to \\infty} \\frac{${safeTex(v['lm-a2'], '3')}x^2 ${opTerm(v['lm-a1'] ?? '-2', 'x')} ${opTerm(v['lm-a0'] ?? '1')}}{${safeTex(v['lm-b2'], '6')}x^2 ${opTerm(v['lm-b1'] ?? '5', 'x')} ${opTerm(v['lm-b0'] ?? '-4')}}`;
        }
        if (sub === 'directo') {
          return `\\lim_{x \\to ${safeTex(v['lm-x0'], '1')}} \\left(${safeTex(v['lm-fn'], '\\frac{x^2-1}{x-1}')}\\right)`;
        }
        return `\\lim_{x \\to ${safeTex(v['lm-r'], '2')}} \\frac{${safeTex(v['lm-a'], '1')}x^2 ${opTerm(v['lm-b'] ?? '-5', 'x')} ${opTerm(v['lm-c'] ?? '6')}}{x - (${safeTex(v['lm-r'], '2')})}`;
      },
      randomize: (sub) => {
        if (sub === 'infinito') {
          return { 'lm-a2': String(randInt(1, 5)), 'lm-a1': String(randInt(-4, 4)), 'lm-a0': '1', 'lm-b2': String(randInt(2, 6)), 'lm-b1': '3', 'lm-b0': '-2' };
        }
        if (sub === 'directo') {
          return pickRandom([{ 'lm-fn': '(x^2 - 4)/(x - 2)', 'lm-x0': '2' }, { 'lm-fn': 'sin(x)/x', 'lm-x0': '0' }]);
        }
        const r = randInt(1, 5);
        const k = randInt(-4, 4);
        return { 'lm-a': '1', 'lm-b': String(k - r), 'lm-c': String(-r * k), 'lm-r': String(r) };
      },
      solve: (v, sub) => ns.StepSolver.solveLimitStep(sub || 'indeterminado-00', v)
    },

    {
      id: 'integrals-step',
      category: 'calculo',
      label: 'Integrales y Área',
      badge: '3 Métodos',
      bannerRich: 'Calcula primitivas polinomiales $\\int f(x)\\,dx$, integrales definidas por Barrow y **área entre curvas**.',
      topicIds: ['int-1', 'int-2', 'int-3', 'calc-1'],
      subMethods: [
        { id: 'polinomio-indef', label: 'Indefinida polinomial', hint: 'Aplica linealidad y regla de la potencia $+ C$.' },
        { id: 'definida-barrow', label: 'Definida (Barrow)', hint: 'Evalúa $F(\\beta) - F(\\alpha)$ paso a paso.' },
        { id: 'area-curvas', label: 'Área entre curvas', hint: 'Integra $\\left|f(x) - g(x)\\right|$ en $[\\alpha, \\beta]$.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'in-a', labelRich: 'Coef. $a$', ariaLabel: 'Coeficiente a', defaultValue: '4', type: 'math' },
        { id: 'in-b', labelRich: 'Coef. $b$', ariaLabel: 'Coeficiente b', defaultValue: '-3', type: 'math' },
        { id: 'in-c', labelRich: 'Coef. $c$', ariaLabel: 'Coeficiente c', defaultValue: '2', type: 'math' },
        { id: 'in-d', labelRich: 'Const. $d$', ariaLabel: 'Constante d', defaultValue: '-5', type: 'math', onlyForSub: 'polinomio-indef' },
        { id: 'in-a2', labelRich: '$g(x)$: $a_2$', ariaLabel: 'Coeficiente a2', defaultValue: '1', type: 'math', onlyForSub: 'area-curvas' },
        { id: 'in-b2', labelRich: '$g(x)$: $b_2$', ariaLabel: 'Coeficiente b2', defaultValue: '0', type: 'math', onlyForSub: 'area-curvas' },
        { id: 'in-c2', labelRich: '$g(x)$: $c_2$', ariaLabel: 'Coeficiente c2', defaultValue: '0', type: 'math', onlyForSub: 'area-curvas' },
        { id: 'in-lo', labelRich: 'Límite inf. $\\alpha$', ariaLabel: 'Límite inferior', defaultValue: '0', type: 'math', hideForSub: 'polinomio-indef' },
        { id: 'in-hi', labelRich: 'Límite sup. $\\beta$', ariaLabel: 'Límite superior', defaultValue: '3', type: 'math', hideForSub: 'polinomio-indef' }
      ],
      previewLatex: (v, sub) => {
        if (sub === 'definida-barrow') {
          return `\\int_{${safeTex(v['in-lo'], '0')}}^{${safeTex(v['in-hi'], '3')}} \\left(${safeTex(v['in-a'], '4')}x^2 ${opTerm(v['in-b'] ?? '-3', 'x')} ${opTerm(v['in-c'] ?? '2')}\\right)\\,dx`;
        }
        if (sub === 'area-curvas') {
          return `\\int_{${safeTex(v['in-lo'], '0')}}^{${safeTex(v['in-hi'], '3')}} \\left|(${safeTex(v['in-a'], '4')}x^2 ${opTerm(v['in-b'] ?? '-3', 'x')} ${opTerm(v['in-c'] ?? '2')}) - (${safeTex(v['in-a2'], '1')}x^2 ${opTerm(v['in-b2'] ?? '0', 'x')} ${opTerm(v['in-c2'] ?? '0')})\\right|\\,dx`;
        }
        return `\\int \\left(${safeTex(v['in-a'], '4')}x^3 ${opTerm(v['in-b'] ?? '-3', 'x^2')} ${opTerm(v['in-c'] ?? '2', 'x')} ${opTerm(v['in-d'] ?? '-5')}\\right)\\,dx`;
      },
      randomize: (sub) => {
        if (sub === 'area-curvas') {
          return { 'in-a': '0', 'in-b': String(randInt(3, 5)), 'in-c': '0', 'in-a2': '1', 'in-b2': '0', 'in-c2': '0', 'in-lo': '0', 'in-hi': String(randInt(2, 4)) };
        }
        return { 'in-a': String(randInt(1, 5)), 'in-b': String(randInt(-4, 4)), 'in-c': String(randInt(-3, 5)), 'in-d': String(randInt(-5, 5)), 'in-lo': '0', 'in-hi': String(randInt(2, 4)) };
      },
      solve: (v, sub) => ns.StepSolver.solveIntegralStep(sub || 'polinomio-indef', v)
    },

    {
      id: 'inequalities',
      category: 'algebra',
      label: 'Inecuaciones e Intervalos',
      badge: '3 Métodos',
      bannerRich: 'Resuelve inecuaciones lineales, con **valor absoluto** y cuadráticas con tabla de signos e intervalos.',
      topicIds: ['alg-3', 'not-1'],
      subMethods: [
        { id: 'lineal', label: 'Lineal (ax + b ⋚ cx + d)', hint: 'Recuerda invertir el signo al dividir entre un negativo.' },
        { id: 'valor-absoluto', label: 'Valor absoluto |ax + b| ⋚ c', hint: 'Desdobla en intersección o unión de intervalos.' },
        { id: 'cuadratica', label: 'Cuadrática (ax² + bx + c ⋚ 0)', hint: 'Halla raíces críticas y analiza signos por intervalo.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'iq-a', labelRich: 'Coef. $a$', ariaLabel: 'Coeficiente a', defaultValue: '2', type: 'math' },
        { id: 'iq-b', labelRich: 'Coef. $b$', ariaLabel: 'Coeficiente b', defaultValue: '-5', type: 'math' },
        { id: 'iq-c', labelRich: 'Valor / Coef. $c$', ariaLabel: 'Coeficiente c', defaultValue: '5', type: 'math' },
        { id: 'iq-d', labelRich: 'Const. $d$', ariaLabel: 'Constante d', defaultValue: '4', type: 'math', onlyForSub: 'lineal' },
        { id: 'iq-op', labelRich: 'Signo', ariaLabel: 'Operador de desigualdad', defaultValue: '<=', type: 'select', options: [{ value: '<=', label: '≤ (menor o igual)' }, { value: '<', label: '< (menor que)' }, { value: '>=', label: '≥ (mayor o igual)' }, { value: '>', label: '> (mayor que)' }] }
      ],
      previewLatex: (v, sub) => {
        const opMap = { '<': '<', '<=': '\\le', '>': '>', '>=': '\\ge' };
        const opT = opMap[v['iq-op'] || '<='] || '\\le';
        if (sub === 'valor-absoluto') return `\\left|${safeTex(v['iq-a'], '2')}x ${opTerm(v['iq-b'] ?? '-5')}\\right| ${opT} ${safeTex(v['iq-c'], '5')}`;
        if (sub === 'cuadratica') return `${safeTex(v['iq-a'], '1')}x^2 ${opTerm(v['iq-b'] ?? '-5', 'x')} ${opTerm(v['iq-c'] ?? '6')} ${opT} 0`;
        return `${safeTex(v['iq-a'], '2')}x ${opTerm(v['iq-b'] ?? '-5')} ${opT} ${safeTex(v['iq-c'], '5')}x ${opTerm(v['iq-d'] ?? '4')}`;
      },
      randomize: (sub) => {
        if (sub === 'cuadratica') {
          const r1 = randInt(-3, 2);
          const r2 = randInt(3, 6);
          return { 'iq-a': '1', 'iq-b': String(-(r1 + r2)), 'iq-c': String(r1 * r2), 'iq-op': pickRandom(['<=', '>=', '<', '>']) };
        }
        return { 'iq-a': String(randInt(1, 4)), 'iq-b': String(randInt(-6, 6)), 'iq-c': String(randInt(2, 8)), 'iq-d': String(randInt(-4, 8)), 'iq-op': pickRandom(['<=', '>=', '<', '>']) };
      },
      solve: (v, sub) => ns.StepSolver.solveInequality(sub || 'lineal', v)
    },

    {
      id: 'exp-log',
      category: 'algebra',
      label: 'Exponenciales y Logaritmos',
      badge: '2 Métodos',
      bannerRich: 'Despeja ecuaciones exponenciales $a\\cdot b^{kx} = c$ y logarítmicas $\\log_b(mx+n) = k$ con verificación de dominio.',
      topicIds: ['alg-4', 'func-3'],
      subMethods: [
        { id: 'exponencial', label: 'Exponencial (a·b^(kx) = c)', hint: 'Aísla la potencia y aplica $\\ln$ en ambos miembros.' },
        { id: 'logaritmica', label: 'Logarítmica (log_b(mx+n) = k)', hint: 'Convierte a $mx + n = b^k$ y verifica argumento $> 0$.' }
      ],
      layout: 'grid-2',
      fields: [
        { id: 'el-a', labelRich: 'Factor $a$', ariaLabel: 'Factor a', defaultValue: '2', type: 'math', onlyForSub: 'exponencial' },
        { id: 'el-b', labelRich: 'Base $b$', ariaLabel: 'Base b', defaultValue: '3', type: 'math' },
        { id: 'el-k', labelRich: 'Const. $k$', ariaLabel: 'Constante k', defaultValue: '1', type: 'math' },
        { id: 'el-c', labelRich: 'Resultado $c$', ariaLabel: 'Resultado c', defaultValue: '54', type: 'math', onlyForSub: 'exponencial' },
        { id: 'el-m', labelRich: 'Coef. $m$', ariaLabel: 'Coeficiente m', defaultValue: '3', type: 'math', onlyForSub: 'logaritmica' },
        { id: 'el-n', labelRich: 'Const. $n$', ariaLabel: 'Constante n', defaultValue: '-1', type: 'math', onlyForSub: 'logaritmica' }
      ],
      previewLatex: (v, sub) => {
        if (sub === 'logaritmica') {
          return `\\log_{${safeTex(v['el-b'], '2')}}\\left(${safeTex(v['el-m'], '3')}x ${opTerm(v['el-n'] ?? '-1')}\\right) = ${safeTex(v['el-k'], '4')}`;
        }
        return `${safeTex(v['el-a'], '2')}\\cdot ${safeTex(v['el-b'], '3')}^{${safeTex(v['el-k'], '1')}x} = ${safeTex(v['el-c'], '54')}`;
      },
      randomize: (sub) => {
        if (sub === 'logaritmica') {
          return pickRandom([{ 'el-b': '2', 'el-m': '3', 'el-n': '-1', 'el-k': '4' }, { 'el-b': '3', 'el-m': '2', 'el-n': '1', 'el-k': '3' }]);
        }
        return pickRandom([{ 'el-a': '2', 'el-b': '3', 'el-k': '1', 'el-c': '54' }, { 'el-a': '5', 'el-b': '2', 'el-k': '2', 'el-c': '80' }]);
      },
      solve: (v, sub) => ns.StepSolver.solveExpLog(sub || 'exponencial', v)
    },

    {
      id: 'analytic-geometry',
      category: 'geometria-trig',
      label: 'Geometría Analítica y Cónicas',
      badge: '3 Métodos',
      bannerRich: 'Halla ecuaciones de **recta por 2 puntos**, centro/radio de **circunferencia** y foco/directriz de **parábola**.',
      topicIds: ['geo-2', 'ga-1', 'ga-2', 'ga-3'],
      subMethods: [
        { id: 'recta-2pts', label: 'Recta por 2 puntos', hint: 'Pendiente $m$, ecuación $y = mx + b$, distancia y punto medio.' },
        { id: 'circunferencia', label: 'Circunferencia (completar TCP)', hint: 'Convierte $x^2+y^2+Dx+Ey+F=0$ a $(x-h)^2+(y-k)^2=r^2$.' },
        { id: 'parabola', label: 'Parábola (Vértice, Foco, Directriz)', hint: 'Lee $V(h,k)$, parámetro $p$, foco $F$ y lado recto.' }
      ],
      layout: 'grid-2',
      fields: [
        { id: 'ga-x1', labelRich: '$x_1$', ariaLabel: 'x1', defaultValue: '1', type: 'math', onlyForSub: 'recta-2pts' },
        { id: 'ga-y1', labelRich: '$y_1$', ariaLabel: 'y1', defaultValue: '2', type: 'math', onlyForSub: 'recta-2pts' },
        { id: 'ga-x2', labelRich: '$x_2$', ariaLabel: 'x2', defaultValue: '5', type: 'math', onlyForSub: 'recta-2pts' },
        { id: 'ga-y2', labelRich: '$y_2$', ariaLabel: 'y2', defaultValue: '10', type: 'math', onlyForSub: 'recta-2pts' },
        { id: 'ga-d', labelRich: 'Coef. $D$ ($Dx$)', ariaLabel: 'D', defaultValue: '-6', type: 'math', onlyForSub: 'circunferencia' },
        { id: 'ga-e', labelRich: 'Coef. $E$ ($Ey$)', ariaLabel: 'E', defaultValue: '4', type: 'math', onlyForSub: 'circunferencia' },
        { id: 'ga-f', labelRich: 'Término $F$', ariaLabel: 'F', defaultValue: '-3', type: 'math', onlyForSub: 'circunferencia' },
        { id: 'ga-h', labelRich: 'Vértice $h$', ariaLabel: 'h', defaultValue: '2', type: 'math', onlyForSub: 'parabola' },
        { id: 'ga-k', labelRich: 'Vértice $k$', ariaLabel: 'k', defaultValue: '-1', type: 'math', onlyForSub: 'parabola' },
        { id: 'ga-p', labelRich: 'Parámetro $p$', ariaLabel: 'p', defaultValue: '3', type: 'math', onlyForSub: 'parabola' }
      ],
      previewLatex: (v, sub) => {
        if (sub === 'circunferencia') {
          return `x^2 + y^2 ${opTerm(v['ga-d'] ?? '-6', 'x')} ${opTerm(v['ga-e'] ?? '4', 'y')} ${opTerm(v['ga-f'] ?? '-3')} = 0`;
        }
        if (sub === 'parabola') {
          return `(x - (${safeTex(v['ga-h'], '2')}))^2 = 4(${safeTex(v['ga-p'], '3')})(y - (${safeTex(v['ga-k'], '-1')}))`;
        }
        return `P_1(${safeTex(v['ga-x1'], '1')},\\; ${safeTex(v['ga-y1'], '2')}), \\quad P_2(${safeTex(v['ga-x2'], '5')},\\; ${safeTex(v['ga-y2'], '10')})`;
      },
      randomize: (sub) => {
        if (sub === 'circunferencia') return { 'ga-d': String(-2 * randInt(-3, 4)), 'ga-e': String(-2 * randInt(-3, 4)), 'ga-f': String(randInt(-9, 0)) };
        if (sub === 'parabola') return { 'ga-h': String(randInt(-3, 4)), 'ga-k': String(randInt(-3, 4)), 'ga-p': String(pickRandom([-3, -2, 2, 3, 4])) };
        return { 'ga-x1': String(randInt(-3, 2)), 'ga-y1': String(randInt(-2, 4)), 'ga-x2': String(randInt(3, 7)), 'ga-y2': String(randInt(5, 11)) };
      },
      solve: (v, sub) => ns.StepSolver.solveAnalyticGeometry(sub || 'recta-2pts', v)
    },

    {
      id: 'oblique-triangle',
      category: 'geometria-trig',
      label: 'Ley de Senos y Cosenos',
      badge: '3 Métodos',
      bannerRich: 'Resuelve triángulos oblicuángulos (LAL, LLL, ALA) con **Ley de Cosenos**, **Ley de Senos** y Fórmula de Herón.',
      topicIds: ['trig-3'],
      subMethods: [
        { id: 'ley-cosenos-lal', label: 'Ley de Cosenos (LAL)', hint: 'Dados dos lados $a, b$ y el ángulo comprendido $C$.' },
        { id: 'ley-cosenos-lll', label: 'Ley de Cosenos (LLL + Herón)', hint: 'Dados los tres lados $a, b, c$.' },
        { id: 'ley-senos-ala', label: 'Ley de Senos (ALA)', hint: 'Dados un lado $a$ y dos ángulos $A, B$.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'ot-a', labelRich: 'Lado $a$', ariaLabel: 'Lado a', defaultValue: '6', type: 'math' },
        { id: 'ot-b', labelRich: 'Lado $b$', ariaLabel: 'Lado b', defaultValue: '8', type: 'math', hideForSub: 'ley-senos-ala' },
        { id: 'ot-c', labelRich: 'Lado $c$', ariaLabel: 'Lado c', defaultValue: '9', type: 'math', onlyForSub: 'ley-cosenos-lll' },
        { id: 'ot-angC', labelRich: 'Ángulo $C^\\circ$', ariaLabel: 'Ángulo C', defaultValue: '60', type: 'math', onlyForSub: 'ley-cosenos-lal' },
        { id: 'ot-angA', labelRich: 'Ángulo $A^\\circ$', ariaLabel: 'Ángulo A', defaultValue: '45', type: 'math', onlyForSub: 'ley-senos-ala' },
        { id: 'ot-angB', labelRich: 'Ángulo $B^\\circ$', ariaLabel: 'Ángulo B', defaultValue: '60', type: 'math', onlyForSub: 'ley-senos-ala' }
      ],
      previewLatex: (v, sub) => {
        if (sub === 'ley-cosenos-lll') return `a=${safeTex(v['ot-a'], '6')},\\; b=${safeTex(v['ot-b'], '8')},\\; c=${safeTex(v['ot-c'], '9')}`;
        if (sub === 'ley-senos-ala') return `a=${safeTex(v['ot-a'], '10')},\\; A=${safeTex(v['ot-angA'], '45')}^\\circ,\\; B=${safeTex(v['ot-angB'], '60')}^\\circ`;
        return `a=${safeTex(v['ot-a'], '6')},\\; b=${safeTex(v['ot-b'], '8')},\\; C=${safeTex(v['ot-angC'], '60')}^\\circ`;
      },
      randomize: (sub) => {
        if (sub === 'ley-cosenos-lll') return pickRandom([{ 'ot-a': '7', 'ot-b': '8', 'ot-c': '9' }, { 'ot-a': '5', 'ot-b': '7', 'ot-c': '10' }]);
        if (sub === 'ley-senos-ala') return pickRandom([{ 'ot-a': '10', 'ot-angA': '45', 'ot-angB': '60' }, { 'ot-a': '12', 'ot-angA': '30', 'ot-angB': '75' }]);
        return { 'ot-a': String(randInt(5, 10)), 'ot-b': String(randInt(6, 12)), 'ot-angC': String(pickRandom([30, 45, 60, 120])) };
      },
      solve: (v, sub) => ns.StepSolver.solveObliqueTriangle(sub || 'ley-cosenos-lal', v)
    },

    {
      id: 'sequences',
      category: 'aritmetica-estadistica',
      label: 'Sucesiones y Series',
      badge: 'PA y PG',
      bannerRich: 'Calcula el término general $a_n$ y la suma $S_n$ en **Progresión Aritmética** y **Progresión Geométrica** ($S_\\infty$).',
      topicIds: ['arit-3', 'calc-3'],
      subMethods: [
        { id: 'aritmetica', label: 'Progresión Aritmética (+d)', hint: '$a_n = a_1 + (n-1)d$ y suma de Gauss.' },
        { id: 'geometrica', label: 'Progresión Geométrica (×r)', hint: '$a_n = a_1 r^{n-1}$, $S_n$ y serie infinita si $|r| < 1$.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'sq-a1', labelRich: 'Primer término $a_1$', ariaLabel: 'Primer término a1', defaultValue: '3', type: 'math' },
        { id: 'sq-d', labelRich: 'Diferencia $d$', ariaLabel: 'Diferencia d', defaultValue: '4', type: 'math', onlyForSub: 'aritmetica' },
        { id: 'sq-r', labelRich: 'Razón $r$', ariaLabel: 'Razón r', defaultValue: '2', type: 'math', onlyForSub: 'geometrica' },
        { id: 'sq-n', labelRich: 'Posición $n$', ariaLabel: 'Número de términos n', defaultValue: '10', type: 'math' }
      ],
      previewLatex: (v, sub) => sub === 'geometrica'
        ? `a_1 = ${safeTex(v['sq-a1'], '3')}, \\quad r = ${safeTex(v['sq-r'], '2')}, \\quad n = ${safeTex(v['sq-n'], '10')}`
        : `a_1 = ${safeTex(v['sq-a1'], '3')}, \\quad d = ${safeTex(v['sq-d'], '4')}, \\quad n = ${safeTex(v['sq-n'], '10')}`,
      randomize: (sub) => sub === 'geometrica'
        ? { 'sq-a1': String(randInt(2, 6)), 'sq-r': String(pickRandom([2, 3, 0.5])), 'sq-n': String(randInt(5, 9)) }
        : { 'sq-a1': String(randInt(1, 8)), 'sq-d': String(randInt(2, 7)), 'sq-n': String(randInt(8, 15)) },
      solve: (v, sub) => ns.StepSolver.solveSequence(sub || 'aritmetica', v)
    },

    {
      id: 'stats-prob',
      category: 'aritmetica-estadistica',
      label: 'Estadística y Normal Z',
      badge: '3 Métodos',
      bannerRich: 'Estandariza puntajes **Normal $Z$**, calcula probabilidades **Binomiales $B(n,p)$** y medidas **Descriptivas**.',
      topicIds: ['prob-1', 'prob-2', 'prob-3'],
      subMethods: [
        { id: 'normal-z', label: 'Distribución Normal (Z)', hint: 'Calcula $Z = (X-\\mu)/\\sigma$ y probabilidad acumulada $\\Phi(Z)$.' },
        { id: 'binomial', label: 'Distribución Binomial B(n, p)', hint: 'Calcula $P(X=k)$, esperanza $\\mu=np$ y $\\sigma$.' },
        { id: 'descriptiva', label: 'Media, Mediana y Varianza', hint: 'Analiza 5 datos con desviación muestral $s$ y $\\sigma^2$.' }
      ],
      layout: 'grid-3',
      fields: [
        { id: 'sp-x', labelRich: 'Dato $X$', ariaLabel: 'Valor X', defaultValue: '85', type: 'math', onlyForSub: 'normal-z' },
        { id: 'sp-mu', labelRich: 'Media $\\mu$', ariaLabel: 'Media mu', defaultValue: '70', type: 'math', onlyForSub: 'normal-z' },
        { id: 'sp-sigma', labelRich: 'Desviación $\\sigma$', ariaLabel: 'Desviación sigma', defaultValue: '10', type: 'math', onlyForSub: 'normal-z' },
        { id: 'sp-n', labelRich: 'Ensayos $n$', ariaLabel: 'Ensayos n', defaultValue: '8', type: 'math', onlyForSub: 'binomial' },
        { id: 'sp-k', labelRich: 'Éxitos $k$', ariaLabel: 'Éxitos k', defaultValue: '3', type: 'math', onlyForSub: 'binomial' },
        { id: 'sp-p', labelRich: 'Probabilidad $p$', ariaLabel: 'Probabilidad p', defaultValue: '0.5', type: 'math', onlyForSub: 'binomial' },
        { id: 'sp-d1', labelRich: '$x_1$', ariaLabel: 'Dato 1', defaultValue: '4', type: 'math', onlyForSub: 'descriptiva' },
        { id: 'sp-d2', labelRich: '$x_2$', ariaLabel: 'Dato 2', defaultValue: '8', type: 'math', onlyForSub: 'descriptiva' },
        { id: 'sp-d3', labelRich: '$x_3$', ariaLabel: 'Dato 3', defaultValue: '6', type: 'math', onlyForSub: 'descriptiva' },
        { id: 'sp-d4', labelRich: '$x_4$', ariaLabel: 'Dato 4', defaultValue: '10', type: 'math', onlyForSub: 'descriptiva' },
        { id: 'sp-d5', labelRich: '$x_5$', ariaLabel: 'Dato 5', defaultValue: '12', type: 'math', onlyForSub: 'descriptiva' }
      ],
      previewLatex: (v, sub) => {
        if (sub === 'binomial') return `X \\sim B(${safeTex(v['sp-n'], '8')},\\; ${safeTex(v['sp-p'], '0.5')}), \\quad P(X=${safeTex(v['sp-k'], '3')})`;
        if (sub === 'descriptiva') return `\\{${safeTex(v['sp-d1'], '4')},\\; ${safeTex(v['sp-d2'], '8')},\\; ${safeTex(v['sp-d3'], '6')},\\; ${safeTex(v['sp-d4'], '10')},\\; ${safeTex(v['sp-d5'], '12')}\\}`;
        return `Z = \\frac{${safeTex(v['sp-x'], '85')} - ${safeTex(v['sp-mu'], '70')}}{${safeTex(v['sp-sigma'], '10')}}`;
      },
      randomize: (sub) => {
        if (sub === 'binomial') return { 'sp-n': String(randInt(6, 12)), 'sp-k': String(randInt(2, 5)), 'sp-p': pickRandom(['0.3', '0.5', '0.6']) };
        if (sub === 'descriptiva') return { 'sp-d1': String(randInt(2, 8)), 'sp-d2': String(randInt(5, 12)), 'sp-d3': String(randInt(4, 15)), 'sp-d4': String(randInt(8, 18)), 'sp-d5': String(randInt(10, 22)) };
        return { 'sp-x': String(randInt(60, 95)), 'sp-mu': '70', 'sp-sigma': String(pickRandom([8, 10, 12])) };
      },
      solve: (v, sub) => ns.StepSolver.solveStatsProb(sub || 'normal-z', v)
    },

    {
      id: 'matrix-2x2',
      category: 'algebra-lineal',
      label: 'Matrices 2×2: Inversa y Eigenvalores',
      badge: '2 Métodos',
      bannerRich: 'Calcula $\\det(A)$, adjunta, inversa $A^{-1}$ y **valores propios $\\lambda_1, \\lambda_2$** de matrices $2\\times 2$.',
      topicIds: ['lin-2', 'lin-3'],
      subMethods: [
        { id: 'inv-det-2x2', label: 'Determinante e Inversa A⁻¹', hint: 'Verifica $\\det(A) \\neq 0$ y construye $\\frac{1}{\\det A}\\operatorname{adj}(A)$.' },
        { id: 'eigen-2x2', label: 'Valores propios (Eigenvalores)', hint: 'Resuelve $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.' }
      ],
      layout: 'grid-2',
      fields: [
        { id: 'mx-a', labelRich: 'Entrada $a_{11}$', ariaLabel: 'Entrada a11', defaultValue: '4', type: 'math' },
        { id: 'mx-b', labelRich: 'Entrada $a_{12}$', ariaLabel: 'Entrada a12', defaultValue: '1', type: 'math' },
        { id: 'mx-c', labelRich: 'Entrada $a_{21}$', ariaLabel: 'Entrada a21', defaultValue: '2', type: 'math' },
        { id: 'mx-d', labelRich: 'Entrada $a_{22}$', ariaLabel: 'Entrada a22', defaultValue: '3', type: 'math' }
      ],
      previewLatex: (v) => `A = \\begin{pmatrix} ${safeTex(v['mx-a'], '4')} & ${safeTex(v['mx-b'], '1')} \\\\ ${safeTex(v['mx-c'], '2')} & ${safeTex(v['mx-d'], '3')} \\end{pmatrix}`,
      randomize: () => ({
        'mx-a': String(randInt(1, 6)),
        'mx-b': String(randInt(-3, 4)),
        'mx-c': String(randInt(-2, 4)),
        'mx-d': String(randInt(2, 7))
      }),
      solve: (v, sub) => ns.StepSolver.solveMatrix2x2(sub || 'inv-det-2x2', v)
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
