/* ==========================================================================
   MATETIC - Tema Autónomo: Límites — Límites al Infinito, Límites Infinitos y Asíntotas
   Archivo: js/data/topics/lim-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('limites', {
  "id": "lim-3",
  "title": "Límites al Infinito, Límites Infinitos y Asíntotas",
  "summary": "Indeterminaciones ∞/∞, división por la mayor potencia, límites infinitos y ecuaciones de asíntotas verticales y horizontales.",
  "graphPreset": "(3*x^2 - 2)/(x^2 + 1)",
  "interactiveGraph": {
    "mode": "limits",
    "title": "Visualización de Asíntotas Verticales (x = a) y Horizontales (y = L)",
    "description": "Explora cómo en $\\frac{2x}{x - 1}$ aparece una asíntota vertical en $x = 1$ (línea roja punteada) y una asíntota horizontal en $y = 2$ (línea verde azulada) cuando $x \\to \\pm\\infty$.",
    "fnExpr": "(2*x)/(x - 1)",
    "initialX0": 1,
    "presets": [
      {
        "label": "Asíntotas $x=1, y=2:\\; \\frac{2x}{x-1}$",
        "expr": "(2*x)/(x - 1)",
        "x0": 1
      },
      {
        "label": "Asíntota horiz. $y=3:\\; \\frac{3x^2-2}{x^2+1}$",
        "expr": "(3*x^2 - 2)/(x^2 + 1)",
        "x0": 2
      },
      {
        "label": "Límite $+\\infty:\\; \\frac{1}{(x-1)^2}$",
        "expr": "1/((x - 1)^2)",
        "x0": 1
      }
    ]
  },
  "demoAnimations": [
    "lim-salto-infinito"
  ],
  "theory": {
    "intro": [
      "El concepto de infinito aparece en los límites de dos maneras complementarias: **(1) Límites al infinito** ($\\lim_{x \\to \\pm\\infty} f(x) = L$), donde analizamos hacia qué altura se estabiliza una función cuando $x$ crece sin cota hacia la derecha o hacia la izquierda (**asíntotas horizontales**); y **(2) Límites infinitos** ($\\lim_{x \\to a} f(x) = \\pm\\infty$), donde la función se dispara verticalmente hacia $+\\infty$ o $-\\infty$ al acercarse a un valor $x = a$ que anula únicamente al denominador (**asíntotas verticales**)."
    ],
    "prerequisites": [
      "Comportamiento del recíproco cuando el denominador crece: si $n > 0$, $\\lim_{x \\to \\pm\\infty} \\frac{c}{x^n} = 0$.",
      "Grado y coeficiente principal de un polinomio."
    ],
    "detailedExplanation": [
      "**1. Método General para Límites al Infinito ($\\frac{\\infty}{\\infty}$):** Para calcular $\\lim_{x \\to \\infty} \\frac{P(x)}{Q(x)}$, se divide cada término del numerador y del denominador entre **la mayor potencia de $x$ presente en el denominador**. Todos los términos de la forma $\\frac{k}{x^n}$ tienden a $0$. De aquí se deducen las tres reglas de los grados: **(a)** Si $\\text{grado}(P) < \\text{grado}(Q)$, el límite es $0$; **(b)** Si $\\text{grado}(P) = \\text{grado}(Q)$, el límite es el cociente de los coeficientes principales $\\frac{a_n}{b_n}$; **(c)** Si $\\text{grado}(P) > \\text{grado}(Q)$, el límite es $\\pm\\infty$.",
      "**2. Límites Infinitos (Forma $\\frac{k}{0}$ con $k \\neq 0$) y Asíntotas Verticales:** Si al evaluar en $x = a$ el numerador tiende a $k \\neq 0$ y el denominador tiende a $0$, el límite lateral es $+\\infty$ o $-\\infty$ dependiendo de la regla de los signos entre $k$ y el signo pequeño del denominador ($0^+$ o $0^-$). En ese caso, la recta vertical $x = a$ es una **asíntota vertical**.",
      "**3. Asíntotas Horizontales:** La recta horizontal $y = L$ es una **asíntota horizontal** de la gráfica de $f(x)$ si se cumple que $\\lim_{x \\to +\\infty} f(x) = L$ o bien $\\lim_{x \\to -\\infty} f(x) = L$."
    ],
    "concepts": [
      {
        "title": "1. Teorema Fundamental 1/xⁿ → 0",
        "body": "Para cualquier constante real $c$ y exponente $n > 0$: $\\lim_{x \\to \\pm\\infty} \\frac{c}{x^n} = 0$.",
        "simple": "Si el de abajo crece más rápido ($1/x^n$), por grande que sea el número fijo de arriba, el cociente siempre se aplasta a $0$."
      },
      {
        "title": "2. Regla de los Grados en Racionales (x → ∞)",
        "body": "Grado num < den $\\Rightarrow 0$. Grado num = den $\\Rightarrow \\frac{\\text{coef. principal num}}{\\text{coef. principal den}}$. Grado num > den $\\Rightarrow \\pm\\infty$.",
        "simple": "En divisiones de polinomios al infinito solo manda la potencia más grande de arriba comparada con la de abajo: si empatan en grado, divides sus coeficientes; si gana el de abajo, da $0$; si gana el de arriba, se va a $\\pm\\infty$."
      },
      {
        "title": "3. Asíntota Vertical (x = a) vs Horizontal (y = L)",
        "body": "Asíntota vertical $x = a$: donde $\\lim_{x \\to a^\\pm} f(x) = \\pm\\infty$. Asíntota horizontal $y = L$: donde $\\lim_{x \\to \\pm\\infty} f(x) = L$.",
        "simple": "Cuidado con el vocabulario: asíntota vertical es cuando $y$ explota cerca de un $x=a$ fijo; asíntota horizontal es cuando $y$ se aplana cerca de una altura fija al ir $x \\to \\pm\\infty$."
      }
    ],
    "formulas": [
      {
        "label": "Criterio de Límites al Infinito de Funciones Racionales",
        "expr": "\\lim_{x \\to \\pm\\infty} \\frac{a_n x^n + \\dots + a_0}{b_m x^m + \\dots + b_0} = \\begin{cases} 0 & \\text{si } n < m \\\\ \\frac{a_n}{b_m} & \\text{si } n = m \\\\ \\pm\\infty & \\text{si } n > m \\end{cases}",
        "note": "Si hay raíces cuadradas como √(x² + 1) cuando x → -∞, recuerda que √(x²) = |x| = -x para x < 0.",
        "simple": "Compara únicamente el mayor exponente del numerador ($n$) y el mayor del denominador ($m$): si $n < m \\to 0$; si $n = m \\to \\frac{a_n}{b_m}$; si $n > m \\to \\pm\\infty$."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Potencias Recíprocas",
        "title": "Límite al Infinito de c / xᵏ",
        "hypothesis": "Sea $c \\in \\mathbb{R}$ una constante arbitraria y sea $k > 0$ un número racional tal que $x^k$ esté definida.",
        "statement": "Se cumple $\\lim_{x \\to +\\infty} \\frac{c}{x^k} = 0$ (y si $x^k$ existe para $x < 0$, $\\lim_{x \\to -\\infty} \\frac{c}{x^k} = 0$).",
        "proofSteps": [
          "Si $c = 0$ es trivial. Si $c \\neq 0$ y dado $\\varepsilon > 0$, buscamos $M > 0$ tal que $x > M \\implies \\left|\\frac{c}{x^k}\\right| < \\varepsilon$.",
          "Despejando $x > M = \\left(\\frac{|c|}{\\varepsilon}\\right)^{1/k}$ obtenemos $x^k > \\frac{|c|}{\\varepsilon}$, equivalente a $\\frac{|c|}{x^k} < \\varepsilon$.",
          "Esto prueba rigurosamente la existencia de asíntotas horizontales al dividir por la mayor potencia del denominador. $\\blacksquare$"
        ],
        "simple": "Dividir $c$ entre mil, un millón o mil millones produce números tan cercanos a cero como quieras; en el límite vale exactamente $0$."
      }
    ],
    "simpleIntro": "Los límites al infinito miran qué altura toma la función cuando $x$ se vuelve gigantesca ($+\\infty$ o $-\\infty$), mientras los límites infinitos ven hacia dónde se dispara la gráfica ($+\\infty$ o $-\\infty$) cerca de una pared vertical prohibida.",
    "simplePrereqs": "Solo necesitas tener claro que dividir un número fijo entre un número enorme da casi cero ($\\frac{c}{x} \\to 0$), y que dividir entre un número diminuto distinto de cero dispara el tamaño hacia el infinito.",
    "detailedSimple": [
      "Cuando $x$ es gigante, los términos pequeños como $+5x - 3$ se vuelven insignificantes comparados con la mayor potencia de $x$: dividir todo entre esa potencia vuelve cero a casi todo excepto a los coeficientes líderes.",
      "Si abajo da $0$ pero arriba da distinto de cero ($k/0$), NO es cancelable: es una pared vertical (asíntota). Evaluando muy cerca por cada lado sabes si sube a $+\\infty$ o baja a $-\\infty$.",
      "Si la función se estabiliza en una altura fija $L$ cuando $x$ va a $+\\infty$ o $-\\infty$, esa recta horizontal $y = L$ actúa como tope o guía lejana."
    ]
  },
  "methods": [
    {
      "id": "dividir-mayor-potencia",
      "badge": "Forma 1 · Dividir entre mayor potencia",
      "title": "Método formal estándar: dividir arriba y abajo por $x^m$",
      "when": "Método obligatorio cuando te piden justificación completa paso a paso en examen.",
      "idea": "Divide cada término por la mayor potencia que aparece en el denominador para convertir términos chicos en $c/x^k \\to 0$.",
      "simple": "Dividiendo entre la potencia más alta del piso, casi todos los términos se vuelven $0$ y solo quedan los coeficientes principales.",
      "steps": [
        "Identifica la potencia más grande $x^m$ del denominador.",
        "Divide TODOS los términos de arriba y abajo por $x^m$.",
        "Aplica $\\lim_{x\\to\\pm\\infty} \\frac{c}{x^k} = 0$ y simplifica lo que sobrevive."
      ],
      "miniExample": "$\\lim_{x\\to\\infty}\\frac{6x^3-4x+1}{2x^3+5x^2-3} = \\lim_{x\\to\\infty}\\frac{6 - 4/x^2 + 1/x^3}{2 + 5/x - 3/x^3} = \\frac{6}{2} = 3$.",
      "moreExamples": [
        {
          "title": "Igual grado en numerador y denominador",
          "problem": "Calcula $\\lim_{x \\to \\infty} \\frac{4x^3 - 2x + 7}{5x^3 + 9x^2 - 1}$.",
          "steps": [
            "Divide arriba y abajo entre $x^3$: $\\frac{4 - 2/x^2 + 7/x^3}{5 + 9/x - 1/x^3}$.",
            "Todos los términos $k/x^n \\to 0$, quedando $\\frac{4}{5}$."
          ],
          "result": "$\\frac{4}{5}$"
        },
        {
          "title": "Denominador de mayor grado",
          "problem": "Calcula $\\lim_{x \\to \\infty} \\frac{7x^2 + 100x}{2x^3 - 5}$.",
          "steps": [
            "Divide entre $x^3$: $\\frac{7/x + 100/x^2}{2 - 5/x^3}$.",
            "Al pasar al límite queda $\\frac{0}{2} = 0$."
          ],
          "result": "$0$"
        }
      ],
      "tags": [
        "limites",
        "infinito",
        "asintotas"
      ]
    },
    {
      "id": "terminos-dominantes",
      "badge": "Forma 2 · Términos dominantes (Atajo)",
      "title": "Quedarse únicamente con el término líder arriba y abajo",
      "when": "Para resolver en 5 segundos o comprobar resultados en preguntas rápidas.",
      "idea": "Para $|x|$ gigante, $6x^3 - 4x + 1 \\approx 6x^3$ y $\\sqrt{4x^2 + 3} \\approx \\sqrt{4x^2} = 2|x|$. Compara solo los líderes.",
      "simple": "Cuando $x$ vale millones, todo lo que tiene exponente menor casi no pesa: compara solo al término más grande de arriba con el más grande de abajo.",
      "steps": [
        "Conserva solo el término de mayor potencia de arriba y el de mayor potencia de abajo (manteniendo raíces y signos).",
        "Recuerda que $\\sqrt{x^2} = |x|$ vale $+x$ si $x\\to +\\infty$ y $-x$ si $x\\to -\\infty$.",
        "Simplifica la división de los dos términos líderes."
      ],
      "miniExample": "Para $x\\to -\\infty$: $\\frac{\\sqrt{4x^2+3}}{x-1} \\approx \\frac{\\sqrt{4x^2}}{x} = \\frac{2|x|}{x} = \\frac{-2x}{x} = -2$.",
      "moreExamples": [
        {
          "title": "Atajo con radical en el denominador",
          "problem": "Evalúa $\\lim_{x \\to +\\infty} \\frac{6x - 11}{\\sqrt{9x^2 + 5x + 1}}$.",
          "steps": [
            "Conserva líderes: arriba $6x$; abajo $\\sqrt{9x^2} = 3|x| = 3x$ (ya que $x > 0$).",
            "Simplifica la razón líder: $\\frac{6x}{3x} = 2$."
          ],
          "result": "$2$"
        },
        {
          "title": "Numerador de grado superior",
          "problem": "Determina $\\lim_{x \\to +\\infty} \\frac{3x^4 - 8x^2}{x^2 + 5x}$.",
          "steps": [
            "La razón de términos dominantes es $\\frac{3x^4}{x^2} = 3x^2$.",
            "Cuando $x \\to +\\infty$, $3x^2 \\to +\\infty$."
          ],
          "result": "$+\\infty$"
        }
      ],
      "tags": [
        "limites",
        "infinito",
        "atajo"
      ]
    },
    {
      "id": "sustitucion-menos-infinito",
      "badge": "Forma 3 · Sustitución t = -x (cuando x → -∞)",
      "title": "Cambiar $x \\to -\\infty$ por $t = -x \\to +\\infty$ para no errar signos",
      "when": "Salvavidas en límites cuando $x \\to -\\infty$ con raíces cuadradas ($\\sqrt{4x^2+3}$), para jamás olvidar el menos de $|x|=-x$.",
      "idea": "Al escribir $x = -t$ con $t > 0$ ($t \\to +\\infty$), ahora $(-t)^2 = t^2$ y $\\sqrt{t^2} = +t$ sin trucos mentales ni errores de signo.",
      "simple": "Cambiando $x = -t$ trabajas solo con números positivos hacia $+\\infty$ y el signo menos sale solito en el denominador.",
      "steps": [
        "Define $t = -x$ ($x = -t$), entonces $t \\to +\\infty$ y puedes asumir $t > 0$.",
        "Reemplaza cada $x$ por $(-t)$ cuidadosamente.",
        "Resuelve en $+\\infty$ normalmente dividiendo por la mayor potencia positiva de $t$."
      ],
      "miniExample": "$\\lim_{x\\to -\\infty}\\frac{\\sqrt{4x^2+3}}{x-1} = \\lim_{t\\to +\\infty}\\frac{\\sqrt{4t^2+3}}{-t-1} = \\frac{\\sqrt{4}}{-1} = -2$.",
      "moreExamples": [
        {
          "title": "Raíz cuadrada con $x \\to -\\infty$",
          "problem": "Calcula $\\lim_{x \\to -\\infty} \\frac{2x + 3}{\\sqrt{x^2 + 4}}$.",
          "steps": [
            "Haz $t = -x \\to +\\infty$ ($x = -t$): $\\lim_{t \\to +\\infty} \\frac{-2t + 3}{\\sqrt{t^2 + 4}}$.",
            "Ahora $t > 0$, así que $\\sqrt{t^2} = +t$; la razón dominante es $\\frac{-2t}{t} = -2$."
          ],
          "result": "$-2$"
        },
        {
          "title": "Diferencia de radicales en $-\\infty$",
          "problem": "Evalúa $\\lim_{x \\to -\\infty} (\\sqrt{x^2 - 6x} + x)$.",
          "steps": [
            "Cambia $x = -t$ con $t \\to +\\infty$: $\\lim_{t \\to +\\infty} (\\sqrt{t^2 + 6t} - t)$.",
            "Multiplica por el conjugado: $\\lim_{t \\to +\\infty} \\frac{6t}{\\sqrt{t^2 + 6t} + t} = \\frac{6}{1 + 1} = 3$."
          ],
          "result": "$3$"
        }
      ],
      "tags": [
        "limites",
        "infinito",
        "radicales"
      ]
    },
    {
      "id": "inversion-uno-sobre-x",
      "badge": "Forma 4 · Inversiones u = 1/x → 0",
      "title": "Transformar un límite en el infinito en uno en $u = 0$",
      "when": "Útil cuando aparecen funciones trigonométricas o exponenciales como $x\\operatorname{sen}(1/x)$.",
      "idea": "Hacer $u = 1/x$ convierte $x \\to \\infty$ en $u \\to 0^+$.",
      "simple": "Si $x$ crece infinito, $1/x$ se achica a cero; cambiando $1/x$ por $u$ usas todas las reglas normales de límites en cero.",
      "steps": [
        "Reemplaza $x = 1/u$ con $u \\to 0$.",
        "Resuelve como límite en $0$ usando álgebra o $\\operatorname{sen}(u)/u \\to 1$."
      ],
      "miniExample": "$\\lim_{x\\to\\infty} x\\operatorname{sen}\\left(\\frac{1}{x}\\right) = \\lim_{u\\to 0^+} \\frac{\\operatorname{sen}(u)}{u} = 1$.",
      "moreExamples": [
        {
          "title": "Trigonométrica en el infinito transformada a $u \\to 0$",
          "problem": "Calcula $\\lim_{x \\to \\infty} x \\cdot \\operatorname{sen}\\left(\\frac{4}{x}\\right)$.",
          "steps": [
            "Sea $u = \\frac{1}{x} \\to 0^+$: el límite se vuelve $\\lim_{u \\to 0^+} \\frac{\\operatorname{sen}(4u)}{u}$.",
            "Multiplica y divide por $4$: $4 \\lim_{u \\to 0^+} \\frac{\\operatorname{sen}(4u)}{4u} = 4$."
          ],
          "result": "$4$"
        },
        {
          "title": "Exponencial con $1/x$ convertida a $u = 0$",
          "problem": "Evalúa $\\lim_{x \\to \\infty} x\\left(e^{3/x} - 1\\right)$.",
          "steps": [
            "Con $u = \\frac{1}{x} \\to 0^+$, queda $\\lim_{u \\to 0^+} \\frac{e^{3u} - 1}{u}$.",
            "Ajusta $3u$: $3 \\lim_{u \\to 0^+} \\frac{e^{3u} - 1}{3u} = 3$."
          ],
          "result": "$3$"
        }
      ],
      "tags": [
        "limites",
        "infinito",
        "sustitucion"
      ]
    },
    {
      "id": "test-asintotas-verticales",
      "badge": "Forma 5 · Test de signos para Asíntotas Verticales",
      "title": "Estudio de signos en $a^-$ y $a^+$ vs. cancelación de huecos",
      "when": "Para clasificar todos los ceros del denominador en funciones racionales.",
      "idea": "Factoriza primero para distinguir huecos ($0/0$) de asíntotas ($k/0$), y prueba puntos a la izquierda/derecha para ver $+\\infty$ o $-\\infty$.",
      "simple": "Primero tachas los huecos $0/0$; en los puntos donde realmente queda número entre cero, miras el signo justo a la izquierda y a la derecha.",
      "steps": [
        "Iguala el denominador a cero para hallar los candidatos.",
        "Evalúa cada candidato en el numerador: si da $0$, simplifica primero para ver si sigue anulando abajo.",
        "En los sobrevivientes ($k/0$), analiza el signo de arriba y abajo en $a \\pm 0.01$ para determinar $\\pm\\infty$."
      ],
      "miniExample": "Para $\\frac{4x-8}{x^2-9}$, en $x=3^-$ da $(+)/(-) \\to -\\infty$ y en $x=3^+$ da $(+)/(+) \\to +\\infty$.",
      "moreExamples": [
        {
          "title": "Asíntota vertical con signos opuestos",
          "problem": "Determina el comportamiento de $f(x) = \\frac{x + 2}{x - 3}$ alrededor de $x = 3$.",
          "steps": [
            "En $x = 3$, el numerador vale $5 > 0$ y el denominador vale $0$ (no se cancela: es asíntota vertical).",
            "En $3^-$: $\\frac{+}{0^-} = -\\infty$; en $3^+$: $\\frac{+}{0^+} = +\\infty$."
          ],
          "result": "AV en $x = 3$ ($-\\infty$ a izq., $+\\infty$ a der.)"
        },
        {
          "title": "Distinguir hueco vs. asíntota vertical",
          "problem": "Clasifica las singularidades de $f(x) = \\frac{x - 2}{x^2 - 4}$.",
          "steps": [
            "Factoriza $\\frac{x - 2}{(x - 2)(x + 2)} = \\frac{1}{x + 2}$ para $x \\neq 2$.",
            "En $x = 2$ se cancela el factor (hueco en $(2, \\frac{1}{4})$); en $x = -2$ queda $\\frac{1}{0}$ (asíntota vertical)."
          ],
          "result": "Hueco en $x = 2$; AV en $x = -2$"
        }
      ],
      "tags": [
        "limites",
        "asintotas",
        "signos"
      ]
    },
    {
      "id": "limites-numero-e",
      "badge": "Forma 6 · Límites con el número e",
      "title": "Límites notables de la forma $1^\\infty$ y el número $e$ ($\\lim (1 + k/n)^n = e^k$)",
      "when": "Cuando la base tiende a $1$ y el exponente tiende a $\\pm\\infty$, como $\\left(1 + \\frac{3}{x}\\right)^{2x}$ o $\\left(\\frac{x+2}{x-1}\\right)^x$.",
      "idea": "Usa el molde $\\lim_{u\\to\\infty}\\left(1 + \\frac{1}{u}\\right)^u = e$, o aplica directamente la fórmula $L = e^{\\lim g(x)[f(x) - 1]}$ cuando $f(x)\\to 1$ y $g(x)\\to\\infty$.",
      "simple": "Cuando algo muy cercano a $1$ se eleva a infinito, la respuesta es una potencia de $e$: solo multiplicas el exponente por (la base menos $1$) y le sacas su límite.",
      "steps": [
        "Confirma la indeterminación $1^\\infty$ ($f(x) \\to 1$ y $g(x) \\to \\pm\\infty$).",
        "Reescribe $f(x) = 1 + [f(x) - 1]$ o calcula $E = \\lim g(x)\\cdot(f(x) - 1)$.",
        "Concluye directamente que el límite vale $e^E$."
      ],
      "miniExample": "$\\lim_{x\\to\\infty}\\left(1 + \\frac{3}{x}\\right)^{2x} = e^{\\lim_{x\\to\\infty} 2x \\cdot \\frac{3}{x}} = e^6$.",
      "moreExamples": [
        {
          "title": "Cociente racional elevado a $x$",
          "problem": "Evalúa $\\lim_{x\\to\\infty}\\left(\\dfrac{x + 2}{x - 1}\\right)^x$.",
          "steps": [
            "Restamos $1$ a la base: $\\frac{x + 2}{x - 1} - 1 = \\frac{3}{x - 1}$.",
            "Multiplicamos por el exponente: $E = \\lim_{x\\to\\infty} \\frac{3x}{x - 1} = 3 \\implies L = e^3$."
          ],
          "result": "$e^3$"
        },
        {
          "title": "Forma $1^\\infty$ cuando $x \\to 0$",
          "problem": "Calcula $\\lim_{x\\to 0}(1 + 4x)^{1/x}$.",
          "steps": [
            "Verificamos $1^\\infty$: $E = \\lim_{x\\to 0} \\frac{1}{x} \\cdot (4x) = 4$.",
            "Por tanto el límite es $e^4$."
          ],
          "result": "$e^4$"
        }
      ],
      "tags": [
        "limites",
        "infinito",
        "numero-e"
      ]
    }
  ],
  "examples": [
    {
      "title": "Cálculo paso a paso de un límite al infinito dividiendo por la mayor potencia",
      "problem": "Determina el valor del límite al infinito: $$\\lim_{x \\to \\infty} \\frac{6x^3 - 4x + 1}{2x^3 + 5x^2 - 3}$$",
      "steps": [
        {
          "title": "Dividir numerador y denominador entre la mayor potencia del denominador (x³)",
          "math": "\\lim_{x \\to \\infty} \\frac{\\frac{6x^3}{x^3} - \\frac{4x}{x^3} + \\frac{1}{x^3}}{\\frac{2x^3}{x^3} + \\frac{5x^2}{x^3} - \\frac{3}{x^3}} = \\lim_{x \\to \\infty} \\frac{6 - \\frac{4}{x^2} + \\frac{1}{x^3}}{2 + \\frac{5}{x} - \\frac{3}{x^3}}",
          "reason": "Como x → ∞, x ≠ 0 y podemos dividir todos los términos entre x³."
        },
        {
          "title": "Aplicar que k/xⁿ → 0 cuando x → ∞",
          "math": "\\frac{6 - 0 + 0}{2 + 0 - 0} = \\frac{6}{2} = 3",
          "reason": "La función tiene una asíntota horizontal en la recta y = 3."
        }
      ],
      "simple": "Como arriba y abajo el grado máximo es $3$, dividimos todo por $x^3$; las fracciones con $x$ abajo tienden a $0$ y sobrevive únicamente $6/2 = 3$.",
      "alternativeMethods": [
        {
          "methodId": "terminos-dominantes",
          "badge": "Método 2 · Términos dominantes",
          "title": "Comparar solo los términos de mayor potencia",
          "when": "Para obtener la respuesta inmediata o comprobar.",
          "steps": [
            "Término dominante arriba: $6x^3$. Término dominante abajo: $2x^3$.",
            "Cociente de líderes: $\\lim_{x\\to\\infty} \\frac{6x^3}{2x^3} = \\frac{6}{2} = 3$."
          ],
          "result": "$3$",
          "simple": "Solo divides los coeficientes de la potencia más alta ($6x^3 / 2x^3 = 3$)."
        },
        {
          "methodId": "terminos-dominantes",
          "badge": "Método 3 · Factorización del líder",
          "title": "Factorizar $x^3$ fuera en numerador y denominador",
          "when": "Equivalente a dividir, pero deja ver visualmente la cancelación de $x^3$.",
          "steps": [
            "Extrae factor común $x^3$ tanto en el numerador como en el denominador: $\\frac{x^3(6 - 4/x^2 + 1/x^3)}{x^3(2 + 5/x - 3/x^3)}$.",
            "Cancela $x^3$ (válido para $x \\neq 0$): $\\frac{6 - 4/x^2 + 1/x^3}{2 + 5/x - 3/x^3}$.",
            "Toma el límite cuando $x \\to \\infty$: todos los términos $c/x^k \\to 0$ y resulta $\\frac{6 - 0 + 0}{2 + 0 - 0} = 3$."
          ],
          "result": "$3$",
          "simple": "Sacas factor común $x^3$ arriba y abajo, los tachas y todo lo que queda sobre $x$ se vuelve cero."
        }
      ],
      "methodId": "dividir-mayor-potencia"
    },
    {
      "title": "Determinación de asíntotas verticales y horizontales de una función racional",
      "problem": "Halla las ecuaciones de todas las asíntotas verticales y horizontales de: $$f(x) = \\frac{4x - 8}{x^2 - 9}$$",
      "steps": [
        {
          "title": "Igualar el denominador a cero para hallar las candidatas a asíntotas verticales",
          "math": "x^2 - 9 = 0 \\Rightarrow (x - 3)(x + 3) = 0 \\Rightarrow x = 3, \\quad x = -3",
          "reason": "En x = 3 y x = -3 el numerador 4x - 8 no se anula (vale 4 y -20), por lo que ambas rectas x = 3 y x = -3 son asíntotas verticales."
        },
        {
          "title": "Calcular el límite cuando x → ±∞ para la asíntota horizontal",
          "math": "\\lim_{x \\to \\pm\\infty} \\frac{4x - 8}{x^2 - 9} = 0 \\implies y = 0",
          "reason": "Como el grado del numerador (1) es menor que el del denominador (2), el límite al infinito es 0 y la recta y = 0 (eje X) es la asíntota horizontal."
        }
      ],
      "simple": "El denominador se anula en $x=3$ y $x=-3$; como ninguno anula al numerador ($4(3)-8=4$, $4(-3)-8=-20$), ambos son paredes verticales reales. Como el grado de arriba ($1$) es menor que el de abajo ($2$), en el infinito cae a $y = 0$.",
      "alternativeMethods": [
        {
          "methodId": "dividir-mayor-potencia",
          "badge": "Método 2 · Análisis de comportamiento lateral en x = ±3",
          "title": "Determinar hacia dónde apunta cada lado ($+\\infty$ o $-\\infty$) para graficar",
          "when": "Para trazar la curva con precisión cerca de las asíntotas.",
          "steps": [
            "En $x \\to 3^-$ (ej. $2.99$): $\\frac{+}{-} \\to -\\infty$; en $x \\to 3^+$ (ej. $3.01$): $\\frac{+}{+} \\to +\\infty$.",
            "En $x \\to -3^-$ (ej. $-3.01$): $\\frac{-}{+} \\to -\\infty$; en $x \\to -3^+$ (ej. $-2.99$): $\\frac{-}{-} \\to +\\infty$."
          ],
          "result": "AV: $x = 3,\\; x = -3$; AH: $y = 0$",
          "simple": "Con solo probar $2.99$ y $3.01$ sabes al instante de qué lado la gráfica sube hacia el cielo y de cuál baja al fondo."
        },
        {
          "methodId": "terminos-dominantes",
          "badge": "Método 3 · Comparación de términos dominantes en ±∞",
          "title": "Confirmar la asíntota horizontal usando $\\frac{4x}{x^2} = \\frac{4}{x}$",
          "when": "Atajo instantáneo para descartar errores al dividir por $x^2$.",
          "steps": [
            "Para $|x|$ grande, $f(x) \\approx \\frac{4x}{x^2} = \\frac{4}{x} \\xrightarrow{x\\to\\pm\\infty} 0$.",
            "Para verificar que $x=3$ y $x=-3$ NO son huecos: evalúa el numerador $4(3)-8=4\\neq 0$ y $4(-3)-8=-20\\neq 0$."
          ],
          "result": "AV: $x = \\pm 3$; AH: $y = 0$",
          "simple": "Como arriba es de grado $1$ y abajo de grado $2$, en el infinito gana el denominador cuadrático y aplasta toda la fracción a $y=0$."
        }
      ],
      "methodId": "dividir-mayor-potencia"
    },
    {
      "title": "Límite en -∞ con radical cuadrático: uso cuidadoso de √(x²) = |x|",
      "problem": "Evalúa el límite lateral horizontal cuando $x \\to -\\infty$: $$\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 3}}{x - 1}$$",
      "graphPayload": {
        "kind": "limit",
        "expr": "sqrt(4*x^2 + 3)/(x - 1)",
        "tangentX": -5
      },
      "steps": [
        {
          "title": "Factorizar x² dentro del radical y aplicar √(x²) = |x| = -x (pues x < 0)",
          "math": "\\sqrt{4x^2 + 3} = \\sqrt{x^2\\left(4 + \\frac{3}{x^2}\\right)} = |x|\\sqrt{4 + \\frac{3}{x^2}} = -x\\sqrt{4 + \\frac{3}{x^2}}",
          "reason": "Como x → -∞ implica x < 0, su valor absoluto es |x| = -x (positivo)."
        },
        {
          "title": "Dividir numerador y denominador entre x y tomar x → -∞",
          "math": "\\lim_{x \\to -\\infty} \\frac{-x\\sqrt{4 + 3/x^2}}{x(1 - 1/x)} = \\lim_{x \\to -\\infty} \\frac{-\\sqrt{4 + 3/x^2}}{1 - 1/x} = \\frac{-\\sqrt{4 + 0}}{1 - 0} = -2",
          "reason": "La curva posee dos asíntotas horizontales distintas: y = -2 hacia la izquierda e y = +2 hacia la derecha."
        }
      ],
      "simple": "Cuando $x$ es negativo gigante ($x \\to -\\infty$), sacar $\\sqrt{x^2}$ NO da $x$, sino $|x| = -x$ positivo; por eso aparece el signo menos afuera de la raíz y el límite final queda $-2$, no $+2$.",
      "alternativeMethods": [
        {
          "methodId": "dividir-mayor-potencia",
          "badge": "Método 2 · Sustitución t = -x → +∞ (Anti-errores de signo)",
          "title": "Convertir $x \\to -\\infty$ en $+\\infty$ antes de sacar factores",
          "when": "La alternativa favorita para no cometer nunca el error $\\sqrt{x^2}=x$.",
          "steps": [
            "Haz $x = -t$. Cuando $x \\to -\\infty$, entonces $t \\to +\\infty$ (con $t > 0$).",
            "Sustituye: $\\lim_{t\\to +\\infty} \\frac{\\sqrt{4(-t)^2 + 3}}{-t - 1} = \\lim_{t\\to +\\infty} \\frac{\\sqrt{4t^2 + 3}}{-(t + 1)}$.",
            "Como $t > 0$, ahora sí $\\sqrt{t^2} = t$: divide arriba y abajo por $t$ y da $\\frac{\\sqrt{4 + 0}}{-1 - 0} = -2$."
          ],
          "result": "$-2$",
          "simple": "Cambiando $x = -t$ el signo negativo ya queda visible en el denominador y jamás te equivocas con $|x|$."
        },
        {
          "methodId": "dividir-mayor-potencia",
          "badge": "Método 3 · Verificación en x = -1000",
          "title": "Chequeo numérico de signo",
          "when": "Para confirmar en 5 segundos que el resultado es negativo y cercano a $-2$.",
          "steps": [
            "En $x = -1000$: arriba $\\sqrt{4{,}000{,}003} \\approx +2000$ (la raíz cuadrada principal SIEMPRE es positiva); abajo $-1001$.",
            "Cociente: $+2000 / (-1001) \\approx -1.998 \\to -2$."
          ],
          "result": "$-2$",
          "simple": "Como una raíz cuadrada siempre es positiva y abajo $x$ es negativo, el resultado obligatoriamente tiene que ser negativo ($-2$)."
        }
      ],
      "methodId": "dividir-mayor-potencia"
    }
  ],
  "commonMistakes": [
    {
      "title": "Declarar asíntota vertical sin comprobar si el numerador también vale cero",
      "wrong": "Decir que $f(x) = \\frac{x^2 - 4}{x - 2}$ tiene asíntota vertical en $x = 2$",
      "right": "En $x = 2$ da $\\frac{0}{0}$ (se cancela $(x-2)$), por lo que en $x = 2$ hay un **hueco evitable**, no una asíntota vertical",
      "advice": "Una recta $x = a$ en una función racional es asíntota vertical solo si el factor $(x - a)$ persiste en el denominador tras simplificar la fracción.",
      "simple": "Antes de declarar asíntota vertical porque abajo dio cero, revisa arriba: si también dio cero ($0/0$), primero factoriza y cancela porque podría ser solo un hueco, no una pared infinita.",
      "methodId": "todos"
    }
  ],
  "exercises": [
    {
      "id": "lim-3-ex1",
      "level": "basico",
      "statement": "Calcula el límite al infinito de la función racional: $\\lim_{x \\to \\infty} \\frac{8x^2 - 3x + 2}{4x^2 + 7x - 1}$",
      "answer": "2",
      "alternatives": [
        "2",
        "y=2"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Al tener el mismo grado ($n = 2$) en numerador y denominador, el límite cuando $x \\to \\infty$ es el cociente de los coeficientes principales: $\\frac{8}{4} = 2$.",
      "reviewTip": "Divide entre $x^2$ o aplica el criterio de grados iguales: cociente de coeficientes de $x^2$.",
      "hints": [
        "Compara el grado del polinomio del numerador ($2$) con el grado del denominador ($2$).",
        "Cuando ambos grados son iguales, el límite cuando $x \\to \\infty$ es el cociente de sus coeficientes principales.",
        "Divide el coeficiente de $x^2$ del numerador ($8$) entre el del denominador ($4$)."
      ],
      "solutionSteps": [
        "Dividiendo entre $x^2$: $\\lim_{x \\to \\infty} \\frac{8 - 3/x + 2/x^2}{4 + 7/x - 1/x^2} = \\frac{8}{4} = 2$."
      ],
      "methodId": "dividir-mayor-potencia",
      "hintsByMethod": {
        "dividir-mayor-potencia": [
          "Compara el grado del polinomio del numerador ($2$) con el grado del denominador ($2$).",
          "Cuando ambos grados son iguales, el límite cuando $x \\to \\infty$ es el cociente de sus coeficientes principales.",
          "Divide el coeficiente de $x^2$ del numerador ($8$) entre el del denominador ($4$)."
        ],
        "terminos-dominantes": [
          "Usando el enfoque **Quedarse únicamente con el término líder arriba y abajo**: Conserva solo el término de mayor potencia de arriba y el de mayor potencia de abajo (manteniendo raíces y signos).",
          "Cuando ambos grados son iguales, el límite cuando $x \\to \\infty$ es el cociente de sus coeficientes principales.",
          "Divide el coeficiente de $x^2$ del numerador ($8$) entre el del denominador ($4$)."
        ],
        "limites-numero-e": [
          "Enfoque alternativo (**Límites con el número e**): Confirma la indeterminación $1^\\infty$ ($f(x) \\to 1$ y $g(x) \\to \\pm\\infty$).",
          "Cuando ambos grados son iguales, el límite cuando $x \\to \\infty$ es el cociente de sus coeficientes principales.",
          "Divide el coeficiente de $x^2$ del numerador ($8$) entre el del denominador ($4$)."
        ]
      }
    },
    {
      "id": "lim-3-ex2",
      "level": "intermedio",
      "statement": "Calcula el límite al infinito: $\\lim_{x \\to \\infty} \\frac{5x^2 + 9x - 1}{2x^3 - 4x + 7}$",
      "answer": "0",
      "alternatives": [
        "0"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Porque el grado del numerador ($2$) es estrictamente menor que el grado del denominador ($3$), por lo que el denominador crece mucho más rápido y el cociente tiende a $0$.",
      "reviewTip": "Divide todos los términos entre $x^3$: en el numerador quedará $\\frac{5}{x} + \\frac{9}{x^2} - \\frac{1}{x^3} \\to 0$.",
      "hints": [
        "Observa los grados: el numerador es de grado $2$ y el denominador es de grado $3$.",
        "Al dividir cada término entre la mayor potencia del denominador ($x^3$), el numerador queda $\\frac{5}{x} + \\frac{9}{x^2} - \\frac{1}{x^3}$.",
        "Cuando $x \\to \\infty$, ¿a qué valor tiende $\\frac{0}{2}$?"
      ],
      "solutionSteps": [
        "Dividiendo entre $x^3$: $\\lim_{x \\to \\infty} \\frac{5/x + 9/x^2 - 1/x^3}{2 - 4/x^2 + 7/x^3} = \\frac{0}{2} = 0$."
      ],
      "methodId": "dividir-mayor-potencia",
      "hintsByMethod": {
        "dividir-mayor-potencia": [
          "Observa los grados: el numerador es de grado $2$ y el denominador es de grado $3$.",
          "Al dividir cada término entre la mayor potencia del denominador ($x^3$), el numerador queda $\\frac{5}{x} + \\frac{9}{x^2} - \\frac{1}{x^3}$.",
          "Cuando $x \\to \\infty$, ¿a qué valor tiende $\\frac{0}{2}$?"
        ],
        "terminos-dominantes": [
          "Usando el enfoque **Quedarse únicamente con el término líder arriba y abajo**: Conserva solo el término de mayor potencia de arriba y el de mayor potencia de abajo (manteniendo raíces y signos).",
          "Al dividir cada término entre la mayor potencia del denominador ($x^3$), el numerador queda $\\frac{5}{x} + \\frac{9}{x^2} - \\frac{1}{x^3}$.",
          "Cuando $x \\to \\infty$, ¿a qué valor tiende $\\frac{0}{2}$?"
        ]
      }
    },
    {
      "id": "lim-3-ex3",
      "level": "avanzado",
      "statement": "Dada la función racional $f(x) = \\frac{x - 3}{x^2 - 7x + 12}$, encuentra el valor de $x$ donde la función tiene su única **asíntota vertical**.",
      "answer": "4",
      "alternatives": [
        "4",
        "x=4"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Al factorizar el denominador $x^2 - 7x + 12 = (x - 3)(x - 4)$, el factor $(x - 3)$ se cancela con el numerador (hueco en $x = 3$) y sobrevive únicamente $x - 4 = 0 \\Rightarrow x = 4$ como asíntota vertical.",
      "reviewTip": "Factoriza primero el denominador en $(x-3)(x-4)$ y simplifica el factor común con el numerador antes de determinar la asíntota vertical.",
      "hints": [
        "Primero factoriza el denominador $x^2 - 7x + 12 = (x - 3)(x - 4)$.",
        "Observa que el factor $(x - 3)$ también está en el numerador, por lo que en $x = 3$ hay un hueco removible, no una asíntota.",
        "La función simplificada para $x \\neq 3$ es $\\frac{1}{x - 4}$. ¿En qué valor de $x$ se anula este denominador?"
      ],
      "solutionSteps": [
        "Factorización: $f(x) = \\frac{x - 3}{(x - 3)(x - 4)} = \\frac{1}{x - 4}$ para $x \\neq 3$.",
        "En $x = 3$ hay discontinuidad evitable; la única asíntota vertical ocurre en $x - 4 = 0 \\Rightarrow x = 4$."
      ],
      "methodId": "sustitucion-menos-infinito",
      "hintsByMethod": {
        "sustitucion-menos-infinito": [
          "Primero factoriza el denominador $x^2 - 7x + 12 = (x - 3)(x - 4)$.",
          "Observa que el factor $(x - 3)$ también está en el numerador, por lo que en $x = 3$ hay un hueco removible, no una asíntota.",
          "La función simplificada para $x \\neq 3$ es $\\frac{1}{x - 4}$. ¿En qué valor de $x$ se anula este denominador?"
        ],
        "dividir-mayor-potencia": [
          "Usando el enfoque **Método formal estándar: dividir arriba y abajo por $x^m$**: Identifica la potencia más grande $x^m$ del denominador.",
          "Observa que el factor $(x - 3)$ también está en el numerador, por lo que en $x = 3$ hay un hueco removible, no una asíntota.",
          "La función simplificada para $x \\neq 3$ es $\\frac{1}{x - 4}$. ¿En qué valor de $x$ se anula este denominador?"
        ],
        "terminos-dominantes": [
          "Enfoque alternativo (**Términos dominantes (Atajo)**): Conserva solo el término de mayor potencia de arriba y el de mayor potencia de abajo (manteniendo raíces y signos).",
          "Observa que el factor $(x - 3)$ también está en el numerador, por lo que en $x = 3$ hay un hueco removible, no una asíntota.",
          "La función simplificada para $x \\neq 3$ es $\\frac{1}{x - 4}$. ¿En qué valor de $x$ se anula este denominador?"
        ]
      }
    },
    {
      "id": "lim-3-ex4",
      "level": "intermedio",
      "statement": "La concentración de nutriente en un biorreactor continuo sigue $C(t) = \\frac{18t + 40}{3t + 2}\\text{ g/L}$. Determina el valor límite de equilibrio que alcanza cuando $t \\to \\infty$.",
      "answer": "6",
      "alternatives": [
        "6"
      ],
      "placeholder": "Concentración límite...",
      "whyCorrect": "Al ser un cociente de polinomios del mismo grado ($1$), el límite cuando $t \\to \\infty$ es el cociente de coeficientes líderes: $\\frac{18}{3} = 6\\text{ g/L}$.",
      "reviewTip": "Divide numerador y denominador por la mayor potencia de $t$ en el denominador.",
      "hints": [
        "Divide todos los términos entre $t$: $\\frac{18 + 40/t}{3 + 2/t}$.",
        "Cuando $t \\to \\infty$, los términos $40/t$ y $2/t$ tienden a $0$.",
        "Divide $18$ entre $3$."
      ],
      "solutionSteps": [
        "$\\lim_{t \\to \\infty} \\frac{18 + 40/t}{3 + 2/t} = \\frac{18 + 0}{3 + 0} = 6\\text{ g/L}$."
      ],
      "methodId": "terminos-dominantes",
      "hintsByMethod": {
        "terminos-dominantes": [
          "Divide todos los términos entre $t$: $\\frac{18 + 40/t}{3 + 2/t}$.",
          "Cuando $t \\to \\infty$, los términos $40/t$ y $2/t$ tienden a $0$.",
          "Divide $18$ entre $3$."
        ],
        "dividir-mayor-potencia": [
          "Usando el enfoque **Método formal estándar: dividir arriba y abajo por $x^m$**: Identifica la potencia más grande $x^m$ del denominador.",
          "Cuando $t \\to \\infty$, los términos $40/t$ y $2/t$ tienden a $0$.",
          "Divide $18$ entre $3$."
        ],
        "sustitucion-menos-infinito": [
          "Enfoque alternativo (**Sustitución t = -x (cuando x → -∞)**): Define $t = -x$ ($x = -t$), entonces $t \\to +\\infty$ y puedes asumir $t > 0$.",
          "Cuando $t \\to \\infty$, los términos $40/t$ y $2/t$ tienden a $0$.",
          "Divide $18$ entre $3$."
        ]
      }
    },
    {
      "id": "lim-3-ex5",
      "level": "avanzado",
      "statement": "El costo promedio por circuito al producir $x$ cientos de unidades es $p(x) = \\frac{5x^2 + 30x + 120}{x^2 + 4}$ pesos. ¿A qué costo mínimo asintótico tiende cuando la producción crece sin límite ($x \\to \\infty$)?",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Costo límite...",
      "whyCorrect": "Dividiendo entre $x^2$, los términos de menor grado tienden a cero cuando $x \\to \\infty$, quedando la razón de coeficientes principales $\\frac{5}{1} = 5$.",
      "reviewTip": "Cuando grado del numerador y denominador coinciden ($x^2$), la asíntota horizontal es el cociente de coeficientes líderes.",
      "hints": [
        "Divide numerador y denominador entre $x^2$.",
        "Obtienes $\\frac{5 + 30/x + 120/x^2}{1 + 4/x^2}$.",
        "Toma el límite cuando $x \\to \\infty$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to \\infty} \\frac{5 + 30/x + 120/x^2}{1 + 4/x^2} = \\frac{5}{1} = 5$."
      ],
      "methodId": "dividir-mayor-potencia",
      "hintsByMethod": {
        "dividir-mayor-potencia": [
          "Divide numerador y denominador entre $x^2$.",
          "Obtienes $\\frac{5 + 30/x + 120/x^2}{1 + 4/x^2}$.",
          "Toma el límite cuando $x \\to \\infty$."
        ],
        "terminos-dominantes": [
          "Usando el enfoque **Quedarse únicamente con el término líder arriba y abajo**: Conserva solo el término de mayor potencia de arriba y el de mayor potencia de abajo (manteniendo raíces y signos).",
          "Obtienes $\\frac{5 + 30/x + 120/x^2}{1 + 4/x^2}$.",
          "Toma el límite cuando $x \\to \\infty$."
        ],
        "inversion-uno-sobre-x": [
          "Enfoque alternativo (**Inversiones u = 1/x → 0**): Reemplaza $x = 1/u$ con $u \\to 0$.",
          "Obtienes $\\frac{5 + 30/x + 120/x^2}{1 + 4/x^2}$.",
          "Toma el límite cuando $x \\to \\infty$."
        ]
      }
    },
    {
      "id": "lim-3-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to \\infty} \\frac{9x^3 - 4x + 1}{3x^3 + 2x^2 - 7}$$",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Ambos polinomios tienen grado $3$, así que el límite al infinito es el cociente de sus coeficientes líderes: $\\frac{9}{3} = 3$.",
      "reviewTip": "Cuando numerador y denominador tienen el mismo grado en $x \\to \\infty$, conserva solo los términos de mayor potencia.",
      "hints": [
        "Identifica el término dominante del numerador ($9x^3$) y del denominador ($3x^3$).",
        "Divide numerador y denominador entre $x^3$ para que los términos de menor grado tiendan a $0$.",
        "Simplifica $\\frac{9}{3}$."
      ],
      "solutionSteps": [
        "Identificamos los términos dominantes de mayor grado: $9x^3$ en el numerador y $3x^3$ en el denominador.",
        "Dividimos arriba y abajo entre $x^3$: $\\lim_{x \\to \\infty} \\frac{9 - 4/x^2 + 1/x^3}{3 + 2/x - 7/x^3}$.",
        "Como cada fracción $c/x^k \\to 0$ cuando $x \\to \\infty$, obtenemos $\\frac{9}{3} = 3$."
      ],
      "methodId": "terminos-dominantes",
      "hintsByMethod": {
        "terminos-dominantes": [
          "Conserva solo los términos de mayor potencia: $\\lim_{x \\to \\infty} \\frac{9x^3}{3x^3}$.",
          "Cancela $x^3$ arriba y abajo.",
          "Simplifica $\\frac{9}{3} = 3$."
        ],
        "dividir-mayor-potencia": [
          "Divide todos los términos entre $x^3$.",
          "Obtienes $\\frac{9 - 4/x^2 + 1/x^3}{3 + 2/x - 7/x^3}$.",
          "Evalúa el límite llevando $1/x^k \\to 0$: resulta $\\frac{9}{3} = 3$."
        ]
      }
    },
    {
      "id": "lim-3-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to -\\infty} \\frac{\\sqrt{9x^2 + 5}}{x - 2}$$",
      "answer": "-3",
      "alternatives": [
        "-3"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Como $x \\to -\\infty$ implica $x < 0$, se cumple $\\sqrt{x^2} = |x| = -x$, de modo que el cociente tiende a $\\frac{-3x}{x} = -3$.",
      "reviewTip": "Al sacar $x^2$ de una raíz cuadrada cuando $x \\to -\\infty$, recuerda siempre que $\\sqrt{x^2} = |x| = -x$, nunca $+x$.",
      "hints": [
        "Haz la sustitución $t = -x$ (con $x = -t$ y $t \\to +\\infty$) para evitar errores de signo.",
        "Reescribe $\\lim_{t \\to +\\infty} \\frac{\\sqrt{9t^2 + 5}}{-t - 2}$ y divide arriba y abajo entre $t > 0$.",
        "Obtienes $\\frac{\\sqrt{9 + 5/t^2}}{-1 - 2/t} \\to \\frac{3}{-1}$."
      ],
      "solutionSteps": [
        "Realizamos el cambio $t = -x$ (así $x = -t$ y $t \\to +\\infty$): $\\lim_{t \\to +\\infty} \\frac{\\sqrt{9(-t)^2 + 5}}{-t - 2} = \\lim_{t \\to +\\infty} \\frac{\\sqrt{9t^2 + 5}}{-t - 2}$.",
        "Como $t > 0$, dividimos numerador y denominador entre $t = \\sqrt{t^2}$: $\\lim_{t \\to +\\infty} \\frac{\\sqrt{9 + 5/t^2}}{-1 - 2/t}$.",
        "Evaluando cuando $t \\to +\\infty$ (con $5/t^2 \\to 0$ y $2/t \\to 0$), resulta $\\frac{\\sqrt{9}}{-1} = -3$."
      ],
      "methodId": "sustitucion-menos-infinito",
      "hintsByMethod": {
        "sustitucion-menos-infinito": [
          "Sustituye $x = -t$ con $t \\to +\\infty$: $\\frac{\\sqrt{9t^2 + 5}}{-t - 2}$.",
          "Divide arriba y abajo entre $t > 0$: $\\frac{\\sqrt{9 + 5/t^2}}{-1 - 2/t}$.",
          "Toma el límite: $\\frac{3}{-1} = -3$."
        ],
        "dividir-mayor-potencia": [
          "Factoriza $x^2$ dentro de la raíz: $\\sqrt{9x^2 + 5} = |x|\\sqrt{9 + 5/x^2}$.",
          "Como $x \\to -\\infty$ ($x < 0$), reemplaza $|x| = -x$.",
          "Cancela $x$ con el denominador $x(1 - 2/x)$ y evalúa: $-\\sqrt{9} = -3$."
        ]
      }
    },
    {
      "id": "lim-3-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to \\infty} \\left(1 + \\frac{4}{x}\\right)^{3x}$$",
      "answer": "e^12",
      "alternatives": [
        "e^12",
        "exp(12)"
      ],
      "placeholder": "Ej: e^12",
      "whyCorrect": "Reescribiendo como $\\left[\\left(1 + \\frac{4}{x}\\right)^x\\right]^3$ y usando $\\lim_{x \\to \\infty}\\left(1 + \\frac{k}{x}\\right)^x = e^k$, se obtiene $(e^4)^3 = e^{12}$.",
      "reviewTip": "En límites de la forma $1^\\infty$ con $\\left(1 + \\frac{k}{x}\\right)^{mx}$, el resultado es siempre $e^{km}$.",
      "hints": [
        "Identifica la forma indeterminada $1^\\infty$ asociada al número $e$.",
        "Agrupa el exponente: $\\left(1 + \\frac{4}{x}\\right)^{3x} = \\left[\\left(1 + \\frac{4}{x}\\right)^x\\right]^3$.",
        "Aplica $\\lim_{x \\to \\infty}\\left(1 + \\frac{4}{x}\\right)^x = e^4$ y eleva al cubo."
      ],
      "solutionSteps": [
        "Reconocemos la forma indeterminada $1^\\infty$ del límite exponencial notable $\\lim_{x \\to \\infty}\\left(1 + \\frac{k}{x}\\right)^x = e^k$.",
        "Separamos el factor $3$ del exponente por leyes de potencias: $\\lim_{x \\to \\infty}\\left[\\left(1 + \\frac{4}{x}\\right)^x\\right]^3$.",
        "Evaluamos la base interna como $e^4$ y elevamos a la potencia $3$: $(e^4)^3 = e^{12}$."
      ],
      "methodId": "limites-numero-e",
      "hintsByMethod": {
        "limites-numero-e": [
          "Reescribe $\\left(1 + \\frac{4}{x}\\right)^{3x} = \\left[\\left(1 + \\frac{4}{x}\\right)^x\\right]^3$.",
          "Usa el límite notable $\\lim_{x \\to \\infty}\\left(1 + \\frac{4}{x}\\right)^x = e^4$.",
          "Eleva al cubo: $(e^4)^3 = e^{12}$."
        ],
        "inversion-uno-sobre-x": [
          "Haz el cambio $u = \\frac{4}{x}$ (con $u \\to 0^+$ y $x = \\frac{4}{u}$).",
          "El límite se convierte en $\\lim_{u \\to 0^+}(1 + u)^{12/u} = \\lim_{u \\to 0^+}\\left[(1 + u)^{1/u}\\right]^{12}$.",
          "Como $\\lim_{u \\to 0^+}(1 + u)^{1/u} = e$, el resultado es $e^{12}$."
        ]
      }
    },
    {
      "id": "lim-3-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "dividir-mayor-potencia",
      "statement": "Calcula $$\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 6x} - x\\right)$$",
      "placeholder": "Ej: 3",
      "answer": "3",
      "alternatives": [
        "3",
        "3.0"
      ],
      "hints": [
        "Al evaluar cuando $x \\to +\\infty$ aparece la forma indeterminada $\\infty - \\infty$; multiplica y divide por el conjugado $\\sqrt{x^2 + 6x} + x$.",
        "Aplica $(a - b)(a + b) = a^2 - b^2$ en el numerador para obtener $\\dfrac{6x}{\\sqrt{x^2 + 6x} + x}$.",
        "Como $x > 0$ al tender a $+\\infty$, divide numerador y denominador entre $x = \\sqrt{x^2}$ y evalúa el límite."
      ],
      "hintsByMethod": {
        "dividir-mayor-potencia": [
          "Racionaliza multiplicando por $\\dfrac{\\sqrt{x^2 + 6x} + x}{\\sqrt{x^2 + 6x} + x}$ para pasar de $\\infty - \\infty$ a $\\frac{\\infty}{\\infty}$.",
          "Simplifica el numerador: $(x^2 + 6x) - x^2 = 6x$.",
          "Divide arriba y abajo entre $x > 0$: $\\dfrac{6}{\\sqrt{1 + 6/x} + 1} \\to \\dfrac{6}{1 + 1} = 3$."
        ],
        "inversion-uno-sobre-x": [
          "Haz el cambio de variable $t = \\frac{1}{x}$, de modo que $x \\to +\\infty \\iff t \\to 0^+$.",
          "Reescribe $\\sqrt{t^{-2} + 6t^{-1}} - t^{-1} = \\dfrac{\\sqrt{1 + 6t} - 1}{t}$ (forma $\\frac{0}{0}$).",
          "Racionaliza respecto a $t$: $\\dfrac{6}{\\sqrt{1 + 6t} + 1} \\xrightarrow{t \\to 0^+} 3$."
        ]
      },
      "solutionSteps": [
        "Identificamos la indeterminación $\\infty - \\infty$ y multiplicamos por el conjugado para $x > 0$: $\\sqrt{x^2 + 6x} - x = \\dfrac{(x^2 + 6x) - x^2}{\\sqrt{x^2 + 6x} + x} = \\dfrac{6x}{\\sqrt{x^2 + 6x} + x}$.",
        "$\\because x > 0 \\implies \\sqrt{x^2} = x$; dividimos numerador y denominador entre $x$: $\\dfrac{6x}{\\sqrt{x^2 + 6x} + x} = \\dfrac{6}{\\sqrt{1 + \\frac{6}{x}} + 1}$.",
        "Tomamos el límite cuando $x \\to +\\infty$ usando $\\lim_{x \\to +\\infty} \\frac{6}{x} = 0$: $\\lim_{x \\to +\\infty} \\dfrac{6}{\\sqrt{1 + \\frac{6}{x}} + 1} = \\dfrac{6}{\\sqrt{1 + 0} + 1} = 3$. $\\therefore$ El límite vale $3$. $\\blacksquare$"
      ],
      "whyCorrect": "Al racionalizar $\\sqrt{x^2 + 6x} - x$ resulta $\\frac{6x}{\\sqrt{x^2 + 6x} + x}$, y al dividir entre $x > 0$ converge a $\\frac{6}{1 + 1} = 3$.",
      "reviewTip": "Ante $\\infty - \\infty$ con raíces cuadradas, racionaliza primero por el conjugado y luego divide entre la mayor potencia de $x$ respetando el signo de $x$."
    },
    {
      "id": "lim-3-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "limites-numero-e",
      "statement": "Calcula el valor exacto del límite (en términos de $e$): $$\\lim_{x \\to +\\infty} \\left(\\frac{x + 3}{x - 2}\\right)^{2x}$$",
      "placeholder": "Ej: e^10",
      "answer": "e^10",
      "alternatives": [
        "exp(10)",
        "e^(10)"
      ],
      "hints": [
        "Verifica que la base tiende a $1$ y el exponente a $+\\infty$, por lo que es una indeterminación de tipo $1^\\infty$.",
        "Realiza división polinomial en la base: $\\dfrac{x + 3}{x - 2} = 1 + \\dfrac{5}{x - 2}$.",
        "Aplica la fórmula exponencial $\\lim [f(x)]^{g(x)} = \\exp\\!\\left(\\lim g(x)[f(x) - 1]\\right)$ o haz el cambio $u = \\frac{x - 2}{5}$."
      ],
      "hintsByMethod": {
        "limites-numero-e": [
          "Reescribe la base como $1 + \\dfrac{5}{x - 2}$ para acercarla al patrón clásico $\\left(1 + \\frac{1}{u}\\right)^u \\to e$.",
          "Multiplica y divide el exponente $2x$ por $\\frac{x - 2}{5}$: $\\left[\\left(1 + \\frac{5}{x - 2}\\right)^{\\frac{x - 2}{5}}\\right]^{\\frac{10x}{x - 2}}$.",
          "El corchete tiende a $e$ y el exponente externo $\\frac{10x}{x - 2} \\to 10$, dando $e^{10}$."
        ],
        "dividir-mayor-potencia": [
          "Para la forma $1^\\infty$, calcula el exponente límite $K = \\lim_{x \\to +\\infty} 2x\\left(\\dfrac{x + 3}{x - 2} - 1\\right)$.",
          "Simplifica la fracción: $2x \\cdot \\dfrac{5}{x - 2} = \\dfrac{10x}{x - 2}$.",
          "Divide arriba y abajo entre $x$ para obtener $K = 10$, y concluye $e^{10}$."
        ]
      },
      "solutionSteps": [
        "$\\because \\lim_{x \\to +\\infty} \\frac{x + 3}{x - 2} = 1$ y $\\lim_{x \\to +\\infty} 2x = +\\infty$, tenemos una forma indeterminada $1^\\infty$.",
        "Reescribimos la base para $x > 2$: $\\dfrac{x + 3}{x - 2} = \\dfrac{(x - 2) + 5}{x - 2} = 1 + \\dfrac{5}{x - 2}$, y ajustamos el exponente: $\\left(1 + \\dfrac{5}{x - 2}\\right)^{2x} = \\left[\\left(1 + \\dfrac{5}{x - 2}\\right)^{\\frac{x - 2}{5}}\\right]^{\\frac{10x}{x - 2}}$.",
        "Sea $u = \\frac{x - 2}{5}$; cuando $x \\to +\\infty \\iff u \\to +\\infty$, luego $\\lim_{u \\to +\\infty} \\left(1 + \\frac{1}{u}\\right)^u = e$, mientras que $\\lim_{x \\to +\\infty} \\frac{10x}{x - 2} = \\lim_{x \\to +\\infty} \\frac{10}{1 - 2/x} = 10$.",
        "$\\therefore$ Por continuidad de la potencia exponencial, $\\lim_{x \\to +\\infty} \\left(\\frac{x + 3}{x - 2}\\right)^{2x} = e^{10}$. $\\blacksquare$"
      ],
      "whyCorrect": "Al reescribir $\\frac{x + 3}{x - 2} = 1 + \\frac{5}{x - 2}$, el límite del exponente equivalente $2x \\cdot \\frac{5}{x - 2}$ es $10$, por lo que el límite vale $e^{10}$.",
      "reviewTip": "En toda forma $1^\\infty$ con cociente racional, escribe primero la base como $1 + \\frac{r}{q(x)}$ y calcula $\\lim g(x)\\cdot\\frac{r}{q(x)}$."
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el límite lateral $\\lim_{x \\to 2^+} \\frac{5}{x - 2}$?",
      "options": [
        "$+\\infty$",
        "$-\\infty$",
        "$0$",
        "$5$"
      ],
      "correctIndex": 0,
      "explanation": "Cuando $x \\to 2^+$, $x$ es ligeramente mayor que $2$ ($x - 2 \\to 0^+$ positivo). Como el numerador $5 > 0$, el cociente $\\frac{5}{0^+}$ diverge a $+\\infty$.",
      "methodId": "dividir-mayor-potencia"
    },
    {
      "question": "¿Cuál es la ecuación de la asíntota horizontal de $f(x) = \\frac{9x - 4}{3x + 2}$?",
      "options": [
        "$y = 3$",
        "$x = 3$",
        "$y = -2$",
        "$y = 0$"
      ],
      "correctIndex": 0,
      "explanation": "Calculando $\\lim_{x \\to \\pm\\infty} \\frac{9x - 4}{3x + 2} = \\frac{9}{3} = 3$, la asíntota horizontal es la recta $y = 3$.",
      "methodId": "sustitucion-menos-infinito"
    },
    {
      "methodId": "sustitucion-menos-infinito",
      "question": "Cuando $x \\to -\\infty$, ¿a qué equivale exactamente $\\sqrt{x^2}$?",
      "options": [
        "$x$",
        "$-x$ (porque $|x| = -x$ si $x < 0$)",
        "$x^2$",
        "$-x^2$"
      ],
      "correctIndex": 1,
      "explanation": "Siempre se cumple $\\sqrt{x^2} = |x|$. Como $x$ es negativo al tender a $-\\infty$, $|x| = -x > 0$."
    },
    {
      "methodId": "limites-numero-e",
      "question": "¿Cuál es el valor exacto del límite notable $\\lim_{x\\to\\infty}\\left(1 + \\frac{4}{x}\\right)^x$?",
      "options": [
        "$4e$",
        "$1$",
        "$e^4$",
        "$e^{1/4}$"
      ],
      "correctIndex": 2,
      "explanation": "Por la forma $1^\\infty$: $\\lim_{x\\to\\infty}(1 + k/x)^x = e^k$, aquí $k = 4 \\implies e^4$."
    }
  ]
});
})(window.MatInteractiva);
