/* ==========================================================================
   MATETIC - Tema Autónomo: Trigonometría — Razones Trigonométricas, Radianes y Círculo Unitario
   Archivo: js/data/topics/trig-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('trigonometria', {
  "id": "trig-1",
  "title": "Razones Trigonométricas, Radianes y Círculo Unitario",
  "summary": "Definición de seno, coseno, tangente y recíprocas, medida en radianes indispensable para el Cálculo y ángulos notables.",
  "graphPreset": "sin(x)",
  "interactiveGraph": {
    "mode": "general",
    "title": "Ondas Periódicas: Seno, Coseno y Tangente (en Radianes)",
    "description": "Explora la periodicidad de $2\\pi \\approx 6.283$ radianes de las ondas $\\operatorname{sen}(x)$ y $\\cos(x)$.",
    "fnExpr": "sin(x)",
    "initialX0": 1.57,
    "presets": [
      {
        "label": "$f(x) = \\operatorname{sen}(x)$",
        "expr": "sin(x)",
        "x0": 1.57
      },
      {
        "label": "$f(x) = \\cos(x)$",
        "expr": "cos(x)",
        "x0": 0
      },
      {
        "label": "$f(x) = \\tan(x)$",
        "expr": "tan(x)",
        "x0": 0.785
      }
    ]
  },
  "theory": {
    "intro": [
      "La **Trigonometría** estudia las relaciones entre los lados y los ángulos de los triángulos y las funciones periódicas definidas sobre el **círculo unitario** ($x^2 + y^2 = 1$).",
      "En Cálculo Diferencial e Integral (límites trigonométricos, derivadas e integrales de $\\operatorname{sen}(x)$ y $\\cos(x)$), los ángulos se miden obligatoriamente en **radianes**, ya que solo en radianes se cumple que $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(x)}{x} = 1$ y que $\\frac{d}{dx}[\\operatorname{sen}(x)] = \\cos(x)$."
    ],
    "prerequisites": [
      "Teorema de Pitágoras en el triángulo rectángulo: $a^2 + b^2 = c^2$.",
      "Longitud de la circunferencia de radio $r$: $L = 2\\pi r$."
    ],
    "detailedExplanation": [
      "Un **radián** es la medida del ángulo central que subtiende un arco de longitud igual al radio de la circunferencia. Como la circunferencia completa mide $2\\pi r$, un giro completo de $360^\\circ$ equivale exactamente a $2\\pi$ radianes, y media vuelta ($180^\\circ$) equivale a $\\pi$ radianes.",
      "En el círculo unitario ($r = 1$), cualquier ángulo $\\theta$ medido desde el semieje positivo $X$ determina un punto único sobre la circunferencia cuyas coordenadas son exactamente $P(\\cos(\\theta), \\operatorname{sen}(\\theta))$."
    ],
    "concepts": [
      {
        "title": "1. Razones Directas (SOH-CAH-TOA)",
        "body": "$\\operatorname{sen}(\\theta) = \\frac{\\text{Opuesto}}{\\text{Hipotenusa}}$, $\\cos(\\theta) = \\frac{\\text{Adyacente}}{\\text{Hipotenusa}}$, $\\tan(\\theta) = \\frac{\\text{Opuesto}}{\\text{Adyacente}} = \\frac{\\operatorname{sen}(\\theta)}{\\cos(\\theta)}$.",
        "simple": "SOH-CAH-TOA resume las tres razones: Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente."
      },
      {
        "title": "2. Razones Recíprocas",
        "body": "Secante: $\\sec(\\theta) = \\frac{1}{\\cos(\\theta)}$. Cosecante: $\\csc(\\theta) = \\frac{1}{\\operatorname{sen}(\\theta)}$. Cotangente: $\\cot(\\theta) = \\frac{\\cos(\\theta)}{\\operatorname{sen}(\\theta)}$.",
        "simple": "Cosecante, secante y cotangente son simplemente las tres primeras vueltas cabeza abajo."
      },
      {
        "title": "3. Ángulos Notables en Radianes",
        "body": "$30^\\circ = \\frac{\\pi}{6}$ ($\\operatorname{sen}=\\frac{1}{2}, \\cos=\\frac{\\sqrt{3}}{2}$); $45^\\circ = \\frac{\\pi}{4}$ ($\\operatorname{sen}=\\cos=\\frac{\\sqrt{2}}{2}$); $60^\\circ = \\frac{\\pi}{3}$ ($\\operatorname{sen}=\\frac{\\sqrt{3}}{2}, \\cos=\\frac{1}{2}$).",
        "simple": "Los ángulos famosos ($30^\\circ, 45^\\circ, 60^\\circ$) son $\\pi/6, \\pi/4, \\pi/3$ en radianes y se calculan exacto sin decimales."
      }
    ],
    "formulas": [
      {
        "label": "Conversión entre Grados y Radianes",
        "expr": "\\theta_{\\text{rad}} = \\theta_{\\text{grados}} \\cdot \\frac{\\pi}{180^\\circ} \\quad ; \\quad \\theta_{\\text{grados}} = \\theta_{\\text{rad}} \\cdot \\frac{180^\\circ}{\\pi}",
        "note": "Equivalencias esenciales: π/6 = 30°, π/4 = 45°, π/3 = 60°, π/2 = 90°, π = 180°, 2π = 360°.",
        "simple": "Regla de tres mental: $\\pi\\text{ rad} = 180^\\circ$. Para pasar a radianes multiplicas por $\\frac{\\pi}{180}$; para pasar a grados multiplicas por $\\frac{180}{\\pi}$."
      }
    ],
    "theorems": [
      {
        "badge": "Definición Geométrica en ℝ",
        "title": "Medida en Radianes y Coordenadas en el Círculo Unitario",
        "hypothesis": "Considérese una circunferencia de radio $r > 0$ (en particular el círculo unitario $x^2 + y^2 = 1$) y un arco orientado de longitud $s$.",
        "statement": "El ángulo central en radianes es el cociente adimensional $\\theta = \\frac{s}{r}$, de modo que $2\\pi\\text{ rad} = 360^\\circ$, y el punto terminal sobre el círculo unitario tiene coordenadas $(\\cos\\theta, \\operatorname{sen}\\theta)$.",
        "proofSteps": [
          "Una circunferencia completa de radio $r$ tiene perímetro $s = 2\\pi r$, luego el ángulo completo mide $\\theta = \\frac{2\\pi r}{r} = 2\\pi\\text{ rad} = 360^\\circ \\implies \\pi\\text{ rad} = 180^\\circ$.",
          "Como los ángulos en el Cálculo exigen razones adimensionales (para que $\\lim_{h\\to 0} \\frac{\\operatorname{sen} h}{h} = 1$), toda derivada e integral trigonométrica utiliza siempre radianes. $\\blacksquare$"
        ],
        "simple": "Una vuelta completa del círculo tiene circunferencia $2\\pi r$, así que siempre mide $2\\pi$ radianes independientemente del tamaño del radio."
      }
    ],
    "simpleIntro": "La trigonometría conecta ángulos con medidas de lados, y los radianes miden los ángulos usando la longitud real del arco de un círculo. En Cálculo todas las derivadas e integrales trigonométricas exigen obligatoriamente radianes.",
    "simplePrereqs": "Necesitas saber qué son cateto opuesto, cateto adyacente e hipotenusa respecto a un ángulo, y que media vuelta en círculo son $180^\\circ = \\pi\\text{ rad}$.",
    "detailedSimple": [
      "Un radián ocurre cuando doblas un cordón del tamaño exacto del radio alrededor del borde del círculo; en medio círculo caben $\\pi$ (aprox. $3.1416$) radios.",
      "En el círculo de radio $1$, el $\\cos$ es simplemente qué tan a la derecha/izquierda está el punto ($x$) y el $\\operatorname{sen}$ qué tan arriba/abajo está ($y$)."
    ]
  },
  "methods": [
    {
      "id": "triangulo-auxiliar",
      "badge": "Forma 1 · Triángulo de Pitágoras",
      "title": "Construir un triángulo rectángulo auxiliar para sacar las 6 razones",
      "when": "Cuando te dan el valor de UNA razón trigonométrica y necesitas las demás.",
      "idea": "Dibuja un triángulo rectángulo etiquetando los dos lados conocidos de la fracción, halla el tercero por Pitágoras y lee las 6 razones.",
      "simple": "Con un dibujito rápido del triángulo rectángulo encuentras todas las razones sin memorizar fórmulas trigonométricas.",
      "steps": [
        "Etiqueta los lados correspondientes según SOH-CAH-TOA.",
        "Halla el lado faltante con $a^2 + b^2 = c^2$.",
        "Ajusta los signos ($+$ o $-$) según el cuadrante si el ángulo pasa de $90^\\circ$."
      ],
      "miniExample": "Si $\\operatorname{sen}\\theta = 8/17$: opuesto $=8$, hip $=17 \\implies \\text{ady} = \\sqrt{17^2-8^2} = 15 \\implies \\cos\\theta = 15/17$.",
      "moreExamples": [
        {
          "title": "Hallar coseno y tangente desde seno agudo",
          "problem": "Si $\\operatorname{sen}\\theta = \\frac{5}{13}$ con $\\theta$ agudo, calcula $\\cos\\theta$ y $\\tan\\theta$.",
          "steps": [
            "Ubica opuesto $= 5$ e hipotenusa $= 13$; por terna $5$-$12$-$13$, el adyacente es $12$.",
            "Lee las razones: $\\cos\\theta = \\frac{12}{13}$ y $\\tan\\theta = \\frac{5}{12}$."
          ],
          "result": "$\\cos\\theta = \\frac{12}{13},\\; \\tan\\theta = \\frac{5}{12}$"
        },
        {
          "title": "Hallar seno y secante desde tangente",
          "problem": "Si $\\tan\\theta = \\frac{4}{3}$ en el cuadrante I, halla $\\operatorname{sen}\\theta$ y $\\sec\\theta$.",
          "steps": [
            "Cateto opuesto $= 4$, adyacente $= 3$, luego la hipotenusa es $\\sqrt{4^2 + 3^2} = 5$.",
            "Entonces $\\operatorname{sen}\\theta = \\frac{4}{5}$ y $\\sec\\theta = \\frac{5}{3}$."
          ],
          "result": "$\\operatorname{sen}\\theta = \\frac{4}{5},\\; \\sec\\theta = \\frac{5}{3}$"
        }
      ],
      "tags": [
        "trigonometria",
        "pitagoras",
        "razones"
      ],
      "solverMethodId": "triangle"
    },
    {
      "id": "circulo-unitario-referencia",
      "badge": "Forma 2 · Círculo Unitario y Referencia",
      "title": "Reducir ángulos de cuadrantes II, III y IV al primer cuadrante",
      "when": "Imprescindible para evaluar ángulos como $\\frac{4\\pi}{3}$, $\\frac{5\\pi}{6}$ o $\\frac{7\\pi}{4}$ sin calculadora.",
      "idea": "Calcula cuánto dista el ángulo del eje $X$ más cercano (ángulo de referencia), toma el valor exacto del primer cuadrante y ponle el signo $(x, y)$ del cuadrante.",
      "simple": "Todo ángulo grande copia los mismos números que $30^\\circ, 45^\\circ$ o $60^\\circ$; el cuadrante solo decide si lleva signo positivo o negativo.",
      "steps": [
        "Ubica el cuadrante (I: $0..90^\\circ$, II: $90^\\circ..180^\\circ$, III: $180^\\circ..270^\\circ$, IV: $270^\\circ..360^\\circ$).",
        "Halla la distancia al eje horizontal $\\pi$ o $2\\pi$: ese es tu ángulo agudo equivalente.",
        "Aplica los signos por cuadrante (\"Todas Sin TAcos\": I Todas $+$, II Sen $+$, III Tan $+$, IV Cos $+$)."
      ],
      "miniExample": "$4\\pi/3 = \\pi + \\pi/3$ está en cuadrante III (Tan $+$, Sen y Cos $-$), luego $\\cos(4\\pi/3) = -\\cos(\\pi/3) = -1/2$.",
      "moreExamples": [
        {
          "title": "Ángulo en el segundo cuadrante",
          "problem": "Calcula $\\cos(150^\\circ)$ y $\\operatorname{sen}(150^\\circ)$.",
          "steps": [
            "Ángulo de referencia: $180^\\circ - 150^\\circ = 30^\\circ$.",
            "En el cuadrante II, el seno es positivo y el coseno es negativo: $\\operatorname{sen}150^\\circ = \\frac{1}{2}$ y $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$."
          ],
          "result": "$\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2},\\; \\operatorname{sen}150^\\circ = \\frac{1}{2}$"
        },
        {
          "title": "Ángulo en radianes en el cuarto cuadrante",
          "problem": "Evalúa $\\tan\\left(\\frac{7\\pi}{4}\\right)$.",
          "steps": [
            "Está en el cuadrante IV con referencia $2\\pi - \\frac{7\\pi}{4} = \\frac{\\pi}{4}$.",
            "Como $\\tan(\\pi/4) = 1$ y en el cuadrante IV la tangente es negativa, resulta $-1$."
          ],
          "result": "$-1$"
        }
      ],
      "tags": [
        "trigonometria",
        "circulo-unitario",
        "radianes"
      ]
    },
    {
      "id": "identidad-pitagorica",
      "badge": "Forma 3 · Identidad pitagórica",
      "title": "Calcular $\\cos\\theta$ usando $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$",
      "when": "Cuando prefieres puro cálculo algebraico sin dibujar triángulos.",
      "idea": "Despejas $\\cos\\theta = \\pm\\sqrt{1 - \\operatorname{sen}^2\\theta}$ eligiendo el signo del cuadrante.",
      "simple": "Usando la identidad pitagórica sacas el coseno despejando directo de la suma de cuadrados igual a $1$.",
      "steps": [
        "Sustituye la razón conocida en $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$.",
        "Saca la raíz y selecciona $+$ o $-$ según el cuadrante.",
        "Calcula $\\tan\\theta = \\operatorname{sen}\\theta / \\cos\\theta$ y voltea para las recíprocas."
      ],
      "miniExample": "Si $\\operatorname{sen}\\theta = 8/17$ en Q1: $\\cos\\theta = \\sqrt{1 - 64/289} = \\sqrt{225/289} = 15/17$.",
      "moreExamples": [
        {
          "title": "Coseno en cuadrante III usando la identidad",
          "problem": "Si $\\operatorname{sen}\\theta = -\\frac{3}{5}$ y $\\theta$ está en el cuadrante III, halla $\\cos\\theta$.",
          "steps": [
            "$\\cos^2\\theta = 1 - \\left(-\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$.",
            "En el cuadrante III el coseno es negativo, así que $\\cos\\theta = -\\frac{4}{5}$."
          ],
          "result": "$-\\frac{4}{5}$"
        },
        {
          "title": "Secante desde tangente con $1 + \\tan^2\\theta = \\sec^2\\theta$",
          "problem": "Si $\\tan\\theta = \\sqrt{3}$ en el cuadrante I, calcula $\\sec\\theta$.",
          "steps": [
            "$\\sec^2\\theta = 1 + (\\sqrt{3})^2 = 1 + 3 = 4$.",
            "Al estar en el cuadrante I, se toma la raíz positiva: $\\sec\\theta = 2$."
          ],
          "result": "$2$"
        }
      ],
      "tags": [
        "trigonometria",
        "identidades"
      ]
    },
    {
      "id": "reduccion-primer-cuadrante-astc",
      "badge": "Forma 4 · Regla ASTC y referencia",
      "title": "Reducción al primer cuadrante con ángulo de referencia y signos (ASTC)",
      "when": "Para evaluar razones exactas de ángulos mayores a $90^\\circ$ o negativos (como $150^\\circ, 225^\\circ, 300^\\circ, -\\pi/3$).",
      "idea": "Calcula la distancia angular $\\theta_{\\text{ref}}$ al eje horizontal ($180^\\circ$ o $360^\\circ$) y asigna el signo según el cuadrante (I: Todas, II: Seno, III: Tangente, IV: Coseno).",
      "simple": "Mira cuánto le falta o se pasa el ángulo del eje horizontal ($180^\\circ$ o $360^\\circ$): el número es igual al del primer cuadrante y solo pones el signo del cuadrante.",
      "steps": [
        "Ubica el cuadrante del ángulo $\\theta$ (si es negativo o mayor a $360^\\circ$, suma/resta vueltas de $360^\\circ$).",
        "Halla $\\theta_{\\text{ref}}$: en II es $180^\\circ - \\theta$; en III es $\\theta - 180^\\circ$; en IV es $360^\\circ - \\theta$.",
        "Aplica el signo según el cuadrante (ASTC) al valor exacto de $\\theta_{\\text{ref}}$."
      ],
      "miniExample": "$\\cos(210^\\circ)$: cuadrante III ($\\cos < 0$), $\\theta_{\\text{ref}} = 210^\\circ - 180^\\circ = 30^\\circ \\implies \\cos(210^\\circ) = -\\cos(30^\\circ) = -\\frac{\\sqrt{3}}{2}$.",
      "moreExamples": [
        {
          "title": "Seno en radianes en cuadrante IV",
          "problem": "Evalúa $\\sin\\left(\\frac{5\\pi}{3}\\right)$.",
          "steps": [
            "$\\frac{5\\pi}{3} = 300^\\circ$ está en cuadrante IV (seno negativo), referencia $2\\pi - \\frac{5\\pi}{3} = \\frac{\\pi}{3}$.",
            "Por tanto $\\sin\\left(\\frac{5\\pi}{3}\\right) = -\\sin\\left(\\frac{\\pi}{3}\\right) = -\\frac{\\sqrt{3}}{2}$."
          ],
          "result": "$-\\dfrac{\\sqrt{3}}{2}$"
        },
        {
          "title": "Tangente en cuadrante II",
          "problem": "Calcula $\\tan(135^\\circ)$.",
          "steps": [
            "Cuadrante II ($\\tan < 0$) con referencia $180^\\circ - 135^\\circ = 45^\\circ$.",
            "$\\tan(135^\\circ) = -\\tan(45^\\circ) = -1$."
          ],
          "result": "$-1$"
        }
      ],
      "tags": [
        "trigonometria",
        "cuadrantes",
        "referencia"
      ]
    },
    {
      "id": "regla-mano-angulos-notables",
      "badge": "Forma 5 · Ángulos notables exactos",
      "title": "Tabla rápida $\\frac{\\sqrt{n}}{2}$ para ángulos notables ($0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$)",
      "when": "Para recordar sin dudar los valores exactos de seno, coseno y tangente sin depender de decimales aproximados.",
      "idea": "Para $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$, el seno sigue $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ y el coseno va exactamente al revés.",
      "simple": "Cuenta del $0$ al $4$, sácales raíz y divide entre $2$: eso te da todos los senos notables. Al revés ($4$ al $0$) te da todos los cosenos.",
      "steps": [
        "Escribe $n = 0, 1, 2, 3, 4$ para $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$.",
        "Obtén $\\sin\\theta = \\frac{\\sqrt{n}}{2}$ y $\\cos\\theta = \\frac{\\sqrt{4-n}}{2}$.",
        "Calcula $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ dividiendo ambos numeradores."
      ],
      "miniExample": "Para $60^\\circ$ ($n=3$): $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$.",
      "moreExamples": [
        {
          "title": "Evaluación exacta sin calculadora",
          "problem": "Evalúa $\\sin^2(60^\\circ) + \\cos(60^\\circ)\\tan(45^\\circ)$.",
          "steps": [
            "Sustituimos valores exactos: $\\left(\\frac{\\sqrt{3}}{2}\\right)^2 + \\frac{1}{2}(1) = \\frac{3}{4} + \\frac{1}{2}$.",
            "Sumamos fracciones: $\\frac{3 + 2}{4} = \\frac{5}{4}$."
          ],
          "result": "$\\dfrac{5}{4}$"
        },
        {
          "title": "Conversión y evaluación en radianes",
          "problem": "Calcula $\\sec\\left(\\frac{\\pi}{6}\\right) \\cdot \\sin\\left(\\frac{\\pi}{3}\\right)$.",
          "steps": [
            "$\\frac{\\pi}{6} = 30^\\circ \\implies \\sec 30^\\circ = \\frac{1}{\\cos 30^\\circ} = \\frac{2}{\\sqrt{3}}$.",
            "Multiplicamos por $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$: $\\frac{2}{\\sqrt{3}} \\cdot \\frac{\\sqrt{3}}{2} = 1$."
          ],
          "result": "$1$"
        }
      ],
      "tags": [
        "trigonometria",
        "angulos-notables"
      ]
    }
  ],
  "examples": [
    {
      "title": "Determinación de todas las razones trigonométricas mediante Pitágoras",
      "problem": "En un triángulo rectángulo, el cateto opuesto a $\\theta$ mide $8$ y el cateto adyacente mide $15$. Calcula $\\operatorname{sen}(\\theta)$, $\\cos(\\theta)$ y $\\sec(\\theta)$.",
      "steps": [
        {
          "title": "Hallar la hipotenusa por el Teorema de Pitágoras",
          "math": "c = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17",
          "reason": "La hipotenusa mide 17 unidades."
        },
        {
          "title": "Formar las razones trigonométricas pedidas",
          "math": "\\operatorname{sen}(\\theta) = \\frac{8}{17}, \\quad \\cos(\\theta) = \\frac{15}{17}, \\quad \\sec(\\theta) = \\frac{1}{\\cos(\\theta)} = \\frac{17}{15}",
          "reason": "La secante es la razón recíproca del coseno."
        }
      ],
      "simple": "Con opuesto $8$ e hipotenusa $17$, Pitágoras nos da el adyacente ($15$); con los tres lados completos leemos seno, coseno y tangente, y luego las volteamos para tener las otras tres.",
      "alternativeMethods": [
        {
          "methodId": "identidad-pitagorica",
          "badge": "Método 2 · Identidades algebraicas sin dibujo",
          "title": "Despejar $\\cos\\theta$ desde $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$",
          "when": "Alternativa puramente simbólica.",
          "steps": [
            "$\\operatorname{sen}\\theta = \\frac{8}{17} \\implies \\cos\\theta = \\sqrt{1 - \\left(\\frac{8}{17}\\right)^2} = \\sqrt{\\frac{225}{289}} = \\frac{15}{17}$.",
            "$\\tan\\theta = \\frac{8/17}{15/17} = \\frac{8}{15}$.",
            "Recíprocas invirtiendo: $\\csc\\theta = \\frac{17}{8}$, $\\sec\\theta = \\frac{17}{15}$, $\\cot\\theta = \\frac{15}{8}$."
          ],
          "result": "$\\operatorname{sen}=\\frac{8}{17},\\;\\cos=\\frac{15}{17},\\;\\tan=\\frac{8}{15}$",
          "simple": "Calculas el seno como fracción, usas $1 - \\operatorname{sen}^2$ para el coseno y divides ambos para la tangente."
        }
      ],
      "methodId": "triangulo-auxiliar"
    },
    {
      "title": "Evaluación exacta en el III cuadrante desde ángulo en radianes",
      "problem": "Convierte $\\theta = \\frac{4\\pi}{3}\\text{ rad}$ a grados sexagesimales y halla $\\cos\\left(\\frac{4\\pi}{3}\\right)$, $\\operatorname{sen}\\left(\\frac{4\\pi}{3}\\right)$ y $\\tan\\left(\\frac{4\\pi}{3}\\right)$.",
      "steps": [
        {
          "title": "Convertir a grados y ubicar cuadrante y ángulo de referencia",
          "math": "\\theta = \\frac{4\\pi}{3} \\cdot \\frac{180^\\circ}{\\pi} = 240^\\circ = 180^\\circ + 60^\\circ \\quad (\\text{III Cuadrante, ref. } 60^\\circ)",
          "reason": "En el tercer cuadrante tanto el coseno como el seno son negativos."
        },
        {
          "title": "Aplicar signos del III cuadrante sobre los valores de 60° (π/3)",
          "math": "\\cos\\left(\\frac{4\\pi}{3}\\right) = -\\frac{1}{2}, \\quad \\operatorname{sen}\\left(\\frac{4\\pi}{3}\\right) = -\\frac{\\sqrt{3}}{2}, \\quad \\tan\\left(\\frac{4\\pi}{3}\\right) = \\frac{-\\sqrt{3}/2}{-1/2} = \\sqrt{3}",
          "reason": "Verificamos pitagórica: (-1/2)² + (-√3/2)² = 1/4 + 3/4 = 1."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "sin(x)",
        "tangentX": 4.1888
      },
      "simple": "Como $4\\pi/3$ equivale a $240^\\circ$ ($60^\\circ$ abajo del eje izquierdo en el cuadrante III), copia los valores de $60^\\circ$ pero con seno y coseno negativos.",
      "alternativeMethods": [
        {
          "methodId": "circulo-unitario-referencia",
          "badge": "Método 2 · Múltiplos directos en radianes sin pasar a grados",
          "title": "Descomposición $\\frac{4\\pi}{3} = \\pi + \\frac{\\pi}{3}$ directo en radianes",
          "when": "Más rápido para Cálculo donde siempre piensas en fracciones de $\\pi$.",
          "steps": [
            "Parte $\\frac{4\\pi}{3} = \\frac{3\\pi}{3} + \\frac{\\pi}{3} = \\pi + \\frac{\\pi}{3}$.",
            "Sumar $\\pi$ rota media vuelta (invierte los signos de $x$ e $y$): $\\cos(\\pi + \\alpha) = -\\cos\\alpha$ y $\\operatorname{sen}(\\pi + \\alpha) = -\\operatorname{sen}\\alpha$.",
            "Por tanto $\\cos(\\frac{4\\pi}{3}) = -\\frac{1}{2}$, $\\operatorname{sen}(\\frac{4\\pi}{3}) = -\\frac{\\sqrt{3}}{2}$, $\\tan(\\frac{4\\pi}{3}) = \\sqrt{3}$."
          ],
          "result": "$240^\\circ$, $\\operatorname{sen}=-\\frac{\\sqrt{3}}{2}$, $\\cos=-\\frac{1}{2}$, $\\tan=\\sqrt{3}$",
          "simple": "Cuando el numerador pasa un poquito al denominador ($4\\pi/3$), le sobra $\\pi/3$ después de $\\pi$; copias los valores de $\\pi/3$ y les pones menos a seno y coseno."
        }
      ],
      "methodId": "circulo-unitario-referencia"
    },
    {
      "title": "Resolución de triángulo rectángulo por ángulo de elevación",
      "problem": "Desde un punto en el suelo horizontal situado a $24\\text{ m}$ de la base de una torre vertical, el ángulo de elevación hacia la cima es $\\theta = 60^\\circ$. Calcula exactamente la altura $h$ de la torre y la distancia visual (hipotenusa) $L$.",
      "steps": [
        {
          "title": "Relacionar la altura con la distancia horizontal mediante tan(60°)",
          "math": "\\tan(60^\\circ) = \\frac{h}{24} \\implies h = 24\\tan(60^\\circ) = 24\\sqrt{3}\\text{ m} \\approx 41.57\\text{ m}",
          "reason": "La tangente vincula directamente el cateto opuesto (altura h) con el adyacente conocido (24 m)."
        },
        {
          "title": "Hallar la línea de visión L con cos(60°) y verificar Pitágoras",
          "math": "\\cos(60^\\circ) = \\frac{24}{L} \\implies L = \\frac{24}{1/2} = 48\\text{ m} \\quad ; \\quad 24^2 + (24\\sqrt{3})^2 = 576 + 1728 = 2304 = 48^2",
          "reason": "Se verifica el triángulo notable 30°-60°-90°, donde la hipotenusa es exactamente el doble del cateto menor."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "tan(x)",
        "tangentX": 1.0472
      },
      "simple": "Con $24\\text{ m}$ de suelo y ángulo de $60^\\circ$, usamos $\\tan(60^\\circ) = h/24$ para subir directo a la altura $24\\sqrt{3}\\text{ m}$ y $\\cos(60^\\circ) = 24/L$ para hallar la distancia visual $48\\text{ m}$.",
      "alternativeMethods": [
        {
          "methodId": "triangulo-auxiliar",
          "badge": "Método 2 · Medio triángulo equilátero ($30^\\circ$-$60^\\circ$-$90^\\circ$)",
          "title": "Propiedad exacta: la hipotenusa es el doble del cateto corto",
          "when": "Mucho más rápido cuando reconoces el ángulo notable de $60^\\circ$ (o $30^\\circ$).",
          "steps": [
            "Como el ángulo de arriba mide $90^\\circ - 60^\\circ = 30^\\circ$, este triángulo es la mitad exacta de un triángulo equilátero de lado $L$.",
            "El suelo ($24\\text{ m}$) es justo la mitad del lado base: por tanto $L = 2 \\times 24 = 48\\text{ m}$.",
            "La altura de todo equilátero vale $\\frac{\\sqrt{3}}{2}L = \\frac{\\sqrt{3}}{2}(48) = 24\\sqrt{3}\\text{ m}$ (comprobado por Pitágoras)."
          ],
          "result": "$h = 24\\sqrt{3}\\text{ m}$, $L = 48\\text{ m}$",
          "simple": "Un triángulo de $60^\\circ$ es medio triángulo equilátero cortado por la mitad: la diagonal siempre mide el doble que el piso ($48\\text{ m}$) y la altura ese piso por $\\sqrt{3}$."
        },
        {
          "methodId": "triangulo-auxiliar",
          "badge": "Método 3 · Ley de los Senos",
          "title": "Proporción directa $\\frac{24}{\\operatorname{sen} 30^\\circ} = \\frac{h}{\\operatorname{sen} 60^\\circ} = \\frac{L}{\\operatorname{sen} 90^\\circ}$",
          "when": "Útil cuando trabajas uniformemente con leyes de triángulos generales.",
          "steps": [
            "Encuentra el ángulo superior opuesto al piso: $180^\\circ - 90^\\circ - 60^\\circ = 30^\\circ$.",
            "Como $\\operatorname{sen}(30^\\circ) = 1/2$, la razón del triángulo vale $\\frac{24}{1/2} = 48$.",
            "Entonces $L = 48\\operatorname{sen}(90^\\circ) = 48\\text{ m}$ y $h = 48\\operatorname{sen}(60^\\circ) = 48\\cdot\\frac{\\sqrt{3}}{2} = 24\\sqrt{3}\\text{ m}$."
          ],
          "result": "$h = 24\\sqrt{3}\\text{ m}$, $L = 48\\text{ m}$",
          "simple": "Divides el lado conocido entre el seno del ángulo que está enfrente ($24 \\div 0.5 = 48$), y ese $48$ multiplicado por el seno de cada ángulo te da cualquier lado."
        }
      ],
      "methodId": "triangulo-auxiliar"
    }
  ],
  "commonMistakes": [
    {
      "title": "Confundir secante con el recíproco del seno",
      "wrong": "$\\sec(\\theta) = \\frac{1}{\\operatorname{sen}(\\theta)}$",
      "right": "$\\sec(\\theta) = \\frac{1}{\\cos(\\theta)} \\quad \\text{y} \\quad \\csc(\\theta) = \\frac{1}{\\operatorname{sen}(\\theta)}$",
      "advice": "Truco mnemotécnico: las parejas recíprocas nunca empiezan con la misma letra (Seno ↔ Cosecante; Coseno ↔ Secante).",
      "simple": "Para no confundir recíprocas: las letras iniciales NUNCA coinciden consigo mismas; Seno va con Cosecante ($S \\leftrightarrow C$) y Coseno va con Secante ($C \\leftrightarrow S$).",
      "methodId": "identidad-pitagorica"
    }
  ],
  "exercises": [
    {
      "id": "trig-1-ex1",
      "level": "basico",
      "statement": "Convierte el ángulo de $135^\\circ$ a radianes. (Escribe en función de `pi`, por ejemplo `3*pi/4`).",
      "answer": "3*pi/4",
      "alternatives": [
        "3*pi/4",
        "2.3562"
      ],
      "placeholder": "Ej: 3*pi/4",
      "whyCorrect": "Simplificando $\\frac{135\\pi}{180}$ entre $45$ se obtiene exactamente $\\frac{3\\pi}{4}\\text{ rad}$.",
      "reviewTip": "Multiplica $135 \\cdot \\frac{\\pi}{180}$ y simplifica la fracción dividiendo entre $45$.",
      "hints": [
        "Multiplica $135$ por el factor de conversión $\\frac{\\pi}{180}$.",
        "Simplifica la fracción $\\frac{135}{180}$ dividiendo numerador y denominador entre $45$.",
        "Como $135 \\div 45 = 3$ y $180 \\div 45 = 4$, obtienes el múltiplo de $\\pi$."
      ],
      "solutionSteps": [
        "$\\theta = 135^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{135\\pi}{180} = \\frac{3\\pi}{4}\\text{ rad}$."
      ],
      "methodId": "circulo-unitario-referencia",
      "hintsByMethod": {
        "circulo-unitario-referencia": [
          "Multiplica $135$ por el factor de conversión $\\frac{\\pi}{180}$.",
          "Simplifica la fracción $\\frac{135}{180}$ dividiendo numerador y denominador entre $45$.",
          "Como $135 \\div 45 = 3$ y $180 \\div 45 = 4$, obtienes el múltiplo de $\\pi$."
        ],
        "triangulo-auxiliar": [
          "Usando el enfoque **Construir un triángulo rectángulo auxiliar para sacar las 6 razones**: Etiqueta los lados correspondientes según SOH-CAH-TOA.",
          "Simplifica la fracción $\\frac{135}{180}$ dividiendo numerador y denominador entre $45$.",
          "Como $135 \\div 45 = 3$ y $180 \\div 45 = 4$, obtienes el múltiplo de $\\pi$."
        ],
        "regla-mano-angulos-notables": [
          "Enfoque alternativo (**Ángulos notables exactos**): Escribe $n = 0, 1, 2, 3, 4$ para $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$.",
          "Simplifica la fracción $\\frac{135}{180}$ dividiendo numerador y denominador entre $45$.",
          "Como $135 \\div 45 = 3$ y $180 \\div 45 = 4$, obtienes el múltiplo de $\\pi$."
        ]
      }
    },
    {
      "id": "trig-1-ex2",
      "level": "intermedio",
      "statement": "Calcula el valor numérico exacto de: $2 \\cdot \\operatorname{sen}\\left(\\frac{\\pi}{6}\\right) + \\tan\\left(\\frac{\\pi}{4}\\right) + 4 \\cdot \\cos\\left(\\frac{\\pi}{3}\\right)$",
      "answer": "4",
      "alternatives": [
        "4"
      ],
      "placeholder": "Valor numérico...",
      "whyCorrect": "Como $\\operatorname{sen}(\\pi/6) = 1/2$, $\\tan(\\pi/4) = 1$ y $\\cos(\\pi/3) = 1/2$, tenemos $2(1/2) + 1 + 4(1/2) = 4$.",
      "reviewTip": "Recuerda que $\\frac{\\pi}{6} = 30^\\circ$, $\\frac{\\pi}{4} = 45^\\circ$ y $\\frac{\\pi}{3} = 60^\\circ$.",
      "hints": [
        "Recuerda los valores de los ángulos notables: $\\operatorname{sen}(\\pi/6) = \\frac{1}{2}$, $\\tan(\\pi/4) = 1$ y $\\cos(\\pi/3) = \\frac{1}{2}$.",
        "Sustituye cada valor: $2(1/2) + 1 + 4(1/2)$.",
        "Realiza la suma final."
      ],
      "solutionSteps": [
        "$\\operatorname{sen}(\\pi/6) = 0.5$, $\\tan(\\pi/4) = 1$, $\\cos(\\pi/3) = 0.5$.",
        "$2(0.5) + 1 + 4(0.5) = 1 + 1 + 2 = 4$."
      ],
      "methodId": "circulo-unitario-referencia",
      "hintsByMethod": {
        "circulo-unitario-referencia": [
          "Recuerda los valores de los ángulos notables: $\\operatorname{sen}(\\pi/6) = \\frac{1}{2}$, $\\tan(\\pi/4) = 1$ y $\\cos(\\pi/3) = \\frac{1}{2}$.",
          "Sustituye cada valor: $2(1/2) + 1 + 4(1/2)$.",
          "Realiza la suma final."
        ],
        "triangulo-auxiliar": [
          "Usando el enfoque **Construir un triángulo rectángulo auxiliar para sacar las 6 razones**: Etiqueta los lados correspondientes según SOH-CAH-TOA.",
          "Sustituye cada valor: $2(1/2) + 1 + 4(1/2)$.",
          "Realiza la suma final."
        ]
      }
    },
    {
      "id": "trig-1-ex3",
      "level": "avanzado",
      "statement": "Si $\\theta$ es un ángulo agudo tal que $\\cos(\\theta) = \\frac{5}{13}$, ¿cuál es el valor exacto de $\\tan(\\theta)$?",
      "answer": "12/5",
      "alternatives": [
        "12/5",
        "2.4"
      ],
      "placeholder": "Ej: 12/5",
      "whyCorrect": "El cateto opuesto es $\\sqrt{13^2 - 5^2} = 12$, por lo que $\\tan(\\theta) = \\frac{\\text{Opuesto}}{\\text{Adyacente}} = \\frac{12}{5}$.",
      "reviewTip": "Usa Pitágoras con hipotenusa $13$ y cateto adyacente $5$ para hallar el cateto opuesto.",
      "hints": [
        "Si $\\cos(\\theta) = \\frac{\\text{Adyacente}}{\\text{Hipotenusa}} = \\frac{5}{13}$, toma cateto adyacente $= 5$ e hipotenusa $= 13$.",
        "Halla el cateto opuesto por Pitágoras: $\\text{Opuesto} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.",
        "Calcula $\\tan(\\theta) = \\frac{\\text{Opuesto}}{\\text{Adyacente}}$."
      ],
      "solutionSteps": [
        "Cateto opuesto: $b = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12$.",
        "$\\tan(\\theta) = \\frac{12}{5} = 2.4$."
      ],
      "methodId": "triangulo-auxiliar",
      "hintsByMethod": {
        "triangulo-auxiliar": [
          "Si $\\cos(\\theta) = \\frac{\\text{Adyacente}}{\\text{Hipotenusa}} = \\frac{5}{13}$, toma cateto adyacente $= 5$ e hipotenusa $= 13$.",
          "Halla el cateto opuesto por Pitágoras: $\\text{Opuesto} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.",
          "Calcula $\\tan(\\theta) = \\frac{\\text{Opuesto}}{\\text{Adyacente}}$."
        ],
        "circulo-unitario-referencia": [
          "Usando el enfoque **Reducir ángulos de cuadrantes II, III y IV al primer cuadrante**: Ubica el cuadrante (I: $0..90^\\circ$, II: $90^\\circ..180^\\circ$, III: $180^\\circ..270^\\circ$, IV: $270^\\circ..360^\\circ$).",
          "Halla el cateto opuesto por Pitágoras: $\\text{Opuesto} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.",
          "Calcula $\\tan(\\theta) = \\frac{\\text{Opuesto}}{\\text{Adyacente}}$."
        ]
      }
    },
    {
      "id": "trig-1-ex4",
      "level": "intermedio",
      "statement": "La polea de un torno industrial tiene radio $r = 12\\text{ cm}$ y gira un ángulo central de $\\theta = \\frac{5\\pi}{6}\\text{ rad}$. Calcula la longitud exacta del arco recorrido por un punto del borde en términos de $\\pi$ (ej. `10pi`).",
      "answer": "10*pi",
      "alternatives": [
        "10pi",
        "10*pi",
        "10\\pi"
      ],
      "placeholder": "Longitud en cm (ej: 10pi)...",
      "whyCorrect": "La longitud de arco es $s = r\\theta = 12 \\cdot \\frac{5\\pi}{6} = 2 \\cdot 5\\pi = 10\\pi\\text{ cm}$.",
      "reviewTip": "Cuando el ángulo está en radianes, basta multiplicar radio por ángulo: $s = r\\theta$.",
      "hints": [
        "Usa la fórmula de longitud de arco $s = r \\cdot \\theta$.",
        "Sustituye $r = 12$ y $\\theta = \\frac{5\\pi}{6}$.",
        "Simplifica $\\frac{12}{6} = 2$ y multiplica por $5\\pi$."
      ],
      "solutionSteps": [
        "$s = r\\theta = 12 \\cdot \\frac{5\\pi}{6} = 2 \\cdot 5\\pi = 10\\pi\\text{ cm}$."
      ],
      "methodId": "identidad-pitagorica",
      "hintsByMethod": {
        "identidad-pitagorica": [
          "Usa la fórmula de longitud de arco $s = r \\cdot \\theta$.",
          "Sustituye $r = 12$ y $\\theta = \\frac{5\\pi}{6}$.",
          "Simplifica $\\frac{12}{6} = 2$ y multiplica por $5\\pi$."
        ],
        "triangulo-auxiliar": [
          "Usando el enfoque **Construir un triángulo rectángulo auxiliar para sacar las 6 razones**: Etiqueta los lados correspondientes según SOH-CAH-TOA.",
          "Sustituye $r = 12$ y $\\theta = \\frac{5\\pi}{6}$.",
          "Simplifica $\\frac{12}{6} = 2$ y multiplica por $5\\pi$."
        ]
      }
    },
    {
      "id": "trig-1-ex5",
      "level": "avanzado",
      "statement": "Una rampa recta se eleva formando un ángulo de $30^\\circ$ respecto al suelo horizontal. Si la longitud inclinada de la rampa es de $14\\text{ m}$, ¿cuántos metros de altura alcanza?",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Altura en metros...",
      "whyCorrect": "Con $\\sin(30^\\circ) = \\frac{h}{14}$ y $\\sin(30^\\circ) = \\frac{1}{2}$, resulta $h = 14 \\cdot \\frac{1}{2} = 7\\text{ m}$.",
      "reviewTip": "El cateto opuesto al ángulo de inclinación se calcula con $\\text{hipotenusa} \\cdot \\sin(\\theta)$.",
      "hints": [
        "La razón seno relaciona altura (opuesto) con rampa (hipotenusa): $\\sin(30^\\circ) = \\frac{h}{14}$.",
        "Recuerda el valor notable $\\sin(30^\\circ) = \\frac{1}{2}$.",
        "Multiplica $14 \\cdot \\frac{1}{2}$."
      ],
      "solutionSteps": [
        "$h = 14 \\cdot \\sin(30^\\circ) = 14 \\cdot \\frac{1}{2} = 7\\text{ m}$."
      ],
      "methodId": "circulo-unitario-referencia",
      "hintsByMethod": {
        "circulo-unitario-referencia": [
          "La razón seno relaciona altura (opuesto) con rampa (hipotenusa): $\\sin(30^\\circ) = \\frac{h}{14}$.",
          "Recuerda el valor notable $\\sin(30^\\circ) = \\frac{1}{2}$.",
          "Multiplica $14 \\cdot \\frac{1}{2}$."
        ],
        "triangulo-auxiliar": [
          "Usando el enfoque **Construir un triángulo rectángulo auxiliar para sacar las 6 razones**: Etiqueta los lados correspondientes según SOH-CAH-TOA.",
          "Recuerda el valor notable $\\sin(30^\\circ) = \\frac{1}{2}$.",
          "Multiplica $14 \\cdot \\frac{1}{2}$."
        ],
        "reduccion-primer-cuadrante-astc": [
          "Enfoque alternativo (**Regla ASTC y referencia**): Ubica el cuadrante del ángulo $\\theta$ (si es negativo o mayor a $360^\\circ$, suma/resta vueltas de $360^\\circ$).",
          "Recuerda el valor notable $\\sin(30^\\circ) = \\frac{1}{2}$.",
          "Multiplica $14 \\cdot \\frac{1}{2}$."
        ]
      }
    },
    {
      "id": "trig-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Evalúa el valor exacto: $$\\sin^2(30^\\circ) + \\cos^2(30^\\circ) + \\tan(45^\\circ)$$",
      "answer": "2",
      "alternatives": [
        "2"
      ],
      "placeholder": "Valor exacto...",
      "whyCorrect": "Dado que $\\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}$ y $\\tan(45^\\circ) = 1$, se obtiene $\\frac{1}{4} + \\frac{3}{4} + 1 = 2$.",
      "reviewTip": "Sustituye los valores notables exactos o aplica directamente la identidad pitagórica $\\sin^2(\\theta) + \\cos^2(\\theta) = 1$ junto con $\\tan(45^\\circ) = 1$.",
      "hints": [
        "Recuerda los valores exactos de los ángulos notables: $\\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}$ y $\\tan(45^\\circ) = 1$.",
        "Eleva al cuadrado: $\\sin^2(30^\\circ) = \\frac{1}{4}$ y $\\cos^2(30^\\circ) = \\frac{3}{4}$.",
        "Suma las fracciones y el término restante: $\\frac{1}{4} + \\frac{3}{4} + 1$."
      ],
      "solutionSteps": [
        "Sustituimos los ángulos notables: $\\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}$ y $\\tan(45^\\circ) = 1$.",
        "Evaluamos los cuadrados: $\\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 + 1 = \\frac{1}{4} + \\frac{3}{4} + 1$.",
        "Sumamos: $1 + 1 = 2$."
      ],
      "methodId": "regla-mano-angulos-notables",
      "hintsByMethod": {
        "regla-mano-angulos-notables": [
          "Recuerda los valores exactos de los ángulos notables: $\\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}$ y $\\tan(45^\\circ) = 1$.",
          "Eleva al cuadrado: $\\sin^2(30^\\circ) = \\frac{1}{4}$ y $\\cos^2(30^\\circ) = \\frac{3}{4}$.",
          "Suma las fracciones y el término restante: $\\frac{1}{4} + \\frac{3}{4} + 1$."
        ],
        "identidad-pitagorica": [
          "Reconoce la identidad pitagórica $\\sin^2(\\theta) + \\cos^2(\\theta) = 1$ aplicada a $\\theta = 30^\\circ$.",
          "Reemplaza la suma de cuadrados directamente por $1$: queda $1 + \\tan(45^\\circ)$.",
          "Como $\\tan(45^\\circ) = 1$, el resultado es $1 + 1 = 2$."
        ]
      }
    },
    {
      "id": "trig-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Evalúa el valor exacto: $$4\\sin(150^\\circ) + 2\\cos(180^\\circ) + 3\\tan(225^\\circ)$$",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Valor numérico exacto...",
      "whyCorrect": "Reduciendo al primer cuadrante: $\\sin(150^\\circ) = \\frac{1}{2}$, $\\cos(180^\\circ) = -1$ y $\\tan(225^\\circ) = 1$, por lo que $4\\left(\\frac{1}{2}\\right) + 2(-1) + 3(1) = 2 - 2 + 3 = 3$.",
      "reviewTip": "Verifica el signo en cada cuadrante con ASTC: $150^\\circ$ está en QII ($\\sin > 0$), $180^\\circ$ sobre el eje negativo ($\\cos = -1$) y $225^\\circ$ en QIII ($\\tan > 0$).",
      "hints": [
        "Reduce cada ángulo usando ángulos de referencia: $150^\\circ = 180^\\circ - 30^\\circ$ (QII) y $225^\\circ = 180^\\circ + 45^\\circ$ (QIII).",
        "Aplica signos por cuadrante: $\\sin(150^\\circ) = +\\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(180^\\circ) = -1$ y $\\tan(225^\\circ) = +\\tan(45^\\circ) = 1$.",
        "Sustituye en la expresión original: $4\\left(\\frac{1}{2}\\right) + 2(-1) + 3(1)$."
      ],
      "solutionSteps": [
        "Reducimos al primer cuadrante y evaluamos ángulos cuadrantales: $\\sin(150^\\circ) = \\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(180^\\circ) = -1$ y $\\tan(225^\\circ) = \\tan(45^\\circ) = 1$.",
        "Sustituimos en la combinación lineal: $4\\left(\\frac{1}{2}\\right) + 2(-1) + 3(1) = 2 - 2 + 3$.",
        "Simplificamos: $2 - 2 + 3 = 3$."
      ],
      "methodId": "reduccion-primer-cuadrante-astc",
      "hintsByMethod": {
        "reduccion-primer-cuadrante-astc": [
          "Reduce cada ángulo usando ángulos de referencia: $150^\\circ = 180^\\circ - 30^\\circ$ (QII) y $225^\\circ = 180^\\circ + 45^\\circ$ (QIII).",
          "Aplica signos por cuadrante: $\\sin(150^\\circ) = +\\sin(30^\\circ) = \\frac{1}{2}$, $\\cos(180^\\circ) = -1$ y $\\tan(225^\\circ) = +\\tan(45^\\circ) = 1$.",
          "Sustituye en la expresión original: $4\\left(\\frac{1}{2}\\right) + 2(-1) + 3(1)$."
        ],
        "circulo-unitario-referencia": [
          "Ubica los puntos en el círculo unitario: $150^\\circ \\to \\left(-\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$ y $180^\\circ \\to (-1, 0)$.",
          "En $225^\\circ$, el punto es $\\left(-\\frac{\\sqrt{2}}{2}, -\\frac{\\sqrt{2}}{2}\\right)$, cuyo cociente $y/x$ da $\\tan(225^\\circ) = 1$.",
          "Evalúa $4\\left(\\frac{1}{2}\\right) + 2(-1) + 3(1) = 3$."
        ]
      }
    },
    {
      "id": "trig-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Si $\\tan(\\theta) = -\\frac{3}{4}$ con $\\theta \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$, calcula el valor exacto de $\\sin(\\theta) + \\cos(\\theta)$.",
      "answer": "-1/5",
      "alternatives": [
        "-1/5",
        "-0.2",
        "-\\frac{1}{5}"
      ],
      "placeholder": "Fracción exacta (ej. a/b)...",
      "whyCorrect": "En el segundo cuadrante $\\sin(\\theta) > 0$ y $\\cos(\\theta) < 0$; con catetos $3$ y $4$ e hipotenusa $5$, tenemos $\\sin(\\theta) = \\frac{3}{5}$ y $\\cos(\\theta) = -\\frac{4}{5}$, cuya suma es $-\\frac{1}{5}$.",
      "reviewTip": "Verifica el cuadrante $\\theta \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$ (cuadrante II): allí el seno es positivo y el coseno es negativo.",
      "hints": [
        "Construye un triángulo rectángulo auxiliar con cateto opuesto $3$ y cateto adyacente $4$; su hipotenusa es $\\sqrt{3^2 + 4^2} = 5$.",
        "Asigna signos según el cuadrante II ($\\frac{\\pi}{2} < \\theta < \\pi$): $\\sin(\\theta) = +\\frac{3}{5}$ y $\\cos(\\theta) = -\\frac{4}{5}$.",
        "Suma ambos valores: $\\frac{3}{5} + \\left(-\\frac{4}{5}\\right)$."
      ],
      "solutionSteps": [
        "Del triángulo auxiliar con cateto opuesto $3$ y adyacente $4$, la hipotenusa es $h = \\sqrt{3^2 + 4^2} = 5$.",
        "Como $\\theta \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$ (cuadrante II), $\\sin(\\theta) > 0$ y $\\cos(\\theta) < 0$, luego $\\sin(\\theta) = \\frac{3}{5}$ y $\\cos(\\theta) = -\\frac{4}{5}$.",
        "Sumamos ambas razones: $$\\sin(\\theta) + \\cos(\\theta) = \\frac{3}{5} - \\frac{4}{5} = -\\frac{1}{5}$$"
      ],
      "methodId": "triangulo-auxiliar",
      "hintsByMethod": {
        "triangulo-auxiliar": [
          "Construye un triángulo rectángulo auxiliar con cateto opuesto $3$ y cateto adyacente $4$; su hipotenusa es $\\sqrt{3^2 + 4^2} = 5$.",
          "Asigna signos según el cuadrante II ($\\frac{\\pi}{2} < \\theta < \\pi$): $\\sin(\\theta) = +\\frac{3}{5}$ y $\\cos(\\theta) = -\\frac{4}{5}$.",
          "Suma ambos valores: $\\frac{3}{5} + \\left(-\\frac{4}{5}\\right)$."
        ],
        "identidad-pitagorica": [
          "Usa $1 + \\tan^2(\\theta) = \\sec^2(\\theta)$: $\\sec^2(\\theta) = 1 + \\frac{9}{16} = \\frac{25}{16}$, de donde $|\\cos(\\theta)| = \\frac{4}{5}$.",
          "En el segundo cuadrante $\\cos(\\theta) = -\\frac{4}{5}$, y luego $\\sin(\\theta) = \\tan(\\theta)\\cos(\\theta) = \\left(-\\frac{3}{4}\\right)\\left(-\\frac{4}{5}\\right) = \\frac{3}{5}$.",
          "Calcula $\\frac{3}{5} - \\frac{4}{5} = -\\frac{1}{5}$."
        ]
      }
    },
    {
      "id": "trig-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "reduccion-primer-cuadrante-astc",
      "statement": "Evalúa el valor numérico exacto de $$2\\cos\\left(\\frac{5\\pi}{3}\\right) - 4\\sin\\left(\\frac{7\\pi}{6}\\right) + \\tan\\left(\\frac{3\\pi}{4}\\right)$$",
      "answer": "2",
      "alternatives": [
        "2"
      ],
      "placeholder": "Valor numérico exacto...",
      "whyCorrect": "Por reducción al primer cuadrante: $\\cos\\left(\\frac{5\\pi}{3}\\right) = \\frac{1}{2}$ (QIV), $\\sin\\left(\\frac{7\\pi}{6}\\right) = -\\frac{1}{2}$ (QIII) y $\\tan\\left(\\frac{3\\pi}{4}\\right) = -1$ (QII). Así $2\\left(\\frac{1}{2}\\right) - 4\\left(-\\frac{1}{2}\\right) + (-1) = 1 + 2 - 1 = 2$.",
      "reviewTip": "Identifica primero el cuadrante de cada ángulo en radianes para fijar el signo (ASTC) y después evalúa la razón del ángulo de referencia.",
      "hints": [
        "Ubica cada ángulo y su ángulo de referencia: $\\frac{5\\pi}{3} \\in Q\\text{IV}$ (ref. $\\frac{\\pi}{3}$), $\\frac{7\\pi}{6} \\in Q\\text{III}$ (ref. $\\frac{\\pi}{6}$) y $\\frac{3\\pi}{4} \\in Q\\text{II}$ (ref. $\\frac{\\pi}{4}$).",
        "Aplica los signos ASTC: $\\cos\\left(\\frac{5\\pi}{3}\\right) = \\frac{1}{2}$, $\\sin\\left(\\frac{7\\pi}{6}\\right) = -\\frac{1}{2}$ y $\\tan\\left(\\frac{3\\pi}{4}\\right) = -1$.",
        "Sustituye y simplifica: $2\\left(\\frac{1}{2}\\right) - 4\\left(-\\frac{1}{2}\\right) - 1$."
      ],
      "solutionSteps": [
        "Reducimos cada ángulo al primer cuadrante respetando signos ASTC: $\\cos\\left(\\frac{5\\pi}{3}\\right) = \\cos\\left(2\\pi - \\frac{\\pi}{3}\\right) = +\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$.",
        "Análogamente, $\\sin\\left(\\frac{7\\pi}{6}\\right) = \\sin\\left(\\pi + \\frac{\\pi}{6}\\right) = -\\sin\\left(\\frac{\\pi}{6}\\right) = -\\frac{1}{2}$ y $\\tan\\left(\\frac{3\\pi}{4}\\right) = \\tan\\left(\\pi - \\frac{\\pi}{4}\\right) = -\\tan\\left(\\frac{\\pi}{4}\\right) = -1$.",
        "Sustituimos en la expresión original: $2\\left(\\frac{1}{2}\\right) - 4\\left(-\\frac{1}{2}\\right) + (-1) = 1 + 2 - 1 = 2 \\implies \\therefore\\; 2 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "reduccion-primer-cuadrante-astc": [
          "Ubica cada ángulo y su ángulo de referencia: $\\frac{5\\pi}{3} \\in Q\\text{IV}$ (ref. $\\frac{\\pi}{3}$), $\\frac{7\\pi}{6} \\in Q\\text{III}$ (ref. $\\frac{\\pi}{6}$) y $\\frac{3\\pi}{4} \\in Q\\text{II}$ (ref. $\\frac{\\pi}{4}$).",
          "Aplica los signos ASTC: $\\cos\\left(\\frac{5\\pi}{3}\\right) = \\frac{1}{2}$, $\\sin\\left(\\frac{7\\pi}{6}\\right) = -\\frac{1}{2}$ y $\\tan\\left(\\frac{3\\pi}{4}\\right) = -1$.",
          "Sustituye y simplifica: $2\\left(\\frac{1}{2}\\right) - 4\\left(-\\frac{1}{2}\\right) - 1$."
        ],
        "circulo-unitario-referencia": [
          "Lee las coordenadas en el círculo unitario: en $\\frac{5\\pi}{3}$, $x = \\frac{1}{2}$; en $\\frac{7\\pi}{6}$, $y = -\\frac{1}{2}$; en $\\frac{3\\pi}{4}$, $\\frac{y}{x} = -1$.",
          "Sustituye esos valores en $2x_1 - 4y_2 + \\frac{y_3}{x_3}$.",
          "Evalúa $1 + 2 - 1 = 2$."
        ]
      }
    },
    {
      "id": "trig-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "identidad-pitagorica",
      "statement": "Si $\\sec(\\theta) = -\\frac{17}{8}$ y $\\theta \\in \\left(\\pi, \\frac{3\\pi}{2}\\right)$ (tercer cuadrante), calcula el valor exacto de $\\sin(\\theta) + \\cos(\\theta)$ (como fracción irreducible).",
      "answer": "-23/17",
      "alternatives": [
        "-23/17"
      ],
      "placeholder": "Fracción irreducible (ej. -23/17)...",
      "whyCorrect": "De $\\sec(\\theta) = -\\frac{17}{8}$ obtenemos $\\cos(\\theta) = -\\frac{8}{17}$. Como $\\theta \\in Q\\text{III}$, $\\sin(\\theta) < 0$, luego $\\sin(\\theta) = -\\sqrt{1 - \\frac{64}{289}} = -\\frac{15}{17}$. Sumando: $-\\frac{15}{17} - \\frac{8}{17} = -\\frac{23}{17}$.",
      "reviewTip": "Cuando extraigas una raíz cuadrada desde $\\sin^2\\theta + \\cos^2\\theta = 1$, el signo ($+$ o $-$) SIEMPRE lo decide el cuadrante de $\\theta$.",
      "hints": [
        "Invierte la secante para obtener el coseno: $\\cos(\\theta) = \\frac{1}{\\sec(\\theta)} = -\\frac{8}{17}$.",
        "Aplica $\\sin^2(\\theta) = 1 - \\cos^2(\\theta) = 1 - \\frac{64}{289} = \\frac{225}{289}$, y elige el signo negativo porque $\\theta \\in \\left(\\pi, \\frac{3\\pi}{2}\\right)$.",
        "Suma $\\sin(\\theta) + \\cos(\\theta) = -\\frac{15}{17} + \\left(-\\frac{8}{17}\\right)$."
      ],
      "solutionSteps": [
        "Por definición de secante ($\\cos\\theta \\neq 0$): $\\cos(\\theta) = \\frac{1}{\\sec(\\theta)} = -\\frac{8}{17}$.",
        "Usamos la identidad pitagórica: $\\sin^2(\\theta) = 1 - \\cos^2(\\theta) = 1 - \\frac{64}{289} = \\frac{225}{289} \\implies \\sin(\\theta) = -\\frac{15}{17}$ ($\\because \\theta \\in \\left(\\pi, \\frac{3\\pi}{2}\\right) \\implies \\sin\\theta < 0$).",
        "Sumamos ambas razones: $\\sin(\\theta) + \\cos(\\theta) = -\\frac{15}{17} - \\frac{8}{17} = -\\frac{23}{17} \\implies \\therefore\\; -\\frac{23}{17} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "identidad-pitagorica": [
          "Invierte la secante para obtener el coseno: $\\cos(\\theta) = \\frac{1}{\\sec(\\theta)} = -\\frac{8}{17}$.",
          "Aplica $\\sin^2(\\theta) = 1 - \\cos^2(\\theta) = 1 - \\frac{64}{289} = \\frac{225}{289}$, y elige el signo negativo porque $\\theta \\in \\left(\\pi, \\frac{3\\pi}{2}\\right)$.",
          "Suma $\\sin(\\theta) + \\cos(\\theta) = -\\frac{15}{17} + \\left(-\\frac{8}{17}\\right)$."
        ],
        "triangulo-auxiliar": [
          "Dibuja un triángulo auxiliar en el tercer cuadrante con hipotenusa $r = 17$ y cateto horizontal $x = -8$.",
          "Por Pitágoras (terna $8, 15, 17$) y estando en $Q\\text{III}$, el cateto vertical es $y = -15$.",
          "Lee $\\sin\\theta = \\frac{-15}{17}$ y $\\cos\\theta = \\frac{-8}{17}$, y suma $-\\frac{23}{17}$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿A cuántos grados sexagesimales equivalen $\\frac{5\\pi}{6}$ radianes?",
      "options": [
        "$150^\\circ$",
        "$120^\\circ$",
        "$135^\\circ$",
        "$210^\\circ$"
      ],
      "correctIndex": 0,
      "explanation": "Sustituyendo $\\pi = 180^\\circ$: $\\frac{5 \\cdot 180^\\circ}{6} = 5 \\cdot 30^\\circ = 150^\\circ$.",
      "methodId": "circulo-unitario-referencia"
    },
    {
      "methodId": "reduccion-primer-cuadrante-astc",
      "question": "¿Cuál es el valor exacto de $\\cos(240^\\circ)$ usando ángulo de referencia y cuadrante?",
      "options": [
        "$-\\frac{\\sqrt{3}}{2}$",
        "$\\frac{1}{2}$",
        "$-\\frac{1}{2}$",
        "$\\frac{\\sqrt{3}}{2}$"
      ],
      "correctIndex": 2,
      "explanation": "$240^\\circ$ está en cuadrante III ($\\cos < 0$) con referencia $240^\\circ - 180^\\circ = 60^\\circ$, así que $\\cos(240^\\circ) = -\\cos(60^\\circ) = -\\frac{1}{2}$."
    },
    {
      "methodId": "triangulo-auxiliar",
      "question": "Si $\\sin\\theta = \\frac{3}{5}$ y $\\theta$ es agudo, ¿cuál es el valor exacto de $\\tan\\theta$?",
      "options": [
        "$\\frac{5}{4}$",
        "$\\frac{4}{5}$",
        "$\\frac{4}{3}$",
        "$\\frac{3}{4}$"
      ],
      "correctIndex": 3,
      "explanation": "En el triángulo auxiliar $3$-$4$-$5$, el cateto adyacente es $4$, por lo que $\\tan\\theta = \\frac{\\text{op}}{\\text{ady}} = \\frac{3}{4}$."
    },
    {
      "methodId": "regla-mano-angulos-notables",
      "question": "¿Cuál es el valor exacto de $\\sin\\left(\\frac{\\pi}{3}\\right) \\cdot \\cos\\left(\\frac{\\pi}{6}\\right)$?",
      "options": [
        "$\\frac{3}{4}$",
        "$\\frac{1}{4}$",
        "$\\frac{\\sqrt{3}}{2}$",
        "$1$"
      ],
      "correctIndex": 0,
      "explanation": "Ambos valen $\\frac{\\sqrt{3}}{2}$, por lo que su producto es $\\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{3}}{2} = \\frac{3}{4}$."
    }
  ]
});
})(window.MatInteractiva);
