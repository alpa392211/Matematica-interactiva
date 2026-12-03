/* ==========================================================================
   MATETIC - Tema Autónomo: Límites — Límites Trigonométricos Fundamentales, Continuidad y Discontinuidad
   Archivo: js/data/topics/lim-4.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('limites', {
  "id": "lim-4",
  "title": "Límites Trigonométricos Fundamentales, Continuidad y Discontinuidad",
  "summary": "Límites especiales sen(x)/x y (1-cos(x))/x, definición formal de continuidad, tipos de discontinuidad y Teorema de Bolzano.",
  "graphPreset": "sin(x)/x",
  "interactiveGraph": {
    "mode": "limits",
    "title": "El Límite Trigonométrico Fundamental sen(x)/x en x → 0",
    "description": "Observa cómo aunque $f(0) = \\frac{\\operatorname{sen}(0)}{0} = \\frac{0}{0}$ no está definida en el origen, al aproximarse tanto por la izquierda ($0^-$) como por la derecha ($0^+$) la curva converge suavemente a la altura $L = 1$.",
    "fnExpr": "sin(x)/x",
    "initialX0": 0,
    "holeAt": 0,
    "presets": [
      {
        "label": "$\\frac{\\operatorname{sen}(x)}{x} \\to 1$ ($a=0$)",
        "expr": "sin(x)/x",
        "x0": 0,
        "holeAt": 0
      },
      {
        "label": "$\\frac{\\operatorname{sen}(3x)}{x} \\to 3$ ($a=0$)",
        "expr": "sin(3*x)/x",
        "x0": 0,
        "holeAt": 0
      },
      {
        "label": "$\\frac{1 - \\cos(x)}{x^2} \\to 0.5$ ($a=0$)",
        "expr": "(1 - cos(x))/(x^2)",
        "x0": 0,
        "holeAt": 0
      }
    ]
  },
  "demoAnimations": [
    "lim-salto-infinito",
    "der-no-derivable"
  ],
  "theory": {
    "intro": [
      "En esta lección culminamos la teoría de límites con dos pilares esenciales para las derivadas: los **Límites Trigonométricos Fundamentales** (que permiten demostrar que la derivada del seno es el coseno) y el concepto riguroso de **Continuidad de una Función**.",
      "Intuitivamente, una función es **continua** en un intervalo si su gráfica puede trazarse de un solo trazo sin levantar el lápiz del papel (sin huecos, saltos ni explosiones asintóticas)."
    ],
    "prerequisites": [
      "Identidades trigonométricas y medida angular en radianes.",
      "Cálculo de límites laterales $\\lim_{x \\to a^-} f(x)$ y $\\lim_{x \\to a^+} f(x)$."
    ],
    "detailedExplanation": [
      "**1. Los Dos Límites Trigonométricos Fundamentales:** Mediante el Teorema del Emparedado (compresión geométrica en el círculo unitario con $x$ en radianes) se demuestra que $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(x)}{x} = 1$. De manera general, si $k \\neq 0$, entonces $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(kx)}{kx} = 1$ (y también $\\lim_{x \\to 0} \\frac{\\tan(kx)}{kx} = 1$). El segundo límite fundamental establece que $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x} = 0$, y su versión cuadrática es $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$.",
      "**2. Las Tres Condiciones de Continuidad en un Punto $x = a$:** Se dice que $f$ es continua en $x = a$ si cumple simultáneamente: **(i)** $f(a)$ está definida (existe el punto); **(ii)** Existe el límite bilateral $\\lim_{x \\to a} f(x)$ (los límites laterales son finitos e iguales); y **(iii)** El límite coincide con el valor de la función: $\\lim_{x \\to a} f(x) = f(a)$.",
      "**3. Clasificación Formal de Discontinuidades:** Si falla alguna condición de continuidad en $x = a$, la discontinuidad se clasifica en tres tipos excluyentes: **(a) Evitable o Removible:** existe el límite bilateral finito $\\lim_{x \\to a} f(x) = L \\in \\mathbb{R}$, pero $f(a)$ no está definida o $f(a) \\neq L$; basta redefinir $f(a) = L$ para restaurar la continuidad (por ejemplo, $f(x) = \\frac{\\operatorname{sen}(x)}{x}$ en $x = 0$). **(b) De Salto Finito (de primera especie):** ambos límites laterales $\\lim_{x \\to a^-} f(x) = L^-$ y $\\lim_{x \\to a^+} f(x) = L^+$ existen y son finitos, pero $L^- \\neq L^+$ (como $f(x) = \\frac{|x|}{x}$ en $x = 0$). **(c) Esencial (de segunda especie):** al menos uno de los límites laterales no existe en $\\mathbb{R}$, ya sea por divergencia infinita ($\\lim_{x \\to a^\\pm} f(x) = \\pm\\infty$, discontinuidad asintótica como $\\frac{1}{x}$) o por oscilación indefinida sin aproximarse a un valor ni a $\\pm\\infty$ (como $\\operatorname{sen}(1/x)$ en $x = 0$)."
    ],
    "concepts": [
      {
        "title": "1. Técnica de Completar el Argumento en sen(kx)/x",
        "body": "Para calcular $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(5x)}{x}$, multiplica y divide por $5$: $5 \\cdot \\lim_{x \\to 0} \\frac{\\operatorname{sen}(5x)}{5x} = 5 \\cdot 1 = 5$.",
        "simple": "El truco clave en $\\operatorname{sen}(5x)/x$ es fabricar un $5x$ idéntico abajo multiplicando por $5/5$ para poder usar la regla base $\\operatorname{sen}(u)/u \\to 1$."
      },
      {
        "title": "2. Las 3 Condiciones de Continuidad en x = a",
        "body": "1) Existe $f(a)$. 2) Existe $\\lim_{x \\to a} f(x)$. 3) $\\lim_{x \\to a} f(x) = f(a)$.",
        "simple": "Los tres pasos de continuidad se resumen en: existe altura, existe límite lateral empatado y ambos coinciden."
      },
      {
        "title": "3. Clasificación: Evitable, Salto y Esencial",
        "body": "Es **evitable** si existe $\\lim_{x \\to a} f(x) = L \\in \\mathbb{R}$; de **salto finito** si $L^-, L^+ \\in \\mathbb{R}$ pero $L^- \\neq L^+$; y **esencial** si algún lateral diverge a $\\pm\\infty$ o no existe por oscilación (ej. $\\operatorname{sen}(1/x)$).",
        "graphLabel": "Ver hueco sen(x)/x en graficador",
        "graphPayload": {
          "kind": "limit",
          "expr": "sin(x)/x",
          "tangentX": 0
        },
        "simple": "Evitable es un solo bache reparable; salto es un escalón roto; esencial es cuando explota a infinito u oscila sin parar."
      },
      {
        "title": "4. Teorema del Valor Intermedio (Bolzano)",
        "body": "Si $f$ es continua en $[a, b]$ y $f(a) \\cdot f(b) < 0$ (cambian de signo), entonces existe al menos una raíz $c \\in (a, b)$ tal que $f(c) = 0$.",
        "simple": "Si una curva continua empieza por debajo del cero y termina por encima del cero, a la fuerza tuvo que cruzar el eje $X$ al menos una vez."
      }
    ],
    "formulas": [
      {
        "label": "Límites Trigonométricos Fundamentales (x en Radianes)",
        "expr": "\\lim_{x \\to 0} \\frac{\\operatorname{sen}(kx)}{kx} = 1 \\quad ; \\quad \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x} = 0 \\quad ; \\quad \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}",
        "note": "Importante: Este límite vale 1 exclusivamente cuando el argumento tiende a 0 (no cuando x → ∞).",
        "simple": "Con radianes en $x\\to 0$: $\\operatorname{sen}(kx)/kx \\to 1$, $(1-\\cos x)/x \\to 0$ y $(1-\\cos x)/x^2 \\to 1/2$."
      },
      {
        "label": "Definición Formal de Continuidad en x = a",
        "expr": "f \\text{ es continua en } x = a \\quad \\Longleftrightarrow \\quad \\lim_{x \\to a} f(x) = f(a)",
        "note": "Todos los polinomios, eˣ, sen(x) y cos(x) son funciones continuas en todo ℝ.",
        "simple": "Resumen en una sola igualdad de continuidad: el límite al llegar al punto iguala al valor real en el punto."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Compresión (Sándwich)",
        "title": "Criterio de Acotamiento y Límite Trigonométrico sen(x)/x",
        "hypothesis": "En un entorno perforado $0 < |x - a| < r$ se cumple $g(x) \\le f(x) \\le h(x)$, y además $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$.",
        "statement": "Entonces existe $\\lim_{x \\to a} f(x)$ y vale necesariamente $L$. En particular, para $x$ en radianes: $\\cos(x) \\le \\frac{\\operatorname{sen}(x)}{x} \\le 1$ cerca de $0 \\implies \\lim_{x \\to 0} \\frac{\\operatorname{sen}(x)}{x} = 1$.",
        "proofSteps": [
          "Dado $\\varepsilon > 0$, existen $\\delta_1, \\delta_2 > 0$ tales que $|g(x) - L| < \\varepsilon$ y $|h(x) - L| < \\varepsilon$ en sus entornos perforados.",
          "Tomando $\\delta = \\min(r, \\delta_1, \\delta_2)$, para $0 < |x - a| < \\delta$ se encadena: $L - \\varepsilon < g(x) \\le f(x) \\le h(x) < L + \\varepsilon$.",
          "Por lo tanto $|f(x) - L| < \\varepsilon$, demostrando $\\lim_{x \\to a} f(x) = L$.",
          "Aplicación clásica: para $\\lim_{x \\to 0} x^2 \\cos(1/x)$, como $-1 \\le \\cos(1/x) \\le 1$, multiplicando por $x^2 \\ge 0$ obtenemos $-x^2 \\le x^2\\cos(1/x) \\le x^2$; como ambos extremos tienden a $0$, el límite vale $0$. $\\blacksquare$"
        ],
        "simple": "Si en un dibujo geométrico comparas un triángulo pequeño, la rebanada de círculo y un triángulo más grande, $\\frac{\\operatorname{sen} x}{x}$ queda atrapado en un sándwich entre $\\cos x$ y $1$, que convergen los dos a $1$."
      }
    ],
    "simpleIntro": "Estos límites permiten calcular derivadas de funciones trigonométricas (como $\\operatorname{sen}$ y $\\cos$). Además, aquí defines formalmente qué hace a una función \"continua\" (sin saltos ni agujeros) y cómo reparar una discontinuidad evitable.",
    "simplePrereqs": "Es obligatorio trabajar los ángulos en radianes (no grados) y recordar $\\operatorname{sen}^2 x + \\cos^2 x = 1$.",
    "detailedSimple": [
      "Siempre que veas $\\frac{\\operatorname{sen}(\\text{algo})}{\\text{mismo algo}}$ y ese \"algo\" vaya a cero, el cociente completo se acerca exactamente a $1$; si falta un número abajo, multiplícalo y compénsalo afuera.",
      "Una función es continua en un punto cuando cumple tres requisitos a la vez: existe el punto relleno $f(a)$, existe el camino que llega por ambos lados ($\\lim$) y ambos están a la misma altura.",
      "Si los dos caminos llegan juntos pero falta el punto (hueco), puedes tapar el agujero redefiniendo $f(a)$; si hay un escalón abierto o pared infinita, ya no se puede arreglar."
    ]
  },
  "methods": [
    {
      "id": "completar-argumento-seno",
      "badge": "Forma 1 · Completar argumento u = kx",
      "title": "Ajustar coeficientes o dividir entre $x$ para usar $\\frac{\\operatorname{sen}(u)}{u} \\to 1$",
      "when": "Para cocientes con $\\operatorname{sen}(ax)$, $\\tan(ax)$, o combinaciones entre ambos cuando $x \\to 0$.",
      "idea": "Empareja cada $\\operatorname{sen}(kx)$ con su respectivo $kx$ abajo multiplicando y dividiendo por $k$ (o divide numerador y denominador entre $x$).",
      "simple": "A cada seno con $kx$ adentro le pones un $kx$ debajo y compensas multiplicando por $k$; al final solo te quedan las constantes.",
      "steps": [
        "Reescribe $\\tan(ax) = \\frac{\\operatorname{sen}(ax)}{\\cos(ax)}$.",
        "Divide arriba y abajo por $x$ (o la potencia adecuada) y multiplica cada fracción por su coeficiente $k/k$.",
        "Aplica $\\lim_{u\\to 0}\\frac{\\operatorname{sen}(u)}{u} = 1$ (y $\\cos(0)=1$) en cada factor."
      ],
      "miniExample": "$\\lim_{x\\to 0}\\frac{\\operatorname{sen}(7x)}{\\operatorname{sen}(3x)} = \\lim_{x\\to 0}\\frac{7\\cdot\\frac{\\operatorname{sen}(7x)}{7x}}{3\\cdot\\frac{\\operatorname{sen}(3x)}{3x}} = \\frac{7}{3}$.",
      "moreExamples": [
        {
          "title": "Cociente de dos senos con argumentos distintos",
          "problem": "Calcula $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(7x)}{\\operatorname{sen}(2x)}$.",
          "steps": [
            "Divide numerador y denominador entre $x$: $\\frac{7 \\cdot \\frac{\\operatorname{sen}(7x)}{7x}}{2 \\cdot \\frac{\\operatorname{sen}(2x)}{2x}}$.",
            "Cada cociente fundamental tiende a $1$, quedando $\\frac{7}{2}$."
          ],
          "result": "$\\frac{7}{2}$"
        },
        {
          "title": "Límite con tangente en el numerador",
          "problem": "Evalúa $\\lim_{x \\to 0} \\frac{\\tan(5x)}{3x}$.",
          "steps": [
            "Escribe $\\tan(5x) = \\frac{\\operatorname{sen}(5x)}{\\cos(5x)}$: $\\frac{5}{3} \\cdot \\frac{\\operatorname{sen}(5x)}{5x} \\cdot \\frac{1}{\\cos(5x)}$.",
            "Al tender $x \\to 0$, resulta $\\frac{5}{3} \\cdot 1 \\cdot \\frac{1}{1}$."
          ],
          "result": "$\\frac{5}{3}$"
        }
      ],
      "tags": [
        "limites",
        "trigonometria"
      ]
    },
    {
      "id": "conjugado-angulo-medio",
      "badge": "Forma 2 · Conjugado vs. Ángulo Medio en (1 - cos u)",
      "title": "Dos rutas rápidas para $(1 - \\cos(kx))/x^2$: Conjugado $(1+\\cos)$ vs. $1-\\cos(2\\theta)=2\\operatorname{sen}^2\\theta$",
      "when": "Siempre que aparezca $1 - \\cos(\\text{algo})$ en un límite $0/0$.",
      "idea": "Puedes multiplicar por $(1+\\cos)$ para fabricar $\\operatorname{sen}^2$, O usar la identidad de medio ángulo $1 - \\cos(kx) = 2\\operatorname{sen}^2(kx/2)$ directo en un paso.",
      "simple": "Usar $1 - \\cos(2x) = 2\\operatorname{sen}^2(x)$ convierte $(1 - \\cos(2x))/x^2$ en $2(\\operatorname{sen} x / x)^2 = 2$ casi de un plumazo.",
      "steps": [
        "Ruta A (Conjugado): multiplica arriba y abajo por $1 + \\cos(kx)$ para obtener $\\operatorname{sen}^2(kx)$ arriba.",
        "Ruta B (Ángulo medio): sustituye $1 - \\cos(kx) = 2\\operatorname{sen}^2(kx/2)$ y divide entre $x^2$.",
        "Evalúa $\\lim_{u\\to 0}(\\frac{\\operatorname{sen} u}{u})^2 = 1$ en cualquiera de las dos."
      ],
      "miniExample": "$\\lim_{x\\to 0}\\frac{1-\\cos(2x)}{x^2} = \\lim_{x\\to 0}\\frac{2\\operatorname{sen}^2(x)}{x^2} = 2\\cdot 1^2 = 2$.",
      "moreExamples": [
        {
          "title": "Ruta por ángulo medio en $(1 - \\cos(4x))/x^2$",
          "problem": "Calcula $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$.",
          "steps": [
            "Usa $1 - \\cos(4x) = 2\\operatorname{sen}^2(2x)$: $\\lim_{x \\to 0} \\frac{2\\operatorname{sen}^2(2x)}{x^2} = 2 \\cdot 4 \\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2$.",
            "Evalúa: $8 \\cdot 1^2 = 8$."
          ],
          "result": "$8$"
        },
        {
          "title": "Ruta por conjugado en $(1 - \\cos(3x))/(x\\operatorname{sen}x)$",
          "problem": "Evalúa $\\lim_{x \\to 0} \\frac{1 - \\cos(3x)}{x\\operatorname{sen}x}$.",
          "steps": [
            "Multiplica por $\\frac{1 + \\cos(3x)}{1 + \\cos(3x)}$: $\\frac{\\operatorname{sen}^2(3x)}{x\\operatorname{sen}x(1 + \\cos(3x))}$.",
            "Reagrupa: $9\\left(\\frac{\\operatorname{sen}(3x)}{3x}\\right)^2 \\cdot \\frac{x}{\\operatorname{sen}x} \\cdot \\frac{1}{1 + \\cos(3x)} \\to \\frac{9}{2}$."
          ],
          "result": "$\\frac{9}{2}$"
        }
      ],
      "tags": [
        "limites",
        "trigonometria",
        "conjugado"
      ]
    },
    {
      "id": "cambio-variable-trig",
      "badge": "Forma 3 · Cambio de variable a x → 0",
      "title": "Hacer $u = x - a$ cuando el límite trigonométrico tiende a $a \\neq 0$ (ej. $x \\to \\pi/2$)",
      "when": "Cuando el límite no tiende a $0$, sino a $\\pi$, $\\pi/2$ o algún $a \\neq 0$.",
      "idea": "Las fórmulas fundamentales solo funcionan en $0$; traslada $x = a + u$ para llevar el límite al origen y aplica identidades de suma/resta.",
      "simple": "Cuando $x$ tiende a $\\pi$ u otro número distinto de cero, el cambio $u = x - a$ mueve el problema a cero donde sí funcionan las reglas.",
      "steps": [
        "Define $u = x - a \\implies x = a + u$, con $u \\to 0$.",
        "Usa identidades como $\\operatorname{sen}(\\pi - u) = \\operatorname{sen} u$ o $\\cos(\\pi/2 + u) = -\\operatorname{sen} u$.",
        "Resuelve normalmente ahora que $u \\to 0$."
      ],
      "miniExample": "En $\\lim_{x\\to\\pi}\\frac{\\operatorname{sen} x}{x-\\pi}$, haz $u=x-\\pi$: queda $\\lim_{u\\to 0}\\frac{\\operatorname{sen}(\\pi+u)}{u} = \\lim_{u\\to 0}\\frac{-\\operatorname{sen} u}{u} = -1$.",
      "moreExamples": [
        {
          "title": "Límite trigonométrico en $x \\to \\pi$",
          "problem": "Calcula $\\lim_{x \\to \\pi} \\frac{\\operatorname{sen}x}{x - \\pi}$.",
          "steps": [
            "Haz $u = x - \\pi \\to 0$ ($x = u + \\pi$): $\\operatorname{sen}(u + \\pi) = -\\operatorname{sen}u$.",
            "Queda $\\lim_{u \\to 0} \\frac{-\\operatorname{sen}u}{u} = -1$."
          ],
          "result": "$-1$"
        },
        {
          "title": "Límite con coseno en $x \\to \\pi/2$",
          "problem": "Evalúa $\\lim_{x \\to \\pi/2} \\frac{\\cos x}{x - \\pi/2}$.",
          "steps": [
            "Sea $u = x - \\frac{\\pi}{2} \\to 0$; entonces $\\cos\\left(u + \\frac{\\pi}{2}\\right) = -\\operatorname{sen}u$.",
            "Calcula $\\lim_{u \\to 0} \\frac{-\\operatorname{sen}u}{u} = -1$."
          ],
          "result": "$-1$"
        }
      ],
      "tags": [
        "limites",
        "trigonometria",
        "sustitucion"
      ]
    },
    {
      "id": "sandwich-acotamiento",
      "badge": "Forma 4 · Sándwich (Acotamiento) y L'Hôpital",
      "title": "Acotar con $-1 \\le \\operatorname{sen}(\\cdot) \\le 1$ o verificar por derivación",
      "when": "Acotamiento sirve para $x^n \\operatorname{sen}(1/x)$; L'Hôpital comprueba cocientes trigonométricos $0/0$.",
      "idea": "Si algo acotado entre $-1$ y $1$ multiplica a un término que tiende a $0$, aplasta el producto a $0$; en cocientes $0/0$, derivar arriba y abajo confirma la razón exacta.",
      "simple": "Algo que rebota entre $-1$ y $1$ multiplicado por algo que se vuelve $0$ termina obligatoriamente aplastado en $0$.",
      "steps": [
        "Para acotamiento: parte de $-|g(x)| \\le g(x)\\operatorname{sen}(\\dots) \\le |g(x)|$ y toma límites en ambos extremos.",
        "Para verificar $0/0$: deriva arriba y abajo (en radianes) y evalúa."
      ],
      "miniExample": "Para $\\lim_{x\\to 0} x^2 \\cos(1/x)$, como $-x^2 \\le x^2\\cos(1/x) \\le x^2$ y ambos extremos van a $0$, el límite es $0$.",
      "moreExamples": [
        {
          "title": "Teorema del Sándwich con oscilación amortiguada",
          "problem": "Demuestra que $\\lim_{x \\to 0} x^2 \\cos\\left(\\frac{1}{x}\\right) = 0$.",
          "steps": [
            "Acota $-1 \\le \\cos(1/x) \\le 1$ y multiplica por $x^2 \\ge 0$: $-x^2 \\le x^2\\cos(1/x) \\le x^2$.",
            "Como $\\lim_{x\\to 0}(-x^2) = \\lim_{x\\to 0} x^2 = 0$, el límite atrapado vale $0$."
          ],
          "result": "$0$"
        },
        {
          "title": "Acotamiento al infinito",
          "problem": "Calcula $\\lim_{x \\to \\infty} \\frac{3\\operatorname{sen}(x^2) + 5}{x}$.",
          "steps": [
            "Como $-1 \\le \\operatorname{sen}(x^2) \\le 1$, el numerador está entre $2$ y $8$: $\\frac{2}{x} \\le \\frac{3\\operatorname{sen}(x^2)+5}{x} \\le \\frac{8}{x}$.",
            "Ambos extremos tienden a $0$ cuando $x \\to \\infty$."
          ],
          "result": "$0$"
        }
      ],
      "tags": [
        "limites",
        "emparedado",
        "lhopital"
      ]
    },
    {
      "id": "checklist-continuidad",
      "badge": "Forma 5 · Checklist de Continuidad",
      "title": "Protocolo en 3 pasos para estudiar y reparar discontinuidades",
      "when": "En funciones racionales con huecos o funciones por partes con parámetros $a, b$ por despejar.",
      "idea": "Checa las 3 condiciones en orden; si te piden hallar un parámetro $k$ para hacer continua la función, iguala los dos límites laterales con el valor del punto.",
      "simple": "Para volver continua una función rota en un punto, solo calculas a qué altura llegan los dos lados y rellenas exactamente ese hueco.",
      "steps": [
        "1) Evalúa $f(a)$ (o escribe su expresión con el parámetro).",
        "2) Calcula $\\lim_{x\\to a^-}f(x)$ y $\\lim_{x\\to a^+}f(x)$ e igualalos.",
        "3) Iguala ese límite común con $f(a)$ y despeja el valor que repara o une las ramas."
      ],
      "miniExample": "En $(x^2-25)/(x-5)$ para $x\\neq 5$, simplifica a $x+5$, toma límite en $5 \\to 10$, y asigna $f(5)=10$.",
      "moreExamples": [
        {
          "title": "Ajustar parámetro $k$ para lograr continuidad",
          "problem": "Halla $k$ para que $f(x) = \\begin{cases} kx + 1 & x \\le 2 \\\\ x^2 + 3 & x > 2 \\end{cases}$ sea continua en $x = 2$.",
          "steps": [
            "Comprueba las 3 condiciones: $f(2) = 2k + 1$, límite izq. $= 2k + 1$, límite der. $= 2^2 + 3 = 7$.",
            "Iguala $2k + 1 = 7 \\Rightarrow k = 3$."
          ],
          "result": "$k = 3$"
        },
        {
          "title": "Reparar discontinuidad removible",
          "problem": "Define $f(3)$ para hacer continua a $f(x) = \\frac{x^2 - 9}{x - 3}$ en $x = 3$.",
          "steps": [
            "Calcula el límite: $\\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = 6$.",
            "Asigna $f(3) = 6$ para rellenar el hueco exactamente."
          ],
          "result": "$f(3) = 6$"
        }
      ],
      "tags": [
        "limites",
        "continuidad",
        "discontinuidad"
      ]
    },
    {
      "id": "teorema-emparedado-clasico",
      "badge": "Forma 6 · Emparedado detallado",
      "title": "Teorema del Emparedado (Sándwich) paso a paso en funciones oscilatorias",
      "when": "Cuando aparece un factor que oscila sin límite como $\\sin(1/x)$ o $\\cos(1/x)$ multiplicado por una expresión que tiende a $0$.",
      "idea": "Aprovecha la acotación universal $-1 \\le \\sin(\\cdot) \\le 1$, multiplica la desigualdad por el factor no negativo que tiende a $0$ y aplica el límite a ambos extremos.",
      "simple": "Atrapamos la función rebelde entre dos funciones fáciles (el pan de arriba y el de abajo). Si las dos tapas llegan al mismo número, lo del medio también llega ahí.",
      "steps": [
        "Parte de la desigualdad acotada conocida: $-1 \\le \\sin(\\theta) \\le 1$ (o $0 \\le \\sin^2\\theta \\le 1$).",
        "Multiplica los tres miembros por el factor positivo (ej. $x^2$ o $|x|$).",
        "Evalúa los límites de las dos cotas exteriores; si ambos dan $L$, el límite central también es $L$."
      ],
      "miniExample": "$-x^2 \\le x^2\\sin(1/x) \\le x^2$. Como $\\lim_{x\\to 0}(-x^2) = 0 = \\lim_{x\\to 0} x^2$, se concluye $\\lim_{x\\to 0} x^2\\sin(1/x) = 0$.",
      "moreExamples": [
        {
          "title": "Acotamiento con valor absoluto",
          "problem": "Demuestra que $\\lim_{x\\to 0} |x|\\cos\\left(\\frac{1}{x^2}\\right) = 0$.",
          "steps": [
            "Sabemos que $-1 \\le \\cos(1/x^2) \\le 1$ para todo $x \\neq 0$.",
            "Multiplicamos por $|x| > 0$: $-|x| \\le |x|\\cos(1/x^2) \\le |x|$; ambos extremos tienden a $0$."
          ],
          "result": "$0$"
        },
        {
          "title": "Emparedado en el infinito",
          "problem": "Evalúa $\\lim_{x\\to\\infty} \\dfrac{\\sin x}{x}$.",
          "steps": [
            "Para $x > 0$, $-\\frac{1}{x} \\le \\frac{\\sin x}{x} \\le \\frac{1}{x}$.",
            "Cuando $x \\to \\infty$, tanto $-1/x$ como $1/x$ tienden a $0$."
          ],
          "result": "$0$"
        }
      ],
      "tags": [
        "limites",
        "emparedado",
        "trigonometria"
      ]
    }
  ],
  "examples": [
    {
      "title": "Cálculo de límite trigonométrico completando argumentos",
      "problem": "Determina el valor exacto del límite: $$\\lim_{x \\to 0} \\frac{\\operatorname{sen}(7x)}{\\operatorname{sen}(3x)}$$",
      "steps": [
        {
          "title": "Dividir numerador y denominador entre x y completar los coeficientes 7 y 3",
          "math": "\\lim_{x \\to 0} \\frac{7 \\cdot \\frac{\\operatorname{sen}(7x)}{7x}}{3 \\cdot \\frac{\\operatorname{sen}(3x)}{3x}}",
          "reason": "Multiplicamos y dividimos por 7 arriba y por 3 abajo para formar bloques del tipo sen(u)/u."
        },
        {
          "title": "Aplicar el límite trigonométrico fundamental en cada bloque",
          "math": "\\frac{7 \\cdot 1}{3 \\cdot 1} = \\frac{7}{3}",
          "reason": "Tanto sen(7x)/(7x) como sen(3x)/(3x) tienden a 1 cuando x → 0."
        }
      ],
      "simple": "Dividimos tanto arriba como abajo entre $x$, completamos cada seno con el número que tiene adentro ($7$ y $3$) y ambos bloques $\\operatorname{sen}(u)/u$ se vuelven $1$, dejando $7/3$.",
      "alternativeMethods": [
        {
          "methodId": "completar-argumento-seno",
          "badge": "Método 2 · Producto por identidad sin dividir entre x",
          "title": "Usar límite base $\\lim_{u\\to 0}\\frac{\\operatorname{sen}(u)}{u} = 1$ multiplicando por $\\frac{7x}{7x}\\cdot\\frac{3x}{3x}$",
          "when": "Alternativa explícita factorizando cada parte.",
          "steps": [
            "Multiplica y divide por $7x$ y $3x$: $\\frac{\\operatorname{sen}(7x)}{7x} \\cdot \\frac{3x}{\\operatorname{sen}(3x)} \\cdot \\frac{7x}{3x}$.",
            "Como los dos primeros factores tienden a $1$ y $1$, y $7x / 3x = 7/3$, resulta $1 \\cdot 1 \\cdot \\frac{7}{3} = \\frac{7}{3}$."
          ],
          "result": "$\\frac{7}{3}$",
          "simple": "En cualquier límite de este tipo en cero, $\\operatorname{sen}(ax)/\\operatorname{sen}(bx)$ termina dando directo la razón $a/b$."
        },
        {
          "methodId": "completar-argumento-seno",
          "badge": "Método 3 · Comprobación rápida (L'Hôpital / Radianes)",
          "title": "Derivar arriba y abajo en $0/0$ o evaluar $x = 0.001\\text{ rad}$",
          "when": "Verificación instantánea.",
          "steps": [
            "Derivando ($0/0$): $\\lim_{x\\to 0}\\frac{7\\cos(7x)}{3\\cos(3x)} = \\frac{7(1)}{3(1)} = \\frac{7}{3}$.",
            "Con $x = 0.001\\text{ rad}$: $\\operatorname{sen}(0.007)/\\operatorname{sen}(0.003) \\approx 2.3333 = 7/3$."
          ],
          "result": "$\\frac{7}{3}$",
          "simple": "Derivando arriba y abajo (en radianes) te da $7/3$ en un único renglón."
        }
      ],
      "methodId": "completar-argumento-seno"
    },
    {
      "title": "Redefinición de una discontinuidad evitable para hacer continua una función",
      "problem": "La función $f(x) = \\frac{x^2 - 25}{x - 5}$ es discontinua en $x = 5$. ¿Qué valor debe asignarse a $f(5)$ para eliminar la discontinuidad?",
      "graphPayload": {
        "kind": "limit",
        "expr": "(x^2 - 25)/(x - 5)",
        "tangentX": 5
      },
      "steps": [
        {
          "title": "Calcular el límite de f(x) cuando x tiende a 5",
          "math": "\\lim_{x \\to 5} \\frac{(x - 5)(x + 5)}{x - 5} = \\lim_{x \\to 5} (x + 5) = 10",
          "reason": "Como el límite bilateral existe y es finito (L = 10), la discontinuidad en x = 5 es evitable."
        },
        {
          "title": "Igualar f(5) al valor del límite",
          "math": "f(5) = \\lim_{x \\to 5} f(x) = 10",
          "reason": "Definiendo f(5) = 10 se cumple la condición de continuidad lim f(x) = f(5)."
        }
      ],
      "simple": "En $x=5$ la fracción daba $0/0$, es decir un hueco. Factorizando $x^2-25 = (x-5)(x+5)$ y cancelando $(x-5)$ vemos que para todo lo demás la función es la recta $x+5$, así que en $x=5$ el hueco está a altura $5+5 = 10$.",
      "alternativeMethods": [
        {
          "methodId": "completar-argumento-seno",
          "badge": "Método 2 · Comprobación lateral con calculadora",
          "title": "Evaluar $f(4.999)$ y $f(5.001)$",
          "when": "Para confirmar intuitivamente a qué altura rellenar el punto.",
          "steps": [
            "$f(4.999) = \\frac{24.990001 - 25}{-0.001} = 9.999$.",
            "$f(5.001) = \\frac{25.010001 - 25}{0.001} = 10.001$.",
            "El agujero está exactamente a altura $10$."
          ],
          "result": "$f(5) = 10$",
          "simple": "A ambos lados de $x=5$ la función vale $9.999$ y $10.001$, gritando que el tapón exacto vale $10$."
        },
        {
          "methodId": "sandwich-acotamiento",
          "badge": "Método 3 · Traslación x = 5 + h o Regla de L'Hôpital",
          "title": "Comprobar el límite con $h = x - 5 \\to 0$ o derivación en $0/0$",
          "when": "Evita factorizar si el polinomio fuera de mayor grado.",
          "steps": [
            "Con $x = 5 + h$: $\\frac{(5+h)^2 - 25}{h} = \\frac{10h + h^2}{h} = 10 + h \\xrightarrow{h\\to 0} 10$.",
            "Con L'Hôpital ($0/0$): $\\lim_{x\\to 5} \\frac{2x}{1} = 10$."
          ],
          "result": "$f(5) = 10$",
          "simple": "Tanto sustituyendo $5+h$ como derivando arriba y abajo obtienes inmediatamente que la altura faltante vale $10$."
        }
      ],
      "methodId": "cambio-variable-trig"
    },
    {
      "title": "Límite trigonométrico con (1 - cos(2x)) / x² usando el conjugado",
      "problem": "Calcula el límite exacto (con $x$ en radianes): $$\\lim_{x \\to 0} \\frac{1 - \\cos(2x)}{x^2}$$",
      "graphPayload": {
        "kind": "limit",
        "expr": "(1 - cos(2*x))/(x^2)",
        "tangentX": 0
      },
      "steps": [
        {
          "title": "Multiplicar por el conjugado (1 + cos(2x))",
          "math": "\\lim_{x \\to 0} \\frac{(1 - \\cos(2x))(1 + \\cos(2x))}{x^2(1 + \\cos(2x))} = \\lim_{x \\to 0} \\frac{1 - \\cos^2(2x)}{x^2(1 + \\cos(2x))} = \\lim_{x \\to 0} \\frac{\\operatorname{sen}^2(2x)}{x^2(1 + \\cos(2x))}",
          "reason": "Aplicamos la identidad pitagórica 1 - cos²(θ) = sen²(θ)."
        },
        {
          "title": "Agrupar [sen(2x)/(2x)]² y evaluar en x → 0",
          "math": "\\lim_{x \\to 0} 4\\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2 \\cdot \\frac{1}{1 + \\cos(2x)} = 4 \\cdot 1^2 \\cdot \\frac{1}{1 + 1} = \\frac{4}{2} = 2",
          "reason": "Como sen(2x)/(2x) → 1 y cos(0) = 1, el límite vale exactamente 2."
        }
      ],
      "simple": "Multiplicamos por el conjugado $1+\\cos(2x)$ para convertir $1-\\cos^2(2x)$ en $\\operatorname{sen}^2(2x)$; luego juntamos $\\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2 \\to 1$ y nos queda $4/(1+1) = 2$.",
      "alternativeMethods": [
        {
          "methodId": "conjugado-angulo-medio",
          "badge": "Método 2 · Identidad del ángulo medio (Mucho más corto)",
          "title": "Sustituir directo $1 - \\cos(2x) = 2\\operatorname{sen}^2(x)$",
          "when": "Evita conjugados por completo y resuelve en 2 líneas.",
          "steps": [
            "Usa la identidad trigonométrica exacta $1 - \\cos(2x) = 2\\operatorname{sen}^2(x)$.",
            "Reemplaza en el límite: $\\lim_{x\\to 0}\\frac{2\\operatorname{sen}^2(x)}{x^2} = 2 \\left(\\lim_{x\\to 0}\\frac{\\operatorname{sen}(x)}{x}\\right)^2 = 2 \\cdot 1^2 = 2$."
          ],
          "result": "$2$",
          "simple": "Cambiar $1 - \\cos(2x)$ por $2\\operatorname{sen}^2(x)$ resuelve este límite en literalmente dos pasos sin conjugado."
        },
        {
          "methodId": "sandwich-acotamiento",
          "badge": "Método 3 · Aplicar L'Hôpital dos veces (Verificación)",
          "title": "Derivar dos veces en $0/0$",
          "when": "Confirmación usando derivadas trigonométricas.",
          "steps": [
            "Primera derivada ($0/0$): $\\lim_{x\\to 0}\\frac{2\\operatorname{sen}(2x)}{2x} = \\lim_{x\\to 0}\\frac{\\operatorname{sen}(2x)}{x}$.",
            "Segunda derivada (o regla fundamental $\\cdot 2$): $\\lim_{x\\to 0}\\frac{2\\cos(2x)}{1} = 2$."
          ],
          "result": "$2$",
          "simple": "Después de derivar arriba y abajo una vez ya te sale $\\operatorname{sen}(2x)/x \\to 2$ al instante."
        }
      ],
      "methodId": "cambio-variable-trig"
    }
  ],
  "commonMistakes": [
    {
      "title": "Cancelar la x dentro del argumento del seno con una x externa",
      "wrong": "$\\frac{\\operatorname{sen}(4x)}{x} = \\operatorname{sen}(4)$",
      "right": "$\\lim_{x \\to 0} \\frac{\\operatorname{sen}(4x)}{x} = 4 \\cdot \\lim_{x \\to 0} \\frac{\\operatorname{sen}(4x)}{4x} = 4(1) = 4$",
      "advice": "Jamás puedes simplificar algebraicamente una variable que está dentro del argumento de $\\operatorname{sen}(4x)$ con un denominador exterior.",
      "simple": "El argumento dentro de $\\operatorname{sen}(5x)$ está blindado: nunca puedes sacar el $5$ multiplicando afuera para simplificar ni tachar la $x$ de adentro directamente.",
      "methodId": "completar-argumento-seno"
    }
  ],
  "exercises": [
    {
      "id": "lim-4-ex1",
      "level": "basico",
      "statement": "Calcula el límite trigonométrico fundamental: $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(6x)}{2x}$",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Reescribiendo $\\frac{6}{2} \\cdot \\frac{\\operatorname{sen}(6x)}{6x} = 3 \\cdot \\frac{\\operatorname{sen}(6x)}{6x}$, cuando $x \\to 0$ se obtiene $3 \\cdot 1 = 3$.",
      "reviewTip": "Multiplica y divide por $6$ para formar $\\frac{\\operatorname{sen}(6x)}{6x} \\to 1$, lo que deja el cociente $\\frac{6}{2} = 3$.",
      "hints": [
        "Necesitas tener $6x$ en el denominador para igualar el argumento de $\\operatorname{sen}(6x)$.",
        "Reescribe la fracción como $\\frac{6}{2} \\cdot \\frac{\\operatorname{sen}(6x)}{6x}$.",
        "Usa que $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(6x)}{6x} = 1$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 0} \\frac{6}{2} \\cdot \\frac{\\operatorname{sen}(6x)}{6x} = 3 \\cdot 1 = 3$."
      ],
      "methodId": "completar-argumento-seno",
      "hintsByMethod": {
        "completar-argumento-seno": [
          "Necesitas tener $6x$ en el denominador para igualar el argumento de $\\operatorname{sen}(6x)$.",
          "Reescribe la fracción como $\\frac{6}{2} \\cdot \\frac{\\operatorname{sen}(6x)}{6x}$.",
          "Usa que $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(6x)}{6x} = 1$."
        ],
        "conjugado-angulo-medio": [
          "Usando el enfoque **Dos rutas rápidas para $(1 - \\cos(kx))/x^2$: Conjugado $(1+\\cos)$ vs. $1-\\cos(2\\theta)=2\\operatorname{sen}^2\\theta$**: Ruta A (Conjugado): multiplica arriba y abajo por $1 + \\cos(kx)$ para obtener $\\operatorname{sen}^2(kx)$ arriba.",
          "Reescribe la fracción como $\\frac{6}{2} \\cdot \\frac{\\operatorname{sen}(6x)}{6x}$.",
          "Usa que $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(6x)}{6x} = 1$."
        ],
        "teorema-emparedado-clasico": [
          "Enfoque alternativo (**Emparedado detallado**): Parte de la desigualdad acotada conocida: $-1 \\le \\sin(\\theta) \\le 1$ (o $0 \\le \\sin^2\\theta \\le 1$).",
          "Reescribe la fracción como $\\frac{6}{2} \\cdot \\frac{\\operatorname{sen}(6x)}{6x}$.",
          "Usa que $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(6x)}{6x} = 1$."
        ]
      }
    },
    {
      "id": "lim-4-ex2",
      "level": "intermedio",
      "statement": "Calcula el valor del límite trigonométrico: $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{3x^2}$",
      "answer": "1/6",
      "alternatives": [
        "1/6",
        "0.1667"
      ],
      "placeholder": "Ej: 1/6",
      "whyCorrect": "Extrayendo el factor $\\frac{1}{3}$ y aplicando el límite notable $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$, resulta $\\frac{1}{3} \\cdot \\frac{1}{2} = \\frac{1}{6}$.",
      "reviewTip": "Separa la constante $\\frac{1}{3}$ y aplica la propiedad fundamental $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$.",
      "hints": [
        "Separa el coeficiente constante del denominador: $\\frac{1}{3} \\cdot \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2}$.",
        "Recuerda que $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$.",
        "Multiplica $\\frac{1}{3} \\cdot \\frac{1}{2}$."
      ],
      "solutionSteps": [
        "$\\frac{1}{3} \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{3} \\cdot \\frac{1}{2} = \\frac{1}{6}$."
      ],
      "methodId": "cambio-variable-trig",
      "hintsByMethod": {
        "cambio-variable-trig": [
          "Separa el coeficiente constante del denominador: $\\frac{1}{3} \\cdot \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2}$.",
          "Recuerda que $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$.",
          "Multiplica $\\frac{1}{3} \\cdot \\frac{1}{2}$."
        ],
        "completar-argumento-seno": [
          "Usando el enfoque **Ajustar coeficientes o dividir entre $x$ para usar $\\frac{\\operatorname{sen}(u)}{u} \\to 1$**: Reescribe $\\tan(ax) = \\frac{\\operatorname{sen}(ax)}{\\cos(ax)}$.",
          "Recuerda que $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$.",
          "Multiplica $\\frac{1}{3} \\cdot \\frac{1}{2}$."
        ]
      }
    },
    {
      "id": "lim-4-ex3",
      "level": "avanzado",
      "statement": "Determina el valor de la constante $c$ para que la función $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{si } x \\neq 3 \\\\ c & \\text{si } x = 3 \\end{cases}$ sea **continua** en $x = 3$.",
      "answer": "6",
      "alternatives": [
        "6",
        "c=6"
      ],
      "placeholder": "Valor de c...",
      "whyCorrect": "Para que sea continua en $x = 3$, debe cumplirse $c = f(3) = \\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$.",
      "reviewTip": "Calcula primero $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$ factorizando el numerador, e iguala $c$ a ese límite.",
      "hints": [
        "La continuidad en $x = 3$ exige que $f(3) = \\lim_{x \\to 3} f(x)$, es decir, $c = \\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
        "Factoriza $x^2 - 9 = (x - 3)(x + 3)$ y cancela $(x - 3)$.",
        "Evalúa $x + 3$ en $x = 3$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$.",
        "Por condición de continuidad: $c = f(3) = 6$."
      ],
      "methodId": "completar-argumento-seno",
      "hintsByMethod": {
        "completar-argumento-seno": [
          "La continuidad en $x = 3$ exige que $f(3) = \\lim_{x \\to 3} f(x)$, es decir, $c = \\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
          "Factoriza $x^2 - 9 = (x - 3)(x + 3)$ y cancela $(x - 3)$.",
          "Evalúa $x + 3$ en $x = 3$."
        ],
        "conjugado-angulo-medio": [
          "Usando el enfoque **Dos rutas rápidas para $(1 - \\cos(kx))/x^2$: Conjugado $(1+\\cos)$ vs. $1-\\cos(2\\theta)=2\\operatorname{sen}^2\\theta$**: Ruta A (Conjugado): multiplica arriba y abajo por $1 + \\cos(kx)$ para obtener $\\operatorname{sen}^2(kx)$ arriba.",
          "Factoriza $x^2 - 9 = (x - 3)(x + 3)$ y cancela $(x - 3)$.",
          "Evalúa $x + 3$ en $x = 3$."
        ]
      }
    },
    {
      "id": "lim-4-ex4",
      "level": "intermedio",
      "statement": "Una perturbación ondulatoria cerca de $x = 0$ responde a $A(x) = \\frac{\\sin(6x)}{2x}$. Calcula el valor de estabilidad $\\lim_{x \\to 0} A(x)$ usando $\\lim_{u \\to 0}\\frac{\\sin u}{u} = 1$.",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Valor límite...",
      "whyCorrect": "Reescribiendo $\\frac{\\sin(6x)}{2x} = 3 \\cdot \\frac{\\sin(6x)}{6x}$, al aplicar $\\lim_{x \\to 0}\\frac{\\sin(6x)}{6x} = 1$ obtenemos $3 \\cdot 1 = 3$.",
      "reviewTip": "Ajusta el denominador multiplicando arriba y abajo para igualar el argumento $6x$ del seno.",
      "hints": [
        "Multiplica numerador y denominador por $3$ para transformar $2x$ en $6x$.",
        "Saca la constante $3$ fuera del límite: $3 \\lim_{x \\to 0}\\frac{\\sin(6x)}{6x}$.",
        "Usa que $\\lim_{u \\to 0}\\frac{\\sin u}{u} = 1$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 0} \\frac{\\sin(6x)}{2x} = 3 \\cdot \\lim_{x \\to 0}\\frac{\\sin(6x)}{6x} = 3(1) = 3$."
      ],
      "methodId": "completar-argumento-seno",
      "hintsByMethod": {
        "completar-argumento-seno": [
          "Multiplica numerador y denominador por $3$ para transformar $2x$ en $6x$.",
          "Saca la constante $3$ fuera del límite: $3 \\lim_{x \\to 0}\\frac{\\sin(6x)}{6x}$.",
          "Usa que $\\lim_{u \\to 0}\\frac{\\sin u}{u} = 1$."
        ],
        "conjugado-angulo-medio": [
          "Usando el enfoque **Dos rutas rápidas para $(1 - \\cos(kx))/x^2$: Conjugado $(1+\\cos)$ vs. $1-\\cos(2\\theta)=2\\operatorname{sen}^2\\theta$**: Ruta A (Conjugado): multiplica arriba y abajo por $1 + \\cos(kx)$ para obtener $\\operatorname{sen}^2(kx)$ arriba.",
          "Saca la constante $3$ fuera del límite: $3 \\lim_{x \\to 0}\\frac{\\sin(6x)}{6x}$.",
          "Usa que $\\lim_{u \\to 0}\\frac{\\sin u}{u} = 1$."
        ],
        "cambio-variable-trig": [
          "Enfoque alternativo (**Cambio de variable a x → 0**): Define $u = x - a \\implies x = a + u$, con $u \\to 0$.",
          "Saca la constante $3$ fuera del límite: $3 \\lim_{x \\to 0}\\frac{\\sin(6x)}{6x}$.",
          "Usa que $\\lim_{u \\to 0}\\frac{\\sin u}{u} = 1$."
        ]
      }
    },
    {
      "id": "lim-4-ex5",
      "level": "avanzado",
      "statement": "Un sensor calibrado por tramos sigue $f(x) = kx + 1$ si $x \\le 2$, y $f(x) = x^2 + 5$ si $x > 2$. ¿Qué valor debe tomar $k$ para que la respuesta sea continua en $x = 2$?",
      "answer": "4",
      "alternatives": [
        "4"
      ],
      "placeholder": "Valor de k...",
      "whyCorrect": "Para continuidad en $x = 2$ se requiere igualar los límites laterales: $2k + 1 = 2^2 + 5 = 9 \\Rightarrow 2k = 8 \\Rightarrow k = 4$.",
      "reviewTip": "Una función a tramos es continua en el punto de unión si ambos límites laterales y el valor en el punto coinciden.",
      "hints": [
        "Calcula el límite por la izquierda en $x = 2$: $k(2) + 1 = 2k + 1$.",
        "Calcula el límite por la derecha en $x = 2$: $2^2 + 5 = 9$.",
        "Iguala $2k + 1 = 9$ y despeja $k$."
      ],
      "solutionSteps": [
        "Continuidad en $x = 2$: $\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x)$.",
        "$2k + 1 = 2^2 + 5 \\Rightarrow 2k + 1 = 9 \\Rightarrow 2k = 8 \\Rightarrow k = 4$."
      ],
      "methodId": "cambio-variable-trig",
      "hintsByMethod": {
        "cambio-variable-trig": [
          "Calcula el límite por la izquierda en $x = 2$: $k(2) + 1 = 2k + 1$.",
          "Calcula el límite por la derecha en $x = 2$: $2^2 + 5 = 9$.",
          "Iguala $2k + 1 = 9$ y despeja $k$."
        ],
        "completar-argumento-seno": [
          "Usando el enfoque **Ajustar coeficientes o dividir entre $x$ para usar $\\frac{\\operatorname{sen}(u)}{u} \\to 1$**: Reescribe $\\tan(ax) = \\frac{\\operatorname{sen}(ax)}{\\cos(ax)}$.",
          "Calcula el límite por la derecha en $x = 2$: $2^2 + 5 = 9$.",
          "Iguala $2k + 1 = 9$ y despeja $k$."
        ],
        "sandwich-acotamiento": [
          "Enfoque alternativo (**Sándwich (Acotamiento) y L'Hôpital**): Para acotamiento: parte de $-|g(x)| \\le g(x)\\operatorname{sen}(\\dots) \\le |g(x)|$ y toma límites en ambos extremos.",
          "Calcula el límite por la derecha en $x = 2$: $2^2 + 5 = 9$.",
          "Iguala $2k + 1 = 9$ y despeja $k$."
        ]
      }
    },
    {
      "id": "lim-4-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to 0} \\frac{\\operatorname{sen}(5x)}{x}$$",
      "answer": "5",
      "alternatives": [
        "5",
        "5.0"
      ],
      "placeholder": "Ej: 5",
      "whyCorrect": "Al completar el argumento $5x$ en el denominador se obtiene $5 \\cdot \\lim_{x \\to 0} \\frac{\\operatorname{sen}(5x)}{5x} = 5 \\cdot 1 = 5$.",
      "reviewTip": "Multiplica y divide por $5$ para formar el bloque fundamental $\\frac{\\operatorname{sen}(5x)}{5x} \\to 1$.",
      "hints": [
        "Verifica primero que al sustituir $x = 0$ obtienes la forma indeterminada $\\frac{0}{0}$.",
        "Multiplica numerador y denominador por $5$ para igualar el argumento $5x$ dentro del seno.",
        "Aplica $\\lim_{u \\to 0} \\frac{\\operatorname{sen}(u)}{u} = 1$ con $u = 5x$."
      ],
      "solutionSteps": [
        "Evaluación inicial: $\\frac{\\operatorname{sen}(0)}{0} = \\frac{0}{0}$, forma indeterminada.",
        "Completamos el argumento multiplicando y dividiendo por $5$: $\\lim_{x \\to 0} 5 \\cdot \\frac{\\operatorname{sen}(5x)}{5x}$.",
        "Aplicando $\\lim_{u \\to 0} \\frac{\\operatorname{sen}(u)}{u} = 1$: $5 \\cdot 1 = 5$."
      ],
      "methodId": "completar-argumento-seno",
      "hintsByMethod": {
        "completar-argumento-seno": [
          "Verifica primero que al sustituir $x = 0$ obtienes la forma indeterminada $\\frac{0}{0}$.",
          "Multiplica numerador y denominador por $5$ para igualar el argumento $5x$ dentro del seno.",
          "Aplica $\\lim_{u \\to 0} \\frac{\\operatorname{sen}(u)}{u} = 1$ con $u = 5x$."
        ],
        "sandwich-acotamiento": [
          "Confirma que el cociente es de la forma $\\frac{0}{0}$ cuando $x \\to 0$.",
          "Para verificar por L'Hôpital, deriva arriba y abajo en radianes: $\\frac{5\\cos(5x)}{1}$.",
          "Evalúa en $x = 0$: $5\\cos(0) = 5$."
        ]
      }
    },
    {
      "id": "lim-4-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Evalúa $$\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$$",
      "answer": "8",
      "alternatives": [
        "8",
        "8.0"
      ],
      "placeholder": "Ej: 8",
      "whyCorrect": "Usando $1 - \\cos(4x) = 2\\operatorname{sen}^2(2x)$ resulta $\\lim_{x \\to 0} 8\\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2 = 8 \\cdot 1^2 = 8$.",
      "reviewTip": "Con la identidad de ángulo medio $1 - \\cos(4x) = 2\\operatorname{sen}^2(2x)$, recuerda que al completar $(2x)^2 = 4x^2$ aparece un factor $4$ adicional.",
      "hints": [
        "Reescribe el numerador usando la identidad $1 - \\cos(4x) = 2\\operatorname{sen}^2(2x)$.",
        "Forma el cociente fundamental al cuadrado: $2 \\cdot 4 \\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2$.",
        "Usa $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(2x)}{2x} = 1$ para evaluar $8 \\cdot 1^2$."
      ],
      "solutionSteps": [
        "Aplicamos la identidad de ángulo medio $1 - \\cos(4x) = 2\\operatorname{sen}^2(2x)$: $\\lim_{x \\to 0} \\frac{2\\operatorname{sen}^2(2x)}{x^2}$.",
        "Multiplicamos y dividimos por $4$ para obtener $(2x)^2$ en el denominador: $\\lim_{x \\to 0} 8\\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2$.",
        "Evaluamos usando $\\lim_{u \\to 0} \\frac{\\operatorname{sen}(u)}{u} = 1$: $8 \\cdot 1^2 = 8$."
      ],
      "methodId": "conjugado-angulo-medio",
      "hintsByMethod": {
        "conjugado-angulo-medio": [
          "Reescribe el numerador usando la identidad $1 - \\cos(4x) = 2\\operatorname{sen}^2(2x)$.",
          "Forma el cociente fundamental al cuadrado: $2 \\cdot 4 \\left(\\frac{\\operatorname{sen}(2x)}{2x}\\right)^2$.",
          "Usa $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(2x)}{2x} = 1$ para evaluar $8 \\cdot 1^2$."
        ],
        "completar-argumento-seno": [
          "Multiplica numerador y denominador por el conjugado $1 + \\cos(4x)$ para obtener $\\frac{\\operatorname{sen}^2(4x)}{x^2(1 + \\cos(4x))}$.",
          "Completa $(4x)^2 = 16x^2$: $16\\left(\\frac{\\operatorname{sen}(4x)}{4x}\\right)^2 \\cdot \\frac{1}{1 + \\cos(4x)}$.",
          "Al hacer $x \\to 0$ queda $16 \\cdot 1^2 \\cdot \\frac{1}{1 + 1} = 8$."
        ]
      }
    },
    {
      "id": "lim-4-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to 0} \\frac{\\tan(8x)}{\\operatorname{sen}(2x)}$$",
      "answer": "4",
      "alternatives": [
        "4",
        "4.0"
      ],
      "placeholder": "Ej: 4",
      "whyCorrect": "Al expresar $\\tan(8x) = \\frac{\\operatorname{sen}(8x)}{\\cos(8x)}$ y dividir entre $x$, queda $\\frac{8}{2} \\cdot \\frac{1}{\\cos(0)} = 4$.",
      "reviewTip": "Reescribe $\\tan(8x) = \\frac{\\operatorname{sen}(8x)}{\\cos(8x)}$ y empareja cada seno con su argumento $8x$ y $2x$.",
      "hints": [
        "Sustituye $\\tan(8x) = \\frac{\\operatorname{sen}(8x)}{\\cos(8x)}$ en el numerador.",
        "Divide numerador y denominador entre $x$ y completa $8x$ arriba y $2x$ abajo.",
        "Evalúa los bloques $\\frac{\\operatorname{sen}(u)}{u} \\to 1$ junto con $\\cos(0) = 1$."
      ],
      "solutionSteps": [
        "Reescribimos la tangente: $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(8x)}{\\operatorname{sen}(2x)} \\cdot \\frac{1}{\\cos(8x)}$.",
        "Dividimos arriba y abajo entre $x$ y ajustamos coeficientes: $\\lim_{x \\to 0} \\frac{8 \\cdot \\frac{\\operatorname{sen}(8x)}{8x}}{2 \\cdot \\frac{\\operatorname{sen}(2x)}{2x}} \\cdot \\frac{1}{\\cos(8x)}$.",
        "Evaluamos cada factor cuando $x \\to 0$: $\\frac{8 \\cdot 1}{2 \\cdot 1} \\cdot \\frac{1}{1} = 4$."
      ],
      "methodId": "completar-argumento-seno",
      "hintsByMethod": {
        "completar-argumento-seno": [
          "Sustituye $\\tan(8x) = \\frac{\\operatorname{sen}(8x)}{\\cos(8x)}$ en el numerador.",
          "Divide numerador y denominador entre $x$ y completa $8x$ arriba y $2x$ abajo.",
          "Evalúa los bloques $\\frac{\\operatorname{sen}(u)}{u} \\to 1$ junto con $\\cos(0) = 1$."
        ],
        "sandwich-acotamiento": [
          "Comprueba la forma $\\frac{0}{0}$ en $x = 0$.",
          "Para verificar con derivadas (L'Hôpital): $\\frac{8\\sec^2(8x)}{2\\cos(2x)}$.",
          "Sustituye $x = 0$: $\\frac{8(1)}{2(1)} = 4$."
        ]
      }
    },
    {
      "id": "lim-4-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "conjugado-angulo-medio",
      "statement": "Calcula $$\\lim_{x \\to 0} \\frac{1 - \\cos(6x)}{x\\operatorname{sen}(3x)}$$",
      "placeholder": "Ej: 6",
      "answer": "6",
      "alternatives": [
        "6",
        "6.0"
      ],
      "hints": [
        "Al sustituir $x = 0$ resulta la forma indeterminada $\\frac{0}{0}$; recuerda la identidad del ángulo medio $1 - \\cos(2\\theta) = 2\\operatorname{sen}^2(\\theta)$.",
        "Aplica la identidad con $\\theta = 3x$: $1 - \\cos(6x) = 2\\operatorname{sen}^2(3x)$ y cancela un factor $\\operatorname{sen}(3x)$ para $x$ cerca de $0$ ($x \\neq 0$).",
        "Te queda $\\lim_{x \\to 0} \\frac{2\\operatorname{sen}(3x)}{x}$; completa el argumento multiplicando y dividiendo entre $3$."
      ],
      "hintsByMethod": {
        "conjugado-angulo-medio": [
          "Sustituye $1 - \\cos(6x) = 2\\operatorname{sen}^2(3x)$ en el numerador.",
          "Simplifica $\\operatorname{sen}(3x)$ en numerador y denominador (válido en un entorno perforado de $0$ donde $\\operatorname{sen}(3x) \\neq 0$).",
          "Evalúa $2 \\cdot 3 \\lim_{x \\to 0} \\frac{\\operatorname{sen}(3x)}{3x} = 6 \\cdot 1 = 6$."
        ],
        "completar-argumento-seno": [
          "Divide numerador y denominador entre $x^2$ para aislar dos límites fundamentales conocidos.",
          "Reescribe como $\\dfrac{\\frac{1 - \\cos(6x)}{(6x)^2} \\cdot 36}{\\frac{\\operatorname{sen}(3x)}{3x} \\cdot 3}$.",
          "Usa $\\lim_{u \\to 0} \\frac{1 - \\cos u}{u^2} = \\frac{1}{2}$ y $\\lim_{v \\to 0} \\frac{\\operatorname{sen} v}{v} = 1$: $\\frac{(1/2)\\cdot 36}{1 \\cdot 3} = 6$."
        ]
      },
      "solutionSteps": [
        "Verificamos la forma indeterminada $\\frac{1 - \\cos(0)}{0 \\cdot \\operatorname{sen}(0)} = \\frac{0}{0}$ y aplicamos la identidad $1 - \\cos(6x) = 2\\operatorname{sen}^2(3x)$.",
        "En un entorno perforado $0 < |x| < \\frac{\\pi}{3}$ se cumple $\\operatorname{sen}(3x) \\neq 0$, luego $\\dfrac{1 - \\cos(6x)}{x\\operatorname{sen}(3x)} = \\dfrac{2\\operatorname{sen}^2(3x)}{x\\operatorname{sen}(3x)} = 6 \\cdot \\dfrac{\\operatorname{sen}(3x)}{3x}$.",
        "Sea $u = 3x$; $x \\to 0 \\iff u \\to 0$, y $\\because \\lim_{u \\to 0} \\frac{\\operatorname{sen}(u)}{u} = 1 \\implies \\lim_{x \\to 0} 6\\cdot\\frac{\\operatorname{sen}(3x)}{3x} = 6(1) = 6$. $\\therefore$ El límite es $6$. $\\blacksquare$"
      ],
      "whyCorrect": "Al aplicar $1 - \\cos(6x) = 2\\operatorname{sen}^2(3x)$ y simplificar $\\operatorname{sen}(3x)$, queda $\\lim_{x \\to 0} 6\\frac{\\operatorname{sen}(3x)}{3x} = 6$.",
      "reviewTip": "La identidad $1 - \\cos(2\\theta) = 2\\operatorname{sen}^2(\\theta)$ transforma inmediatamente diferencias con coseno en potencias de seno."
    },
    {
      "id": "lim-4-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "checklist-continuidad",
      "statement": "Determina el valor de la constante $a \\in \\mathbb{R}$ para que la función definida a trozos sea continua en $x = 0$: $$f(x) = \\begin{cases} \\dfrac{\\operatorname{sen}(ax) + 2x}{x}, & x < 0 \\\\ 7, & x = 0 \\\\ \\dfrac{e^{7x} - 1}{x}, & x > 0 \\end{cases}$$",
      "placeholder": "Ej: 5",
      "answer": "5",
      "alternatives": [
        "5",
        "5.0"
      ],
      "hints": [
        "Para que $f$ sea continua en $x = 0$ deben cumplirse las tres condiciones: $f(0)$ existe, existen los límites laterales y ambos coinciden con $f(0) = 7$.",
        "Calcula el límite lateral izquierdo separando la fracción: $\\lim_{x \\to 0^-} \\left(\\dfrac{\\operatorname{sen}(ax)}{x} + 2\\right) = a + 2$.",
        "Verifica que el límite lateral derecho vale $\\lim_{x \\to 0^+} \\frac{e^{7x} - 1}{x} = 7$ e iguala $a + 2 = 7$."
      ],
      "hintsByMethod": {
        "checklist-continuidad": [
          "Comprueba el valor puntual: $f(0) = 7$.",
          "Evalúa el límite derecho con $u = 7x$: $\\lim_{x \\to 0^+} 7\\cdot\\frac{e^{7x} - 1}{7x} = 7 \\cdot 1 = 7$.",
          "Exige $\\lim_{x \\to 0^-} f(x) = a + 2 = 7$ para que el límite bilateral exista e iguale a $f(0)$."
        ],
        "completar-argumento-seno": [
          "Para $x < 0$, separa $\\frac{\\operatorname{sen}(ax) + 2x}{x} = \\frac{\\operatorname{sen}(ax)}{x} + 2$.",
          "Multiplica y divide el primer término por $a$ (si $a = 0$ el cociente ya es $0$): $\\lim_{x \\to 0^-} a\\frac{\\operatorname{sen}(ax)}{ax} = a$.",
          "Suma $2$ e iguala a $7$: $a + 2 = 7 \\implies a = 5$."
        ]
      },
      "solutionSteps": [
        "Por definición de continuidad en $x = 0$, requerimos $\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^+} f(x) = f(0) = 7$.",
        "Calculamos el límite derecho usando $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$ con $u = 7x$: $\\lim_{x \\to 0^+} \\dfrac{e^{7x} - 1}{x} = 7\\lim_{u \\to 0^+} \\dfrac{e^u - 1}{u} = 7$.",
        "Calculamos el límite izquierdo: $\\lim_{x \\to 0^-} \\dfrac{\\operatorname{sen}(ax) + 2x}{x} = \\lim_{x \\to 0^-} \\left(\\dfrac{\\operatorname{sen}(ax)}{x} + 2\\right) = a + 2$.",
        "Igualamos ambos límites con $f(0)$: $a + 2 = 7 \\iff a = 5$. $\\therefore$ La función es continua en $x = 0$ únicamente cuando $a = 5$. $\\blacksquare$"
      ],
      "whyCorrect": "El límite lateral derecho coincide con $f(0) = 7$, mientras que el límite izquierdo vale $a + 2$; igualando $a + 2 = 7$ resulta $a = 5$.",
      "reviewTip": "En continuidad a trozos siempre verifica por separado el límite izquierdo, el límite derecho y el valor puntual $f(x_0)$."
    }
  ],
  "quiz": [
    {
      "question": "¿Qué tipo de discontinuidad presenta la función $f(x) = \\frac{x^2 - 1}{x - 1}$ en el punto $x = 1$?",
      "options": [
        "Discontinuidad evitable (removible)",
        "Discontinuidad infinita (asíntota vertical)",
        "Discontinuidad de salto finito",
        "No presenta discontinuidad, es continua en x = 1"
      ],
      "correctIndex": 0,
      "explanation": "Aunque $f(1)$ no existe, el límite $\\lim_{x \\to 1} \\frac{x^2-1}{x-1} = \\lim_{x \\to 1}(x+1) = 2$ existe y es finito, por lo que la discontinuidad es evitable.",
      "methodId": "checklist-continuidad"
    },
    {
      "question": "¿Cuál es el valor del límite $\\lim_{x \\to 0} \\frac{\\tan(5x)}{x}$?",
      "options": [
        "$5$",
        "$1$",
        "$0$",
        "$\\frac{1}{5}$"
      ],
      "correctIndex": 0,
      "explanation": "Escribiendo $\\frac{\\tan(5x)}{x} = 5 \\cdot \\frac{\\operatorname{sen}(5x)}{5x} \\cdot \\frac{1}{\\cos(5x)}$, cuando $x \\to 0$ tiende a $5 \\cdot 1 \\cdot 1 = 5$.",
      "methodId": "completar-argumento-seno"
    },
    {
      "methodId": "conjugado-angulo-medio",
      "question": "¿Cuál es el valor del límite trigonométrico $\\lim_{x\\to 0} \\frac{1 - \\cos(2x)}{x^2}$?",
      "options": [
        "$\\frac{1}{2}$",
        "$1$",
        "$2$",
        "$0$"
      ],
      "correctIndex": 2,
      "explanation": "Usando $1 - \\cos(2x) = 2\\sin^2(x)$: $\\lim_{x\\to 0} 2\\left(\\frac{\\sin x}{x}\\right)^2 = 2(1)^2 = 2$."
    },
    {
      "methodId": "teorema-emparedado-clasico",
      "question": "Por el Teorema del Emparedado, ¿cuánto vale $\\lim_{x\\to 0} x^2 \\sin\\left(\\frac{1}{x}\\right)$?",
      "options": [
        "$\\infty$",
        "$1$",
        "No existe porque oscila",
        "$0$"
      ],
      "correctIndex": 3,
      "explanation": "Como $-x^2 \\le x^2\\sin(1/x) \\le x^2$ y ambas cotas tienden a $0$, el límite central es $0$."
    }
  ]
});
})(window.MatInteractiva);
