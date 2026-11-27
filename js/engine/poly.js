/* ==========================================================================
   MATETIC - Motor Simbólico de Polinomios (Factorización, Ruffini y TCP)
   Archivo: js/engine/poly.js
   Sin dependencias externas. Soporta expansión, factor común, diferencia de
   cuadrados, suma/diferencia de cubos, TCP, método ac, teorema de raíces
   racionales, división sintética (Ruffini) y completar el cuadrado.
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

  function isInt(n) {
    return typeof n === 'number' && isFinite(n) && Math.abs(n - Math.round(n)) < 1e-9;
  }

  function fmtNum(n) {
    if (Math.abs(n) < 1e-10) return '0';
    if (isInt(n)) return String(Math.round(n));
    return String(Number(n.toFixed(4)));
  }

  function trimPoly(coeffs) {
    // coeffs[i] corresponde a x^i (ascendente)
    const out = coeffs.slice();
    while (out.length > 1 && Math.abs(out[out.length - 1]) < 1e-10) {
      out.pop();
    }
    return out.length ? out : [0];
  }

  function addPoly(a, b) {
    const len = Math.max(a.length, b.length);
    const out = new Array(len).fill(0);
    for (let i = 0; i < len; i++) {
      out[i] = (a[i] || 0) + (b[i] || 0);
    }
    return trimPoly(out);
  }

  function subPoly(a, b) {
    const len = Math.max(a.length, b.length);
    const out = new Array(len).fill(0);
    for (let i = 0; i < len; i++) {
      out[i] = (a[i] || 0) - (b[i] || 0);
    }
    return trimPoly(out);
  }

  function mulPoly(a, b) {
    const out = new Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < b.length; j++) {
        out[i + j] += a[i] * b[j];
      }
    }
    return trimPoly(out);
  }

  function powPoly(base, exp) {
    if (!isInt(exp) || exp < 0 || exp > 8) {
      throw new Error('Los exponentes de polinomios deben ser enteros entre 0 y 8.');
    }
    let res = [1];
    for (let i = 0; i < Math.round(exp); i++) {
      res = mulPoly(res, base);
    }
    return res;
  }

  function evalPoly(coeffs, x) {
    let acc = 0;
    for (let i = coeffs.length - 1; i >= 0; i--) {
      acc = acc * x + coeffs[i];
    }
    return acc;
  }

  /**
   * Convierte una expresión polinomial (incluso con paréntesis/productos/potencias)
   * a vector ascendente de coeficientes [c0, c1, c2, ...].
   */
  function parsePolynomial(exprStr, variable = 'x') {
    const raw = String(exprStr ?? '').trim();
    if (!raw) throw new Error('Ingresa un polinomio válido.');

    let ast;
    if (ns.SymbolicDiff && typeof ns.SymbolicDiff.parseAst === 'function') {
      ast = ns.SymbolicDiff.parseAst(raw);
    } else {
      throw new Error('Se requiere SymbolicDiff para analizar el polinomio.');
    }

    function astToPoly(node) {
      switch (node.type) {
        case 'num': return [node.value];
        case 'var':
          if (node.name !== variable) {
            throw new Error(`Se esperaba un polinomio en la variable ${variable} (encontrado "${node.name}").`);
          }
          return [0, 1];
        case 'neg': return mulPoly([-1], astToPoly(node.arg));
        case 'add': return addPoly(astToPoly(node.left), astToPoly(node.right));
        case 'sub': return subPoly(astToPoly(node.left), astToPoly(node.right));
        case 'mul': return mulPoly(astToPoly(node.left), astToPoly(node.right));
        case 'div': {
          const den = astToPoly(node.right);
          if (den.length !== 1 || Math.abs(den[0]) < 1e-12) {
            throw new Error('La división en un polinomio solo admite denominadores numéricos distintos de cero.');
          }
          return mulPoly([1 / den[0]], astToPoly(node.left));
        }
        case 'pow': {
          const expP = astToPoly(node.exp);
          if (expP.length !== 1) {
            throw new Error('El exponente de un polinomio debe ser una constante entera no negativa.');
          }
          return powPoly(astToPoly(node.base), expP[0]);
        }
        default:
          throw new Error('La expresión contiene funciones no polinomiales.');
      }
    }

    const coeffs = trimPoly(astToPoly(ast));
    if (coeffs.length - 1 > 8) {
      throw new Error('El grado máximo soportado para factorización paso a paso es 8.');
    }
    return coeffs;
  }

  function polyToLatex(coeffs, variable = 'x') {
    const c = trimPoly(coeffs);
    const terms = [];
    for (let deg = c.length - 1; deg >= 0; deg--) {
      const val = c[deg];
      if (Math.abs(val) < 1e-10) continue;
      const sign = val < 0 ? '-' : '+';
      const absV = Math.abs(val);
      let termStr = '';
      if (deg === 0) {
        termStr = fmtNum(absV);
      } else {
        const coefPart = Math.abs(absV - 1) < 1e-10 ? '' : fmtNum(absV);
        const varPart = deg === 1 ? variable : `${variable}^{${deg}}`;
        termStr = `${coefPart}${varPart}`;
      }
      if (!terms.length) {
        terms.push(val < 0 ? `-${termStr}` : termStr);
      } else {
        terms.push(`${sign} ${termStr}`);
      }
    }
    return terms.length ? terms.join(' ') : '0';
  }

  function polyToCas(coeffs, variable = 'x') {
    const c = trimPoly(coeffs);
    const terms = [];
    for (let deg = c.length - 1; deg >= 0; deg--) {
      const val = c[deg];
      if (Math.abs(val) < 1e-10) continue;
      const sign = val < 0 ? '-' : '+';
      const absV = Math.abs(val);
      let termStr = '';
      if (deg === 0) {
        termStr = fmtNum(absV);
      } else {
        const coefPart = Math.abs(absV - 1) < 1e-10 ? '' : `${fmtNum(absV)}*`;
        const varPart = deg === 1 ? variable : `${variable}^${deg}`;
        termStr = `${coefPart}${varPart}`;
      }
      if (!terms.length) {
        terms.push(val < 0 ? `-${termStr}` : termStr);
      } else {
        terms.push(`${sign} ${termStr}`);
      }
    }
    return terms.length ? terms.join(' ') : '0';
  }

  function divisorsOf(n) {
    const absN = Math.abs(Math.round(n));
    if (absN === 0) return [1];
    const divs = [];
    for (let d = 1; d * d <= absN; d++) {
      if (absN % d === 0) {
        divs.push(d);
        if (d * d !== absN) divs.push(absN / d);
      }
    }
    return divs.sort((a, b) => a - b);
  }

  function formatFracLatex(num, den) {
    if (den === 1) return String(num);
    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return String(num);
    return num < 0 ? `-\\frac{${Math.abs(num)}}{${den}}` : `\\frac{${num}}{${den}}`;
  }

  function linearFactorLatex(a, b, variable = 'x') {
    // representa (a*x + b)
    const aPart = a === 1 ? variable : a === -1 ? `-${variable}` : `${a}${variable}`;
    if (b === 0) return aPart;
    const sign = b > 0 ? '+' : '-';
    return `(${aPart} ${sign} ${Math.abs(b)})`;
  }

  function linearFactorCas(a, b, variable = 'x') {
    const aPart = a === 1 ? variable : a === -1 ? `-${variable}` : `${a}*${variable}`;
    if (b === 0) return aPart;
    const sign = b > 0 ? '+' : '-';
    return `(${aPart} ${sign} ${Math.abs(b)})`;
  }

  /**
   * División sintética (Regla de Ruffini) para P(x) ÷ (x - r)
   */
  function runRuffiniRaw(descCoeffs, r) {
    const n = descCoeffs.length;
    const brings = [descCoeffs[0]];
    const mults = [0];
    for (let i = 1; i < n; i++) {
      const m = brings[i - 1] * r;
      mults.push(m);
      brings.push(descCoeffs[i] + m);
    }
    const remainder = brings[n - 1];
    const quotientDesc = brings.slice(0, n - 1);
    return { quotientDesc, remainder, brings, mults };
  }

  function buildRuffiniTableLatex(descCoeffs, r, mults, brings) {
    const cols = descCoeffs.length;
    const colSpec = 'r|' + 'r'.repeat(cols);
    const rTex = fmtNum(r);
    const row1 = ` & ${descCoeffs.map(fmtNum).join(' & ')}`;
    const row2 = `${rTex} & \\; & ${mults.slice(1).map(fmtNum).join(' & ')}`;
    const row3 = ` & ${brings.map((v, idx) => idx === cols - 1 ? `\\mathbf{${fmtNum(v)}}` : fmtNum(v)).join(' & ')}`;
    return `\\begin{array}{${colSpec}} ${row1} \\\\ ${row2} \\\\ \\hline ${row3} \\end{array}`;
  }

  function syntheticDivision(exprStr, rootInput, variable = 'x') {
    const r = Number(rootInput);
    if (!isFinite(r)) throw new Error('Ingresa un número real válido para el valor r de (x - r).');

    const asc = parsePolynomial(exprStr, variable);
    const deg = asc.length - 1;
    if (deg < 1) throw new Error('El polinomio dividendo debe ser al menos de grado 1.');

    const desc = asc.slice().reverse();
    const { quotientDesc, remainder, brings, mults } = runRuffiniRaw(desc, r);
    const qAsc = trimPoly(quotientDesc.slice().reverse());

    const pLatex = polyToLatex(asc, variable);
    const qLatex = polyToLatex(qAsc, variable);
    const qCas = polyToCas(qAsc, variable);
    const rStr = fmtNum(r);
    const remStr = fmtNum(remainder);
    const divisorTex = r === 0 ? variable : r > 0 ? `(${variable} - ${rStr})` : `(${variable} + ${fmtNum(-r)})`;
    const tableLatex = buildRuffiniTableLatex(desc, r, mults, brings);
    const isFactor = Math.abs(remainder) < 1e-9;

    const steps = [
      {
        title: 'Ordenamos los coeficientes del polinomio en potencias decrecientes',
        math: `\\begin{aligned} P(${variable}) &= ${pLatex} \\\\ \\text{Coeficientes} &= [${desc.map(fmtNum).join(',\\; ')}] \\end{aligned}`,
        reason: 'Completamos con $0$ cualquier término de grado faltante para construir la tabla de Ruffini.'
      },
      {
        title: `Ejecutamos la tabla de División Sintética (Regla de Ruffini) con $r = ${rStr}$`,
        math: tableLatex,
        reason: `Bajamos el coeficiente líder, multiplicamos por $r = ${rStr}$ y sumamos columna por columna.`
      },
      {
        title: 'Interpretación del cociente $Q(x)$ y residuo $R = P(r)$ (Teorema del Residuo)',
        math: `Q(${variable}) = ${qLatex}, \\quad R = P(${rStr}) = ${remStr}`,
        reason: isFactor
          ? `Como el residuo es $R = 0$, por el Teorema del Factor $${divisorTex}$ divide exactamente a $P(${variable})$.`
          : `Por el Teorema del Residuo, el último número de la fila es exactamente $P(${rStr}) = ${remStr}$.`
      },
      {
        title: 'Identidad de la división polinomial',
        math: isFactor
          ? `${pLatex} = ${divisorTex}\\left(${qLatex}\\right)`
          : `\\frac{${pLatex}}{${divisorTex}} = ${qLatex} + \\frac{${remStr}}{${divisorTex}}`,
        reason: 'Expresamos $P(x) = (x - r)Q(x) + R$ para comprobar la equivalencia algebraica.'
      }
    ];

    return {
      problemTitle: `División sintética (Ruffini): $(${pLatex}) \\div ${divisorTex}$`,
      problemMath: `\\frac{${pLatex}}{${divisorTex}}`,
      steps,
      quotientLatex: qLatex,
      quotientCas: qCas,
      remainder,
      isFactor,
      finalAnswer: isFactor ? `${divisorTex.replace(/\s+/g, '')}*(${qCas})` : qCas,
      finalMath: isFactor
        ? `${divisorTex}\\left(${qLatex}\\right) \\quad (R = 0)`
        : `Q(${variable}) = ${qLatex}, \\quad R = ${remStr}`
    };
  }

  /**
   * Factorización automática paso a paso con detección de método didáctico
   */
  function factorPolynomial(exprStr, variable = 'x') {
    const asc = parsePolynomial(exprStr, variable);
    const origLatex = polyToLatex(asc, variable);
    const deg = asc.length - 1;

    if (deg < 1) {
      return {
        problemTitle: `Factorización de $${origLatex}$`,
        problemMath: origLatex,
        steps: [{
          title: 'Polinomio constante',
          math: origLatex,
          reason: 'Una constante no tiene factores polinomiales con variable $x$.'
        }],
        factoredLatex: origLatex,
        factoredCas: polyToCas(asc, variable),
        methodUsed: 'constante',
        roots: [],
        finalAnswer: polyToCas(asc, variable),
        finalMath: origLatex
      };
    }

    // Asegurar coeficientes enteros (escalando si fueran decimales simples)
    if (!asc.every(isInt)) {
      throw new Error('Para factorización exacta simbólica ingresa coeficientes enteros (ej. x^3 - 6x^2 + 11x - 6).');
    }

    let cur = asc.map((v) => Math.round(v));
    const steps = [
      {
        title: 'Expresión polinomial inicial',
        math: `P(${variable}) = ${origLatex}`,
        reason: `Analizamos el grado ($n = ${deg}$), el número de términos y posibles factores comunes.`
      }
    ];

    let leadSign = 1;
    let commonNum = 0;
    for (const c of cur) {
      if (c !== 0) commonNum = commonNum === 0 ? Math.abs(c) : gcd(commonNum, Math.abs(c));
    }
    if (cur[cur.length - 1] < 0) {
      leadSign = -1;
      cur = cur.map((v) => -v);
    }

    let commonXPow = 0;
    while (commonXPow < cur.length && cur[commonXPow] === 0) commonXPow++;
    cur = cur.slice(commonXPow);

    if (commonNum > 1) {
      cur = cur.map((v) => v / commonNum);
    }

    const prefixLatexParts = [];
    const prefixCasParts = [];
    if (leadSign < 0) {
      prefixLatexParts.push('-');
      prefixCasParts.push('-');
    }
    if (commonNum > 1) {
      prefixLatexParts.push(String(commonNum));
      prefixCasParts.push(String(commonNum));
    }
    if (commonXPow === 1) {
      prefixLatexParts.push(variable);
      prefixCasParts.push(variable);
    } else if (commonXPow > 1) {
      prefixLatexParts.push(`${variable}^{${commonXPow}}`);
      prefixCasParts.push(`${variable}^${commonXPow}`);
    }

    const prefixLatex = prefixLatexParts.join('');
    const prefixCas = prefixCasParts.join('*').replace('-*', '-');

    if (leadSign < 0 || commonNum > 1 || commonXPow > 0) {
      steps.push({
        title: 'Extracción del Factor Común',
        math: `P(${variable}) = ${prefixLatex || ''}\\left(${polyToLatex(cur, variable)}\\right)`,
        reason: 'Siempre comenzamos extrayendo el máximo común divisor numérico, signo líder y la menor potencia de $x$.'
      });
    }

    const factorsLatex = [];
    const factorsCas = [];
    const roots = [];
    if (commonXPow > 0) roots.push(0);
    let methodUsed = 'factor-comun';
    const methodsUsed = [];
    if (leadSign < 0 || commonNum > 1 || commonXPow > 0) methodsUsed.push('factor-comun');
    function recordMethod(m) {
      if (!methodsUsed.includes(m)) methodsUsed.push(m);
      if (methodUsed !== 'ruffini') methodUsed = m;
    }

    function pushFactor(ltx, cas) {
      factorsLatex.push(ltx);
      factorsCas.push(cas);
    }

    function factorReduced(poly) {
      const d = poly.length - 1;
      if (d === 0) return;
      if (d === 1) {
        pushFactor(linearFactorLatex(poly[1], poly[0], variable), linearFactorCas(poly[1], poly[0], variable));
        roots.push(-poly[0] / poly[1]);
        return;
      }

      // Caso Grado 2
      if (d === 2) {
        const [c, b, a] = poly;
        // Diferencia de cuadrados: a*x^2 - c = 0 con b = 0, c < 0
        if (b === 0 && c < 0) {
          const sa = Math.sqrt(a);
          const sc = Math.sqrt(-c);
          if (isInt(sa) && isInt(sc)) {
            recordMethod('diferencia-cuadrados');
            const saI = Math.round(sa);
            const scI = Math.round(sc);
            steps.push({
              title: 'Reconocimiento de Diferencia de Cuadrados $A^2 - B^2 = (A - B)(A + B)$',
              math: `${polyToLatex(poly, variable)} = (${saI === 1 ? '' : saI}${variable})^2 - (${scI})^2 = ${linearFactorLatex(saI, -scI, variable)}${linearFactorLatex(saI, scI, variable)}`,
              reason: 'Ambos términos son cuadrados perfectos separados por una resta.'
            });
            pushFactor(linearFactorLatex(saI, -scI, variable), linearFactorCas(saI, -scI, variable));
            pushFactor(linearFactorLatex(saI, scI, variable), linearFactorCas(saI, scI, variable));
            roots.push(scI / saI, -scI / saI);
            return;
          }
        }

        // Trinomio Cuadrado Perfecto (TCP)
        const disc = b * b - 4 * a * c;
        if (disc === 0) {
          const sa = Math.sqrt(a);
          const sc = Math.sqrt(c);
          if (isInt(sa) && isInt(sc)) {
            recordMethod('tcp');
            const saI = Math.round(sa);
            const scI = Math.round(sc) * (b < 0 ? -1 : 1);
            const facLtx = `${linearFactorLatex(saI, scI, variable)}^2`;
            const facCas = `${linearFactorCas(saI, scI, variable)}^2`;
            steps.push({
              title: 'Trinomio Cuadrado Perfecto (TCP): $A^2 \\pm 2AB + B^2 = (A \\pm B)^2$',
              math: `${polyToLatex(poly, variable)} = ${facLtx}`,
              reason: `El discriminante es $\\Delta = b^2 - 4ac = 0$ y los extremos son cuadrados perfectos.`
            });
            pushFactor(facLtx, facCas);
            roots.push(-scI / saI);
            return;
          }
        }

        // Trinomio cuadrático con raíces racionales (discriminante cuadrado perfecto)
        if (disc > 0) {
          const sd = Math.sqrt(disc);
          if (isInt(sd)) {
            const sdI = Math.round(sd);
            // Raíces: (-b + sd)/(2a) y (-b - sd)/(2a)
            const n1 = -b + sdI;
            const d1 = 2 * a;
            const g1 = gcd(n1, d1);
            const p1 = n1 / g1;
            const q1 = d1 / g1; // factor (q1*x - p1)

            const n2 = -b - sdI;
            const d2 = 2 * a;
            const g2 = gcd(n2, d2);
            const p2 = n2 / g2;
            const q2 = d2 / g2; // factor (q2*x - p2)

            recordMethod(a === 1 ? 'trinomio-simple' : 'metodo-ac');
            const f1L = linearFactorLatex(q1, -p1, variable);
            const f2L = linearFactorLatex(q2, -p2, variable);
            steps.push({
              title: a === 1
                ? 'Factorización de trinomio $x^2 + bx + c$'
                : 'Factorización de trinomio $ax^2 + bx + c$ (Método $ac$)',
              math: `${polyToLatex(poly, variable)} = ${f1L}${f2L}`,
              reason: a === 1
                ? `Buscamos dos números cuya suma sea $${b}$ y cuyo producto sea $${c}$: $${-p1}$ y $${-p2}$.`
                : `El discriminante $\\Delta = ${disc} = ${sdI}^2$ es cuadrado perfecto; agrupando por el método $ac$ obtenemos los dos factores lineales.`
            });
            pushFactor(f1L, linearFactorCas(q1, -p1, variable));
            pushFactor(f2L, linearFactorCas(q2, -p2, variable));
            roots.push(p1 / q1, p2 / q2);
            return;
          }
        }

        // Irreducible sobre Q
        steps.push({
          title: 'Factor cuadrático irreducible en $\\mathbb{Q}$',
          math: `\\Delta = (${b})^2 - 4(${a})(${c}) = ${disc}`,
          reason: disc < 0
            ? 'Como $\\Delta < 0$, este factor cuadrático no tiene raíces reales y queda irreducible en $\\mathbb{R}$.'
            : 'El discriminante no es cuadrado perfecto; no factoriza con coeficientes racionales.'
        });
        pushFactor(`(${polyToLatex(poly, variable)})`, `(${polyToCas(poly, variable)})`);
        return;
      }

      // Caso Grado 3: Suma o Diferencia de Cubos (a*x^3 ± c)
      if (d === 3 && poly[1] === 0 && poly[2] === 0) {
        const a = poly[3];
        const c = poly[0];
        const ca = Math.cbrt(a);
        const cc = Math.cbrt(Math.abs(c));
        if (isInt(ca) && isInt(cc)) {
          recordMethod(c > 0 ? 'suma-cubos' : 'diferencia-cubos');
          const A = Math.round(ca);
          const B = Math.round(cc);
          const isSum = c > 0;
          const linL = linearFactorLatex(A, isSum ? B : -B, variable);
          const linC = linearFactorCas(A, isSum ? B : -B, variable);
          const quadPoly = [B * B, isSum ? -(A * B) : (A * B), A * A];
          const quadL = `(${polyToLatex(quadPoly, variable)})`;
          const quadC = `(${polyToCas(quadPoly, variable)})`;
          steps.push({
            title: isSum
              ? 'Suma de Cubos: $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$'
              : 'Diferencia de Cubos: $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$',
            math: `${polyToLatex(poly, variable)} = ${linL}${quadL}`,
            reason: `Identificamos las raíces cúbicas $A = ${A === 1 ? '' : A}${variable}$ y $B = ${B}$.`
          });
          pushFactor(linL, linC);
          pushFactor(quadL, quadC);
          roots.push(isSum ? -B / A : B / A);
          return;
        }
      }

      // Caso Grado >= 3: Teorema de Raíces Racionales + Regla de Ruffini
      const lead = poly[d];
      const constTerm = poly[0];
      const pDivs = divisorsOf(constTerm);
      const qDivs = divisorsOf(lead);
      const candidates = [];
      const seen = new Set();
      for (const p of pDivs) {
        for (const q of qDivs) {
          const g = gcd(p, q);
          const pn = p / g;
          const qn = q / g;
          for (const sgn of [1, -1]) {
            const key = `${sgn * pn}/${qn}`;
            if (!seen.has(key)) {
              seen.add(key);
              candidates.push({ num: sgn * pn, den: qn, val: (sgn * pn) / qn });
            }
          }
        }
      }

      let found = null;
      for (const cand of candidates) {
        if (Math.abs(evalPoly(poly, cand.val)) < 1e-8) {
          found = cand;
          break;
        }
      }

      if (found) {
        recordMethod('ruffini');
        const desc = poly.slice().reverse();
        const { quotientDesc, brings, mults } = runRuffiniRaw(desc, found.val);
        const tableLatex = buildRuffiniTableLatex(desc, found.val, mults, brings);
        // Ajustar cociente dividiendo entre found.den para preservar enteros en (q*x - p)
        const qAsc = trimPoly(quotientDesc.slice().reverse().map((v) => Math.round(v / found.den)));
        const facL = linearFactorLatex(found.den, -found.num, variable);
        const facC = linearFactorCas(found.den, -found.num, variable);

        steps.push({
          title: `Teorema de Raíces Racionales y División Sintética (Ruffini) con $r = ${formatFracLatex(found.num, found.den)}$`,
          math: `${tableLatex} \\implies ${polyToLatex(poly, variable)} = ${facL}\\left(${polyToLatex(qAsc, variable)}\\right)`,
          reason: `Probamos divisores $\\pm p/q$ y hallamos $P\\!\\left(${formatFracLatex(found.num, found.den)}\\right) = 0$, extrayendo el factor $${facL}$.`
        });
        pushFactor(facL, facC);
        roots.push(found.val);
        factorReduced(qAsc);
        return;
      }

      // Irreducible sobre Q
      steps.push({
        title: 'Polinomio sin raíces racionales',
        math: polyToLatex(poly, variable),
        reason: 'Ninguna posible raíz racional $\\pm p/q$ anula este factor; queda irreducible sobre $\\mathbb{Q}$.'
      });
      pushFactor(`(${polyToLatex(poly, variable)})`, `(${polyToCas(poly, variable)})`);
    }

    factorReduced(cur);

    // Agrupar factores repetidos idénticos: (x-2)(x-2) -> (x-2)^2
    const groupedL = [];
    const groupedC = [];
    for (let i = 0; i < factorsLatex.length; i++) {
      const idx = groupedL.findIndex((item) => item.ltx === factorsLatex[i]);
      if (idx >= 0) {
        groupedL[idx].exp++;
        groupedC[idx].exp++;
      } else {
        groupedL.push({ ltx: factorsLatex[i], exp: 1 });
        groupedC.push({ cas: factorsCas[i], exp: 1 });
      }
    }

    const bodyLatex = groupedL.map((g) => g.exp > 1 ? `${g.ltx}^{${g.exp}}` : g.ltx).join('');
    const bodyCas = groupedC.map((g) => g.exp > 1 ? `${g.cas}^${g.exp}` : g.cas).join('*');

    const finalLatex = `${prefixLatex}${bodyLatex}` || origLatex;
    const finalCas = prefixCas
      ? (bodyCas ? (prefixCas === '-' ? `-${bodyCas}` : `${prefixCas}*${bodyCas}`) : prefixCas)
      : (bodyCas || polyToCas(asc, variable));

    steps.push({
      title: 'Forma factorizada completa',
      math: `${origLatex} = ${finalLatex}`,
      reason: 'Reunimos el factor común y todos los factores irreducibles hallados.'
    });

    return {
      problemTitle: `Factorización completa de $${origLatex}$`,
      problemMath: origLatex,
      steps,
      factoredLatex: finalLatex,
      factoredCas: finalCas,
      methodUsed,
      roots,
      finalAnswer: finalCas,
      finalMath: finalLatex
    };
  }

  /**
   * Resolución de ecuación cuadrática por el método de Completar el Cuadrado (TCP)
   */
  function completeSquare(aIn, bIn, cIn) {
    const a = Number(aIn);
    const b = Number(bIn);
    const c = Number(cIn);
    if (!isFinite(a) || !isFinite(b) || !isFinite(c) || Math.abs(a) < 1e-12) {
      throw new Error('Ingresa coeficientes numéricos válidos con a ≠ 0.');
    }

    const eqLatex = `${polyToLatex([c, b, a])} = 0`;
    const p = b / a;
    const q = c / a;
    const h = p / 2;
    const h2 = h * h;
    const rhs = h2 - q;

    const steps = [
      {
        title: 'Planteamiento y normalización del coeficiente cuadrático ($a = 1$)',
        math: Math.abs(a - 1) < 1e-10
          ? `${polyToLatex([0, b, 1])} = ${fmtNum(-c)}`
          : `${eqLatex} \\xrightarrow{\\div ${fmtNum(a)}} ${polyToLatex([0, p, 1])} = ${fmtNum(-q)}`,
        reason: 'Dividimos toda la ecuación entre $a$ y trasladamos el término independiente al lado derecho.'
      },
      {
        title: 'Sumamos $\\left(\\frac{b}{2a}\\right)^2$ en ambos miembros para formar el TCP',
        math: `x^2 ${p >= 0 ? '+' : '-'} ${fmtNum(Math.abs(p))}x + (${fmtNum(h)})^2 = ${fmtNum(-q)} + ${fmtNum(h2)} = ${fmtNum(rhs)}`,
        reason: `Calculamos la mitad del coeficiente lineal ($h = ${fmtNum(h)}$) y sumamos $h^2 = ${fmtNum(h2)}$ a ambos lados.`
      },
      {
        title: 'Factorizamos el Trinomio Cuadrado Perfecto',
        math: `\\left(x ${h >= 0 ? '+' : '-'} ${fmtNum(Math.abs(h))}\\right)^2 = ${fmtNum(rhs)}`,
        reason: 'El miembro izquierdo equivale exactamente al binomio al cuadrado $(x + h)^2$.'
      }
    ];

    if (rhs < -1e-10) {
      const im = Math.sqrt(-rhs);
      const reStr = fmtNum(-h);
      const imStr = fmtNum(im);
      steps.push({
        title: 'Extracción de raíz cuadrada (soluciones complejas)',
        math: `x = ${reStr} \\pm ${imStr}i`,
        reason: 'Como el lado derecho es negativo, no existen raíces reales; las soluciones son complejas conjugadas.'
      });
      return {
        problemTitle: `Completar cuadrados en $${eqLatex}$`,
        problemMath: eqLatex,
        steps,
        finalAnswer: `${reStr} ± ${imStr}i`,
        finalMath: `x_1, x_2 = ${reStr} \\pm ${imStr}i`
      };
    }

    const sr = Math.sqrt(Math.max(0, rhs));
    const x1 = -h + sr;
    const x2 = -h - sr;
    const s1 = fmtNum(x1);
    const s2 = fmtNum(x2);

    steps.push({
      title: 'Extracción de raíz cuadrada y despeje de $x$',
      math: `x ${h >= 0 ? '+' : '-'} ${fmtNum(Math.abs(h))} = \\pm ${fmtNum(sr)} \\implies x_1 = ${s1}, \\quad x_2 = ${s2}`,
      reason: 'Tomamos raíz cuadrada con doble signo ($\\pm$) y despejamos ambas raíces reales.'
    });

    return {
      problemTitle: `Completar el cuadrado en $${eqLatex}$`,
      problemMath: eqLatex,
      steps,
      finalAnswer: Math.abs(rhs) < 1e-10 ? s1 : `${s1}, ${s2}`,
      finalMath: Math.abs(rhs) < 1e-10 ? `x = ${s1}` : `x_1 = ${s1}, \\quad x_2 = ${s2}`
    };
  }

  function expandExpression(exprStr, variable = 'x') {
    const coeffs = parsePolynomial(exprStr, variable);
    const expandedLatex = polyToLatex(coeffs, variable);
    const expandedCas = polyToCas(coeffs, variable);
    return {
      coeffs,
      expandedLatex,
      expandedCas
    };
  }

  ns.Poly = {
    parsePolynomial,
    trimPoly,
    addPoly,
    subPoly,
    mulPoly,
    powPoly,
    evalPoly,
    polyToLatex,
    polyToCas,
    syntheticDivision,
    factorPolynomial,
    completeSquare,
    expandExpression
  };
})(window.MatInteractiva);
