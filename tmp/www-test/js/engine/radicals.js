/* ==========================================================================
   MATETIC - Motor de Radicales, Racionalización y Conjugado
   Archivo: js/engine/radicals.js
   Sin dependencias externas. Simplifica radicales y resuelve paso a paso
   racionalización de monomio, binomio con uno o dos radicales, raíz cúbica
   y racionalización del numerador para límites 0/0.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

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

  function parseIntField(v, label) {
    const n = Math.round(Number(v));
    if (!isFinite(n)) throw new Error(`Ingresa un entero válido para ${label}.`);
    return n;
  }

  /**
   * Extrae potencias k-ésimas perfectas de n: n = (out^index) * inside
   */
  function extractPerfectPower(n, index = 2) {
    const absN = Math.abs(Math.round(n));
    if (absN <= 1) return { outside: absN, inside: 1 };
    let outside = 1;
    let rem = absN;
    let d = 2;
    while (d * d <= rem) {
      let count = 0;
      while (rem % d === 0) {
        rem /= d;
        count++;
      }
      const groups = Math.floor(count / index);
      const leftover = count % index;
      if (groups > 0) outside *= Math.pow(d, groups);
      if (leftover > 0) rem *= Math.pow(d, leftover);
      // Evitar ciclo si rem volvió a incluir d: factorizar ordenadamente
      break;
    }
    // Factorización prima limpia y exacta
    const factors = new Map();
    let x = absN;
    for (let p = 2; p * p <= x; p++) {
      while (x % p === 0) {
        factors.set(p, (factors.get(p) || 0) + 1);
        x /= p;
      }
    }
    if (x > 1) factors.set(x, (factors.get(x) || 0) + 1);

    outside = 1;
    let inside = 1;
    const factorParts = [];
    for (const [p, exp] of factors.entries()) {
      factorParts.push(exp > 1 ? `${p}^{${exp}}` : `${p}`);
      const g = Math.floor(exp / index);
      const r = exp % index;
      if (g > 0) outside *= Math.pow(p, g);
      if (r > 0) inside *= Math.pow(p, r);
    }
    return { outside, inside, factorLatex: factorParts.join(' \\cdot ') || String(absN) };
  }

  function formatRootLatex(rad, index = 2) {
    if (rad === 1) return '1';
    return index === 2 ? `\\sqrt{${rad}}` : `\\sqrt[${index}]{${rad}}`;
  }

  function formatRootCas(rad, index = 2) {
    if (rad === 1) return '1';
    return index === 2 ? `sqrt(${rad})` : index === 3 ? `cbrt(${rad})` : `(${rad})^(1/${index})`;
  }

  function formatCoefRootLatex(coef, rad, index = 2) {
    if (rad === 1) return String(coef);
    const rootTex = formatRootLatex(rad, index);
    if (coef === 1) return rootTex;
    if (coef === -1) return `-${rootTex}`;
    return `${coef}${rootTex}`;
  }

  function formatCoefRootCas(coef, rad, index = 2) {
    if (rad === 1) return String(coef);
    const rootCas = formatRootCas(rad, index);
    if (coef === 1) return rootCas;
    if (coef === -1) return `-${rootCas}`;
    return `${coef}*${rootCas}`;
  }

  /**
   * 1. Simplificación de un radical \sqrt[k]{n}
   */
  function simplifyRadical(nIn, indexIn = 2) {
    const n = parseIntField(nIn, 'radicando n');
    const index = Math.max(2, Math.min(4, parseIntField(indexIn, 'índice')));
    if (n <= 0) throw new Error('Ingresa un radicando entero positivo.');

    const { outside, inside, factorLatex } = extractPerfectPower(n, index);
    const origTex = formatRootLatex(n, index);
    const simpTex = formatCoefRootLatex(outside, inside, index);
    const simpCas = formatCoefRootCas(outside, inside, index);

    const steps = [
      {
        title: 'Descomposición prima del radicando',
        math: `${n} = ${factorLatex}`,
        reason: `Factorizamos $${n}$ en primos para identificar potencias múltiplos del índice $${index}$.`
      },
      {
        title: `Extracción de factores elevados a la potencia $${index}$`,
        math: inside === 1
          ? `${origTex} = \\sqrt[${index}]{${outside}^{${index}}} = ${outside}`
          : `${origTex} = ${formatRootLatex(Math.pow(outside, index), index)} \\cdot ${formatRootLatex(inside, index)} = ${simpTex}`,
        reason: outside > 1
          ? `Cada bloque de $${index}$ factores iguales sale de la raíz como un factor externo ($${outside}$).`
          : `Ningún factor primo aparece $${index}$ veces, por lo que el radical ya está en forma irreducible.`
      }
    ];

    return {
      problemTitle: `Simplificación del radical $${origTex}$`,
      problemMath: origTex,
      steps,
      outside,
      inside,
      finalAnswer: simpCas,
      finalMath: `${origTex} = ${simpTex}`
    };
  }

  /**
   * 2. Racionalización de denominador monomio: N / (c * \sqrt[k]{b})
   */
  function rationalizeMonomial(numIn, coefIn = 1, radIn = 2, indexIn = 2) {
    const num = parseIntField(numIn, 'numerador');
    const coef = parseIntField(coefIn || 1, 'coeficiente');
    const rad = parseIntField(radIn, 'radicando b');
    const index = Math.max(2, Math.min(3, parseIntField(indexIn || 2, 'índice')));

    if (coef === 0 || rad <= 0) {
      throw new Error('El coeficiente debe ser distinto de cero y el radicando mayor que cero.');
    }

    const denOrigTex = formatCoefRootLatex(coef, rad, index);
    const problemMath = `\\frac{${num}}{${denOrigTex}}`;

    // Factor racionalizador: \sqrt[index]{rad^(index-1)}
    const factorRad = Math.pow(rad, index - 1);
    const simpFactor = extractPerfectPower(factorRad, index);
    const factorTex = index === 2 ? `\\sqrt{${rad}}` : `\\sqrt[3]{${rad}^2}`;

    const rawNumCoef = num * simpFactor.outside;
    let rawDen = coef * rad;
    let numCoef = rawNumCoef;
    if (rawDen < 0) {
      numCoef = -numCoef;
      rawDen = -rawDen;
    }

    const g = gcd(numCoef, rawDen);
    const simpNum = numCoef / g;
    const simpDen = rawDen / g;

    const numerLatex = formatCoefRootLatex(simpNum, simpFactor.inside, index);
    const numerCas = formatCoefRootCas(simpNum, simpFactor.inside, index);
    const finalLatex = simpDen === 1 ? numerLatex : `\\frac{${numerLatex}}{${simpDen}}`;
    const finalCas = simpDen === 1 ? numerCas : `(${numerCas})/${simpDen}`;

    const steps = [
      {
        title: 'Identificación del factor racionalizador del monomio',
        math: `\\text{Factor racionalizador: } ${factorTex}`,
        reason: index === 2
          ? `Multiplicar $\\sqrt{${rad}} \\cdot \\sqrt{${rad}} = ${rad}$ elimina la raíz cuadrada del denominador.`
          : `Para eliminar la raíz cúbica completamos el exponente a $3$: $\\sqrt[3]{${rad}} \\cdot \\sqrt[3]{${rad}^2} = ${rad}$.`
      },
      {
        title: 'Multiplicación del numerador y denominador por el factor',
        math: `${problemMath} \\cdot \\frac{${factorTex}}{${factorTex}} = \\frac{${num}${factorTex}}{${coef} \\cdot ${rad}} = \\frac{${formatCoefRootLatex(rawNumCoef, simpFactor.inside, index)}}{${coef * rad}}`,
        reason: 'Multiplicar por $\\frac{\\text{factor}}{\\text{factor}} = 1$ conserva el valor exacto de la expresión.'
      },
      {
        title: 'Simplificación final del cociente',
        math: finalLatex,
        reason: g > 1
          ? `Dividimos numerador y denominador entre $\\text{MCD}(${Math.abs(numCoef)}, ${rawDen}) = ${g}$.`
          : 'La fracción resultante ya es irreducible y no contiene raíces en el denominador.'
      }
    ];

    return {
      problemTitle: `Racionalización de denominador monomio: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: finalCas,
      finalMath: finalLatex,
      numericValue: num / (coef * Math.pow(rad, 1 / index))
    };
  }

  /**
   * 3. Racionalización de binomio por conjugado: N / (termA ± termB)
   * Soporta \sqrt{a} ± b, a ± \sqrt{b}, y dos radicales \sqrt{a} ± \sqrt{b}.
   */
  function rationalizeBinomial(numIn, aIn, bIn, sign = '-', aIsSqrt = true, bIsSqrt = true) {
    const num = parseIntField(numIn, 'numerador');
    const a = parseIntField(aIn, 'a');
    const b = parseIntField(bIn, 'b');
    const op = sign === '+' ? '+' : '-';
    const conjOp = op === '+' ? '-' : '+';

    if (aIsSqrt && a <= 0) throw new Error('El radicando a debe ser positivo.');
    if (bIsSqrt && b <= 0) throw new Error('El radicando b debe ser positivo.');

    const termALatex = aIsSqrt ? `\\sqrt{${a}}` : `${a}`;
    const termBLatex = bIsSqrt ? `\\sqrt{${b}}` : `${b}`;
    const termACas = aIsSqrt ? `sqrt(${a})` : `${a}`;
    const termBCas = bIsSqrt ? `sqrt(${b})` : `${b}`;

    const aSq = aIsSqrt ? a : a * a;
    const bSq = bIsSqrt ? b : b * b;
    const diff = aSq - bSq;

    if (diff === 0) {
      throw new Error('El denominador resulta en cero (a² = b²). Elige valores distintos.');
    }

    const denOrigTex = `${termALatex} ${op} ${termBLatex}`;
    const conjTex = `${termALatex} ${conjOp} ${termBLatex}`;
    const conjCas = `(${termACas} ${conjOp} ${termBCas})`;
    const problemMath = `\\frac{${num}}{${denOrigTex}}`;

    let simpNum = num;
    let simpDen = diff;
    if (simpDen < 0) {
      simpNum = -simpNum;
      simpDen = -simpDen;
    }
    const g = gcd(simpNum, simpDen);
    simpNum /= g;
    simpDen /= g;

    const topLatex = simpNum === 1
      ? conjTex
      : simpNum === -1
        ? `-\\left(${conjTex}\\right)`
        : `${simpNum}\\left(${conjTex}\\right)`;
    const topCas = simpNum === 1
      ? conjCas
      : simpNum === -1
        ? `-${conjCas}`
        : `${simpNum}*${conjCas}`;

    const finalLatex = simpDen === 1 ? topLatex : `\\frac{${topLatex}}{${simpDen}}`;
    const finalCas = simpDen === 1 ? topCas : `(${topCas})/${simpDen}`;

    const valA = aIsSqrt ? Math.sqrt(a) : a;
    const valB = bIsSqrt ? Math.sqrt(b) : b;
    const numericValue = num / (op === '+' ? valA + valB : valA - valB);

    const steps = [
      {
        title: 'Identificación del binomio conjugado',
        math: `\\text{Denominador: } ${denOrigTex} \\implies \\text{Conjugado: } ${conjTex}`,
        reason: 'El conjugado cambia únicamente el signo central para activar la diferencia de cuadrados $(u - v)(u + v) = u^2 - v^2$.'
      },
      {
        title: 'Multiplicación arriba y abajo por el conjugado',
        math: `${problemMath} \\cdot \\frac{${conjTex}}{${conjTex}} = \\frac{${num}\\left(${conjTex}\\right)}{(${termALatex})^2 - (${termBLatex})^2}`,
        reason: 'Dejamos factorizado el numerador y aplicamos diferencia de cuadrados en el denominador.'
      },
      {
        title: 'Eliminación de radicales en el denominador',
        math: `\\frac{${num}\\left(${conjTex}\\right)}{${aSq} - ${bSq}} = \\frac{${num}\\left(${conjTex}\\right)}{${diff}}`,
        reason: `Al elevar al cuadrado obtenemos números racionales: $(${termALatex})^2 = ${aSq}$ y $(${termBLatex})^2 = ${bSq}$.`
      },
      {
        title: 'Simplificación final',
        math: finalLatex,
        reason: g > 1
          ? `Simplificamos la fracción dividiendo entre $\\text{MCD}(${Math.abs(num)}, ${Math.abs(diff)}) = ${g}$.`
          : 'El denominador queda completamente racionalizado.'
      }
    ];

    return {
      problemTitle: `Racionalización por conjugado: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: finalCas,
      finalMath: finalLatex,
      numericValue
    };
  }

  /**
   * 4. Racionalización de denominador con raíz cúbica: N / (\sqrt[3]{a} ± \sqrt[3]{b}) o N / (\sqrt[3]{a} ± b)
   */
  function rationalizeCubic(numIn, aIn, bIn, sign = '-', aIsCbrt = true, bIsCbrt = true) {
    const num = parseIntField(numIn, 'numerador');
    const a = parseIntField(aIn, 'a');
    const b = parseIntField(bIn, 'b');
    const op = sign === '+' ? '+' : '-';

    if (a === 0 || b === 0) throw new Error('Ingresa valores enteros distintos de cero para a y b.');

    const uTex = aIsCbrt ? `\\sqrt[3]{${a}}` : `${a}`;
    const vTex = bIsCbrt ? `\\sqrt[3]{${b}}` : `${b}`;
    const uCube = aIsCbrt ? a : a * a * a;
    const vCube = bIsCbrt ? b : b * b * b;
    const denVal = op === '+' ? (uCube + vCube) : (uCube - vCube);

    if (denVal === 0) {
      throw new Error('El denominador se anula. Elige valores distintos para a y b.');
    }

    const u2Tex = aIsCbrt ? `\\sqrt[3]{${a * a}}` : `${a * a}`;
    const v2Tex = bIsCbrt ? `\\sqrt[3]{${b * b}}` : `${b * b}`;
    let uvTex;
    if (aIsCbrt && bIsCbrt) uvTex = `\\sqrt[3]{${a * b}}`;
    else if (aIsCbrt) uvTex = `${b}\\sqrt[3]{${a}}`;
    else uvTex = `${a}\\sqrt[3]{${b}}`;

    const midSign = op === '+' ? '-' : '+';
    const factorTex = `${u2Tex} ${midSign} ${uvTex} + ${v2Tex}`;
    const uCas = aIsCbrt ? `cbrt(${a})` : `${a}`;
    const vCas = bIsCbrt ? `cbrt(${b})` : `${b}`;
    const factorCas = `((${uCas})^2 ${midSign} (${uCas})*(${vCas}) + (${vCas})^2)`;

    const problemMath = `\\frac{${num}}{${uTex} ${op} ${vTex}}`;

    let simpNum = num;
    let simpDen = denVal;
    if (simpDen < 0) { simpNum = -simpNum; simpDen = -simpDen; }
    const g = gcd(simpNum, simpDen);
    simpNum /= g;
    simpDen /= g;

    const topLatex = simpNum === 1 ? factorTex : simpNum === -1 ? `-\\left(${factorTex}\\right)` : `${simpNum}\\left(${factorTex}\\right)`;
    const topCas = simpNum === 1 ? factorCas : simpNum === -1 ? `-${factorCas}` : `${simpNum}*${factorCas}`;
    const finalLatex = simpDen === 1 ? topLatex : `\\frac{${topLatex}}{${simpDen}}`;
    const finalCas = simpDen === 1 ? topCas : `(${topCas})/${simpDen}`;

    const valU = aIsCbrt ? Math.cbrt(a) : a;
    const valV = bIsCbrt ? Math.cbrt(b) : b;
    const numericValue = num / (op === '+' ? valU + valV : valU - valV);

    const steps = [
      {
        title: op === '+'
          ? 'Factor racionalizador por Suma de Cubos: $(u + v)(u^2 - uv + v^2) = u^3 + v^3$'
          : 'Factor racionalizador por Diferencia de Cubos: $(u - v)(u^2 + uv + v^2) = u^3 - v^3$',
        math: `u = ${uTex}, \\quad v = ${vTex} \\implies \\text{Factor} = ${factorTex}`,
        reason: 'Para raíces cúbicas el conjugado cuadrático no basta; necesitamos el trinomio cúbico $u^2 \\mp uv + v^2$.'
      },
      {
        title: 'Multiplicación del numerador y denominador por el factor cúbico',
        math: `${problemMath} \\cdot \\frac{${factorTex}}{${factorTex}} = \\frac{${num}\\left(${factorTex}\\right)}{(${uTex})^3 ${op} (${vTex})^3}`,
        reason: 'Al multiplicar en el denominador se cancelan todos los términos cruzados y sobreviven solo los cubos.'
      },
      {
        title: 'Evaluación de los cubos y simplificación final',
        math: `\\frac{${num}\\left(${factorTex}\\right)}{${uCube} ${op} ${vCube}} = ${finalLatex}`,
        reason: `Obtenemos el denominador racional $${denVal}$ y reducimos factores comunes.`
      }
    ];

    return {
      problemTitle: `Racionalización cúbica: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: finalCas,
      finalMath: finalLatex,
      numericValue
    };
  }

  /**
   * 5. Racionalización del numerador para límites 0/0:
   * lim_{x -> c} (sqrt(x + a) - sqrt(c + a)) / (x - c)
   */
  function rationalizeNumeratorLimit(aIn = 4, cIn = 5) {
    const a = parseIntField(aIn, 'desplazamiento a');
    const c = parseIntField(cIn, 'punto c');
    const k = c + a;
    if (k <= 0) {
      throw new Error('Se requiere que c + a > 0 para que la raíz sea real y positiva en x = c.');
    }

    const radArg = a === 0 ? 'x' : a > 0 ? `x + ${a}` : `x - ${Math.abs(a)}`;
    const xMinusC = c === 0 ? 'x' : c > 0 ? `x - ${c}` : `x + ${Math.abs(c)}`;
    const sqrtK = Math.sqrt(k);
    const isPerfect = Math.abs(sqrtK - Math.round(sqrtK)) < 1e-9;
    const kRootTex = isPerfect ? String(Math.round(sqrtK)) : `\\sqrt{${k}}`;
    const problemMath = `\\lim_{x \\to ${c}} \\frac{\\sqrt{${radArg}} - ${kRootTex}}{${xMinusC}}`;

    const conjTex = `\\sqrt{${radArg}} + ${kRootTex}`;
    let finalLatex;
    let finalCas;
    if (isPerfect) {
      const den = 2 * Math.round(sqrtK);
      finalLatex = `\\frac{1}{${den}}`;
      finalCas = `1/${den}`;
    } else {
      const { outside, inside } = extractPerfectPower(k, 2);
      const denCoef = 2 * outside;
      const denRadTex = formatCoefRootLatex(denCoef, inside, 2);
      finalLatex = `\\frac{1}{${denRadTex}} = \\frac{${formatRootLatex(inside, 2)}}{${denCoef * inside}}`;
      finalCas = `1/(2*sqrt(${k}))`;
    }

    const steps = [
      {
        title: 'Verificación de la indeterminación $0/0$',
        math: `\\text{En } x = ${c}: \\quad \\frac{\\sqrt{${k}} - ${kRootTex}}{${c} - ${c}} = \\frac{0}{0}`,
        reason: 'La sustitución directa produce una forma indeterminada $0/0$; racionalizaremos el numerador.'
      },
      {
        title: 'Multiplicamos por el conjugado del numerador',
        math: `\\frac{\\sqrt{${radArg}} - ${kRootTex}}{${xMinusC}} \\cdot \\frac{${conjTex}}{${conjTex}} = \\frac{(${radArg}) - ${k}}{(${xMinusC})\\left(${conjTex}\\right)}`,
        reason: 'Aplicamos diferencia de cuadrados arriba y mantenemos factorizado el denominador para cancelar el factor conflictivo.'
      },
      {
        title: `Cancelación del factor $(${xMinusC})$`,
        math: `\\frac{${xMinusC}}{(${xMinusC})\\left(${conjTex}\\right)} = \\frac{1}{${conjTex}}`,
        reason: `Como $x \\to ${c}$ con $x \\neq ${c}$, podemos dividir numerador y denominador entre $(${xMinusC})$.`
      },
      {
        title: `Sustitución directa en $x = ${c}$`,
        math: `\\lim_{x \\to ${c}} \\frac{1}{${conjTex}} = \\frac{1}{${kRootTex} + ${kRootTex}} = ${finalLatex}`,
        reason: 'Eliminada la indeterminación, evaluamos directamente para hallar el límite exacto.'
      }
    ];

    return {
      problemTitle: `Racionalizar el numerador en límite $0/0$: $${problemMath}$`,
      problemMath,
      steps,
      finalAnswer: finalCas,
      finalMath: finalLatex,
      numericValue: 1 / (2 * Math.sqrt(k))
    };
  }

  ns.Radicals = {
    extractPerfectPower,
    simplifyRadical,
    rationalizeMonomial,
    rationalizeBinomial,
    rationalizeCubic,
    rationalizeNumeratorLimit
  };
})(window.MatInteractiva);
