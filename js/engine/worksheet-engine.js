/* ==========================================================================
   MATETIC - Motor de Cuadernos Imprimibles (A Lápiz + Solucionario Atómico)
   Archivo: js/engine/worksheet-engine.js
   Genera series reproducibles de hasta 30 ejercicios por materia, tema o
   modo mixto, con procedimiento paso a paso SIN saltarse pasos (acción,
   explicación del porqué, operación KaTeX, comprobación y resultado final),
   además de generador vectorial SVG exacto de hojas milimétricas Carta.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PRNG Determinista (Mulberry32) y Utilidades Matemáticas Puras
     ------------------------------------------------------------------------ */
  function createRng(seedInput) {
    let s = (Number(seedInput) >>> 0) || 20261201;
    return function next() {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  function rPick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function gcd(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x || 1;
  }

  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }

  function fracLatex(n, d) {
    if (d === 0) return '\\text{indef.}';
    if (n === 0) return '0';
    const sign = (n < 0) !== (d < 0) ? '-' : '';
    const an = Math.abs(n);
    const ad = Math.abs(d);
    const g = gcd(an, ad);
    const sn = an / g;
    const sd = ad / g;
    if (sd === 1) return `${sign}${sn}`;
    return `${sign}\\frac{${sn}}{${sd}}`;
  }

  function sTerm(coef, sym = '', isFirst = false) {
    if (coef === 0) return '';
    const abs = Math.abs(coef);
    const numStr = (sym && abs === 1) ? '' : String(abs);
    if (isFirst) {
      return (coef < 0 ? '-' : '') + numStr + sym;
    }
    return (coef < 0 ? ` - ${numStr}${sym}` : ` + ${numStr}${sym}`);
  }

  function shiftExpr(varName, h) {
    if (h === 0) return varName;
    return h > 0 ? `(${varName} - ${h})` : `(${varName} + ${Math.abs(h)})`;
  }

  function shiftSq(varName, h) {
    if (h === 0) return `${varName}^2`;
    return `${shiftExpr(varName, h)}^2`;
  }

  function parenNum(n) {
    return n < 0 ? `(${n})` : `${n}`;
  }

  /* ------------------------------------------------------------------------
     2. Catálogo de Plantillas Paramétricas con Pasos Atómicos (>= 4 pasos)
     Cada plantilla devuelve:
     {
       subjectId, topicId, topicTitle, level, title, needsPlane,
       statement, givenData: [...],
       detailedSteps: [{ stepNum, action, why, math }],
       verification, finalAnswer
     }
     ------------------------------------------------------------------------ */
  const TEMPLATES = [
    /* ================= GEOMETRÍA ANALÍTICA Y CÓNICAS ================= */
    {
      id: 'ga-dist-midpoint',
      subjectId: 'geometria-analitica',
      topicId: 'ga-1',
      topicTitle: 'Recta, Distancia y Punto Medio',
      level: 'basico',
      build(rng) {
        const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
        const [dx, dy, d] = rPick(rng, triples);
        const sx = rPick(rng, [-1, 1]);
        const sy = rPick(rng, [-1, 1]);
        const x1 = rInt(rng, -5, 4);
        const y1 = rInt(rng, -5, 4);
        const x2 = x1 + sx * dx;
        const y2 = y1 + sy * dy;
        const mx = fracLatex(x1 + x2, 2);
        const my = fracLatex(y1 + y2, 2);
        const ddx = x2 - x1;
        const ddy = y2 - y1;
        const halfDx = fracLatex(ddx, 2);
        const halfDy = fracLatex(ddy, 2);
        return {
          title: 'Distancia exacta y punto medio entre dos puntos',
          needsPlane: true,
          primaryMethodName: 'Método 1: Fórmulas cartesianas (Teorema de Pitágoras y promedio)',
          statement: `Dados los puntos $A(${x1}, ${y1})$ y $B(${x2}, ${y2})$, calcula la distancia exacta $d(A, B)$ y las coordenadas del punto medio $M$ del segmento $\\overline{AB}$.`,
          givenData: [
            `Primer punto: $A(x_1, y_1) = (${x1}, ${y1})$`,
            `Segundo punto: $B(x_2, y_2) = (${x2}, ${y2})$`,
            `Fórmulas: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ y $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos los desplazamientos horizontal $\\Delta x$ y vertical $\\Delta y$',
              why: 'Restamos las coordenadas de $A$ a las de $B$ respetando los signos negativos para obtener los catetos del triángulo rectángulo entre ambos puntos.',
              math: `\\Delta x = x_2 - x_1 = ${x2} - ${parenNum(x1)} = ${ddx}, \\qquad \\Delta y = y_2 - y_1 = ${y2} - ${parenNum(y1)} = ${ddy}`
            },
            {
              stepNum: 2,
              action: 'Elevamos al cuadrado cada diferencia y sumamos',
              why: 'Al elevar al cuadrado ambos catetos siempre obtenemos cantidades positivas, listas para aplicar el Teorema de Pitágoras.',
              math: `(\\Delta x)^2 + (\\Delta y)^2 = (${ddx})^2 + (${ddy})^2 = ${ddx * ddx} + ${ddy * ddy} = ${d * d}`
            },
            {
              stepNum: 3,
              action: 'Extraemos la raíz cuadrada positiva para obtener la distancia',
              why: 'La distancia geométrica es una magnitud no negativa ($\\because d \\ge 0$).',
              math: `d(A, B)^2 = ${d * d} \\implies d(A, B) = \\sqrt{${d * d}} = ${d}`
            },
            {
              stepNum: 4,
              action: 'Promediamos las abscisas y las ordenadas para hallar el punto medio $M$',
              why: 'El punto medio divide al segmento en dos partes iguales; sus coordenadas son el promedio aritmético de los extremos.',
              math: `x_M = \\frac{${x1} + ${parenNum(x2)}}{2} = ${mx}, \\qquad y_M = \\frac{${y1} + ${parenNum(y2)}}{2} = ${my} \\implies M\\left(${mx}, ${my}\\right)`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Enfoque vectorial (norma del vector desplazamiento)',
              whenToUse: 'Ideal cuando ya trabajas con vectores en el plano o necesitas trasladarte una fracción del segmento.',
              steps: [
                `Construimos el vector desplazamiento: $\\vec{AB} = B - A = \\langle ${x2} - ${parenNum(x1)},\\; ${y2} - ${parenNum(y1)} \\rangle = \\langle ${ddx}, ${ddy} \\rangle$.`,
                `La distancia equivale a su norma euclidiana: $d(A, B) = \\|\\vec{AB}\\| = \\sqrt{(${ddx})^2 + (${ddy})^2} = \\sqrt{${d * d}} \\implies d(A, B) = ${d}$.`,
                `El punto medio se alcanza avanzando la mitad de $\\vec{AB}$ desde $A$: $M = A + \\frac{1}{2}\\vec{AB} = \\left(${x1} + \\left(${halfDx}\\right),\\; ${y1} + \\left(${halfDy}\\right)\\right) = \\left(${mx}, ${my}\\right)$.`,
                `$\\therefore\\; d(A, B) = ${d}$ y $M\\left(${mx}, ${my}\\right)\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Razón de división $r = 1$ y terna pitagórica',
              whenToUse: 'Útil para reconocer la distancia al instante sin raíces pesadas y conectar el punto medio con la fórmula general de división de un segmento.',
              steps: [
                `Identificamos las longitudes de los catetos $|\\Delta x| = ${dx}$ y $|\\Delta y| = ${dy}$, que forman la terna pitagórica $(${dx}, ${dy}, ${d})$ $\\implies d(A, B) = ${d}$.`,
                `Aplicamos la fórmula de división de un segmento en razón $r = 1$: $x_M = \\frac{x_1 + r x_2}{1 + r} = \\frac{${x1} + 1(${x2})}{2} = ${mx}$ y $y_M = \\frac{${y1} + 1(${y2})}{2} = ${my}$.`,
                `$\\therefore\\; d(A, B) = ${d}$ y $M\\left(${mx}, ${my}\\right)\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $d(A, M) = \\frac{1}{2} d(A, B) = ${fracLatex(d, 2)}$ y $(${ddx})^2 + (${ddy})^2 = ${d * d} = ${d}^2 \\implies$ resultado verificado ✓.`,
          finalAnswer: `$\\therefore$ $d(A, B) = ${d}$ y punto medio $M\\left(${mx}, ${my}\\right)$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-recta-perp',
      subjectId: 'geometria-analitica',
      topicId: 'ga-1',
      topicTitle: 'Recta, Pendiente y Perpendicularidad',
      level: 'basico',
      build(rng) {
        const A = rPick(rng, [1, 2, 3, 4]);
        const B = rPick(rng, [1, 2, 3, 5]);
        const C = rInt(rng, -8, 8);
        const x0 = rInt(rng, -4, 4);
        const y0 = rInt(rng, -4, 4);
        // L1: Ax + By + C = 0 => m1 = -A/B, m_perp = B/A
        // Perp through (x0,y0): B(x - x0) - A(y - y0) = 0 => Bx - Ay + (Ay0 - Bx0) = 0
        const D = A * y0 - B * x0;
        const m1Tex = fracLatex(-A, B);
        const mPerpTex = fracLatex(B, A);
        const bPerpTex = fracLatex(D, A);
        const l1Str = `${sTerm(A, 'x', true)}${sTerm(B, 'y')}${sTerm(C)} = 0`;
        const l2Gen = `${sTerm(B, 'x', true)}${sTerm(-A, 'y')}${sTerm(D)} = 0`;
        const l2Expl = `y = ${mPerpTex}x ${D !== 0 ? (D / A > 0 ? `+ ${bPerpTex}` : `- ${fracLatex(-D, A)}`) : ''}`;
        return {
          title: 'Recta perpendicular a una recta dada por un punto',
          needsPlane: true,
          primaryMethodName: 'Método 1: Pendiente recíproca negativa y forma punto-pendiente',
          statement: `Halla la ecuación general y explícita de la recta perpendicular a $${l1Str}$ que pasa por el punto $P(${x0}, ${y0})$.`,
          givenData: [
            `Recta dada $L_1$: $${l1Str}$`,
            `Punto de paso: $P(x_0, y_0) = (${x0}, ${y0})$`,
            `Condición de perpendicularidad: $m_1 \\cdot m_2 = -1 \\iff m_2 = -\\frac{1}{m_1}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Despejamos $y$ en $L_1$ para identificar su pendiente $m_1$',
              why: 'Al llevar la ecuación a la forma $y = mx + b$, el coeficiente de $x$ nos da directamente la pendiente $m_1$.',
              math: `${B}y = ${sTerm(-A, 'x', true)}${sTerm(-C)} \\implies y = ${m1Tex}x ${C !== 0 ? (C > 0 ? `- ${fracLatex(C, B)}` : `+ ${fracLatex(-C, B)}`) : ''} \\implies m_1 = ${m1Tex}`
            },
            {
              stepNum: 2,
              action: 'Calculamos la pendiente perpendicular $m_2$ (recíproco negativo)',
              why: 'Invertimos la fracción de $m_1$ y cambiamos su signo para asegurar un ángulo de $90^\\circ$.',
              math: `m_2 = -\\frac{1}{m_1} = -\\frac{1}{${m1Tex}} = ${mPerpTex}`
            },
            {
              stepNum: 3,
              action: `Sustituimos $P(${x0}, ${y0})$ y $m_2 = ${mPerpTex}$ en la forma punto-pendiente`,
              why: 'La ecuación $y - y_0 = m_2(x - x_0)$ determina de manera única la recta perpendicular.',
              math: `y - ${parenNum(y0)} = ${mPerpTex}\\left(x - ${parenNum(x0)}\\right)`
            },
            {
              stepNum: 4,
              action: `Eliminamos el denominador multiplicando por $${A}$ y ordenamos en forma general`,
              why: 'Dejar todos los coeficientes enteros y un lado igual a cero produce la forma general $Ax + By + C = 0$.',
              math: `${A}(y - ${parenNum(y0)}) = ${B}(x - ${parenNum(x0)}) \\implies ${A}y ${sTerm(-A * y0)} = ${B}x ${sTerm(-B * x0)} \\implies ${l2Gen}`
            },
            {
              stepNum: 5,
              action: 'Despejamos $y$ para escribir también la forma explícita',
              why: `Dividimos entre $${A}$ para leer claramente la pendiente y la ordenada al origen.`,
              math: `${l2Expl}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Vector normal e intercambio directo de coeficientes',
              whenToUse: 'El más rápido cuando $L_1$ ya viene en forma general $Ax + By + C = 0$, pues evita trabajar con fracciones.',
              steps: [
                `El vector normal de $L_1$ es $\\vec{n}_1 = \\langle ${A}, ${B} \\rangle$; cualquier recta perpendicular tiene vector normal ortogonal $\\vec{n}_2 = \\langle ${B}, ${-A} \\rangle$ ($\\because \\vec{n}_1 \\cdot \\vec{n}_2 = ${A * B} - ${A * B} = 0$).`,
                `Planteamos la familia perpendicular $${sTerm(B, 'x', true)}${sTerm(-A, 'y')} + K = 0$ y sustituimos $P(${x0}, ${y0})$: $${B}(${x0}) - ${A}(${y0}) + K = 0 \\iff K = ${A}(${y0}) - ${B}(${x0}) = ${D}$.`,
                `Obtenemos la forma general $${l2Gen}$ y despejando $y$ llegamos a $${l2Expl}$.`,
                `$\\therefore$ General: $${l2Gen}$; explícita: $${l2Expl}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Forma pendiente-ordenada $y = m_2 x + b$ despejando $b$',
              whenToUse: 'Práctico si buscas primero la ecuación explícita para graficar desde la ordenada al origen.',
              steps: [
                `Con $m_1 = -\\frac{A}{B} = ${m1Tex} \\implies m_2 = ${mPerpTex}$, escribimos $y = ${mPerpTex}x + b$.`,
                `Sustituimos $P(${x0}, ${y0})$: $${y0} = \\left(${mPerpTex}\\right)(${x0}) + b \\iff b = ${y0} - \\left(${fracLatex(B * x0, A)}\\right) = ${bPerpTex}$.`,
                `Así obtenemos $${l2Expl}$, y multiplicando por $${A}$ recuperamos la forma general $${l2Gen}$.`,
                `$\\therefore$ $${l2Gen}$ $\\iff$ $${l2Expl}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $m_1 \\cdot m_2 = \\left(${m1Tex}\\right)\\left(${mPerpTex}\\right) = -1$ y en $P(${x0}, ${y0})$: $${B}(${x0}) - ${A}(${y0}) ${sTerm(D)} = ${B * x0 - A * y0 + D} = 0 \\implies$ perpendicularidad y pertenencia verificadas ✓.`,
          finalAnswer: `$\\therefore$ Forma general: $${l2Gen}$; forma explícita: $${l2Expl}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-circunferencia-completar',
      subjectId: 'geometria-analitica',
      topicId: 'ga-2',
      topicTitle: 'La Circunferencia',
      level: 'intermedio',
      build(rng) {
        const h = rPick(rng, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
        const k = rPick(rng, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
        const r = rInt(rng, 2, 7);
        const D = -2 * h;
        const E = -2 * k;
        const F = h * h + k * k - r * r;
        const genEq = `x^2 + y^2${sTerm(D, 'x')}${sTerm(E, 'y')}${sTerm(F)} = 0`;
        const ordEq = `${shiftSq('x', h)} + ${shiftSq('y', k)} = ${r * r}`;
        const radDisc = D * D + E * E - 4 * F;
        return {
          title: 'Circunferencia: de forma general a ordinaria (completando cuadrados)',
          needsPlane: true,
          primaryMethodName: 'Método 1: Completar el Cuadrado (TCP) en x e y',
          statement: `Convierte la circunferencia $${genEq}$ a su forma ordinaria $(x - h)^2 + (y - k)^2 = r^2$ e indica su centro $C(h, k)$ y radio $r$.`,
          givenData: [
            `Ecuación general: $${genEq}$`,
            `Coeficientes: $D = ${D}$, $E = ${E}$, $F = ${F}$`,
            `Forma ordinaria objetivo: $(x - h)^2 + (y - k)^2 = r^2$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Agrupamos los términos en $x$, los términos en $y$ y trasladamos el término independiente',
              why: `Agrupar cada variable por separado prepara el terreno para formar dos trinomios cuadrados perfectos. Al pasar $F = ${F}$ al lado derecho cambia su signo a $${-F}$.`,
              math: `${genEq} \\iff (x^2${sTerm(D, 'x')}) + (y^2${sTerm(E, 'y')}) = ${-F}`
            },
            {
              stepNum: 2,
              action: 'Calculamos las constantes que completan el cuadrado en $x$ y en $y$',
              why: 'Tomamos la mitad del coeficiente lineal de cada variable y la elevamos al cuadrado: $(D/2)^2$ y $(E/2)^2$.',
              math: `\\left(\\frac{${D}}{2}\\right)^2 = (${D / 2})^2 = ${h * h}, \\qquad \\left(\\frac{${E}}{2}\\right)^2 = (${E / 2})^2 = ${k * k}`
            },
            {
              stepNum: 3,
              action: `Sumamos $${h * h}$ y $${k * k}$ en ambos miembros de la igualdad`,
              why: 'Lo que se suma en el lado izquierdo debe sumarse en el lado derecho para no alterar la ecuación.',
              math: `(x^2${sTerm(D, 'x')} + ${h * h}) + (y^2${sTerm(E, 'y')} + ${k * k}) = ${-F} + ${h * h} + ${k * k}`
            },
            {
              stepNum: 4,
              action: 'Factorizamos ambos trinomios cuadrados perfectos y sumamos el lado derecho',
              why: 'Cada trinomio equivale a un binomio al cuadrado y la suma del miembro derecho corresponde a $r^2$.',
              math: `${ordEq}`
            },
            {
              stepNum: 5,
              action: 'Leemos las coordenadas del centro $(h, k)$ y extraemos la raíz cuadrada de $r^2$',
              why: 'Comparando $(x - h)^2 + (y - k)^2 = r^2$ con la expresión obtenida, cambiamos el signo interno de los binomios para leer $h$ y $k$.',
              math: `r^2 = ${r * r} \\implies C(h, k) = (${h}, ${k}), \\qquad r = \\sqrt{${r * r}} = ${r}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Fórmulas directas desde los coeficientes generales (D, E, F)',
              whenToUse: 'Muy veloz en exámenes o cuando solo necesitas el centro y el radio sin reescribir trinomios.',
              steps: [
                `Identificamos $D = ${D}$, $E = ${E}$, $F = ${F}$ en $x^2 + y^2 + Dx + Ey + F = 0$.`,
                `Calculamos el centro: $h = -\\frac{D}{2} = -\\frac{${D}}{2} = ${h}$ y $k = -\\frac{E}{2} = -\\frac{${E}}{2} = ${k} \\implies C(${h}, ${k})$.`,
                `Calculamos el radio: $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F} = \\frac{1}{2}\\sqrt{(${D})^2 + (${E})^2 - 4(${F})} = \\frac{1}{2}\\sqrt{${radDisc}} = \\frac{${2 * r}}{2} = ${r}$.`,
                `$\\therefore$ Forma ordinaria $${ordEq}$, $C(${h}, ${k})$ y $r = ${r}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Centro por derivadas parciales nulas (gradiente)',
              whenToUse: 'Enfoque de cálculo multivariable útil para cónicas centrales: el centro anula ambas derivadas parciales.',
              steps: [
                `Definimos $G(x, y) = x^2 + y^2${sTerm(D, 'x')}${sTerm(E, 'y')}${sTerm(F)}$ y anulamos sus derivadas parciales: $G_x = 2x ${sTerm(D)} = 0 \\iff x = ${h}$, y $G_y = 2y ${sTerm(E)} = 0 \\iff y = ${k}$.`,
                `Evaluamos $G(${h}, ${k}) = -r^2 \\implies r^2 = h^2 + k^2 - F = ${h * h} + ${k * k} - (${F}) = ${r * r} \\implies r = ${r}$.`,
                `$\\therefore$ $${ordEq}$ con $C(${h}, ${k})$ y $r = ${r}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ el punto más alto $(${h}, ${k + r})$ cumple $(${h})^2 + (${k + r})^2 ${sTerm(D)}(${h}) ${sTerm(E)}(${k + r}) ${sTerm(F)} = ${h * h + (k + r) * (k + r) + D * h + E * (k + r) + F} = 0 \\implies$ la forma ordinaria es exacta ✓.`,
          finalAnswer: `$\\therefore$ Forma ordinaria: $${ordEq}$; centro $C(${h}, ${k})$ y radio $r = ${r}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-parabola-elementos',
      subjectId: 'geometria-analitica',
      topicId: 'ga-3',
      topicTitle: 'La Parábola',
      level: 'intermedio',
      build(rng) {
        const vertical = rng() < 0.5;
        const h = rInt(rng, -4, 4);
        const k = rInt(rng, -4, 4);
        const p = rPick(rng, [-3, -2, -1, 1, 2, 3]);
        const fourP = 4 * p;
        const lr = Math.abs(fourP);
        if (vertical) {
          // (x-h)^2 = 4p(y-k) => x^2 - 2hx - 4py + (h^2 + 4pk) = 0
          const D = -2 * h;
          const E = -fourP;
          const F = h * h + fourP * k;
          const gen = `x^2${sTerm(D, 'x')}${sTerm(E, 'y')}${sTerm(F)} = 0`;
          const ord = `${shiftSq('x', h)} = ${fourP}${shiftExpr('y', k)}`;
          const fy = k + p;
          const dirY = k - p;
          return {
            title: 'Parábola vertical: vértice, foco, directriz y lado recto',
            needsPlane: true,
            primaryMethodName: 'Método 1: Completar el Cuadrado (TCP) hacia la forma ordinaria',
            statement: `Lleva la parábola $${gen}$ a su forma ordinaria y determina su vértice $V$, foco $F$, ecuación de la directriz y longitud del lado recto.`,
            givenData: [
              `Ecuación general: $${gen}$`,
              `Como la variable cuadrática es $x^2$, el eje de simetría es vertical: $(x - h)^2 = 4p(y - k)$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: 'Aislamos los términos con $x$ en el lado izquierdo y pasamos los demás al derecho',
                why: 'Solo completamos el cuadrado en la variable elevada al cuadrado ($x$).',
                math: `${gen} \\iff x^2${sTerm(D, 'x')} = ${sTerm(fourP, 'y', true)}${sTerm(-F)}`
              },
              {
                stepNum: 2,
                action: `Completamos el cuadrado en $x$ sumando $(D/2)^2 = ${h * h}$ en ambos lados`,
                why: `Mitad de $${D}$ es $${-h}$; su cuadrado es $${h * h}$.`,
                math: `x^2${sTerm(D, 'x')} + ${h * h} = ${sTerm(fourP, 'y', true)}${sTerm(-F + h * h)}`
              },
              {
                stepNum: 3,
                action: `Factorizamos el trinomio a la izquierda y sacamos factor común $${fourP}$ a la derecha`,
                why: 'Al factorizar el coeficiente de $y$ aparece exactamente la forma ordinaria $(x - h)^2 = 4p(y - k)$.',
                math: `${ord}`
              },
              {
                stepNum: 4,
                action: 'Identificamos el vértice $V(h, k)$ y despejamos el parámetro focal $p$',
                why: `Igualamos $4p = ${fourP}$ para hallar la distancia dirigida del vértice al foco.`,
                math: `V = (${h}, ${k}), \\qquad 4p = ${fourP} \\implies p = \\frac{${fourP}}{4} = ${p}`
              },
              {
                stepNum: 5,
                action: 'Calculamos el foco $F(h, k+p)$, la directriz $y = k - p$ y el lado recto $|4p|$',
                why: `Como $p ${p > 0 ? '> 0$, la parábola abre hacia arriba' : '< 0$, la parábola abre hacia abajo'}: el foco está a distancia $p$ desde $V$ sobre el eje vertical y la directriz a $-p$.`,
                math: `F = (${h}, ${k} + ${parenNum(p)}) = (${h}, ${fy}), \\qquad \\text{Directriz: } y = ${k} - ${parenNum(p)} = ${dirY}, \\qquad LR = |4(${p})| = ${lr}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Fórmulas directas del vértice desde los coeficientes (D, E, F)',
                whenToUse: 'Ideal para encontrar el vértice y $p$ de forma inmediata cuando la parábola está en forma general $x^2 + Dx + Ey + F = 0$.',
                steps: [
                  `De $x^2 + Dx + Ey + F = 0$ con $D = ${D}$, $E = ${E}$, $F = ${F}$, aplicamos $h = -\\frac{D}{2} = ${h}$ y $4p = -E = ${fourP} \\implies p = ${p}$.`,
                  `Despejamos la ordenada del vértice sustituyendo $x = h = ${h}$ en la ecuación general: $(${h})^2 ${sTerm(D)}(${h}) ${sTerm(E)}k ${sTerm(F)} = 0 \\iff ${E}k = ${-(h * h + D * h + F)} \\implies k = ${k}$.`,
                  `Reconstruimos $${ord}$, foco $F(${h}, ${fy})$, directriz $y = ${dirY}$ y $LR = |${fourP}| = ${lr}$.`,
                  `$\\therefore$ $V(${h}, ${k})$, $F(${h}, ${fy})$, directriz $y = ${dirY}$, $LR = ${lr}$ $\\blacksquare$`
                ]
              },
              {
                methodName: 'Método 3: Derivada nula en el vértice (cálculo diferencial)',
                whenToUse: 'Muy intuitivo si dominas derivadas: el vértice es el punto donde la tangente es horizontal ($y\' = 0$).',
                steps: [
                  `Despejamos $y(x) = \\frac{1}{${fourP}}\\left(x^2${sTerm(D, 'x')}${sTerm(F)}\\right)$ y derivamos: $y'(x) = \\frac{2x ${sTerm(D)}}{${fourP}}$.`,
                  `Igualamos a cero: $y'(x) = 0 \\iff 2x ${sTerm(D)} = 0 \\implies h = ${h}$, y evaluamos $k = y(${h}) = ${k}$.`,
                  `Como el coeficiente cuadrático es $a = \\frac{1}{${fourP}} = \\frac{1}{4p} \\implies p = ${p}$, obtenemos $F(${h}, ${fy})$ y directriz $y = ${dirY}$.`,
                  `$\\therefore$ $${ord}$, $V(${h}, ${k})$, $F(${h}, ${fy})$, $y = ${dirY}$ $\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ en $V(${h}, ${k})$: $(${h})^2 ${sTerm(D)}(${h}) ${sTerm(E)}(${k}) ${sTerm(F)} = ${h * h + D * h + E * k + F} = 0$ y $|${fy} - ${parenNum(k)}| = ${Math.abs(p)} = |p| \\implies$ elementos verificados ✓.`,
            finalAnswer: `$\\therefore$ Ordinaria: $${ord}$; $V(${h}, ${k})$, $F(${h}, ${fy})$, directriz $y = ${dirY}$, $LR = ${lr}$ $\\blacksquare$`
          };
        } else {
          const D = -fourP;
          const E = -2 * k;
          const F = k * k + fourP * h;
          const gen = `y^2${sTerm(D, 'x')}${sTerm(E, 'y')}${sTerm(F)} = 0`;
          const ord = `${shiftSq('y', k)} = ${fourP}${shiftExpr('x', h)}`;
          const fx = h + p;
          const dirX = h - p;
          return {
            title: 'Parábola horizontal: vértice, foco, directriz y lado recto',
            needsPlane: true,
            primaryMethodName: 'Método 1: Completar el Cuadrado (TCP) hacia la forma ordinaria',
            statement: `Convierte la parábola $${gen}$ a forma ordinaria y obtén vértice $V$, foco $F$, directriz y lado recto.`,
            givenData: [
              `Ecuación general: $${gen}$`,
              `Como la variable cuadrática es $y^2$, el eje de simetría es horizontal: $(y - k)^2 = 4p(x - h)$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: 'Dejamos los términos en $y$ a la izquierda y trasladamos $x$ y la constante a la derecha',
                why: 'Preparamos el trinomio en $y$ para completar cuadrados.',
                math: `${gen} \\iff y^2${sTerm(E, 'y')} = ${sTerm(fourP, 'x', true)}${sTerm(-F)}`
              },
              {
                stepNum: 2,
                action: `Sumamos $(E/2)^2 = ${k * k}$ a ambos miembros`,
                why: `La mitad de $${E}$ es $${-k}$, cuyo cuadrado es $${k * k}$.`,
                math: `y^2${sTerm(E, 'y')} + ${k * k} = ${sTerm(fourP, 'x', true)}${sTerm(-F + k * k)}`
              },
              {
                stepNum: 3,
                action: 'Factorizamos ambos lados para obtener la ecuación ordinaria',
                why: `Sacamos factor común $${fourP}$ del lado derecho.`,
                math: `${ord}`
              },
              {
                stepNum: 4,
                action: `Leemos $V(h, k)$ y despejamos $p$ de $4p = ${fourP}$`,
                why: 'El signo de $p$ indica si abre hacia la derecha ($p>0$) o hacia la izquierda ($p<0$).',
                math: `V = (${h}, ${k}), \\qquad 4p = ${fourP} \\implies p = \\frac{${fourP}}{4} = ${p}`
              },
              {
                stepNum: 5,
                action: 'Calculamos el foco $F(h+p, k)$, la directriz $x = h-p$ y el lado recto',
                why: 'El foco se desplaza $p$ unidades horizontalmente desde el vértice.',
                math: `F = (${h} + ${parenNum(p)}, ${k}) = (${fx}, ${k}), \\qquad \\text{Directriz: } x = ${dirX}, \\qquad LR = |4(${p})| = ${lr}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Fórmulas directas desde los coeficientes generales (D, E, F)',
                whenToUse: 'Rápido cuando se busca directamente el vértice y el parámetro $p$ en $y^2 + Dx + Ey + F = 0$.',
                steps: [
                  `Con $D = ${D}$, $E = ${E}$, $F = ${F}$, calculamos $k = -\\frac{E}{2} = ${k}$ y $4p = -D = ${fourP} \\implies p = ${p}$.`,
                  `Sustituimos $y = k = ${k}$ en la ecuación general: $(${k})^2 ${sTerm(D)}h ${sTerm(E)}(${k}) ${sTerm(F)} = 0 \\iff ${D}h = ${-(k * k + E * k + F)} \\implies h = ${h}$.`,
                  `Obtenemos $${ord}$, foco $F(${fx}, ${k})$, directriz $x = ${dirX}$ y $LR = ${lr}$.`,
                  `$\\therefore$ $V(${h}, ${k})$, $F(${fx}, ${k})$, directriz $x = ${dirX}$, $LR = ${lr}$ $\\blacksquare$`
                ]
              },
              {
                methodName: 'Método 3: Derivada nula $\\frac{dx}{dy} = 0$ en el vértice',
                whenToUse: 'Alternativa analítica para parábolas horizontales donde la tangente en el vértice es vertical.',
                steps: [
                  `Despejamos $x(y) = \\frac{1}{${fourP}}\\left(y^2${sTerm(E, 'y')}${sTerm(F)}\\right)$ y derivamos respecto a $y$: $\\frac{dx}{dy} = \\frac{2y ${sTerm(E)}}{${fourP}}$.`,
                  `Anulamos la derivada: $\\frac{dx}{dy} = 0 \\iff 2y ${sTerm(E)} = 0 \\implies k = ${k}$, luego $h = x(${k}) = ${h}$.`,
                  `Del coeficiente $\\frac{1}{4p} = \\frac{1}{${fourP}} \\implies p = ${p}$, deducimos $F(${fx}, ${k})$ y directriz $x = ${dirX}$.`,
                  `$\\therefore$ $${ord}$, $V(${h}, ${k})$, $F(${fx}, ${k})$, $x = ${dirX}$ $\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ en $V(${h}, ${k})$: $(${k})^2 ${sTerm(D)}(${h}) ${sTerm(E)}(${k}) ${sTerm(F)} = ${k * k + D * h + E * k + F} = 0 \\implies$ el vértice y los elementos son exactos ✓.`,
            finalAnswer: `$\\therefore$ Ordinaria: $${ord}$; $V(${h}, ${k})$, $F(${fx}, ${k})$, directriz $x = ${dirX}$, $LR = ${lr}$ $\\blacksquare$`
          };
        }
      }
    },
    {
      id: 'ga-elipse-completa',
      subjectId: 'geometria-analitica',
      topicId: 'ga-4',
      topicTitle: 'La Elipse',
      level: 'intermedio',
      build(rng) {
        const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
        const [c, b, a] = rPick(rng, triples);
        const h = rInt(rng, -3, 3);
        const k = rInt(rng, -3, 3);
        const horiz = rng() < 0.5;
        const a2 = a * a;
        const b2 = b * b;
        const c2 = c * c;
        const eq = horiz
          ? `\\frac{${shiftSq('x', h)}}{${a2}} + \\frac{${shiftSq('y', k)}}{${b2}} = 1`
          : `\\frac{${shiftSq('x', h)}}{${b2}} + \\frac{${shiftSq('y', k)}}{${a2}} = 1`;
        const eTex = fracLatex(c, a);
        const lrTex = fracLatex(2 * b2, a);
        const v1 = horiz ? `(${h - a}, ${k})` : `(${h}, ${k - a})`;
        const v2 = horiz ? `(${h + a}, ${k})` : `(${h}, ${k + a})`;
        const f1 = horiz ? `(${h - c}, ${k})` : `(${h}, ${k - c})`;
        const f2 = horiz ? `(${h + c}, ${k})` : `(${h}, ${k + c})`;
        const cov1 = horiz ? `(${h}, ${k + b})` : `(${h + b}, ${k})`;
        const paramEq = horiz
          ? `x(t) = ${h} + ${a}\\cos t,\\; y(t) = ${k} + ${b}\\sin t`
          : `x(t) = ${h} + ${b}\\cos t,\\; y(t) = ${k} + ${a}\\sin t`;
        return {
          title: 'Elipse: centro, semiejes, focos, vértices y excentricidad',
          needsPlane: true,
          primaryMethodName: 'Método 1: Lectura directa de la forma ordinaria y relación pitagórica',
          statement: `Dada la elipse $${eq}$, determina su centro, orientación del eje mayor, semiejes $a, b, c$, vértices, focos, excentricidad $e$ y lado recto.`,
          givenData: [
            `Ecuación ordinaria: $${eq}$`,
            `Relación pitagórica de la elipse: $a^2 = b^2 + c^2$ con $a > b > 0$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Identificamos el centro $C(h, k)$ y comparamos los denominadores',
              why: 'El denominador mayor siempre es $a^2$ e indica el eje mayor de la elipse.',
              math: `C(h, k) = (${h}, ${k}), \\qquad a^2 = ${a2} > b^2 = ${b2} \\implies \\text{Eje mayor ${horiz ? 'horizontal' : 'vertical'}}`
            },
            {
              stepNum: 2,
              action: 'Calculamos los semiejes $a$ y $b$ extrayendo raíces cuadradas',
              why: '$a$ es el semieje mayor y $b$ es el semieje menor.',
              math: `a = \\sqrt{${a2}} = ${a}, \\qquad b = \\sqrt{${b2}} = ${b}`
            },
            {
              stepNum: 3,
              action: 'Despejamos la distancia semifocal $c$ de $a^2 = b^2 + c^2$',
              why: 'Los focos se ubican dentro de la elipse a distancia $c$ del centro sobre el eje mayor.',
              math: `c^2 = a^2 - b^2 = ${a2} - ${b2} = ${c2} \\implies c = \\sqrt{${c2}} = ${c}`
            },
            {
              stepNum: 4,
              action: 'Obtenemos las coordenadas de los vértices y los focos',
              why: `Sumamos y restamos $a = ${a}$ (para vértices) y $c = ${c}$ (para focos) sobre la coordenada $${horiz ? 'x' : 'y'}$ del centro.`,
              math: `V_1${v1},\\; V_2${v2} \\qquad ; \\qquad F_1${f1},\\; F_2${f2}`
            },
            {
              stepNum: 5,
              action: 'Calculamos la excentricidad $e = c/a$ y el lado recto $LR = 2b^2/a$',
              why: 'La excentricidad mide qué tan alargada es la elipse (siempre $0 < e < 1$).',
              math: `e = \\frac{c}{a} = \\frac{${c}}{${a}} = ${eTex}, \\qquad LR = \\frac{2b^2}{a} = \\frac{2(${b2})}{${a}} = ${lrTex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Parametrización trigonométrica de la elipse',
              whenToUse: 'Excelente para graficar con precisión, calcular extremos coordenados o conectar con cálculo paramétrico.',
              steps: [
                `Como $\\cos^2 t + \\sin^2 t = 1$, parametrizamos la curva como $${paramEq}$ con $t \\in [0, 2\\pi)$ y centro $C(${h}, ${k})$.`,
                `Los extremos en el eje mayor se alcanzan en $${horiz ? 't = 0, \\pi' : 't = \\frac{\\pi}{2}, \\frac{3\\pi}{2}'}$ $\\implies V_1${v1}$ y $V_2${v2}$, con semieje mayor $a = ${a}$ y menor $b = ${b}$.`,
                `La excentricidad se obtiene directamente de $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{${b2}}{${a2}}} = \\sqrt{\\frac{${c2}}{${a2}}} = ${eTex} \\implies c = ae = ${c}$.`,
                `$\\therefore$ $C(${h}, ${k})$, $V_1${v1}, V_2${v2}$, $F_1${f1}, F_2${f2}$, $e = ${eTex}$, $LR = ${lrTex}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Cortes directos con los ejes de simetría',
              whenToUse: 'Útil si prefieres deducir los vértices resolviendo ecuaciones sin memorizar fórmulas de desplazamiento.',
              steps: [
                `Cortando con la recta del eje mayor $${horiz ? `y = ${k}` : `x = ${h}`}$: $${horiz ? `\\frac{${shiftSq('x', h)}}{${a2}} = 1 \\iff ${shiftExpr('x', h)} = \\pm ${a}` : `\\frac{${shiftSq('y', k)}}{${a2}} = 1 \\iff ${shiftExpr('y', k)} = \\pm ${a}`}$ $\\implies V_1${v1}$ y $V_2${v2}$.`,
                `El covértice $B${cov1}$ dista $a = ${a}$ de cada foco ($\\because d(B, F_1) + d(B, F_2) = 2a$) $\\implies b^2 + c^2 = a^2 \\iff c = \\sqrt{${a2} - ${b2}} = ${c}$, fijando $F_1${f1}$ y $F_2${f2}$.`,
                `$\\therefore$ $a=${a}, b=${b}, c=${c}$, $e = ${eTex}$ y $LR = ${lrTex}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $b^2 + c^2 = ${b2} + ${c2} = ${a2} = a^2$ y $0 < e = ${eTex} < 1 \\implies$ todos los parámetros son consistentes ✓.`,
          finalAnswer: `$\\therefore$ $C(${h}, ${k})$, eje mayor ${horiz ? 'horizontal' : 'vertical'}, $a=${a}, b=${b}, c=${c}$, $V_1${v1}, V_2${v2}$, $F_1${f1}, F_2${f2}$, $e = ${eTex}$, $LR = ${lrTex}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-hiperbola-asintotas',
      subjectId: 'geometria-analitica',
      topicId: 'ga-5',
      topicTitle: 'La Hipérbola y sus Asíntotas',
      level: 'avanzado',
      build(rng) {
        const triples = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10]];
        const [a, b, c] = rPick(rng, triples);
        const h = rInt(rng, -3, 3);
        const k = rInt(rng, -3, 3);
        const eq = `\\frac{${shiftSq('x', h)}}{${a * a}} - \\frac{${shiftSq('y', k)}}{${b * b}} = 1`;
        const slopeTex = fracLatex(b, a);
        const eTex = fracLatex(c, a);
        return {
          title: 'Hipérbola horizontal: vértices, focos, excentricidad y asíntotas',
          needsPlane: true,
          primaryMethodName: 'Método 1: Lectura canónica y factorización igualada a cero para asíntotas',
          statement: `Analiza la hipérbola $${eq}$: calcula centro, parámetros $a, b, c$, vértices, focos, excentricidad $e$ y las ecuaciones de sus dos asíntotas.`,
          givenData: [
            `Ecuación ordinaria: $${eq}$`,
            `Término positivo en $x \\implies$ eje transverso horizontal; relación $c^2 = a^2 + b^2$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Leemos el centro $C(h, k)$ y los valores de $a^2$ y $b^2$',
              why: 'En una hipérbola, $a^2$ siempre es el denominador del término positivo (no necesariamente el más grande).',
              math: `C = (${h}, ${k}), \\qquad a^2 = ${a * a} \\implies a = ${a}, \\qquad b^2 = ${b * b} \\implies b = ${b}`
            },
            {
              stepNum: 2,
              action: 'Calculamos la distancia focal $c$ con $c^2 = a^2 + b^2$',
              why: 'En la hipérbola los focos están más lejos del centro que los vértices ($c > a$).',
              math: `c^2 = ${a * a} + ${b * b} = ${c * c} \\implies c = \\sqrt{${c * c}} = ${c}`
            },
            {
              stepNum: 3,
              action: 'Determinamos vértices, focos y excentricidad $e = c/a$',
              why: 'Sumamos y restamos $a$ y $c$ a la coordenada $x$ del centro.',
              math: `V_1(${h - a}, ${k}),\\; V_2(${h + a}, ${k}), \\qquad F_1(${h - c}, ${k}),\\; F_2(${h + c}, ${k}), \\qquad e = \\frac{${c}}{${a}} = ${eTex}`
            },
            {
              stepNum: 4,
              action: 'Obtenemos las ecuaciones de las asíntotas sustituyendo el $1$ por $0$',
              why: 'Al igualar a $0$ el miembro derecho y factorizar la diferencia de cuadrados se revelan las dos rectas guía de la hipérbola.',
              math: `\\frac{${shiftSq('x', h)}}{${a * a}} = \\frac{${shiftSq('y', k)}}{${b * b}} \\iff y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Análisis asintótico despejando $y$ ($|x| \\to \\infty$)',
              whenToUse: 'Demuestra rigurosamente por qué la curva se acerca a esas dos rectas en el infinito.',
              steps: [
                `Despejamos $y - ${parenNum(k)}$: $\\frac{${shiftSq('y', k)}}{${b * b}} = \\frac{${shiftSq('x', h)}}{${a * a}} - 1 \\implies y - ${parenNum(k)} = \\pm ${slopeTex}|${shiftExpr('x', h)}|\\sqrt{1 - \\frac{${a * a}}{${shiftSq('x', h)}}}$.`,
                `Cuando $|x| \\to \\infty$, $\\frac{${a * a}}{${shiftSq('x', h)}} \\to 0 \\implies \\sqrt{1 - \\frac{${a * a}}{${shiftSq('x', h)}}} \\to 1$, obteniendo $y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}$.`,
                `Con $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{1 + \\frac{${b * b}}{${a * a}}} = ${eTex} \\implies c = ae = ${c}$, se fijan $V(${h}\\pm ${a}, ${k})$ y $F(${h}\\pm ${c}, ${k})$.`,
                `$\\therefore$ $C(${h}, ${k})$, $e = ${eTex}$ y asíntotas $y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Rectángulo auxiliar (caja guía de $2a \\times 2b$)',
              whenToUse: 'El método favorito para trazar la hipérbola a mano en papel milimétrico.',
              steps: [
                `Trazamos el rectángulo centrado en $C(${h}, ${k})$ de semiancho $a = ${a}$ y semialto $b = ${b}$, cuyas esquinas son $(${h}\\pm ${a}, ${k}\\pm ${b})$.`,
                `Las diagonales pasan por $C(${h}, ${k})$ con pendientes $\\pm\\frac{b}{a} = \\pm ${slopeTex} \\implies$ asíntotas $y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}$.`,
                `La semidiagonal del rectángulo mide $\\sqrt{a^2 + b^2} = \\sqrt{${a * a} + ${b * b}} = ${c} = c$, radio del círculo que corta al eje transverso en los focos $F(${h}\\pm ${c}, ${k})$.`,
                `$\\therefore$ $V(${h}\\pm ${a}, ${k})$, $F(${h}\\pm ${c}, ${k})$, $e = ${eTex}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $e = ${eTex} > 1$ y $C(${h}, ${k})$ satisface ambas asíntotas ($0 = 0$) $\\implies$ análisis verificado ✓.`,
          finalAnswer: `$\\therefore$ $C(${h}, ${k})$, $a=${a}, b=${b}, c=${c}$, $V(${h}\\pm ${a}, ${k})$, $F(${h}\\pm ${c}, ${k})$, $e=${eTex}$, asíntotas $y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-discriminante-conica',
      subjectId: 'geometria-analitica',
      topicId: 'ga-6',
      topicTitle: 'Clasificación de Cónicas y Rotación de Ejes',
      level: 'avanzado',
      build(rng) {
        const cases = [
          { A: 5, B: 4, C: 2, kind: 'Elipse (o caso degenerado puntual)', sign: '< 0' },
          { A: 4, B: 4, C: 1, kind: 'Parábola (o rectas paralelas)', sign: '= 0' },
          { A: 2, B: 6, C: 1, kind: 'Hipérbola', sign: '> 0' },
          { A: 1, B: 2, C: 1, kind: 'Parábola', sign: '= 0' },
          { A: 3, B: 2, C: 3, kind: 'Elipse rotada a 45°', sign: '< 0' },
          { A: 1, B: 4, C: -2, kind: 'Hipérbola', sign: '> 0' }
        ];
        const c = rPick(rng, cases);
        const D = rInt(rng, -6, 6);
        const F = rInt(rng, -9, -1);
        const disc = c.B * c.B - 4 * c.A * c.C;
        const cot2 = fracLatex(c.A - c.C, c.B);
        const eq = `${sTerm(c.A, 'x^2', true)}${sTerm(c.B, 'xy')}${sTerm(c.C, 'y^2')}${sTerm(D, 'x')}${sTerm(F)} = 0`;
        const halfB = fracLatex(c.B, 2);
        const detM = fracLatex(4 * c.A * c.C - c.B * c.B, 4);
        const detSign = disc < 0 ? '> 0' : (disc === 0 ? '= 0' : '< 0');
        return {
          title: 'Clasificación de una cónica rotada por el discriminante y ángulo de rotación',
          needsPlane: false,
          primaryMethodName: 'Método 1: Invariante discriminante $I = B^2 - 4AC$ y ángulo de rotación',
          statement: `Clasifica la cónica $${eq}$ mediante el indicador $I = B^2 - 4AC$ y determina el valor exacto de $\\cot(2\\theta)$ necesario para eliminar el término mixto $xy$.`,
          givenData: [
            `Ecuación de 2.º grado: $${eq}$`,
            `Identificación de coeficientes cuadráticos: $A = ${c.A}$, $B = ${c.B}$, $C = ${c.C}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Extraemos $A, B, C$ de la forma general $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$',
              why: 'El tipo de cónica depende únicamente de la parte cuadrática porque $B^2 - 4AC$ es invariante bajo rotaciones y traslaciones.',
              math: `A = ${c.A}, \\qquad B = ${c.B}, \\qquad C = ${c.C}`
            },
            {
              stepNum: 2,
              action: 'Sustituimos $A, B, C$ en el discriminante $I = B^2 - 4AC$',
              why: 'Calculamos cada término por separado para evitar errores de signo.',
              math: `I = (${c.B})^2 - 4(${c.A})(${c.C}) = ${c.B * c.B} - (${4 * c.A * c.C}) = ${disc}`
            },
            {
              stepNum: 3,
              action: `Interpretamos el signo de $I = ${disc}$`,
              why: 'Si $I < 0$ es elipse, si $I = 0$ es parábola y si $I > 0$ es hipérbola.',
              math: `I = ${disc} ${c.sign} \\implies \\text{${c.kind}}`
            },
            {
              stepNum: 4,
              action: 'Calculamos $\\cot(2\\theta) = \\frac{A - C}{B}$ para el ángulo de rotación de ejes',
              why: 'Al girar los ejes un ángulo $\\theta$ que cumple esta condición, el nuevo coeficiente $B\'$ del término $x\'y\'$ se anula.',
              math: `\\cot(2\\theta) = \\frac{${c.A} - ${parenNum(c.C)}}{${c.B}} = \\frac{${c.A - c.C}}{${c.B}} = ${cot2}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Matriz simétrica de la forma cuadrática y $\\det(M)$',
              whenToUse: 'Enfoque de Álgebra Lineal que conecta cónicas rotadas con diagonalización ortogonal y eigenvalores.',
              steps: [
                `Asociamos la parte cuadrática con la matriz simétrica $M = \\begin{pmatrix} A & B/2 \\\\ B/2 & C \\end{pmatrix} = \\begin{pmatrix} ${c.A} & ${halfB} \\\\ ${halfB} & ${c.C} \\end{pmatrix}$.`,
                `Calculamos su determinante: $\\det(M) = AC - \\frac{B^2}{4} = -\\frac{I}{4} = ${detM} ${detSign}$.`,
                `Como $\\det(M) = \\lambda_1 \\lambda_2 ${detSign}$ (${disc < 0 ? 'eigenvalores del mismo signo $\\implies$ elipse' : (disc === 0 ? 'un eigenvalor nulo $\\implies$ parábola' : 'eigenvalores de signo opuesto $\\implies$ hipérbola')}), y la condición de diagonalización ortogonal da $\\cot(2\\theta) = \\frac{A-C}{B} = ${cot2}$.`,
                `$\\therefore$ $I = ${disc}$ (${c.kind}) y $\\cot(2\\theta) = ${cot2}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $B = ${c.B} \\neq 0$, la cónica está rotada y el invariante $B^2 - 4AC = ${disc} \\implies$ clasificación confirmada sin rotar previamente ✓.`,
          finalAnswer: `$\\therefore$ $I = ${disc}$ (${c.kind}); $\\cot(2\\theta) = ${cot2}$${c.A === c.C ? ' ($2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$)' : ''} $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-polar-cartesiana',
      subjectId: 'geometria-analitica',
      topicId: 'ga-7',
      topicTitle: 'Coordenadas Polares y Paramétricas',
      level: 'intermedio',
      build(rng) {
        const a = rInt(rng, 2, 6);
        const useCos = rng() < 0.5;
        const polarEq = useCos ? `r = ${2 * a}\\cos\\theta` : `r = ${2 * a}\\sin\\theta`;
        const cartEq = useCos
          ? `(x - ${a})^2 + y^2 = ${a * a}`
          : `x^2 + (y - ${a})^2 = ${a * a}`;
        const center = useCos ? `(${a}, 0)` : `(0, ${a})`;
        const diamPt = useCos ? `(${2 * a}, 0)` : `(0, ${2 * a})`;
        return {
          title: 'Conversión de ecuación polar a cartesiana e identificación geométrica',
          needsPlane: true,
          primaryMethodName: 'Método 1: Multiplicación por r y completar el cuadrado',
          statement: `Convierte la ecuación polar $${polarEq}$ a coordenadas cartesianas $(x, y)$ e identifica la curva geométrica (centro y radio).`,
          givenData: [
            `Ecuación polar: $${polarEq}$`,
            `Relaciones de transformación: $r^2 = x^2 + y^2$, $x = r\\cos\\theta$, $y = r\\sin\\theta$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Multiplicamos ambos lados de la ecuación por $r$',
              why: `Al multiplicar por $r$ aparecen directamente los bloques conocidos $r^2$ y $r\\${useCos ? 'cos' : 'sin'}\\theta$.`,
              math: `${polarEq} \\implies r^2 = ${2 * a}r\\${useCos ? 'cos' : 'sin'}\\theta`
            },
            {
              stepNum: 2,
              action: `Reemplazamos $r^2 = x^2 + y^2$ y $r\\${useCos ? 'cos' : 'sin'}\\theta = ${useCos ? 'x' : 'y'}$`,
              why: 'Eliminamos completamente las variables polares $(r, \\theta)$ para pasar al plano cartesiano.',
              math: `x^2 + y^2 = ${2 * a}${useCos ? 'x' : 'y'}`
            },
            {
              stepNum: 3,
              action: `Agrupamos en el lado izquierdo y completamos el cuadrado sumando $${a * a}$ en ambos lados`,
              why: `La mitad de $-${2 * a}$ es $-${a}$ y su cuadrado es $${a * a}$.`,
              math: useCos
                ? `(x^2 - ${2 * a}x + ${a * a}) + y^2 = ${a * a}`
                : `x^2 + (y^2 - ${2 * a}y + ${a * a}) = ${a * a}`
            },
            {
              stepNum: 4,
              action: 'Factorizamos el trinomio cuadrado perfecto e identificamos la cónica',
              why: 'Obtenemos la ecuación ordinaria de una circunferencia que pasa por el origen.',
              math: `${cartEq} \\implies \\text{Circunferencia con centro } C${center} \\text{ y radio } R = ${a}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Sustitución trigonométrica directa (sin multiplicar por r al inicio)',
              whenToUse: 'Útil para verificar que no se introducen soluciones extrañas al sustituir directamente $\\cos\\theta = x/r$ o $\\sin\\theta = y/r$.',
              steps: [
                `Sustituimos $\\${useCos ? 'cos' : 'sin'}\\theta = \\frac{${useCos ? 'x' : 'y'}}{r}$ en $${polarEq}$ $\\implies r = ${2 * a}\\cdot\\frac{${useCos ? 'x' : 'y'}}{r} \\iff r^2 = ${2 * a}${useCos ? 'x' : 'y'}$.`,
                `Como $r^2 = x^2 + y^2$, queda la forma general $x^2 + y^2 - ${2 * a}${useCos ? 'x' : 'y'} = 0$ con $${useCos ? `D = -${2 * a},\\; E = 0` : `D = 0,\\; E = -${2 * a}`}$, $F = 0$.`,
                `Con $C(-D/2, -E/2)$ y $R = \\sqrt{h^2 + k^2 - F}$ obtenemos $C${center}$ y $R = ${a}$, es decir $${cartEq}$.`,
                `$\\therefore$ $${cartEq}$, centro $C${center}$ y radio $R = ${a}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Interpretación geométrica (Teorema de Tales sobre diámetro polar)',
              whenToUse: 'Permite reconocer al instante la circunferencia sin hacer álgebra.',
              steps: [
                `En el triángulo formado por el origen $O(0,0)$, el punto extremo $Q${diamPt}$ y un punto $P(r, \\theta)$ sobre la curva, la relación $r = ${2 * a}\\${useCos ? 'cos' : 'sin'}\\theta$ indica que el ángulo $\\angle OPQ = 90^\\circ$.`,
                `Por el Teorema de Tales, el lugar geométrico es la circunferencia de diámetro $\\overline{OQ}$ (longitud $${2 * a}$) $\\implies$ radio $R = \\frac{${2 * a}}{2} = ${a}$ y centro en el punto medio $C${center}$.`,
                `$\\therefore$ $${cartEq}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ en $\\theta = ${useCos ? '0' : '\\pi/2'}$ se tiene $r = ${2 * a}$, punto $${diamPt}$, que satisface $(${a})^2 + 0 = ${a * a} \\implies$ conversión verificada ✓.`,
          finalAnswer: `$\\therefore$ $${cartEq}$ (circunferencia de centro $C${center}$ y radio $R = ${a}$) $\\blacksquare$`
        };
      }
    },

    /* ================= DERIVADAS + GEOM. ANALÍTICA CON CÁLCULO ================= */
    {
      id: 'der-conica-tangente-implicita',
      subjectId: 'derivadas',
      topicId: 'der-6',
      topicTitle: 'Geometría Analítica con Cálculo Diferencial',
      level: 'avanzado',
      build(rng) {
        const k = rPick(rng, [1, 2, 3, 4]);
        const x0 = rPick(rng, [1, 2, 3, 4]);
        const y0 = rPick(rng, [1, 2, 3]);
        const R = x0 * x0 + k * y0 * y0;
        // x^2 + k y^2 = R => 2x + 2k y y' = 0 => y' = -x / (k y)
        const mT = fracLatex(-x0, k * y0);
        const mN = fracLatex(k * y0, x0);
        // Tangent: x0 x + k y0 y = R
        const tanGen = `${sTerm(x0, 'x', true)}${sTerm(k * y0, 'y')} = ${R}`;
        // Normal: k y0 (x - x0) - x0 (y - y0) = 0 => k y0 x - x0 y = (k-1) x0 y0
        const normRhs = (k - 1) * x0 * y0;
        const normGen = `${sTerm(k * y0, 'x', true)}${sTerm(-x0, 'y')} = ${normRhs}`;
        const curveEq = k === 1 ? `x^2 + y^2 = ${R}` : `x^2 + ${k}y^2 = ${R}`;
        return {
          title: 'Rectas tangente y normal a una cónica por derivación implícita',
          needsPlane: true,
          primaryMethodName: 'Método 1: Derivación implícita respecto a x',
          statement: `Usando derivación implícita, halla las ecuaciones de la **recta tangente** y de la **recta normal** a la ${k === 1 ? 'circunferencia' : 'elipse'} $${curveEq}$ en el punto $P(${x0}, ${y0})$.`,
          givenData: [
            `Curva implícita: $${curveEq}$`,
            `Punto de tangencia: $P(x_0, y_0) = (${x0}, ${y0})$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Verificamos que el punto $P(${x0}, ${y0})$ pertenece a la curva`,
              why: 'Antes de calcular una tangente en un punto, confirmamos que satisface la ecuación.',
              math: `(${x0})^2 ${k === 1 ? '+' : `+ ${k}`}(${y0})^2 = ${x0 * x0} + ${k * y0 * y0} = ${R} \\;\\checkmark`
            },
            {
              stepNum: 2,
              action: 'Derivamos ambos miembros respecto a $x$ usando la regla de la cadena en $y^2$',
              why: `Como $y = y(x)$ es función de $x$, la derivada de $y^2$ es $2y\\frac{dy}{dx}$ y la de la constante $${R}$ es $0$.`,
              math: `\\frac{d}{dx}(x^2) + ${k === 1 ? '' : k}\\frac{d}{dx}(y^2) = \\frac{d}{dx}(${R}) \\implies 2x + ${2 * k}y\\frac{dy}{dx} = 0`
            },
            {
              stepNum: 3,
              action: `Despejamos $\\frac{dy}{dx}$ y evaluamos en $P(${x0}, ${y0})$ para obtener $m_T$`,
              why: 'La derivada evaluada en el punto de contacto es exactamente la pendiente de la recta tangente.',
              math: `\\frac{dy}{dx} = -\\frac{2x}{${2 * k}y} = -\\frac{x}{${k === 1 ? '' : k}y} \\implies m_T = -\\frac{${x0}}{${k === 1 ? '' : `${k}(`}${y0}${k === 1 ? '' : ')'}} = ${mT}`
            },
            {
              stepNum: 4,
              action: 'Construimos la recta tangente con $y - y_0 = m_T(x - x_0)$',
              why: `Multiplicamos por $${k * y0}$ para eliminar denominadores y simplificar a la forma limpia.`,
              math: `y - ${y0} = ${mT}(x - ${x0}) \\implies ${k * y0}(y - ${y0}) = -${x0}(x - ${x0}) \\implies ${tanGen}`
            },
            {
              stepNum: 5,
              action: 'Calculamos la pendiente normal $m_N = -1/m_T$ y armamos la recta normal',
              why: `La recta normal es perpendicular a la tangente en $P(${x0}, ${y0})$.`,
              math: `m_N = ${mN} \\implies y - ${y0} = ${mN}(x - ${x0}) \\implies ${normGen}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Vector gradiente $\\nabla F(x_0, y_0)$ y regla de desdoblamiento',
              whenToUse: 'El método más corto para cualquier curva de nivel $F(x, y) = 0$ y especialmente para cónicas.',
              steps: [
                `Definimos $F(x, y) = ${k === 1 ? 'x^2 + y^2' : `x^2 + ${k}y^2`} - ${R} = 0$ y calculamos su gradiente: $\\nabla F(x, y) = \\langle 2x,\\; ${2 * k}y \\rangle \\implies \\nabla F(${x0}, ${y0}) = \\langle ${2 * x0},\\; ${2 * k * y0} \\rangle$.`,
                `El vector gradiente es normal a la curva $\\implies$ tangente: $${2 * x0}(x - ${x0}) + ${2 * k * y0}(y - ${y0}) = 0 \\iff ${tanGen}$ (coincide con el desdoblamiento $x_0 x + ${k === 1 ? '' : k}y_0 y = ${R}$).`,
                `La recta normal sigue la dirección $\\vec{v}_N = \\langle ${x0},\\; ${k * y0} \\rangle$: $\\frac{x - ${x0}}{${x0}} = \\frac{y - ${y0}}{${k * y0}} \\iff ${normGen}$.`,
                `$\\therefore$ Tangente: $${tanGen}$; Normal: $${normGen}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Despeje explícito de la rama superior y Regla de la Cadena',
              whenToUse: 'Sirve para comprobar cuando $y_0 > 0$ está en la semielipse o semicircunferencia superior.',
              steps: [
                `Como $y_0 = ${y0} > 0$, despejamos $y = \\sqrt{\\frac{${R} - x^2}{${k}}} = ${k === 1 ? `(${R} - x^2)^{1/2}` : `\\frac{1}{\\sqrt{${k}}}(${R} - x^2)^{1/2}`}$.`,
                `Derivamos por Regla de la Cadena: $y'(x) = \\frac{-x}{${k === 1 ? '' : k}\\sqrt{(${R} - x^2)/${k}}} = \\frac{-x}{${k === 1 ? '' : k}y} \\implies m_T = ${mT}$ y $m_N = ${mN}$.`,
                `Aplicando la forma punto-pendiente en $P(${x0}, ${y0})$ se recuperan $${tanGen}$ y $${normGen}$.`,
                `$\\therefore$ Tangente: $${tanGen}$; Normal: $${normGen}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $m_T \\cdot m_N = \\left(${mT}\\right)\\left(${mN}\\right) = -1$ y ambas rectas pasan por $P(${x0}, ${y0}) \\implies$ tangente y normal verificadas ✓.`,
          finalAnswer: `$\\therefore$ Tangente: $${tanGen}$; Normal: $${normGen}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'der-parametrica-segunda',
      subjectId: 'derivadas',
      topicId: 'der-6',
      topicTitle: 'Derivadas en Curvas Paramétricas',
      level: 'avanzado',
      build(rng) {
        const a = rInt(rng, 2, 4);
        const b = rInt(rng, 1, 3);
        const t0 = rPick(rng, [1, 2]);
        // x(t) = t^2 + a, y(t) = b t^3 - 3 b t
        const xp0 = 2 * t0;
        const yp0 = 3 * b * t0 * t0 - 3 * b;
        const slope = fracLatex(yp0, xp0);
        const d2Num = 3 * b * (t0 * t0 + 1);
        const d2Den = 4 * t0 * t0 * t0;
        const d2Tex = fracLatex(d2Num, d2Den);
        const xpp0 = 2;
        const ypp0 = 6 * b * t0;
        const x0Val = t0 * t0 + a;
        return {
          title: 'Primera y segunda derivada de una curva paramétrica',
          needsPlane: false,
          primaryMethodName: 'Método 1: Regla de la cadena paramétrica directa',
          statement: `Para la curva paramétrica $x(t) = t^2 + ${a}$, $y(t) = ${b === 1 ? '' : b}t^3 - ${3 * b}t$, calcula $\\frac{dy}{dx}$ y $\\frac{d^2y}{dx^2}$ en el instante $t = ${t0}$.`,
          givenData: [
            `Ecuaciones paramétricas: $x(t) = t^2 + ${a}$, $y(t) = ${b === 1 ? '' : b}t^3 - ${3 * b}t$`,
            `Fórmulas: $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$ y $\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{x'(t)}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Derivamos $x(t)$ y $y(t)$ respecto al parámetro $t$',
              why: 'Aplicamos la regla de la potencia término a término.',
              math: `x'(t) = 2t, \\qquad y'(t) = ${3 * b}t^2 - ${3 * b}`
            },
            {
              stepNum: 2,
              action: 'Formamos $\\frac{dy}{dx} = \\frac{y\'(t)}{x\'(t)}$ y simplificamos dividiendo término a término',
              why: 'Separar en dos términos hace mucho más simple derivar de nuevo respecto a $t$.',
              math: `\\frac{dy}{dx} = \\frac{${3 * b}t^2 - ${3 * b}}{2t} = \\frac{${3 * b}}{2}\\left(t - t^{-1}\\right)`
            },
            {
              stepNum: 3,
              action: `Evaluamos la pendiente $\\frac{dy}{dx}$ en $t = ${t0}$`,
              why: `Sustituimos $t = ${t0}$ directamente en la fracción obtenida.`,
              math: `\\left.\\frac{dy}{dx}\\right|_{t=${t0}} = \\frac{${3 * b}(${t0})^2 - ${3 * b}}{2(${t0})} = \\frac{${yp0}}{${xp0}} = ${slope}`
            },
            {
              stepNum: 4,
              action: 'Derivamos $\\frac{dy}{dx}$ respecto a $t$ y volvemos a dividir entre $x\'(t) = 2t$',
              why: 'Recordamos el error clásico: $\\frac{d^2y}{dx^2}$ NO es $\\frac{y\'\'(t)}{x\'\'(t)}$; siempre se divide entre $x\'(t)$ otra vez.',
              math: `\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) = \\frac{${3 * b}}{2}\\left(1 + t^{-2}\\right) \\implies \\frac{d^2y}{dx^2} = \\frac{\\frac{${3 * b}}{2}\\left(1 + \\frac{1}{t^2}\\right)}{2t} = \\frac{${3 * b}(t^2 + 1)}{4t^3}`
            },
            {
              stepNum: 5,
              action: `Evaluamos $\\frac{d^2y}{dx^2}$ en $t = ${t0}$`,
              why: `Sustituimos $t = ${t0}$ y simplificamos la fracción.`,
              math: `\\left.\\frac{d^2y}{dx^2}\\right|_{t=${t0}} = \\frac{${3 * b}(${t0 * t0} + 1)}{4(${t0 * t0 * t0})} = \\frac{${d2Num}}{${d2Den}} = ${d2Tex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Fórmula compacta con derivadas segundas respecto a t',
              whenToUse: 'Evita derivar cocientes de funciones de $t$ cuando ya conoces $x\', x\'\', y\', y\'\'$ en el punto $t_0$.',
              steps: [
                `Calculamos las cuatro derivadas en $t = ${t0}$: $x'(${t0}) = ${xp0}$, $x''(${t0}) = ${xpp0}$, $y'(${t0}) = ${yp0}$ y $y''(${t0}) = ${ypp0}$.`,
                `La primera derivada es $\\frac{dy}{dx} = \\frac{${yp0}}{${xp0}} = ${slope}$.`,
                `Aplicamos $\\frac{d^2y}{dx^2} = \\frac{x'y'' - y'x''}{(x')^3} \\implies \\frac{(${xp0})(${ypp0}) - (${yp0})(${xpp0})}{(${xp0})^3} = \\frac{${xp0 * ypp0 - yp0 * xpp0}}{${xp0 * xp0 * xp0}} = ${d2Tex}$.`,
                `$\\therefore$ En $t = ${t0}$: $\\frac{dy}{dx} = ${slope}$ y $\\frac{d^2y}{dx^2} = ${d2Tex}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Eliminación del parámetro $t$ para derivar $y(x)$ explícitamente',
              whenToUse: 'Útil cuando es sencillo despejar $t$ en función de $x$ en la rama $t > 0$.',
              steps: [
                `Como $t = ${t0} > 0$, despejamos $t = \\sqrt{x - ${a}} = (x - ${a})^{1/2} \\implies y(x) = ${b === 1 ? '' : b}(x - ${a})^{3/2} - ${3 * b}(x - ${a})^{1/2}$.`,
                `Derivamos respecto a $x$: $y'(x) = \\frac{${3 * b}}{2}(x - ${a})^{1/2} - \\frac{${3 * b}}{2}(x - ${a})^{-1/2}$ y $y''(x) = \\frac{${3 * b}}{4}(x - ${a})^{-1/2} + \\frac{${3 * b}}{4}(x - ${a})^{-3/2}$.`,
                `Evaluamos en $x_0 = ${t0}^2 + ${a} = ${x0Val}$ (donde $x_0 - ${a} = ${t0 * t0}$) $\\implies y'(${x0Val}) = ${slope}$ y $y''(${x0Val}) = ${d2Tex}$.`,
                `$\\therefore$ $\\frac{dy}{dx} = ${slope}$ y $\\frac{d^2y}{dx^2} = ${d2Tex}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $\\frac{d^2y}{dx^2} = ${d2Tex} > 0 \\implies$ la curva es cóncava hacia arriba en $(${x0Val}, ${b * t0 * t0 * t0 - 3 * b * t0})$ ✓.`,
          finalAnswer: `$\\therefore$ En $t = ${t0}$: $\\frac{dy}{dx} = ${slope}$ y $\\frac{d^2y}{dx^2} = ${d2Tex}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'der-cadena-cociente',
      subjectId: 'derivadas',
      topicId: 'der-2',
      topicTitle: 'Reglas de Derivación y Cadena',
      level: 'intermedio',
      build(rng) {
        const a = rInt(rng, 2, 5);
        const b = rPick(rng, [-4, -3, -2, -1, 1, 2, 3, 4]);
        const n = rInt(rng, 3, 5);
        const x0 = rInt(rng, 0, 2);
        const innerVal = a * x0 + b;
        const derivVal = n * a * Math.pow(innerVal, n - 1);
        return {
          title: 'Derivada por Regla de la Cadena y evaluación puntual',
          needsPlane: false,
          primaryMethodName: 'Método 1: Regla de la Cadena (composición $g(u(x))$)',
          statement: `Deriva la función compuesta $f(x) = (${a}x ${sTerm(b)})^{${n}}$ paso a paso mediante la Regla de la Cadena y calcula $f'(${x0})$.`,
          givenData: [
            `Función compuesta: $f(x) = (${a}x ${sTerm(b)})^{${n}}$`,
            `Regla de la Cadena: $\\frac{d}{dx}[u(x)^n] = n \\cdot u(x)^{n-1} \\cdot u'(x)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Identificamos la función interna $u(x)$ y la función externa $g(u)$',
              why: 'Descomponer la función evita olvidar el factor $u\'(x)$ al final.',
              math: `u(x) = ${a}x ${sTerm(b)}, \\qquad g(u) = u^{${n}}`
            },
            {
              stepNum: 2,
              action: 'Derivamos la función externa y la función interna por separado',
              why: `La derivada de $u^{${n}}$ baja el exponente y le resta $1$; la derivada lineal de $${a}x ${sTerm(b)}$ es la constante $${a}$.`,
              math: `g'(u) = ${n}u^{${n - 1}}, \\qquad u'(x) = ${a}`
            },
            {
              stepNum: 3,
              action: 'Multiplicamos $g\'(u(x)) \\cdot u\'(x)$ y simplificamos coeficientes',
              why: `Aplicamos el producto de constantes $${n} \\cdot ${a} = ${n * a}$.`,
              math: `f'(x) = g'(u(x))\\cdot u'(x) \\implies f'(x) = ${n}(${a}x ${sTerm(b)})^{${n - 1}} \\cdot (${a}) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos $f'(${x0})$ paso a paso`,
              why: `Primero calculamos el paréntesis, luego la potencia y al final multiplicamos por $${n * a}$.`,
              math: `x = ${x0} \\implies f'(${x0}) = ${n * a}(${innerVal})^{${n - 1}} = ${n * a}(${Math.pow(innerVal, n - 1)}) = ${derivVal}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Derivación logarítmica',
              whenToUse: 'Generaliza la regla de la potencia a exponentes arbitrarios, productos y cocientes complejos.',
              steps: [
                `Tomamos logaritmo natural en ambos lados (donde $f(x) \\neq 0$): $\\ln|f(x)| = ${n}\\ln|${a}x ${sTerm(b)}|$.`,
                `Derivamos implícitamente respecto a $x$: $\\frac{f'(x)}{f(x)} = ${n} \\cdot \\frac{${a}}{${a}x ${sTerm(b)}} = \\frac{${n * a}}{${a}x ${sTerm(b)}}$.`,
                `Despejamos $f'(x)$ multiplicando por $f(x) = (${a}x ${sTerm(b)})^{${n}}$ $\\implies f'(x) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}} \\implies f'(${x0}) = ${derivVal}$.`,
                `$\\therefore$ $f'(x) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}$ y $f'(${x0}) = ${derivVal}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Diferenciales de Leibniz (dy/dx = dy/du · du/dx)',
              whenToUse: 'Muy claro en física e ingeniería para seguir la propagación de tasas de cambio encadenadas.',
              steps: [
                `Sea $u = ${a}x ${sTerm(b)}$ y $y = u^{${n}}$ $\\implies \\frac{du}{dx} = ${a}$ y $\\frac{dy}{du} = ${n}u^{${n - 1}}$.`,
                `Por Leibniz: $\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx} = (${n}u^{${n - 1}})(${a}) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}$.`,
                `En $x = ${x0}$ tenemos $u = ${innerVal} \\implies \\left.\\frac{dy}{dx}\\right|_{x=${x0}} = ${n * a}(${innerVal})^{${n - 1}} = ${derivVal}$.`,
                `$\\therefore$ $f'(x) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}$ y $f'(${x0}) = ${derivVal}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ el grado de $f(x)$ es $${n}$, su derivada $f'(x)$ tiene grado $${n - 1}$ y coeficiente líder $${n * a} \\cdot ${a}^{${n - 1}} = ${n} \\cdot ${a}^{${n}} \\implies$ derivada verificada ✓.`,
          finalAnswer: `$\\therefore$ $f'(x) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}$ y $f'(${x0}) = ${derivVal}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'der-optimizacion-extremos',
      subjectId: 'derivadas',
      topicId: 'der-4',
      topicTitle: 'Máximos, Mínimos y Concavidad',
      level: 'intermedio',
      build(rng) {
        // f(x) = x^3 - 3 a^2 x + c => f'(x) = 3(x-a)(x+a), critics at -a (max) and a (min)
        const a = rInt(rng, 1, 4);
        const c = rInt(rng, -5, 6);
        const bCoef = -3 * a * a;
        const fMax = Math.pow(-a, 3) + bCoef * (-a) + c;
        const fMin = Math.pow(a, 3) + bCoef * a + c;
        const fnTex = `x^3 ${sTerm(bCoef, 'x')}${sTerm(c)}`;
        return {
          title: 'Puntos críticos, máximo local, mínimo local y punto de inflexión',
          needsPlane: true,
          primaryMethodName: 'Método 1: Criterio de la Segunda Derivada (concavidad)',
          statement: `Para la función cúbica $f(x) = ${fnTex}$, determina sus puntos críticos, clasifícalos con el criterio de la segunda derivada y halla su punto de inflexión.`,
          givenData: [
            `Función: $f(x) = ${fnTex}$`,
            `Criterio: $f'(x_0) = 0$ y $f''(x_0) > 0$ (mínimo) o $f''(x_0) < 0$ (máximo)`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos la primera derivada $f\'(x)$ y la igualamos a cero',
              why: 'Los extremos locales de un polinomio ocurren donde la recta tangente es horizontal ($f\'(x) = 0$).',
              math: `f'(x) = 3x^2 ${sTerm(bCoef)} = 0 \\iff 3(x^2 - ${a * a}) = 0`
            },
            {
              stepNum: 2,
              action: 'Factorizamos la diferencia de cuadrados para hallar los puntos críticos',
              why: 'Cada factor igualado a cero nos da una abscisa crítica.',
              math: `3(x - ${a})(x + ${a}) = 0 \\iff x_1 = -${a} \\;\\lor\\; x_2 = ${a}`
            },
            {
              stepNum: 3,
              action: 'Calculamos la segunda derivada $f\'\'(x)$ y la evaluamos en cada punto crítico',
              why: 'El signo de $f\'\'(x)$ revela la concavidad local.',
              math: `f''(x) = 6x \\implies f''(-${a}) = ${-6 * a} < 0 \\;(\\text{máximo}), \\qquad f''(${a}) = ${6 * a} > 0 \\;(\\text{mínimo})`
            },
            {
              stepNum: 4,
              action: `Calculamos las ordenadas $f(-${a})$ y $f(${a})$`,
              why: 'Sustituimos los valores críticos en la función original $f(x)$, nunca en $f\'(x)$.',
              math: `f(-${a}) = (-${a})^3 ${sTerm(bCoef)}(-${a})${sTerm(c)} = ${fMax}, \\qquad f(${a}) = (${a})^3 ${sTerm(bCoef)}(${a})${sTerm(c)} = ${fMin}`
            },
            {
              stepNum: 5,
              action: 'Igualamos $f\'\'(x) = 0$ para localizar el punto de inflexión',
              why: 'Como $f\'\'(x) = 6x$ cambia de negativa a positiva al cruzar $x = 0$, hay cambio de concavidad.',
              math: `6x = 0 \\iff x = 0 \\implies f(0) = ${c} \\implies \\text{Inflexión en } (0, ${c})`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Criterio de la Primera Derivada (tabla de monotonía)',
              whenToUse: 'Más general que la segunda derivada, pues funciona incluso cuando $f\'\'(x_0) = 0$ o no existe.',
              steps: [
                `Con $f'(x) = 3(x + ${a})(x - ${a})$, analizamos su signo en los intervalos $(-\\infty, -${a})$, $(-${a}, ${a})$ y $(${a}, \\infty)$.`,
                `Para $x < -${a}$: $f'(x) > 0$ (crece); para $-${a} < x < ${a}$: $f'(x) < 0$ (decrece); para $x > ${a}$: $f'(x) > 0$ (crece).`,
                `Al cambiar de $(+) \\to (-)$ en $x = -${a} \\implies$ máximo local $(-${a}, ${fMax})$; de $(-) \\to (+)$ en $x = ${a} \\implies$ mínimo local $(${a}, ${fMin})$.`,
                `La pendiente mínima de la parábola $f'(x) = 3x^2 ${sTerm(bCoef)}$ ocurre en su vértice $x = 0 \\implies$ inflexión en $(0, ${c})$. $\\therefore$ Máx $(-${a}, ${fMax})$, Mín $(${a}, ${fMin})$, Inflexión $(0, ${c})$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Simetría impar trasladada (traslación vertical)',
              whenToUse: 'Aprovecha la simetría de las cúbicas sin término cuadrático ($Ax^3 + Bx + C$) para hallar la inflexión al instante.',
              steps: [
                `Definimos $g(x) = f(x) - (${c}) = x^3 ${sTerm(bCoef, 'x')}$; como $g(-x) = -g(x)$, es impar $\\implies$ su centro de simetría (punto de inflexión) es $(0, 0)$, trasladado a $(0, ${c})$ en $f$.`,
                `Calculamos solo un extremo positivo $x = ${a}$: $f(${a}) = ${fMin}$ (mínimo), y por simetría puntual el otro está en $x = -${a}$ con $f(-${a}) = 2(${c}) - (${fMin}) = ${fMax}$ (máximo).`,
                `$\\therefore$ Máximo $(-${a}, ${fMax})$, mínimo $(${a}, ${fMin})$, inflexión $(0, ${c})$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ el promedio de las alturas extremas es $\\frac{${fMax} + ${parenNum(fMin)}}{2} = ${c} = f(0) \\implies$ simetría respecto al punto de inflexión $(0, ${c})$ verificada ✓.`,
          finalAnswer: `$\\therefore$ Máximo local en $(-${a}, ${fMax})$; mínimo local en $(${a}, ${fMin})$; punto de inflexión en $(0, ${c})$ $\\blacksquare$`
        };
      }
    },

    /* ================= INTEGRALES + GEOM. ANALÍTICA CON CÁLCULO ================= */
    {
      id: 'int-sustitucion-definida',
      subjectId: 'integrales',
      topicId: 'int-2',
      topicTitle: 'Integración por Sustitución',
      level: 'intermedio',
      build(rng) {
        const a = rInt(rng, 1, 4);
        const upper = rInt(rng, 1, 3);
        const u0 = a;
        const u1 = upper * upper + a;
        const val = fracLatex(u1 * u1 * u1 - u0 * u0 * u0, 3);
        const uPow6 = Math.pow(upper, 6);
        const uPow4 = Math.pow(upper, 4);
        const uPow2 = upper * upper;
        const expNum = uPow6 + 3 * a * uPow4 + 3 * a * a * uPow2;
        return {
          title: 'Integral definida por cambio de variable (cambiando límites)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Sustitución u con cambio inmediato de límites',
          statement: `Calcula el valor exacto de la integral definida $$\\int_{0}^{${upper}} 2x(x^2 + ${a})^2\\,dx$$ aplicando sustitución con cambio de límites.`,
          givenData: [
            `Integrando: $2x(x^2 + ${a})^2$ en $[0, ${upper}]$`,
            `Notamos que $2x$ es exactamente la derivada de $x^2 + ${a}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Elegimos la sustitución $u = x^2 + ${a}$ y calculamos su diferencial $du$`,
              why: 'Buscamos una expresión interna cuya derivada aparezca multiplicando al diferencial $dx$.',
              math: `u = x^2 + ${a} \\implies du = 2x\\,dx`
            },
            {
              stepNum: 2,
              action: 'Transformamos los límites de integración de $x$ a $u$',
              why: 'Al actualizar los límites ya no es necesario regresar a la variable $x$ al final.',
              math: `x = 0 \\implies u = 0^2 + ${a} = ${u0}; \\qquad x = ${upper} \\implies u = ${upper}^2 + ${a} = ${u1}`
            },
            {
              stepNum: 3,
              action: 'Reescribimos la integral en términos de $u$ y aplicamos la regla de la potencia',
              why: 'La antiderivada de $u^2$ es $\\frac{u^3}{3}$.',
              math: `\\int_{${u0}}^{${u1}} u^2\\,du = \\left[\\frac{u^3}{3}\\right]_{${u0}}^{${u1}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos con el Teorema Fundamental del Cálculo $F(${u1}) - F(${u0})$`,
              why: 'Elevamos al cubo cada límite, restamos los numeradores y simplificamos la fracción.',
              math: `\\frac{${u1}^3}{3} - \\frac{${u0}^3}{3} = \\frac{${u1 * u1 * u1} - ${u0 * u0 * u0}}{3} = \\frac{${u1 * u1 * u1 - u0 * u0 * u0}}{3} = ${val}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Sustitución regresando a la variable original x',
              whenToUse: 'Preferido cuando necesitas primero la antiderivada indefinida $F(x)$ antes de evaluar en $[0, b]$.',
              steps: [
                `Con $u = x^2 + ${a} \\implies du = 2x\\,dx$, calculamos la integral indefinida: $\\int u^2\\,du = \\frac{u^3}{3} + C = \\frac{(x^2 + ${a})^3}{3} + C$.`,
                `Aplicamos Barrow en los límites originales $x \\in [0, ${upper}]$: $\\left[\\frac{(x^2 + ${a})^3}{3}\\right]_0^{${upper}} = \\frac{(${u1})^3 - (${u0})^3}{3} = ${val}$.`,
                `$\\therefore\\; \\int_{0}^{${upper}} 2x(x^2 + ${a})^2\\,dx = ${val}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Expansión algebraica del polinomio (sin sustitución)',
              whenToUse: 'Alternativa completamente elemental cuando el exponente es pequeño (como $2$) y deseas evitar cambios de variable.',
              steps: [
                `Expandimos el integrando: $2x(x^2 + ${a})^2 = 2x(x^4 + ${2 * a}x^2 + ${a * a}) \\implies 2x^5 + ${4 * a}x^3 + ${2 * a * a}x$.`,
                `Integramos término a término: $\\left[\\frac{x^6}{3} + ${a}x^4 + ${a * a}x^2\\right]_0^{${upper}} = \\frac{${uPow6}}{3} + ${a * uPow4} + ${a * a * uPow2} = \\frac{${expNum}}{3} \\implies ${val}$.`,
                `$\\therefore$ El valor exacto es $${val}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ al derivar $F(x) = \\frac{(x^2+${a})^3}{3}$ resulta $F'(x) = 3\\frac{(x^2+${a})^2}{3}\\cdot 2x = 2x(x^2+${a})^2 \\implies$ primitiva e integral verificadas ✓.`,
          finalAnswer: `$\\therefore$ $${val}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-volumen-discos',
      subjectId: 'integrales',
      topicId: 'int-5',
      topicTitle: 'Volúmenes de Revolución',
      level: 'avanzado',
      build(rng) {
        const k = rInt(rng, 1, 4);
        const b = rInt(rng, 2, 5);
        // Rotate y = k sqrt(x) around x-axis on [0, b] => paraboloid! V = pi int_0^b k^2 x dx = pi k^2 b^2 / 2
        const num = k * k * b * b;
        const volCoef = fracLatex(num, 2);
        return {
          title: 'Volumen de un paraboloide de revolución (Método de Discos)',
          needsPlane: true,
          primaryMethodName: 'Método 1: Método de Discos (rebanadas perpendiculares al eje x)',
          statement: `Calcula el volumen exacto del sólido generado al girar la región limitada por la parábola $y = ${k === 1 ? '' : k}\\sqrt{x}$, el eje $x$ y la recta $x = ${b}$ alrededor del eje $x$.`,
          givenData: [
            `Radio de cada disco circular: $R(x) = ${k === 1 ? '' : k}\\sqrt{x}$`,
            `Intervalo de integración: $x \\in [0, ${b}]$`,
            `Fórmula de discos: $V = \\pi \\int_{a}^{b} [R(x)]^2\\,dx$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Planteamos la integral del volumen elevando el radio $R(x)$ al cuadrado',
              why: 'Cada rebanada perpendicular al eje $x$ es un disco de área $\\pi [R(x)]^2$ y espesor $dx$.',
              math: `R(x) = ${k === 1 ? '' : k}\\sqrt{x} \\implies V = \\pi \\int_{0}^{${b}} \\left(${k === 1 ? '' : k}\\sqrt{x}\\right)^2\\,dx = \\pi \\int_{0}^{${b}} ${k * k === 1 ? '' : k * k}x\\,dx`
            },
            {
              stepNum: 2,
              action: `Sacamos la constante $${k * k}$ fuera de la integral e integramos $x$`,
              why: 'La antiderivada de $x^1$ es $\\frac{x^2}{2}$.',
              math: `V = ${k * k === 1 ? '' : k * k}\\pi \\left[\\frac{x^2}{2}\\right]_{0}^{${b}}`
            },
            {
              stepNum: 3,
              action: `Evaluamos en el límite superior $x = ${b}$ y restamos en $x = 0$`,
              why: 'Aplicamos el Teorema Fundamental del Cálculo sin omitir la sustitución de ambos límites.',
              math: `V = ${k * k === 1 ? '' : k * k}\\pi \\left(\\frac{${b}^2}{2} - \\frac{0^2}{2}\\right) = ${k * k === 1 ? '' : k * k}\\pi \\left(\\frac{${b * b}}{2}\\right)`
            },
            {
              stepNum: 4,
              action: 'Multiplicamos y simplificamos el coeficiente exacto de $\\pi$',
              why: 'Expresamos el resultado exacto en unidades cúbicas.',
              math: `V = \\frac{${num}}{2}\\pi \\implies V = ${volCoef}\\pi\\text{ u}^3`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Cascarones Cilíndricos (integrando respecto a y)',
              whenToUse: 'Confirma el resultado usando capas paralelas al eje de rotación $x$; excelente práctica para comparar ambos métodos.',
              steps: [
                `Despejamos $x$ en función de $y$: $y = ${k === 1 ? '' : k}\\sqrt{x} \\iff x = \\frac{y^2}{${k * k}}$ para $y \\in [0, ${k === 1 ? '' : k}\\sqrt{${b}}]$.`,
                `Cada cascarón cilíndrico tiene radio $y$ y longitud $h(y) = ${b} - \\frac{y^2}{${k * k}}$ $\\implies V = 2\\pi\\int_{0}^{${k === 1 ? '' : k}\\sqrt{${b}}} y\\left(${b} - \\frac{y^2}{${k * k}}\\right)dy$.`,
                `Integramos: $V = 2\\pi\\left[\\frac{${b}y^2}{2} - \\frac{y^4}{${4 * k * k}}\\right]_0^{${k === 1 ? '' : k}\\sqrt{${b}}} = 2\\pi\\left(\\frac{${k * k * b * b}}{2} - \\frac{${k * k * b * b}}{4}\\right) = 2\\pi\\left(\\frac{${num}}{4}\\right) = ${volCoef}\\pi$.`,
                `$\\therefore\\; V = ${volCoef}\\pi\\text{ u}^3\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Teorema de Arquímedes (razón respecto al cilindro circunscrito)',
              whenToUse: 'Atajo geométrico clásico para paraboloides de revolución: su volumen es exactamente la mitad del cilindro circunscrito.',
              steps: [
                `El paraboloide encaja en un cilindro de radio basal $R = ${k === 1 ? '' : k}\\sqrt{${b}}$ ($R^2 = ${k * k * b}$) y altura $H = ${b}$.`,
                `El volumen del cilindro es $V_{\\text{cil}} = \\pi R^2 H = \\pi(${k * k * b})(${b}) = ${num}\\pi \\implies V_{\\text{parab}} = \\frac{1}{2}V_{\\text{cil}} = ${volCoef}\\pi$.`,
                `$\\therefore\\; V = ${volCoef}\\pi\\text{ u}^3\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ por Arquímedes el paraboloide ocupa $\\frac{1}{2}$ del cilindro de volumen $${num}\\pi \\implies V = ${volCoef}\\pi\\text{ u}^3$ verificado ✓.`,
          finalAnswer: `$\\therefore$ $V = ${volCoef}\\pi\\text{ u}^3$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-area-polar-longitud',
      subjectId: 'integrales',
      topicId: 'int-6',
      topicTitle: 'Geometría Analítica con Cálculo Integral',
      level: 'avanzado',
      build(rng) {
        const a = rInt(rng, 2, 5);
        // Area of cardioid r = a(1 + cos theta) over [0, 2pi]: A = (1/2) int_0^{2pi} a^2(1 + 2cos + cos^2) dtheta = 3/2 pi a^2
        const coefTex = fracLatex(3 * a * a, 2);
        return {
          title: 'Área exacta encerrada por una cardioide en coordenadas polares',
          needsPlane: true,
          primaryMethodName: 'Método 1: Integral polar en $[0, 2\\pi]$ con identidad de ángulo medio',
          statement: `Calcula el área exacta encerrada por la cardioide polar $r = ${a}(1 + \\cos\\theta)$ en el intervalo $\\theta \\in [0, 2\\pi]$.`,
          givenData: [
            `Curva polar: $r(\\theta) = ${a}(1 + \\cos\\theta)$`,
            `Fórmula de área polar: $A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} [r(\\theta)]^2\\,d\\theta$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Sustituimos $r(\\theta)$ en la integral de área y desarrollamos el binomio al cuadrado',
              why: 'Expandir $(1 + \\cos\\theta)^2$ nos permite integrar cada término con identidades elementales.',
              math: `A = \\frac{1}{2}\\int_{0}^{2\\pi} ${a * a}(1 + 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta`
            },
            {
              stepNum: 2,
              action: 'Aplicamos la identidad de ángulo medio $\\cos^2\\theta = \\frac{1 + \\cos(2\\theta)}{2}$',
              why: 'Reemplazar $\\cos^2\\theta$ elimina la potencia par y deja únicamente cosenos lineales.',
              math: `1 + \\cos^2\\theta = \\frac{3}{2} + \\frac{1}{2}\\cos(2\\theta) \\implies A = \\frac{${a * a}}{2}\\int_{0}^{2\\pi} \\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos(2\\theta)\\right)\\,d\\theta`
            },
            {
              stepNum: 3,
              action: 'Integramos término a término respecto a $\\theta$',
              why: 'La antiderivada de $\\cos(2\\theta)$ es $\\frac{1}{2}\\sin(2\\theta)$.',
              math: `A = \\frac{${a * a}}{2}\\left[\\frac{3}{2}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin(2\\theta)\\right]_{0}^{2\\pi}`
            },
            {
              stepNum: 4,
              action: 'Evaluamos en $2\\pi$ y en $0$ usando $\\sin(2\\pi) = \\sin(4\\pi) = \\sin(0) = 0$',
              why: 'Todos los términos trigonométricos se anulan en un periodo completo y sobrevive solo el término lineal.',
              math: `A = \\frac{${a * a}}{2}\\left(\\frac{3}{2}(2\\pi) - 0\\right) = \\frac{${a * a}}{2}(3\\pi) \\implies A = ${coefTex}\\pi`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Simetría respecto al eje polar (integrar en $[0, \\pi]$ y duplicar)',
              whenToUse: 'Simplifica el intervalo de evaluación y evita confusiones con bucles dobles en curvas polares simétricas.',
              steps: [
                `Como $\\cos(-\\theta) = \\cos\\theta$, la cardioide es simétrica respecto al eje polar $\\implies A = 2\\cdot\\frac{1}{2}\\int_{0}^{\\pi} ${a * a}(1 + \\cos\\theta)^2\\,d\\theta = ${a * a}\\int_{0}^{\\pi}\\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right)d\\theta$.`,
                `Evaluando entre $0$ y $\\pi$ (donde $\\sin\\pi = \\sin 2\\pi = 0$): $A = ${a * a}\\left(\\frac{3}{2}\\pi - 0\\right) = ${coefTex}\\pi$.`,
                `$\\therefore\\; A = ${coefTex}\\pi\\text{ u}^2\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Identidad $1 + \\cos\\theta = 2\\cos^2(\\theta/2)$ y fórmula de Wallis',
              whenToUse: 'Elegante y compacto: transforma toda la integral en una sola potencia de coseno.',
              steps: [
                `Reescribimos $r(\\theta) = ${2 * a}\\cos^2(\\theta/2) \\implies A = \\frac{1}{2}\\int_{0}^{2\\pi} ${4 * a * a}\\cos^4(\\theta/2)\\,d\\theta$.`,
                `Con $u = \\theta/2$ ($d\\theta = 2\\,du$, $u \\in [0, \\pi]$): $A = ${4 * a * a}\\int_{0}^{\\pi}\\cos^4 u\\,du = ${4 * a * a}\\left(\\frac{3\\pi}{8}\\right) = ${coefTex}\\pi$ (por Wallis: $\\int_0^{\\pi}\\cos^4 u\\,du = \\frac{3\\pi}{8}$).`,
                `$\\therefore\\; A = ${coefTex}\\pi\\text{ u}^2\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ toda cardioide $r = a(1 + \\cos\\theta)$ encierra $1.5$ veces el área de su círculo base $\\pi a^2 = ${a * a}\\pi \\implies A = \\frac{3}{2}(${a * a}\\pi) = ${coefTex}\\pi$ verificado ✓.`,
          finalAnswer: `$\\therefore$ $A = ${coefTex}\\pi\\text{ u}^2$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-fracciones-parciales',
      subjectId: 'integrales',
      topicId: 'int-4',
      topicTitle: 'Fracciones Parciales',
      level: 'avanzado',
      build(rng) {
        const r1 = rInt(rng, 1, 4);
        const r2 = r1 + rPick(rng, [2, 3, 4]);
        const A = rInt(rng, 1, 3);
        const B = rPick(rng, [-3, -2, -1, 1, 2, 3]);
        // A/(x - r1) + B/(x + r2) = [(A+B)x + (A r2 - B r1)] / ((x-r1)(x+r2))
        const p = A + B;
        const q = A * r2 - B * r1;
        const denB = r2 - r1;
        const denC = -r1 * r2;
        const numStr = p === 0 ? `${q}` : `${sTerm(p, 'x', true)}${sTerm(q)}`;
        const denStr = `x^2${sTerm(denB, 'x')}${sTerm(denC)}`;
        const ansExpr = `${sTerm(A, `\\ln|x-${r1}|`, true)}${sTerm(B, `\\ln|x+${r2}|`)} + C`;
        const qpR1 = 2 * r1 + denB;
        const qpR2 = -2 * r2 + denB;
        return {
          title: 'Integral racional por descomposición en fracciones parciales',
          needsPlane: false,
          primaryMethodName: 'Método 1: Fracciones parciales por evaluación en polos (Heaviside)',
          statement: `Calcula la integral indefinida $$\\int \\frac{${numStr}}{${denStr}}\\,dx$$ descomponiendo en fracciones parciales.`,
          givenData: [
            `Fracción racional propia (grado numerador $<$ grado denominador)`,
            `Denominador factorizable en factores lineales distintos`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Factorizamos el denominador buscando dos números que sumen $${denB}$ y multipliquen $${denC}$`,
              why: 'Cada factor lineal distinto aporta una fracción simple del tipo $\\frac{C}{x-r}$.',
              math: `${denStr} = (x - ${r1})(x + ${r2})`
            },
            {
              stepNum: 2,
              action: 'Planteamos la descomposición en fracciones parciales y eliminamos denominadores',
              why: `Multiplicamos toda la identidad por $(x - ${r1})(x + ${r2})$ para obtener una igualdad polinomial.`,
              math: `\\frac{${numStr}}{(x-${r1})(x+${r2})} = \\frac{A}{x-${r1}} + \\frac{B}{x+${r2}} \\implies ${numStr} = A(x+${r2}) + B(x-${r1})`
            },
            {
              stepNum: 3,
              action: `Evaluamos en las raíces $x = ${r1}$ y $x = -${r2}$ (método de Heaviside)`,
              why: 'Cada raíz anula uno de los paréntesis y despeja la otra constante de inmediato.',
              math: `x = ${r1}:\\; ${p * r1 + q} = A(${r1 + r2}) \\implies A = ${A}; \\qquad x = -${r2}:\\; ${-p * r2 + q} = B(${-r2 - r1}) \\implies B = ${B}`
            },
            {
              stepNum: 4,
              action: 'Integramos cada fracción simple aplicando $\\int \\frac{du}{u} = \\ln|u| + C$',
              why: 'Como el coeficiente de $x$ en cada denominador es $1$, las integrales son logaritmos directos.',
              math: `\\int \\left(\\frac{${A}}{x-${r1}} ${B >= 0 ? `+ \\frac{${B}}{x+${r2}}` : `- \\frac{${Math.abs(B)}}{x+${r2}}`}\\right)dx = ${ansExpr}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Sistema de ecuaciones por coeficientes indeterminados',
              whenToUse: 'Método general que funciona siempre, incluso cuando hay factores repetidos o cuadráticos irreducibles.',
              steps: [
                `Agrupamos potencias de $x$ en $A(x + ${r2}) + B(x - ${r1}) = (A + B)x + (${r2}A - ${r1}B) = ${numStr}$.`,
                `Igualamos coeficientes $\\implies \\begin{cases} A + B = ${p} \\\\ ${r2}A - ${r1}B = ${q} \\end{cases}$; multiplicando la primera por $${r1}$ y sumando: $(${r1 + r2})A = ${r1 * p + q} \\implies A = ${A}$ y $B = ${p} - (${A}) = ${B}$.`,
                `Integramos ambas fracciones simples obteniendo $${ansExpr}$.`,
                `$\\therefore\\; \\int \\frac{${numStr}}{${denStr}}\\,dx = ${ansExpr}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Fórmula de residuo $C_i = \\frac{P(r_i)}{Q\'(r_i)}$',
              whenToUse: 'Atajo analítico rapidísimo para polos simples $Q(r_i) = 0$ sin expandir el numerador.',
              steps: [
                `Definimos $P(x) = ${numStr}$ y $Q(x) = ${denStr} \\implies Q'(x) = 2x ${sTerm(denB)}$.`,
                `Evaluamos los residuos: $A = \\frac{P(${r1})}{Q'(${r1})} = \\frac{${p * r1 + q}}{${qpR1}} = ${A}$ y $B = \\frac{P(-${r2})}{Q'(-${r2})} = \\frac{${-p * r2 + q}}{${qpR2}} = ${B}$.`,
                `Sustituyendo en la integral obtenemos $${ansExpr}$. $\\therefore\\; ${ansExpr}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ al recomponer $\\frac{${A}(x+${r2}) ${B >= 0 ? '+' : '-'} ${Math.abs(B)}(x-${r1})}{(x-${r1})(x+${r2})} = \\frac{${numStr}}{${denStr}} \\implies$ descomposición e integral verificadas ✓.`,
          finalAnswer: `$\\therefore$ $${ansExpr}$ $\\blacksquare$`
        };
      }
    },

    /* ================= LÍMITES ================= */
    {
      id: 'lim-indet-factor',
      subjectId: 'limites',
      topicId: 'lim-2',
      topicTitle: 'Límites $\\frac{0}{0}$ por Factorización',
      level: 'basico',
      build(rng) {
        const a = rInt(rng, 2, 7);
        const b = rPick(rng, [-5, -3, -2, 1, 2, 3, 4]);
        // lim_{x->a} (x^2 + (b-a)x - ab) / (x^2 - a^2) = (a + b) / (2a)
        const coefX = b - a;
        const cTerm = -a * b;
        const num = `x^2${sTerm(coefX, 'x')}${sTerm(cTerm)}`;
        const ans = fracLatex(a + b, 2 * a);
        return {
          title: 'Límite indeterminado $\\frac{0}{0}$ por factorización y cancelación',
          needsPlane: false,
          primaryMethodName: 'Método 1: Factorización algebraica y cancelación de (x - a)',
          statement: `Evalúa paso a paso el límite $$\\lim_{x \\to ${a}} \\frac{${num}}{x^2 - ${a * a}}$$`,
          givenData: [
            `Tendencia: $x \\to ${a}$`,
            `Numerador: $P(x) = ${num}$; Denominador: $Q(x) = x^2 - ${a * a}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Evaluamos por sustitución directa para identificar el tipo de límite',
              why: 'Siempre comprobamos si existe indeterminación antes de transformar algebraicamente.',
              math: `\\frac{(${a})^2 ${sTerm(coefX)}(${a}) ${sTerm(cTerm)}}{(${a})^2 - ${a * a}} = \\frac{0}{0} \\implies \\text{Indeterminación } \\frac{0}{0}`
            },
            {
              stepNum: 2,
              action: 'Factorizamos el numerador y la diferencia de cuadrados del denominador',
              why: `Como $x = ${a}$ anula ambos polinomios, $(x - ${a})$ es factor común en ambos.`,
              math: `\\frac{${num}}{x^2 - ${a * a}} = \\frac{(x - ${a})(x ${sTerm(b)})}{(x - ${a})(x + ${a})}`
            },
            {
              stepNum: 3,
              action: `Cancelamos el factor común $(x - ${a})$ válido porque $x \\to ${a}$ implica $x \\neq ${a}$`,
              why: `Eliminar el factor responsable del $0/0$ produce una función continua en $x = ${a}$.`,
              math: `x \\neq ${a} \\implies \\lim_{x \\to ${a}} \\frac{x ${sTerm(b)}}{x + ${a}}`
            },
            {
              stepNum: 4,
              action: `Sustituimos $x = ${a}$ en la expresión simplificada y reducimos la fracción`,
              why: `Ahora el denominador es $${2 * a} \\neq 0$, así que la sustitución directa entrega el límite exacto.`,
              math: `\\frac{${a} ${sTerm(b)}}{${a} + ${a}} = \\frac{${a + b}}{${2 * a}} = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: "Método 2: Regla de L'Hôpital (forma $\\frac{0}{0}$)",
              whenToUse: 'Excelente cuando ya conoces derivadas o cuando factorizar un polinomio de grado alto resulta laborioso.',
              steps: [
                `Verificamos la hipótesis $0/0$: $P(${a}) = 0$ y $Q(${a}) = 0 \\implies$ aplica la Regla de L'Hôpital.`,
                `Derivamos numerador y denominador por separado: $\\lim_{x \\to ${a}} \\frac{P'(x)}{Q'(x)} = \\lim_{x \\to ${a}} \\frac{2x ${sTerm(coefX)}}{2x}$.`,
                `Evaluamos en $x = ${a}$: $\\frac{2(${a}) ${sTerm(coefX)}}{2(${a})} = \\frac{${a + b}}{${2 * a}} = ${ans}$.`,
                `$\\therefore\\; \\lim_{x \\to ${a}} \\frac{${num}}{x^2 - ${a * a}} = ${ans}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Cambio de variable $h = x - a$ (llevando el límite a $0$)',
              whenToUse: 'Útil para aislar el factor problemático $h$ sin necesidad de adivinar raíces por tanteo.',
              steps: [
                `Sea $h = x - ${a} \\iff x = ${a} + h$, con $h \\to 0$.`,
                `Sustituimos: $P(${a} + h) = h(h ${sTerm(a + b)})$ y $Q(${a} + h) = h(h + ${2 * a})$.`,
                `Cancelamos $h \\neq 0$: $\\lim_{h \\to 0} \\frac{h ${sTerm(a + b)}}{h + ${2 * a}} = \\frac{${a + b}}{${2 * a}} = ${ans}$.`,
                `$\\therefore$ El límite vale $${ans}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ por Regla de L'Hôpital $\\lim_{x\\to ${a}}\\frac{2x ${sTerm(coefX)}}{2x} = \\frac{${2 * a + coefX}}{${2 * a}} = ${ans} \\implies$ resultado confirmado ✓.`,
          finalAnswer: `$\\therefore$ $${ans}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'lim-lhopital',
      subjectId: 'limites',
      topicId: 'lim-5',
      topicTitle: "Regla de L'Hôpital",
      level: 'avanzado',
      build(rng) {
        const k = rInt(rng, 2, 5);
        const m = rInt(rng, 1, 4);
        // lim_{x->0} (e^{kx} - 1 - kx) / (m x^2) = k^2 / (2m)
        const ans = fracLatex(k * k, 2 * m);
        return {
          title: "Doble aplicación de la Regla de L'Hôpital (forma $\\frac{0}{0}$)",
          needsPlane: false,
          primaryMethodName: "Método 1: Doble aplicación de la Regla de L'Hôpital",
          statement: `Calcula el límite exacto $$\\lim_{x \\to 0} \\frac{e^{${k}x} - 1 - ${k}x}{${m === 1 ? '' : m}x^2}$$ justificando cada aplicación de la Regla de L'Hôpital.`,
          givenData: [
            `Numerador $f(x) = e^{${k}x} - 1 - ${k}x$, denominador $g(x) = ${m === 1 ? '' : m}x^2$`,
            `Ambas funciones son derivables en todo $\\mathbb{R}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Verificamos la hipótesis de indeterminación $0/0$ en $x = 0$',
              why: "L'Hôpital solo puede aplicarse si el cociente es de la forma $0/0$ o $\\infty/\\infty$.",
              math: `\\frac{e^{0} - 1 - 0}{${m}(0)^2} = \\frac{1 - 1}{0} = \\frac{0}{0} \\implies \\text{Aplica L'Hôpital}`
            },
            {
              stepNum: 2,
              action: "Aplicamos L'Hôpital por primera vez derivando numerador y denominador por separado",
              why: `Usamos $\\frac{d}{dx}(e^{${k}x}) = ${k}e^{${k}x}$ y NO la regla del cociente.`,
              math: `\\lim_{x \\to 0} \\frac{${k}e^{${k}x} - ${k}}{${2 * m}x}`
            },
            {
              stepNum: 3,
              action: 'Comprobamos nuevamente en $x = 0$: persiste la forma $0/0$',
              why: `Al evaluar obtenemos $\\frac{${k}(1) - ${k}}{0} = \\frac{0}{0}$, por lo que se cumplen otra vez las hipótesis.`,
              math: `\\frac{${k} - ${k}}{0} = \\frac{0}{0} \\implies \\lim_{x \\to 0} \\frac{${k * k}e^{${k}x}}{${2 * m}}`
            },
            {
              stepNum: 4,
              action: 'Evaluamos el límite resultante en $x = 0$ y simplificamos',
              why: `Como $e^0 = 1$ y el denominador es constante $${2 * m} \\neq 0$, el límite es inmediato.`,
              math: `\\frac{${k * k} \\cdot e^0}{${2 * m}} = \\frac{${k * k}}{${2 * m}} = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Desarrollo en Serie de Maclaurin (Taylor en $x = 0$)',
              whenToUse: 'Más rápido que derivar varias veces cuando aparecen exponenciales, senos o cosenos cerca de $x = 0$.',
              steps: [
                `Expandimos $e^{${k}x} = 1 + ${k}x + \\frac{(${k}x)^2}{2!} + \\frac{(${k}x)^3}{3!} + \\cdots = 1 + ${k}x + \\frac{${k * k}}{2}x^2 + O(x^3)$.`,
                `Sustituimos en el numerador $\\implies e^{${k}x} - 1 - ${k}x = \\frac{${k * k}}{2}x^2 + O(x^3)$.`,
                `Dividimos entre $${m === 1 ? '' : m}x^2$ y tomamos $x \\to 0$: $\\lim_{x \\to 0}\\left(\\frac{${k * k}}{${2 * m}} + O(x)\\right) = ${ans}$.`,
                `$\\therefore$ El límite es $${ans}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Cambio de variable $u = kx$ hacia el límite fundamental',
              whenToUse: 'Reduce cualquier parámetro $k$ a la forma canónica $\\lim_{u\\to 0}\\frac{e^u - 1 - u}{u^2} = \\frac{1}{2}$.',
              steps: [
                `Sea $u = ${k}x \\iff x = \\frac{u}{${k}}$ (si $x \\to 0 \\implies u \\to 0$), de modo que $x^2 = \\frac{u^2}{${k * k}}$.`,
                `Reescribimos: $\\lim_{u \\to 0} \\frac{e^u - 1 - u}{${m}(u^2/${k * k})} = \\frac{${k * k}}{${m}}\\lim_{u \\to 0} \\frac{e^u - 1 - u}{u^2} = \\frac{${k * k}}{${m}}\\cdot\\frac{1}{2} = ${ans}$.`,
                `$\\therefore\\; \\lim_{x \\to 0} \\frac{e^{${k}x} - 1 - ${k}x}{${m === 1 ? '' : m}x^2} = ${ans}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la serie de Taylor $e^{${k}x} = 1 + ${k}x + \\frac{${k * k}}{2}x^2 + \\cdots$ produce cociente límite $\\frac{${k * k}/2}{${m}} = ${ans} \\implies$ límite verificado ✓.`,
          finalAnswer: `$\\therefore$ $${ans}$ $\\blacksquare$`
        };
      }
    },

    /* ================= CÁLCULO AVANZADO (SERIES, MULTIVARIABLE, EDO) ================= */
    {
      id: 'calc-edo-separable',
      subjectId: 'calculo',
      topicId: 'calc-2',
      topicTitle: 'Ecuaciones Diferenciales Separables',
      level: 'avanzado',
      build(rng) {
        const k = rInt(rng, 2, 5);
        const y0 = rInt(rng, 2, 6);
        // dy/dx = k x y with y(0) = y0 => ln|y| = (k/2)x^2 + C => y = y0 e^{(k/2)x^2}
        const halfK = fracLatex(k, 2);
        const halfKTerm = k === 2 ? 'x^2' : `${halfK}x^2`;
        return {
          title: 'Problema de valor inicial (EDO separable)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Separación de variables e integración indefinida',
          statement: `Resuelve la ecuación diferencial con condición inicial $$\\frac{dy}{dx} = ${k}xy, \\qquad y(0) = ${y0}$$ mostrando todo el despeje de la constante $C$.`,
          givenData: [
            `EDO: $\\frac{dy}{dx} = ${k}xy$ (factores separados en $x$ e $y$)`,
            `Condición inicial: cuando $x = 0$, $y = ${y0}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Separamos las variables dejando $y$ con $dy$ a la izquierda y $x$ con $dx$ a la derecha',
              why: 'Dividimos ambos lados por $y$ ($y \\neq 0$) y multiplicamos por $dx$.',
              math: `\\frac{dy}{dx} = ${k}xy \\iff \\frac{1}{y}\\,dy = ${k}x\\,dx`
            },
            {
              stepNum: 2,
              action: 'Integramos ambos miembros por separado agregando una sola constante $C$',
              why: `Usamos $\\int \\frac{1}{y}\\,dy = \\ln|y| + C_1$ y $\\int ${k}x\\,dx = ${halfKTerm} + C_2$ (agrupando $C = C_2 - C_1$).`,
              math: `\\int \\frac{1}{y}\\,dy = \\int ${k}x\\,dx \\implies \\ln|y| = ${halfKTerm} + C`
            },
            {
              stepNum: 3,
              action: 'Aplicamos la exponencial en ambos miembros para despejar $y(x)$',
              why: 'Usamos $e^{A+C} = e^C \\cdot e^A$ y definimos la constante multiplicativa $K = \\pm e^C$.',
              math: `|y| = e^{C} e^{${halfKTerm}} \\implies y(x) = K e^{${halfKTerm}}`
            },
            {
              stepNum: 4,
              action: `Sustituimos la condición inicial $y(0) = ${y0}$ para hallar $K$`,
              why: 'Al evaluar en $x = 0$, el exponente vale $0$ y $e^0 = 1$.',
              math: `${y0} = K e^{0} \\iff K = ${y0} \\implies y(x) = ${y0}e^{${halfKTerm}}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Factor integrante (EDO lineal homogénea de 1.er orden)',
              whenToUse: 'Unifica el procedimiento con cualquier EDO lineal $y\' + P(x)y = Q(x)$, incluso cuando $Q(x) \\neq 0$.',
              steps: [
                `Reescribimos en forma lineal estándar: $y' - ${k}xy = 0$, con $P(x) = -${k}x$.`,
                `Calculamos el factor integrante: $\\mu(x) = e^{\\int -${k}x\\,dx} = e^{-${halfKTerm}} \\implies \\frac{d}{dx}\\left(e^{-${halfKTerm}} y\\right) = 0$.`,
                `Integramos: $e^{-${halfKTerm}} y = K \\iff y(x) = K e^{${halfKTerm}}$; con $y(0) = ${y0} \\implies K = ${y0}$.`,
                `$\\therefore\\; y(x) = ${y0}e^{${halfKTerm}}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Integración definida directa desde la condición inicial',
              whenToUse: 'Evita introducir constantes intermedias $C$ y $K$ al incorporar $(x_0, y_0) = (0, y_0)$ directamente en los límites.',
              steps: [
                `Separamos variables e integramos desde $(0, ${y0})$ hasta $(x, y)$ (con $y > 0$ por continuidad desde $y(0) = ${y0} > 0$): $\\int_{${y0}}^{y} \\frac{ds}{s} = \\int_{0}^{x} ${k}t\\,dt$.`,
                `Evaluamos ambos lados: $\\ln\\left|\\frac{y}{${y0}}\\right| = ${halfKTerm} \\iff \\frac{y}{${y0}} = e^{${halfKTerm}} \\implies y(x) = ${y0}e^{${halfKTerm}}$.`,
                `$\\therefore\\; y(x) = ${y0}e^{${halfKTerm}}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ derivando $y(x) = ${y0}e^{${halfKTerm}}$ resulta $y'(x) = ${y0}(${k}x)e^{${halfKTerm}} = ${k}xy$ y $y(0) = ${y0} \\implies$ solución del PVI verificada ✓.`,
          finalAnswer: `$\\therefore$ $y(x) = ${y0}e^{${halfKTerm}}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'calc-multivariable-gradiente',
      subjectId: 'calculo',
      topicId: 'calc-4',
      topicTitle: 'Cálculo Multivariable y Plano Tangente',
      level: 'avanzado',
      build(rng) {
        const a = rInt(rng, 1, 3);
        const b = rInt(rng, 1, 3);
        const x0 = rInt(rng, 1, 3);
        const y0 = rInt(rng, 1, 3);
        // z = a x^2 + b y^2 (paraboloide elíptico)
        const z0 = a * x0 * x0 + b * y0 * y0;
        const fx0 = 2 * a * x0;
        const fy0 = 2 * b * y0;
        const constTerm = z0 - fx0 * x0 - fy0 * y0;
        const planeEq = `z = ${fx0}x + ${fy0}y ${sTerm(constTerm)}`;
        return {
          title: 'Gradiente y plano tangente a un paraboloide elíptico',
          needsPlane: false,
          primaryMethodName: 'Método 1: Derivadas parciales y fórmula explícita del plano tangente',
          statement: `Dada la superficie $z = f(x, y) = ${a === 1 ? '' : a}x^2 + ${b === 1 ? '' : b}y^2$, calcula las derivadas parciales $f_x, f_y$, el vector gradiente $\\nabla f(${x0}, ${y0})$ y la ecuación del **plano tangente** en $(${x0}, ${y0}, ${z0})$.`,
          givenData: [
            `Superficie cuádrica: $z = ${a === 1 ? '' : a}x^2 + ${b === 1 ? '' : b}y^2$`,
            `Punto sobre la superficie: $P_0(${x0}, ${y0}, ${z0})$`,
            `Plano tangente: $z - z_0 = f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos la derivada parcial $f_x(x, y)$ manteniendo $y$ constante',
              why: 'Todo término que solo contiene $y$ tiene derivada parcial cero respecto a $x$.',
              math: `f_x(x, y) = \\frac{\\partial}{\\partial x}\\left(${a === 1 ? '' : a}x^2 + ${b === 1 ? '' : b}y^2\\right) = ${2 * a}x`
            },
            {
              stepNum: 2,
              action: 'Calculamos la derivada parcial $f_y(x, y)$ manteniendo $x$ constante',
              why: 'Derivamos solo respecto a $y$.',
              math: `f_y(x, y) = \\frac{\\partial}{\\partial y}\\left(${a === 1 ? '' : a}x^2 + ${b === 1 ? '' : b}y^2\\right) = ${2 * b}y`
            },
            {
              stepNum: 3,
              action: `Evaluamos ambas parciales en $(${x0}, ${y0})$ para formar el gradiente $\\nabla f(${x0}, ${y0})$`,
              why: 'El gradiente apunta en la dirección de máximo crecimiento de la superficie.',
              math: `f_x(${x0}, ${y0}) = ${fx0}, \\quad f_y(${x0}, ${y0}) = ${fy0} \\implies \\nabla f(${x0}, ${y0}) = \\langle ${fx0}, ${fy0} \\rangle`
            },
            {
              stepNum: 4,
              action: 'Sustituimos en la fórmula del plano tangente y simplificamos $z$',
              why: 'Expandimos los paréntesis y agrupamos las constantes numéricas.',
              math: `z - ${z0} = ${fx0}(x - ${x0}) + ${fy0}(y - ${y0}) \\implies z = ${fx0}x - ${fx0 * x0} + ${fy0}y - ${fy0 * y0} + ${z0} \\iff ${planeEq}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Superficie de nivel $F(x, y, z) = 0$ y vector normal 3D $\\nabla F$',
              whenToUse: 'Generaliza el plano tangente a cualquier superficie implícita (esferas, elipsoides, hiperboloides).',
              steps: [
                `Definimos $F(x, y, z) = ${a === 1 ? '' : a}x^2 + ${b === 1 ? '' : b}y^2 - z = 0$ $\\implies \\nabla F(x, y, z) = \\langle ${2 * a}x,\\; ${2 * b}y,\\; -1 \\rangle$.`,
                `En $P_0(${x0}, ${y0}, ${z0})$, el vector normal al plano es $\\vec{n} = \\langle ${fx0},\\; ${fy0},\\; -1 \\rangle$.`,
                `Aplicamos $\\vec{n} \\cdot \\langle x - ${x0},\\; y - ${y0},\\; z - ${z0} \\rangle = 0 \\iff ${fx0}(x - ${x0}) + ${fy0}(y - ${y0}) - (z - ${z0}) = 0 \\iff ${planeEq}$.`,
                `$\\therefore$ $\\nabla f(${x0}, ${y0}) = \\langle ${fx0}, ${fy0} \\rangle$ y plano tangente $${planeEq}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Diferencial total $dz = f_x\\,dx + f_y\\,dy$ (linealización)',
              whenToUse: 'Útil en aproximación numérica local para estimar $\\Delta z$ cerca de $(x_0, y_0)$.',
              steps: [
                `Con $\\Delta x = x - ${x0}$ y $\\Delta y = y - ${y0}$, el diferencial total es $dz = ${fx0}\\Delta x + ${fy0}\\Delta y$.`,
                `La aproximación lineal es $L(x, y) = z_0 + dz \\implies z = ${z0} + ${fx0}(x - ${x0}) + ${fy0}(y - ${y0}) = ${fx0}x + ${fy0}y ${sTerm(constTerm)}$.`,
                `$\\therefore$ Plano tangente $${planeEq}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $P_0(${x0}, ${y0}, ${z0})$ cumple $${fx0}(${x0}) + ${fy0}(${y0}) ${sTerm(constTerm)} = ${fx0 * x0 + fy0 * y0 + constTerm} = ${z0} \\implies$ gradiente y plano verificados ✓.`,
          finalAnswer: `$\\therefore$ $\\nabla f(${x0}, ${y0}) = \\langle ${fx0}, ${fy0} \\rangle$; plano tangente: $${planeEq}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'calc-serie-geometrica',
      subjectId: 'calculo',
      topicId: 'calc-3',
      topicTitle: 'Series Numéricas y Convergencia',
      level: 'intermedio',
      build(rng) {
        const a = rInt(rng, 2, 7);
        const p = rPick(rng, [1, 2, 3]);
        const q = p + rPick(rng, [2, 3, 4]);
        // sum_{n=0}^infty a * (p/q)^n = a / (1 - p/q) = a*q / (q - p)
        const sumTex = fracLatex(a * q, q - p);
        const rTex = fracLatex(p, q);
        const oneMinusR = fracLatex(q - p, q);
        return {
          title: 'Convergencia y suma exacta de una serie geométrica infinita',
          needsPlane: false,
          primaryMethodName: 'Método 1: Fórmula cerrada de la serie geométrica $S = \\frac{a}{1 - r}$',
          statement: `Determina si la serie infinita $$\\sum_{n=0}^{\\infty} ${a}\\left(${rTex}\\right)^n$$ converge o diverge; en caso de converger, halla su suma exacta $S$.`,
          givenData: [
            `Serie geométrica $\\sum_{n=0}^{\\infty} a\\,r^n$ con primer término $a = ${a}$ y razón $r = ${rTex}$`,
            `Criterio: converge si y solo si $|r| < 1$, con suma $S = \\frac{a}{1 - r}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Identificamos el primer término $a$ (cuando $n = 0$) y la razón común $r$',
              why: 'Cada término se obtiene multiplicando el anterior por la misma razón $r$.',
              math: `a = ${a}\\left(${rTex}\\right)^0 = ${a}, \\qquad r = ${rTex}`
            },
            {
              stepNum: 2,
              action: 'Verificamos la condición de convergencia $|r| < 1$',
              why: 'Solo cuando $|r| < 1$ el término general $r^n$ tiende a cero suficientemente rápido.',
              math: `|r| = ${rTex} < 1 \\implies \\text{La serie CONVERGE}`
            },
            {
              stepNum: 3,
              action: 'Calculamos el denominador $1 - r$ expresando $1$ con el mismo denominador',
              why: 'Trabajar con fracciones exactas evita errores de redondeo.',
              math: `1 - r = 1 - ${rTex} = \\frac{${q} - ${p}}{${q}} = ${oneMinusR}`
            },
            {
              stepNum: 4,
              action: 'Dividimos $a$ entre $1 - r$ multiplicando por el recíproco',
              why: 'Aplicamos $S = \\frac{a}{1-r}$ y simplificamos la fracción final.',
              math: `S = \\frac{${a}}{${oneMinusR}} = ${a} \\cdot \\frac{${q}}{${q - p}} = \\frac{${a * q}}{${q - p}} = ${sumTex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Límite de la suma parcial $S_N$ (cancelación telescópica)',
              whenToUse: 'Demuestra el resultado desde la definición formal de convergencia de series ($S = \\lim_{N\\to\\infty} S_N$).',
              steps: [
                `Sea $S_N = \\sum_{n=0}^{N} ${a}\\left(${rTex}\\right)^n$; al multiplicar por $r = ${rTex}$ y restar: $(1 - ${rTex})S_N = ${a}\\left[1 - \\left(${rTex}\\right)^{N+1}\\right]$.`,
                `Despejamos $S_N = ${sumTex}\\left[1 - \\left(${rTex}\\right)^{N+1}\\right]$.`,
                `Como $|${rTex}| < 1 \\implies \\lim_{N \\to \\infty} \\left(${rTex}\\right)^{N+1} = 0 \\implies S = \\lim_{N \\to \\infty} S_N = ${sumTex}$.`,
                `$\\therefore$ Converge y $S = ${sumTex}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Ecuación de autosimilitud ($S = a + rS$)',
              whenToUse: 'Rápido y elegante una vez verificada la convergencia $|r| < 1$.',
              steps: [
                `Como $|r| = ${rTex} < 1$, la suma $S$ existe y es finita; separamos el término $n = 0$: $S = ${a} + ${rTex}\\sum_{m=0}^{\\infty} ${a}\\left(${rTex}\\right)^m = ${a} + ${rTex}S$.`,
                `Despejamos $S$: $\\left(1 - ${rTex}\\right)S = ${a} \\iff ${oneMinusR}S = ${a} \\implies S = ${sumTex}$.`,
                `$\\therefore$ Converge con suma exacta $S = ${sumTex}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la suma parcial $S_1 = ${a} + ${fracLatex(a * p, q)} < ${sumTex}$ y $0 < r = ${rTex} < 1 \\implies$ convergencia creciente hacia $S = ${sumTex}$ verificada ✓.`,
          finalAnswer: `$\\therefore$ Converge y su suma exacta es $S = ${sumTex}$ $\\blacksquare$`
        };
      }
    },

    /* ================= ÁLGEBRA ================= */
    {
      id: 'alg-cuadratica-tcp',
      subjectId: 'algebra',
      topicId: 'alg-3',
      topicTitle: 'Ecuaciones Cuadráticas',
      level: 'basico',
      build(rng) {
        const r1 = rInt(rng, -5, 5);
        let r2 = rInt(rng, -5, 5);
        if (r2 === r1) r2 = r1 + 2;
        const hi = Math.max(r1, r2);
        const lo = Math.min(r1, r2);
        const B = -(r1 + r2);
        const C = r1 * r2;
        const disc = B * B - 4 * C;
        const sqrtDisc = Math.round(Math.sqrt(disc));
        const eq = `x^2${sTerm(B, 'x')}${sTerm(C)} = 0`;
        const halfB = fracLatex(B, 2);
        const negHalfB = fracLatex(-B, 2);
        const halfBSq = fracLatex(B * B, 4);
        const rhsTcp = fracLatex(disc, 4);
        const halfSqrtD = fracLatex(sqrtDisc, 2);
        const shiftB = B === 0 ? 'x' : (B > 0 ? `\\left(x + ${halfB}\\right)` : `\\left(x - ${fracLatex(-B, 2)}\\right)`);
        return {
          title: 'Ecuación cuadrática resuelta por fórmula general paso a paso',
          needsPlane: false,
          primaryMethodName: 'Método 1: Fórmula General (discriminante $\\Delta = b^2 - 4ac$)',
          statement: `Resuelve la ecuación cuadrática $${eq}$ aplicando la fórmula general y comprueba ambas raíces.`,
          givenData: [
            `Ecuación: $${eq}$`,
            `Coeficientes: $a = 1$, $b = ${B}$, $c = ${C}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Identificamos $a, b, c$ y calculamos el discriminante $\\Delta = b^2 - 4ac$',
              why: 'El discriminante indica cuántas soluciones reales existen antes de extraer la raíz.',
              math: `\\Delta = (${B})^2 - 4(1)(${C}) = ${B * B} - (${4 * C}) = ${disc} > 0`
            },
            {
              stepNum: 2,
              action: 'Extraemos la raíz cuadrada exacta del discriminante',
              why: `Como $\\Delta = ${disc} > 0$ es cuadrado perfecto, hay dos raíces reales exactas.`,
              math: `\\Delta = ${disc} \\implies \\sqrt{\\Delta} = \\sqrt{${disc}} = ${sqrtDisc}`
            },
            {
              stepNum: 3,
              action: 'Sustituimos en la fórmula general $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$',
              why: `Atención al signo negativo de $-b$: $-${parenNum(B)} = ${-B}$.`,
              math: `x = \\frac{${-B} \\pm ${sqrtDisc}}{2(1)} = \\frac{${-B} \\pm ${sqrtDisc}}{2}`
            },
            {
              stepNum: 4,
              action: 'Separamos los dos signos ($+$ y $-$) para hallar $x_1$ y $x_2$',
              why: 'Realizamos cada suma/resta en el numerador antes de dividir entre $2$.',
              math: `x_1 = \\frac{${-B} + ${sqrtDisc}}{2} = ${hi}, \\qquad x_2 = \\frac{${-B} - ${sqrtDisc}}{2} = ${lo}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Factorización directa $(x - r_1)(x - r_2) = 0$',
              whenToUse: 'El método más rápido cuando $a = 1$ y existen dos enteros que suman $b$ y multiplican $c$.',
              steps: [
                `Buscamos dos enteros cuya suma sea $b = ${B}$ y su producto sea $c = ${C}$: ellos son $${-hi}$ y $${-lo}$.`,
                `Factorizamos: $${eq} \\iff (x ${sTerm(-hi)})(x ${sTerm(-lo)}) = 0$.`,
                `Por la propiedad del producto nulo: $x ${sTerm(-hi)} = 0 \\;\\lor\\; x ${sTerm(-lo)} = 0 \\iff x_1 = ${hi} \\;\\lor\\; x_2 = ${lo}$.`,
                `$\\therefore\\; x_1 = ${hi},\\; x_2 = ${lo}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Completar el Cuadrado (TCP)',
              whenToUse: 'Método constructivo que funciona siempre (incluso con raíces irracionales o complejas) y revela el vértice de la parábola.',
              steps: [
                `Trasladamos $c = ${C}$: $x^2${sTerm(B, 'x')} = ${-C}$ y sumamos $\\left(\\frac{${B}}{2}\\right)^2 = ${halfBSq}$ en ambos lados.`,
                `Factorizamos el TCP: $${shiftB}^2 = ${-C} + ${halfBSq} = ${rhsTcp}$.`,
                `Extraemos raíz cuadrada: $${shiftB} = \\pm ${halfSqrtD} \\iff x = ${negHalfB} \\pm ${halfSqrtD} \\implies x_1 = ${hi},\\; x_2 = ${lo}$.`,
                `$\\therefore\\; x_1 = ${hi},\\; x_2 = ${lo}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ por Vieta $x_1 + x_2 = ${hi + lo} = -b$ y $x_1 \\cdot x_2 = ${hi * lo} = c \\implies$ ambas raíces verificadas ✓.`,
          finalAnswer: `$\\therefore$ $x_1 = ${hi}$ y $x_2 = ${lo}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'alg-inecuacion-cuadratica',
      subjectId: 'algebra',
      topicId: 'alg-4',
      topicTitle: 'Desigualdades e Inecuaciones',
      level: 'intermedio',
      build(rng) {
        const r1 = rInt(rng, -5, 1);
        const r2 = r1 + rInt(rng, 2, 6);
        const B = -(r1 + r2);
        const C = r1 * r2;
        const leq = rng() < 0.5;
        const op = leq ? '\\le' : '>';
        const ineq = `x^2${sTerm(B, 'x')}${sTerm(C)} ${op} 0`;
        const solInterval = leq ? `[${r1}, ${r2}]` : `(-\\infty, ${r1}) \\cup (${r2}, \\infty)`;
        const midTex = fracLatex(r1 + r2, 2);
        const radTex = fracLatex(r2 - r1, 2);
        const radSqTex = fracLatex((r2 - r1) * (r2 - r1), 4);
        const midExpr = (r1 + r2) === 0 ? 'x' : ((r1 + r2) > 0 ? `x - ${midTex}` : `x + ${fracLatex(-(r1 + r2), 2)}`);
        return {
          title: 'Inecuación cuadrática por puntos críticos y tabla de signos',
          needsPlane: false,
          primaryMethodName: 'Método 1: Factorización, puntos críticos y tabla de signos',
          statement: `Resuelve la inecuación cuadrática $${ineq}$ y expresa el conjunto solución en notación de intervalos.`,
          givenData: [
            `Inecuación: $${ineq}$`,
            `Polinomio cuadrático con coeficiente principal positivo ($a = 1 > 0$)`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Factorizamos el trinomio buscando dos números que sumen $${B}$ y multipliquen $${C}$`,
              why: 'La forma factorizada permite encontrar los puntos donde la expresión cambia de signo.',
              math: `${ineq} \\iff (x ${sTerm(-r1)})(x ${sTerm(-r2)}) ${op} 0`
            },
            {
              stepNum: 2,
              action: 'Hallamos los puntos críticos igualando cada factor a cero',
              why: 'Estos valores dividen la recta real en tres intervalos de prueba.',
              math: `x_1 = ${r1}, \\qquad x_2 = ${r2} \\implies (-\\infty, ${r1}),\\; (${r1}, ${r2}),\\; (${r2}, \\infty)`
            },
            {
              stepNum: 3,
              action: 'Evaluamos el signo del producto en cada intervalo con puntos de prueba',
              why: 'Un factor lineal $(x-r)$ es negativo a la izquierda de $r$ y positivo a la derecha.',
              math: `\\text{En } (-\\infty, ${r1}): (-)(-) = (+); \\quad \\text{en } (${r1}, ${r2}): (+)(-) = (-); \\quad \\text{en } (${r2}, \\infty): (+)(+) = (+)`
            },
            {
              stepNum: 4,
              action: `Seleccionamos los intervalos que cumplen $${op} 0$ ${leq ? 'incluyendo los extremos con corchetes' : 'con paréntesis abiertos'}`,
              why: leq
                ? 'El signo $\\le$ exige donde el producto es negativo o cero.'
                : 'El signo $>$ exige estrictamente donde el producto es positivo.',
              math: `S = ${solInterval}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Análisis gráfico de la parábola $y = x^2 + bx + c$',
              whenToUse: 'El más visual y veloz: evita construir tablas completas recordando la concavidad.',
              steps: [
                `Como $a = 1 > 0$, la parábola $y = x^2${sTerm(B, 'x')}${sTerm(C)}$ abre hacia arriba y corta al eje $x$ en $x_1 = ${r1}$ y $x_2 = ${r2}$.`,
                leq
                  ? `La curva queda por debajo o sobre el eje $x$ ($y \\le 0$) exactamente entre sus raíces $\\implies x \\in [${r1}, ${r2}]$.`
                  : `La curva queda estrictamente por encima del eje $x$ ($y > 0$) fuera de las raíces $\\implies x \\in (-\\infty, ${r1}) \\cup (${r2}, \\infty)$.`,
                `$\\therefore\\; x \\in ${solInterval}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Completar el cuadrado y desigualdad con valor absoluto',
              whenToUse: 'Útil incluso cuando las raíces no son enteras y refuerza las propiedades de $|u| \\le k$ o $|u| > k$.',
              steps: [
                `Completamos el cuadrado con centro $m = ${midTex}$ y semiancho $\\delta = ${radTex}$: $\\left(${midExpr}\\right)^2 ${op} ${radSqTex}$.`,
                `Extraemos raíz cuadrada: $\\left|${midExpr}\\right| ${op} ${radTex} \\iff ${leq ? `-${radTex} \\le ${midExpr} \\le ${radTex}` : `${midExpr} < -${radTex} \\;\\lor\\; ${midExpr} > ${radTex}`}$.`,
                `Despejando $x$ llegamos a $x \\in ${solInterval}$. $\\therefore\\; x \\in ${solInterval}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ probando $x = ${r1 + 1} \\in (${r1}, ${r2})$ resulta $(1)(${r1 + 1 - r2}) < 0$, lo cual ${leq ? 'cumple $\\le 0$' : 'no cumple $> 0$'} $\\implies$ intervalo verificado ✓.`,
          finalAnswer: `$\\therefore$ $x \\in ${solInterval}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'alg-sistema-2x2',
      subjectId: 'algebra',
      topicId: 'alg-3',
      topicTitle: 'Sistemas de Ecuaciones $2\\times 2$',
      level: 'basico',
      build(rng) {
        const x = rInt(rng, -4, 5);
        const y = rInt(rng, -4, 5);
        const a1 = rInt(rng, 2, 4);
        const b1 = rInt(rng, 1, 3);
        const a2 = rInt(rng, 1, 3);
        const b2 = -b1; // clean elimination!
        const c1 = a1 * x + b1 * y;
        const c2 = a2 * x + b2 * y;
        const eq1 = `${sTerm(a1, 'x', true)}${sTerm(b1, 'y')} = ${c1}`;
        const eq2 = `${sTerm(a2, 'x', true)}${sTerm(b2, 'y')} = ${c2}`;
        const det = a1 * b2 - b1 * a2;
        const detX = c1 * b2 - b1 * c2;
        const detY = a1 * c2 - c1 * a2;
        return {
          title: 'Sistema lineal $2\\times 2$ por reducción y comprobación',
          needsPlane: true,
          primaryMethodName: 'Método 1: Reducción (Suma y Resta)',
          statement: `Resuelve el sistema de ecuaciones lineales $$\\begin{cases} ${eq1} \\\\ ${eq2} \\end{cases}$$ por el método de reducción (suma y resta).`,
          givenData: [
            `Ecuación (1): $${eq1}$`,
            `Ecuación (2): $${eq2}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Observamos que los coeficientes de $y$ son opuestos ($+${b1}$ y $-${b1}$) y sumamos (1) + (2)`,
              why: 'Sumar miembro a miembro elimina la incógnita $y$ de inmediato.',
              math: `(${a1}x + ${a2}x) + (${b1}y - ${b1}y) = ${c1} + ${parenNum(c2)} \\implies ${a1 + a2}x = ${c1 + c2}`
            },
            {
              stepNum: 2,
              action: `Despejamos $x$ dividiendo entre $${a1 + a2}$`,
              why: 'Aislamos la primera incógnita.',
              math: `${a1 + a2}x = ${c1 + c2} \\iff x = \\frac{${c1 + c2}}{${a1 + a2}} = ${x}`
            },
            {
              stepNum: 3,
              action: `Sustituimos $x = ${x}$ en la Ecuación (1)`,
              why: 'Conociendo $x$, la ecuación (1) queda con una sola incógnita $y$.',
              math: `${a1}(${x}) ${sTerm(b1, 'y')} = ${c1} \\implies ${a1 * x} ${sTerm(b1, 'y')} = ${c1}`
            },
            {
              stepNum: 4,
              action: `Despejamos $y$ restando $${a1 * x}$ y dividiendo entre $${b1}$`,
              why: 'Mantenemos cuidado con los signos al pasar el término constante.',
              math: `${b1}y = ${c1} - ${parenNum(a1 * x)} = ${c1 - a1 * x} \\iff y = \\frac{${c1 - a1 * x}}{${b1}} = ${y}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Sustitución algebraica',
              whenToUse: `Práctico cuando una variable o bloque ($${b1}y$) puede despejarse con facilidad.`,
              steps: [
                `De (1) despejamos $${b1}y = ${c1} - ${a1}x$, y lo sustituimos en (2): $${sTerm(a2, 'x', true)} - (${c1} - ${a1}x) = ${c2}$.`,
                `Simplificamos: $${a1 + a2}x - ${parenNum(c1)} = ${c2} \\iff ${a1 + a2}x = ${c1 + c2} \\implies x = ${x}$.`,
                `Sustituimos $x = ${x}$ en $${b1}y = ${c1} - ${a1}(${x}) = ${c1 - a1 * x} \\implies y = ${y}$.`,
                `$\\therefore\\; x = ${x},\\; y = ${y}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Regla de Cramer (determinantes $\\Delta, \\Delta_x, \\Delta_y$)',
              whenToUse: 'Ideal para verificar solución única con determinantes y generalizar a sistemas con parámetros.',
              steps: [
                `Calculamos $\\Delta = \\begin{vmatrix} ${a1} & ${b1} \\\\ ${a2} & ${b2} \\end{vmatrix} = ${a1 * b2} - (${b1 * a2}) = ${det} \\neq 0 \\implies$ solución única.`,
                `Calculamos $\\Delta_x = \\begin{vmatrix} ${c1} & ${b1} \\\\ ${c2} & ${b2} \\end{vmatrix} = ${detX}$ y $\\Delta_y = \\begin{vmatrix} ${a1} & ${c1} \\\\ ${a2} & ${c2} \\end{vmatrix} = ${detY}$.`,
                `Dividimos: $x = \\frac{\\Delta_x}{\\Delta} = \\frac{${detX}}{${det}} = ${x}$ y $y = \\frac{\\Delta_y}{\\Delta} = \\frac{${detY}}{${det}} = ${y}$.`,
                `$\\therefore\\; (x, y) = (${x}, ${y})\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ sustituyendo $(${x}, ${y})$ en (2) resulta $${a2}(${x}) ${sTerm(b2)}(${y}) = ${a2 * x + b2 * y} = ${c2} \\implies$ solución verificada ✓.`,
          finalAnswer: `$\\therefore$ $x = ${x},\\; y = ${y}$ (punto de intersección $(${x}, ${y})$) $\\blacksquare$`
        };
      }
    },

    /* ================= ARITMÉTICA ================= */
    {
      id: 'arit-progresion-aritmetica',
      subjectId: 'aritmetica',
      topicId: 'arit-3',
      topicTitle: 'Sucesiones y Progresiones',
      level: 'basico',
      build(rng) {
        const a1 = rInt(rng, 2, 12);
        const d = rInt(rng, 2, 7);
        const n = rInt(rng, 8, 16);
        const an = a1 + (n - 1) * d;
        const Sn = (n * (a1 + an)) / 2;
        const triN = (n * (n + 1)) / 2;
        return {
          title: 'Término n-ésimo y suma de una progresión aritmética',
          needsPlane: false,
          primaryMethodName: 'Método 1: Fórmula del término general y suma de Gauss',
          statement: `En la progresión aritmética $${a1}, ${a1 + d}, ${a1 + 2 * d}, ${a1 + 3 * d}, \\dots$, calcula el término $a_{${n}}$ y la suma $S_{${n}}$ de los primeros $${n}$ términos.`,
          givenData: [
            `Primer término: $a_1 = ${a1}$; cantidad de términos: $n = ${n}$`,
            `Fórmulas: $a_n = a_1 + (n - 1)d$ y $S_n = \\frac{n(a_1 + a_n)}{2}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos la diferencia común $d$ restando dos términos consecutivos',
              why: 'Comprobamos que el incremento entre términos vecinos es constante.',
              math: `d = ${a1 + d} - ${a1} = ${d}, \\qquad ${a1 + 2 * d} - ${a1 + d} = ${d} \\implies d = ${d}`
            },
            {
              stepNum: 2,
              action: `Sustituimos $a_1 = ${a1}$, $n = ${n}$ y $d = ${d}$ en la fórmula de $a_n$`,
              why: `Del primer término al $n$-ésimo hay exactamente $n - 1 = ${n - 1}$ saltos de tamaño $d$.`,
              math: `a_{${n}} = ${a1} + (${n} - 1)(${d}) = ${a1} + (${n - 1})(${d})`
            },
            {
              stepNum: 3,
              action: 'Efectuamos la multiplicación primero y luego la suma (jerarquía PEMDAS)',
              why: 'Evitamos sumar $a_1$ antes de multiplicar.',
              math: `a_{${n}} = ${a1} + ${(n - 1) * d} \\implies a_{${n}} = ${an}`
            },
            {
              stepNum: 4,
              action: `Aplicamos la fórmula de Gauss para la suma parcial $S_{${n}}$`,
              why: 'Emparejamos el primer término con el último y multiplicamos por $n/2$.',
              math: `S_{${n}} = \\frac{${n}(${a1} + ${an})}{2} = \\frac{${n}(${a1 + an})}{2} = \\frac{${n * (a1 + an)}}{2} = ${Sn}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Fórmula cerrada de Sₙ directamente sin usar aₙ',
              whenToUse: 'Directo cuando solo necesitas la suma parcial conociendo $a_1, d$ y $n$.',
              steps: [
                `Aplicamos $S_n = \\frac{n}{2}\\big[2a_1 + (n - 1)d\\big] \\implies S_{${n}} = \\frac{${n}}{2}\\big[2(${a1}) + (${n - 1})(${d})\\big] = \\frac{${n}}{2}(${2 * a1} + ${(n - 1) * d})$.`,
                `Simplificamos: $S_{${n}} = \\frac{${n}(${2 * a1 + (n - 1) * d})}{2} = ${Sn}$, y despejando $a_{${n}} = \\frac{2S_{${n}}}{${n}} - a_1 = ${a1 + an} - ${a1} = ${an}$.`,
                `$\\therefore\\; a_{${n}} = ${an}$ y $S_{${n}} = ${Sn}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Notación sigma y linealidad de sumatorias',
              whenToUse: 'Conecta las progresiones con cálculo integral (sumas de Riemann) y propiedades de $\\sum$.',
              steps: [
                `Expresamos el término general $a_k = ${a1} + (k - 1)(${d}) = ${d}k ${sTerm(a1 - d)}$ $\\implies a_{${n}} = ${d}(${n}) ${sTerm(a1 - d)} = ${an}$.`,
                `Sumamos usando $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2} = ${triN}$: $S_{${n}} = ${d}\\sum_{k=1}^{${n}} k ${sTerm(a1 - d)}\\sum_{k=1}^{${n}} 1 = ${d}(${triN}) ${sTerm((a1 - d) * n)} = ${Sn}$.`,
                `$\\therefore\\; a_{${n}} = ${an}$ y $S_{${n}} = ${Sn}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ el promedio de la progresión es $\\frac{a_1 + a_{${n}}}{2} = ${fracLatex(a1 + an, 2)}$ y multiplicado por $${n}$ términos da exactamente $${Sn} \\implies$ resultado verificado ✓.`,
          finalAnswer: `$\\therefore$ $a_{${n}} = ${an}$ y $S_{${n}} = ${Sn}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'arit-fracciones-mcm',
      subjectId: 'aritmetica',
      topicId: 'arit-2',
      topicTitle: 'Fracciones y MCM',
      level: 'basico',
      build(rng) {
        const dens = [[4, 6, 8], [3, 4, 6], [5, 10, 4], [6, 9, 3], [2, 5, 10]];
        const [b, d, f] = rPick(rng, dens);
        const a = rInt(rng, 1, b - 1);
        const c = rInt(rng, 1, d - 1);
        const e = rInt(rng, 1, f - 1);
        const m = lcm(lcm(b, d), f);
        const n1 = a * (m / b);
        const n2 = c * (m / d);
        const n3 = e * (m / f);
        const tot = n1 + n2 - n3;
        const ans = fracLatex(tot, m);
        const p1Num = a * d + c * b;
        const p1Den = b * d;
        const g1 = gcd(p1Num, p1Den);
        const s1Num = p1Num / g1;
        const s1Den = p1Den / g1;
        const p2Num = s1Num * f - e * s1Den;
        const p2Den = s1Den * f;
        return {
          title: 'Suma y resta combinada de fracciones por MCM',
          needsPlane: false,
          primaryMethodName: 'Método 1: Mínimo Común Múltiplo (MCM) simultáneo',
          statement: `Calcula y simplifica hasta su fracción irreducible: $$\\frac{${a}}{${b}} + \\frac{${c}}{${d}} - \\frac{${e}}{${f}}$$`,
          givenData: [
            `Denominadores: $${b}, ${d}, ${f}$`,
            `Objetivo: convertir las tres fracciones a un denominador común usando el MCM`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos el mínimo común múltiplo (MCM) de los denominadores',
              why: 'El MCM es el denominador común más pequeño posible, lo que mantiene los cálculos manejables.',
              math: `\\text{MCM}(${b}, ${d}, ${f}) = ${m}`
            },
            {
              stepNum: 2,
              action: `Amplificamos cada fracción para que su denominador sea $${m}$`,
              why: `Dividimos $${m}$ entre cada denominador y multiplicamos ese factor por su numerador.`,
              math: `\\frac{${a}}{${b}} = \\frac{${n1}}{${m}}, \\quad \\frac{${c}}{${d}} = \\frac{${n2}}{${m}}, \\quad \\frac{${e}}{${f}} = \\frac{${n3}}{${m}}`
            },
            {
              stepNum: 3,
              action: `Operamos los numeradores conservando el denominador común $${m}$`,
              why: 'Con igual denominador solo sumamos y restamos las partes superiores.',
              math: `\\frac{${n1} + ${n2} - ${n3}}{${m}} = \\frac{${tot}}{${m}}`
            },
            {
              stepNum: 4,
              action: 'Simplificamos dividiendo numerador y denominador entre su MCD',
              why: `El $\\text{MCD}(|${tot}|, ${m}) = ${gcd(tot, m)}$ entrega la fracción irreducible.`,
              math: `\\text{MCD}(|${tot}|, ${m}) = ${gcd(tot, m)} \\implies \\frac{${tot}}{${m}} = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Método cruzado (mariposa) por parejas',
              whenToUse: 'Práctico si prefieres operar de dos en dos fracciones sin calcular un MCM de tres números a la vez.',
              steps: [
                `Sumamos las dos primeras fracciones en cruz: $\\frac{${a}}{${b}} + \\frac{${c}}{${d}} = \\frac{${a}(${d}) + ${c}(${b})}{${b}\\cdot ${d}} = \\frac{${p1Num}}{${p1Den}} = ${fracLatex(s1Num, s1Den)}$.`,
                `Ahora restamos la tercera fracción: $${fracLatex(s1Num, s1Den)} - \\frac{${e}}{${f}} = \\frac{${s1Num}(${f}) - ${e}(${s1Den})}{${s1Den}\\cdot ${f}} = \\frac{${p2Num}}{${p2Den}}$.`,
                `Simplificamos dividiendo entre $\\text{MCD}(|${p2Num}|, ${p2Den}) = ${gcd(p2Num, p2Den)} \\implies ${ans}$.`,
                `$\\therefore\\; \\frac{${a}}{${b}} + \\frac{${c}}{${d}} - \\frac{${e}}{${f}} = ${ans}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la comprobación decimal arroja $${(a / b).toFixed(3)} + ${(c / d).toFixed(3)} - ${(e / f).toFixed(3)} \\approx ${(tot / m).toFixed(3)} \\implies$ fracción irreducible verificada ✓.`,
          finalAnswer: `$\\therefore$ $${ans}$ $\\blacksquare$`
        };
      }
    },

    /* ================= GEOMETRÍA EUCLIDIANA ================= */
    {
      id: 'geo-pitagoras-area',
      subjectId: 'geometria',
      topicId: 'geo-1',
      topicTitle: 'Pitágoras y Áreas',
      level: 'basico',
      build(rng) {
        const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
        const [a, b, c] = rPick(rng, triples);
        const area = (a * b) / 2;
        const per = a + b + c;
        const semiP = per / 2; // always integer for these Pythagorean triples!
        return {
          title: 'Cateto faltante por Pitágoras, perímetro y área de triángulo rectángulo',
          needsPlane: false,
          primaryMethodName: 'Método 1: Teorema de Pitágoras y área por catetos',
          statement: `Un triángulo rectángulo tiene hipotenusa $c = ${c}\\text{ cm}$ y uno de sus catetos mide $a = ${a}\\text{ cm}$. Calcula el cateto faltante $b$, el perímetro $P$ y el área $A$.`,
          givenData: [
            `Hipotenusa $c = ${c}\\text{ cm}$, cateto conocido $a = ${a}\\text{ cm}$`,
            `Teorema de Pitágoras: $a^2 + b^2 = c^2$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Despejamos $b^2$ en el Teorema de Pitágoras',
              why: 'Como conocemos la hipotenusa (el lado mayor), restamos el cuadrado del cateto conocido.',
              math: `a^2 + b^2 = c^2 \\iff b^2 = c^2 - a^2 = (${c})^2 - (${a})^2`
            },
            {
              stepNum: 2,
              action: 'Elevamos al cuadrado, restamos y extraemos la raíz positiva',
              why: 'Las longitudes geométricas son siempre positivas.',
              math: `b^2 = ${c * c} - ${a * a} = ${b * b} \\implies b = \\sqrt{${b * b}} = ${b}\\text{ cm}`
            },
            {
              stepNum: 3,
              action: 'Sumamos los tres lados para obtener el perímetro $P$',
              why: 'El perímetro es la longitud total del contorno del triángulo.',
              math: `P = a + b + c = ${a} + ${b} + ${c} = ${per}\\text{ cm}`
            },
            {
              stepNum: 4,
              action: 'Calculamos el área usando los dos catetos como base y altura',
              why: 'Al ser perpendiculares entre sí, un cateto sirve de base y el otro de altura exacta.',
              math: `A = \\frac{a \\cdot b}{2} = \\frac{${a} \\cdot ${b}}{2} = \\frac{${a * b}}{2} = ${area}\\text{ cm}^2`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Diferencia de cuadrados y Fórmula de Herón',
              whenToUse: 'Evita elevar números grandes al cuadrado y confirma el área usando únicamente los tres lados.',
              steps: [
                `Factorizamos $b^2 = c^2 - a^2 = (c - a)(c + a) = (${c} - ${a})(${c} + ${a}) = (${c - a})(${c + a}) = ${b * b} \\implies b = ${b}\\text{ cm}$.`,
                `Calculamos el perímetro $P = ${per}\\text{ cm}$ y el semiperímetro $s = \\frac{P}{2} = ${semiP}\\text{ cm}$.`,
                `Aplicamos Herón: $A = \\sqrt{s(s - a)(s - b)(s - c)} = \\sqrt{${semiP}(${semiP - a})(${semiP - b})(${semiP - c})} = \\sqrt{${area * area}} = ${area}\\text{ cm}^2$.`,
                `$\\therefore\\; b = ${b}\\text{ cm},\\; P = ${per}\\text{ cm},\\; A = ${area}\\text{ cm}^2\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ se satisface la terna pitagórica $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c} = ${c}^2 \\implies$ medidas verificadas ✓.`,
          finalAnswer: `$\\therefore$ $b = ${b}\\text{ cm}$, $P = ${per}\\text{ cm}$ y $A = ${area}\\text{ cm}^2$ $\\blacksquare$`
        };
      }
    },

    /* ================= TRIGONOMETRÍA ================= */
    {
      id: 'trig-ley-cosenos',
      subjectId: 'trigonometria',
      topicId: 'trig-2',
      topicTitle: 'Ley de Cosenos',
      level: 'intermedio',
      build(rng) {
        const kits = [
          { a: 3, b: 8, deg: 60, cosTex: '\\frac{1}{2}', c: 7, sgn: -1 },
          { a: 5, b: 8, deg: 60, cosTex: '\\frac{1}{2}', c: 7, sgn: -1 },
          { a: 8, b: 15, deg: 60, cosTex: '\\frac{1}{2}', c: 13, sgn: -1 },
          { a: 3, b: 5, deg: 120, cosTex: '-\\frac{1}{2}', c: 7, sgn: 1 },
          { a: 7, b: 8, deg: 120, cosTex: '-\\frac{1}{2}', c: 13, sgn: 1 }
        ];
        const k = rPick(rng, kits);
        const cross = k.a * k.b; // since 2ab*(1/2) = ab
        const projNum = k.sgn < 0 ? k.a : -k.a; // signed projection a*cos(C) = projNum / 2
        const remBaseNum = 2 * k.b - projNum; // b - a*cos(C) = remBaseNum / 2
        const hSqNum = 3 * k.a * k.a; // h^2 = (3 a^2)/4
        return {
          title: 'Cálculo de lado opuesto mediante la Ley de Cosenos',
          needsPlane: false,
          primaryMethodName: 'Método 1: Ley de Cosenos directa',
          statement: `En un triángulo oblicuángulo se conocen dos lados $a = ${k.a}\\text{ m}$, $b = ${k.b}\\text{ m}$ y el ángulo comprendido $C = ${k.deg}^\\circ$. Calcula la longitud exacta del tercer lado $c$.`,
          givenData: [
            `Lados conocidos: $a = ${k.a}$, $b = ${k.b}$; ángulo comprendido $C = ${k.deg}^\\circ$`,
            `Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos C$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Sustituimos los datos $a, b$ y el valor exacto $\\cos(${k.deg}^\\circ) = ${k.cosTex}$`,
              why: 'Conocemos dos lados y el ángulo entre ellos (caso LAL), donde aplica directamente la Ley de Cosenos.',
              math: `c^2 = (${k.a})^2 + (${k.b})^2 - 2(${k.a})(${k.b})\\left(${k.cosTex}\\right)`
            },
            {
              stepNum: 2,
              action: 'Calculamos los cuadrados y simplificamos el producto con la fracción',
              why: `El factor $2$ cancela exactamente el denominador $2$ de $\\cos(${k.deg}^\\circ)$.`,
              math: `c^2 = ${k.a * k.a} + ${k.b * k.b} ${k.sgn > 0 ? '+' : '-'} ${cross}`
            },
            {
              stepNum: 3,
              action: 'Sumamos los tres números enteros para obtener $c^2$',
              why: 'Respetamos el signo resultante del término $2ab\\cos C$.',
              math: `c^2 = ${k.a * k.a + k.b * k.b} ${k.sgn > 0 ? '+' : '-'} ${cross} = ${k.c * k.c}`
            },
            {
              stepNum: 4,
              action: 'Extraemos la raíz cuadrada positiva',
              why: 'La longitud de un lado debe ser positiva.',
              math: `c^2 = ${k.c * k.c} \\implies c = \\sqrt{${k.c * k.c}} = ${k.c}\\text{ m}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Altura auxiliar y Teorema de Pitágoras (triángulos rectángulos)',
              whenToUse: 'Ideal si no recuerdas la Ley de Cosenos y prefieres descomponer el triángulo con ángulos notables ($60^\\circ$ o $120^\\circ$).',
              steps: [
                `Trazamos la altura $h$ desde el vértice opuesto hacia la recta del lado $b$: $h = a\\sin(${k.deg}^\\circ) = \\frac{${k.a}\\sqrt{3}}{2}$ $\\implies h^2 = \\frac{${hSqNum}}{4}$.`,
                `La proyección sobre la base mide $p = a\\cos(${k.deg}^\\circ) = ${fracLatex(projNum, 2)}$, dejando un cateto horizontal $|b - p| = ${fracLatex(remBaseNum, 2)}$.`,
                `Por Pitágoras: $c^2 = h^2 + (b - p)^2 = \\frac{${hSqNum}}{4} + \\frac{${remBaseNum * remBaseNum}}{4} = \\frac{${hSqNum + remBaseNum * remBaseNum}}{4} = ${k.c * k.c} \\implies c = ${k.c}\\text{ m}$.`,
                `$\\therefore\\; c = ${k.c}\\text{ m}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Enfoque vectorial (norma de la diferencia de vectores)',
              whenToUse: 'Conecta trigonometría con física (resultante de fuerzas o desplazamientos con ángulo dado).',
              steps: [
                `Colocamos $\\vec{b} = \\langle ${k.b}, 0 \\rangle$ y $\\vec{a}$ formando $${k.deg}^\\circ$ con $\\vec{b}$, de modo que $\\vec{a}\\cdot\\vec{b} = ab\\cos(${k.deg}^\\circ) = ${fracLatex(-k.sgn * cross, 2)}$.`,
                `Entonces $\\|\\vec{b} - \\vec{a}\\|^2 = \\|\\vec{b}\\|^2 + \\|\\vec{a}\\|^2 - 2(\\vec{a}\\cdot\\vec{b}) = ${k.b * k.b} + ${k.a * k.a} ${k.sgn > 0 ? '+' : '-'} ${cross} = ${k.c * k.c} \\implies c = ${k.c}\\text{ m}$.`,
                `$\\therefore\\; c = ${k.c}\\text{ m}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la desigualdad triangular se cumple ($|${k.a} - ${k.b}| = ${Math.abs(k.a - k.b)} < ${k.c} < ${k.a + k.b} = a + b$) $\\implies$ lado verificado ✓.`,
          finalAnswer: `$\\therefore$ $c = ${k.c}\\text{ m}$ $\\blacksquare$`
        };
      }
    },

    /* ================= FUNCIONES ================= */
    {
      id: 'func-inversa-racional',
      subjectId: 'funciones',
      topicId: 'func-1',
      topicTitle: 'Función Inversa y Dominio',
      level: 'intermedio',
      build(rng) {
        const a = rInt(rng, 2, 5);
        const b = rPick(rng, [-5, -3, -1, 1, 3, 5]);
        const c = rPick(rng, [-4, -3, -2, 2, 3, 4]);
        // f(x) = (ax + b)/(x + c) => f^{-1}(x) = (-cx + b)/(x - a)
        const invNum = `${sTerm(-c, 'x', true)}${sTerm(b)}`;
        const rem = b - a * c;
        return {
          title: 'Dominio, asíntotas y función inversa de una función homográfica',
          needsPlane: true,
          primaryMethodName: 'Método 1: Despeje algebraico directo e intercambio de variables',
          statement: `Para la función racional $f(x) = \\frac{${a}x ${sTerm(b)}}{x ${sTerm(c)}}$, determina su dominio, su asíntota horizontal y la regla de su función inversa $f^{-1}(x)$.`,
          givenData: [
            `Función: $f(x) = \\frac{${a}x ${sTerm(b)}}{x ${sTerm(c)}}$`,
            `Procedimiento de inversa: escribir $y = f(x)$, despejar $x$ en función de $y$ e intercambiar variables`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Hallamos el dominio exigiendo que el denominador sea distinto de cero',
              why: 'La división entre cero no está definida en $\\mathbb{R}$.',
              math: `x ${sTerm(c)} \\neq 0 \\iff x \\neq ${-c} \\implies \\text{Dom}(f) = \\mathbb{R} \\setminus \\{${-c}\\}`
            },
            {
              stepNum: 2,
              action: 'Determinamos la asíntota horizontal tomando el cociente de coeficientes líderes',
              why: `Numerador y denominador tienen grado $1$; cuando $x \\to \\pm\\infty$, $f(x) \\to \\frac{${a}}{1} = ${a}$.`,
              math: `y = ${a} \\implies \\text{Rango}(f) = \\mathbb{R} \\setminus \\{${a}\\}`
            },
            {
              stepNum: 3,
              action: `Escribimos $y = \\frac{${a}x ${sTerm(b)}}{x ${sTerm(c)}}$ y multiplicamos ambos lados por $(x ${sTerm(c)})$`,
              why: 'Eliminamos el denominador para agrupar todos los términos que contienen $x$.',
              math: `y(x ${sTerm(c)}) = ${a}x ${sTerm(b)} \\iff xy ${sTerm(c, 'y')} = ${a}x ${sTerm(b)}`
            },
            {
              stepNum: 4,
              action: 'Agrupamos los términos con $x$ a la izquierda, factorizamos $x$ y despejamos',
              why: 'Al sacar $x$ como factor común queda una ecuación lineal directa para $x$.',
              math: `xy - ${a}x = ${sTerm(-c, 'y', true)}${sTerm(b)} \\iff x(y - ${a}) = ${sTerm(-c, 'y', true)}${sTerm(b)} \\implies x = \\frac{${sTerm(-c, 'y', true)}${sTerm(b)}}{y - ${a}}`
            },
            {
              stepNum: 5,
              action: 'Intercambiamos $x$ por $y$ para escribir la función inversa $f^{-1}(x)$',
              why: `El dominio de $f^{-1}$ coincide exactamente con el rango de $f$ ($x \\neq ${a}$).`,
              math: `f^{-1}(x) = \\frac{${invNum}}{x - ${a}}, \\qquad x \\neq ${a}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Forma trasladada por división polinomial (hipérbola desplazada)',
              whenToUse: 'Hace que $x$ aparezca una sola vez, permitiendo invertir la función en dos pasos y leer ambas asíntotas al instante.',
              steps: [
                `Dividimos numerador entre denominador: $f(x) = \\frac{${a}(x ${sTerm(c)}) ${sTerm(rem)}}{x ${sTerm(c)}} = ${a} ${rem >= 0 ? `+ \\frac{${rem}}{x ${sTerm(c)}}` : `- \\frac{${Math.abs(rem)}}{x ${sTerm(c)}}`}$ (A.V. $x = ${-c}$, A.H. $y = ${a}$).`,
                `Despejamos $x$ en dos pasos: $y - ${a} = \\frac{${rem}}{x ${sTerm(c)}} \\iff x ${sTerm(c)} = \\frac{${rem}}{y - ${a}} \\iff x = ${-c} + \\frac{${rem}}{y - ${a}} = \\frac{${sTerm(-c, 'y', true)}${sTerm(b)}}{y - ${a}}$.`,
                `Intercambiando variables: $f^{-1}(x) = \\frac{${invNum}}{x - ${a}}$. $\\therefore\\; f^{-1}(x) = \\frac{${invNum}}{x - ${a}}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Inversa matricial de transformación de Möbius',
              whenToUse: 'Atajo instantáneo para cualquier homográfica $f(x) = \\frac{ax+b}{cx+d}$: basta invertir la matriz $2\\times 2$ asociada.',
              steps: [
                `Asociamos $f(x) = \\frac{${a}x ${sTerm(b)}}{1\\cdot x ${sTerm(c)}}$ con $M = \\begin{pmatrix} ${a} & ${b} \\\\ 1 & ${c} \\end{pmatrix}$ ($\\det(M) = ${a * c - b} \\neq 0 \\implies f$ es invertible).`,
                `Su adjunta $\\begin{pmatrix} ${c} & ${-b} \\\\ -1 & ${a} \\end{pmatrix}$ da directamente $f^{-1}(x) = \\frac{${sTerm(c, 'x', true)}${sTerm(-b)}}{-x + ${a}} = \\frac{${invNum}}{x - ${a}}$ (multiplicando arriba y abajo por $-1$).`,
                `$\\therefore\\; \\text{Dom}(f) = \\mathbb{R}\\setminus\\{${-c}\\}$, A.H. $y = ${a}$, $f^{-1}(x) = \\frac{${invNum}}{x - ${a}}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ en $x = 0$ se tiene $f(0) = ${fracLatex(b, c)}$ y $f^{-1}\\left(${fracLatex(b, c)}\\right) = 0 \\implies f^{-1}(f(0)) = 0$ verificado ✓.`,
          finalAnswer: `$\\therefore$ $\\text{Dom}(f) = \\mathbb{R}\\setminus\\{${-c}\\}$, A.H. $y = ${a}$, y $f^{-1}(x) = \\frac{${invNum}}{x - ${a}}$ $\\blacksquare$`
        };
      }
    },

    /* ================= ÁLGEBRA LINEAL Y VECTORES ================= */
    {
      id: 'lin-vectores-cruz-plano',
      subjectId: 'algebra-lineal',
      topicId: 'lin-1',
      topicTitle: 'Vectores en $\\mathbb{R}^3$, Producto Cruz y Plano',
      level: 'avanzado',
      build(rng) {
        const u1 = rInt(rng, 1, 3);
        const u2 = rInt(rng, -2, 3);
        const u3 = rInt(rng, 1, 3);
        const v1 = rInt(rng, -2, 2);
        const v2 = rInt(rng, 1, 3);
        const v3 = rInt(rng, -2, 2);
        const cx = u2 * v3 - u3 * v2;
        const cy = -(u1 * v3 - u3 * v1);
        const cz = u1 * v2 - u2 * v1;
        const dot = u1 * v1 + u2 * v2 + u3 * v3;
        const nSq = cx * cx + cy * cy + cz * cz;
        const uNormSq = u1 * u1 + u2 * u2 + u3 * u3;
        const vNormSq = v1 * v1 + v2 * v2 + v3 * v3;
        return {
          title: 'Producto punto, producto cruz y área del paralelogramo en $\\mathbb{R}^3$',
          needsPlane: false,
          primaryMethodName: 'Método 1: Determinante $3\\times 3$ por cofactores y norma euclidiana',
          statement: `Dados los vectores $\\vec{u} = \\langle ${u1}, ${u2}, ${u3} \\rangle$ y $\\vec{v} = \\langle ${v1}, ${v2}, ${v3} \\rangle$ en $\\mathbb{R}^3$, calcula: (a) $\\vec{u} \\cdot \\vec{v}$, (b) $\\vec{u} \\times \\vec{v}$, y (c) el área del paralelogramo que forman.`,
          givenData: [
            `$\\vec{u} = \\langle ${u1}, ${u2}, ${u3} \\rangle$, $\\vec{v} = \\langle ${v1}, ${v2}, ${v3} \\rangle$`,
            `Área del paralelogramo: $A = \\|\\vec{u} \\times \\vec{v}\\|$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos el producto punto multiplicando componente a componente y sumando',
              why: 'El producto punto devuelve un número escalar.',
              math: `\\vec{u} \\cdot \\vec{v} = (${u1})(${v1}) + (${u2})(${v2}) + (${u3})(${v3}) = ${u1 * v1} + (${u2 * v2}) + (${u3 * v3}) = ${dot}`
            },
            {
              stepNum: 2,
              action: 'Planteamos el determinante $3\\times 3$ para el producto cruz $\\vec{u} \\times \\vec{v}$',
              why: 'Expandimos por cofactores a lo largo de la primera fila $(\\hat{i}, -\\hat{j}, \\hat{k})$ respetando el signo negativo central.',
              math: `\\vec{u} \\times \\vec{v} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ ${u1} & ${u2} & ${u3} \\\\ ${v1} & ${v2} & ${v3} \\end{vmatrix}`
            },
            {
              stepNum: 3,
              action: 'Calculamos cada menor $2\\times 2$ paso a paso',
              why: 'Cada componente proviene de una resta de productos cruzados $ad - bc$.',
              math: `\\begin{aligned} c_x &= (${u2})(${v3}) - (${u3})(${v2}) = ${cx} \\\\ c_y &= -\\big[(${u1})(${v3}) - (${u3})(${v1})\\big] = ${cy} \\\\ c_z &= (${u1})(${v2}) - (${u2})(${v1}) = ${cz} \\end{aligned} \\implies \\vec{u}\\times\\vec{v} = \\langle ${cx}, ${cy}, ${cz} \\rangle`
            },
            {
              stepNum: 4,
              action: 'Calculamos la norma $\\|\\vec{u} \\times \\vec{v}\\|$ para obtener el área del paralelogramo',
              why: 'La magnitud del producto cruz equivale geométricamente al área del paralelogramo generado por ambos vectores.',
              math: `A = \\sqrt{(${cx})^2 + (${cy})^2 + (${cz})^2} = \\sqrt{${cx * cx} + ${cy * cy} + ${cz * cz}} = \\sqrt{${nSq}}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Identidad de Lagrange para el área (sin usar el producto cruz)',
              whenToUse: 'Permite verificar o hallar el área del paralelogramo en cualquier dimensión $\\mathbb{R}^n$ usando solo normas y producto punto.',
              steps: [
                `Calculamos las normas al cuadrado: $\\|\\vec{u}\\|^2 = ${u1 * u1} + ${u2 * u2} + ${u3 * u3} = ${uNormSq}$ y $\\|\\vec{v}\\|^2 = ${v1 * v1} + ${v2 * v2} + ${v3 * v3} = ${vNormSq}$.`,
                `Por la identidad de Lagrange $\\|\\vec{u} \\times \\vec{v}\\|^2 = \\|\\vec{u}\\|^2\\|\\vec{v}\\|^2 - (\\vec{u}\\cdot\\vec{v})^2$: $A^2 = (${uNormSq})(${vNormSq}) - (${dot})^2 = ${uNormSq * vNormSq} - ${dot * dot} = ${nSq}$.`,
                `Extraemos raíz positiva $\\implies A = \\sqrt{${nSq}}\\text{ u}^2$, coincidiendo exactamente con $\\|\\langle ${cx}, ${cy}, ${cz} \\rangle\\|$.`,
                `$\\therefore\\; \\vec{u}\\cdot\\vec{v} = ${dot}$, $\\vec{u}\\times\\vec{v} = \\langle ${cx}, ${cy}, ${cz} \\rangle$, $A = \\sqrt{${nSq}}\\text{ u}^2\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Regla cíclica distributiva con la base canónica (î, ĵ, k̂)',
              whenToUse: 'Evita signos olvidados en determinantes usando las reglas $\\hat{i}\\times\\hat{j}=\\hat{k}$, $\\hat{j}\\times\\hat{k}=\\hat{i}$, $\\hat{k}\\times\\hat{i}=\\hat{j}$.',
              steps: [
                `Distribuimos $(${u1}\\hat{i} ${sTerm(u2, '\\hat{j}')} ${sTerm(u3, '\\hat{k}')}) \\times (${v1}\\hat{i} ${sTerm(v2, '\\hat{j}')} ${sTerm(v3, '\\hat{k}')})$ anulando $\\hat{i}\\times\\hat{i} = \\hat{j}\\times\\hat{j} = \\hat{k}\\times\\hat{k} = \\vec{0}$.`,
                `Agrupamos componentes: $(${u2 * v3} - (${u3 * v2}))\\hat{i} + (${u3 * v1} - (${u1 * v3}))\\hat{j} + (${u1 * v2} - (${u2 * v1}))\\hat{k} = \\langle ${cx}, ${cy}, ${cz} \\rangle \\implies A = \\sqrt{${nSq}}$.`,
                `$\\therefore\\; \\vec{u}\\times\\vec{v} = \\langle ${cx}, ${cy}, ${cz} \\rangle$ y $A = \\sqrt{${nSq}}\\text{ u}^2\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $(\\vec{u} \\times \\vec{v}) \\cdot \\vec{u} = (${cx})(${u1}) + (${cy})(${u2}) + (${cz})(${u3}) = ${cx * u1 + cy * u2 + cz * u3} = 0 \\implies$ ortogonalidad verificada ✓.`,
          finalAnswer: `$\\therefore$ $\\vec{u}\\cdot\\vec{v} = ${dot}$; $\\vec{u}\\times\\vec{v} = \\langle ${cx}, ${cy}, ${cz} \\rangle$; Área $= \\sqrt{${nSq}}\\text{ u}^2$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'lin-inversa-2x2',
      subjectId: 'algebra-lineal',
      topicId: 'lin-3',
      topicTitle: 'Determinantes y Matriz Inversa',
      level: 'intermedio',
      build(rng) {
        const mats = [
          [3, 2, 2, 2],
          [4, 3, 2, 2],
          [5, 2, 2, 1],
          [3, 5, 1, 2],
          [4, 1, 2, 1],
          [2, 3, 1, 3]
        ];
        const [a, b, c, d] = rPick(rng, mats);
        const det = a * d - b * c;
        const tr = a + d;
        const invMatTex = `\\begin{pmatrix} ${fracLatex(d, det)} & ${fracLatex(-b, det)} \\\\ ${fracLatex(-c, det)} & ${fracLatex(a, det)} \\end{pmatrix}`;
        return {
          title: 'Determinante e inversa exacta de una matriz $2\\times 2$',
          needsPlane: false,
          primaryMethodName: 'Método 1: Fórmula de la matriz adjunta y determinante',
          statement: `Calcula el determinante y la matriz inversa $A^{-1}$ de $$A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$$ verificando que $A \\cdot A^{-1} = I_2$.`,
          givenData: [
            `Matriz $A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$`,
            `Fórmula: $A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ si $\\det(A) \\neq 0$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos el determinante $\\det(A) = ad - bc$',
              why: 'Una matriz cuadrada tiene inversa si y solo si su determinante es diferente de cero.',
              math: `\\det(A) = (${a})(${d}) - (${b})(${c}) = ${a * d} - ${b * c} = ${det} \\neq 0 \\implies \\exists\\, A^{-1}`
            },
            {
              stepNum: 2,
              action: 'Formamos la matriz adjunta intercambiando la diagonal principal y cambiando signos a la secundaria',
              why: 'El elemento $a$ pasa a la posición de $d$ (y viceversa), mientras $b$ y $c$ cambian de signo.',
              math: `\\operatorname{adj}(A) = \\begin{pmatrix} ${d} & ${-b} \\\\ ${-c} & ${a} \\end{pmatrix}`
            },
            {
              stepNum: 3,
              action: `Multiplicamos la matriz adjunta por $\\frac{1}{\\det(A)} = ${fracLatex(1, det)}$`,
              why: `Dividimos cada una de las 4 entradas entre $${det}$ y simplificamos cada fracción.`,
              math: `A^{-1} = ${fracLatex(1, det)}\\begin{pmatrix} ${d} & ${-b} \\\\ ${-c} & ${a} \\end{pmatrix} = ${invMatTex}`
            },
            {
              stepNum: 4,
              action: 'Verificamos multiplicando $A \\cdot A^{-1}$',
              why: 'El producto debe devolver exactamente la matriz identidad $I_2$.',
              math: `A \\cdot A^{-1} = \\frac{1}{${det}}\\begin{pmatrix} ${a * d - b * c} & ${-a * b + b * a} \\\\ ${c * d - d * c} & ${-c * b + d * a} \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Eliminación de Gauss-Jordan sobre $[A \\mid I_2]$',
              whenToUse: 'Método algorítmico universal que escala a matrices $3\\times 3$ o mayores sin calcular determinantes ni cofactores.',
              steps: [
                `Formamos $\\left(\\begin{array}{cc|cc} ${a} & ${b} & 1 & 0 \\\\ ${c} & ${d} & 0 & 1 \\end{array}\\right)$ y aplicamos $F_2 \\leftarrow ${a}F_2 - ${c}F_1$ $\\implies \\left(\\begin{array}{cc|cc} ${a} & ${b} & 1 & 0 \\\\ 0 & ${det} & ${-c} & ${a} \\end{array}\\right)$.`,
                `Normalizamos $F_2 \\leftarrow \\frac{1}{${det}}F_2$ y eliminamos arriba con $F_1 \\leftarrow \\frac{1}{${a}}(F_1 - ${b}F_2)$ $\\implies \\left(\\begin{array}{cc|cc} 1 & 0 & ${fracLatex(d, det)} & ${fracLatex(-b, det)} \\\\ 0 & 1 & ${fracLatex(-c, det)} & ${fracLatex(a, det)} \\end{array}\\right)$.`,
                `$\\therefore\\; \\det(A) = ${det}$ y $A^{-1} = ${invMatTex}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Teorema de Cayley-Hamilton',
              whenToUse: 'Conecta inversas con el polinomio característico $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.',
              steps: [
                `Como $\\operatorname{tr}(A) = ${a} + ${d} = ${tr}$ y $\\det(A) = ${det}$, Cayley-Hamilton garantiza $A^2 - ${tr}A + ${det}I_2 = 0$.`,
                `Despejamos $A^{-1}$: $A(${tr}I_2 - A) = ${det}I_2 \\iff A^{-1} = \\frac{1}{${det}}(${tr}I_2 - A) = ${fracLatex(1, det)}\\begin{pmatrix} ${tr - a} & ${-b} \\\\ ${-c} & ${tr - d} \\end{pmatrix} = ${invMatTex}$.`,
                `$\\therefore\\; A^{-1} = ${invMatTex}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $\\det(A^{-1}) = \\frac{1}{\\det(A)} = ${fracLatex(1, det)}$ y $A \\cdot A^{-1} = I_2 \\implies$ inversa verificada ✓.`,
          finalAnswer: `$\\therefore$ $\\det(A) = ${det}$ y $A^{-1} = ${invMatTex}$ $\\blacksquare$`
        };
      }
    },

    /* ================= PROBABILIDAD Y ESTADÍSTICA ================= */
    {
      id: 'prob-estadistica-descriptiva',
      subjectId: 'probabilidad',
      topicId: 'prob-1',
      topicTitle: 'Estadística Descriptiva',
      level: 'basico',
      build(rng) {
        // 5 symmetric integer values around mean m so mean and variance are exact integers/clean fractions!
        const m = rInt(rng, 10, 20);
        const d1 = rInt(rng, 1, 3);
        const d2 = d1 + rInt(rng, 1, 3);
        const data = [m - d2, m - d1, m, m + d1, m + d2];
        const sum = data.reduce((a, b) => a + b, 0);
        const sqSum = 2 * d2 * d2 + 2 * d1 * d1;
        const varPop = fracLatex(sqSum, 5);
        const sumX2 = data.reduce((acc, v) => acc + v * v, 0);
        return {
          title: 'Media, mediana, rango y varianza poblacional de un conjunto de datos',
          needsPlane: false,
          primaryMethodName: 'Método 1: Definición directa con desviaciones cuadráticas $(x_i - \\mu)^2$',
          statement: `Dado el conjunto de 5 calificaciones ordenadas $\\{${data.join(', ')}\\}$, calcula paso a paso la media aritmética $\\mu$, la mediana, el rango y la varianza poblacional $\\sigma^2$.`,
          givenData: [
            `Datos ($N = 5$): $${data.join(',\\; ')}$`,
            `Fórmulas: $\\mu = \\frac{\\sum x_i}{N}$ y $\\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Sumamos los 5 datos y dividimos entre $N = 5$ para obtener la media $\\mu$',
              why: 'La media representa el centro de equilibrio de la distribución.',
              math: `\\mu = \\frac{${data.join(' + ')}}{5} = \\frac{${sum}}{5} \\implies \\mu = ${m}`
            },
            {
              stepNum: 2,
              action: 'Identificamos la mediana (dato central) y el rango ($\\text{máx} - \\text{mín}$)',
              why: 'Como $N = 5$ es impar, la mediana ocupa la posición $\\frac{5+1}{2} = 3$.',
              math: `\\text{Mediana} = ${m}, \\qquad \\text{Rango} = ${m + d2} - ${m - d2} = ${2 * d2}`
            },
            {
              stepNum: 3,
              action: 'Calculamos cada desviación $(x_i - \\mu)$ y la elevamos al cuadrado',
              why: 'Elevar al cuadrado impide que las desviaciones negativas y positivas se cancelen entre sí.',
              math: `(-${d2})^2 + (-${d1})^2 + 0^2 + (${d1})^2 + (${d2})^2 = ${d2 * d2} + ${d1 * d1} + 0 + ${d1 * d1} + ${d2 * d2} = ${sqSum}`
            },
            {
              stepNum: 4,
              action: 'Dividimos la suma de cuadrados entre $N = 5$ para hallar la varianza $\\sigma^2$',
              why: 'La varianza poblacional es el promedio de las desviaciones cuadráticas.',
              math: `\\sigma^2 = \\frac{${sqSum}}{5} = ${varPop} = ${(sqSum / 5).toFixed(2)}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Fórmula computacional ($\\sigma^2 = E[X^2] - \\mu^2$)',
              whenToUse: 'Muy usada en estadística y hojas de cálculo porque no requiere restar $\\mu$ a cada dato antes de elevar al cuadrado.',
              steps: [
                `Sumamos los cuadrados de los datos: $\\sum x_i^2 = ${data.map((v) => `${v}^2`).join(' + ')} = ${sumX2}$.`,
                `Aplicamos $\\sigma^2 = \\frac{\\sum x_i^2}{N} - \\mu^2 \\implies \\sigma^2 = \\frac{${sumX2}}{5} - (${m})^2 = \\frac{${sumX2 - 5 * m * m}}{5} = ${varPop}$.`,
                `$\\therefore\\; \\mu = ${m},\\; \\text{mediana} = ${m},\\; \\text{rango} = ${2 * d2},\\; \\sigma^2 = ${varPop}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Cambio de origen (codificación $u_i = x_i - c$)',
              whenToUse: 'Simplifica muchísimo el cálculo mental cuando los datos son números grandes agrupados alrededor de un centro.',
              steps: [
                `Restamos el dato central $c = ${m}$ a cada valor: $u_i = x_i - ${m} \\implies u = \\{-${d2}, -${d1}, 0, ${d1}, ${d2}\\}$.`,
                `Por simetría $\\mu_u = \\frac{0}{5} = 0 \\implies \\mu = c + \\mu_u = ${m}$, y como la varianza es invariante ante traslaciones: $\\sigma_x^2 = \\sigma_u^2 = \\frac{${sqSum}}{5} = ${varPop}$.`,
                `$\\therefore\\; \\mu = ${m}$ y $\\sigma^2 = ${varPop}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la suma de desviaciones sin elevar al cuadrado es $(-${d2}) + (-${d1}) + 0 + ${d1} + ${d2} = 0 \\implies \\mu = ${m}$ y $\\sigma^2 = ${varPop}$ verificados ✓.`,
          finalAnswer: `$\\therefore$ $\\mu = ${m}$, mediana $= ${m}$, rango $= ${2 * d2}$, varianza $\\sigma^2 = ${varPop}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'prob-bayes-condicional',
      subjectId: 'probabilidad',
      topicId: 'prob-2',
      topicTitle: 'Probabilidad Condicional y Bayes',
      level: 'intermedio',
      build(rng) {
        const red = rInt(rng, 3, 7);
        const blue = rInt(rng, 3, 7);
        const tot = red + blue;
        // Two draws without replacement: P(both red) = (red/tot) * ((red-1)/(tot-1))
        const num = red * (red - 1);
        const den = tot * (tot - 1);
        const ans = fracLatex(num, den);
        const p1 = fracLatex(red, tot);
        const p2 = fracLatex(red - 1, tot - 1);
        return {
          title: 'Probabilidad condicional sin reemplazo (Regla Multiplicativa)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Regla Multiplicativa para eventos dependientes',
          statement: `Una urna contiene $${red}$ canicas rojas y $${blue}$ azules. Se extraen $2$ canicas consecutivas **sin reemplazo**. Calcula paso a paso la probabilidad de que ambas sean rojas.`,
          givenData: [
            `Total inicial de canicas: $N = ${red} + ${blue} = ${tot}$`,
            `Eventos dependientes: $P(R_1 \\cap R_2) = P(R_1) \\cdot P(R_2 \\mid R_1)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos la probabilidad $P(R_1)$ de sacar roja en la primera extracción',
              why: `Dividimos casos favorables ($${red}$) entre casos totales ($${tot}$).`,
              math: `P(R_1) = \\frac{${red}}{${tot}} = ${p1}`
            },
            {
              stepNum: 2,
              action: 'Actualizamos el espacio muestral tras no devolver la primera canica',
              why: `Al no haber reemplazo, quedan $${red - 1}$ rojas y $${tot - 1}$ canicas en total.`,
              math: `P(R_2 \\mid R_1) = \\frac{${red - 1}}{${tot - 1}} = ${p2}`
            },
            {
              stepNum: 3,
              action: 'Aplicamos la Regla Multiplicativa para eventos dependientes',
              why: 'Multiplicamos numerador por numerador y denominador por denominador.',
              math: `P(R_1 \\cap R_2) = P(R_1)\\cdot P(R_2\\mid R_1) \\implies P(R_1 \\cap R_2) = \\frac{${red}}{${tot}} \\cdot \\frac{${red - 1}}{${tot - 1}} = \\frac{${num}}{${den}}`
            },
            {
              stepNum: 4,
              action: `Simplificamos la fracción dividiendo entre $\\text{MCD}(${num}, ${den}) = ${gcd(num, den)}$`,
              why: 'Presentamos la probabilidad exacta irreducible y su porcentaje aproximado.',
              math: `P(R_1 \\cap R_2) = ${ans} \\approx ${((num / den) * 100).toFixed(1)}\\%`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Conteo combinatorio (modelo hipergeométrico sin orden)',
              whenToUse: 'Más compacto cuando se extraen 3 o más objetos a la vez sin importar el orden.',
              steps: [
                `El número total de parejas no ordenadas es $\\binom{${tot}}{2} = \\frac{${tot}(${tot - 1})}{2} = ${den / 2}$.`,
                `El número de parejas formadas solo por canicas rojas es $\\binom{${red}}{2} = \\frac{${red}(${red - 1})}{2} = ${num / 2}$.`,
                `Por Regla de Laplace: $P(\\text{2 rojas}) = \\frac{\\binom{${red}}{2}}{\\binom{${tot}}{2}} = \\frac{${num / 2}}{${den / 2}} \\implies P = ${ans} \\approx ${((num / den) * 100).toFixed(1)}\\%$.`,
                `$\\therefore\\; P(R_1 \\cap R_2) = ${ans}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Variaciones ordenadas (espacio muestral de pares ordenados)',
              whenToUse: 'Útil para visualizar todas las ramas equiprobables del diagrama de árbol.',
              steps: [
                `Existen $V(${tot}, 2) = ${tot} \\cdot ${tot - 1} = ${den}$ pares ordenados equiprobables de extracciones sin repetición.`,
                `Los pares ordenados favorables (ambas rojas) son $V(${red}, 2) = ${red} \\cdot ${red - 1} = ${num}$ $\\implies P = \\frac{${num}}{${den}} = ${ans}$.`,
                `$\\therefore\\; P(R_1 \\cap R_2) = ${ans}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ por combinatoria $\\frac{\\binom{${red}}{2}}{\\binom{${tot}}{2}} = \\frac{${num / 2}}{${den / 2}} = ${ans} \\implies$ probabilidad verificada ✓.`,
          finalAnswer: `$\\therefore$ $P(R_1 \\cap R_2) = ${ans}$ ($\\approx ${((num / den) * 100).toFixed(1)}\\%$) $\\blacksquare$`
        };
      }
    },
    {
      id: 'ga-distancia-punto-recta',
      subjectId: 'geometria-analitica',
      topicId: 'ga-1',
      topicTitle: 'Distancia Punto-Recta',
      level: 'basico',
      build(rng) {
        const triples = [[3, -4, 5], [4, 3, 5], [5, -12, 13], [12, 5, 13], [8, -15, 17]];
        const [A, B, norm] = rPick(rng, triples);
        const x0 = rInt(rng, -4, 4);
        const y0 = rInt(rng, -4, 4);
        const k = rInt(rng, 1, 4);
        const sgn = rPick(rng, [-1, 1]);
        const C = sgn * k * norm - A * x0 - B * y0;
        const evalVal = A * x0 + B * y0 + C;
        const eq = `${sTerm(A, 'x', true)}${sTerm(B, 'y')}${sTerm(C)} = 0`;
        const tParam = fracLatex(-evalVal, norm * norm);
        return {
          title: 'Distancia mínima exacta de un punto a una recta',
          needsPlane: true,
          primaryMethodName: 'Método 1: Fórmula normal de Hesse',
          statement: `Calcula la distancia perpendicular exacta desde el punto $P(${x0}, ${y0})$ hasta la recta $L: ${eq}$.`,
          givenData: [
            `Punto: $P(x_0, y_0) = (${x0}, ${y0})$`,
            `Recta en forma general: $A = ${A},\\; B = ${B},\\; C = ${C}$`,
            `Fórmula de Hesse: $d(P, L) = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Sustituimos $(x_0, y_0) = (${x0}, ${y0})$ en el numerador $Ax_0 + By_0 + C$`,
              why: 'Evaluamos la expresión lineal de la recta en las coordenadas del punto respetando cada signo.',
              math: `Ax_0 + By_0 + C = (${A})(${x0}) + (${B})(${y0}) + (${C}) = ${A * x0} + (${B * y0}) + (${C}) = ${evalVal}`
            },
            {
              stepNum: 2,
              action: 'Tomamos el valor absoluto del numerador',
              why: 'La distancia entre un punto y una recta es siempre una magnitud no negativa.',
              math: `|Ax_0 + By_0 + C| = |${evalVal}| = ${Math.abs(evalVal)}`
            },
            {
              stepNum: 3,
              action: `Calculamos la norma del vector normal $\\sqrt{A^2 + B^2}$`,
              why: 'Usamos la terna pitagórica para obtener una raíz cuadrada exacta.',
              math: `\\|\\vec{n}\\| = \\sqrt{(${A})^2 + (${B})^2} = \\sqrt{${A * A} + ${B * B}} = \\sqrt{${norm * norm}} = ${norm}`
            },
            {
              stepNum: 4,
              action: 'Dividimos el valor absoluto entre la norma para obtener la distancia exacta',
              why: 'Simplificamos el cociente final.',
              math: `d(P, L) = \\frac{|${evalVal}|}{${norm}} = \\frac{${Math.abs(evalVal)}}{${norm}} \\implies d(P, L) = ${k}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Proyección escalar sobre el vector normal unitario',
              whenToUse: 'Explica geométricamente el origen de la fórmula de Hesse y se generaliza directo a punto-plano en $\\mathbb{R}^3$.',
              steps: [
                `El vector normal de $L$ es $\\vec{n} = \\langle ${A}, ${B} \\rangle$ con $\\|\\vec{n}\\| = ${norm}$; cualquier punto $Q(x_Q, y_Q) \\in L$ satisface $\\vec{n}\\cdot Q = -C = ${-C}$.`,
                `La distancia es la componente escalar de $\\vec{QP} = P - Q$ sobre $\\hat{n} = \\frac{\\vec{n}}{\\|\\vec{n}\\|}$: $d = \\frac{|\\vec{n}\\cdot(P - Q)|}{\\|\\vec{n}\\|} = \\frac{|\\vec{n}\\cdot P + C|}{${norm}} = \\frac{|${evalVal}|}{${norm}} \\implies d = ${k}$.`,
                `$\\therefore\\; d(P, L) = ${k}\\text{ unidades}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Recta perpendicular paramétrica y pie de la perpendicular H',
              whenToUse: 'Ideal cuando además de la distancia necesitas las coordenadas del punto más cercano $H \\in L$.',
              steps: [
                `La recta perpendicular por $P$ en dirección $\\vec{n} = \\langle ${A}, ${B} \\rangle$ es $x(t) = ${x0}${sTerm(A, 't')}$, $y(t) = ${y0}${sTerm(B, 't')}$.`,
                `Al intersectar con $L$: $${A}(${x0}${sTerm(A, 't')}) ${B < 0 ? `- ${Math.abs(B)}` : `+ ${B}`}(${y0}${sTerm(B, 't')})${sTerm(C)} = 0 \\iff ${norm * norm}t${sTerm(evalVal)} = 0 \\iff t = ${tParam}$.`,
                `La distancia entre $P$ y el pie $H$ es $d(P, H) = |t|\\cdot\\|\\vec{n}\\| = \\left|${tParam}\\right|(${norm}) = ${k}$.`,
                `$\\therefore\\; d(P, L) = ${k}\\text{ unidades}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $d = ${k} > 0$, el punto $P(${x0}, ${y0})$ no pertenece a $L$ y su proyección ortogonal $H$ dista exactamente $${k}$ unidades $\\implies$ resultado verificado ✓.`,
          finalAnswer: `$\\therefore$ $d(P, L) = ${k}$ unidades $\\blacksquare$`
        };
      }
    },
    {
      id: 'der-curvatura-parabola',
      subjectId: 'derivadas',
      topicId: 'der-6',
      topicTitle: 'Geometría Analítica con Cálculo Diferencial',
      level: 'avanzado',
      build(rng) {
        const a = rInt(rng, 1, 4);
        const x0 = rPick(rng, [0, 1]);
        const yp = 2 * a * x0;
        const ypp = 2 * a;
        const base = 1 + yp * yp;
        const kLatex = x0 === 0
          ? `${ypp}`
          : `\\frac{${ypp}}{(${base})^{3/2}}`;
        const rLatex = x0 === 0
          ? fracLatex(1, ypp)
          : `\\frac{(${base})^{3/2}}{${ypp}}`;
        return {
          title: 'Curvatura $\\kappa$ y radio de curvatura $R$ de una parábola',
          needsPlane: true,
          primaryMethodName: "Método 1: Fórmula explícita $\\kappa(x) = \\frac{|y''|}{(1 + (y')^2)^{3/2}}$",
          statement: `Para la parábola $y = ${a === 1 ? '' : a}x^2$, calcula la **curvatura** $\\kappa$ y el **radio de curvatura** $R = \\frac{1}{\\kappa}$ en el punto donde $x_0 = ${x0}$.`,
          givenData: [
            `Curva: $y(x) = ${a === 1 ? '' : a}x^2$ en $x_0 = ${x0}$`,
            `Fórmula de curvatura explícita: $\\kappa(x) = \\frac{|y''(x)|}{\\big(1 + [y'(x)]^2\\big)^{3/2}}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos la primera derivada $y\'(x)$ y la segunda derivada $y\'\'(x)$',
              why: 'La curvatura mide qué tan rápido gira la dirección tangente respecto a la longitud de arco.',
              math: `y'(x) = ${2 * a}x, \\qquad y''(x) = ${2 * a}`
            },
            {
              stepNum: 2,
              action: `Evaluamos $y'(${x0})$ y $y''(${x0})$ en el punto pedido`,
              why: `Sustituimos $x = ${x0}$ en ambas derivadas.`,
              math: `x_0 = ${x0} \\implies y'(${x0}) = ${yp}, \\qquad y''(${x0}) = ${ypp}`
            },
            {
              stepNum: 3,
              action: 'Sustituimos en la fórmula de curvatura $\\kappa(x_0)$',
              why: `Calculamos primero $1 + [y'(${x0})]^2 = 1 + (${yp})^2 = ${base}$ y lo elevamos a la potencia $3/2$.`,
              math: `\\kappa(${x0}) = \\frac{|${ypp}|}{(1 + ${yp * yp})^{3/2}} = ${kLatex}`
            },
            {
              stepNum: 4,
              action: `Invertimos $\\kappa(${x0})$ para obtener el radio del círculo osculador $R$`,
              why: 'El radio de curvatura $R = 1/\\kappa$ es el radio de la circunferencia que mejor se ajusta a la parábola en ese punto.',
              math: `R = \\frac{1}{\\kappa(${x0})} \\implies R = ${rLatex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Parametrización vectorial $\\vec{r}(t)$ y producto cruz en $\\mathbb{R}^3$',
              whenToUse: 'Fórmula universal de geometría diferencial que funciona tanto en el plano como en curvas espaciales 3D.',
              steps: [
                `Parametrizamos $\\vec{r}(t) = \\langle t,\\; ${a === 1 ? '' : a}t^2,\\; 0 \\rangle \\implies \\vec{r}'(t) = \\langle 1,\\; ${2 * a}t,\\; 0 \\rangle$ y $\\vec{r}''(t) = \\langle 0,\\; ${2 * a},\\; 0 \\rangle$.`,
                `En $t = ${x0}$: $\\vec{r}'(${x0}) \\times \\vec{r}''(${x0}) = \\langle 0, 0, ${ypp} \\rangle \\implies \\|\\vec{r}' \\times \\vec{r}''\\| = ${ypp}$, mientras $\\|\\vec{r}'(${x0})\\|^3 = (${base})^{3/2}$.`,
                `Aplicamos $\\kappa = \\frac{\\|\\vec{r}' \\times \\vec{r}''\\|}{\\|\\vec{r}'\\|^3} = ${kLatex} \\implies R = ${rLatex}$.`,
                `$\\therefore\\; \\kappa(${x0}) = ${kLatex}$ y $R = ${rLatex}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Tasa de giro del ángulo tangente ($\\kappa = \\left|\\frac{d\\varphi}{ds}\\right|$)',
              whenToUse: 'Ilustra la definición intrínseca de curvatura como cambio angular por unidad de longitud de arco.',
              steps: [
                `De $\\tan\\phi = y'(x) = ${2 * a}x$ derivamos: $\\sec^2\\phi\\,\\frac{d\\phi}{dx} = ${2 * a} \\implies \\frac{d\\phi}{dx} = \\frac{${2 * a}}{1 + (${2 * a}x)^2}$.`,
                `Como $\\frac{ds}{dx} = \\sqrt{1 + [y'(x)]^2} = \\sqrt{${base}}$ en $x_0 = ${x0}$, dividimos: $\\kappa(${x0}) = \\left|\\frac{d\\phi/dx}{ds/dx}\\right| = \\frac{${ypp}}{(${base})^{3/2}} = ${kLatex} \\implies R = ${rLatex}$.`,
                `$\\therefore\\; \\kappa(${x0}) = ${kLatex}$ y $R = ${rLatex}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ en el vértice $x = 0$ la parábola $y = ${a === 1 ? '' : a}x^2$ tiene curvatura máxima $\\kappa_{\\max} = ${2 * a}$ (con $R = ${fracLatex(1, 2 * a)} = 2p$) $\\implies$ resultado verificado ✓.`,
          finalAnswer: `$\\therefore$ $\\kappa(${x0}) = ${kLatex}$ y radio de curvatura $R = ${rLatex}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-longitud-arco',
      subjectId: 'integrales',
      topicId: 'int-6',
      topicTitle: 'Longitud de Arco (Cálculo Integral)',
      level: 'avanzado',
      build(rng) {
        // y = (2/3) x^{3/2} on [0, b] where b is 3, 8, or 15 so 1 + b = 4, 9, or 16 (perfect square!)
        const b = rPick(rng, [3, 8, 15]);
        const s = Math.round(Math.sqrt(1 + b)); // 2, 3, 4
        const s3 = s * s * s; // 8, 27, 64
        const ans = fracLatex(2 * (s3 - 1), 3);
        return {
          title: 'Longitud de arco exacta de una curva semicúbica',
          needsPlane: true,
          primaryMethodName: 'Método 1: Sustitución lineal $u = 1 + x$ con cambio de límites',
          statement: `Calcula la **longitud de arco** exacta de la curva $y = \\frac{2}{3}x^{3/2}$ desde $x = 0$ hasta $x = ${b}$.`,
          givenData: [
            `Curva: $y(x) = \\frac{2}{3}x^{3/2}$ en $[0, ${b}]$`,
            `Fórmula de longitud de arco: $L = \\int_{a}^{b} \\sqrt{1 + [y'(x)]^2}\\,dx$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Derivamos $y(x)$ aplicando la regla de la potencia',
              why: 'El coeficiente $\\frac{2}{3}$ se cancela exactamente con el exponente $\\frac{3}{2}$.',
              math: `y(x) = \\frac{2}{3}x^{3/2} \\implies y'(x) = \\frac{2}{3} \\cdot \\frac{3}{2} x^{1/2} = \\sqrt{x}`
            },
            {
              stepNum: 2,
              action: 'Elevamos $y\'(x)$ al cuadrado y sustituimos en la integral de longitud',
              why: 'Como $(\\sqrt{x})^2 = x$ para $x \\ge 0$, el radicando queda lineal.',
              math: `L = \\int_{0}^{${b}} \\sqrt{1 + (\\sqrt{x})^2}\\,dx = \\int_{0}^{${b}} (1 + x)^{1/2}\\,dx`
            },
            {
              stepNum: 3,
              action: `Integramos con sustitución $u = 1 + x$ ($du = dx$) cambiando límites de $0..${b}$ a $1..${b + 1}$`,
              why: 'La antiderivada de $u^{1/2}$ es $\\frac{2}{3}u^{3/2}$.',
              math: `u = 1 + x \\implies L = \\int_{1}^{${b + 1}} u^{1/2}\\,du = \\left[\\frac{2}{3}u^{3/2}\\right]_{1}^{${b + 1}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos en $u = ${b + 1}$ (usando $\\sqrt{${b + 1}} = ${s}$) y restamos en $u = 1$`,
              why: 'Primero sacamos la raíz cuadrada exacta y luego elevamos al cubo.',
              math: `L = \\frac{2}{3}\\left((${b + 1})^{3/2} - 1^{3/2}\\right) = \\frac{2}{3}\\left(${s}^3 - 1\\right) = \\frac{2}{3}(${s3 - 1}) = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Sustitución racionalizante $w = \\sqrt{1 + x}$',
              whenToUse: 'Elimina por completo las potencias fraccionarias convirtiendo la integral en un polinomio puro.',
              steps: [
                `Sea $w = \\sqrt{1 + x} \\iff w^2 = 1 + x \\implies dx = 2w\\,dw$; cuando $x = 0 \\implies w = 1$ y cuando $x = ${b} \\implies w = \\sqrt{${b + 1}} = ${s}$.`,
                `Sustituimos: $L = \\int_{1}^{${s}} w \\cdot (2w\\,dw) = \\int_{1}^{${s}} 2w^2\\,dw = \\left[\\frac{2}{3}w^3\\right]_{1}^{${s}} = \\frac{2}{3}(${s3} - 1) = ${ans}$.`,
                `$\\therefore\\; L = ${ans}\\text{ unidades}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Primitiva en x sin cambiar límites de integración',
              whenToUse: 'Útil cuando quieres conservar la función longitud de arco $s(x)$ para evaluar en varios tramos.',
              steps: [
                `La función longitud acumulada desde $0$ es $s(x) = \\int (1 + x)^{1/2}\\,dx \\implies s(x) = \\frac{2}{3}(1 + x)^{3/2} + C$.`,
                `Evaluamos entre $x = 0$ y $x = ${b}$: $L = \\frac{2}{3}(1 + ${b})^{3/2} - \\frac{2}{3}(1)^{3/2} = \\frac{2}{3}(${s3} - 1) = ${ans}$.`,
                `$\\therefore\\; L = ${ans}\\text{ unidades}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la cuerda recta entre $(0, 0)$ y $(${b}, \\frac{2}{3}${b}^{3/2})$ es estrictamente más corta que el arco $L = ${ans} \\implies$ longitud verificada ✓.`,
          finalAnswer: `$\\therefore$ $L = ${ans}$ unidades $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-por-partes',
      subjectId: 'integrales',
      topicId: 'int-2',
      topicTitle: 'Integración por Partes',
      level: 'intermedio',
      build(rng) {
        const k = rInt(rng, 2, 6);
        return {
          title: 'Integración por partes paso a paso (regla LIATE)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Integración por Partes clásica (regla LIATE)',
          statement: `Resuelve la integral indefinida $$\\int x e^{${k}x}\\,dx$$ aplicando el método de integración por partes y verifica derivando.`,
          givenData: [
            `Producto de una función algebraica ($x$) por una exponencial ($e^{${k}x}$)`,
            `Fórmula: $\\int u\\,dv = u\\,v - \\int v\\,du$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Elegimos $u$ y $dv$ siguiendo la prioridad LIATE (Algebraica antes que Exponencial)',
              why: 'Al derivar $u = x$ desaparece la variable polinomial y la segunda integral queda inmediata.',
              math: `u = x, \\qquad dv = e^{${k}x}\\,dx`
            },
            {
              stepNum: 2,
              action: 'Derivamos $u$ para hallar $du$ e integramos $dv$ para hallar $v$',
              why: `La antiderivada de $e^{${k}x}$ divide entre la derivada del exponente ($${k}$).`,
              math: `u = x \\implies du = dx; \\qquad dv = e^{${k}x}\\,dx \\implies v = \\frac{1}{${k}}e^{${k}x}`
            },
            {
              stepNum: 3,
              action: 'Sustituimos en la fórmula $u\\,v - \\int v\\,du$',
              why: `Sacamos la constante $\\frac{1}{${k}}$ de la integral restante.`,
              math: `\\int x e^{${k}x}\\,dx = \\frac{x}{${k}}e^{${k}x} - \\frac{1}{${k}}\\int e^{${k}x}\\,dx`
            },
            {
              stepNum: 4,
              action: `Evaluamos la última integral y factorizamos $e^{${k}x}$`,
              why: `Multiplicamos $\\frac{1}{${k}} \\cdot \\frac{1}{${k}} = \\frac{1}{${k * k}}$ y añadimos $+ C$.`,
              math: `\\frac{x}{${k}}e^{${k}x} - \\frac{1}{${k * k}}e^{${k}x} + C = \\frac{e^{${k}x}}{${k * k}}(${k}x - 1) + C`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Método Tabular (DI: Derivar / Integrar)',
              whenToUse: 'El método más rápido y libre de errores de signos para productos $P(x)e^{kx}$, $P(x)\\sin(kx)$ o $P(x)\\cos(kx)$.',
              steps: [
                `Construimos la tabla derivando $D = x$ hasta llegar a $0$ e integrando $I = e^{${k}x}$ con signos alternados $(+, -, +)$: fila 1 $(+,\\; x,\\; e^{${k}x})$, fila 2 $(-,\\; 1,\\; \\frac{1}{${k}}e^{${k}x})$, fila 3 $(+,\\; 0,\\; \\frac{1}{${k * k}}e^{${k}x})$.`,
                `Multiplicamos en diagonal: $(+)(x)\\left(\\frac{1}{${k}}e^{${k}x}\\right) + (-)(1)\\left(\\frac{1}{${k * k}}e^{${k}x}\\right) + C \\implies \\frac{x}{${k}}e^{${k}x} - \\frac{1}{${k * k}}e^{${k}x} + C$.`,
                `$\\therefore\\; \\int x e^{${k}x}\\,dx = \\frac{x}{${k}}e^{${k}x} - \\frac{1}{${k * k}}e^{${k}x} + C\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Coeficientes indeterminados ($F(x) = (Ax + B)e^{kx}$)',
              whenToUse: 'Muy útil en ecuaciones diferenciales: propone la forma estructural de la primitiva y despeja $A, B$ derivando.',
              steps: [
                `Proponemos $F(x) = (Ax + B)e^{${k}x} \\implies F'(x) = \\big(${k}Ax + (A + ${k}B)\\big)e^{${k}x}$.`,
                `Igualamos $F'(x) = x e^{${k}x}$ $\\iff \\begin{cases} ${k}A = 1 \\\\ A + ${k}B = 0 \\end{cases} \\implies A = \\frac{1}{${k}}$ y $B = -\\frac{1}{${k * k}}$.`,
                `$\\therefore\\; F(x) = \\left(\\frac{x}{${k}} - \\frac{1}{${k * k}}\\right)e^{${k}x} + C\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ derivando $\\frac{e^{${k}x}}{${k * k}}(${k}x - 1)$ resulta $\\frac{${k}e^{${k}x}(${k}x - 1) + ${k}e^{${k}x}}{${k * k}} = x e^{${k}x} \\implies$ primitiva verificada ✓.`,
          finalAnswer: `$\\therefore$ $\\frac{x}{${k}}e^{${k}x} - \\frac{1}{${k * k}}e^{${k}x} + C$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'calc-area-entre-curvas',
      subjectId: 'calculo',
      topicId: 'calc-1',
      topicTitle: 'Área Entre Dos Curvas',
      level: 'intermedio',
      build(rng) {
        const a = rInt(rng, 2, 6);
        // y = (a+1)x - x^2 and y = x => intersect at x = 0 and x = a => Area = a^3 / 6
        const ans = fracLatex(a * a * a, 6);
        const topEq = `${a + 1}x - x^2`;
        const areaTop = fracLatex((a + 1) * a * a * 3 - 2 * a * a * a, 6);
        const areaLine = fracLatex(a * a, 2);
        return {
          title: 'Área exacta encerrada entre una parábola y una recta',
          needsPlane: true,
          primaryMethodName: 'Método 1: Integral definida de $f_{\\text{sup}}(x) - f_{\\text{inf}}(x)$',
          statement: `Calcula el área exacta de la región encerrada entre la parábola $y = ${topEq}$ y la recta $y = x$.`,
          givenData: [
            `Curvas: $f(x) = ${topEq}$ y $g(x) = x$`,
            `Fórmula: $A = \\int_{x_1}^{x_2} [f_{\\text{sup}}(x) - f_{\\text{inf}}(x)]\\,dx$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Igualamos ambas curvas para encontrar sus puntos de intersección',
              why: 'Los cortes horizontales fijan los límites inferior y superior de la integral.',
              math: `${topEq} = x \\iff ${a}x - x^2 = 0 \\iff x(${a} - x) = 0 \\implies x_1 = 0,\\; x_2 = ${a}`
            },
            {
              stepNum: 2,
              action: `Determinamos cuál curva está arriba evaluando en $x = 1 \\in (0, ${a})$`,
              why: `En $x = 1$: $f(1) = ${a} > g(1) = 1$, luego la parábola es la frontera superior.`,
              math: `f(x) - g(x) = (${topEq}) - x = ${a}x - x^2`
            },
            {
              stepNum: 3,
              action: `Integramos $(${a}x - x^2)$ término a término desde $0$ hasta $${a}$`,
              why: 'Aplicamos la regla de la potencia en ambos términos.',
              math: `A = \\int_{0}^{${a}} (${a}x - x^2)\\,dx = \\left[\\frac{${a}}{2}x^2 - \\frac{x^3}{3}\\right]_{0}^{${a}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos en $x = ${a}$ y restamos con denominador común $6$`,
              why: 'Convertimos ambas fracciones a sextos para obtener el resultado exacto.',
              math: `A = \\frac{${a * a * a}}{2} - \\frac{${a * a * a}}{3} = \\frac{${3 * a * a * a} - ${2 * a * a * a}}{6} = \\frac{${a * a * a}}{6} = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Teorema del segmento parabólico de Arquímedes',
              whenToUse: 'Atajo exacto para cualquier región delimitada por una parábola y una secante (sin necesidad de integrar).',
              steps: [
                `La diferencia vertical es $h(x) = -x^2 + ${a}x$ con raíces $x_1 = 0$, $x_2 = ${a}$ y coeficiente cuadrático $|A_{\\text{cuad}}| = 1$.`,
                `Por Arquímedes: $A = \\frac{|A_{\\text{cuad}}|}{6}(x_2 - x_1)^3 = \\frac{1}{6}(${a} - 0)^3 = \\frac{${a * a * a}}{6} \\implies A = ${ans}$ (también igual a $\\frac{2}{3}\\cdot ${a} \\cdot h_{\\max}$ con $h_{\\max} = \\frac{${a * a}}{4}$).`,
                `$\\therefore\\; A = ${ans}\\text{ u}^2\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Diferencia de áreas individuales (área bajo parábola menos triángulo)',
              whenToUse: 'Geométricamente muy claro cuando ambas curvas están sobre el eje $x$ en $[0, a]$.',
              steps: [
                `Área bajo la parábola: $A_1 = \\int_{0}^{${a}} (${topEq})\\,dx = \\left[\\frac{${a + 1}}{2}x^2 - \\frac{x^3}{3}\\right]_{0}^{${a}} = ${areaTop}$.`,
                `Área bajo la recta $y = x$ (triángulo de base $${a}$ y altura $${a}$): $A_2 = \\frac{${a}\\cdot ${a}}{2} = ${areaLine}$.`,
                `Restamos: $A = A_1 - A_2 = ${areaTop} - ${areaLine} \\implies A = ${ans}\\text{ u}^2$.`,
                `$\\therefore\\; A = ${ans}\\text{ u}^2\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ el teorema parabólico de Arquímedes entrega $\\frac{1}{6}(${a})^3 = ${ans} \\implies$ área verificada ✓.`,
          finalAnswer: `$\\therefore$ $A = ${ans}\\text{ u}^2$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'calc-integral-doble',
      subjectId: 'calculo',
      topicId: 'calc-5',
      topicTitle: 'Integrales Dobles Iteradas',
      level: 'avanzado',
      build(rng) {
        const a = rInt(rng, 1, 3);
        const b = rInt(rng, 2, 4);
        const p = rInt(rng, 2, 4);
        const q = rInt(rng, 2, 4);
        // int_0^a int_0^b (2p x + 2q y) dy dx = p b a^2 + q b^2 a
        const ans = p * b * a * a + q * b * b * a;
        return {
          title: 'Evaluación paso a paso de una integral doble sobre un rectángulo',
          needsPlane: false,
          primaryMethodName: 'Método 1: Teorema de Fubini en orden dy dx',
          statement: `Calcula el valor exacto de la integral doble iterada $$\\int_{0}^{${a}} \\int_{0}^{${b}} (${2 * p}x + ${2 * q}y)\\,dy\\,dx$$ aplicando el Teorema de Fubini.`,
          givenData: [
            `Región rectangular $R = [0, ${a}] \\times [0, ${b}]$`,
            `Orden de integración: primero respecto a $y$ (con $x$ constante) y luego respecto a $x$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Integramos la integral interna respecto a $y$ tratando a $x$ como constante`,
              why: `La integral de $${2 * p}x$ respecto a $y$ es $${2 * p}xy$, y la de $${2 * q}y$ es $${q}y^2$.`,
              math: `\\int_{0}^{${b}} (${2 * p}x + ${2 * q}y)\\,dy = \\left[${2 * p}xy + ${q}y^2\\right]_{y=0}^{y=${b}}`
            },
            {
              stepNum: 2,
              action: `Evaluamos los límites $y = ${b}$ y $y = 0$`,
              why: 'Al reemplazar $y$ desaparece esa variable y queda una función únicamente de $x$.',
              math: `\\left[${2 * p}xy + ${q}y^2\\right]_{0}^{${b}} = ${2 * p}x(${b}) + ${q}(${b})^2 \\implies ${2 * p * b}x + ${q * b * b}`
            },
            {
              stepNum: 3,
              action: `Integramos el resultado respecto a $x$ desde $0$ hasta $${a}$`,
              why: 'Ahora es una integral definida ordinaria de una sola variable.',
              math: `\\int_{0}^{${a}} (${2 * p * b}x + ${q * b * b})\\,dx = \\left[${p * b}x^2 + ${q * b * b}x\\right]_{0}^{${a}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos en $x = ${a}$ y sumamos ambos términos`,
              why: 'Calculamos cada producto antes de realizar la suma final.',
              math: `${p * b}(${a})^2 + ${q * b * b}(${a}) = ${p * b * a * a} + ${q * b * b * a} = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Inversión del orden de integración (Fubini en orden dx dy)',
              whenToUse: 'Confirma el resultado y demuestra que sobre un rectángulo el orden de integración es intercambiable.',
              steps: [
                `Invertimos el orden: $\\int_{0}^{${b}} \\left(\\int_{0}^{${a}} (${2 * p}x + ${2 * q}y)\\,dx\\right) dy$.`,
                `Integral interna en $x$: $\\left[${p}x^2 + ${2 * q}xy\\right]_{0}^{${a}} = ${p * a * a} + ${2 * q * a}y$.`,
                `Integral externa en $y$: $\\int_{0}^{${b}} (${p * a * a} + ${2 * q * a}y)\\,dy = \\left[${p * a * a}y + ${q * a}y^2\\right]_{0}^{${b}} = ${p * a * a * b} + ${q * a * b * b} \\implies ${ans}$.`,
                `$\\therefore$ El valor exacto es $${ans}$ $\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Linealidad y separación en productos de integrales 1D',
              whenToUse: 'Muy veloz cuando el integrando es suma de términos separables $f(x) + g(y)$ sobre un rectángulo.',
              steps: [
                `Separamos: $\\iint_R (${2 * p}x + ${2 * q}y)\\,dA = \\left(\\int_{0}^{${a}} ${2 * p}x\\,dx\\right)\\left(\\int_{0}^{${b}} 1\\,dy\\right) + \\left(\\int_{0}^{${a}} 1\\,dx\\right)\\left(\\int_{0}^{${b}} ${2 * q}y\\,dy\\right)$.`,
                `Evaluamos cada factor: $(${p * a * a})(${b}) + (${a})(${q * b * b}) = ${p * b * a * a} + ${q * b * b * a} \\implies ${ans}$.`,
                `$\\therefore$ El valor de la integral doble es $${ans}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ el valor medio del integrando lineal en el centro $(${fracLatex(a, 2)}, ${fracLatex(b, 2)})$ multiplicado por el área $ab = ${a * b}$ da $(${p * a + q * b})(${a * b}) = ${ans} \\implies$ resultado verificado ✓.`,
          finalAnswer: `$\\therefore$ $${ans}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'lin-cramer-2x2',
      subjectId: 'algebra-lineal',
      topicId: 'lin-3',
      topicTitle: 'Regla de Cramer y Determinantes',
      level: 'intermedio',
      build(rng) {
        const x = rInt(rng, -3, 4);
        const y = rInt(rng, -3, 4);
        const kits = [[3, 2, 1, 2], [4, 1, 2, 3], [5, 2, 3, 2], [2, 3, 1, 4]];
        const [a1, b1, a2, b2] = rPick(rng, kits);
        const c1 = a1 * x + b1 * y;
        const c2 = a2 * x + b2 * y;
        const D = a1 * b2 - b1 * a2;
        const Dx = c1 * b2 - b1 * c2;
        const Dy = a1 * c2 - c1 * a2;
        return {
          title: 'Resolución de sistema lineal $2\\times 2$ por Regla de Cramer',
          needsPlane: false,
          primaryMethodName: 'Método 1: Regla de Cramer (determinantes $\\Delta, \\Delta_x, \\Delta_y$)',
          statement: `Resuelve mediante la **Regla de Cramer** el sistema $$\\begin{cases} ${a1}x + ${b1}y = ${c1} \\\\ ${a2}x + ${b2}y = ${c2} \\end{cases}$$ calculando explícitamente $\\Delta$, $\\Delta_x$ y $\\Delta_y$.`,
          givenData: [
            `Matriz de coeficientes $A = \\begin{pmatrix} ${a1} & ${b1} \\\\ ${a2} & ${b2} \\end{pmatrix}$, vector $\\vec{b} = \\begin{pmatrix} ${c1} \\\\ ${c2} \\end{pmatrix}$`,
            `Regla de Cramer: $x = \\frac{\\Delta_x}{\\Delta}$, $y = \\frac{\\Delta_y}{\\Delta}$ si $\\Delta \\neq 0$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos el determinante principal $\\Delta = \\det(A)$',
              why: 'Verificamos que $\\Delta \\neq 0$ para garantizar solución única.',
              math: `\\Delta = \\begin{vmatrix} ${a1} & ${b1} \\\\ ${a2} & ${b2} \\end{vmatrix} = (${a1})(${b2}) - (${b1})(${a2}) = ${a1 * b2} - ${b1 * a2} = ${D} \\neq 0`
            },
            {
              stepNum: 2,
              action: 'Calculamos $\\Delta_x$ reemplazando la columna 1 por los términos independientes',
              why: 'Conservamos intacta la columna de $y$.',
              math: `\\Delta_x = \\begin{vmatrix} ${c1} & ${b1} \\\\ ${c2} & ${b2} \\end{vmatrix} = (${c1})(${b2}) - (${b1})(${c2}) = ${c1 * b2} - (${b1 * c2}) = ${Dx}`
            },
            {
              stepNum: 3,
              action: 'Calculamos $\\Delta_y$ reemplazando la columna 2 por los términos independientes',
              why: 'Conservamos intacta la columna de $x$.',
              math: `\\Delta_y = \\begin{vmatrix} ${a1} & ${c1} \\\\ ${a2} & ${c2} \\end{vmatrix} = (${a1})(${c2}) - (${c1})(${a2}) = ${a1 * c2} - (${c1 * a2}) = ${Dy}`
            },
            {
              stepNum: 4,
              action: `Dividimos $\\Delta_x$ y $\\Delta_y$ entre $\\Delta = ${D}$`,
              why: 'Obtenemos los valores exactos de $x$ e $y$.',
              math: `\\Delta \\neq 0 \\implies x = \\frac{${Dx}}{${D}} = ${x}, \\qquad y = \\frac{${Dy}}{${D}} = ${y}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Método matricial con matriz inversa ($X = A^{-1} b$)',
              whenToUse: 'Excelente cuando resolverás el mismo sistema $A\\vec{x} = \\vec{b}$ para múltiples vectores $\\vec{b}$.',
              steps: [
                `Con $\\det(A) = ${D} \\neq 0 \\implies$ existe $A^{-1} = \\frac{1}{${D}}\\begin{pmatrix} ${b2} & ${-b1} \\\\ ${-a2} & ${a1} \\end{pmatrix}$.`,
                `Multiplicamos $\\begin{pmatrix} x \\\\ y \\end{pmatrix} = A^{-1}\\vec{b} = \\frac{1}{${D}}\\begin{pmatrix} ${b2}(${c1}) - ${b1}(${c2}) \\\\ -${a2}(${c1}) + ${a1}(${c2}) \\end{pmatrix} = \\frac{1}{${D}}\\begin{pmatrix} ${Dx} \\\\ ${Dy} \\end{pmatrix} = \\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}$.`,
                `$\\therefore\\; x = ${x},\\; y = ${y}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Eliminación por reducción (suma y resta)',
              whenToUse: 'Directo y elemental sin notación matricial.',
              steps: [
                `Multiplicamos (1) por $${b2}$ y (2) por $${b1}$ y restamos para eliminar $y$: $(${a1 * b2} - ${a2 * b1})x = ${c1 * b2} - (${c2 * b1}) \\iff ${D}x = ${Dx} \\implies x = ${x}$.`,
                `Sustituimos $x = ${x}$ en (1): $${a1}(${x}) + ${b1}y = ${c1} \\iff ${b1}y = ${c1 - a1 * x} \\implies y = ${y}$.`,
                `$\\therefore\\; x = ${x},\\; y = ${y}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ sustituyendo $(${x}, ${y})$ en ambas ecuaciones resulta $${a1}(${x}) + ${b1}(${y}) = ${c1}$ y $${a2}(${x}) + ${b2}(${y}) = ${c2} \\implies$ solución verificada ✓.`,
          finalAnswer: `$\\therefore$ $x = ${x},\\; y = ${y}$ (con $\\Delta = ${D},\\; \\Delta_x = ${Dx},\\; \\Delta_y = ${Dy}$) $\\blacksquare$`
        };
      }
    },
    {
      id: 'prob-binomial',
      subjectId: 'probabilidad',
      topicId: 'prob-3',
      topicTitle: 'Distribución Binomial',
      level: 'avanzado',
      build(rng) {
        const n = rPick(rng, [4, 5, 6]);
        const k = rInt(rng, 2, n - 1);
        const fact = (m) => (m <= 1 ? 1 : m * fact(m - 1));
        const comb = fact(n) / (fact(k) * fact(n - k));
        const den = Math.pow(2, n);
        const ans = fracLatex(comb, den);
        const pascalRows = {
          4: '1, 4, 6, 4, 1',
          5: '1, 5, 10, 10, 5, 1',
          6: '1, 6, 15, 20, 15, 6, 1'
        };
        return {
          title: 'Cálculo exacto con la Distribución Binomial (moneda justa)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Fórmula de la Distribución Binomial',
          statement: `Se lanza una moneda justa $n = ${n}$ veces de manera independiente. Calcula la probabilidad exacta de obtener exactamente $k = ${k}$ caras usando la **Distribución Binomial**.`,
          givenData: [
            `Parámetros: $n = ${n}$ ensayos, $k = ${k}$ éxitos, $p = \\frac{1}{2}$, $1 - p = \\frac{1}{2}$`,
            `Fórmula: $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Calculamos el coeficiente binomial $\\binom{${n}}{${k}}$`,
              why: `Cuenta de cuántas maneras distintas pueden ocurrir $${k}$ caras en $${n}$ lanzamientos.`,
              math: `\\binom{${n}}{${k}} = \\frac{${n}!}{${k}!(${n - k})!} = \\frac{${fact(n)}}{${fact(k)} \\cdot ${fact(n - k)}} = ${comb}`
            },
            {
              stepNum: 2,
              action: 'Evaluamos las potencias $p^k$ y $(1 - p)^{n-k}$',
              why: `Cada secuencia específica de longitud $${n}$ tiene probabilidad $\\left(\\frac{1}{2}\\right)^{${n}}$.`,
              math: `\\left(\\frac{1}{2}\\right)^{${k}} \\left(\\frac{1}{2}\\right)^{${n - k}} = \\left(\\frac{1}{2}\\right)^{${n}} = \\frac{1}{${den}}`
            },
            {
              stepNum: 3,
              action: 'Multiplicamos el número de combinaciones por la probabilidad de cada secuencia',
              why: 'Todas las combinaciones son mutuamente excluyentes e equiprobables.',
              math: `P(X = ${k}) = ${comb} \\cdot \\frac{1}{${den}} = \\frac{${comb}}{${den}}`
            },
            {
              stepNum: 4,
              action: 'Simplificamos la fracción y expresamos su porcentaje aproximado',
              why: `Dividimos entre $\\text{MCD}(${comb}, ${den}) = ${gcd(comb, den)}$.`,
              math: `\\text{MCD}(${comb}, ${den}) = ${gcd(comb, den)} \\implies P(X = ${k}) = ${ans} \\approx ${((comb / den) * 100).toFixed(2)}\\%`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Triángulo de Pascal y Regla de Laplace (espacio equiprobable)',
              whenToUse: 'Súper rápido para monedas justas ($p = 1/2$) con $n$ pequeño sin calcular factoriales.',
              steps: [
                `En $${n}$ lanzamientos de moneda justa hay $2^{${n}} = ${den}$ secuencias igualmente probables.`,
                `Leemos la fila $n = ${n}$ del Triángulo de Pascal: $\\{${pascalRows[n]}\\}$; en la posición $k = ${k}$ (empezando en $0$) hay exactamente $${comb}$ secuencias favorables.`,
                `Por Laplace: $P(X = ${k}) = \\frac{${comb}}{${den}} \\implies ${ans} \\approx ${((comb / den) * 100).toFixed(2)}\\%$.`,
                `$\\therefore\\; P(X = ${k}) = ${ans}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Simetría de éxitos y fracasos ($k$ caras $\\iff n - k$ cruces)',
              whenToUse: 'Simplifica el coeficiente binomial cuando $k > n/2$ usando $\\binom{n}{k} = \\binom{n}{n - k}$.',
              steps: [
                `Como $p = 1 - p = \\frac{1}{2}$, obtener $k = ${k}$ caras equivale a obtener $n - k = ${n - k}$ cruces $\\iff P(X = ${k}) = P(X = ${n - k})$.`,
                `Calculamos $\\binom{${n}}{${n - k}} = ${comb} \\implies P(X = ${k}) = \\frac{${comb}}{2^{${n}}} = ${ans}$.`,
                `$\\therefore\\; P(X = ${k}) = ${ans}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $P(X=${k}) \\in (0, 1)$ y $\\sum_{j=0}^{${n}}\\binom{${n}}{j}\\frac{1}{${den}} = \\frac{${den}}{${den}} = 1 \\implies$ distribución verificada ✓.`,
          finalAnswer: `$\\therefore$ $P(X = ${k}) = ${ans}$ ($\\approx ${((comb / den) * 100).toFixed(2)}\\%$) $\\blacksquare$`
        };
      }
    },

    /* ================= PLANTILLAS PURAMENTE MATEMÁTICAS (DIRECTAS) ================= */
    {
      id: 'direct-derivada-polinomio',
      subjectId: 'derivadas',
      topicId: 'der-2',
      topicTitle: 'Derivación Directa',
      level: 'basico',
      style: 'directo',
      build(rng) {
        const a = rInt(rng, 2, 5);
        const b = rPick(rng, [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
        const c = rPick(rng, [-7, -5, -3, -2, 2, 3, 5, 7]);
        const d = rInt(rng, -9, 9);
        const x0 = rPick(rng, [-2, -1, 1, 2]);
        const fExpr = `${a}x^3${sTerm(b, 'x^2')}${sTerm(c, 'x')}${sTerm(d)}`;
        const fpExpr = `${3 * a}x^2${sTerm(2 * b, 'x')}${sTerm(c)}`;
        const val = 3 * a * x0 * x0 + 2 * b * x0 + c;
        const hornerInner = 3 * a * x0 + 2 * b;
        return {
          style: 'directo',
          title: 'Derivada directa $f\'(x)$ y evaluación $f\'(x_0)$',
          needsPlane: false,
          primaryMethodName: 'Método 1: Reglas directas de linealidad y potencia',
          statement: `$$f(x) = ${fExpr}$$ Calcula $f'(x)$ y $f'(${x0})$.`,
          givenData: [
            `Función polinomial: $f(x) = ${fExpr}$`,
            `Regla de la potencia: $\\frac{d}{dx}(k x^n) = k n x^{n-1}$ y $\\frac{d}{dx}(C) = 0$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Aplicamos linealidad de la derivada término a término',
              why: 'La derivada de una suma es la suma de las derivadas individuales.',
              math: `f'(x) = \\frac{d}{dx}(${a}x^3) ${b >= 0 ? '+' : '-'} \\frac{d}{dx}(${Math.abs(b)}x^2) ${c >= 0 ? '+' : '-'} \\frac{d}{dx}(${Math.abs(c)}x) + \\frac{d}{dx}(${d})`
            },
            {
              stepNum: 2,
              action: 'Derivamos cada potencia y anulamos la constante',
              why: 'Bajamos cada exponente multiplicando al coeficiente y restamos $1$ al exponente.',
              math: `f'(x) = ${3 * a}x^2${sTerm(2 * b, 'x')}${sTerm(c)}`
            },
            {
              stepNum: 3,
              action: `Sustituimos $x = ${x0}$ en $f'(x)$`,
              why: 'Evaluamos primero la potencia cuadrática y luego multiplicamos cada coeficiente.',
              math: `x = ${x0} \\implies f'(${x0}) = ${3 * a}(${x0})^2 ${sTerm(2 * b)}(${x0}) ${sTerm(c)} = ${3 * a * x0 * x0} + (${2 * b * x0}) + (${c})`
            },
            {
              stepNum: 4,
              action: 'Sumamos los tres enteros respetando signos',
              why: 'Obtenemos el valor numérico exacto de la derivada en el punto pedido.',
              math: `f'(${x0}) = ${val}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Esquema de Horner (evaluación anidada de $f\'(x_0)$)',
              whenToUse: 'Minimiza multiplicaciones y errores de signo al evaluar polinomios en enteros negativos.',
              steps: [
                `Reescribimos $f'(x) = ${fpExpr}$ en forma anidada de Horner: $f'(x) = (${3 * a}x ${sTerm(2 * b)})x ${sTerm(c)}$.`,
                `Evaluamos de adentro hacia afuera en $x = ${x0}$: $${3 * a}(${x0}) ${sTerm(2 * b)} = ${hornerInner} \\implies (${hornerInner})(${x0}) ${sTerm(c)} = ${hornerInner * x0} ${sTerm(c)} = ${val}$.`,
                `$\\therefore\\; f'(x) = ${fpExpr}$ y $f'(${x0}) = ${val}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Definición por cociente incremental ($h \\to 0$)',
              whenToUse: 'Fundamental para comprender y demostrar el origen de la regla de la potencia desde primeros principios.',
              steps: [
                `Expandimos $f(x+h) - f(x) = h\\big(${3 * a}x^2 ${sTerm(2 * b, 'x')} ${sTerm(c)} + (${3 * a}x ${sTerm(b)})h + ${a}h^2\\big)$.`,
                `Dividimos por $h \\neq 0$ y tomamos el límite $h \\to 0$: $f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h} = ${fpExpr} \\implies f'(${x0}) = ${val}$.`,
                `$\\therefore\\; f'(x) = ${fpExpr}$ y $f'(${x0}) = ${val}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ la segunda derivada $f''(x) = ${6 * a}x${sTerm(2 * b)}$ confirma el grado $2$ de $f'(x)$ y la evaluación da $${val} \\implies$ derivada verificada ✓.`,
          finalAnswer: `$\\therefore$ $f'(x) = ${fpExpr}$ y $f'(${x0}) = ${val}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'direct-limite-racionalizacion',
      subjectId: 'limites',
      topicId: 'lim-2',
      topicTitle: 'Límites Directos (Conjugado)',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        const k = rInt(rng, 2, 6);
        const a = k * k;
        const ans = fracLatex(1, 2 * k);
        return {
          style: 'directo',
          title: 'Límite $\\frac{0}{0}$ directo por racionalización',
          needsPlane: false,
          primaryMethodName: 'Método 1: Racionalización por el conjugado',
          statement: `$$\\lim_{x \\to ${a}} \\frac{\\sqrt{x} - ${k}}{x - ${a}} = \\text{?}$$`,
          givenData: [
            `Límite con radical en el numerador cuando $x \\to ${a}$`,
            `Conjugado del numerador: $\\sqrt{x} + ${k}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Evaluamos en $x = ${a}$ para comprobar la indeterminación $0/0$`,
              why: `Como $\\sqrt{${a}} = ${k}$, tanto numerador como denominador valen $0$.`,
              math: `\\frac{\\sqrt{${a}} - ${k}}{${a} - ${a}} = \\frac{0}{0} \\implies \\text{Indeterminación } \\frac{0}{0}`
            },
            {
              stepNum: 2,
              action: `Multiplicamos numerador y denominador por el conjugado $(\\sqrt{x} + ${k})$`,
              why: 'Usamos $(u - v)(u + v) = u^2 - v^2$ para eliminar la raíz del numerador.',
              math: `\\lim_{x \\to ${a}} \\frac{(\\sqrt{x} - ${k})(\\sqrt{x} + ${k})}{(x - ${a})(\\sqrt{x} + ${k})} = \\lim_{x \\to ${a}} \\frac{x - ${a}}{(x - ${a})(\\sqrt{x} + ${k})}`
            },
            {
              stepNum: 3,
              action: `Cancelamos el factor $(x - ${a})$ en numerador y denominador`,
              why: `Como $x \\to ${a}$ con $x \\neq ${a}$, la cancelación es válida y deja $1$ en el numerador.`,
              math: `x \\neq ${a} \\implies \\lim_{x \\to ${a}} \\frac{1}{\\sqrt{x} + ${k}}`
            },
            {
              stepNum: 4,
              action: `Sustituimos $x = ${a}$ directamente`,
              why: 'El denominador ya no es nulo.',
              math: `\\frac{1}{\\sqrt{${a}} + ${k}} = \\frac{1}{${k} + ${k}} = ${ans}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Factorización como diferencia de cuadrados en el denominador',
              whenToUse: 'Ahorra multiplicar arriba y abajo cuando reconoces que $x - a = (\\sqrt{x})^2 - k^2$.',
              steps: [
                `Factorizamos el denominador como diferencia de cuadrados: $x - ${a} = (\\sqrt{x} - ${k})(\\sqrt{x} + ${k})$.`,
                `Cancelamos $(\\sqrt{x} - ${k})$ para $x \\neq ${a}$: $\\lim_{x \\to ${a}} \\frac{\\sqrt{x} - ${k}}{(\\sqrt{x} - ${k})(\\sqrt{x} + ${k})} = \\lim_{x \\to ${a}} \\frac{1}{\\sqrt{x} + ${k}} \\implies ${ans}$.`,
                `$\\therefore\\; \\lim_{x \\to ${a}} \\frac{\\sqrt{x} - ${k}}{x - ${a}} = ${ans}\\;\\blacksquare$`
              ]
            },
            {
              methodName: "Método 3: Regla de L'Hôpital / Derivada de $\\sqrt{x}$",
              whenToUse: 'Instantáneo si ya dominas derivadas: el límite es literalmente la definición de $f\'(a)$ para $f(x) = \\sqrt{x}$.',
              steps: [
                `Al comprobar la forma $0/0 \\implies$ aplicamos L'Hôpital derivando arriba y abajo: $\\lim_{x \\to ${a}} \\frac{\\frac{1}{2\\sqrt{x}}}{1} = \\frac{1}{2\\sqrt{${a}}} = \\frac{1}{2(${k})} = ${ans}$.`,
                `Equivalentemente, $\\lim_{x\\to ${a}} \\frac{\\sqrt{x} - \\sqrt{${a}}}{x - ${a}} = \\left.\\frac{d}{dx}(\\sqrt{x})\\right|_{x=${a}} = ${ans}$.`,
                `$\\therefore$ El límite exacto es $${ans}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ coincide con la derivada $f'(${a}) = \\frac{1}{2\\sqrt{${a}}} = ${ans}$ de $f(x) = \\sqrt{x} \\implies$ límite verificado ✓.`,
          finalAnswer: `$\\therefore$ $${ans}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'direct-integral-definida',
      subjectId: 'integrales',
      topicId: 'int-3',
      topicTitle: 'Integral Definida Directa',
      level: 'basico',
      style: 'directo',
      build(rng) {
        const a = rInt(rng, 1, 3);
        const b = rInt(rng, 2, 4);
        const c = rInt(rng, 1, 5);
        const upper = rInt(rng, 2, 4);
        // int_0^upper (3a x^2 + 2b x + c) dx = a u^3 + b u^2 + c u
        const val = a * upper * upper * upper + b * upper * upper + c * upper;
        const integrand = `${3 * a}x^2 + ${2 * b}x + ${c}`;
        const anti = `${a === 1 ? '' : a}x^3 + ${b}x^2 + ${c}x`;
        const f0 = c;
        const fU = 3 * a * upper * upper + 2 * b * upper + c;
        const fourFMid = 3 * a * upper * upper + 4 * b * upper + 4 * c;
        const fMidTex = fracLatex(fourFMid, 4);
        return {
          style: 'directo',
          title: 'Integral definida polinomial directa',
          needsPlane: false,
          primaryMethodName: 'Método 1: Regla de la potencia y Regla de Barrow',
          statement: `$$\\int_{0}^{${upper}} (${integrand})\\,dx = \\text{?}$$`,
          givenData: [
            `Integrando polinomial: $f(x) = ${integrand}$ en $[0, ${upper}]$`,
            `Regla de Barrow: $\\int_a^b f(x)\\,dx = F(b) - F(a)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Aplicamos la regla de la potencia $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ a cada término',
              why: 'Cada coeficiente se divide exactamente entre el nuevo exponente.',
              math: `F(x) = \\frac{${3 * a}}{3}x^3 + \\frac{${2 * b}}{2}x^2 + ${c}x = ${anti}`
            },
            {
              stepNum: 2,
              action: `Evaluamos la antiderivada en el límite superior $x = ${upper}$`,
              why: 'Calculamos cada potencia antes de multiplicar.',
              math: `F(${upper}) = ${a === 1 ? '' : `${a}(`}${upper}^3${a === 1 ? '' : ')'} + ${b}(${upper}^2) + ${c}(${upper}) = ${a * upper * upper * upper} + ${b * upper * upper} + ${c * upper} = ${val}`
            },
            {
              stepNum: 3,
              action: 'Evaluamos en el límite inferior $x = 0$',
              why: 'Todos los términos tienen factor $x$, así que $F(0) = 0$.',
              math: `F(0) = ${a}(0)^3 + ${b}(0)^2 + ${c}(0) = 0`
            },
            {
              stepNum: 4,
              action: `Restamos $F(${upper}) - F(0)$`,
              why: 'Obtenemos el valor exacto de la integral definida.',
              math: `F(${upper}) - F(0) = ${val} - 0 \\implies \\int_{0}^{${upper}} (${integrand})\\,dx = ${val}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Separación por linealidad en tres integrales elementales',
              whenToUse: 'Ordenado cuando deseas calcular la contribución de cada potencia por separado (útil en física).',
              steps: [
                `Por linealidad: $\\int_{0}^{${upper}} (${integrand})\\,dx = ${3 * a}\\int_{0}^{${upper}} x^2\\,dx + ${2 * b}\\int_{0}^{${upper}} x\\,dx + ${c}\\int_{0}^{${upper}} 1\\,dx$.`,
                `Calculamos cada integral: $${3 * a}\\left(\\frac{${upper}^3}{3}\\right) + ${2 * b}\\left(\\frac{${upper}^2}{2}\\right) + ${c}(${upper}) = ${a * upper * upper * upper} + ${b * upper * upper} + ${c * upper} \\implies ${val}$.`,
                `$\\therefore\\; \\int_{0}^{${upper}} (${integrand})\\,dx = ${val}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Regla de Simpson $\\frac{1}{3}$ (exacta para grado $\\le 3$)',
              whenToUse: 'Integración numérica que resulta 100% exacta para cuadráticas y cúbicas sin hallar antiderivadas.',
              steps: [
                `Evaluamos $f$ en los extremos y el punto medio $m = ${fracLatex(upper, 2)}$: $f(0) = ${f0}$, $f\\left(${fracLatex(upper, 2)}\\right) = ${fMidTex}$ y $f(${upper}) = ${fU}$.`,
                `Por Simpson: $\\int_{0}^{${upper}} f(x)\\,dx = \\frac{${upper} - 0}{6}\\Big[f(0) + 4f\\left(${fracLatex(upper, 2)}\\right) + f(${upper})\\Big] = \\frac{${upper}}{6}(${f0} + ${fourFMid} + ${fU}) = \\frac{${upper}(${f0 + fourFMid + fU})}{6} \\implies ${val}$.`,
                `$\\therefore$ El valor exacto es $${val}$ $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ derivando $F(x) = ${anti}$ recuperamos $F'(x) = ${integrand} \\implies$ integral definida verificada ✓.`,
          finalAnswer: `$\\therefore$ $${val}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'direct-conica-vertice-foco',
      subjectId: 'geometria-analitica',
      topicId: 'ga-3',
      topicTitle: 'Parábola (Cálculo Directo)',
      level: 'basico',
      style: 'directo',
      build(rng) {
        const h = rInt(rng, -4, 4);
        const k = rInt(rng, -4, 4);
        const p = rPick(rng, [-4, -3, -2, -1, 1, 2, 3, 4]);
        const eq = `${shiftSq('x', h)} = ${4 * p}${shiftExpr('y', k)}`;
        const aQuad = fracLatex(1, 4 * p);
        return {
          style: 'directo',
          title: 'Parámetro $p$, foco $F$ y directriz directos desde forma ordinaria',
          needsPlane: true,
          primaryMethodName: 'Método 1: Lectura directa de la forma ordinaria',
          statement: `$$${eq}$$ Halla $V$, $p$, $F$ y la directriz.`,
          givenData: [
            `Ecuación ordinaria vertical: $${eq}$`,
            `Comparación directa con $(x - h)^2 = 4p(y - k)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Leemos las coordenadas del vértice $V(h, k)$ directamente',
              why: 'Cambiamos el signo de los números que acompañan a $x$ e $y$ dentro de los paréntesis.',
              math: `h = ${h}, \\qquad k = ${k} \\implies V = (${h}, ${k})`
            },
            {
              stepNum: 2,
              action: `Despejamos el parámetro focal $p$ de $4p = ${4 * p}$`,
              why: 'Dividimos ambos lados entre $4$.',
              math: `4p = ${4 * p} \\iff p = \\frac{${4 * p}}{4} = ${p}`
            },
            {
              stepNum: 3,
              action: 'Calculamos el foco $F(h, k + p)$',
              why: 'En una parábola vertical, el foco se desplaza $p$ unidades sobre el eje $y$.',
              math: `F = (${h}, ${k} + ${parenNum(p)}) = (${h}, ${k + p})`
            },
            {
              stepNum: 4,
              action: 'Escribimos la directriz $y = k - p$ y el lado recto $|4p|$',
              why: 'La directriz queda exactamente a distancia $|p|$ al lado opuesto del foco.',
              math: `y = ${k} - ${parenNum(p)} = ${k - p}, \\qquad LR = |${4 * p}| = ${Math.abs(4 * p)}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Traslación de ejes al origen ($X = x - h,\\; Y = y - k$)',
              whenToUse: 'Evita confusiones de signos trabajando primero en el origen $(0,0)$ y regresando al final.',
              steps: [
                `Definimos $X = ${shiftExpr('x', h)}$ y $Y = ${shiftExpr('y', k)} \\iff X^2 = ${4 * p}Y$ (vértice $V'(0, 0)$ y $p = ${p}$).`,
                `En el sistema trasladado: foco $F'(0, ${p})$ y directriz $Y = ${-p}$.`,
                `Regresamos sumando $(h, k) = (${h}, ${k})$: $V(${h}, ${k})$, $F(${h}, ${k + p})$ y directriz $y = ${k - p}$.`,
                `$\\therefore\\; V(${h}, ${k}),\\; p = ${p},\\; F(${h}, ${k + p}),\\; y = ${k - p}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Forma funcional vértice $y = a(x - h)^2 + k$',
              whenToUse: 'Conecta la geometría analítica con funciones cuadráticas de Álgebra y Cálculo usando $p = \\frac{1}{4a}$.',
              steps: [
                `Despejamos $y$: $y = ${aQuad}${shiftSq('x', h)} ${sTerm(k)}$ $\\implies$ coeficiente principal $a = ${aQuad}$ y vértice $V(${h}, ${k})$.`,
                `Usamos $p = \\frac{1}{4a} = \\frac{1}{4(${aQuad})} = ${p} \\implies F(${h}, ${k + p})$ y directriz $y = ${k - p}$.`,
                `$\\therefore\\; V(${h}, ${k}),\\; p = ${p},\\; F(${h}, ${k + p}),\\; y = ${k - p}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $V(${h}, ${k})$ es el punto medio exacto entre $F(${h}, ${k + p})$ y $(${h}, ${k - p})$ sobre la directriz $\\implies$ elementos verificados ✓.`,
          finalAnswer: `$\\therefore$ $V(${h}, ${k})$, $p = ${p}$, $F(${h}, ${k + p})$, directriz $y = ${k - p}$ $\\blacksquare$`
        };
      }
    },

    /* ================= NOTACIÓN Y EXPRESIONES MATEMÁTICAS ================= */
    {
      id: 'not-deduccion-formal',
      subjectId: 'notacion-matematica',
      topicId: 'not-1',
      topicTitle: 'Expresiones y Conectores Formales',
      level: 'basico',
      style: 'directo',
      build(rng) {
        const a = rInt(rng, 3, 8);
        const c = rPick(rng, [1, 2]);
        const xSol = rPick(rng, [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
        const b = rPick(rng, [-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        const diff = a - c; // >= 1
        const d = diff * xSol + b;
        const lhs = `${sTerm(a, 'x', true)}${sTerm(b)}`;
        const rhs = `${sTerm(c, 'x', true)}${sTerm(d)}`;
        const rhsVal = a * xSol + b;
        return {
          style: 'directo',
          title: 'Resolución formal con cadena de conectores ($\\iff, \\implies, \\because, \\therefore, \\blacksquare$)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Cadena formal de equivalencias lógicas ($\\iff$)',
          statement: `Resuelve la ecuación $${lhs} = ${rhs}$ escribiendo cada paso con **conectores lógicos formales** ($\\iff$, $\\implies$, $\\because$, $\\therefore$, $\\blacksquare$) sin encadenar signos «$=$» falsos.`,
          givenData: [
            `Ecuación lineal en $\\mathbb{R}$: $${lhs} = ${rhs}$`,
            `Regla de escritura formal: dos ecuaciones se conectan con $\\iff$ (equivalencia), nunca con «$=$» entre ecuaciones`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Restamos $${sTerm(c, 'x', true)}$ en ambos miembros conectando las ecuaciones con $\\iff$`,
              why: 'Sumar o restar la misma expresión en ambos lados conserva exactamente el conjunto solución (equivalencia bicondicional).',
              math: `${lhs} = ${rhs} \\iff (${a} - ${c})x ${sTerm(b)} = ${d} \\iff ${sTerm(diff, 'x', true)}${sTerm(b)} = ${d}`
            },
            {
              stepNum: 2,
              action: `Restamos $${b}$ en ambos lados para aislar el término con $x$`,
              why: `Usamos $\\iff$ en lugar de escribir «$= ${d - b}$» pegado a la ecuación anterior.`,
              math: `${sTerm(diff, 'x', true)}${sTerm(b)} = ${d} \\iff ${sTerm(diff, 'x', true)} = ${d} - ${parenNum(b)} \\iff ${sTerm(diff, 'x', true)} = ${d - b}`
            },
            {
              stepNum: 3,
              action: `Dividimos ambos miembros entre $${diff}$ justificando con $\\because\\; ${diff} \\neq 0$`,
              why: 'Solo es válido dividir una ecuación entre una constante distinta de cero.',
              math: `${sTerm(diff, 'x', true)} = ${d - b} \\iff x = \\frac{${d - b}}{${diff}} \\quad (\\because\\; ${diff} \\neq 0)`
            },
            {
              stepNum: 4,
              action: 'Concluimos formalmente con $\\therefore$ y cerramos con $\\blacksquare$',
              why: 'El símbolo $\\therefore$ anuncia el resultado final deducido y $\\blacksquare$ indica el fin de la resolución.',
              math: `\\therefore\\; x = ${xSol} \\;\\blacksquare`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Despeje inverso agrupando la incógnita a la derecha',
              whenToUse: 'Útil para practicar equivalencias con coeficientes negativos y confirmar que la elección de lado no altera la solución.',
              steps: [
                `Restamos $${a}x$ y $${d}$ en ambos miembros: $${lhs} = ${rhs} \\iff ${b} - ${parenNum(d)} = (${c} - ${a})x \\iff ${b - d} = ${-diff}x$.`,
                `Dividimos entre $-${diff}$ ($\\because -${diff} \\neq 0$): $x = \\frac{${b - d}}{${-diff}} = ${xSol}$.`,
                `$\\therefore\\; x = ${xSol}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Demostración por sustitución directa (MI = MD)',
              whenToUse: 'Confirma con rigor formal que el valor hallado satisface la ecuación original evaluando cada miembro por separado.',
              steps: [
                `Evaluamos el miembro izquierdo (MI) en $x = ${xSol}$: $\\text{MI} = ${a}(${xSol}) ${sTerm(b)} = ${a * xSol} ${sTerm(b)} = ${rhsVal}$.`,
                `Evaluamos el miembro derecho (MD) en $x = ${xSol}$: $\\text{MD} = ${c}(${xSol}) ${sTerm(d)} = ${c * xSol} ${sTerm(d)} = ${rhsVal}$.`,
                `$\\because\\; \\text{MI} = ${rhsVal} = \\text{MD} \\implies x = ${xSol}$ es la única solución real. $\\therefore\\; x = ${xSol}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ sustituyendo $x = ${xSol}$ resulta $\\text{MI} = ${rhsVal}$ y $\\text{MD} = ${rhsVal} \\implies$ igualdad verificada sin encadenamientos falsos ✓.`,
          finalAnswer: `$\\therefore$ $x = ${xSol}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'not-equivalencia-conectores',
      subjectId: 'notacion-matematica',
      topicId: 'not-1',
      topicTitle: 'Expresiones y Conectores Formales',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        const r1 = rInt(rng, -5, 2);
        const gap = rInt(rng, 2, 6);
        const r2 = r1 + gap;
        const k = rPick(rng, [1, 2, 3]);
        const strict = rng() < 0.5;
        const op = strict ? '>' : '\\le';
        const B = -(r1 + r2);
        const C = r1 * r2;
        const polyK = `${sTerm(k, 'x^2', true)}${sTerm(k * B, 'x')}${sTerm(k * C)}`;
        const poly1 = `x^2${sTerm(B, 'x')}${sTerm(C)}`;
        const solSet = strict ? `(-\\infty, ${r1}) \\cup (${r2}, \\infty)` : `[${r1}, ${r2}]`;
        const logicCond = strict
          ? `(x < ${r1}) \\;\\lor\\; (x > ${r2})`
          : `(x \\ge ${r1}) \\;\\land\\; (x \\le ${r2})`;
        const midTex = fracLatex(r1 + r2, 2);
        const radTex = fracLatex(gap, 2);
        const radSqTex = fracLatex(gap * gap, 4);
        const midExpr = (r1 + r2) === 0 ? 'x' : ((r1 + r2) > 0 ? `x - ${midTex}` : `x + ${fracLatex(-(r1 + r2), 2)}`);
        return {
          style: 'directo',
          title: 'Cadena de equivalencias en inecuaciones ($\\iff, \\forall, \\in$)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Cadena de equivalencias lógicas ($\\iff, \\forall, \\in$)',
          statement: `Resuelve la inecuación $${polyK} ${op} 0$ mediante una **cadena formal de equivalencias** empleando $\\iff$, $\\because$, $\\forall$, $\\in$, $\\therefore$ y $\\blacksquare$.`,
          givenData: [
            `Inecuación dada: $${polyK} ${op} 0$ con $x \\in \\mathbb{R}$`,
            `Propiedad de orden: dividir por $k = ${k} > 0$ preserva el sentido de la desigualdad`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: k === 1
                ? 'Partimos de la forma mónica ($a = 1 > 0$) y preparamos la factorización'
                : `Dividimos toda la inecuación entre $k = ${k}$ justificando con $\\because\\; ${k} > 0$`,
              why: 'Multiplicar o dividir por un real positivo mantiene una equivalencia lógica exacta ($\\iff$).',
              math: k === 1
                ? `${poly1} ${op} 0 \\quad (\\because\\; a = 1 > 0)`
                : `${polyK} ${op} 0 \\iff ${poly1} ${op} 0 \\quad (\\because\\; ${k} > 0)`
            },
            {
              stepNum: 2,
              action: 'Factorizamos el polinomio cuadrático en dos factores lineales',
              why: `Como $(${-r1}) + (${-r2}) = ${B}$ y $(${-r1})(${-r2}) = ${C}$, ambos factores revelan los puntos críticos $x = ${r1}$ y $x = ${r2}$.`,
              math: `${poly1} ${op} 0 \\iff (x ${sTerm(-r1)})(x ${sTerm(-r2)}) ${op} 0`
            },
            {
              stepNum: 3,
              action: 'Traducimos el signo del producto a una condición lógica con $\\land$ o $\\lor$',
              why: strict
                ? 'Un producto es estrictamente positivo si ambos factores tienen el mismo signo ($\\lor$).'
                : 'Un producto es menor o igual a cero cuando un factor es $\\ge 0$ y el otro $\\le 0$ ($\\land$).',
              math: `(x ${sTerm(-r1)})(x ${sTerm(-r2)}) ${op} 0 \\iff ${logicCond}`
            },
            {
              stepNum: 4,
              action: 'Expresamos el conjunto solución con cuantificadores $\\forall, \\in$ y cerramos con $\\therefore, \\blacksquare$',
              why: 'Reunimos la respuesta en notación estándar de intervalos sobre $\\mathbb{R}$.',
              math: `\\therefore\\; \\forall x \\in \\mathbb{R}:\\; ${polyK} ${op} 0 \\iff x \\in ${solSet} \\;\\blacksquare`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Tabla de signos en intervalos de prueba',
              whenToUse: 'Ideal para verificar rápidamente los signos cuando hay 2 o más factores lineales.',
              steps: [
                `Con raíces $r_1 = ${r1} < r_2 = ${r2}$, particionamos $\\mathbb{R}$ en $(-\\infty, ${r1})$, $(${r1}, ${r2})$ y $(${r2}, \\infty)$.`,
                `Signos de $(x ${sTerm(-r1)})(x ${sTerm(-r2)})$: en $(-\\infty, ${r1}) \\implies (+)$; en $(${r1}, ${r2}) \\implies (-)$; en $(${r2}, \\infty) \\implies (+)$.`,
                `Seleccionando la región $${op} 0$: $\\therefore\\; x \\in ${solSet}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Completar el cuadrado y equivalencia con valor absoluto',
              whenToUse: 'Demuestra la solución usando distancia en la recta real $|x - m|$ respecto al punto medio $m$.',
              steps: [
                `Completamos el cuadrado en $${poly1} ${op} 0$: $\\left(${midExpr}\\right)^2 ${op} ${radSqTex}$.`,
                `Extraemos raíz cuadrada: $\\left|${midExpr}\\right| ${op} ${radTex} \\iff ${logicCond} \\iff x \\in ${solSet}$.`,
                `$\\therefore\\; x \\in ${solSet}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ probando $x = ${r1 + 1} \\in (${r1}, ${r2})$ se obtiene $${k}(1)(${r1 + 1 - r2}) = ${k * (r1 + 1 - r2)} < 0$, lo cual ${strict ? 'queda fuera de $S$' : 'pertenece a $S$'} $\\implies$ equivalencia verificada ✓.`,
          finalAnswer: `$\\therefore$ $x \\in ${solSet}$ $\\blacksquare$`
        };
      }
    },

    /* ================= 10 NUEVAS PLANTILLAS (EXPANSIÓN 47 -> 57) ================= */
    {
      id: 'alg-complejos-operaciones',
      subjectId: 'algebra',
      topicId: 'alg-5',
      topicTitle: 'Números Complejos',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        const nz = [-4, -3, -2, -1, 1, 2, 3, 4];
        const fmtC = (re, im) => {
          if (re === 0 && im === 0) return '0';
          if (re === 0) return sTerm(im, 'i', true);
          if (im === 0) return `${re}`;
          return `${re}${sTerm(im, 'i')}`;
        };
        let c = 2, d = 1, p = 3, q = -2, a = 8, b = -1;
        for (let tries = 0; tries < 25; tries++) {
          const cc = rPick(rng, nz);
          const dd = rPick(rng, nz);
          const pp = rPick(rng, nz);
          const qq = rPick(rng, nz);
          const aa = pp * cc - qq * dd;
          const bb = pp * dd + qq * cc;
          if (aa !== 0 && bb !== 0) {
            c = cc; d = dd; p = pp; q = qq; a = aa; b = bb;
            break;
          }
        }
        const M = c * c + d * d;
        const numRe = a * c + b * d;
        const numIm = b * c - a * d;
        const z1Tex = fmtC(a, b);
        const z2Tex = fmtC(c, d);
        const z2Conj = fmtC(c, -d);
        const ansTex = fmtC(p, q);
        const norm1Sq = a * a + b * b;
        const normAnsSq = p * p + q * q;
        return {
          style: 'directo',
          title: 'División de números complejos en forma binómica (a + bi)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Multiplicación por el conjugado del denominador',
          statement: `Realiza la división de números complejos y expresa el resultado exacto en forma binómica $a + bi$: $$z = \\frac{${z1Tex}}{${z2Tex}}$$`,
          givenData: [
            `Numerador: $z_1 = ${z1Tex}$; denominador: $z_2 = ${z2Tex}$`,
            `Conjugado del denominador: $\\overline{z_2} = ${z2Conj}$`,
            `Propiedad fundamental: $i^2 = -1$ y $z_2 \\cdot \\overline{z_2} = c^2 + d^2 = |z_2|^2$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Multiplicamos numerador y denominador por el conjugado $\\overline{z_2} = ${z2Conj}$`,
              why: 'Multiplicar por $\\frac{\\overline{z_2}}{\\overline{z_2}} = 1$ no altera el cociente y vuelve real positivo al denominador.',
              math: `z = \\frac{${z1Tex}}{${z2Tex}} \\cdot \\frac{${z2Conj}}{${z2Conj}} = \\frac{(${z1Tex})(${z2Conj})}{(${z2Tex})(${z2Conj})}`
            },
            {
              stepNum: 2,
              action: 'Calculamos el denominador real usando la diferencia de cuadrados con $i^2 = -1$',
              why: 'Como $(c + di)(c - di) = c^2 - d^2 i^2 = c^2 + d^2$, desaparece la parte imaginaria del denominador.',
              math: `(${z2Tex})(${z2Conj}) = (${c})^2 + (${d})^2 = ${c * c} + ${d * d} = ${M}`
            },
            {
              stepNum: 3,
              action: 'Expandimos el producto en el numerador y agrupamos parte real e imaginaria',
              why: 'Aplicamos propiedad distributiva y sustituimos $i^2 = -1$ en el último término.',
              math: `(${z1Tex})(${z2Conj}) = (${a})(${c}) + (${a})(${-d})i + (${b})(${c})i + (${b})(${-d})i^2 = (${a * c} ${b * d >= 0 ? `+ ${b * d}` : `- ${Math.abs(b * d)}`}) + (${b * c} ${-a * d >= 0 ? `+ ${-a * d}` : `- ${Math.abs(a * d)}`})i = ${fmtC(numRe, numIm)}`
            },
            {
              stepNum: 4,
              action: `Dividimos la parte real y la parte imaginaria entre $${M}$ para obtener la forma binómica`,
              why: 'Separamos $\\frac{U + Vi}{M} = \\frac{U}{M} + \\frac{V}{M}i$ y simplificamos cada cociente.',
              math: `z = \\frac{${numRe}}{${M}} ${numIm >= 0 ? `+ \\frac{${numIm}}{${M}}i` : `- \\frac{${Math.abs(numIm)}}{${M}}i`} \\implies z = ${ansTex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Sistema lineal $2\\times 2$ igualando partes real e imaginaria',
              whenToUse: 'Útil para comprender la división compleja como la operación inversa de la multiplicación sin memorizar fórmulas.',
              steps: [
                `Buscamos $z = x + yi$ tal que $(x + yi)(${z2Tex}) = ${z1Tex} \\iff (${sTerm(c, 'x', true)}${sTerm(-d, 'y')}) + (${sTerm(d, 'x', true)}${sTerm(c, 'y')})i = ${z1Tex}$.`,
                `Igualando partes real e imaginaria obtenemos $\\begin{cases} ${sTerm(c, 'x', true)}${sTerm(-d, 'y')} = ${a} \\\\ ${sTerm(d, 'x', true)}${sTerm(c, 'y')} = ${b} \\end{cases}$ con determinante $\\Delta = (${c})^2 + (${d})^2 = ${M}$.`,
                `Por Cramer: $x = \\frac{(${a})(${c}) - (${b})(${-d})}{${M}} = \\frac{${numRe}}{${M}} = ${p}$ y $y = \\frac{(${c})(${b}) - (${d})(${a})}{${M}} = \\frac{${numIm}}{${M}} = ${q}$.`,
                `$\\therefore\\; z = ${ansTex}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Verificación polar por módulos y producto inverso',
              whenToUse: 'Permite validar rápidamente que el módulo del cociente coincide con $|z_1| / |z_2|$.',
              steps: [
                `En forma polar se cumple $|z|^2 = \\frac{|z_1|^2}{|z_2|^2} = \\frac{(${a})^2 + (${b})^2}{(${c})^2 + (${d})^2} = \\frac{${norm1Sq}}{${M}} = ${normAnsSq}$.`,
                `Calculando el módulo cuadrado del candidato $${ansTex}$: $|${ansTex}|^2 = (${p})^2 + (${q})^2 = ${normAnsSq}$, y $(${z2Tex})(${ansTex}) = ${z1Tex}$.`,
                `$\\therefore\\; \\frac{${z1Tex}}{${z2Tex}} = ${ansTex}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ al multiplicar $(${z2Tex})(${ansTex}) = (${c * p} ${-d * q >= 0 ? `+ ${-d * q}` : `- ${Math.abs(d * q)}`}) + (${c * q} ${d * p >= 0 ? `+ ${d * p}` : `- ${Math.abs(d * p)}`})i = ${z1Tex} \\implies$ división compleja verificada ✓.`,
          finalAnswer: `$\\therefore$ $z = ${ansTex}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'func-log-exponencial',
      subjectId: 'funciones',
      topicId: 'func-2',
      topicTitle: 'Ecuaciones Logarítmicas y Exponenciales',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        const specs = [
          [2, 3, 4, 2], [2, 3, 8, 1], [2, 4, 8, 2], [2, 4, 16, 1],
          [2, 5, 8, 4], [2, 5, 16, 2], [3, 2, 9, 1], [3, 3, 9, 3],
          [10, 1, 5, 2], [10, 1, 10, 1], [10, 2, 20, 5], [10, 2, 25, 4]
        ];
        const [b, m, u, v] = rPick(rng, specs);
        const bm = u * v;
        const r1 = rInt(rng, Math.max(u - 3, 2), u + 5);
        const h = r1 - u;
        const k = r1 - v; // u > v => h < k < r1
        const r2 = r1 - u - v; // r2 - k = -u < 0, r2 - h = -v < 0
        const B = -(h + k);
        const C = h * k - bm;
        const logSym = b === 10 ? '\\log' : `\\log_{${b}}`;
        const arg1 = h === 0 ? 'x' : (h > 0 ? `x - ${h}` : `x + ${-h}`);
        const arg2 = k === 0 ? 'x' : (k > 0 ? `x - ${k}` : `x + ${-k}`);
        const fac1 = r1 === 0 ? 'x' : (r1 > 0 ? `(x - ${r1})` : `(x + ${-r1})`);
        const fac2 = r2 === 0 ? 'x' : (r2 > 0 ? `(x - ${r2})` : `(x + ${-r2})`);
        const quadStr = `x^2${sTerm(B, 'x')}${sTerm(C)}`;
        const diffUV = u - v;
        return {
          style: 'directo',
          title: 'Ecuación logarítmica con restricción de dominio y descarte de raíz extraña',
          needsPlane: false,
          primaryMethodName: 'Método 1: Restricción de dominio, propiedad del producto y verificación',
          statement: `Resuelve la ecuación logarítmica indicando explícitamente su **dominio** y verificando si existen soluciones extrañas: $$${logSym}(${arg1}) + ${logSym}(${arg2}) = ${m}$$`,
          givenData: [
            `Ecuación: $${logSym}(${arg1}) + ${logSym}(${arg2}) = ${m}$ (base $b = ${b}$)`,
            `Condición de existencia del logaritmo: cada argumento debe ser estrictamente positivo`,
            `Propiedades: $${logSym}(A) + ${logSym}(B) = ${logSym}(AB)$ y $${logSym}(N) = m \\iff N = ${b}^m$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Determinamos el dominio de definición imponiendo argumentos estrictamente positivos',
              why: 'El logaritmo real no está definido en cero ni en números negativos; toda candidata deberá cumplir esta restricción.',
              math: `(${arg1} > 0) \\land (${arg2} > 0) \\iff (x > ${h}) \\land (x > ${k}) \\iff x > ${k}`
            },
            {
              stepNum: 2,
              action: 'Combinamos la suma de logaritmos en un producto y pasamos a forma exponencial',
              why: `Bajo $x > ${k}$, la suma de logaritmos de igual base equivale al logaritmo del producto, que luego invertimos con la exponencial de base $${b}$.`,
              math: `${logSym}\\big((${arg1})(${arg2})\\big) = ${m} \\iff (${arg1})(${arg2}) = ${b}^{${m}} = ${bm}`
            },
            {
              stepNum: 3,
              action: 'Expandimos la ecuación cuadrática, igualamos a cero y factorizamos',
              why: 'Llevar a forma estándar $x^2 + Bx + C = 0$ permite hallar todas las raíces candidatas.',
              math: `${quadStr} = 0 \\iff ${fac1}${fac2} = 0 \\iff x_1 = ${r1} \\;\\lor\\; x_2 = ${r2}`
            },
            {
              stepNum: 4,
              action: `Filtramos las candidatas contra la restricción del dominio $x > ${k}$`,
              why: 'Al combinar logaritmos pueden aparecer raíces extrañas que hacen negativos ambos argumentos originales.',
              math: `x_2 = ${r2} \\not> ${k} \\;(\\because ${r2} - ${parenNum(k)} = ${-u} < 0 \\text{, descartada}); \\qquad x_1 = ${r1} > ${k} \\;(\\text{válida})`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Reescritura exponencial $b^{\\text{LHS}} = b^{\\text{RHS}}$ y $t = x - k > 0$',
              whenToUse: 'Evita arrastrar signos negativos y mantiene la condición de positividad $t > 0$ explícita desde el inicio.',
              steps: [
                `Definimos $t = ${arg2} > 0 \\implies ${arg1} = t + ${diffUV} > 0$.`,
                `Elevamos la base $${b}$ a ambos miembros: $${b}^{${logSym}(t+${diffUV}) + ${logSym}(t)} = ${b}^{${m}} \\iff (t + ${diffUV})t = ${bm} \\iff t^2 + ${diffUV}t - ${bm} = 0$.`,
                `Factorizamos $(t - ${v})(t + ${u}) = 0 \\implies t = ${v}$ ($\\because t > 0$, se descarta $t = -${u}$) $\\implies x = ${k} + ${v} = ${r1}$.`,
                `$\\therefore\\; x = ${r1}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ para $x = ${r1} > ${k}$: $${logSym}(${u}) + ${logSym}(${v}) = ${logSym}(${u} \\cdot ${v}) = ${logSym}(${bm}) = ${logSym}(${b}^{${m}}) = ${m} \\implies$ solución única verificada ✓.`,
          finalAnswer: `$\\therefore$ $x = ${r1}$ (dominio $x > ${k}$; $x = ${r2}$ es raíz extraña) $\\blacksquare$`
        };
      }
    },
    {
      id: 'trig-ecuacion-identidad',
      subjectId: 'trigonometria',
      topicId: 'trig-3',
      topicTitle: 'Ecuaciones Trigonométricas',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        const cases = [
          {
            fn: '\\operatorname{sen}', fnName: 'seno', valTex: '\\frac{1}{2}', absValTex: '\\frac{1}{2}',
            rad: 1, sign: 1, refTex: '\\frac{\\pi}{6}', refDeg: 30,
            quads: 'I y II', qFormula: 'x_1 = \\alpha,\\; x_2 = \\pi - \\alpha',
            x1Tex: '\\frac{\\pi}{6}', x2Tex: '\\frac{5\\pi}{6}', x1Deg: 30, x2Deg: 150,
            coordHint: 'y = \\frac{1}{2}', pt1: '\\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)', pt2: '\\left(-\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)'
          },
          {
            fn: '\\operatorname{sen}', fnName: 'seno', valTex: '-\\frac{1}{2}', absValTex: '\\frac{1}{2}',
            rad: 1, sign: -1, refTex: '\\frac{\\pi}{6}', refDeg: 30,
            quads: 'III y IV', qFormula: 'x_1 = \\pi + \\alpha,\\; x_2 = 2\\pi - \\alpha',
            x1Tex: '\\frac{7\\pi}{6}', x2Tex: '\\frac{11\\pi}{6}', x1Deg: 210, x2Deg: 330,
            coordHint: 'y = -\\frac{1}{2}', pt1: '\\left(-\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)', pt2: '\\left(\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)'
          },
          {
            fn: '\\operatorname{sen}', fnName: 'seno', valTex: '\\frac{\\sqrt{2}}{2}', absValTex: '\\frac{\\sqrt{2}}{2}',
            rad: 2, sign: 1, refTex: '\\frac{\\pi}{4}', refDeg: 45,
            quads: 'I y II', qFormula: 'x_1 = \\alpha,\\; x_2 = \\pi - \\alpha',
            x1Tex: '\\frac{\\pi}{4}', x2Tex: '\\frac{3\\pi}{4}', x1Deg: 45, x2Deg: 135,
            coordHint: 'y = \\frac{\\sqrt{2}}{2}', pt1: '\\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)', pt2: '\\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)'
          },
          {
            fn: '\\operatorname{sen}', fnName: 'seno', valTex: '-\\frac{\\sqrt{2}}{2}', absValTex: '\\frac{\\sqrt{2}}{2}',
            rad: 2, sign: -1, refTex: '\\frac{\\pi}{4}', refDeg: 45,
            quads: 'III y IV', qFormula: 'x_1 = \\pi + \\alpha,\\; x_2 = 2\\pi - \\alpha',
            x1Tex: '\\frac{5\\pi}{4}', x2Tex: '\\frac{7\\pi}{4}', x1Deg: 225, x2Deg: 315,
            coordHint: 'y = -\\frac{\\sqrt{2}}{2}', pt1: '\\left(-\\frac{\\sqrt{2}}{2}, -\\frac{\\sqrt{2}}{2}\\right)', pt2: '\\left(\\frac{\\sqrt{2}}{2}, -\\frac{\\sqrt{2}}{2}\\right)'
          },
          {
            fn: '\\operatorname{sen}', fnName: 'seno', valTex: '\\frac{\\sqrt{3}}{2}', absValTex: '\\frac{\\sqrt{3}}{2}',
            rad: 3, sign: 1, refTex: '\\frac{\\pi}{3}', refDeg: 60,
            quads: 'I y II', qFormula: 'x_1 = \\alpha,\\; x_2 = \\pi - \\alpha',
            x1Tex: '\\frac{\\pi}{3}', x2Tex: '\\frac{2\\pi}{3}', x1Deg: 60, x2Deg: 120,
            coordHint: 'y = \\frac{\\sqrt{3}}{2}', pt1: '\\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)', pt2: '\\left(-\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)'
          },
          {
            fn: '\\operatorname{sen}', fnName: 'seno', valTex: '-\\frac{\\sqrt{3}}{2}', absValTex: '\\frac{\\sqrt{3}}{2}',
            rad: 3, sign: -1, refTex: '\\frac{\\pi}{3}', refDeg: 60,
            quads: 'III y IV', qFormula: 'x_1 = \\pi + \\alpha,\\; x_2 = 2\\pi - \\alpha',
            x1Tex: '\\frac{4\\pi}{3}', x2Tex: '\\frac{5\\pi}{3}', x1Deg: 240, x2Deg: 300,
            coordHint: 'y = -\\frac{\\sqrt{3}}{2}', pt1: '\\left(-\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}\\right)', pt2: '\\left(\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}\\right)'
          },
          {
            fn: '\\cos', fnName: 'coseno', valTex: '\\frac{1}{2}', absValTex: '\\frac{1}{2}',
            rad: 1, sign: 1, refTex: '\\frac{\\pi}{3}', refDeg: 60,
            quads: 'I y IV', qFormula: 'x_1 = \\alpha,\\; x_2 = 2\\pi - \\alpha',
            x1Tex: '\\frac{\\pi}{3}', x2Tex: '\\frac{5\\pi}{3}', x1Deg: 60, x2Deg: 300,
            coordHint: 'x = \\frac{1}{2}', pt1: '\\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)', pt2: '\\left(\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}\\right)'
          },
          {
            fn: '\\cos', fnName: 'coseno', valTex: '-\\frac{1}{2}', absValTex: '\\frac{1}{2}',
            rad: 1, sign: -1, refTex: '\\frac{\\pi}{3}', refDeg: 60,
            quads: 'II y III', qFormula: 'x_1 = \\pi - \\alpha,\\; x_2 = \\pi + \\alpha',
            x1Tex: '\\frac{2\\pi}{3}', x2Tex: '\\frac{4\\pi}{3}', x1Deg: 120, x2Deg: 240,
            coordHint: 'x = -\\frac{1}{2}', pt1: '\\left(-\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)', pt2: '\\left(-\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}\\right)'
          },
          {
            fn: '\\cos', fnName: 'coseno', valTex: '\\frac{\\sqrt{2}}{2}', absValTex: '\\frac{\\sqrt{2}}{2}',
            rad: 2, sign: 1, refTex: '\\frac{\\pi}{4}', refDeg: 45,
            quads: 'I y IV', qFormula: 'x_1 = \\alpha,\\; x_2 = 2\\pi - \\alpha',
            x1Tex: '\\frac{\\pi}{4}', x2Tex: '\\frac{7\\pi}{4}', x1Deg: 45, x2Deg: 315,
            coordHint: 'x = \\frac{\\sqrt{2}}{2}', pt1: '\\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)', pt2: '\\left(\\frac{\\sqrt{2}}{2}, -\\frac{\\sqrt{2}}{2}\\right)'
          },
          {
            fn: '\\cos', fnName: 'coseno', valTex: '-\\frac{\\sqrt{2}}{2}', absValTex: '\\frac{\\sqrt{2}}{2}',
            rad: 2, sign: -1, refTex: '\\frac{\\pi}{4}', refDeg: 45,
            quads: 'II y III', qFormula: 'x_1 = \\pi - \\alpha,\\; x_2 = \\pi + \\alpha',
            x1Tex: '\\frac{3\\pi}{4}', x2Tex: '\\frac{5\\pi}{4}', x1Deg: 135, x2Deg: 225,
            coordHint: 'x = -\\frac{\\sqrt{2}}{2}', pt1: '\\left(-\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)', pt2: '\\left(-\\frac{\\sqrt{2}}{2}, -\\frac{\\sqrt{2}}{2}\\right)'
          },
          {
            fn: '\\cos', fnName: 'coseno', valTex: '\\frac{\\sqrt{3}}{2}', absValTex: '\\frac{\\sqrt{3}}{2}',
            rad: 3, sign: 1, refTex: '\\frac{\\pi}{6}', refDeg: 30,
            quads: 'I y IV', qFormula: 'x_1 = \\alpha,\\; x_2 = 2\\pi - \\alpha',
            x1Tex: '\\frac{\\pi}{6}', x2Tex: '\\frac{11\\pi}{6}', x1Deg: 30, x2Deg: 330,
            coordHint: 'x = \\frac{\\sqrt{3}}{2}', pt1: '\\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)', pt2: '\\left(\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)'
          },
          {
            fn: '\\cos', fnName: 'coseno', valTex: '-\\frac{\\sqrt{3}}{2}', absValTex: '\\frac{\\sqrt{3}}{2}',
            rad: 3, sign: -1, refTex: '\\frac{\\pi}{6}', refDeg: 30,
            quads: 'II y III', qFormula: 'x_1 = \\pi - \\alpha,\\; x_2 = \\pi + \\alpha',
            x1Tex: '\\frac{5\\pi}{6}', x2Tex: '\\frac{7\\pi}{6}', x1Deg: 150, x2Deg: 210,
            coordHint: 'x = -\\frac{\\sqrt{3}}{2}', pt1: '\\left(-\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)', pt2: '\\left(-\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)'
          }
        ];
        const cfg = rPick(rng, cases);
        const k = rInt(rng, 1, 4);
        const coef = 2 * k;
        let eqTex = '';
        let rhsIso = '';
        if (cfg.rad === 1) {
          const d = rPick(rng, [-5, -3, -2, -1, 1, 2, 3, 5]);
          const rhs = d + cfg.sign * k;
          eqTex = `${coef}${cfg.fn} x${sTerm(d)} = ${rhs}`;
          rhsIso = `${cfg.sign * k}`;
        } else {
          const m = rPick(rng, [-2, -1, 0, 1, 2]);
          const rhsCoef = m + cfg.sign * k;
          const radSym = `\\sqrt{${cfg.rad}}`;
          const lhsShift = m === 0 ? '' : sTerm(m, radSym);
          const rhsStr = rhsCoef === 0 ? '0' : sTerm(rhsCoef, radSym, true);
          eqTex = `${coef}${cfg.fn} x${lhsShift} = ${rhsStr}`;
          rhsIso = sTerm(cfg.sign * k, radSym, true);
        }
        return {
          style: 'directo',
          title: 'Resolución de ecuación trigonométrica exacta en $[0, 2\\pi)$',
          needsPlane: false,
          primaryMethodName: 'Método 1: Despeje trigonométrico, ángulo de referencia y cuadrantes',
          statement: `Halla todas las soluciones exactas en el intervalo $[0, 2\\pi)$ de la ecuación trigonométrica: $$${eqTex}$$`,
          givenData: [
            `Ecuación dada: $${eqTex}$`,
            `Intervalo de búsqueda: $x \\in [0, 2\\pi)$ (una vuelta completa en radianes)`,
            `Signo del ${cfg.fnName}: ${cfg.sign > 0 ? 'positivo' : 'negativo'} en los cuadrantes ${cfg.quads}`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Aislamos $${cfg.fn} x$ despejando términos constantes y dividiendo entre $${coef}$`,
              why: 'Al reducir a la forma elemental $\\text{fn}(x) = c$ podemos reconocer un ángulo notable exacto.',
              math: `${eqTex} \\iff ${coef}${cfg.fn} x = ${rhsIso} \\iff ${cfg.fn} x = ${cfg.valTex}`
            },
            {
              stepNum: 2,
              action: 'Determinamos el ángulo agudo de referencia $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$',
              why: 'Resolvemos la ecuación con valor absoluto para identificar el triángulo notable correspondiente.',
              math: `|${cfg.fn}(\\alpha)| = ${cfg.absValTex} \\implies \\alpha = ${cfg.refTex} \\;(${cfg.refDeg}^\\circ)`
            },
            {
              stepNum: 3,
              action: `Ubicamos los cuadrantes donde $${cfg.fn} x$ es ${cfg.sign > 0 ? 'positivo' : 'negativo'}`,
              why: `El ${cfg.fnName} tiene signo ${cfg.sign > 0 ? '$(+)$' : '$(-)$'} exactamente en los cuadrantes **${cfg.quads}**.`,
              math: `\\text{Cuadrantes ${cfg.quads}} \\implies ${cfg.qFormula}`
            },
            {
              stepNum: 4,
              action: 'Calculamos las dos soluciones exactas en $[0, 2\\pi)$ usando $\\alpha$',
              why: 'Sustituimos $\\alpha = ' + cfg.refTex + '$ en las fórmulas de los cuadrantes correspondientes.',
              math: `x_1 = ${cfg.x1Tex}, \\qquad x_2 = ${cfg.x2Tex} \\implies S = \\left\\{${cfg.x1Tex},\\; ${cfg.x2Tex}\\right\\}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Verificación en la circunferencia unitaria ($x^2 + y^2 = 1$)',
              whenToUse: 'Excelente para visualizar por qué existen exactamente dos soluciones en $[0, 2\\pi)$ y comprobar sus signos sin memorizar reglas.',
              steps: [
                `En la circunferencia unitaria $x^2 + y^2 = 1$, la condición $${cfg.fn} \\theta = ${cfg.valTex}$ corresponde a intersectar con la recta $${cfg.coordHint}$.`,
                `Los dos puntos de intersección sobre el círculo unitario son $P_1${cfg.pt1}$ y $P_2${cfg.pt2}$ (ambos cumplen $x^2 + y^2 = 1$).`,
                `Midiendo los ángulos en sentido antihorario desde el semieje $+x$ obtenemos $\\theta_1 = ${cfg.x1Tex}$ y $\\theta_2 = ${cfg.x2Tex}$.`,
                `$\\therefore\\; x \\in \\left\\{${cfg.x1Tex},\\; ${cfg.x2Tex}\\right\\}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Resolución en grados sexagesimales [0°, 360°) y conversión a radianes',
              whenToUse: 'Práctico si prefieres ubicar ángulos notables en grados antes de convertir a fracciones de $\\pi$.',
              steps: [
                `Con $\\alpha = ${cfg.refDeg}^\\circ$ en los cuadrantes ${cfg.quads} obtenemos $x_1 = ${cfg.x1Deg}^\\circ$ y $x_2 = ${cfg.x2Deg}^\\circ$.`,
                `Convertimos a radianes multiplicando por $\\frac{\\pi}{180^\\circ}$: $${cfg.x1Deg}^\\circ \\cdot \\frac{\\pi}{180^\\circ} = ${cfg.x1Tex}$ y $${cfg.x2Deg}^\\circ \\cdot \\frac{\\pi}{180^\\circ} = ${cfg.x2Tex}$.`,
                `$\\therefore\\; S = \\left\\{${cfg.x1Tex},\\; ${cfg.x2Tex}\\right\\}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $${cfg.fn}\\left(${cfg.x1Tex}\\right) = ${cfg.valTex}$ y $${cfg.fn}\\left(${cfg.x2Tex}\\right) = ${cfg.valTex}$, ambos en $[0, 2\\pi) \\implies$ soluciones exactas verificadas ✓.`,
          finalAnswer: `$\\therefore$ $x \\in \\left\\{${cfg.x1Tex},\\; ${cfg.x2Tex}\\right\\}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'der-taylor-maclaurin',
      subjectId: 'derivadas',
      topicId: 'der-5',
      topicTitle: 'Polinomio de Taylor y Aproximación',
      level: 'avanzado',
      style: 'directo',
      build(rng) {
        const family = rPick(rng, ['exp', 'sqrt', 'ln']);
        if (family === 'exp') {
          const k = rInt(rng, 1, 3);
          const h = rPick(rng, [0.1, 0.2, -0.1, 0.05]);
          const kTex = k === 1 ? 'x' : `${k}x`;
          const c2Tex = fracLatex(k * k, 2);
          const c3Tex = fracLatex(k * k * k, 6);
          const p3Tex = `1 + ${kTex} + ${c2Tex === '1' ? '' : c2Tex}x^2 + ${c3Tex === '1' ? '' : c3Tex}x^3`;
          const linTex = `1 + ${kTex}`;
          const linVal = 1 + k * h;
          const p3Val = 1 + k * h + (k * k / 2) * h * h + (k * k * k / 6) * h * h * h;
          const exactVal = Math.exp(k * h);
          const errP3 = Math.abs(exactVal - p3Val);
          const errLin = Math.abs(exactVal - linVal);
          const khStr = Number((k * h).toFixed(4)).toString();
          return {
            style: 'directo',
            title: 'Polinomio de Maclaurin de grado 3 y aproximación numérica',
            needsPlane: false,
            primaryMethodName: 'Método 1: Fórmula del polinomio de Taylor / Maclaurin en $a = 0$',
            statement: `Obtén el polinomio de Maclaurin de grado $3$, $P_3(x)$, para $f(x) = e^{${kTex}}$ y úsalo para aproximar $f(${h}) = e^{${khStr}}$ (con signo $\\approx$).`,
            givenData: [
              `Función: $f(x) = e^{${kTex}}$; centro de expansión: $a = 0$ (Maclaurin)`,
              `Fórmula: $P_3(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3$`,
              `Punto a aproximar: $x_0 = ${h}$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: 'Calculamos las derivadas sucesivas hasta orden $3$ mediante la regla de la cadena',
                why: `Cada derivación de $e^{${kTex}}$ multiplica la expresión por la constante $k = ${k}$.`,
                math: `f(x) = e^{${kTex}}, \\quad f'(x) = ${k === 1 ? '' : k}e^{${kTex}}, \\quad f''(x) = ${k * k === 1 ? '' : k * k}e^{${kTex}}, \\quad f'''(x) = ${k * k * k === 1 ? '' : k * k * k}e^{${kTex}}`
              },
              {
                stepNum: 2,
                action: 'Evaluamos la función y sus tres derivadas en el centro $a = 0$',
                why: 'Como $e^0 = 1$, obtenemos coeficientes enteros exactos.',
                math: `f(0) = 1, \\quad f'(0) = ${k}, \\quad f''(0) = ${k * k}, \\quad f'''(0) = ${k * k * k}`
              },
              {
                stepNum: 3,
                action: 'Ensamblamos el polinomio $P_3(x)$ dividiendo entre $0!, 1!, 2! = 2, 3! = 6$',
                why: 'Cada término $\\frac{f^{(n)}(0)}{n!}x^n$ ajusta la curvatura local hasta el tercer orden.',
                math: `P_3(x) = 1 + ${kTex} + \\frac{${k * k}}{2}x^2 + \\frac{${k * k * k}}{6}x^3 \\implies P_3(x) = ${p3Tex}`
              },
              {
                stepNum: 4,
                action: `Evaluamos $P_3(${h})$ para aproximar $e^{${khStr}}$`,
                why: 'Sustituimos $x = ' + h + '$ y redondeamos la aproximación indicando $\\approx$.',
                math: `f(${h}) \\approx P_3(${h}) = 1 + ${k}(${h}) + \\frac{${k * k}}{2}(${h})^2 + \\frac{${k * k * k}}{6}(${h})^3 \\approx ${p3Val.toFixed(6)}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Comparación con la aproximación lineal $L(x)$ (recta tangente)',
                whenToUse: 'Permite cuantificar cuánto mejora el polinomio cúbico $P_3(x)$ respecto a la linealización clásica $L(x) = f(0) + f\'(0)x$.',
                steps: [
                  `La aproximación lineal (Taylor de grado 1) es $L(x) = ${linTex} \\implies L(${h}) = ${linVal.toFixed(6)}$.`,
                  `Comparando con el valor exacto $e^{${khStr}} \\approx ${exactVal.toFixed(6)}$: el error lineal es $|e^{${khStr}} - L(${h})| \\approx ${errLin.toFixed(6)}$, mientras el error cúbico cae a $|e^{${khStr}} - P_3(${h})| \\approx ${errP3.toFixed(6)}$.`,
                  `$\\therefore\\; P_3(x) = ${p3Tex}$ y $e^{${khStr}} \\approx ${p3Val.toFixed(6)}\\;\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ el valor exacto es $e^{${khStr}} \\approx ${exactVal.toFixed(6)}$ y $|e^{${khStr}} - P_3(${h})| \\approx ${errP3.toFixed(6)} < |e^{${khStr}} - L(${h})| \\implies$ aproximación de Taylor verificada ✓.`,
            finalAnswer: `$\\therefore$ $P_3(x) = ${p3Tex}$ y $e^{${khStr}} \\approx ${p3Val.toFixed(6)}$ $\\blacksquare$`
          };
        }

        if (family === 'sqrt') {
          const m = rPick(rng, [2, 3, 4, 5, 6]);
          const a = m * m;
          const delta = rPick(rng, [-1, 1, 2]);
          const x0 = a + delta;
          const c1Tex = fracLatex(1, 2 * m);
          const c2Tex = fracLatex(1, 8 * m * m * m);
          const p2Tex = `${m} + ${c1Tex}(x - ${a}) - ${c2Tex}(x - ${a})^2`;
          const linTex = `${m} + ${c1Tex}(x - ${a})`;
          const linNum = 2 * m * m + delta;
          const linDen = 2 * m;
          const linFrac = fracLatex(linNum, linDen);
          const linVal = linNum / linDen;
          const p2Num = 8 * Math.pow(m, 4) + 4 * m * m * delta - delta * delta;
          const p2Den = 8 * Math.pow(m, 3);
          const p2Frac = fracLatex(p2Num, p2Den);
          const p2Val = p2Num / p2Den;
          const exactVal = Math.sqrt(x0);
          const errP2 = Math.abs(exactVal - p2Val);
          const errLin = Math.abs(exactVal - linVal);
          return {
            style: 'directo',
            title: 'Polinomio de Taylor de grado 2 para $\\sqrt{x}$ y aproximación de raíz',
            needsPlane: false,
            primaryMethodName: 'Método 1: Polinomio de Taylor de orden 2 centrado en un cuadrado perfecto',
            statement: `Construye el polinomio de Taylor de grado $2$, $P_2(x)$, para $f(x) = \\sqrt{x}$ centrado en $a = ${a}$ y utilízalo para aproximar $\\sqrt{${x0}}$.`,
            givenData: [
              `Función: $f(x) = \\sqrt{x} = x^{1/2}$; centro: $a = ${a}$ ($\\because \\sqrt{${a}} = ${m}$ es exacto)`,
              `Fórmula: $P_2(x) = f(a) + f'(a)(x - a) + \\frac{f''(a)}{2!}(x - a)^2$`,
              `Desplazamiento: $x_0 - a = ${x0} - ${a} = ${delta}$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: 'Calculamos la primera y segunda derivada de $f(x) = x^{1/2}$',
                why: 'Aplicamos la regla de la potencia dos veces consecutivas.',
                math: `f'(x) = \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}, \\qquad f''(x) = -\\frac{1}{4}x^{-3/2} = -\\frac{1}{4x\\sqrt{x}}`
              },
              {
                stepNum: 2,
                action: `Evaluamos $f$, $f'$ y $f''$ en el centro $a = ${a}$`,
                why: `Aprovechamos que $\\sqrt{${a}} = ${m}$ para obtener fracciones racionales exactas.`,
                math: `f(${a}) = ${m}, \\qquad f'(${a}) = \\frac{1}{2(${m})} = ${c1Tex}, \\qquad f''(${a}) = -\\frac{1}{4(${a})(${m})} = -${fracLatex(1, 4 * m * m * m)}`
              },
              {
                stepNum: 3,
                action: 'Construimos $P_2(x)$ dividiendo el término cuadrático por $2! = 2$',
                why: 'Multiplicar el denominador de $f\'\'(a)$ por $2! = 2$ produce el coeficiente cuadrático exacto.',
                math: `P_2(x) = ${p2Tex}`
              },
              {
                stepNum: 4,
                action: `Evaluamos $P_2(${x0})$ con $(x_0 - ${a}) = ${delta}$ para aproximar $\\sqrt{${x0}}$`,
                why: 'Sumamos la corrección lineal y la cuadrática, expresando el resultado exacto del polinomio y su decimal aproximado.',
                math: `\\sqrt{${x0}} \\approx P_2(${x0}) = ${m} + ${c1Tex}(${delta}) - ${c2Tex}(${delta})^2 = ${p2Frac} \\approx ${p2Val.toFixed(6)}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Comparación con la aproximación lineal $L(x)$ (diferenciales)',
                whenToUse: 'Muestra por qué la recta tangente sobreestima $\\sqrt{x}$ ($\\because f\'\'(x) < 0$, cóncava hacia abajo) y cómo $P_2$ corrige esa sobreestimación.',
                steps: [
                  `La linealización es $L(x) = ${linTex} \\implies L(${x0}) = ${linFrac} \\approx ${linVal.toFixed(6)}$.`,
                  `Frente al valor real $\\sqrt{${x0}} \\approx ${exactVal.toFixed(6)}$: el error lineal es $|\\sqrt{${x0}} - L(${x0})| \\approx ${errLin.toFixed(6)}$, mientras $P_2(${x0})$ reduce el error a $\\approx ${errP2.toFixed(6)}$.`,
                  `$\\therefore\\; P_2(x) = ${p2Tex}$ y $\\sqrt{${x0}} \\approx ${p2Val.toFixed(6)}\\;\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ $(${p2Val.toFixed(6)})^2 \\approx ${(p2Val * p2Val).toFixed(6)} \\approx ${x0}$ y $|\\sqrt{${x0}} - P_2(${x0})| \\approx ${errP2.toFixed(6)} \\implies$ aproximación cuadrática verificada ✓.`,
            finalAnswer: `$\\therefore$ $P_2(x) = ${p2Tex}$ y $\\sqrt{${x0}} \\approx ${p2Val.toFixed(6)}$ $\\blacksquare$`
          };
        }

        // family === 'ln'
        const h = rPick(rng, [0.1, 0.2, -0.1, 0.05, -0.05]);
        const x0 = Number((1 + h).toFixed(2));
        const p3Tex = `(x - 1) - \\frac{1}{2}(x - 1)^2 + \\frac{1}{3}(x - 1)^3`;
        const linVal = h;
        const p3Val = h - (h * h) / 2 + (h * h * h) / 3;
        const exactVal = Math.log(x0);
        const errP3 = Math.abs(exactVal - p3Val);
        const errLin = Math.abs(exactVal - linVal);
        return {
          style: 'directo',
          title: 'Polinomio de Taylor de grado 3 para ln(x) centrado en a = 1',
          needsPlane: false,
          primaryMethodName: 'Método 1: Polinomio de Taylor de orden 3 en a = 1',
          statement: `Determina el polinomio de Taylor de grado $3$, $P_3(x)$, de $f(x) = \\ln(x)$ centrado en $a = 1$ y úsalo para aproximar $\\ln(${x0})$.`,
          givenData: [
            `Función: $f(x) = \\ln(x)$ (definida para $x > 0$); centro: $a = 1$`,
            `Fórmula: $P_3(x) = \\sum_{k=0}^{3} \\frac{f^{(k)}(1)}{k!}(x - 1)^k$`,
            `Punto de evaluación: $x_0 = ${x0} \\implies x_0 - 1 = ${h}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Calculamos las tres primeras derivadas de $f(x) = \\ln(x)$',
              why: 'Cada derivada transforma la potencia negativa de $x$ siguiendo la regla de la potencia.',
              math: `f'(x) = \\frac{1}{x}, \\qquad f''(x) = -\\frac{1}{x^2}, \\qquad f'''(x) = \\frac{2}{x^3}`
            },
            {
              stepNum: 2,
              action: 'Evaluamos la función y sus derivadas en $a = 1$',
              why: 'En $a = 1$ el logaritmo se anula ($\\ln 1 = 0$) y las potencias de $1$ valen $1$.',
              math: `f(1) = 0, \\qquad f'(1) = 1, \\qquad f''(1) = -1, \\qquad f'''(1) = 2`
            },
            {
              stepNum: 3,
              action: 'Formamos $P_3(x)$ simplificando $\\frac{f^{(k)}(1)}{k!}$',
              why: 'Observamos que $\\frac{2}{3!} = \\frac{2}{6} = \\frac{1}{3}$, dando los coeficientes alternantes $1, -\\frac{1}{2}, \\frac{1}{3}$.',
              math: `P_3(x) = 0 + 1(x - 1) - \\frac{1}{2}(x - 1)^2 + \\frac{2}{6}(x - 1)^3 \\implies P_3(x) = ${p3Tex}`
            },
            {
              stepNum: 4,
              action: `Sustituimos $x_0 = ${x0}$ ($x_0 - 1 = ${h}$) para aproximar $\\ln(${x0})$`,
              why: 'Como $|x_0 - 1| = ' + Math.abs(h) + ' < 1$, la serie de Taylor converge con gran rapidez.',
              math: `\\ln(${x0}) \\approx P_3(${x0}) = (${h}) - \\frac{1}{2}(${h})^2 + \\frac{1}{3}(${h})^3 \\approx ${p3Val.toFixed(6)}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Comparación con la aproximación lineal L(x) = x - 1',
              whenToUse: 'Contrasta la aproximación rápida $\\ln(1 + h) \\approx h$ contra el polinomio cúbico de alta precisión.',
              steps: [
                `La linealización es $L(x) = x - 1 \\implies L(${x0}) = ${linVal.toFixed(6)}$.`,
                `Con el valor exacto $\\ln(${x0}) \\approx ${exactVal.toFixed(6)}$: el error lineal es $|\\ln(${x0}) - L(${x0})| \\approx ${errLin.toFixed(6)}$, mientras el error de $P_3(${x0})$ se reduce a $\\approx ${errP3.toFixed(6)}$.`,
                `$\\therefore\\; P_3(x) = ${p3Tex}$ y $\\ln(${x0}) \\approx ${p3Val.toFixed(6)}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $e^{${p3Val.toFixed(6)}} \\approx ${Math.exp(p3Val).toFixed(6)} \\approx ${x0}$ y $|\\ln(${x0}) - P_3(${x0})| \\approx ${errP3.toFixed(6)} \\implies$ polinomio de Taylor verificado ✓.`,
          finalAnswer: `$\\therefore$ $P_3(x) = ${p3Tex}$ y $\\ln(${x0}) \\approx ${p3Val.toFixed(6)}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'der-implicita-general',
      subjectId: 'derivadas',
      topicId: 'der-3',
      topicTitle: 'Derivación Implícita y Recta Normal',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        let a = 1, b = 1, c = 2, x0 = 1, y0 = 1, P = 3, Q = 5;
        for (let tries = 0; tries < 40; tries++) {
          const aa = rPick(rng, [1, 2, 3]);
          const bb = rPick(rng, [-2, -1, 1, 2, 3]);
          const cc = rPick(rng, [1, 2, 3]);
          const xx = rPick(rng, [-2, -1, 1, 2, 3]);
          const yy = rPick(rng, [-2, -1, 1, 2, 3]);
          const pp = 2 * aa * xx + bb * yy;
          const qq = bb * xx + 2 * cc * yy;
          if (pp !== 0 && qq !== 0) {
            a = aa; b = bb; c = cc; x0 = xx; y0 = yy; P = pp; Q = qq;
            break;
          }
        }
        const C = a * x0 * x0 + b * x0 * y0 + c * y0 * y0;
        const curveTex = `${sTerm(a, 'x^2', true)}${sTerm(b, 'xy')}${sTerm(c, 'y^2')} = ${C}`;
        const fxExpr = `${sTerm(2 * a, 'x', true)}${sTerm(b, 'y')}`;
        const fyExpr = `${sTerm(b, 'x', true)}${sTerm(2 * c, 'y')}`;
        const mT = fracLatex(-P, Q);
        const mN = fracLatex(Q, P);
        const bNum = P * y0 - Q * x0;
        const bNPos = fracLatex(Math.abs(bNum), Math.abs(P));
        const bSign = (bNum < 0) !== (P < 0) ? '-' : '+';
        const mNCoef = mN === '1' ? 'x' : (mN === '-1' ? '-x' : `${mN}x`);
        const normExpl = bNum === 0 ? `y = ${mNCoef}` : `y = ${mNCoef} ${bSign} ${bNPos}`;
        const prodTerm = b === 1
          ? `+ \\left(y + x\\frac{dy}{dx}\\right)`
          : (b === -1
            ? `- \\left(y + x\\frac{dy}{dx}\\right)`
            : `${b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`}\\left(y + x\\frac{dy}{dx}\\right)`);
        return {
          style: 'directo',
          title: 'Derivación implícita dy/dx y ecuación de la recta normal',
          needsPlane: true,
          primaryMethodName: 'Método 1: Derivación implícita término a término (producto y cadena)',
          statement: `Para la curva definida implícitamente por $${curveTex}$, calcula $\\frac{dy}{dx}$ y halla la ecuación de la **recta normal** en el punto $P(${x0}, ${y0})$.`,
          givenData: [
            `Curva implícita: $${curveTex}$`,
            `Punto de tangencia: $P(x_0, y_0) = (${x0}, ${y0})$`,
            `Relación entre pendientes tangente y normal: $m_N = -\\frac{1}{m_T}$ (para $m_T \\neq 0$)`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Derivamos ambos miembros respecto a $x$ considerando $y = y(x)$',
              why: 'Usamos la regla del producto en el término mixto $xy$ y la regla de la cadena en $y^2$: $\\frac{d}{dx}(y^2) = 2y\\frac{dy}{dx}$.',
              math: `${sTerm(2 * a, 'x', true)} ${prodTerm} + ${2 * c}y\\frac{dy}{dx} = 0`
            },
            {
              stepNum: 2,
              action: 'Agrupamos los términos con $\\frac{dy}{dx}$, factorizamos y despejamos',
              why: 'Aislar $\\frac{dy}{dx}$ entrega la pendiente tangente general en cualquier punto con denominador no nulo.',
              math: `(${fyExpr})\\frac{dy}{dx} = -(${fxExpr}) \\implies \\frac{dy}{dx} = -\\frac{${fxExpr}}{${fyExpr}}`
            },
            {
              stepNum: 3,
              action: `Evaluamos en $P(${x0}, ${y0})$ para hallar $m_T$ y luego la pendiente normal $m_N = -\\frac{1}{m_T}$`,
              why: 'La recta normal es perpendicular a la tangente en $P$, por lo que su pendiente es el recíproco negativo.',
              math: `m_T = -\\frac{${P}}{${Q}} = ${mT} \\implies m_N = -\\frac{1}{m_T} = ${mN}`
            },
            {
              stepNum: 4,
              action: 'Planteamos la ecuación punto-pendiente de la recta normal y simplificamos',
              why: `Sustituimos $P(${x0}, ${y0})$ y $m_N = ${mN}$ en $y - y_0 = m_N(x - x_0)$.`,
              math: `y - ${parenNum(y0)} = ${mN}\\big(x - ${parenNum(x0)}\\big) \\iff ${normExpl}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Derivadas parciales $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ (Función Implícita)',
              whenToUse: 'Atajo directo de cálculo multivariable: además, el gradiente $\\nabla F(x_0, y_0)$ apunta exactamente en la dirección de la recta normal.',
              steps: [
                `Definimos $F(x, y) = ${sTerm(a, 'x^2', true)}${sTerm(b, 'xy')}${sTerm(c, 'y^2')}${sTerm(-C)} = 0$ y hallamos sus derivadas parciales: $F_x = ${fxExpr}$ y $F_y = ${fyExpr}$.`,
                `Aplicamos $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{${fxExpr}}{${fyExpr}}$; en $P(${x0}, ${y0})$: $F_x(${x0}, ${y0}) = ${P}$ y $F_y(${x0}, ${y0}) = ${Q} \\neq 0 \\implies m_T = ${mT}$.`,
                `Como $\\nabla F(${x0}, ${y0}) = \\langle ${P}, ${Q} \\rangle$ es vector director de la recta normal, su pendiente es $m_N = \\frac{F_y}{F_x} = ${mN} \\implies ${normExpl}$.`,
                `$\\therefore\\; \\frac{dy}{dx} = -\\frac{${fxExpr}}{${fyExpr}}$ y normal $${normExpl}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $P(${x0}, ${y0})$ pertenece a la curva ($${a * x0 * x0} ${b * x0 * y0 >= 0 ? `+ ${b * x0 * y0}` : `- ${Math.abs(b * x0 * y0)}`} + ${c * y0 * y0} = ${C}$) y $m_T \\cdot m_N = \\left(${mT}\\right)\\left(${mN}\\right) = -1 \\implies$ derivada y recta normal verificadas ✓.`,
          finalAnswer: `$\\therefore$ $\\frac{dy}{dx} = -\\frac{${fxExpr}}{${fyExpr}}$; recta normal en $P(${x0}, ${y0})$: $${normExpl}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-impropia-convergencia',
      subjectId: 'integrales',
      topicId: 'int-6',
      topicTitle: 'Integrales Impropias',
      level: 'avanzado',
      style: 'directo',
      build(rng) {
        const a = rInt(rng, 1, 4);
        const k = rInt(rng, 1, 6);
        const pKind = rPick(rng, ['2', '3', '4', '2', '3', '1', 'half']);
        if (pKind === '1') {
          const kLead = k === 1 ? '' : `${k}`;
          return {
            style: 'directo',
            title: 'Integral impropia de primera especie: análisis de divergencia (p = 1)',
            needsPlane: false,
            primaryMethodName: 'Método 1: Definición formal con límite impropio $b \\to \\infty$',
            statement: `Determina si la integral impropia converge o diverge; en caso de converger, calcula su valor exacto: $$\\int_{${a}}^{\\infty} \\frac{${k}}{x}\\,dx$$`,
            givenData: [
              `Integral impropia de primera especie con límite superior $+\\infty$ y $a = ${a} > 0$`,
              `Definición formal: $\\int_{${a}}^{\\infty} f(x)\\,dx = \\lim_{b \\to \\infty} \\int_{${a}}^{b} f(x)\\,dx$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: 'Reescribimos la integral impropia como un límite con extremo superior finito $b$',
                why: 'No se puede sustituir $\\infty$ como un número real; la convergencia depende de la existencia de este límite.',
                math: `\\int_{${a}}^{\\infty} \\frac{${k}}{x}\\,dx = \\lim_{b \\to \\infty} \\int_{${a}}^{b} \\frac{${k}}{x}\\,dx`
              },
              {
                stepNum: 2,
                action: 'Hallamos la antiderivada usando $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$',
                why: 'La primitiva del recíproco $1/x$ es el logaritmo natural del valor absoluto.',
                math: `\\int_{${a}}^{b} \\frac{${k}}{x}\\,dx = \\left[${kLead}\\ln|x|\\right]_{${a}}^{b} = ${kLead}\\ln|b| - ${kLead}\\ln(${a})`
              },
              {
                stepNum: 3,
                action: 'Evaluamos el límite cuando $b \\to +\\infty$',
                why: 'La función $\\ln(b)$ crece sin cota superior conforme $b \\to +\\infty$.',
                math: `\\lim_{b \\to \\infty} \\big(${kLead}\\ln|b| - ${kLead}\\ln(${a})\\big) = +\\infty`
              },
              {
                stepNum: 4,
                action: 'Concluimos el carácter de la integral impropia',
                why: 'Como el límite no es un número real finito, la integral impropia diverge.',
                math: `\\lim_{b \\to \\infty} \\int_{${a}}^{b} \\frac{${k}}{x}\\,dx = +\\infty \\implies \\text{la integral diverge}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Criterio de la integral p (p > 1 converge, p ≤ 1 diverge)',
                whenToUse: 'Clasifica al instante cualquier integral de la forma $\\int_{a}^{\\infty} \\frac{k}{x^p}\\,dx$ con $a > 0$.',
                steps: [
                  `Identificamos la forma $\\int_{${a}}^{\\infty} \\frac{${k}}{x^p}\\,dx$ con exponente $p = 1$ y constante $k = ${k} > 0$.`,
                  `El criterio de la integral $p$ establece que $\\int_{a}^{\\infty} \\frac{dx}{x^p}$ converge $\\iff p > 1$; como $p = 1 \\le 1$, el área acumulada es infinita.`,
                  `$\\therefore\\; \\int_{${a}}^{\\infty} \\frac{${k}}{x}\\,dx$ **diverge** ($+\\infty$) $\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ $\\ln(b) \\to +\\infty$ cuando $b \\to \\infty$ y el criterio $p$ indica divergencia para $p = 1 \\le 1 \\implies$ divergencia verificada ✓.`,
            finalAnswer: `$\\therefore$ La integral impropia **diverge** (el límite tiende a $+\\infty$) $\\blacksquare$`
          };
        }

        if (pKind === 'half') {
          const twoK = 2 * k;
          return {
            style: 'directo',
            title: 'Integral impropia de primera especie: divergencia con p = 1/2',
            needsPlane: false,
            primaryMethodName: 'Método 1: Definición formal con límite impropio $b \\to \\infty$',
            statement: `Determina si la integral impropia converge o diverge; si converge, halla su valor exacto: $$\\int_{${a}}^{\\infty} \\frac{${k}}{\\sqrt{x}}\\,dx$$`,
            givenData: [
              `Integrando: $\\frac{${k}}{\\sqrt{x}} = ${k}x^{-1/2}$ sobre $[${a}, \\infty)$`,
              `Definición formal: $\\int_{${a}}^{\\infty} f(x)\\,dx = \\lim_{b \\to \\infty} \\int_{${a}}^{b} f(x)\\,dx$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: 'Expresamos el integrando como potencia negativa y planteamos el límite $b \\to \\infty$',
                why: 'Convertir $\\frac{1}{\\sqrt{x}} = x^{-1/2}$ permite aplicar la regla de la potencia.',
                math: `\\int_{${a}}^{\\infty} \\frac{${k}}{\\sqrt{x}}\\,dx = \\lim_{b \\to \\infty} \\int_{${a}}^{b} ${k}x^{-1/2}\\,dx`
              },
              {
                stepNum: 2,
                action: 'Calculamos la antiderivada y aplicamos el Teorema Fundamental del Cálculo',
                why: 'Sumamos $1$ al exponente: $-\\frac{1}{2} + 1 = \\frac{1}{2}$ y dividimos entre $\\frac{1}{2}$ (equivale a multiplicar por $2$).',
                math: `\\int_{${a}}^{b} ${k}x^{-1/2}\\,dx = \\left[${twoK}\\sqrt{x}\\right]_{${a}}^{b} = ${twoK}\\sqrt{b} - ${twoK}\\sqrt{${a}}`
              },
              {
                stepNum: 3,
                action: 'Evaluamos el límite cuando $b \\to +\\infty$',
                why: 'La raíz cuadrada $\\sqrt{b}$ crece indefinidamente cuando $b \\to +\\infty$.',
                math: `\\lim_{b \\to \\infty} \\left(${twoK}\\sqrt{b} - ${twoK}\\sqrt{${a}}\\right) = +\\infty`
              },
              {
                stepNum: 4,
                action: 'Concluimos que la integral impropia diverge',
                why: 'Un límite infinito indica que la integral impropia no converge a un valor finito.',
                math: `\\lim_{b \\to \\infty} \\int_{${a}}^{b} \\frac{${k}}{\\sqrt{x}}\\,dx = +\\infty \\implies \\text{la integral diverge}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Criterio de la integral p (p = 1/2 ≤ 1)',
                whenToUse: 'Identifica la divergencia inmediatamente comparando el exponente $p$ con el umbral crítico $1$.',
                steps: [
                  `Reescribimos $\\int_{${a}}^{\\infty} \\frac{${k}}{x^{1/2}}\\,dx$, identificando $p = \\frac{1}{2}$ y $a = ${a} > 0$.`,
                  `Como $p = \\frac{1}{2} \\le 1$, por el criterio de la integral $p$ ($\\int_a^\\infty x^{-p}\\,dx$ converge $\\iff p > 1$), la integral diverge.`,
                  `$\\therefore\\; \\int_{${a}}^{\\infty} \\frac{${k}}{\\sqrt{x}}\\,dx$ **diverge** ($+\\infty$) $\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ $p = \\frac{1}{2} < 1$ y $\\sqrt{b} \\to +\\infty$ cuando $b \\to \\infty \\implies$ divergencia verificada ✓.`,
            finalAnswer: `$\\therefore$ La integral impropia **diverge** (el límite tiende a $+\\infty$) $\\blacksquare$`
          };
        }

        // Convergent case p in {2, 3, 4}
        const p = Number(pKind);
        const pm1 = p - 1;
        const aPow = Math.pow(a, pm1);
        const den = pm1 * aPow;
        const ansTex = fracLatex(k, den);
        const antiderDen = pm1 === 1 ? 'x' : `${pm1}x^{${pm1}}`;
        const antiderB = pm1 === 1 ? 'b' : `${pm1}b^{${pm1}}`;
        return {
          style: 'directo',
          title: `Integral impropia convergente de primera especie ($p = ${p}$)`,
          needsPlane: false,
          primaryMethodName: 'Método 1: Definición formal con límite impropio $b \\to \\infty$',
          statement: `Determina si la integral impropia converge o diverge; en caso de converger, calcula su valor exacto: $$\\int_{${a}}^{\\infty} \\frac{${k}}{x^{${p}}}\\,dx$$`,
          givenData: [
            `Integral impropia sobre $[${a}, \\infty)$ con integrando $${k}x^{-${p}}$ ($p = ${p} > 1$)`,
            `Definición formal: $\\int_{${a}}^{\\infty} f(x)\\,dx = \\lim_{b \\to \\infty} \\int_{${a}}^{b} f(x)\\,dx$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Reescribimos la integral impropia usando el límite formal $b \\to \\infty$ y potencia negativa',
              why: 'La integral en un intervalo infinito se define como el límite de integrales definidas en $[a, b]$.',
              math: `\\int_{${a}}^{\\infty} \\frac{${k}}{x^{${p}}}\\,dx = \\lim_{b \\to \\infty} \\int_{${a}}^{b} ${k}x^{-${p}}\\,dx`
            },
            {
              stepNum: 2,
              action: 'Aplicamos la regla de la potencia para hallar la antiderivada',
              why: `Como $-${p} + 1 = -${pm1} \\neq 0$, obtenemos $\\int ${k}x^{-${p}}\\,dx = -\\frac{${k}}{${antiderDen}} + C$.`,
              math: `\\int_{${a}}^{b} ${k}x^{-${p}}\\,dx = \\left[-\\frac{${k}}{${antiderDen}}\\right]_{${a}}^{b} = -\\frac{${k}}{${antiderB}} + \\frac{${k}}{${den}}`
            },
            {
              stepNum: 3,
              action: 'Evaluamos el límite cuando $b \\to +\\infty$',
              why: `Como el exponente del denominador es $${pm1} > 0$, el término $\\frac{${k}}{${antiderB}} \\to 0$ cuando $b \\to \\infty$.`,
              math: `\\lim_{b \\to \\infty} \\left(-\\frac{${k}}{${antiderB}} + \\frac{${k}}{${den}}\\right) = 0 + \\frac{${k}}{${den}} = ${ansTex}`
            },
            {
              stepNum: 4,
              action: 'Concluimos la convergencia y reportamos el valor exacto simplificado',
              why: 'Al existir un límite real finito, la integral impropia converge exactamente a dicho valor.',
              math: `\\int_{${a}}^{\\infty} \\frac{${k}}{x^{${p}}}\\,dx = ${ansTex} < \\infty \\implies \\text{converge a } ${ansTex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Criterio y fórmula cerrada de la integral p',
              whenToUse: 'Permite determinar convergencia y valor exacto en un paso usando la identidad estándar $\\int_a^\\infty x^{-p}\\,dx = \\frac{a^{1-p}}{p-1}$ ($p > 1$).',
              steps: [
                `Identificamos $a = ${a} > 0$, $k = ${k}$ y $p = ${p} > 1 \\implies$ la integral **converge** por el criterio de la integral $p$.`,
                `Aplicamos la fórmula directa: $\\int_{${a}}^{\\infty} \\frac{${k}}{x^{${p}}}\\,dx = ${k} \\cdot \\frac{${a}^{1 - ${p}}}{${p} - 1} = \\frac{${k}}{${pm1} \\cdot ${aPow}} = ${ansTex}$.`,
                `$\\therefore\\; \\text{Converge y su valor es } ${ansTex}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $p = ${p} > 1$ garantiza convergencia y derivando $F(x) = -\\frac{${k}}{${antiderDen}}$ se recupera $F'(x) = \\frac{${k}}{x^{${p}}} \\implies$ valor $${ansTex}$ verificado ✓.`,
          finalAnswer: `$\\therefore$ Converge y $\\int_{${a}}^{\\infty} \\frac{${k}}{x^{${p}}}\\,dx = ${ansTex}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'int-sustitucion-trig',
      subjectId: 'integrales',
      topicId: 'int-4',
      topicTitle: 'Sustitución Trigonométrica',
      level: 'avanzado',
      style: 'directo',
      build(rng) {
        const a = rInt(rng, 1, 8);
        const k = rInt(rng, 1, 4);
        const a2 = a * a;
        const kLead = k === 1 ? '' : `${k}`;
        const ka2 = k * a2;
        const halfKa2 = fracLatex(ka2, 2);
        const ansCoef = fracLatex(ka2, 4);
        const ansTex = ansCoef === '1' ? '\\pi' : `${ansCoef}\\pi`;
        const qCircleCoef = fracLatex(a2, 4);
        const qCircleTex = qCircleCoef === '1' ? '\\pi' : `${qCircleCoef}\\pi`;
        return {
          style: 'directo',
          title: 'Integral definida por sustitución trigonométrica $x = a\\operatorname{sen}\\theta$',
          needsPlane: false,
          primaryMethodName: 'Método 1: Sustitución trigonométrica $x = a\\operatorname{sen}\\theta$ con cambio de límites',
          statement: `Calcula el valor exacto de la integral definida usando **sustitución trigonométrica**: $$\\int_{0}^{${a}} ${kLead}\\sqrt{${a2} - x^2}\\,dx$$`,
          givenData: [
            `Radical de la forma $\\sqrt{a^2 - x^2}$ con $a = ${a}$ ($a^2 = ${a2}$)`,
            `Sustitución apropiada: $x = ${a === 1 ? '' : a}\\operatorname{sen}\\theta$ con $\\theta \\in \\left[0, \\frac{\\pi}{2}\\right]$ ($\\implies \\cos\\theta \\ge 0$)`,
            `Identidad de ángulo doble: $\\cos^2\\theta = \\frac{1 + \\cos(2\\theta)}{2}$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Definimos $x = ${a === 1 ? '' : a}\\operatorname{sen}\\theta$, su diferencial $dx$ y transformamos los límites`,
              why: 'Al cambiar también los límites a la variable $\\theta$ evitamos tener que regresar a $x$ al final.',
              math: `x = ${a === 1 ? '' : a}\\operatorname{sen}\\theta \\implies dx = ${a === 1 ? '' : a}\\cos\\theta\\,d\\theta; \\quad x = 0 \\iff \\theta = 0, \\quad x = ${a} \\iff \\theta = \\frac{\\pi}{2}`
            },
            {
              stepNum: 2,
              action: 'Simplificamos el radical $\\sqrt{a^2 - x^2}$ usando $1 - \\operatorname{sen}^2\\theta = \\cos^2\\theta$',
              why: 'En $\\theta \\in \\left[0, \\frac{\\pi}{2}\\right]$ se cumple $\\cos\\theta \\ge 0$, por lo que $|\\cos\\theta| = \\cos\\theta$.',
              math: `\\sqrt{${a2} - ${a2 === 1 ? '' : a2}\\operatorname{sen}^2\\theta} = ${a === 1 ? '' : a}\\sqrt{\\cos^2\\theta} = ${a === 1 ? '' : a}|\\cos\\theta| = ${a === 1 ? '' : a}\\cos\\theta`
            },
            {
              stepNum: 3,
              action: 'Sustituimos en la integral y aplicamos la identidad $\\cos^2\\theta = \\frac{1 + \\cos(2\\theta)}{2}$',
              why: 'Rebajar el cuadrado de $\\cos^2\\theta$ a una expresión lineal en $\\cos(2\\theta)$ permite integrar de inmediato.',
              math: `\\int_{0}^{\\pi/2} ${ka2 === 1 ? '' : ka2}\\cos^2\\theta\\,d\\theta = ${halfKa2 === '1' ? '' : halfKa2}\\int_{0}^{\\pi/2} \\big(1 + \\cos(2\\theta)\\big)\\,d\\theta`
            },
            {
              stepNum: 4,
              action: 'Integramos término a término y evaluamos entre $\\theta = 0$ y $\\theta = \\frac{\\pi}{2}$',
              why: 'Como $\\operatorname{sen}(\\pi) = 0$ y $\\operatorname{sen}(0) = 0$, solo sobrevive el término lineal en $\\theta$.',
              math: `${halfKa2 === '1' ? '' : halfKa2}\\left[\\theta + \\frac{\\operatorname{sen}(2\\theta)}{2}\\right]_{0}^{\\pi/2} = ${halfKa2 === '1' ? '' : halfKa2}\\left(\\frac{\\pi}{2} + 0 - 0\\right) \\implies I = ${ansTex}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Verificación geométrica (área de un cuarto de círculo)',
              whenToUse: 'La forma más rápida de confirmar el resultado sin cálculo trigonométrico reconociendo la ecuación del círculo.',
              steps: [
                `La curva $y = \\sqrt{${a2} - x^2}$ para $x \\in [0, ${a}]$ satisface $x^2 + y^2 = ${a2}$ con $x \\ge 0, y \\ge 0$: es el **cuarto de círculo** de radio $r = ${a}$ en el primer cuadrante.`,
                `Su área geométrica exacta es $A = \\frac{1}{4}\\pi r^2 = \\frac{1}{4}\\pi(${a})^2 = ${qCircleTex}$.`,
                k === 1
                  ? `Por interpretación geométrica de la integral definida, $\\int_{0}^{${a}} \\sqrt{${a2} - x^2}\\,dx = ${ansTex}$.`
                  : `Multiplicando por el factor constante $k = ${k}$: $I = ${k}\\left(${qCircleTex}\\right) = ${ansTex}$.`,
                `$\\therefore\\; \\int_{0}^{${a}} ${kLead}\\sqrt{${a2} - x^2}\\,dx = ${ansTex}\\;\\blacksquare$`
              ]
            },
            {
              methodName: 'Método 3: Fórmula de antiderivada por partes de $\\sqrt{a^2 - x^2}$',
              whenToUse: 'Útil cuando ya conoces la antiderivada estándar $\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{1}{2}\\left(x\\sqrt{a^2-x^2} + a^2\\operatorname{arcsen}\\frac{x}{a}\\right) + C$.',
              steps: [
                `Evaluamos directamente en los límites originales: $I = ${fracLatex(k, 2)}\\left[x\\sqrt{${a2} - x^2} + ${a2 === 1 ? '' : a2}\\operatorname{arcsen}\\left(\\frac{x}{${a}}\\right)\\right]_{0}^{${a}}$.`,
                `En $x = ${a}$ resulta $0 + ${a2}\\cdot\\frac{\\pi}{2}$ y en $x = 0$ resulta $0 \\implies I = ${fracLatex(k, 2)}\\left(${fracLatex(a2, 2)}\\pi\\right) = ${ansTex}$.`,
                `$\\therefore\\; I = ${ansTex}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ por área del cuarto de círculo $\\frac{1}{4}\\pi(${a})^2 = ${qCircleTex}$ ${k > 1 ? `y escalando por $${k}$ resulta $${ansTex}$` : ''} $\\implies$ sustitución trigonométrica verificada ✓.`,
          finalAnswer: `$\\therefore$ $\\int_{0}^{${a}} ${kLead}\\sqrt{${a2} - x^2}\\,dx = ${ansTex}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'lin-gauss-jordan-2x2',
      subjectId: 'algebra-lineal',
      topicId: 'lin-2',
      topicTitle: 'Eliminación de Gauss-Jordan',
      level: 'intermedio',
      style: 'directo',
      build(rng) {
        const a11 = rPick(rng, [1, 2, 3]);
        const u = rPick(rng, [-2, -1, 1, 2]);
        const a12 = a11 * u;
        const a21 = rPick(rng, [-3, -2, -1, 1, 2, 3]);
        const p2 = rPick(rng, [-3, -2, -1, 1, 2, 3]);
        const a22 = a21 * u + p2;
        const x0 = rPick(rng, [-4, -3, -2, -1, 1, 2, 3, 4]);
        const y0 = rPick(rng, [-4, -3, -2, -1, 1, 2, 3, 4]);
        const r1 = x0 + u * y0;
        const b1 = a11 * r1;
        const b2 = a21 * x0 + a22 * y0;
        const det = a11 * p2;
        const eq1 = `${sTerm(a11, 'x', true)}${sTerm(a12, 'y')} = ${b1}`;
        const eq2 = `${sTerm(a21, 'x', true)}${sTerm(a22, 'y')} = ${b2}`;
        const aug = (m11, m12, m13, m21, m22, m23) =>
          `\\left[\\begin{array}{cc|c} ${m11} & ${m12} & ${m13} \\\\ ${m21} & ${m22} & ${m23} \\end{array}\\right]`;
        const opR1 = a11 === 1 ? 'R_1 \\text{ ya tiene pivote } 1' : `R_1 \\leftarrow \\frac{1}{${a11}}R_1`;
        const opR2Elim = a21 > 0 ? `R_2 \\leftarrow R_2 - ${a21 === 1 ? '' : a21}R_1` : `R_2 \\leftarrow R_2 + ${Math.abs(a21) === 1 ? '' : Math.abs(a21)}R_1`;
        const opR2Norm = p2 === 1 ? 'R_2 \\text{ ya tiene pivote } 1' : (p2 === -1 ? 'R_2 \\leftarrow -R_2' : `R_2 \\leftarrow \\frac{1}{${p2}}R_2`);
        const opR1Elim = u > 0 ? `R_1 \\leftarrow R_1 - ${u === 1 ? '' : u}R_2` : `R_1 \\leftarrow R_1 + ${Math.abs(u) === 1 ? '' : Math.abs(u)}R_2`;
        return {
          style: 'directo',
          title: 'Sistema lineal $2\\times 2$ por eliminación de Gauss-Jordan (RREF)',
          needsPlane: false,
          primaryMethodName: 'Método 1: Reducción de matriz aumentada [A | B] a forma escalonada reducida (RREF)',
          statement: `Resuelve el siguiente sistema lineal aplicando **eliminación de Gauss-Jordan** sobre su matriz aumentada hasta llegar a la forma escalonada reducida $[I \\mid X]$: $$\\begin{cases} ${eq1} \\\\ ${eq2} \\end{cases}$$`,
          givenData: [
            `Matriz de coeficientes: $A = \\begin{pmatrix} ${a11} & ${a12} \\\\ ${a21} & ${a22} \\end{pmatrix}$ y vector independiente $B = \\begin{pmatrix} ${b1} \\\\ ${b2} \\end{pmatrix}$`,
            `Objetivo de Gauss-Jordan: transformar $[A \\mid B] \\longrightarrow [I_2 \\mid X]$ mediante operaciones elementales de fila`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: a11 === 1
                ? 'Construimos la matriz aumentada $[A \\mid B]$ (el primer pivote ya vale $1$)'
                : `Construimos $[A \\mid B]$ y normalizamos el primer pivote dividiendo la fila 1 entre $${a11}$`,
              why: 'El primer paso de Gauss-Jordan fija un $1$ principal en la posición $(1, 1)$.',
              math: `${aug(a11, a12, b1, a21, a22, b2)} \\xrightarrow{${opR1}} ${aug(1, u, r1, a21, a22, b2)}`
            },
            {
              stepNum: 2,
              action: `Hacemos cero debajo del primer pivote mediante $${opR2Elim}$`,
              why: 'Eliminar la entrada $(2, 1)$ deja la primera columna idéntica a la matriz identidad.',
              math: `${aug(1, u, r1, a21, a22, b2)} \\xrightarrow{${opR2Elim}} ${aug(1, u, r1, 0, p2, p2 * y0)}`
            },
            {
              stepNum: 3,
              action: p2 === 1
                ? 'Confirmamos que el segundo pivote ya es $1$ en la posición $(2, 2)$'
                : `Normalizamos el segundo pivote aplicando $${opR2Norm}$`,
              why: 'Dejar un $1$ en la entrada $(2, 2)$ despeja directamente la variable $y$.',
              math: `${aug(1, u, r1, 0, p2, p2 * y0)} \\xrightarrow{${opR2Norm}} ${aug(1, u, r1, 0, 1, y0)}`
            },
            {
              stepNum: 4,
              action: `Eliminamos la entrada sobre el segundo pivote con $${opR1Elim}$ para obtener RREF`,
              why: 'Al completar la matriz identidad $I_2$ en el bloque izquierdo, la columna derecha entrega $(x, y)$ directamente.',
              math: `${aug(1, u, r1, 0, 1, y0)} \\xrightarrow{${opR1Elim}} ${aug(1, 0, x0, 0, 1, y0)} \\implies x = ${x0},\\; y = ${y0}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Matriz inversa $X = A^{-1}B$',
              whenToUse: 'Muy eficiente cuando debes resolver el mismo sistema para varios vectores $B$ distintos.',
              steps: [
                `Calculamos el determinante: $\\det(A) = (${a11})(${a22}) - (${a12})(${a21}) = ${a11 * a22} - (${a12 * a21}) = ${det} \\neq 0 \\implies A$ es invertible.`,
                `Construimos la inversa: $A^{-1} = \\frac{1}{${det}}\\begin{pmatrix} ${a22} & ${-a12} \\\\ ${-a21} & ${a11} \\end{pmatrix}$.`,
                `Multiplicamos $X = A^{-1}B = \\frac{1}{${det}}\\begin{pmatrix} ${a22}(${b1}) + (${-a12})(${b2}) \\\\ (${-a21})(${b1}) + (${a11})(${b2}) \\end{pmatrix} = \\frac{1}{${det}}\\begin{pmatrix} ${det * x0} \\\\ ${det * y0} \\end{pmatrix} = \\begin{pmatrix} ${x0} \\\\ ${y0} \\end{pmatrix}$.`,
                `$\\therefore\\; (x, y) = (${x0}, ${y0})\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ sustituyendo $x = ${x0}, y = ${y0}$: $${a11}(${x0}) ${a12 >= 0 ? `+ ${a12}` : `- ${Math.abs(a12)}`}(${y0}) = ${b1}$ y $${a21}(${x0}) ${a22 >= 0 ? `+ ${a22}` : `- ${Math.abs(a22)}`}(${y0}) = ${b2} \\implies$ solución verificada ✓.`,
          finalAnswer: `$\\therefore$ $x = ${x0}$, $y = ${y0}$ (vector solución $X = \\begin{pmatrix} ${x0} \\\\ ${y0} \\end{pmatrix}$) $\\blacksquare$`
        };
      }
    },
    {
      id: 'lin-eigenvalores-2x2',
      subjectId: 'algebra-lineal',
      topicId: 'lin-3',
      topicTitle: 'Eigenvalores y Polinomio Característico',
      level: 'avanzado',
      style: 'directo',
      build(rng) {
        const l1 = rInt(rng, -4, 4);
        const delta = rPick(rng, [2, 3, 4, 5]);
        const l2 = l1 + delta;
        const mChoices = [1, 2, 3, 4].filter((v) => v !== delta);
        const m = rPick(rng, mChoices);
        const sgn = rPick(rng, [-1, 1]);
        const a = l1 + m;
        const d = l2 - m;
        const b = sgn * m;
        const c = sgn * (delta - m);
        const tr = l1 + l2;
        const det = l1 * l2;
        const polyTex = `\\lambda^2${sTerm(-tr, '\\lambda')}${sTerm(det)}`;
        const f1 = l1 === 0 ? '\\lambda' : (l1 > 0 ? `(\\lambda - ${l1})` : `(\\lambda + ${-l1})`);
        const f2 = l2 === 0 ? '\\lambda' : (l2 > 0 ? `(\\lambda - ${l2})` : `(\\lambda + ${-l2})`);
        const v1x = -sgn;
        const v1y = 1;
        return {
          style: 'directo',
          title: 'Polinomio característico y eigenvalores de una matriz $2\\times 2$',
          needsPlane: false,
          primaryMethodName: 'Método 1: Ecuación característica $\\det(A - \\lambda I) = 0$',
          statement: `Calcula el **polinomio característico** y todos los **eigenvalores** (valores propios) de la matriz: $$A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$$`,
          givenData: [
            `Matriz cuadrada $2 \\times 2$: $A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$`,
            `Condición de eigenvalor: $\\det(A - \\lambda I) = 0$`,
            `Propiedades espectrales: $\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A)$ y $\\lambda_1 \\lambda_2 = \\det(A)$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: 'Construimos la matriz $A - \\lambda I$ restando $\\lambda$ en la diagonal principal',
              why: 'Los eigenvalores son los escalares $\\lambda$ que hacen singular a $A - \\lambda I$.',
              math: `A - \\lambda I = \\begin{pmatrix} ${a} - \\lambda & ${b} \\\\ ${c} & ${d} - \\lambda \\end{pmatrix}`
            },
            {
              stepNum: 2,
              action: 'Calculamos el determinante $\\det(A - \\lambda I)$ y expandimos el polinomio característico',
              why: 'Para una matriz $2 \\times 2$, el determinante es el producto de la diagonal principal menos la secundaria.',
              math: `p(\\lambda) = (${a} - \\lambda)(${d} - \\lambda) - (${b})(${c}) = \\lambda^2${sTerm(-tr, '\\lambda')} + (${a * d}) - (${b * c}) = ${polyTex}`
            },
            {
              stepNum: 3,
              action: 'Igualamos $p(\\lambda) = 0$ y factorizamos para hallar los eigenvalores',
              why: `Buscamos dos enteros que sumen $\\operatorname{tr}(A) = ${tr}$ y multipliquen $\\det(A) = ${det}$.`,
              math: `${polyTex} = 0 \\iff ${f1}${f2} = 0 \\iff \\lambda_1 = ${l1}, \\quad \\lambda_2 = ${l2}`
            },
            {
              stepNum: 4,
              action: 'Verificamos las relaciones espectrales y exhibimos un eigenvector asociado a $\\lambda_1$',
              why: 'Confirmamos que $A\\vec{v}_1 = \\lambda_1\\vec{v}_1$ con $\\vec{v}_1 \\neq \\vec{0}$.',
              math: `A\\begin{pmatrix} ${v1x} \\\\ ${v1y} \\end{pmatrix} = \\begin{pmatrix} ${a * v1x + b * v1y} \\\\ ${c * v1x + d * v1y} \\end{pmatrix} = ${l1}\\begin{pmatrix} ${v1x} \\\\ ${v1y} \\end{pmatrix} \\implies \\lambda_1 = ${l1},\\; \\lambda_2 = ${l2}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Atajo de Traza y Determinante (Fórmulas de Vieta)',
              whenToUse: 'Permite escribir el polinomio característico de cualquier matriz $2 \\times 2$ sin desarrollar productos binomiales.',
              steps: [
                `Calculamos la traza y el determinante de $A$: $\\operatorname{tr}(A) = ${a} + (${d}) = ${tr}$ y $\\det(A) = (${a})(${d}) - (${b})(${c}) = ${det}$.`,
                `Por identidad espectral $p(\\lambda) = \\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = ${polyTex} = 0$.`,
                `Por Vieta buscamos $\\lambda_1 + \\lambda_2 = ${tr}$ y $\\lambda_1 \\lambda_2 = ${det} \\implies \\lambda_1 = ${l1}$ y $\\lambda_2 = ${l2}$.`,
                `$\\therefore\\; \\lambda_1 = ${l1},\\; \\lambda_2 = ${l2}\\;\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ $\\lambda_1 + \\lambda_2 = ${l1} + (${l2}) = ${tr} = \\operatorname{tr}(A)$ y $\\lambda_1 \\lambda_2 = (${l1})(${l2}) = ${det} = \\det(A) \\implies$ eigenvalores verificados ✓.`,
          finalAnswer: `$\\therefore$ Polinomio $p(\\lambda) = ${polyTex}$; eigenvalores $\\lambda_1 = ${l1}$ y $\\lambda_2 = ${l2}$ $\\blacksquare$`
        };
      }
    },
    {
      id: 'prob-normal-z',
      subjectId: 'probabilidad',
      topicId: 'prob-3',
      topicTitle: 'Distribución Normal y Puntaje Z',
      level: 'intermedio',
      style: 'aplicado',
      build(rng) {
        const contexts = [
          { noun: 'las calificaciones de un examen nacional', unit: 'puntos', muList: [70, 75, 80], sigList: [5, 8, 10] },
          { noun: 'el volumen de llenado de botellas en una planta', unit: 'mL', muList: [500, 600, 750], sigList: [4, 5, 10] },
          { noun: 'la duración de las baterías de un dispositivo', unit: 'horas', muList: [40, 50, 60], sigList: [4, 5, 6] },
          { noun: 'el peso de paquetes empacados automáticamente', unit: 'g', muList: [250, 300, 400], sigList: [10, 12, 15] }
        ];
        const ctx = rPick(rng, contexts);
        const mu = rPick(rng, ctx.muList);
        const sigma = rPick(rng, ctx.sigList);
        const centralPct = { 1: 68, 2: 95, 3: 99.7 };
        const halfPct = { 1: 34, 2: 47.5, 3: 49.85 };
        const tailPct = { 1: 16, 2: 2.5, 3: 0.15 };
        const mode = rPick(rng, ['right', 'left', 'interval']);

        if (mode === 'right' || mode === 'left') {
          const k = rPick(rng, [1, 2, 3]);
          const isRight = mode === 'right';
          const xVal = isRight ? mu + k * sigma : mu - k * sigma;
          const zVal = isRight ? k : -k;
          const relSym = isRight ? '>' : '<';
          const relWord = isRight ? 'supere' : 'sea menor que';
          const cP = centralPct[k];
          const hP = halfPct[k];
          const tP = tailPct[k];
          const tDec = Number((tP / 100).toFixed(4));
          const twoTails = Number((100 - cP).toFixed(1));
          return {
            style: 'aplicado',
            title: 'Distribución normal, estandarización Z y regla empírica (68–95–99.7%)',
            needsPlane: false,
            primaryMethodName: 'Método 1: Estandarización $Z = \\frac{X - \\mu}{\\sigma}$ y Regla Empírica 68–95–99.7%',
            statement: `Supón que ${ctx.noun} siguen una distribución normal $X \\sim N(\\mu = ${mu},\\; \\sigma^2 = ${sigma}^2)$ en ${ctx.unit}. Calcula el puntaje estandarizado $Z$ para $x = ${xVal}$ y estima con la **regla empírica** la probabilidad $P(X ${relSym} ${xVal})$ de que un valor elegido al azar ${relWord} $${xVal}$ ${ctx.unit}.`,
            givenData: [
              `Distribución: $X \\sim N(\\mu, \\sigma^2)$ con media $\\mu = ${mu}$ ${ctx.unit} y desviación estándar $\\sigma = ${sigma}$ ${ctx.unit}`,
              `Valor de interés: $x = ${xVal}$ ${ctx.unit}; fórmula de puntaje $Z$: $Z = \\frac{X - \\mu}{\\sigma}$`,
              `Regla empírica: $P(|Z| \\le 1) \\approx 68\\%$, $P(|Z| \\le 2) \\approx 95\\%$, $P(|Z| \\le 3) \\approx 99.7\\%$`
            ],
            detailedSteps: [
              {
                stepNum: 1,
                action: `Calculamos el puntaje estandarizado $Z$ para $x = ${xVal}$`,
                why: 'El puntaje $Z$ mide a cuántas desviaciones estándar se encuentra $x$ respecto a la media $\\mu$.',
                math: `Z = \\frac{x - \\mu}{\\sigma} = \\frac{${xVal} - ${mu}}{${sigma}} = \\frac{${xVal - mu}}{${sigma}} = ${zVal}`
              },
              {
                stepNum: 2,
                action: `Reescribimos la probabilidad en términos de la normal estándar $Z \\sim N(0, 1)$`,
                why: 'La transformación lineal preserva el sentido de la desigualdad ($\\because \\sigma = ' + sigma + ' > 0$).',
                math: `P(X ${relSym} ${xVal}) = P(Z ${relSym} ${zVal})`
              },
              {
                stepNum: 3,
                action: `Aplicamos la regla empírica para el intervalo central $[-${k}, ${k}]$`,
                why: `Entre $-${k}\\sigma$ y $+${k}\\sigma$ se concentra aproximadamente el $${cP}\\%$ de la población; el resto se reparte en las dos colas.`,
                math: `P(|Z| \\le ${k}) \\approx ${cP}\\% \\implies P(|Z| > ${k}) \\approx 100\\% - ${cP}\\% = ${twoTails}\\%`
              },
              {
                stepNum: 4,
                action: 'Dividimos entre $2$ aprovechando la simetría exacta de la campana normal',
                why: 'Las colas izquierda $P(Z < -k)$ y derecha $P(Z > k)$ tienen exactamente la misma área.',
                math: `P(Z ${relSym} ${zVal}) = \\frac{1}{2} P(|Z| > ${k}) \\approx \\frac{${twoTails}\\%}{2} = ${tP}\\% \\iff P(X ${relSym} ${xVal}) \\approx ${tDec}`
              }
            ],
            alternativeMethods: [
              {
                methodName: 'Método 2: Complemento respecto a la mitad de la curva (50% - área central media)',
                whenToUse: 'Muy práctico cuando trabajas con tablas de áreas desde la media $P(0 \\le Z \\le k)$.',
                steps: [
                  `Por simetría alrededor de la media $\\mu = ${mu}$, cada mitad de la campana acumula exactamente $50\\%$ ($0.5$).`,
                  `El área entre la media y $|z| = ${k}$ es la mitad de $${cP}\\%$: $P(0 \\le Z \\le ${k}) \\approx \\frac{${cP}\\%}{2} = ${hP}\\%$.`,
                  `Restamos del $50\\%$ de esa mitad: $P(Z ${relSym} ${zVal}) = 50\\% - P(0 \\le Z \\le ${k}) \\approx 50\\% - ${hP}\\% = ${tP}\\%$ ($\\approx ${tDec}$).`,
                  `$\\therefore\\; Z = ${zVal}$ y $P(X ${relSym} ${xVal}) \\approx ${tP}\\%$ ($${tDec}$) $\\blacksquare$`
                ]
              }
            ],
            verification: `$\\because$ $P(|Z| \\le ${k}) + 2 P(Z ${relSym} ${zVal}) \\approx ${cP}\\% + 2(${tP}\\%) = 100\\%$ y $\\mu ${zVal >= 0 ? `+ ${k}\\sigma` : `- ${k}\\sigma`} = ${xVal} \\implies$ resultado verificado ✓.`,
            finalAnswer: `$\\therefore$ $Z = ${zVal}$ y $P(X ${relSym} ${xVal}) \\approx ${tP}\\%$ ($\\approx ${tDec}$) $\\blacksquare$`
          };
        }

        // Asymmetric interval [mu - k1*sigma, mu + k2*sigma]
        const [k1, k2] = rPick(rng, [[1, 2], [2, 1], [1, 3], [2, 3]]);
        const x1 = mu - k1 * sigma;
        const x2 = mu + k2 * sigma;
        const h1 = halfPct[k1];
        const h2 = halfPct[k2];
        const ansPct = Number((h1 + h2).toFixed(2));
        const ansDec = Number((ansPct / 100).toFixed(4));
        const t1 = tailPct[k1];
        const t2 = tailPct[k2];
        return {
          style: 'aplicado',
          title: 'Probabilidad en intervalo asimétrico normal usando puntajes Z y simetría',
          needsPlane: false,
          primaryMethodName: 'Método 1: Estandarización Z y suma de semi-intervalos de la Regla Empírica',
          statement: `En una distribución normal para ${ctx.noun} con $X \\sim N(\\mu = ${mu},\\; \\sigma^2 = ${sigma}^2)$ ${ctx.unit}, calcula los puntajes $Z$ de los extremos y estima $P(${x1} \\le X \\le ${x2})$ mediante la **regla empírica**.`,
          givenData: [
            `Parámetros: $\\mu = ${mu}$ ${ctx.unit}, $\\sigma = ${sigma}$ ${ctx.unit}`,
            `Intervalo: $[x_1, x_2] = [${x1}, ${x2}]$ ${ctx.unit}`,
            `Regla empírica: $P(|Z| \\le 1) \\approx 68\\%$, $P(|Z| \\le 2) \\approx 95\\%$, $P(|Z| \\le 3) \\approx 99.7\\%$`
          ],
          detailedSteps: [
            {
              stepNum: 1,
              action: `Estandarizamos ambos extremos $x_1 = ${x1}$ y $x_2 = ${x2}$ con $Z = \\frac{X - \\mu}{\\sigma}$`,
              why: 'Expresar el intervalo en unidades de desviación estándar permite aplicar la regla empírica directamente.',
              math: `z_1 = \\frac{${x1} - ${mu}}{${sigma}} = -${k1}, \\qquad z_2 = \\frac{${x2} - ${mu}}{${sigma}} = ${k2}`
            },
            {
              stepNum: 2,
              action: 'Partimos el intervalo en la media $Z = 0$ en dos regiones adyacentes',
              why: 'Como $z_1 < 0 < z_2$, podemos descomponer el área total en la parte izquierda y la parte derecha de la media.',
              math: `P(-${k1} \\le Z \\le ${k2}) = P(-${k1} \\le Z \\le 0) + P(0 \\le Z \\le ${k2})`
            },
            {
              stepNum: 3,
              action: 'Calculamos cada semi-área dividiendo entre $2$ el porcentaje central correspondiente',
              why: 'La campana normal es simétrica respecto a $Z = 0$, por lo que cada mitad vale exactamente la mitad del intervalo $[-k, k]$.',
              math: `P(-${k1} \\le Z \\le 0) \\approx \\frac{${centralPct[k1]}\\%}{2} = ${h1}\\%, \\qquad P(0 \\le Z \\le ${k2}) \\approx \\frac{${centralPct[k2]}\\%}{2} = ${h2}\\%`
            },
            {
              stepNum: 4,
              action: 'Sumamos ambas semi-probabilidades para estimar $P(x_1 \\le X \\le x_2)$',
              why: 'Los dos subintervalos son disjuntos salvo un punto de medida nula ($Z = 0$).',
              math: `P(${x1} \\le X \\le ${x2}) \\approx ${h1}\\% + ${h2}\\% = ${ansPct}\\% \\iff P(${x1} \\le X \\le ${x2}) \\approx ${ansDec}`
            }
          ],
          alternativeMethods: [
            {
              methodName: 'Método 2: Complemento restando las dos colas exteriores',
              whenToUse: 'Excelente verificación independiente: el área interior equivale al $100\\%$ menos las dos colas que quedan fuera.',
              steps: [
                `Las colas exteriores son $P(Z < -${k1}) \\approx \\frac{100\\% - ${centralPct[k1]}\\%}{2} = ${t1}\\%$ y $P(Z > ${k2}) \\approx \\frac{100\\% - ${centralPct[k2]}\\%}{2} = ${t2}\\%$.`,
                `Por la regla del complemento: $P(-${k1} \\le Z \\le ${k2}) = 100\\% - P(Z < -${k1}) - P(Z > ${k2}) \\approx 100\\% - ${t1}\\% - ${t2}\\% = ${ansPct}\\%$.`,
                `$\\therefore\\; P(${x1} \\le X \\le ${x2}) \\approx ${ansPct}\\%$ ($${ansDec}$) $\\blacksquare$`
              ]
            }
          ],
          verification: `$\\because$ las tres regiones suman $${t1}\\% + ${ansPct}\\% + ${t2}\\% = 100\\%$ y $z_1 = -${k1}, z_2 = ${k2} \\implies$ estimación verificada ✓.`,
          finalAnswer: `$\\therefore$ $z_1 = -${k1}$, $z_2 = ${k2}$ y $P(${x1} \\le X \\le ${x2}) \\approx ${ansPct}\\%$ ($\\approx ${ansDec}$) $\\blacksquare$`
        };
      }
    }
  ];

  const SUBJECT_LABELS = {
    todos: 'Mixto (Todas las 13 Materias)',
    'notacion-matematica': 'Notación y Expresiones Matemáticas',
    aritmetica: 'Aritmética',
    algebra: 'Álgebra',
    geometria: 'Geometría Euclidiana',
    'geometria-analitica': 'Geometría Analítica y Cónicas',
    trigonometria: 'Trigonometría',
    funciones: 'Funciones',
    limites: 'Límites',
    derivadas: 'Derivadas y Cálculo Geométrico',
    integrales: 'Integrales y Volúmenes/Áreas',
    calculo: 'Cálculo Avanzado (Series, Multivariable, EDO)',
    'algebra-lineal': 'Álgebra Lineal y Vectores',
    probabilidad: 'Probabilidad y Estadística'
  };

  const FORMAL_NOTATION_LEGEND = [
    { symbol: '⇒', latex: '\\implies', meaning: 'Entonces / implica', usage: 'Conectar un paso deductivo con el siguiente sin encadenar signos «=» falsos' },
    { symbol: '⇔', latex: '\\iff', meaning: 'Si y solo si (equivalencia)', usage: 'Unir ecuaciones o condiciones equivalentes en ambos sentidos' },
    { symbol: '∴', latex: '\\therefore', meaning: 'Por lo tanto', usage: 'Introducir la conclusión o resultado final del procedimiento' },
    { symbol: '∵', latex: '\\because', meaning: 'Porque / dado que', usage: 'Justificar un paso citando una hipótesis, teorema o comprobación' },
    { symbol: '→', latex: '\\to', meaning: 'Tiende a / mapea a', usage: 'Expresar tendencias en límites o correspondencia en funciones' },
    { symbol: '≈', latex: '\\approx', meaning: 'Aproximadamente igual', usage: 'Indicar aproximaciones decimales o porcentajes redondeados' },
    { symbol: '■', latex: '\\blacksquare', meaning: 'Fin de demostración / resolución', usage: 'Cerrar formalmente el desarrollo o verificación concluida' }
  ];

  function ensureFormalFinalAnswer(raw) {
    let text = String(raw || '').trim();
    if (!text) return '';
    if (!text.includes('\\therefore')) {
      text = `$\\therefore$ ${text}`;
    }
    if (!text.includes('\\blacksquare')) {
      text = `${text} $\\blacksquare$`;
    }
    return text;
  }

  function ensureFormalVerification(raw) {
    let text = String(raw || '').trim();
    if (!text) return '';
    if (!text.includes('\\because') && !text.includes('\\implies') && !text.includes('\\therefore')) {
      text = `$\\because$ ${text}`;
    }
    return text;
  }

  /* ------------------------------------------------------------------------
     3. Generador de Series Reproducibles de 30 Ejercicios
     ------------------------------------------------------------------------ */
  function inferTemplateStyle(tpl) {
    if (tpl.style === 'directo' || tpl.style === 'aplicado') return tpl.style;
    const verbalIds = new Set(['geo-pitagoras-area', 'trig-ley-cosenos', 'prob-bayes-condicional', 'prob-binomial', 'prob-estadistica-descriptiva']);
    return verbalIds.has(tpl.id) ? 'aplicado' : 'directo';
  }

  function generateWorksheetPool(options = {}) {
    const subjectId = options.subjectId || 'todos';
    const topicId = options.topicId || 'todos';
    const difficulty = options.difficulty || 'progresiva'; // 'progresiva' | 'basico' | 'intermedio' | 'avanzado'
    const styleFilter = options.styleFilter || 'todos';    // 'todos' | 'directo' | 'aplicado'
    const count = Math.max(1, Math.min(30, Number(options.count) || 30));
    const seed = (Number(options.seed) >>> 0) || 4821;
    const rng = createRng(seed);

    let eligible = TEMPLATES.filter((t) => {
      if (subjectId !== 'todos' && t.subjectId !== subjectId) return false;
      if (topicId !== 'todos' && t.topicId !== topicId) return false;
      return true;
    });

    if (!eligible.length && subjectId !== 'todos') {
      eligible = TEMPLATES.filter((t) => t.subjectId === subjectId);
    }
    if (!eligible.length) {
      eligible = TEMPLATES.slice();
    }

    if (styleFilter === 'directo' || styleFilter === 'aplicado') {
      const byStyle = eligible.filter((t) => inferTemplateStyle(t) === styleFilter);
      if (byStyle.length) eligible = byStyle;
    }

    if (difficulty !== 'progresiva' && difficulty !== 'todos') {
      const byDiff = eligible.filter((t) => t.level === difficulty);
      if (byDiff.length) eligible = byDiff;
    }

    const levelRank = { basico: 0, intermedio: 1, avanzado: 2 };
    const seenStatements = new Set();
    const results = [];
    let guard = 0;

    while (results.length < count && guard < count * 40) {
      guard++;
      const tpl = eligible[(results.length + Math.floor(rng() * eligible.length)) % eligible.length];
      const built = tpl.build(rng);
      if (!built || !built.statement) continue;
      if (seenStatements.has(built.statement) && guard < count * 25) continue;
      seenStatements.add(built.statement);

      results.push({
        id: `ws-${seed}-${results.length + 1}`,
        index: results.length + 1,
        templateId: tpl.id,
        style: built.style || inferTemplateStyle(tpl),
        subjectId: tpl.subjectId,
        subjectName: SUBJECT_LABELS[tpl.subjectId] || tpl.subjectId,
        topicId: tpl.topicId,
        topicTitle: tpl.topicTitle,
        level: built.level || tpl.level,
        title: built.title,
        needsPlane: Boolean(built.needsPlane),
        primaryMethodName: built.primaryMethodName || 'Método 1: Procedimiento estándar paso a paso',
        alternativeMethods: Array.isArray(built.alternativeMethods) ? built.alternativeMethods : [],
        statement: built.statement,
        givenData: Array.isArray(built.givenData) ? built.givenData : [],
        detailedSteps: Array.isArray(built.detailedSteps) ? built.detailedSteps : [],
        verification: ensureFormalVerification(built.verification),
        finalAnswer: ensureFormalFinalAnswer(built.finalAnswer)
      });
    }

    if (difficulty === 'progresiva') {
      results.sort((a, b) => (levelRank[a.level] ?? 1) - (levelRank[b.level] ?? 1));
    }

    results.forEach((ex, idx) => {
      ex.index = idx + 1;
      ex.id = `ws-${seed}-${idx + 1}`;
    });

    return {
      seed,
      seriesCode: `SERIE-${String(seed % 10000).padStart(4, '0')}`,
      subjectId,
      topicId,
      difficulty,
      styleFilter,
      exercises: results
    };
  }

  /* ------------------------------------------------------------------------
     4. Paginación Exacta (Ejercicios: 1/2/4/6/8 · Solucionario: MÁX. 1 o 2)
     ------------------------------------------------------------------------ */
  const ALLOWED_EXERCISE_PER_PAGE = [1, 2, 4, 6, 8];
  const ALLOWED_SOLUTION_PER_PAGE = [1, 2];

  function normalizeExercisePerPage(val) {
    const n = Number(val);
    return ALLOWED_EXERCISE_PER_PAGE.includes(n) ? n : 4;
  }

  function normalizeSolutionPerPage(val) {
    const n = Number(val);
    return ALLOWED_SOLUTION_PER_PAGE.includes(n) ? n : 2;
  }

  function chunkArray(items, size) {
    const list = Array.isArray(items) ? items : [];
    const perPage = Math.max(1, Number(size) || 1);
    const pages = [];
    for (let i = 0; i < list.length; i += perPage) {
      pages.push(list.slice(i, i + perPage));
    }
    return pages;
  }

  function paginateExercises(exercises, perPage = 4) {
    const safePerPage = normalizeExercisePerPage(perPage);
    return {
      perPage: safePerPage,
      pages: chunkArray(exercises, safePerPage)
    };
  }

  function paginateSolutions(exercises, perPage = 2) {
    const safePerPage = normalizeSolutionPerPage(perPage);
    return {
      perPage: safePerPage,
      pages: chunkArray(exercises, safePerPage)
    };
  }

  /* ------------------------------------------------------------------------
     5. Tamaños de Página (Carta, A4, Oficio) y Hojas Milimétricas Exactas
     ------------------------------------------------------------------------ */
  const PAGE_SIZES = {
    letter: {
      id: 'letter',
      label: 'Carta (Letter)',
      dimsLabel: '215.9 × 279.4 mm',
      cssPageSize: 'letter portrait',
      pageW: 215.9,
      pageH: 279.4,
      marginMm: 10,
      usableW: 190,
      usableH: 248,
      usableHWithHeader: 222
    },
    a4: {
      id: 'a4',
      label: 'A4 (ISO 216)',
      dimsLabel: '210 × 297 mm',
      cssPageSize: 'A4 portrait',
      pageW: 210,
      pageH: 297,
      marginMm: 10,
      usableW: 190,
      usableH: 266,
      usableHWithHeader: 240
    },
    oficio: {
      id: 'oficio',
      label: 'Oficio (Legal)',
      dimsLabel: '215.9 × 355.6 mm',
      cssPageSize: '215.9mm 355.6mm',
      pageW: 215.9,
      pageH: 355.6,
      marginMm: 10,
      usableW: 190,
      usableH: 324,
      usableHWithHeader: 298
    }
  };

  function getPageSizeSpec(sizeId) {
    return PAGE_SIZES[sizeId] || PAGE_SIZES.letter;
  }

  const MILLIMETER_THEMES = {
    verde: {
      label: 'Verde Ingeniería',
      mm1: '#dcfce7',
      mm5: '#86efac',
      mm10: '#16a34a',
      axis: '#14532d'
    },
    azul: {
      label: 'Azul Cian Técnico',
      mm1: '#e0f2fe',
      mm5: '#7dd3fc',
      mm10: '#0284c7',
      axis: '#0c4a6e'
    },
    naranja: {
      label: 'Naranja Milimétrico',
      mm1: '#ffedd5',
      mm5: '#fdba74',
      mm10: '#ea580c',
      axis: '#7c2d12'
    },
    grafito: {
      label: 'Gris Grafito (Ahorro B/N)',
      mm1: '#e2e8f0',
      mm5: '#94a3b8',
      mm10: '#475569',
      axis: '#0f172a'
    },
    negro: {
      label: 'Negro Clásico',
      mm1: '#d4d4d8',
      mm5: '#71717a',
      mm10: '#18181b',
      axis: '#000000'
    }
  };

  const MILLIMETER_TYPES = [
    { id: 'classic', label: 'Milimétrica Clásica (1 mm / 5 mm / 1 cm)', desc: 'Cuadrícula milimétrica de precisión completa.' },
    { id: 'cartesian', label: 'Milimétrica + Plano Cartesiano', desc: 'Cuadrícula milimétrica con ejes X, Y centrados y numeración.' },
    { id: 'quad-cartesian', label: '4 Planos Cartesianos Milimétricos (2×2)', desc: 'Cuatro planos independientes ideales para graficar 4 cónicas o funciones.' },
    { id: 'polar', label: 'Hoja Polar Milimétrica', desc: 'Círculos concéntricos cada 5 mm y rayos cada 15° (π/12).' },
    { id: 'isometric', label: 'Hoja Isométrica 3D', desc: 'Malla a 30° y 150° para dibujar vectores en ℝ³ y sólidos.' }
  ];

  const MILLIMETER_REGIONS = [
    { id: 'half-top', label: 'Mitad superior (cálculos abajo)', desc: 'Cuadrícula en la mitad superior y zona libre para desarrollo debajo.' },
    { id: 'half-bottom', label: 'Mitad inferior (enunciado arriba)', desc: 'Zona libre para planteamiento arriba y cuadrícula debajo.' },
    { id: 'centered-box', label: 'Recuadro central (12 × 12 cm)', desc: 'Área milimétrica cuadrada centrada con espacio perimetral para notas.' },
    { id: 'custom', label: 'Tamaño personalizado (cm)', desc: 'Define el ancho y alto exactos en centímetros de la zona milimétrica.' }
  ];

  function buildCartesianAxesOverlay(cx, cy, x0, y0, w, h, stepCm, axisColor) {
    const parts = [];
    parts.push(`<line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}" stroke="${axisColor}" stroke-width="0.45" />`);
    parts.push(`<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${axisColor}" stroke-width="0.45" />`);
    parts.push(`<polygon points="${x0 + w},${cy} ${x0 + w - 2.2},${cy - 1.1} ${x0 + w - 2.2},${cy + 1.1}" fill="${axisColor}" />`);
    parts.push(`<polygon points="${cx},${y0} ${cx - 1.1},${y0 + 2.2} ${cx + 1.1},${y0 + 2.2}" fill="${axisColor}" />`);
    parts.push(`<text x="${x0 + w - 3.5}" y="${cy - 2.2}" font-size="3.2" font-weight="700" font-family="sans-serif" fill="${axisColor}">x</text>`);
    parts.push(`<text x="${cx + 2.2}" y="${y0 + 3.8}" font-size="3.2" font-weight="700" font-family="sans-serif" fill="${axisColor}">y</text>`);
    const maxColsLeft = Math.floor((cx - x0 - 4) / stepCm);
    const maxColsRight = Math.floor((x0 + w - cx - 4) / stepCm);
    for (let i = -maxColsLeft; i <= maxColsRight; i++) {
      if (i === 0) continue;
      const tx = cx + i * stepCm;
      parts.push(`<line x1="${tx}" y1="${cy - 1.1}" x2="${tx}" y2="${cy + 1.1}" stroke="${axisColor}" stroke-width="0.35" />`);
      parts.push(`<text x="${tx}" y="${cy + 3.6}" text-anchor="middle" font-size="2.3" font-family="sans-serif" fill="${axisColor}">${i}</text>`);
    }
    const maxRowsDown = Math.floor((y0 + h - cy - 4) / stepCm);
    const maxRowsUp = Math.floor((cy - y0 - 4) / stepCm);
    for (let j = -maxRowsDown; j <= maxRowsUp; j++) {
      if (j === 0) continue;
      const ty = cy - j * stepCm;
      parts.push(`<line x1="${cx - 1.1}" y1="${ty}" x2="${cx + 1.1}" y2="${ty}" stroke="${axisColor}" stroke-width="0.35" />`);
      parts.push(`<text x="${cx - 2.0}" y="${ty + 0.8}" text-anchor="end" font-size="2.3" font-family="sans-serif" fill="${axisColor}">${j}</text>`);
    }
    return parts.join('');
  }

  function buildLocalMillimeterPatterns(uid, pal) {
    return `
      <defs>
        <pattern id="${uid}-local-1" width="1" height="1" patternUnits="userSpaceOnUse" x="0" y="0">
          <path d="M 1 0 L 0 0 0 1" fill="none" stroke="${pal.mm1}" stroke-width="0.14" />
        </pattern>
        <pattern id="${uid}-local-5" width="5" height="5" patternUnits="userSpaceOnUse" x="0" y="0">
          <rect width="5" height="5" fill="url(#${uid}-local-1)" />
          <path d="M 5 0 L 0 0 0 5" fill="none" stroke="${pal.mm5}" stroke-width="0.22" />
        </pattern>
        <pattern id="${uid}-local-10" width="10" height="10" patternUnits="userSpaceOnUse" x="0" y="0">
          <rect width="10" height="10" fill="url(#${uid}-local-5)" />
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="${pal.mm10}" stroke-width="0.34" />
        </pattern>
      </defs>
    `;
  }

  function renderMillimeterDesignInBox(type, uid, pal, bx, by, bw, bh) {
    if (type === 'classic') {
      return `
        <g class="ws-classic-group" transform="translate(${bx}, ${by})" data-grid-x="${bx}" data-grid-y="${by}" data-grid-w="${bw}" data-grid-h="${bh}">
          <rect x="0" y="0" width="${bw}" height="${bh}" fill="url(#${uid}-local-10)" stroke="${pal.mm10}" stroke-width="0.5" />
        </g>
      `;
    }

    if (type === 'cartesian') {
      // Snap to EVEN multiples of 10 mm (20 mm) so midpoint falls squarely on a major 10 mm line
      const gw = Math.max(20, Math.floor(bw / 20) * 20);
      const gh = Math.max(20, Math.floor(bh / 20) * 20);
      const gx = bx + (bw - gw) / 2;
      const gy = by + (bh - gh) / 2;
      const cx = gw / 2;
      const cy = gh / 2;
      const originX = gx + cx;
      const originY = gy + cy;
      return `
        <g class="ws-cartesian-group" transform="translate(${gx}, ${gy})" data-grid-x="${gx}" data-grid-y="${gy}" data-grid-w="${gw}" data-grid-h="${gh}" data-origin-x="${originX}" data-origin-y="${originY}">
          <rect x="0" y="0" width="${gw}" height="${gh}" fill="url(#${uid}-local-10)" stroke="${pal.mm10}" stroke-width="0.5" />
          ${buildCartesianAxesOverlay(cx, cy, 0, 0, gw, gh, 10, pal.axis)}
        </g>
      `;
    }

    if (type === 'quad-cartesian') {
      const gap = (bw < 110 || bh < 110) ? 6 : 8;
      // Snap each sub-plane to EVEN multiples of 10 mm (20 mm) for 0.00 mm axis & grid alignment
      const cw = Math.max(20, Math.floor(((bw - gap) / 2) / 20) * 20);
      const ch = Math.max(20, Math.floor(((bh - gap) / 2) / 20) * 20);
      const padX = (bw - (2 * cw + gap)) / 2;
      const padY = (bh - (2 * ch + gap)) / 2;
      const boxes = [
        { x: bx + padX, y: by + padY, label: 'Gráfica 1' },
        { x: bx + padX + cw + gap, y: by + padY, label: 'Gráfica 2' },
        { x: bx + padX, y: by + padY + ch + gap, label: 'Gráfica 3' },
        { x: bx + padX + cw + gap, y: by + padY + ch + gap, label: 'Gráfica 4' }
      ];
      return boxes.map((b) => {
        const cx = cw / 2;
        const cy = ch / 2;
        const originX = b.x + cx;
        const originY = b.y + cy;
        return `
          <g class="ws-quad-cell" transform="translate(${b.x}, ${b.y})" data-cell-x="${b.x}" data-cell-y="${b.y}" data-cell-w="${cw}" data-cell-h="${ch}" data-origin-x="${originX}" data-origin-y="${originY}">
            <rect x="0" y="0" width="${cw}" height="${ch}" fill="url(#${uid}-local-10)" stroke="${pal.mm10}" stroke-width="0.45" />
            ${buildCartesianAxesOverlay(cx, cy, 0, 0, cw, ch, 10, pal.axis)}
            <text x="2.5" y="4.2" font-size="2.6" font-weight="700" font-family="sans-serif" fill="${pal.axis}">${b.label}</text>
          </g>
        `;
      }).join('');
    }

    if (type === 'polar') {
      const cx = bx + bw / 2;
      const cy = by + bh / 2;
      const maxR = Math.max(16, Math.floor((Math.min(bw, bh) / 2 - 9) / 4) * 4);
      const rings = [];
      for (let r = 4; r <= maxR; r += 4) {
        const isMajor = r % 20 === 0;
        rings.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${isMajor ? pal.mm10 : pal.mm5}" stroke-width="${isMajor ? 0.34 : 0.18}" />`);
        if (isMajor) {
          rings.push(`<text x="${cx + r + 1.2}" y="${cy - 1.2}" font-size="2.3" font-family="sans-serif" fill="${pal.axis}">${r / 20}</text>`);
        }
      }
      const rays = [];
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const x2 = cx + maxR * Math.cos(rad);
        const y2 = cy - maxR * Math.sin(rad);
        const isAxis = deg % 90 === 0;
        const isMajor = deg % 30 === 0;
        rays.push(`<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${isAxis ? pal.axis : (isMajor ? pal.mm10 : pal.mm5)}" stroke-width="${isAxis ? 0.42 : (isMajor ? 0.25 : 0.15)}" />`);
        if (isMajor) {
          const lx = cx + (maxR + 4.2) * Math.cos(rad);
          const ly = cy - (maxR + 4.2) * Math.sin(rad) + 1;
          rays.push(`<text x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" text-anchor="middle" font-size="2.3" font-weight="700" font-family="sans-serif" fill="${pal.axis}">${deg}°</text>`);
        }
      }
      return `
        <g class="ws-polar-group" data-box-x="${bx}" data-box-y="${by}" data-box-w="${bw}" data-box-h="${bh}" data-origin-x="${cx}" data-origin-y="${cy}" data-max-r="${maxR}">
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#ffffff" stroke="${pal.mm10}" stroke-width="0.45" />
          ${rings.join('')}
          ${rays.join('')}
          <circle cx="${cx}" cy="${cy}" r="0.9" fill="${pal.axis}" />
        </g>
      `;
    }

    if (type === 'isometric') {
      const step = 8;
      const lines = [];
      const dx = step * Math.cos(Math.PI / 6);
      const tan30 = Math.tan(Math.PI / 6);
      const cx = bx + bw / 2;
      const cy = by + bh / 2;
      const kMax = Math.ceil((bw / 2) / dx) + 1;
      for (let k = -kMax; k <= kMax; k++) {
        const x = cx + k * dx;
        if (x >= bx - 0.01 && x <= bx + bw + 0.01) {
          lines.push(`<line x1="${x.toFixed(2)}" y1="${by}" x2="${x.toFixed(2)}" y2="${by + bh}" stroke="${pal.mm5}" stroke-width="0.2" />`);
        }
      }
      const halfSpanY = (bw / 2) * tan30;
      const mMax = Math.ceil((bh / 2 + halfSpanY) / step) + 2;
      for (let m = -mMax; m <= mMax; m++) {
        const yMid = cy + m * step;
        lines.push(`<line x1="${bx}" y1="${(yMid - halfSpanY).toFixed(2)}" x2="${bx + bw}" y2="${(yMid + halfSpanY).toFixed(2)}" stroke="${pal.mm5}" stroke-width="0.2" />`);
        lines.push(`<line x1="${bx}" y1="${(yMid + halfSpanY).toFixed(2)}" x2="${bx + bw}" y2="${(yMid - halfSpanY).toFixed(2)}" stroke="${pal.mm5}" stroke-width="0.2" />`);
      }
      const axLen = Math.min(40, Math.min(bw, bh) * 0.34);
      const axes3d = `
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - axLen}" stroke="${pal.axis}" stroke-width="0.45" />
        <line x1="${cx}" y1="${cy}" x2="${(cx - axLen * Math.cos(Math.PI / 6)).toFixed(2)}" y2="${(cy + axLen * 0.5).toFixed(2)}" stroke="${pal.axis}" stroke-width="0.45" />
        <line x1="${cx}" y1="${cy}" x2="${(cx + axLen * Math.cos(Math.PI / 6)).toFixed(2)}" y2="${(cy + axLen * 0.5).toFixed(2)}" stroke="${pal.axis}" stroke-width="0.45" />
        <text x="${cx + 1.8}" y="${cy - axLen + 2}" font-size="3.2" font-weight="700" font-family="sans-serif" fill="${pal.axis}">z</text>
        <text x="${(cx - axLen * Math.cos(Math.PI / 6) - 3).toFixed(2)}" y="${(cy + axLen * 0.5 + 2).toFixed(2)}" font-size="3.2" font-weight="700" font-family="sans-serif" fill="${pal.axis}">x</text>
        <text x="${(cx + axLen * Math.cos(Math.PI / 6) + 1.5).toFixed(2)}" y="${(cy + axLen * 0.5 + 2).toFixed(2)}" font-size="3.2" font-weight="700" font-family="sans-serif" fill="${pal.axis}">y</text>
      `;
      return `
        <g class="ws-isometric-group" data-box-x="${bx}" data-box-y="${by}" data-box-w="${bw}" data-box-h="${bh}" data-origin-x="${cx}" data-origin-y="${cy}">
          <clipPath id="${uid}-clip"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" /></clipPath>
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#ffffff" stroke="${pal.mm10}" stroke-width="0.5" />
          <g clip-path="url(#${uid}-clip)">${lines.join('')}</g>
          ${axes3d}
        </g>
      `;
    }

    return '';
  }

  function buildMillimeterSheetSvg(options = {}) {
    const type = MILLIMETER_TYPES.some((t) => t.id === options.type) ? options.type : 'classic';
    const colorKey = MILLIMETER_THEMES[options.color] ? options.color : 'verde';
    const pal = MILLIMETER_THEMES[colorKey];
    const sizeSpec = getPageSizeSpec(options.pageSize || 'letter');
    const hasHeader = options.hasHeader !== false;
    const coverage = options.coverage === 'region' ? 'region' : 'full';
    const regionPreset = MILLIMETER_REGIONS.some((r) => r.id === options.regionPreset) ? options.regionPreset : 'half-top';

    const W = sizeSpec.usableW;
    const H = hasHeader ? sizeSpec.usableHWithHeader : sizeSpec.usableH;
    const uid = `mm-${type}-${colorKey}-${sizeSpec.id}-${coverage}-${regionPreset}`;

    // Determinar rectángulo objetivo de la cuadrícula (centrado exacto a 0.00 mm)
    let bx = 0;
    let by = 0;
    let bw = W;
    let bh = H;
    let notesZoneSvg = '';

    if (coverage === 'region') {
      if (regionPreset === 'half-top') {
        bw = Math.floor(W / 10) * 10;
        bh = Math.floor((H * 0.48) / 10) * 10;
        bx = (W - bw) / 2;
        by = 0;
        const ny = bh + 6;
        const nh = H - ny;
        notesZoneSvg = `
          <rect x="0" y="${ny}" width="${W}" height="${nh}" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="0.35" stroke-dasharray="2 2" />
          <text x="4" y="${ny + 5.5}" font-size="2.8" font-weight="700" font-family="sans-serif" fill="#475569">Espacio para cálculos, tabla de valores y procedimiento:</text>
        `;
      } else if (regionPreset === 'half-bottom') {
        bw = Math.floor(W / 10) * 10;
        bh = Math.floor((H * 0.48) / 10) * 10;
        bx = (W - bw) / 2;
        by = H - bh;
        const nh = by - 6;
        notesZoneSvg = `
          <rect x="0" y="0" width="${W}" height="${nh}" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="0.35" stroke-dasharray="2 2" />
          <text x="4" y="5.5" font-size="2.8" font-weight="700" font-family="sans-serif" fill="#475569">Enunciado, datos y tabla de tabulación:</text>
        `;
      } else if (regionPreset === 'centered-box') {
        bw = Math.min(120, Math.floor(W / 10) * 10);
        bh = Math.min(120, Math.floor(H / 10) * 10);
        bx = (W - bw) / 2;
        by = (H - bh) / 2;
        notesZoneSvg = `
          <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.35" />
          <text x="4" y="5.5" font-size="2.6" font-weight="700" font-family="sans-serif" fill="#64748b">Zona milimétrica centrada (${bw / 10} × ${bh / 10} cm) · Espacio libre alrededor para anotaciones</text>
        `;
      } else {
        // custom width & height in cm
        const reqWmm = Math.round(Math.max(60, Math.min(W, (Number(options.customWidthCm) || 14) * 10)) / 5) * 5;
        const reqHmm = Math.round(Math.max(60, Math.min(H, (Number(options.customHeightCm) || 12) * 10)) / 5) * 5;
        bw = reqWmm;
        bh = reqHmm;
        bx = (W - bw) / 2;
        by = 6;
        const ny = by + bh + 6;
        const remH = H - ny;
        notesZoneSvg = `
          <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.35" />
          <text x="${bx}" y="4.2" font-size="2.5" font-weight="700" font-family="sans-serif" fill="#64748b">Área milimétrica personalizada: ${(bw / 10).toFixed(1)} cm × ${(bh / 10).toFixed(1)} cm (${sizeSpec.label})</text>
          ${remH > 20 ? `
            <rect x="2" y="${ny}" width="${W - 4}" height="${remH - 2}" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="0.32" stroke-dasharray="2 2" />
            <text x="5" y="${ny + 5.2}" font-size="2.6" font-weight="700" font-family="sans-serif" fill="#475569">Notas y procedimiento:</text>
          ` : ''}
        `;
      }
    }

    const defs = buildLocalMillimeterPatterns(uid, pal);
    const gridBody = renderMillimeterDesignInBox(type, uid, pal, bx, by, bw, bh);

    return `<svg class="ws-milli-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm" data-page-size="${sizeSpec.id}" data-coverage="${coverage}" data-box-x="${bx}" data-box-y="${by}" data-box-w="${bw}" data-box-h="${bh}" role="img" aria-label="Hoja milimétrica ${type} ${sizeSpec.label}">${defs}${notesZoneSvg}${gridBody}</svg>`;
  }

  function buildMiniPlaneSvg() {
    const size = 110;
    const mid = size / 2;
    const step = 11;
    const grid = [];
    for (let p = step; p < size; p += step) {
      grid.push(`<line x1="${p}" y1="0" x2="${p}" y2="${size}" stroke="#e2e8f0" stroke-width="0.7" />`);
      grid.push(`<line x1="0" y1="${p}" x2="${size}" y2="${p}" stroke="#e2e8f0" stroke-width="0.7" />`);
    }
    return `
      <svg class="ws-mini-plane-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <rect x="0" y="0" width="${size}" height="${size}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        ${grid.join('')}
        <line x1="0" y1="${mid}" x2="${size}" y2="${mid}" stroke="#475569" stroke-width="1.2" />
        <line x1="${mid}" y1="0" x2="${mid}" y2="${size}" stroke="#475569" stroke-width="1.2" />
        <text x="${size - 8}" y="${mid - 3}" font-size="8" font-family="sans-serif" fill="#334155">x</text>
        <text x="${mid + 3}" y="9" font-size="8" font-family="sans-serif" fill="#334155">y</text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Plantilla Estructurada de Hoja de Procedimiento Paso a Paso
     ------------------------------------------------------------------------ */
  function buildProcedureBlockHtml(blockIdx, opts) {
    const stepsCount = [4, 6, 8].includes(Number(opts.stepsCount)) ? Number(opts.stepsCount) : 6;
    const workBg = ['grid', 'lined', 'blank'].includes(opts.workBg) ? opts.workBg : 'grid';
    const showJustification = opts.showJustification !== false;
    const showSketch = Boolean(opts.showSketch);
    const showCheck = opts.showCheck !== false;
    const isCompact = Number(opts.perPage) === 2;
    const stepsToDraw = isCompact ? Math.min(4, stepsCount) : stepsCount;

    const rowsHtml = [];
    for (let s = 1; s <= stepsToDraw; s++) {
      rowsHtml.push(`
        <div class="ws-proc-step-row ${showJustification ? 'has-just' : 'no-just'}">
          <div class="ws-proc-step-num">Paso ${s}</div>
          <div class="ws-proc-step-work ws-workarea-${workBg}"></div>
          ${showJustification ? '<div class="ws-proc-step-just"><span class="ws-proc-just-hint">Propiedad / ¿Qué se hizo?</span></div>' : ''}
        </div>
      `);
    }

    return `
      <article class="ws-proc-block ${isCompact ? 'is-compact' : ''}">
        <div class="ws-proc-problem-bar">
          <span class="ws-ex-num">Ejercicio #${blockIdx}</span>
          <span class="ws-proc-inline-field"><span>Tema / Método:</span><span class="ws-blank-line"></span></span>
        </div>

        <div class="ws-proc-section ws-proc-enunciado">
          <div class="ws-proc-sec-label">1. Planteamiento / Expresión matemática a resolver</div>
          <div class="ws-proc-enunciado-box ws-workarea-${workBg === 'grid' ? 'lined' : workBg}"></div>
        </div>

        <div class="ws-proc-two-col">
          <div class="ws-proc-section">
            <div class="ws-proc-sec-label">2. Datos conocidos e incógnita</div>
            <div class="ws-proc-small-box ws-workarea-lined"></div>
          </div>
          <div class="ws-proc-section">
            <div class="ws-proc-sec-label">3. Fórmulas, teoremas o regla a aplicar</div>
            <div class="ws-proc-small-box ws-workarea-lined"></div>
          </div>
        </div>

        <div class="ws-proc-section ws-proc-steps-wrap">
          <div class="ws-proc-steps-head ${showJustification ? 'has-just' : 'no-just'}">
            <span>Paso</span>
            <span>4. Desarrollo algebraico / cálculo paso a paso</span>
            ${showJustification ? '<span>Justificación / Regla aplicada</span>' : ''}
          </div>
          <div class="ws-proc-steps-list">
            ${rowsHtml.join('')}
          </div>
        </div>

        <div class="ws-proc-bottom-grid ${showSketch ? 'has-sketch' : ''}">
          ${showSketch ? `
            <div class="ws-proc-section ws-proc-sketch-sec">
              <div class="ws-proc-sec-label">Gráfica / Esquema auxiliar</div>
              <div class="ws-proc-sketch-box">${buildMiniPlaneSvg()}</div>
            </div>
          ` : ''}
          <div class="ws-proc-bottom-right">
            ${showCheck ? `
              <div class="ws-proc-section">
                <div class="ws-proc-sec-label">5. Comprobación / Verificación del resultado</div>
                <div class="ws-proc-verify-box ws-workarea-lined"></div>
              </div>
            ` : ''}
            <div class="ws-proc-final-box">
              <strong>Respuesta Final:</strong>
              <span class="ws-answer-blank"></span>
              <span class="ws-proc-check-pills">☐ Comprendido &nbsp; ☐ Repasar</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function buildProcedureSheetsHtml(options = {}) {
    const sizeSpec = getPageSizeSpec(options.pageSize || 'letter');
    const perPage = Number(options.perPage) === 2 ? 2 : 1;
    const copies = Math.max(1, Math.min(8, Number(options.copies) || 1));
    const appName = options.appName || ((ns.Version && ns.Version.APP_NAME) || 'MateTic');
    const title = (options.customTitle && String(options.customTitle).trim()) || 'Hoja Estructurada de Procedimiento Paso a Paso';
    const showHeader = options.showStudentHeader !== false;

    const fmtSym = (sym, tex) => (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function')
      ? ns.MathRenderer.formatRichText(`$${tex}$`)
      : sym;
    const notationStripHtml = `
      <div class="ws-proc-notation-strip" aria-label="Referencia rápida de conectores matemáticos formales">
        <strong>Conectores formales:</strong>
        <span>${fmtSym('⇒', '\\implies')} entonces</span> ·
        <span>${fmtSym('⇔', '\\iff')} si y solo si</span> ·
        <span>${fmtSym('∴', '\\therefore')} por lo tanto</span> ·
        <span>${fmtSym('∵', '\\because')} porque</span> ·
        <span>${fmtSym('→', '\\to')} tiende a</span> ·
        <span>${fmtSym('≈', '\\approx')} aprox.</span> ·
        <span>${fmtSym('■', '\\blacksquare')} fin</span>
      </div>
    `;

    const pages = [];
    for (let p = 1; p <= copies; p++) {
      const blocks = [];
      for (let b = 0; b < perPage; b++) {
        blocks.push(buildProcedureBlockHtml((p - 1) * perPage + b + 1, Object.assign({}, options, { perPage })));
      }
      pages.push(`
        <section class="ws-paper-sheet ws-proc-page ws-size-${sizeSpec.id}" data-ws-proc-page="${p}" data-page-size="${sizeSpec.id}">
          <header class="ws-sheet-header">
            <div class="ws-sheet-header-top">
              <div class="ws-sheet-brand">
                <span class="ws-sheet-logo" aria-hidden="true">∫π</span>
                <div>
                  <strong class="ws-sheet-org">${appName} · Plantilla de Resolución Ordenada (${sizeSpec.label})</strong>
                  <span class="ws-sheet-title">${title}</span>
                </div>
              </div>
              <div class="ws-sheet-meta">
                <span class="ws-meta-tag">${sizeSpec.label}</span>
                <span class="ws-meta-tag">Hoja ${p} de ${copies}</span>
              </div>
            </div>
            ${showHeader ? `
              <div class="ws-student-fields">
                <div class="ws-field-line"><span>Nombre:</span><span class="ws-blank-line"></span></div>
                <div class="ws-field-line ws-field-sm"><span>Materia:</span><span class="ws-blank-line"></span></div>
                <div class="ws-field-line ws-field-sm"><span>Fecha:</span><span class="ws-blank-line"></span></div>
                <div class="ws-field-line ws-field-xs"><span>Calif.:</span><span class="ws-blank-line"></span></div>
              </div>
            ` : ''}
          </header>
          ${notationStripHtml}
          <div class="ws-proc-blocks-stack ws-proc-per-${perPage}">
            ${blocks.join('')}
          </div>
          <footer class="ws-sheet-footer">
            <span>${appName} · Hoja de Procedimiento Paso a Paso (${sizeSpec.label} · ${sizeSpec.dimsLabel})</span>
            <span>Orden sugerido: Enunciado → Datos/Fórmula → Pasos con ⇒/⇔ → Comprobación (∵) → Respuesta (∴ … ■)</span>
          </footer>
        </section>
      `);
    }
    return pages.join('');
  }

  /* ------------------------------------------------------------------------
     7. Hojas para Imprimir (Con raya / Cuadro pequeño / Cuadro grande)
     ------------------------------------------------------------------------ */
  function escapeHtmlSafe(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const NOTEBOOK_TYPES = [
    {
      id: 'raya',
      label: 'Con raya (8 mm)',
      shortLabel: 'Con raya',
      stepMm: 8,
      desc: 'Renglones horizontales espaciados a 8 mm para escritura cómoda y ordenada.'
    },
    {
      id: 'cuadro-chico',
      label: 'Cuadriculado pequeño (5 mm)',
      shortLabel: 'Cuadro pequeño',
      stepMm: 5,
      desc: 'Cuadrícula fina de 5 × 5 mm ideal para matemáticas, gráficas y álgebra.'
    },
    {
      id: 'cuadro-grande',
      label: 'Cuadriculado grande (7 mm)',
      shortLabel: 'Cuadro grande',
      stepMm: 7,
      desc: 'Cuadrícula amplia de 7 × 7 mm para trazos claros y escritura espaciada.'
    }
  ];

  const NOTEBOOK_DESIGNS = [
    {
      id: 'sin-marco',
      label: 'Sin marco (solo líneas)',
      desc: 'Puras líneas o cuadrícula de borde a borde sin recuadro exterior.'
    },
    {
      id: 'clasico',
      label: 'Clásico limpio',
      desc: 'Líneas continuas uniformes con borde perimetral limpio.'
    },
    {
      id: 'margen',
      label: 'Escolar con margen',
      desc: 'Incluye doble línea vertical de margen izquierdo en color de acento.'
    },
    {
      id: 'punteado',
      label: 'Punteado suave',
      desc: 'Trazo punteado ligero (en raya añade guía central sutil para caligrafía).'
    },
    {
      id: 'cornell',
      label: 'Apuntes Cornell',
      desc: 'Divide la hoja en columna de ideas clave, área de apuntes y resumen inferior.'
    },
    {
      id: 'marco-doble',
      label: 'Marco editorial doble',
      desc: 'Doble marco perimetral con esquinas decorativas limpias.'
    }
  ];

  const NOTEBOOK_COLORS = {
    azul: {
      id: 'azul',
      label: 'Azul Cuaderno',
      line: '#93c5fd',
      lineSoft: '#bfdbfe',
      margin: '#ef4444',
      border: '#2563eb',
      accent: '#1d4ed8',
      headerBg: '#eff6ff',
      text: '#1e3a8a'
    },
    gris: {
      id: 'gris',
      label: 'Gris Grafito',
      line: '#cbd5e1',
      lineSoft: '#e2e8f0',
      margin: '#475569',
      border: '#475569',
      accent: '#1e293b',
      headerBg: '#f8fafc',
      text: '#0f172a'
    },
    negro: {
      id: 'negro',
      label: 'Negro Clásico',
      line: '#262626',
      lineSoft: '#737373',
      margin: '#000000',
      border: '#000000',
      accent: '#000000',
      headerBg: '#f8fafc',
      text: '#000000'
    },
    verde: {
      id: 'verde',
      label: 'Verde Menta',
      line: '#86efac',
      lineSoft: '#bbf7d0',
      margin: '#15803d',
      border: '#16a34a',
      accent: '#15803d',
      headerBg: '#f0fdf4',
      text: '#14532d'
    },
    rosa: {
      id: 'rosa',
      label: 'Rosa Pastel',
      line: '#f9a8d4',
      lineSoft: '#fbcfe8',
      margin: '#db2777',
      border: '#db2777',
      accent: '#be185d',
      headerBg: '#fdf2f8',
      text: '#831843'
    },
    lila: {
      id: 'lila',
      label: 'Lila Lavanda',
      line: '#c4b5fd',
      lineSoft: '#ddd6fe',
      margin: '#7c3aed',
      border: '#7c3aed',
      accent: '#6d28d9',
      headerBg: '#f5f3ff',
      text: '#4c1d95'
    },
    turquesa: {
      id: 'turquesa',
      label: 'Turquesa Aqua',
      line: '#67e8f9',
      lineSoft: '#a5f3fc',
      margin: '#0e7490',
      border: '#0891b2',
      accent: '#0e7490',
      headerBg: '#ecfeff',
      text: '#164e63'
    },
    terracota: {
      id: 'terracota',
      label: 'Ámbar Cálido',
      line: '#fcd34d',
      lineSoft: '#fde68a',
      margin: '#c2410c',
      border: '#d97706',
      accent: '#b45309',
      headerBg: '#fffbeb',
      text: '#78350f'
    }
  };

  const NOTEBOOK_FONTS = {
    moderna: {
      id: 'moderna',
      label: 'Moderna (Sans limpia)',
      cssFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Liberation Sans', sans-serif",
      cssStyle: 'normal',
      cssWeight: '600',
      cssTracking: '0em'
    },
    clasica: {
      id: 'clasica',
      label: 'Clásica (Serif editorial)',
      cssFamily: "Georgia, 'Palatino Linotype', 'Book Antiqua', 'Liberation Serif', 'DejaVu Serif', serif",
      cssStyle: 'normal',
      cssWeight: '600',
      cssTracking: '0.01em'
    },
    cursiva: {
      id: 'cursiva',
      label: 'Elegante Cursiva',
      cssFamily: "'Palatino Linotype', 'Book Antiqua', Georgia, 'FreeSerif', 'DejaVu Serif', serif",
      cssStyle: 'italic',
      cssWeight: '600',
      cssTracking: '0.015em'
    },
    manuscrita: {
      id: 'manuscrita',
      label: 'Manuscrita (Caligráfica)',
      cssFamily: "'Segoe Script', 'Bradley Hand', 'Chalkboard SE', 'Comic Sans MS', 'Loma', cursive, sans-serif",
      cssStyle: 'italic',
      cssWeight: '500',
      cssTracking: '0.02em'
    },
    tecnica: {
      id: 'tecnica',
      label: 'Técnica (Máquina)',
      cssFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, 'Liberation Mono', 'DejaVu Sans Mono', monospace",
      cssStyle: 'normal',
      cssWeight: '600',
      cssTracking: '-0.01em'
    },
    escolar: {
      id: 'escolar',
      label: 'Escolar (Redondeada)',
      cssFamily: "ui-rounded, 'SF Pro Rounded', Verdana, 'Trebuchet MS', 'Loma', 'DejaVu Sans', sans-serif",
      cssStyle: 'normal',
      cssWeight: '700',
      cssTracking: '0.025em'
    }
  };

  function getNotebookDimensions(sizeId, hasHeader) {
    const spec = getPageSizeSpec(sizeId);
    if (spec.id === 'a4') {
      return { W: 203, H: hasHeader ? 281 : 290 };
    }
    if (spec.id === 'oficio') {
      return { W: 209, H: hasHeader ? 339 : 348 };
    }
    return { W: 209, H: hasHeader ? 263 : 272 };
  }

  function buildNotebookSheetSvg(options = {}) {
    const typeObj = NOTEBOOK_TYPES.find((t) => t.id === options.type) || NOTEBOOK_TYPES[0];
    const type = typeObj.id;
    const designObj = NOTEBOOK_DESIGNS.find((d) => d.id === options.design) || NOTEBOOK_DESIGNS[0];
    const design = designObj.id;
    const colorKey = NOTEBOOK_COLORS[options.color] ? options.color : 'azul';
    const pal = NOTEBOOK_COLORS[colorKey];
    const fontKey = NOTEBOOK_FONTS[options.font] ? options.font : 'moderna';
    const fontObj = NOTEBOOK_FONTS[fontKey];
    const sizeSpec = getPageSizeSpec(options.pageSize || 'letter');
    const hasHeader = options.hasHeader !== false;

    const { W, H } = getNotebookDimensions(sizeSpec.id, hasHeader);
    const step = typeObj.stepMm;
    const isSinMarco = design === 'sin-marco';
    const isMarco = design === 'marco-doble';
    const isPunteado = design === 'punteado';
    const padX = isSinMarco ? 0 : (isMarco ? 2.4 : 0.35);
    const padY = isSinMarco ? 0 : (isMarco ? 2.4 : 0.35);
    const gx = Number(padX.toFixed(2));
    const gy = Number(padY.toFixed(2));
    const gw = Number((W - 2 * padX).toFixed(2));
    const gh = Number((H - 2 * padY).toFixed(2));

    const elements = [];

    // Fondo blanco base y marco exterior (omitido en diseño sin-marco)
    if (isSinMarco) {
      elements.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" />`);
    } else if (isMarco) {
      elements.push(`<rect x="0.35" y="0.35" width="${(W - 0.7).toFixed(2)}" height="${(H - 0.7).toFixed(2)}" rx="2.2" fill="#ffffff" stroke="${pal.accent}" stroke-width="0.52" />`);
      elements.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="1.1" fill="#ffffff" stroke="${pal.border}" stroke-width="0.25" />`);
      // Acentos discretos en las 4 esquinas
      const cLen = 3.6;
      const cx0 = 1.2;
      const cy0 = 1.2;
      const cx1 = W - 1.2;
      const cy1 = H - 1.2;
      elements.push(`<path d="M ${cx0} ${cy0 + cLen} L ${cx0} ${cy0} L ${cx0 + cLen} ${cy0}" fill="none" stroke="${pal.accent}" stroke-width="0.44" />`);
      elements.push(`<path d="M ${cx1 - cLen} ${cy0} L ${cx1} ${cy0} L ${cx1} ${cy0 + cLen}" fill="none" stroke="${pal.accent}" stroke-width="0.44" />`);
      elements.push(`<path d="M ${cx0} ${cy1 - cLen} L ${cx0} ${cy1} L ${cx0 + cLen} ${cy1}" fill="none" stroke="${pal.accent}" stroke-width="0.44" />`);
      elements.push(`<path d="M ${cx1 - cLen} ${cy1} L ${cx1} ${cy1} L ${cx1} ${cy1 - cLen}" fill="none" stroke="${pal.accent}" stroke-width="0.44" />`);
    } else {
      elements.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="0.5" fill="#ffffff" stroke="${pal.border}" stroke-width="0.38" />`);
    }

    // Rayado o cuadrícula vectorial exacta de borde a borde
    const lineDash = isPunteado
      ? (type === 'raya' ? ' stroke-dasharray="1.1 1.1"' : ' stroke-dasharray="0.8 1.0"')
      : '';
    const lineWidth = type === 'raya' ? '0.26' : '0.22';
    const xStart = gx;
    const xEnd = Number((gx + gw).toFixed(2));
    const yEnd = Number((gy + gh).toFixed(2));

    for (let y = gy + step; y < yEnd - 0.4; y += step) {
      const yStr = y.toFixed(2);
      elements.push(`<line x1="${xStart}" y1="${yStr}" x2="${xEnd}" y2="${yStr}" stroke="${pal.line}" stroke-width="${lineWidth}"${lineDash} />`);
    }

    if (type === 'raya' && isPunteado) {
      for (let yMid = gy + step / 2; yMid < yEnd - 0.4; yMid += step) {
        const ymStr = yMid.toFixed(2);
        elements.push(`<line x1="${xStart}" y1="${ymStr}" x2="${xEnd}" y2="${ymStr}" stroke="${pal.lineSoft}" stroke-width="0.16" stroke-dasharray="0.5 1.7" />`);
      }
    }

    if (type !== 'raya') {
      for (let x = gx + step; x < xEnd - 0.4; x += step) {
        const xStr = x.toFixed(2);
        elements.push(`<line x1="${xStr}" y1="${gy}" x2="${xStr}" y2="${yEnd}" stroke="${pal.line}" stroke-width="${lineWidth}"${lineDash} />`);
      }
    }

    // Decoraciones estructurales por diseño
    if (design === 'margen') {
      const marginOffset = type === 'raya' ? 24 : (step === 5 ? 25 : 28);
      const marginX = Number((gx + marginOffset).toFixed(2));
      elements.push(`<line x1="${marginX}" y1="${gy}" x2="${marginX}" y2="${yEnd}" stroke="${pal.margin}" stroke-width="0.48" />`);
      elements.push(`<line x1="${(marginX + 1.1).toFixed(2)}" y1="${gy}" x2="${(marginX + 1.1).toFixed(2)}" y2="${yEnd}" stroke="${pal.margin}" stroke-width="0.2" />`);
    } else if (design === 'cornell') {
      const cueOffset = step === 7 ? 49 : 50;
      const cueX = Number((gx + cueOffset).toFixed(2));
      const sumOffset = type === 'raya' ? 32 : 35;
      const sumY = Number((yEnd - sumOffset).toFixed(2));
      const labelStyle = `font-family="${escapeHtmlSafe(fontObj.cssFamily)}" font-style="${fontObj.cssStyle}" font-weight="700" font-size="2.7" fill="${pal.text}"`;
      elements.push(`<line x1="${cueX}" y1="${gy}" x2="${cueX}" y2="${sumY}" stroke="${pal.accent}" stroke-width="0.55" />`);
      elements.push(`<line x1="${gx}" y1="${sumY}" x2="${xEnd}" y2="${sumY}" stroke="${pal.accent}" stroke-width="0.55" />`);
      elements.push(`<rect x="${gx + 1.4}" y="${gy + 1.2}" width="21" height="4.2" rx="1" fill="${pal.headerBg}" />`);
      elements.push(`<rect x="${cueX + 1.4}" y="${gy + 1.2}" width="15" height="4.2" rx="1" fill="${pal.headerBg}" />`);
      elements.push(`<rect x="${gx + 1.4}" y="${sumY + 1.2}" width="18" height="4.2" rx="1" fill="${pal.headerBg}" />`);
      elements.push(`<text x="${gx + 2.8}" y="${gy + 4.2}" ${labelStyle}>Ideas clave</text>`);
      elements.push(`<text x="${cueX + 2.8}" y="${gy + 4.2}" ${labelStyle}>Notas</text>`);
      elements.push(`<text x="${gx + 2.8}" y="${sumY + 4.2}" ${labelStyle}>Resumen</text>`);
    }

    return `<svg class="ws-notebook-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm" preserveAspectRatio="none" data-page-size="${sizeSpec.id}" data-notebook-type="${type}" data-notebook-design="${design}" data-notebook-color="${colorKey}" role="img" aria-label="Hoja para imprimir ${escapeHtmlSafe(typeObj.label)} ${escapeHtmlSafe(designObj.label)} ${escapeHtmlSafe(sizeSpec.label)}">${elements.join('')}</svg>`;
  }

  function buildNotebookSheetsHtml(options = {}) {
    const typeObj = NOTEBOOK_TYPES.find((t) => t.id === options.type) || NOTEBOOK_TYPES[0];
    const designObj = NOTEBOOK_DESIGNS.find((d) => d.id === options.design) || NOTEBOOK_DESIGNS[1];
    const colorKey = NOTEBOOK_COLORS[options.color] ? options.color : 'azul';
    const pal = NOTEBOOK_COLORS[colorKey];
    const fontKey = NOTEBOOK_FONTS[options.font] ? options.font : 'moderna';
    const fontObj = NOTEBOOK_FONTS[fontKey];
    const sizeSpec = getPageSizeSpec(options.pageSize || 'letter');
    const showHeader = options.showHeader !== false;
    const copies = Math.max(1, Math.min(8, Number(options.copies) || 1));
    const studentName = String(options.studentName || '').trim();
    const sheetDate = String(options.sheetDate || '').trim();

    const svgMarkup = buildNotebookSheetSvg({
      type: typeObj.id,
      design: designObj.id,
      color: colorKey,
      pageSize: sizeSpec.id,
      hasHeader: showHeader,
      font: fontKey
    });

    const inlineVars = [
      `--nb-accent:${pal.accent}`,
      `--nb-border:${pal.border}`,
      `--nb-header-bg:${pal.headerBg}`,
      `--nb-text:${pal.text}`,
      `--nb-font:${fontObj.cssFamily}`,
      `--nb-font-style:${fontObj.cssStyle}`,
      `--nb-font-weight:${fontObj.cssWeight}`,
      `--nb-font-tracking:${fontObj.cssTracking}`
    ].join(';');

    const pages = [];
    for (let p = 1; p <= copies; p++) {
      pages.push(`
        <section class="ws-paper-sheet ws-notebook-page ws-size-${sizeSpec.id} ws-nb-design-${designObj.id} ws-nb-color-${colorKey}" data-ws-notebook-page="${p}" data-page-size="${sizeSpec.id}" style="${inlineVars}">
          ${showHeader ? `
            <header class="ws-notebook-header ws-nb-font-${fontObj.id}">
              <div class="ws-nb-field ws-nb-field-name">
                <span class="ws-nb-label">Nombre:</span>
                <span class="ws-nb-line">${studentName ? `<span class="ws-nb-value">${escapeHtmlSafe(studentName)}</span>` : '<span class="ws-nb-blank"></span>'}</span>
              </div>
              <div class="ws-nb-field ws-nb-field-date">
                <span class="ws-nb-label">Fecha:</span>
                <span class="ws-nb-line">${sheetDate ? `<span class="ws-nb-value">${escapeHtmlSafe(sheetDate)}</span>` : '<span class="ws-nb-blank"></span>'}</span>
              </div>
            </header>
          ` : ''}
          <div class="ws-notebook-svg-wrap">${svgMarkup}</div>
        </section>
      `);
    }
    return pages.join('');
  }

  ns.WorksheetEngine = {
    TEMPLATES,
    SUBJECT_LABELS,
    FORMAL_NOTATION_LEGEND,
    PAGE_SIZES,
    ALLOWED_EXERCISE_PER_PAGE,
    ALLOWED_SOLUTION_PER_PAGE,
    MILLIMETER_THEMES,
    MILLIMETER_TYPES,
    MILLIMETER_REGIONS,
    NOTEBOOK_TYPES,
    NOTEBOOK_DESIGNS,
    NOTEBOOK_COLORS,
    NOTEBOOK_FONTS,
    createRng,
    getPageSizeSpec,
    inferTemplateStyle,
    generateWorksheetPool,
    normalizeExercisePerPage,
    normalizeSolutionPerPage,
    paginateExercises,
    paginateSolutions,
    buildMillimeterSheetSvg,
    buildMiniPlaneSvg,
    buildProcedureSheetsHtml,
    buildNotebookSheetSvg,
    buildNotebookSheetsHtml
  };
})(window.MatInteractiva);
