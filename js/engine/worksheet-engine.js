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
        return {
          title: 'Distancia exacta y punto medio entre dos puntos',
          needsPlane: true,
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
              why: 'La distancia geométrica es una magnitud no negativa.',
              math: `d(A, B) = \\sqrt{${d * d}} = ${d}`
            },
            {
              stepNum: 4,
              action: 'Promediamos las abscisas y las ordenadas para hallar el punto medio $M$',
              why: 'El punto medio divide al segmento en dos partes iguales; sus coordenadas son el promedio aritmético de los extremos.',
              math: `x_M = \\frac{${x1} + ${parenNum(x2)}}{2} = \\frac{${x1 + x2}}{2} = ${mx}, \\qquad y_M = \\frac{${y1} + ${parenNum(y2)}}{2} = \\frac{${y1 + y2}}{2} = ${my}`
            }
          ],
          verification: `Comprobamos que $d(A, M) = \\frac{1}{2} d(A, B) = ${fracLatex(d, 2)}$ y que $(${ddx})^2 + (${ddy})^2 = ${d * d} = ${d}^2$ ✓.`,
          finalAnswer: `$d(A, B) = ${d}$ y punto medio $M\\left(${mx}, ${my}\\right)$.`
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
        return {
          title: 'Recta perpendicular a una recta dada por un punto',
          needsPlane: true,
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
              math: `y = ${mPerpTex}x ${D !== 0 ? (D / A > 0 ? `+ ${fracLatex(D, A)}` : `- ${fracLatex(-D, A)}`) : ''}`
            }
          ],
          verification: `Verificamos dos cosas: (1) $m_1 \\cdot m_2 = \\left(${m1Tex}\\right)\\left(${mPerpTex}\\right) = -1$; (2) en $P(${x0}, ${y0})$: $${B}(${x0}) - ${A}(${y0}) ${sTerm(D)} = ${B * x0 - A * y0 + D} = 0$ ✓.`,
          finalAnswer: `Forma general: $${l2Gen}$; forma explícita: $y = ${mPerpTex}x ${D !== 0 ? (D / A > 0 ? `+ ${bPerpTex}` : `- ${fracLatex(-D, A)}`) : ''}$.`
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
        return {
          title: 'Circunferencia: de forma general a ordinaria (completando cuadrados)',
          needsPlane: true,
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
              math: `(x^2${sTerm(D, 'x')}) + (y^2${sTerm(E, 'y')}) = ${-F}`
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
              math: `C(h, k) = (${h}, ${k}), \\qquad r = \\sqrt{${r * r}} = ${r}`
            }
          ],
          verification: `Comprobamos con el punto más alto $(${h}, ${k + r})$ sobre la circunferencia: $(${h})^2 + (${k + r})^2 ${sTerm(D)}(${h}) ${sTerm(E)}(${k + r}) ${sTerm(F)} = ${h * h + (k + r) * (k + r) + D * h + E * (k + r) + F} = 0$ ✓.`,
          finalAnswer: `Forma ordinaria: $${ordEq}$; centro $C(${h}, ${k})$ y radio $r = ${r}$.`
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
                math: `x^2${sTerm(D, 'x')} = ${sTerm(fourP, 'y', true)}${sTerm(-F)}`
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
            verification: `En el vértice $(${h}, ${k})$: $(${h})^2 ${sTerm(D)}(${h}) ${sTerm(E)}(${k}) ${sTerm(F)} = ${h * h + D * h + E * k + F} = 0$, y la distancia de $V$ a $F$ es $|${fy} - ${parenNum(k)}| = ${Math.abs(p)} = |p|$ ✓.`,
            finalAnswer: `Ordinaria: $${ord}$; $V(${h}, ${k})$, $F(${h}, ${fy})$, directriz $y = ${dirY}$, $LR = ${lr}$.`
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
                math: `y^2${sTerm(E, 'y')} = ${sTerm(fourP, 'x', true)}${sTerm(-F)}`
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
                math: `V = (${h}, ${k}), \\qquad p = \\frac{${fourP}}{4} = ${p}`
              },
              {
                stepNum: 5,
                action: 'Calculamos el foco $F(h+p, k)$, la directriz $x = h-p$ y el lado recto',
                why: 'El foco se desplaza $p$ unidades horizontalmente desde el vértice.',
                math: `F = (${h} + ${parenNum(p)}, ${k}) = (${fx}, ${k}), \\qquad \\text{Directriz: } x = ${dirX}, \\qquad LR = |4(${p})| = ${lr}`
              }
            ],
            verification: `En $V(${h}, ${k})$: $(${k})^2 ${sTerm(D)}(${h}) ${sTerm(E)}(${k}) ${sTerm(F)} = ${k * k + D * h + E * k + F} = 0$ ✓.`,
            finalAnswer: `Ordinaria: $${ord}$; $V(${h}, ${k})$, $F(${fx}, ${k})$, directriz $x = ${dirX}$, $LR = ${lr}$.`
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
        return {
          title: 'Elipse: centro, semiejes, focos, vértices y excentricidad',
          needsPlane: true,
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
              math: `c = \\sqrt{a^2 - b^2} = \\sqrt{${a2} - ${b2}} = \\sqrt{${c2}} = ${c}`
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
          verification: `Comprobamos $b^2 + c^2 = ${b2} + ${c2} = ${a2} = a^2$ y $0 < e = ${eTex} < 1$ ✓.`,
          finalAnswer: `$C(${h}, ${k})$, eje mayor ${horiz ? 'horizontal' : 'vertical'}, $a=${a}, b=${b}, c=${c}$, $V_1${v1}, V_2${v2}$, $F_1${f1}, F_2${f2}$, $e = ${eTex}$, $LR = ${lrTex}$.`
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
              math: `c = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}`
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
              math: `\\frac{${shiftSq('x', h)}}{${a * a}} = \\frac{${shiftSq('y', k)}}{${b * b}} \\implies y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}`
            }
          ],
          verification: `Comprobamos que $e = ${eTex} > 1$ y que el centro $C(${h}, ${k})$ satisface ambas asíntotas ($0 = 0$) ✓.`,
          finalAnswer: `$C(${h}, ${k})$, $a=${a}, b=${b}, c=${c}$, $V(${h}\\pm ${a}, ${k})$, $F(${h}\\pm ${c}, ${k})$, $e=${eTex}$, asíntotas $y - ${parenNum(k)} = \\pm ${slopeTex}${shiftExpr('x', h)}$.`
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
          { A: 3, B: 2, C: 3, kind: 'Elipse rotada a $45^\\circ$', sign: '< 0' },
          { A: 1, B: 4, C: -2, kind: 'Hipérbola', sign: '> 0' }
        ];
        const c = rPick(rng, cases);
        const D = rInt(rng, -6, 6);
        const F = rInt(rng, -9, -1);
        const disc = c.B * c.B - 4 * c.A * c.C;
        const cot2 = fracLatex(c.A - c.C, c.B);
        const eq = `${sTerm(c.A, 'x^2', true)}${sTerm(c.B, 'xy')}${sTerm(c.C, 'y^2')}${sTerm(D, 'x')}${sTerm(F)} = 0`;
        return {
          title: 'Clasificación de una cónica rotada por el discriminante y ángulo de rotación',
          needsPlane: false,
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
          verification: `Como $B = ${c.B} \\neq 0$, la cónica está rotada; el invariante $B^2 - 4AC = ${disc}$ confirma la clasificación sin necesidad de rotar primero ✓.`,
          finalAnswer: `$I = ${disc}$ (${c.kind}); $\\cot(2\\theta) = ${cot2}$${c.A === c.C ? ' ($2\\theta = 90^\\circ \\Rightarrow \\theta = 45^\\circ$)' : ''}.`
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
        return {
          title: 'Conversión de ecuación polar a cartesiana e identificación geométrica',
          needsPlane: true,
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
              math: `r^2 = ${2 * a}r\\${useCos ? 'cos' : 'sin'}\\theta`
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
          verification: `Probamos en $\\theta = ${useCos ? '0' : '\\pi/2'}$: $r = ${2 * a}$, punto cartesiano $${useCos ? `(${2 * a}, 0)` : `(0, ${2 * a})`}$, que cumple $(${a})^2 + 0 = ${a * a}$ ✓.`,
          finalAnswer: `$${cartEq}$ (circunferencia de centro $C${center}$ y radio $R = ${a}$).`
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
        const pts = [
          { a: 5, b: 4, x0: 3, y0: 4, isCircle: true },
          { a: 10, b: 10, x0: 6, y0: 8, isCircle: true },
          { a: 5, b: 3, x0: 4, y0: 9, scaleY: 5 } // handled cleanly below
        ];
        // Clean integer ellipse/circle points: x^2/A + y^2/B = 1 or x^2 + k y^2 = R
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
          verification: `El producto de pendientes es $m_T \\cdot m_N = \\left(${mT}\\right)\\left(${mN}\\right) = -1$ y ambas rectas pasan por $P(${x0}, ${y0})$ ✓.`,
          finalAnswer: `Tangente: $${tanGen}$; Normal: $${normGen}$.`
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
        // d2y/dx2 = [d/dt(dy/dx)] / (dx/dt)
        // dy/dx = (3b t^2 - 3b)/(2t) = (3b/2)(t - 1/t)
        // d/dt(dy/dx) = (3b/2)(1 + 1/t^2) = 3b(t^2+1)/(2t^2)
        // d2y/dx2 = 3b(t^2+1)/(4t^3)
        const d2Num = 3 * b * (t0 * t0 + 1);
        const d2Den = 4 * t0 * t0 * t0;
        const d2Tex = fracLatex(d2Num, d2Den);
        return {
          title: 'Primera y segunda derivada de una curva paramétrica',
          needsPlane: false,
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
          verification: `Como $\\frac{d^2y}{dx^2} = ${d2Tex} > 0$, la curva es cóncava hacia arriba en el punto $(${t0 * t0 + a}, ${b * t0 * t0 * t0 - 3 * b * t0})$ ✓.`,
          finalAnswer: `En $t = ${t0}$: $\\frac{dy}{dx} = ${slope}$ y $\\frac{d^2y}{dx^2} = ${d2Tex}$.`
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
              math: `f'(x) = ${n}(${a}x ${sTerm(b)})^{${n - 1}} \\cdot (${a}) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos $f'(${x0})$ paso a paso`,
              why: `Primero calculamos el paréntesis, luego la potencia y al final multiplicamos por $${n * a}$.`,
              math: `f'(${x0}) = ${n * a}(${a}(${x0}) ${sTerm(b)})^{${n - 1}} = ${n * a}(${innerVal})^{${n - 1}} = ${n * a}(${Math.pow(innerVal, n - 1)}) = ${derivVal}`
            }
          ],
          verification: `El grado de $f(x)$ es $${n}$, y su derivada $f'(x)$ tiene grado $${n - 1}$ con coeficiente principal $${n * a} \\cdot ${a}^{${n - 1}} = ${n} \\cdot ${a}^{${n}}$ ✓.`,
          finalAnswer: `$f'(x) = ${n * a}(${a}x ${sTerm(b)})^{${n - 1}}$ y $f'(${x0}) = ${derivVal}$.`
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
              math: `f'(x) = 3x^2 ${sTerm(bCoef)} = 0 \\implies 3(x^2 - ${a * a}) = 0`
            },
            {
              stepNum: 2,
              action: 'Factorizamos la diferencia de cuadrados para hallar los puntos críticos',
              why: 'Cada factor igualado a cero nos da una abscisa crítica.',
              math: `3(x - ${a})(x + ${a}) = 0 \\implies x_1 = -${a}, \\qquad x_2 = ${a}`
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
              math: `6x = 0 \\implies x = 0, \\qquad f(0) = ${c} \\implies \\text{Inflexión en } (0, ${c})`
            }
          ],
          verification: `Observamos la simetría respecto al punto de inflexión $(0, ${c})$: el promedio de las alturas extremas es $\\frac{${fMax} + ${parenNum(fMin)}}{2} = ${c}$ ✓.`,
          finalAnswer: `Máximo local en $(-${a}, ${fMax})$; mínimo local en $(${a}, ${fMin})$; punto de inflexión en $(0, ${c})$.`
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
        return {
          title: 'Integral definida por cambio de variable (cambiando límites)',
          needsPlane: false,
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
              math: `\\text{Si } x = 0 \\implies u = 0^2 + ${a} = ${u0}; \\qquad \\text{si } x = ${upper} \\implies u = ${upper}^2 + ${a} = ${u1}`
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
          verification: `Derivando la antiderivada $F(x) = \\frac{(x^2+${a})^3}{3}$ obtenemos $F'(x) = 3\\frac{(x^2+${a})^2}{3}\\cdot 2x = 2x(x^2+${a})^2$ ✓.`,
          finalAnswer: `$${val}$`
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
              math: `V = \\pi \\int_{0}^{${b}} \\left(${k === 1 ? '' : k}\\sqrt{x}\\right)^2\\,dx = \\pi \\int_{0}^{${b}} ${k * k === 1 ? '' : k * k}x\\,dx`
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
              math: `V = ${volCoef}\\pi\\text{ u}^3`
            }
          ],
          verification: `Propiedad geométrica de Arquímedes: el volumen de un paraboloide es exactamente la mitad del cilindro circunscrito de radio $R = ${k}\\sqrt{${b}}$ y altura $h = ${b}$: $\\frac{1}{2}\\pi (${k * k * b})(${b}) = ${volCoef}\\pi$ ✓.`,
          finalAnswer: `$V = ${volCoef}\\pi\\text{ u}^3$`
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
              math: `A = \\frac{${a * a}}{2}\\int_{0}^{2\\pi} \\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos(2\\theta)\\right)\\,d\\theta`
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
              math: `A = \\frac{${a * a}}{2}\\left(\\frac{3}{2}(2\\pi) - 0\\right) = \\frac{${a * a}}{2}(3\\pi) = ${coefTex}\\pi`
            }
          ],
          verification: `La cardioide tiene área igual a $1.5$ veces el área de su circunferencia base $\\pi a^2 = ${a * a}\\pi$: $1.5(${a * a}\\pi) = ${coefTex}\\pi$ ✓.`,
          finalAnswer: `$A = ${coefTex}\\pi\\text{ u}^2$`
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
        const numStr = `${sTerm(p, 'x', true)}${sTerm(q)}` || `${q}`;
        const denStr = `x^2${sTerm(denB, 'x')}${sTerm(denC)}`;
        return {
          title: 'Integral racional por descomposición en fracciones parciales',
          needsPlane: false,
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
              math: `\\int \\left(\\frac{${A}}{x-${r1}} ${B >= 0 ? `+ \\frac{${B}}{x+${r2}}` : `- \\frac{${Math.abs(B)}}{x+${r2}}`}\\right)dx = ${sTerm(A, `\\ln|x-${r1}|`, true)}${sTerm(B, `\\ln|x+${r2}|`)} + C`
            }
          ],
          verification: `Al recomponer $\\frac{${A}(x+${r2}) ${B >= 0 ? '+' : '-'} ${Math.abs(B)}(x-${r1})}{(x-${r1})(x+${r2})} = \\frac{${numStr}}{${denStr}}$ recuperamos exactamente el integrando ✓.`,
          finalAnswer: `$${sTerm(A, `\\ln|x-${r1}|`, true)}${sTerm(B, `\\ln|x+${r2}|`)} + C$`
        };
      }
    },

    /* ================= LÍMITES ================= */
    {
      id: 'lim-indet-factor',
      subjectId: 'limites',
      topicId: 'lim-2',
      topicTitle: 'Límites 0/0 por Factorización',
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
          title: 'Límite indeterminado 0/0 por factorización y cancelación',
          needsPlane: false,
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
              math: `\\frac{(${a})^2 ${sTerm(coefX)}(${a}) ${sTerm(cTerm)}}{(${a})^2 - ${a * a}} = \\frac{0}{0} \\quad (\\text{indeterminación})`
            },
            {
              stepNum: 2,
              action: 'Factorizamos el numerador y la diferencia de cuadrados del denominador',
              why: `Como $x = ${a}$ anula ambos polinomios, $(x - ${a})$ es factor común en ambos.`,
              math: `\\frac{(x - ${a})(x ${sTerm(b)})}{(x - ${a})(x + ${a})}`
            },
            {
              stepNum: 3,
              action: `Cancelamos el factor común $(x - ${a})$ válido porque $x \\to ${a}$ implica $x \\neq ${a}$`,
              why: `Eliminar el factor responsable del $0/0$ produce una función continua en $x = ${a}$.`,
              math: `\\lim_{x \\to ${a}} \\frac{x ${sTerm(b)}}{x + ${a}}`
            },
            {
              stepNum: 4,
              action: `Sustituimos $x = ${a}$ en la expresión simplificada y reducimos la fracción`,
              why: `Ahora el denominador es $${2 * a} \\neq 0$, así que la sustitución directa entrega el límite exacto.`,
              math: `\\frac{${a} ${sTerm(b)}}{${a} + ${a}} = \\frac{${a + b}}{${2 * a}} = ${ans}`
            }
          ],
          verification: `Por Regla de L'Hôpital: $\\lim_{x\\to ${a}}\\frac{2x ${sTerm(coefX)}}{2x} = \\frac{${2 * a + coefX}}{${2 * a}} = ${ans}$ ✓.`,
          finalAnswer: `$${ans}$`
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
          title: "Doble aplicación de la Regla de L'Hôpital (forma 0/0)",
          needsPlane: false,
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
              math: `\\frac{e^{0} - 1 - 0}{${m}(0)^2} = \\frac{1 - 1}{0} = \\frac{0}{0} \\;\\checkmark`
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
              math: `\\lim_{x \\to 0} \\frac{\\frac{d}{dx}(${k}e^{${k}x} - ${k})}{\\frac{d}{dx}(${2 * m}x)} = \\lim_{x \\to 0} \\frac{${k * k}e^{${k}x}}{${2 * m}}`
            },
            {
              stepNum: 4,
              action: 'Evaluamos el límite resultante en $x = 0$ y simplificamos',
              why: `Como $e^0 = 1$ y el denominador es constante $${2 * m} \\neq 0$, el límite es inmediato.`,
              math: `\\frac{${k * k} \\cdot e^0}{${2 * m}} = \\frac{${k * k}}{${2 * m}} = ${ans}`
            }
          ],
          verification: `Con serie de Taylor $e^{${k}x} = 1 + ${k}x + \\frac{${k * k}}{2}x^2 + \\cdots$, el cociente tiende a $\\frac{${k * k}/2}{${m}} = ${ans}$ ✓.`,
          finalAnswer: `$${ans}$`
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
        // dy/dx = 2 k x / y? Let's do dy/dx = k x y with y(0) = y0 => ln|y| = (k/2)x^2 + C => y = y0 e^{(k/2)x^2}
        const halfK = fracLatex(k, 2);
        return {
          title: 'Problema de valor inicial (EDO separable)',
          needsPlane: false,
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
              math: `\\frac{1}{y}\\,dy = ${k}x\\,dx`
            },
            {
              stepNum: 2,
              action: 'Integramos ambos miembros por separado agregando una sola constante $C$',
              why: `Usamos $\\int \\frac{1}{y}\\,dy = \\ln|y|$ y $\\int ${k}x\\,dx = ${halfK}x^2$.`,
              math: `\\ln|y| = ${halfK}x^2 + C`
            },
            {
              stepNum: 3,
              action: 'Aplicamos la exponencial en ambos miembros para despejar $y(x)$',
              why: 'Usamos $e^{A+C} = e^C \\cdot e^A$ y definimos la constante multiplicativa $K = \\pm e^C$.',
              math: `y(x) = K e^{${halfK}x^2}`
            },
            {
              stepNum: 4,
              action: `Sustituimos la condición inicial $y(0) = ${y0}$ para hallar $K$`,
              why: 'Al evaluar en $x = 0$, el exponente vale $0$ y $e^0 = 1$.',
              math: `${y0} = K e^{0} \\implies K = ${y0} \\implies y(x) = ${y0}e^{${halfK}x^2}`
            }
          ],
          verification: `Derivamos $y(x) = ${y0}e^{${halfK}x^2}$: $y'(x) = ${y0}(${k}x)e^{${halfK}x^2} = ${k}xy$, y $y(0) = ${y0}e^0 = ${y0}$ ✓.`,
          finalAnswer: `$y(x) = ${y0}e^{${halfK}x^2}$`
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
              math: `z - ${z0} = ${fx0}(x - ${x0}) + ${fy0}(y - ${y0}) \\implies z = ${fx0}x - ${fx0 * x0} + ${fy0}y - ${fy0 * y0} + ${z0} \\implies ${planeEq}`
            }
          ],
          verification: `Comprobamos que el punto $(${x0}, ${y0}, ${z0})$ pertenece al plano: $z = ${fx0}(${x0}) + ${fy0}(${y0}) ${sTerm(constTerm)} = ${fx0 * x0 + fy0 * y0 + constTerm} = ${z0}$ ✓.`,
          finalAnswer: `$\\nabla f(${x0}, ${y0}) = \\langle ${fx0}, ${fy0} \\rangle$; plano tangente: $${planeEq}$.`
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
          verification: `La suma parcial $S_1 = ${a} + ${fracLatex(a * p, q)}$ es menor que $S = ${sumTex}$, y la razón positiva garantiza aproximación creciente hacia $S$ ✓.`,
          finalAnswer: `Converge y su suma exacta es $S = ${sumTex}$.`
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
        const B = -(r1 + r2);
        const C = r1 * r2;
        const disc = B * B - 4 * C;
        const sqrtDisc = Math.round(Math.sqrt(disc));
        const eq = `x^2${sTerm(B, 'x')}${sTerm(C)} = 0`;
        return {
          title: 'Ecuación cuadrática resuelta por fórmula general paso a paso',
          needsPlane: false,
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
              math: `\\Delta = (${B})^2 - 4(1)(${C}) = ${B * B} - (${4 * C}) = ${disc}`
            },
            {
              stepNum: 2,
              action: 'Extraemos la raíz cuadrada exacta del discriminante',
              why: `Como $\\Delta = ${disc} > 0$ es cuadrado perfecto, hay dos raíces reales exactas.`,
              math: `\\sqrt{\\Delta} = \\sqrt{${disc}} = ${sqrtDisc}`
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
              math: `x_1 = \\frac{${-B} + ${sqrtDisc}}{2} = \\frac{${-B + sqrtDisc}}{2} = ${Math.max(r1, r2)}, \\qquad x_2 = \\frac{${-B} - ${sqrtDisc}}{2} = \\frac{${-B - sqrtDisc}}{2} = ${Math.min(r1, r2)}`
            }
          ],
          verification: `Relaciones de Vieta: suma $x_1 + x_2 = ${r1 + r2} = -b$ y producto $x_1 \\cdot x_2 = ${r1 * r2} = c$ ✓.`,
          finalAnswer: `$x_1 = ${Math.max(r1, r2)}$ y $x_2 = ${Math.min(r1, r2)}$.`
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
        return {
          title: 'Inecuación cuadrática por puntos críticos y tabla de signos',
          needsPlane: false,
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
              math: `(x ${sTerm(-r1)})(x ${sTerm(-r2)}) ${op} 0`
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
          verification: `Probamos $x = ${r1 + 1} \\in (${r1}, ${r2})$: $(${r1 + 1} - ${parenNum(r1)})(${r1 + 1} - ${parenNum(r2)}) = (1)(${r1 + 1 - r2}) < 0$, lo cual ${leq ? 'cumple $\\le 0$' : 'no cumple $> 0$'} ✓.`,
          finalAnswer: `$x \\in ${solInterval}$`
        };
      }
    },
    {
      id: 'alg-sistema-2x2',
      subjectId: 'algebra',
      topicId: 'alg-3',
      topicTitle: 'Sistemas de Ecuaciones 2×2',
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
        return {
          title: 'Sistema lineal 2×2 por reducción y comprobación',
          needsPlane: true,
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
              math: `x = \\frac{${c1 + c2}}{${a1 + a2}} = ${x}`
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
              math: `${b1}y = ${c1} - ${parenNum(a1 * x)} = ${c1 - a1 * x} \\implies y = \\frac{${c1 - a1 * x}}{${b1}} = ${y}`
            }
          ],
          verification: `Sustituimos $(${x}, ${y})$ en (2): $${a2}(${x}) ${sTerm(b2)}(${y}) = ${a2 * x + b2 * y} = ${c2}$ ✓.`,
          finalAnswer: `$x = ${x},\\; y = ${y}$ (punto de intersección $(${x}, ${y})$).`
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
        return {
          title: 'Término n-ésimo y suma de una progresión aritmética',
          needsPlane: false,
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
              math: `d = ${a1 + d} - ${a1} = ${d}, \\qquad ${a1 + 2 * d} - ${a1 + d} = ${d}`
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
              math: `a_{${n}} = ${a1} + ${(n - 1) * d} = ${an}`
            },
            {
              stepNum: 4,
              action: `Aplicamos la fórmula de Gauss para la suma parcial $S_{${n}}$`,
              why: 'Emparejamos el primer término con el último y multiplicamos por $n/2$.',
              math: `S_{${n}} = \\frac{${n}(${a1} + ${an})}{2} = \\frac{${n}(${a1 + an})}{2} = \\frac{${n * (a1 + an)}}{2} = ${Sn}`
            }
          ],
          verification: `Promedio de la progresión: $\\frac{a_1 + a_{${n}}}{2} = ${fracLatex(a1 + an, 2)}$; multiplicado por $${n}$ términos da exactamente $${Sn}$ ✓.`,
          finalAnswer: `$a_{${n}} = ${an}$ y $S_{${n}} = ${Sn}$.`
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
        return {
          title: 'Suma y resta combinada de fracciones por MCM',
          needsPlane: false,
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
              math: `\\frac{${a}}{${b}} = \\frac{${a}\\cdot ${m / b}}{${m}} = \\frac{${n1}}{${m}}, \\quad \\frac{${c}}{${d}} = \\frac{${c}\\cdot ${m / d}}{${m}} = \\frac{${n2}}{${m}}, \\quad \\frac{${e}}{${f}} = \\frac{${e}\\cdot ${m / f}}{${m}} = \\frac{${n3}}{${m}}`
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
              math: `\\frac{${tot}}{${m}} = ${ans}`
            }
          ],
          verification: `Comprobación decimal aproximada: $${(a / b).toFixed(3)} + ${(c / d).toFixed(3)} - ${(e / f).toFixed(3)} \\approx ${(tot / m).toFixed(3)}$ ✓.`,
          finalAnswer: `$${ans}$`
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
        return {
          title: 'Cateto faltante por Pitágoras, perímetro y área de triángulo rectángulo',
          needsPlane: false,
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
              math: `b^2 = c^2 - a^2 = (${c})^2 - (${a})^2`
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
          verification: `Comprobamos la igualdad pitagórica: $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c} = ${c}^2$ ✓.`,
          finalAnswer: `$b = ${b}\\text{ cm}$, $P = ${per}\\text{ cm}$ y $A = ${area}\\text{ cm}^2$.`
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
        // Use 60 deg (cos=1/2) or 120 deg (cos=-1/2) with clean integer third side:
        // For 60 deg: (a,b,c) = (3,8,7), (5,8,7), (7,8,7->no), (5,7,sqrt(39)), (3,5,sqrt(19)), (8,15,13)
        // For 120 deg: (3,5,7), (5,16,19), (7,8,13), (3,8,sqrt(97))
        const kits = [
          { a: 3, b: 8, deg: 60, cosTex: '\\frac{1}{2}', c: 7, sgn: -1 },
          { a: 5, b: 8, deg: 60, cosTex: '\\frac{1}{2}', c: 7, sgn: -1 },
          { a: 8, b: 15, deg: 60, cosTex: '\\frac{1}{2}', c: 13, sgn: -1 },
          { a: 3, b: 5, deg: 120, cosTex: '-\\frac{1}{2}', c: 7, sgn: 1 },
          { a: 7, b: 8, deg: 120, cosTex: '-\\frac{1}{2}', c: 13, sgn: 1 }
        ];
        const k = rPick(rng, kits);
        const cross = k.a * k.b; // since 2ab*(1/2) = ab
        return {
          title: 'Cálculo de lado opuesto mediante la Ley de Cosenos',
          needsPlane: false,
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
              math: `c = \\sqrt{${k.c * k.c}} = ${k.c}\\text{ m}`
            }
          ],
          verification: `Desigualdad triangular verificada: $|${k.a} - ${k.b}| = ${Math.abs(k.a - k.b)} < ${k.c} < ${k.a + k.b} = a + b$ ✓.`,
          finalAnswer: `$c = ${k.c}\\text{ m}$`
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
        // f(x) = (ax + b)/(x + c) => y(x+c) = ax + b => x(y-a) = b - cy => f^{-1}(x) = (b - cx)/(x - a)
        return {
          title: 'Dominio, asíntotas y función inversa de una función homográfica',
          needsPlane: true,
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
              math: `x ${sTerm(c)} \\neq 0 \\implies x \\neq ${-c} \\implies \\text{Dom}(f) = \\mathbb{R} \\setminus \\{${-c}\\}`
            },
            {
              stepNum: 2,
              action: 'Determinamos la asíntota horizontal tomando el cociente de coeficientes líderes',
              why: `Numerador y denominador tienen grado $1$; cuando $x \\to \\pm\\infty$, $f(x) \\to \\frac{${a}}{1} = ${a}$.`,
              math: `y = ${a} \\quad \\implies \\quad \\text{Rango}(f) = \\mathbb{R} \\setminus \\{${a}\\}`
            },
            {
              stepNum: 3,
              action: `Escribimos $y = \\frac{${a}x ${sTerm(b)}}{x ${sTerm(c)}}$ y multiplicamos ambos lados por $(x ${sTerm(c)})$`,
              why: 'Eliminamos el denominador para agrupar todos los términos que contienen $x$.',
              math: `y(x ${sTerm(c)}) = ${a}x ${sTerm(b)} \\implies xy ${sTerm(c, 'y')} = ${a}x ${sTerm(b)}`
            },
            {
              stepNum: 4,
              action: 'Agrupamos los términos con $x$ a la izquierda, factorizamos $x$ y despejamos',
              why: 'Al sacar $x$ como factor común queda una ecuación lineal directa para $x$.',
              math: `xy - ${a}x = ${sTerm(-c, 'y', true)}${sTerm(b)} \\implies x(y - ${a}) = ${sTerm(-c, 'y', true)}${sTerm(b)} \\implies x = \\frac{${sTerm(-c, 'y', true)}${sTerm(b)}}{y - ${a}}`
            },
            {
              stepNum: 5,
              action: 'Intercambiamos $x$ por $y$ para escribir la función inversa $f^{-1}(x)$',
              why: `El dominio de $f^{-1}$ coincide exactamente con el rango de $f$ ($x \\neq ${a}$).`,
              math: `f^{-1}(x) = \\frac{${sTerm(-c, 'x', true)}${sTerm(b)}}{x - ${a}}, \\qquad x \\neq ${a}`
            }
          ],
          verification: `Probamos en $x = 0$: $f(0) = ${fracLatex(b, c)}$ y al evaluar $f^{-1}\\left(${fracLatex(b, c)}\\right)$ el numerador da $-${c}\\cdot\\frac{${b}}{${c}} ${sTerm(b)} = 0$, regresando a $0$ ✓.`,
          finalAnswer: `$\\text{Dom}(f) = \\mathbb{R}\\setminus\\{${-c}\\}$, A.H. $y = ${a}$, y $f^{-1}(x) = \\frac{${sTerm(-c, 'x', true)}${sTerm(b)}}{x - ${a}}$.`
        };
      }
    },

    /* ================= ÁLGEBRA LINEAL Y VECTORES ================= */
    {
      id: 'lin-vectores-cruz-plano',
      subjectId: 'algebra-lineal',
      topicId: 'lin-1',
      topicTitle: 'Vectores en ℝ³, Producto Cruz y Plano',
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
        return {
          title: 'Producto punto, producto cruz y área del paralelogramo en ℝ³',
          needsPlane: false,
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
              math: `\\begin{aligned} c_x &= (${u2})(${v3}) - (${u3})(${v2}) = ${u2 * v3} - (${u3 * v2}) = ${cx} \\\\ c_y &= -\\big[(${u1})(${v3}) - (${u3})(${v1})\\big] = -(${u1 * v3} - (${u3 * v1})) = ${cy} \\\\ c_z &= (${u1})(${v2}) - (${u2})(${v1}) = ${u1 * v2} - (${u2 * v1}) = ${cz} \\end{aligned}`
            },
            {
              stepNum: 4,
              action: 'Calculamos la norma $\\|\\vec{u} \\times \\vec{v}\\|$ para obtener el área del paralelogramo',
              why: 'La magnitud del producto cruz equivale geométricamente al área del paralelogramo generado por ambos vectores.',
              math: `A = \\sqrt{(${cx})^2 + (${cy})^2 + (${cz})^2} = \\sqrt{${cx * cx} + ${cy * cy} + ${cz * cz}} = \\sqrt{${nSq}}`
            }
          ],
          verification: `Ortogonalidad comprobada: $(\\vec{u} \\times \\vec{v}) \\cdot \\vec{u} = (${cx})(${u1}) + (${cy})(${u2}) + (${cz})(${u3}) = ${cx * u1 + cy * u2 + cz * u3} = 0$ ✓.`,
          finalAnswer: `$\\vec{u}\\cdot\\vec{v} = ${dot}$; $\\vec{u}\\times\\vec{v} = \\langle ${cx}, ${cy}, ${cz} \\rangle$; Área $= \\sqrt{${nSq}}\\text{ u}^2$.`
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
        return {
          title: 'Determinante e inversa exacta de una matriz 2×2',
          needsPlane: false,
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
              math: `\\det(A) = (${a})(${d}) - (${b})(${c}) = ${a * d} - ${b * c} = ${det} \\neq 0`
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
              math: `A^{-1} = ${fracLatex(1, det)}\\begin{pmatrix} ${d} & ${-b} \\\\ ${-c} & ${a} \\end{pmatrix} = \\begin{pmatrix} ${fracLatex(d, det)} & ${fracLatex(-b, det)} \\\\ ${fracLatex(-c, det)} & ${fracLatex(a, det)} \\end{pmatrix}`
            },
            {
              stepNum: 4,
              action: 'Verificamos multiplicando $A \\cdot A^{-1}$',
              why: 'El producto debe devolver exactamente la matriz identidad $I_2$.',
              math: `A \\cdot A^{-1} = \\frac{1}{${det}}\\begin{pmatrix} ${a * d - b * c} & ${-a * b + b * a} \\\\ ${c * d - d * c} & ${-c * b + d * a} \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}`
            }
          ],
          verification: `Comprobamos que $\\det(A^{-1}) = \\frac{1}{\\det(A)} = ${fracLatex(1, det)}$ ✓.`,
          finalAnswer: `$\\det(A) = ${det}$ y $A^{-1} = \\begin{pmatrix} ${fracLatex(d, det)} & ${fracLatex(-b, det)} \\\\ ${fracLatex(-c, det)} & ${fracLatex(a, det)} \\end{pmatrix}$.`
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
        return {
          title: 'Media, mediana, rango y varianza poblacional de un conjunto de datos',
          needsPlane: false,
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
              math: `\\mu = \\frac{${data.join(' + ')}}{5} = \\frac{${sum}}{5} = ${m}`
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
          verification: `La suma de desviaciones sin elevar al cuadrado es $(-${d2}) + (-${d1}) + 0 + ${d1} + ${d2} = 0$, lo que confirma que $\\mu = ${m}$ es exacta ✓.`,
          finalAnswer: `$\\mu = ${m}$, mediana $= ${m}$, rango $= ${2 * d2}$, varianza $\\sigma^2 = ${varPop}$.`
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
              math: `P(R_1 \\cap R_2) = \\frac{${red}}{${tot}} \\cdot \\frac{${red - 1}}{${tot - 1}} = \\frac{${num}}{${den}}`
            },
            {
              stepNum: 4,
              action: `Simplificamos la fracción dividiendo entre $\\text{MCD}(${num}, ${den}) = ${gcd(num, den)}$`,
              why: 'Presentamos la probabilidad exacta irreducible y su porcentaje aproximado.',
              math: `P(R_1 \\cap R_2) = ${ans} \\approx ${((num / den) * 100).toFixed(1)}\\%`
            }
          ],
          verification: `Por combinatoria: $\\frac{\\binom{${red}}{2}}{\\binom{${tot}}{2}} = \\frac{${num / 2}}{${den / 2}} = ${ans}$ ✓.`,
          finalAnswer: `$P(R_1 \\cap R_2) = ${ans}$ ($\\approx ${((num / den) * 100).toFixed(1)}\\%$).`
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
        return {
          title: 'Distancia mínima exacta de un punto a una recta',
          needsPlane: true,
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
              math: `\\sqrt{(${A})^2 + (${B})^2} = \\sqrt{${A * A} + ${B * B}} = \\sqrt{${norm * norm}} = ${norm}`
            },
            {
              stepNum: 4,
              action: 'Dividimos el valor absoluto entre la norma para obtener la distancia exacta',
              why: 'Simplificamos el cociente final.',
              math: `d(P, L) = \\frac{${Math.abs(evalVal)}}{${norm}} = ${k}`
            }
          ],
          verification: `Como $d = ${k} > 0$, el punto $P(${x0}, ${y0})$ no pertenece a la recta y su proyección ortogonal está a exactamente $${k}$ unidades ✓.`,
          finalAnswer: `$d(P, L) = ${k}$ unidades.`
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
          title: 'Curvatura κ y radio de curvatura R de una parábola',
          needsPlane: true,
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
              math: `y'(${x0}) = ${yp}, \\qquad y''(${x0}) = ${ypp}`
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
              math: `R = \\frac{1}{\\kappa(${x0})} = ${rLatex}`
            }
          ],
          verification: `En el vértice $x = 0$ la parábola $y = ${a === 1 ? '' : a}x^2$ alcanza su máxima curvatura $\\kappa_{\\max} = ${2 * a}$ (con radio $R = ${fracLatex(1, 2 * a)} = 2p$) ✓.`,
          finalAnswer: `$\\kappa(${x0}) = ${kLatex}$ y radio de curvatura $R = ${rLatex}$.`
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
        // y = (2/3) x^{3/2} on [0, b] where b is 3 or 8 so 1 + b = 4 or 9 (perfect square!)
        const b = rPick(rng, [3, 8, 15]);
        const s = Math.round(Math.sqrt(1 + b)); // 2, 3, 4
        const s3 = s * s * s; // 8, 27, 64
        const ans = fracLatex(2 * (s3 - 1), 3);
        return {
          title: 'Longitud de arco exacta de una curva semicúbica',
          needsPlane: true,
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
              math: `y'(x) = \\frac{2}{3} \\cdot \\frac{3}{2} x^{3/2 - 1} = x^{1/2} = \\sqrt{x}`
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
              math: `L = \\int_{1}^{${b + 1}} u^{1/2}\\,du = \\left[\\frac{2}{3}u^{3/2}\\right]_{1}^{${b + 1}}`
            },
            {
              stepNum: 4,
              action: `Evaluamos en $u = ${b + 1}$ (usando $\\sqrt{${b + 1}} = ${s}$) y restamos en $u = 1$`,
              why: 'Primero sacamos la raíz cuadrada exacta y luego elevamos al cubo.',
              math: `L = \\frac{2}{3}\\left((${b + 1})^{3/2} - 1^{3/2}\\right) = \\frac{2}{3}\\left(${s}^3 - 1\\right) = \\frac{2}{3}(${s3 - 1}) = ${ans}`
            }
          ],
          verification: `La cuerda recta entre $(0, 0)$ y $(${b}, \\frac{2}{3}${b}^{3/2})$ es estrictamente más corta que el arco $L = ${ans}$ ✓.`,
          finalAnswer: `$L = ${ans}$ unidades.`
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
              math: `du = dx, \\qquad v = \\int e^{${k}x}\\,dx = \\frac{1}{${k}}e^{${k}x}`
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
          verification: `Derivando $\\frac{e^{${k}x}}{${k * k}}(${k}x - 1)$: $\\frac{${k}e^{${k}x}(${k}x - 1) + ${k}e^{${k}x}}{${k * k}} = \\frac{${k * k}x e^{${k}x}}{${k * k}} = x e^{${k}x}$ ✓.`,
          finalAnswer: `$\\frac{x}{${k}}e^{${k}x} - \\frac{1}{${k * k}}e^{${k}x} + C$`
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
        // Area between y = a x - x^2 (top) and y = 0 (or y = x => intersect at 0 and a-1)
        // Let's do y = (a+1)x - x^2 and y = x => intersect at x = 0 and x = a!
        // Integral_0^a (a x - x^2) dx = a^3 / 6
        const ans = fracLatex(a * a * a, 6);
        const topEq = `${a + 1}x - x^2`;
        return {
          title: 'Área exacta encerrada entre una parábola y una recta',
          needsPlane: true,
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
              math: `${topEq} = x \\implies ${a}x - x^2 = 0 \\implies x(${a} - x) = 0 \\implies x_1 = 0,\\; x_2 = ${a}`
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
          verification: `Atajo parabólico de Arquímedes: $A = \\frac{|A_{\\text{cuad}}|}{6}(x_2 - x_1)^3 = \\frac{1}{6}(${a})^3 = ${ans}$ ✓.`,
          finalAnswer: `$A = ${ans}\\text{ u}^2$`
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
        // int_0^a int_0^b (2p x + 2q y) dy dx
        // inner wrt y: [2p x y + q y^2]_0^b = 2p b x + q b^2
        // outer wrt x: [p b x^2 + q b^2 x]_0^a = p b a^2 + q b^2 a
        const ans = p * b * a * a + q * b * b * a;
        return {
          title: 'Evaluación paso a paso de una integral doble sobre un rectángulo',
          needsPlane: false,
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
              math: `${2 * p}x(${b}) + ${q}(${b})^2 - 0 = ${2 * p * b}x + ${q * b * b}`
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
          verification: `Valor medio del integrando en el centro $(${fracLatex(a, 2)}, ${fracLatex(b, 2)})$ multiplicado por el área $ab = ${a * b}$: $(${p * a + q * b})(${a * b}) = ${ans}$ ✓.`,
          finalAnswer: `$${ans}$`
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
          title: 'Resolución de sistema lineal 2×2 por Regla de Cramer',
          needsPlane: false,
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
              math: `\\Delta = \\begin{vmatrix} ${a1} & ${b1} \\\\ ${a2} & ${b2} \\end{vmatrix} = (${a1})(${b2}) - (${b1})(${a2}) = ${a1 * b2} - ${b1 * a2} = ${D}`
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
              math: `x = \\frac{${Dx}}{${D}} = ${x}, \\qquad y = \\frac{${Dy}}{${D}} = ${y}`
            }
          ],
          verification: `Sustituyendo en ambas ecuaciones: $${a1}(${x}) + ${b1}(${y}) = ${c1}$ y $${a2}(${x}) + ${b2}(${y}) = ${c2}$ ✓.`,
          finalAnswer: `$x = ${x},\\; y = ${y}$ (con $\\Delta = ${D},\\; \\Delta_x = ${Dx},\\; \\Delta_y = ${Dy}$).`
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
        return {
          title: 'Cálculo exacto con la Distribución Binomial (moneda justa)',
          needsPlane: false,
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
              math: `P(X = ${k}) = ${ans} \\approx ${((comb / den) * 100).toFixed(2)}\\%`
            }
          ],
          verification: `La probabilidad está en $(0, 1)$ y la suma $\\sum_{j=0}^{${n}}\\binom{${n}}{j}\\frac{1}{${den}} = \\frac{${den}}{${den}} = 1$ ✓.`,
          finalAnswer: `$P(X = ${k}) = ${ans}$ ($\\approx ${((comb / den) * 100).toFixed(2)}\\%$).`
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
        return {
          style: 'directo',
          title: 'Derivada directa $f\'(x)$ y evaluación $f\'(x_0)$',
          needsPlane: false,
          statement: `$$f(x) = ${fExpr} \\implies \\text{Calcula } f'(x) \\text{ y } f'(${x0}).$$`,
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
              math: `f'(${x0}) = ${3 * a}(${x0})^2 ${sTerm(2 * b)}(${x0}) ${sTerm(c)} = ${3 * a * x0 * x0} + (${2 * b * x0}) + (${c})`
            },
            {
              stepNum: 4,
              action: 'Sumamos los tres enteros respetando signos',
              why: 'Obtenemos el valor numérico exacto de la derivada en el punto pedido.',
              math: `f'(${x0}) = ${val}`
            }
          ],
          verification: `Segunda derivada $f''(x) = ${6 * a}x${sTerm(2 * b)}$ confirma el grado $2$ de $f'(x)$ y la sustitución directa entrega $${val}$ ✓.`,
          finalAnswer: `$f'(x) = ${fpExpr}$ y $f'(${x0}) = ${val}$.`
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
          title: 'Límite 0/0 directo por racionalización',
          needsPlane: false,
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
              math: `\\frac{\\sqrt{${a}} - ${k}}{${a} - ${a}} = \\frac{0}{0}`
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
              math: `\\lim_{x \\to ${a}} \\frac{1}{\\sqrt{x} + ${k}}`
            },
            {
              stepNum: 4,
              action: `Sustituimos $x = ${a}$ directamente`,
              why: 'El denominador ya no es nulo.',
              math: `\\frac{1}{\\sqrt{${a}} + ${k}} = \\frac{1}{${k} + ${k}} = ${ans}`
            }
          ],
          verification: `También equivale a $f'(${a})$ para $f(x)=\\sqrt{x}$: $\\frac{1}{2\\sqrt{${a}}} = ${ans}$ ✓.`,
          finalAnswer: `$${ans}$`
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
        return {
          style: 'directo',
          title: 'Integral definida polinomial directa',
          needsPlane: false,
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
              math: `\\int_{0}^{${upper}} (${integrand})\\,dx = ${val} - 0 = ${val}`
            }
          ],
          verification: `Derivando $F(x) = ${anti}$ recuperamos exactamente $F'(x) = ${integrand}$ ✓.`,
          finalAnswer: `$${val}$`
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
        return {
          style: 'directo',
          title: 'Parámetro $p$, foco $F$ y directriz directos desde forma ordinaria',
          needsPlane: true,
          statement: `$$${eq} \\implies \\text{Halla } V,\\; p,\\; F \\text{ y la directriz.}$$`,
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
              math: `4p = ${4 * p} \\implies p = \\frac{${4 * p}}{4} = ${p}`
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
          verification: `El vértice $V(${h}, ${k})$ es el punto medio exacto entre $F(${h}, ${k + p})$ y $(${h}, ${k - p})$ sobre la directriz ✓.`,
          finalAnswer: `$V(${h}, ${k})$, $p = ${p}$, $F(${h}, ${k + p})$, directriz $y = ${k - p}$.`
        };
      }
    }
  ];

  const SUBJECT_LABELS = {
    todos: 'Mixto (Todas las 12 Materias)',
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
        statement: built.statement,
        givenData: Array.isArray(built.givenData) ? built.givenData : [],
        detailedSteps: Array.isArray(built.detailedSteps) ? built.detailedSteps : [],
        verification: built.verification || '',
        finalAnswer: built.finalAnswer || ''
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
      usableH: 255,
      usableHWithHeader: 230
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
      usableH: 270,
      usableHWithHeader: 245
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
      usableH: 330,
      usableHWithHeader: 305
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

  function renderMillimeterDesignInBox(type, uid, pal, bx, by, bw, bh) {
    if (type === 'classic') {
      return `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="url(#${uid}-10)" stroke="${pal.mm10}" stroke-width="0.5" />`;
    }

    if (type === 'cartesian') {
      const gx = bx;
      const gy = by;
      const gw = bw;
      const gh = bh;
      // Align center to nearest 10mm line inside box
      const cx = gx + Math.round((gw / 2) / 10) * 10;
      const cy = gy + Math.round((gh / 2) / 10) * 10;
      return `
        <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#${uid}-10)" stroke="${pal.mm10}" stroke-width="0.5" />
        ${buildCartesianAxesOverlay(cx, cy, gx, gy, gw, gh, 10, pal.axis)}
      `;
    }

    if (type === 'quad-cartesian') {
      const gap = 8;
      const cw = Math.max(30, Math.floor(((bw - gap) / 2) / 5) * 5);
      const ch = Math.max(30, Math.floor(((bh - gap) / 2) / 5) * 5);
      const padX = Math.max(0, (bw - (2 * cw + gap)) / 2);
      const padY = Math.max(0, (bh - (2 * ch + gap)) / 2);
      const boxes = [
        { x: bx + padX, y: by + padY, label: 'Gráfica 1' },
        { x: bx + padX + cw + gap, y: by + padY, label: 'Gráfica 2' },
        { x: bx + padX, y: by + padY + ch + gap, label: 'Gráfica 3' },
        { x: bx + padX + cw + gap, y: by + padY + ch + gap, label: 'Gráfica 4' }
      ];
      return boxes.map((b) => {
        const cx = b.x + Math.round((cw / 2) / 10) * 10;
        const cy = b.y + Math.round((ch / 2) / 10) * 10;
        return `
          <g>
            <rect x="${b.x}" y="${b.y}" width="${cw}" height="${ch}" fill="url(#${uid}-10)" stroke="${pal.mm10}" stroke-width="0.45" />
            ${buildCartesianAxesOverlay(cx, cy, b.x, b.y, cw, ch, 10, pal.axis)}
            <text x="${b.x + 2.5}" y="${b.y + 4.2}" font-size="2.6" font-weight="700" font-family="sans-serif" fill="${pal.axis}">${b.label}</text>
          </g>
        `;
      }).join('');
    }

    if (type === 'polar') {
      const cx = bx + bw / 2;
      const cy = by + bh / 2;
      const maxR = Math.max(16, Math.floor((Math.min(bw, bh) / 2 - 7) / 4) * 4);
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
        <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#ffffff" stroke="${pal.mm10}" stroke-width="0.45" />
        ${rings.join('')}
        ${rays.join('')}
        <circle cx="${cx}" cy="${cy}" r="0.9" fill="${pal.axis}" />
      `;
    }

    if (type === 'isometric') {
      const step = 8;
      const lines = [];
      const dx = step * Math.cos(Math.PI / 6);
      const tan30 = Math.tan(Math.PI / 6);
      for (let x = bx; x <= bx + bw; x += dx) {
        lines.push(`<line x1="${x.toFixed(2)}" y1="${by}" x2="${x.toFixed(2)}" y2="${by + bh}" stroke="${pal.mm5}" stroke-width="0.2" />`);
      }
      for (let y = by - bw; y <= by + bh + bw; y += step) {
        const yEnd1 = y + bw * tan30;
        const yEnd2 = y - bw * tan30;
        lines.push(`<line x1="${bx}" y1="${y.toFixed(2)}" x2="${bx + bw}" y2="${yEnd1.toFixed(2)}" stroke="${pal.mm5}" stroke-width="0.2" />`);
        lines.push(`<line x1="${bx}" y1="${y.toFixed(2)}" x2="${bx + bw}" y2="${yEnd2.toFixed(2)}" stroke="${pal.mm5}" stroke-width="0.2" />`);
      }
      const cx = bx + bw / 2;
      const cy = by + bh / 2;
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
        <clipPath id="${uid}-clip"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" /></clipPath>
        <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#ffffff" stroke="${pal.mm10}" stroke-width="0.5" />
        <g clip-path="url(#${uid}-clip)">${lines.join('')}</g>
        ${axes3d}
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

    // Determinar rectángulo objetivo de la cuadrícula (en mm exactos, múltiplos de 5/10)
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
        bx = Math.round(((W - bw) / 2) / 5) * 5;
        by = Math.round(((H - bh) / 2) / 5) * 5;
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
        bx = Math.round(((W - bw) / 2) / 5) * 5;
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

    const defs = `
      <defs>
        <pattern id="${uid}-1" width="1" height="1" patternUnits="userSpaceOnUse" x="${bx}" y="${by}">
          <path d="M 1 0 L 0 0 0 1" fill="none" stroke="${pal.mm1}" stroke-width="0.14" />
        </pattern>
        <pattern id="${uid}-5" width="5" height="5" patternUnits="userSpaceOnUse" x="${bx}" y="${by}">
          <rect width="5" height="5" fill="url(#${uid}-1)" />
          <path d="M 5 0 L 0 0 0 5" fill="none" stroke="${pal.mm5}" stroke-width="0.22" />
        </pattern>
        <pattern id="${uid}-10" width="10" height="10" patternUnits="userSpaceOnUse" x="${bx}" y="${by}">
          <rect width="10" height="10" fill="url(#${uid}-5)" />
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="${pal.mm10}" stroke-width="0.34" />
        </pattern>
      </defs>
    `;

    const gridBody = renderMillimeterDesignInBox(type, uid, pal, bx, by, bw, bh);

    return `<svg class="ws-milli-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm" data-page-size="${sizeSpec.id}" data-coverage="${coverage}" role="img" aria-label="Hoja milimétrica ${type} ${sizeSpec.label}">${defs}${notesZoneSvg}${gridBody}</svg>`;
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
          <div class="ws-proc-blocks-stack ws-proc-per-${perPage}">
            ${blocks.join('')}
          </div>
          <footer class="ws-sheet-footer">
            <span>${appName} · Hoja de Procedimiento Paso a Paso (${sizeSpec.label} · ${sizeSpec.dimsLabel})</span>
            <span>Orden sugerido: Enunciado → Datos/Fórmula → Pasos justificados → Comprobación → Respuesta</span>
          </footer>
        </section>
      `);
    }
    return pages.join('');
  }

  ns.WorksheetEngine = {
    TEMPLATES,
    SUBJECT_LABELS,
    PAGE_SIZES,
    ALLOWED_EXERCISE_PER_PAGE,
    ALLOWED_SOLUTION_PER_PAGE,
    MILLIMETER_THEMES,
    MILLIMETER_TYPES,
    MILLIMETER_REGIONS,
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
    buildProcedureSheetsHtml
  };
})(window.MatInteractiva);
