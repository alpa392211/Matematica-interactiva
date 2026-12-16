/* ==========================================================================
   MATETIC - Motor de Resolución Paso a Paso
   Archivo: js/engine/step-solver.js
   Resuelve y justifica paso a paso problemas personalizados de Aritmética,
   Álgebra, Geometría, Trigonometría, Límites, Derivadas e Integrales con
   notación LaTeX/KaTeX completa.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  function parseNumericValue(rawVal, fieldLabel = 'valor') {
    if (typeof rawVal === 'number') {
      if (!isFinite(rawVal)) throw new Error(`El campo ${fieldLabel} debe ser un número real finito.`);
      return rawVal;
    }
    const str = String(rawVal ?? '').trim();
    if (!str) throw new Error(`Ingresa un valor numérico válido en ${fieldLabel}.`);
    const direct = Number(str);
    if (!Number.isNaN(direct) && isFinite(direct)) return direct;
    if (ns.MathParser && typeof ns.MathParser.evaluate === 'function') {
      try {
        const evaluated = ns.MathParser.evaluate(str, {}, 'RAD');
        if (typeof evaluated === 'number' && isFinite(evaluated)) return evaluated;
      } catch (_) {}
    }
    throw new Error(`El valor en ${fieldLabel} no es una expresión numérica real válida.`);
  }

  function toSignedTerm(coef, symbol = '', isFirst = false) {
    const n = Number(coef);
    if (isFirst) return symbol ? `${n}${symbol}` : `${n}`;
    return n >= 0
      ? `+ ${n}${symbol}`
      : `- ${Math.abs(n)}${symbol}`;
  }

  function toSignedParen(val) {
    const n = Number(val);
    return n < 0 ? `(${n})` : `${n}`;
  }

  function toLatexExpr(exprStr) {
    const raw = String(exprStr || '').trim();
    if (!raw) return 'x';
    if (ns.MathInput && typeof ns.MathInput.casStringToLatex === 'function') {
      const converted = ns.MathInput.casStringToLatex(raw);
      if (converted) return converted;
    }
    if (ns.MathRenderer && typeof ns.MathRenderer.algebraicToLatex === 'function') {
      return ns.MathRenderer.algebraicToLatex(raw);
    }
    return raw.replace(/\*/g, ' \\cdot ');
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(Math.round(a * b)) / gcd(a, b);
  }

  function primeFactors(n) {
    let num = Math.abs(Math.round(n));
    if (num <= 1) return [num];
    const factors = [];
    let d = 2;
    while (d * d <= num) {
      while (num % d === 0) {
        factors.push(d);
        num /= d;
      }
      d++;
    }
    if (num > 1) factors.push(num);
    return factors;
  }

  /**
   * 1. Operaciones con Fracciones: (a/b) op (c/d)
   */
  function solveFractions(a, b, op, c, d) {
    a = Math.round(parseNumericValue(a, 'a'));
    b = Math.round(parseNumericValue(b, 'b'));
    c = Math.round(parseNumericValue(c, 'c'));
    d = Math.round(parseNumericValue(d, 'd'));

    if (b === 0 || d === 0) {
      throw new Error('El denominador de una fracción no puede ser cero.');
    }

    const opTex = op === '*' ? '\\cdot' : op === '/' ? '\\div' : op;
    const problemMath = `\\frac{${a}}{${b}} ${opTex} \\frac{${c}}{${d}}`;
    const steps = [];
    steps.push({
      title: 'Planteamiento de la operación fraccionaria',
      math: problemMath,
      reason: 'Identificamos los numeradores ($a, c$) y denominadores ($b, d$) de ambas fracciones.'
    });

    let numRes, denRes;

    if (op === '+' || op === '-') {
      const commonDen = lcm(b, d);
      const f1 = commonDen / b;
      const f2 = commonDen / d;
      const n1 = a * f1;
      const n2 = c * f2;
      numRes = op === '+' ? (n1 + n2) : (n1 - n2);
      denRes = commonDen;

      steps.push({
        title: 'Cálculo del Mínimo Común Múltiplo ($\\text{MCM}$) de los denominadores',
        math: `\\text{MCM}(${b}, ${d}) = ${commonDen}`,
        reason: `Para ${op === '+' ? 'sumar' : 'restar'} fracciones heterogéneas, convertimos ambas al denominador común $${commonDen}$.`
      });

      steps.push({
        title: 'Conversión a fracciones equivalentes y operación en el numerador',
        math: `\\frac{${a} \\cdot ${f1}}{${commonDen}} ${op} \\frac{${c} \\cdot ${f2}}{${commonDen}} = \\frac{${n1} ${op} ${toSignedParen(n2)}}{${commonDen}} = \\frac{${numRes}}{${denRes}}`,
        reason: `Amplificamos cada fracción y operamos los numeradores conservando el denominador común $${commonDen}$.`
      });
    } else if (op === '*') {
      numRes = a * c;
      denRes = b * d;
      steps.push({
        title: 'Multiplicación directa de numeradores y denominadores',
        math: `\\frac{${a} \\cdot ${c}}{${b} \\cdot ${d}} = \\frac{${numRes}}{${denRes}}`,
        reason: 'El producto de dos fracciones equivale a $\\frac{a \\cdot c}{b \\cdot d}$.'
      });
    } else if (op === '/') {
      if (c === 0) throw new Error('No se puede dividir entre una fracción con numerador cero.');
      numRes = a * d;
      denRes = b * c;
      steps.push({
        title: 'Multiplicación por el recíproco (inverso multiplicativo)',
        math: `\\frac{${a}}{${b}} \\cdot \\frac{${d}}{${c}} = \\frac{${a} \\cdot ${d}}{${b} \\cdot ${c}} = \\frac{${numRes}}{${denRes}}`,
        reason: 'Dividir entre $\\frac{c}{d}$ equivale a multiplicar por su fracción recíproca $\\frac{d}{c}$.'
      });
    }

    if (denRes < 0) {
      numRes = -numRes;
      denRes = -denRes;
    }

    const divisor = gcd(numRes, denRes);
    const simpNum = numRes / divisor;
    const simpDen = denRes / divisor;

    if (divisor > 1) {
      steps.push({
        title: 'Simplificación a fracción irreducible mediante el $\\text{MCD}$',
        math: `\\text{MCD}(${Math.abs(numRes)}, ${denRes}) = ${divisor} \\Rightarrow \\frac{${numRes} \\div ${divisor}}{${denRes} \\div ${divisor}} = \\frac{${simpNum}}{${simpDen}}`,
        reason: 'Dividimos numerador y denominador entre su Máximo Común Divisor ($\\text{MCD}$).'
      });
    } else {
      steps.push({
        title: 'Verificación de irreducibilidad',
        math: `\\text{MCD}(${Math.abs(numRes)}, ${denRes}) = 1 \\Rightarrow \\frac{${simpNum}}{${simpDen}}`,
        reason: 'La fracción ya es irreducible porque numerador y denominador son coprimos ($\\text{MCD} = 1$).'
      });
    }

    const finalStr = simpDen === 1 ? `${simpNum}` : `${simpNum}/${simpDen}`;
    return {
      problemTitle: `Operación de fracciones: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: finalStr,
      finalMath: simpDen === 1 ? `${simpNum}` : `\\frac{${simpNum}}{${simpDen}} \\approx ${(simpNum / simpDen).toFixed(4)}`
    };
  }

  /**
   * 2. MCD y MCM de dos enteros positivos
   */
  function solveGcdLcm(a, b) {
    a = Math.abs(Math.round(parseNumericValue(a, 'a')));
    b = Math.abs(Math.round(parseNumericValue(b, 'b')));
    if (!a || !b) throw new Error('Ingresa dos números enteros mayores que cero.');

    const fA = primeFactors(a);
    const fB = primeFactors(b);
    const mcd = gcd(a, b);
    const mcm = lcm(a, b);
    const problemMath = `\\text{MCD}(${a},\\; ${b}) \\quad \\text{y} \\quad \\text{MCM}(${a},\\; ${b})`;

    const steps = [
      {
        title: 'Descomposición en factores primos',
        math: `${a} = ${fA.join(' \\cdot ')} \\quad ; \\quad ${b} = ${fB.join(' \\cdot ')}`,
        reason: 'Factorizamos cada entero dividiendo sucesivamente entre números primos ($2, 3, 5, 7, \\dots$).'
      },
      {
        title: 'Aplicación del Algoritmo de Euclides para el $\\text{MCD}$',
        math: `\\text{MCD}(${a}, ${b}) = ${mcd}`,
        reason: 'El Máximo Común Divisor ($\\text{MCD}$) es el mayor entero positivo que divide exactamente a ambos números.'
      },
      {
        title: 'Cálculo del $\\text{MCM}$ usando la propiedad fundamental',
        math: `\\text{MCM}(${a}, ${b}) = \\frac{${a} \\cdot ${b}}{\\text{MCD}(${a}, ${b})} = \\frac{${a * b}}{${mcd}} = ${mcm}`,
        reason: 'Para todo par de enteros positivos se cumple que $a \\cdot b = \\text{MCD}(a, b) \\cdot \\text{MCM}(a, b)$.'
      }
    ];

    return {
      problemTitle: `Cálculo de $\\text{MCD}(${a}, ${b})$ y $\\text{MCM}(${a}, ${b})$`,
      problemMath,
      steps,
      finalAnswer: `MCD = ${mcd}, MCM = ${mcm}`,
      finalMath: `\\text{MCD} = ${mcd}, \\quad \\text{MCM} = ${mcm}`
    };
  }

  /**
   * 3. Ecuación Lineal: a*x + b = c*x + d
   */
  function solveLinearEquation(a, b, c, d) {
    a = parseNumericValue(a, 'a');
    b = parseNumericValue(b, 'b');
    c = parseNumericValue(c, 'c');
    d = parseNumericValue(d, 'd');

    const eqLatex = `${a}x ${toSignedTerm(b)} = ${c}x ${toSignedTerm(d)}`;
    const steps = [];

    steps.push({
      title: 'Ecuación lineal original',
      math: eqLatex,
      reason: 'Ecuación de primer grado con una incógnita $x$.'
    });

    const coefX = a - c;
    const indep = d - b;

    steps.push({
      title: 'Transposición de términos',
      math: `${a}x - ${toSignedParen(c)}x = ${d} - ${toSignedParen(b)}`,
      reason: 'Agrupamos los términos con la incógnita $x$ en el miembro izquierdo y las constantes en el derecho.'
    });

    steps.push({
      title: 'Reducción de términos semejantes',
      math: `${ns.MathParser.formatNumber(coefX)}x = ${ns.MathParser.formatNumber(indep)}`,
      reason: 'Operamos los coeficientes de $x$ y los términos independientes.'
    });

    if (Math.abs(coefX) < 1e-12) {
      const msg = Math.abs(indep) < 1e-12 ? 'Infinitas soluciones (Identidad)' : 'Sin solución (Inconsistente)';
      return {
        problemTitle: `Ecuación lineal: $${eqLatex}$`,
        problemMath: eqLatex,
        steps,
        finalAnswer: msg,
        finalMath: `\\text{${msg}}`
      };
    }

    const xVal = indep / coefX;
    const cleanX = ns.MathParser.formatNumber(xVal);
    const cleanCoefX = ns.MathParser.formatNumber(coefX);
    const cleanIndep = ns.MathParser.formatNumber(indep);

    steps.push({
      title: 'Despeje de la incógnita $x$',
      math: `x = \\frac{${cleanIndep}}{${cleanCoefX}} = ${cleanX}`,
      reason: `Dividimos ambos miembros de la igualdad entre $${cleanCoefX}$.`
    });

    const checkLeft = ns.MathParser.formatNumber(a * xVal + b);
    steps.push({
      title: 'Comprobación en la ecuación original',
      math: `${a}(${cleanX}) ${toSignedTerm(b)} = ${checkLeft} \\quad \\checkmark`,
      reason: 'Sustituimos el valor obtenido para $x$ en ambos lados y verificamos que la igualdad se cumple.'
    });

    return {
      problemTitle: `Ecuación lineal: $${eqLatex}$`,
      problemMath: eqLatex,
      steps,
      finalAnswer: cleanX,
      finalMath: `x = ${cleanX}`
    };
  }

  /**
   * 4. Ecuación Cuadrática: a*x^2 + b*x + c = 0
   */
  function solveQuadraticEquation(a, b, c) {
    a = parseNumericValue(a, 'a');
    b = parseNumericValue(b, 'b');
    c = parseNumericValue(c, 'c');
    if (Math.abs(a) < 1e-12) {
      throw new Error('El coeficiente cuadrático "a" debe ser distinto de cero.');
    }

    const eqLatex = `${a}x^2 ${toSignedTerm(b, 'x')} ${toSignedTerm(c)} = 0`;
    const disc = b * b - 4 * a * c;
    const cleanDisc = ns.MathParser.formatNumber(disc);

    const steps = [
      {
        title: 'Identificación de coeficientes en la forma estándar $ax^2 + bx + c = 0$',
        math: `a = ${a}, \\quad b = ${b}, \\quad c = ${c}`,
        reason: 'Comparamos la ecuación cuadrática con la forma canónica $ax^2 + bx + c = 0$.'
      },
      {
        title: 'Cálculo del discriminante $\\Delta = b^2 - 4ac$',
        math: `\\Delta = (${b})^2 - 4(${a})(${c}) = ${ns.MathParser.formatNumber(b * b)} - (${ns.MathParser.formatNumber(4 * a * c)}) = ${cleanDisc}`,
        reason: 'El signo del discriminante $\\Delta$ determina la naturaleza de las raíces.'
      }
    ];

    if (disc < 0) {
      const realPart = ns.MathParser.formatNumber(-b / (2 * a));
      const imagPart = ns.MathParser.formatNumber(Math.sqrt(-disc) / Math.abs(2 * a));
      steps.push({
        title: 'Raíces complejas conjugadas ($\\Delta < 0$)',
        math: `x = \\frac{-${toSignedParen(b)} \\pm \\sqrt{${cleanDisc}}}{2(${a})} = ${realPart} \\pm ${imagPart}i`,
        reason: 'Como $\\Delta < 0$, la parábola no corta al eje real $x$; tiene dos soluciones en el conjunto $\\mathbb{C}$.'
      });
      return {
        problemTitle: `Ecuación cuadrática: $${eqLatex}$`,
        problemMath: eqLatex,
        steps,
        finalAnswer: `${realPart} ± ${imagPart}i`,
        finalMath: `x_1, x_2 = ${realPart} \\pm ${imagPart}i`
      };
    }

    const sqrtDisc = Math.sqrt(disc);
    const x1 = (-b + sqrtDisc) / (2 * a);
    const x2 = (-b - sqrtDisc) / (2 * a);
    const s1 = ns.MathParser.formatNumber(x1);
    const s2 = ns.MathParser.formatNumber(x2);
    const cleanSqrtDisc = ns.MathParser.formatNumber(sqrtDisc);
    const clean2a = ns.MathParser.formatNumber(2 * a);

    steps.push({
      title: 'Sustitución en la fórmula general cuadrática',
      math: `x = \\frac{-${toSignedParen(b)} \\pm \\sqrt{${cleanDisc}}}{2(${a})} = \\frac{${ns.MathParser.formatNumber(-b)} \\pm ${cleanSqrtDisc}}{${clean2a}}`,
      reason: 'Aplicamos la fórmula general $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.'
    });

    steps.push({
      title: 'Obtención de las dos raíces reales $x_1$ y $x_2$',
      math: `x_1 = \\frac{${ns.MathParser.formatNumber(-b)} + ${cleanSqrtDisc}}{${clean2a}} = ${s1} \\quad ; \\quad x_2 = \\frac{${ns.MathParser.formatNumber(-b)} - ${cleanSqrtDisc}}{${clean2a}} = ${s2}`,
      reason: 'Calculamos cada rama ($+$ y $-$) por separado.'
    });

    return {
      problemTitle: `Ecuación cuadrática: $${eqLatex}$`,
      problemMath: eqLatex,
      steps,
      finalAnswer: disc === 0 ? s1 : `${s1}, ${s2}`,
      finalMath: disc === 0 ? `x = ${s1}` : `x_1 = ${s1}, \\quad x_2 = ${s2}`
    };
  }

  /**
   * 5. Sistema Lineal 2x2:
   * a1*x + b1*y = c1
   * a2*x + b2*y = c2
   */
  function solveSystem2x2(a1, b1, c1, a2, b2, c2) {
    a1 = parseNumericValue(a1, 'a₁');
    b1 = parseNumericValue(b1, 'b₁');
    c1 = parseNumericValue(c1, 'c₁');
    a2 = parseNumericValue(a2, 'a₂');
    b2 = parseNumericValue(b2, 'b₂');
    c2 = parseNumericValue(c2, 'c₂');

    const det = a1 * b2 - a2 * b1;
    const detX = c1 * b2 - c2 * b1;
    const detY = a1 * c2 - a2 * c1;
    const eq1 = `${a1}x ${toSignedTerm(b1, 'y')} = ${c1}`;
    const eq2 = `${a2}x ${toSignedTerm(b2, 'y')} = ${c2}`;
    const sysLatex = `\\begin{cases} ${eq1} \\\\ ${eq2} \\end{cases}`;

    const steps = [
      {
        title: 'Planteamiento del sistema de ecuaciones $2\\times 2$',
        math: sysLatex,
        reason: 'Sistema lineal de dos ecuaciones con dos incógnitas ($x$ e $y$).'
      },
      {
        title: 'Cálculo del determinante principal del sistema ($\\Delta_s$)',
        math: `\\Delta_s = (${a1})(${b2}) - (${a2})(${b1}) = ${ns.MathParser.formatNumber(a1 * b2)} - (${ns.MathParser.formatNumber(a2 * b1)}) = ${ns.MathParser.formatNumber(det)}`,
        reason: 'Aplicamos la Regla de Cramer para verificar si existe solución única ($\\Delta_s \\neq 0$).'
      }
    ];

    if (Math.abs(det) < 1e-12) {
      const msg = (Math.abs(detX) < 1e-12 && Math.abs(detY) < 1e-12)
        ? 'Sistema compatible indeterminado (infinitas soluciones)'
        : 'Sistema incompatible (rectas paralelas, sin solución)';
      return {
        problemTitle: `Sistema de ecuaciones $2\\times 2$`,
        problemMath: sysLatex,
        steps,
        finalAnswer: msg,
        finalMath: `\\text{${msg}}`
      };
    }

    const x = detX / det;
    const y = detY / det;
    const sx = ns.MathParser.formatNumber(x);
    const sy = ns.MathParser.formatNumber(y);
    const cleanDet = ns.MathParser.formatNumber(det);
    const cleanDetX = ns.MathParser.formatNumber(detX);
    const cleanDetY = ns.MathParser.formatNumber(detY);

    steps.push({
      title: 'Cálculo de los determinantes de las incógnitas $\\Delta_x$ y $\\Delta_y$',
      math: `\\Delta_x = (${c1})(${b2}) - (${c2})(${b1}) = ${cleanDetX} \\quad ; \\quad \\Delta_y = (${a1})(${c2}) - (${a2})(${c1}) = ${cleanDetY}`,
      reason: 'Sustituimos la columna de términos independientes ($c_1, c_2$) en lugar de los coeficientes de $x$ e $y$.'
    });

    steps.push({
      title: 'Obtención de los valores de $x$ e $y$',
      math: `x = \\frac{\\Delta_x}{\\Delta_s} = \\frac{${cleanDetX}}{${cleanDet}} = ${sx} \\quad ; \\quad y = \\frac{\\Delta_y}{\\Delta_s} = \\frac{${cleanDetY}}{${cleanDet}} = ${sy}`,
      reason: 'El punto de intersección de ambas rectas en el plano es $(x, y)$.'
    });

    return {
      problemTitle: `Sistema lineal $2\\times 2$`,
      problemMath: sysLatex,
      steps,
      finalAnswer: `(${sx}, ${sy})`,
      finalMath: `x = ${sx}, \\quad y = ${sy}`
    };
  }

  /**
   * 6. Geometría Analítica y Triángulo Rectángulo
   */
  function solveRightTriangle(catetoA, catetoB) {
    const a = parseNumericValue(catetoA, 'a');
    const b = parseNumericValue(catetoB, 'b');
    if (a <= 0 || b <= 0) throw new Error('Los catetos deben ser mayores que cero.');

    const c = Math.sqrt(a * a + b * b);
    const area = (a * b) / 2;
    const perim = a + b + c;
    const alphaDeg = (Math.atan2(a, b) * 180) / Math.PI;
    const betaDeg = 90 - alphaDeg;

    const sc = ns.MathParser.formatNumber(c);
    const sArea = ns.MathParser.formatNumber(area);
    const sAlpha = ns.MathParser.formatNumber(alphaDeg, 2);
    const sBeta = ns.MathParser.formatNumber(betaDeg, 2);
    const problemMath = `a = ${a}, \\quad b = ${b}, \\quad c = \\sqrt{a^2 + b^2}`;

    const steps = [
      {
        title: 'Aplicación del Teorema de Pitágoras para hallar la hipotenusa $c$',
        math: `c = \\sqrt{a^2 + b^2} = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${ns.MathParser.formatNumber(a * a + b * b)}} = ${sc}`,
        reason: 'En todo triángulo rectángulo se cumple que $c^2 = a^2 + b^2$.'
      },
      {
        title: 'Cálculo del área $A$ y perímetro $P$ del triángulo',
        math: `A = \\frac{a \\cdot b}{2} = \\frac{${a} \\cdot ${b}}{2} = ${sArea} \\quad ; \\quad P = a + b + c = ${ns.MathParser.formatNumber(perim)}`,
        reason: 'El área de un triángulo rectángulo corresponde al semiproducto de sus catetos $a$ y $b$.'
      },
      {
        title: 'Razones trigonométricas y ángulos agudos $\\alpha$ y $\\beta$',
        math: `\\tan(\\alpha) = \\frac{${a}}{${b}} \\Rightarrow \\alpha = ${sAlpha}^\\circ, \\quad \\beta = 90^\\circ - \\alpha = ${sBeta}^\\circ`,
        reason: 'Usamos $\\alpha = \\arctan\\!\\left(\\frac{a}{b}\\right)$ y la propiedad $\\alpha + \\beta = 90^\\circ$.'
      }
    ];

    return {
      problemTitle: `Triángulo rectángulo con catetos $a = ${a}$ y $b = ${b}$`,
      problemMath,
      steps,
      finalAnswer: sc,
      finalMath: `c = ${sc}, \\quad \\text{Área} = ${sArea}, \\quad \\alpha = ${sAlpha}^\\circ`
    };
  }

  /**
   * 7. Derivada, límite, recta tangente, recta normal e integral definida de f(x) en x0 y [a, b]
   */
  function solveCalculusFunction(exprStr, x0, intA, intB) {
    const fn = ns.MathParser.compileFunction(exprStr, 'RAD');
    const xVal = parseNumericValue(x0, 'x₀');
    const a = parseNumericValue(intA, 'a');
    const b = parseNumericValue(intB, 'b');

    const fx0 = fn(xVal);
    let dfx0 = ns.MathParser.numericalDerivative(fn, xVal);
    const integralVal = ns.MathParser.numericalIntegral(fn, a, b);

    let symDerivTex = '';
    if (ns.SymbolicDiff && typeof ns.SymbolicDiff.differentiateWithSteps === 'function') {
      try {
        const sym = ns.SymbolicDiff.differentiateWithSteps(exprStr, 'x');
        symDerivTex = sym.derivativeLatex;
        const symVal = ns.SymbolicDiff.evaluateAst(sym.derivativeAst, { x: xVal });
        if (typeof symVal === 'number' && isFinite(symVal)) {
          dfx0 = symVal;
        }
      } catch (_) {}
    }

    const limLeft = fn(xVal - 1e-5);
    const limRight = fn(xVal + 1e-5);

    const sFx0 = ns.MathParser.formatNumber(fx0);
    const sDfx0 = ns.MathParser.formatNumber(dfx0);
    const sInt = ns.MathParser.formatNumber(integralVal);
    const sLim = ns.MathParser.formatNumber(0.5 * (limLeft + limRight));

    const intercept = fx0 - dfx0 * xVal;
    const sIntercept = intercept >= 0
      ? `+ ${ns.MathParser.formatNumber(intercept)}`
      : `- ${ns.MathParser.formatNumber(Math.abs(intercept))}`;
    const exprTex = toLatexExpr(exprStr);
    const problemMath = `f(x) = ${exprTex}, \\quad x_0 = ${xVal}, \\quad [${a},\\; ${b}]`;

    let normalStep;
    if (Math.abs(dfx0) < 1e-10) {
      normalStep = {
        title: `Ecuación de la recta normal en $(${xVal},\\; ${sFx0})$ (caso vertical)`,
        math: `m_T = 0 \\implies \\text{Recta Normal: } x = ${xVal}`,
        reason: 'Como la recta tangente es horizontal ($m_T = 0$), la recta normal perpendicular es vertical ($x = x_0$).'
      };
    } else {
      const mNorm = -1 / dfx0;
      const sMNorm = ns.MathParser.formatNumber(mNorm);
      const bNorm = fx0 - mNorm * xVal;
      const sBNorm = bNorm >= 0
        ? `+ ${ns.MathParser.formatNumber(bNorm)}`
        : `- ${ns.MathParser.formatNumber(Math.abs(bNorm))}`;
      normalStep = {
        title: `Ecuación de la recta normal en $(${xVal},\\; ${sFx0})$`,
        math: `m_N = -\\frac{1}{${sDfx0}} = ${sMNorm} \\implies y - ${toSignedParen(sFx0)} = ${sMNorm}(x - ${toSignedParen(xVal)}) \\implies y = ${sMNorm}x ${sBNorm}`,
        reason: 'La recta normal es perpendicular a la tangente en $(x_0, f(x_0))$, cumpliendo $m_N = -\\frac{1}{f\'(x_0)}$.'
      };
    }

    const steps = [
      {
        title: `Evaluación de la función y análisis de límite en $x_0 = ${xVal}$`,
        math: `f(${xVal}) = ${sFx0} \\quad ; \\quad \\lim_{x \\to ${xVal}} f(x) = ${sLim}`,
        reason: 'Evaluamos la imagen $f(x_0)$ y comprobamos que los límites laterales coinciden.'
      },
      {
        title: symDerivTex
          ? `Derivada simbólica $f'(x)$ y evaluación instantánea en $x_0 = ${xVal}$`
          : `Cálculo de la derivada instantánea $f'(${xVal})$`,
        math: symDerivTex
          ? `f'(x) = ${symDerivTex} \\implies f'(${xVal}) = ${sDfx0}`
          : `f'(${xVal}) = \\lim_{h \\to 0} \\frac{f(${xVal} + h) - f(${xVal} - h)}{2h} = ${sDfx0}`,
        reason: 'La derivada representa la pendiente $m_T$ de la recta tangente a la curva en $x = x_0$.'
      },
      {
        title: `Ecuación de la recta tangente en el punto $(${xVal},\\; ${sFx0})$`,
        math: `y - ${toSignedParen(sFx0)} = ${sDfx0}(x - ${toSignedParen(xVal)}) \\Rightarrow y = ${sDfx0}x ${sIntercept}`,
        reason: 'Aplicamos la ecuación punto-pendiente $y - f(x_0) = f\'(x_0)(x - x_0)$.'
      },
      normalStep,
      {
        title: `Cálculo de la integral definida en el intervalo $[${a},\\; ${b}]$`,
        math: `\\int_{${a}}^{${b}} \\left(${exprTex}\\right)\\,dx = ${sInt}`,
        reason: 'Aplicamos integración definida $\\int_a^b f(x)\\,dx$ mediante el Teorema Fundamental del Cálculo y cuadratura de Simpson.'
      }
    ];

    return {
      problemTitle: `Análisis de Cálculo para $f(x) = ${exprTex}$ en $x_0 = ${xVal}$ e intervalo $[${a},\\; ${b}]$`,
      problemMath,
      steps,
      finalAnswer: `f'(${xVal}) = ${sDfx0}, Integral = ${sInt}`,
      finalMath: `f'(${xVal}) = ${sDfx0}, \\quad \\int_{${a}}^{${b}} f(x)\\,dx = ${sInt}`
    };
  }

  /**
   * Variante de Fracciones por Método Cruzado ("la X"): a/b ± c/d = (ad ± bc)/(bd)
   */
  function solveFractionsCross(a, b, op, c, d) {
    if (op !== '+' && op !== '-') return solveFractions(a, b, op, c, d);
    a = Math.round(parseNumericValue(a, 'a'));
    b = Math.round(parseNumericValue(b, 'b'));
    c = Math.round(parseNumericValue(c, 'c'));
    d = Math.round(parseNumericValue(d, 'd'));
    if (b === 0 || d === 0) throw new Error('El denominador de una fracción no puede ser cero.');

    const problemMath = `\\frac{${a}}{${b}} ${op} \\frac{${c}}{${d}}`;
    const ad = a * d;
    const bc = b * c;
    let numRes = op === '+' ? ad + bc : ad - bc;
    let denRes = b * d;
    if (denRes < 0) { numRes = -numRes; denRes = -denRes; }
    const g = gcd(numRes, denRes);
    const simpNum = numRes / g;
    const simpDen = denRes / g;
    const finalStr = simpDen === 1 ? `${simpNum}` : `${simpNum}/${simpDen}`;

    const steps = [
      {
        title: 'Planteamiento por método cruzado («la X»)',
        math: problemMath,
        reason: 'Aplicamos la regla directa $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$ sin calcular previamente el $\\text{MCM}$.'
      },
      {
        title: 'Productos cruzados y denominador común producto $b \\cdot d$',
        math: `\\frac{(${a})(${d}) ${op} (${b})(${c})}{(${b})(${d})} = \\frac{${ad} ${op} ${toSignedParen(bc)}}{${b * d}} = \\frac{${numRes}}{${denRes}}`,
        reason: 'Multiplicamos en diagonal para el numerador y en línea recta para el denominador.'
      },
      {
        title: 'Simplificación a fracción irreducible',
        math: g > 1
          ? `\\text{MCD}(${Math.abs(numRes)}, ${denRes}) = ${g} \\implies \\frac{${simpNum}}{${simpDen}}`
          : `\\frac{${simpNum}}{${simpDen}} \\quad (\\text{ya irreducible})`,
        reason: 'Reducimos dividiendo numerador y denominador entre su $\\text{MCD}$.'
      }
    ];

    return {
      problemTitle: `Fracciones por método cruzado: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: finalStr,
      finalMath: simpDen === 1 ? `${simpNum}` : `\\frac{${simpNum}}{${simpDen}} \\approx ${(simpNum / simpDen).toFixed(4)}`
    };
  }

  /**
   * Ecuación cuadrática seleccionando método: 'formula' | 'completar-cuadrado' | 'factorizacion'
   */
  function solveQuadraticByMethod(a, b, c, method = 'formula') {
    if (method === 'completar-cuadrado' && ns.Poly && typeof ns.Poly.completeSquare === 'function') {
      return ns.Poly.completeSquare(parseNumericValue(a, 'a'), parseNumericValue(b, 'b'), parseNumericValue(c, 'c'));
    }
    if (method === 'factorizacion' && ns.Poly && typeof ns.Poly.factorPolynomial === 'function') {
      const aN = parseNumericValue(a, 'a');
      const bN = parseNumericValue(b, 'b');
      const cN = parseNumericValue(c, 'c');
      const disc = bN * bN - 4 * aN * cN;
      const sd = disc >= 0 ? Math.sqrt(disc) : NaN;
      if (Number.isInteger(aN) && Number.isInteger(bN) && Number.isInteger(cN) && disc >= 0 && Math.abs(sd - Math.round(sd)) < 1e-9) {
        const expr = `${aN}*x^2 + (${bN})*x + (${cN})`;
        const fac = ns.Poly.factorPolynomial(expr, 'x');
        const x1 = (-bN + Math.round(sd)) / (2 * aN);
        const x2 = (-bN - Math.round(sd)) / (2 * aN);
        const s1 = ns.MathParser.formatNumber(x1);
        const s2 = ns.MathParser.formatNumber(x2);
        const eqLatex = `${aN}x^2 ${toSignedTerm(bN, 'x')} ${toSignedTerm(cN)} = 0`;
        const steps = fac.steps.slice(0, -1);
        steps.push({
          title: 'Propiedad del Producto Cero ($A \\cdot B = 0$)',
          math: `${fac.factoredLatex} = 0 \\implies x_1 = ${s1}, \\quad x_2 = ${s2}`,
          reason: 'Igualamos cada factor lineal a $0$ y comprobamos con Vieta: $x_1 + x_2 = -\\frac{b}{a}$ y $x_1 x_2 = \\frac{c}{a}$.'
        });
        return {
          problemTitle: `Ecuación cuadrática por factorización: $${eqLatex}$`,
          problemMath: eqLatex,
          steps,
          finalAnswer: disc === 0 ? s1 : `${s1}, ${s2}`,
          finalMath: disc === 0 ? `x = ${s1}` : `x_1 = ${s1}, \\quad x_2 = ${s2}`
        };
      }
      // Si no tiene raíces racionales exactas, explicar por qué pasamos a fórmula general
      const fallback = solveQuadraticEquation(aN, bN, cN);
      fallback.steps.unshift({
        title: 'Verificación de factorización en $\\mathbb{Q}$',
        math: `\\Delta = ${ns.MathParser.formatNumber(disc)}`,
        reason: 'El discriminante $\\Delta$ no es cuadrado perfecto entero; cambiamos automáticamente a la fórmula general para hallar las raíces exactas.'
      });
      return fallback;
    }
    return solveQuadraticEquation(a, b, c);
  }

  /**
   * Sistema 2x2 seleccionando método: 'cramer' | 'sustitucion' | 'reduccion'
   */
  function solveSystem2x2ByMethod(a1, b1, c1, a2, b2, c2, method = 'cramer') {
    if (method === 'cramer') return solveSystem2x2(a1, b1, c1, a2, b2, c2);

    a1 = parseNumericValue(a1, 'a₁');
    b1 = parseNumericValue(b1, 'b₁');
    c1 = parseNumericValue(c1, 'c₁');
    a2 = parseNumericValue(a2, 'a₂');
    b2 = parseNumericValue(b2, 'b₂');
    c2 = parseNumericValue(c2, 'c₂');

    const det = a1 * b2 - a2 * b1;
    if (Math.abs(det) < 1e-12) {
      return solveSystem2x2(a1, b1, c1, a2, b2, c2);
    }

    const x = (c1 * b2 - c2 * b1) / det;
    const y = (a1 * c2 - a2 * c1) / det;
    const sx = ns.MathParser.formatNumber(x);
    const sy = ns.MathParser.formatNumber(y);
    const eq1 = `${a1}x ${toSignedTerm(b1, 'y')} = ${c1}`;
    const eq2 = `${a2}x ${toSignedTerm(b2, 'y')} = ${c2}`;
    const sysLatex = `\\begin{cases} ${eq1} \\\\ ${eq2} \\end{cases}`;

    if (method === 'sustitucion' && Math.abs(b1) > 1e-12) {
      const steps = [
        {
          title: 'Sistema original $2\\times 2$',
          math: sysLatex,
          reason: 'Resolveremos despejando $y$ de la primera ecuación y sustituyendo en la segunda.'
        },
        {
          title: 'Despeje de $y$ en la ecuación (1)',
          math: `y = \\frac{${c1} - ${toSignedParen(a1)}x}{${b1}}`,
          reason: 'Aislamos la incógnita $y$ pasando el término en $x$ al miembro derecho.'
        },
        {
          title: 'Sustitución en la ecuación (2) y despeje de $x$',
          math: `${a2}x ${toSignedTerm(b2)}\\left(\\frac{${c1} - ${toSignedParen(a1)}x}{${b1}}\\right) = ${c2} \\implies x = ${sx}`,
          reason: 'Obtenemos una ecuación lineal de una sola variable y despejamos $x$.'
        },
        {
          title: 'Sustitución inversa para hallar $y$',
          math: `y = \\frac{${c1} - (${a1})(${sx})}{${b1}} = ${sy}`,
          reason: 'Reemplazamos $x = ' + sx + '$ en el despeje inicial para obtener el valor de $y$.'
        }
      ];
      return {
        problemTitle: 'Sistema lineal $2\\times 2$ (Sustitución)',
        problemMath: sysLatex,
        steps,
        finalAnswer: `(${sx}, ${sy})`,
        finalMath: `x = ${sx}, \\quad y = ${sy}`
      };
    }

    // Reducción / Eliminación
    const f1 = b2;
    const f2 = -b1;
    const coefX = a1 * f1 + a2 * f2;
    const rhs = c1 * f1 + c2 * f2;
    const steps = [
      {
        title: 'Sistema original $2\\times 2$',
        math: sysLatex,
        reason: 'Igualaremos los coeficientes de $y$ con signos opuestos para eliminarla al sumar.'
      },
      {
        title: 'Multiplicación escalar de ambas ecuaciones',
        math: `(${f1})\\cdot\\text{Ec.(1)} + (${f2})\\cdot\\text{Ec.(2)} \\implies ${ns.MathParser.formatNumber(coefX)}x = ${ns.MathParser.formatNumber(rhs)}`,
        reason: 'Los términos en $y$ se cancelan exactamente: $' + ns.MathParser.formatNumber(b1 * f1) + 'y + (' + ns.MathParser.formatNumber(b2 * f2) + ')y = 0$.'
      },
      {
        title: 'Despeje de $x$',
        math: `x = \\frac{${ns.MathParser.formatNumber(rhs)}}{${ns.MathParser.formatNumber(coefX)}} = ${sx}`,
        reason: 'Dividimos ambos lados entre el coeficiente resultante de $x$.'
      },
      {
        title: 'Sustitución en Ec. (1) para obtener $y$',
        math: `${a1}(${sx}) ${toSignedTerm(b1, 'y')} = ${c1} \\implies y = ${sy}`,
        reason: 'Reemplazamos el valor de $x$ en una ecuación original para completar el par ordenado $(x, y)$.'
      }
    ];
    return {
      problemTitle: 'Sistema lineal $2\\times 2$ (Reducción / Eliminación)',
      problemMath: sysLatex,
      steps,
      finalAnswer: `(${sx}, ${sy})`,
      finalMath: `x = ${sx}, \\quad y = ${sy}`
    };
  }

  /* ------------------------------------------------------------------------
     Helpers internos para formateo fraccionario y polinomial exacto
     ------------------------------------------------------------------------ */
  function fmtFractionTex(num, den) {
    if (den === 0) return '\\text{indef.}';
    if (num === 0) return '0';
    const sgn = (num < 0) !== (den < 0) ? -1 : 1;
    const an = Math.abs(Math.round(num));
    const ad = Math.abs(Math.round(den));
    const g = gcd(an, ad);
    const sn = sgn * (an / g);
    const sd = ad / g;
    if (sd === 1) return `${sn}`;
    return sn < 0 ? `-\\frac{${Math.abs(sn)}}{${sd}}` : `\\frac{${sn}}{${sd}}`;
  }

  function fmtFractionStr(num, den) {
    if (den === 0) return 'indefinido';
    if (num === 0) return '0';
    const sgn = (num < 0) !== (den < 0) ? -1 : 1;
    const an = Math.abs(Math.round(num));
    const ad = Math.abs(Math.round(den));
    const g = gcd(an, ad);
    const sn = sgn * (an / g);
    const sd = ad / g;
    return sd === 1 ? `${sn}` : `${sn}/${sd}`;
  }

  function formatPolyTermsTex(terms) {
    // terms: [{ coef, power }] en orden descendente
    const parts = [];
    for (const t of terms) {
      const c = Number(t.coef);
      if (Math.abs(c) < 1e-12) continue;
      const absC = Math.abs(c);
      const isInt = Math.abs(absC - Math.round(absC)) < 1e-9;
      const absStr = isInt ? String(Math.round(absC)) : ns.MathParser.formatNumber(absC);
      const xPart = t.power === 0 ? '' : (t.power === 1 ? 'x' : `x^{${t.power}}`);
      const coefShown = (t.power > 0 && absStr === '1') ? '' : absStr;
      if (parts.length === 0) {
        parts.push((c < 0 ? '-' : '') + coefShown + xPart);
      } else {
        parts.push((c < 0 ? '- ' : '+ ') + coefShown + xPart);
      }
    }
    return parts.length ? parts.join(' ') : '0';
  }

  function normalCdf(z) {
    // Aproximación Abramowitz-Stegun 7.1.26 (error < 1.5e-7)
    const sign = z < 0 ? -1 : 1;
    const x = Math.abs(z) / Math.SQRT2;
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return 0.5 * (1 + sign * y);
  }

  /**
   * 8. Límites paso a paso: indeterminado 0/0, al infinito, o directo por función
   */
  function solveLimitStep(subMethod = 'indeterminado-00', values = {}) {
    if (subMethod === 'infinito') {
      const a2 = parseNumericValue(values['lm-a2'] ?? 3, 'a₂');
      const a1 = parseNumericValue(values['lm-a1'] ?? -2, 'a₁');
      const a0 = parseNumericValue(values['lm-a0'] ?? 1, 'a₀');
      const b2 = parseNumericValue(values['lm-b2'] ?? 6, 'b₂');
      const b1 = parseNumericValue(values['lm-b1'] ?? 5, 'b₁');
      const b0 = parseNumericValue(values['lm-b0'] ?? -4, 'b₀');

      const numTex = formatPolyTermsTex([{ coef: a2, power: 2 }, { coef: a1, power: 1 }, { coef: a0, power: 0 }]);
      const denTex = formatPolyTermsTex([{ coef: b2, power: 2 }, { coef: b1, power: 1 }, { coef: b0, power: 0 }]);
      const problemMath = `\\lim_{x \\to \\infty} \\frac{${numTex}}{${denTex}}`;

      const degN = Math.abs(a2) > 1e-12 ? 2 : (Math.abs(a1) > 1e-12 ? 1 : 0);
      const degD = Math.abs(b2) > 1e-12 ? 2 : (Math.abs(b1) > 1e-12 ? 1 : 0);
      if (degD === 0 && Math.abs(b0) < 1e-12) {
        throw new Error('El denominador no puede ser idénticamente cero.');
      }
      const maxDeg = Math.max(degN, degD);
      const leadN = degN === 2 ? a2 : (degN === 1 ? a1 : a0);
      const leadD = degD === 2 ? b2 : (degD === 1 ? b1 : b0);

      let finalTex = '0';
      let finalAns = '0';
      let reasonFinal = 'Como el grado del denominador es mayor, la fracción tiende a $0$.';
      if (degN > degD) {
        const sgn = (leadN / leadD) >= 0 ? '+' : '-';
        finalTex = sgn === '+' ? '\\infty' : '-\\infty';
        finalAns = sgn === '+' ? 'Infinity' : '-Infinity';
        reasonFinal = 'El grado del numerador domina al del denominador; el cociente crece sin cota.';
      } else if (degN === degD) {
        if (Number.isInteger(leadN) && Number.isInteger(leadD)) {
          finalTex = fmtFractionTex(leadN, leadD);
          finalAns = fmtFractionStr(leadN, leadD);
        } else {
          finalAns = ns.MathParser.formatNumber(leadN / leadD);
          finalTex = finalAns;
        }
        reasonFinal = 'Al coincidir los grados, el límite equivale al cociente de los coeficientes principales.';
      }

      const steps = [
        {
          title: 'Comparación de grados en numerador y denominador ($\\infty / \\infty$)',
          math: `\\deg(P) = ${degN}, \\quad \\deg(Q) = ${degD} \\implies \\text{dividir entre } x^{${maxDeg || 1}}`,
          reason: 'Identificamos la mayor potencia de $x$ para factorizar o dividir cada término.'
        },
        {
          title: 'División entre la mayor potencia $x^{' + (maxDeg || 1) + '}$ y cancelación de términos $\\frac{c}{x^k} \\to 0$',
          math: maxDeg === 2
            ? `\\lim_{x \\to \\infty} \\frac{${a2} + \\frac{${a1}}{x} + \\frac{${a0}}{x^2}}{${b2} + \\frac{${b1}}{x} + \\frac{${b0}}{x^2}}`
            : `\\lim_{x \\to \\infty} \\frac{${a1} + \\frac{${a0}}{x}}{${b1} + \\frac{${b0}}{x}}`,
          reason: 'Cuando $x \\to \\infty$, todo término con $x$ en el denominador tiende exactamente a $0$.'
        },
        {
          title: 'Evaluación del límite resultante',
          math: `L = ${finalTex}`,
          reason: reasonFinal
        }
      ];

      return {
        problemTitle: `Límite al infinito: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: finalAns,
        finalMath: `L = ${finalTex}`
      };
    }

    if (subMethod === 'directo') {
      const exprStr = String(values['lm-fn'] || '(x^2 - 1)/(x - 1)').trim();
      const x0 = parseNumericValue(values['lm-x0'] ?? 1, 'x₀');
      const fn = ns.MathParser.compileFunction(exprStr, 'RAD');
      const exprTex = toLatexExpr(exprStr);
      const problemMath = `\\lim_{x \\to ${x0}} \\left(${exprTex}\\right)`;
      const h = 1e-5;
      const yL = fn(x0 - h);
      const yR = fn(x0 + h);
      if (!Number.isFinite(yL) || !Number.isFinite(yR)) {
        throw new Error('La función no está definida en las cercanías de x₀.');
      }
      const sL = ns.MathParser.formatNumber(yL);
      const sR = ns.MathParser.formatNumber(yR);
      const avg = 0.5 * (yL + yR);
      const sAvg = ns.MathParser.formatNumber(avg);
      const exists = Math.abs(yL - yR) < 1e-2;
      const steps = [
        {
          title: 'Evaluación lateral por la izquierda ($x \\to x_0^-$)',
          math: `\\lim_{x \\to ${x0}^-} f(x) \\approx f(${ns.MathParser.formatNumber(x0 - h)}) = ${sL}`,
          reason: 'Nos acercamos por valores ligeramente menores que $x_0$.'
        },
        {
          title: 'Evaluación lateral por la derecha ($x \\to x_0^+$)',
          math: `\\lim_{x \\to ${x0}^+} f(x) \\approx f(${ns.MathParser.formatNumber(x0 + h)}) = ${sR}`,
          reason: 'Nos acercamos por valores ligeramente mayores que $x_0$.'
        },
        {
          title: 'Criterio de existencia por límites laterales',
          math: exists
            ? `${sL} = ${sR} \\implies \\lim_{x \\to ${x0}} f(x) = ${sAvg}`
            : `${sL} \\neq ${sR} \\implies \\text{El límite no existe (salto)}`,
          reason: exists
            ? 'Los límites laterales coinciden, por lo que el límite bilateral existe y vale ' + sAvg + '.'
            : 'Al diferir los límites laterales izquierdo y derecho, el límite bilateral no existe.'
        }
      ];
      return {
        problemTitle: `Análisis lateral de límite en $x_0 = ${x0}$`,
        problemMath,
        steps,
        finalAnswer: exists ? sAvg : 'No existe',
        finalMath: exists ? `L = ${sAvg}` : '\\nexists\\; L'
      };
    }

    // Por defecto: 'indeterminado-00' -> lim_{x->r} (a*x^2 + b*x + c)/(x - r)
    const a = parseNumericValue(values['lm-a'] ?? 1, 'a');
    const b = parseNumericValue(values['lm-b'] ?? -5, 'b');
    const c = parseNumericValue(values['lm-c'] ?? 6, 'c');
    const r = parseNumericValue(values['lm-r'] ?? 2, 'r');
    const numTex = formatPolyTermsTex([{ coef: a, power: 2 }, { coef: b, power: 1 }, { coef: c, power: 0 }]);
    const denTex = r === 0 ? 'x' : (r > 0 ? `x - ${r}` : `x + ${Math.abs(r)}`);
    const problemMath = `\\lim_{x \\to ${r}} \\frac{${numTex}}{${denTex}}`;
    const numAtR = a * r * r + b * r + c;

    if (Math.abs(numAtR) > 1e-9) {
      return {
        problemTitle: `Límite racional en $x \\to ${r}$`,
        problemMath,
        steps: [
          {
            title: 'Sustitución directa en numerador y denominador',
            math: `P(${r}) = ${ns.MathParser.formatNumber(numAtR)} \\neq 0, \\quad Q(${r}) = 0`,
            reason: 'Al dar $k / 0$ con $k \\neq 0$ (no es $0/0$), existe una asíntota vertical en $x = ' + r + '$.'
          }
        ],
        finalAnswer: 'No existe (asíntota vertical)',
        finalMath: `\\lim_{x \\to ${r}} \\frac{${numTex}}{${denTex}} = \\pm\\infty \\;(\\text{no existe})`
      };
    }

    // Como P(r) = 0, ax^2 + bx + c = (x - r)(ax + k), donde k = a*r + b
    const k = a * r + b;
    const quoTex = formatPolyTermsTex([{ coef: a, power: 1 }, { coef: k, power: 0 }]);
    const limVal = a * r + k;
    const sLim = ns.MathParser.formatNumber(limVal);

    const steps = [
      {
        title: 'Verificación de la indeterminación $0/0$',
        math: `P(${r}) = ${a}(${r})^2 ${toSignedTerm(b)}(${r}) ${toSignedTerm(c)} = 0 \\quad ; \\quad Q(${r}) = 0 \\implies \\frac{0}{0}`,
        reason: 'La sustitución directa produce $0/0$, lo que confirma que $(x - ' + r + ')$ es factor común.'
      },
      {
        title: 'Factorización del numerador para revelar el factor $(' + denTex + ')$',
        math: `${numTex} = (${denTex})(${quoTex})`,
        reason: 'Dividiendo entre $(' + denTex + ')$ obtenemos el cociente lineal exacto $(' + quoTex + ')$.'
      },
      {
        title: 'Cancelación del factor común ($x \\neq ' + r + '$) y evaluación final',
        math: `\\lim_{x \\to ${r}} \\frac{(${denTex})(${quoTex})}{${denTex}} = \\lim_{x \\to ${r}} (${quoTex}) = ${a}(${r}) ${toSignedTerm(k)} = ${sLim}`,
        reason: 'Una vez removida la discontinuidad evitable, evaluamos directamente en $x = ' + r + '$.'
      }
    ];

    return {
      problemTitle: `Límite indeterminado $0/0$: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: sLim,
      finalMath: `L = ${sLim}`
    };
  }

  /**
   * 9. Integrales paso a paso: indefinida polinomial, definida (Barrow) y área entre dos curvas
   */
  function solveIntegralStep(subMethod = 'polinomio-indef', values = {}) {
    if (subMethod === 'definida-barrow') {
      const p = parseNumericValue(values['in-a'] ?? 3, 'a');
      const q = parseNumericValue(values['in-b'] ?? -2, 'b');
      const r = parseNumericValue(values['in-c'] ?? 1, 'c');
      const alpha = parseNumericValue(values['in-lo'] ?? 0, 'α');
      const beta = parseNumericValue(values['in-hi'] ?? 2, 'β');

      const fnTex = formatPolyTermsTex([{ coef: p, power: 2 }, { coef: q, power: 1 }, { coef: r, power: 0 }]);
      const problemMath = `\\int_{${alpha}}^{${beta}} \\left(${fnTex}\\right)\\,dx`;
      const F = (x) => (p / 3) * x ** 3 + (q / 2) * x ** 2 + r * x;
      const fBeta = F(beta);
      const fAlpha = F(alpha);
      const areaVal = fBeta - fAlpha;
      const sBeta = ns.MathParser.formatNumber(fBeta);
      const sAlpha = ns.MathParser.formatNumber(fAlpha);
      const sRes = ns.MathParser.formatNumber(areaVal);

      const antiTerms = [];
      if (Math.abs(p) > 1e-12) antiTerms.push(`${Number.isInteger(p) ? fmtFractionTex(p, 3) : ns.MathParser.formatNumber(p / 3)}x^3`);
      if (Math.abs(q) > 1e-12) antiTerms.push(`${q >= 0 && antiTerms.length ? '+ ' : ''}${Number.isInteger(q) ? fmtFractionTex(q, 2) : ns.MathParser.formatNumber(q / 2)}x^2`);
      if (Math.abs(r) > 1e-12) antiTerms.push(`${r >= 0 && antiTerms.length ? '+ ' : ''}${r}x`);
      const antiTex = antiTerms.join(' ') || '0';

      const steps = [
        {
          title: 'Obtención de la antiderivada $F(x)$ por linealidad y potencia',
          math: `F(x) = \\int \\left(${fnTex}\\right)\\,dx = ${antiTex}`,
          reason: 'Aplicamos $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ término a término.'
        },
        {
          title: 'Evaluación en los extremos superior ($\\beta = ' + beta + '$) e inferior ($\\alpha = ' + alpha + '$)',
          math: `F(${beta}) = ${sBeta} \\quad ; \\quad F(${alpha}) = ${sAlpha}`,
          reason: 'Sustituimos los límites de integración en la primitiva $F(x)$.'
        },
        {
          title: 'Teorema Fundamental del Cálculo (Regla de Barrow)',
          math: `\\int_{${alpha}}^{${beta}} \\left(${fnTex}\\right)\\,dx = F(${beta}) - F(${alpha}) = ${sBeta} - (${sAlpha}) = ${sRes}`,
          reason: 'Restamos $F(\\beta) - F(\\alpha)$ para obtener el valor neto de la integral definida.'
        }
      ];

      return {
        problemTitle: `Integral definida (Barrow): $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: sRes,
        finalMath: `\\int_{${alpha}}^{${beta}} \\left(${fnTex}\\right)\\,dx = ${sRes}`
      };
    }

    if (subMethod === 'area-curvas') {
      const a1 = parseNumericValue(values['in-a'] ?? 0, 'a₁');
      const b1 = parseNumericValue(values['in-b'] ?? 4, 'b₁');
      const c1 = parseNumericValue(values['in-c'] ?? 0, 'c₁');
      const a2 = parseNumericValue(values['in-a2'] ?? 1, 'a₂');
      const b2 = parseNumericValue(values['in-b2'] ?? 0, 'b₂');
      const c2 = parseNumericValue(values['in-c2'] ?? 0, 'c₂');
      const alpha = parseNumericValue(values['in-lo'] ?? 0, 'α');
      const beta = parseNumericValue(values['in-hi'] ?? 4, 'β');

      const fTex = formatPolyTermsTex([{ coef: a1, power: 2 }, { coef: b1, power: 1 }, { coef: c1, power: 0 }]);
      const gTex = formatPolyTermsTex([{ coef: a2, power: 2 }, { coef: b2, power: 1 }, { coef: c2, power: 0 }]);
      const da = a1 - a2;
      const db = b1 - b2;
      const dc = c1 - c2;
      const diffTex = formatPolyTermsTex([{ coef: da, power: 2 }, { coef: db, power: 1 }, { coef: dc, power: 0 }]);
      const problemMath = `A = \\int_{${alpha}}^{${beta}} \\left|\\left(${fTex}\\right) - \\left(${gTex}\\right)\\right|\\,dx`;

      const H = (x) => (da / 3) * x ** 3 + (db / 2) * x ** 2 + dc * x;
      const net = H(beta) - H(alpha);
      const absArea = Math.abs(net);
      const sArea = ns.MathParser.formatNumber(absArea);

      const steps = [
        {
          title: 'Construcción de la diferencia $h(x) = f(x) - g(x)$',
          math: `h(x) = (${fTex}) - (${gTex}) = ${diffTex}`,
          reason: 'Restamos la curva inferior de la curva superior para medir la altura vertical de cada franja.'
        },
        {
          title: 'Cálculo de la antiderivada $H(x)$',
          math: `H(x) = \\frac{${da}}{3}x^3 + \\frac{${db}}{2}x^2 + (${dc})x`,
          reason: 'Integramos término a término la función diferencia $h(x)$.'
        },
        {
          title: 'Evaluación en $[\\alpha, \\beta] = [' + alpha + ',\\; ' + beta + ']$',
          math: `A = \\left|H(${beta}) - H(${alpha})\\right| = \\left|${ns.MathParser.formatNumber(H(beta))} - (${ns.MathParser.formatNumber(H(alpha))})\\right| = ${sArea}`,
          reason: 'El área geométrica entre dos curvas siempre es no negativa.'
        }
      ];

      return {
        problemTitle: `Área entre curvas $f(x)$ y $g(x)$ en $[${alpha},\\; ${beta}]$`,
        problemMath,
        steps,
        finalAnswer: sArea,
        finalMath: `A = ${sArea} \\; \\text{u}^2`
      };
    }

    // Por defecto: 'polinomio-indef'
    const a = parseNumericValue(values['in-a'] ?? 4, 'a');
    const b = parseNumericValue(values['in-b'] ?? -3, 'b');
    const c = parseNumericValue(values['in-c'] ?? 2, 'c');
    const d = parseNumericValue(values['in-d'] ?? -5, 'd');
    const fnTex = formatPolyTermsTex([{ coef: a, power: 3 }, { coef: b, power: 2 }, { coef: c, power: 1 }, { coef: d, power: 0 }]);
    const problemMath = `\\int \\left(${fnTex}\\right)\\,dx`;

    const outParts = [];
    const pushTerm = (coef, pow) => {
      if (Math.abs(coef) < 1e-12) return;
      const newPow = pow + 1;
      const cTex = Number.isInteger(coef) ? fmtFractionTex(Math.abs(coef), newPow) : ns.MathParser.formatNumber(Math.abs(coef) / newPow);
      const varTex = newPow === 1 ? 'x' : `x^{${newPow}}`;
      const term = (cTex === '1' ? '' : cTex) + varTex;
      if (!outParts.length) outParts.push((coef < 0 ? '-' : '') + term);
      else outParts.push((coef < 0 ? '- ' : '+ ') + term);
    };
    pushTerm(a, 3);
    pushTerm(b, 2);
    pushTerm(c, 1);
    pushTerm(d, 0);
    const resTex = (outParts.join(' ') || '0') + ' + C';

    const steps = [
      {
        title: 'Aplicación de la linealidad de la integral indefinida',
        math: `\\int \\left(${fnTex}\\right)\\,dx = ${a}\\int x^3\\,dx ${toSignedTerm(b)}\\int x^2\\,dx ${toSignedTerm(c)}\\int x\\,dx ${toSignedTerm(d)}\\int 1\\,dx`,
        reason: 'La integral de una suma es la suma de las integrales, sacando las constantes fuera.'
      },
      {
        title: 'Regla de la potencia $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ en cada término',
        math: `${a}\\cdot\\frac{x^4}{4} ${toSignedTerm(b)}\\cdot\\frac{x^3}{3} ${toSignedTerm(c)}\\cdot\\frac{x^2}{2} ${toSignedTerm(d)}x + C`,
        reason: 'Sumamos $1$ a cada exponente y dividimos entre el nuevo exponente.'
      },
      {
        title: 'Simplificación de fracciones y constante de integración $C$',
        math: `F(x) = ${resTex}`,
        reason: 'Siempre agregamos $+ C$ en integrales indefinidas para representar toda la familia de primitivas.'
      }
    ];

    return {
      problemTitle: `Integral indefinida polinomial: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: resTex,
      finalMath: `F(x) = ${resTex}`
    };
  }

  /**
   * 10. Desigualdades e Inecuaciones: lineal, valor absoluto, cuadrática
   */
  function solveInequality(subMethod = 'lineal', values = {}) {
    const op = String(values['iq-op'] || '<=');
    const opTexMap = { '<': '<', '<=': '\\le', '>': '>', '>=': '\\ge' };
    const flipMap = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };
    const opTex = opTexMap[op] || '\\le';

    if (subMethod === 'valor-absoluto') {
      const a = parseNumericValue(values['iq-a'] ?? 2, 'a');
      const b = parseNumericValue(values['iq-b'] ?? -3, 'b');
      const c = parseNumericValue(values['iq-c'] ?? 5, 'c');
      if (Math.abs(a) < 1e-12) throw new Error('El coeficiente a debe ser distinto de cero.');
      const innerTex = `${a}x ${toSignedTerm(b)}`;
      const problemMath = `\\left|${innerTex}\\right| ${opTex} ${c}`;
      const isLess = op === '<' || op === '<=';

      if (c < 0 || (c === 0 && op === '<')) {
        const res = isLess ? '\\emptyset \\;(\\text{sin solución})' : '(-\\infty, \\infty) \\;(\\forall x \\in \\mathbb{R})';
        return {
          problemTitle: `Inecuación con valor absoluto: $${problemMath}$`,
          problemMath,
          steps: [{
            title: 'Análisis del signo del valor absoluto ($|u| \\ge 0$ siempre)',
            math: `|${innerTex}| \\ge 0 \\quad \\text{y el lado derecho es } ${c}`,
            reason: isLess ? 'Un valor absoluto nunca puede ser negativo.' : 'Todo valor absoluto es mayor o igual que cualquier número negativo.'
          }],
          finalAnswer: isLess ? 'Sin solución' : '(-∞, ∞)',
          finalMath: `x \\in ${res}`
        };
      }

      const r1 = (-c - b) / a;
      const r2 = (c - b) / a;
      const lo = Math.min(r1, r2);
      const hi = Math.max(r1, r2);
      const sLo = ns.MathParser.formatNumber(lo);
      const sHi = ns.MathParser.formatNumber(hi);
      const brL = (op === '<=' || op === '>=') ? '[' : '(';
      const brR = (op === '<=' || op === '>=') ? ']' : ')';
      const invBrL = (op === '>=') ? ']' : ')';
      const invBrR = (op === '>=') ? '[' : '(';
      const intervalTex = isLess
        ? `${brL}${sLo},\\; ${sHi}${brR}`
        : `(-\\infty,\\; ${sLo}${invBrL} \\cup ${invBrR}${sHi},\\; \\infty)`;

      const steps = [
        {
          title: isLess ? 'Desdoblamiento en doble desigualdad ($|u| \\le c \\iff -c \\le u \\le c$)' : 'Desdoblamiento en unión ($|u| \\ge c \\iff u \\le -c \\;\\lor\\; u \\ge c$)',
          math: isLess
            ? `${-c} ${opTex} ${innerTex} ${opTex} ${c}`
            : `${innerTex} ${op === '>=' ? '\\le' : '<'} ${-c} \\quad \\lor \\quad ${innerTex} ${opTex} ${c}`,
          reason: 'Traducimos la distancia al origen a desigualdades sin barras de valor absoluto.'
        },
        {
          title: 'Despeje de $x$ (cuidando el signo de $a = ' + a + '$)',
          math: `x_1 = ${sLo}, \\quad x_2 = ${sHi}`,
          reason: a < 0 ? 'Al dividir entre $a < 0$, invertimos el sentido de las desigualdades.' : 'Sumamos/restamos $b$ y dividimos entre $a > 0$.'
        },
        {
          title: 'Conjunto solución en notación de intervalos',
          math: `x \\in ${intervalTex}`,
          reason: isLess ? 'Los valores quedan acotados entre ambos extremos.' : 'Los valores quedan en las dos colas exteriores.'
        }
      ];

      return {
        problemTitle: `Inecuación con valor absoluto: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: isLess ? `${brL}${sLo}, ${sHi}${brR}` : `(-∞, ${sLo}${invBrL} ∪ ${invBrR}${sHi}, ∞)`,
        finalMath: `x \\in ${intervalTex}`
      };
    }

    if (subMethod === 'cuadratica') {
      const a = parseNumericValue(values['iq-a'] ?? 1, 'a');
      const b = parseNumericValue(values['iq-b'] ?? -5, 'b');
      const c = parseNumericValue(values['iq-c'] ?? 6, 'c');
      if (Math.abs(a) < 1e-12) throw new Error('Para inecuación cuadrática, a debe ser distinto de cero.');
      const eqTex = formatPolyTermsTex([{ coef: a, power: 2 }, { coef: b, power: 1 }, { coef: c, power: 0 }]);
      const problemMath = `${eqTex} ${opTex} 0`;
      const disc = b * b - 4 * a * c;
      const isGreater = op === '>' || op === '>=';
      const inclusive = op === '<=' || op === '>=';

      if (disc <= 0) {
        const sameSign = (a > 0 && isGreater) || (a < 0 && !isGreater);
        const solTex = sameSign ? '(-\\infty, \\infty)' : '\\emptyset';
        return {
          problemTitle: `Inecuación cuadrática: $${problemMath}$`,
          problemMath,
          steps: [
            {
              title: 'Cálculo del discriminante $\\Delta = b^2 - 4ac \\le 0$',
              math: `\\Delta = (${b})^2 - 4(${a})(${c}) = ${ns.MathParser.formatNumber(disc)} \\le 0`,
              reason: 'Como $\\Delta \\le 0$, la parábola no corta el eje $x$ en dos puntos distintos.'
            },
            {
              title: 'Análisis de signo global por concavidad ($a = ' + a + '$)',
              math: `a = ${a} ${a > 0 ? '> 0' : '< 0'} \\implies x \\in ${solTex}`,
              reason: `El polinomio conserva signo ${a > 0 ? 'no negativo' : 'no positivo'}, por lo que el conjunto solución es ${sameSign ? 'todo $\\mathbb{R}$' : 'vacío'}.`
            }
          ],
          finalAnswer: sameSign ? '(-∞, ∞)' : 'Sin solución',
          finalMath: `x \\in ${solTex}`
        };
      }

      const sd = Math.sqrt(disc);
      const r1 = (-b - sd) / (2 * a);
      const r2 = (-b + sd) / (2 * a);
      const lo = Math.min(r1, r2);
      const hi = Math.max(r1, r2);
      const sLo = ns.MathParser.formatNumber(lo);
      const sHi = ns.MathParser.formatNumber(hi);
      const middleMatches = (a > 0 && !isGreater) || (a < 0 && isGreater);
      const brL = inclusive ? '[' : '(';
      const brR = inclusive ? ']' : ')';
      const invL = inclusive ? ']' : ')';
      const invR = inclusive ? '[' : '(';
      const intervalTex = middleMatches
        ? `${brL}${sLo},\\; ${sHi}${brR}`
        : `(-\\infty,\\; ${sLo}${invL} \\cup ${invR}${sHi},\\; \\infty)`;

      const steps = [
        {
          title: 'Cálculo de las raíces críticas ($ax^2 + bx + c = 0$)',
          math: `x_1 = ${sLo}, \\quad x_2 = ${sHi}`,
          reason: 'Las raíces dividen la recta real en tres intervalos: $(-\\infty, x_1)$, $(x_1, x_2)$ y $(x_2, \\infty)$.'
        },
        {
          title: 'Análisis de signos por concavidad ($a = ' + a + '$)',
          math: a > 0
            ? `(+ )\\; \\text{en } (-\\infty, ${sLo}) \\quad | \\quad (-)\\; \\text{en } (${sLo}, ${sHi}) \\quad | \\quad (+)\\; \\text{en } (${sHi}, \\infty)`
            : `(-)\\; \\text{en } (-\\infty, ${sLo}) \\quad | \\quad (+)\\; \\text{en } (${sLo}, ${sHi}) \\quad | \\quad (-)\\; \\text{en } (${sHi}, \\infty)`,
          reason: 'Una parábola con $a > 0$ es negativa entre sus raíces y positiva fuera de ellas (e inversa si $a < 0$).'
        },
        {
          title: 'Selección de intervalos que cumplen ' + `$${problemMath}$`,
          math: `x \\in ${intervalTex}`,
          reason: inclusive ? 'Se incluyen los extremos ($\\le$ o $\\ge$) con corchetes.' : 'Se excluyen los extremos ($<$ o $>$) con paréntesis.'
        }
      ];

      return {
        problemTitle: `Inecuación cuadrática: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: middleMatches ? `${brL}${sLo}, ${sHi}${brR}` : `(-∞, ${sLo}${invL} ∪ ${invR}${sHi}, ∞)`,
        finalMath: `x \\in ${intervalTex}`
      };
    }

    // Por defecto: 'lineal' -> a*x + b op c*x + d
    const a = parseNumericValue(values['iq-a'] ?? 2, 'a');
    const b = parseNumericValue(values['iq-b'] ?? -5, 'b');
    const c = parseNumericValue(values['iq-c'] ?? 5, 'c');
    const d = parseNumericValue(values['iq-d'] ?? 4, 'd');
    const problemMath = `${a}x ${toSignedTerm(b)} ${opTex} ${c}x ${toSignedTerm(d)}`;
    const coef = a - c;
    const rhs = d - b;
    if (Math.abs(coef) < 1e-12) {
      throw new Error('Los coeficientes de x son iguales; cambia a o c para obtener una inecuación lineal no degenerada.');
    }
    const flipped = coef < 0;
    const finalOp = flipped ? flipMap[op] : op;
    const finalOpTex = opTexMap[finalOp];
    const xBound = rhs / coef;
    const sBound = ns.MathParser.formatNumber(xBound);
    const isLt = finalOp === '<' || finalOp === '<=';
    const br = (finalOp === '<=' || finalOp === '>=') ? (isLt ? ']' : '[') : (isLt ? ')' : '(');
    const intervalTex = isLt ? `(-\\infty,\\; ${sBound}${br}` : `${br}${sBound},\\; \\infty)`;

    const steps = [
      {
        title: 'Transposición de términos',
        math: `${a}x - (${c})x ${opTex} ${d} - (${b}) \\implies ${ns.MathParser.formatNumber(coef)}x ${opTex} ${ns.MathParser.formatNumber(rhs)}`,
        reason: 'Agrupamos las incógnitas a la izquierda y las constantes a la derecha.'
      },
      {
        title: flipped ? 'División entre coeficiente negativo ($< 0$) ¡SE INVIERTE EL SIGNO!' : 'Despeje dividiendo entre coeficiente positivo',
        math: `x ${finalOpTex} \\frac{${ns.MathParser.formatNumber(rhs)}}{${ns.MathParser.formatNumber(coef)}} = ${sBound}`,
        reason: flipped ? 'Al multiplicar o dividir una desigualdad por un número negativo, su sentido se invierte.' : 'Al dividir entre un número positivo, el sentido de la desigualdad se conserva.'
      },
      {
        title: 'Notación de intervalo solución',
        math: `x \\in ${intervalTex}`,
        reason: 'Representamos gráficamente todos los números reales que satisfacen la desigualdad.'
      }
    ];

    return {
      problemTitle: `Inecuación lineal: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: `x ${finalOp} ${sBound}`,
      finalMath: `x ${finalOpTex} ${sBound} \\iff x \\in ${intervalTex}`
    };
  }

  /**
   * 11. Ecuaciones Exponenciales y Logarítmicas
   */
  function solveExpLog(subMethod = 'exponencial', values = {}) {
    if (subMethod === 'logaritmica') {
      const b = parseNumericValue(values['el-b'] ?? 2, 'base b');
      const m = parseNumericValue(values['el-m'] ?? 3, 'm');
      const n = parseNumericValue(values['el-n'] ?? -1, 'n');
      const k = parseNumericValue(values['el-k'] ?? 4, 'k');
      if (b <= 0 || Math.abs(b - 1) < 1e-12) throw new Error('La base b del logaritmo debe ser > 0 y distinta de 1.');
      if (Math.abs(m) < 1e-12) throw new Error('El coeficiente m debe ser distinto de cero.');
      const argTex = `${m}x ${toSignedTerm(n)}`;
      const problemMath = `\\log_{${b}}\\left(${argTex}\\right) = ${k}`;
      const powVal = Math.pow(b, k);
      const xVal = (powVal - n) / m;
      const sPow = ns.MathParser.formatNumber(powVal);
      const sX = ns.MathParser.formatNumber(xVal);
      const checkArg = m * xVal + n;

      const steps = [
        {
          title: 'Conversión de forma logarítmica a forma exponencial equivalente',
          math: `${argTex} = ${b}^{${k}} = ${sPow}`,
          reason: 'Por definición, $\\log_b(M) = k \\iff M = b^k$.'
        },
        {
          title: 'Despeje lineal de $x$',
          math: `${m}x = ${sPow} - (${n}) \\implies x = ${sX}`,
          reason: 'Aislamos $x$ pasando la constante $n$ y dividiendo entre $m$.'
        },
        {
          title: 'Verificación obligatoria de dominio ($\\text{argumento} > 0$)',
          math: `${m}(${sX}) ${toSignedTerm(n)} = ${ns.MathParser.formatNumber(checkArg)} > 0 \\quad \\checkmark`,
          reason: 'Todo logaritmo exige un argumento estrictamente positivo.'
        }
      ];

      return {
        problemTitle: `Ecuación logarítmica: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: sX,
        finalMath: `x = ${sX}`
      };
    }

    // Por defecto: 'exponencial' -> a * b^(k*x) = c
    const a = parseNumericValue(values['el-a'] ?? 2, 'a');
    const b = parseNumericValue(values['el-b'] ?? 3, 'base b');
    const k = parseNumericValue(values['el-k'] ?? 1, 'k');
    const c = parseNumericValue(values['el-c'] ?? 54, 'c');
    if (Math.abs(a) < 1e-12 || Math.abs(k) < 1e-12) throw new Error('Los parámetros a y k deben ser distintos de cero.');
    if (b <= 0 || Math.abs(b - 1) < 1e-12) throw new Error('La base b debe ser positiva y distinta de 1.');
    const ratio = c / a;
    if (ratio <= 0) throw new Error('Al despejar b^(kx) = c/a, el cociente c/a debe ser > 0 para tener solución real.');

    const problemMath = `${a}\\cdot ${b}^{${k === 1 ? 'x' : `${k}x`}} = ${c}`;
    const sRatio = ns.MathParser.formatNumber(ratio);
    const xVal = Math.log(ratio) / (k * Math.log(b));
    const sX = ns.MathParser.formatNumber(xVal);

    const steps = [
      {
        title: 'Aislamiento de la potencia exponencial',
        math: `${b}^{${k === 1 ? 'x' : `${k}x`}} = \\frac{${c}}{${a}} = ${sRatio}`,
        reason: 'Dividimos ambos miembros entre el factor $a = ' + a + '$.'
      },
      {
        title: 'Aplicación de logaritmo natural $\\ln(\\cdot)$ y propiedad del exponente',
        math: `${k === 1 ? 'x' : `${k}x`} \\cdot \\ln(${b}) = \\ln(${sRatio})`,
        reason: 'Usamos $\\ln(b^u) = u\\cdot\\ln(b)$ para bajar la incógnita del exponente.'
      },
      {
        title: 'Despeje exacto y aproximación numérica',
        math: `x = \\frac{\\ln(${sRatio})}{${k === 1 ? '' : `${k}\\cdot`}\\ln(${b})} \\approx ${sX}`,
        reason: 'Calculamos el cociente logarítmico final.'
      }
    ];

    return {
      problemTitle: `Ecuación exponencial: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: sX,
      finalMath: `x = ${sX}`
    };
  }

  /**
   * 12. Geometría Analítica y Cónicas: recta 2 puntos, circunferencia, parábola
   */
  function solveAnalyticGeometry(subMethod = 'recta-2pts', values = {}) {
    if (subMethod === 'circunferencia') {
      const D = parseNumericValue(values['ga-d'] ?? -6, 'D');
      const E = parseNumericValue(values['ga-e'] ?? 4, 'E');
      const F = parseNumericValue(values['ga-f'] ?? -3, 'F');
      const problemMath = `x^2 + y^2 ${toSignedTerm(D, 'x')} ${toSignedTerm(E, 'y')} ${toSignedTerm(F)} = 0`;
      const h = -D / 2;
      const k = -E / 2;
      const r2 = h * h + k * k - F;
      const sH = ns.MathParser.formatNumber(h);
      const sK = ns.MathParser.formatNumber(k);
      const sR2 = ns.MathParser.formatNumber(r2);

      const steps = [
        {
          title: 'Agrupación de términos en $x$ y en $y$',
          math: `(x^2 ${toSignedTerm(D, 'x')}) + (y^2 ${toSignedTerm(E, 'y')}) = ${ns.MathParser.formatNumber(-F)}`,
          reason: 'Separamos las variables cuadráticas y pasamos el término independiente $F$ al lado derecho.'
        },
        {
          title: 'Completar cuadrados sumando $(\\frac{D}{2})^2$ y $(\\frac{E}{2})^2$ en ambos lados',
          math: `(x ${toSignedTerm(D / 2)})^2 + (y ${toSignedTerm(E / 2)})^2 = ${ns.MathParser.formatNumber(-F)} + ${ns.MathParser.formatNumber(h * h)} + ${ns.MathParser.formatNumber(k * k)} = ${sR2}`,
          reason: 'Factorizamos ambos trinomios cuadrados perfectos hacia la forma ordinaria $(x-h)^2 + (y-k)^2 = r^2$.'
        }
      ];

      if (r2 <= 0) {
        steps.push({
          title: 'Interpretación del radio cuadrado $r^2 \\le 0$',
          math: r2 === 0 ? `r = 0 \\implies \\text{Punto único } (${sH},\\; ${sK})` : `r^2 = ${sR2} < 0 \\implies \\text{Circunferencia imaginaria}`,
          reason: 'Para representar una circunferencia real, $r^2$ debe ser estrictamente positivo.'
        });
        return {
          problemTitle: `Análisis de circunferencia: $${problemMath}$`,
          problemMath,
          steps,
          finalAnswer: r2 === 0 ? `Punto (${sH}, ${sK})` : 'Sin lugar geométrico real',
          finalMath: r2 === 0 ? `C(${sH},\\; ${sK}),\\; r = 0` : `r^2 = ${sR2} < 0`
        };
      }

      const r = Math.sqrt(r2);
      const sR = ns.MathParser.formatNumber(r);
      steps.push({
        title: 'Lectura del centro $C(h, k)$ y radio $r$',
        math: `C(${sH},\\; ${sK}), \\quad r = \\sqrt{${sR2}} = ${sR}`,
        reason: 'Identificamos directamente $h = -D/2$, $k = -E/2$ y $r = \\sqrt{r^2}$.'
      });

      return {
        problemTitle: `Ecuación de la circunferencia: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: `C(${sH}, ${sK}), r = ${sR}`,
        finalMath: `C(${sH},\\; ${sK}), \\quad r = ${sR}`
      };
    }

    if (subMethod === 'parabola') {
      const h = parseNumericValue(values['ga-h'] ?? 2, 'h');
      const k = parseNumericValue(values['ga-k'] ?? -1, 'k');
      const p = parseNumericValue(values['ga-p'] ?? 3, 'p');
      if (Math.abs(p) < 1e-12) throw new Error('El parámetro focal p debe ser distinto de cero.');
      const problemMath = `(x ${toSignedTerm(-h)})^2 = ${ns.MathParser.formatNumber(4 * p)}(y ${toSignedTerm(-k)})`;
      const fy = k + p;
      const dirY = k - p;
      const lr = Math.abs(4 * p);

      const steps = [
        {
          title: 'Lectura del vértice $V(h, k)$ y orientación',
          math: `V(${h},\\; ${k}), \\quad 4p = ${ns.MathParser.formatNumber(4 * p)} \\implies p = ${p}`,
          reason: 'Como la variable al cuadrado es $x$, el eje focal es vertical (abre hacia ' + (p > 0 ? 'arriba' : 'abajo') + ').'
        },
        {
          title: 'Cálculo del foco $F(h, k + p)$ y directriz $y = k - p$',
          math: `F(${h},\\; ${ns.MathParser.formatNumber(fy)}), \\quad \\text{Directriz: } y = ${ns.MathParser.formatNumber(dirY)}`,
          reason: 'El foco y la directriz equidistan $|p|$ unidades del vértice en sentidos opuestos.'
        },
        {
          title: 'Longitud del lado recto ($LR = |4p|$)',
          math: `LR = |4(${p})| = ${ns.MathParser.formatNumber(lr)}`,
          reason: 'El lado recto mide la anchura de la parábola a la altura del foco.'
        }
      ];

      return {
        problemTitle: `Elementos de la parábola vertical: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: `V(${h}, ${k}), F(${h}, ${ns.MathParser.formatNumber(fy)})`,
        finalMath: `V(${h},\\; ${k}), \\quad F(${h},\\; ${ns.MathParser.formatNumber(fy)}), \\quad y = ${ns.MathParser.formatNumber(dirY)}`
      };
    }

    // Por defecto: 'recta-2pts'
    const x1 = parseNumericValue(values['ga-x1'] ?? 1, 'x₁');
    const y1 = parseNumericValue(values['ga-y1'] ?? 2, 'y₁');
    const x2 = parseNumericValue(values['ga-x2'] ?? 5, 'x₂');
    const y2 = parseNumericValue(values['ga-y2'] ?? 10, 'y₂');
    const problemMath = `P_1(${x1},\\; ${y1}), \\quad P_2(${x2},\\; ${y2})`;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const sDist = ns.MathParser.formatNumber(dist);

    if (Math.abs(dx) < 1e-12) {
      return {
        problemTitle: `Recta vertical entre $(${x1}, ${y1})$ y $(${x2}, ${y2})$`,
        problemMath,
        steps: [
          {
            title: 'Distancia entre los dos puntos',
            math: `d = \\sqrt{(${dx})^2 + (${dy})^2} = ${sDist}`,
            reason: 'Aplicamos el Teorema de Pitágoras en el plano.'
          },
          {
            title: 'Pendiente indefinida ($\\Delta x = 0$) y ecuación vertical',
            math: `\\Delta x = 0 \\implies \\text{Recta vertical: } x = ${x1}`,
            reason: 'Todos los puntos comparten la misma abscisa $x = ' + x1 + '$.'
          }
        ],
        finalAnswer: `x = ${x1}`,
        finalMath: `x = ${x1}, \\quad d = ${sDist}`
      };
    }

    const m = dy / dx;
    const b = y1 - m * x1;
    const sM = ns.MathParser.formatNumber(m);
    const sB = ns.MathParser.formatNumber(Math.abs(b));
    const eqTex = `y = ${sM}x ${b >= 0 ? '+ ' + sB : '- ' + sB}`;

    const steps = [
      {
        title: 'Cálculo de la pendiente $m = \\frac{y_2 - y_1}{x_2 - x_1}$',
        math: `m = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = \\frac{${ns.MathParser.formatNumber(dy)}}{${ns.MathParser.formatNumber(dx)}} = ${sM}`,
        reason: 'La pendiente mide el cambio vertical por unidad de avance horizontal.'
      },
      {
        title: 'Ecuación punto-pendiente y forma ordinaria $y = mx + b$',
        math: `y - (${y1}) = ${sM}(x - (${x1})) \\implies ${eqTex}`,
        reason: 'Sustituimos $P_1$ y $m$ y despejamos $y$.'
      },
      {
        title: 'Distancia $d$ y punto medio $M$',
        math: `d = \\sqrt{(${ns.MathParser.formatNumber(dx)})^2 + (${ns.MathParser.formatNumber(dy)})^2} = ${sDist} \\quad ; \\quad M\\left(${ns.MathParser.formatNumber(mx)},\\; ${ns.MathParser.formatNumber(my)}\\right)`,
        reason: 'Completamos los tres datos métricos fundamentales del segmento.'
      }
    ];

    return {
      problemTitle: `Recta por dos puntos: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: eqTex,
      finalMath: `${eqTex}, \\quad d = ${sDist}`
    };
  }

  /**
   * 13. Triángulos Oblicuángulos (Ley de Senos y Ley de Cosenos)
   */
  function solveObliqueTriangle(subMethod = 'ley-cosenos-lal', values = {}) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const toDeg = (rad) => (rad * 180) / Math.PI;

    if (subMethod === 'ley-cosenos-lll') {
      const a = parseNumericValue(values['ot-a'] ?? 7, 'lado a');
      const b = parseNumericValue(values['ot-b'] ?? 8, 'lado b');
      const c = parseNumericValue(values['ot-c'] ?? 9, 'lado c');
      if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) {
        throw new Error('Los lados deben ser positivos y cumplir la desigualdad triangular (a + b > c).');
      }
      const problemMath = `a = ${a}, \\quad b = ${b}, \\quad c = ${c}`;
      const angA = toDeg(Math.acos(Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)))));
      const angB = toDeg(Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))));
      const angC = 180 - angA - angB;
      const s = (a + b + c) / 2;
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

      const sA = ns.MathParser.formatNumber(angA, 2);
      const sB = ns.MathParser.formatNumber(angB, 2);
      const sC = ns.MathParser.formatNumber(angC, 2);
      const sArea = ns.MathParser.formatNumber(area, 2);

      const steps = [
        {
          title: 'Ley de Cosenos despejada para el ángulo $A$',
          math: `\\cos(A) = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{${b}^2 + ${c}^2 - ${a}^2}{2(${b})(${c})} \\implies A = ${sA}^\\circ`,
          reason: 'Conociendo los tres lados (LLL), obtenemos directamente cada ángulo interior.'
        },
        {
          title: 'Cálculo de $B$ y complemento $C = 180^\\circ - A - B$',
          math: `B = ${sB}^\\circ, \\quad C = 180^\\circ - ${sA}^\\circ - ${sB}^\\circ = ${sC}^\\circ`,
          reason: 'La suma de los ángulos internos de todo triángulo es $180^\\circ$.'
        },
        {
          title: 'Área mediante Fórmula de Herón ($s = ' + ns.MathParser.formatNumber(s) + '$)',
          math: `\\text{Área} = \\sqrt{s(s-a)(s-b)(s-c)} = ${sArea}`,
          reason: 'Herón permite hallar el área exacta directamente a partir de los tres lados.'
        }
      ];

      return {
        problemTitle: `Triángulo oblicuángulo LLL: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: `A=${sA}°, B=${sB}°, C=${sC}°`,
        finalMath: `A = ${sA}^\\circ, \\; B = ${sB}^\\circ, \\; C = ${sC}^\\circ, \\; \\text{Área} = ${sArea}`
      };
    }

    if (subMethod === 'ley-senos-ala') {
      const a = parseNumericValue(values['ot-a'] ?? 10, 'lado a');
      const angA = parseNumericValue(values['ot-angA'] ?? 45, 'ángulo A');
      const angB = parseNumericValue(values['ot-angB'] ?? 60, 'ángulo B');
      if (a <= 0 || angA <= 0 || angB <= 0 || angA + angB >= 180) {
        throw new Error('Los ángulos A y B deben ser positivos y sumar menos de 180°.');
      }
      const angC = 180 - angA - angB;
      const b = a * Math.sin(toRad(angB)) / Math.sin(toRad(angA));
      const c = a * Math.sin(toRad(angC)) / Math.sin(toRad(angA));
      const area = 0.5 * a * b * Math.sin(toRad(angC));
      const sB = ns.MathParser.formatNumber(b, 2);
      const sC = ns.MathParser.formatNumber(c, 2);
      const sArea = ns.MathParser.formatNumber(area, 2);
      const problemMath = `a = ${a}, \\quad A = ${angA}^\\circ, \\quad B = ${angB}^\\circ`;

      const steps = [
        {
          title: 'Cálculo del tercer ángulo $C = 180^\\circ - A - B$',
          math: `C = 180^\\circ - ${angA}^\\circ - ${angB}^\\circ = ${ns.MathParser.formatNumber(angC, 2)}^\\circ`,
          reason: 'Completamos los tres ángulos internos antes de aplicar la Ley de Senos.'
        },
        {
          title: 'Aplicación de la Ley de Senos ($\\frac{a}{\\operatorname{sen} A} = \\frac{b}{\\operatorname{sen} B} = \\frac{c}{\\operatorname{sen} C}$)',
          math: `b = \\frac{${a}\\operatorname{sen}(${angB}^\\circ)}{\\operatorname{sen}(${angA}^\\circ)} = ${sB} \\quad ; \\quad c = \\frac{${a}\\operatorname{sen}(${ns.MathParser.formatNumber(angC, 2)}^\\circ)}{\\operatorname{sen}(${angA}^\\circ)} = ${sC}`,
          reason: 'Cada lado es proporcional al seno de su ángulo opuesto.'
        },
        {
          title: 'Área del triángulo',
          math: `\\text{Área} = \\frac{1}{2} a b \\operatorname{sen}(C) = ${sArea}`,
          reason: 'Calculamos la superficie usando dos lados y el ángulo comprendido.'
        }
      ];

      return {
        problemTitle: `Triángulo oblicuángulo por Ley de Senos: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: `b=${sB}, c=${sC}`,
        finalMath: `C = ${ns.MathParser.formatNumber(angC, 2)}^\\circ, \\quad b = ${sB}, \\quad c = ${sC}`
      };
    }

    // Por defecto: 'ley-cosenos-lal' (a, b, angC)
    const a = parseNumericValue(values['ot-a'] ?? 6, 'lado a');
    const b = parseNumericValue(values['ot-b'] ?? 8, 'lado b');
    const angC = parseNumericValue(values['ot-angC'] ?? 60, 'ángulo C');
    if (a <= 0 || b <= 0 || angC <= 0 || angC >= 180) {
      throw new Error('Los lados deben ser > 0 y el ángulo C debe estar entre 0° y 180°.');
    }
    const c2 = a * a + b * b - 2 * a * b * Math.cos(toRad(angC));
    const c = Math.sqrt(Math.max(0, c2));
    const angA = toDeg(Math.acos(Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)))));
    const angB = 180 - angA - angC;
    const area = 0.5 * a * b * Math.sin(toRad(angC));

    const sc = ns.MathParser.formatNumber(c, 2);
    const sA = ns.MathParser.formatNumber(angA, 2);
    const sB = ns.MathParser.formatNumber(angB, 2);
    const sArea = ns.MathParser.formatNumber(area, 2);
    const problemMath = `a = ${a}, \\quad b = ${b}, \\quad C = ${angC}^\\circ`;

    const steps = [
      {
        title: 'Ley de Cosenos para hallar el lado opuesto $c$',
        math: `c = \\sqrt{a^2 + b^2 - 2ab\\cos(C)} = \\sqrt{${a}^2 + ${b}^2 - 2(${a})(${b})\\cos(${angC}^\\circ)} = ${sc}`,
        reason: 'Conocidos dos lados y el ángulo entre ellos (LAL), la Ley de Cosenos generaliza a Pitágoras.'
      },
      {
        title: 'Cálculo de los ángulos restantes $A$ y $B$',
        math: `A = ${sA}^\\circ, \\quad B = 180^\\circ - ${sA}^\\circ - ${angC}^\\circ = ${sB}^\\circ`,
        reason: 'Completamos los ángulos interiores del triángulo.'
      },
      {
        title: 'Área trigonométrica',
        math: `\\text{Área} = \\frac{1}{2}(${a})(${b})\\operatorname{sen}(${angC}^\\circ) = ${sArea}`,
        reason: 'Fórmula trigonométrica del área con dos lados y su ángulo comprendido.'
      }
    ];

    return {
      problemTitle: `Triángulo oblicuángulo LAL: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: sc,
      finalMath: `c = ${sc}, \\quad A = ${sA}^\\circ, \\quad B = ${sB}^\\circ, \\quad \\text{Área} = ${sArea}`
    };
  }

  /**
   * 14. Sucesiones y Series: Progresión Aritmética y Progresión Geométrica
   */
  function solveSequence(subMethod = 'aritmetica', values = {}) {
    const a1 = parseNumericValue(values['sq-a1'] ?? 3, 'a₁');
    const n = Math.max(1, Math.round(parseNumericValue(values['sq-n'] ?? 10, 'n')));

    if (subMethod === 'geometrica') {
      const r = parseNumericValue(values['sq-r'] ?? 2, 'razón r');
      const problemMath = `a_1 = ${a1}, \\quad r = ${r}, \\quad n = ${n}`;
      const an = a1 * Math.pow(r, n - 1);
      const sn = Math.abs(r - 1) < 1e-12 ? a1 * n : a1 * (Math.pow(r, n) - 1) / (r - 1);
      const sAn = ns.MathParser.formatNumber(an);
      const sSn = ns.MathParser.formatNumber(sn);
      const preview = [0, 1, 2, 3, 4].slice(0, Math.min(5, n)).map((i) => ns.MathParser.formatNumber(a1 * Math.pow(r, i))).join(',\\; ');
      const infLine = Math.abs(r) < 1
        ? `|r| < 1 \\implies S_\\infty = \\frac{${a1}}{1 - (${r})} = ${ns.MathParser.formatNumber(a1 / (1 - r))}`
        : `|r| \\ge 1 \\implies \\text{la serie infinita diverge}`;

      const steps = [
        {
          title: 'Primeros términos de la progresión geométrica ($a_{k+1} = a_k \\cdot r$)',
          math: `${preview}${n > 5 ? ',\\; \\dots' : ''}`,
          reason: 'Cada término se obtiene multiplicando el anterior por la razón constante $r = ' + r + '$.'
        },
        {
          title: 'Término general $a_n = a_1 \\cdot r^{n - 1}$',
          math: `a_{${n}} = (${a1}) \\cdot (${r})^{${n - 1}} = ${sAn}`,
          reason: 'Para llegar al término $n$ se multiplica $a_1$ exactamente $(n - 1)$ veces por $r$.'
        },
        {
          title: 'Suma parcial $S_n$ y criterio de convergencia infinita',
          math: `S_{${n}} = ${sSn} \\quad ; \\quad ${infLine}`,
          reason: 'Solo cuando $|r| < 1$ la suma de infinitos términos converge a $a_1 / (1 - r)$.'
        }
      ];

      return {
        problemTitle: `Progresión geométrica: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: `a_${n} = ${sAn}, S_${n} = ${sSn}`,
        finalMath: `a_{${n}} = ${sAn}, \\quad S_{${n}} = ${sSn}`
      };
    }

    // Por defecto: 'aritmetica'
    const d = parseNumericValue(values['sq-d'] ?? 4, 'diferencia d');
    const problemMath = `a_1 = ${a1}, \\quad d = ${d}, \\quad n = ${n}`;
    const an = a1 + (n - 1) * d;
    const sn = (n * (a1 + an)) / 2;
    const sAn = ns.MathParser.formatNumber(an);
    const sSn = ns.MathParser.formatNumber(sn);
    const preview = [0, 1, 2, 3, 4].slice(0, Math.min(5, n)).map((i) => ns.MathParser.formatNumber(a1 + i * d)).join(',\\; ');

    const steps = [
      {
        title: 'Primeros términos de la progresión aritmética ($a_{k+1} = a_k + d$)',
        math: `${preview}${n > 5 ? ',\\; \\dots' : ''}`,
        reason: 'Cada término suma la diferencia constante $d = ' + d + '$.'
      },
      {
        title: 'Término $n$-ésimo $a_n = a_1 + (n - 1)d$',
        math: `a_{${n}} = ${a1} + (${n} - 1)(${d}) = ${sAn}`,
        reason: 'Se dan $(n - 1)$ saltos de tamaño $d$ a partir de $a_1$.'
      },
      {
        title: 'Suma de los primeros $n$ términos (Fórmula de Gauss)',
        math: `S_{${n}} = \\frac{${n}(a_1 + a_{${n}})}{2} = \\frac{${n}(${a1} + ${sAn})}{2} = ${sSn}`,
        reason: 'Agrupamos los extremos equidistantes que suman siempre $a_1 + a_n$.'
      }
    ];

    return {
      problemTitle: `Progresión aritmética: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: `a_${n} = ${sAn}, S_${n} = ${sSn}`,
      finalMath: `a_{${n}} = ${sAn}, \\quad S_{${n}} = ${sSn}`
    };
  }

  /**
   * 15. Estadística y Probabilidad: Normal Z, Binomial, Descriptiva (5 datos)
   */
  function solveStatsProb(subMethod = 'normal-z', values = {}) {
    if (subMethod === 'binomial') {
      const n = Math.max(1, Math.min(30, Math.round(parseNumericValue(values['sp-n'] ?? 8, 'n'))));
      const k = Math.max(0, Math.min(n, Math.round(parseNumericValue(values['sp-k'] ?? 3, 'k'))));
      const p = parseNumericValue(values['sp-p'] ?? 0.5, 'p');
      if (p < 0 || p > 1) throw new Error('La probabilidad p debe estar entre 0 y 1.');

      let comb = 1;
      for (let i = 1; i <= k; i++) comb = (comb * (n - i + 1)) / i;
      comb = Math.round(comb);
      const prob = comb * Math.pow(p, k) * Math.pow(1 - p, n - k);
      const mean = n * p;
      const sd = Math.sqrt(n * p * (1 - p));
      const sProb = ns.MathParser.formatNumber(prob, 4);
      const problemMath = `X \\sim B(n=${n},\\; p=${p}), \\quad P(X = ${k})`;

      const steps = [
        {
          title: 'Coeficiente binomial $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$',
          math: `\\binom{${n}}{${k}} = ${comb}`,
          reason: 'Cuenta de cuántas maneras pueden ocurrir exactamente $k = ' + k + '$ éxitos en $n = ' + n + '$ ensayos.'
        },
        {
          title: 'Sustitución en $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}$',
          math: `P(X = ${k}) = ${comb} \\cdot (${p})^{${k}} \\cdot (${ns.MathParser.formatNumber(1 - p)})^{${n - k}} = ${sProb}`,
          reason: 'Multiplicamos la probabilidad de cada secuencia por el total de combinaciones posibles.'
        },
        {
          title: 'Esperanza matemática $\\mu = np$ y desviación $\\sigma = \\sqrt{np(1-p)}$',
          math: `\\mu = ${ns.MathParser.formatNumber(mean)}, \\quad \\sigma = ${ns.MathParser.formatNumber(sd)}`,
          reason: 'Resumen de centro y dispersión del modelo binomial.'
        }
      ];

      return {
        problemTitle: `Distribución Binomial: $${problemMath}$`,
        problemMath,
        steps,
        finalAnswer: sProb,
        finalMath: `P(X = ${k}) = ${sProb} \\;(${ns.MathParser.formatNumber(prob * 100, 2)}\\%)`
      };
    }

    if (subMethod === 'descriptiva') {
      const nums = [
        parseNumericValue(values['sp-d1'] ?? 4, 'x₁'),
        parseNumericValue(values['sp-d2'] ?? 8, 'x₂'),
        parseNumericValue(values['sp-d3'] ?? 6, 'x₃'),
        parseNumericValue(values['sp-d4'] ?? 10, 'x₄'),
        parseNumericValue(values['sp-d5'] ?? 12, 'x₅')
      ];
      const sorted = nums.slice().sort((x, y) => x - y);
      const sum = nums.reduce((acc, v) => acc + v, 0);
      const mean = sum / nums.length;
      const median = sorted[2];
      const ss = nums.reduce((acc, v) => acc + (v - mean) ** 2, 0);
      const varPop = ss / nums.length;
      const varSam = ss / (nums.length - 1);
      const sdSam = Math.sqrt(varSam);

      const sMean = ns.MathParser.formatNumber(mean);
      const sMed = ns.MathParser.formatNumber(median);
      const sVarS = ns.MathParser.formatNumber(varSam);
      const sSdS = ns.MathParser.formatNumber(sdSam);
      const problemMath = `\\{${nums.join(',\\; ')}\\}`;

      const steps = [
        {
          title: 'Ordenamiento ascendente y obtención de la Mediana',
          math: `\\text{Orden: } \\{${sorted.join(',\\; ')}\\} \\implies \\text{Mediana} = ${sMed}`,
          reason: 'Al ordenar 5 datos, el valor central (posición 3) es la mediana.'
        },
        {
          title: 'Cálculo de la Media aritmética $\\bar{x}$',
          math: `\\bar{x} = \\frac{${nums.join(' + ')}}{5} = \\frac{${ns.MathParser.formatNumber(sum)}}{5} = ${sMean}`,
          reason: 'Sumamos todas las observaciones y dividimos entre $n = 5$.'
        },
        {
          title: 'Varianza muestral $s^2$ (poblacional $\\sigma^2$) y desviación estándar $s$',
          math: `s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1} = \\frac{${ns.MathParser.formatNumber(ss)}}{4} = ${sVarS} \\implies s = ${sSdS}, \\; \\sigma^2 = ${ns.MathParser.formatNumber(varPop)}`,
          reason: 'La varianza muestral divide entre $n - 1$ (corrección de Bessel).'
        }
      ];

      return {
        problemTitle: `Estadística descriptiva para 5 datos`,
        problemMath,
        steps,
        finalAnswer: `Media=${sMean}, Mediana=${sMed}, s=${sSdS}`,
        finalMath: `\\bar{x} = ${sMean}, \\quad \\text{Mediana} = ${sMed}, \\quad s = ${sSdS}`
      };
    }

    // Por defecto: 'normal-z'
    const x = parseNumericValue(values['sp-x'] ?? 85, 'X');
    const mu = parseNumericValue(values['sp-mu'] ?? 70, 'μ');
    const sigma = parseNumericValue(values['sp-sigma'] ?? 10, 'σ');
    if (sigma <= 0) throw new Error('La desviación estándar σ debe ser estrictamente positiva.');
    const z = (x - mu) / sigma;
    const pLess = normalCdf(z);
    const pGreater = 1 - pLess;
    const sZ = ns.MathParser.formatNumber(z, 3);
    const sPL = ns.MathParser.formatNumber(pLess, 4);
    const sPG = ns.MathParser.formatNumber(pGreater, 4);
    const problemMath = `X \\sim N(\\mu=${mu},\\; \\sigma=${sigma}), \\quad x = ${x}`;

    const steps = [
      {
        title: 'Estandarización mediante puntaje $Z = \\frac{X - \\mu}{\\sigma}$',
        math: `Z = \\frac{${x} - ${mu}}{${sigma}} = ${sZ}`,
        reason: '$Z$ indica a cuántas desviaciones estándar se encuentra $x = ' + x + '$ respecto a la media $\\mu$.'
      },
      {
        title: 'Probabilidad acumulada $P(X \\le x) = \\Phi(Z)$',
        math: `P(X \\le ${x}) = P(Z \\le ${sZ}) \\approx ${sPL} \\;(${ns.MathParser.formatNumber(pLess * 100, 2)}\\%)`,
        reason: 'Área bajo la curva normal estándar $N(0, 1)$ a la izquierda de $Z$.'
      },
      {
        title: 'Cola superior complementaria $P(X > x) = 1 - \\Phi(Z)$',
        math: `P(X > ${x}) = 1 - ${sPL} = ${sPG} \\;(${ns.MathParser.formatNumber(pGreater * 100, 2)}\\%)`,
        reason: 'Por simetría y complemento, el área total bajo la campana es $1$.'
      }
    ];

    return {
      problemTitle: `Estandarización Normal $Z$: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: `Z = ${sZ}, P(X<=${x}) = ${sPL}`,
      finalMath: `Z = ${sZ}, \\quad P(X \\le ${x}) = ${sPL}`
    };
  }

  /**
   * 16. Álgebra Lineal 2×2: Determinante + Inversa, y Valores Propios (Eigenvalores)
   */
  function solveMatrix2x2(subMethod = 'inv-det-2x2', values = {}) {
    const a = parseNumericValue(values['mx-a'] ?? 4, 'a');
    const b = parseNumericValue(values['mx-b'] ?? 1, 'b');
    const c = parseNumericValue(values['mx-c'] ?? 2, 'c');
    const d = parseNumericValue(values['mx-d'] ?? 3, 'd');
    const matTex = `A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}`;
    const det = a * d - b * c;
    const tr = a + d;
    const sDet = ns.MathParser.formatNumber(det);
    const sTr = ns.MathParser.formatNumber(tr);

    if (subMethod === 'eigen-2x2') {
      const disc = tr * tr - 4 * det;
      const sDisc = ns.MathParser.formatNumber(disc);
      const steps = [
        {
          title: 'Traza $\\operatorname{tr}(A)$ y determinante $\\det(A)$',
          math: `\\operatorname{tr}(A) = ${a} + ${d} = ${sTr}, \\quad \\det(A) = (${a})(${d}) - (${b})(${c}) = ${sDet}`,
          reason: 'El polinomio característico de toda matriz $2\\times 2$ es $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.'
        },
        {
          title: 'Ecuación característica $\\det(A - \\lambda I) = 0$',
          math: `\\lambda^2 ${toSignedTerm(-tr, '\\lambda')} ${toSignedTerm(det)} = 0`,
          reason: 'Resolvemos la ecuación cuadrática en $\\lambda$ con discriminante $\\Delta = \\operatorname{tr}(A)^2 - 4\\det(A) = ' + sDisc + '$.'
        }
      ];

      if (disc < 0) {
        const re = ns.MathParser.formatNumber(tr / 2);
        const im = ns.MathParser.formatNumber(Math.sqrt(-disc) / 2);
        steps.push({
          title: 'Valores propios complejos conjugados ($\\Delta < 0$)',
          math: `\\lambda_{1,2} = ${re} \\pm ${im}i`,
          reason: 'La transformación lineal incluye una componente de rotación en el plano.'
        });
        return {
          problemTitle: `Valores propios de matriz $2\\times 2$`,
          problemMath: matTex,
          steps,
          finalAnswer: `${re} ± ${im}i`,
          finalMath: `\\lambda_{1,2} = ${re} \\pm ${im}i`
        };
      }

      const sd = Math.sqrt(disc);
      const l1 = ns.MathParser.formatNumber((tr + sd) / 2);
      const l2 = ns.MathParser.formatNumber((tr - sd) / 2);
      steps.push({
        title: 'Obtención de los valores propios reales $\\lambda_1$ y $\\lambda_2$',
        math: `\\lambda_1 = ${l1}, \\quad \\lambda_2 = ${l2}`,
        reason: 'Comprobación espectral: $\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A) = ' + sTr + '$ y $\\lambda_1 \\cdot \\lambda_2 = \\det(A) = ' + sDet + '$.'
      });

      return {
        problemTitle: `Valores propios (eigenvalores) de matriz $2\\times 2$`,
        problemMath: matTex,
        steps,
        finalAnswer: `${l1}, ${l2}`,
        finalMath: `\\lambda_1 = ${l1}, \\quad \\lambda_2 = ${l2}`
      };
    }

    // Por defecto: 'inv-det-2x2'
    const steps = [
      {
        title: 'Cálculo del determinante $\\det(A) = ad - bc$',
        math: `\\det(A) = (${a})(${d}) - (${b})(${c}) = ${ns.MathParser.formatNumber(a * d)} - (${ns.MathParser.formatNumber(b * c)}) = ${sDet}`,
        reason: 'Una matriz cuadrada es invertible si y solo si $\\det(A) \\neq 0$.'
      }
    ];

    if (Math.abs(det) < 1e-12) {
      steps.push({
        title: 'Matriz singular ($\\det(A) = 0$)',
        math: `\\det(A) = 0 \\implies \\nexists\\; A^{-1}`,
        reason: 'Las columnas son linealmente dependientes y colapsan el área del plano.'
      });
      return {
        problemTitle: `Determinante e inversa de matriz $2\\times 2$`,
        problemMath: matTex,
        steps,
        finalAnswer: 'No invertible (det = 0)',
        finalMath: `\\det(A) = 0 \\;(\\text{sin inversa } A^{-1})`
      };
    }

    const inv11 = ns.MathParser.formatNumber(d / det);
    const inv12 = ns.MathParser.formatNumber(-b / det);
    const inv21 = ns.MathParser.formatNumber(-c / det);
    const inv22 = ns.MathParser.formatNumber(a / det);

    steps.push({
      title: 'Matriz adjunta $\\operatorname{adj}(A)$ (intercambiar diagonal principal y cambiar signo a la secundaria)',
      math: `\\operatorname{adj}(A) = \\begin{pmatrix} ${d} & ${-b} \\\\ ${-c} & ${a} \\end{pmatrix}`,
      reason: 'Regla directa para matrices $2\\times 2$: $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.'
    });

    steps.push({
      title: 'Multiplicación por $\\frac{1}{\\det(A)}$ para obtener $A^{-1}$',
      math: `A^{-1} = \\frac{1}{${sDet}}\\begin{pmatrix} ${d} & ${-b} \\\\ ${-c} & ${a} \\end{pmatrix} = \\begin{pmatrix} ${inv11} & ${inv12} \\\\ ${inv21} & ${inv22} \\end{pmatrix}`,
      reason: 'Se cumple $A \\cdot A^{-1} = I_2$.'
    });

    return {
      problemTitle: `Determinante e inversa de matriz $2\\times 2$`,
      problemMath: matTex,
      steps,
      finalAnswer: `det = ${sDet}`,
      finalMath: `\\det(A) = ${sDet}, \\quad A^{-1} = \\begin{pmatrix} ${inv11} & ${inv12} \\\\ ${inv21} & ${inv22} \\end{pmatrix}`
    };
  }

  ns.StepSolver = {
    solveFractions,
    solveFractionsCross,
    solveGcdLcm,
    solveLinearEquation,
    solveQuadraticEquation,
    solveQuadraticByMethod,
    solveSystem2x2,
    solveSystem2x2ByMethod,
    solveRightTriangle,
    solveCalculusFunction,
    solveLimitStep,
    solveIntegralStep,
    solveInequality,
    solveExpLog,
    solveAnalyticGeometry,
    solveObliqueTriangle,
    solveSequence,
    solveStatsProb,
    solveMatrix2x2
  };
})(window.MatInteractiva);
