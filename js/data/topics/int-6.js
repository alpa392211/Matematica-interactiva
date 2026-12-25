/* ==========================================================================
   MATETIC - Tema Autónomo: Integrales — Geometría Analítica con Cálculo Integral: Longitud de Arco, Superficies, Áreas Polares e Impropias
   Archivo: js/data/topics/int-6.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('integrales', {
    "id": "int-6",
    "title": "Geometría Analítica con Cálculo Integral: Longitud de Arco, Superficies, Áreas Polares e Impropias",
    "summary": "Síntesis entre Geometría Analítica y Cálculo Integral: longitud de arco cartesiana, paramétrica y polar; áreas de superficies de revolución; áreas encerradas por curvas polares; integrales impropias Tipo I y II y la Trompeta de Gabriel.",
    "graphPreset": "1/(x^2)",
    "interactiveGraph": {
      "mode": "integrals",
      "title": "Laboratorio de Longitud de Arco, Curvas Especiales e Integrales Impropias",
      "description": "Explora la convergencia del área bajo $f(x) = \\frac{1}{x^2}$ en $[1, b]$: conforme amplías el extremo derecho $b \\to +\\infty$, el área acumulada se aproxima asintóticamente a $1$ sin superarlo jamás.",
      "fnExpr": "1/(x^2)",
      "a": 1,
      "b": 6,
      "n": 20,
      "xDomain": [0, 8],
      "yDomain": [-0.5, 2.5],
      "presets": [
        {
          "label": "Impropia convergente: $\\frac{1}{x^2}$ en $[1, 6]$",
          "expr": "1/(x^2)",
          "a": 1,
          "b": 6,
          "n": 20
        },
        {
          "label": "Arco de parábola semicúbica: $\\frac{2}{3}x^{3/2}$ en $[0, 3]$",
          "expr": "(2/3)*(x^1.5)",
          "a": 0,
          "b": 3,
          "n": 16
        },
        {
          "label": "Catenaria $\\cosh(x) = \\frac{e^x + e^{-x}}{2}$ en $[-1, 1]$",
          "expr": "(exp(x) + exp(-x))/2",
          "a": -1,
          "b": 1,
          "n": 16
        },
        {
          "label": "Impropia exponencial: $e^{-x}$ en $[0, 5]$",
          "expr": "exp(-x)",
          "a": 0,
          "b": 5,
          "n": 18
        }
      ]
    },
    "demoAnimations": [
      "int-suma-riemann",
      "lim-salto-infinito"
    ],
    "theory": {
      "intro": [
        "La Geometría Analítica clásica puede medir la longitud de un segmento recto o el área de un círculo, pero ¿cuánto mide el arco de una parábola, un cable colgante (catenaria) o una cardioide polar? ¿Cuál es el área exacta de un pétalo de rosa polar o de la superficie lateral de un paraboloide? El **Cálculo Integral** resuelve todos estos problemas geométricos mediante el **diferencial de arco $ds$** y el **sector diferencial polar $dA = \\frac{1}{2}r^2\\,d\\theta$**.",
        "Además, al combinar integrales con límites aparecen las **Integrales Impropias** sobre intervalos infinitos o cerca de asíntotas verticales, dando lugar a resultados sorprendentes como la **Trompeta de Gabriel**: un sólido de revolución de longitud infinita con volumen finito ($\\pi$) pero área superficial infinita."
      ],
      "simpleIntro": "Unimos el cálculo integral con la geometría de curvas: medimos cuánto mide una curva al estirarla (longitud de arco), cuánto material cubre al girarla (superficie de revolución), qué área encierra una figura polar como la cardioide, y cuándo una región infinita logra tener área finita (integrales impropias).",
      "prerequisites": [
        "Técnicas de integración (sustitución, ángulo doble, fracciones parciales y sustitución trigonométrica).",
        "Límites al infinito, límites laterales y Regla de L'Hôpital.",
        "Curvas paramétricas $(x(t), y(t))$ y coordenadas polares $r = f(\\theta)$."
      ],
      "simplePrereqs": "Necesitas dominar la integral definida, el cambio de variable, las identidades de ángulo doble, los límites al infinito y cómo se describen curvas paramétricas y polares.",
      "detailedExplanation": [
        "**1. El Diferencial de Arco $ds$ y Longitud de Curvas:** Al aproximar una curva suave por una poligonal de pequeños segmentos $\\Delta s = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$ y pasar al límite, nace el diferencial universal de longitud de arco $ds = \\sqrt{(dx)^2 + (dy)^2}$, que adopta tres formas equivalentes:\n- **Cartesiana $y = f(x)$:** $L = \\int_a^b \\sqrt{1 + [f'(x)]^2}\\,dx$\n- **Paramétrica $(x(t), y(t))$:** $L = \\int_{t_1}^{t_2} \\sqrt{[x'(t)]^2 + [y'(t)]^2}\\,dt$\n- **Polar $r = r(\\theta)$:** $L = \\int_{\\alpha}^{\\beta} \\sqrt{[r(\\theta)]^2 + [r'(\\theta)]^2}\\,d\\theta$",
        "**2. Área de Superficies de Revolución:** Al girar un arco infinitesimal de longitud $ds$ situado a distancia radial $y \\ge 0$ del eje $X$, barre una banda cónica truncada de área $dS = 2\\pi y\\,ds$. Integrando sobre la curva obtenemos: $$S = 2\\pi \\int_a^b y\\sqrt{1 + (y')^2}\\,dx \\quad \\text{(o } 2\\pi \\int_{t_1}^{t_2} y(t)\\sqrt{(x')^2 + (y')^2}\\,dt\\text{)}$$ Si el giro ocurre alrededor del eje $Y$, simplemente se reemplaza el radio $y$ por $x \\ge 0$.",
        "**3. Áreas en Coordenadas Polares:** En coordenadas polares no dividimos la región en rectángulos, sino en **sectores circulares infinitesimales** de radio $r(\\theta)$ y ángulo $d\\theta$, cuya área elemental es $dA = \\frac{1}{2}r^2\\,d\\theta$. Así, el área barrida desde el rayo $\\theta = \\alpha$ hasta $\\theta = \\beta$ es: $$A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} [r(\\theta)]^2\\,d\\theta$$ Para la región comprendida entre una curva exterior $r_{\\text{ext}}(\\theta)$ y una interior $r_{\\text{int}}(\\theta)$ se integra $\\frac{1}{2}\\int_{\\alpha}^{\\beta} (r_{\\text{ext}}^2 - r_{\\text{int}}^2)\\,d\\theta$.",
        "**4. Integrales Impropias (Tipo I y Tipo II) y Convergencia:**\n- **Tipo I (intervalo infinito):** $\\int_a^{\\infty} f(x)\\,dx = \\lim_{t \\to \\infty} \\int_a^t f(x)\\,dx$. Si el límite existe y es finito, la integral **converge**; de lo contrario, **diverge**.\n- **Tipo II (discontinuidad infinita en $[a, b]$):** Si $f$ tiene una asíntota vertical en $x = a^+$, definimos $\\int_a^b f(x)\\,dx = \\lim_{t \\to a^+} \\int_t^b f(x)\\,dx$ (y si la singularidad está en un punto interior $c \\in (a, b)$, es obligatorio partir en $\\int_a^c + \\int_c^b$ y que **ambas** converjan).\n- **Regla de la $p$-integral:** $\\int_1^{\\infty} \\frac{dx}{x^p}$ converge sii $p > 1$, mientras que $\\int_0^1 \\frac{dx}{x^p}$ converge sii $p < 1$."
      ],
      "detailedSimple": [
        "La longitud de arco suma millones de hipotenusas diminutas $\\sqrt{(dx)^2 + (dy)^2}$ por Pitágoras; cambia de traje según si la curva es cartesiana, paramétrica o polar.",
        "Para el área de una superficie al girar, multiplicas la circunferencia $2\\pi\\cdot(\\text{radio})$ por la longitud de arco $ds$ (¡nunca solo por $dx$, porque la inclinación aumenta la superficie!).",
        "En polares el área se mide con rebanadas triangulares tipo pizza de área $\\frac{1}{2}r^2\\,d\\theta$; nunca olvides el factor $\\frac{1}{2}$ ni elevar $r$ al cuadrado.",
        "En integrales impropias (con $\\infty$ o con una asíntota dentro), reemplazas el punto problemático por una letra $t$, integras normal y al final tomas el límite."
      ],
      "concepts": [
        {
          "title": "1. Truco del Trinomio Cuadrado Perfecto en Longitud de Arco",
          "body": "Muchas curvas clásicas (como $y = \\frac{x^3}{6} + \\frac{1}{2x}$ o la catenaria $y = \\cosh x$) cumplen que $1 + (y')^2$ se convierte en un cuadrado perfecto $(A + B)^2$ gracias al cambio de signo $-2AB + 4AB = +2AB$, eliminando la raíz cuadrada exactamente.",
          "simple": "Cuando $(y')^2$ viene de $(A - B)^2$, al sumarle $1$ (que resulta ser $4AB$) el signo del medio cambia a más y se vuelve $(A + B)^2$, matando la raíz de inmediato."
        },
        {
          "title": "2. ¿Por qué la Superficie Usa $ds$ y no $dx$?",
          "body": "Mientras el volumen de discos usa $dV = \\pi y^2\\,dx$, el área superficial **exige** la longitud inclinada $ds = \\sqrt{1 + (y')^2}\\,dx$: un cono de altura $h$ y generatriz $g = \\sqrt{r^2 + h^2}$ tiene superficie lateral $\\pi r g$, no $\\pi r h$.",
          "simple": "Si pintas un embudo inclinado, necesitas más pintura que si fuera un cilindro recto de igual altura; ese extra lo mide exactamente $\\sqrt{1 + (y')^2}$."
        },
        {
          "title": "3. Determinar Límites de Integración en Áreas Polares",
          "body": "En curvas polares (como rosas $r = a\\cos(n\\theta)$ o cardioides), los límites de un pétalo o lazo se hallan resolviendo $r(\\theta) = 0$ (tangentes en el polo) y aprovechando la simetría para evitar recorrer la misma región dos veces.",
          "simple": "Antes de integrar en polares, encuentra dónde $r = 0$ para saber en qué ángulo empieza y termina cada pétalo y aprovecha la simetría."
        },
        {
          "title": "4. Comparación de las Dos $p$-Integrales Fundamentales",
          "body": "- En el infinito: $\\int_1^{\\infty} \\frac{dx}{x^p} = \\frac{1}{p - 1}$ si $p > 1$, y diverge si $p \\le 1$.\n- Cerca del origen: $\\int_0^1 \\frac{dx}{x^p} = \\frac{1}{1 - p}$ si $p < 1$, y diverge si $p \\ge 1$.\nObserva la frontera $p = 1$ ($1/x$): diverge en **ambos** extremos.",
          "simple": "En $[1, \\infty)$ necesitas caer más rápido que $1/x$ ($p > 1$); en $(0, 1]$ necesitas explotar más despacio que $1/x$ ($p < 1$). El caso $1/x$ falla en los dos lados.",
          "graphLabel": "Ver integral impropia 1/x² en graficador",
          "graphPayload": {
            "kind": "integral",
            "expr": "1/(x^2)",
            "a": 1,
            "b": 6
          }
        }
      ],
      "theorems": [
        {
          "badge": "Paradoja Geométrica",
          "title": "Trompeta de Gabriel (Torricelli): Volumen Finito, Superficie Infinita",
          "hypothesis": "Gira la curva $y = \\frac{1}{x}$ para $x \\in [1, +\\infty)$ alrededor del eje $X$.",
          "statement": "El sólido resultante tiene **volumen finito** $V = \\pi$, pero **área superficial infinita** $S = +\\infty$.",
          "proofSteps": [
            "Volumen por discos impropio: $V = \\pi \\int_1^{\\infty} \\frac{1}{x^2}\\,dx = \\pi \\lim_{t \\to \\infty} \\left[-\\frac{1}{x}\\right]_1^t = \\pi(1 - 0) = \\pi$.",
            "Superficie de revolución: $S = 2\\pi \\int_1^{\\infty} \\frac{1}{x}\\sqrt{1 + \\frac{1}{x^4}}\\,dx$.",
            "Como $\\sqrt{1 + x^{-4}} > 1$ para todo $x \\ge 1$, por el criterio de comparación: $S > 2\\pi \\int_1^{\\infty} \\frac{1}{x}\\,dx = 2\\pi \\lim_{t \\to \\infty} \\ln(t) = +\\infty$.",
            "Así, un volumen finito de pintura ($\\pi$) llenaría la trompeta por dentro, pero nunca bastaría para pintar con espesor constante su superficie exterior. $\\blacksquare$"
          ],
          "simple": "La función $1/x^2$ cae bastante rápido para encerrar volumen finito ($\\pi$), pero $1/x$ cae demasiado lento para encerrar superficie finita ($\\infty$)."
        },
        {
          "badge": "Análisis de Convergencia",
          "title": "Criterio de Comparación Directa para Integrales Impropias",
          "hypothesis": "Sean $f, g$ continuas en $[a, +\\infty)$ tales que $0 \\le f(x) \\le g(x)$ para todo $x \\ge a$.",
          "statement": "1) Si $\\int_a^{\\infty} g(x)\\,dx$ converge, entonces $\\int_a^{\\infty} f(x)\\,dx$ también converge. 2) Si $\\int_a^{\\infty} f(x)\\,dx$ diverge, entonces $\\int_a^{\\infty} g(x)\\,dx$ también diverge.",
          "proofSteps": [
            "Definimos las funciones crecientes $F(t) = \\int_a^t f(x)\\,dx$ y $G(t) = \\int_a^t g(x)\\,dx$ para $t \\ge a$.",
            "Por monotonicidad de la integral, $0 \\le F(t) \\le G(t)$ para todo $t \\ge a$.",
            "Si $G(t)$ tiende a un límite finito $M$, entonces $F(t)$ es creciente y acotada por $M$, luego tiene límite finito (converge).",
            "Contrarrecíprocamente, si $F(t) \\to +\\infty$, entonces $G(t) \\ge F(t) \\to +\\infty$ (diverge). $\\blacksquare$"
          ],
          "simple": "Si una curva positiva queda debajo de otra con área finita, su área también es finita; si queda por encima de una con área infinita, también es infinita."
        }
      ],
      "formulas": [
        {
          "label": "Longitud de Arco (Cartesiana, Paramétrica y Polar)",
          "expr": "L = \\int_a^b \\sqrt{1 + (y')^2}\\,dx = \\int_{t_1}^{t_2} \\sqrt{(x')^2 + (y')^2}\\,dt = \\int_{\\alpha}^{\\beta} \\sqrt{r^2 + (r')^2}\\,d\\theta",
          "note": "Todas provienen del mismo diferencial pitagórico $ds^2 = dx^2 + dy^2 = dr^2 + r^2 d\\theta^2$.",
          "simple": "Tres formas de sumar pequeños pedacitos de arco $ds$ según el sistema de coordenadas de tu curva."
        },
        {
          "label": "Área de Superficie de Revolución (Eje $X$)",
          "expr": "S = 2\\pi \\int_a^b y\\sqrt{1 + (y')^2}\\,dx = 2\\pi \\int_{t_1}^{t_2} y(t)\\sqrt{(x')^2 + (y')^2}\\,dt",
          "note": "Al girar alrededor del eje $Y$, cambia el radio $y$ por $x$.",
          "simple": "Multiplica $2\\pi$ por la distancia al eje de giro y por el diferencial de arco $ds$."
        },
        {
          "label": "Área Encerrada por Curvas Polares",
          "expr": "A = \\frac{1}{2}\\int_{\\alpha}^{\\beta} [r(\\theta)]^2\\,d\\theta \\quad ; \\quad A_{\\text{entre}} = \\frac{1}{2}\\int_{\\alpha}^{\\beta} \\left(r_{\\text{ext}}^2 - r_{\\text{int}}^2\\right)\\,d\\theta",
          "note": "Usa $\\cos^2\\theta = \\frac{1+\\cos 2\\theta}{2}$ y $\\operatorname{sen}^2\\theta = \\frac{1-\\cos 2\\theta}{2}$ para integrar potencias polares.",
          "simple": "Cada sector polar mide $\\frac{1}{2}r^2\\,d\\theta$; integras entre los ángulos que barren la región una sola vez."
        },
        {
          "label": "Regla de la $p$-Integral (Tipo I y Tipo II)",
          "expr": "\\int_1^{\\infty} \\frac{dx}{x^p} \\text{ conv. } \\iff p > 1 \\quad ; \\quad \\int_0^1 \\frac{dx}{x^p} \\text{ conv. } \\iff p < 1",
          "note": "Sirve como vara de comparación para decidir convergencia de casi cualquier integral impropia.",
          "simple": "Memoriza la simetría opuesta: en $[1, \\infty)$ conviene exponente grande ($p > 1$); en $(0, 1]$ conviene exponente chico ($p < 1$)."
        }
      ]
    },
    "methods": [
      {
        "id": "longitud-arco-cartesiana",
        "badge": "Forma 1 · Longitud de Arco Cartesiana",
        "title": "Evaluar $L = \\int_a^b \\sqrt{1 + [f'(x)]^2}\\,dx$ (y simplificar radicales algebraicamente)",
        "when": "Cuando la curva viene explícita como $y = f(x)$ (o $x = g(y)$) en un intervalo cerrado $[a, b]$.",
        "idea": "Calcula $f'(x)$, simplifica $1 + [f'(x)]^2$ buscando un cuadrado perfecto o una sustitución $u$ directa, e integra.",
        "simple": "Deriva la función, elévala al cuadrado, súmale $1$, saca la raíz simplificada e integra de $a$ a $b$.",
        "steps": [
          "Deriva $f'(x)$ y calcula $1 + [f'(x)]^2$.",
          "Simplifica el radicando (busca factores comunes, trinomio cuadrado perfecto o sustitución $u$).",
          "Evalúa $L = \\int_a^b \\sqrt{1 + [f'(x)]^2}\\,dx$ y verifica que $L$ sea mayor que la distancia recta entre extremos."
        ],
        "miniExample": "Para $y = \\cosh(x)$ en $[0, 1]$: $1 + \\operatorname{senh}^2 x = \\cosh^2 x \\implies L = \\int_0^1 \\cosh(x)\\,dx = \\operatorname{senh}(1) = \\frac{e - e^{-1}}{2}$.",
        "moreExamples": [
          {
            "title": "Longitud de arco con trinomio cuadrado perfecto",
            "problem": "Halla la longitud de $y = \\frac{x^3}{6} + \\frac{1}{2x}$ en $[1, 2]$.",
            "steps": [
              "$y' = \\frac{x^2}{2} - \\frac{1}{2x^2} \\implies 1 + (y')^2 = 1 + \\frac{x^4}{4} - \\frac{1}{2} + \\frac{1}{4x^4} = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$.",
              "$L = \\int_1^2 \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)\\,dx = \\left[\\frac{x^3}{6} - \\frac{1}{2x}\\right]_1^2 = \\left(\\frac{8}{6} - \\frac{1}{4}\\right) - \\left(\\frac{1}{6} - \\frac{1}{2}\\right) = \\frac{17}{12}$."
            ],
            "result": "$\\frac{17}{12}$"
          },
          {
            "title": "Longitud de un segmento de recta como prueba base",
            "problem": "Verifica con la integral la longitud de $y = 2x + 1$ en $[0, 3]$.",
            "steps": [
              "$y' = 2 \\implies \\sqrt{1 + (y')^2} = \\sqrt{5}$.",
              "$L = \\int_0^3 \\sqrt{5}\\,dx = 3\\sqrt{5}$ (igual que $\\sqrt{(3-0)^2 + (7-1)^2} = \\sqrt{45} = 3\\sqrt{5}$)."
            ],
            "result": "$3\\sqrt{5}$"
          }
        ],
        "tags": ["integrales", "longitud-arco", "geometria-analitica"]
      },
      {
        "id": "longitud-arco-parametrica-polar",
        "badge": "Forma 2 · Longitud Paramétrica y Polar",
        "title": "Integrar $ds = \\sqrt{(x')^2 + (y')^2}\\,dt$ o $ds = \\sqrt{r^2 + (r')^2}\\,d\\theta$",
        "when": "Para cicloides, astroides, espirales, cardioides, circunferencias y curvas cerradas donde $y$ no es función de $x$.",
        "idea": "Calcula la rapidez $\\sqrt{(x')^2 + (y')^2}$ (o $\\sqrt{r^2 + (r')^2}$ en polares), aplica identidades trigonométricas (como $1 - \\cos t = 2\\operatorname{sen}^2(t/2)$) e integra en un recorrido sin repeticiones.",
        "simple": "En paramétricas integras la rapidez $\\sqrt{(x')^2+(y')^2}$; en polares integras $\\sqrt{r^2 + (r')^2}$.",
        "steps": [
          "Determina el intervalo del parámetro que recorre la curva exactamente una vez.",
          "Calcula y simplifica $(x')^2 + (y')^2$ (o $r^2 + (r')^2$ en polares) cuidando los valores absolutos al sacar raíces.",
          "Evalúa la integral definida resultante."
        ],
        "miniExample": "Un arco de la cicloide $x = a(t - \\operatorname{sen} t)$, $y = a(1 - \\cos t)$ ($t \\in [0, 2\\pi]$): $ds = 2a\\operatorname{sen}(t/2)\\,dt \\implies L = 8a$.",
        "moreExamples": [
          {
            "title": "Perímetro de la circunferencia paramétrica $x = R\\cos t, y = R\\operatorname{sen} t$",
            "problem": "Calcula la longitud completa para $t \\in [0, 2\\pi]$.",
            "steps": [
              "$(x')^2 + (y')^2 = R^2\\operatorname{sen}^2 t + R^2\\cos^2 t = R^2 \\implies ds = R\\,dt$.",
              "$L = \\int_0^{2\\pi} R\\,dt = 2\\pi R$."
            ],
            "result": "$2\\pi R$"
          },
          {
            "title": "Longitud de la espiral logarítmica polar $r = e^{\\theta}$",
            "problem": "Halla la longitud de $r = e^{\\theta}$ desde $\\theta = 0$ hasta $\\theta = \\ln(2)$.",
            "steps": [
              "$r' = e^{\\theta} \\implies \\sqrt{r^2 + (r')^2} = \\sqrt{2e^{2\\theta}} = \\sqrt{2}\\,e^{\\theta}$.",
              "$L = \\sqrt{2}\\int_0^{\\ln 2} e^{\\theta}\\,d\\theta = \\sqrt{2}(2 - 1) = \\sqrt{2}$."
            ],
            "result": "$\\sqrt{2}$"
          }
        ],
        "tags": ["integrales", "longitud-arco", "parametricas", "polares"]
      },
      {
        "id": "area-superficie-revolucion",
        "badge": "Forma 3 · Área de Superficies de Revolución",
        "title": "Integrar $S = 2\\pi \\int (\\text{radio})\\,ds$ para conos, esferas y paraboloides",
        "when": "Para calcular el área lateral de un sólido generado al girar una curva suave alrededor del eje $X$ o del eje $Y$.",
        "idea": "Elige la representación de $ds$ que cancele el denominador de la raíz al multiplicar por el radio ($y$ si gira en torno al eje $X$; $x$ si gira en torno al eje $Y$).",
        "simple": "Combina el radio al eje de giro ($y$ o $x$) con $ds = \\sqrt{1 + (y')^2}\\,dx$; muchas veces el radio cancela justo la raíz difícil.",
        "steps": [
          "Identifica el eje de rotación y el radio positivo ($y$ para eje $X$, $x$ para eje $Y$).",
          "Calcula $ds = \\sqrt{1 + (y')^2}\\,dx$ (o $\\sqrt{1 + (x')^2}\\,dy$ o paramétrico) y multiplica por el radio para simplificar antes de integrar.",
          "Evalúa $S = 2\\pi \\int (\\text{radio})\\,ds$."
        ],
        "miniExample": "Esfera de radio $R$ girando $y = \\sqrt{R^2 - x^2}$ en $[-R, R]$: $y\\sqrt{1 + (y')^2} = \\sqrt{R^2 - x^2}\\cdot\\frac{R}{\\sqrt{R^2 - x^2}} = R \\implies S = 2\\pi \\int_{-R}^R R\\,dx = 4\\pi R^2$.",
        "moreExamples": [
          {
            "title": "Área lateral de un cono recto",
            "problem": "Gira el segmento $y = 2x$ en $[0, 3]$ alrededor del eje $X$ y calcula su superficie lateral.",
            "steps": [
              "$y' = 2 \\implies ds = \\sqrt{1 + 4}\\,dx = \\sqrt{5}\\,dx$.",
              "$S = 2\\pi \\int_0^3 (2x)\\sqrt{5}\\,dx = 4\\pi\\sqrt{5}\\left[\\frac{x^2}{2}\\right]_0^3 = 18\\pi\\sqrt{5}$ (coincide con $\\pi r g = \\pi(6)(3\\sqrt{5})$)."
            ],
            "result": "$18\\pi\\sqrt{5}$"
          },
          {
            "title": "Giro alrededor del eje $Y$ de $y = x^2$ en $[0, 1]$",
            "problem": "Calcula el área de la superficie al girar $y = x^2$ ($x \\in [0, 1]$) alrededor del eje $Y$.",
            "steps": [
              "El radio al eje $Y$ es $x$ y $ds = \\sqrt{1 + 4x^2}\\,dx$: $S = 2\\pi \\int_0^1 x\\sqrt{1 + 4x^2}\\,dx$.",
              "Con $u = 1 + 4x^2, du = 8x\\,dx$: $S = \\frac{\\pi}{4}\\int_1^5 u^{1/2}\\,du = \\frac{\\pi}{6}(5\\sqrt{5} - 1)$."
            ],
            "result": "$\\frac{\\pi}{6}(5\\sqrt{5} - 1)$"
          }
        ],
        "tags": ["integrales", "superficies", "revolucion"]
      },
      {
        "id": "area-en-polares",
        "badge": "Forma 4 · Áreas de Curvas Polares",
        "title": "Integrar sectores polares $A = \\frac{1}{2}\\int_\\alpha^\\beta r^2\\,d\\theta$ y regiones entre dos curvas polares",
        "when": "Para cardioides, rosas de $n$ pétalos, lemniscatas, circunferencias desplazadas y regiones polares compartidas.",
        "idea": "Localiza los ángulos donde $r(\\theta) = 0$ o donde se cruzan las curvas polares, usa simetría para simplificar el intervalo e integra $\\frac{1}{2}r^2$ con identidades de ángulo doble.",
        "simple": "Busca los ángulos que encierran un pétalo o media figura, eleva $r(\\theta)$ al cuadrado, pon $\\frac{1}{2}$ adelante e integra con ángulo doble.",
        "steps": [
          "Esboza la curva polar y determina los ángulos $\\alpha, \\beta$ que barren la región exactamente una vez.",
          "Plantea $A = \\frac{1}{2}\\int_\\alpha^\\beta r(\\theta)^2\\,d\\theta$ (o $\\frac{1}{2}\\int_\\alpha^\\beta (r_{\\text{ext}}^2 - r_{\\text{int}}^2)\\,d\\theta$ entre dos curvas).",
          "Aplica $\\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2}$ o $\\operatorname{sen}^2\\theta = \\frac{1 - \\cos 2\\theta}{2}$ y evalúa."
        ],
        "miniExample": "Un pétalo de la rosa $r = \\cos(2\\theta)$ ($\\theta \\in [-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$): $A = \\frac{1}{2}\\int_{-\\pi/4}^{\\pi/4} \\cos^2(2\\theta)\\,d\\theta = \\frac{\\pi}{8}$ (los $4$ pétalos suman $\\frac{\\pi}{2}$).",
        "moreExamples": [
          {
            "title": "Área de la lemniscata $r^2 = 4\\cos(2\\theta)$",
            "problem": "Halla el área total encerrada por los dos lazos de $r^2 = 4\\cos(2\\theta)$.",
            "steps": [
              "El lazo derecho se barre en $[-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$; por simetría de $4$ semilazos, $A = 4 \\cdot \\frac{1}{2}\\int_0^{\\pi/4} 4\\cos(2\\theta)\\,d\\theta$.",
              "$A = 8\\left[\\frac{1}{2}\\operatorname{sen}(2\\theta)\\right]_0^{\\pi/4} = 4(1 - 0) = 4$."
            ],
            "result": "$4$"
          },
          {
            "title": "Área fuera del círculo $r = 1$ y dentro de $r = 2\\cos\\theta$",
            "problem": "Plantea y evalúa el área exterior a $r = 1$ e interior a $r = 2\\cos\\theta$.",
            "steps": [
              "Intersecciones: $2\\cos\\theta = 1 \\implies \\theta = \\pm\\frac{\\pi}{3}$. Por simetría: $A = 2\\cdot\\frac{1}{2}\\int_0^{\\pi/3} (4\\cos^2\\theta - 1)\\,d\\theta$.",
              "$A = \\int_0^{\\pi/3} (1 + 2\\cos 2\\theta)\\,d\\theta = \\left[\\theta + \\operatorname{sen} 2\\theta\\right]_0^{\\pi/3} = \\frac{\\pi}{3} + \\frac{\\sqrt{3}}{2}$."
            ],
            "result": "$\\frac{\\pi}{3} + \\frac{\\sqrt{3}}{2}$"
          }
        ],
        "tags": ["integrales", "polares", "areas"]
      },
      {
        "id": "integrales-impropias-limites",
        "badge": "Forma 5 · Integrales Impropias Tipo I y Tipo II",
        "title": "Reemplazar $\\infty$ o la asíntota por un límite formal y aplicar $p$-integrales",
        "when": "Cuando al menos un límite de integración es $\\pm\\infty$ o el integrando tiene una discontinuidad infinita en el intervalo $[a, b]$.",
        "idea": "Sustituye el extremo impropio por una variable $t$, evalúa la integral definida ordinaria en función de $t$ y calcula el límite final (usando L'Hôpital si es necesario).",
        "simple": "Cambia el $\\infty$ o el punto donde el denominador se hace cero por una letra $t$, integra normal y al final toma el límite.",
        "steps": [
          "Detecta si hay extremos infinitos (Tipo I) o discontinuidades verticales en los extremos o dentro del intervalo (Tipo II).",
          "Si hay una discontinuidad interior $c \\in (a, b)$, separa obligatoriamente en $\\int_a^c + \\int_c^b$.",
          "Reemplaza cada punto impropio por un límite, integra y evalúa el límite para concluir si converge o diverge."
        ],
        "miniExample": "$\\int_0^{\\infty} e^{-2x}\\,dx = \\lim_{t \\to \\infty} \\left[-\\frac{1}{2}e^{-2x}\\right]_0^t = \\lim_{t \\to \\infty}\\left(\\frac{1}{2} - \\frac{1}{2}e^{-2t}\\right) = \\frac{1}{2}$.",
        "moreExamples": [
          {
            "title": "Integral impropia en todo $\\mathbb{R}$ ($-\\infty$ a $+\\infty$)",
            "problem": "Evalúa $\\int_{-\\infty}^{\\infty} \\frac{dx}{1 + x^2}$.",
            "steps": [
              "Partimos en $0$: $\\lim_{s \\to -\\infty}[\\arctan x]_s^0 + \\lim_{t \\to \\infty}[\\arctan x]_0^t$.",
              "Resulta $(0 - (-\\frac{\\pi}{2})) + (\\frac{\\pi}{2} - 0) = \\pi$ (converge)."
            ],
            "result": "$\\pi$"
          },
          {
            "title": "Integral impropia Tipo II con singularidad interior",
            "problem": "Analiza $\\int_{-1}^{1} \\frac{dx}{x^2}$.",
            "steps": [
              "Hay asíntota vertical en $x = 0 \\in (-1, 1)$ (¡evaluar $[-1/x]_{-1}^1 = -2$ sería un error gravísimo!).",
              "Al separar $\\int_0^1 \\frac{dx}{x^2} = \\lim_{t \\to 0^+}(\\frac{1}{t} - 1) = +\\infty$, la integral **diverge**."
            ],
            "result": "Diverge ($+\\infty$)"
          }
        ],
        "tags": ["integrales", "impropias", "limites"]
      },
      {
        "id": "comparacion-impropias-gabriel",
        "badge": "Forma 6 · Criterio de Comparación para Convergencia",
        "title": "Decidir convergencia sin hallar antiderivada elemental comparando con $1/x^p$ o $e^{-kx}$",
        "when": "En integrales cuya antiderivada no es elemental (como $\\int_1^{\\infty} e^{-x^2}\\,dx$ o $\\int_1^{\\infty} \\frac{\\operatorname{sen}^2 x}{x^2}\\,dx$).",
        "idea": "Acota el integrando por arriba con una integral convergente conocida para probar convergencia, o por abajo con una divergente para probar divergencia.",
        "simple": "No necesitas integrar $e^{-x^2}$ para saber que converge: para $x \\ge 1$ es más chica que $e^{-x}$, que tiene área finita.",
        "steps": [
          "Verifica que el integrando $f(x) \\ge 0$ en el intervalo de interés.",
          "Construye una función sencilla $g(x)$ (como $C/x^p$ o $Ce^{-x}$) cuya convergencia ya conozcas.",
          "Demuestra $f(x) \\le g(x)$ (para convergencia) o $f(x) \\ge g(x)$ (para divergencia) y concluye."
        ],
        "miniExample": "Para $x \\ge 1$, $e^{-x^2} \\le e^{-x}$; como $\\int_1^{\\infty} e^{-x}\\,dx = e^{-1}$ converge, $\\int_1^{\\infty} e^{-x^2}\\,dx$ también converge.",
        "moreExamples": [
          {
            "title": "Convergencia por acotamiento trigonométrico",
            "problem": "Demuestra que $\\int_1^{\\infty} \\frac{2 + \\cos x}{x^2}\\,dx$ converge.",
            "steps": [
              "Como $-1 \\le \\cos x \\le 1$, tenemos $0 < \\frac{2 + \\cos x}{x^2} \\le \\frac{3}{x^2}$ para $x \\ge 1$.",
              "Como $\\int_1^{\\infty} \\frac{3}{x^2}\\,dx = 3$ converge ($p = 2 > 1$), la integral original converge."
            ],
            "result": "Converge"
          },
          {
            "title": "Divergencia por comparación inferior",
            "problem": "Determina si $\\int_2^{\\infty} \\frac{dx}{\\sqrt{x^2 - 1}}$ converge o diverge.",
            "steps": [
              "Para $x \\ge 2$: $\\sqrt{x^2 - 1} < x \\implies \\frac{1}{\\sqrt{x^2 - 1}} > \\frac{1}{x} > 0$.",
              "Como $\\int_2^{\\infty} \\frac{dx}{x}$ diverge ($p = 1$), la integral original diverge."
            ],
            "result": "Diverge"
          }
        ],
        "tags": ["integrales", "impropias", "comparacion"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: Longitud de arco de la parábola semicúbica y = (2/3)x^(3/2)",
        "methodId": "longitud-arco-cartesiana",
        "problem": "Calcula la longitud exacta del arco de la parábola semicúbica $y = \\frac{2}{3}x^{3/2}$ desde $x = 0$ hasta $x = 3$.",
        "steps": [
          {
            "title": "Paso 1: Calcular la derivada y' y simplificar 1 + (y')²",
            "math": "y' = \\frac{2}{3} \\cdot \\frac{3}{2}x^{1/2} = \\sqrt{x} \\implies 1 + (y')^2 = 1 + x",
            "reason": "El exponente $\\frac{3}{2}$ hace que $(y')^2$ sea lineal en $x$, dejando una raíz directa $\\sqrt{1 + x}$."
          },
          {
            "title": "Paso 2: Plantear la integral de longitud de arco",
            "math": "L = \\int_0^3 \\sqrt{1 + x}\\,dx",
            "reason": "Usamos el cambio sencillo $u = 1 + x, du = dx$ (o integramos directamente como potencia $(1+x)^{1/2}$)."
          },
          {
            "title": "Paso 3: Evaluar entre 0 y 3",
            "math": "L = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}\\left(4^{3/2} - 1^{3/2}\\right) = \\frac{2}{3}(8 - 1) = \\frac{14}{3}",
            "reason": "Comprobación geométrica: la cuerda recta de $(0, 0)$ a $(3, 2\\sqrt{3})$ mide $\\sqrt{9 + 12} = \\sqrt{21} \\approx 4.583 < \\frac{14}{3} \\approx 4.667$."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "(2/3)*(x^1.5)",
          "a": 0,
          "b": 3
        },
        "simple": "Como $y' = \\sqrt{x}$, el radicando $1 + (y')^2$ simplifica a $1 + x$; integrando $\\sqrt{1+x}$ de $0$ a $3$ sale exactamente $\\frac{14}{3}$.",
        "alternativeMethods": [
          {
            "methodId": "longitud-arco-parametrica-polar",
            "badge": "Método 2 · Forma paramétrica $x = t^2, y = \\frac{2}{3}t^3$",
            "title": "Integrar $\\sqrt{(x')^2 + (y')^2}\\,dt$ para $t \\in [0, \\sqrt{3}]$",
            "when": "Conecta la longitud cartesiana con su parametrización natural sin raíces fraccionarias.",
            "simple": "Con $x = t^2, y = \\frac{2}{3}t^3$, la rapidez es $2t\\sqrt{1 + t^2}$, cuya integral con $u = 1 + t^2$ da igualmente $\\frac{14}{3}$.",
            "steps": [
              "$x'(t) = 2t$, $y'(t) = 2t^2 \\implies ds = \\sqrt{4t^2 + 4t^4}\\,dt = 2t\\sqrt{1 + t^2}\\,dt$.",
              "$L = \\int_0^{\\sqrt{3}} 2t\\sqrt{1 + t^2}\\,dt = \\left[\\frac{2}{3}(1+t^2)^{3/2}\\right]_0^{\\sqrt{3}} = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$."
            ],
            "result": "$\\frac{14}{3}$"
          },
          {
            "methodId": "longitud-arco-cartesiana",
            "badge": "Método 3 · Verificación con cota inferior (cuerda) y superior (caja)",
            "title": "Encerrar $L$ entre la distancia recta y la suma de catetos",
            "when": "Siempre útil en exámenes para detectar errores de factor o aritmética.",
            "simple": "Toda curva mide más que la línea recta entre sus extremos ($\\sqrt{21} \\approx 4.58$) y menos que $\\Delta x + \\Delta y \\approx 6.46$.",
            "steps": [
              "Extremos: $(0, 0)$ y $(3, 2\\sqrt{3} \\approx 3.464)$.",
              "$\\sqrt{3^2 + (2\\sqrt{3})^2} = \\sqrt{21} \\approx 4.583 < \\frac{14}{3} \\approx 4.667 < 3 + 3.464 = 6.464$."
            ],
            "result": "$\\frac{14}{3} \\approx 4.667$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Área de superficie de revolución de un espejo parabólico (y² = 4x)",
        "methodId": "area-superficie-revolucion",
        "problem": "El arco de la parábola $y = 2\\sqrt{x}$ ($y^2 = 4x$, foco en $(1, 0)$) desde $x = 0$ hasta $x = 3$ gira alrededor del eje $X$ formando un reflector parabólico. Calcula su área superficial lateral.",
        "steps": [
          {
            "title": "Paso 1: Calcular y' y simplificar el producto y · √(1 + (y')²)",
            "math": "y = 2\\sqrt{x} \\implies y' = \\frac{1}{\\sqrt{x}} \\implies 1 + (y')^2 = 1 + \\frac{1}{x} = \\frac{x + 1}{x}",
            "reason": "Al multiplicar por el radio $y = 2\\sqrt{x}$ se cancela exactamente el $\\sqrt{x}$ del denominador: $y\\,ds = 2\\sqrt{x}\\cdot\\frac{\\sqrt{x+1}}{\\sqrt{x}}\\,dx = 2\\sqrt{x + 1}\\,dx$."
          },
          {
            "title": "Paso 2: Plantear la integral de superficie de revolución",
            "math": "S = 2\\pi \\int_0^3 2\\sqrt{x + 1}\\,dx = 4\\pi \\int_0^3 (x + 1)^{1/2}\\,dx",
            "reason": "La cancelación de $\\sqrt{x}$ evita la singularidad de $y'$ en $x = 0$ y produce una integral elemental."
          },
          {
            "title": "Paso 3: Evaluar la antiderivada entre 0 y 3",
            "math": "S = 4\\pi \\left[\\frac{2}{3}(x + 1)^{3/2}\\right]_0^3 = \\frac{8\\pi}{3}(4^{3/2} - 1^{3/2}) = \\frac{8\\pi}{3}(8 - 1) = \\frac{56\\pi}{3}",
            "reason": "El área lateral del espejo parabólico es exactamente $\\frac{56\\pi}{3} \\approx 58.64$ unidades cuadradas."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "2*sqrt(x)",
          "a": 0,
          "b": 3
        },
        "simple": "En $y = 2\\sqrt{x}$ el producto $y\\sqrt{1 + (y')^2}$ cancela $\\sqrt{x}$ dejando $2\\sqrt{x+1}$; al integrar $4\\pi\\int_0^3 \\sqrt{x+1}\\,dx$ sale $\\frac{56\\pi}{3}$.",
        "alternativeMethods": [
          {
            "methodId": "area-superficie-revolucion",
            "badge": "Método 2 · Integrar respecto a $y$ ($x = \\frac{y^2}{4}$)",
            "title": "Usar $ds = \\sqrt{1 + (dx/dy)^2}\\,dy$ para evitar la derivada infinita en $x = 0$",
            "when": "Más riguroso en $x = 0$ donde $y'(0) \\to \\infty$, pues $x'(y) = \\frac{y}{2}$ es suave en todo $[0, 2\\sqrt{3}]$.",
            "simple": "Cambiar a variable $y$ hace la integral suave en todo el intervalo: $S = 2\\pi \\int_0^{2\\sqrt{3}} y\\sqrt{1 + y^2/4}\\,dy = \\frac{56\\pi}{3}$.",
            "steps": [
              "De $x = \\frac{y^2}{4}$ tenemos $x'(y) = \\frac{y}{2}$, así $S = 2\\pi \\int_0^{2\\sqrt{3}} y\\sqrt{1 + \\frac{y^2}{4}}\\,dy$.",
              "Con $u = 1 + \\frac{y^2}{4}$, $du = \\frac{y}{2}\\,dy$ ($u$ va de $1$ a $4$): $S = 4\\pi \\int_1^4 u^{1/2}\\,du = \\frac{8\\pi}{3}(8 - 1) = \\frac{56\\pi}{3}$."
            ],
            "result": "$\\frac{56\\pi}{3}$"
          },
          {
            "methodId": "area-superficie-revolucion",
            "badge": "Método 3 · Comparación con el cono inscrito de igual base y altura",
            "title": "Verificar que $S_{\\text{paraboloide}} > S_{\\text{cono}}$",
            "when": "Control geométrico inmediato: el paraboloide sobresale por fuera del cono con vértice en $(0,0)$ y borde en $(3, 2\\sqrt{3})$.",
            "simple": "El cono recto inscrito tiene área lateral $\\pi r g = \\pi(2\\sqrt{3})\\sqrt{21} = 6\\pi\\sqrt{7} \\approx 49.87$, y el paraboloide abombado da $\\frac{56\\pi}{3} \\approx 58.64 > 49.87$.",
            "steps": [
              "Radio final $r = 2\\sqrt{3}$ y altura $h = 3 \\implies$ generatriz del cono $g = \\sqrt{9 + 12} = \\sqrt{21}$.",
              "Área del cono inscrito: $\\pi(2\\sqrt{3})(\\sqrt{21}) = 6\\pi\\sqrt{7} \\approx 49.87 < \\frac{56\\pi}{3} \\approx 58.64$."
            ],
            "result": "$\\frac{56\\pi}{3}$"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Área polar y perímetro de la cardioide r = 2(1 + cos θ)",
        "methodId": "area-en-polares",
        "problem": "Calcula el área total encerrada por la cardioide polar $r(\\theta) = 2(1 + \\cos\\theta)$ para $\\theta \\in [0, 2\\pi]$ y verifica su longitud de arco total.",
        "steps": [
          {
            "title": "Paso 1: Plantear la integral de área polar y expandir r²",
            "math": "A = \\frac{1}{2}\\int_0^{2\\pi} [2(1 + \\cos\\theta)]^2\\,d\\theta = 2\\int_0^{2\\pi} (1 + 2\\cos\\theta + \\cos^2\\theta)\\,d\\theta",
            "reason": "La cardioide se recorre completa y sin solapamientos exactamente una vez cuando $\\theta$ varía de $0$ a $2\\pi$."
          },
          {
            "title": "Paso 2: Reducir cos²θ con la identidad de ángulo doble",
            "math": "1 + 2\\cos\\theta + \\frac{1 + \\cos(2\\theta)}{2} = \\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos(2\\theta)",
            "reason": "Transformamos $\\cos^2\\theta$ en una suma de términos inmediatos de integrar."
          },
          {
            "title": "Paso 3: Evaluar la integral definida en [0, 2π]",
            "math": "A = 2\\left[\\frac{3}{2}\\theta + 2\\operatorname{sen}\\theta + \\frac{1}{4}\\operatorname{sen}(2\\theta)\\right]_0^{2\\pi} = 2\\left(3\\pi + 0 + 0\\right) = 6\\pi",
            "reason": "Observa que para cualquier cardioide $r = a(1 + \\cos\\theta)$ el área es $\\frac{3}{2}\\pi a^2$; con $a = 2$ da $\\frac{3}{2}\\pi(4) = 6\\pi$."
          }
        ],
        "simple": "Elevamos $2(1+\\cos\\theta)$ al cuadrado, cambiamos $\\cos^2\\theta$ por $\\frac{1+\\cos 2\\theta}{2}$ e integramos en $[0, 2\\pi]$: los senos se anulan y queda $2(\\frac{3}{2}\\cdot 2\\pi) = 6\\pi$.",
        "alternativeMethods": [
          {
            "methodId": "area-en-polares",
            "badge": "Método 2 · Simetría respecto al eje polar ($[0, \\pi]$)",
            "title": "Integrar solo la mitad superior y multiplicar por $2$",
            "when": "Reduce errores de signo y es clave cuando las curvas tienen lazos internos.",
            "simple": "Como la cardioide es simétrica arriba y abajo, integramos de $0$ a $\\pi$ y duplicamos el resultado.",
            "steps": [
              "$A = 2 \\cdot \\frac{1}{2}\\int_0^{\\pi} 4(1 + \\cos\\theta)^2\\,d\\theta = 4\\int_0^{\\pi}\\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right)\\,d\\theta$.",
              "$A = 4\\left[\\frac{3}{2}\\theta + 2\\operatorname{sen}\\theta + \\frac{1}{4}\\operatorname{sen} 2\\theta\\right]_0^{\\pi} = 4\\left(\\frac{3\\pi}{2}\\right) = 6\\pi$."
            ],
            "result": "$6\\pi$"
          },
          {
            "methodId": "longitud-arco-parametrica-polar",
            "badge": "Método 3 · Perímetro polar exacto de la misma cardioide",
            "title": "Calcular $L = \\int_0^{2\\pi} \\sqrt{r^2 + (r')^2}\\,d\\theta = 16$",
            "when": "Complementa el área polar con la longitud total de la cardioide ($8a$).",
            "simple": "En polares $r^2 + (r')^2$ simplifica a $8(1+\\cos\\theta) = 16\\cos^2(\\theta/2)$, dando un perímetro sorprendentemente racional: $16$ (sin $\\pi$!).",
            "steps": [
              "$r^2 + (r')^2 = 4(1 + 2\\cos\\theta + \\cos^2\\theta) + 4\\operatorname{sen}^2\\theta = 8(1 + \\cos\\theta) = 16\\cos^2(\\theta/2)$.",
              "Por simetría en $[0, \\pi]$ donde $\\cos(\\theta/2) \\ge 0$: $L = 2\\int_0^{\\pi} 4\\cos(\\theta/2)\\,d\\theta = 8[2\\operatorname{sen}(\\theta/2)]_0^{\\pi} = 16$."
            ],
            "result": "Área $6\\pi$; Perímetro $L = 16$"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Integrales impropias Tipo I y Tipo II — Convergencia de 1/x² y 1/√x",
        "methodId": "integrales-impropias-limites",
        "problem": "Evalúa las integrales impropias (a) Tipo I: $\\int_1^{\\infty} \\frac{1}{x^2}\\,dx$ y (b) Tipo II: $\\int_0^1 \\frac{1}{\\sqrt{x}}\\,dx$, y explica cómo se conectan con la Trompeta de Gabriel.",
        "steps": [
          {
            "title": "Paso 1: Evaluar la integral Tipo I en [1, ∞) mediante un límite",
            "math": "\\begin{aligned} \\int_1^{\\infty} \\frac{1}{x^2}\\,dx &= \\lim_{t \\to \\infty} \\int_1^t x^{-2}\\,dx \\\\ &= \\lim_{t \\to \\infty} \\left[-\\frac{1}{x}\\right]_1^t = \\lim_{t \\to \\infty} \\left(1 - \\frac{1}{t}\\right) = 1 \\end{aligned}",
            "reason": "El límite existe y es finito ($1$), por lo que la región infinitamente larga bajo $1/x^2$ tiene área exacta $1$."
          },
          {
            "title": "Paso 2: Evaluar la integral Tipo II en (0, 1] con asíntota en x = 0",
            "math": "\\int_0^1 \\frac{1}{\\sqrt{x}}\\,dx = \\lim_{s \\to 0^+} \\int_s^1 x^{-1/2}\\,dx = \\lim_{s \\to 0^+} \\left[2\\sqrt{x}\\right]_s^1 = \\lim_{s \\to 0^+} (2 - 2\\sqrt{s}) = 2",
            "reason": "Aunque $\\frac{1}{\\sqrt{x}} \\to +\\infty$ al acercarse a $0^+$, el área bajo la asíntota converge a $2$ ($p = \\frac{1}{2} < 1$)."
          },
          {
            "title": "Paso 3: Conectar con la Trompeta de Gabriel (y = 1/x en [1, ∞))",
            "math": "\\begin{aligned} V &= \\pi \\int_1^{\\infty} \\frac{1}{x^2}\\,dx = \\pi \\\\ S &= 2\\pi \\int_1^{\\infty} \\frac{1}{x}\\sqrt{1 + \\frac{1}{x^4}}\\,dx > 2\\pi \\int_1^{\\infty} \\frac{1}{x}\\,dx = +\\infty \\end{aligned}",
            "reason": "El volumen usa $p = 2 > 1$ (converge a $\\pi$), mientras la superficie queda acotada por debajo por $p = 1$ (diverge a $+\\infty$)."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "1/(x^2)",
          "a": 1,
          "b": 6
        },
        "simple": "Reemplazando el infinito o el cero por una variable y tomando el límite, hallamos que $\\int_1^{\\infty} x^{-2}\\,dx = 1$ y $\\int_0^1 x^{-1/2}\\,dx = 2$: ambas regiones infinitas tienen área finita.",
        "alternativeMethods": [
          {
            "methodId": "integrales-impropias-limites",
            "badge": "Método 2 · Regla directa de las $p$-integrales",
            "title": "Aplicar $\\frac{1}{p - 1}$ en $[1, \\infty)$ y $\\frac{1}{1 - p}$ en $(0, 1]$",
            "when": "Verifica ambos resultados al instante.",
            "simple": "Con $p = 2 > 1$ en $[1, \\infty)$ da $\\frac{1}{2-1} = 1$; con $p = \\frac{1}{2} < 1$ en $(0, 1]$ da $\\frac{1}{1 - 1/2} = 2$.",
            "steps": [
              "Para $\\int_1^{\\infty} x^{-2}\\,dx$: $p = 2 > 1 \\implies \\frac{1}{p - 1} = 1$.",
              "Para $\\int_0^1 x^{-1/2}\\,dx$: $p = \\frac{1}{2} < 1 \\implies \\frac{1}{1 - p} = \\frac{1}{1/2} = 2$."
            ],
            "result": "(a) $1$; (b) $2$"
          },
          {
            "methodId": "comparacion-impropias-gabriel",
            "badge": "Método 3 · Transformación $u = 1/x$ entre Tipo I y Tipo II",
            "title": "Cambiar $x = \\frac{1}{u}$ para convertir $\\int_1^{\\infty} \\frac{dx}{x^2}$ en una integral propia",
            "when": "Muestra la dualidad exacta entre integrales en $[1, \\infty)$ e integrales en $(0, 1]$.",
            "simple": "El cambio $u = 1/x$ transforma la cola infinita $[1, \\infty)$ en el intervalo finito $[0, 1]$, dejando $\\int_0^1 1\\,du = 1$.",
            "steps": [
              "Sea $u = 1/x \\implies dx = -u^{-2}\\,du$; cuando $x = 1, u = 1$ y cuando $x \\to \\infty, u \\to 0^+$.",
              "$\\int_1^{\\infty} x^{-2}\\,dx = \\int_1^0 u^2(-u^{-2}\\,du) = \\int_0^1 1\\,du = 1$."
            ],
            "result": "(a) $1$; (b) $2$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Olvidar el factor $\\frac{1}{2}$ o no elevar $r(\\theta)$ al cuadrado en áreas polares, escribiendo $A = \\int_\\alpha^\\beta r(\\theta)\\,d\\theta$.",
        "correct": "La fórmula de área en polares es siempre $A = \\frac{1}{2}\\int_\\alpha^\\beta [r(\\theta)]^2\\,d\\theta$.",
        "why": "Cada elemento polar es un sector circular triangular de área $\\frac{1}{2}r(r\\,d\\theta) = \\frac{1}{2}r^2\\,d\\theta$, nunca un rectángulo de base $d\\theta$ y altura $r$.",
        "simple": "En polares recuerda el área del sector circular: siempre lleva $\\frac{1}{2}$ adelante y $r$ al cuadrado.",
        "methodId": "area-en-polares"
      },
      {
        "wrong": "Aplicar la Regla de Barrow ciegamente a una integral con asíntota vertical interior, como $\\int_{-1}^{1} \\frac{dx}{x^2} \\stackrel{?}{=} \\left[-\\frac{1}{x}\\right]_{-1}^{1} = -2$.",
        "correct": "Detectar la discontinuidad en $x = 0$, partir en $\\int_{-1}^0 + \\int_0^1$ y comprobar que ambos límites divergen a $+\\infty$.",
        "why": "El Teorema Fundamental del Cálculo exige continuidad en todo $[a, b]$; además una función estrictamente positiva $\\frac{1}{x^2} > 0$ jamás puede tener integral negativa.",
        "simple": "Siempre revisa si el denominador se anula dentro de $[a, b]$ antes de aplicar $F(b) - F(a)$; si el integrando es positivo, ¡nunca puede dar negativo!",
        "methodId": "integrales-impropias-limites"
      },
      {
        "wrong": "Calcular el área de superficie de revolución como $2\\pi \\int_a^b y\\,dx$ olvidando el factor de longitud de arco $\\sqrt{1 + (y')^2}$.",
        "correct": "Multiplicar siempre por $ds = \\sqrt{1 + (y')^2}\\,dx$: $S = 2\\pi \\int_a^b y\\sqrt{1 + (y')^2}\\,dx$.",
        "why": "El perfil inclinado de la curva aporta longitud adicional respecto al desplazamiento horizontal $dx$.",
        "simple": "Sin la raíz $\\sqrt{1 + (y')^2}$ estarías aproximando el sólido con cilindros escalonados que pierden área al inclinarse la curva.",
        "methodId": "area-superficie-revolucion"
      }
    ],
    "exercises": [
      {
        "id": "int-6-ex1",
        "level": "basico",
        "statement": "Usa la integral de longitud de arco $L = \\int_0^4 \\sqrt{1 + (y')^2}\\,dx$ para calcular la longitud del segmento de recta $y = \\frac{3}{4}x + 2$ en $[0, 4]$.",
        "answer": "5",
        "alternatives": ["5", "5.0"],
        "placeholder": "Ej: 5",
        "hints": [
          "Calcula $y' = \\frac{3}{4}$ y sustituye en $\\sqrt{1 + (y')^2} = \\sqrt{1 + \\frac{9}{16}}$.",
          "Simplifica $\\sqrt{\\frac{25}{16}} = \\frac{5}{4}$.",
          "Integra $\\int_0^4 \\frac{5}{4}\\,dx$."
        ],
        "solutionSteps": [
          "$y' = \\frac{3}{4} \\implies \\sqrt{1 + (y')^2} = \\sqrt{1 + \\frac{9}{16}} = \\frac{5}{4}$.",
          "$L = \\int_0^4 \\frac{5}{4}\\,dx = \\frac{5}{4}(4 - 0) = 5$ (triángulo $3\\text{-}4\\text{-}5$)."
        ],
        "reviewTip": "En cualquier recta de pendiente constante $m$, la longitud en $[a, b]$ es $(b - a)\\sqrt{1 + m^2}$.",
        "whyCorrect": "¡Exacto! La integral confirma el teorema de Pitágoras dando longitud $5$.",
        "methodId": "longitud-arco-cartesiana",
        "hintsByMethod": {
          "longitud-arco-cartesiana": [
            "Halla $y' = \\frac{3}{4}$ y evalúa $\\sqrt{1 + 9/16} = \\frac{5}{4}$.",
            "Integra $\\int_0^4 \\frac{5}{4}\\,dx = 5$."
          ],
          "longitud-arco-parametrica-polar": [
            "Parametriza $x(t) = 4t, y(t) = 3t + 2$ en $t \\in [0, 1]$.",
            "$L = \\int_0^1 \\sqrt{4^2 + 3^2}\\,dt = \\int_0^1 5\\,dt = 5$."
          ]
        }
      },
      {
        "id": "int-6-ex2",
        "level": "intermedio",
        "statement": "Calcula la longitud de arco exacta de la curva $y = \\frac{2}{3}x^{3/2}$ en el intervalo $[0, 3]$.",
        "answer": "14/3",
        "alternatives": ["14/3", "4.6667"],
        "placeholder": "Ej: 14/3",
        "hints": [
          "Deriva: $y' = x^{1/2} = \\sqrt{x}$, así que $1 + (y')^2 = 1 + x$.",
          "Integra $L = \\int_0^3 (1 + x)^{1/2}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3$.",
          "Evalúa $\\frac{2}{3}(4^{3/2} - 1^{3/2}) = \\frac{2}{3}(8 - 1)$."
        ],
        "solutionSteps": [
          "$y' = \\sqrt{x} \\implies L = \\int_0^3 \\sqrt{1 + x}\\,dx$.",
          "$L = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$."
        ],
        "reviewTip": "Recuerda que $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$, y en el extremo inferior $x = 0$ el término $(1 + 0)^{3/2} = 1$ NO es cero.",
        "whyCorrect": "¡Muy bien! Obtuviste la longitud exacta $\\frac{14}{3}$.",
        "methodId": "longitud-arco-cartesiana",
        "hintsByMethod": {
          "longitud-arco-cartesiana": [
            "Calcula $y' = \\sqrt{x}$ y plantea $L = \\int_0^3 \\sqrt{1 + x}\\,dx$.",
            "Usa $u = 1 + x$ para obtener $\\left[\\frac{2}{3}u^{3/2}\\right]_1^4 = \\frac{14}{3}$."
          ],
          "longitud-arco-parametrica-polar": [
            "Con $x = t^2, y = \\frac{2}{3}t^3$ en $t \\in [0, \\sqrt{3}]$: $L = \\int_0^{\\sqrt{3}} 2t\\sqrt{1 + t^2}\\,dt = \\frac{14}{3}$."
          ]
        }
      },
      {
        "id": "int-6-ex3",
        "level": "intermedio",
        "statement": "Calcula mediante la integral polar $A = \\frac{1}{2}\\int_{-\\pi/2}^{\\pi/2} r^2\\,d\\theta$ el área encerrada por la circunferencia polar $r = 2\\cos\\theta$ (en términos de $\\pi$).",
        "answer": "pi",
        "alternatives": ["1*pi", "pi", "3.1416"],
        "placeholder": "Ej: pi",
        "hints": [
          "Sustituye $r = 2\\cos\\theta$: $A = \\frac{1}{2}\\int_{-\\pi/2}^{\\pi/2} 4\\cos^2\\theta\\,d\\theta = 2\\int_{-\\pi/2}^{\\pi/2} \\cos^2\\theta\\,d\\theta$.",
          "Aplica $\\cos^2\\theta = \\frac{1 + \\cos(2\\theta)}{2}$.",
          "Integra $\\int_{-\\pi/2}^{\\pi/2} (1 + \\cos(2\\theta))\\,d\\theta$."
        ],
        "solutionSteps": [
          "$A = \\frac{1}{2}\\int_{-\\pi/2}^{\\pi/2} 4\\cos^2\\theta\\,d\\theta = \\int_{-\\pi/2}^{\\pi/2} (1 + \\cos 2\\theta)\\,d\\theta$.",
          "$A = \\left[\\theta + \\frac{\\operatorname{sen}(2\\theta)}{2}\\right]_{-\\pi/2}^{\\pi/2} = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi$."
        ],
        "reviewTip": "Verifica en cartesianas: $r = 2\\cos\\theta \\iff (x - 1)^2 + y^2 = 1$, un círculo de radio $1$ cuya área es $\\pi(1^2) = \\pi$.",
        "whyCorrect": "¡Correcto! La integral polar reproduce exactamente el área $\\pi$ del círculo unitario desplazado.",
        "methodId": "area-en-polares",
        "hintsByMethod": {
          "area-en-polares": [
            "Plantea $A = \\frac{1}{2}\\int_{-\\pi/2}^{\\pi/2} 4\\cos^2\\theta\\,d\\theta$.",
            "Usa $\\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2}$ para obtener $\\pi$."
          ],
          "longitud-arco-parametrica-polar": [
            "Reconoce que $r = 2\\cos\\theta$ es una circunferencia de diámetro $2$ (radio $1$).",
            "Por geometría analítica su área es $\\pi R^2 = \\pi$, lo que valida el resultado integral."
          ]
        }
      },
      {
        "id": "int-6-ex4",
        "level": "intermedio",
        "statement": "Evalúa la integral impropia de Tipo I: $\\int_1^{\\infty} \\frac{3}{x^2}\\,dx$.",
        "answer": "3",
        "alternatives": ["3", "3.0"],
        "placeholder": "Ej: 3",
        "hints": [
          "Reescribe como límite: $\\lim_{t \\to \\infty} \\int_1^t 3x^{-2}\\,dx$.",
          "Halla la antiderivada $-\\frac{3}{x}$ y evalúa entre $1$ y $t$: $3 - \\frac{3}{t}$.",
          "Toma el límite cuando $t \\to \\infty$."
        ],
        "solutionSteps": [
          "$\\int_1^{\\infty} 3x^{-2}\\,dx = \\lim_{t \\to \\infty}\\left[-\\frac{3}{x}\\right]_1^t = \\lim_{t \\to \\infty}\\left(3 - \\frac{3}{t}\\right) = 3$."
        ],
        "reviewTip": "Como $p = 2 > 1$, la $p$-integral converge a $3 \\cdot \\frac{1}{2 - 1} = 3$.",
        "whyCorrect": "¡Exacto! La integral impropia converge al valor finito $3$.",
        "methodId": "integrales-impropias-limites",
        "hintsByMethod": {
          "integrales-impropias-limites": [
            "Cambia $\\infty$ por $t$ y calcula $\\left[-\\frac{3}{x}\\right]_1^t = 3 - \\frac{3}{t}$.",
            "Cuando $t \\to \\infty$, $\\frac{3}{t} \\to 0$ y el límite es $3$."
          ],
          "comparacion-impropias-gabriel": [
            "Usa la fórmula de la $p$-integral $\\int_1^{\\infty} x^{-p}\\,dx = \\frac{1}{p - 1}$ con $p = 2$.",
            "Multiplica por la constante $3$: $3(1) = 3$."
          ]
        }
      },
      {
        "id": "int-6-ex5",
        "level": "avanzado",
        "statement": "Evalúa la integral impropia de Tipo II (con discontinuidad infinita en $x = 0$): $\\int_0^4 \\frac{1}{\\sqrt{x}}\\,dx$.",
        "answer": "4",
        "alternatives": ["4", "4.0"],
        "placeholder": "Ej: 4",
        "hints": [
          "Reemplaza el extremo problemático $0$ por $s \\to 0^+$: $\\lim_{s \\to 0^+} \\int_s^4 x^{-1/2}\\,dx$.",
          "La antiderivada de $x^{-1/2}$ es $2\\sqrt{x}$.",
          "Evalúa $\\lim_{s \\to 0^+} (2\\sqrt{4} - 2\\sqrt{s})$."
        ],
        "solutionSteps": [
          "Como $\\frac{1}{\\sqrt{x}}$ diverge en $x = 0^+$, escribimos $\\lim_{s \\to 0^+} \\left[2\\sqrt{x}\\right]_s^4$.",
          "Calculamos el límite: $\\lim_{s \\to 0^+} (4 - 2\\sqrt{s}) = 4$ (converge porque $p = \\frac{1}{2} < 1$)."
        ],
        "reviewTip": "No olvides multiplicar por $2$ al integrar $x^{-1/2}$: $\\frac{x^{1/2}}{1/2} = 2\\sqrt{x}$.",
        "whyCorrect": "¡Brillante! La integral impropia Tipo II converge exactamente a $4$.",
        "methodId": "integrales-impropias-limites",
        "hintsByMethod": {
          "integrales-impropias-limites": [
            "Plantea $\\lim_{s \\to 0^+} \\int_s^4 x^{-1/2}\\,dx$.",
            "Integra a $[2\\sqrt{x}]_s^4 = 4 - 2\\sqrt{s}$.",
            "Toma $s \\to 0^+$ para obtener $4$."
          ],
          "comparacion-impropias-gabriel": [
            "Con el cambio $u = \\sqrt{x}$ ($x = u^2, dx = 2u\\,du$), la integral se vuelve propia: $\\int_0^2 \\frac{2u\\,du}{u} = \\int_0^2 2\\,du = 4$."
          ]
        }
      },
      {
        "id": "int-6-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Evalúa la integral impropia $$\\int_{1}^{\\infty} \\frac{4}{x^3}\\,dx$$",
        "answer": "2",
        "alternatives": ["2", "2.0"],
        "placeholder": "Ej: 2",
        "whyCorrect": "¡Correcto! Al tomar el límite $t \\to \\infty$ en $\\left[-\\frac{2}{x^2}\\right]_1^t$, el término $-\\frac{2}{t^2}$ tiende a $0$ y resulta exactamente $2$.",
        "reviewTip": "Reescribe $\\frac{4}{x^3} = 4x^{-3}$ antes de integrar: la antiderivada es $-2x^{-2} = -\\frac{2}{x^2}$.",
        "hints": [
          "Reemplaza el extremo infinito por un límite: $\\lim_{t \\to \\infty} \\int_{1}^{t} 4x^{-3}\\,dx$.",
          "Calcula la antiderivada de $4x^{-3}$: $\\frac{4x^{-2}}{-2} = -\\frac{2}{x^2}$.",
          "Evalúa $\\lim_{t \\to \\infty} \\left(-\\frac{2}{t^2} + \\frac{2}{1^2}\\right)$."
        ],
        "solutionSteps": [
          "Planteamos el límite formal: $\\int_{1}^{\\infty} \\frac{4}{x^3}\\,dx = \\lim_{t \\to \\infty} \\int_{1}^{t} 4x^{-3}\\,dx$.",
          "Integramos con la regla de la potencia: $\\lim_{t \\to \\infty} \\left[-\\frac{2}{x^2}\\right]_{1}^{t} = \\lim_{t \\to \\infty} \\left(-\\frac{2}{t^2} + 2\\right)$.",
          "Como $\\lim_{t \\to \\infty} \\frac{2}{t^2} = 0$, la integral converge y su valor exacto es $2$."
        ],
        "methodId": "integrales-impropias-limites",
        "hintsByMethod": {
          "integrales-impropias-limites": [
            "Reemplaza el extremo infinito por un límite: $\\lim_{t \\to \\infty} \\int_{1}^{t} 4x^{-3}\\,dx$.",
            "Calcula la antiderivada de $4x^{-3}$: $-\\frac{2}{x^2}$.",
            "Evalúa $\\lim_{t \\to \\infty} \\left(2 - \\frac{2}{t^2}\\right) = 2$."
          ],
          "comparacion-impropias-gabriel": [
            "Reconoce la $p$-integral $4\\int_{1}^{\\infty} \\frac{dx}{x^3}$ con $p = 3 > 1$, por lo que converge.",
            "Usa la fórmula directa $\\int_{1}^{\\infty} \\frac{dx}{x^p} = \\frac{1}{p - 1}$ con $p = 3$.",
            "Multiplica por $4$: $4 \\cdot \\frac{1}{3 - 1} = 4 \\cdot \\frac{1}{2} = 2$."
          ]
        }
      },
      {
        "id": "int-6-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Calcula la longitud de arco de la curva paramétrica $x(t) = 3\\cos(t)$, $y(t) = 3\\operatorname{sen}(t)$ para $t \\in [0, \\pi]$: $$L = \\int_{0}^{\\pi} \\sqrt{[x'(t)]^2 + [y'(t)]^2}\\,dt$$",
        "answer": "3*pi",
        "alternatives": ["3*pi", "3pi", "3\\pi"],
        "placeholder": "Ej: 3*pi",
        "whyCorrect": "¡Exacto! La rapidez paramétrica es constante igual a $3$, por lo que $L = \\int_{0}^{\\pi} 3\\,dt = 3\\pi$.",
        "reviewTip": "Aplica la identidad pitagórica $\\operatorname{sen}^2(t) + \\cos^2(t) = 1$ dentro de la raíz cuadrada antes de integrar.",
        "hints": [
          "Deriva ambas componentes: $x'(t) = -3\\operatorname{sen}(t)$ y $y'(t) = 3\\cos(t)$.",
          "Simplifica el radicando: $[x'(t)]^2 + [y'(t)]^2 = 9\\operatorname{sen}^2(t) + 9\\cos^2(t) = 9$.",
          "Integra la constante $\\sqrt{9} = 3$ desde $t = 0$ hasta $t = \\pi$."
        ],
        "solutionSteps": [
          "Calculamos las derivadas paramétricas: $x'(t) = -3\\operatorname{sen}(t)$ y $y'(t) = 3\\cos(t)$.",
          "Simplificamos el diferencial de arco: $\\sqrt{(-3\\operatorname{sen} t)^2 + (3\\cos t)^2} = \\sqrt{9(\\operatorname{sen}^2 t + \\cos^2 t)} = \\sqrt{9} = 3$.",
          "Evaluamos la integral definida: $L = \\int_{0}^{\\pi} 3\\,dt = [3t]_{0}^{\\pi} = 3\\pi$."
        ],
        "methodId": "longitud-arco-parametrica-polar",
        "hintsByMethod": {
          "longitud-arco-parametrica-polar": [
            "Deriva ambas componentes: $x'(t) = -3\\operatorname{sen}(t)$ y $y'(t) = 3\\cos(t)$.",
            "Aplica $\\operatorname{sen}^2(t) + \\cos^2(t) = 1$ para obtener $\\sqrt{(x')^2 + (y')^2} = 3$.",
            "Evalúa $L = \\int_{0}^{\\pi} 3\\,dt = 3\\pi$."
          ],
          "longitud-arco-cartesiana": [
            "Observa que $x^2 + y^2 = 9$ con $y \\ge 0$ describe la semicircunferencia superior de radio $R = 3$.",
            "En polares o paramétricas evita la singularidad de $y' = -\\frac{x}{\\sqrt{9-x^2}}$ en los extremos $x = \\pm 3$.",
            "La longitud exacta de media circunferencia de radio $3$ es $\\pi R = 3\\pi$."
          ]
        }
      },
      {
        "id": "int-6-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Evalúa el área de la superficie de revolución generada al girar $y = \\frac{3}{4}x$ en $[0, 4]$ alrededor del eje $X$: $$S = 2\\pi \\int_{0}^{4} y\\sqrt{1 + (y')^2}\\,dx$$",
        "answer": "15*pi",
        "alternatives": ["15*pi", "15pi", "15\\pi"],
        "placeholder": "Ej: 15*pi",
        "whyCorrect": "¡Impecable! Con $y' = \\frac{3}{4}$ se obtiene $\\sqrt{1 + \\frac{9}{16}} = \\frac{5}{4}$, y $S = 2\\pi \\int_{0}^{4} \\frac{15}{16}x\\,dx = 15\\pi$.",
        "reviewTip": "No olvides el factor $2\\pi$ delante de la integral ni multiplicar por el radio $y = \\frac{3}{4}x$ antes de integrar.",
        "hints": [
          "Calcula $y' = \\frac{3}{4}$ y simplifica el radical $\\sqrt{1 + (3/4)^2} = \\sqrt{\\frac{25}{16}} = \\frac{5}{4}$.",
          "Sustituye $y = \\frac{3}{4}x$ y $ds = \\frac{5}{4}\\,dx$: $S = 2\\pi \\int_{0}^{4} \\frac{3}{4}x \\cdot \\frac{5}{4}\\,dx = \\frac{15\\pi}{8}\\int_{0}^{4} x\\,dx$.",
          "Evalúa $\\frac{15\\pi}{8}\\left[\\frac{x^2}{2}\\right]_{0}^{4} = \\frac{15\\pi}{8} \\cdot 8$."
        ],
        "solutionSteps": [
          "Derivamos $y = \\frac{3}{4}x \\implies y' = \\frac{3}{4}$, de modo que $\\sqrt{1 + (y')^2} = \\sqrt{1 + \\frac{9}{16}} = \\sqrt{\\frac{25}{16}} = \\frac{5}{4}$.",
          "Planteamos la integral de superficie: $S = 2\\pi \\int_{0}^{4} \\left(\\frac{3}{4}x\\right)\\left(\\frac{5}{4}\\right)\\,dx = \\frac{15\\pi}{8} \\int_{0}^{4} x\\,dx$.",
          "Evaluamos mediante Barrow: $S = \\frac{15\\pi}{8}\\left[\\frac{x^2}{2}\\right]_{0}^{4} = \\frac{15\\pi}{8}(8 - 0) = 15\\pi$."
        ],
        "methodId": "area-superficie-revolucion",
        "hintsByMethod": {
          "area-superficie-revolucion": [
            "Calcula $y' = \\frac{3}{4}$ y simplifica $\\sqrt{1 + (y')^2} = \\frac{5}{4}$.",
            "Reemplaza en $S = 2\\pi \\int_{0}^{4} y\\sqrt{1 + (y')^2}\\,dx$ para obtener $\\frac{15\\pi}{8}\\int_{0}^{4} x\\,dx$.",
            "Evalúa $\\frac{15\\pi}{8} \\cdot \\frac{4^2}{2} = 15\\pi$."
          ],
          "longitud-arco-cartesiana": [
            "La longitud del segmento $y = \\frac{3}{4}x$ en $[0, 4]$ es $L = \\int_{0}^{4} \\frac{5}{4}\\,dx = 5$ (generatriz del cono).",
            "El radio máximo en $x = 4$ es $r = y(4) = 3$.",
            "El área lateral del cono resultante coincide con $\\pi r L = \\pi(3)(5) = 15\\pi$."
          ]
        }
      },
      {
        "id": "int-6-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "area-en-polares",
        "statement": "Calcula el área exacta (en términos de $\\pi$) encerrada por un pétalo de la rosa polar $r(\\theta) = 2\\cos(2\\theta)$ para $\\theta \\in \\left[-\\dfrac{\\pi}{4}, \\dfrac{\\pi}{4}\\right]$.",
        "placeholder": "Ej: pi/2",
        "answer": "pi/2",
        "alternatives": [
          "pi/2",
          "0.5*pi"
        ],
        "hints": [
          "Aplica la fórmula del área polar: $A = \\dfrac{1}{2}\\int_{-\\pi/4}^{\\pi/4} [r(\\theta)]^2\\,d\\theta$.",
          "Sustituye $r^2 = 4\\cos^2(2\\theta)$ y utiliza la identidad de ángulo doble $\\cos^2(2\\theta) = \\dfrac{1 + \\cos(4\\theta)}{2}$.",
          "Evalúa $\\int_{-\\pi/4}^{\\pi/4} (1 + \\cos(4\\theta))\\,d\\theta$ (nota que el término con seno se anula en ambos extremos)."
        ],
        "hintsByMethod": {
          "area-en-polares": [
            "Plantea $A = \\frac{1}{2}\\int_{-\\pi/4}^{\\pi/4} 4\\cos^2(2\\theta)\\,d\\theta = 2\\int_{-\\pi/4}^{\\pi/4} \\cos^2(2\\theta)\\,d\\theta$.",
            "Reduce el cuadrado: $2\\cos^2(2\\theta) = 1 + \\cos(4\\theta)$.",
            "Integra: $\\left[\\theta + \\frac{\\operatorname{sen}(4\\theta)}{4}\\right]_{-\\pi/4}^{\\pi/4} = \\left(\\frac{\\pi}{4} + 0\\right) - \\left(-\\frac{\\pi}{4} + 0\\right) = \\frac{\\pi}{2}$."
          ],
          "longitud-arco-parametrica-polar": [
            "Aprovecha la paridad de $r(\\theta) = 2\\cos(2\\theta)$ en $[-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$: $A = 2 \\cdot \\frac{1}{2}\\int_{0}^{\\pi/4} 4\\cos^2(2\\theta)\\,d\\theta$.",
            "Usa $4\\cos^2(2\\theta) = 2(1 + \\cos(4\\theta))$.",
            "Evalúa $2\\left[\\theta + \\frac{\\operatorname{sen}(4\\theta)}{4}\\right]_{0}^{\\pi/4} = 2\\left(\\frac{\\pi}{4}\\right) = \\frac{\\pi}{2}$."
          ]
        },
        "solutionSteps": [
          "En $\\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right]$ se cumple $r(\\theta) = 2\\cos(2\\theta) \\ge 0$ con ceros en los extremos, trazando un pétalo completo sin superposición.",
          "Aplicamos la fórmula de área en polares y la identidad $\\cos^2(2\\theta) = \\frac{1 + \\cos(4\\theta)}{2}$: $A = \\dfrac{1}{2}\\int_{-\\pi/4}^{\\pi/4} 4\\cos^2(2\\theta)\\,d\\theta = \\int_{-\\pi/4}^{\\pi/4} \\big(1 + \\cos(4\\theta)\\big)\\,d\\theta$.",
          "Evaluamos por Barrow: $A = \\left[\\theta + \\dfrac{\\operatorname{sen}(4\\theta)}{4}\\right]_{-\\pi/4}^{\\pi/4} = \\left(\\dfrac{\\pi}{4} + 0\\right) - \\left(-\\dfrac{\\pi}{4} + 0\\right) = \\dfrac{\\pi}{2}$. $\\therefore A = \\dfrac{\\pi}{2}$. $\\blacksquare$"
        ],
        "whyCorrect": "Al sustituir $r^2 = 4\\cos^2(2\\theta)$ y reducir a $1 + \\cos(4\\theta)$, la integral en $[-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$ da $\\frac{\\pi}{2}$.",
        "reviewTip": "Recuerda siempre el factor $\\frac{1}{2}$ en el área polar $A = \\frac{1}{2}\\int r^2\\,d\\theta$, proveniente del área de un sector circular $\\frac{1}{2}r^2\\Delta\\theta$."
      },
      {
        "id": "int-6-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "integrales-impropias-limites",
        "statement": "Evalúa la integral impropia de Tipo I: $$\\int_{0}^{+\\infty} x\\,e^{-2x}\\,dx$$",
        "placeholder": "Ej: 1/4 o 0.25",
        "answer": "1/4",
        "alternatives": [
          "1/4",
          "0.25"
        ],
        "hints": [
          "Reescribe la integral impropia como límite: $\\lim_{b \\to +\\infty} \\int_{0}^{b} x\\,e^{-2x}\\,dx$.",
          "Aplica integración por partes ($u = x$, $dv = e^{-2x}\\,dx$) para hallar la antiderivada $F(x) = -\\frac{x}{2}e^{-2x} - \\frac{1}{4}e^{-2x}$.",
          "Evalúa $F(b) - F(0)$ y toma $b \\to +\\infty$ usando que $\\lim_{b \\to +\\infty} \\frac{b}{e^{2b}} = 0$ por L'Hôpital."
        ],
        "hintsByMethod": {
          "integrales-impropias-limites": [
            "Define $I = \\lim_{b \\to +\\infty} \\int_{0}^{b} x\\,e^{-2x}\\,dx$.",
            "Por partes: $\\int_{0}^{b} x\\,e^{-2x}\\,dx = \\left[-\\frac{x}{2}e^{-2x} - \\frac{1}{4}e^{-2x}\\right]_{0}^{b} = \\frac{1}{4} - \\frac{2b + 1}{4e^{2b}}$.",
            "Como $\\lim_{b \\to +\\infty} \\frac{2b + 1}{4e^{2b}} = 0$ (L'Hôpital), el límite converge a $\\frac{1}{4}$."
          ],
          "comparacion-impropias-gabriel": [
            "Para $x \\ge 0$ se cumple $x \\le e^x$, luego $0 \\le x e^{-2x} \\le e^{-x}$, lo que garantiza convergencia por comparación con $\\int_0^\\infty e^{-x}\\,dx = 1$.",
            "Para el valor exacto, usa el cambio $u = 2x \\implies x = \\frac{u}{2}, dx = \\frac{du}{2}$: $\\frac{1}{4}\\int_{0}^{+\\infty} u e^{-u}\\,du$.",
            "Como $\\int_{0}^{+\\infty} u e^{-u}\\,du = \\Gamma(2) = 1$, el resultado es $\\frac{1}{4}$."
          ]
        },
        "solutionSteps": [
          "Por definición de integral impropia de Tipo I: $\\int_{0}^{+\\infty} x\\,e^{-2x}\\,dx = \\lim_{b \\to +\\infty} \\int_{0}^{b} x\\,e^{-2x}\\,dx$.",
          "Aplicamos integración por partes con $u = x$ ($du = dx$) y $dv = e^{-2x}\\,dx$ ($v = -\\frac{1}{2}e^{-2x}$): $\\int_{0}^{b} x\\,e^{-2x}\\,dx = \\left[-\\dfrac{x}{2}e^{-2x} - \\dfrac{1}{4}e^{-2x}\\right]_{0}^{b} = -\\dfrac{2b + 1}{4e^{2b}} + \\dfrac{1}{4}$.",
          "Por la regla de L'Hôpital ($\\frac{\\infty}{\\infty}$): $\\lim_{b \\to +\\infty} \\dfrac{2b + 1}{4e^{2b}} = \\lim_{b \\to +\\infty} \\dfrac{2}{8e^{2b}} = 0$.",
          "Por tanto, $\\lim_{b \\to +\\infty} \\left(\\dfrac{1}{4} - \\dfrac{2b + 1}{4e^{2b}}\\right) = \\dfrac{1}{4}$. $\\therefore$ La integral converge y vale $\\dfrac{1}{4}$. $\\blacksquare$"
        ],
        "whyCorrect": "Integrando por partes y tomando $b \\to +\\infty$ con $\\lim_{b \\to +\\infty} \\frac{2b+1}{4e^{2b}} = 0$, la integral converge exactamente a $\\frac{1}{4}$.",
        "reviewTip": "Nunca evalúes en $\\infty$ directamente: escribe siempre el límite $\\lim_{b \\to +\\infty}$ y justifica que $\\frac{b}{e^{2b}} \\to 0$."
      }
    ],
    "quiz": [
      {
        "methodId": "longitud-arco-parametrica-polar",
        "question": "¿Cuál es la fórmula correcta del diferencial de longitud de arco $ds$ para una curva polar $r = r(\\theta)$?",
        "options": [
          "$ds = \\sqrt{1 + [r'(\\theta)]^2}\\,d\\theta$",
          "$ds = \\sqrt{[r(\\theta)]^2 + [r'(\\theta)]^2}\\,d\\theta$",
          "$ds = \\frac{1}{2}[r(\\theta)]^2\\,d\\theta$",
          "$ds = r(\\theta)\\,r'(\\theta)\\,d\\theta$"
        ],
        "correctIndex": 1,
        "explanation": "De $x = r\\cos\\theta, y = r\\operatorname{sen}\\theta$ se deduce $(x')^2 + (y')^2 = r^2 + (r')^2$, luego $ds = \\sqrt{r^2 + (r')^2}\\,d\\theta$."
      },
      {
        "methodId": "area-superficie-revolucion",
        "question": "Al girar la curva $y = f(x) \\ge 0$ en $[a, b]$ alrededor del eje $X$, ¿qué integral calcula el área de la superficie lateral?",
        "options": [
          "$\\pi \\int_a^b [f(x)]^2\\,dx$",
          "$2\\pi \\int_a^b f(x)\\,dx$",
          "$2\\pi \\int_a^b f(x)\\sqrt{1 + [f'(x)]^2}\\,dx$",
          "$\\int_a^b \\sqrt{1 + [f'(x)]^2}\\,dx$"
        ],
        "correctIndex": 2,
        "explanation": "Cada banda elemental tiene circunferencia $2\\pi f(x)$ y ancho inclinado $ds = \\sqrt{1 + [f'(x)]^2}\\,dx$."
      },
      {
        "methodId": "area-en-polares",
        "question": "¿Cuál es el área total encerrada por la circunferencia polar $r = 4$ usando $A = \\frac{1}{2}\\int_0^{2\\pi} r^2\\,d\\theta$?",
        "options": [
          "$8\\pi$",
          "$16\\pi$",
          "$32\\pi$",
          "$4\\pi$"
        ],
        "correctIndex": 1,
        "explanation": "$A = \\frac{1}{2}\\int_0^{2\\pi} 16\\,d\\theta = 8(2\\pi) = 16\\pi$, consistente con $\\pi R^2 = \\pi(4^2)$."
      },
      {
        "methodId": "integrales-impropias-limites",
        "question": "¿Para qué valores del exponente $p$ converge la integral impropia $\\int_1^{\\infty} \\frac{dx}{x^p}$?",
        "options": [
          "Solo si $p < 1$",
          "Solo si $p > 1$",
          "Para todo $p \\ge 1$",
          "Para todo $p > 0$"
        ],
        "correctIndex": 1,
        "explanation": "La $p$-integral en $[1, \\infty)$ converge si y solo si $p > 1$ (y su valor es $\\frac{1}{p - 1}$)."
      },
      {
        "methodId": "comparacion-impropias-gabriel",
        "question": "¿Qué propiedad paradójica caracteriza a la Trompeta de Gabriel (giro de $y = 1/x$ en $[1, \\infty)$ alrededor del eje $X$)?",
        "options": [
          "Tiene volumen infinito y área superficial finita",
          "Tiene tanto volumen como área superficial finitos",
          "Tiene volumen finito ($\\pi$) pero área superficial infinita ($+\\infty$)",
          "No es un sólido de revolución"
        ],
        "correctIndex": 2,
        "explanation": "Su volumen $V = \\pi\\int_1^{\\infty} x^{-2}\\,dx = \\pi$ converge ($p = 2 > 1$), mientras su superficie supera a $2\\pi\\int_1^{\\infty} x^{-1}\\,dx = +\\infty$."
      }
    ]
  });
})(window.MatInteractiva);
