/* ==========================================================================
   MATETIC - Tema Autónomo: Trigonometría — Ecuaciones Trigonométricas, Funciones Inversas y Aplicaciones Periódicas
   Archivo: js/data/topics/trig-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('trigonometria', {
    "id": "trig-3",
    "title": "Ecuaciones Trigonométricas, Funciones Inversas y Aplicaciones Periódicas",
    "summary": "Resolución de ecuaciones trigonométricas en [0, 2π) y solución general, funciones inversas (arcsin, arccos, arctan) con sus rangos principales y modelación de ondas periódicas.",
    "graphPreset": "2*sin(x) - 1",
    "interactiveGraph": {
      "mode": "general",
      "title": "Raíces de Ecuaciones Trigonométricas y Ondas Periódicas",
      "description": "Observa los cruces periódicos con el eje $x$ de $2\\sin(x) - 1 = 0$, la forma de una onda armónica $A\\cos(Bx) + D$ y la rama principal de $\\arctan(x)$.",
      "fnExpr": "2*sin(x) - 1",
      "initialX0": 0.5236,
      "presets": [
        {
          "label": "Ecuación $2\\sin(x) - 1 = 0$",
          "expr": "2*sin(x) - 1",
          "x0": 0.5236
        },
        {
          "label": "Onda $3\\cos(2x) + 1$",
          "expr": "3*cos(2*x) + 1",
          "x0": 0
        },
        {
          "label": "Inversa $\\arctan(x)$",
          "expr": "atan(x)",
          "x0": 1
        }
      ]
    },
    "theory": {
      "intro": [
        "Una **ecuación trigonométrica** contiene la incógnita angular dentro de funciones como $\\sin(x)$, $\\cos(x)$ o $\\tan(x)$. Debido a la **periodicidad**, cuando existe una solución en una vuelta completa $[0, 2\\pi)$ suelen existir infinitas soluciones desplazadas por múltiplos enteros del periodo.",
        "Para invertir una función trigonométrica debemos **restringir su dominio** a un intervalo donde sea inyectiva, definiendo así $\\arcsin(x)$, $\\arccos(x)$ y $\\arctan(x)$. Además, las funciones senoidales $y = A\\sin(Bx - C) + D$ modelan fenómenos periódicos reales como mareas, corriente alterna, sonido y movimiento armónico simple."
      ],
      "prerequisites": [
        "Círculo unitario, ángulos notables ($0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}$) y signos por cuadrante.",
        "Identidades trigonométricas fundamentales (pitagórica y ángulo doble).",
        "Factorización de ecuaciones cuadráticas y concepto de función inversa."
      ],
      "detailedExplanation": [
        "Al resolver una ecuación elemental como $\\sin(x) = c$ (con $|c| \\le 1$), el ángulo de referencia $\\alpha = \\arcsin(|c|)$ permite hallar las soluciones en $[0, 2\\pi)$ según los cuadrantes donde la función tiene el signo de $c$. Para la **solución general**, se suma $2k\\pi$ ($k \\in \\mathbb{Z}$) en seno y coseno, y $k\\pi$ en tangente. Si el argumento es compuesto ($\\sin(nx) = c$), primero se despeja $nx$ en $n$ vueltas y al final se divide toda la solución general entre $n$.",
        "Las **funciones trigonométricas inversas** solo devuelven el **valor principal** dentro de sus rangos canónicos: $\\arcsin(x) \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ para $x \\in [-1, 1]$; $\\arccos(x) \\in [0, \\pi]$ para $x \\in [-1, 1]$; y $\\arctan(x) \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ para todo $x \\in \\mathbb{R}$. Para evaluar composiciones como $\\cos(\\arcsin(u))$ se construye un triángulo rectángulo auxiliar.",
        "Toda señal armónica $y = A\\sin(Bx - C) + D$ (con $B > 0$) queda caracterizada por cuatro parámetros físicos: **amplitud** $|A|$ (mitad de la distancia entre máximo y mínimo), **periodo** $T = \\frac{2\\pi}{B}$ (duración de un ciclo completo), **desfase horizontal** $\\phi = \\frac{C}{B}$ y **línea media** $y = D$ (promedio entre máximo $D + |A|$ y mínimo $D - |A|$)."
      ],
      "simpleIntro": "Resolver ecuaciones trigonométricas consiste en despejar el seno, coseno o tangente y luego buscar en el círculo unitario TODOS los ángulos que dan ese valor. Las funciones inversas ($\\arcsin, \\arccos, \\arctan$) te devuelven un único ángulo principal, y las ondas $A\\sin(Bx - C) + D$ describen cualquier fenómeno que sube y baja en ciclos repetitivos.",
      "simplePrereqs": "Necesitas conocer los valores de seno y coseno de $30^\\circ, 45^\\circ, 60^\\circ$, los signos de cada cuadrante y cómo factorizar cuadráticas.",
      "detailedSimple": [
        "Una ecuación como $\\sin(x) = \\frac{1}{2}$ casi siempre tiene dos respuestas por vuelta porque dos cuadrantes comparten el mismo signo; para la respuesta infinita solo agregas $+2k\\pi$ (o $+k\\pi$ en tangente).",
        "$\\arcsin$ y $\\arctan$ siempre responden entre $-90^\\circ$ y $+90^\\circ$ (lado derecho del círculo), mientras $\\arccos$ responde entre $0^\\circ$ y $180^\\circ$ (mitad superior).",
        "En una onda $A\\sin(Bx - C) + D$: $A$ es qué tan alto sube desde el centro, $D$ es la altura del centro, y $B$ controla qué tan rápido vibra (a mayor $B$, menor periodo $T = \\frac{2\\pi}{B}$)."
      ],
      "concepts": [
        {
          "title": "Solución en $[0, 2\\pi)$ vs. Solución General",
          "body": "En $[0, 2\\pi)$ se listan las soluciones de una vuelta. La solución general agrega la periodicidad: $+2k\\pi$ para $\\sin, \\cos$ y $+k\\pi$ para $\\tan$ ($k \\in \\mathbb{Z}$).",
          "simple": "En $[0, 2\\pi)$ das solo los ángulos de la primera vuelta; la solución general añade todas las vueltas futuras y pasadas con $k \\in \\mathbb{Z}$."
        },
        {
          "title": "Rangos Principales de $\\arcsin, \\arccos, \\arctan$",
          "body": "$\\arcsin: [-1,1] \\to \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$; $\\arccos: [-1,1] \\to [0, \\pi]$; $\\arctan: \\mathbb{R} \\to \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$.",
          "simple": "Como las ondas se repiten, cada función inversa recorta solo un trozo del círculo para entregar un único ángulo sin ambigüedad."
        },
        {
          "title": "Parámetros de una Onda Periódica",
          "body": "Para $y = A\\sin(Bx - C) + D$: amplitud $|A|$, periodo $T = \\frac{2\\pi}{|B|}$, frecuencia $f = \\frac{1}{T}$, desfase $\\frac{C}{B}$ y desplazamiento vertical $D$.",
          "simple": "El máximo es $D + |A|$, el mínimo es $D - |A|$, y el tiempo de un ciclo entero es $\\frac{2\\pi}{B}$."
        },
        {
          "title": "Soluciones Extrañas al Elevar al Cuadrado",
          "body": "Al elevar ambos lados de una ecuación trigonométrica al cuadrado pueden introducirse raíces falsas con signo opuesto; siempre deben comprobarse en la ecuación original.",
          "simple": "Si elevas al cuadrado durante el despeje, prueba tus ángulos al final en la ecuación inicial para filtrar soluciones fantasma."
        }
      ],
      "formulas": [
        {
          "label": "Soluciones generales de ecuaciones trigonométricas básicas",
          "expr": "\\sin x = \\sin\\alpha \\iff x = \\alpha + 2k\\pi \\;\\lor\\; x = \\pi - \\alpha + 2k\\pi \\quad ; \\quad \\cos x = \\cos\\alpha \\iff x = \\pm\\alpha + 2k\\pi",
          "note": "Para la tangente, $\\tan x = \\tan\\alpha \\iff x = \\alpha + k\\pi$ con $k \\in \\mathbb{Z}$.",
          "simple": "Seno tiene simetría horizontal ($\\alpha$ y $\\pi - \\alpha$), coseno simetría vertical ($\\pm\\alpha$) y tangente se repite cada media vuelta ($\\pi$)."
        },
        {
          "label": "Identidades algebraicas de composición con inversas",
          "expr": "\\cos(\\arcsin u) = \\sqrt{1 - u^2} \\quad ; \\quad \\sin(\\arccos u) = \\sqrt{1 - u^2} \\quad ; \\quad \\cos(\\arctan u) = \\frac{1}{\\sqrt{1 + u^2}}",
          "note": "Válidas para $u \\in [-1, 1]$ en las dos primeras y para todo $u \\in \\mathbb{R}$ en la tercera.",
          "simple": "No hace falta memorizarlas: dibuja un triángulo rectángulo con el dato $u$, saca el tercer lado con Pitágoras y lee la razón pedida."
        },
        {
          "label": "Modelo armónico periódico general",
          "expr": "y = A\\sin\\big(B(x - \\phi)\\big) + D \\quad ; \\quad |A| = \\frac{y_{\\max} - y_{\\min}}{2} \\quad ; \\quad D = \\frac{y_{\\max} + y_{\\min}}{2} \\quad ; \\quad T = \\frac{2\\pi}{B}",
          "note": "Aplica idénticamente con $\\cos$ (que inicia en su máximo cuando $\\phi = 0$ y $A > 0$).",
          "simple": "Amplitud es la mitad de la diferencia (máx menos mín) y la línea media $D$ es el promedio (máx más mín entre $2$)."
        },
        {
          "label": "Identidad de suma de ángulos inversos complementarios",
          "expr": "\\arcsin(x) + \\arccos(x) = \\frac{\\pi}{2} \\quad (x \\in [-1, 1]) \\quad ; \\quad \\arctan(x) + \\arctan\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2} \\; (x > 0)",
          "note": "Consecuencia directa de que en un triángulo rectángulo los dos ángulos agudos suman $90^\\circ$.",
          "simple": "El ángulo cuyo seno es $x$ y el ángulo cuyo coseno es $x$ siempre suman $90^\\circ$ ($\\frac{\\pi}{2}$)."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de Inyectividad",
          "title": "Existencia y Composición de $\\cos(\\arcsin u) = \\sqrt{1 - u^2}$",
          "hypothesis": "Sea $u \\in [-1, 1]$ y defínase el ángulo principal $\\theta = \\arcsin(u) \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$.",
          "statement": "$\\cos(\\arcsin u) = \\sqrt{1 - u^2}$ (siempre con signo no negativo).",
          "proofSteps": [
            "Por definición de $\\arcsin(u)$, el ángulo $\\theta$ satisface simultáneamente $\\sin\\theta = u$ y $-\\frac{\\pi}{2} \\le \\theta \\le \\frac{\\pi}{2}$.",
            "Por la identidad pitagórica fundamental, $\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - u^2$, luego $\\cos\\theta = \\pm\\sqrt{1 - u^2}$.",
            "En todo el intervalo principal $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ (Cuadrantes IV y I), el coseno es siempre no negativo ($\\cos\\theta \\ge 0$).",
            "Por tanto se descarta el signo negativo y resulta exactamente $\\cos(\\arcsin u) = +\\sqrt{1 - u^2}$. $\\blacksquare$"
          ],
          "simple": "Como $\\arcsin$ siempre vive en la mitad derecha del círculo (donde el coseno es positivo o cero), al despejar $\\cos\\theta$ de $\\sin^2 + \\cos^2 = 1$ siempre elegimos la raíz positiva."
        },
        {
          "badge": "Teorema de Periodicidad",
          "title": "Periodo Fundamental de $f(x) = A\\sin(Bx - C) + D$",
          "hypothesis": "Sean $A \\neq 0$, $B > 0$ y $C, D \\in \\mathbb{R}$.",
          "statement": "El periodo fundamental (mínimo positivo) de $f(x) = A\\sin(Bx - C) + D$ es $T = \\frac{2\\pi}{B}$.",
          "proofSteps": [
            "Buscamos el menor $T > 0$ tal que $f(x + T) = f(x)$ para todo $x \\in \\mathbb{R}$.",
            "Evaluando $f(x + T) = A\\sin\\big(B(x + T) - C\\big) + D = A\\sin\\big((Bx - C) + BT\\big) + D$.",
            "Como el periodo mínimo positivo de la función seno es $2\\pi$, se requiere que el incremento de fase sea exactamente $BT = 2\\pi$.",
            "Despejando con $B > 0$ resulta $T = \\frac{2\\pi}{B}$, independientemente de la amplitud $A$, desfase $C$ o altura media $D$. $\\blacksquare$"
          ],
          "simple": "Multiplicar $x$ por $B$ hace que el ángulo avance $B$ veces más rápido, así que completa la vuelta de $2\\pi$ en un tiempo $B$ veces menor: $T = \\frac{2\\pi}{B}$."
        }
      ]
    },
    "methods": [
      {
        "id": "ecuaciones-basicas-cuadrantes",
        "badge": "Forma 1 · Despeje Directo y Cuadrantes",
        "title": "Resolver $\\sin(nx) = c$, $\\cos(nx) = c$ y $\\tan(nx) = c$",
        "when": "Cuando la ecuación ya contiene (o se despeja a) una sola función trigonométrica igualada a una constante.",
        "idea": "Despeja la razón trigonométrica, verifica que $|c| \\le 1$ (para seno y coseno), ubica los cuadrantes por el signo de $c$ y agrega la periodicidad antes de dividir entre $n$.",
        "simple": "Despejas la función, buscas el ángulo de referencia en el primer cuadrante, lo copias a los cuadrantes con el signo correcto y añades $+2k\\pi$.",
        "steps": [
          "Aísla la razón trigonométrica en un lado de la ecuación.",
          "Halla el ángulo agudo de referencia $\\alpha$ y determina los ángulos en $[0, 2\\pi)$ según el signo.",
          "Si el argumento es $nx$, escribe la solución general para $nx$ y divide TODA la fórmula (incluido $+2k\\pi$) entre $n$."
        ],
        "miniExample": "$2\\cos(x) + \\sqrt{3} = 0 \\implies \\cos(x) = -\\frac{\\sqrt{3}}{2}$ (QII y QIII, ref. $\\frac{\\pi}{6}$) $\\implies x = \\frac{5\\pi}{6}, \\frac{7\\pi}{6}$.",
        "moreExamples": [
          {
            "title": "Ecuación con ángulo múltiplo $\\cos(2x) = 0$",
            "problem": "Encuentra todas las soluciones de $\\cos(2x) = 0$ en $[0, 2\\pi)$.",
            "steps": [
              "El coseno se anula en $\\frac{\\pi}{2} + k\\pi$, así que $2x = \\frac{\\pi}{2} + k\\pi$.",
              "Divide entre $2$: $x = \\frac{\\pi}{4} + k\\frac{\\pi}{2}$ con $k \\in \\mathbb{Z}$.",
              "Sustituye $k = 0, 1, 2, 3$ dentro de $[0, 2\\pi)$: $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$."
            ],
            "result": "$x \\in \\left\\{\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}\\right\\}$"
          },
          {
            "title": "Ecuación básica con tangente",
            "problem": "Resuelve $\\tan(x) = -\\sqrt{3}$ en $[0, 2\\pi)$.",
            "steps": [
              "Ángulo de referencia: $\\tan\\alpha = \\sqrt{3} \\implies \\alpha = \\frac{\\pi}{3}$.",
              "La tangente es negativa en QII ($\\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$) y QIV ($2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$).",
              "Comprueba la diferencia: $\\frac{5\\pi}{3} - \\frac{2\\pi}{3} = \\pi$ (periodo de la tangente)."
            ],
            "result": "$x = \\frac{2\\pi}{3}$ y $x = \\frac{5\\pi}{3}$"
          }
        ],
        "tags": ["trigonometria", "ecuaciones", "cuadrantes"]
      },
      {
        "id": "factorizacion-cuadratica-trig",
        "badge": "Forma 2 · Factorización y Tipo Cuadrático",
        "title": "Factor común y cambio de variable $u = \\sin x$ o $u = \\cos x$",
        "when": "Cuando aparecen potencias como $\\sin^2 x$, $\\cos^2 x$ o productos como $\\sin x \\cos x - \\sin x = 0$.",
        "idea": "Iguala a cero (NUNCA dividas ambos lados por $\\sin x$ o $\\cos x$ porque pierdes raíces), factoriza y resuelve cada factor por separado.",
        "simple": "Cambia $\\sin x$ por una letra $u$, factoriza la ecuación normal y al final vuelve a despejar cada ángulo (descartando valores fuera de $[-1, 1]$).",
        "steps": [
          "Lleva todos los términos a un lado dejando $0$ en el otro.",
          "Extrae factor común o haz $u = \\sin x$ (o $\\cos x, \\tan x$) y factoriza la cuadrática.",
          "Resuelve cada rama elemental y descarta cualquier rama imposible (como $|u| > 1$ para seno/coseno)."
        ],
        "miniExample": "$\\sin x \\cos x = \\frac{1}{2}\\sin x \\implies \\sin x\\left(\\cos x - \\frac{1}{2}\\right) = 0 \\implies x \\in \\left\\{0, \\pi, \\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right\\}$.",
        "moreExamples": [
          {
            "title": "Cuadrática en seno con rama descartada",
            "problem": "Resuelve $\\sin^2 x - 3\\sin x + 2 = 0$ en $[0, 2\\pi)$.",
            "steps": [
              "Haz $u = \\sin x$: $u^2 - 3u + 2 = (u - 1)(u - 2) = 0$.",
              "Rama 1: $\\sin x = 1 \\implies x = \\frac{\\pi}{2}$.",
              "Rama 2: $\\sin x = 2$ no tiene solución real pues $|\\sin x| \\le 1$."
            ],
            "result": "$x = \\frac{\\pi}{2}$"
          },
          {
            "title": "Factor común sin dividir por $\\tan x$",
            "problem": "Resuelve $\\tan^2 x - \\tan x = 0$ en $[0, 2\\pi)$.",
            "steps": [
              "Factoriza $\\tan x(\\tan x - 1) = 0$.",
              "De $\\tan x = 0$ sale $x = 0, \\pi$.",
              "De $\\tan x = 1$ sale $x = \\frac{\\pi}{4}, \\frac{5\\pi}{4}$."
            ],
            "result": "$x \\in \\left\\{0, \\frac{\\pi}{4}, \\pi, \\frac{5\\pi}{4}\\right\\}$"
          }
        ],
        "tags": ["trigonometria", "ecuaciones", "factorizacion"]
      },
      {
        "id": "identidades-angulo-doble",
        "badge": "Forma 3 · Unificación con Identidades",
        "title": "Sustituir pitagóricas o ángulo doble para dejar una sola razón",
        "when": "Cuando la ecuación mezcla seno y coseno, o mezcla ángulos distintos como $x$ y $2x$.",
        "idea": "Reemplaza $\\sin^2 x = 1 - \\cos^2 x$, $\\sin(2x) = 2\\sin x\\cos x$ o $\\cos(2x) = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$ para unificar la ecuación.",
        "simple": "Traduce todas las piezas al mismo \"idioma\" (todo en cosenos, o todo en ángulo sencillo $x$) y luego factoriza como siempre.",
        "steps": [
          "Detecta el término que impide factorizar (otra razón distinta o ángulo doble $2x$).",
          "Elige la identidad que unifique toda la ecuación a la misma función y el mismo ángulo.",
          "Factoriza y resuelve en el intervalo pedido."
        ],
        "miniExample": "$\\cos(2x) + \\cos(x) = 0 \\implies (2\\cos^2 x - 1) + \\cos x = 0 \\implies (2\\cos x - 1)(\\cos x + 1) = 0 \\implies x \\in \\left\\{\\frac{\\pi}{3}, \\pi, \\frac{5\\pi}{3}\\right\\}$.",
        "moreExamples": [
          {
            "title": "Mezcla de $\\sin^2 x$ y $\\cos x$",
            "problem": "Resuelve $2\\sin^2 x + 3\\cos x - 3 = 0$ en $[0, 2\\pi)$.",
            "steps": [
              "Sustituye $\\sin^2 x = 1 - \\cos^2 x$: $2(1 - \\cos^2 x) + 3\\cos x - 3 = 0$.",
              "Reordena: $2\\cos^2 x - 3\\cos x + 1 = 0 \\implies (2\\cos x - 1)(\\cos x - 1) = 0$.",
              "Soluciones: $\\cos x = \\frac{1}{2} \\to \\frac{\\pi}{3}, \\frac{5\\pi}{3}$; y $\\cos x = 1 \\to 0$."
            ],
            "result": "$x \\in \\left\\{0, \\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right\\}$"
          },
          {
            "title": "Ecuación lineal $\\sin x = \\cos x$ dividiendo por $\\cos x$",
            "problem": "Resuelve $\\sin x = \\sqrt{3}\\cos x$ en $[0, 2\\pi)$.",
            "steps": [
              "Verifica que donde $\\cos x = 0$, $\\sin x = \\pm 1 \\neq 0$, así que dividir por $\\cos x$ no pierde soluciones.",
              "Divide ambos lados por $\\cos x$: $\\tan x = \\sqrt{3}$.",
              "Resuelve en $[0, 2\\pi)$: $x = \\frac{\\pi}{3}$ y $x = \\frac{4\\pi}{3}$."
            ],
            "result": "$x = \\frac{\\pi}{3}$ y $x = \\frac{4\\pi}{3}$"
          }
        ],
        "tags": ["trigonometria", "identidades", "angulo-doble"]
      },
      {
        "id": "funciones-inversas-dominios",
        "badge": "Forma 4 · Funciones Inversas y Triángulo Auxiliar",
        "title": "Evaluar $\\arcsin, \\arccos, \\arctan$ y composiciones exactas",
        "when": "Para hallar valores exactos de funciones inversas o expresiones como $\\tan(\\arccos u)$ o $\\arcsin(\\sin \\theta)$.",
        "idea": "Respeta estrictamente el rango principal de la inversa; para composiciones cruzadas nombra $\\theta$ al arco inverso y resuelve un triángulo rectángulo con Pitágoras.",
        "simple": "Nombra $\\theta$ a la función inversa, dibuja su triángulo rectángulo en el cuadrante permitido por su rango y saca el lado faltante con Pitágoras.",
        "steps": [
          "Comprueba que el argumento pertenece al dominio de la inversa ($[-1, 1]$ para $\\arcsin, \\arccos$; $\\mathbb{R}$ para $\\arctan$).",
          "Asigna $\\theta$ dentro del rango principal exacto ($[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ o $[0, \\pi]$).",
          "Si hay una composición externa (ej. $\\sin(\\arctan u)$), construye el triángulo rectángulo y lee la razón pedida con el signo del cuadrante."
        ],
        "miniExample": "$\\tan\\left(\\arcsin\\frac{3}{5}\\right)$: cateto opuesto $3$, hipotenusa $5 \\implies$ adyacente $4 \\implies \\tan\\theta = \\frac{3}{4}$.",
        "moreExamples": [
          {
            "title": "Trampa clásica de $\\arcsin(\\sin\\theta)$ fuera del rango principal",
            "problem": "Calcula el valor exacto de $\\arcsin\\left(\\sin\\frac{5\\pi}{6}\\right)$.",
            "steps": [
              "Nota que $\\frac{5\\pi}{6} \\notin \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, así que NO se cancelan directamente.",
              "Evalúa el interior: $\\sin\\frac{5\\pi}{6} = \\frac{1}{2}$.",
              "Busca el ángulo en $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ con seno $\\frac{1}{2}$: es $\\frac{\\pi}{6}$."
            ],
            "result": "$\\frac{\\pi}{6}$"
          },
          {
            "title": "Composición con argumento negativo",
            "problem": "Calcula $\\sin\\left(\\arccos\\left(-\\frac{4}{5}\\right)\\right)$.",
            "steps": [
              "Sea $\\theta = \\arccos\\left(-\\frac{4}{5}\\right)$. Como el rango de $\\arccos$ es $[0, \\pi]$ y el coseno es negativo, $\\theta$ está en QII.",
              "Con cateto adyacente $-4$ e hipotenusa $5$, el cateto opuesto positivo en QII es $\\sqrt{5^2 - 4^2} = 3$.",
              "Por tanto $\\sin\\theta = \\frac{3}{5}$."
            ],
            "result": "$\\frac{3}{5}$"
          }
        ],
        "tags": ["trigonometria", "inversas", "arcsin", "arccos"]
      },
      {
        "id": "modelacion-ondas-periodicas",
        "badge": "Forma 5 · Modelación Periódica",
        "title": "Construir e interpretar $y = A\\sin(Bx - C) + D$",
        "when": "Para problemas de mareas, temperatura diaria, ruedas de la fortuna, resortes u oscilaciones eléctricas.",
        "idea": "Extrae amplitud $|A| = \\frac{\\max - \\min}{2}$, línea media $D = \\frac{\\max + \\min}{2}$, frecuencia angular $B = \\frac{2\\pi}{T}$ y ajusta la fase con un punto inicial.",
        "simple": "Con el máximo, el mínimo y el tiempo de un ciclo sacas al instante $A$, $D$ y $B$; elige coseno si el fenómeno empieza en un pico o seno si empieza en el centro.",
        "steps": [
          "Determina $y_{\\max}$, $y_{\\min}$ y el periodo $T$ a partir del contexto o gráfica.",
          "Calcula $|A| = \\frac{y_{\\max} - y_{\\min}}{2}$, $D = \\frac{y_{\\max} + y_{\\min}}{2}$ y $B = \\frac{2\\pi}{T}$.",
          "Ajusta el signo de $A$ o el desfase $C$ con la condición inicial en $t = 0$ y resuelve los instantes pedidos."
        ],
        "miniExample": "Rueda de radio $15\\text{ m}$ con centro a $17\\text{ m}$ del suelo que gira cada $40\\text{ s}$ partiendo de abajo: $h(t) = -15\\cos\\left(\\frac{\\pi}{20}t\\right) + 17$.",
        "moreExamples": [
          {
            "title": "Temperatura periódica diaria",
            "problem": "La temperatura oscila entre $12^\\circ\\text{C}$ (mínimo a $t = 0\\text{ h}$) y $28^\\circ\\text{C}$ (máximo a $t = 12\\text{ h}$) cada $24\\text{ h}$. Construye $T(t)$.",
            "steps": [
              "Amplitud $|A| = \\frac{28 - 12}{2} = 8$ y media $D = \\frac{28 + 12}{2} = 20$.",
              "Frecuencia angular: $B = \\frac{2\\pi}{24} = \\frac{\\pi}{12}$.",
              "Como arranca en el mínimo en $t = 0$, usamos coseno negativo: $T(t) = -8\\cos\\left(\\frac{\\pi}{12}t\\right) + 20$."
            ],
            "result": "$T(t) = 20 - 8\\cos\\left(\\frac{\\pi}{12}t\\right)$"
          },
          {
            "title": "Leer parámetros de una ecuación dada",
            "problem": "Halla amplitud, periodo y rango de $y = -5\\cos(4x) + 3$.",
            "steps": [
              "Amplitud: $|-5| = 5$ (siempre positiva).",
              "Periodo: $T = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$.",
              "Rango: $[D - |A|, D + |A|] = [3 - 5, 3 + 5] = [-2, 8]$."
            ],
            "result": "Amplitud $5$, periodo $\\frac{\\pi}{2}$, rango $[-2, 8]$"
          }
        ],
        "tags": ["trigonometria", "ondas", "periodo", "amplitud"]
      }
    ],
    "examples": [
      {
        "title": "Ecuación trigonométrica básica en $[0, 2\\pi)$ y solución general",
        "problem": "Resuelve la ecuación $2\\sin(x) - 1 = 0$: a) en el intervalo $[0, 2\\pi)$, y b) escribe todas sus soluciones reales (solución general).",
        "methodId": "ecuaciones-basicas-cuadrantes",
        "finalAnswer": "a) $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$; b) $x = \\frac{\\pi}{6} + 2k\\pi$ o $x = \\frac{5\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$)",
        "steps": [
          {
            "title": "Despejar la función seno",
            "math": "2\\sin(x) = 1 \\implies \\sin(x) = \\frac{1}{2}",
            "reason": "Como $\\left|\\frac{1}{2}\\right| \\le 1$, la ecuación admite soluciones reales."
          },
          {
            "title": "Determinar el ángulo agudo de referencia",
            "math": "\\alpha = \\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6} \\;(30^\\circ)",
            "reason": "En el primer cuadrante, $\\sin(30^\\circ) = \\frac{1}{2}$."
          },
          {
            "title": "Ubicar todos los cuadrantes donde el seno es positivo",
            "math": "\\text{QI: } x_1 = \\frac{\\pi}{6} \\quad ; \\quad \\text{QII: } x_2 = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}",
            "reason": "El seno corresponde a la coordenada $y$ en el círculo unitario, que es positiva en QI y QII."
          },
          {
            "title": "Escribir la solución general agregando el periodo $2\\pi$",
            "math": "x = \\frac{\\pi}{6} + 2k\\pi \\quad \\text{o} \\quad x = \\frac{5\\pi}{6} + 2k\\pi, \\qquad k \\in \\mathbb{Z}",
            "reason": "Cada vuelta completa de $2\\pi$ radianes reproduce exactamente el mismo seno."
          }
        ],
        "simple": "Despejas $\\sin(x) = \\frac{1}{2}$. El ángulo básico es $30^\\circ$ ($\\frac{\\pi}{6}$) en el primer cuadrante, y su espejo en el segundo cuadrante es $150^\\circ$ ($\\frac{5\\pi}{6}$). Para todas las vueltas sumas $2k\\pi$.",
        "alternativeMethods": [
          {
            "methodId": "funciones-inversas-dominios",
            "badge": "Método 2 · Fórmula cerrada con $(-1)^k$",
            "title": "Condensar ambas familias en $x = k\\pi + (-1)^k \\frac{\\pi}{6}$",
            "when": "Notación compacta muy usada en análisis matemático y física.",
            "steps": [
              "Toma la solución principal $\\alpha = \\arcsin(1/2) = \\frac{\\pi}{6}$.",
              "Para $k$ par ($k = 2m$): $x = 2m\\pi + \\frac{\\pi}{6}$ (familia QI).",
              "Para $k$ impar ($k = 2m + 1$): $x = (2m + 1)\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6} + 2m\\pi$ (familia QII)."
            ],
            "result": "$x = k\\pi + (-1)^k \\frac{\\pi}{6},\\; k \\in \\mathbb{Z}$",
            "simple": "Una sola fórmula con $(-1)^k$ genera automáticamente las soluciones del primer cuadrante en $k$ pares y las del segundo en $k$ impares."
          },
          {
            "methodId": "modelacion-ondas-periodicas",
            "badge": "Método 3 · Lectura gráfica de intersecciones",
            "title": "Cortar la onda $y = \\sin(x)$ con la recta horizontal $y = 0.5$",
            "when": "Permite comprobar visualmente cuántas soluciones caben en $[0, 2\\pi)$.",
            "steps": [
              "La curva $y = \\sin(x)$ sube de $0$ a $1$ en $[0, \\frac{\\pi}{2}]$, cruzando $y = 0.5$ en $\\frac{\\pi}{6}$.",
              "Luego baja de $1$ a $0$ en $[\\frac{\\pi}{2}, \\pi]$, cruzando $y = 0.5$ en $\\frac{5\\pi}{6}$.",
              "En $[\\pi, 2\\pi)$ la curva es negativa, así que no hay más cortes en la primera vuelta."
            ],
            "result": "$x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$",
            "simple": "La recta $y = 0.5$ corta la primera cresta de la onda exactamente dos veces: subiendo en $\\frac{\\pi}{6}$ y bajando en $\\frac{5\\pi}{6}$."
          }
        ]
      },
      {
        "title": "Ecuación trigonométrica de tipo cuadrático",
        "problem": "Encuentra todas las soluciones de $2\\cos^2(x) - \\cos(x) - 1 = 0$ en el intervalo $[0, 2\\pi)$.",
        "methodId": "factorizacion-cuadratica-trig",
        "finalAnswer": "$x \\in \\left\\{0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}\\right\\}$",
        "steps": [
          {
            "title": "Hacer el cambio de variable $u = \\cos(x)$",
            "math": "2u^2 - u - 1 = 0",
            "reason": "Transformamos la ecuación trigonométrica en una cuadrática algebraica estándar."
          },
          {
            "title": "Factorizar el trinomio cuadrático",
            "math": "(2u + 1)(u - 1) = 0 \\implies u = -\\frac{1}{2} \\quad \\text{o} \\quad u = 1",
            "reason": "Verificación: $2u^2 - 2u + u - 1 = 2u^2 - u - 1$."
          },
          {
            "title": "Resolver la primera rama $\\cos(x) = 1$ en $[0, 2\\pi)$",
            "math": "\\cos(x) = 1 \\implies x = 0",
            "reason": "El extremo $2\\pi$ está excluido del intervalo semiabierto $[0, 2\\pi)$."
          },
          {
            "title": "Resolver la segunda rama $\\cos(x) = -\\frac{1}{2}$ en $[0, 2\\pi)$",
            "math": "\\alpha = \\frac{\\pi}{3} \\;\\text{(QII y QIII)} \\implies x = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}, \\quad x = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}",
            "reason": "El coseno es negativo en los cuadrantes II y III; reunimos las $3$ soluciones: $0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$."
          }
        ],
        "simple": "Cambias $\\cos(x)$ por $u$, factorizas $(2u+1)(u-1)=0$, sacas $\\cos(x)=1$ (ángulo $0$) y $\\cos(x)=-\\frac{1}{2}$ (ángulos $120^\\circ$ y $240^\\circ$).",
        "alternativeMethods": [
          {
            "methodId": "identidades-angulo-doble",
            "badge": "Método 2 · Usar $\\cos(2x) = 2\\cos^2(x) - 1$",
            "title": "Reescribir la ecuación como $\\cos(2x) = \\cos(x)$",
            "when": "Muestra un atajo elegante cuando reconoces la identidad del ángulo doble.",
            "steps": [
              "Agrupa $(2\\cos^2 x - 1) - \\cos x = 0 \\implies \\cos(2x) = \\cos(x)$.",
              "Por igualdad de cosenos: $2x = x + 2k\\pi$ o $2x = -x + 2k\\pi$.",
              "De la primera sale $x = 2k\\pi$ ($0$); de la segunda $3x = 2k\\pi \\implies x = \\frac{2k\\pi}{3}$ ($0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$)."
            ],
            "result": "$x \\in \\left\\{0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}\\right\\}$",
            "simple": "Como $2\\cos^2 x - 1$ es exactamente $\\cos(2x)$, la ecuación se simplifica en una línea a $\\cos(2x) = \\cos(x)$."
          },
          {
            "methodId": "factorizacion-cuadratica-trig",
            "badge": "Método 3 · Fórmula general cuadrática",
            "title": "Aplicar $u = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ directamente",
            "when": "Infalible cuando el trinomio no se factoriza a primera vista.",
            "steps": [
              "Con $a = 2, b = -1, c = -1$: $\\Delta = (-1)^2 - 4(2)(-1) = 1 + 8 = 9$.",
              "$u = \\frac{1 \\pm 3}{4} \\implies u_1 = 1$ y $u_2 = -\\frac{1}{2}$.",
              "Resuelve $\\cos x = 1$ y $\\cos x = -\\frac{1}{2}$ en $[0, 2\\pi)$ para obtener $0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$."
            ],
            "result": "$x \\in \\left\\{0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}\\right\\}$",
            "simple": "La fórmula general siempre te entrega $u = 1$ y $u = -\\frac{1}{2}$ sin adivinar factores."
          }
        ]
      },
      {
        "title": "Valores principales de funciones inversas y composición exacta",
        "problem": "Evalúa con exactitud: a) $\\arcsin\\left(-\\frac{1}{2}\\right)$, b) $\\arccos\\left(-\\frac{\\sqrt{2}}{2}\\right)$ y c) $\\cos\\left(\\arcsin\\left(\\frac{3}{5}\\right)\\right)$.",
        "methodId": "funciones-inversas-dominios",
        "finalAnswer": "a) $-\\frac{\\pi}{6}$; b) $\\frac{3\\pi}{4}$; c) $\\frac{4}{5}$",
        "steps": [
          {
            "title": "Evaluar $\\arcsin(-1/2)$ en el rango $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
            "math": "\\theta = \\arcsin\\left(-\\frac{1}{2}\\right) = -\\frac{\\pi}{6} \\quad (\\text{no } \\frac{11\\pi}{6}!)",
            "reason": "Aunque $\\sin\\frac{11\\pi}{6} = -\\frac{1}{2}$, solo $-\\frac{\\pi}{6}$ pertenece al rango principal de $\\arcsin$."
          },
          {
            "title": "Evaluar $\\arccos(-\\sqrt{2}/2)$ en el rango $[0, \\pi]$",
            "math": "\\arccos\\left(-\\frac{\\sqrt{2}}{2}\\right) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4} \\;(135^\\circ)",
            "reason": "El coseno es negativo en el segundo cuadrante, que sí pertenece al rango $[0, \\pi]$ de $\\arccos$."
          },
          {
            "title": "Plantear triángulo rectángulo para $\\theta = \\arcsin(3/5)$",
            "math": "\\sin\\theta = \\frac{3}{5} = \\frac{\\text{opuesto}}{\\text{hipotenusa}}, \\quad \\theta \\in \\left(0, \\frac{\\pi}{2}\\right)",
            "reason": "Al ser $\\frac{3}{5} > 0$, el ángulo $\\theta$ está en el primer cuadrante."
          },
          {
            "title": "Calcular el cateto adyacente y leer $\\cos\\theta$",
            "math": "\\text{ady} = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4 \\implies \\cos\\left(\\arcsin\\frac{3}{5}\\right) = \\frac{4}{5}",
            "reason": "Obtenemos el valor exacto sin calcular el ángulo decimal intermedio."
          }
        ],
        "simple": "En a) recuerda que $\\arcsin$ solo responde entre $-90^\\circ$ y $+90^\\circ$, así que da $-30^\\circ$ ($-\\frac{\\pi}{6}$). En b) $\\arccos$ responde entre $0^\\circ$ y $180^\\circ$, así que da $135^\\circ$ ($\\frac{3\\pi}{4}$). En c) un triángulo $3\\text{-}4\\text{-}5$ da el coseno $\\frac{4}{5}$ al instante.",
        "alternativeMethods": [
          {
            "methodId": "identidades-angulo-doble",
            "badge": "Método 2 · Identidad Pitagórica algebraica",
            "title": "Aplicar $\\cos(\\arcsin u) = \\sqrt{1 - u^2}$ en c)",
            "when": "Directo sin dibujar triángulo (y generalizable a expresiones simbólicas en Cálculo).",
            "steps": [
              "Sustituye $u = \\frac{3}{5}$ en $\\sqrt{1 - u^2}$.",
              "Calcula $\\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}}$.",
              "Toma la raíz positiva (porque $\\cos\\theta \\ge 0$ en $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$): $\\frac{4}{5}$."
            ],
            "result": "$\\frac{4}{5}$",
            "simple": "Usas directo $\\sqrt{1 - (3/5)^2} = \\sqrt{16/25} = \\frac{4}{5}$."
          },
          {
            "methodId": "funciones-inversas-dominios",
            "badge": "Método 3 · Propiedades de paridad y simetría",
            "title": "Usar $\\arcsin(-u) = -\\arcsin(u)$ y $\\arccos(-u) = \\pi - \\arccos(u)$",
            "when": "Reglas rápidas para argumentos negativos sin dudar del cuadrante.",
            "steps": [
              "$\\arcsin$ es impar: $\\arcsin(-1/2) = -\\arcsin(1/2) = -\\frac{\\pi}{6}$.",
              "$\\arccos$ cumple simetría respecto a $\\frac{\\pi}{2}$: $\\arccos(-\\sqrt{2}/2) = \\pi - \\arccos(\\sqrt{2}/2) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.",
              "Ambas coinciden con el círculo unitario."
            ],
            "result": "$-\\frac{\\pi}{6}$ y $\\frac{3\\pi}{4}$",
            "simple": "En $\\arcsin$ el signo menos simplemente sale afuera; en $\\arccos$ el signo menos se resta de $\\pi$."
          }
        ]
      },
      {
        "title": "Modelación de un fenómeno periódico: altura de marea en un puerto",
        "problem": "La profundidad del agua en un puerto (en metros) se modela mediante $h(t) = 3\\sin\\left(\\frac{\\pi}{6}t\\right) + 5$, donde $t$ son las horas desde medianoche. Halla la amplitud, el periodo, las profundidades máxima y mínima, y el primer instante $t > 0$ de marea alta.",
        "methodId": "modelacion-ondas-periodicas",
        "finalAnswer": "Amplitud $3\\text{ m}$, periodo $12\\text{ h}$, máx $8\\text{ m}$, mín $2\\text{ m}$, primera marea alta en $t = 3\\text{ h}$",
        "steps": [
          {
            "title": "Leer amplitud $|A|$ y línea media $D$",
            "math": "|A| = 3\\text{ m} \\quad ; \\quad D = 5\\text{ m}",
            "reason": "La profundidad oscila $3\\text{ m}$ arriba y abajo de la altura media de $5\\text{ m}$."
          },
          {
            "title": "Calcular el periodo $T = \\frac{2\\pi}{B}$",
            "math": "B = \\frac{\\pi}{6} \\implies T = \\frac{2\\pi}{\\pi/6} = 12\\text{ horas}",
            "reason": "El ciclo completo de marea se repite exactamente cada $12$ horas."
          },
          {
            "title": "Determinar profundidad máxima y mínima",
            "math": "h_{\\max} = 5 + 3 = 8\\text{ m} \\quad ; \\quad h_{\\min} = 5 - 3 = 2\\text{ m}",
            "reason": "El seno varía entre $-1$ y $+1$."
          },
          {
            "title": "Resolver la ecuación trigonométrica $h(t) = 8$ para la primera marea alta",
            "math": "3\\sin\\left(\\frac{\\pi}{6}t\\right) + 5 = 8 \\implies \\sin\\left(\\frac{\\pi}{6}t\\right) = 1 \\implies \\frac{\\pi}{6}t = \\frac{\\pi}{2} \\implies t = 3\\text{ h}",
            "reason": "El primer máximo del seno ocurre en $\\frac{\\pi}{2}$, es decir a las 3:00 AM."
          }
        ],
        "simple": "El agua sube y baja $3\\text{ m}$ alrededor de $5\\text{ m}$ (entre $2\\text{ m}$ y $8\\text{ m}$), completa un ciclo cada $12\\text{ h}$, y como un seno alcanza su pico al cuarto de ciclo, la primera marea alta ocurre en $\\frac{12}{4} = 3\\text{ h}$.",
        "alternativeMethods": [
          {
            "methodId": "modelacion-ondas-periodicas",
            "badge": "Método 2 · Regla de los cuartos de periodo",
            "title": "Ubicar los $4$ puntos clave en $0, \\frac{T}{4}, \\frac{T}{2}, \\frac{3T}{4}, T$",
            "when": "Permite hallar máximos, mínimos y nodos sin resolver ecuaciones.",
            "steps": [
              "Con $T = 12\\text{ h}$, cada cuarto de periodo dura $\\frac{12}{4} = 3\\text{ h}$.",
              "Como $A = +3 > 0$ y sin desfase: en $t = 0$ está en la media ($5\\text{ m}$) subiendo.",
              "Al primer cuarto ($t = 3\\text{ h}$) llega al máximo ($8\\text{ m}$); en $t = 6\\text{ h}$ vuelve a $5\\text{ m}$; en $t = 9\\text{ h}$ llega al mínimo ($2\\text{ m}$)."
            ],
            "result": "Primera marea alta en $t = 3\\text{ h}$ ($8\\text{ m}$)",
            "simple": "Divide el periodo de $12\\text{ h}$ en $4$ pasos de $3\\text{ h}$: centro $\\to$ máximo ($3\\text{ h}$) $\\to$ centro ($6\\text{ h}$) $\\to$ mínimo ($9\\text{ h}$)."
          },
          {
            "methodId": "ecuaciones-basicas-cuadrantes",
            "badge": "Método 3 · Solución general para todas las mareas altas del día",
            "title": "Hallar todos los instantes en $[0, 24]$ donde $h(t) = 8$",
            "when": "Útil cuando el problema pregunta por todas las ocurrencias en $24$ horas.",
            "steps": [
              "Plantea $\\frac{\\pi}{6}t = \\frac{\\pi}{2} + 2k\\pi$ con $k \\in \\mathbb{Z}$.",
              "Multiplica por $\\frac{6}{\\pi}$: $t = 3 + 12k$.",
              "En el día $[0, 24]$ hay dos mareas altas: $t = 3\\text{ h}$ (3:00 AM) y $t = 15\\text{ h}$ (3:00 PM)."
            ],
            "result": "$t = 3\\text{ h}$ y $t = 15\\text{ h}$",
            "simple": "La fórmula general $t = 3 + 12k$ da al instante las dos mareas altas del día: 3:00 AM y 3:00 PM."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Dividir ambos lados de una ecuación por $\\sin(x)$ o $\\cos(x)$ perdiendo soluciones",
        "wrong": "$\\sin(x)\\cos(x) = \\sin(x) \\implies \\cos(x) = 1 \\implies x = 0$",
        "right": "$\\sin(x)(\\cos(x) - 1) = 0 \\implies \\sin(x) = 0 \\;\\lor\\; \\cos(x) = 1 \\implies x \\in \\{0, \\pi\\}$",
        "advice": "Jamás dividas por una función que pueda valer $0$; pasa todo a un lado y factoriza.",
        "explanation": "Jamás dividas por una función que pueda valer $0$; pasa todo a un lado y factoriza.",
        "simple": "Al tachar $\\sin(x)$ a ambos lados borraste de golpe todas las soluciones donde $\\sin(x) = 0$ (como $x = \\pi$).",
        "methodId": "factorizacion-cuadratica-trig"
      },
      {
        "title": "Creer que $\\arcsin(\\sin\\theta) = \\theta$ para cualquier ángulo $\\theta$",
        "wrong": "$\\arcsin(\\sin(150^\\circ)) = 150^\\circ$",
        "right": "$\\arcsin(\\sin(150^\\circ)) = \\arcsin(0.5) = 30^\\circ$",
        "advice": "La cancelación $\\arcsin(\\sin\\theta) = \\theta$ solo es válida cuando $\\theta \\in [-90^\\circ, 90^\\circ]$ ($\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$).",
        "explanation": "La cancelación $\\arcsin(\\sin\\theta) = \\theta$ solo es válida cuando $\\theta \\in [-90^\\circ, 90^\\circ]$ ($\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$).",
        "simple": "$\\arcsin$ tiene prohibido devolver $150^\\circ$; siempre te devuelve el ángulo equivalente que cae entre $-90^\\circ$ y $+90^\\circ$ ($30^\\circ$).",
        "methodId": "funciones-inversas-dominios"
      },
      {
        "title": "Olvidar dividir el término $+2k\\pi$ entre $n$ en ecuaciones con ángulo múltiple",
        "wrong": "De $2x = \\frac{\\pi}{6} + 2k\\pi$ deducir $x = \\frac{\\pi}{12} + 2k\\pi$.",
        "right": "Dividir toda la igualdad entre $2$: $x = \\frac{\\pi}{12} + k\\pi$, encontrando el doble de soluciones en $[0, 2\\pi)$.",
        "advice": "Cuando divides $nx = \\alpha + 2k\\pi$ entre $n$, el periodo también se divide entre $n$: $+\\frac{2k\\pi}{n}$.",
        "explanation": "Cuando divides $nx = \\alpha + 2k\\pi$ entre $n$, el periodo también se divide entre $n$: $+\\frac{2k\\pi}{n}$.",
        "simple": "Una onda $\\sin(2x)$ da dos vueltas completas dentro de $[0, 2\\pi)$, así que tiene el doble de soluciones, no la misma cantidad.",
        "methodId": "ecuaciones-basicas-cuadrantes"
      },
      {
        "title": "Confundir $\\sin^{-1}(x)$ (inversa $\\arcsin$) con el recíproco $\\frac{1}{\\sin(x)} = \\csc(x)$",
        "wrong": "$\\sin^{-1}(x) = \\frac{1}{\\sin(x)}$",
        "right": "$\\sin^{-1}(x) = \\arcsin(x)$ (el ángulo cuyo seno es $x$), mientras $(\\sin x)^{-1} = \\frac{1}{\\sin x} = \\csc x$.",
        "advice": "El superíndice $-1$ sobre el nombre de la función significa función inversa; para potencias negativas se envuelve toda la expresión entre paréntesis.",
        "explanation": "El superíndice $-1$ sobre el nombre de la función significa función inversa; para potencias negativas se envuelve toda la expresión entre paréntesis.",
        "simple": "$\\sin^{-1}(0.5)$ pregunta \"¿qué ángulo tiene seno $0.5$?\" ($30^\\circ$), NO \"¿cuánto es $1$ entre $\\sin(0.5)$?\".",
        "methodId": "funciones-inversas-dominios"
      }
    ],
    "exercises": [
      {
        "id": "trig-3-ex1",
        "level": "basico",
        "statement": "Calcula el valor principal de $\\arcsin\\left(\\frac{1}{2}\\right)$ expresado en **grados** (escribe solo el número).",
        "answer": "30",
        "alternatives": ["30", "30°"],
        "placeholder": "Ángulo en grados...",
        "whyCorrect": "En el rango principal $[-90^\\circ, 90^\\circ]$, el único ángulo cuyo seno es $\\frac{1}{2}$ es $30^\\circ$.",
        "reviewTip": "Busca el ángulo agudo notable cuyo seno vale $\\frac{1}{2}$.",
        "hints": [
          "Pregúntate: ¿qué ángulo $\\theta \\in [-90^\\circ, 90^\\circ]$ cumple $\\sin(\\theta) = \\frac{1}{2}$?",
          "Recuerda los valores notables: $\\sin(30^\\circ) = \\frac{1}{2}$, $\\sin(45^\\circ) = \\frac{\\sqrt{2}}{2}$, $\\sin(60^\\circ) = \\frac{\\sqrt{3}}{2}$.",
          "Escribe el ángulo en grados: $30$."
        ],
        "solutionSteps": [
          "Por definición, $\\theta = \\arcsin(1/2)$ significa $\\sin\\theta = \\frac{1}{2}$ con $-90^\\circ \\le \\theta \\le 90^\\circ$.",
          "De los ángulos notables del primer cuadrante, $\\sin(30^\\circ) = \\frac{1}{2}$.",
          "Por tanto $\\arcsin(1/2) = 30^\\circ$."
        ],
        "methodId": "funciones-inversas-dominios",
        "hintsByMethod": {
          "funciones-inversas-dominios": [
            "Pregúntate: ¿qué ángulo $\\theta \\in [-90^\\circ, 90^\\circ]$ cumple $\\sin(\\theta) = \\frac{1}{2}$?",
            "Recuerda los valores notables: $\\sin(30^\\circ) = \\frac{1}{2}$, $\\sin(45^\\circ) = \\frac{\\sqrt{2}}{2}$, $\\sin(60^\\circ) = \\frac{\\sqrt{3}}{2}$.",
            "Escribe el ángulo en grados: $30$."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Resuelve $\\sin\\theta = \\frac{1}{2}$ restringido a $[-90^\\circ, 90^\\circ]$.",
            "La única solución en ese rango está en el primer cuadrante.",
            "Corresponde a $30^\\circ$."
          ]
        }
      },
      {
        "id": "trig-3-ex2",
        "level": "basico",
        "statement": "Calcula el valor principal de $\\arctan(1)$ expresado en **grados** (escribe solo el número).",
        "answer": "45",
        "alternatives": ["45", "45°"],
        "placeholder": "Ángulo en grados...",
        "whyCorrect": "En $(-90^\\circ, 90^\\circ)$, $\\tan(\\theta) = 1$ ocurre únicamente cuando $\\sin\\theta = \\cos\\theta$, es decir $\\theta = 45^\\circ$.",
        "reviewTip": "$\\tan\\theta = 1$ significa que cateto opuesto y cateto adyacente son iguales.",
        "hints": [
          "Plantea $\\tan(\\theta) = 1$ con $\\theta \\in (-90^\\circ, 90^\\circ)$.",
          "En un triángulo rectángulo isósceles de catetos $1$ y $1$, el ángulo agudo es $45^\\circ$.",
          "Por tanto $\\arctan(1) = 45$."
        ],
        "solutionSteps": [
          "Buscamos $\\theta \\in (-90^\\circ, 90^\\circ)$ tal que $\\tan\\theta = 1$.",
          "Como $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = 1 \\iff \\sin\\theta = \\cos\\theta$, el ángulo es $\\frac{\\pi}{4}$ rad.",
          "En grados, $\\frac{\\pi}{4} = 45^\\circ$."
        ],
        "methodId": "funciones-inversas-dominios",
        "hintsByMethod": {
          "funciones-inversas-dominios": [
            "Plantea $\\tan(\\theta) = 1$ con $\\theta \\in (-90^\\circ, 90^\\circ)$.",
            "En un triángulo rectángulo isósceles de catetos $1$ y $1$, el ángulo agudo es $45^\\circ$.",
            "Por tanto $\\arctan(1) = 45$."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Descarta $225^\\circ$ porque sale del rango principal $(-90^\\circ, 90^\\circ)$ de $\\arctan$.",
            "En el primer cuadrante $\\tan(45^\\circ) = 1$.",
            "Resultado: $45$."
          ]
        }
      },
      {
        "id": "trig-3-ex3",
        "level": "intermedio",
        "statement": "Calcula el valor exacto (como fracción) de $\\displaystyle \\cos\\left(\\arcsin\\left(\\frac{5}{13}\\right)\\right)$.",
        "answer": "12/13",
        "alternatives": ["12/13", "\\frac{12}{13}"],
        "placeholder": "Ej: 12/13",
        "whyCorrect": "Con $\\sin\\theta = \\frac{5}{13}$ en el primer cuadrante, el cateto adyacente es $\\sqrt{13^2 - 5^2} = 12$, luego $\\cos\\theta = \\frac{12}{13}$.",
        "reviewTip": "Construye el triángulo rectángulo con opuesto $5$ e hipotenusa $13$ (terna pitagórica $5\\text{-}12\\text{-}13$).",
        "hints": [
          "Llama $\\theta = \\arcsin\\left(\\frac{5}{13}\\right)$, de modo que $\\sin\\theta = \\frac{5}{13}$ en el primer cuadrante.",
          "Halla el cateto adyacente con Pitágoras: $\\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$.",
          "Lee $\\cos\\theta = \\frac{\\text{adyacente}}{\\text{hipotenusa}} = \\frac{12}{13}$."
        ],
        "solutionSteps": [
          "Definimos $\\theta = \\arcsin\\left(\\frac{5}{13}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$, luego $\\sin\\theta = \\frac{5}{13}$.",
          "Calculamos $\\cos\\theta = \\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = \\sqrt{\\frac{169 - 25}{169}} = \\sqrt{\\frac{144}{169}}$.",
          "Simplificando obtenemos $\\frac{12}{13}$."
        ],
        "methodId": "funciones-inversas-dominios",
        "hintsByMethod": {
          "funciones-inversas-dominios": [
            "Llama $\\theta = \\arcsin\\left(\\frac{5}{13}\\right)$, de modo que $\\sin\\theta = \\frac{5}{13}$ en el primer cuadrante.",
            "Halla el cateto adyacente con Pitágoras: $\\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$.",
            "Lee $\\cos\\theta = \\frac{\\text{adyacente}}{\\text{hipotenusa}} = \\frac{12}{13}$."
          ],
          "identidades-angulo-doble": [
            "Usa la identidad $\\cos(\\arcsin u) = \\sqrt{1 - u^2}$ con $u = \\frac{5}{13}$.",
            "Calcula $1 - \\frac{25}{169} = \\frac{144}{169}$.",
            "Extrae la raíz cuadrada positiva: $\\frac{12}{13}$."
          ]
        }
      },
      {
        "id": "trig-3-ex4",
        "level": "intermedio",
        "statement": "Calcula el **periodo** $T$ de la función periódica $y = 4\\sin\\left(\\frac{\\pi}{3}x\\right) + 2$.",
        "answer": "6",
        "alternatives": ["6"],
        "placeholder": "Valor del periodo T...",
        "whyCorrect": "Con frecuencia angular $B = \\frac{\\pi}{3}$, el periodo es $T = \\frac{2\\pi}{B} = \\frac{2\\pi}{\\pi/3} = 6$.",
        "reviewTip": "El periodo de $A\\sin(Bx) + D$ depende únicamente de $B$: $T = \\frac{2\\pi}{|B|}$.",
        "hints": [
          "Identifica el coeficiente que multiplica a $x$ dentro del seno: $B = \\frac{\\pi}{3}$.",
          "Aplica la fórmula del periodo: $T = \\frac{2\\pi}{B}$.",
          "Simplifica $\\frac{2\\pi}{\\pi/3} = 2\\pi \\cdot \\frac{3}{\\pi}$."
        ],
        "solutionSteps": [
          "En $y = A\\sin(Bx) + D$, identificamos $B = \\frac{\\pi}{3}$ (la amplitud $4$ y la media $2$ no alteran el periodo).",
          "Sustituimos en $T = \\frac{2\\pi}{B} = \\frac{2\\pi}{\\pi/3}$.",
          "Cancelamos $\\pi$: $T = 2 \\cdot 3 = 6$."
        ],
        "methodId": "modelacion-ondas-periodicas",
        "hintsByMethod": {
          "modelacion-ondas-periodicas": [
            "Identifica el coeficiente que multiplica a $x$ dentro del seno: $B = \\frac{\\pi}{3}$.",
            "Aplica la fórmula del periodo: $T = \\frac{2\\pi}{B}$.",
            "Simplifica $\\frac{2\\pi}{\\pi/3} = 2\\pi \\cdot \\frac{3}{\\pi}$."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Un ciclo completo ocurre cuando el argumento $\\frac{\\pi}{3}x$ avanza desde $0$ hasta $2\\pi$.",
            "Resuelve $\\frac{\\pi}{3}T = 2\\pi$.",
            "Despeja $T = 6$."
          ]
        }
      },
      {
        "id": "trig-3-ex5",
        "level": "avanzado",
        "statement": "¿**Cuántas soluciones reales distintas** tiene la ecuación $\\sin(2x) = \\frac{1}{2}$ en el intervalo $[0, 2\\pi)$?",
        "answer": "4",
        "alternatives": ["4"],
        "placeholder": "Cantidad de soluciones...",
        "whyCorrect": "Al variar $x \\in [0, 2\\pi)$, el ángulo $2x$ recorre $[0, 4\\pi)$ (dos vueltas), generando $2$ soluciones por vuelta: $\\frac{\\pi}{12}, \\frac{5\\pi}{12}, \\frac{13\\pi}{12}, \\frac{17\\pi}{12}$ ($4$ soluciones).",
        "reviewTip": "Divide también el periodo $+2k\\pi$ entre $2$ para no perder las soluciones de la segunda vuelta.",
        "hints": [
          "Como $0 \\le x < 2\\pi$, el argumento $u = 2x$ varía en $0 \\le u < 4\\pi$ (dos vueltas completas).",
          "En la primera vuelta $[0, 2\\pi)$ hay $2$ soluciones para $\\sin(u) = \\frac{1}{2}$: $u = \\frac{\\pi}{6}$ y $u = \\frac{5\\pi}{6}$.",
          "Sumando $2\\pi$ para la segunda vuelta $[2\\pi, 4\\pi)$ salen otras $2$ soluciones; en total $2 + 2 = 4$."
        ],
        "solutionSteps": [
          "Planteamos las familias generales: $2x = \\frac{\\pi}{6} + 2k\\pi$ y $2x = \\frac{5\\pi}{6} + 2k\\pi$.",
          "Dividimos entre $2$: $x = \\frac{\\pi}{12} + k\\pi$ y $x = \\frac{5\\pi}{12} + k\\pi$.",
          "Para $k = 0$ y $k = 1$ obtenemos $4$ soluciones en $[0, 2\\pi)$: $\\frac{\\pi}{12}, \\frac{5\\pi}{12}, \\frac{13\\pi}{12}, \\frac{17\\pi}{12}$."
        ],
        "methodId": "ecuaciones-basicas-cuadrantes",
        "hintsByMethod": {
          "ecuaciones-basicas-cuadrantes": [
            "Como $0 \\le x < 2\\pi$, el argumento $u = 2x$ varía en $0 \\le u < 4\\pi$ (dos vueltas completas).",
            "En la primera vuelta $[0, 2\\pi)$ hay $2$ soluciones para $\\sin(u) = \\frac{1}{2}$: $u = \\frac{\\pi}{6}$ y $u = \\frac{5\\pi}{6}$.",
            "Sumando $2\\pi$ para la segunda vuelta $[2\\pi, 4\\pi)$ salen otras $2$ soluciones; en total $2 + 2 = 4$."
          ],
          "modelacion-ondas-periodicas": [
            "La onda $y = \\sin(2x)$ tiene periodo $T = \\frac{2\\pi}{2} = \\pi$, así que completa $2$ ciclos en $[0, 2\\pi)$.",
            "En cada ciclo la recta horizontal $y = \\frac{1}{2}$ corta la cresta $2$ veces.",
            "Total de cortes: $2 \\times 2 = 4$."
          ]
        }
      },
      {
        "id": "trig-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Evalúa el valor principal exacto en **grados** (escribe solo el número): $$\\arccos\\left(-\\frac{1}{2}\\right)$$",
        "answer": "120",
        "alternatives": [
          "120",
          "120°"
        ],
        "placeholder": "Ángulo en grados...",
        "whyCorrect": "El rango principal de $\\arccos$ es $[0^\\circ, 180^\\circ]$; el único ángulo en ese intervalo con $\\cos(\\theta) = -\\frac{1}{2}$ es $120^\\circ$.",
        "reviewTip": "Recuerda que $\\arccos(x)$ devuelve siempre un ángulo en $[0^\\circ, 180^\\circ]$ (cuadrantes I y II), nunca un ángulo negativo.",
        "hints": [
          "Recuerda el rango principal de la función arco coseno: $\\arccos(x) \\in [0^\\circ, 180^\\circ]$.",
          "Como el argumento $-\\frac{1}{2}$ es negativo, el ángulo pertenece al segundo cuadrante ($90^\\circ < \\theta \\le 180^\\circ$).",
          "Dado que $\\cos(60^\\circ) = \\frac{1}{2}$, resta del ángulo llano: $180^\\circ - 60^\\circ = 120^\\circ$."
        ],
        "solutionSteps": [
          "Buscamos $\\theta \\in [0^\\circ, 180^\\circ]$ tal que $\\cos(\\theta) = -\\frac{1}{2}$.",
          "El ángulo de referencia en el primer cuadrante es $\\theta_r = 60^\\circ$ porque $\\cos(60^\\circ) = \\frac{1}{2}$.",
          "En el segundo cuadrante ($\\cos < 0$), $\\theta = 180^\\circ - 60^\\circ = 120^\\circ$."
        ],
        "methodId": "funciones-inversas-dominios",
        "hintsByMethod": {
          "funciones-inversas-dominios": [
            "Recuerda el rango principal de la función arco coseno: $\\arccos(x) \\in [0^\\circ, 180^\\circ]$.",
            "Como el argumento $-\\frac{1}{2}$ es negativo, el ángulo pertenece al segundo cuadrante ($90^\\circ < \\theta \\le 180^\\circ$).",
            "Dado que $\\cos(60^\\circ) = \\frac{1}{2}$, resta del ángulo llano: $180^\\circ - 60^\\circ = 120^\\circ$."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Plantea la ecuación $\\cos(\\theta) = -\\frac{1}{2}$ restringida al rango principal $[0^\\circ, 180^\\circ]$.",
            "El coseno es negativo en QII y QIII, pero solo QII cae dentro de $[0^\\circ, 180^\\circ]$.",
            "Calcula $\\theta = 180^\\circ - 60^\\circ = 120^\\circ$."
          ]
        }
      },
      {
        "id": "trig-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Determina cuántas soluciones reales distintas tiene la ecuación en el intervalo $[0, 2\\pi)$: $$2\\cos^2(x) - \\cos(x) - 1 = 0$$",
        "answer": "3",
        "alternatives": [
          "3"
        ],
        "placeholder": "Número de soluciones...",
        "whyCorrect": "Factorizando $(2\\cos x + 1)(\\cos x - 1) = 0$ obtenemos $\\cos x = 1$ ($x = 0$) y $\\cos x = -\\frac{1}{2}$ ($x = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$): exactamente $3$ soluciones en $[0, 2\\pi)$.",
        "reviewTip": "Fíjate que el extremo $2\\pi$ está excluido del intervalo semiabierto $[0, 2\\pi)$, por lo que $\\cos(x) = 1$ aporta una sola solución ($x = 0$).",
        "hints": [
          "Haz el cambio de variable $u = \\cos(x)$ para obtener la cuadrática $2u^2 - u - 1 = 0$.",
          "Factoriza como $(2u + 1)(u - 1) = 0$, de donde $\\cos(x) = 1$ o $\\cos(x) = -\\frac{1}{2}$.",
          "Cuenta las soluciones en $[0, 2\\pi)$: $x = 0$ para $\\cos(x) = 1$, y $x = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$ para $\\cos(x) = -\\frac{1}{2}$."
        ],
        "solutionSteps": [
          "Sustituimos $u = \\cos(x)$ y factorizamos: $2u^2 - u - 1 = (2u + 1)(u - 1) = 0$.",
          "Obtenemos dos ramas: $\\cos(x) = 1 \\implies x = 0$ (pues $2\\pi \\notin [0, 2\\pi)$) y $\\cos(x) = -\\frac{1}{2} \\implies x = \\frac{2\\pi}{3},\\; \\frac{4\\pi}{3}$.",
          "El conjunto solución es $\\left\\{0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}\\right\\}$, que contiene exactamente $3$ soluciones distintas."
        ],
        "methodId": "factorizacion-cuadratica-trig",
        "hintsByMethod": {
          "factorizacion-cuadratica-trig": [
            "Haz el cambio de variable $u = \\cos(x)$ para obtener la cuadrática $2u^2 - u - 1 = 0$.",
            "Factoriza como $(2u + 1)(u - 1) = 0$, de donde $\\cos(x) = 1$ o $\\cos(x) = -\\frac{1}{2}$.",
            "Cuenta las soluciones en $[0, 2\\pi)$: $x = 0$ para $\\cos(x) = 1$, y $x = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$ para $\\cos(x) = -\\frac{1}{2}$."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Resuelve primero las dos raíces en $\\cos(x)$ con fórmula cuadrática: $\\cos(x) = \\frac{1 \\pm 3}{4}$, es decir $1$ y $-\\frac{1}{2}$.",
            "En el círculo unitario $[0, 2\\pi)$, la recta vertical $X = 1$ corta una vez (en $0$) y $X = -\\frac{1}{2}$ corta dos veces (en QII y QIII).",
            "Suma las intersecciones: $1 + 2 = 3$ soluciones."
          ]
        }
      },
      {
        "id": "trig-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula el valor exacto (como fracción irreducible): $$\\sin\\left(2\\arctan\\left(\\frac{5}{12}\\right)\\right)$$",
        "answer": "120/169",
        "alternatives": [
          "120/169",
          "\\frac{120}{169}"
        ],
        "placeholder": "Fracción exacta (ej. a/b)...",
        "whyCorrect": "Sea $\\alpha = \\arctan\\left(\\frac{5}{12}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$; en el triángulo $5$-$12$-$13$ se tiene $\\sin(\\alpha) = \\frac{5}{13}$ y $\\cos(\\alpha) = \\frac{12}{13}$, luego $\\sin(2\\alpha) = 2\\left(\\frac{5}{13}\\right)\\left(\\frac{12}{13}\\right) = \\frac{120}{169}$.",
        "reviewTip": "Asigna $\\alpha = \\arctan\\left(\\frac{5}{12}\\right)$, obtén $\\sin(\\alpha)$ y $\\cos(\\alpha)$ con el triángulo $5$-$12$-$13$, y aplica $\\sin(2\\alpha) = 2\\sin(\\alpha)\\cos(\\alpha)$.",
        "hints": [
          "Define $\\alpha = \\arctan\\left(\\frac{5}{12}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$, de modo que $\\tan(\\alpha) = \\frac{5}{12}$.",
          "Construye el triángulo rectángulo auxiliar con catetos $5$ y $12$: su hipotenusa es $\\sqrt{5^2 + 12^2} = 13$, así $\\sin(\\alpha) = \\frac{5}{13}$ y $\\cos(\\alpha) = \\frac{12}{13}$.",
          "Aplica la fórmula del ángulo doble: $\\sin(2\\alpha) = 2\\sin(\\alpha)\\cos(\\alpha) = 2 \\cdot \\frac{5}{13} \\cdot \\frac{12}{13}$."
        ],
        "solutionSteps": [
          "Sea $\\alpha = \\arctan\\left(\\frac{5}{12}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$, por lo que $\\tan(\\alpha) = \\frac{5}{12}$.",
          "En el triángulo rectángulo $5$-$12$-$13$ leemos $\\sin(\\alpha) = \\frac{5}{13}$ y $\\cos(\\alpha) = \\frac{12}{13}$.",
          "Aplicamos la identidad del ángulo doble: $$\\sin(2\\alpha) = 2\\sin(\\alpha)\\cos(\\alpha) = 2\\left(\\frac{5}{13}\\right)\\left(\\frac{12}{13}\\right) = \\frac{120}{169}$$"
        ],
        "methodId": "identidades-angulo-doble",
        "hintsByMethod": {
          "identidades-angulo-doble": [
            "Define $\\alpha = \\arctan\\left(\\frac{5}{12}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$, de modo que $\\tan(\\alpha) = \\frac{5}{12}$.",
            "Construye el triángulo rectángulo auxiliar con catetos $5$ y $12$: su hipotenusa es $\\sqrt{5^2 + 12^2} = 13$, así $\\sin(\\alpha) = \\frac{5}{13}$ y $\\cos(\\alpha) = \\frac{12}{13}$.",
            "Aplica la fórmula del ángulo doble: $\\sin(2\\alpha) = 2\\sin(\\alpha)\\cos(\\alpha) = 2 \\cdot \\frac{5}{13} \\cdot \\frac{12}{13}$."
          ],
          "funciones-inversas-dominios": [
            "Usa la identidad racional del seno del ángulo doble en función de la tangente: $\\sin(2\\alpha) = \\frac{2\\tan(\\alpha)}{1 + \\tan^2(\\alpha)}$.",
            "Sustituye directamente $\\tan(\\alpha) = \\frac{5}{12}$: $\\frac{2(5/12)}{1 + 25/144} = \\frac{10/12}{169/144}$.",
            "Simplifica el cociente de fracciones: $\\frac{10}{12} \\cdot \\frac{144}{169} = \\frac{10 \\cdot 12}{169} = \\frac{120}{169}$."
          ]
        }
      },
      {
        "id": "trig-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "identidades-angulo-doble",
        "statement": "Determina **cuántas soluciones reales distintas** tiene la ecuación trigonométrica en el intervalo $[0, 2\\pi)$: $$\\sin(2x) - \\cos(x) = 0$$",
        "answer": "4",
        "alternatives": [
          "4"
        ],
        "placeholder": "Número de soluciones en [0, 2pi)...",
        "whyCorrect": "Usando $\\sin(2x) = 2\\sin(x)\\cos(x)$, factorizamos $\\cos(x)(2\\sin(x) - 1) = 0$. Así $\\cos(x) = 0$ da $\\frac{\\pi}{2}, \\frac{3\\pi}{2}$ y $\\sin(x) = \\frac{1}{2}$ da $\\frac{\\pi}{6}, \\frac{5\\pi}{6}$: son $4$ soluciones distintas.",
        "reviewTip": "Nunca dividas ambos lados de una ecuación trigonométrica entre $\\cos(x)$ porque perderías todas las soluciones donde $\\cos(x) = 0$; factoriza siempre.",
        "hints": [
          "Reemplaza $\\sin(2x) = 2\\sin(x)\\cos(x)$ para unificar el argumento: $2\\sin(x)\\cos(x) - \\cos(x) = 0$.",
          "Factoriza el factor común $\\cos(x)$ (¡no dividas por $\\cos(x)$!): $\\cos(x)(2\\sin(x) - 1) = 0$.",
          "Resuelve $\\cos(x) = 0$ y $\\sin(x) = \\frac{1}{2}$ en $[0, 2\\pi)$ y cuenta cuántas soluciones distintas resultan."
        ],
        "solutionSteps": [
          "Aplicamos la identidad del ángulo doble: $\\sin(2x) - \\cos(x) = 0 \\iff 2\\sin(x)\\cos(x) - \\cos(x) = 0$.",
          "Factorizamos sin dividir entre $\\cos(x)$ (para no perder raíces): $\\cos(x)(2\\sin(x) - 1) = 0 \\iff \\cos(x) = 0 \\lor \\sin(x) = \\frac{1}{2}$.",
          "Resolvemos en $[0, 2\\pi)$: $\\cos(x) = 0 \\iff x \\in \\left\\{\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right\\}$ y $\\sin(x) = \\frac{1}{2} \\iff x \\in \\left\\{\\frac{\\pi}{6}, \\frac{5\\pi}{6}\\right\\}$.",
          "Los cuatro valores son distintos en $[0, 2\\pi)$ ($\\because \\left\\{\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}, \\frac{3\\pi}{2}\\right\\}$) $\\implies \\therefore\\; 4 \\text{ soluciones} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "identidades-angulo-doble": [
            "Reemplaza $\\sin(2x) = 2\\sin(x)\\cos(x)$ para unificar el argumento: $2\\sin(x)\\cos(x) - \\cos(x) = 0$.",
            "Factoriza el factor común $\\cos(x)$ (¡no dividas por $\\cos(x)$!): $\\cos(x)(2\\sin(x) - 1) = 0$.",
            "Resuelve $\\cos(x) = 0$ y $\\sin(x) = \\frac{1}{2}$ en $[0, 2\\pi)$ y cuenta cuántas soluciones distintas resultan."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Tras factorizar $\\cos(x)(2\\sin(x) - 1) = 0$, busca en el círculo unitario los ángulos con abscisa $0$: $\\frac{\\pi}{2}$ y $\\frac{3\\pi}{2}$.",
            "Luego busca los ángulos con ordenada $\\frac{1}{2}$ (Q I y Q II): $\\frac{\\pi}{6}$ y $\\frac{5\\pi}{6}$.",
            "Cuenta el total de ángulos distintos en una vuelta completa $[0, 2\\pi)$: $4$."
          ]
        }
      },
      {
        "id": "trig-3-ex10",
        "level": "avanzado",
        "style": "aplicado",
        "methodId": "modelacion-ondas-periodicas",
        "statement": "La altura $h(t)$ (en metros) de la marea en un puerto se modela mediante $$h(t) = 3.5 + 1.5\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) \\qquad (t \\ge 0\\text{ en horas})$$ Calcula la suma $t_1 + t_2$ del primer instante $t_1 \\ge 0$ en que la marea alcanza su altura máxima y el primer instante $t_2 > t_1$ en que alcanza su altura mínima.",
        "answer": "10",
        "alternatives": [
          "10"
        ],
        "placeholder": "Valor exacto de t_1 + t_2...",
        "whyCorrect": "El coseno alcanza su máximo $+1$ cuando $\\frac{\\pi}{6}(t - 2) = 0 \\iff t_1 = 2\\text{ h}$. Como el periodo es $T = \\frac{2\\pi}{\\pi/6} = 12\\text{ h}$, el primer mínimo posterior ocurre medio periodo después: $t_2 = 2 + 6 = 8\\text{ h}$. Por tanto $t_1 + t_2 = 10$.",
        "reviewTip": "En una onda $A\\cos(\\omega(t - \\phi)) + D$ con $A > 0$, el máximo ocurre en $t = \\phi + kT$ y el mínimo exactamente medio periodo ($T/2$) después.",
        "hints": [
          "Halla el periodo de la onda: $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{\\pi/6} = 12\\text{ horas}$.",
          "El máximo de $h(t)$ ocurre cuando $\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) = 1$, cuyo primer instante en $t \\ge 0$ es $t_1 = 2$.",
          "El primer mínimo tras $t_1$ ocurre cuando el argumento vale $\\pi$ (medio periodo después, $t_2 = t_1 + \\frac{T}{2} = 8$); suma $t_1 + t_2$."
        ],
        "solutionSteps": [
          "Calculamos el periodo de la marea: $T = \\frac{2\\pi}{\\pi/6} = 12\\text{ h}$.",
          "La altura máxima ($5\\text{ m}$) se alcanza cuando $\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) = 1 \\iff \\frac{\\pi}{6}(t - 2) = 2k\\pi \\iff t = 2 + 12k$ ($k \\in \\mathbb{Z}$). Para $t \\ge 0$, el menor es $t_1 = 2\\text{ h}$.",
          "La altura mínima ($2\\text{ m}$) ocurre cuando $\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) = -1 \\iff \\frac{\\pi}{6}(t - 2) = \\pi + 2k\\pi \\iff t = 8 + 12k$. El primero con $t_2 > t_1$ es $t_2 = 8\\text{ h}$.",
          "Sumamos ambos instantes: $t_1 + t_2 = 2 + 8 = 10 \\implies \\therefore\\; t_1 + t_2 = 10 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "modelacion-ondas-periodicas": [
            "Halla el periodo de la onda: $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{\\pi/6} = 12\\text{ horas}$.",
            "El máximo de $h(t)$ ocurre cuando $\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) = 1$, cuyo primer instante en $t \\ge 0$ es $t_1 = 2$.",
            "El primer mínimo tras $t_1$ ocurre cuando el argumento vale $\\pi$ (medio periodo después, $t_2 = t_1 + \\frac{T}{2} = 8$); suma $t_1 + t_2$."
          ],
          "ecuaciones-basicas-cuadrantes": [
            "Resuelve $\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) = 1$ para $t \\ge 0$: el primer valor es $t_1 = 2$.",
            "Resuelve $\\cos\\left(\\frac{\\pi}{6}(t - 2)\\right) = -1$ para $t > 2$: $\\frac{\\pi}{6}(t - 2) = \\pi \\iff t_2 = 8$.",
            "Suma $t_1 + t_2 = 2 + 8 = 10$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "funciones-inversas-dominios",
        "question": "¿Cuál es el rango principal de la función $y = \\arccos(x)$?",
        "options": [
          "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$",
          "$[0, \\pi]$",
          "$(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$",
          "$[0, 2\\pi]$"
        ],
        "correctIndex": 1,
        "explanation": "Para que $\\cos(x)$ sea estrictamente decreciente e inyectiva cubriendo todo $[-1, 1]$, se restringe a $[0, \\pi]$, que es el rango de $\\arccos(x)$."
      },
      {
        "methodId": "ecuaciones-basicas-cuadrantes",
        "question": "¿Cuál es el conjunto solución de $\\cos(x) = -\\frac{\\sqrt{2}}{2}$ en $[0, 2\\pi)$?",
        "options": [
          "$\\left\\{\\frac{\\pi}{4}, \\frac{7\\pi}{4}\\right\\}$",
          "$\\left\\{\\frac{3\\pi}{4}, \\frac{5\\pi}{4}\\right\\}$",
          "$\\left\\{\\frac{3\\pi}{4}, \\frac{7\\pi}{4}\\right\\}$",
          "$\\left\\{\\frac{5\\pi}{4}, \\frac{7\\pi}{4}\\right\\}$"
        ],
        "correctIndex": 1,
        "explanation": "El coseno es negativo en QII y QIII; con referencia $\\frac{\\pi}{4}$ obtenemos $\\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$ y $\\pi + \\frac{\\pi}{4} = \\frac{5\\pi}{4}$."
      },
      {
        "methodId": "funciones-inversas-dominios",
        "question": "¿Cuál es el valor exacto de $\\arcsin\\left(\\sin\\left(\\frac{2\\pi}{3}\\right)\\right)$?",
        "options": [
          "$\\frac{2\\pi}{3}$",
          "$-\\frac{\\pi}{3}$",
          "$\\frac{\\pi}{3}$",
          "$\\frac{\\pi}{6}$"
        ],
        "correctIndex": 2,
        "explanation": "$\\sin\\left(\\frac{2\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$, y el único ángulo en $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ con ese seno es $\\frac{\\pi}{3}$."
      },
      {
        "methodId": "modelacion-ondas-periodicas",
        "question": "Para la onda $y = -3\\cos(2x) + 4$, ¿cuáles son su amplitud y su valor máximo?",
        "options": [
          "Amplitud $-3$ y máximo $4$",
          "Amplitud $3$ y máximo $7$",
          "Amplitud $4$ y máximo $7$",
          "Amplitud $3$ y máximo $1$"
        ],
        "correctIndex": 1,
        "explanation": "La amplitud siempre es $|A| = |-3| = 3$, y el valor máximo es $D + |A| = 4 + 3 = 7$."
      },
      {
        "methodId": "factorizacion-cuadratica-trig",
        "question": "¿Cuántas soluciones tiene $\\sin^2(x) - 1 = 0$ en $[0, 2\\pi)$?",
        "options": ["$1$", "$2$", "$3$", "$4$"],
        "correctIndex": 1,
        "explanation": "$\\sin(x) = 1$ da $x = \\frac{\\pi}{2}$ y $\\sin(x) = -1$ da $x = \\frac{3\\pi}{2}$: exactamente $2$ soluciones en $[0, 2\\pi)$."
      }
    ]
  });
})(window.MatInteractiva);
