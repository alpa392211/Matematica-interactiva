/* ==========================================================================
   MATETIC - Tema Autónomo: Trigonometría — Identidades Trigonométricas para el Cálculo y Ley de Cosenos
   Archivo: js/data/topics/trig-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('trigonometria', {
  "id": "trig-2",
  "title": "Identidades Trigonométricas para el Cálculo y Ley de Cosenos",
  "summary": "Identidades pitagóricas, ángulo doble, reducción de potencias para integrales y resolución de triángulos.",
  "graphPreset": "sin(2*x)",
  "interactiveGraph": {
    "mode": "general",
    "title": "Identidad del Ángulo Doble y Pitagórica",
    "description": "Compara $\\operatorname{sen}(2x)$ con $2\\operatorname{sen}(x)\\cos(x)$, o verifica que $\\operatorname{sen}^2(x) + \\cos^2(x)$ es la recta constante $y = 1$.",
    "fnExpr": "sin(2*x)",
    "initialX0": 0.785,
    "presets": [
      {
        "label": "$\\operatorname{sen}(2x)$",
        "expr": "sin(2*x)",
        "x0": 0.785
      },
      {
        "label": "$\\operatorname{sen}^2(x) + \\cos^2(x) = 1$",
        "expr": "sin(x)^2 + cos(x)^2",
        "x0": 1
      }
    ]
  },
  "theory": {
    "intro": [
      "Las **identidades trigonométricas** permiten transformar expresiones complejas en otras equivalentes mucho más sencillas de limitar, derivar o integrar.",
      "Por ejemplo, para integrar $\\int \\operatorname{sen}^2(x)\\,dx$ o resolver el límite $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2}$, es indispensable utilizar las identidades pitagóricas y las del ángulo doble."
    ],
    "prerequisites": [
      "Definición de las razones trigonométricas en el círculo unitario.",
      "Factorización de expresiones algebraicas."
    ],
    "detailedExplanation": [
      "Aplicando el Teorema de Pitágoras en el círculo unitario ($x = \\cos(\\theta), y = \\operatorname{sen}(\\theta), r = 1$) se obtiene la **Identidad Pitagórica Fundamental**: $\\operatorname{sen}^2(\\theta) + \\cos^2(\\theta) = 1$. Dividiendo toda la ecuación entre $\\cos^2(\\theta)$ resulta $1 + \\tan^2(\\theta) = \\sec^2(\\theta)$.",
      "De las fórmulas del coseno del ángulo doble $\\cos(2\\theta) = \\cos^2(\\theta) - \\operatorname{sen}^2(\\theta)$ se deducen las **fórmulas de reducción de potencia**: $\\operatorname{sen}^2(\\theta) = \\frac{1 - \\cos(2\\theta)}{2}$ y $\\cos^2(\\theta) = \\frac{1 + \\cos(2\\theta)}{2}$."
    ],
    "concepts": [
      {
        "title": "1. Identidades Pitagóricas",
        "body": "$\\operatorname{sen}^2(\\theta) + \\cos^2(\\theta) = 1 \\iff 1 - \\cos^2(\\theta) = \\operatorname{sen}^2(\\theta)$, y además $1 + \\tan^2(\\theta) = \\sec^2(\\theta)$.",
        "simple": "Si ves cuadrados con $1$ cerca (como $1 - \\cos^2$ o $\\tan^2 + 1$), casi siempre se reducen a una sola función gracias a Pitágoras."
      },
      {
        "title": "2. Identidades del Ángulo Doble",
        "body": "$\\operatorname{sen}(2\\theta) = 2\\operatorname{sen}(\\theta)\\cos(\\theta)$ y $\\cos(2\\theta) = \\cos^2(\\theta) - \\operatorname{sen}^2(\\theta) = 1 - 2\\operatorname{sen}^2(\\theta)$.",
        "simple": "Para doblar o partir ángulos a la mitad, usa $\\operatorname{sen}(2\\theta) = 2\\operatorname{sen}\\theta\\cos\\theta$ y $\\cos(2\\theta)$ en sus tres versiones."
      },
      {
        "title": "3. Ley de los Cosenos",
        "body": "Para cualquier triángulo de lados $a, b, c$: $c^2 = a^2 + b^2 - 2ab\\cos(C)$.",
        "simple": "La Ley de Cosenos es el Teorema de Pitágoras corregido cuando el triángulo no tiene esquina recta de $90^\\circ$."
      }
    ],
    "formulas": [
      {
        "label": "Identidades Pitagóricas y del Ángulo Doble",
        "expr": "\\operatorname{sen}^2(\\theta) + \\cos^2(\\theta) = 1 \\quad ; \\quad 1 + \\tan^2(\\theta) = \\sec^2(\\theta) \\quad ; \\quad \\operatorname{sen}(2\\theta) = 2\\operatorname{sen}(\\theta)\\cos(\\theta)",
        "note": "Válidas para todo θ ∈ ℝ (en 1 + tan²(θ) = sec²(θ) se requiere cos(θ) ≠ 0).",
        "simple": "$\\operatorname{sen}^2 + \\cos^2 = 1$ es la madre de todas: cambiándole de lado un término o dividiendo entre $\\cos^2$ obtienes todas las demás."
      }
    ],
    "theorems": [
      {
        "badge": "Identidad Fundamental",
        "title": "Demostración de las Identidades Pitagóricas desde el Círculo Unitario",
        "hypothesis": "Para todo $\\theta \\in \\mathbb{R}$, el punto $P(\\cos\\theta, \\operatorname{sen}\\theta)$ yace sobre la circunferencia $x^2 + y^2 = 1$.",
        "statement": "$\\operatorname{sen}^2(\\theta) + \\cos^2(\\theta) = 1$; además, si $\\cos(\\theta) \\neq 0$, entonces $1 + \\tan^2(\\theta) = \\sec^2(\\theta)$.",
        "proofSteps": [
          "Sustituyendo $x = \\cos\\theta$ e $y = \\operatorname{sen}\\theta$ en la ecuación del círculo unitario $x^2 + y^2 = 1$ obtenemos de inmediato $\\cos^2(\\theta) + \\operatorname{sen}^2(\\theta) = 1$.",
          "Dividiendo ambos miembros entre $\\cos^2(\\theta) \\neq 0$ resulta $\\frac{\\cos^2(\\theta)}{\\cos^2(\\theta)} + \\frac{\\operatorname{sen}^2(\\theta)}{\\cos^2(\\theta)} = \\frac{1}{\\cos^2(\\theta)}$, es decir, $1 + \\tan^2(\\theta) = \\sec^2(\\theta)$. $\\blacksquare$"
        ],
        "simple": "Cada punto del círculo tiene coordenadas $(\\cos\\theta, \\operatorname{sen}\\theta)$ a distancia $1$ del origen, así que sus cuadrados siempre tienen que sumar $1$."
      }
    ],
    "simpleIntro": "Las identidades trigonométricas te permiten disfrazar una expresión difícil con otra equivalente más fácil para resolver límites, derivadas o integrales como $\\int \\operatorname{sen}^2(x)\\,dx$.",
    "simplePrereqs": "Necesitas tener a la mano $\\operatorname{sen}^2 + \\cos^2 = 1$, cómo se definen $\\tan, \\sec, \\csc, \\cot$ y algo de factorización algebraica.",
    "detailedSimple": [
      "Toda identidad pitagórica sale del mismo dibujo del círculo unitario: si divides $\\operatorname{sen}^2+\\cos^2=1$ entre $\\cos^2$ aparece la fórmula con tangente y secante.",
      "Las identidades de ángulo doble y reducción de potencia son la llave maestra para quitar cuadrados $\\operatorname{sen}^2$ y $\\cos^2$ dentro de una integral."
    ]
  },
  "methods": [
    {
      "id": "todo-senos-cosenos",
      "badge": "Forma 1 · Todo a senos y cosenos",
      "title": "Traducir $\\tan, \\cot, \\sec, \\csc$ a senos y cosenos",
      "when": "Estrategia infalible cuando te atascas simplificando o demostrando una identidad trigonométrica.",
      "idea": "Convierte todo a solo dos letras ($\\operatorname{sen}$ y $\\cos$), suma fracciones y busca factores que se cancelen.",
      "simple": "Si no sabes por dónde entrar, pasar todo a $\\operatorname{sen}$ y $\\cos$ convierte un enredo de seis funciones en álgebra con solo dos letras.",
      "steps": [
        "Reemplaza $\\tan = \\frac{\\operatorname{sen}}{\\cos}$, $\\sec = \\frac{1}{\\cos}$, $\\csc = \\frac{1}{\\operatorname{sen}}$, $\\cot = \\frac{\\cos}{\\operatorname{sen}}$.",
        "Suma fracciones buscando un denominador común.",
        "Usa $\\operatorname{sen}^2 + \\cos^2 = 1$ para comprimir el numerador y simplificar."
      ],
      "miniExample": "$\\tan x + \\cot x = \\frac{\\operatorname{sen} x}{\\cos x} + \\frac{\\cos x}{\\operatorname{sen} x} = \\frac{\\operatorname{sen}^2 x + \\cos^2 x}{\\operatorname{sen} x\\cos x} = \\frac{1}{\\operatorname{sen} x\\cos x} = \\sec x\\csc x$.",
      "moreExamples": [
        {
          "title": "Simplificar producto trigonométrico",
          "problem": "Simplifica $\\tan x \\cdot \\cos x \\cdot \\csc x$.",
          "steps": [
            "Traduce a senos y cosenos: $\\frac{\\operatorname{sen}x}{\\cos x} \\cdot \\cos x \\cdot \\frac{1}{\\operatorname{sen}x}$.",
            "Cancela $\\cos x$ y $\\operatorname{sen}x$."
          ],
          "result": "$1$"
        },
        {
          "title": "Suma de tangente y cotangente",
          "problem": "Demuestra que $\\tan x + \\cot x = \\sec x \\csc x$.",
          "steps": [
            "Escribe $\\frac{\\operatorname{sen}x}{\\cos x} + \\frac{\\cos x}{\\operatorname{sen}x} = \\frac{\\operatorname{sen}^2 x + \\cos^2 x}{\\operatorname{sen}x\\cos x}$.",
            "Usa $\\operatorname{sen}^2 x + \\cos^2 x = 1$ para obtener $\\frac{1}{\\cos x} \\cdot \\frac{1}{\\operatorname{sen}x} = \\sec x \\csc x$."
          ],
          "result": "$\\sec x \\csc x$"
        }
      ],
      "tags": [
        "trigonometria",
        "identidades"
      ]
    },
    {
      "id": "algebra-trigonometrica",
      "badge": "Forma 2 · Algebraica sobre trigonometría",
      "title": "Factorización y conjugado trigonométrico ($1 - \\cos^2\\theta$)",
      "when": "Cuando ves expresiones del estilo $\\frac{1 - \\cos x}{\\operatorname{sen} x}$ o $\\frac{\\operatorname{sen}^2 x}{1 - \\cos x}$.",
      "idea": "Trata $\\operatorname{sen}^2 x = 1 - \\cos^2 x = (1 - \\cos x)(1 + \\cos x)$ para cancelar factores o multiplica por el conjugado.",
      "simple": "Usar diferencia de cuadrados sobre $1 - \\cos^2 x$ destraba muchísimos ejercicios tanto aquí como en límites.",
      "steps": [
        "Cambia $1 - \\cos^2$ por $\\operatorname{sen}^2$ (o al revés).",
        "Factoriza la diferencia de cuadrados en dos paréntesis.",
        "Cancela el paréntesis repetido arriba y abajo."
      ],
      "miniExample": "$\\frac{\\operatorname{sen}^2 x}{1 - \\cos x} = \\frac{(1 - \\cos x)(1 + \\cos x)}{1 - \\cos x} = 1 + \\cos x \\; (\\cos x \\neq 1)$.",
      "moreExamples": [
        {
          "title": "Conjugado trigonométrico en el denominador",
          "problem": "Simplifica $\\frac{\\operatorname{sen}^2 x}{1 - \\cos x}$ para $\\cos x \\neq 1$.",
          "steps": [
            "Sustituye $\\operatorname{sen}^2 x = 1 - \\cos^2 x = (1 - \\cos x)(1 + \\cos x)$.",
            "Cancela $(1 - \\cos x)$ arriba y abajo."
          ],
          "result": "$1 + \\cos x$"
        },
        {
          "title": "Diferencia de cuartas potencias",
          "problem": "Simplifica $\\cos^4 x - \\operatorname{sen}^4 x$.",
          "steps": [
            "Factoriza como diferencia de cuadrados: $(\\cos^2 x - \\operatorname{sen}^2 x)(\\cos^2 x + \\operatorname{sen}^2 x)$.",
            "Como el segundo factor vale $1$, queda $\\cos^2 x - \\operatorname{sen}^2 x = \\cos(2x)$."
          ],
          "result": "$\\cos(2x)$"
        }
      ],
      "tags": [
        "trigonometria",
        "identidades",
        "conjugado"
      ]
    },
    {
      "id": "sustitucion-trig",
      "badge": "Forma 3 · Sustitución tipo u = cos(x)",
      "title": "Resolver ecuaciones trigonométricas como polinomios cuadráticos",
      "when": "Cuando aparece mezclada una razón al cuadrado con otra de grado $1$.",
      "idea": "Homogeneiza toda la ecuación en una sola función (ej. cambia $\\cos(2x)$ a $2\\cos^2 x - 1$), haz $u = \\cos x$, resuelve la cuadrática y halla los ángulos.",
      "simple": "Cambia $\\cos(x)$ por una letra común $u$, resuelve como en secundaria y al final regresa de $u$ al ángulo.",
      "steps": [
        "Aplica identidades hasta dejar solo una función trigonométrica.",
        "Resuelve como ecuación algebraica en $u$.",
        "Busca todos los ángulos de $[0, 2\\pi)$ que cumplen cada valor posible de $u$."
      ],
      "miniExample": "Si $u = \\cos x$ da $u=1/2$, buscas qué ángulos en $360^\\circ$ tienen coseno $+1/2$: $x = \\pi/3$ y $5\\pi/3$.",
      "moreExamples": [
        {
          "title": "Ecuación cuadrática en $\\operatorname{sen}x$",
          "problem": "Resuelve $2\\operatorname{sen}^2 x - \\operatorname{sen}x - 1 = 0$ en $[0, 2\\pi)$.",
          "steps": [
            "Con $u = \\operatorname{sen}x$: $2u^2 - u - 1 = (2u + 1)(u - 1) = 0 \\Rightarrow u = 1$ o $u = -\\frac{1}{2}$.",
            "Encuentra los ángulos en $[0, 2\\pi)$: $x = \\frac{\\pi}{2},\\; \\frac{7\\pi}{6},\\; \\frac{11\\pi}{6}$."
          ],
          "result": "$x \\in \\left\\{\\frac{\\pi}{2},\\; \\frac{7\\pi}{6},\\; \\frac{11\\pi}{6}\\right\\}$"
        },
        {
          "title": "Convertir a una sola razón antes de sustituir",
          "problem": "Resuelve $\\operatorname{sen}^2 x + \\cos x = 1$ en $[0, 2\\pi)$.",
          "steps": [
            "Reemplaza $\\operatorname{sen}^2 x = 1 - \\cos^2 x$: $1 - \\cos^2 x + \\cos x = 1 \\Rightarrow \\cos x(1 - \\cos x) = 0$.",
            "De $\\cos x = 0$ salen $\\frac{\\pi}{2}, \\frac{3\\pi}{2}$ y de $\\cos x = 1$ sale $0$."
          ],
          "result": "$x \\in \\left\\{0,\\; \\frac{\\pi}{2},\\; \\frac{3\\pi}{2}\\right\\}$"
        }
      ],
      "tags": [
        "trigonometria",
        "ecuaciones"
      ]
    },
    {
      "id": "ley-senos-caso-ambiguo",
      "badge": "Forma 4 · Ley de Senos y caso ambiguo",
      "title": "Ley de Senos ($\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$) y análisis del caso ambiguo (LLA)",
      "when": "En triángulos oblicuángulos donde conoces una pareja lado–ángulo opuesto (AAL, ALA o LLA).",
      "idea": "Usa $\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$. En el caso LLA recuerda que $\\sin B = k$ admite dos ángulos suplementarios ($B_1$ y $B_2 = 180^\\circ - B_1$) si $A + B_2 < 180^\\circ$.",
      "simple": "Emparejas cada lado con el seno del ángulo que tiene enfrente. Si buscas un ángulo con $\\arcsin$, revisa siempre si $180^\\circ - B$ también cabe en el triángulo.",
      "steps": [
        "Identifica la razón completa conocida $\\frac{a}{\\sin A}$.",
        "Despeja el lado o seno faltante con regla de tres proporcional.",
        "Si hallaste un ángulo agudo $B_1$, comprueba si $B_2 = 180^\\circ - B_1$ cumple $A + B_2 < 180^\\circ$ (dos triángulos posibles)."
      ],
      "miniExample": "Si $A = 30^\\circ, a = 6, b = 10$: $\\sin B = \\frac{10\\sin 30^\\circ}{6} = \\frac{5}{6} \\approx 0.833 \\Rightarrow B_1 \\approx 56.4^\\circ$ o $B_2 \\approx 123.6^\\circ$ (ambos válidos porque $30^\\circ + 123.6^\\circ < 180^\\circ$).",
      "moreExamples": [
        {
          "title": "Caso directo ALA (solución única)",
          "problem": "En un triángulo con $A = 45^\\circ$, $B = 60^\\circ$ y $a = 8$, halla el lado $b$.",
          "steps": [
            "Planteamos $\\frac{b}{\\sin 60^\\circ} = \\frac{8}{\\sin 45^\\circ}$.",
            "Despejamos: $b = 8 \\cdot \\frac{\\sqrt{3}/2}{\\sqrt{2}/2} = 8\\frac{\\sqrt{3}}{\\sqrt{2}} = 4\\sqrt{6}$."
          ],
          "result": "$b = 4\\sqrt{6} \\approx 9.80$"
        },
        {
          "title": "Caso sin triángulo posible",
          "problem": "Comprueba si existe triángulo con $A = 30^\\circ$, $a = 3$ y $b = 10$.",
          "steps": [
            "Calculamos $\\sin B = \\frac{10\\sin 30^\\circ}{3} = \\frac{5}{3} > 1$.",
            "Como el seno nunca supera $1$, el lado $a$ es demasiado corto para cerrar el triángulo."
          ],
          "result": "Sin solución (triángulo imposible)"
        }
      ],
      "tags": [
        "trigonometria",
        "ley-senos",
        "triangulos"
      ]
    },
    {
      "id": "suma-angulo-doble-producto",
      "badge": "Forma 5 · Suma, ángulo doble y producto",
      "title": "Fórmulas de suma/resta, ángulo doble y reducción de potencias (producto a suma)",
      "when": "Al simplificar $\\sin(2x)$, integrar $\\sin^2 x$ o $\\cos^2 x$, o hallar valores exactos como $\\cos(75^\\circ)$.",
      "idea": "Convierte ángulos compuestos con $\\sin(A\\pm B)$, $\\cos(A\\pm B)$ y baja cuadrados con $\\sin^2 x = \\frac{1 - \\cos(2x)}{2}$ y $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$.",
      "simple": "Cuando veas $\\sin^2 x$ o $\\cos^2 x$ (sobre todo en integrales), cámbialos por $\\cos(2x)$: así desaparece el exponente $2$ y se integra en un segundo.",
      "steps": [
        "Para valores como $15^\\circ$ o $75^\\circ$, sepáralos en notables ($45^\\circ \\pm 30^\\circ$).",
        "Para productos $\\sin A \\cos B$ usa producto-a-suma: $\\sin A \\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)]$.",
        "Para cuadrados usa las identidades de ángulo doble/medio."
      ],
      "miniExample": "$\\cos(75^\\circ) = \\cos(45^\\circ + 30^\\circ) = \\frac{\\sqrt{2}}{2}\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2}\\frac{1}{2} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$.",
      "moreExamples": [
        {
          "title": "Ecuación usando ángulo doble",
          "problem": "Resuelve $\\sin(2x) = \\cos(x)$ en $[0, \\pi]$.",
          "steps": [
            "Sustituimos $\\sin(2x) = 2\\sin x \\cos x$: $2\\sin x \\cos x - \\cos x = 0 \\implies \\cos x(2\\sin x - 1) = 0$.",
            "De $\\cos x = 0$ sale $x = \\frac{\\pi}{2}$; de $\\sin x = \\frac{1}{2}$ salen $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$."
          ],
          "result": "$x \\in \\left\\{\\frac{\\pi}{6},\\; \\frac{\\pi}{2},\\; \\frac{5\\pi}{6}\\right\\}$"
        },
        {
          "title": "Reducción de potencia para Cálculo",
          "problem": "Reescribe $4\\sin^2(3x)$ sin potencias.",
          "steps": [
            "Aplicamos $\\sin^2 u = \\frac{1 - \\cos(2u)}{2}$ con $u = 3x$.",
            "$4\\sin^2(3x) = 4\\cdot\\frac{1 - \\cos(6x)}{2} = 2 - 2\\cos(6x)$."
          ],
          "result": "$2 - 2\\cos(6x)$"
        }
      ],
      "tags": [
        "trigonometria",
        "identidades",
        "angulo-doble"
      ]
    }
  ],
  "examples": [
    {
      "title": "Simplificación trigonométrica mediante identidad pitagórica",
      "problem": "Simplifica la expresión para $\\cos(x) \\neq 1$: $$\\frac{\\operatorname{sen}^2(x)}{1 - \\cos(x)}$$",
      "steps": [
        {
          "title": "Sustituir sen²(x) = 1 - cos²(x) en el numerador",
          "math": "\\frac{1 - \\cos^2(x)}{1 - \\cos(x)}",
          "reason": "Despejamos sen²(x) de la identidad pitagórica fundamental."
        },
        {
          "title": "Factorizar el numerador como diferencia de cuadrados y cancelar (cos(x) ≠ 1)",
          "math": "\\frac{(1 - \\cos(x))(1 + \\cos(x))}{1 - \\cos(x)} = 1 + \\cos(x) \\quad (\\cos(x) \\neq 1)",
          "reason": "Como 1 - cos²(x) = (1 - cos(x))(1 + cos(x)) y cos(x) ≠ 1, la cancelación del denominador es válida."
        }
      ],
      "simple": "Cambiamos $\\operatorname{sen}^2 x$ por $1 - \\cos^2 x$ y lo factorizamos como resta de cuadrados; así aparece $(1 - \\cos x)$ arriba y cancela exactamente al $(1 - \\cos x)$ de abajo.",
      "alternativeMethods": [
        {
          "methodId": "algebra-trigonometrica",
          "badge": "Método 2 · Multiplicar por el conjugado (1 + cos x)",
          "title": "Racionalizar trigonométricamente el denominador",
          "when": "Alternativa cuando ves $1 - \\cos x$ en el denominador.",
          "steps": [
            "Multiplica arriba y abajo por $(1 + \\cos x)$: $\\frac{\\operatorname{sen}^2(x)(1 + \\cos x)}{(1 - \\cos x)(1 + \\cos x)}$.",
            "El denominador se vuelve $1 - \\cos^2(x) = \\operatorname{sen}^2(x)$.",
            "Cancela $\\operatorname{sen}^2(x)$ y queda directo $1 + \\cos(x)$."
          ],
          "result": "$1 + \\cos(x)$",
          "simple": "Multiplicando por el conjugado $1+\\cos x$ aparece $\\operatorname{sen}^2 x$ abajo para tachar al de arriba."
        }
      ],
      "methodId": "algebra-trigonometrica"
    },
    {
      "title": "Cálculo del tercer lado mediante Ley de los Cosenos",
      "problem": "En un triángulo se conocen dos lados $a = 5\\text{ cm}$, $b = 8\\text{ cm}$ y el ángulo comprendido $C = 60^\\circ$ ($\\pi/3$). Halla el lado opuesto $c$.",
      "steps": [
        {
          "title": "Aplicar la Ley de los Cosenos c² = a² + b² - 2ab cos(C)",
          "math": "c^2 = 5^2 + 8^2 - 2(5)(8)\\cos(60^\\circ) = 25 + 64 - 80\\left(\\frac{1}{2}\\right) = 89 - 40 = 49",
          "reason": "Recordamos el valor exacto cos(60°) = 1/2."
        },
        {
          "title": "Extraer la raíz positiva para obtener la longitud c",
          "math": "c = \\sqrt{49} = 7\\text{ cm}",
          "reason": "Como c es una longitud, tomamos la raíz positiva: c = 7 cm."
        }
      ],
      "simple": "Como conocemos dos lados y el ángulo justo entre ellos ($60^\\circ$), metemos los datos en la Ley de Cosenos ($c^2 = a^2 + b^2 - 2ab\\cos C$); como $\\cos 60^\\circ = 1/2$, el $2$ se cancela dejando $c=7$.",
      "alternativeMethods": [
        {
          "methodId": "todo-senos-cosenos",
          "badge": "Método 2 · Altura perpendicular + Pitágoras",
          "title": "Dividir el triángulo en dos rectángulos sin fórmula",
          "when": "Si olvidaste la Ley de Cosenos y el ángulo es notable ($30^\\circ, 45^\\circ, 60^\\circ$).",
          "steps": [
            "Toma $b=8$ como base horizontal y baja una altura $h$ desde el extremo de $a=5$.",
            "Sombra de $a$ sobre la base: $5\\cos(60^\\circ) = 2.5$; altura $h = 5\\operatorname{sen}(60^\\circ) = \\frac{5\\sqrt{3}}{2}$.",
            "Base sobrante a la derecha: $8 - 2.5 = 5.5$. Por Pitágoras: $c = \\sqrt{5.5^2 + (\\frac{5\\sqrt{3}}{2})^2} = \\sqrt{30.25 + 18.75} = \\sqrt{49} = 7$."
          ],
          "result": "$c = 7\\text{ cm}$",
          "simple": "Bajando una altura divides el triángulo en dos rectángulos comunes y sacas el tercer lado con puro Pitágoras."
        }
      ],
      "methodId": "todo-senos-cosenos"
    },
    {
      "title": "Ecuación trigonométrica de segundo grado e identidad del ángulo doble",
      "problem": "Resuelve exactamente todas las soluciones en $[0, 2\\pi)$ de la ecuación: $$\\cos(2x) + \\cos(x) = 0$$",
      "steps": [
        {
          "title": "Sustituir la identidad cos(2x) = 2cos²(x) - 1 para igualar argumentos",
          "math": "2\\cos^2(x) + \\cos(x) - 1 = 0 \\implies (2\\cos(x) - 1)(\\cos(x) + 1) = 0",
          "reason": "Convertimos la ecuación a una cuadrática factorizable en cos(x)."
        },
        {
          "title": "Resolver ambas ramas trigonométricas en [0, 2π)",
          "math": "\\cos(x) = \\frac{1}{2} \\Rightarrow x = \\frac{\\pi}{3},\\; \\frac{5\\pi}{3} \\quad \\text{y} \\quad \\cos(x) = -1 \\Rightarrow x = \\pi",
          "reason": "En total existen tres raíces exactas donde la curva f(x) = cos(2x) + cos(x) cruza el eje X en [0, 2π)."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "cos(2*x) + cos(x)",
        "tangentX": 1.0472
      },
      "simple": "Reemplazamos $\\cos(2x)$ por $2\\cos^2(x) - 1$ para que toda la ecuación quede escrita solo con $\\cos(x)$, la factorizamos como ecuación cuadrática y buscamos en el círculo unitario qué ángulos tienen coseno $1/2$ y $-1$.",
      "alternativeMethods": [
        {
          "methodId": "todo-senos-cosenos",
          "badge": "Método 2 · Identidad Suma a Producto (Prosthaphaeresis)",
          "title": "Convertir $\\cos(2x) + \\cos(x)$ directo en un producto sin cuadráticas",
          "when": "Alternativa elegante usando $\\cos A + \\cos B = 2\\cos\\left(\\frac{A+B}{2}\\right)\\cos\\left(\\frac{A-B}{2}\\right)$.",
          "steps": [
            "Aplica suma a producto con $A=2x$ y $B=x$: $\\cos(2x) + \\cos(x) = 2\\cos\\left(\\frac{3x}{2}\\right)\\cos\\left(\\frac{x}{2}\\right) = 0$.",
            "Caso 1: $\\cos(x/2) = 0$ en $[0, \\pi) \\implies \\frac{x}{2} = \\frac{\\pi}{2} \\implies x = \\pi$.",
            "Caso 2: $\\cos(3x/2) = 0$ en $[0, 3\\pi) \\implies \\frac{3x}{2} \\in \\{\\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\frac{5\\pi}{2}\\} \\implies x \\in \\{\\frac{\\pi}{3}, \\pi, \\frac{5\\pi}{3}\\}$."
          ],
          "result": "$x \\in \\left\\{\\frac{\\pi}{3},\\; \\pi,\\; \\frac{5\\pi}{3}\\right\\}$",
          "simple": "Al convertir la suma $\\cos(2x)+\\cos(x)$ en multiplicación, solo buscas dónde cada coseno por separado se vuelve cero."
        },
        {
          "methodId": "todo-senos-cosenos",
          "badge": "Método 3 · Comparación $\\cos(2x) = -\\cos(x)$ en el círculo unitario",
          "title": "Igualar dos cosenos opuestos usando $\\cos(\\pi - \\theta) = -\\cos(\\theta)$",
          "when": "Forma geométrica intuitiva leyendo ángulos espejo en el círculo unitario.",
          "steps": [
            "Reescribe $\\cos(2x) = \\cos(\\pi - x)$ (o $\\cos(\\pi + x)$).",
            "Dos ángulos tienen igual coseno cuando coinciden ($2x = \\pi - x + 2k\\pi \\implies x = \\frac{\\pi + 2k\\pi}{3}$) o son opuestos ($2x = x - \\pi + 2k\\pi \\implies x = \\pi$).",
            "Para $k=0, 1, 2$ en $[0, 2\\pi)$ salen justo $\\frac{\\pi}{3},\\; \\pi,\\; \\frac{5\\pi}{3}$."
          ],
          "result": "$x \\in \\left\\{\\frac{\\pi}{3},\\; \\pi,\\; \\frac{5\\pi}{3}\\right\\}$",
          "simple": "Poner $\\cos(2x) = -\\cos(x)$ es preguntar cuándo el doble del ángulo cae al lado opuesto horizontalmente; eso solo pasa en $60^\\circ, 180^\\circ$ y $300^\\circ$."
        }
      ],
      "methodId": "sustitucion-trig"
    }
  ],
  "commonMistakes": [
    {
      "title": "Sacar el 2 fuera del argumento de una función trigonométrica",
      "wrong": "$\\operatorname{sen}(2x) = 2\\operatorname{sen}(x)$",
      "right": "$\\operatorname{sen}(2x) = 2\\operatorname{sen}(x)\\cos(x)$",
      "advice": "El argumento $2x$ dentro del seno no es un factor multiplicativo externo; debes usar la identidad del ángulo doble.",
      "simple": "El número $2$ dentro de $\\operatorname{sen}(2x)$ duplica el ángulo adentro de la onda, no multiplica el resultado afuera; para sacarlo debes aplicar $\\operatorname{sen}(2x) = 2\\operatorname{sen}(x)\\cos(x)$.",
      "methodId": "algebra-trigonometrica"
    }
  ],
  "exercises": [
    {
      "id": "trig-2-ex1",
      "level": "basico",
      "statement": "Simplifica a un único número constante la expresión: $7\\,\\operatorname{sen}^2(x) + 7\\,\\cos^2(x)$",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Valor constante...",
      "whyCorrect": "Al extraer factor común $7(\\operatorname{sen}^2(x) + \\cos^2(x)) = 7(1) = 7$.",
      "reviewTip": "Extrae el factor común $7$ y aplica $\\operatorname{sen}^2(x) + \\cos^2(x) = 1$.",
      "hints": [
        "Extrae el factor común $7$ de ambos términos.",
        "La expresión queda $7(\\operatorname{sen}^2(x) + \\cos^2(x))$.",
        "Aplica la identidad pitagórica $\\operatorname{sen}^2(x) + \\cos^2(x) = 1$."
      ],
      "solutionSteps": [
        "Factor común: $7(\\operatorname{sen}^2(x) + \\cos^2(x)) = 7 \\cdot 1 = 7$."
      ],
      "methodId": "todo-senos-cosenos",
      "hintsByMethod": {
        "todo-senos-cosenos": [
          "Extrae el factor común $7$ de ambos términos.",
          "La expresión queda $7(\\operatorname{sen}^2(x) + \\cos^2(x))$.",
          "Aplica la identidad pitagórica $\\operatorname{sen}^2(x) + \\cos^2(x) = 1$."
        ],
        "algebra-trigonometrica": [
          "Usando el enfoque **Factorización y conjugado trigonométrico ($1 - \\cos^2\\theta$)**: Cambia $1 - \\cos^2$ por $\\operatorname{sen}^2$ (o al revés).",
          "La expresión queda $7(\\operatorname{sen}^2(x) + \\cos^2(x))$.",
          "Aplica la identidad pitagórica $\\operatorname{sen}^2(x) + \\cos^2(x) = 1$."
        ],
        "suma-angulo-doble-producto": [
          "Enfoque alternativo (**Suma, ángulo doble y producto**): Para valores como $15^\\circ$ o $75^\\circ$, sepáralos en notables ($45^\\circ \\pm 30^\\circ$).",
          "La expresión queda $7(\\operatorname{sen}^2(x) + \\cos^2(x))$.",
          "Aplica la identidad pitagórica $\\operatorname{sen}^2(x) + \\cos^2(x) = 1$."
        ]
      }
    },
    {
      "id": "trig-2-ex2",
      "level": "intermedio",
      "statement": "En un triángulo con lados $a = 8$, $b = 5$ y ángulo comprendido $C = 60^\\circ$, calcula la longitud del tercer lado $c$.",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Longitud de c...",
      "whyCorrect": "Por la Ley de Cosenos: $c^2 = 8^2 + 5^2 - 2(8)(5)\\cos(60^\\circ) = 64 + 25 - 40 = 49 \\Rightarrow c = 7$.",
      "reviewTip": "Sustituye $\\cos(60^\\circ) = 0.5$ en $c^2 = a^2 + b^2 - 2ab\\cos(C)$.",
      "hints": [
        "Aplica la Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos(60^\\circ)$.",
        "Sustituye $a = 8$, $b = 5$ y $\\cos(60^\\circ) = 0.5$: $c^2 = 64 + 25 - 2(8)(5)(0.5)$.",
        "Calcula $c^2 = 89 - 40 = 49$ y extrae su raíz cuadrada."
      ],
      "solutionSteps": [
        "$c^2 = 8^2 + 5^2 - 2(8)(5)(0.5) = 64 + 25 - 40 = 49 \\Rightarrow c = 7$."
      ],
      "methodId": "todo-senos-cosenos",
      "hintsByMethod": {
        "todo-senos-cosenos": [
          "Aplica la Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos(60^\\circ)$.",
          "Sustituye $a = 8$, $b = 5$ y $\\cos(60^\\circ) = 0.5$: $c^2 = 64 + 25 - 2(8)(5)(0.5)$.",
          "Calcula $c^2 = 89 - 40 = 49$ y extrae su raíz cuadrada."
        ],
        "algebra-trigonometrica": [
          "Usando el enfoque **Factorización y conjugado trigonométrico ($1 - \\cos^2\\theta$)**: Cambia $1 - \\cos^2$ por $\\operatorname{sen}^2$ (o al revés).",
          "Sustituye $a = 8$, $b = 5$ y $\\cos(60^\\circ) = 0.5$: $c^2 = 64 + 25 - 2(8)(5)(0.5)$.",
          "Calcula $c^2 = 89 - 40 = 49$ y extrae su raíz cuadrada."
        ]
      }
    },
    {
      "id": "trig-2-ex3",
      "level": "avanzado",
      "statement": "Simplifica la expresión trigonométrica para $\\cos(x) \\neq 1$: $\\frac{\\operatorname{sen}^2(x)}{1 - \\cos(x)}$",
      "answer": "1 + cos(x)",
      "alternatives": [
        "1+cos(x)",
        "cos(x)+1",
        "cos(x) + 1"
      ],
      "placeholder": "Ej: 1 + cos(x)",
      "whyCorrect": "Al sustituir $\\operatorname{sen}^2(x) = 1 - \\cos^2(x) = (1 - \\cos(x))(1 + \\cos(x))$ y cancelar $1 - \\cos(x)$ se obtiene $1 + \\cos(x)$.",
      "reviewTip": "Sustituye $\\operatorname{sen}^2(x) = 1 - \\cos^2(x)$ y factoriza como diferencia de cuadrados.",
      "hints": [
        "Usa la identidad pitagórica $\\operatorname{sen}^2(x) = 1 - \\cos^2(x)$ en el numerador.",
        "Factoriza $1 - \\cos^2(x) = (1 - \\cos(x))(1 + \\cos(x))$.",
        "Cancela el factor común $(1 - \\cos(x))$ con el denominador."
      ],
      "solutionSteps": [
        "$\\frac{\\operatorname{sen}^2(x)}{1 - \\cos(x)} = \\frac{1 - \\cos^2(x)}{1 - \\cos(x)} = \\frac{(1 - \\cos(x))(1 + \\cos(x))}{1 - \\cos(x)} = 1 + \\cos(x)$."
      ],
      "methodId": "algebra-trigonometrica",
      "hintsByMethod": {
        "algebra-trigonometrica": [
          "Usa la identidad pitagórica $\\operatorname{sen}^2(x) = 1 - \\cos^2(x)$ en el numerador.",
          "Factoriza $1 - \\cos^2(x) = (1 - \\cos(x))(1 + \\cos(x))$.",
          "Cancela el factor común $(1 - \\cos(x))$ con el denominador."
        ],
        "todo-senos-cosenos": [
          "Usando el enfoque **Traducir $\\tan, \\cot, \\sec, \\csc$ a senos y cosenos**: Reemplaza $\\tan = \\frac{\\operatorname{sen}}{\\cos}$, $\\sec = \\frac{1}{\\cos}$, $\\csc = \\frac{1}{\\operatorname{sen}}$, $\\cot = \\frac{\\cos}{\\operatorname{sen}}$.",
          "Factoriza $1 - \\cos^2(x) = (1 - \\cos(x))(1 + \\cos(x))$.",
          "Cancela el factor común $(1 - \\cos(x))$ con el denominador."
        ]
      }
    },
    {
      "id": "trig-2-ex4",
      "level": "intermedio",
      "statement": "En el análisis de una onda mecánica, la señal satisface $\\sin(\\alpha) = \\frac{3}{5}$ en el primer cuadrante ($0 < \\alpha < \\frac{\\pi}{2}$). Calcula el valor exacto de $\\cos(\\alpha)$ usando la identidad pitagórica.",
      "answer": "4/5",
      "alternatives": [
        "4/5",
        "0.8",
        "\\frac{4}{5}"
      ],
      "placeholder": "Fracción o decimal...",
      "whyCorrect": "De $\\sin^2(\\alpha) + \\cos^2(\\alpha) = 1$, con coseno positivo en el primer cuadrante: $\\cos(\\alpha) = \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.",
      "reviewTip": "En el primer cuadrante todas las razones trigonométricas son positivas.",
      "hints": [
        "Aplica $\\cos^2(\\alpha) = 1 - \\sin^2(\\alpha) = 1 - \\left(\\frac{3}{5}\\right)^2$.",
        "Resta fracciones: $\\frac{25}{25} - \\frac{9}{25} = \\frac{16}{25}$.",
        "Toma la raíz positiva por pertenecer al primer cuadrante."
      ],
      "solutionSteps": [
        "$\\cos^2(\\alpha) = 1 - \\frac{9}{25} = \\frac{16}{25}$.",
        "Como $0 < \\alpha < \\frac{\\pi}{2}$, $\\cos(\\alpha) = \\frac{4}{5}$."
      ],
      "methodId": "todo-senos-cosenos",
      "hintsByMethod": {
        "todo-senos-cosenos": [
          "Aplica $\\cos^2(\\alpha) = 1 - \\sin^2(\\alpha) = 1 - \\left(\\frac{3}{5}\\right)^2$.",
          "Resta fracciones: $\\frac{25}{25} - \\frac{9}{25} = \\frac{16}{25}$.",
          "Toma la raíz positiva por pertenecer al primer cuadrante."
        ],
        "algebra-trigonometrica": [
          "Usando el enfoque **Factorización y conjugado trigonométrico ($1 - \\cos^2\\theta$)**: Cambia $1 - \\cos^2$ por $\\operatorname{sen}^2$ (o al revés).",
          "Resta fracciones: $\\frac{25}{25} - \\frac{9}{25} = \\frac{16}{25}$.",
          "Toma la raíz positiva por pertenecer al primer cuadrante."
        ],
        "sustitucion-trig": [
          "Enfoque alternativo (**Sustitución tipo u = cos(x)**): Aplica identidades hasta dejar solo una función trigonométrica.",
          "Resta fracciones: $\\frac{25}{25} - \\frac{9}{25} = \\frac{16}{25}$.",
          "Toma la raíz positiva por pertenecer al primer cuadrante."
        ]
      }
    },
    {
      "id": "trig-2-ex5",
      "level": "avanzado",
      "statement": "Dos drones despegan desde una base formando un ángulo de $60^\\circ$ entre sus trayectorias rectas. Al detenerse, uno está a $5\\text{ km}$ de la base y el otro a $8\\text{ km}$. Aplica la Ley de Cosenos para calcular la distancia en kilómetros entre ambos drones.",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Distancia en km...",
      "whyCorrect": "Por Ley de Cosenos: $d^2 = 5^2 + 8^2 - 2(5)(8)\\cos(60^\\circ) = 25 + 64 - 80(0.5) = 49$, luego $d = 7\\text{ km}$.",
      "reviewTip": "Con dos lados $a, b$ y el ángulo comprendido $C$, usa $c^2 = a^2 + b^2 - 2ab\\cos(C)$.",
      "hints": [
        "Sustituye $a = 5$, $b = 8$ y $\\cos(60^\\circ) = \\frac{1}{2}$ en la Ley de Cosenos.",
        "Calcula $25 + 64 - 40 = 49$.",
        "Extrae raíz cuadrada de $49$."
      ],
      "solutionSteps": [
        "$d^2 = 5^2 + 8^2 - 2(5)(8)\\cos(60^\\circ) = 25 + 64 - 40 = 49$.",
        "$d = \\sqrt{49} = 7\\text{ km}$."
      ],
      "methodId": "todo-senos-cosenos",
      "hintsByMethod": {
        "todo-senos-cosenos": [
          "Sustituye $a = 5$, $b = 8$ y $\\cos(60^\\circ) = \\frac{1}{2}$ en la Ley de Cosenos.",
          "Calcula $25 + 64 - 40 = 49$.",
          "Extrae raíz cuadrada de $49$."
        ],
        "algebra-trigonometrica": [
          "Usando el enfoque **Factorización y conjugado trigonométrico ($1 - \\cos^2\\theta$)**: Cambia $1 - \\cos^2$ por $\\operatorname{sen}^2$ (o al revés).",
          "Calcula $25 + 64 - 40 = 49$.",
          "Extrae raíz cuadrada de $49$."
        ],
        "ley-senos-caso-ambiguo": [
          "Enfoque alternativo (**Ley de Senos y caso ambiguo**): Identifica la razón completa conocida $\\frac{a}{\\sin A}$.",
          "Calcula $25 + 64 - 40 = 49$.",
          "Extrae raíz cuadrada de $49$."
        ]
      }
    },
    {
      "id": "trig-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Simplifica a una constante real para $\\cos(x) \\neq 0$: $$5\\sec^2(x) - 5\\tan^2(x)$$",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Número constante...",
      "whyCorrect": "Al factorizar $5$ y aplicar la identidad pitagórica $\\sec^2(x) - \\tan^2(x) = 1$, la expresión se reduce a $5(1) = 5$.",
      "reviewTip": "Extrae el factor común $5$ y recuerda que $1 + \\tan^2(x) = \\sec^2(x)$ implica $\\sec^2(x) - \\tan^2(x) = 1$.",
      "hints": [
        "Factoriza el coeficiente común $5$: $5\\left(\\sec^2(x) - \\tan^2(x)\\right)$.",
        "Reescribe en senos y cosenos: $\\sec^2(x) - \\tan^2(x) = \\frac{1}{\\cos^2(x)} - \\frac{\\sin^2(x)}{\\cos^2(x)} = \\frac{1 - \\sin^2(x)}{\\cos^2(x)}$.",
        "Usa $1 - \\sin^2(x) = \\cos^2(x)$ para obtener $\\frac{\\cos^2(x)}{\\cos^2(x)} = 1$, y multiplica por $5$."
      ],
      "solutionSteps": [
        "Extraemos factor común $5$: $5\\left(\\sec^2(x) - \\tan^2(x)\\right)$.",
        "Traducimos a senos y cosenos: $$5\\left(\\frac{1}{\\cos^2(x)} - \\frac{\\sin^2(x)}{\\cos^2(x)}\\right) = 5 \\cdot \\frac{1 - \\sin^2(x)}{\\cos^2(x)}$$",
        "Aplicamos $1 - \\sin^2(x) = \\cos^2(x)$: $5 \\cdot \\frac{\\cos^2(x)}{\\cos^2(x)} = 5$."
      ],
      "methodId": "todo-senos-cosenos",
      "hintsByMethod": {
        "todo-senos-cosenos": [
          "Factoriza el coeficiente común $5$: $5\\left(\\sec^2(x) - \\tan^2(x)\\right)$.",
          "Reescribe en senos y cosenos: $\\sec^2(x) - \\tan^2(x) = \\frac{1}{\\cos^2(x)} - \\frac{\\sin^2(x)}{\\cos^2(x)} = \\frac{1 - \\sin^2(x)}{\\cos^2(x)}$.",
          "Usa $1 - \\sin^2(x) = \\cos^2(x)$ para obtener $\\frac{\\cos^2(x)}{\\cos^2(x)} = 1$, y multiplica por $5$."
        ],
        "algebra-trigonometrica": [
          "Parte de la identidad pitagórica $1 + \\tan^2(x) = \\sec^2(x)$.",
          "Despeja $\\sec^2(x) - \\tan^2(x) = 1$.",
          "Sustituye directamente en $5(\\sec^2(x) - \\tan^2(x)) = 5(1) = 5$."
        ]
      }
    },
    {
      "id": "trig-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Si $\\sin(\\theta) = \\frac{3}{5}$ y $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$, calcula el valor exacto de $\\sin(2\\theta)$.",
      "answer": "24/25",
      "alternatives": [
        "24/25",
        "0.96",
        "\\frac{24}{25}"
      ],
      "placeholder": "Fracción exacta (ej. a/b)...",
      "whyCorrect": "Como $\\theta$ está en el primer cuadrante, $\\cos(\\theta) = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$, y por ángulo doble $\\sin(2\\theta) = 2\\left(\\frac{3}{5}\\right)\\left(\\frac{4}{5}\\right) = \\frac{24}{25}$.",
      "reviewTip": "No confundas $\\sin(2\\theta)$ con $2\\sin(\\theta)$: debes usar la fórmula del ángulo doble $\\sin(2\\theta) = 2\\sin(\\theta)\\cos(\\theta)$.",
      "hints": [
        "Recuerda la identidad del ángulo doble: $\\sin(2\\theta) = 2\\sin(\\theta)\\cos(\\theta)$.",
        "Calcula $\\cos(\\theta)$ usando $\\cos(\\theta) = +\\sqrt{1 - \\sin^2(\\theta)}$ (positivo por estar en el cuadrante I): $\\cos(\\theta) = \\frac{4}{5}$.",
        "Sustituye en $2\\sin(\\theta)\\cos(\\theta) = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5}$."
      ],
      "solutionSteps": [
        "Calculamos $\\cos(\\theta)$ en $\\left(0, \\frac{\\pi}{2}\\right)$: $$\\cos(\\theta) = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$$",
        "Aplicamos la identidad del ángulo doble: $$\\sin(2\\theta) = 2\\sin(\\theta)\\cos(\\theta) = 2\\left(\\frac{3}{5}\\right)\\left(\\frac{4}{5}\\right)$$",
        "Multiplicamos numeradores y denominadores: $\\sin(2\\theta) = \\frac{24}{25}$."
      ],
      "methodId": "suma-angulo-doble-producto",
      "hintsByMethod": {
        "suma-angulo-doble-producto": [
          "Recuerda la identidad del ángulo doble: $\\sin(2\\theta) = 2\\sin(\\theta)\\cos(\\theta)$.",
          "Calcula $\\cos(\\theta)$ usando $\\cos(\\theta) = +\\sqrt{1 - \\sin^2(\\theta)}$ (positivo por estar en el cuadrante I): $\\cos(\\theta) = \\frac{4}{5}$.",
          "Sustituye en $2\\sin(\\theta)\\cos(\\theta) = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5}$."
        ],
        "todo-senos-cosenos": [
          "Usa un triángulo rectángulo $3$-$4$-$5$ para leer $\\sin(\\theta) = \\frac{3}{5}$ y $\\cos(\\theta) = \\frac{4}{5}$.",
          "Expande $\\sin(\\theta + \\theta) = \\sin(\\theta)\\cos(\\theta) + \\cos(\\theta)\\sin(\\theta) = 2\\sin(\\theta)\\cos(\\theta)$.",
          "Evalúa $2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}$."
        ]
      }
    },
    {
      "id": "trig-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Simplifica la expresión a una sola razón trigonométrica de $x$ (con $\\sin(2x) \\neq 0$): $$\\frac{1 - \\cos(2x)}{\\sin(2x)}$$",
      "answer": "tan(x)",
      "alternatives": [
        "tan(x)",
        "tg(x)",
        "sin(x)/cos(x)"
      ],
      "placeholder": "Razón trigonométrica de x...",
      "whyCorrect": "Usando $1 - \\cos(2x) = 2\\sin^2(x)$ y $\\sin(2x) = 2\\sin(x)\\cos(x)$, al cancelar $2\\sin(x)$ resulta $\\frac{\\sin(x)}{\\cos(x)} = \\tan(x)$.",
      "reviewTip": "Elige la forma $\\cos(2x) = 1 - 2\\sin^2(x)$ para cancelar el $1$ en el numerador, y sustituye $\\sin(2x) = 2\\sin(x)\\cos(x)$ en el denominador.",
      "hints": [
        "En el numerador usa la identidad $\\cos(2x) = 1 - 2\\sin^2(x)$ para simplificar $1 - \\cos(2x) = 2\\sin^2(x)$.",
        "En el denominador sustituye la identidad del ángulo doble: $\\sin(2x) = 2\\sin(x)\\cos(x)$.",
        "Simplifica el cociente $\\frac{2\\sin^2(x)}{2\\sin(x)\\cos(x)}$ cancelando $2\\sin(x)$."
      ],
      "solutionSteps": [
        "Aplicamos $\\cos(2x) = 1 - 2\\sin^2(x)$ en el numerador: $1 - \\cos(2x) = 1 - (1 - 2\\sin^2(x)) = 2\\sin^2(x)$.",
        "Aplicamos $\\sin(2x) = 2\\sin(x)\\cos(x)$ en el denominador: $$\\frac{1 - \\cos(2x)}{\\sin(2x)} = \\frac{2\\sin^2(x)}{2\\sin(x)\\cos(x)}$$",
        "Cancelamos el factor común $2\\sin(x)$ (válido pues $\\sin(2x) \\neq 0$): $$\\frac{\\sin(x)}{\\cos(x)} = \\tan(x)$$"
      ],
      "methodId": "algebra-trigonometrica",
      "hintsByMethod": {
        "algebra-trigonometrica": [
          "En el numerador usa la identidad $\\cos(2x) = 1 - 2\\sin^2(x)$ para simplificar $1 - \\cos(2x) = 2\\sin^2(x)$.",
          "En el denominador sustituye la identidad del ángulo doble: $\\sin(2x) = 2\\sin(x)\\cos(x)$.",
          "Simplifica el cociente $\\frac{2\\sin^2(x)}{2\\sin(x)\\cos(x)}$ cancelando $2\\sin(x)$."
        ],
        "suma-angulo-doble-producto": [
          "Recuerda la fórmula de reducción de potencia $\\sin^2(x) = \\frac{1 - \\cos(2x)}{2}$, es decir $1 - \\cos(2x) = 2\\sin^2(x)$.",
          "Divide entre $\\sin(2x) = 2\\sin(x)\\cos(x)$: queda $\\frac{2\\sin^2(x)}{2\\sin(x)\\cos(x)}$.",
          "Cancela $2\\sin(x)$ para llegar a $\\frac{\\sin(x)}{\\cos(x)} = \\tan(x)$."
        ]
      }
    },
    {
      "id": "trig-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "suma-angulo-doble-producto",
      "statement": "Si $\\cos(\\theta) = -\\frac{5}{13}$ con $\\theta \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$, calcula el valor exacto de $\\cos(2\\theta)$ (como fracción irreducible).",
      "answer": "-119/169",
      "alternatives": [
        "-119/169"
      ],
      "placeholder": "Fracción irreducible (ej. -119/169)...",
      "whyCorrect": "Usando la identidad del ángulo doble $\\cos(2\\theta) = 2\\cos^2(\\theta) - 1$, obtenemos $2\\left(-\\frac{5}{13}\\right)^2 - 1 = \\frac{50}{169} - \\frac{169}{169} = -\\frac{119}{169}$.",
      "reviewTip": "Cuando solo te dan $\\cos\\theta$, la versión $\\cos(2\\theta) = 2\\cos^2\\theta - 1$ ahorra calcular $\\sin\\theta$ por separado.",
      "hints": [
        "Selecciona la identidad de ángulo doble en términos de coseno: $\\cos(2\\theta) = 2\\cos^2(\\theta) - 1$.",
        "Calcula $\\cos^2(\\theta) = \\left(-\\frac{5}{13}\\right)^2 = \\frac{25}{169}$.",
        "Evalúa $2\\left(\\frac{25}{169}\\right) - 1 = \\frac{50 - 169}{169}$."
      ],
      "solutionSteps": [
        "Aplicamos la identidad del ángulo doble: $\\cos(2\\theta) = 2\\cos^2(\\theta) - 1$.",
        "Sustituimos $\\cos(\\theta) = -\\frac{5}{13}$: $\\cos(2\\theta) = 2\\left(-\\frac{5}{13}\\right)^2 - 1 = 2\\left(\\frac{25}{169}\\right) - 1 = \\frac{50}{169} - \\frac{169}{169}$.",
        "Simplificamos: $\\cos(2\\theta) = -\\frac{119}{169}$ ($\\because \\operatorname{MCD}(119, 169) = 1$, pues $169 = 13^2$ y $13 \\nmid 119$) $\\implies \\therefore\\; -\\frac{119}{169} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "suma-angulo-doble-producto": [
          "Selecciona la identidad de ángulo doble en términos de coseno: $\\cos(2\\theta) = 2\\cos^2(\\theta) - 1$.",
          "Calcula $\\cos^2(\\theta) = \\left(-\\frac{5}{13}\\right)^2 = \\frac{25}{169}$.",
          "Evalúa $2\\left(\\frac{25}{169}\\right) - 1 = \\frac{50 - 169}{169}$."
        ],
        "todo-senos-cosenos": [
          "Con $\\theta \\in Q\\text{II}$, halla $\\sin\\theta = \\sqrt{1 - \\frac{25}{169}} = \\frac{12}{13}$.",
          "Aplica $\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta = \\frac{25}{169} - \\frac{144}{169}$.",
          "Obtienes directamente $-\\frac{119}{169}$."
        ]
      }
    },
    {
      "id": "trig-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "suma-angulo-doble-producto",
      "statement": "Si los ángulos agudos $\\alpha, \\beta \\in \\left(0, \\frac{\\pi}{2}\\right)$ satisfacen $\\sin(\\alpha) = \\frac{3}{5}$ y $\\cos(\\beta) = \\frac{5}{13}$, calcula el valor exacto de $\\sin(\\alpha + \\beta)$ (como fracción irreducible).",
      "answer": "63/65",
      "alternatives": [
        "63/65"
      ],
      "placeholder": "Fracción irreducible (ej. 63/65)...",
      "whyCorrect": "En el primer cuadrante, $\\cos(\\alpha) = \\frac{4}{5}$ y $\\sin(\\beta) = \\frac{12}{13}$. Por la fórmula de suma de ángulos, $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta = \\frac{3}{5}\\cdot\\frac{5}{13} + \\frac{4}{5}\\cdot\\frac{12}{13} = \\frac{63}{65}$.",
      "reviewTip": "Recuerda que $\\sin(\\alpha + \\beta) \\neq \\sin\\alpha + \\sin\\beta$: usa siempre $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$.",
      "hints": [
        "Calcula las razones faltantes en el primer cuadrante (ambas positivas): $\\cos(\\alpha) = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$ y $\\sin(\\beta) = \\sqrt{1 - \\frac{25}{169}} = \\frac{12}{13}$.",
        "Aplica la identidad de suma: $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$.",
        "Sustituye: $\\frac{3}{5} \\cdot \\frac{5}{13} + \\frac{4}{5} \\cdot \\frac{12}{13} = \\frac{15 + 48}{65}$."
      ],
      "solutionSteps": [
        "Como $\\alpha, \\beta \\in \\left(0, \\frac{\\pi}{2}\\right)$, todas sus razones son positivas: $\\cos(\\alpha) = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\frac{4}{5}$ y $\\sin(\\beta) = \\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = \\frac{12}{13}$.",
        "Aplicamos la fórmula del seno de la suma: $\\sin(\\alpha + \\beta) = \\sin(\\alpha)\\cos(\\beta) + \\cos(\\alpha)\\sin(\\beta)$.",
        "Sustituimos y simplificamos: $\\sin(\\alpha + \\beta) = \\frac{3}{5} \\cdot \\frac{5}{13} + \\frac{4}{5} \\cdot \\frac{12}{13} = \\frac{15}{65} + \\frac{48}{65} = \\frac{63}{65}$ ($\\because \\operatorname{MCD}(63, 65) = 1$) $\\implies \\therefore\\; \\frac{63}{65} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "suma-angulo-doble-producto": [
          "Calcula las razones faltantes en el primer cuadrante (ambas positivas): $\\cos(\\alpha) = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$ y $\\sin(\\beta) = \\sqrt{1 - \\frac{25}{169}} = \\frac{12}{13}$.",
          "Aplica la identidad de suma: $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$.",
          "Sustituye: $\\frac{3}{5} \\cdot \\frac{5}{13} + \\frac{4}{5} \\cdot \\frac{12}{13} = \\frac{15 + 48}{65}$."
        ],
        "todo-senos-cosenos": [
          "Asocia $\\alpha$ al triángulo pitagórico $(3, 4, 5)$ y $\\beta$ al $(5, 12, 13)$.",
          "Construye los dos productos cruzados $\\sin\\alpha\\cos\\beta = \\frac{15}{65}$ y $\\cos\\alpha\\sin\\beta = \\frac{48}{65}$.",
          "Suma ambos términos para obtener $\\frac{63}{65}$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿A qué equivale la expresión $\\sec^2(\\theta) - \\tan^2(\\theta)$ para todo ángulo donde está definida?",
      "options": [
        "$1$",
        "$0$",
        "$\\operatorname{sen}^2(\\theta)$",
        "$\\cos^2(\\theta)$"
      ],
      "correctIndex": 0,
      "explanation": "De la identidad pitagórica $1 + \\tan^2(\\theta) = \\sec^2(\\theta)$, despejando se obtiene $\\sec^2(\\theta) - \\tan^2(\\theta) = 1$.",
      "methodId": "todo-senos-cosenos"
    },
    {
      "methodId": "suma-angulo-doble-producto",
      "question": "¿Qué identidad de reducción de potencia elimina el cuadrado en $\\sin^2(x)$?",
      "options": [
        "$1 - \\sin(2x)$",
        "$\\frac{1 + \\cos(2x)}{2}$",
        "$2\\sin(x)\\cos(x)$",
        "$\\frac{1 - \\cos(2x)}{2}$"
      ],
      "correctIndex": 3,
      "explanation": "De $\\cos(2x) = 1 - 2\\sin^2(x)$ se despeja directamente $\\sin^2(x) = \\frac{1 - \\cos(2x)}{2}$."
    },
    {
      "methodId": "ley-senos-caso-ambiguo",
      "question": "En un triángulo con $A = 30^\\circ, B = 45^\\circ$ y $a = 6$, ¿cuánto mide el lado $b$ por Ley de Senos?",
      "options": [
        "$6\\sqrt{2}$",
        "$3\\sqrt{2}$",
        "$12$",
        "$6\\sqrt{3}$"
      ],
      "correctIndex": 0,
      "explanation": "$b = a\\frac{\\sin B}{\\sin A} = 6\\cdot\\frac{\\sqrt{2}/2}{1/2} = 6\\sqrt{2}$."
    },
    {
      "methodId": "sustitucion-trig",
      "question": "¿Cuántas soluciones tiene la ecuación $2\\cos(x) - 1 = 0$ en el intervalo $[0, 2\\pi)$?",
      "options": [
        "$1$ solución ($\\frac{\\pi}{3}$)",
        "$2$ soluciones ($\\frac{\\pi}{3}$ y $\\frac{5\\pi}{3}$)",
        "$2$ soluciones ($\\frac{\\pi}{6}$ y $\\frac{5\\pi}{6}$)",
        "Ninguna solución"
      ],
      "correctIndex": 1,
      "explanation": "$\\cos(x) = \\frac{1}{2}$ es positivo en cuadrantes I y IV, dando $x = \\frac{\\pi}{3}$ y $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
    }
  ]
});
})(window.MatInteractiva);
