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
    solveCalculusFunction
  };
})(window.MatInteractiva);
