/* ==========================================================================
   MATETIC - Tema Autónomo: Derivadas — Geometría Analítica con Cálculo Diferencial: Tangentes a Cónicas, Paramétricas, Polares y Curvatura
   Archivo: js/data/topics/der-6.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('derivadas', {
    "id": "der-6",
    "title": "Geometría Analítica con Cálculo Diferencial: Tangentes a Cónicas, Paramétricas, Polares y Curvatura",
    "summary": "Unificación de la Geometría Analítica y el Cálculo Diferencial: rectas tangentes y normales a cónicas (propiedad óptica reflectora), derivadas de curvas paramétricas y polares, ángulo entre curvas, curvatura, circunferencia osculatriz y evolutas.",
    "graphPreset": "3*sqrt(1 - x^2/16)",
    "interactiveGraph": {
      "mode": "derivatives",
      "title": "Laboratorio de Cónicas, Tangentes, Normales y Curvatura",
      "description": "Explora la elipse superior $y = 3\\sqrt{1 - \\frac{x^2}{16}}$ junto con su recta tangente y su recta normal perpendicular. Cambia a la parábola o la hipérbola para observar cómo varía la pendiente y la curvatura en cada punto.",
      "fnExpr": "3*sqrt(1 - x^2/16)",
      "x0": 2,
      "h": 0.4,
      "xDomain": [-5, 5],
      "yDomain": [-4, 4.5],
      "presets": [
        {
          "label": "Elipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ (rama sup.)",
          "expr": "3*sqrt(1 - x^2/16)",
          "x0": 2,
          "h": 0.4
        },
        {
          "label": "Parábola reflectora $y = \\frac{1}{4}x^2$",
          "expr": "0.25*x^2",
          "x0": 2,
          "h": 0.4
        },
        {
          "label": "Hipérbola $\\frac{x^2}{4} - y^2 = 1$ (rama sup.)",
          "expr": "sqrt(x^2/4 - 1)",
          "x0": 3,
          "h": 0.4
        },
        {
          "label": "Catenaria $y = \\frac{e^x + e^{-x}}{2}$",
          "expr": "(exp(x) + exp(-x))/2",
          "x0": 0.5,
          "h": 0.4
        }
      ]
    },
    "demoAnimations": [
      "der-secante-tangente",
      "der-construccion-fprima"
    ],
    "theory": {
      "intro": [
        "La **Geometría Analítica** describe circunferencias, parábolas, elipses, hipérbolas, cicloides y cardioides mediante ecuaciones algebraicas, paramétricas y polares; el **Cálculo Diferencial** aporta el microscopio local que revela su dirección tangente, su concavidad y qué tan bruscamente se doblan en cada punto.",
        "Al unir ambas disciplinas demostramos leyes geométricas extraordinarias —como la **propiedad óptica reflectora** de espejos parabólicos y elípticos, la ortogonalidad de familias de cónicas confocales, la existencia de cúspides en curvas paramétricas y polares, y la **curvatura $\\kappa$** que define la circunferencia osculatriz que mejor abraza a una curva en cualquier punto."
      ],
      "simpleIntro": "Conectamos las curvas clásicas de Geometría Analítica (elipses, parábolas, hipérbolas, cicloides y cardioides polares) con la derivada para hallar sus tangentes, sus ángulos de cruce y medir exactamente qué tan cerrada es su curva en cada punto (curvatura).",
      "prerequisites": [
        "Ecuaciones canónicas y elementos focales de parábola, elipse e hipérbola.",
        "Derivación implícita, regla de la cadena y derivadas trigonométricas.",
        "Coordenadas polares ($x = r\\cos\\theta, y = r\\operatorname{sen}\\theta$) y ecuaciones paramétricas $(x(t), y(t))$."
      ],
      "simplePrereqs": "Necesitas conocer las ecuaciones de las cónicas, derivar implícitamente y recordar cómo pasar de polares $(r, \\theta)$ o paramétricas $(x(t), y(t))$ a coordenadas $(x, y)$.",
      "detailedExplanation": [
        "**1. Tangentes, Normales y Propiedad Óptica de las Cónicas:** Al derivar implícitamente la elipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, obtenemos $\\frac{dy}{dx} = -\\frac{b^2 x}{a^2 y}$; al escribir la recta tangente en $P(x_0, y_0)$ y simplificar con $\\frac{x_0^2}{a^2} + \\frac{y_0^2}{b^2} = 1$ emerge la elegante **regla de desdoblamiento polar**: $$\\frac{x x_0}{a^2} + \\frac{y y_0}{b^2} = 1$$ De modo análogo, para la hipérbola $\\frac{x x_0}{a^2} - \\frac{y y_0}{b^2} = 1$ y para la parábola $y^2 = 4px$ la tangente es $y y_0 = 2p(x + x_0)$. Más aún, la recta normal en cualquier punto $P$ de una elipse biseca el ángulo entre los radios focales $PF_1$ y $PF_2$ (propiedad reflectora), y en la parábola todo rayo paralelo al eje se refleja directo hacia el foco.",
        "**2. Cálculo Diferencial en Curvas Paramétricas $(x(t), y(t))$:** Para una trayectoria descrita por un parámetro $t$, la pendiente tangente y la concavidad se calculan mediante: $$\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)} \\quad (x'(t) \\neq 0) \\quad ; \\quad \\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{x'(t)} = \\frac{x'(t)y''(t) - y'(t)x''(t)}{[x'(t)]^3}$$ Hay **tangente horizontal** donde $y'(t) = 0$ y $x'(t) \\neq 0$; **tangente vertical** donde $x'(t) = 0$ y $y'(t) \\neq 0$; y posible **cúspide o punto singular** cuando $x'(t) = y'(t) = 0$ simultáneamente (como en la cicloide cuando $t = 2k\\pi$).",
        "**3. Tangentes y Ángulo Radial en Curvas Polares $r = r(\\theta)$:** Usando $x(\\theta) = r(\\theta)\\cos\\theta$ y $y(\\theta) = r(\\theta)\\operatorname{sen}\\theta$, aplicamos la regla del producto para obtener la pendiente cartesiana: $$\\frac{dy}{dx} = \\frac{r'(\\theta)\\operatorname{sen}\\theta + r(\\theta)\\cos\\theta}{r'(\\theta)\\cos\\theta - r(\\theta)\\operatorname{sen}\\theta}$$ Si $r(\\theta_0) = 0$ y $r'(\\theta_0) \\neq 0$, la recta radial $\\theta = \\theta_0$ es tangente a la curva en el polo. Además, el ángulo $\\psi$ medido desde el radio vector hasta la tangente satisface la identidad geométrica $\\tan\\psi = \\frac{r(\\theta)}{r'(\\theta)}$.",
        "**4. Curvatura $\\kappa$, Radio Osculador $R$ y Ángulo entre Curvas:** La **curvatura** $\\kappa = \\left|\\frac{d\\phi}{ds}\\right|$ mide qué tan rápido gira la dirección tangente por unidad de longitud de arco. En forma explícita y paramétrica: $$\\kappa(x) = \\frac{|y''|}{\\left[1 + (y')^2\\right]^{3/2}} \\quad ; \\quad \\kappa(t) = \\frac{|x'y'' - y'x''|}{\\left[(x')^2 + (y')^2\\right]^{3/2}}$$ Su recíproco $R = \\frac{1}{\\kappa}$ es el **radio de curvatura** de la **circunferencia osculatriz** (la que mejor se ajusta a la curva hasta segundo orden). Para dos curvas que se cruzan en $P$ con pendientes $m_1, m_2$, su ángulo de intersección $\\alpha$ cumple $\\tan\\alpha = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$, y son **ortogonales** si $m_1 m_2 = -1$."
      ],
      "detailedSimple": [
        "Para cualquier cónica en un punto $(x_0, y_0)$ sobre ella, derivar implícitamente da un atajo mágico llamado desdoblamiento: cambias $x^2$ por $xx_0$, $y^2$ por $yy_0$ y $x$ por $\\frac{x+x_0}{2}$ para sacar la tangente en segundos.",
        "En una curva paramétrica $(x(t), y(t))$, divides velocidad vertical entre velocidad horizontal ($y'/x'$) para la pendiente; y para la segunda derivada vuelves a derivar respecto a $t$ y vuelves a dividir entre $x'(t)$.",
        "En una curva polar $r(\\theta)$, la convertimos en paramétrica con $x = r\\cos\\theta$, $y = r\\operatorname{sen}\\theta$ para hallar su pendiente $\\frac{dy}{dx}$ y el ángulo $\\psi$ entre el radio y la tangente ($\\tan\\psi = r/r'$).",
        "La curvatura $\\kappa$ mide qué tan cerrada es una curva ($0$ en una recta, $1/r$ en un círculo de radio $r$); su inverso $R = 1/\\kappa$ es el radio del círculo que mejor encaja en ese punto."
      ],
      "concepts": [
        {
          "title": "1. Regla de Desdoblamiento para Tangentes a Cónicas",
          "body": "En un punto $P(x_0, y_0)$ perteneciente a una cónica:\n- **Circunferencia $x^2 + y^2 = r^2$:** $xx_0 + yy_0 = r^2$\n- **Elipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$:** $\\frac{xx_0}{a^2} + \\frac{yy_0}{b^2} = 1$\n- **Hipérbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$:** $\\frac{xx_0}{a^2} - \\frac{yy_0}{b^2} = 1$\n- **Parábola $y^2 = 4px$:** $yy_0 = 2p(x + x_0)$",
          "simple": "Si el punto $(x_0, y_0)$ está SOBRE la cónica, reemplazas $x^2 \\to xx_0$, $y^2 \\to yy_0$ y $2x \\to x + x_0$ y obtienes la ecuación exacta de la recta tangente al instante.",
          "graphLabel": "Ver tangente en elipse en graficador",
          "graphPayload": {
            "kind": "derivative",
            "expr": "3*sqrt(1 - x^2/16)",
            "tangentX": 2,
            "showDerivative": true
          }
        },
        {
          "title": "2. Segunda Derivada Paramétrica (¡Cuidado con el Divisor Extra!)",
          "body": "Un error clásico es pensar que $\\frac{d^2y}{dx^2} = \\frac{y''(t)}{x''(t)}$ (¡falso!). La fórmula correcta aplica la regla de la cadena otra vez: $$\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{x'(t)}$$",
          "simple": "Para la segunda derivada paramétrica NO dividas $y''$ entre $x''$; deriva primero el resultado de $\\frac{dy}{dx}$ respecto a $t$ y divide otra vez entre $x'(t)$."
        },
        {
          "title": "3. Ángulo $\\psi$ entre Radio Vector y Tangente en Polares",
          "body": "En una curva polar $r = r(\\theta)$, el ángulo $\\psi$ formado por la prolongación del radio vector y la recta tangente cumple $\\tan\\psi = \\frac{r(\\theta)}{r'(\\theta)}$. En la espiral logarítmica $r = a e^{k\\theta}$, $\\tan\\psi = \\frac{1}{k}$ es constante (espiral equiangular).",
          "simple": "El cociente $r / r'$ te da la tangente del ángulo con el que la curva corta al rayo que sale del origen."
        },
        {
          "title": "4. Curvatura $\\kappa$, Radio Osculador $R$ y Centro de Curvatura",
          "body": "En un punto donde $y'' \\neq 0$, el radio osculador es $R = \\frac{1}{\\kappa} = \\frac{[1+(y')^2]^{3/2}}{|y''|}$ y el centro de la circunferencia osculatriz es: $$X_c = x - \\frac{y'(1+(y')^2)}{y''} \\quad ; \\quad Y_c = y + \\frac{1+(y')^2}{y''}$$ El lugar geométrico de todos los centros $(X_c, Y_c)$ se llama la **evoluta** de la curva.",
          "simple": "La circunferencia osculatriz es el círculo tangente que tiene exactamente la misma curvatura que tu gráfica en ese punto; su centro $(X_c, Y_c)$ siempre queda sobre la recta normal hacia el lado cóncavo."
        },
        {
          "title": "5. Propiedad Óptica y Ortogonalidad de Cónicas Confocales",
          "body": "Una familia de elipses e hipérbolas con los **mismos focos** $F_1(-c,0), F_2(c,0)$ se intersectan siempre en ángulo recto ($90^\\circ$): la tangente de la hipérbola coincide con la normal de la elipse y ambas bisecan el ángulo entre los radios focales.",
          "simple": "Si una elipse y una hipérbola comparten focos, siempre se cruzan formando exactamente $90^\\circ$, porque sus tangentes y normales bisecan el mismo ángulo focal."
        }
      ],
      "theorems": [
        {
          "badge": "Óptica Geométrica",
          "title": "Propiedad Reflectora de la Parábola mediante Cálculo Diferencial",
          "hypothesis": "Sea la parábola $y^2 = 4px$ ($p > 0$) con foco $F(p, 0)$ y un punto $P(x_0, y_0)$ sobre ella con $y_0 > 0$.",
          "statement": "La recta tangente en $P$ forma ángulos iguales con el segmento focal $FP$ y con la semirrecta horizontal paralela al eje $X$ que parte de $P$.",
          "proofSteps": [
            "Derivando implícitamente $y^2 = 4px$ respecto a $x$: $2y\\,y' = 4p \\implies m_t = \\frac{2p}{y_0}$.",
            "La recta tangente $y - y_0 = \\frac{2p}{y_0}(x - x_0)$ corta al eje $X$ ($y = 0$) en $Q(-x_0, 0)$, pues $-y_0^2 = 2p(x - x_0) \\implies -4px_0 = 2p(x - x_0) \\implies x = -x_0$.",
            "Calculamos las distancias $QF = p - (-x_0) = p + x_0$ y $FP = \\sqrt{(x_0 - p)^2 + y_0^2} = \\sqrt{(x_0 - p)^2 + 4px_0} = \\sqrt{(x_0 + p)^2} = x_0 + p$.",
            "Como $QF = FP$, el triángulo $\\triangle QFP$ es isósceles: $\\angle FQP = \\angle QPF$. Por alternos internos con el rayo horizontal por $P$, el ángulo de incidencia iguala al de reflexión hacia $F$. $\\blacksquare$"
          ],
          "simple": "Con la derivada probamos que el triángulo formado por el foco, el punto $P$ y el corte de la tangente con el eje $X$ es isósceles; por eso todo rayo paralelo rebota directo al foco (base de antenas parabólicas y telescopios)."
        },
        {
          "badge": "Geometría Diferencial",
          "title": "Curvatura Constante de la Circunferencia",
          "hypothesis": "Sea la circunferencia de radio $a > 0$ parametrizada por $x(t) = a\\cos t$, $y(t) = a\\operatorname{sen} t$.",
          "statement": "En todo punto de la circunferencia, la curvatura es constante e igual a $\\kappa = \\frac{1}{a}$, y su radio de curvatura es $R = a$.",
          "proofSteps": [
            "Calculamos primeras y segundas derivadas: $x' = -a\\operatorname{sen} t$, $y' = a\\cos t$, $x'' = -a\\cos t$, $y'' = -a\\operatorname{sen} t$.",
            "El numerador de la curvatura paramétrica es $|x'y'' - y'x''| = |a^2\\operatorname{sen}^2 t + a^2\\cos^2 t| = a^2$.",
            "El denominador es $[(x')^2 + (y')^2]^{3/2} = (a^2\\operatorname{sen}^2 t + a^2\\cos^2 t)^{3/2} = (a^2)^{3/2} = a^3$.",
            "Por lo tanto $\\kappa = \\frac{a^2}{a^3} = \\frac{1}{a}$ y $R = \\frac{1}{\\kappa} = a$ en cada punto. $\\blacksquare$"
          ],
          "simple": "Un círculo pequeño tiene curvatura grande ($1/a$ grande) porque gira muy cerrado; un círculo gigantesco tiene curvatura casi cero porque un pedacito parece recto."
        }
      ],
      "formulas": [
        {
          "label": "Tangente por Desdoblamiento en Elipse e Hipérbola",
          "expr": "\\frac{x x_0}{a^2} \\pm \\frac{y y_0}{b^2} = 1 \\quad ; \\quad m_t = \\mp \\frac{b^2 x_0}{a^2 y_0}",
          "note": "Signo $+$ en la ecuación (y $-$ en $m_t$) para elipse; signo $-$ (y $+$ en $m_t$) para hipérbola.",
          "simple": "Con solo conocer $(x_0, y_0)$ sobre la cónica, esta fórmula escribe la recta tangente en un renglón."
        },
        {
          "label": "Primera y Segunda Derivada Paramétrica",
          "expr": "\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)} \\quad ; \\quad \\frac{d^2y}{dx^2} = \\frac{x'(t)y''(t) - y'(t)x''(t)}{[x'(t)]^3}",
          "note": "Válida donde $x'(t) \\neq 0$. Permite hallar pendientes, extremos y puntos de inflexión paramétricos.",
          "simple": "La primera es el cociente de velocidades; la segunda vuelve a derivar la pendiente respecto a $t$ y divide otra vez por $x'(t)$."
        },
        {
          "label": "Pendiente y Ángulo Radial en Coordenadas Polares",
          "expr": "\\frac{dy}{dx} = \\frac{r'\\operatorname{sen}\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\operatorname{sen}\\theta} \\quad ; \\quad \\tan\\psi = \\frac{r(\\theta)}{r'(\\theta)}",
          "note": "Si $r(\\theta_0) = 0$ y $r'(\\theta_0) \\neq 0$, la recta $\\theta = \\theta_0$ es tangente en el origen.",
          "simple": "Usa $x = r\\cos\\theta, y = r\\operatorname{sen}\\theta$ y la regla del producto; así nunca dependes de memorizar signos a ciegas."
        },
        {
          "label": "Curvatura Cartesiana, Paramétrica y Polar",
          "expr": "\\kappa = \\frac{|y''|}{[1 + (y')^2]^{3/2}} = \\frac{|x'y'' - y'x''|}{[(x')^2 + (y')^2]^{3/2}} = \\frac{|r^2 + 2(r')^2 - r r''|}{[r^2 + (r')^2]^{3/2}}",
          "note": "El radio de curvatura es siempre $R = \\frac{1}{\\kappa}$ (cuando $\\kappa > 0$).",
          "simple": "Tres caras de la misma medida geométrica $\\kappa$: el numerador detecta el giro (segunda derivada) y el denominador normaliza por la rapidez con que avanza la curva."
        }
      ]
    },
    "methods": [
      {
        "id": "tangente-conicas-desdoblamiento",
        "badge": "Forma 1 · Tangente, normal y óptica en cónicas",
        "title": "Derivación implícita y regla de desdoblamiento para parábola, elipse e hipérbola",
        "when": "Para hallar rectas tangentes, normales, subtangentes o verificar la propiedad reflectora en cualquier cónica.",
        "idea": "Deriva implícitamente la ecuación canónica o aplica el desdoblamiento ($x^2 \\to xx_0$, $y^2 \\to yy_0$, $2x \\to x+x_0$) para obtener la tangente y usa $m_n = -1/m_t$ para la normal.",
        "simple": "Puedes derivar implícitamente o usar el truco directo de desdoblamiento en el punto $(x_0, y_0)$; ambos dan la misma tangente y la normal se saca con $-1/m_t$.",
        "steps": [
          "Comprueba que el punto $P(x_0, y_0)$ satisface la ecuación de la cónica.",
          "Deriva implícitamente para hallar $m_t = \\left.\\frac{dy}{dx}\\right|_P$ (o aplica la regla de desdoblamiento polar directamente).",
          "Arma la recta tangente y la recta normal con pendiente perpendicular $m_n = -\\frac{1}{m_t}$."
        ],
        "miniExample": "En la hipérbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ en $P(5, \\frac{16}{3})$: desdoblando $\\frac{5x}{9} - \\frac{y}{3} = 1 \\implies m_t = \\frac{5}{3}$.",
        "moreExamples": [
          {
            "title": "Tangente y normal a la parábola $y^2 = 8x$",
            "problem": "Halla la recta tangente y la normal a $y^2 = 8x$ en $P(2, 4)$.",
            "steps": [
              "Implícita: $2yy' = 8 \\implies y' = \\frac{4}{y}$. En $(2, 4)$, $m_t = 1$ y $m_n = -1$.",
              "Tangente: $y - 4 = 1(x - 2) \\implies y = x + 2$ (idéntico al desdoblamiento $4y = 4(x+2)$). Normal: $y = -x + 6$."
            ],
            "result": "Tangente $y = x + 2$; Normal $y = -x + 6$"
          },
          {
            "title": "Tangente a la elipse con eje rotado o término $xy$",
            "problem": "Halla la pendiente tangente a $x^2 + xy + y^2 = 12$ en $P(2, 2)$.",
            "steps": [
              "Derivamos implícitamente: $2x + (y + xy') + 2yy' = 0 \\implies y' = -\\frac{2x + y}{x + 2y}$.",
              "Evaluamos en $(2, 2)$: $m_t = -\\frac{4 + 2}{2 + 4} = -1$."
            ],
            "result": "$m_t = -1$"
          }
        ],
        "tags": ["derivadas", "conicas", "geometria-analitica", "tangente"]
      },
      {
        "id": "derivacion-parametrica-concavidad",
        "badge": "Forma 2 · Cálculo diferencial paramétrico $(x(t), y(t))$",
        "title": "Pendientes, concavidad $\\frac{d^2y}{dx^2}$, tangentes horizontales/verticales y cúspides",
        "when": "Cuando la curva viene dada en forma paramétrica (cicloides, elipses paramétricas, astroide, trayectorias de proyectiles).",
        "idea": "Calcula $x'(t)$ y $y'(t)$ para hallar $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$, analiza dónde se anulan $y'$ o $x'$, y obtén la concavidad con $\\frac{d^2y}{dx^2} = \\frac{d(dy/dx)/dt}{x'(t)}$.",
        "simple": "Divide $y'(t)$ entre $x'(t)$ para la pendiente; cuando $y' = 0$ es tangente horizontal, cuando $x' = 0$ es vertical, y para concavidad vuelves a derivar la pendiente y dividir por $x'(t)$.",
        "steps": [
          "Calcula $x'(t)$ y $y'(t)$ y forma $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$.",
          "Localiza tangentes horizontales ($y' = 0, x' \\neq 0$), verticales ($x' = 0, y' \\neq 0$) y posibles cúspides ($x' = y' = 0$).",
          "Para concavidad, deriva $\\frac{dy}{dx}$ respecto a $t$ y divide entre $x'(t)$."
        ],
        "miniExample": "Elipse $x = 4\\cos t, y = 3\\operatorname{sen} t$: $\\frac{dy}{dx} = \\frac{3\\cos t}{-4\\operatorname{sen} t} = -\\frac{3}{4}\\cot t$; $\\frac{d^2y}{dx^2} = \\frac{(3/4)\\csc^2 t}{-4\\operatorname{sen} t} = -\\frac{3}{16}\\csc^3 t$.",
        "moreExamples": [
          {
            "title": "Tangentes horizontal y vertical en una curva cúbica paramétrica",
            "problem": "Para $x(t) = t^2 - 4t$ y $y(t) = t^3 - 3t$, halla los valores de $t$ con tangente horizontal y vertical.",
            "steps": [
              "$x'(t) = 2t - 4 = 0 \\implies t = 2$ (y allí $y'(2) = 9 \\neq 0$, tangente vertical en $(-4, 2)$).",
              "$y'(t) = 3t^2 - 3 = 0 \\implies t = \\pm 1$ (en ambos $x' \\neq 0$, tangentes horizontales en $(-3, -2)$ y $(5, 2)$)."
            ],
            "result": "Vertical en $t = 2$; horizontales en $t = -1$ y $t = 1$"
          },
          {
            "title": "Astroide $x = \\cos^3 t, y = \\operatorname{sen}^3 t$",
            "problem": "Halla $\\frac{dy}{dx}$ para la astroide en $t = \\frac{\\pi}{4}$.",
            "steps": [
              "$x'(t) = -3\\cos^2 t\\operatorname{sen} t$ y $y'(t) = 3\\operatorname{sen}^2 t\\cos t$.",
              "$\\frac{dy}{dx} = -\\tan t$; en $t = \\frac{\\pi}{4}$ vale $m_t = -1$ (en $t = 0, \\pi/2, \\pi, 3\\pi/2$ tiene $4$ cúspides)."
            ],
            "result": "$-1$"
          }
        ],
        "tags": ["derivadas", "parametricas", "concavidad"]
      },
      {
        "id": "tangentes-curvas-polares",
        "badge": "Forma 3 · Derivación en curvas polares $r(\\theta)$",
        "title": "Hallar $\\frac{dy}{dx}$, tangentes en el polo y ángulo radial $\\psi$",
        "when": "En cardioides, rosas polares, limaçons, lemniscatas y espirales expresadas como $r = f(\\theta)$.",
        "idea": "Escribe $x = r(\\theta)\\cos\\theta$, $y = r(\\theta)\\operatorname{sen}\\theta$ y aplica $\\frac{dy}{dx} = \\frac{dy/d\\theta}{dx/d\\theta}$; para el ángulo con el radio vector usa $\\tan\\psi = \\frac{r}{r'}$.",
        "simple": "Convierte mentalmente $r(\\theta)$ a $x = r\\cos\\theta$ y $y = r\\operatorname{sen}\\theta$, deriva ambos respecto a $\\theta$ y divide $y'/x'$.",
        "steps": [
          "Calcula $r'(\\theta)$ y sustituye en $\\frac{dy}{dx} = \\frac{r'\\operatorname{sen}\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\operatorname{sen}\\theta}$.",
          "Para tangentes horizontales resuelve $dy/d\\theta = 0$ (con $dx/d\\theta \\neq 0$); para verticales $dx/d\\theta = 0$ (con $dy/d\\theta \\neq 0$).",
          "Si piden tangentes en el polo ($r = 0$), resuelve $r(\\theta) = 0$ verificando $r'(\\theta) \\neq 0$."
        ],
        "miniExample": "En la rosa $r = \\operatorname{sen}(2\\theta)$, los ceros $r = 0$ dan $\\theta = 0, \\frac{\\pi}{2}$ (los ejes $X$ e $Y$ son tangentes a los pétalos en el origen).",
        "moreExamples": [
          {
            "title": "Ángulo constante en la espiral logarítmica",
            "problem": "Halla el ángulo $\\psi$ entre el radio vector y la tangente de $r = 3e^{\\theta}$.",
            "steps": [
              "Derivamos: $r'(\\theta) = 3e^{\\theta} = r(\\theta)$.",
              "Aplicamos $\\tan\\psi = \\frac{r}{r'} = 1 \\implies \\psi = \\frac{\\pi}{4}$ ($45^\\circ$) en absolutamente todo punto."
            ],
            "result": "$\\psi = \\frac{\\pi}{4}$ ($45^\\circ$)"
          },
          {
            "title": "Pendiente en una rosa de 4 pétalos",
            "problem": "Calcula $\\frac{dy}{dx}$ de $r = \\cos(2\\theta)$ en $\\theta = 0$.",
            "steps": [
              "En $\\theta = 0$: $r(0) = 1$, $r'(\\theta) = -2\\operatorname{sen}(2\\theta) \\implies r'(0) = 0$.",
              "$\\frac{dy}{dx} = \\frac{0\\cdot 0 + 1\\cdot 1}{0\\cdot 1 - 1\\cdot 0} = \\frac{1}{0}$ (tangente vertical en la punta $(1, 0)$ del pétalo)."
            ],
            "result": "Tangente vertical ($x = 1$)"
          }
        ],
        "tags": ["derivadas", "polares", "tangente"]
      },
      {
        "id": "curvatura-radio-osculador",
        "badge": "Forma 4 · Curvatura $\\kappa$ y Circunferencia Osculatriz",
        "title": "Cuantificar la curvatura $\\kappa$, el radio de curvatura $R = 1/\\kappa$ y puntos de curvatura máxima",
        "when": "En diseño de vías, óptica, mecánica de trayectorias y análisis local de segundo orden de cónicas y curvas suaves.",
        "idea": "Usa $\\kappa = \\frac{|y''|}{(1+(y')^2)^{3/2}}$ en cartesianas o $\\kappa = \\frac{|x'y'' - y'x''|}{((x')^2 + (y')^2)^{3/2}}$ en paramétricas, e invierte para hallar el radio osculador $R = 1/\\kappa$.",
        "simple": "Calcula primera y segunda derivada en el punto, mételas en la fórmula de $\\kappa$ y dale la vuelta ($R = 1/\\kappa$) para saber el radio del círculo osculador.",
        "steps": [
          "Calcula $y', y''$ (o $x', y', x'', y''$ si es paramétrica) y evalúalos en el punto de interés.",
          "Sustituye en la fórmula correspondiente de $\\kappa$.",
          "Calcula el radio de curvatura $R = \\frac{1}{\\kappa}$ (y el centro $(X_c, Y_c)$ si piden la circunferencia osculatriz)."
        ],
        "miniExample": "Para $y = \\operatorname{sen} x$ en su cima $x = \\frac{\\pi}{2}$: $y' = 0$, $y'' = -1 \\implies \\kappa = \\frac{|-1|}{1^{3/2}} = 1$ y $R = 1$.",
        "moreExamples": [
          {
            "title": "Curvatura en el vértice de una elipse",
            "problem": "Halla la curvatura y el radio osculador de la elipse $x = a\\cos t, y = b\\operatorname{sen} t$ en el vértice $(a, 0)$ ($t = 0$).",
            "steps": [
              "En $t = 0$: $x' = 0, y' = b, x'' = -a, y'' = 0$.",
              "$\\kappa(0) = \\frac{|0 - b(-a)|}{(0 + b^2)^{3/2}} = \\frac{ab}{b^3} = \\frac{a}{b^2}$, por lo que $R = \\frac{b^2}{a}$ (exactamente la mitad del lado recto de la elipse)."
            ],
            "result": "$\\kappa = \\frac{a}{b^2}$, $R = \\frac{b^2}{a}$"
          },
          {
            "title": "Curvatura de la catenaria $y = \\cosh(x)$ en $x = 0$",
            "problem": "Calcula $\\kappa(0)$ y $R(0)$ para $y = \\frac{e^x + e^{-x}}{2}$.",
            "steps": [
              "$y'(x) = \\frac{e^x - e^{-x}}{2} \\implies y'(0) = 0$; $y''(x) = \\frac{e^x + e^{-x}}{2} \\implies y''(0) = 1$.",
              "$\\kappa(0) = \\frac{1}{(1+0)^{3/2}} = 1$ y $R(0) = 1$."
            ],
            "result": "$\\kappa = 1$, $R = 1$"
          }
        ],
        "tags": ["derivadas", "curvatura", "osculatriz"]
      },
      {
        "id": "angulo-entre-curvas-ortogonales",
        "badge": "Forma 5 · Ángulo entre Curvas y Familias Ortogonales",
        "title": "Calcular $\\tan\\alpha = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$ en puntos de intersección",
        "when": "Cuando dos curvas o cónicas se cortan en un punto $P$ y deseas hallar el ángulo agudo entre sus tangentes o demostrar que son ortogonales.",
        "idea": "Primero resuelve el sistema de ecuaciones para encontrar los puntos de intersección $P$, calcula las pendientes $m_1, m_2$ en $P$ y aplica la fórmula del ángulo entre rectas.",
        "simple": "El ángulo entre dos curvas donde se cruzan es simplemente el ángulo entre sus rectas tangentes en ese cruce.",
        "steps": [
          "Resuelve el sistema formado por las dos curvas para hallar sus puntos de corte $P(x_0, y_0)$.",
          "Deriva cada curva (explícita o implícitamente) y evalúa $m_1$ y $m_2$ en $P$.",
          "Si $m_1 m_2 = -1$ el ángulo es $90^\\circ$ (ortogonales); en otro caso usa $\\tan\\alpha = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$."
        ],
        "miniExample": "Las parábolas $y = x^2$ y $x = y^2$ se cortan en $(1, 1)$ con $m_1 = 2$ y $m_2 = \\frac{1}{2}$, dando $\\tan\\alpha = \\frac{2 - 1/2}{1 + 1} = \\frac{3}{4} \\implies \\alpha \\approx 36.87^\\circ$.",
        "moreExamples": [
          {
            "title": "Ortogonalidad de hipérbolas rotadas $xy = c$ y $x^2 - y^2 = k$",
            "problem": "Demuestra que $xy = 2$ y $x^2 - y^2 = 3$ se cortan ortogonalmente.",
            "steps": [
              "De $xy = 2$ tenemos $y + xy' = 0 \\implies m_1 = -\\frac{y}{x}$.",
              "De $x^2 - y^2 = 3$ tenemos $2x - 2yy' = 0 \\implies m_2 = \\frac{x}{y}$. En todo punto de intersección $m_1 m_2 = \\left(-\\frac{y}{x}\\right)\\left(\\frac{x}{y}\\right) = -1$."
            ],
            "result": "Ortogonales ($90^\\circ$)"
          },
          {
            "title": "Ángulo entre circunferencia y recta",
            "problem": "Halla el ángulo de corte entre $y = x^2$ e $y = 2 - x^2$ en el primer cuadrante.",
            "steps": [
              "Igualando $x^2 = 2 - x^2 \\implies x = 1, y = 1$.",
              "Pendientes en $x = 1$: $m_1 = 2$ y $m_2 = -2 \\implies \\tan\\alpha = \\left|\\frac{-2 - 2}{1 + (2)(-2)}\\right| = \\frac{4}{3} \\implies \\alpha = \\arctan\\left(\\frac{4}{3}\\right) \\approx 53.13^\\circ$."
            ],
            "result": "$\\arctan(4/3) \\approx 53.13^\\circ$"
          }
        ],
        "tags": ["derivadas", "angulo", "ortogonales", "conicas"]
      },
      {
        "id": "evoluta-centro-curvatura",
        "badge": "Forma 6 · Centro de Curvatura y Evoluta",
        "title": "Determinar el centro osculador $(X_c, Y_c)$ y la curva evoluta",
        "when": "Para describir la trayectoria de los centros de curvatura (como en diseño de engranajes y óptica de cáusticas).",
        "idea": "Sustituye $y'$ e $y''$ en $X_c = x - \\frac{y'(1+(y')^2)}{y''}$ y $Y_c = y + \\frac{1+(y')^2}{y''}$, y elimina $x$ si deseas la ecuación cartesiana de la evoluta.",
        "simple": "Desde cada punto de la curva caminas una distancia $R$ a lo largo de la recta normal hacia adentro: el punto al que llegas es el centro de curvatura.",
        "steps": [
          "Calcula $y'$ y $y''$ de la curva.",
          "Evalúa $X_c = x - \\frac{y'(1+(y')^2)}{y''}$ y $Y_c = y + \\frac{1+(y')^2}{y''}$.",
          "Para la evoluta completa, elimina el parámetro $x$ entre $X_c$ y $Y_c$."
        ],
        "miniExample": "Para $y = x^2$: $X_c = -4x^3$ y $Y_c = 3x^2 + \\frac{1}{2}$, que al eliminar $x$ produce la parábola semicúbica $X_c^2 = \\frac{16}{27}\\left(Y_c - \\frac{1}{2}\\right)^3$.",
        "moreExamples": [
          {
            "title": "Centro de curvatura de $y = e^x$ en $(0, 1)$",
            "problem": "Halla el centro de curvatura $(X_c, Y_c)$ de $y = e^x$ en el punto $(0, 1)$.",
            "steps": [
              "En $x = 0$: $y = 1$, $y' = 1$, $y'' = 1$, así $1 + (y')^2 = 2$.",
              "$X_c = 0 - \\frac{1(2)}{1} = -2$ y $Y_c = 1 + \\frac{2}{1} = 3$, dando $(-2, 3)$ con radio $R = 2\\sqrt{2}$."
            ],
            "result": "$(-2, 3)$"
          },
          {
            "title": "Circunferencia osculatriz de $y = \\cos x$ en $(0, 1)$",
            "problem": "Escribe la ecuación de la circunferencia osculatriz a $y = \\cos x$ en $(0, 1)$.",
            "steps": [
              "En $x = 0$: $y = 1$, $y' = 0$, $y'' = -1 \\implies R = 1$, $X_c = 0$, $Y_c = 1 + \\frac{1}{-1} = 0$.",
              "La circunferencia osculatriz es el círculo unitario $x^2 + y^2 = 1$."
            ],
            "result": "$x^2 + y^2 = 1$"
          }
        ],
        "tags": ["derivadas", "evoluta", "curvatura", "geometria-analitica"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: Elipse — Tangente, Normal y verificación de la Propiedad Óptica Reflectora",
        "methodId": "tangente-conicas-desdoblamiento",
        "problem": "Dada la elipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ con focos $F_1(-3, 0)$ y $F_2(3, 0)$, halla las ecuaciones de la recta tangente y la recta normal en el punto $P\\left(3, \\frac{16}{5}\\right)$ y verifica que la normal biseca el ángulo focal $\\angle F_1 P F_2$.",
        "steps": [
          {
            "title": "Paso 1: Derivar implícitamente para hallar la pendiente tangente en P(3, 16/5)",
            "math": "\\frac{2x}{25} + \\frac{2y}{16}\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{16x}{25y} \\implies m_t = -\\frac{16(3)}{25(16/5)} = -\\frac{3}{5}",
            "reason": "Primero comprobamos que $\\frac{9}{25} + \\frac{256/25}{16} = \\frac{9+16}{25} = 1$, así que $P$ pertenece a la elipse."
          },
          {
            "title": "Paso 2: Escribir la recta tangente y la recta normal",
            "math": "\\text{Tangente: } y - \\frac{16}{5} = -\\frac{3}{5}(x - 3) \\iff 3x + 5y = 25 \\quad ; \\quad \\text{Normal: } m_n = \\frac{5}{3}, \\; y - \\frac{16}{5} = \\frac{5}{3}(x - 3)",
            "reason": "La pendiente normal es el recíproco negativo de $m_t = -\\frac{3}{5}$, es decir $m_n = \\frac{5}{3}$."
          },
          {
            "title": "Paso 3: Verificar la propiedad óptica reflectora con los focos F₁(-3,0) y F₂(3,0)",
            "math": "\\vec{u}_{PF_1} = \\frac{(-6, -16/5)}{34/5} = \\left(-\\frac{15}{17}, -\\frac{8}{17}\\right), \\; \\vec{u}_{PF_2} = (0, -1) \\implies \\vec{u}_{PF_1} + \\vec{u}_{PF_2} = \\left(-\\frac{15}{17}, -\\frac{25}{17}\\right) \\parallel (3, 5)",
            "reason": "La suma de dos vectores unitarios apunta exactamente a lo largo de la bisectriz del ángulo $\\angle F_1 P F_2$, y su pendiente $\\frac{5}{3}$ coincide con $m_n$."
          }
        ],
        "graphPayload": {
          "kind": "derivative",
          "expr": "4*sqrt(1 - x^2/25)",
          "tangentX": 3,
          "showDerivative": true
        },
        "simple": "Derivando implícitamente la elipse hallamos tangente $3x + 5y = 25$ ($m_t = -3/5$) y normal con pendiente $5/3$, que coincide exactamente con la bisectriz hacia los focos $(-3,0)$ y $(3,0)$.",
        "alternativeMethods": [
          {
            "methodId": "tangente-conicas-desdoblamiento",
            "badge": "Método 2 · Regla de desdoblamiento polar directo",
            "title": "Aplicar $\\frac{xx_0}{a^2} + \\frac{yy_0}{b^2} = 1$ sin derivar",
            "when": "Obtiene la ecuación general $3x + 5y = 25$ en dos segundos.",
            "simple": "Sustituyendo $x_0 = 3, y_0 = 16/5$ en $\\frac{xx_0}{25} + \\frac{yy_0}{16} = 1$ queda directo $3x + 5y = 25$.",
            "steps": [
              "Reemplazamos en la fórmula polar: $\\frac{3x}{25} + \\frac{(16/5)y}{16} = 1 \\implies \\frac{3x}{25} + \\frac{y}{5} = 1$.",
              "Multiplicamos por $25$: $3x + 5y = 25$, de donde $m_t = -\\frac{3}{5}$ y $m_n = \\frac{5}{3}$."
            ],
            "result": "Tangente $3x + 5y = 25$; Normal $m_n = \\frac{5}{3}$"
          },
          {
            "methodId": "derivacion-parametrica-concavidad",
            "badge": "Método 3 · Parametrización trigonométrica de la elipse",
            "title": "Usar $x(t) = 5\\cos t, y(t) = 4\\operatorname{sen} t$ en $\\cos t = \\frac{3}{5}, \\operatorname{sen} t = \\frac{4}{5}$",
            "when": "Conecta cónicas con curvas paramétricas.",
            "simple": "Con el triángulo pitagórico $3\\text{-}4\\text{-}5$, la pendiente paramétrica $-\\frac{4\\cos t}{5\\operatorname{sen} t}$ da inmediatamente $-\\frac{3}{5}$.",
            "steps": [
              "En $P(3, 16/5)$ tenemos $\\cos t = \\frac{3}{5}$ y $\\operatorname{sen} t = \\frac{4}{5}$.",
              "$\\frac{dy}{dx} = \\frac{4\\cos t}{-5\\operatorname{sen} t} = \\frac{4(3/5)}{-5(4/5)} = -\\frac{3}{5}$."
            ],
            "result": "$m_t = -\\frac{3}{5}$, $m_n = \\frac{5}{3}$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Cicloide paramétrica — Pendiente, concavidad y cúspides",
        "methodId": "derivacion-parametrica-concavidad",
        "problem": "Una rueda de radio $a = 2$ rueda sin deslizar generando la cicloide $x(t) = 2(t - \\operatorname{sen} t)$, $y(t) = 2(1 - \\cos t)$ para $t \\in [0, 2\\pi]$. Calcula $\\frac{dy}{dx}$ y $\\frac{d^2y}{dx^2}$ en $t = \\frac{\\pi}{2}$, y determina dónde hay tangente horizontal y cúspides.",
        "steps": [
          {
            "title": "Paso 1: Calcular x'(t), y'(t) y la primera derivada dy/dx",
            "math": "x'(t) = 2(1 - \\cos t), \\; y'(t) = 2\\operatorname{sen} t \\implies \\frac{dy}{dx} = \\frac{\\operatorname{sen} t}{1 - \\cos t} = \\cot\\!\\left(\\frac{t}{2}\\right)",
            "reason": "En $t = \\frac{\\pi}{2}$ obtenemos $m_t = \\frac{1}{1 - 0} = 1$ (la tangente sube a $45^\\circ$)."
          },
          {
            "title": "Paso 2: Calcular la segunda derivada paramétrica d²y/dx²",
            "math": "\\frac{d}{dt}\\left(\\frac{\\operatorname{sen} t}{1 - \\cos t}\\right) = \\frac{\\cos t(1 - \\cos t) - \\operatorname{sen}^2 t}{(1 - \\cos t)^2} = \\frac{-1}{1 - \\cos t} \\implies \\frac{d^2y}{dx^2} = \\frac{-1/(1 - \\cos t)}{2(1 - \\cos t)} = \\frac{-1}{2(1 - \\cos t)^2}",
            "reason": "Dividimos la derivada respecto a $t$ entre $x'(t) = 2(1 - \\cos t)$. En $t = \\frac{\\pi}{2}$ vale $-\\frac{1}{2} < 0$ (cóncava hacia abajo en todo el arco)."
          },
          {
            "title": "Paso 3: Identificar tangente horizontal y cúspides",
            "math": "y'(t) = 0 \\text{ con } x'(t) \\neq 0 \\implies t = \\pi \\text{ (cima } (2\\pi, 4)\\text{)} \\quad ; \\quad x'(t) = y'(t) = 0 \\implies t = 0, 2\\pi \\text{ (cúspides)}",
            "reason": "Cuando $t \\to 0^+$, $\\frac{dy}{dx} = \\cot(t/2) \\to +\\infty$, confirmando tangentes verticales en las cúspides sobre el eje $X$."
          }
        ],
        "simple": "Dividimos $y'/x'$ obteniendo $\\frac{\\operatorname{sen} t}{1 - \\cos t}$ (que en $\\frac{\\pi}{2}$ vale $1$), y al derivar otra vez y dividir entre $x'(t)$ queda $\\frac{-1}{2(1-\\cos t)^2}$ (en $\\frac{\\pi}{2}$ vale $-\\frac{1}{2}$, siempre cóncava hacia abajo).",
        "alternativeMethods": [
          {
            "methodId": "derivacion-parametrica-concavidad",
            "badge": "Método 2 · Fórmula determinante $\\frac{x'y'' - y'x''}{(x')^3}$",
            "title": "Calcular $\\frac{d^2y}{dx^2}$ directamente sin regla del cociente sobre $\\frac{dy}{dx}$",
            "when": "Suele ser más rápido cuando $x''$ y $y''$ son muy cortos.",
            "simple": "Metemos $x', y', x'', y''$ de golpe en el determinante $(x'y'' - y'x'') / (x')^3$.",
            "steps": [
              "Con $x' = 2(1-\\cos t), y' = 2\\operatorname{sen} t, x'' = 2\\operatorname{sen} t, y'' = 2\\cos t$: $x'y'' - y'x'' = 4\\cos t - 4(\\cos^2 t + \\operatorname{sen}^2 t) = -4(1 - \\cos t)$.",
              "Dividiendo entre $(x')^3 = 8(1 - \\cos t)^3$ resulta $\\frac{-4(1-\\cos t)}{8(1-\\cos t)^3} = \\frac{-1}{2(1-\\cos t)^2}$."
            ],
            "result": "$\\frac{dy}{dx} = 1$, $\\frac{d^2y}{dx^2} = -\\frac{1}{2}$ en $t = \\frac{\\pi}{2}$"
          },
          {
            "methodId": "curvatura-radio-osculador",
            "badge": "Método 3 · Curvatura de la cicloide en la cima $t = \\pi$",
            "title": "Hallar el radio osculador en el punto más alto $(2\\pi, 4)$",
            "when": "Muestra que el radio osculador en la cima es exactamente $4a = 8$ (cuatro veces el radio de la rueda).",
            "simple": "En la cima $t = \\pi$, la pendiente es $0$ y $y'' = -\\frac{1}{8}$, luego el radio de curvatura es $R = 8$.",
            "steps": [
              "En $t = \\pi$: $\\frac{dy}{dx} = 0$ y $\\frac{d^2y}{dx^2} = \\frac{-1}{2(1 - (-1))^2} = -\\frac{1}{8}$.",
              "Así $\\kappa(\\pi) = \\frac{1}{8}$ y el radio osculador vale $R = 8 = 4a$."
            ],
            "result": "En la cima $t = \\pi$: $\\kappa = \\frac{1}{8}$, $R = 8$"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Cardioide polar r = 2(1 + cos θ) — Tangentes y ángulo radial ψ",
        "methodId": "tangentes-curvas-polares",
        "problem": "Para la cardioide polar $r(\\theta) = 2(1 + \\cos\\theta)$, determina la pendiente $\\frac{dy}{dx}$ y el ángulo radial $\\psi$ en $\\theta = \\frac{\\pi}{2}$, y encuentra los ángulos donde la cardioide posee tangente horizontal.",
        "steps": [
          {
            "title": "Paso 1: Calcular r(θ) y r'(θ) y evaluar en θ = π/2",
            "math": "r(\\theta) = 2 + 2\\cos\\theta, \\; r'(\\theta) = -2\\operatorname{sen}\\theta \\implies r\\!\\left(\\frac{\\pi}{2}\\right) = 2, \\; r'\\!\\left(\\frac{\\pi}{2}\\right) = -2",
            "reason": "En $\\theta = \\frac{\\pi}{2}$ la curva cruza el eje $Y$ positivo en $(0, 2)$."
          },
          {
            "title": "Paso 2: Evaluar la pendiente dy/dx y el ángulo radial ψ en θ = π/2",
            "math": "\\left.\\frac{dy}{dx}\\right|_{\\theta = \\pi/2} = \\frac{r'\\operatorname{sen}\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\operatorname{sen}\\theta} = \\frac{(-2)(1) + 2(0)}{(-2)(0) - 2(1)} = \\frac{-2}{-2} = 1 \\quad ; \\quad \\tan\\psi = \\frac{r}{r'} = -1 \\implies \\psi = \\frac{3\\pi}{4}",
            "reason": "La tangente en $(0, 2)$ tiene pendiente $1$ ($45^\\circ$ con el eje $X$ y $135^\\circ$ respecto al rayo vertical positivo)."
          },
          {
            "title": "Paso 3: Hallar los puntos de tangente horizontal resolviendo dy/dθ = 0",
            "math": "y(\\theta) = 2(1 + \\cos\\theta)\\operatorname{sen}\\theta = 2\\operatorname{sen}\\theta + \\operatorname{sen}(2\\theta) \\implies y'(\\theta) = 2\\cos\\theta + 2\\cos(2\\theta) = 2(2\\cos\\theta - 1)(\\cos\\theta + 1) = 0",
            "reason": "Da $\\cos\\theta = \\frac{1}{2}$ ($\\theta = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$, tangentes horizontales reales). En $\\theta = \\pi$ también se anula $x'(\\pi) = 0$, formando la cúspide en el origen."
          }
        ],
        "simple": "En $\\theta = \\frac{\\pi}{2}$ sustituimos $r = 2, r' = -2$ en la fórmula polar y obtenemos pendiente $1$ y ángulo $\\psi = 135^\\circ$; resolviendo $y'(\\theta) = 0$ hallamos las dos cimas horizontales en $\\theta = \\frac{\\pi}{3}$ y $\\frac{5\\pi}{3}$.",
        "alternativeMethods": [
          {
            "methodId": "derivacion-parametrica-concavidad",
            "badge": "Método 2 · Derivar directamente x(θ) y y(θ) con ángulo doble",
            "title": "Simplificar $x(\\theta) = 2\\cos\\theta + 2\\cos^2\\theta$, $y(\\theta) = 2\\operatorname{sen}\\theta + \\operatorname{sen}(2\\theta)$",
            "when": "Evita memorizar la fórmula general polar y facilita encontrar ceros de $x'$ y $y'$.",
            "simple": "Al usar $\\operatorname{sen}(2\\theta) = 2\\operatorname{sen}\\theta\\cos\\theta$, las derivadas $x'$ y $y'$ se vuelven súper cortas.",
            "steps": [
              "$x'(\\theta) = -2\\operatorname{sen}\\theta - 2\\operatorname{sen}(2\\theta)$ y $y'(\\theta) = 2\\cos\\theta + 2\\cos(2\\theta)$.",
              "En $\\theta = \\frac{\\pi}{2}$: $x'(\\pi/2) = -2 - 0 = -2$ y $y'(\\pi/2) = 0 - 2 = -2$, luego $\\frac{dy}{dx} = \\frac{-2}{-2} = 1$."
            ],
            "result": "$m_t = 1$ en $\\theta = \\frac{\\pi}{2}$; horizontales en $\\theta = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$"
          },
          {
            "methodId": "tangentes-curvas-polares",
            "badge": "Método 3 · Identidad de ángulo $\\phi = \\theta + \\psi$",
            "title": "Hallar la inclinación de la tangente sumando $\\theta + \\psi$",
            "when": "Excelente atajo geométrico cuando $\\tan\\psi = r/r'$ da un ángulo notable.",
            "simple": "El ángulo de la tangente con el eje $X$ siempre es $\\phi = \\theta + \\psi$.",
            "steps": [
              "Como $\\theta = \\frac{\\pi}{2}$ y $\\psi = \\frac{3\\pi}{4}$, el ángulo de la tangente es $\\phi = \\frac{\\pi}{2} + \\frac{3\\pi}{4} = \\frac{5\\pi}{4}$.",
              "Su pendiente es $\\tan\\left(\\frac{5\\pi}{4}\\right) = 1$."
            ],
            "result": "$m_t = 1$"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Curvatura, circunferencia osculatriz y relación con el foco de la parábola y = x²",
        "methodId": "curvatura-radio-osculador",
        "problem": "Calcula la función de curvatura $\\kappa(x)$ y el radio osculador $R(x)$ de la parábola $y = x^2$. Halla la circunferencia osculatriz en el vértice $(0, 0)$ y compara la curvatura en $(0, 0)$ frente al punto $(1, 1)$.",
        "steps": [
          {
            "title": "Paso 1: Obtener y', y'' y la función de curvatura κ(x)",
            "math": "y' = 2x, \\quad y'' = 2 \\implies \\kappa(x) = \\frac{|2|}{(1 + 4x^2)^{3/2}} = \\frac{2}{(1 + 4x^2)^{3/2}}",
            "reason": "Como $1 + 4x^2 \\ge 1$, la curvatura alcanza su máximo absoluto en el vértice $x = 0$ y tiende a $0$ cuando $|x| \\to \\infty$."
          },
          {
            "title": "Paso 2: Evaluar en el vértice (0, 0) y armar la circunferencia osculatriz",
            "math": "\\kappa(0) = 2, \\; R(0) = \\frac{1}{2}, \\; (X_c, Y_c) = \\left(0, \\frac{1}{2}\\right) \\implies x^2 + \\left(y - \\frac{1}{2}\\right)^2 = \\frac{1}{4}",
            "reason": "Nota geométrica: para $x^2 = 4py$ con $4p = 1$, el foco está en $(0, \\frac{1}{4})$ y el radio osculador en el vértice es exactamente $R = 2p = \\frac{1}{2}$."
          },
          {
            "title": "Paso 3: Comparar con el punto (1, 1)",
            "math": "\\kappa(1) = \\frac{2}{(1 + 4)^{3/2}} = \\frac{2}{5\\sqrt{5}} \\approx 0.1789 \\quad ; \\quad R(1) = \\frac{5\\sqrt{5}}{2} \\approx 5.59",
            "reason": "Al alejarse del vértice hacia $(1, 1)$, la parábola se endereza rápidamente y su radio osculador crece más de $11$ veces."
          }
        ],
        "graphPayload": {
          "kind": "derivative",
          "expr": "x^2",
          "tangentX": 0,
          "showDerivative": true
        },
        "simple": "Para $y = x^2$ resulta $\\kappa(x) = \\frac{2}{(1+4x^2)^{3/2}}$; en el vértice $(0,0)$ tiene su máxima curvatura $\\kappa = 2$ con círculo osculador de radio $\\frac{1}{2}$ centrado en $(0, \\frac{1}{2})$, mientras en $(1,1)$ baja a $\\frac{2}{5\\sqrt{5}}$.",
        "alternativeMethods": [
          {
            "methodId": "evoluta-centro-curvatura",
            "badge": "Método 2 · Evoluta completa de la parábola $y = x^2$",
            "title": "Calcular $(X_c(x), Y_c(x))$ y deducir la parábola semicúbica",
            "when": "Describe cómo se desplaza el centro osculador al recorrer toda la parábola.",
            "simple": "Los centros de curvatura de una parábola dibujan una curva con pico en $(0, \\frac{1}{2})$ llamada parábola semicúbica.",
            "steps": [
              "Sustituimos $y' = 2x, y'' = 2$: $X_c = x - \\frac{2x(1+4x^2)}{2} = -4x^3$ y $Y_c = x^2 + \\frac{1+4x^2}{2} = 3x^2 + \\frac{1}{2}$.",
              "En $x = 0$ da $(0, \\frac{1}{2})$, y en $x = 1$ da $(-4, \\frac{7}{2})$, cuya distancia a $(1, 1)$ es $\\sqrt{25 + 25/4} = \\frac{5\\sqrt{5}}{2} = R(1)$."
            ],
            "result": "Evoluta: $(-4x^3, 3x^2 + \\frac{1}{2})$"
          },
          {
            "methodId": "curvatura-radio-osculador",
            "badge": "Método 3 · Verificación con Maclaurin del círculo osculador",
            "title": "Expandir $y = \\frac{1}{2} - \\sqrt{\\frac{1}{4} - x^2}$ cerca de $x = 0$",
            "when": "Demuestra por qué el círculo de radio $\\frac{1}{2}$ tiene contacto de orden $2$ con $y = x^2$.",
            "simple": "Si expandes la parte baja del círculo de radio $\\frac{1}{2}$ alrededor de $0$, su aproximación cuadrática es exactamente $x^2$.",
            "steps": [
              "Escribimos $y = \\frac{1}{2}\\left(1 - \\sqrt{1 - 4x^2}\\right)$.",
              "Usando $\\sqrt{1 - u} \\approx 1 - \\frac{u}{2}$ con $u = 4x^2$: $y \\approx \\frac{1}{2}\\left(1 - (1 - 2x^2)\\right) = x^2$."
            ],
            "result": "Contacto de orden $2$ verificado: $R(0) = \\frac{1}{2}$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Calcular la segunda derivada paramétrica dividiendo las segundas derivadas: $\\frac{d^2y}{dx^2} \\stackrel{?}{=} \\frac{y''(t)}{x''(t)}$.",
        "correct": "Derivar $\\frac{dy}{dx}$ respecto a $t$ y dividir nuevamente entre $x'(t)$: $\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(dy/dx)}{x'(t)}$.",
        "why": "El operador $\\frac{d}{dx}$ equivale siempre a $\\frac{1}{x'(t)}\\frac{d}{dt}$, tanto en la primera como en la segunda aplicación.",
        "simple": "Jamás dividas $y''$ entre $x''$; siempre vuelve a dividir la derivada de $\\frac{dy}{dx}$ entre $x'(t)$.",
        "methodId": "derivacion-parametrica-concavidad"
      },
      {
        "wrong": "Suponer que la pendiente de una curva polar $r = r(\\theta)$ es simplemente $r'(\\theta)$.",
        "correct": "$r'(\\theta) = \\frac{dr}{d\\theta}$ mide la rapidez de alejamiento radial, NO la pendiente cartesiana $\\frac{dy}{dx} = \\frac{r'\\operatorname{sen}\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\operatorname{sen}\\theta}$.",
        "why": "La pendiente en el plano $XY$ compara cambios en $y = r\\operatorname{sen}\\theta$ frente a cambios en $x = r\\cos\\theta$.",
        "simple": "$r'(\\theta)$ solo dice si te alejas o acercas al origen; la pendiente en el plano siempre usa $x = r\\cos\\theta$ e $y = r\\operatorname{sen}\\theta$.",
        "methodId": "tangentes-curvas-polares"
      },
      {
        "wrong": "Confundir la segunda derivada $y''$ con la curvatura $\\kappa$, olvidando el denominador $[1 + (y')^2]^{3/2}$.",
        "correct": "La curvatura es $\\kappa = \\frac{|y''|}{[1 + (y')^2]^{3/2}}$; solo coincide con $|y''|$ en puntos donde la tangente es horizontal ($y' = 0$).",
        "why": "Si la curva está muy inclinada ($|y'|$ grande), un mismo $y''$ produce mucha menos rotación angular del vector tangente.",
        "simple": "$y''$ solo iguala a la curvatura cuando la curva está plana ($y' = 0$); en cualquier otro punto debes dividir entre $(1 + (y')^2)^{3/2}$.",
        "methodId": "curvatura-radio-osculador"
      }
    ],
    "exercises": [
      {
        "id": "der-6-ex1",
        "level": "basico",
        "statement": "Calcula la pendiente $m_t$ de la recta tangente a la elipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ en el punto $P\\left(3, \\frac{16}{5}\\right)$.",
        "answer": "-3/5",
        "alternatives": ["-0.6", "-3/5"],
        "placeholder": "Ej: -3/5",
        "hints": [
          "Deriva implícitamente: $\\frac{2x}{25} + \\frac{2y}{16}y' = 0$.",
          "Despeja $y' = -\\frac{16x}{25y}$.",
          "Sustituye $x = 3$ e $y = \\frac{16}{5}$."
        ],
        "solutionSteps": [
          "Derivando implícitamente la elipse: $\\frac{dy}{dx} = -\\frac{16x}{25y}$.",
          "Evaluando en $P(3, 16/5)$: $m_t = -\\frac{16(3)}{25(16/5)} = -\\frac{3}{5}$."
        ],
        "reviewTip": "Verifica la cancelación del factor $16$ en numerador y denominador y el signo negativo en el primer cuadrante.",
        "whyCorrect": "¡Exacto! Tanto por derivación implícita como por desdoblamiento polar ($3x + 5y = 25$), la pendiente es $-\\frac{3}{5}$.",
        "methodId": "tangente-conicas-desdoblamiento",
        "hintsByMethod": {
          "tangente-conicas-desdoblamiento": [
            "Aplica el desdoblamiento polar $\\frac{3x}{25} + \\frac{(16/5)y}{16} = 1$.",
            "Simplifica a $3x + 5y = 25$.",
            "Despeja $y$ para leer $m_t = -\\frac{3}{5}$."
          ],
          "derivacion-parametrica-concavidad": [
            "Parametriza como $x = 5\\cos t, y = 4\\operatorname{sen} t$ con $\\cos t = 3/5, \\operatorname{sen} t = 4/5$.",
            "Calcula $\\frac{dy}{dx} = \\frac{4\\cos t}{-5\\operatorname{sen} t} = -\\frac{3}{5}$."
          ]
        }
      },
      {
        "id": "der-6-ex2",
        "level": "basico",
        "statement": "Dada la curva paramétrica $x(t) = t^2 + 1$, $y(t) = t^3 - 3t$, calcula la pendiente $\\frac{dy}{dx}$ en $t = 2$.",
        "answer": "9/4",
        "alternatives": ["2.25", "9/4"],
        "placeholder": "Ej: 9/4",
        "hints": [
          "Calcula $x'(t) = 2t$ y $y'(t) = 3t^2 - 3$.",
          "Aplica $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)} = \\frac{3t^2 - 3}{2t}$.",
          "Sustituye $t = 2$."
        ],
        "solutionSteps": [
          "$x'(t) = 2t$ y $y'(t) = 3t^2 - 3$, de modo que $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t}$.",
          "En $t = 2$: $\\frac{dy}{dx} = \\frac{3(4) - 3}{2(2)} = \\frac{9}{4}$."
        ],
        "reviewTip": "Asegúrate de colocar $y'(t)$ en el numerador y $x'(t)$ en el denominador.",
        "whyCorrect": "¡Muy bien! En $t = 2$, $y'(2) = 9$ y $x'(2) = 4$, dando pendiente $\\frac{9}{4}$.",
        "methodId": "derivacion-parametrica-concavidad",
        "hintsByMethod": {
          "derivacion-parametrica-concavidad": [
            "Deriva cada componente: $x'(t) = 2t$ y $y'(t) = 3t^2 - 3$.",
            "Evalúa en $t = 2$: $x'(2) = 4$ y $y'(2) = 9$.",
            "Divide $\\frac{y'(2)}{x'(2)} = \\frac{9}{4}$."
          ],
          "tangente-conicas-desdoblamiento": [
            "También puedes despejar $t = \\sqrt{x - 1}$ para $t > 0$ y derivar $y = (x-1)^{3/2} - 3(x-1)^{1/2}$.",
            "Evaluando en $x = 5$ ($t = 2$) resulta $\\frac{3}{2}(2) - \\frac{3}{2}(\\frac{1}{2}) = \\frac{9}{4}$."
          ]
        }
      },
      {
        "id": "der-6-ex3",
        "level": "intermedio",
        "statement": "Para la parábola semicúbica paramétrica $x(t) = t^2$, $y(t) = t^3$, calcula la segunda derivada $\\frac{d^2y}{dx^2}$ en $t = 2$.",
        "answer": "3/8",
        "alternatives": ["0.375", "3/8"],
        "placeholder": "Ej: 3/8",
        "hints": [
          "Primero halla $\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3}{2}t$.",
          "Deriva $\\frac{dy}{dx}$ respecto a $t$ (da $\\frac{3}{2}$) y vuelve a dividir entre $x'(t) = 2t$.",
          "Evalúa $\\frac{3}{4t}$ en $t = 2$."
        ],
        "solutionSteps": [
          "Primera derivada: $\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3}{2}t$.",
          "Segunda derivada: $\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(3t/2)}{x'(t)} = \\frac{3/2}{2t} = \\frac{3}{4t}$.",
          "Evaluando en $t = 2$: $\\frac{3}{4(2)} = \\frac{3}{8}$."
        ],
        "reviewTip": "No olvides dividir nuevamente entre $x'(t) = 2t$ después de derivar $\\frac{dy}{dx}$ respecto a $t$.",
        "whyCorrect": "¡Perfecto! Aplicaste con precisión la regla de la segunda derivada paramétrica obteniendo $\\frac{3}{8}$.",
        "methodId": "derivacion-parametrica-concavidad",
        "hintsByMethod": {
          "derivacion-parametrica-concavidad": [
            "Halla $\\frac{dy}{dx} = \\frac{3}{2}t$.",
            "Aplica $\\frac{d^2y}{dx^2} = \\frac{(3t/2)'}{2t} = \\frac{3}{4t}$.",
            "Sustituye $t = 2$ para obtener $\\frac{3}{8}$."
          ],
          "curvatura-radio-osculador": [
            "Usa la fórmula determinante $\\frac{x'y'' - y'x''}{(x')^3}$ con $x' = 2t, y' = 3t^2, x'' = 2, y'' = 6t$.",
            "Obtienes $\\frac{12t^2 - 6t^2}{8t^3} = \\frac{6t^2}{8t^3} = \\frac{3}{4t}$, que en $t = 2$ vale $\\frac{3}{8}$."
          ]
        }
      },
      {
        "id": "der-6-ex4",
        "level": "intermedio",
        "statement": "Calcula la curvatura $\\kappa$ de la parábola $y = 2x^2$ en su vértice $(0, 0)$.",
        "answer": "4",
        "alternatives": ["4", "4.0"],
        "placeholder": "Ej: 4",
        "hints": [
          "Calcula $y'(x) = 4x$ y $y''(x) = 4$.",
          "Evalúa en $x = 0$: $y'(0) = 0$ y $y''(0) = 4$.",
          "Sustituye en $\\kappa = \\frac{|y''|}{[1 + (y')^2]^{3/2}}$."
        ],
        "solutionSteps": [
          "Tenemos $y' = 4x$ y $y'' = 4$, así que en $x = 0$: $y'(0) = 0$ y $y''(0) = 4$.",
          "Por fórmula de curvatura: $\\kappa(0) = \\frac{|4|}{(1 + 0^2)^{3/2}} = 4$ (radio osculador $R = \\frac{1}{4}$)."
        ],
        "reviewTip": "En el vértice de cualquier parábola vertical $y = ax^2$, la curvatura es siempre $|2a|$.",
        "whyCorrect": "¡Correcto! En el vértice $y'(0) = 0$, así que la curvatura coincide con $|y''(0)| = 4$.",
        "methodId": "curvatura-radio-osculador",
        "hintsByMethod": {
          "curvatura-radio-osculador": [
            "Deriva dos veces: $y' = 4x$, $y'' = 4$.",
            "En $x = 0$ el denominador $(1 + 0)^{3/2}$ vale $1$.",
            "Concluye $\\kappa(0) = 4$."
          ],
          "evoluta-centro-curvatura": [
            "Recuerda que $y = 2x^2 \\iff x^2 = \\frac{1}{2}y$, luego $4p = \\frac{1}{2} \\implies p = \\frac{1}{8}$.",
            "El radio osculador en el vértice de toda parábola es $R = 2p = \\frac{1}{4}$, luego $\\kappa = \\frac{1}{R} = 4$."
          ]
        }
      },
      {
        "id": "der-6-ex5",
        "level": "avanzado",
        "statement": "Para la cardioide polar $r(\\theta) = 1 + \\cos\\theta$, calcula la pendiente cartesiana $\\frac{dy}{dx}$ en $\\theta = \\frac{\\pi}{2}$.",
        "answer": "1",
        "alternatives": ["1", "1.0"],
        "placeholder": "Ej: 1",
        "hints": [
          "Calcula $r(\\pi/2) = 1$ y $r'(\\theta) = -\\operatorname{sen}\\theta \\implies r'(\\pi/2) = -1$.",
          "Sustituye en $\\frac{dy}{dx} = \\frac{r'\\operatorname{sen}\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\operatorname{sen}\\theta}$.",
          "Recuerda que $\\operatorname{sen}(\\pi/2) = 1$ y $\\cos(\\pi/2) = 0$."
        ],
        "solutionSteps": [
          "En $\\theta = \\frac{\\pi}{2}$: $r = 1$, $r' = -1$, $\\operatorname{sen}\\theta = 1$, $\\cos\\theta = 0$.",
          "Sustituimos en la fórmula polar: $\\frac{dy}{dx} = \\frac{(-1)(1) + (1)(0)}{(-1)(0) - (1)(1)} = \\frac{-1}{-1} = 1$."
        ],
        "reviewTip": "Verifica los signos del denominador $r'\\cos\\theta - r\\operatorname{sen}\\theta$; en $\\pi/2$ ambos términos dan $-1$ arriba y $-1$ abajo.",
        "whyCorrect": "¡Excelente! La recta tangente en el punto $(0, 1)$ de la cardioide sube con pendiente exacta $m_t = 1$.",
        "methodId": "tangentes-curvas-polares",
        "hintsByMethod": {
          "tangentes-curvas-polares": [
            "Evalúa $r(\\pi/2) = 1$ y $r'(\\pi/2) = -1$.",
            "Aplica $\\frac{dy}{dx} = \\frac{r'\\operatorname{sen}\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\operatorname{sen}\\theta}$.",
            "Simplifica $\\frac{-1}{-1} = 1$."
          ],
          "derivacion-parametrica-concavidad": [
            "Escribe $x(\\theta) = \\cos\\theta + \\cos^2\\theta$ e $y(\\theta) = \\operatorname{sen}\\theta + \\operatorname{sen}\\theta\\cos\\theta$.",
            "Deriva respecto a $\\theta$ y evalúa en $\\pi/2$: $y'(\\pi/2) = -1$ y $x'(\\pi/2) = -1$, luego $\\frac{dy}{dx} = 1$."
          ]
        }
      },
      {
        "id": "der-6-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula la pendiente $m_t$ de la recta tangente a $x^2 - y^2 = 7$ en $(4, 3)$.",
        "answer": "4/3",
        "alternatives": [
          "4/3",
          "1.3333"
        ],
        "placeholder": "Ej: 4/3",
        "whyCorrect": "Por desdoblamiento, la tangente en $(4, 3)$ es $4x - 3y = 7 \\implies y = \\frac{4}{3}x - \\frac{7}{3}$, cuya pendiente es $\\frac{4}{3}$.",
        "reviewTip": "Verifica que $(4, 3)$ pertenece a la hipérbola ($16 - 9 = 7$) y despeja $y'$ en $2x - 2y\\,y' = 0$ o usa $x_0 x - y_0 y = 7$.",
        "hints": [
          "Aplica la regla de desdoblamiento en $x^2 - y^2 = 7$: sustituye $x^2 \\to x_0 x$ e $y^2 \\to y_0 y$.",
          "Con $(x_0, y_0) = (4, 3)$ obtienes la recta tangente $4x - 3y = 7$.",
          "Despeja $y$ para leer directamente la pendiente $m_t = \\frac{4}{3}$."
        ],
        "solutionSteps": [
          "Confirmamos que $(4, 3)$ está sobre la hipérbola: $4^2 - 3^2 = 16 - 9 = 7$.",
          "Aplicamos desdoblamiento en $(4, 3)$: $4x - 3y = 7$.",
          "Despejamos $y = \\frac{4}{3}x - \\frac{7}{3}$, de donde $m_t = \\frac{4}{3}$."
        ],
        "methodId": "tangente-conicas-desdoblamiento",
        "hintsByMethod": {
          "tangente-conicas-desdoblamiento": [
            "Aplica la regla de desdoblamiento en $x^2 - y^2 = 7$: sustituye $x^2 \\to x_0 x$ e $y^2 \\to y_0 y$.",
            "Con $(x_0, y_0) = (4, 3)$ obtienes la recta tangente $4x - 3y = 7$.",
            "Despeja $y$ para leer directamente la pendiente $m_t = \\frac{4}{3}$."
          ],
          "angulo-entre-curvas-ortogonales": [
            "Deriva implícitamente $x^2 - y^2 = 7$ para obtener $2x - 2y\\,y' = 0$.",
            "Despeja la pendiente tangente general: $m_t = y' = \\frac{x}{y}$.",
            "Evalúa en $(4, 3)$: $m_t = \\frac{4}{3}$."
          ]
        }
      },
      {
        "id": "der-6-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Para $x(t) = t^2 - 1$, $y(t) = t^3 + 3t$, calcula $\\frac{dy}{dx}$ en $t = 1$.",
        "answer": "3",
        "alternatives": [
          "3",
          "3.0"
        ],
        "placeholder": "Ej: 3",
        "whyCorrect": "Con $x'(t) = 2t$ e $y'(t) = 3t^2 + 3$, en $t = 1$ resulta $\\frac{dy}{dx} = \\frac{y'(1)}{x'(1)} = \\frac{6}{2} = 3$.",
        "reviewTip": "En curvas paramétricas, la pendiente siempre coloca $y'(t)$ en el numerador y $x'(t)$ en el denominador.",
        "hints": [
          "Deriva ambas componentes respecto al parámetro $t$: $x'(t) = 2t$ e $y'(t) = 3t^2 + 3$.",
          "Aplica la fórmula paramétrica $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$.",
          "Evalúa en $t = 1$: $\\frac{3(1)^2 + 3}{2(1)}$."
        ],
        "solutionSteps": [
          "Calculamos las derivadas paramétricas: $x'(t) = 2t$ y $y'(t) = 3t^2 + 3$.",
          "Formamos el cociente: $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)} = \\frac{3t^2 + 3}{2t}$.",
          "Evaluamos en $t = 1$: $\\left.\\frac{dy}{dx}\\right|_{t=1} = \\frac{3 + 3}{2} = \\frac{6}{2} = 3$."
        ],
        "methodId": "derivacion-parametrica-concavidad",
        "hintsByMethod": {
          "derivacion-parametrica-concavidad": [
            "Deriva ambas componentes respecto al parámetro $t$: $x'(t) = 2t$ e $y'(t) = 3t^2 + 3$.",
            "Aplica la fórmula paramétrica $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$.",
            "Evalúa en $t = 1$: $\\frac{6}{2} = 3$."
          ],
          "curvatura-radio-osculador": [
            "Calcula el vector tangente $(x'(t), y'(t)) = (2t, 3t^2 + 3)$.",
            "Evalúa el vector tangente en $t = 1$: $(2, 6)$.",
            "La pendiente de la dirección tangente es el cociente de sus componentes: $\\frac{6}{2} = 3$."
          ]
        }
      },
      {
        "id": "der-6-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula el radio de curvatura $R = \\frac{1}{\\kappa}$ de $y = \\frac{x^2}{4}$ en $(0, 0)$.",
        "answer": "2",
        "alternatives": [
          "2",
          "2.0"
        ],
        "placeholder": "Ej: 2",
        "whyCorrect": "En $x = 0$ se tiene $y'(0) = 0$ y $y''(0) = \\frac{1}{2}$, luego $\\kappa = \\frac{1/2}{(1 + 0)^{3/2}} = \\frac{1}{2}$ y $R = \\frac{1}{\\kappa} = 2$.",
        "reviewTip": "No confundas la curvatura $\\kappa = \\frac{|y''|}{(1 + (y')^2)^{3/2}}$ con el radio de curvatura $R = \\frac{1}{\\kappa}$.",
        "hints": [
          "Calcula la primera y segunda derivada: $y'(x) = \\frac{x}{2}$ y $y''(x) = \\frac{1}{2}$.",
          "Evalúa la curvatura en $x = 0$: $\\kappa = \\frac{|y''(0)|}{(1 + [y'(0)]^2)^{3/2}} = \\frac{1/2}{1}$.",
          "Invierte la curvatura para obtener el radio de curvatura: $R = \\frac{1}{\\kappa}$."
        ],
        "solutionSteps": [
          "Calculamos las derivadas de $y = \\frac{x^2}{4}$: $y'(x) = \\frac{x}{2}$ y $y''(x) = \\frac{1}{2}$.",
          "Evaluamos la curvatura en $(0, 0)$: $\\kappa(0) = \\frac{|1/2|}{(1 + 0^2)^{3/2}} = \\frac{1}{2}$.",
          "Hallamos el radio de curvatura: $R = \\frac{1}{\\kappa(0)} = \\frac{1}{1/2} = 2$."
        ],
        "methodId": "curvatura-radio-osculador",
        "hintsByMethod": {
          "curvatura-radio-osculador": [
            "Calcula $y'(x) = \\frac{x}{2}$ y $y''(x) = \\frac{1}{2}$.",
            "Sustituye en $\\kappa(0) = \\frac{|y''(0)|}{(1 + [y'(0)]^2)^{3/2}} = \\frac{1}{2}$.",
            "Calcula el recíproco $R = \\frac{1}{\\kappa(0)} = 2$."
          ],
          "evoluta-centro-curvatura": [
            "En el vértice $(0, 0)$ la normal es vertical y el centro de curvatura es $(0, 1/y''(0))$.",
            "Como $y''(0) = \\frac{1}{2}$, el centro de curvatura está en $(0, 2)$.",
            "La distancia desde $(0, 0)$ al centro $(0, 2)$ es el radio de curvatura $R = 2$."
          ]
        }
      },
      {
        "id": "der-6-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "angulo-entre-curvas-ortogonales",
        "statement": "Calcula $\\tan(\\theta)$, donde $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$ es el ángulo agudo de intersección entre las parábolas $y = x^2$ y $y = 2 - x^2$ en el punto $(1, 1)$.",
        "placeholder": "Ej: 4/3",
        "answer": "4/3",
        "alternatives": [
          "4/3",
          "1.3333"
        ],
        "hints": [
          "Calcula las pendientes tangentes $m_1$ y $m_2$ de cada parábola en $x = 1$.",
          "Obtienes $m_1 = 2(1) = 2$ y $m_2 = -2(1) = -2$.",
          "Aplica la fórmula del ángulo agudo entre rectas tangentes: $\\tan(\\theta) = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$."
        ],
        "hintsByMethod": {
          "angulo-entre-curvas-ortogonales": [
            "Deriva ambas curvas en $x = 1$: $m_1 = 2x|_{x=1} = 2$ y $m_2 = -2x|_{x=1} = -2$.",
            "Comprueba que $1 + m_1 m_2 = 1 + (2)(-2) = -3 \\neq 0$ (no son ortogonales).",
            "Evalúa $\\tan(\\theta) = \\left|\\dfrac{2 - (-2)}{1 + (2)(-2)}\\right| = \\left|\\dfrac{4}{-3}\\right| = \\dfrac{4}{3}$."
          ],
          "tangente-conicas-desdoblamiento": [
            "Halla las rectas tangentes en $(1, 1)$: para $y = x^2$ es $y = 2x - 1$ ($m_1 = 2$) y para $y = 2 - x^2$ es $y = -2x + 3$ ($m_2 = -2$).",
            "El ángulo agudo entre las curvas es el ángulo agudo entre sus rectas tangentes.",
            "Calcula $\\left|\\frac{2 - (-2)}{1 + 2(-2)}\\right| = \\frac{4}{3}$."
          ]
        },
        "solutionSteps": [
          "Verificamos que $(1, 1)$ pertenece a ambas curvas: $1^2 = 1$ y $2 - 1^2 = 1$.",
          "Calculamos las pendientes de las rectas tangentes en $x = 1$: $m_1 = \\left.\\frac{d}{dx}(x^2)\\right|_{x=1} = 2$ y $m_2 = \\left.\\frac{d}{dx}(2 - x^2)\\right|_{x=1} = -2$.",
          "Aplicamos la fórmula para el ángulo agudo $\\theta$ ($\\because 1 + m_1 m_2 = -3 \\neq 0$): $\\tan(\\theta) = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right| = \\left|\\dfrac{2 - (-2)}{1 + (2)(-2)}\\right| = \\left|\\dfrac{4}{-3}\\right| = \\dfrac{4}{3}$. $\\therefore \\tan(\\theta) = \\dfrac{4}{3}$. $\\blacksquare$"
        ],
        "whyCorrect": "Las pendientes en $(1, 1)$ son $m_1 = 2$ y $m_2 = -2$, por lo que $\\tan(\\theta) = \\left|\\frac{2 - (-2)}{1 - 4}\\right| = \\frac{4}{3}$.",
        "reviewTip": "No olvides el valor absoluto en $\\tan(\\theta) = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$ cuando se pide el ángulo agudo entre dos curvas."
      },
      {
        "id": "der-6-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "evoluta-centro-curvatura",
        "statement": "Para la parábola $y = \\dfrac{x^2}{2}$, calcula la coordenada $y_c$ del **centro de curvatura** correspondiente al punto $P\\!\\left(1, \\dfrac{1}{2}\\right)$.",
        "placeholder": "Ej: 5/2",
        "answer": "5/2",
        "alternatives": [
          "5/2",
          "2.5"
        ],
        "hints": [
          "Calcula la primera y segunda derivada de $y = \\frac{x^2}{2}$ y evalúalas en $x = 1$.",
          "Recuerda la fórmula de la ordenada del centro de curvatura (evoluta): $y_c = y + \\dfrac{1 + (y')^2}{y''}$ (válida cuando $y'' \\neq 0$).",
          "Sustituye $y = \\frac{1}{2}$, $y' = 1$ y $y'' = 1$ para calcular $y_c$."
        ],
        "hintsByMethod": {
          "evoluta-centro-curvatura": [
            "Evalúa en $x = 1$: $y(1) = \\frac{1}{2}$, $y'(1) = 1$ y $y''(1) = 1 \\neq 0$.",
            "Aplica la fórmula del centro de curvatura: $y_c = y + \\dfrac{1 + (y')^2}{y''}$.",
            "Calcula $y_c = \\frac{1}{2} + \\frac{1 + 1^2}{1} = \\frac{1}{2} + 2 = \\frac{5}{2}$."
          ],
          "curvatura-radio-osculador": [
            "Calcula el radio de curvatura $R = \\frac{(1 + (y')^2)^{3/2}}{|y''|} = (2)^{3/2} = 2\\sqrt{2}$.",
            "El vector normal unitario hacia la concavidad en $(1, 1/2)$ es $\\mathbf{N} = \\frac{1}{\\sqrt{2}}\\langle -1, 1 \\rangle$.",
            "Desplázate $R\\mathbf{N}$ desde $P$: $y_c = \\frac{1}{2} + (2\\sqrt{2})\\left(\\frac{1}{\\sqrt{2}}\\right) = \\frac{5}{2}$."
          ]
        },
        "solutionSteps": [
          "Derivamos $y = \\frac{x^2}{2}$ dos veces: $y' = x$ y $y'' = 1$. En $x = 1$ tenemos $y(1) = \\frac{1}{2}$, $y'(1) = 1$ y $y''(1) = 1 \\neq 0$.",
          "Aplicamos la fórmula de la ordenada del centro de curvatura de una curva cartesiana $y = f(x)$: $y_c = y + \\dfrac{1 + (y')^2}{y''}$.",
          "Sustituimos los valores en $x = 1$: $y_c = \\dfrac{1}{2} + \\dfrac{1 + 1^2}{1} = \\dfrac{1}{2} + 2 = \\dfrac{5}{2}$. $\\therefore y_c = \\dfrac{5}{2}$. $\\blacksquare$"
        ],
        "whyCorrect": "En $(1, \\frac{1}{2})$ se tiene $y' = 1$ y $y'' = 1$, por lo que $y_c = \\frac{1}{2} + \\frac{1 + 1^2}{1} = \\frac{5}{2}$.",
        "reviewTip": "El centro de curvatura $(x_c, y_c)$ es el centro de la circunferencia osculadora: $(x_c, y_c) = \\left(x - \\frac{y'(1+(y')^2)}{y''},\\; y + \\frac{1+(y')^2}{y''}\\right)$."
      }
    ],
    "quiz": [
      {
        "methodId": "tangente-conicas-desdoblamiento",
        "question": "Por la regla de desdoblamiento polar, ¿cuál es la ecuación de la recta tangente a la hipérbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ en un punto $P(x_0, y_0)$ sobre ella?",
        "options": [
          "$\\frac{x x_0}{9} + \\frac{y y_0}{16} = 1$",
          "$\\frac{x x_0}{9} - \\frac{y y_0}{16} = 1$",
          "$\\frac{x_0^2}{9} - \\frac{y_0^2}{16} = x - y$",
          "$16x x_0 - 9y y_0 = 0$"
        ],
        "correctIndex": 1,
        "explanation": "Al sustituir $x^2 \\to xx_0$ y $y^2 \\to yy_0$ en la ecuación de la hipérbola resulta $\\frac{xx_0}{9} - \\frac{yy_0}{16} = 1$."
      },
      {
        "methodId": "derivacion-parametrica-concavidad",
        "question": "En una curva paramétrica $(x(t), y(t))$ con $x'(t) \\neq 0$, ¿cuál expresión calcula correctamente la segunda derivada $\\frac{d^2y}{dx^2}$?",
        "options": [
          "$\\frac{y''(t)}{x''(t)}$",
          "$\\frac{y''(t)}{x'(t)}$",
          "$\\frac{\\frac{d}{dt}(dy/dx)}{x'(t)}$",
          "$\\frac{x'(t)}{y''(t)}$"
        ],
        "correctIndex": 2,
        "explanation": "Por regla de la cadena, $\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right) = \\frac{\\frac{d}{dt}(dy/dx)}{dx/dt} = \\frac{\\frac{d}{dt}(dy/dx)}{x'(t)}$."
      },
      {
        "methodId": "tangentes-curvas-polares",
        "question": "Si una curva polar $r = r(\\theta)$ cumple $r(\\theta_0) = 0$ y $r'(\\theta_0) \\neq 0$, ¿qué representa geométricamente la recta $\\theta = \\theta_0$?",
        "options": [
          "Una asíntota horizontal de la curva",
          "Una recta tangente a la curva en el polo (origen)",
          "La circunferencia osculatriz de la curva",
          "Una recta normal que nunca toca el origen"
        ],
        "correctIndex": 1,
        "explanation": "Cuando $r(\\theta_0) = 0$ y $r'(\\theta_0) \\neq 0$, $\\frac{dy}{dx} = \\frac{r'\\operatorname{sen}\\theta_0}{r'\\cos\\theta_0} = \\tan\\theta_0$, por lo que el rayo $\\theta = \\theta_0$ es tangente en el origen."
      },
      {
        "methodId": "curvatura-radio-osculador",
        "question": "¿Cuál es la curvatura $\\kappa$ de una circunferencia de radio $a = 5$ en cualquiera de sus puntos?",
        "options": [
          "$5$",
          "$25$",
          "$\\frac{1}{5}$",
          "$0$"
        ],
        "correctIndex": 2,
        "explanation": "Toda circunferencia de radio $a$ tiene curvatura constante $\\kappa = \\frac{1}{a} = \\frac{1}{5}$."
      },
      {
        "methodId": "angulo-entre-curvas-ortogonales",
        "question": "Si una elipse y una hipérbola comparten los mismos dos focos (cónicas confocales), ¿bajo qué ángulo se cruzan en cualquier punto de intersección?",
        "options": [
          "$30^\\circ$",
          "$45^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$ (son ortogonales)"
        ],
        "correctIndex": 3,
        "explanation": "Las familias de elipses e hipérbolas confocales son trayectorias ortogonales: en todo cruce la tangente de una es normal a la otra ($m_1 m_2 = -1$)."
      }
    ]
  });
})(window.MatInteractiva);
