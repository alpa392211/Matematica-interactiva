/* ==========================================================================
   MATETIC - Tema Autónomo: Límites — Concepto de Límite, Interpretación Gráfica, Laterales y Leyes
   Archivo: js/data/topics/lim-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('limites', {
  "id": "lim-1",
  "title": "Concepto de Límite, Interpretación Gráfica, Laterales y Leyes",
  "summary": "Idea intuitiva y definición formal ε-δ, interpretación gráfica, límites laterales, sustitución directa y teoremas de los límites.",
  "graphPreset": "(x^2 - 4)/(x - 2)",
  "interactiveGraph": {
    "mode": "limits",
    "title": "Explorador de Aproximación Lateral x → a⁻ y x → a⁺",
    "description": "Modifica el valor objetivo $a$ y disminuye la distancia $\\delta$ hacia $0$ para observar cómo los puntos laterales izquierdo (verde) y derecho (morado) convergen hacia el límite $L$.",
    "fnExpr": "(x^2 - 4)/(x - 2)",
    "initialX0": 2,
    "holeAt": 2,
    "presets": [
      {
        "label": "Hueco evitable $\\frac{x^2-4}{x-2}$ ($a=2$)",
        "expr": "(x^2 - 4)/(x - 2)",
        "x0": 2,
        "holeAt": 2
      },
      {
        "label": "Polinomio continuo $x^2 - 2x + 1$",
        "expr": "x^2 - 2*x + 1",
        "x0": 2,
        "holeAt": null
      },
      {
        "label": "Salto lateral $|x|/x$ ($a=0$)",
        "expr": "abs(x)/x",
        "x0": 0,
        "holeAt": 0
      }
    ]
  },
  "demoAnimations": [
    "lim-aprox-tabla",
    "lim-epsilon-banda"
  ],
  "theory": {
    "intro": [
      "El concepto de **Límite** es el fundamento que distingue al Cálculo de las matemáticas elementales. Mientras el Álgebra evalúa qué ocurre exactamente **en** un punto $x = a$, el límite responde una pregunta más profunda y dinámica: **¿a qué valor $L$ se aproxima la altura $f(x)$ cuando la variable $x$ se acerca indefinidamente a $a$, sin llegar necesariamente a tocar $a$?**",
      "Esta distinción es crucial porque muchas razones de cambio instantáneas (como la velocidad en un instante exacto o la pendiente de una recta tangente) producen la expresión $\\frac{0}{0}$ si sustituimos directamente, pero tienen un límite perfectamente definido cuando nos aproximamos al punto."
    ],
    "prerequisites": [
      "Evaluación de funciones polinómicas y racionales en valores reales.",
      "Lectura de coordenadas $(x, y)$ en el plano cartesiano e intervalos abiertos $(a - \\delta, a + \\delta)$."
    ],
    "detailedExplanation": [
      "**1. Concepto Intuitivo, Definición Formal ($\\varepsilon$-$\\delta$) y Unicidad:** Decimos que $\\lim_{x \\to a} f(x) = L$ cuando para toda tolerancia $\\varepsilon > 0$ elegida en el eje vertical, existe una distancia $\\delta = \\delta(\\varepsilon) > 0$ (dependiente de $\\varepsilon$) en el eje horizontal tal que todo punto $x$ en el dominio de $f$ dentro del entorno perforado $0 < |x - a| < \\delta$ cumple $|f(x) - L| < \\varepsilon$. Formalmente con cuantificadores: $\\forall \\varepsilon > 0,\\; \\exists \\delta = \\delta(\\varepsilon) > 0 \\;\\text{tal que}\\; \\forall x \\in \\operatorname{Dom}(f),\\; (0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon)$. La condición $0 < |x - a|$ excluye expresamente a $x = a$. Además, por el **Teorema de Unicidad del Límite**, si $\\lim_{x \\to a} f(x) = L_1$ y $\\lim_{x \\to a} f(x) = L_2$, necesariamente $L_1 = L_2$: un límite, cuando existe, es único.",
      "**2. Límites Laterales y Criterio de Existencia:** Podemos acercarnos a $a$ por dos caminos sobre el eje $X$: **por la izquierda** ($x \\to a^-$, tomando valores menores que $a$) o **por la derecha** ($x \\to a^+$, tomando valores mayores que $a$). El **Teorema de Existencia del Límite Bilateral** establece que $\\lim_{x \\to a} f(x) = L$ existe si y solo si ambos límites laterales existen y coinciden en el mismo número real $L$. Si $\\lim_{x \\to a^-} f(x) \\neq \\lim_{x \\to a^+} f(x)$, la gráfica presenta un salto y el límite bilateral **no existe**.",
      "**3. Propiedades, Leyes de los Límites y Sustitución Directa:** Si $\\lim_{x \\to a} f(x) = L$ y $\\lim_{x \\to a} g(x) = M$ existen y son finitos, el límite respeta las operaciones aritméticas: el límite de una suma es la suma de los límites, el límite de un producto es el producto de los límites y el límite de un cociente es el cociente de los límites (siempre que el límite del denominador cumpla $M \\neq 0$). Como consecuencia, para todo polinomio o función racional dentro de su dominio, el límite se calcula por **sustitución directa**: $\\lim_{x \\to a} f(x) = f(a)$."
    ],
    "concepts": [
      {
        "title": "1. Independencia del Valor en x = a",
        "body": "El valor de $\\lim_{x \\to a} f(x)$ depende únicamente del comportamiento de $f(x)$ en la vecindad perforada de $a$ ($0 < |x - a| < \\delta$). El límite puede existir aunque $f(a)$ no esté definida.",
        "graphLabel": "Ver hueco en graficador",
        "graphPayload": {
          "kind": "limit",
          "expr": "(x^2 - 4)/(x - 2)",
          "tangentX": 2
        },
        "simple": "Aunque el punto $x = a$ tenga un agujero vacío o esté pintado más arriba, el límite solo mira hacia dónde apuntan los puntos vecinos."
      },
      {
        "title": "2. Unicidad y Límites Laterales",
        "body": "El límite en un punto, si existe, es **único** ($L_1 = L_2$). Además, $\\lim_{x \\to a} f(x) = L \\Longleftrightarrow \\lim_{x \\to a^-} f(x) = L \\;\\text{ y }\\; \\lim_{x \\to a^+} f(x) = L$.",
        "simple": "Dos personas caminando sobre la gráfica desde la izquierda y desde la derecha deben encontrarse en la misma altura exacta para que exista el límite."
      },
      {
        "title": "3. Propiedad de Sustitución Directa",
        "body": "Si $f(x)$ es una función polinómica, racional, radical o trigonométrica y $a$ pertenece a su dominio (no anula denominadores), entonces $\\lim_{x \\to a} f(x) = f(a)$.",
        "simple": "Sustitución directa es el camino exprés válido en polinomios y funciones continuas siempre que el denominador no dé cero."
      },
      {
        "title": "4. Leyes Algebraicas de los Límites",
        "body": "Linealidad: $\\lim [cf(x) \\pm g(x)] = cL \\pm M$. Producto: $\\lim [f(x)g(x)] = L \\cdot M$. Potencia: $\\lim [f(x)]^n = L^n$.",
        "simple": "Límite de una suma es la suma de límites, y lo mismo vale para resta, multiplicación y división (si abajo no da cero)."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Unicidad",
        "title": "Unicidad del Límite de una Función",
        "hypothesis": "Supóngase que $f$ está definida en un entorno perforado de $a$ y que existen simultáneamente $\\lim_{x \\to a} f(x) = L_1$ y $\\lim_{x \\to a} f(x) = L_2$.",
        "statement": "Necesariamente $L_1 = L_2$; es decir, una función no puede converger a dos límites distintos en el mismo punto $a$.",
        "proofSteps": [
          "Procedemos por reducción al absurdo suponiendo $L_1 \\neq L_2$. Entonces $\\varepsilon = \\frac{|L_1 - L_2|}{2} > 0$.",
          "Por definición $\\varepsilon$-$\\delta$ aplicada a $L_1$, existe $\\delta_1 > 0$ tal que $0 < |x - a| < \\delta_1 \\implies |f(x) - L_1| < \\varepsilon$. Análogamente existe $\\delta_2 > 0$ tal que $0 < |x - a| < \\delta_2 \\implies |f(x) - L_2| < \\varepsilon$.",
          "Tomando $\\delta = \\min(\\delta_1, \\delta_2) > 0$ y cualquier $x$ del entorno perforado con $0 < |x - a| < \\delta$, por desigualdad triangular: $|L_1 - L_2| \\le |L_1 - f(x)| + |f(x) - L_2| < \\varepsilon + \\varepsilon = |L_1 - L_2|$.",
          "La contradicción estricta $|L_1 - L_2| < |L_1 - L_2|$ obliga a concluir $L_1 = L_2$. $\\blacksquare$"
        ],
        "simple": "Un mismo movimiento de acercamiento a $a$ no puede apuntar hacia dos alturas distintas a la vez: si el límite existe, su valor es único."
      }
    ],
    "formulas": [
      {
        "label": "Definición Formal ε-δ del Límite (Cauchy-Weierstrass)",
        "expr": "\\lim_{x \\to a} f(x) = L \\iff \\forall \\varepsilon > 0,\\; \\exists \\delta = \\delta(\\varepsilon) > 0 : \\forall x \\in \\operatorname{Dom}(f),\\; 0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon",
        "note": "El valor de δ depende de la tolerancia ε elegida (δ = δ(ε)), y 0 < |x - a| garantiza que x ≠ a.",
        "simple": "Criterio $\\varepsilon$-$\\delta$: por muy apretado que quieras el margen de error vertical $\\varepsilon$ alrededor de $L$, siempre existe una cercanía horizontal $\\delta$ alrededor de $a$ que lo garantiza."
      },
      {
        "label": "Condición Necesaria y Suficiente de Existencia (y Unicidad)",
        "expr": "\\lim_{x \\to a} f(x) = L \\quad \\Longleftrightarrow \\quad \\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L",
        "note": "Si los límites laterales dan valores distintos (L₁ ≠ L₂), el límite bilateral NO existe; si existe, L es único.",
        "graphLabel": "Ver ejemplo en graficador",
        "graphPayload": {
          "kind": "limit",
          "expr": "abs(x)/x",
          "tangentX": 0
        },
        "simple": "Doble condición de existencia: el límite existe si y solo si existen los dos laterales y son iguales ($L^- = L^+$)."
      },
      {
        "label": "Leyes Fundamentales de los Límites (con L y M finitos)",
        "expr": "\\lim_{x \\to a} [f(x) \\pm g(x)] = L \\pm M \\quad ; \\quad \\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{L}{M} \\quad (\\text{si } M \\neq 0)",
        "note": "Restricción: La ley del cociente solo es aplicable si el límite del denominador M es distinto de cero.",
        "simple": "Si conoces los límites individuales $L$ y $M$, puedes sumar, restar, multiplicar o dividir sus resultados directamente (con $M \\neq 0$)."
      }
    ],
    "simpleIntro": "Un límite responde una sola pregunta: \"A medida que me acerco muchísimo a $x = a$ (sin importar qué pase exactamente encima de $a$), ¿a qué altura se acercan los valores de $f(x)$?\". Es la base sobre la que viven derivadas e integrales.",
    "simplePrereqs": "Solo necesitas saber evaluar una función en un número, leer gráficas $(x, y)$ y entender que podemos acercarnos a un punto tanto desde la izquierda ($< a$) como desde la derecha ($> a$).",
    "detailedSimple": [
      "Decir que el límite vale $L$ significa que si te mantienes en una ventanita estrecha alrededor de $a$ (pero sin pararte en $a$), la altura $f(x)$ no se sale de la banda deseada alrededor de $L$.",
      "Para que el límite normal exista, los caminos por la izquierda y por la derecha deben apuntar exactamente al mismo punto; si cada lado llega a un piso distinto, el límite global no existe.",
      "Si al meter $x = a$ directo no ocurre ninguna división entre cero ni operación prohibida, las leyes de límites te dejan sustituir directo y terminar en segundos."
    ]
  },
  "methods": [
    {
      "id": "sustitucion-directa",
      "badge": "Forma 1 · Sustitución y Leyes",
      "title": "Sustitución directa inmediata + verificación de denominador",
      "when": "SIEMPRE es el primer intento frente a cualquier límite nuevo.",
      "idea": "Evalúa $f(a)$ directo: si obtienes un número real válido (y no hay salto a trozos ni valor absoluto cambiando de signo), ¡ese número es tu límite!",
      "simple": "Primero intenta meter el número directo; si no explota ninguna división entre cero ni hay función por partes justo ahí, ya acabaste.",
      "steps": [
        "Reemplaza mentalmente $x = a$ en la expresión.",
        "Si no divides entre $0$, ni sacas raíz par negativa ni logaritmo $\\le 0$, la función es continua allí.",
        "Simplifica aritméticamente usando linealidad, producto y cociente de límites."
      ],
      "miniExample": "$\\lim_{x\\to 2}\\frac{3x^2-4x+5}{x+1} = \\frac{12-8+5}{3} = \\frac{9}{3} = 3$.",
      "moreExamples": [
        {
          "title": "Sustitución directa en función racional sin indeterminación",
          "problem": "Calcula $\\lim_{x \\to 2} \\frac{3x^2 - 5}{x + 4}$.",
          "steps": [
            "Verifica el denominador en $x = 2$: $2 + 4 = 6 \\neq 0$.",
            "Evalúa directamente: $\\frac{3(4) - 5}{6} = \\frac{7}{6}$."
          ],
          "result": "$\\frac{7}{6}$"
        },
        {
          "title": "Leyes algebraicas con límites conocidos",
          "problem": "Si $\\lim_{x \\to 3} f(x) = 4$ y $\\lim_{x \\to 3} g(x) = -2$, halla $\\lim_{x \\to 3} \\sqrt{f(x)^2 - 5g(x) - 1}$.",
          "steps": [
            "Aplica suma, potencia y raíz porque el radicando resulta positivo.",
            "Sustituye: $\\sqrt{4^2 - 5(-2) - 1} = \\sqrt{16 + 10 - 1} = \\sqrt{25}$."
          ],
          "result": "$5$"
        }
      ],
      "tags": [
        "limites",
        "sustitucion"
      ],
      "solverMethodId": "calculus-full"
    },
    {
      "id": "limites-laterales",
      "badge": "Forma 2 · Límites Laterales",
      "title": "Evaluar por la izquierda ($x \\to a^-$) y por la derecha ($x \\to a^+$)",
      "when": "Obligatorio en funciones definidas a trozos, valores absolutos $|x-a|$, raíces cuadradas en bordes y saltos $k/0$.",
      "idea": "Calcula por separado usando la fórmula que rige cuando $x < a$ y la que rige cuando $x > a$; luego compara los dos resultados.",
      "simple": "Cuando una función cambia de regla justo en $a$ (como una llave con dos renglones), evalúa ambos renglones en $a$ y mira si empatan.",
      "steps": [
        "Para $x \\to a^-$ toma la rama válida cuando $x < a$ (por ejemplo $a - 0.001$ para signos).",
        "Para $x \\to a^+$ toma la rama válida cuando $x > a$ (por ejemplo $a + 0.001$).",
        "Si ambas dan el mismo valor $L$, el límite existe y vale $L$; si difieren ($L^- \\neq L^+$), el límite NO existe."
      ],
      "miniExample": "Para $|x-3|/(x-3)$ en $x\\to 3$: izquierda da $-1$, derecha da $+1 \\implies$ no existe.",
      "moreExamples": [
        {
          "title": "Función por tramos con coincidencia lateral",
          "problem": "Estudia $\\lim_{x \\to 1} f(x)$ si $f(x) = x^2 + 2$ para $x < 1$ y $f(x) = 4x - 1$ para $x \\ge 1$.",
          "steps": [
            "Por izquierda ($1^-$): $1^2 + 2 = 3$. Por derecha ($1^+$): $4(1) - 1 = 3$.",
            "Como ambos límites laterales son iguales a $3$, el límite bilateral existe."
          ],
          "result": "$3$"
        },
        {
          "title": "Salto finito con valor absoluto",
          "problem": "Analiza $\\lim_{x \\to 4} \\frac{|x - 4|}{x - 4}$.",
          "steps": [
            "Para $x \\to 4^-$, $|x - 4| = -(x - 4)$, luego el límite izquierdo es $-1$.",
            "Para $x \\to 4^+$, $|x - 4| = x - 4$, luego el límite derecho es $+1$. Como $-1 \\neq 1$, no existe."
          ],
          "result": "No existe (salto de $-1$ a $+1$)"
        }
      ],
      "tags": [
        "limites",
        "laterales"
      ]
    },
    {
      "id": "tabla-numerica",
      "badge": "Forma 3 · Tabla numérica de aproximación",
      "title": "Acercamiento tabular con calculadora ($a \\pm 0.1,\\; a \\pm 0.01,\\; a \\pm 0.001$)",
      "when": "Excelente para comprobar respuestas o intuir límites difíciles cuando todavía no dominas el truco algebraico.",
      "idea": "Evalúa $f(x)$ en valores muy pegados a $a$ por ambos lados y observa a qué cifra converge.",
      "simple": "Si te atoras con el álgebra, mete $x = a \\pm 0.001$ en la calculadora para descubrir al instante hacia qué altura viaja la función.",
      "steps": [
        "Evalúa en $a - 0.1, a - 0.01, a - 0.001$.",
        "Evalúa en $a + 0.1, a + 0.01, a + 0.001$.",
        "Verifica si ambas columnas se estabilizan en un mismo número (o se disparan hacia $\\pm\\infty$)."
      ],
      "miniExample": "Para $(x^2-1)/(x-1)$ en $x\\to 1$: en $0.999$ da $1.999$ y en $1.001$ da $2.001 \\implies$ apunta claramente a $2$.",
      "moreExamples": [
        {
          "title": "Estimar el límite exponencial fundamental",
          "problem": "Aproxima $\\lim_{x \\to 0} \\frac{e^x - 1}{x}$ usando tabla simétrica.",
          "steps": [
            "Evalúa en $x = \\pm 0.1$: $0.9516$ y $1.0517$; en $x = \\pm 0.01$: $0.9950$ y $1.0050$.",
            "En $x = \\pm 0.001$ ambos lados dan $0.9995$ y $1.0005$, convergiendo claramente a $1$."
          ],
          "result": "$1$"
        },
        {
          "title": "Confirmar límite con raíz por acercamiento",
          "problem": "Verifica numéricamente $\\lim_{x \\to 9} \\frac{\\sqrt{x} - 3}{x - 9}$.",
          "steps": [
            "Para $x = 8.999$, $\\frac{\\sqrt{8.999} - 3}{-0.001} \\approx 0.166671$; para $x = 9.001$, $\\approx 0.166662$.",
            "Ambos lados se estrechan hacia $0.1666\\dots = \\frac{1}{6}$."
          ],
          "result": "$\\frac{1}{6}$"
        }
      ],
      "tags": [
        "limites",
        "numerico"
      ]
    },
    {
      "id": "lectura-grafica",
      "badge": "Forma 4 · Lectura Gráfica",
      "title": "Rastreo visual con puntos huecos vs. saltos y oscilaciones",
      "when": "Cuando te dan la gráfica dibujada sin fórmula explícita.",
      "idea": "Tapa con el dedo la línea vertical $x = a$ y sigue las curvas de ambos lados hacia esa línea vertical.",
      "simple": "El límite pregunta a qué altura llegarías caminando por la carretera hasta el puente roto, no en dónde flotando pusieron el letrero.",
      "steps": [
        "Sigue la curva viniendo de la izquierda hasta chocar con la vertical $x = a$ $\\to$ lee su altura $L^-$.",
        "Sigue la curva viniendo de la derecha hasta $x = a$ $\\to$ lee su altura $L^+$.",
        "Ignora cualquier punto relleno solitario arriba o abajo: si las dos curvas se juntan en el mismo hueco, el límite SÍ existe."
      ],
      "miniExample": "Una recta con un hueco en $(2, 5)$ y un punto pintado en $(2, 9)$ tiene $f(2)=9$ pero $\\lim_{x\\to 2}f(x) = 5$.",
      "moreExamples": [
        {
          "title": "Punto hueco con valor puntual desplazado",
          "problem": "Una gráfica sigue $y = 2x + 1$ salvo en $x = 2$, donde hay un hueco en $(2, 5)$ y un punto relleno en $(2, 8)$. ¿Cuál es $\\lim_{x \\to 2} f(x)$?",
          "steps": [
            "Ignora el punto aislado $(2, 8)$ y sigue la curva desde ambos lados hacia $x = 2$.",
            "Tanto desde la izquierda como desde la derecha las alturas se acercan a $y = 5$."
          ],
          "result": "$5$"
        },
        {
          "title": "Oscilación rápida cerca del origen",
          "problem": "Interpreta gráficamente $\\lim_{x \\to 0} \\operatorname{sen}\\left(\\frac{1}{x}\\right)$.",
          "steps": [
            "Al acercarse a $x = 0$, la curva oscila infinitas veces entre $-1$ y $+1$ sin estabilizarse.",
            "No hay una única altura límite $L$ a la cual converjan ambas ramas."
          ],
          "result": "No existe (oscilación acotada)"
        }
      ],
      "tags": [
        "limites",
        "grafica"
      ]
    },
    {
      "id": "epsilon-delta",
      "badge": "Forma 5 · Demostración ε-δ",
      "title": "Método ingeniería inversa de Cauchy-Weierstrass ($\\varepsilon \\to \\delta$)",
      "when": "Para demostraciones formales en cálculo universitario.",
      "idea": "Empieza por detrás en $|f(x) - L| < \\varepsilon$, factoriza $|x - a|$ para descubrir qué $\\delta$ elegir, y luego redacta la prueba hacia adelante.",
      "simple": "Primero factorizas el error deseado hasta ver $|x-a|$ multiplicado por un número $K$, y tu $\\delta$ es simplemente $\\varepsilon$ dividido entre ese $K$.",
      "steps": [
        "Borrador: simplifica $|f(x) - L|$ hasta aislar $|x - a|$ multiplicado por un factor (o acotado si asumes $|x - a| < 1$).",
        "Elección: define $\\delta = \\varepsilon / K$ (o $\\min(1, \\varepsilon / M)$ en cuadráticas).",
        "Prueba formal: parte de $0 < |x - a| < \\delta$ y encadena desigualdades hasta concluir $|f(x) - L| < \\varepsilon$."
      ],
      "miniExample": "Para $2x+1 \\to 7$ ($x\\to 3$): $|(2x+1)-7| = 2|x-3| < \\varepsilon \\implies$ basta tomar $\\delta = \\varepsilon / 2$.",
      "moreExamples": [
        {
          "title": "Demostración $\\varepsilon$-$\\delta$ de una recta",
          "problem": "Halla $\\delta$ en función de $\\varepsilon$ para probar $\\lim_{x \\to 2} (5x - 3) = 7$.",
          "steps": [
            "Plantea $|(5x - 3) - 7| = |5x - 10| = 5|x - 2| < \\varepsilon$.",
            "Despeja $|x - 2| < \\frac{\\varepsilon}{5}$; elige $\\delta = \\frac{\\varepsilon}{5}$."
          ],
          "result": "$\\delta = \\frac{\\varepsilon}{5}$"
        },
        {
          "title": "Demostración $\\varepsilon$-$\\delta$ cuadrática con acotamiento $\\delta \\le 1$",
          "problem": "Encuentra $\\delta$ para probar $\\lim_{x \\to 3} x^2 = 9$.",
          "steps": [
            "Factoriza $|x^2 - 9| = |x + 3|\\,|x - 3|$. Si impones $\\delta \\le 1$, entonces $2 < x < 4$ y $|x + 3| < 7$.",
            "Basta elegir $\\delta = \\min\\left(1,\\; \\frac{\\varepsilon}{7}\\right)$ para garantizar $|x^2 - 9| < 7 \\cdot \\frac{\\varepsilon}{7} = \\varepsilon$."
          ],
          "result": "$\\delta = \\min\\left(1,\\; \\frac{\\varepsilon}{7}\\right)$"
        }
      ],
      "tags": [
        "limites",
        "demostracion",
        "rigor"
      ]
    },
    {
      "id": "lim-tramos-valor-absoluto",
      "badge": "Forma 6 · Tramos y valor absoluto",
      "title": "Límites de funciones definidas por tramos y con valor absoluto $|x - a|$",
      "when": "Cuando la fórmula cambia exactamente en $x = a$ o aparece $|x - a|$ en numerador o denominador.",
      "idea": "Reemplaza $|x - a|$ por $(x - a)$ cuando $x \\to a^+$ y por $-(x - a)$ cuando $x \\to a^-$, y compara los dos límites laterales.",
      "simple": "El valor absoluto se quita según de qué lado te acerques: por la derecha queda positivo, por la izquierda sale con un signo menos.",
      "steps": [
        "Identifica el punto de quiebre $a$ donde cambia la rama o donde el interior de $|\\cdot|$ vale $0$.",
        "Calcula el límite izquierdo ($x < a$) usando $|x - a| = -(x - a)$ o la rama izquierda.",
        "Calcula el límite derecho ($x > a$) usando $|x - a| = +(x - a)$ o la rama derecha; el límite existe solo si ambos coinciden."
      ],
      "miniExample": "$\\lim_{x\\to 3^+}\\frac{|x-3|}{x-3} = 1$, mientras $\\lim_{x\\to 3^-}\\frac{|x-3|}{x-3} = -1 \\implies$ el límite bilateral no existe (salto).",
      "moreExamples": [
        {
          "title": "Parámetro $k$ para que exista límite por tramos",
          "problem": "Halla $k$ para que exista $\\lim_{x\\to 2} f(x)$ con $f(x) = \\begin{cases} x^2 + k & x < 2 \\\\ 3x + 1 & x \\ge 2 \\end{cases}$.",
          "steps": [
            "Lateral izquierdo: $\\lim_{x\\to 2^-}(x^2 + k) = 4 + k$. Lateral derecho: $\\lim_{x\\to 2^+}(3x + 1) = 7$.",
            "Igualamos: $4 + k = 7 \\implies k = 3$."
          ],
          "result": "$k = 3$"
        },
        {
          "title": "Límite lateral con valor absoluto factorizado",
          "problem": "Evalúa $\\lim_{x\\to 2^-} \\dfrac{x^2 - 4}{|x - 2|}$.",
          "steps": [
            "Como $x < 2$, $|x - 2| = -(x - 2)$. Factorizamos arriba: $\\frac{(x - 2)(x + 2)}{-(x - 2)} = -(x + 2)$.",
            "Evaluamos en $x = 2$: $-(2 + 2) = -4$."
          ],
          "result": "$-4$"
        }
      ],
      "tags": [
        "limites",
        "tramos",
        "valor-absoluto"
      ]
    }
  ],
  "examples": [
    {
      "title": "Aplicación de las leyes de los límites y sustitución directa",
      "problem": "Calcula el límite justificando con las propiedades de los límites: $$\\lim_{x \\to 2} \\frac{3x^2 - 4x + 5}{x + 1}$$",
      "steps": [
        {
          "title": "Evaluar el límite del denominador para verificar que no sea cero",
          "math": "\\lim_{x \\to 2} (x + 1) = 2 + 1 = 3 \\neq 0",
          "reason": "Como el límite del denominador es 3 ≠ 0, podemos aplicar la ley del cociente y sustitución directa."
        },
        {
          "title": "Evaluar el límite del numerador polinómico",
          "math": "\\lim_{x \\to 2} (3x^2 - 4x + 5) = 3(2)^2 - 4(2) + 5 = 12 - 8 + 5 = 9",
          "reason": "Aplicamos las leyes de la potencia, múltiplo constante y suma."
        },
        {
          "title": "Formar el cociente de ambos límites",
          "math": "\\lim_{x \\to 2} \\frac{3x^2 - 4x + 5}{x + 1} = \\frac{9}{3} = 3",
          "reason": "El límite existe y su valor exacto es 3."
        }
      ],
      "simple": "Como en $x=2$ el denominador vale $2+1=3 \\neq 0$, no hay indeterminación: evaluamos el polinomio de arriba, evaluamos el de abajo y dividimos $9/3 = 3$.",
      "alternativeMethods": [
        {
          "methodId": "tabla-numerica",
          "badge": "Método 2 · Comprobación por tabla numérica lateral",
          "title": "Aproximación con $x = 1.999$ y $x = 2.001$",
          "when": "Útil para verificar visualmente que las leyes algebraicas dan el valor correcto.",
          "steps": [
            "En $x = 1.999$: $\\frac{3(1.999)^2 - 4(1.999) + 5}{2.999} \\approx \\frac{8.992}{2.999} \\approx 2.9983$.",
            "En $x = 2.001$: $\\frac{3(2.001)^2 - 4(2.001) + 5}{3.001} \\approx \\frac{9.008}{3.001} \\approx 3.0017$.",
            "Ambos lados estrechan el cerco exactamente alrededor de $3$."
          ],
          "result": "$3$",
          "simple": "Probar valores a una milésima del $2$ confirma de inmediato que la curva aterriza en $3$."
        },
        {
          "methodId": "limites-laterales",
          "badge": "Método 3 · División polinomial previa",
          "title": "Reescribir $\\frac{3x^2 - 4x + 5}{x + 1} = 3x - 7 + \\frac{12}{x+1}$",
          "when": "Permite evaluar la tendencia incluso con fracciones más simples.",
          "steps": [
            "Al dividir queda cociente $3x - 7$ y residuo $12/(x+1)$.",
            "En $x \\to 2$: $3(2) - 7 + \\frac{12}{3} = -1 + 4 = 3$."
          ],
          "result": "$3$",
          "simple": "Separar el polinomio entero y la fracción chiquita da exactamente el mismo $3$."
        }
      ],
      "methodId": "sustitucion-directa"
    },
    {
      "title": "Análisis de límites laterales en una función definida a trozos",
      "problem": "Sea $f(x) = \\begin{cases} x^2 + 1 & \\text{si } x < 2 \\\\ 3x - 1 & \\text{si } x \\geq 2 \\end{cases}$. Determina si existe $\\lim_{x \\to 2} f(x)$.",
      "steps": [
        {
          "title": "Calcular el límite lateral izquierdo (x → 2⁻, donde x < 2)",
          "math": "\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^-} (x^2 + 1) = 2^2 + 1 = 5",
          "reason": "A la izquierda de 2 rige la primera rama x² + 1."
        },
        {
          "title": "Calcular el límite lateral derecho (x → 2⁺, donde x ≥ 2)",
          "math": "\\lim_{x \\to 2^+} f(x) = \\lim_{x \\to 2^+} (3x - 1) = 3(2) - 1 = 5",
          "reason": "A la derecha de 2 rige la segunda rama 3x - 1."
        },
        {
          "title": "Comparar ambos límites laterales",
          "math": "\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = 5 \\implies \\lim_{x \\to 2} f(x) = 5",
          "reason": "Como ambos límites laterales son iguales a 5, el límite bilateral existe y vale 5."
        }
      ],
      "simple": "Justo en $x=2$ la función cambia de fórmula, así que calculamos la fórmula de arriba ($x<2$) en $2$ y nos da $5$, y calculamos la de abajo ($x\\ge 2$) en $2$ y también da $5$; como coinciden, el límite existe y vale $5$.",
      "alternativeMethods": [
        {
          "methodId": "limites-laterales",
          "badge": "Método 2 · Verificación numérica derecha/izquierda",
          "title": "Evaluar $x = 1.999$ en la rama 1 y $x = 2.001$ en la rama 2",
          "when": "Evita confundir qué rama corresponde a $2^-$ y cuál a $2^+$.",
          "steps": [
            "Para $x = 1.999 < 2$, aplica $x^2 + 1$: $(1.999)^2 + 1 \\approx 4.996 \\to 5$.",
            "Para $x = 2.001 > 2$, aplica $3x - 1$: $3(2.001) - 1 = 5.003 \\to 5$.",
            "Como ambas ramas tienden a $5$, el empalme es continuo."
          ],
          "result": "$\\lim_{x\\to 2} f(x) = 5$",
          "simple": "Usar $1.999$ para el lado izquierdo y $2.001$ para el lado derecho garantiza elegir siempre la fórmula correcta."
        },
        {
          "methodId": "lectura-grafica",
          "badge": "Método 3 · Lectura gráfica del punto de empalme",
          "title": "Verificar que la parábola $x^2+1$ y la recta $3x-1$ aterrizan en el mismo punto $(2, 5)$",
          "when": "Para visualizar por qué existe límite pero habría esquina (no derivable).",
          "steps": [
            "La parábola $y=x^2+1$ termina en $(2, 5)$ (hueco abierto desde la izquierda).",
            "La recta $y=3x-1$ arranca exactamente en $(2, 5)$ (punto relleno desde la derecha).",
            "Las dos curvas chocan a altura $y = 5$ sin salto vertical."
          ],
          "result": "$5$",
          "simple": "Aunque cambia de una curva a una línea recta, ambas piezas se tocan en $(2, 5)$ sin dar ningún brinco."
        }
      ],
      "methodId": "limites-laterales"
    },
    {
      "title": "Demostración ε-δ de un límite lineal",
      "problem": "Demuestra formalmente mediante la definición $\\varepsilon$-$\\delta$ que $\\lim_{x \\to 3} (2x + 1) = 7$, encontrando $\\delta = \\delta(\\varepsilon)$ explícitamente.",
      "graphPayload": {
        "kind": "limit",
        "expr": "2*x + 1",
        "tangentX": 3
      },
      "steps": [
        {
          "title": "Relacionar la distancia vertical |f(x) - L| con |x - a|",
          "math": "|f(x) - 7| = |(2x + 1) - 7| = |2x - 6| = 2|x - 3| < \\varepsilon",
          "reason": "Factorizamos 2 para despejar |x - 3| en términos de la tolerancia ε."
        },
        {
          "title": "Elegir δ = ε / 2 y redactar la implicación formal",
          "math": "\\forall \\varepsilon > 0,\\; \\delta(\\varepsilon) = \\frac{\\varepsilon}{2} \\implies \\left(0 < |x - 3| < \\delta \\implies 2|x - 3| < 2\\cdot\\frac{\\varepsilon}{2} = \\varepsilon\\right)",
          "reason": "Con δ = ε/2 garantizamos exactamente que |f(x) - 7| < ε."
        }
      ],
      "simple": "Queremos asegurar $|(2x+1)-7| < \\varepsilon$. Simplificando lo de adentro sale $2|x-3|$, así que basta exigir que $|x-3|$ sea menor que la mitad de $\\varepsilon$, es decir $\\delta = \\varepsilon/2$.",
      "alternativeMethods": [
        {
          "methodId": "epsilon-delta",
          "badge": "Método 2 · Interpretación geométrica como pendiente",
          "title": "Relación de escala horizontal-vertical en la recta $y = 2x + 1$",
          "when": "Para entender intuitivamente qué hace $\\delta = \\varepsilon / |m|$ en cualquier recta.",
          "steps": [
            "La recta $f(x) = 2x + 1$ tiene pendiente $m = 2$: por cada paso horizontal $\\Delta x$, la altura cambia el doble: $\\Delta y = 2\\Delta x$.",
            "Si queremos que $\\Delta y$ no supere $\\varepsilon$, el desplazamiento horizontal $\\Delta x$ debe ser a lo sumo $\\varepsilon / 2$.",
            "Por ejemplo, para $\\varepsilon = 0.02$ basta mantener $|x - 3| < 0.01$."
          ],
          "result": "$\\delta(\\varepsilon) = \\frac{\\varepsilon}{2}$",
          "simple": "Como la recta sube el doble de rápido de lo que avanzas horizontalmente, tu margen horizontal $\\delta$ tiene que ser la mitad del margen vertical $\\varepsilon$."
        },
        {
          "methodId": "epsilon-delta",
          "badge": "Método 3 · Prueba numérica con un ε concreto (ε = 0.1)",
          "title": "Verificar la banda $(6.9, 7.1)$ con $\\delta = 0.05$",
          "when": "Ayuda a aterrizar la definición abstracta con números reales concretos.",
          "steps": [
            "Fija $\\varepsilon = 0.1 \\implies \\delta = 0.1 / 2 = 0.05$, lo que exige $2.95 < x < 3.05$.",
            "Evalúa los extremos: $f(2.95) = 6.90$ y $f(3.05) = 7.10$. Cualquier $x$ intermedio cae dentro de $(6.9, 7.1)$."
          ],
          "result": "$\\delta(\\varepsilon) = \\frac{\\varepsilon}{2}$",
          "simple": "Probando con $\\varepsilon = 0.1$, mantenerte a $0.05$ pasos del $3$ garantiza quedar a menos de $0.1$ pasos del $7$."
        }
      ],
      "methodId": "epsilon-delta"
    }
  ],
  "commonMistakes": [
    {
      "title": "Suponer que el límite no existe solo porque f(a) no está definida",
      "wrong": "En $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$, decir que \"no existe porque en $x = 2$ se divide entre cero\"",
      "right": "Para $x \\neq 2$, $\\frac{x^2 - 4}{x - 2} = x + 2$, por lo que $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4$ aunque $f(2)$ no exista",
      "advice": "El límite examina valores de $x$ infinitamente cercanos a $a$ pero siempre con $x \\neq a$.",
      "simple": "Que $f(a)$ tenga un hueco o no exista NO prohíbe que exista el límite: al límite solo le importa hacia dónde va la curva justo antes y justo después de $a$.",
      "methodId": "todos"
    }
  ],
  "exercises": [
    {
      "id": "lim-1-ex1",
      "level": "basico",
      "statement": "Calcula el límite por sustitución directa: $\\lim_{x \\to 3} (2x^2 - 5x + 4)$",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Por continuidad de los polinomios, sustituimos $x = 3$: $2(3)^2 - 5(3) + 4 = 18 - 15 + 4 = 7$.",
      "reviewTip": "Evalúa $2(3)^2 - 5(3) + 4$ recordando elevar primero $3^2 = 9$.",
      "hints": [
        "Los polinomios son continuos en todo $\\mathbb{R}$; sustituye directamente $x = 3$.",
        "Calcula $2(3)^2 - 5(3) + 4$.",
        "Efectúa $18 - 15 + 4$."
      ],
      "solutionSteps": [
        "Sustitución directa: $2(3)^2 - 5(3) + 4 = 2(9) - 15 + 4 = 18 - 15 + 4 = 7$."
      ],
      "methodId": "sustitucion-directa",
      "hintsByMethod": {
        "sustitucion-directa": [
          "Los polinomios son continuos en todo $\\mathbb{R}$; sustituye directamente $x = 3$.",
          "Calcula $2(3)^2 - 5(3) + 4$.",
          "Efectúa $18 - 15 + 4$."
        ],
        "limites-laterales": [
          "Usando el enfoque **Evaluar por la izquierda ($x \\to a^-$) y por la derecha ($x \\to a^+$)**: Para $x \\to a^-$ toma la rama válida cuando $x < a$ (por ejemplo $a - 0.001$ para signos).",
          "Calcula $2(3)^2 - 5(3) + 4$.",
          "Efectúa $18 - 15 + 4$."
        ],
        "lim-tramos-valor-absoluto": [
          "Enfoque alternativo (**Tramos y valor absoluto**): Identifica el punto de quiebre $a$ donde cambia la rama o donde el interior de $|\\cdot|$ vale $0$.",
          "Calcula $2(3)^2 - 5(3) + 4$.",
          "Efectúa $18 - 15 + 4$."
        ]
      }
    },
    {
      "id": "lim-1-ex2",
      "level": "intermedio",
      "statement": "Si $\\lim_{x \\to a} f(x) = 4$ y $\\lim_{x \\to a} g(x) = -2$, calcula utilizando las leyes de los límites: $\\lim_{x \\to a} \\frac{3f(x) - g(x)}{[g(x)]^2 + 1}$",
      "answer": "14/5",
      "alternatives": [
        "14/5",
        "2.8"
      ],
      "placeholder": "Ej: 14/5 o 2.8",
      "whyCorrect": "En el numerador: $3(4) - (-2) = 14$. En el denominador: $(-2)^2 + 1 = 5$. El cociente es $\\frac{14}{5} = 2.8$.",
      "reviewTip": "Sustituye $f(x) \\to 4$ y $g(x) \\to -2$ respetando los signos en $-(-2) = +2$ y $(-2)^2 = +4$.",
      "hints": [
        "Aplica las leyes de linealidad y cociente reemplazando $\\lim f(x)$ por $4$ y $\\lim g(x)$ por $-2$.",
        "En el numerador tienes $3(4) - (-2) = 12 + 2 = 14$.",
        "En el denominador tienes $(-2)^2 + 1 = 4 + 1 = 5$. Forma la fracción."
      ],
      "solutionSteps": [
        "Numerador: $3(4) - (-2) = 14$.",
        "Denominador: $(-2)^2 + 1 = 5$.",
        "Resultado: $\\frac{14}{5} = 2.8$."
      ],
      "methodId": "sustitucion-directa",
      "hintsByMethod": {
        "sustitucion-directa": [
          "Aplica las leyes de linealidad y cociente reemplazando $\\lim f(x)$ por $4$ y $\\lim g(x)$ por $-2$.",
          "En el numerador tienes $3(4) - (-2) = 12 + 2 = 14$.",
          "En el denominador tienes $(-2)^2 + 1 = 4 + 1 = 5$. Forma la fracción."
        ],
        "limites-laterales": [
          "Usando el enfoque **Evaluar por la izquierda ($x \\to a^-$) y por la derecha ($x \\to a^+$)**: Para $x \\to a^-$ toma la rama válida cuando $x < a$ (por ejemplo $a - 0.001$ para signos).",
          "En el numerador tienes $3(4) - (-2) = 12 + 2 = 14$.",
          "En el denominador tienes $(-2)^2 + 1 = 4 + 1 = 5$. Forma la fracción."
        ]
      }
    },
    {
      "id": "lim-1-ex3",
      "level": "avanzado",
      "statement": "Halla el valor de la constante $k$ para que exista el límite bilateral $\\lim_{x \\to 2} f(x)$ de la función a trozos $f(x) = \\begin{cases} 3x + k & \\text{si } x < 2 \\\\ x^2 + 5 & \\text{si } x \\geq 2 \\end{cases}$.",
      "answer": "3",
      "alternatives": [
        "3",
        "k=3"
      ],
      "placeholder": "Valor de k...",
      "whyCorrect": "Igualando el límite izquierdo $3(2) + k = 6 + k$ con el derecho $2^2 + 5 = 9$, se obtiene $6 + k = 9 \\Rightarrow k = 3$.",
      "reviewTip": "Para que el límite bilateral exista en $x = 2$, iguala los límites laterales izquierdo y derecho en $x = 2$ y despeja $k$.",
      "hints": [
        "El límite bilateral en $x = 2$ existe si y solo si $\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x)$.",
        "Por la izquierda ($x < 2$) el límite es $3(2) + k = 6 + k$. Por la derecha ($x \\geq 2$) el límite es $2^2 + 5 = 9$.",
        "Iguala $6 + k = 9$ y despeja $k$."
      ],
      "solutionSteps": [
        "Límite izquierdo: $\\lim_{x \\to 2^-} (3x + k) = 6 + k$.",
        "Límite derecho: $\\lim_{x \\to 2^+} (x^2 + 5) = 9$.",
        "Condición de existencia: $6 + k = 9 \\Rightarrow k = 3$."
      ],
      "methodId": "limites-laterales",
      "hintsByMethod": {
        "limites-laterales": [
          "El límite bilateral en $x = 2$ existe si y solo si $\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x)$.",
          "Por la izquierda ($x < 2$) el límite es $3(2) + k = 6 + k$. Por la derecha ($x \\geq 2$) el límite es $2^2 + 5 = 9$.",
          "Iguala $6 + k = 9$ y despeja $k$."
        ],
        "sustitucion-directa": [
          "Usando el enfoque **Sustitución directa inmediata + verificación de denominador**: Reemplaza mentalmente $x = a$ en la expresión.",
          "Por la izquierda ($x < 2$) el límite es $3(2) + k = 6 + k$. Por la derecha ($x \\geq 2$) el límite es $2^2 + 5 = 9$.",
          "Iguala $6 + k = 9$ y despeja $k$."
        ]
      }
    },
    {
      "id": "lim-1-ex4",
      "level": "basico",
      "statement": "La temperatura de una cámara térmica sigue $T(t) = t^2 + 12$ para $t < 3$ horas y cambia abruptamente a $T(t) = 4t + 11$ para $t \\ge 3$ horas. Calcula el límite lateral por la izquierda $\\lim_{t \\to 3^-} T(t)$.",
      "answer": "21",
      "alternatives": [
        "21"
      ],
      "placeholder": "Límite izquierdo en °C...",
      "whyCorrect": "Al acercarse a $3$ por valores menores ($t < 3$), rige la rama $T(t) = t^2 + 12$, cuyo límite es $3^2 + 12 = 21$.",
      "reviewTip": "El símbolo $3^-$ indica aproximarse desde valores estrictamente menores que $3$.",
      "hints": [
        "Identifica cuál de las dos expresiones aplica cuando $t < 3$.",
        "La expresión para $t < 3$ es $t^2 + 12$.",
        "Evalúa $3^2 + 12$."
      ],
      "solutionSteps": [
        "Para $t \\to 3^-$ usamos la rama $t < 3$: $\\lim_{t \\to 3^-} (t^2 + 12) = 9 + 12 = 21$."
      ],
      "methodId": "limites-laterales",
      "hintsByMethod": {
        "limites-laterales": [
          "Identifica cuál de las dos expresiones aplica cuando $t < 3$.",
          "La expresión para $t < 3$ es $t^2 + 12$.",
          "Evalúa $3^2 + 12$."
        ],
        "sustitucion-directa": [
          "Usando el enfoque **Sustitución directa inmediata + verificación de denominador**: Reemplaza mentalmente $x = a$ en la expresión.",
          "La expresión para $t < 3$ es $t^2 + 12$.",
          "Evalúa $3^2 + 12$."
        ],
        "tabla-numerica": [
          "Enfoque alternativo (**Tabla numérica de aproximación**): Evalúa en $a - 0.1, a - 0.01, a - 0.001$.",
          "La expresión para $t < 3$ es $t^2 + 12$.",
          "Evalúa $3^2 + 12$."
        ]
      }
    },
    {
      "id": "lim-1-ex5",
      "level": "intermedio",
      "statement": "Dos señales acústicas $f(t)$ y $g(t)$ cumplen $\\lim_{t \\to 4} f(t) = 7$ y $\\lim_{t \\to 4} g(t) = -3$. Usando las leyes de los límites, calcula el límite combinado $\\lim_{t \\to 4} \\bigl(2f(t) - g(t)\\bigr)$.",
      "answer": "17",
      "alternatives": [
        "17"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Por linealidad de límites: $2\\lim f(t) - \\lim g(t) = 2(7) - (-3) = 14 + 3 = 17$.",
      "reviewTip": "El límite de una combinación lineal es la combinación lineal de los límites cuando ambos existen.",
      "hints": [
        "Aplica $\\lim(2f - g) = 2\\lim f - \\lim g$.",
        "Sustituye $\\lim f = 7$ y $\\lim g = -3$.",
        "Cuida el doble signo negativo en $-(-3)$."
      ],
      "solutionSteps": [
        "$\\lim_{t \\to 4}(2f(t) - g(t)) = 2(7) - (-3) = 14 + 3 = 17$."
      ],
      "methodId": "sustitucion-directa",
      "hintsByMethod": {
        "sustitucion-directa": [
          "Aplica $\\lim(2f - g) = 2\\lim f - \\lim g$.",
          "Sustituye $\\lim f = 7$ y $\\lim g = -3$.",
          "Cuida el doble signo negativo en $-(-3)$."
        ],
        "limites-laterales": [
          "Usando el enfoque **Evaluar por la izquierda ($x \\to a^-$) y por la derecha ($x \\to a^+$)**: Para $x \\to a^-$ toma la rama válida cuando $x < a$ (por ejemplo $a - 0.001$ para signos).",
          "Sustituye $\\lim f = 7$ y $\\lim g = -3$.",
          "Cuida el doble signo negativo en $-(-3)$."
        ],
        "lectura-grafica": [
          "Enfoque alternativo (**Lectura Gráfica**): Sigue la curva viniendo de la izquierda hasta chocar con la vertical $x = a$ $\\to$ lee su altura $L^-$.",
          "Sustituye $\\lim f = 7$ y $\\lim g = -3$.",
          "Cuida el doble signo negativo en $-(-3)$."
        ]
      }
    },
    {
      "id": "lim-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to -2} \\frac{x^3 - 3x + 6}{x^2 + 1}$$",
      "answer": "4/5",
      "alternatives": [
        "4/5",
        "0.8"
      ],
      "placeholder": "Ej: 4/5 o 0.8",
      "whyCorrect": "Como el denominador en $x = -2$ es $(-2)^2 + 1 = 5 \\neq 0$, por sustitución directa resulta $\\frac{(-2)^3 - 3(-2) + 6}{(-2)^2 + 1} = \\frac{-8 + 6 + 6}{5} = \\frac{4}{5}$.",
      "reviewTip": "Antes de factorizar, verifica siempre el denominador en $x = a$; si no da cero, basta evaluar por sustitución directa.",
      "hints": [
        "Verifica el denominador en $x = -2$: $(-2)^2 + 1 = 5 \\neq 0$.",
        "Evalúa el numerador cuidando signos: $(-2)^3 - 3(-2) + 6 = -8 + 6 + 6$.",
        "Divide el resultado del numerador entre $5$."
      ],
      "solutionSteps": [
        "Comprobamos el límite del denominador: $\\lim_{x \\to -2}(x^2 + 1) = (-2)^2 + 1 = 5 \\neq 0$.",
        "Evaluamos el numerador por sustitución directa: $(-2)^3 - 3(-2) + 6 = -8 + 6 + 6 = 4$.",
        "Aplicamos la ley del cociente: $\\lim_{x \\to -2} \\frac{x^3 - 3x + 6}{x^2 + 1} = \\frac{4}{5} = 0.8$."
      ],
      "methodId": "sustitucion-directa",
      "hintsByMethod": {
        "sustitucion-directa": [
          "Evalúa el denominador: $(-2)^2 + 1 = 5 \\neq 0$.",
          "Evalúa el numerador: $(-2)^3 - 3(-2) + 6 = 4$.",
          "Forma el cociente $\\frac{4}{5}$."
        ],
        "tabla-numerica": [
          "Evalúa en $x = -2.001$ y $x = -1.999$ para confirmar que no hay salto ni asíntota.",
          "En ambos puntos la expresión se acerca a $0.800\\dots$",
          "Reconoce el valor exacto $0.8 = \\frac{4}{5}$."
        ]
      }
    },
    {
      "id": "lim-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Evalúa el límite lateral izquierdo $$\\lim_{x \\to 5^-} \\frac{x^2 - 25}{|x - 5|}$$",
      "answer": "-10",
      "alternatives": [
        "-10"
      ],
      "placeholder": "Valor del límite lateral...",
      "whyCorrect": "Para $x < 5$ se cumple $|x - 5| = -(x - 5)$; factorizando resulta $\\frac{(x - 5)(x + 5)}{-(x - 5)} = -(x + 5) \\xrightarrow{x \\to 5^-} -10$.",
      "reviewTip": "Al acercarte por la izquierda ($x \\to 5^-$), $x - 5$ es negativo y por definición $|x - 5| = -(x - 5)$.",
      "hints": [
        "Como $x \\to 5^-$ significa $x < 5$, sustituye $|x - 5|$ por $-(x - 5)$.",
        "Factoriza el numerador como diferencia de cuadrados: $x^2 - 25 = (x - 5)(x + 5)$.",
        "Cancela $(x - 5)$ y evalúa $-(x + 5)$ en $x = 5$."
      ],
      "solutionSteps": [
        "Para $x < 5$, el interior del valor absoluto es negativo, luego $|x - 5| = -(x - 5)$.",
        "Factorizamos el numerador y simplificamos: $\\frac{(x - 5)(x + 5)}{-(x - 5)} = -(x + 5)$ para $x < 5$.",
        "Tomamos el límite cuando $x \\to 5^-$: $\\lim_{x \\to 5^-} -(x + 5) = -(5 + 5) = -10$."
      ],
      "methodId": "lim-tramos-valor-absoluto",
      "hintsByMethod": {
        "lim-tramos-valor-absoluto": [
          "Reemplaza $|x - 5| = -(x - 5)$ porque $x < 5$.",
          "Simplifica $\\frac{(x - 5)(x + 5)}{-(x - 5)} = -(x + 5)$.",
          "Evalúa en $x = 5$: $-(5 + 5) = -10$."
        ],
        "limites-laterales": [
          "Prueba con $x = 4.999 < 5$: el denominador $|4.999 - 5| = +0.001$ mientras el numerador $(4.999)^2 - 25 \\approx -0.009999$.",
          "El cociente resulta aproximadamente $-9.999$, acercándose a $-10$.",
          "Confirma algebraicamente cancelando $(x - 5)$ con signo negativo."
        ]
      }
    },
    {
      "id": "lim-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "En la definición $\\varepsilon$-$\\delta$ de $\\lim_{x \\to 2} (6x - 5) = 7$, determina el mayor valor de $\\delta$ que garantiza $|(6x - 5) - 7| < \\varepsilon$ cuando $\\varepsilon = 0.3$.",
      "answer": "0.05",
      "alternatives": [
        "0.05",
        "1/20"
      ],
      "placeholder": "Ej: 0.05 o 1/20",
      "whyCorrect": "Se cumple $|(6x - 5) - 7| = |6x - 12| = 6|x - 2| < 0.3 \\iff |x - 2| < \\frac{0.3}{6} = 0.05 = \\frac{1}{20}$.",
      "reviewTip": "Para una función lineal $f(x) = mx + b$, el mayor $\\delta$ siempre es $\\delta = \\frac{\\varepsilon}{|m|}$.",
      "hints": [
        "Simplifica el valor absoluto $|f(x) - L| = |(6x - 5) - 7| = |6x - 12|$.",
        "Factoriza la pendiente $6$: $6|x - 2| < 0.3$.",
        "Divide ambos miembros entre $6$ para despejar $|x - 2| < \\delta$."
      ],
      "solutionSteps": [
        "Expresamos la distancia vertical: $|(6x - 5) - 7| = |6x - 12| = 6|x - 2|$.",
        "Imponemos la condición de tolerancia $\\varepsilon = 0.3$: $6|x - 2| < 0.3$.",
        "Dividimos entre $6$: $|x - 2| < \\frac{0.3}{6} = 0.05 = \\frac{1}{20}$, por lo que el mayor $\\delta$ es $0.05$."
      ],
      "methodId": "epsilon-delta",
      "hintsByMethod": {
        "epsilon-delta": [
          "Simplifica $|(6x - 5) - 7| = 6|x - 2|$.",
          "Aplica $\\delta = \\frac{\\varepsilon}{|m|} = \\frac{0.3}{6}$.",
          "Calcula $\\frac{0.3}{6} = 0.05 = \\frac{1}{20}$."
        ],
        "sustitucion-directa": [
          "Como la recta $y = 6x - 5$ tiene pendiente $m = 6$, cada cambio $\\Delta x$ produce $\\Delta y = 6\\Delta x$.",
          "Para mantener $|\\Delta y| < 0.3$, necesitas $|\\Delta x| < \\frac{0.3}{6}$.",
          "Concluye $\\delta = 0.05$."
        ]
      }
    },
    {
      "id": "lim-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "lim-tramos-valor-absoluto",
      "statement": "Calcula el valor exacto de la diferencia entre el límite lateral derecho y el límite lateral izquierdo en $x = 3$: $$\\lim_{x \\to 3^+} \\frac{|x^2 - 9|}{x - 3} - \\lim_{x \\to 3^-} \\frac{|x^2 - 9|}{x - 3}$$",
      "answer": "12",
      "alternatives": [
        "12"
      ],
      "placeholder": "Valor numérico exacto...",
      "whyCorrect": "Para $x \\to 3^+$ ($x > 3$), $x^2 - 9 > 0$ y la fracción se reduce a $x + 3 \\to 6$ ($\\because x \\neq 3$). Para $x \\to 3^-$ ($0 < x < 3$), $x^2 - 9 < 0$ y se reduce a $-(x + 3) \\to -6$. La diferencia es $6 - (-6) = 12$.",
      "reviewTip": "Elimina las barras de valor absoluto según el signo de su interior en cada vecindad lateral antes de cancelar el factor $(x - 3)$.",
      "hints": [
        "Para $x \\to 3^+$ se cumple $x > 3 \\implies x^2 - 9 > 0$, luego $|x^2 - 9| = (x - 3)(x + 3)$.",
        "Para $x \\to 3^-$ (cerca de $3$, con $0 < x < 3$) se cumple $x^2 - 9 < 0$, luego $|x^2 - 9| = -(x - 3)(x + 3)$.",
        "Cancela $(x - 3)$ ($\\because x \\neq 3$) en cada límite lateral, evalúa $6$ y $-6$, y calcula $6 - (-6)$."
      ],
      "solutionSteps": [
        "Evaluamos el límite por la derecha ($x > 3 \\implies x^2 - 9 > 0$): $\\lim_{x \\to 3^+} \\frac{|x^2 - 9|}{x - 3} = \\lim_{x \\to 3^+} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3^+} (x + 3) = 6$ ($\\because x \\neq 3$).",
        "Evaluamos el límite por la izquierda ($0 < x < 3 \\implies x^2 - 9 < 0$): $\\lim_{x \\to 3^-} \\frac{|x^2 - 9|}{x - 3} = \\lim_{x \\to 3^-} \\frac{-(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3^-} -(x + 3) = -6$ ($\\because x \\neq 3$).",
        "Restamos ambos límites laterales: $6 - (-6) = 12 \\implies \\therefore\\; 12 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "lim-tramos-valor-absoluto": [
          "Para $x \\to 3^+$ se cumple $x > 3 \\implies x^2 - 9 > 0$, luego $|x^2 - 9| = (x - 3)(x + 3)$.",
          "Para $x \\to 3^-$ (cerca de $3$, con $0 < x < 3$) se cumple $x^2 - 9 < 0$, luego $|x^2 - 9| = -(x - 3)(x + 3)$.",
          "Cancela $(x - 3)$ ($\\because x \\neq 3$) en cada límite lateral, evalúa $6$ y $-6$, y calcula $6 - (-6)$."
        ],
        "limites-laterales": [
          "Escribe $|x^2 - 9| = |x - 3|\\cdot|x + 3|$. Cerca de $x = 3$, $|x + 3| = x + 3 \\to 6$.",
          "El factor $\\frac{|x - 3|}{x - 3}$ tiende a $+1$ por la derecha y a $-1$ por la izquierda.",
          "Multiplica: $(+1)(6) - (-1)(6) = 6 - (-6) = 12$."
        ]
      }
    },
    {
      "id": "lim-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "epsilon-delta",
      "statement": "En la demostración formal $\\varepsilon$-$\\delta$ de $$\\lim_{x \\to 3} (x^2 - 1) = 8$$ se fija primero $|x - 3| < 1$ para obtener la cota superior $|x + 3| < M$ (siendo $M$ el menor entero que acota a $|x + 3|$ en ese entorno) y luego se toma $\\delta = \\min\\!\\left(1,\\; \\frac{\\varepsilon}{M}\\right)$. Para $\\varepsilon = 0.35$, calcula el valor exacto de $\\delta$.",
      "answer": "1/20",
      "alternatives": [
        "1/20",
        "0.05"
      ],
      "placeholder": "Valor exacto de delta (ej. 1/20 o 0.05)...",
      "whyCorrect": "Factorizando $|(x^2 - 1) - 8| = |x - 3||x + 3|$. Si $|x - 3| < 1$, entonces $2 < x < 4 \\implies 5 < x + 3 < 7$, luego $M = 7$. Así $\\delta = \\min\\!\\left(1, \\frac{0.35}{7}\\right) = 0.05 = \\frac{1}{20}$.",
      "reviewTip": "En demostraciones $\\varepsilon$-$\\delta$ de funciones no lineales, acota siempre el factor variable ($|x + 3|$) suponiendo una vecindad preliminar $|x - a| < 1$.",
      "hints": [
        "Factoriza la distancia al límite: $|(x^2 - 1) - 8| = |x^2 - 9| = |x - 3|\\,|x + 3|$.",
        "Con la cota preliminar $|x - 3| < 1 \\iff 2 < x < 4$, suma $3$ a cada miembro para acotar $5 < x + 3 < 7$, de donde $M = 7$.",
        "Sustituye $\\varepsilon = 0.35$ y $M = 7$ en $\\delta = \\min\\!\\left(1, \\frac{\\varepsilon}{M}\\right)$."
      ],
      "solutionSteps": [
        "Expresamos la distancia $|f(x) - L|$: $|(x^2 - 1) - 8| = |x^2 - 9| = |x - 3|\\,|x + 3|$.",
        "Suponemos $|x - 3| < 1 \\iff -1 < x - 3 < 1 \\iff 2 < x < 4 \\iff 5 < x + 3 < 7 \\implies |x + 3| < 7$, por lo que $M = 7$.",
        "Entonces $0 < |x - 3| < \\delta \\implies |f(x) - 8| < 7|x - 3| < 7\\delta \\le \\varepsilon$ siempre que $\\delta = \\min\\!\\left(1, \\frac{\\varepsilon}{7}\\right)$.",
        "Para $\\varepsilon = 0.35 = \\frac{7}{20}$: $\\delta = \\min\\!\\left(1, \\frac{7/20}{7}\\right) = \\frac{1}{20} = 0.05 \\implies \\therefore\\; \\delta = \\frac{1}{20} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "epsilon-delta": [
          "Factoriza la distancia al límite: $|(x^2 - 1) - 8| = |x^2 - 9| = |x - 3|\\,|x + 3|$.",
          "Con la cota preliminar $|x - 3| < 1 \\iff 2 < x < 4$, suma $3$ a cada miembro para acotar $5 < x + 3 < 7$, de donde $M = 7$.",
          "Sustituye $\\varepsilon = 0.35$ y $M = 7$ en $\\delta = \\min\\!\\left(1, \\frac{\\varepsilon}{M}\\right)$."
        ],
        "sustitucion-directa": [
          "Verifica primero que el límite vale $3^2 - 1 = 8$ y que $x^2 - 9 = (x - 3)(x + 3)$.",
          "En el intervalo $(2, 4)$ centrado en $3$, el valor máximo al que se acerca $|x + 3|$ es $4 + 3 = 7$.",
          "Divide $\\varepsilon = 0.35$ entre $7$: $\\frac{0.35}{7} = 0.05 = \\frac{1}{20}$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "Si para una función $f(x)$ se cumple que $\\lim_{x \\to 1^-} f(x) = 3$, $\\lim_{x \\to 1^+} f(x) = 3$ y $f(1) = 8$, ¿cuánto vale $\\lim_{x \\to 1} f(x)$?",
      "options": [
        "$3$",
        "$8$",
        "No existe",
        "$5.5$"
      ],
      "correctIndex": 0,
      "explanation": "El límite bilateral depende únicamente de que los límites laterales coincidan ($3 = 3$), sin importar el valor aislado de $f(1)$.",
      "methodId": "limites-laterales"
    },
    {
      "question": "¿Cuál es el límite lateral derecho $\\lim_{x \\to 0^+} \\frac{|x|}{x}$?",
      "options": [
        "$1$",
        "$-1$",
        "$0$",
        "No existe"
      ],
      "correctIndex": 0,
      "explanation": "Cuando $x \\to 0^+$, $x > 0$ y por definición $|x| = x$, luego $\\frac{|x|}{x} = \\frac{x}{x} = 1$.",
      "methodId": "limites-laterales"
    },
    {
      "methodId": "sustitucion-directa",
      "question": "¿Cuál es el valor de $\\lim_{x\\to 3} (2x^2 - 5x + 1)$ por sustitución directa?",
      "options": [
        "$1$",
        "$7$",
        "$10$",
        "$4$"
      ],
      "correctIndex": 3,
      "explanation": "Al ser un polinomio continuo, sustituimos directamente: $2(9) - 5(3) + 1 = 18 - 15 + 1 = 4$."
    },
    {
      "methodId": "lim-tramos-valor-absoluto",
      "question": "¿Cuál es el valor del límite lateral izquierdo $\\lim_{x\\to 4^-} \\frac{|x - 4|}{x - 4}$?",
      "options": [
        "$-1$",
        "$1$",
        "$0$",
        "No se puede saber"
      ],
      "correctIndex": 0,
      "explanation": "Para $x < 4$, $|x - 4| = -(x - 4)$, de modo que el cociente vale constantemente $-1$."
    }
  ]
});
})(window.MatInteractiva);
