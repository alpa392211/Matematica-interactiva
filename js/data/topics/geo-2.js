/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría — Geometría Analítica: Pendiente, Recta Tangente y Normal
   Archivo: js/data/topics/geo-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria', {
  "id": "geo-2",
  "title": "Geometría Analítica: Pendiente, Recta Tangente y Normal",
  "summary": "Distancia entre dos puntos, pendiente como razón de cambio, ecuación punto-pendiente y rectas perpendiculares.",
  "graphPreset": "2*x + 1",
  "interactiveGraph": {
    "mode": "general",
    "title": "Pendiente y Ordenada al Origen de una Recta",
    "description": "Explora cómo cambian la inclinación ($m$) y el corte con el eje vertical ($b$) en la familia de rectas $y = mx + b$.",
    "fnExpr": "2*x + 1",
    "initialX0": 1,
    "presets": [
      {
        "label": "Creciente $y = 2x + 1$",
        "expr": "2*x + 1",
        "x0": 1
      },
      {
        "label": "Perpendicular $y = -\\frac{1}{2}x + 1$",
        "expr": "-0.5*x + 1",
        "x0": 2
      },
      {
        "label": "Horizontal $y = 3$",
        "expr": "3",
        "x0": 0
      }
    ]
  },
  "theory": {
    "intro": [
      "La **Geometría Analítica** es el puente directo hacia el Cálculo Diferencial: el problema central de las Derivadas consiste en hallar la **pendiente $m$** y la **ecuación punto-pendiente** de la recta tangente y de la recta normal a una curva en un punto dado $(x_0, y_0)$.",
      "La pendiente $m = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}$ mide la razón de cambio vertical respecto al avance horizontal."
    ],
    "prerequisites": [
      "Ubicación de pares ordenados $(x, y)$ en los cuatro cuadrantes del plano cartesiano.",
      "Operaciones con números con signo al calcular diferencias $y_2 - y_1$."
    ],
    "detailedExplanation": [
      "Conocidos un punto $P(x_0, y_0)$ y la pendiente $m$, la recta queda completamente determinada por la **ecuación punto-pendiente**: $y - y_0 = m(x - x_0)$, que al despejar $y$ toma la forma explícita $y = mx + b$.",
      "Dos rectas no verticales son **paralelas** si y solo si tienen la misma pendiente ($m_1 = m_2$), y son **perpendiculares** (como la recta tangente y la recta normal en Cálculo) si sus pendientes son recíprocas y de signo opuesto: $m_{\\text{normal}} = -\\frac{1}{m_{\\text{tan}}}$."
    ],
    "concepts": [
      {
        "title": "Ecuación Punto-Pendiente",
        "body": "$y - y_0 = m(x - x_0)$. Es la fórmula más utilizada en Cálculo Diferencial para construir la recta tangente.",
        "simple": "La ecuación punto-pendiente es el molde favorito del cálculo porque en derivadas conoces justo el punto $(x_0, f(x_0))$ y la pendiente $f'(x_0)$."
      },
      {
        "title": "Condición de Perpendicularidad",
        "body": "Si dos rectas son perpendiculares, $m_1 \\cdot m_2 = -1 \\iff m_2 = -\\frac{1}{m_1}$.",
        "simple": "Para sacar la pendiente perpendicular a una dada, solo volteas la fracción y le cambias el signo."
      }
    ],
    "formulas": [
      {
        "label": "Distancia, Pendiente y Ecuación Punto-Pendiente",
        "expr": "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\quad ; \\quad m = \\frac{y_2 - y_1}{x_2 - x_1} \\quad ; \\quad y - y_0 = m(x - x_0)",
        "note": "Si x₂ = x₁, la recta es vertical (x = x₁) y su pendiente no está definida en ℝ.",
        "simple": "Distancia viene directo de Pitágoras; pendiente es \"lo que sube dividido entre lo que avanza\"."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Ortogonalidad",
        "title": "Condición de Perpendicularidad entre Rectas No Verticales",
        "hypothesis": "Sean dos rectas no verticales y no horizontales con pendientes $m_1 \\neq 0$ y $m_2 \\neq 0$ en el plano cartesiano.",
        "statement": "Ambas rectas son perpendiculares ($90^\\circ$) si y solo si $m_1 \\cdot m_2 = -1$, es decir, $m_2 = -\\frac{1}{m_1}$.",
        "proofSteps": [
          "Trasladando el punto de intersección al origen sin alterar pendientes, tomamos $P(1, m_1)$ sobre la primera recta y $Q(1, m_2)$ sobre la segunda.",
          "Por el Teorema de Pitágoras y su recíproco, el triángulo $POQ$ es rectángulo en el origen $O(0,0)$ si y solo si $OP^2 + OQ^2 = PQ^2$.",
          "Calculando distancias: $(1 + m_1^2) + (1 + m_2^2) = (1 - 1)^2 + (m_1 - m_2)^2 = m_1^2 - 2m_1m_2 + m_2^2$.",
          "Cancelando $m_1^2$ y $m_2^2$ queda $2 = -2 m_1 m_2 \\iff m_1 \\cdot m_2 = -1$. $\\blacksquare$"
        ],
        "simple": "Al girar un triángulo rectángulo $90^\\circ$, el escalón horizontal y el escalón vertical intercambian lugares y uno invierte sentido; por eso las pendientes multiplican $-1$."
      }
    ],
    "simpleIntro": "La Geometría Analítica conecta dibujos geométricos con álgebra usando coordenadas $(x, y)$. Saber armar rectas punto-pendiente y rectas perpendiculares es literalmente la segunda mitad de todo problema de recta tangente y normal en Derivadas.",
    "simplePrereqs": "Solo necesitas saber ubicar puntos $(x, y)$ en el plano y restar coordenadas manteniendo siempre el mismo orden.",
    "detailedSimple": [
      "La pendiente es qué tanto sube o baja una recta por cada paso que avanzas a la derecha; con un punto y la inclinación ya puedes escribir su ecuación al instante.",
      "Dos rectas forman ángulo de $90^\\circ$ si una sube mientras la otra baja en la proporción exactamente volteada y con signo cambiado."
    ]
  },
  "methods": [
    {
      "id": "punto-pendiente",
      "badge": "Forma 1 · Punto-Pendiente",
      "title": "Molde $y - y_0 = m(x - x_0)$",
      "when": "El método rey cuando ya tienes la pendiente $m$ (o la derivada $f'(x_0)$) y un punto de paso.",
      "idea": "Sustituye directo el punto y la pendiente; si te piden forma explícita, solo distribuye y pasa $y_0$ sumando.",
      "simple": "En vez de buscar cuánto vale $b$, metes directo tu punto y tu pendiente en el molde y al final despejas $y$.",
      "steps": [
        "Calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$ si te dan dos puntos.",
        "Inserta $(x_0, y_0)$ y $m$ en $y - y_0 = m(x - x_0)$.",
        "Despeja $y$ para dejarla en $y = mx + b$ si el ejercicio lo pide."
      ],
      "miniExample": "Punto $(1, 3)$, $m=2 \\implies y - 3 = 2(x - 1) \\implies y = 2x + 1$.",
      "moreExamples": [
        {
          "title": "Recta tangente conocida la pendiente",
          "problem": "Halla la recta con pendiente $m = 4$ que pasa por $(2, -3)$.",
          "steps": [
            "Sustituye en el molde: $y - (-3) = 4(x - 2)$.",
            "Simplifica: $y + 3 = 4x - 8 \\Rightarrow y = 4x - 11$."
          ],
          "result": "$y = 4x - 11$"
        },
        {
          "title": "Recta normal perpendicular a una tangente",
          "problem": "Halla la recta perpendicular a $y = 3x + 1$ que pasa por $(6, 5)$.",
          "steps": [
            "La pendiente perpendicular es el recíproco negativo: $m_{\\perp} = -\\frac{1}{3}$.",
            "Aplica punto-pendiente: $y - 5 = -\\frac{1}{3}(x - 6) \\Rightarrow y = -\\frac{1}{3}x + 7$."
          ],
          "result": "$y = -\\frac{1}{3}x + 7$"
        }
      ],
      "tags": [
        "geometria",
        "recta",
        "pendiente"
      ],
      "solverMethodId": "tangent-normal"
    },
    {
      "id": "pendiente-ordenada",
      "badge": "Forma 2 · Despeje de b en y = mx + b",
      "title": "Pendiente-ordenada al origen ($y = mx + b$)",
      "when": "Útil para quienes prefieren trabajar siempre con $y = mx + b$ sin memorizar punto-pendiente.",
      "idea": "Halla $m$, reemplaza el punto $(x_0, y_0)$ dentro de $y = mx + b$ y despeja $b$.",
      "simple": "Metes $(x, y)$ como números temporales para descubrir el corte $b$ en el eje vertical.",
      "steps": [
        "Calcula $m$.",
        "Sustituye $x_0, y_0, m$ en $y_0 = m x_0 + b$ para encontrar $b$.",
        "Escribe la ecuación final $y = mx + b$."
      ],
      "miniExample": "Con $m = 2$ y punto $(1, 3)$: $3 = 2(1) + b \\implies b = 1 \\implies y = 2x + 1$.",
      "moreExamples": [
        {
          "title": "Recta a partir de dos puntos",
          "problem": "Encuentra la ecuación que pasa por $(1, 4)$ y $(5, 12)$.",
          "steps": [
            "Calcula $m = \\frac{12 - 4}{5 - 1} = 2$.",
            "Sustituye $(1, 4)$ en $y = 2x + b$: $4 = 2(1) + b \\Rightarrow b = 2$."
          ],
          "result": "$y = 2x + 2$"
        },
        {
          "title": "Recta paralela con despeje rápido de b",
          "problem": "Halla la recta paralela a $y = -2x + 9$ que pasa por $(-3, 1)$.",
          "steps": [
            "Misma pendiente $m = -2$; sustituye en $1 = -2(-3) + b$.",
            "Despeja $b = 1 - 6 = -5$."
          ],
          "result": "$y = -2x - 5$"
        }
      ],
      "tags": [
        "geometria",
        "recta",
        "ordenada"
      ]
    },
    {
      "id": "distancia-forma-general",
      "badge": "Forma 3 · Distancia mínima y forma general",
      "title": "Fórmula perpendicular $d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$ vs. minimización/intersección",
      "when": "Para distancias de un punto a una recta o mediatrices.",
      "idea": "Puedes aplicar la fórmula directa de forma general, O trazar la recta perpendicular desde $P_0$, hallar el choque y medir distancia.",
      "simple": "La fórmula general calcula la distancia en una sola línea sustituyendo el punto en la ecuación de la recta.",
      "steps": [
        "Fórmula rápida: ordena la recta como $Ax + By + C = 0$ y evalúa $\\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.",
        "Comprobación geométrica: halla la perpendicular con $m_\\perp = -1/m$, intersecta ambas rectas y mide distancia entre los puntos."
      ],
      "miniExample": "De $(4,5)$ a $3x-4y+8=0$: $\\frac{|12-20+8|}{\\sqrt{9+16}} = \\frac{0}{5} = 0$ (si da distinto de cero, esa es la distancia exacta).",
      "moreExamples": [
        {
          "title": "Distancia con terna pitagórica en el denominador",
          "problem": "Calcula la distancia del punto $(2, -1)$ a la recta $3x - 4y + 5 = 0$.",
          "steps": [
            "Evalúa numerador: $|3(2) - 4(-1) + 5| = |6 + 4 + 5| = 15$.",
            "Divide entre $\\sqrt{3^2 + (-4)^2} = 5$: $d = \\frac{15}{5} = 3$."
          ],
          "result": "$d = 3$"
        },
        {
          "title": "Distancia entre dos rectas paralelas",
          "problem": "Halla la distancia entre $5x + 12y - 7 = 0$ y $5x + 12y + 19 = 0$.",
          "steps": [
            "Usa $d = \\frac{|C_2 - C_1|}{\\sqrt{A^2 + B^2}} = \\frac{|19 - (-7)|}{\\sqrt{5^2 + 12^2}}$.",
            "Simplifica $\\frac{26}{13} = 2$."
          ],
          "result": "$d = 2$"
        }
      ],
      "tags": [
        "geometria",
        "distancia",
        "recta"
      ]
    },
    {
      "id": "tangente-discriminante-cero",
      "badge": "Forma 4 · Tangente con Δ = 0",
      "title": "Recta tangente a parábolas y cónicas por discriminante $\\Delta = 0$ (sin derivar)",
      "when": "Para hallar tangentes a parábolas, circunferencias o elipses con métodos puramente algebraicos o desde un punto externo.",
      "idea": "Una recta es tangente a una cónica si al sustituir $y = mx + b$ en la cónica la ecuación cuadrática resultante tiene raíz doble ($\\Delta = B^2 - 4AC = 0$).",
      "simple": "Secante corta en $2$ puntos ($\\Delta > 0$), exterior en $0$ ($\\Delta < 0$), y tangente toca en exactamente $1$ punto ($\\Delta = 0$).",
      "steps": [
        "Plantea la familia de rectas que pasan por $(x_0, y_0)$: $y = m(x - x_0) + y_0$.",
        "Sustituye $y$ en la ecuación de la cónica para obtener $Ax^2 + Bx + C = 0$.",
        "Impón la condición de tangencia $\\Delta = B^2 - 4AC = 0$ y despeja la pendiente $m$."
      ],
      "miniExample": "Tangente a $y = x^2$ en $(2, 4)$: $x^2 = m(x - 2) + 4 \\Rightarrow x^2 - mx + (2m - 4) = 0$. $\\Delta = m^2 - 4(2m - 4) = (m - 4)^2 = 0 \\Rightarrow m = 4$.",
      "moreExamples": [
        {
          "title": "Tangentes desde un punto externo a $y = x^2$",
          "problem": "Halla las pendientes tangentes a $y = x^2$ que pasan por el punto externo $(1, -3)$.",
          "steps": [
            "Recta: $y = m(x - 1) - 3$. Igualamos con $x^2$: $x^2 - mx + (m + 3) = 0$.",
            "Imponemos $\\Delta = m^2 - 4(m + 3) = m^2 - 4m - 12 = (m - 6)(m + 2) = 0$."
          ],
          "result": "$m_1 = 6$ y $m_2 = -2$"
        },
        {
          "title": "Tangente a circunferencia con vector radial",
          "problem": "Halla la recta tangente a $x^2 + y^2 = 25$ en $(3, 4)$.",
          "steps": [
            "El radio del centro $(0, 0)$ a $(3, 4)$ tiene pendiente $m_r = \\frac{4}{3}$.",
            "La tangente es perpendicular al radio: $m_T = -\\frac{3}{4} \\implies y - 4 = -\\frac{3}{4}(x - 3)$."
          ],
          "result": "$3x + 4y = 25$"
        }
      ],
      "tags": [
        "geometria",
        "tangente",
        "conicas",
        "discriminante"
      ],
      "solverMethodId": "tangent-normal"
    },
    {
      "id": "recta-normal-casos-especiales",
      "badge": "Forma 5 · Recta normal y casos especiales",
      "title": "Recta normal ($m_N = -1/m_T$), vector perpendicular y casos horizontal/vertical",
      "when": "Siempre que pidan la recta perpendicular a la curva en un punto de tangencia, incluyendo vértices donde $m_T = 0$.",
      "idea": "Si $m_T \\neq 0$, la normal tiene pendiente $m_N = -\\frac{1}{m_T}$. Si la tangente es horizontal ($m_T = 0$), la normal es vertical $x = x_0$; si la tangente es vertical, la normal es $y = y_0$.",
      "simple": "Voltea la pendiente de la tangente y cámbiale el signo. Y cuidado: si la tangente es plana ($m = 0$), la perpendicular es una línea parada $x = x_0$.",
      "steps": [
        "Halla el punto de contacto $(x_0, y_0)$ y la pendiente tangente $m_T$.",
        "Revisa los casos especiales: $m_T = 0 \\Rightarrow \\text{Normal } x = x_0$; tangente vertical $\\Rightarrow \\text{Normal } y = y_0$.",
        "En el caso general, calcula $m_N = -\\frac{1}{m_T}$ y aplica $y - y_0 = m_N(x - x_0)$."
      ],
      "miniExample": "Para $f(x) = x^2$ en $(2, 4)$: $m_T = 4 \\Rightarrow m_N = -\\frac{1}{4}$, normal $y = -\\frac{1}{4}x + \\frac{9}{2}$. En $(0, 0)$, $m_T = 0 \\Rightarrow$ normal $x = 0$.",
      "moreExamples": [
        {
          "title": "Normal vertical en un mínimo local",
          "problem": "Halla tangente y normal de $y = x^2 - 4x + 5$ en $x_0 = 2$.",
          "steps": [
            "Evaluamos $y(2) = 1$ y $y'(2) = 2(2) - 4 = 0$ (tangente horizontal $y = 1$).",
            "La recta normal perpendicular a $y = 1$ pasando por $(2, 1)$ es $x = 2$."
          ],
          "result": "Tangente: $y = 1$ ; Normal: $x = 2$"
        },
        {
          "title": "Normal usando vector director perpendicular",
          "problem": "Si una recta tiene vector director $\\vec{v} = (2, 5)$, escribe la normal en $(1, 3)$.",
          "steps": [
            "Un vector perpendicular a $(2, 5)$ es $\\vec{n} = (-5, 2)$, cuya pendiente es $m_N = -\\frac{2}{5}$.",
            "Ecuación: $y - 3 = -\\frac{2}{5}(x - 1) \\implies 2x + 5y = 17$."
          ],
          "result": "$2x + 5y = 17$"
        }
      ],
      "tags": [
        "geometria",
        "normal",
        "tangente",
        "perpendicular"
      ],
      "solverMethodId": "tangent-normal"
    },
    {
      "id": "conicas-completar-cuadrados",
      "badge": "Forma 6 · Cónicas por TCP",
      "title": "Cónicas: hallar centro, radio o vértice completando cuadrados",
      "when": "Cuando la circunferencia, parábola o elipse viene en forma general desarrollada $x^2 + y^2 + Dx + Ey + F = 0$.",
      "idea": "Agrupa términos en $x$ y términos en $y$, completa el trinomio cuadrado perfecto en cada variable y lee directamente el centro $(h, k)$ y radio $r$.",
      "simple": "Es agrupar las $x$ por un lado y las $y$ por otro, completar cuadrados y la ecuación sola te dice dónde está el centro y cuánto mide el radio.",
      "steps": [
        "Agrupa $(x^2 + Dx) + (y^2 + Ey) = -F$.",
        "Suma $(D/2)^2$ y $(E/2)^2$ en ambos lados de la ecuación.",
        "Reescribe como $(x - h)^2 + (y - k)^2 = r^2$ para leer centro $(h, k)$ y radio $r$."
      ],
      "miniExample": "$x^2 - 6x + y^2 + 4y = 12 \\Rightarrow (x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$: centro $(3, -2)$ y radio $r = 5$.",
      "moreExamples": [
        {
          "title": "Vértice de una parábola horizontal",
          "problem": "Halla el vértice de $y^2 - 6y - 4x + 17 = 0$.",
          "steps": [
            "Completamos cuadrado en $y$: $(y - 3)^2 - 9 - 4x + 17 = 0 \\implies (y - 3)^2 = 4(x - 2)$.",
            "Leemos directamente el vértice $V(2, 3)$ y parámetro $p = 1$."
          ],
          "result": "Vértice $V(2, 3)$, eje horizontal"
        },
        {
          "title": "Centro y semiejes de elipse",
          "problem": "Lleva $4x^2 + 9y^2 - 16x + 18y - 11 = 0$ a forma canónica.",
          "steps": [
            "Agrupamos: $4(x^2 - 4x + 4) + 9(y^2 + 2y + 1) = 11 + 16 + 9 = 36$.",
            "Dividimos entre $36$: $\\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{4} = 1$."
          ],
          "result": "Centro $(2, -1)$, semiejes $a = 3, b = 2$"
        }
      ],
      "tags": [
        "geometria",
        "conicas",
        "tcp"
      ]
    }
  ],
  "examples": [
    {
      "title": "Ecuación de la recta que pasa por dos puntos",
      "problem": "Halla la ecuación explícita $y = mx + b$ de la recta que pasa por $A(1, 3)$ y $B(4, 9)$.",
      "steps": [
        {
          "title": "Calcular la pendiente m",
          "math": "m = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2",
          "reason": "Por cada unidad que avanza x, la ordenada y sube 2 unidades."
        },
        {
          "title": "Sustituir en la ecuación punto-pendiente con A(1, 3)",
          "math": "y - 3 = 2(x - 1) \\Rightarrow y = 2x - 2 + 3 \\Rightarrow y = 2x + 1",
          "reason": "Despejamos y para obtener la forma pendiente-ordenada al origen."
        }
      ],
      "simple": "Primero medimos cuánto sube entre los dos puntos sobre cuánto avanza ($m=2$), y metemos uno de los puntos en $y - y_0 = m(x - x_0)$ para despejar $y$.",
      "alternativeMethods": [
        {
          "methodId": "pendiente-ordenada",
          "badge": "Método 2 · Hallar b por sustitución directa",
          "title": "Usar $y = mx + b$ despejando la ordenada al origen",
          "when": "Alternativa directa sin usar la ecuación punto-pendiente.",
          "steps": [
            "Calcula $m = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2$.",
            "Sustituye $A(1, 3)$ en $y = 2x + b$: $3 = 2(1) + b \\implies b = 1$.",
            "Escribe la ecuación: $y = 2x + 1$."
          ],
          "result": "$y = 2x + 1$",
          "simple": "Con $m=2$, pruebas el punto $(1, 3)$ en $y=2x+b$ y descubres al instante que $b=1$."
        }
      ],
      "methodId": "pendiente-ordenada"
    },
    {
      "title": "Distancia entre puntos y ecuación de la mediatriz perpendicular",
      "problem": "Dados $P(-2, 1)$ y $Q(4, 9)$, calcula la distancia $d(P, Q)$ y halla la recta perpendicular al segmento $PQ$ que pasa por su punto medio $M$.",
      "steps": [
        {
          "title": "Calcular distancia d(P, Q) y punto medio M",
          "math": "d = \\sqrt{(4 - (-2))^2 + (9 - 1)^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10 \\quad ; \\quad M = \\left(\\frac{-2+4}{2}, \\frac{1+9}{2}\\right) = (1, 5)",
          "reason": "Obtenemos exactamente la terna pitagórica 6-8-10 y el punto medio M(1, 5)."
        },
        {
          "title": "Hallar la pendiente del segmento y su perpendicular para la mediatriz",
          "math": "m_{PQ} = \\frac{9 - 1}{4 - (-2)} = \\frac{8}{6} = \\frac{4}{3} \\implies m_{\\perp} = -\\frac{3}{4} \\implies y - 5 = -\\frac{3}{4}(x - 1) \\implies y = -\\frac{3}{4}x + \\frac{23}{4}",
          "reason": "Como m_PQ · m_⊥ = (4/3)(-3/4) = -1, la recta es ortogonal al segmento PQ."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "-(3/4)*x + 23/4",
        "tangentX": 1
      },
      "simple": "Calculamos la distancia con Pitágoras entre $(-2, 1)$ y $(4, 9)$ (da $10$); para la línea perpendicular que pasa justo por la mitad, usamos el punto medio $(1, 5)$ y la pendiente volteada con signo opuesto ($-3/4$).",
      "alternativeMethods": [
        {
          "methodId": "distancia-forma-general",
          "badge": "Método 2 · Igualdad de distancias (Lugar geométrico)",
          "title": "Plantear $d(X, P) = d(X, Q)$ directamente",
          "when": "Te ahorra calcular pendientes cuando solo quieres la ecuación de la mediatriz.",
          "steps": [
            "Iguala distancias al cuadrado: $(x + 2)^2 + (y - 1)^2 = (x - 4)^2 + (y - 9)^2$.",
            "Expande y cancela $x^2$ e $y^2$: $4x - 2y + 5 = -8x - 18y + 97$.",
            "Agrupa: $12x + 16y = 92 \\implies 3x + 4y = 23 \\implies y = -\\frac{3}{4}x + \\frac{23}{4}$."
          ],
          "result": "$y = -\\frac{3}{4}x + \\frac{23}{4}$",
          "simple": "Como todo punto de la mediatriz está a la misma distancia de $P$ y de $Q$, igualar ambas distancias la genera automáticamente."
        }
      ],
      "methodId": "punto-pendiente"
    },
    {
      "title": "Distancia mínima desde un punto exterior hasta una recta",
      "problem": "Determina la distancia perpendicular desde $P_0(4, 5)$ hasta la recta $L: 3x + 4y - 12 = 0$ y encuentra el punto $Q$ más cercano sobre $L$.",
      "steps": [
        {
          "title": "Aplicar la fórmula analítica d(P₀, L) = |Ax₀ + By₀ + C| / √(A² + B²)",
          "math": "d = \\frac{|3(4) + 4(5) - 12|}{\\sqrt{3^2 + 4^2}} = \\frac{|12 + 20 - 12|}{5} = \\frac{20}{5} = 4\\text{ unidades}",
          "reason": "El vector normal (3, 4) tiene norma 5 y mide la proyección ortogonal hacia la recta."
        },
        {
          "title": "Encontrar la recta perpendicular que pasa por P₀(4, 5) y su intersección Q",
          "math": "L_{\\perp}: y - 5 = \\frac{4}{3}(x - 4) \\implies 4x - 3y = 1 \\implies Q\\left(\\frac{8}{5},\\; \\frac{9}{5}\\right)",
          "reason": "Comprobación: (4 - 8/5)² + (5 - 9/5)² = (12/5)² + (16/5)² = 400/25 = 16, luego √16 = 4."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "(12 - 3*x)/4",
        "tangentX": 1.6
      },
      "simple": "Usamos la fórmula directa de distancia punto-recta sustituyendo $(4, 5)$ en $3x+4y-12$ arriba y Pitágoras de $(3, 4)$ abajo ($5$), dando $4$. Luego trazamos la recta perpendicular que pasa por $(4, 5)$ para hallar el pie $Q(\\frac{8}{5}, \\frac{9}{5})$.",
      "alternativeMethods": [
        {
          "methodId": "distancia-forma-general",
          "badge": "Método 2 · Proyección vectorial sobre el vector normal",
          "title": "Moverte desde $P_0(4, 5)$ en dirección del vector normal $\\vec{n} = (3, 4)$ hasta caer en $L$",
          "when": "Sin memorizar ninguna fórmula de distancia: te da la distancia $d$ y el punto más cercano $Q$ a la vez.",
          "steps": [
            "Lee el vector normal desde $3x + 4y - 12 = 0$: $\\vec{n} = (3, 4)$, con recta paramétrica perpendicular $Q(t) = (4 + 3t,\\; 5 + 4t)$.",
            "Sustituye $Q(t)$ en $L$: $3(4 + 3t) + 4(5 + 4t) - 12 = 0 \\implies 25t + 20 = 0 \\implies t = -\\frac{4}{5}$.",
            "Halla $Q = (4 - \\frac{12}{5},\\; 5 - \\frac{16}{5}) = (\\frac{8}{5},\\; \\frac{9}{5})$ y su longitud de salto $d = |t|\\|\\vec{n}\\| = \\frac{4}{5} \\cdot 5 = 4$."
          ],
          "result": "$d = 4\\text{ unidades}$, $Q\\left(\\frac{8}{5},\\; \\frac{9}{5}\\right)$",
          "simple": "Caminas en línea recta siguiendo la flecha perpendicular $(3, 4)$ desde $(4, 5)$ hasta chocar con la recta; el tamaño de ese paso es $4$."
        }
      ],
      "methodId": "distancia-forma-general"
    }
  ],
  "commonMistakes": [
    {
      "title": "Invertir el orden de las coordenadas en la fórmula de la pendiente",
      "wrong": "$m = \\frac{x_2 - x_1}{y_2 - y_1}$",
      "right": "$m = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}$",
      "advice": "La variación vertical $\\Delta y$ va siempre en el numerador y la horizontal $\\Delta x$ en el denominador.",
      "simple": "Si arriba restas $y_2 - y_1$, abajo estás obligado a restar $x_2 - x_1$ en el mismo sentido; si cruzas el orden, la subida se vuelve bajada por error.",
      "methodId": "pendiente-ordenada"
    }
  ],
  "exercises": [
    {
      "id": "geo-2-ex1",
      "level": "basico",
      "statement": "Calcula la distancia entre los puntos $A(1, 2)$ y $B(4, 6)$ en el plano cartesiano.",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Distancia...",
      "whyCorrect": "Los incrementos son $\\Delta x = 3$ y $\\Delta y = 4$, por lo que $d = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.",
      "reviewTip": "Usa $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$.",
      "hints": [
        "Calcula las diferencias de coordenadas: $\\Delta x = 4 - 1 = 3$ y $\\Delta y = 6 - 2 = 4$.",
        "Aplica $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.",
        "Calcula $\\sqrt{3^2 + 4^2}$."
      ],
      "solutionSteps": [
        "$d = \\sqrt{(4 - 1)^2 + (6 - 2)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$."
      ],
      "methodId": "distancia-forma-general",
      "hintsByMethod": {
        "distancia-forma-general": [
          "Calcula las diferencias de coordenadas: $\\Delta x = 4 - 1 = 3$ y $\\Delta y = 6 - 2 = 4$.",
          "Aplica $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.",
          "Calcula $\\sqrt{3^2 + 4^2}$."
        ],
        "punto-pendiente": [
          "Usando el enfoque **Molde $y - y_0 = m(x - x_0)$**: Calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$ si te dan dos puntos.",
          "Aplica $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.",
          "Calcula $\\sqrt{3^2 + 4^2}$."
        ],
        "conicas-completar-cuadrados": [
          "Enfoque alternativo (**Cónicas por TCP**): Agrupa $(x^2 + Dx) + (y^2 + Ey) = -F$.",
          "Aplica $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.",
          "Calcula $\\sqrt{3^2 + 4^2}$."
        ]
      }
    },
    {
      "id": "geo-2-ex2",
      "level": "intermedio",
      "statement": "Encuentra la expresión $mx + b$ de la recta que pasa por $(0, -2)$ y $(3, 7)$. (Escribe p. ej. `3x - 2`).",
      "answer": "3*x - 2",
      "alternatives": [
        "3x-2",
        "3*x-2"
      ],
      "placeholder": "Ej: 3x - 2",
      "whyCorrect": "La pendiente es $m = \\frac{7 - (-2)}{3 - 0} = 3$ y la ordenada al origen es $b = -2$, resultando $3x - 2$.",
      "reviewTip": "Halla primero la pendiente $m = \\frac{y_2 - y_1}{x_2 - x_1}$ cuidando el doble signo en $7 - (-2)$.",
      "hints": [
        "Calcula primero la pendiente: $m = \\frac{7 - (-2)}{3 - 0}$.",
        "Como $m = \\frac{9}{3} = 3$ y el punto $(0, -2)$ nos da la ordenada al origen $b = -2$, sustituye en $mx + b$.",
        "Escribe la expresión lineal resultante."
      ],
      "solutionSteps": [
        "Pendiente: $m = \\frac{7 - (-2)}{3 - 0} = \\frac{9}{3} = 3$.",
        "Ordenada al origen: $b = -2$. Ecuación: $y = 3x - 2$."
      ],
      "methodId": "pendiente-ordenada",
      "hintsByMethod": {
        "pendiente-ordenada": [
          "Calcula primero la pendiente: $m = \\frac{7 - (-2)}{3 - 0}$.",
          "Como $m = \\frac{9}{3} = 3$ y el punto $(0, -2)$ nos da la ordenada al origen $b = -2$, sustituye en $mx + b$.",
          "Escribe la expresión lineal resultante."
        ],
        "punto-pendiente": [
          "Usando el enfoque **Molde $y - y_0 = m(x - x_0)$**: Calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$ si te dan dos puntos.",
          "Como $m = \\frac{9}{3} = 3$ y el punto $(0, -2)$ nos da la ordenada al origen $b = -2$, sustituye en $mx + b$.",
          "Escribe la expresión lineal resultante."
        ]
      }
    },
    {
      "id": "geo-2-ex3",
      "level": "avanzado",
      "statement": "¿Cuál es la pendiente de una recta perpendicular a la recta $2x + 6y - 5 = 0$?",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Pendiente perpendicular...",
      "whyCorrect": "Despejando $y = -\\frac{1}{3}x + \\frac{5}{6}$, la pendiente original es $m_1 = -\\frac{1}{3}$ y su recíproca de signo opuesto es $m_2 = 3$.",
      "reviewTip": "Despeja $y$ para identificar $m_1$ y luego calcula $m_2 = -\\frac{1}{m_1}$.",
      "hints": [
        "Primero despeja $y$ de la ecuación dada para conocer su pendiente $m_1$: $6y = -2x + 5$.",
        "La pendiente de la recta original es $m_1 = -\\frac{2}{6} = -\\frac{1}{3}$.",
        "La pendiente perpendicular cumple $m_2 = -\\frac{1}{m_1}$."
      ],
      "solutionSteps": [
        "Despejando $y$: $y = -\\frac{1}{3}x + \\frac{5}{6} \\Rightarrow m_1 = -\\frac{1}{3}$.",
        "Pendiente perpendicular: $m_2 = -\\frac{1}{-1/3} = 3$."
      ],
      "methodId": "distancia-forma-general",
      "hintsByMethod": {
        "distancia-forma-general": [
          "Primero despeja $y$ de la ecuación dada para conocer su pendiente $m_1$: $6y = -2x + 5$.",
          "La pendiente de la recta original es $m_1 = -\\frac{2}{6} = -\\frac{1}{3}$.",
          "La pendiente perpendicular cumple $m_2 = -\\frac{1}{m_1}$."
        ],
        "punto-pendiente": [
          "Usando el enfoque **Molde $y - y_0 = m(x - x_0)$**: Calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$ si te dan dos puntos.",
          "La pendiente de la recta original es $m_1 = -\\frac{2}{6} = -\\frac{1}{3}$.",
          "La pendiente perpendicular cumple $m_2 = -\\frac{1}{m_1}$."
        ],
        "pendiente-ordenada": [
          "Enfoque alternativo (**Despeje de b en y = mx + b**): Calcula $m$.",
          "La pendiente de la recta original es $m_1 = -\\frac{2}{6} = -\\frac{1}{3}$.",
          "La pendiente perpendicular cumple $m_2 = -\\frac{1}{m_1}$."
        ]
      }
    },
    {
      "id": "geo-2-ex4",
      "level": "basico",
      "statement": "Una carretera asciende en línea recta desde la estación $A(2, 5)$ hasta el mirador $B(6, 17)$ (coordenadas en kilómetros). ¿Cuál es la pendiente constante de ascenso de la carretera?",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Valor de la pendiente...",
      "whyCorrect": "La pendiente entre $A(2, 5)$ y $B(6, 17)$ es $m = \\frac{17 - 5}{6 - 2} = \\frac{12}{4} = 3$.",
      "reviewTip": "Usa $m = \\frac{y_2 - y_1}{x_2 - x_1}$ respetando el orden de la resta en numerador y denominador.",
      "hints": [
        "Calcula el cambio vertical: $\\Delta y = 17 - 5 = 12$.",
        "Calcula el cambio horizontal: $\\Delta x = 6 - 2 = 4$.",
        "Divide $\\frac{\\Delta y}{\\Delta x}$."
      ],
      "solutionSteps": [
        "$m = \\frac{17 - 5}{6 - 2} = \\frac{12}{4} = 3$."
      ],
      "methodId": "pendiente-ordenada",
      "hintsByMethod": {
        "pendiente-ordenada": [
          "Calcula el cambio vertical: $\\Delta y = 17 - 5 = 12$.",
          "Calcula el cambio horizontal: $\\Delta x = 6 - 2 = 4$.",
          "Divide $\\frac{\\Delta y}{\\Delta x}$."
        ],
        "punto-pendiente": [
          "Usando el enfoque **Molde $y - y_0 = m(x - x_0)$**: Calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$ si te dan dos puntos.",
          "Calcula el cambio horizontal: $\\Delta x = 6 - 2 = 4$.",
          "Divide $\\frac{\\Delta y}{\\Delta x}$."
        ],
        "distancia-forma-general": [
          "Enfoque alternativo (**Distancia mínima y forma general**): Fórmula rápida: ordena la recta como $Ax + By + C = 0$ y evalúa $\\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.",
          "Calcula el cambio horizontal: $\\Delta x = 6 - 2 = 4$.",
          "Divide $\\frac{\\Delta y}{\\Delta x}$."
        ]
      }
    },
    {
      "id": "geo-2-ex5",
      "level": "avanzado",
      "statement": "Un brazo robótico recorre una recta con pendiente $m_1 = 2$. Se coloca una guía perpendicular (normal) que pasa por $(1, 4)$ y cruza el eje $y$ en $(0, b)$. Calcula el valor exacto de la ordenada al origen $b$.",
      "answer": "9/2",
      "alternatives": [
        "9/2",
        "4.5",
        "\\frac{9}{2}"
      ],
      "placeholder": "Valor de b (ej: 9/2)...",
      "whyCorrect": "La pendiente perpendicular es $m_2 = -\\frac{1}{2}$. Sustituyendo $(1, 4)$ en $y = -\\frac{1}{2}x + b$: $4 = -\\frac{1}{2} + b \\Rightarrow b = \\frac{9}{2}$.",
      "reviewTip": "Dos rectas perpendiculares cumplen $m_1 \\cdot m_2 = -1$. Luego sustituye el punto conocido.",
      "hints": [
        "Halla la pendiente perpendicular: $m_2 = -\\frac{1}{m_1} = -\\frac{1}{2}$.",
        "Usa la ecuación punto-pendiente: $y - 4 = -\\frac{1}{2}(x - 1)$.",
        "Evalúa en $x = 0$ para hallar $b = 4 + \\frac{1}{2}$."
      ],
      "solutionSteps": [
        "Pendiente perpendicular: $m_2 = -\\frac{1}{2}$.",
        "Recta: $y = -\\frac{1}{2}x + b$. Con $(1, 4)$: $4 = -\\frac{1}{2}(1) + b \\Rightarrow b = \\frac{9}{2} = 4.5$."
      ],
      "methodId": "pendiente-ordenada",
      "hintsByMethod": {
        "pendiente-ordenada": [
          "Halla la pendiente perpendicular: $m_2 = -\\frac{1}{m_1} = -\\frac{1}{2}$.",
          "Usa la ecuación punto-pendiente: $y - 4 = -\\frac{1}{2}(x - 1)$.",
          "Evalúa en $x = 0$ para hallar $b = 4 + \\frac{1}{2}$."
        ],
        "punto-pendiente": [
          "Usando el enfoque **Molde $y - y_0 = m(x - x_0)$**: Calcula $m = \\frac{y_2 - y_1}{x_2 - x_1}$ si te dan dos puntos.",
          "Usa la ecuación punto-pendiente: $y - 4 = -\\frac{1}{2}(x - 1)$.",
          "Evalúa en $x = 0$ para hallar $b = 4 + \\frac{1}{2}$."
        ],
        "tangente-discriminante-cero": [
          "Enfoque alternativo (**Tangente con Δ = 0**): Plantea la familia de rectas que pasan por $(x_0, y_0)$: $y = m(x - x_0) + y_0$.",
          "Usa la ecuación punto-pendiente: $y - 4 = -\\frac{1}{2}(x - 1)$.",
          "Evalúa en $x = 0$ para hallar $b = 4 + \\frac{1}{2}$."
        ]
      }
    },
    {
      "id": "geo-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Determina la expresión $mx + b$ de la recta con pendiente $m = -2$ que pasa por el punto $P(3, 1)$.",
      "answer": "-2*x + 7",
      "alternatives": [
        "-2x+7",
        "-2*x+7",
        "7-2x",
        "7 - 2*x"
      ],
      "placeholder": "Ej. mx + b...",
      "whyCorrect": "Aplicando la ecuación punto-pendiente $y - 1 = -2(x - 3)$ y despejando $y$ se obtiene $y = -2x + 7$.",
      "reviewTip": "En $y - y_0 = m(x - x_0)$, cuida el producto de signos $-2(-3) = +6$ antes de sumar $1$.",
      "hints": [
        "Sustituye $m = -2$ y $(x_0, y_0) = (3, 1)$ en la ecuación punto-pendiente $y - y_0 = m(x - x_0)$.",
        "Expande el lado derecho: $y - 1 = -2x + 6$.",
        "Suma $1$ en ambos lados para despejar $y$ y escribe solo la expresión $mx + b$."
      ],
      "solutionSteps": [
        "Planteamos la forma punto-pendiente: $y - 1 = -2(x - 3)$.",
        "Distribuimos el coeficiente $-2$: $y - 1 = -2x + 6$.",
        "Despejamos $y$: $y = -2x + 7$."
      ],
      "methodId": "punto-pendiente",
      "hintsByMethod": {
        "punto-pendiente": [
          "Sustituye $m = -2$ y $(x_0, y_0) = (3, 1)$ en la ecuación punto-pendiente $y - y_0 = m(x - x_0)$.",
          "Expande el lado derecho: $y - 1 = -2x + 6$.",
          "Suma $1$ en ambos lados para despejar $y$ y escribe solo la expresión $mx + b$."
        ],
        "pendiente-ordenada": [
          "Parte de $y = mx + b$ con $m = -2$: $y = -2x + b$.",
          "Sustituye el punto $(3, 1)$: $1 = -2(3) + b \\implies 1 = -6 + b$.",
          "Despeja $b = 7$ y arma la expresión $-2x + 7$."
        ]
      }
    },
    {
      "id": "geo-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula la distancia perpendicular del punto $P(2, -1)$ a la recta $3x - 4y + 10 = 0$.",
      "answer": "4",
      "alternatives": [
        "4"
      ],
      "placeholder": "Distancia exacta...",
      "whyCorrect": "Aplicando $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$ obtenemos $d = \\frac{|3(2) - 4(-1) + 10|}{\\sqrt{3^2 + (-4)^2}} = \\frac{20}{5} = 4$.",
      "reviewTip": "Verifica el signo en $-4(-1) = +4$ y calcula $\\sqrt{A^2 + B^2} = \\sqrt{9 + 16} = 5$.",
      "hints": [
        "Identifica $A = 3$, $B = -4$, $C = 10$ y $(x_0, y_0) = (2, -1)$ en la fórmula $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.",
        "Evalúa el numerador: $|3(2) - 4(-1) + 10| = |6 + 4 + 10| = 20$.",
        "Calcula el denominador $\\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$ y efectúa la división $\\frac{20}{5}$."
      ],
      "solutionSteps": [
        "Sustituimos $A = 3, B = -4, C = 10$ y $(x_0, y_0) = (2, -1)$ en la fórmula de distancia punto-recta: $$d = \\frac{|3(2) - 4(-1) + 10|}{\\sqrt{3^2 + (-4)^2}}$$",
        "Simplificamos numerador y denominador: $$d = \\frac{|6 + 4 + 10|}{\\sqrt{9 + 16}} = \\frac{20}{5}$$",
        "Dividimos para obtener $d = 4$."
      ],
      "methodId": "distancia-forma-general",
      "hintsByMethod": {
        "distancia-forma-general": [
          "Identifica $A = 3$, $B = -4$, $C = 10$ y $(x_0, y_0) = (2, -1)$ en la fórmula $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.",
          "Evalúa el numerador: $|3(2) - 4(-1) + 10| = |6 + 4 + 10| = 20$.",
          "Calcula el denominador $\\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$ y efectúa la división $\\frac{20}{5}$."
        ],
        "recta-normal-casos-especiales": [
          "El vector normal a $3x - 4y + 10 = 0$ es $\\mathbf{n} = \\langle 3, -4 \\rangle$ de norma $\\|\\mathbf{n}\\| = 5$.",
          "La recta perpendicular que pasa por $P(2, -1)$ es $P + t\\mathbf{n} = (2 + 3t, -1 - 4t)$; al sustituir en la recta resulta $25t + 20 = 0 \\implies t = -\\frac{4}{5}$.",
          "La distancia es $|t|\\|\\mathbf{n}\\| = \\frac{4}{5} \\cdot 5 = 4$."
        ]
      }
    },
    {
      "id": "geo-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula el radio $r$ de la circunferencia definida por: $$x^2 + y^2 - 6x + 8y - 11 = 0$$",
      "answer": "6",
      "alternatives": [
        "6"
      ],
      "placeholder": "Valor del radio r...",
      "whyCorrect": "Completando cuadrados obtenemos $(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16 = 36$, de modo que $r = \\sqrt{36} = 6$.",
      "reviewTip": "Al completar cuadrados suma $(-6/2)^2 = 9$ y $(8/2)^2 = 16$ en ambos lados de la ecuación, y recuerda sacar raíz cuadrada a $r^2 = 36$.",
      "hints": [
        "Agrupa términos en $x$ y en $y$, y pasa el término independiente al lado derecho: $(x^2 - 6x) + (y^2 + 8y) = 11$.",
        "Completa ambos cuadrados sumando $9$ y $16$ en ambos lados: $(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16$.",
        "Identifica $r^2 = 36$ y extrae la raíz positiva $r = \\sqrt{36}$."
      ],
      "solutionSteps": [
        "Reordenamos la ecuación: $(x^2 - 6x) + (y^2 + 8y) = 11$.",
        "Completamos los trinomios cuadrados perfectos sumando $\\left(\\frac{-6}{2}\\right)^2 = 9$ y $\\left(\\frac{8}{2}\\right)^2 = 16$ a ambos miembros: $$(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16 = 36$$",
        "Comparando con $(x - h)^2 + (y - k)^2 = r^2$, tenemos $r^2 = 36 \\implies r = 6$."
      ],
      "methodId": "conicas-completar-cuadrados",
      "hintsByMethod": {
        "conicas-completar-cuadrados": [
          "Agrupa términos en $x$ y en $y$, y pasa el término independiente al lado derecho: $(x^2 - 6x) + (y^2 + 8y) = 11$.",
          "Completa ambos cuadrados sumando $9$ y $16$ en ambos lados: $(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16$.",
          "Identifica $r^2 = 36$ y extrae la raíz positiva $r = \\sqrt{36}$."
        ],
        "distancia-forma-general": [
          "Para $x^2 + y^2 + Dx + Ey + F = 0$, el centro es $\\left(-\\frac{D}{2}, -\\frac{E}{2}\\right) = (3, -4)$.",
          "Usa la fórmula directa del radio: $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F} = \\frac{1}{2}\\sqrt{36 + 64 - 4(-11)}$.",
          "Evalúa $\\frac{1}{2}\\sqrt{144} = \\frac{12}{2} = 6$."
        ]
      }
    },
    {
      "id": "geo-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "tangente-discriminante-cero",
      "statement": "Determina el valor exacto de $k$ para que la recta $y = 2x + k$ sea tangente a la parábola $y = x^2 + 5$ (imponiendo la condición de discriminante $\\Delta = 0$).",
      "answer": "4",
      "alternatives": [
        "4",
        "k = 4"
      ],
      "placeholder": "Valor exacto de k...",
      "whyCorrect": "Al igualar $x^2 + 5 = 2x + k \\iff x^2 - 2x + (5 - k) = 0$. La tangencia exige una única intersección ($\\Delta = 0$): $(-2)^2 - 4(1)(5 - k) = 4k - 16 = 0 \\iff k = 4$.",
      "reviewTip": "Una recta es tangente a una parábola (no paralela a su eje) si y solo si la cuadrática de intersección tiene discriminante $\\Delta = b^2 - 4ac = 0$.",
      "hints": [
        "Iguala ambas ecuaciones para buscar los puntos de intersección: $x^2 + 5 = 2x + k$.",
        "Escribe la ecuación cuadrática estándar: $x^2 - 2x + (5 - k) = 0$.",
        "Impón $\\Delta = (-2)^2 - 4(1)(5 - k) = 0$ y despeja $k$."
      ],
      "solutionSteps": [
        "Igualamos las ordenadas para hallar la intersección: $x^2 + 5 = 2x + k \\iff x^2 - 2x + (5 - k) = 0$.",
        "Para que la recta sea tangente, la ecuación debe tener una raíz real doble ($\\Delta = 0$): $(-2)^2 - 4(1)(5 - k) = 0$.",
        "Resolvemos mediante equivalencias: $4 - 20 + 4k = 0 \\iff 4k = 16 \\iff k = 4$.",
        "Comprobación: con $k = 4$, $x^2 - 2x + 1 = (x - 1)^2 = 0$ da un único punto de tangencia $(1, 6)$ $\\implies \\therefore\\; k = 4 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "tangente-discriminante-cero": [
          "Iguala ambas ecuaciones para buscar los puntos de intersección: $x^2 + 5 = 2x + k$.",
          "Escribe la ecuación cuadrática estándar: $x^2 - 2x + (5 - k) = 0$.",
          "Impón $\\Delta = (-2)^2 - 4(1)(5 - k) = 0$ y despeja $k$."
        ],
        "conicas-completar-cuadrados": [
          "En $x^2 - 2x + (5 - k) = 0$, completa el cuadrado: $(x - 1)^2 + (4 - k) = 0$.",
          "Para tener solución única (vértice tocando el eje), el término constante debe anularse: $4 - k = 0$.",
          "Por tanto $k = 4$."
        ]
      }
    },
    {
      "id": "geo-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "conicas-completar-cuadrados",
      "statement": "La circunferencia $x^2 + y^2 - 4x + 2y - 20 = 0$ pasa por el punto $P(5, 3)$. Halla la ordenada al origen $b$ de la recta tangente a dicha circunferencia en el punto $P$ (como fracción irreducible).",
      "answer": "27/4",
      "alternatives": [
        "27/4",
        "6.75",
        "b = 27/4"
      ],
      "placeholder": "Ordenada al origen b (ej. 27/4)...",
      "whyCorrect": "Completando cuadrados: $(x - 2)^2 + (y + 1)^2 = 25$, centro $C(2, -1)$. El radio $CP$ tiene pendiente $m_N = \\frac{3 - (-1)}{5 - 2} = \\frac{4}{3}$, por lo que la tangente perpendicular tiene $m_T = -\\frac{3}{4}$. Con $P(5, 3)$, $y = -\\frac{3}{4}x + \\frac{27}{4}$, luego $b = \\frac{27}{4}$.",
      "reviewTip": "La recta tangente a una circunferencia en un punto $P$ es siempre perpendicular al radio $CP$: halla el centro, calcula $m_{CP}$, toma el recíproco negativo y aplica punto-pendiente.",
      "hints": [
        "Completa cuadrados en $x^2 - 4x + y^2 + 2y = 20$ para hallar el centro $C(2, -1)$ y verificar que $r = 5$ y $P(5, 3)$ está sobre la circunferencia.",
        "Calcula la pendiente del radio (recta normal) $CP$: $m_N = \\frac{3 - (-1)}{5 - 2} = \\frac{4}{3}$, y obtén la pendiente tangente $m_T = -\\frac{1}{m_N} = -\\frac{3}{4}$.",
        "Aplica $y - 3 = -\\frac{3}{4}(x - 5)$ y despeja $y = mx + b$ para leer $b$."
      ],
      "solutionSteps": [
        "Completamos cuadrados: $(x - 2)^2 + (y + 1)^2 = 20 + 4 + 1 = 25 \\implies C(2, -1),\\; r = 5$. Verificamos $P(5, 3)$: $(5 - 2)^2 + (3 + 1)^2 = 9 + 16 = 25$.",
        "Calculamos la pendiente del radio normal $CP$: $m_N = \\frac{3 - (-1)}{5 - 2} = \\frac{4}{3} \\implies m_T = -\\frac{3}{4}$ ($\\because$ la tangente es perpendicular al radio en $P$).",
        "Construimos la recta tangente por punto-pendiente: $y - 3 = -\\frac{3}{4}(x - 5) \\iff y = -\\frac{3}{4}x + \\frac{15}{4} + 3 = -\\frac{3}{4}x + \\frac{27}{4}$.",
        "Leemos la ordenada al origen $b$: $\\therefore\\; b = \\frac{27}{4} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "conicas-completar-cuadrados": [
          "Completa cuadrados en $x^2 - 4x + y^2 + 2y = 20$ para hallar el centro $C(2, -1)$ y verificar que $r = 5$ y $P(5, 3)$ está sobre la circunferencia.",
          "Calcula la pendiente del radio (recta normal) $CP$: $m_N = \\frac{3 - (-1)}{5 - 2} = \\frac{4}{3}$, y obtén la pendiente tangente $m_T = -\\frac{1}{m_N} = -\\frac{3}{4}$.",
          "Aplica $y - 3 = -\\frac{3}{4}(x - 5)$ y despeja $y = mx + b$ para leer $b$."
        ],
        "punto-pendiente": [
          "Con el centro $C(2, -1)$ y el punto $P(5, 3)$, la pendiente normal es $m_N = \\frac{4}{3}$ y la tangente es $m_T = -\\frac{3}{4}$.",
          "Sustituye $P(5, 3)$ en $y = m_T x + b$: $3 = -\\frac{3}{4}(5) + b$.",
          "Despeja $b = 3 + \\frac{15}{4} = \\frac{27}{4}$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuáles son las coordenadas del punto medio del segmento que une $P(-2, 5)$ y $Q(6, 1)$?",
      "options": [
        "$(2, 3)$",
        "$(4, 6)$",
        "$(2, 2)$",
        "$(4, 3)$"
      ],
      "correctIndex": 0,
      "explanation": "$M = \\left(\\frac{-2 + 6}{2}, \\frac{5 + 1}{2}\\right) = (2, 3)$.",
      "methodId": "punto-pendiente"
    },
    {
      "methodId": "recta-normal-casos-especiales",
      "question": "Si la recta tangente a una curva en $(2, 5)$ tiene pendiente $m_T = 3$, ¿cuál es la pendiente de la recta normal?",
      "options": [
        "$-3$",
        "$\\frac{1}{3}$",
        "$-\\frac{1}{3}$",
        "$3$"
      ],
      "correctIndex": 2,
      "explanation": "La recta normal es perpendicular a la tangente, por lo que cumple $m_T \\cdot m_N = -1 \\implies m_N = -\\frac{1}{3}$."
    },
    {
      "methodId": "recta-normal-casos-especiales",
      "question": "En el vértice $(3, 1)$ de una parábola, la recta tangente es horizontal ($m_T = 0$). ¿Cuál es la ecuación de la recta normal?",
      "options": [
        "$x = 1$",
        "$y = 1$",
        "$y = 3$",
        "$x = 3$"
      ],
      "correctIndex": 3,
      "explanation": "La perpendicular a una recta horizontal $y = 1$ que pasa por $(3, 1)$ es la recta vertical $x = 3$."
    },
    {
      "methodId": "tangente-discriminante-cero",
      "question": "Al intersectar una recta con una parábola, ¿qué condición sobre el discriminante $\\Delta$ garantiza tangencia?",
      "options": [
        "$\\Delta = 0$",
        "$\\Delta > 0$",
        "$\\Delta < 0$",
        "$\\Delta = 1$"
      ],
      "correctIndex": 0,
      "explanation": "$\\Delta = 0$ implica una única raíz doble, es decir un solo punto de contacto tangente."
    },
    {
      "methodId": "conicas-completar-cuadrados",
      "question": "¿Cuáles son el centro y el radio de la circunferencia $(x - 4)^2 + (y + 2)^2 = 36$?",
      "options": [
        "Centro $(-4, 2)$ y radio $r = 6$",
        "Centro $(4, -2)$ y radio $r = 6$",
        "Centro $(4, -2)$ y radio $r = 36$",
        "Centro $(-4, -2)$ y radio $r = 6$"
      ],
      "correctIndex": 1,
      "explanation": "Comparando con $(x - h)^2 + (y - k)^2 = r^2$, tenemos $h = 4$, $k = -2$ y $r = \\sqrt{36} = 6$."
    }
  ]
});
})(window.MatInteractiva);
