/* ==========================================================================
   MATETIC - Tema Autónomo: Cálculo diferencial e integral — Área Entre Dos Curvas y Aplicaciones en Cinemática
   Archivo: js/data/topics/calc-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('calculo', {
  "id": "calc-1",
  "title": "Área Entre Dos Curvas y Aplicaciones en Cinemática",
  "summary": "Intersección de curvas, integración de [f(x) - g(x)] y relación completa entre posición s(t), velocidad v(t) y aceleración a(t).",
  "graphPreset": "4 - x^2",
  "interactiveGraph": {
    "mode": "integrals",
    "title": "Laboratorio de Área Acotada y Síntesis del Cálculo",
    "description": "Analiza la acumulación de área y verifica cómo la diferencia entre la curva superior y la inferior determina la región encerrada.",
    "fn": "4 - x^2",
    "a": -2,
    "b": 2,
    "n": 18,
    "xDomain": [
      -3,
      3
    ],
    "yDomain": [
      -3,
      5
    ],
    "presets": [
      {
        "label": "Región entre f(x)=4-x² y g(x)=0",
        "fn": "4 - x^2",
        "a": -2,
        "b": 2,
        "n": 18
      },
      {
        "label": "Diferencia f(x)-g(x) = (2x - x²) en [0, 2]",
        "fn": "2*x - x^2",
        "a": 0,
        "b": 2,
        "n": 16
      },
      {
        "label": "Velocidad v(t) = 3t² - 6t",
        "fn": "3*x^2 - 6*x",
        "a": 0,
        "b": 3,
        "n": 18
      }
    ]
  },
  "demoAnimations": [
    "der-velocidad-instantanea"
  ],
  "theory": {
    "intro": [
      "En este módulo integrador conectamos las herramientas del Cálculo Diferencial y del Cálculo Integral para resolver problemas geométricos y físicos de nivel universitario.",
      "Estudiaremos cómo calcular el **área encerrada entre dos curvas cualesquiera** $y = f(x)$ e $y = g(x)$, y cómo transitar en ambas direcciones entre la posición $s(t)$, la velocidad $v(t)$ y la aceleración $a(t)$ de un sistema dinámico."
    ],
    "prerequisites": [
      "Resolución de sistemas de ecuaciones no lineales igualando $f(x) = g(x)$ para hallar los puntos de intersección.",
      "Evaluación de integrales definidas mediante la Regla de Barrow."
    ],
    "detailedExplanation": [
      "**1. Área entre dos curvas:** Si en el intervalo $[a, b]$ la curva $y = f(x)$ se mantiene por encima de la curva $y = g(x)$ (es decir, $f(x) \\ge g(x)$), la altura de cada rectángulo diferencial vertical es $h = y_{\\text{sup}} - y_{\\text{inf}} = f(x) - g(x)$. Esta fórmula funciona **incluso si una o ambas curvas están por debajo del eje $X$**, porque al restar $f(x) - g(x)$ la distancia vertical es siempre positiva.",
      "**2. Procedimiento en 3 pasos para el área entre dos curvas:**\n1) Iguala $f(x) = g(x)$ y resuelve la ecuación para encontrar las abscisas de intersección $x = a$ y $x = b$.\n2) Identifica cuál función es la superior ($f(x)$) y cuál la inferior ($g(x)$) evaluando un punto de prueba dentro de $(a, b)$.\n3) Calcula $A = \\int_a^b [f(x) - g(x)]\\,dx$.",
      "**3. Cadena Cinemática Completa:**\n- **Vía Diferencial (derivando respecto al tiempo $t$):** $s(t) \\xrightarrow{d/dt} v(t) = s'(t) \\xrightarrow{d/dt} a(t) = v'(t) = s''(t)$.\n- **Vía Integral (integrando respecto al tiempo $t$):** $a(t) \\xrightarrow{\\int dt} v(t) = v_0 + \\int_0^t a(\\tau)\\,d\\tau \\xrightarrow{\\int dt} s(t) = s_0 + \\int_0^t v(\\tau)\\,d\\tau$."
    ],
    "concepts": [
      {
        "title": "1. Teorema del Área Entre Dos Curvas",
        "body": "Sean $f(x)$ y $g(x)$ continuas en $[a, b]$ tales que $f(x) \\ge g(x)$ para todo $x \\in [a, b]$. El área de la región acotada entre ambas gráficas es: $$A = \\int_a^b \\big[f(x) - g(x)\\big]\\,dx = \\int_a^b (y_{\\text{superior}} - y_{\\text{inferior}})\\,dx$$",
        "simple": "Restar siempre la función superior menos la inferior asegura que la altura de cada rebanada sea positiva; si alguna región intercambia techo y piso, se parte en el cruce."
      },
      {
        "title": "2. Síntesis Cinemática: Posición, Velocidad y Aceleración",
        "body": "Dada la aceleración $a(t)$ y las condiciones iniciales $v(0) = v_0$, $s(0) = s_0$:\n- $v(t) = \\int a(t)\\,dt$\n- $s(t) = \\int v(t)\\,dt$",
        "simple": "En movimiento rectilíneo: posición $\\to$ velocidad $\\to$ aceleración se recorre derivando; de regreso se recorre integrando dos veces con $v(0)$ y $s(0)$."
      }
    ],
    "formulas": [
      {
        "label": "Área Entre Dos Curvas",
        "expr": "A = \\int_a^b \\big[f_{\\text{sup}}(x) - g_{\\text{inf}}(x)\\big]\\,dx",
        "note": "Los límites a y b se determinan resolviendo la ecuación de intersección f(x) = g(x).",
        "simple": "Solo integra la resta (curva que va arriba menos curva que va abajo) desde el cruce izquierdo $a$ hasta el cruce derecho $b$."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Integración de Regiones",
        "title": "Área Plana Encerrada Entre Dos Gráficas Continuas",
        "hypothesis": "Sean $f$ y $g$ continuas en $[a, b]$ con $f(x) \\ge g(x)$ para todo $x \\in [a, b]$.",
        "statement": "El área exacta de la región $R = \\{(x, y) : a \\le x \\le b,\\; g(x) \\le y \\le f(x)\\}$ vale $A = \\int_a^b [f(x) - g(x)]\\,dx$.",
        "proofSteps": [
          "Cada franja vertical representativa centrada en $x_i^*$ tiene ancho $\\Delta x$ y altura no negativa $f(x_i^*) - g(x_i^*)$.",
          "La suma aproximada de áreas de rectángulos es $S_n = \\sum_{i=1}^n [f(x_i^*) - g(x_i^*)]\\Delta x$.",
          "Como $f - g$ es continua en $[a, b]$, al refinar la partición ($n \\to \\infty$), la suma de Riemann converge a la integral $\\int_a^b [f(x) - g(x)]\\,dx$. $\\blacksquare$"
        ],
        "simple": "Cada rebanada vertical entre dos curvas mide de largo $(f_{\\text{sup}}(x) - g_{\\text{inf}}(x))$ aunque ambas estén debajo del eje $X$, así que su suma integral da siempre el área atrapada entre ellas."
      }
    ],
    "simpleIntro": "Unimos todo el cálculo en dos aplicaciones estelares: medir el área atrapada entre dos gráficas que se cruzan y reconstruir la velocidad y posición de un objeto en movimiento integrando su aceleración paso a paso.",
    "simplePrereqs": "Necesitas saber resolver ecuaciones cuadráticas para hallar dónde se cortan las dos curvas, evaluar integrales definidas (Barrow) e integrar con condiciones iniciales.",
    "detailedSimple": [
      "El área encerrada entre dos curvas siempre resta \"curva de arriba menos curva de abajo\"; si no te dan los bordes, primero igualas $f(x)=g(x)$ para descubrir en qué puntos se cierran.",
      "Receta infalible: 1) Iguala las fórmulas para ver los cortes, 2) Prueba un número intermedio para comprobar quién va arriba y 3) Integra (arriba $-$ abajo) entre ambos cortes.",
      "La cinemática conecta las tres variables en cadena: para bajar de posición a velocidad y aceleración derivas; para subir de aceleración a velocidad y posición integras usando el dato inicial en $t=0$."
    ]
  },
  "methods": [
    {
      "id": "rebanadas-verticales",
      "badge": "Forma 1 · Rebanadas Verticales (dx)",
      "title": "Integrar $\\int_a^b [f_{\\text{sup}}(x) - g_{\\text{inf}}(x)]\\,dx$",
      "when": "Cuando una misma curva es siempre el techo y otra siempre el piso entre los dos cortes.",
      "idea": "Iguala $f(x)=g(x)$ para hallar $a$ y $b$, prueba un punto en medio para ordenar arriba $-$ abajo e integra.",
      "simple": "Encuentras dónde chocan las curvas, pruebas un número en medio para ver cuál queda arriba y luego integras la resta de arriba menos abajo.",
      "steps": [
        "Resuelve $f(x) = g(x)$ para encontrar las abscisas de cruce $a < b$.",
        "Evalúa un número $x^*$ en $(a, b)$: la curva con mayor valor es $f_{\\text{sup}}$.",
        "Evalúa $\\int_a^b [f_{\\text{sup}}(x) - g_{\\text{inf}}(x)]\\,dx$."
      ],
      "miniExample": "Entre $4-x^2$ y $3$: cruzan en $\\pm 1$, en $x=0$ gana $4>3$, luego $\\int_{-1}^1(1-x^2)dx = \\frac{4}{3}$.",
      "moreExamples": [
        {
          "title": "Área entre recta y parábola",
          "problem": "Calcula el área encerrada entre $y = x + 2$ y $y = x^2$.",
          "steps": [
            "Intersecciones: $x^2 = x + 2 \\Rightarrow (x - 2)(x + 1) = 0 \\Rightarrow x = -1, 2$; arriba va $x + 2$.",
            "Integra $\\int_{-1}^{2} (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^{2} = \\frac{9}{2}$."
          ],
          "result": "$\\frac{9}{2} = 4.5\\text{ u}^2$"
        },
        {
          "title": "Área entre dos parábolas opuestas",
          "problem": "Halla el área entre $y = 8 - x^2$ y $y = x^2$.",
          "steps": [
            "Cortes: $x^2 = 8 - x^2 \\Rightarrow x = \\pm 2$; por simetría $2\\int_{0}^{2} (8 - 2x^2)\\,dx$.",
            "Evalúa $2\\left[8x - \\frac{2}{3}x^3\\right]_0^2 = 2\\left(16 - \\frac{16}{3}\\right) = \\frac{64}{3}$."
          ],
          "result": "$\\frac{64}{3}\\text{ u}^2$"
        }
      ],
      "tags": [
        "calculo",
        "areas",
        "integrales"
      ],
      "solverMethodId": "calculus-full"
    },
    {
      "id": "rebanadas-horizontales",
      "badge": "Forma 2 · Rebanadas Horizontales (dy)",
      "title": "Integrar $\\int_c^d [x_{\\text{der}}(y) - x_{\\text{izq}}(y)]\\,dy$ respecto a $y$",
      "when": "Muy útil cuando las curvas tienen forma $x = g(y)$ (parábolas horizontales $x=y^2$) o evitarías tener que partir en dos integrales en $dx$.",
      "idea": "En vez de barras verticales (arriba $-$ abajo), imagina barras horizontales de ancho $\\Delta y$ midiendo derecha menos izquierda.",
      "simple": "También puedes cortar el área en tiras acostadas midiendo derecha menos izquierda respecto a $y$, dando exactamente el mismo resultado.",
      "steps": [
        "Despeja $x$ en términos de $y$ en ambas curvas.",
        "Iguala $x_{\\text{der}}(y) = x_{\\text{izq}}(y)$ para sacar los cortes $c < d$ en el eje $Y$.",
        "Integra $\\int_c^d [x_{\\text{der}}(y) - x_{\\text{izq}}(y)]\\,dy$."
      ],
      "miniExample": "Para $y=4-x^2$ (es $x=\\pm\\sqrt{4-y}$) e $y=3$: en $y\\in[3,4]$ el ancho es $2\\sqrt{4-y} \\implies \\int_3^4 2\\sqrt{4-y}\\,dy = [-\\frac{4}{3}(4-y)^{3/2}]_3^4 = \\frac{4}{3}$.",
      "moreExamples": [
        {
          "title": "Parábola horizontal $x = y^2$ y recta vertical",
          "problem": "Calcula el área limitada por $x = y^2$ y $x = 4$.",
          "steps": [
            "Intersecciones: $y^2 = 4 \\Rightarrow y = \\pm 2$; a la derecha está $x = 4$ y a la izquierda $x = y^2$.",
            "Integra en $y$: $\\int_{-2}^{2} (4 - y^2)\\,dy = 2\\left[4y - \\frac{y^3}{3}\\right]_0^2 = \\frac{32}{3}$."
          ],
          "result": "$\\frac{32}{3}\\text{ u}^2$"
        },
        {
          "title": "Evitar partir integrales integrando en $dy$",
          "problem": "Halla el área entre $x = y + 2$ y $x = y^2$.",
          "steps": [
            "Cortes: $y^2 - y - 2 = 0 \\Rightarrow y = -1$ y $y = 2$; derecha $y + 2$, izquierda $y^2$.",
            "Una sola integral: $\\int_{-1}^{2} (y + 2 - y^2)\\,dy = \\frac{9}{2}$."
          ],
          "result": "$\\frac{9}{2}\\text{ u}^2$"
        }
      ],
      "tags": [
        "calculo",
        "areas",
        "integrales"
      ]
    },
    {
      "id": "atajo-arquimedes",
      "badge": "Forma 3 · Fórmula de Arquímedes para Recta y Parábola",
      "title": "Atajos $\\frac{|a|}{6}(\\beta - \\alpha)^3$ y $\\frac{2}{3}\\cdot \\text{base} \\cdot \\text{flecha}$",
      "when": "Comprobación instantánea (en 5 segundos) para CUALQUIER área entre una parábola $ax^2+bx+c$ y una recta $mx+k$.",
      "idea": "Si las curvas se cruzan en $x=\\alpha$ y $x=\\beta$, el área atrapada entre una parábola con coeficiente líder $a$ y una recta SIEMPRE es $\\frac{|a|}{6}(\\beta - \\alpha)^3$.",
      "simple": "Cualquier área atrapada entre una parábola $x^2$ y una recta con cruces $\\alpha$ y $\\beta$ siempre vale $\\frac{|a|}{6}(\\beta - \\alpha)^3$; sirve para comprobar tu integral al instante.",
      "steps": [
        "Halla las raíces del cruce $\\alpha < \\beta$ al igualar la recta con la parábola.",
        "Lee $|a|$, el valor absoluto del coeficiente de $x^2$ en la diferencia.",
        "Aplica directo $A = \\frac{|a|}{6}(\\beta - \\alpha)^3$ (o $\\frac{2}{3}$ del rectángulo circunscrito paralelo)."
      ],
      "miniExample": "En $x+2 = x^2$ ($\\alpha=-1, \\beta=2$, $|a|=1$): $A = \\frac{1}{6}(2 - (-1))^3 = \\frac{27}{6} = \\frac{9}{2}$. ¡Exacto en una línea!",
      "moreExamples": [
        {
          "title": "Atajo $\\frac{|a|}{6}(\\beta - \\alpha)^3$ para recta y parábola",
          "problem": "Calcula el área entre $y = 2x^2$ y $y = 6x$ con la fórmula de Arquímedes.",
          "steps": [
            "Diferencia $2x^2 - 6x = 0$ tiene raíces $\\alpha = 0, \\beta = 3$ y coeficiente líder $|a| = 2$.",
            "Aplica $A = \\frac{2}{6}(3 - 0)^3 = \\frac{1}{3}(27) = 9$."
          ],
          "result": "$9\\text{ u}^2$"
        },
        {
          "title": "Arco parabólico con $\\frac{2}{3} \\cdot \\text{base} \\cdot \\text{altura}$",
          "problem": "Halla el área bajo $y = 9 - x^2$ sobre el eje $x$.",
          "steps": [
            "La base entre raíces $x = -3$ y $x = 3$ mide $6$, y la altura máxima (flecha) es $9$.",
            "Aplica $\\frac{2}{3}(6)(9) = 36$."
          ],
          "result": "$36\\text{ u}^2$"
        }
      ],
      "tags": [
        "calculo",
        "areas",
        "parabola"
      ]
    },
    {
      "id": "cinematica-bidireccional",
      "badge": "Forma 4 · Cinemática bidireccional (Integrales definidas vs. Indefinidas)",
      "title": "Subir de $a(t)$ a $v(t)$ y $s(t)$ usando condiciones iniciales o Barrow por tramos",
      "when": "En problemas de movimiento (aceleración $\\to$ velocidad $\\to$ posición / distancia recorrida).",
      "idea": "Además de integrar con $+C_1, +C_2$, puedes usar $v(t) = v(0) + \\int_0^t a(\\tau)d\\tau$ directo; recuerda distinguir desplazamiento ($\\int v\\,dt$) de distancia total ($\\int |v|\\,dt$).",
      "simple": "Para revisar cualquier ejercicio de cinemática, solo deriva tu respuesta final $s(t)$ dos veces para verificar que te devuelve $v(0)$ y $a(t)$.",
      "steps": [
        "Integra $a(t)$ y fija la constante con $v(t_0)$ para obtener $v(t)$.",
        "Integra $v(t)$ y fija la constante con $s(t_0)$ para obtener $s(t)$.",
        "Para comprobar al final, deriva dos veces $s(t)$ y verifica $s(0)$, $v(0)$ y $a(t)$."
      ],
      "miniExample": "Si $s(t) = t^3-2t^2+2t+5$: derivas $s'=3t^2-4t+2$ ($s'(0)=2$), derivas $s''=6t-4=a(t)$. ¡Todo cierra!",
      "moreExamples": [
        {
          "title": "Desplazamiento neto vs. distancia total recorrida",
          "problem": "Una partícula tiene $v(t) = t - 2$ en $[0, 4]$. Compara desplazamiento y distancia.",
          "steps": [
            "Desplazamiento neto: $\\int_{0}^{4} (t - 2)\\,dt = \\left[\\frac{t^2}{2} - 2t\\right]_0^4 = 0\\text{ m}$.",
            "Distancia total (cambia de signo en $t = 2$): $\\int_{0}^{2}(2 - t)dt + \\int_{2}^{4}(t - 2)dt = 2 + 2 = 4\\text{ m}$."
          ],
          "result": "Desplazamiento $0\\text{ m}$; Distancia $4\\text{ m}$"
        },
        {
          "title": "Subir de aceleración constante a posición",
          "problem": "Con $a(t) = 4\\text{ m/s}^2$, $v(0) = 3\\text{ m/s}$ y $s(0) = 1\\text{ m}$, halla $s(2)$.",
          "steps": [
            "Integra dos veces con condiciones iniciales: $v(t) = 4t + 3$ y $s(t) = 2t^2 + 3t + 1$.",
            "Evalúa en $t = 2$: $s(2) = 8 + 6 + 1 = 15\\text{ m}$."
          ],
          "result": "$15\\text{ m}$"
        }
      ],
      "tags": [
        "calculo",
        "cinematica",
        "fisica"
      ]
    },
    {
      "id": "reglas-trapecio-simpson",
      "badge": "Forma 5 · Trapecio y Simpson",
      "title": "Integración numérica de comprobación: Regla del Trapecio y Regla de Simpson",
      "when": "Para comprobar áreas o desplazamientos, o cuando $f(x)$ no tiene antiderivada elemental (como $e^{-x^2}$) o solo dispones de datos tabulados.",
      "idea": "Divide $[a, b]$ en $n$ subintervalos de ancho $h = \\frac{b-a}{n}$: el Trapecio usa pesos $(1, 2, 2, \\dots, 2, 1)$ y Simpson ($n$ par) ajusta parábolas con pesos $(1, 4, 2, 4, \\dots, 4, 1)$.",
      "simple": "Si no puedes integrar a mano, partes el área en tiras finas y sumas trapecios o arcos parabólicos (Simpson es tan exacto que acierta perfecto hasta grado $3$).",
      "steps": [
        "Calcula el paso $h = \\frac{b - a}{n}$ y evalúa $y_k = f(a + kh)$ para $k = 0, 1, \\dots, n$.",
        "Trapecio: $T_n = \\frac{h}{2}[y_0 + 2y_1 + \\dots + 2y_{n-1} + y_n]$.",
        "Simpson ($n$ par): $S_n = \\frac{h}{3}[y_0 + 4y_1 + 2y_2 + 4y_3 + \\dots + 4y_{n-1} + y_n]$."
      ],
      "miniExample": "Para $\\int_0^2 x^2\\,dx$ con $n = 2$ ($h = 1$): $y_0 = 0, y_1 = 1, y_2 = 4 \\implies S_2 = \\frac{1}{3}[0 + 4(1) + 4] = \\frac{8}{3}$ (exacto).",
      "moreExamples": [
        {
          "title": "Aproximación de $\\ln(2) = \\int_1^2 \\frac{1}{x}\\,dx$ con Simpson ($n = 2$)",
          "problem": "Aproxima $\\int_1^2 \\dfrac{1}{x}\\,dx$ usando Simpson con $n = 2$.",
          "steps": [
            "$h = 0.5$; nodos $x_0 = 1, x_1 = 1.5, x_2 = 2$ con $y_0 = 1, y_1 = \\frac{2}{3}, y_2 = \\frac{1}{2}$.",
            "$S_2 = \\frac{0.5}{3}\\left(1 + 4\\cdot\\frac{2}{3} + \\frac{1}{2}\\right) = \\frac{1}{6}\\cdot\\frac{25}{6} = \\frac{25}{36} \\approx 0.6944$."
          ],
          "result": "$\\approx 0.6944$ (exacto $\\ln 2 \\approx 0.6931$)"
        },
        {
          "title": "Regla del Trapecio sobre datos de velocidad",
          "problem": "Con $v(0) = 0, v(2) = 6, v(4) = 8\\;\\text{m/s}$, estima la distancia en $[0, 4]$.",
          "steps": [
            "El ancho de paso uniforme es $h = \\frac{4 - 0}{2} = 2\\;\\text{s}$ con nodos $t = 0, 2, 4$.",
            "Aplicamos la Regla del Trapecio: $T_2 = \\frac{h}{2}[v(0) + 2v(2) + v(4)] = \\frac{2}{2}[0 + 2(6) + 8] = 20\\;\\text{m}$."
          ],
          "result": "$20\\;\\text{m}$"
        }
      ],
      "tags": [
        "calculo",
        "numerico",
        "simpson",
        "trapecio"
      ],
      "solverMethodId": "calculus"
    }
  ],
  "examples": [
    {
      "title": "Ejemplo Resuelto: Área encerrada entre una parábola y una recta",
      "problem": "Calcula el área de la región encerrada por la parábola $f(x) = 2x - x^2$ y la recta $g(x) = 0$ (o entre $y = 4 - x^2$ e $y = 3$). Aquí resolvemos entre $f(x) = 4 - x^2$ y $g(x) = 3$.",
      "steps": [
        {
          "title": "Paso 1: Hallar los puntos de intersección igualando f(x) = g(x)",
          "math": "4 - x^2 = 3 \\implies x^2 = 1 \\implies x = -1 \\text{ y } x = 1",
          "reason": "Las curvas se cortan en a = -1 y b = 1. En x = 0, f(0) = 4 > g(0) = 3, luego f(x) es la curva superior."
        },
        {
          "title": "Paso 2: Plantear e integrar f(x) - g(x)",
          "math": "A = \\int_{-1}^1 [(4 - x^2) - 3]\\,dx = \\int_{-1}^1 (1 - x^2)\\,dx = \\left[x - \\frac{x^3}{3}\\right]_{-1}^1",
          "reason": "Restamos la función superior menos la inferior antes de integrar."
        },
        {
          "title": "Paso 3: Evaluar mediante la Regla de Barrow",
          "math": "A = \\left(1 - \\frac{1}{3}\\right) - \\left(-1 + \\frac{1}{3}\\right) = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3}\\text{ u}^2",
          "reason": "El área encerrada entre ambas gráficas es 4/3 unidades cuadradas."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "(4 - x^2) - 3",
        "integralA": -1,
        "integralB": 1,
        "showIntegral": true
      },
      "simple": "Igualando $4-x^2 = 3$ encontramos que se cortan en $x=-1$ y $x=1$; como en medio ($x=0$) la parábola vale $4$ y la recta $3$, integramos $(4-x^2)-3 = 1-x^2$ entre $-1$ y $1$, dando $4/3$.",
      "alternativeMethods": [
        {
          "methodId": "atajo-arquimedes",
          "badge": "Método 2 · Rebanadas horizontales (dy) + Arquímedes",
          "title": "Integrar respecto a $y$ en $[3, 4]$ o usar $\\frac{2}{3}(\\text{base})(\\text{altura})$",
          "when": "Dos vías alternas rapidísimas para comprobar $4/3$.",
          "steps": [
            "Atajo de Arquímedes: la base de la cúpula entre $x=-1$ y $x=1$ mide $2$, la altura en $x=0$ mide $4-3=1$, así que $A = \\frac{2}{3}(2)(1) = \\frac{4}{3}\\text{ u}^2$.",
            "En $dy$: los dos lados de la parábola miden $x = \\pm\\sqrt{4-y}$, ancho $2\\sqrt{4-y}$, y $\\int_3^4 2(4-y)^{1/2}dy = \\left[-\\frac{4}{3}(4-y)^{3/2}\\right]_3^4 = \\frac{4}{3}$."
          ],
          "result": "$\\frac{4}{3}\\text{ u}^2$",
          "simple": "Arquímedes demostró que un arco parabólico ocupa siempre dos tercios del rectángulo que lo enmarca ($\\frac{2}{3} \\times 2 \\times 1 = 4/3$)."
        },
        {
          "methodId": "rebanadas-horizontales",
          "badge": "Método 3 · Simetría par respecto al eje Y",
          "title": "Aprovechar que $1 - x^2$ es función par en $[-1, 1]$",
          "when": "Simplifica cuentas evitando evaluar límites negativos con signos menos.",
          "steps": [
            "Como $(1 - (-x)^2) = 1 - x^2$, el lado izquierdo $[-1, 0]$ es espejo idéntico del derecho $[0, 1]$.",
            "Duplica la integral desde $0$: $A = 2\\int_0^1 (1 - x^2)\\,dx = 2\\left[x - \\frac{x^3}{3}\\right]_0^1 = 2\\left(1 - \\frac{1}{3}\\right) = \\frac{4}{3}\\text{ u}^2$."
          ],
          "result": "$\\frac{4}{3}\\text{ u}^2$",
          "simple": "Como la figura es perfectamente simétrica a izquierda y derecha, basta calcular la mitad positiva de $0$ a $1$ y multiplicar por $2$."
        }
      ],
      "methodId": "atajo-arquimedes"
    },
    {
      "title": "Ejemplo 2: Área encerrada entre recta f(x) = x + 2 y parábola g(x) = x²",
      "problem": "Halla el área total de la región finita acotada por la recta $y = x + 2$ y la parábola $y = x^2$.",
      "steps": [
        {
          "title": "Paso 1: Igualar las funciones para obtener los cortes",
          "math": "x^2 = x + 2 \\implies x^2 - x - 2 = (x - 2)(x + 1) = 0 \\implies a = -1, \\; b = 2",
          "reason": "En x = 0, la recta vale 2 y la parábola vale 0; luego f_sup(x) = x + 2."
        },
        {
          "title": "Paso 2: Integrar (x + 2 - x²) en [-1, 2]",
          "math": "\\begin{aligned} A &= \\int_{-1}^2 (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^2 \\\\ &= \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) \\\\ &= \\frac{10}{3} + \\frac{7}{6} = \\frac{9}{2} = 4.5\\text{ u}^2 \\end{aligned}",
          "reason": "Evaluamos primero en el límite superior b = 2 y restamos el inferior a = -1."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "x + 2 - x^2",
        "integralA": -1,
        "integralB": 2,
        "showIntegral": true
      },
      "simple": "Resolvemos $x+2=x^2$ para encontrar los dos cruces ($x=-1$ y $x=2$); evaluando $x=0$ la recta vale $2$ y la parábola $0$, así que la recta va arriba e integramos $(x+2-x^2)$ de $-1$ a $2$, resultando $9/2 = 4.5$.",
      "alternativeMethods": [
        {
          "methodId": "atajo-arquimedes",
          "badge": "Método 2 · Fórmula exacta de parábola y secante",
          "title": "Aplicar $A = \\frac{|a|}{6}(\\beta - \\alpha)^3$",
          "when": "Confirmación instantánea en dos segundos.",
          "steps": [
            "Cruces $\\alpha = -1, \\beta = 2$ (distancia $\\beta - \\alpha = 3$) y coeficiente cuadrático $|a| = 1$.",
            "$A = \\frac{1}{6}(3)^3 = \\frac{27}{6} = \\frac{9}{2} = 4.5\\text{ u}^2$."
          ],
          "result": "$\\frac{9}{2} = 4.5\\text{ u}^2$",
          "simple": "Como los dos cruces están separados $3$ unidades, solo calculas $3^3 / 6 = 27/6 = 4.5$."
        },
        {
          "methodId": "rebanadas-horizontales",
          "badge": "Método 3 · Rebanadas horizontales en dy (dividiendo en 2 zonas)",
          "title": "Comprobar integrando horizontalmente desde $y = 0$ hasta $y = 4$",
          "when": "Útil para aprender por qué $dx$ era más fácil aquí que $dy$.",
          "steps": [
            "De $y=0$ a $y=1$ el ancho lo limitan las dos ramas de $x^2=y$: $2\\sqrt{y}$, dando $\\int_0^1 2\\sqrt{y}\\,dy = \\frac{4}{3}$.",
            "De $y=1$ a $y=4$ va de $y-2$ a $+\\sqrt{y}$, dando $\\int_1^4 (\\sqrt{y} - y + 2)\\,dy = \\frac{19}{6}$.",
            "Suma total: $\\frac{4}{3} + \\frac{19}{6} = \\frac{27}{6} = \\frac{9}{2}$. ¡Idéntico!"
          ],
          "result": "$\\frac{9}{2}\\text{ u}^2$",
          "simple": "Incluso cortando la figura en rebanadas horizontales y sumando las dos partes obtienes exactamente $\\frac{9}{2}$, aunque en vertical ($dx$) fue una sola integral."
        }
      ],
      "methodId": "atajo-arquimedes"
    },
    {
      "title": "Ejemplo 3: Recuperación cinemática de v(t) y s(t) desde la aceleración a(t)",
      "problem": "Un móvil parte desde $s(0) = 5\\text{ m}$ con velocidad inicial $v(0) = 2\\text{ m/s}$ y aceleración $a(t) = 6t - 4\\text{ m/s}^2$. Calcula su posición $s(2)$ al cabo de $2\\text{ s}$.",
      "steps": [
        {
          "title": "Paso 1: Integrar a(t) y fijar v(0) = 2",
          "math": "v(t) = \\int (6t - 4)\\,dt = 3t^2 - 4t + C_1 \\xrightarrow{v(0)=2} v(t) = 3t^2 - 4t + 2",
          "reason": "Determinamos C₁ = 2 usando la velocidad inicial en t = 0."
        },
        {
          "title": "Paso 2: Integrar v(t), fijar s(0) = 5 y evaluar s(2)",
          "math": "s(t) = \\int (3t^2 - 4t + 2)\\,dt = t^3 - 2t^2 + 2t + 5 \\implies s(2) = 8 - 8 + 4 + 5 = 9\\text{ m}",
          "reason": "La posición exacta a los 2 segundos es 9 metros."
        }
      ],
      "simple": "Integramos $a(t)=6t-4$ para sacar $v(t)=3t^2-4t+C_1$ y usamos $v(0)=2$ para fijar $C_1=2$; luego integramos $v(t)$ usando $s(0)=5$ para tener $s(t)$ completa y evaluamos $t=2$, obteniendo $9\\text{ m}$.",
      "alternativeMethods": [
        {
          "methodId": "rebanadas-verticales",
          "badge": "Método 2 · Integrales definidas en cascada desde t = 0",
          "title": "Usar $v(t)=v(0)+\\int_0^t a(\\tau)\\,d\\tau$ y $s(2)=s(0)+\\int_0^2 v(t)\\,dt$",
          "when": "Forma muy limpia sin manejar constantes $C_1, C_2$.",
          "steps": [
            "$v(t) = 2 + \\int_0^t (6\\tau - 4)\\,d\\tau = 2 + (3t^2 - 4t)$.",
            "$s(2) = 5 + \\int_0^2 (3t^2 - 4t + 2)\\,dt = 5 + [t^3 - 2t^2 + 2t]_0^2 = 5 + (8 - 8 + 4) = 9\\text{ m}$."
          ],
          "result": "$s(2) = 9\\text{ m}$",
          "simple": "Si sumas la posición inicial $5$ más la integral definida de la velocidad de $0$ a $2$, te da $9\\text{ m}$ directo sin constantes auxiliares."
        },
        {
          "methodId": "atajo-arquimedes",
          "badge": "Método 3 · Desarrollo de Taylor exacto alrededor de t = 0",
          "title": "Construir el polinomio $s(t) = s(0) + v(0)t + \\frac{a(0)}{2}t^2 + \\frac{a'(0)}{6}t^3$",
          "when": "Como $a(t)$ es lineal, $s(t)$ es cúbica exacta y se arma término a término desde $t = 0$.",
          "steps": [
            "Lee directo los datos en $t = 0$: $s(0) = 5$, $v(0) = 2$, $a(0) = -4$ y tasa de variación $a'(t) = 6$.",
            "Arma el polinomio: $s(t) = 5 + 2t + \\frac{-4}{2}t^2 + \\frac{6}{6}t^3 = t^3 - 2t^2 + 2t + 5$.",
            "Verifica en $t=2$: $s(2) = 8 - 8 + 4 + 5 = 9\\text{ m}$ (derivando: $s'(t)=3t^2-4t+2$, $s''(t)=6t-4$)."
          ],
          "result": "$s(2) = 9\\text{ m}$",
          "simple": "Como la aceleración cambia linealmente, la posición se arma al instante con valor inicial, velocidad inicial, mitad de aceleración inicial y sexto del cambio de aceleración."
        }
      ],
      "methodId": "rebanadas-verticales"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Restar las funciones en el orden incorrecto ($g_{\\text{inf}} - f_{\\text{sup}}$), obteniendo un área negativa.",
      "correct": "Verifica siempre cuál curva está arriba en el intervalo evaluando un punto intermedio, de modo que $f_{\\text{sup}}(x) - g_{\\text{inf}}(x) \\ge 0$.",
      "why": "El área de una región plana entre dos curvas es siempre positiva.",
      "simple": "Si restas la de abajo menos la de arriba por no haber revisado un punto en medio, te saldrá el mismo número pero con signo negativo; jamás entregues un área negativa.",
      "methodId": "rebanadas-verticales"
    }
  ],
  "exercises": [
    {
      "id": "calc-1-ex1",
      "level": "basico",
      "statement": "Calcula el área encerrada entre la parábola $f(x) = 2x - x^2$ y el eje $X$ ($g(x) = 0$) entre sus puntos de intersección $x = 0$ y $x = 2$.",
      "answer": "4/3",
      "alternatives": [
        "4/3",
        "1.3333",
        "1.33"
      ],
      "placeholder": "Ej: 4/3",
      "hints": [
        "Plantea $\\int_0^2 (2x - x^2)\\,dx$.",
        "La antiderivada es $F(x) = x^2 - \\frac{x^3}{3}$.",
        "Evalúa $F(2) - F(0) = 4 - \\frac{8}{3}$."
      ],
      "solutionSteps": [
        "$A = \\int_0^2 (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}\\text{ u}^2$."
      ],
      "reviewTip": "Calcula $4 - \\frac{8}{3}$ reduciendo a común denominador: $\\frac{12 - 8}{3} = \\frac{4}{3}$.",
      "whyCorrect": "¡Correcto! El área encerrada por el arco parabólico es exactamente $4/3\\text{ u}^2$.",
      "methodId": "atajo-arquimedes",
      "hintsByMethod": {
        "atajo-arquimedes": [
          "Plantea $\\int_0^2 (2x - x^2)\\,dx$.",
          "La antiderivada es $F(x) = x^2 - \\frac{x^3}{3}$.",
          "Evalúa $F(2) - F(0) = 4 - \\frac{8}{3}$."
        ],
        "rebanadas-verticales": [
          "Usando el enfoque **Integrar $\\int_a^b [f_{\\text{sup}}(x) - g_{\\text{inf}}(x)]\\,dx$**: Resuelve $f(x) = g(x)$ para encontrar las abscisas de cruce $a < b$.",
          "La antiderivada es $F(x) = x^2 - \\frac{x^3}{3}$.",
          "Evalúa $F(2) - F(0) = 4 - \\frac{8}{3}$."
        ],
        "reglas-trapecio-simpson": [
          "Enfoque alternativo (**Trapecio y Simpson**): Calcula el paso $h = \\frac{b - a}{n}$ y evalúa $y_k = f(a + kh)$ para $k = 0, 1, \\dots, n$.",
          "La antiderivada es $F(x) = x^2 - \\frac{x^3}{3}$.",
          "Evalúa $F(2) - F(0) = 4 - \\frac{8}{3}$."
        ]
      }
    },
    {
      "id": "calc-1-ex2",
      "level": "intermedio",
      "statement": "Una partícula parte del reposo ($v(0) = 0$) desde la posición inicial $s(0) = 2\\text{ m}$ con velocidad $v(t) = 4t + 1\\text{ m/s}$. ¿Cuál es su posición $s(3)$ a los $t = 3$ segundos?",
      "answer": "23",
      "alternatives": [
        "23"
      ],
      "placeholder": "Posición en t = 3...",
      "hints": [
        "La posición se obtiene integrando la velocidad: $s(t) = s(0) + \\int_0^t (4\\tau + 1)\\,d\\tau$.",
        "$s(t) = 2 + 2t^2 + t$.",
        "Evalúa en $t = 3$: $2 + 2(3)^2 + 3$."
      ],
      "solutionSteps": [
        "Integrando la velocidad: $s(t) = 2t^2 + t + C$. Como $s(0) = 2$, tenemos $C = 2$.",
        "En $t = 3$: $s(3) = 2(9) + 3 + 2 = 23\\text{ m}$."
      ],
      "reviewTip": "No olvides sumar la posición inicial $s(0) = 2$ al desplazamiento $\\int_0^3 (4t + 1)\\,dt = 21$.",
      "whyCorrect": "¡Excelente! Sumaste la posición inicial $s(0) = 2\\text{ m}$ más el desplazamiento acumulado de $21\\text{ m}$.",
      "methodId": "rebanadas-verticales",
      "hintsByMethod": {
        "rebanadas-verticales": [
          "La posición se obtiene integrando la velocidad: $s(t) = s(0) + \\int_0^t (4\\tau + 1)\\,d\\tau$.",
          "$s(t) = 2 + 2t^2 + t$.",
          "Evalúa en $t = 3$: $2 + 2(3)^2 + 3$."
        ],
        "rebanadas-horizontales": [
          "Usando el enfoque **Integrar $\\int_c^d [x_{\\text{der}}(y) - x_{\\text{izq}}(y)]\\,dy$ respecto a $y$**: Despeja $x$ en términos de $y$ en ambas curvas.",
          "$s(t) = 2 + 2t^2 + t$.",
          "Evalúa en $t = 3$: $2 + 2(3)^2 + 3$."
        ]
      }
    },
    {
      "id": "calc-1-ex3",
      "level": "avanzado",
      "statement": "Determina el área exacta encerrada entre la parábola $f(x) = 9 - x^2$ y la recta horizontal $g(x) = 5$.",
      "answer": "32/3",
      "alternatives": [
        "32/3",
        "10.6667"
      ],
      "placeholder": "Ej: 32/3",
      "hints": [
        "Halla los puntos de corte: $9 - x^2 = 5 \\implies x^2 = 4 \\implies x = -2$ y $x = 2$.",
        "Integra la diferencia: $\\int_{-2}^2 [(9 - x^2) - 5]\\,dx = \\int_{-2}^2 (4 - x^2)\\,dx$.",
        "Evalúa $\\left[4x - \\frac{x^3}{3}\\right]_{-2}^2$."
      ],
      "solutionSteps": [
        "Puntos de intersección: $9 - x^2 = 5 \\implies x = \\pm 2$.",
        "$A = \\int_{-2}^2 (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^2 = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right) = \\frac{32}{3}\\text{ u}^2$."
      ],
      "reviewTip": "Iguala primero $9 - x^2 = 5$ para obtener los límites $[-2, 2]$ e integra la resta $(9 - x^2) - 5 = 4 - x^2$.",
      "whyCorrect": "¡Perfecto! Encontraste primero las intersecciones $x = \\pm 2$ e integraste la diferencia de ambas funciones.",
      "methodId": "atajo-arquimedes",
      "hintsByMethod": {
        "atajo-arquimedes": [
          "Halla los puntos de corte: $9 - x^2 = 5 \\implies x^2 = 4 \\implies x = -2$ y $x = 2$.",
          "Integra la diferencia: $\\int_{-2}^2 [(9 - x^2) - 5]\\,dx = \\int_{-2}^2 (4 - x^2)\\,dx$.",
          "Evalúa $\\left[4x - \\frac{x^3}{3}\\right]_{-2}^2$."
        ],
        "rebanadas-verticales": [
          "Usando el enfoque **Integrar $\\int_a^b [f_{\\text{sup}}(x) - g_{\\text{inf}}(x)]\\,dx$**: Resuelve $f(x) = g(x)$ para encontrar las abscisas de cruce $a < b$.",
          "Integra la diferencia: $\\int_{-2}^2 [(9 - x^2) - 5]\\,dx = \\int_{-2}^2 (4 - x^2)\\,dx$.",
          "Evalúa $\\left[4x - \\frac{x^3}{3}\\right]_{-2}^2$."
        ],
        "rebanadas-horizontales": [
          "Enfoque alternativo (**Rebanadas Horizontales (dy)**): Despeja $x$ en términos de $y$ en ambas curvas.",
          "Integra la diferencia: $\\int_{-2}^2 [(9 - x^2) - 5]\\,dx = \\int_{-2}^2 (4 - x^2)\\,dx$.",
          "Evalúa $\\left[4x - \\frac{x^3}{3}\\right]_{-2}^2$."
        ]
      }
    },
    {
      "id": "calc-1-ex4",
      "level": "intermedio",
      "statement": "Una placa metálica está acotada arriba por $y = 4x$ y abajo por $y = x^2$ desde $x = 0$ hasta $x = 4$. Calcula el área exacta entre ambas curvas mediante $\\int_0^4 (4x - x^2)\\,dx$.",
      "answer": "32/3",
      "alternatives": [
        "32/3",
        "\\frac{32}{3}"
      ],
      "placeholder": "Área exacta (ej: 32/3)...",
      "whyCorrect": "Integrando la curva superior menos la inferior: $\\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{96 - 64}{3} = \\frac{32}{3}$.",
      "reviewTip": "El área entre curvas siempre integra $(\\text{techo} - \\text{piso})$ en el intervalo dado.",
      "hints": [
        "Antiderivada de $4x - x^2$: $2x^2 - \\frac{x^3}{3}$.",
        "Evalúa en $x = 4$: $2(16) - \\frac{64}{3} = 32 - \\frac{64}{3}$.",
        "Convierte $32 = \\frac{96}{3}$ y resta."
      ],
      "solutionSteps": [
        "$A = \\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3}$."
      ],
      "methodId": "atajo-arquimedes",
      "hintsByMethod": {
        "atajo-arquimedes": [
          "Antiderivada de $4x - x^2$: $2x^2 - \\frac{x^3}{3}$.",
          "Evalúa en $x = 4$: $2(16) - \\frac{64}{3} = 32 - \\frac{64}{3}$.",
          "Convierte $32 = \\frac{96}{3}$ y resta."
        ],
        "rebanadas-verticales": [
          "Usando el enfoque **Integrar $\\int_a^b [f_{\\text{sup}}(x) - g_{\\text{inf}}(x)]\\,dx$**: Resuelve $f(x) = g(x)$ para encontrar las abscisas de cruce $a < b$.",
          "Evalúa en $x = 4$: $2(16) - \\frac{64}{3} = 32 - \\frac{64}{3}$.",
          "Convierte $32 = \\frac{96}{3}$ y resta."
        ]
      }
    },
    {
      "id": "calc-1-ex5",
      "level": "avanzado",
      "statement": "Un tren frena con velocidad positiva $v(t) = 12 - 3t\\text{ m/s}$ desde $t = 0$ hasta detenerse en $t = 4\\text{ s}$. Calcula la distancia total de frenado en metros mediante integración.",
      "answer": "24",
      "alternatives": [
        "24"
      ],
      "placeholder": "Distancia en metros...",
      "whyCorrect": "La distancia con $v(t) \\ge 0$ es $\\int_0^4 (12 - 3t)\\,dt = \\left[12t - \\frac{3}{2}t^2\\right]_0^4 = 48 - 24 = 24\\text{ m}$.",
      "reviewTip": "El desplazamiento o distancia recorrida sin cambio de dirección es la integral definida de la velocidad.",
      "hints": [
        "Integra la velocidad: $\\int_0^4 (12 - 3t)\\,dt$.",
        "La antiderivada es $12t - \\frac{3}{2}t^2$.",
        "Evalúa en $t = 4$: $12(4) - 1.5(16)$."
      ],
      "solutionSteps": [
        "$d = \\int_0^4 (12 - 3t)\\,dt = \\left[12t - \\frac{3}{2}t^2\\right]_0^4 = 48 - \\frac{3(16)}{2} = 48 - 24 = 24\\text{ m}$."
      ],
      "methodId": "atajo-arquimedes",
      "hintsByMethod": {
        "atajo-arquimedes": [
          "Integra la velocidad: $\\int_0^4 (12 - 3t)\\,dt$.",
          "La antiderivada es $12t - \\frac{3}{2}t^2$.",
          "Evalúa en $t = 4$: $12(4) - 1.5(16)$."
        ],
        "rebanadas-verticales": [
          "Usando el enfoque **Integrar $\\int_a^b [f_{\\text{sup}}(x) - g_{\\text{inf}}(x)]\\,dx$**: Resuelve $f(x) = g(x)$ para encontrar las abscisas de cruce $a < b$.",
          "La antiderivada es $12t - \\frac{3}{2}t^2$.",
          "Evalúa en $t = 4$: $12(4) - 1.5(16)$."
        ],
        "cinematica-bidireccional": [
          "Enfoque alternativo (**Cinemática bidireccional (Integrales definidas vs. Indefinidas)**): Integra $a(t)$ y fija la constante con $v(t_0)$ para obtener $v(t)$.",
          "La antiderivada es $12t - \\frac{3}{2}t^2$.",
          "Evalúa en $t = 4$: $12(4) - 1.5(16)$."
        ]
      }
    },
    {
      "id": "calc-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula el área encerrada entre $f(x) = 6x - x^2$ y $g(x) = 0$ en $[0, 6]$: $$A = \\int_{0}^{6} (6x - x^2)\\,dx$$",
      "answer": "36",
      "alternatives": ["36", "36.0"],
      "placeholder": "Ej: 36",
      "whyCorrect": "¡Correcto! Al evaluar $\\left[3x^2 - \\frac{x^3}{3}\\right]_{0}^{6} = 108 - 72$, el área encerrada vale exactamente $36$.",
      "reviewTip": "Comprueba la antiderivada de $6x$ ($3x^2$) y la de $-x^2$ ($-\\frac{x^3}{3}$) antes de sustituir $x = 6$.",
      "hints": [
        "Verifica que $6x - x^2 \\ge 0$ en $[0, 6]$ y calcula la antiderivada $F(x) = 3x^2 - \\frac{x^3}{3}$.",
        "Evalúa en el extremo superior $x = 6$: $3(6^2) - \\frac{6^3}{3} = 108 - 72$.",
        "Resta $F(0) = 0$ para obtener el resultado final."
      ],
      "solutionSteps": [
        "Planteamos la integral vertical: $A = \\int_{0}^{6} (6x - x^2)\\,dx$.",
        "Hallamos la antiderivada: $F(x) = 3x^2 - \\frac{x^3}{3}$.",
        "Aplicamos la Regla de Barrow: $A = \\left(3(36) - \\frac{216}{3}\\right) - 0 = 108 - 72 = 36$."
      ],
      "methodId": "rebanadas-verticales",
      "hintsByMethod": {
        "rebanadas-verticales": [
          "Calcula la antiderivada $F(x) = 3x^2 - \\frac{x^3}{3}$.",
          "Evalúa $F(6) = 3(36) - \\frac{216}{3} = 108 - 72$.",
          "Resta $F(0) = 0$ para obtener $36$."
        ],
        "atajo-arquimedes": [
          "Identifica los cortes $\\alpha = 0$, $\\beta = 6$ y el coeficiente cuadrático $|a| = 1$.",
          "Aplica la fórmula de Arquímedes $A = \\frac{|a|}{6}(\\beta - \\alpha)^3$.",
          "Calcula $\\frac{1}{6}(6 - 0)^3 = \\frac{216}{6} = 36$."
        ]
      }
    },
    {
      "id": "calc-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula el área encerrada entre $x = y + 2$ y $x = y^2$: $$A = \\int_{-1}^{2} (y + 2 - y^2)\\,dy$$",
      "answer": "9/2",
      "alternatives": ["9/2", "4.5", "\\frac{9}{2}"],
      "placeholder": "Ej: 9/2",
      "whyCorrect": "¡Muy bien! Integrando horizontalmente en $y \\in [-1, 2]$ se obtiene $\\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\frac{27}{6} = \\frac{9}{2}$.",
      "reviewTip": "Cuida los signos al evaluar $F(-1) = \\frac{1}{2} - 2 + \\frac{1}{3} = -\\frac{7}{6}$ y restarlo de $F(2) = \\frac{10}{3}$.",
      "hints": [
        "Verifica los cortes en $y$: $y^2 = y + 2 \\implies (y - 2)(y + 1) = 0$, con $x_{\\text{der}} = y + 2$ y $x_{\\text{izq}} = y^2$.",
        "Encuentra la antiderivada respecto a $y$: $F(y) = \\frac{y^2}{2} + 2y - \\frac{y^3}{3}$.",
        "Evalúa $F(2) - F(-1) = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right)$."
      ],
      "solutionSteps": [
        "Integramos término a término respecto a $y$: $F(y) = \\frac{y^2}{2} + 2y - \\frac{y^3}{3}$.",
        "Evaluamos en los extremos: $F(2) = 2 + 4 - \\frac{8}{3} = \\frac{10}{3}$ y $F(-1) = \\frac{1}{2} - 2 + \\frac{1}{3} = -\\frac{7}{6}$.",
        "Restamos: $A = \\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\frac{20 + 7}{6} = \\frac{27}{6} = \\frac{9}{2}$."
      ],
      "methodId": "rebanadas-horizontales",
      "hintsByMethod": {
        "rebanadas-horizontales": [
          "Integra $(y + 2 - y^2)$ respecto a $y$: $F(y) = \\frac{y^2}{2} + 2y - \\frac{y^3}{3}$.",
          "Calcula $F(2) = \\frac{10}{3}$ y $F(-1) = -\\frac{7}{6}$.",
          "Resta $F(2) - F(-1) = \\frac{20}{6} + \\frac{7}{6} = \\frac{9}{2}$."
        ],
        "atajo-arquimedes": [
          "En variable $y$, los cortes de $y^2 - y - 2 = 0$ son $\\alpha = -1$ y $\\beta = 2$ con $|a| = 1$.",
          "Aplica $A = \\frac{|a|}{6}(\\beta - \\alpha)^3 = \\frac{1}{6}(2 - (-1))^3$.",
          "Simplifica $\\frac{27}{6} = \\frac{9}{2}$."
        ]
      }
    },
    {
      "id": "calc-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Dadas $a(t) = 6t + 2$, $v(0) = 1$ y $s(0) = 3$, calcula $s(2)$.",
      "answer": "17",
      "alternatives": ["17", "17.0"],
      "placeholder": "Ej: 17",
      "whyCorrect": "¡Impecable! Al integrar dos veces con las condiciones iniciales resulta $v(t) = 3t^2 + 2t + 1$ y $s(t) = t^3 + t^2 + t + 3$, luego $s(2) = 17$.",
      "reviewTip": "Recuerda incorporar ambas condiciones iniciales: $v(0) = 1$ al obtener $v(t)$ y $s(0) = 3$ al obtener $s(t)$.",
      "hints": [
        "Integra $a(t) = 6t + 2$ y usa $v(0) = 1$: $v(t) = 3t^2 + 2t + 1$.",
        "Integra $v(t)$ y usa $s(0) = 3$: $s(t) = t^3 + t^2 + t + 3$.",
        "Evalúa en $t = 2$: $s(2) = 2^3 + 2^2 + 2 + 3$."
      ],
      "solutionSteps": [
        "Integramos $a(t)$ con $v(0) = 1$: $v(t) = \\int (6t + 2)\\,dt = 3t^2 + 2t + C_1 \\implies v(t) = 3t^2 + 2t + 1$.",
        "Integramos $v(t)$ con $s(0) = 3$: $s(t) = \\int (3t^2 + 2t + 1)\\,dt = t^3 + t^2 + t + C_2 \\implies s(t) = t^3 + t^2 + t + 3$.",
        "Evaluamos en $t = 2$: $s(2) = 8 + 4 + 2 + 3 = 17$."
      ],
      "methodId": "cinematica-bidireccional",
      "hintsByMethod": {
        "cinematica-bidireccional": [
          "Integra $a(t) = 6t + 2$ con $v(0) = 1$ para obtener $v(t) = 3t^2 + 2t + 1$.",
          "Integra $v(t)$ con $s(0) = 3$ para obtener $s(t) = t^3 + t^2 + t + 3$.",
          "Sustituye $t = 2$: $8 + 4 + 2 + 3 = 17$."
        ],
        "rebanadas-verticales": [
          "Usa integrales definidas en cascada: $v(t) = 1 + \\int_{0}^{t} (6\\tau + 2)\\,d\\tau = 3t^2 + 2t + 1$.",
          "Luego $s(2) = 3 + \\int_{0}^{2} (3t^2 + 2t + 1)\\,dt$.",
          "Evalúa $3 + [t^3 + t^2 + t]_{0}^{2} = 3 + 14 = 17$."
        ]
      }
    },
    {
      "id": "calc-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "reglas-trapecio-simpson",
      "statement": "Aplica la **regla compuesta del trapecio** con $n = 4$ subintervalos para calcular la aproximación $T_4$ de $$\\int_{0}^{2} x^2\\,dx$$",
      "placeholder": "Ej: 11/4 o 2.75",
      "answer": "11/4",
      "alternatives": [
        "11/4",
        "2.75"
      ],
      "hints": [
        "Calcula el ancho de cada subintervalo: $h = \\dfrac{b - a}{n} = \\dfrac{2 - 0}{4} = 0.5$, generando los nodos $x_0 = 0, x_1 = 0.5, x_2 = 1, x_3 = 1.5, x_4 = 2$.",
        "Recuerda los pesos de la regla del trapecio ($1, 2, 2, 2, 1$): $T_4 = \\dfrac{h}{2}\\big[f(x_0) + 2f(x_1) + 2f(x_2) + 2f(x_3) + f(x_4)\\big]$.",
        "Evalúa $f(x) = x^2$ en los cinco nodos ($0, 0.25, 1, 2.25, 4$) y suma ponderadamente."
      ],
      "hintsByMethod": {
        "reglas-trapecio-simpson": [
          "Halla el paso $h = \\frac{2 - 0}{4} = \\frac{1}{2}$ y los nodos $0, \\frac{1}{2}, 1, \\frac{3}{2}, 2$.",
          "Evalúa $f(x_i) = x_i^2$: $0,\\; \\frac{1}{4},\\; 1,\\; \\frac{9}{4},\\; 4$.",
          "Aplica $T_4 = \\frac{1/2}{2}\\left[0 + 2\\left(\\frac{1}{4}\\right) + 2(1) + 2\\left(\\frac{9}{4}\\right) + 4\\right] = \\frac{1}{4}(11) = \\frac{11}{4}$."
        ],
        "rebanadas-verticales": [
          "Compara con el valor exacto por Barrow: $\\int_0^2 x^2\\,dx = \\frac{8}{3} \\approx 2.6667$.",
          "Como $f(x) = x^2$ es cóncava hacia arriba ($f'' > 0$), los trapecios sobrestiman ligeramente el área exacta.",
          "Sumando las cuatro áreas trapezoidales $\\frac{1}{16} + \\frac{5}{16} + \\frac{13}{16} + \\frac{25}{16}$ obtienes $\\frac{44}{16} = \\frac{11}{4} = 2.75$."
        ]
      },
      "solutionSteps": [
        "Dividimos $[0, 2]$ en $n = 4$ subintervalos de paso $h = \\dfrac{2 - 0}{4} = \\dfrac{1}{2}$, obteniendo los nodos $x_0 = 0,\\; x_1 = \\frac{1}{2},\\; x_2 = 1,\\; x_3 = \\frac{3}{2},\\; x_4 = 2$.",
        "Evaluamos $f(x) = x^2$ en cada nodo: $f(x_0) = 0$, $f(x_1) = \\frac{1}{4}$, $f(x_2) = 1$, $f(x_3) = \\frac{9}{4}$ y $f(x_4) = 4$.",
        "Aplicamos la regla del trapecio: $T_4 = \\dfrac{h}{2}\\big[f(x_0) + 2f(x_1) + 2f(x_2) + 2f(x_3) + f(x_4)\\big] = \\dfrac{1}{4}\\left[0 + \\dfrac{1}{2} + 2 + \\dfrac{9}{2} + 4\\right] = \\dfrac{11}{4} = 2.75$. $\\therefore T_4 = \\dfrac{11}{4}$. $\\blacksquare$"
      ],
      "whyCorrect": "Con paso $h = 0.5$ y pesos $(1, 2, 2, 2, 1)$ sobre $x^2$, la suma ponderada vale $11$, por lo que $T_4 = \\frac{0.5}{2}(11) = \\frac{11}{4} = 2.75$.",
      "reviewTip": "No confundas los pesos del trapecio ($1, 2, 2, \\dots, 2, 1$ con factor $\\frac{h}{2}$) con los de Simpson ($1, 4, 2, 4, \\dots, 1$ con factor $\\frac{h}{3}$)."
    },
    {
      "id": "calc-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "cinematica-bidireccional",
      "statement": "Una partícula se desplaza sobre una recta con velocidad $v(t) = t^2 - 4t + 3$ (en $\\text{m/s}$) durante $t \\in [0, 4]$. Calcula la **distancia total recorrida** $$D = \\int_{0}^{4} |v(t)|\\,dt$$",
      "placeholder": "Ej: 4",
      "answer": "4",
      "alternatives": [
        "4",
        "4.0"
      ],
      "hints": [
        "Recuerda la diferencia entre desplazamiento neto ($\\int_0^4 v(t)\\,dt$) y distancia total ($\\int_0^4 |v(t)|\\,dt$): primero busca los ceros de $v(t)$ en $(0, 4)$.",
        "Factoriza $v(t) = (t - 1)(t - 3)$: el signo cambia en $t = 1$ y $t = 3$ ($v > 0$ en $[0, 1)$ y $(3, 4]$, $v < 0$ en $(1, 3)$).",
        "Usa la antiderivada $F(t) = \\frac{t^3}{3} - 2t^2 + 3t$ y suma $|F(1) - F(0)| + |F(3) - F(1)| + |F(4) - F(3)|$."
      ],
      "hintsByMethod": {
        "cinematica-bidireccional": [
          "Encuentra los instantes de reposo: $t^2 - 4t + 3 = (t - 1)(t - 3) = 0 \\implies t = 1, 3$.",
          "Divide la integral en $[0, 1]$, $[1, 3]$ (cambiando el signo porque $v < 0$) y $[3, 4]$.",
          "Suma los tres tramos positivos: $\\frac{4}{3} + \\frac{4}{3} + \\frac{4}{3} = 4$."
        ],
        "rebanadas-verticales": [
          "Interpreta $D$ como el área geométrica total entre $y = t^2 - 4t + 3$ y el eje $t$ en $[0, 4]$.",
          "Con $F(t) = \\frac{t^3}{3} - 2t^2 + 3t$, evalúa $F(0) = 0$, $F(1) = \\frac{4}{3}$, $F(3) = 0$ y $F(4) = \\frac{4}{3}$.",
          "Suma las áreas absolutas: $\\frac{4}{3} + |-\\frac{4}{3}| + \\frac{4}{3} = 4$."
        ]
      },
      "solutionSteps": [
        "Factorizamos $v(t) = (t - 1)(t - 3)$ e igualamos a cero para detectar cambios de sentido en $(0, 4)$: $(t - 1)(t - 3) = 0 \\iff t = 1 \\text{ o } t = 3$.",
        "Analizamos el signo de $v(t)$: $v(t) \\ge 0$ en $[0, 1] \\cup [3, 4]$ y $v(t) \\le 0$ en $[1, 3]$. Por tanto, $D = \\int_{0}^{1} v(t)\\,dt - \\int_{1}^{3} v(t)\\,dt + \\int_{3}^{4} v(t)\\,dt$.",
        "Con la antiderivada $F(t) = \\frac{t^3}{3} - 2t^2 + 3t$, calculamos $F(0) = 0$, $F(1) = \\frac{4}{3}$, $F(3) = 0$ y $F(4) = \\frac{4}{3}$.",
        "Sumamos los desplazamientos en valor absoluto: $D = \\left(\\frac{4}{3} - 0\\right) - \\left(0 - \\frac{4}{3}\\right) + \\left(\\frac{4}{3} - 0\\right) = \\frac{4}{3} + \\frac{4}{3} + \\frac{4}{3} = 4$. $\\therefore D = 4$. $\\blacksquare$"
      ],
      "whyCorrect": "La partícula recorre $\\frac{4}{3}\\text{ m}$ hacia adelante, retrocede $\\frac{4}{3}\\text{ m}$ en $[1, 3]$ y avanza $\\frac{4}{3}\\text{ m}$ en $[3, 4]$, sumando $4\\text{ m}$ totales.",
      "reviewTip": "Si hubieras integrado directo $\\int_0^4 v(t)\\,dt = \\frac{4}{3}$ habrías calculado el desplazamiento neto, no la distancia total recorrida."
    }
  ],
  "quiz": [
    {
      "question": "¿Cómo se plantea el área encerrada entre dos curvas $y = f(x)$ (arriba) e $y = g(x)$ (abajo) que se cortan en $x = a$ y $x = b$?",
      "options": [
        "∫_a^b [f(x) - g(x)] dx",
        "∫_a^b [f(x) · g(x)] dx",
        "f'(b) - g'(a)",
        "∫_a^b [g(x) - f(x)] dx"
      ],
      "correctIndex": 0,
      "explanation": "El área encerrada entre dos curvas se obtiene integrando la diferencia entre la función superior $f(x)$ y la función inferior $g(x)$.",
      "methodId": "rebanadas-verticales"
    },
    {
      "methodId": "atajo-arquimedes",
      "question": "Usando el atajo de Arquímedes $\\frac{|a|}{6}(\\beta - \\alpha)^3$, ¿cuál es el área encerrada entre $y = x^2$ y $y = 4$ (cortes en $-2$ y $2$)?",
      "options": [
        "$\\frac{16}{3}$",
        "$\\frac{32}{3}$",
        "$8$",
        "$16$"
      ],
      "correctIndex": 1,
      "explanation": "Con $|a| = 1$, $\\alpha = -2$, $\\beta = 2$: $A = \\frac{1}{6}(2 - (-2))^3 = \\frac{64}{6} = \\frac{32}{3}$."
    },
    {
      "methodId": "cinematica-bidireccional",
      "question": "Si la velocidad de una partícula es $v(t) = 6t$ (en $\\text{m/s}$) y $s(0) = 2\\;\\text{m}$, ¿cuál es su posición en $t = 3\\;\\text{s}$?",
      "options": [
        "$20\\;\\text{m}$",
        "$27\\;\\text{m}$",
        "$29\\;\\text{m}$",
        "$18\\;\\text{m}$"
      ],
      "correctIndex": 2,
      "explanation": "$s(t) = s(0) + \\int_0^3 6t\\,dt = 2 + [3t^2]_0^3 = 2 + 27 = 29\\;\\text{m}$."
    },
    {
      "methodId": "reglas-trapecio-simpson",
      "question": "En la Regla de Simpson compuesta para $n = 4$ subintervalos, ¿qué secuencia de pesos multiplica a $y_0, y_1, y_2, y_3, y_4$?",
      "options": [
        "$(1, 4, 4, 4, 1)$",
        "$(1, 2, 2, 2, 1)$",
        "$(1, 3, 3, 1, 1)$",
        "$(1, 4, 2, 4, 1)$"
      ],
      "correctIndex": 3,
      "explanation": "Simpson alterna coeficientes $4$ y $2$ en los nodos interiores con extremos en $1$: $(1, 4, 2, 4, 1)$."
    }
  ]
});
})(window.MatInteractiva);
