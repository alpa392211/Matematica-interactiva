/* ==========================================================================
   MATETIC - Tema Autónomo: Derivadas — Concepto de Derivada, Definición por Límites, Recta Tangente y Razón de Cambio
   Archivo: js/data/topics/der-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('derivadas', {
  "id": "der-1",
  "title": "Concepto de Derivada, Definición por Límites, Recta Tangente y Razón de Cambio",
  "summary": "Cociente incremental de diferencias (Fermat, Newton y Leibniz), paso de recta secante a recta tangente, velocidad instantánea y derivabilidad.",
  "graphPreset": "0.5*x^2",
  "interactiveGraph": {
    "mode": "derivatives",
    "title": "Laboratorio Geométrico: De la Recta Secante a la Recta Tangente",
    "description": "Mueve el punto de tangencia x₀ sobre la curva (o arrástralo directamente en el lienzo) y reduce el incremento h → 0 para observar cómo la recta secante converge hacia la recta tangente.",
    "fn": "0.5*x^2",
    "x0": 1.5,
    "h": 1.2,
    "xDomain": [
      -4,
      5
    ],
    "yDomain": [
      -3,
      9
    ],
    "presets": [
      {
        "label": "Parábola: 0.5x²",
        "fn": "0.5*x^2",
        "x0": 1.5,
        "h": 1.2
      },
      {
        "label": "Cúbica: x³ - 3x",
        "fn": "x^3 - 3*x",
        "x0": 1.2,
        "h": 0.8
      },
      {
        "label": "Sinusoidal: 2·sen(x)",
        "fn": "2*sin(x)",
        "x0": 0.8,
        "h": 1
      },
      {
        "label": "Continua no derivable: |x| (x₀=0)",
        "fn": "abs(x)",
        "x0": 0,
        "h": 0.8
      }
    ]
  },
  "demoAnimations": [
    "der-razon-promedio",
    "der-secante-tangente",
    "der-velocidad-instantanea",
    "der-no-derivable"
  ],
  "theory": {
    "intro": [
      "El **Cálculo Diferencial** nace de dos problemas clásicos fundamentales: el problema geométrico de trazar la **recta tangente** a una curva en un punto dado (estudiado por Pierre de Fermat y Gottfried Wilhelm Leibniz) y el problema físico de determinar la **velocidad instantánea** de un cuerpo en movimiento no uniforme (estudiado por Isaac Newton).",
      "Ambos problemas conducen exactamente al mismo concepto matemático: la **derivada de una función**. La derivada $f'(x)$ cuantifica la sensibilidad o **razón de cambio instantánea** de la variable dependiente $y = f(x)$ respecto a un cambio infinitesimal en la variable independiente $x$."
    ],
    "prerequisites": [
      "Evaluación de funciones en expresiones algebraicas compuestas como $f(x + h)$ y desarrollo de binomios $(x+h)^2 = x^2 + 2xh + h^2$.",
      "Cálculo de la pendiente de una recta que pasa por dos puntos: $m = \\frac{y_2 - y_1}{x_2 - x_1}$.",
      "Resolución de límites indeterminados de la forma $\\frac{0}{0}$ mediante factorización y racionalización."
    ],
    "detailedExplanation": [
      "**1. Razón de cambio promedio vs. instantánea y unidades:** Si $y = f(x)$ varía desde $x_0$ hasta $x_0 + h$ ($h \\neq 0$), el cambio en la variable independiente es $\\Delta x = h$ y la variación de la función es $\\Delta y = f(x_0 + h) - f(x_0)$. El cociente $\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_0 + h) - f(x_0)}{h}$ se llama **cociente incremental** o **razón de cambio promedio** en el intervalo entre $x_0$ y $x_0 + h$, y posee las unidades de medida $\\frac{\\text{unidades de } y}{\\text{unidades de } x}$. Al tomar el límite cuando $h \\to 0$ (si existe y es finito), se obtiene la **razón de cambio instantánea** $f'(x_0)$.",
      "**2. Aplicaciones interdisciplinarias (Física, Economía, Biología, Química y Geometría):** En **Física**, si $s(t)$ es la posición en metros y $t$ el tiempo en segundos, $v(t) = s'(t)$ es la **velocidad instantánea** (en $\\text{m/s}$) y $a(t) = v'(t) = s''(t)$ es la **aceleración instantánea** (en $\\text{m/s}^2$). En **Economía**, si $C(q)$ es el costo total de producir $q$ artículos e $I(q)$ el ingreso, $C'(q)$ es el **costo marginal** e $I'(q)$ el **ingreso marginal** (aproximan el costo e ingreso de producir una unidad adicional en $\\text{USD}/\\text{unidad}$). En **Biología y Química**, $P'(t)$ mide la tasa instantánea de crecimiento de una población (individuos/hora) y $[A]'(t)$ la velocidad instantánea de reacción química ($\\text{mol}/(\\text{L}\\cdot\\text{s})$). En **Geometría**, para un círculo de área $A(r) = \\pi r^2$, su derivada $A'(r) = 2\\pi r$ es justamente la longitud de la circunferencia.",
      "**3. Definición formal en un punto (formas equivalentes) y derivadas laterales:** Sea $f$ definida en un entorno abierto de $a$. Decimos que $f$ es **derivable en $a$** si existe y es finito cualquiera de los dos límites equivalentes (relacionados por $x = a + h$): $$f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h} = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$$ Definimos además las **derivadas laterales** por izquierda y por derecha: $$f'_-(a) = \\lim_{h \\to 0^-} \\frac{f(a+h)-f(a)}{h} \\quad ; \\quad f'_+(a) = \\lim_{h \\to 0^+} \\frac{f(a+h)-f(a)}{h}$$ Una función es derivable en $a$ **si y solo si** ambas derivadas laterales existen, son finitas e iguales: $f'_-(a) = f'_+(a)$.",
      "**4. La función derivada, dominio de $f'$, notaciones y órdenes superiores:** Al variar $x$ en todos los puntos donde el límite existe y es finito, $x \\mapsto f'(x)$ define una nueva función llamada **función derivada**, cuyo dominio satisface siempre $\\operatorname{Dom}(f') \\subseteq \\operatorname{Dom}(f)$ (por ejemplo, para $f(x) = \\sqrt{x}$, $\\operatorname{Dom}(f) = [0, \\infty)$, mientras que $\\operatorname{Dom}(f') = (0, \\infty)$ pues la tangente en $x = 0$ es vertical). En cálculo universitario conviven cuatro notaciones complementarias: **Lagrange** $f'(x)$ (práctica para evaluar en un punto $f'(a)$), **Leibniz** $\\frac{dy}{dx}$ o $\\left.\\frac{df}{dx}\\right|_{x=a}$ (explicita variables, unidades y regla de la cadena), **Newton** $\\dot{y}$ (derivadas temporales en física) y **Cauchy** $Df(x)$ (enfoque de operador lineal). Derivando sucesivamente se obtienen las **derivadas de orden superior**: $f''(x) = \\frac{d^2y}{dx^2}$, $f'''(x)$, $\\dots$, $f^{(n)}(x) = \\frac{d^ny}{dx^n}$.",
      "**5. Recta tangente, recta normal, aproximación lineal y diferencial:** Geométricamente, el cociente incremental es la pendiente de la **recta secante** por $P(a, f(a))$ y $Q(a+h, f(a+h))$. Si $f$ es derivable en $a$, la **recta tangente** en $P$ es $y = f(a) + f'(a)(x - a)$. La **recta normal** es la perpendicular a la tangente en $P$: si $f'(a) \\neq 0$, su ecuación es $y = f(a) - \\frac{1}{f'(a)}(x - a)$ (y si $f'(a) = 0$, la normal es vertical $x = a$). Para $x$ cercano a $a$, la función $L(x) = f(a) + f'(a)(x - a)$ constituye la **aproximación lineal** o linealización de $f$ en $a$, mientras que $dy = f'(x)\\,dx$ es el **diferencial** que aproxima al incremento exacto $\\Delta y = f(x+dx) - f(x)$."
    ],
    "concepts": [
      {
        "title": "1. Definición de la Derivada mediante Límites (h → 0 y x → a)",
        "body": "Para cualquier punto $x$ donde el límite exista y sea finito: $$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$ De manera equivalente en un punto específico $a$ (con $x = a + h$): $$f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$$ En un extremo cerrado $[a, b]$, solo se exigen las derivadas laterales correspondientes $f'_+(a)$ y $f'_-(b)$.",
        "simple": "Las dos definiciones son exactamente la misma pendiente: en una llamas $h$ a la separación horizontal ($x+h$ menos $x$), y en la otra llamas $t$ al segundo punto ($t$ menos $x$)."
      },
      {
        "title": "2. Recta Tangente, Recta Normal y Diferencial dy",
        "body": "En $(a, f(a))$ con $f$ derivable: **Recta Tangente:** $L(x) = f(a) + f'(a)(x - a)$ (mejor aproximación afín local). **Recta Normal:** $y - f(a) = -\\frac{1}{f'(a)}(x - a)$ si $f'(a) \\neq 0$. **Diferencial:** $dy = f'(a)\\,dx \\approx \\Delta y$.",
        "simple": "La tangente copia la inclinación exacta de la curva en un punto y sirve como \"zoom plano\" (aproximación lineal) cerca de ese punto; la normal es la línea perpendicular a $90^\\circ$."
      },
      {
        "title": "3. Dominio de f' y Derivadas de Orden Superior",
        "body": "Siempre se cumple $\\operatorname{Dom}(f') \\subseteq \\operatorname{Dom}(f)$. Por ejemplo, $f(x) = \\sqrt{x}$ es continua en $x=0$, pero $f'(x) = \\frac{1}{2\\sqrt{x}}$ solo existe para $x > 0$. La segunda derivada $f''(x) = \\frac{d^2y}{dx^2}$ mide la rapidez de cambio de la pendiente (aceleración en cinemática y concavidad en geometría).",
        "simple": "El dominio de $f'$ suele ser igual o más chico que el de $f$ (por ejemplo en $\\sqrt{x}$, en $x=0$ existe $\\sqrt{0}=0$ pero la pendiente se vuelve vertical y no existe derivada)."
      },
      {
        "title": "4. Catálogo Completo de No Derivabilidad (4 Casos)",
        "body": "Una función deja de ser derivable en $x = a$ en cuatro situaciones prototípicas: **(1) Punto anguloso:** continua pero con derivadas laterales finitas distintas, como $f(x) = |x|$ en $0$ ($f'_-(0) = -1 \\neq +1 = f'_+(0)$); **(2) Cúspide:** continua con cocientes laterales que divergen con signos opuestos ($-\\infty$ y $+\\infty$), como $f(x) = x^{2/3}$ en $0$; **(3) Tangente vertical:** continua con límite del cociente incremental $+\\infty$ o $-\\infty$, como $f(x) = \\sqrt[3]{x}$ en $0$; y **(4) Discontinuidad:** toda función discontinua en $a$ (como una función escalón o con hueco/salto) es automáticamente no derivable en $a$.",
        "graphLabel": "Ver |x| en graficador",
        "graphPayload": {
          "kind": "derivative",
          "expr": "abs(x)",
          "tangentX": 0,
          "showDerivative": true
        },
        "simple": "La curva falla al derivar en cuatro escenarios visuales claros: esquina puntiaguda, pico afilado hacia infinito, corte/salto de la gráfica o pared vertical."
      },
      {
        "title": "5. Prototipos Derivados Desde la Definición (Resumen)",
        "body": "Aplicando $\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$ se demuestran las derivadas elementales: $(c)' = 0$; $(x)' = 1$; $(x^2)' = 2x$; $(x^n)' = nx^{n-1}$ ($n \\in \\mathbb{N}$ por binomio); $\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}$ ($x \\neq 0$); $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$ ($x > 0$); $(\\text{sen}\\,x)' = \\cos x$ (radianes); $(e^x)' = e^x$.",
        "simple": "Si aprendes los resultados prototipo de derivar desde cero ($x^n, \\sqrt{x}, 1/x, \\operatorname{sen} x, e^x$), entenderás de dónde sale todo el formulario rápido."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema Fundamental",
        "title": "Derivabilidad en un punto implica Continuidad en ese punto",
        "hypothesis": "$f$ está definida en un entorno abierto de $a$ y es derivable en $x = a$ (es decir, $f'(a) = \\lim_{x \\to a} \\frac{f(x)-f(a)}{x-a}$ existe y es finito).",
        "statement": "Entonces $f$ es necesariamente **continua en $x = a$**, es decir, $\\lim_{x \\to a} f(x) = f(a)$.",
        "proofSteps": [
          "Para todo $x \\neq a$ en el entorno de $a$, escribimos la identidad algebraica: $f(x) - f(a) = \\frac{f(x) - f(a)}{x - a} \\cdot (x - a)$.",
          "Tomamos límite cuando $x \\to a$ en ambos miembros. Por hipótesis, $\\lim_{x \\to a} \\frac{f(x)-f(a)}{x-a} = f'(a) \\in \\mathbb{R}$ existe, y claramente $\\lim_{x \\to a} (x - a) = 0$.",
          "Por el teorema del límite del producto (ambos límites existen y son finitos): $\\lim_{x \\to a} [f(x) - f(a)] = f'(a) \\cdot 0 = 0$.",
          "Sumando $f(a)$ obtenemos $\\lim_{x \\to a} f(x) = f(a)$, que es exactamente la definición de continuidad en $a$. $\\blacksquare$"
        ],
        "note": "El recíproco es **falso**: ser continua en $a$ NO implica ser derivable en $a$. Contraejemplos: $f(x) = |x|$, $x^{2/3}$ y $\\sqrt[3]{x}$ son continuas en $x = 0$ pero no derivables ahí. Por contrapositivo, si $f$ es discontinua en $a$, entonces $f$ **no** es derivable en $a$.",
        "simple": "Si puedes trazar una tangente no vertical bien definida en un punto, la gráfica no puede estar rota ni tener un salto allí: derivabilidad garantiza continuidad (aunque tener pico continuo como $|x|$ no basta para ser derivable)."
      },
      {
        "badge": "Deducción por Definición",
        "title": "Derivada de c, x, x² y xⁿ (n ∈ ℕ) mediante Binomio de Newton",
        "hypothesis": "Sea $n \\in \\mathbb{N}$ ($n \\ge 1$) y $x \\in \\mathbb{R}$.",
        "statement": "Para cualquier constante $c \\in \\mathbb{R}$, $\\frac{d}{dx}(c) = 0$; y para $f(x) = x^n$, se cumple $\\frac{d}{dx}(x^n) = n x^{n-1}$. En particular, $(x)' = 1$ y $(x^2)' = 2x$.",
        "proofSteps": [
          "Caso constante $f(x) = c$: $\\frac{f(x+h)-f(x)}{h} = \\frac{c-c}{h} = 0$ para todo $h \\neq 0$, luego $\\lim_{h\\to 0} 0 = 0$.",
          "Para $f(x) = x^n$ con $h \\neq 0$, aplicamos el Binomio de Newton: $(x + h)^n = x^n + n x^{n-1} h + \\binom{n}{2} x^{n-2} h^2 + \\dots + h^n$.",
          "Restando $x^n$ y dividiendo entre $h \\neq 0$: $\\frac{(x+h)^n - x^n}{h} = n x^{n-1} + h\\left[\\binom{n}{2}x^{n-2} + \\dots + h^{n-2}\\right]$.",
          "Como el corchete es un polinomio en $h$, es acotado cerca de $h = 0$; al tomar $\\lim_{h\\to 0}$, todo término con factor $h$ se anula, resultando $n x^{n-1}$. $\\blacksquare$"
        ],
        "simple": "Una gráfica horizontal constante jamás sube ni baja (pendiente $0$); al desarrollar $(x+h)^n$ con el Binomio de Newton, casi todo lleva $h$ al cuadrado o más alto y se va a cero excepto el término lineal $n x^{n-1}$."
      },
      {
        "badge": "Deducción Trascendente",
        "title": "Derivada de sen(x) y eˣ desde la Definición",
        "hypothesis": "Para $\\operatorname{sen}(x)$, $x$ está en **radianes** y se asumen los límites notables $\\lim_{h \\to 0} \\frac{\\operatorname{sen}(h)}{h} = 1$ y $\\lim_{h \\to 0} \\frac{\\cos(h) - 1}{h} = 0$. Para $e^x$, se asume el límite fundamental $\\lim_{h \\to 0} \\frac{e^h - 1}{h} = 1$.",
        "statement": "$\\frac{d}{dx}(\\operatorname{sen} x) = \\cos x$ y $\\frac{d}{dx}(e^x) = e^x$ para todo $x \\in \\mathbb{R}$.",
        "proofSteps": [
          "Para $f(x) = \\operatorname{sen}(x)$: por identidad de suma de ángulos, $\\operatorname{sen}(x+h) = \\operatorname{sen}(x)\\cos(h) + \\cos(x)\\operatorname{sen}(h)$.",
          "Sustituimos en el cociente incremental: $\\frac{\\operatorname{sen}(x+h)-\\operatorname{sen}(x)}{h} = \\operatorname{sen}(x)\\cdot\\frac{\\cos(h)-1}{h} + \\cos(x)\\cdot\\frac{\\operatorname{sen}(h)}{h}$.",
          "Tomando $h \\to 0$ (ambos límites existen): $\\operatorname{sen}(x)\\cdot(0) + \\cos(x)\\cdot(1) = \\cos(x)$.",
          "Para $g(x) = e^x$: factorizamos $e^{x+h} - e^x = e^x(e^h - 1)$, de modo que $\\lim_{h\\to 0}\\frac{e^x(e^h - 1)}{h} = e^x \\lim_{h\\to 0}\\frac{e^h - 1}{h} = e^x \\cdot 1 = e^x$. $\\blacksquare$"
        ],
        "note": "Si $x$ se midiera en grados sexagesimales en lugar de radianes, aparecería un factor adicional $\\frac{\\pi}{180}$: $\\frac{d}{dx}(\\operatorname{sen}(x^\\circ)) = \\frac{\\pi}{180}\\cos(x^\\circ)$.",
        "simple": "Usando los límites trigonométricos y exponenciales en cero sobre la definición, las ondas seno cambian exactamente a ritmo coseno y la exponencial natural $e^x$ mantiene exactamente su propia altura como pendiente."
      }
    ],
    "formulas": [
      {
        "label": "Definición de Derivada (Límite del Cociente Incremental)",
        "expr": "f'(x) = \\frac{dy}{dx} = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
        "note": "Siempre produce inicialmente una indeterminación 0/0 que debe simplificarse algebraicamente antes de evaluar h = 0.",
        "simple": "Divide la diferencia de alturas entre la diferencia de posiciones y haz que la separación horizontal tienda a cero ($h \\to 0$ o $t \\to x$)."
      },
      {
        "label": "Recta Tangente en x = x₀",
        "expr": "y = f(x_0) + f'(x_0)(x - x_0)",
        "note": "Constituye además la mejor aproximación lineal (linealización) de f(x) cerca de x₀.",
        "graphLabel": "Ver tangente en graficador",
        "graphPayload": {
          "kind": "derivative",
          "expr": "0.5*x^2",
          "tangentX": 1.5,
          "showDerivative": true
        },
        "simple": "Toma el molde punto-pendiente usando el punto real $(x_0, f(x_0))$ y como pendiente el número que dio la derivada evaluada en $x_0$."
      }
    ],
    "simpleIntro": "La derivada mide exactamente qué tan rápido cambia algo en un instante congelado (como la aguja del velocímetro del auto ahora mismo, o la inclinación exacta de una montaña rusa en un único punto), en lugar del promedio de todo el viaje.",
    "simplePrereqs": "Solo necesitas calcular pendientes entre dos puntos ($\\frac{y_2-y_1}{x_2-x_1}$), desarrollar binomios y resolver límites $0/0$ por factorización o conjugado.",
    "detailedSimple": [
      "La razón promedio mide qué tan rápido cambiaste entre dos momentos distintos (distancia entre tiempo). Para saber la rapidez instantánea justo en este segundo, haces el intervalo de tiempo tan diminuto como $0$ usando un límite.",
      "La misma idea matemática aparece en todos lados: en física da la velocidad instantánea, en economía el costo de fabricar una pieza extra y en biología la rapidez de crecimiento de una población.",
      "Hay DOS maneras equivalentes de escribir la derivada con límite: usar un pasito $h \\to 0$ con $\\frac{f(x+h)-f(x)}{h}$, O acercar un segundo punto $t \\to x$ con $\\frac{f(t)-f(x)}{t-x}$ (muy cómoda con raíces y fracciones). Si vienes por izquierda y por derecha y las pendientes no coinciden, allí no hay derivada.",
      "Aplicando ese límite en general para cualquier $x$, obtienes la nueva función $f'(x)$ que te da todas las pendientes de golpe; si vuelves a derivar obtienes la aceleración o curvatura $f''(x)$.",
      "Con el punto $(x_0, f(x_0))$ y la pendiente $f'(x_0)$ armas al instante la recta tangente que roza la curva, su recta perpendicular (normal) y la aproximación lineal para estimar cambios chiquitos."
    ]
  },
  "methods": [
    {
      "id": "definicion-h-cero",
      "badge": "Forma 1 · Incremento h → 0",
      "title": "Definición clásica con cociente incremental: $f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$",
      "when": "Excelente para polinomios ($x^2, x^3$), trigonométricas ($\\operatorname{sen} x$) y cuando quieres hallar la fórmula general $f'(x)$ para todo $x$.",
      "idea": "Empuja el segundo punto una distancia $h$, resta la altura inicial, simplifica las partes sin $h$, saca factor común $h$ para cancelar el denominador y haz $h = 0$.",
      "simple": "Llamas $h$ al pasito a la derecha: desarrollas todo, se cancela la función original y los sobrevivientes comparten una $h$ que cancelas con la de abajo.",
      "steps": [
        "Calcula cuidadosamente $f(x + h)$ metiendo $(x + h)$ dentro de cada $x$.",
        "Arma $\\frac{f(x + h) - f(x)}{h}$, desarrolla y cancela todos los términos que NO tengan $h$.",
        "Factoriza $h$ arriba, táchala con la $h$ de abajo y evalúa sustituyendo $h = 0$."
      ],
      "miniExample": "Para $f(x)=x^2$: $\\lim_{h\\to 0}\\frac{(x+h)^2-x^2}{h} = \\lim_{h\\to 0}\\frac{2xh+h^2}{h} = \\lim_{h\\to 0}(2x+h) = 2x$.",
      "moreExamples": [
        {
          "title": "Derivada de $f(x) = 3x^2 - 2x$ por $h \\to 0$",
          "problem": "Halla $f'(x)$ usando $\\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$.",
          "steps": [
            "Expande $f(x+h) - f(x) = [3(x^2 + 2xh + h^2) - 2(x + h)] - (3x^2 - 2x) = 6xh + 3h^2 - 2h$.",
            "Divide entre $h$ y toma $h \\to 0$: $\\lim_{h \\to 0} (6x + 3h - 2) = 6x - 2$."
          ],
          "result": "$f'(x) = 6x - 2$"
        },
        {
          "title": "Derivada de recíproco $f(x) = \\frac{1}{x}$ por $h \\to 0$",
          "problem": "Calcula $f'(x)$ para $f(x) = \\frac{1}{x}$ con $x \\neq 0$.",
          "steps": [
            "Combina fracciones: $\\frac{\\frac{1}{x+h} - \\frac{1}{x}}{h} = \\frac{x - (x + h)}{h\\,x(x + h)} = \\frac{-1}{x(x + h)}$.",
            "Evalúa $h \\to 0$: $-\\frac{1}{x^2}$."
          ],
          "result": "$f'(x) = -\\frac{1}{x^2}$"
        }
      ],
      "tags": [
        "derivadas",
        "definicion",
        "limites"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "definicion-t-x",
      "badge": "Forma 2 · Cambio t → x (denominador t - x)",
      "title": "Definición equivalente con $t - x$: $f'(x) = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (o $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$)",
      "when": "¡A menudo MUCHO más limpia y rápida que $h \\to 0$ para raíces cuadradas ($\\sqrt{x}$), fracciones ($1/x$) y derivadas en un punto concreto $x_0$!",
      "idea": "En vez de desarrollar binomios $(x+h)^n$, simplemente comparas $f(t)$ menos $f(x)$ y cancelas $(t - x)$ factorizando $t^n - x^n$, multiplicando por conjugado o sacando denominador común.",
      "simple": "Con $(t - x)$ no tienes que expandir paréntesis $(x+h)$ gigantes: solo factorizas o conjugas hasta que salga $(t-x)$, lo tachas y cambias todas las $t$ por $x$.",
      "steps": [
        "Escribe $\\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (si te dan un punto fijo $a$, puedes usar directo $\\lim_{t \\to a} \\frac{f(t) - f(a)}{t - a}$).",
        "Factoriza $(t - x)$ en polinomios ($t^2 - x^2 = (t-x)(t+x)$), resta fracciones si es $1/x$, o factoriza/conjuga si hay raíces ($t - x = (\\sqrt{t}-\\sqrt{x})(\\sqrt{t}+\\sqrt{x})$).",
        "Cancela el factor $(t - x)$ y evalúa haciendo $t = x$."
      ],
      "miniExample": "Para $f(x)=\\sqrt{x}$: $\\lim_{t\\to x}\\frac{\\sqrt{t}-\\sqrt{x}}{t-x} = \\lim_{t\\to x}\\frac{\\sqrt{t}-\\sqrt{x}}{(\\sqrt{t}-\\sqrt{x})(\\sqrt{t}+\\sqrt{x})} = \\lim_{t\\to x}\\frac{1}{\\sqrt{t}+\\sqrt{x}} = \\frac{1}{2\\sqrt{x}}$.",
      "moreExamples": [
        {
          "title": "Derivada de $f(x) = x^3$ usando $(t - x)$",
          "problem": "Calcula $f'(x) = \\lim_{t \\to x} \\frac{t^3 - x^3}{t - x}$.",
          "steps": [
            "Factoriza la diferencia de cubos: $\\frac{(t - x)(t^2 + tx + x^2)}{t - x} = t^2 + tx + x^2$.",
            "Sustituye $t = x$: $x^2 + x^2 + x^2 = 3x^2$."
          ],
          "result": "$f'(x) = 3x^2$"
        },
        {
          "title": "Derivada de $f(x) = \\sqrt{x}$ en un punto con $t \\to x$",
          "problem": "Halla $f'(x)$ usando $\\lim_{t \\to x} \\frac{\\sqrt{t} - \\sqrt{x}}{t - x}$ para $x > 0$.",
          "steps": [
            "Descompón $t - x = (\\sqrt{t} - \\sqrt{x})(\\sqrt{t} + \\sqrt{x})$ y cancela $(\\sqrt{t} - \\sqrt{x})$.",
            "Queda $\\lim_{t \\to x} \\frac{1}{\\sqrt{t} + \\sqrt{x}} = \\frac{1}{2\\sqrt{x}}$."
          ],
          "result": "$f'(x) = \\frac{1}{2\\sqrt{x}}$"
        }
      ],
      "tags": [
        "derivadas",
        "definicion",
        "limites"
      ]
    },
    {
      "id": "secantes-tangente",
      "badge": "Forma 3 · Geométrica (Secantes → Tangente)",
      "title": "Pendiente límite de cuerdas secantes, recta tangente, normal y linealización",
      "when": "Cuando el problema pide ecuación de tangente/normal, ángulo de inclinación o estimación lineal $f(x_0 + \\Delta x)$.",
      "idea": "Calcula primero el punto $(x_0, f(x_0))$ y su pendiente $m_t = f'(x_0)$; la normal usa $m_n = -1/m_t$, y la aproximación lineal usa $L(x) = f(x_0) + f'(x_0)(x - x_0)$.",
      "simple": "La recta tangente es reemplazar un pedacito curvo por una regla recta pegada al punto; por eso te sirve para calcular raíces o fracciones decimales sin calculadora.",
      "steps": [
        "Halla el par completo $(x_0, y_0)$ evaluando la función original.",
        "Halla la pendiente numérica $m_t = f'(x_0)$ (con $h \\to 0$, $t \\to x_0$ o reglas).",
        "Arma la tangente $y - y_0 = m_t(x - x_0)$ y, para aproximar cerca de $x_0$, sustituye $x$ en esa misma recta."
      ],
      "miniExample": "En $f(x)=\\sqrt{x}$ en $x_0=4$: $(4,2)$, $m_t = 1/4 \\implies L(4.2) \\approx 2 + \\frac{1}{4}(0.2) = 2.05$.",
      "moreExamples": [
        {
          "title": "Recta tangente y normal en un punto",
          "problem": "Halla tangente y normal a $f(x) = x^2 + 1$ en $x = 2$.",
          "steps": [
            "Punto $(2, 5)$ y pendiente tangente $m_t = f'(2) = 2(2) = 4$; pendiente normal $m_n = -\\frac{1}{4}$.",
            "Tangente: $y - 5 = 4(x - 2) \\Rightarrow y = 4x - 3$. Normal: $y = -\\frac{1}{4}x + \\frac{11}{2}$."
          ],
          "result": "Tangente $y = 4x - 3$; Normal $y = -\\frac{1}{4}x + \\frac{11}{2}$"
        },
        {
          "title": "Aproximación lineal (linealización)",
          "problem": "Usa la recta tangente a $f(x) = \\sqrt{x}$ en $x = 16$ para estimar $\\sqrt{16.4}$.",
          "steps": [
            "Como $f(16) = 4$ y $f'(16) = \\frac{1}{2\\sqrt{16}} = \\frac{1}{8} = 0.125$, $L(x) = 4 + 0.125(x - 16)$.",
            "Evalúa $L(16.4) = 4 + 0.125(0.4) = 4.05$ (valor real $\\approx 4.0497$)."
          ],
          "result": "$\\sqrt{16.4} \\approx 4.05$"
        }
      ],
      "tags": [
        "derivadas",
        "tangente",
        "normal",
        "geometria"
      ],
      "solverMethodId": "tangent-normal"
    },
    {
      "id": "numerica-laterales",
      "badge": "Forma 4 · Numérica Centrada y Derivadas Laterales",
      "title": "Estimación simétrica $\\frac{f(x+0.001)-f(x-0.001)}{0.002}$ y test lateral en picos $|x-a|$",
      "when": "La simétrica sirve para comprobar cualquier cálculo en calculadora; las laterales son obligatorias en valores absolutos o funciones por partes.",
      "idea": "Si la curva tiene esquina o cambia de fórmula en $a$, calculas las pendientes viniendo de la izquierda ($t\\to a^-$ o $h\\to 0^-$) y de la derecha ($t\\to a^+$ o $h\\to 0^+$) por separado.",
      "simple": "Si mides la subida un pasito a la izquierda y un pasito a la derecha del punto y divides entre la distancia $0.002$, obtienes la derivada casi exacta al instante.",
      "steps": [
        "Para verificar cualquier resultado $f'(x_0)$: evalúa $\\frac{f(x_0+0.001)-f(x_0-0.001)}{0.002}$ y compara.",
        "En puntos de quiebre $a$: calcula $f'_-(a)$ y $f'_+(a)$ usando los trozos izquierdo y derecho.",
        "Solo si ambas pendientes laterales son finitas e iguales existe la derivada en $a$."
      ],
      "miniExample": "Para $f(x)=3x^2-5x+1$ en $x=2$: $f'(2)=7$; prueba simétrica $\\frac{f(2.001)-f(1.999)}{0.002} = 7.000$.",
      "moreExamples": [
        {
          "title": "Estimación numérica centrada de $f'(1)$",
          "problem": "Estima $f'(1)$ para $f(x) = x^3$ usando $h = 0.01$.",
          "steps": [
            "Calcula $\\frac{f(1.01) - f(0.99)}{0.02} = \\frac{1.030301 - 0.970299}{0.02} = \\frac{0.060002}{0.02}$.",
            "Obtienes $3.0001$, muy cercano al valor exacto $3(1)^2 = 3$."
          ],
          "result": "$\\approx 3.0001$ (exacto $3$)"
        },
        {
          "title": "Comprobar no derivabilidad en un pico",
          "problem": "Verifica si $f(x) = |x - 5|$ es derivable en $x = 5$.",
          "steps": [
            "Derivada lateral izquierda: $\\lim_{h \\to 0^-} \\frac{|h|}{h} = -1$.",
            "Derivada lateral derecha: $\\lim_{h \\to 0^+} \\frac{|h|}{h} = +1$. Como $-1 \\neq 1$, no existe $f'(5)$."
          ],
          "result": "No derivable en $x = 5$ (vértice)"
        }
      ],
      "tags": [
        "derivadas",
        "numerico",
        "laterales"
      ]
    },
    {
      "id": "razon-cambio-unidades",
      "badge": "Forma 5 · Física / Económica y Reglas Rápidas",
      "title": "Lectura por unidades ($\\text{m/s}$, costo por unidad) y comprobación por reglas de potencia",
      "when": "Para interpretar problemas aplicados y confirmar resultados obtenidos por definición de límite.",
      "idea": "Las unidades de $f'(x)$ siempre son $\\frac{\\text{unidades de } f}{\\text{unidades de } x}$; además puedes usar $(ax^n)'=anx^{n-1}$ para comprobar si tu límite cerró bien.",
      "simple": "Derivar solo significa añadir \"por cada unidad de $x$\" a las unidades que ya tenías (metros $\\to$ metros por segundo $\\to$ metros por segundo al cuadrado).",
      "steps": [
        "Aplica límites ($h\\to 0$ o $t\\to x$) como pide la definición.",
        "Comprueba el resultado aplicando la regla directa de potencias.",
        "Escribe siempre las unidades físicas o económicas resultantes."
      ],
      "miniExample": "Si $s(t)=5t^2+3t$ metros ($t$ en s), la derivada es $10t+3$ en $\\text{m/s}$ (velocidad) y su derivada es $10\\text{ m/s}^2$ (aceleración).",
      "moreExamples": [
        {
          "title": "Velocidad instantánea desde la posición",
          "problem": "Un proyectil sigue $s(t) = 40t - 5t^2$ (en metros y segundos). Halla su velocidad en $t = 3\\text{ s}$.",
          "steps": [
            "Deriva por regla de potencia: $v(t) = s'(t) = 40 - 10t\\;(\\text{m/s})$.",
            "Evalúa en $t = 3$: $v(3) = 40 - 30 = 10\\text{ m/s}$."
          ],
          "result": "$10\\text{ m/s}$"
        },
        {
          "title": "Costo marginal en producción",
          "problem": "Si el costo total es $C(q) = 200 + 15q + 0.02q^2$, halla el costo marginal en $q = 50$ unidades.",
          "steps": [
            "Deriva: $C'(q) = 15 + 0.04q$ (unidades monetarias por artículo adicional).",
            "Evalúa en $q = 50$: $C'(50) = 15 + 2 = 17$."
          ],
          "result": "$17\\text{ por unidad}$"
        }
      ],
      "tags": [
        "derivadas",
        "aplicaciones",
        "fisica"
      ]
    },
    {
      "id": "linealizacion-diferenciales",
      "badge": "Forma 6 · Linealización y diferenciales",
      "title": "Linealización $L(x)$ y diferenciales ($\\Delta y \\approx f'(x)\\,dx$) para aproximar valores",
      "when": "Cuando necesitas estimar valores como $\\sqrt{4.08}$, $\\ln(1.03)$ o estimar el error propagado en mediciones físicas.",
      "idea": "Muy cerca de $a$, la curva $f(x)$ casi coincide con su recta tangente $L(x) = f(a) + f'(a)(x - a)$, y el cambio real $\\Delta y$ se aproxima por $dy = f'(a)\\,dx$.",
      "simple": "Usas la recta tangente en un punto fácil cercano (como $a = 4$ para $\\sqrt{4.08}$) para estimar el valor sin calculadora con mucha precisión.",
      "steps": [
        "Elige un punto base cercano $a$ donde $f(a)$ y $f'(a)$ sean exactos y sencillos.",
        "Calcula $dx = x - a$, $f(a)$ y $f'(a)$.",
        "Evalúa la aproximación lineal $f(x) \\approx f(a) + f'(a)\\,dx$ (y error relativo $\\frac{dy}{y}$ si es propagación de error)."
      ],
      "miniExample": "Aproximar $\\sqrt{4.08}$ con $a = 4$: $f(4) = 2$, $f'(4) = \\frac{1}{2\\sqrt{4}} = 0.25$, $dx = 0.08 \\implies \\sqrt{4.08} \\approx 2 + 0.25(0.08) = 2.02$.",
      "moreExamples": [
        {
          "title": "Aproximación de raíz cúbica",
          "problem": "Estima $\\sqrt[3]{8.12}$ mediante diferenciales.",
          "steps": [
            "Tomamos $f(x) = x^{1/3}$, $a = 8$, $dx = 0.12$: $f(8) = 2$ y $f'(8) = \\frac{1}{3(8^{2/3})} = \\frac{1}{12}$.",
            "$\\sqrt[3]{8.12} \\approx 2 + \\frac{1}{12}(0.12) = 2.01$."
          ],
          "result": "$\\approx 2.01$ (valor real $2.00995$)"
        },
        {
          "title": "Propagación de error en el área de un círculo",
          "problem": "Un radio de $r = 10\\;\\text{cm}$ tiene error $\\pm 0.05\\;\\text{cm}$. Estima el error máximo en $A = \\pi r^2$.",
          "steps": [
            "Calculamos el diferencial $dA = 2\\pi r\\,dr$.",
            "Sustituimos: $dA = 2\\pi(10)(0.05) = \\pi \\approx 3.14\\;\\text{cm}^2$."
          ],
          "result": "$\\pm \\pi \\approx \\pm 3.14\\;\\text{cm}^2$"
        }
      ],
      "tags": [
        "derivadas",
        "linealizacion",
        "diferenciales"
      ],
      "solverMethodId": "tangent-normal"
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Cálculo de la derivada por definición de límite (función cuadrática)",
      "problem": "Utiliza la definición formal mediante límites para hallar la derivada de $f(x) = 3x^2 - 5x + 1$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "3*x^2 - 5*x + 1",
        "tangentX": 1,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Plantear f(x + h) y desarrollar el binomio",
          "math": "f(x+h) = 3(x+h)^2 - 5(x+h) + 1 = 3x^2 + 6xh + 3h^2 - 5x - 5h + 1",
          "reason": "Sustituimos cada aparición de x por el paréntesis (x + h) y expandimos (x + h)²."
        },
        {
          "title": "Paso 2: Restar f(x) en el numerador del cociente incremental",
          "math": "f(x+h) - f(x) = (3x^2 + 6xh + 3h^2 - 5x - 5h + 1) - (3x^2 - 5x + 1) = 6xh + 3h^2 - 5h",
          "reason": "Observa que todos los términos que no contienen h se cancelan exactamente."
        },
        {
          "title": "Paso 3: Factorizar h, cancelar y evaluar el límite cuando h → 0",
          "math": "f'(x) = \\lim_{h \\to 0} \\frac{h(6x + 3h - 5)}{h} = \\lim_{h \\to 0} (6x + 3h - 5) = 6x - 5",
          "reason": "Al cancelar el factor h del numerador y denominador, desaparece la indeterminación 0/0 y sustituimos h = 0."
        }
      ],
      "simple": "Metimos $(x+h)$ en toda la función, restamos la original para que se fueran el $3x^2$, $-5x$ y $+1$, sacamos la $h$ común arriba, la tachamos con la de abajo y al poner $h=0$ quedó $6x-5$.",
      "alternativeMethods": [
        {
          "methodId": "definicion-t-x",
          "badge": "Método 2 · Definición alternativa con t → x (denominador t - x)",
          "title": "Calcular $f'(x) = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ factorizando $(t - x)$",
          "when": "Evita expandir $(x+h)^2$ agrupando términos gemelos de $t$ y $x$.",
          "steps": [
            "Plantea: $f'(x) = \\lim_{t \\to x} \\frac{(3t^2 - 5t + 1) - (3x^2 - 5x + 1)}{t - x}$.",
            "Empareja por potencias iguales (los $+1$ se cancelan): $\\lim_{t \\to x} \\frac{3(t^2 - x^2) - 5(t - x)}{t - x}$.",
            "Factoriza $t^2 - x^2 = (t - x)(t + x)$ y saca factor común $(t - x)$: $\\lim_{t \\to x} \\frac{(t - x)[3(t + x) - 5]}{t - x}$.",
            "Cancela $(t - x)$ y evalúa haciendo $t = x$: $3(x + x) - 5 = 6x - 5$."
          ],
          "result": "$f'(x) = 6x - 5$",
          "simple": "En lugar de usar $h$, juntas $3(t^2-x^2)$ y $-5(t-x)$; ambos sacan rápido un factor $(t-x)$ que se cancela con el de abajo y al hacer $t=x$ queda $3(2x)-5 = 6x-5$."
        },
        {
          "methodId": "secantes-tangente",
          "badge": "Método 3 · Verificación directa por regla de potencias",
          "title": "Comprobación con $(x^n)' = nx^{n-1}$",
          "when": "Para confirmar en 3 segundos que tu límite de definición está libre de errores.",
          "steps": [
            "Deriva término a término: $(3x^2)' = 6x$, $(-5x)' = -5$, $(1)' = 0$.",
            "Suma: $f'(x) = 6x - 5$, idéntico tanto al método $h \\to 0$ como al método $t \\to x$."
          ],
          "result": "$f'(x) = 6x - 5$",
          "simple": "Bajando exponentes por regla rápida ($3\\cdot 2x - 5 + 0$) confirmas que tu trabajo con límites dio exactamente en el blanco."
        }
      ],
      "methodId": "definicion-h-cero"
    },
    {
      "title": "Ejemplo 2: Derivada por definición de una raíz cuadrada y recta tangente",
      "problem": "Halla $f'(x)$ por definición para $f(x) = \\sqrt{x}$ y determina la ecuación de la recta tangente en $x_0 = 4$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "sqrt(x)",
        "tangentX": 4,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Formar el cociente incremental y racionalizar con el conjugado",
          "math": "f'(x) = \\lim_{h \\to 0} \\frac{\\sqrt{x+h} - \\sqrt{x}}{h} \\cdot \\frac{\\sqrt{x+h} + \\sqrt{x}}{\\sqrt{x+h} + \\sqrt{x}} = \\lim_{h \\to 0} \\frac{(x+h) - x}{h(\\sqrt{x+h} + \\sqrt{x})}",
          "reason": "Multiplicamos por el conjugado del numerador para eliminar las raíces cuadradas mediante diferencia de cuadrados."
        },
        {
          "title": "Paso 2: Cancelar h y evaluar el límite",
          "math": "f'(x) = \\lim_{h \\to 0} \\frac{1}{\\sqrt{x+h} + \\sqrt{x}} = \\frac{1}{2\\sqrt{x}}",
          "reason": "Cuando h → 0, √(x+h) tiende a √x, sumando 2√x en el denominador."
        },
        {
          "title": "Paso 3: Calcular la pendiente y la recta tangente en x₀ = 4",
          "math": "f(4) = 2, \\quad m_t = f'(4) = \\frac{1}{2\\sqrt{4}} = \\frac{1}{4} \\implies y - 2 = \\frac{1}{4}(x - 4) \\implies y = \\frac{1}{4}x + 1",
          "reason": "Sustituimos el punto (4, 2) y la pendiente m = 1/4 en la ecuación punto-pendiente."
        }
      ],
      "simple": "Usamos el conjugado $\\sqrt{x+h}+\\sqrt{x}$ para desaparecer las raíces de arriba, quedando solo una $h$ que tacha la de abajo; al hacer $h=0$ aparecen dos raíces iguales abajo: $\\frac{1}{2\\sqrt{x}}$, que en $x=4$ da pendiente $1/4$.",
      "alternativeMethods": [
        {
          "methodId": "definicion-t-x",
          "badge": "Método 2 · Definición alternativa con t - x (Sin conjugado grande)",
          "title": "Usar $f'(x) = \\lim_{t \\to x} \\frac{\\sqrt{t} - \\sqrt{x}}{t - x}$ factorizando $t - x$",
          "when": "Mucho más elegante que $h \\to 0$: ves el factor $t - x$ como diferencia de cuadrados directamente.",
          "steps": [
            "Plantea el límite en $(t - x)$: $f'(x) = \\lim_{t \\to x} \\frac{\\sqrt{t} - \\sqrt{x}}{t - x}$.",
            "Recuerda que $t - x = (\\sqrt{t})^2 - (\\sqrt{x})^2 = (\\sqrt{t} - \\sqrt{x})(\\sqrt{t} + \\sqrt{x})$ (válido con $t, x > 0$).",
            "Reemplaza el denominador y tacha $(\\sqrt{t} - \\sqrt{x})$: $\\lim_{t \\to x} \\frac{1}{\\sqrt{t} + \\sqrt{x}}$.",
            "Evalúa con $t = x$: $\\frac{1}{\\sqrt{x} + \\sqrt{x}} = \\frac{1}{2\\sqrt{x}}$; en $x_0 = 4$ da $m_t = \\frac{1}{4}$ y tangente $y = \\frac{1}{4}x + 1$."
          ],
          "result": "$f'(x) = \\frac{1}{2\\sqrt{x}}$, Tangente: $y = \\frac{1}{4}x + 1$",
          "simple": "Con $(t - x)$ ni siquiera multiplicas arriba y abajo: simplemente ves $t - x$ como $(\\sqrt{t}-\\sqrt{x})(\\sqrt{t}+\\sqrt{x})$ y tachas lo de arriba en una sola línea."
        },
        {
          "methodId": "definicion-h-cero",
          "badge": "Método 3 · Enfoque puntual f'(4) directo y exponente fraccionario",
          "title": "Calcular $f'(4) = \\lim_{t \\to 4} \\frac{\\sqrt{t} - 2}{t - 4}$ si solo piden la tangente en $x_0=4$",
          "when": "Si un examen pide la tangente en $x_0=4$ y no la fórmula general $f'(x)$, trabajar con números es aún más fácil.",
          "steps": [
            "$m_t = \\lim_{t \\to 4} \\frac{\\sqrt{t} - 2}{(\\sqrt{t} - 2)(\\sqrt{t} + 2)} = \\lim_{t \\to 4} \\frac{1}{\\sqrt{t} + 2} = \\frac{1}{4}$.",
            "Verificación por regla: $(\\sqrt{x})' = (x^{1/2})' = \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$. En $x=4 \\implies \\frac{1}{4}$."
          ],
          "result": "$m_t = \\frac{1}{4}$",
          "simple": "Evaluando el punto fijo $4$ desde el principio con $\\frac{\\sqrt{t}-2}{t-4}$ llegas a $1/4$ en dos segundos."
        }
      ],
      "methodId": "secantes-tangente"
    },
    {
      "title": "Ejemplo 3: Razón promedio vs. instantánea en Física y Economía (con unidades)",
      "problem": "a) La altura de un móvil (en metros) es $s(t) = 5t^2 + 3t$ ($t$ en segundos). Halla la velocidad promedio en $[2, 4]$ y la velocidad y aceleración instantáneas en $t = 2\\text{ s}$. b) El costo de producir $q$ piezas es $C(q) = 0.2q^2 + 12q + 500$ dólares; calcula el costo marginal en $q = 50$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "5*x^2 + 3*x",
        "tangentX": 2,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Razón de cambio promedio en [2, 4]",
          "math": "s(2) = 5(4) + 6 = 26\\text{ m}, \\; s(4) = 5(16) + 12 = 92\\text{ m} \\implies v_{\\text{prom}} = \\frac{92 - 26}{4 - 2} = \\frac{66}{2} = 33\\text{ m/s}",
          "reason": "La razón promedio divide el desplazamiento neto (metros) entre el lapso transcurrido (segundos)."
        },
        {
          "title": "Paso 2: Velocidad y aceleración instantáneas en t = 2 s",
          "math": "v(t) = s'(t) = 10t + 3 \\implies v(2) = 23\\text{ m/s} \\quad ; \\quad a(t) = v'(t) = s''(t) = 10\\text{ m/s}^2",
          "reason": "La primera derivada da velocidad instantánea (m/s) y la segunda derivada da aceleración (m/s²)."
        },
        {
          "title": "Paso 3: Costo marginal en q = 50 unidades",
          "math": "C'(q) = 0.4q + 12 \\implies C'(50) = 0.4(50) + 12 = 32\\text{ \\$/unidad}",
          "reason": "El costo marginal $C'(50) = 32$ dólares por unidad estima el incremento al producir la pieza número 51 (el costo exacto adicional es $C(51)-C(50) = 32.20\\text{ USD}$)."
        }
      ],
      "simple": "El promedio divide lo avanzado entre el intervalo completo ($2$ a $4$ segundos $\\implies 33\\text{ m/s}$); la velocidad instantánea usa la derivada en $t=2$ ($23\\text{ m/s}$), y el costo marginal en $q=50$ evalúa la derivada de $C$ ($32$ dólares por pieza).",
      "alternativeMethods": [
        {
          "methodId": "definicion-h-cero",
          "badge": "Método 2 · Definición en un punto t → 2 y diferencia real en economía",
          "title": "Calcular $s'(2)$ con $\\lim_{t\\to 2}\\frac{s(t)-s(2)}{t-2}$ y comparar $C'(50)$ vs $C(51)-C(50)$",
          "when": "Para comprobar el significado real de velocidad instantánea y costo marginal.",
          "steps": [
            "Con $(t - 2)$: $s(2) = 26$, luego $\\lim_{t\\to 2}\\frac{(5t^2+3t) - 26}{t - 2} = \\lim_{t\\to 2}\\frac{(t-2)(5t+13)}{t-2} = 5(2)+13 = 23\\text{ m/s}$.",
            "Para costo de fabricar la pieza $51$: $C(51) - C(50) = 1632.20 - 1600 = 32.20$ dólares, mientras que la aproximación marginal $C'(50) = 32$ acierta por apenas $0.20$ dólares."
          ],
          "result": "$v(2)=23\\text{ m/s}$, $C'(50)=32$ dólares/unidad",
          "simple": "La fórmula $(t - 2)$ factoriza el cociente justo alrededor del segundo $2$, y el costo marginal $32$ predice casi al centavo cuánto cuesta fabricar la unidad $51$."
        },
        {
          "methodId": "razon-cambio-unidades",
          "badge": "Método 3 · Reglas rápidas de potencia y comprobación numérica",
          "title": "Derivar directo $s'(t) = 10t + 3$ y probar con $t = 2 \\pm 0.001$",
          "when": "Atajo instantáneo para confirmar resultados cinemáticos y marginales.",
          "steps": [
            "Por potencia: $v(t) = s'(t) = 10t + 3 \\implies v(2) = 23\\text{ m/s}$; $a(t) = v'(t) = 10\\text{ m/s}^2$.",
            "Para $C(q) = 0.2q^2 + 12q + 500$: $C'(q) = 0.4q + 12 \\implies C'(50) = 20 + 12 = 32$."
          ],
          "result": "$v(2)=23\\text{ m/s}$, $a(2)=10\\text{ m/s}^2$, $C'(50)=32$",
          "simple": "Aplicando reglas rápidas confirmas tanto velocidad como aceleración y costo marginal en cuestión de segundos."
        }
      ],
      "methodId": "razon-cambio-unidades"
    },
    {
      "title": "Ejemplo 4: Derivada por definición de 1/x, recta tangente, normal y aproximación lineal",
      "problem": "Para $f(x) = \\frac{1}{x}$ ($x \\neq 0$), halla $f'(x)$ usando el cociente incremental, obtén las rectas tangente y normal en $x_0 = 2$ y aproxima linealmente $\\frac{1}{2.05}$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "1/x",
        "tangentX": 2,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Simplificar el cociente incremental de 1/x",
          "math": "\\frac{\\frac{1}{x+h} - \\frac{1}{x}}{h} = \\frac{\\frac{x - (x+h)}{x(x+h)}}{h} = \\frac{-h}{h\\,x(x+h)} = \\frac{-1}{x(x+h)} \\xrightarrow{h\\to 0} f'(x) = -\\frac{1}{x^2}",
          "reason": "Con x ≠ 0, al sumar las fracciones se factoriza y cancela h, eliminando la forma 0/0."
        },
        {
          "title": "Paso 2: Recta tangente y recta normal en x₀ = 2",
          "math": "f(2) = 0.5, \\; m_t = f'(2) = -0.25 \\implies \\text{Tangente: } y = 0.5 - 0.25(x - 2) \\quad ; \\quad m_n = 4 \\implies \\text{Normal: } y = 0.5 + 4(x - 2)",
          "reason": "Como m_t = -1/4 ≠ 0, la pendiente normal es su recíproca con signo opuesto m_n = 4."
        },
        {
          "title": "Paso 3: Aproximación lineal y diferencial para 1/2.05",
          "math": "dx = 2.05 - 2 = 0.05 \\implies L(2.05) = 0.5 + (-0.25)(0.05) = 0.5 - 0.0125 = 0.4875",
          "reason": "La variación diferencial dy = -0.0125 permite estimar 1/2.05 ≈ 0.4875 (valor real ≈ 0.487805)."
        }
      ],
      "simple": "Para $1/x$ restamos fracciones en el numerador y cancelamos $h$ dejando $-1/x^2$; en $x=2$ la pendiente tangente vale $-0.25$, la normal perpendicular vale $+4$ y caminar $0.05$ pasos por la tangente baja de $0.5$ a $0.4875$.",
      "alternativeMethods": [
        {
          "methodId": "definicion-t-x",
          "badge": "Método 2 · Definición con t → x (denominador t - x)",
          "title": "Restar $\\frac{1}{t} - \\frac{1}{x}$ directamente sobre $(t - x)$",
          "when": "Quita rápidamente las fracciones sin escribir $(x+h)$ en denominadores.",
          "steps": [
            "Plantea $f'(x) = \\lim_{t \\to x} \\frac{\\frac{1}{t} - \\frac{1}{x}}{t - x} = \\lim_{t \\to x} \\frac{\\frac{x - t}{tx}}{t - x}$.",
            "Nota que $x - t = -(t - x)$: $\\lim_{t \\to x} \\frac{-(t - x)}{tx(t - x)} = \\lim_{t \\to x} \\frac{-1}{tx}$.",
            "Evalúa $t = x$: $f'(x) = -\\frac{1}{x^2}$."
          ],
          "result": "$f'(x) = -\\frac{1}{x^2}$, $L(2.05) = 0.4875$",
          "simple": "Arriba te sale $\\frac{x-t}{tx}$; como $x-t$ es el negativo de $t-x$, se tacha con el $(t-x)$ de abajo dejando directo $-1/(tx) \\to -1/x^2$."
        },
        {
          "methodId": "secantes-tangente",
          "badge": "Método 3 · Diferencial dy = f'(x₀)dx y regla de potencia x⁻¹",
          "title": "Verificar con $(x^{-1})' = -x^{-2}$ y medir error contra el valor exacto $1/2.05$",
          "when": "Muestra qué tan precisa es la linealización.",
          "steps": [
            "Por potencia: $(x^{-1})' = -1\\cdot x^{-2} = -1/x^2$.",
            "El valor real es $1/2.05 \\approx 0.487805$; nuestra aproximación tangente $0.4875$ solo erra por $0.0003$ ($0.06\\%$)."
          ],
          "result": "$0.4875$ vs real $\\approx 0.4878$",
          "simple": "Usar la tangente estimó $1/2.05$ con un error de apenas tres diezmilésimas sin hacer ninguna división larga."
        }
      ],
      "methodId": "definicion-h-cero"
    },
    {
      "title": "Ejemplo 5: Estudio mediante derivadas laterales en f(x) = |x - 3|",
      "problem": "Verifica analíticamente con derivadas laterales por qué $f(x) = |x - 3|$ **no** es derivable en $x_0 = 3$, pero sí es derivable en $x_0 = 5$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "abs(x - 3)",
        "tangentX": 3,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Calcular derivadas laterales en x₀ = 3",
          "math": "f'_-(3) = \\lim_{h \\to 0^-} \\frac{|h| - 0}{h} = \\lim_{h \\to 0^-} \\frac{-h}{h} = -1 \\quad ; \\quad f'_+(3) = \\lim_{h \\to 0^+} \\frac{h}{h} = +1",
          "reason": "Para h < 0, |h| = -h, mientras que para h > 0, |h| = h."
        },
        {
          "title": "Paso 2: Concluir sobre x₀ = 3 y x₀ = 5",
          "math": "f'_-(3) = -1 \\neq +1 = f'_+(3) \\implies \\nexists f'(3) \\quad ; \\quad \\text{En } x > 3,\\; f(x) = x - 3 \\implies f'(5) = 1",
          "reason": "En x = 3 hay un punto anguloso (esquina); en x = 5 la función coincide localmente con la recta x - 3 de pendiente 1."
        }
      ],
      "simple": "El valor absoluto $|x-3|$ hace una V con vértice en $x=3$: por la izquierda baja con pendiente $-1$ y por la derecha sube con pendiente $+1$. Como en $x=3$ la inclinación da un brinco de $-1$ a $+1$, no hay derivada; pero lejos en $x=5$ estás sobre la recta derecha $x-3$ con pendiente fija $1$.",
      "alternativeMethods": [
        {
          "methodId": "numerica-laterales",
          "badge": "Método 2 · Laterales con t → 3⁻ y t → 3⁺",
          "title": "Evaluar $\\lim_{t\\to 3^\\pm} \\frac{|t-3| - 0}{t - 3}$ directamente",
          "when": "Escritura aún más compacta que con $h$.",
          "steps": [
            "Si $t \\to 3^-$ ($t < 3$), entonces $|t - 3| = -(t - 3)$, luego $\\frac{-(t-3)}{t-3} = -1$.",
            "Si $t \\to 3^+$ ($t > 3$), entonces $|t - 3| = +(t - 3)$, luego $\\frac{+(t-3)}{t-3} = +1$.",
            "Como $-1 \\neq +1$, el límite bilateral no existe en $x_0 = 3$."
          ],
          "result": "$f'_-(3)=-1 \\neq +1 = f'_+(3)$; $f'(5)=1$",
          "simple": "Con $(t - 3)$ ves al instante que a la izquierda de $3$ la fracción es $(-(t-3))/(t-3) = -1$ y a la derecha es $+1$."
        },
        {
          "methodId": "secantes-tangente",
          "badge": "Método 3 · Reescritura a trozos sin valor absoluto",
          "title": "Derivar cada semirrecta por separado ($3 - x$ vs. $x - 3$)",
          "when": "Permite ver la geometría en forma instantánea.",
          "steps": [
            "Para $x < 3$, $f(x) = 3 - x$, cuya pendiente constante es $-1$; en $x > 3$, $f(x) = x - 3$, cuya pendiente es $+1$.",
            "En $x = 3$ ambas semirrectas chocan en pico angular ($-1 \\neq +1$); en $x = 5 > 3$ solo aplica la recta $x - 3$ con derivada $1$."
          ],
          "result": "No derivable en $x=3$; $f'(5)=1$",
          "simple": "Si quitas las barras de $|x-3|$ viendo las dos rectas pegadas en $x=3$, la bajada de $-1$ choca con la subida de $+1$ en una esquina."
        }
      ],
      "methodId": "secantes-tangente"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Calcular $f(x + h)$ para $f(x) = x^2$ escribiendo $f(x + h) = x^2 + h$.",
      "correct": "Evaluar $f(x + h)$ exige sustituir $x$ por $(x + h)$ dentro de toda la estructura: $f(x + h) = (x + h)^2 = x^2 + 2xh + h^2$.",
      "why": "El argumento de la función es el bloque completo $(x+h)$, no una suma externa.",
      "simple": "Para evaluar $f(x+h)$ en $f(x)=x^2$, cada letra $x$ original se reemplaza por el paquete completo $(x+h)$, obteniendo $(x+h)^2 = x^2+2xh+h^2$, jamás $x^2+h$.",
      "methodId": "todos"
    },
    {
      "wrong": "Escribir la ecuación de la recta tangente usando la función derivada completa $f'(x)$ en vez del número $f'(x_0)$: $y - f(x_0) = (2x)(x - x_0)$.",
      "correct": "La pendiente $m_t = f'(x_0)$ debe ser un **número constante** evaluado en $x_0$: $y - f(x_0) = f'(x_0)(x - x_0)$.",
      "why": "Si dejas $x$ en la pendiente, la ecuación resultante será una parábola o curva de grado superior, no una línea recta.",
      "simple": "En la ecuación de una línea recta la pendiente tiene que ser un NÚMERO fijo (evaluado en $x_0$), no una fórmula con $x$ adentro porque eso dibujaría otra curva.",
      "methodId": "secantes-tangente"
    }
  ],
  "exercises": [
    {
      "id": "der-1-ex1",
      "level": "basico",
      "statement": "Al aplicar la definición por límite a $f(x) = x^2 + 4x$, ¿qué expresión simplificada queda dentro del límite después de desarrollar $f(x+h)-f(x)$ y dividir entre $h$ (antes de hacer $h \\to 0$)? Escribe en términos de $x$ y $h$, o escribe la derivada final si $h=0$. (Aquí pide la derivada final $f'(x)$).",
      "answer": "2*x + 4",
      "alternatives": [
        "2x+4",
        "2*x+4",
        "4+2x"
      ],
      "placeholder": "Ej: 2x + 4",
      "hints": [
        "Desarrolla $f(x+h) = (x+h)^2 + 4(x+h) = x^2 + 2xh + h^2 + 4x + 4h$.",
        "Al restar $f(x) = x^2 + 4x$, queda $2xh + h^2 + 4h = h(2x + h + 4)$.",
        "Divide entre $h$ y toma el límite cuando $h \\to 0$."
      ],
      "solutionSteps": [
        "$\\frac{f(x+h)-f(x)}{h} = \\frac{h(2x + h + 4)}{h} = 2x + h + 4$.",
        "Al tomar $\\lim_{h \\to 0} (2x + h + 4)$, obtenemos $f'(x) = 2x + 4$."
      ],
      "reviewTip": "Revisa el desarrollo del binomio al cuadrado $(x+h)^2 = x^2 + 2xh + h^2$ y la cancelación del factor común $h$.",
      "whyCorrect": "¡Correcto! El cociente incremental simplificado $2x + h + 4$ converge a $2x + 4$ cuando $h \\to 0$.",
      "methodId": "definicion-h-cero",
      "hintsByMethod": {
        "definicion-h-cero": [
          "Desarrolla $f(x+h) = (x+h)^2 + 4(x+h) = x^2 + 2xh + h^2 + 4x + 4h$.",
          "Al restar $f(x) = x^2 + 4x$, queda $2xh + h^2 + 4h = h(2x + h + 4)$.",
          "Divide entre $h$ y toma el límite cuando $h \\to 0$."
        ],
        "definicion-t-x": [
          "Usando el enfoque **Definición equivalente con $t - x$: $f'(x) = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (o $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$)**: Escribe $\\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (si te dan un punto fijo $a$, puedes usar directo $\\lim_{t \\to a} \\frac{f(t) - f(a)}{t - a}$).",
          "Al restar $f(x) = x^2 + 4x$, queda $2xh + h^2 + 4h = h(2x + h + 4)$.",
          "Divide entre $h$ y toma el límite cuando $h \\to 0$."
        ],
        "linealizacion-diferenciales": [
          "Enfoque alternativo (**Linealización y diferenciales**): Elige un punto base cercano $a$ donde $f(a)$ y $f'(a)$ sean exactos y sencillos.",
          "Al restar $f(x) = x^2 + 4x$, queda $2xh + h^2 + 4h = h(2x + h + 4)$.",
          "Divide entre $h$ y toma el límite cuando $h \\to 0$."
        ]
      }
    },
    {
      "id": "der-1-ex2",
      "level": "intermedio",
      "statement": "Determina la pendiente $m_t$ de la recta tangente a la curva $f(x) = 2x^2 - 3x + 5$ en el punto de abscisa $x_0 = 3$.",
      "answer": "9",
      "alternatives": [
        "9"
      ],
      "placeholder": "Valor numérico de la pendiente m_t...",
      "hints": [
        "Halla primero la función derivada $f'(x)$ de $2x^2 - 3x + 5$.",
        "La función derivada es $f'(x) = 4x - 3$.",
        "Evalúa $f'(3) = 4(3) - 3$."
      ],
      "solutionSteps": [
        "Derivando: $f'(x) = 4x - 3$.",
        "Evaluando en el punto de tangencia $x_0 = 3$: $m_t = f'(3) = 4(3) - 3 = 12 - 3 = 9$."
      ],
      "reviewTip": "Recuerda que la pendiente de la recta tangente en $x_0$ es el valor de la derivada $f'(x_0)$, no el valor de la función original $f(x_0)$.",
      "whyCorrect": "¡Excelente! En $x_0 = 3$, la curva sube a razón instantánea de $9$ unidades verticales por cada unidad horizontal.",
      "methodId": "secantes-tangente",
      "hintsByMethod": {
        "secantes-tangente": [
          "Halla primero la función derivada $f'(x)$ de $2x^2 - 3x + 5$.",
          "La función derivada es $f'(x) = 4x - 3$.",
          "Evalúa $f'(3) = 4(3) - 3$."
        ],
        "definicion-h-cero": [
          "Usando el enfoque **Definición clásica con cociente incremental: $f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$**: Calcula cuidadosamente $f(x + h)$ metiendo $(x + h)$ dentro de cada $x$.",
          "La función derivada es $f'(x) = 4x - 3$.",
          "Evalúa $f'(3) = 4(3) - 3$."
        ]
      }
    },
    {
      "id": "der-1-ex3",
      "level": "avanzado",
      "statement": "La posición de un móvil (en metros) a los $t$ segundos está dada por $s(t) = t^3 - 6t^2 + 15t + 2$ (usa la variable $x$ o calcula el valor numérico). Calcula la velocidad instantánea (en m/s) en el instante $t = 4$ segundos.",
      "answer": "15",
      "alternatives": [
        "15"
      ],
      "placeholder": "Velocidad instantánea en t = 4...",
      "hints": [
        "La velocidad instantánea es la derivada de la posición: $v(t) = s'(t)$.",
        "Derivando término a término: $v(t) = 3t^2 - 12t + 15$.",
        "Sustituye $t = 4$ en la expresión de $v(t)$."
      ],
      "solutionSteps": [
        "Calculamos la función de velocidad instantánea: $v(t) = s'(t) = 3t^2 - 12t + 15$.",
        "Evaluamos en $t = 4$: $v(4) = 3(4)^2 - 12(4) + 15 = 48 - 48 + 15 = 15\\text{ m/s}$."
      ],
      "reviewTip": "Deriva cada potencia de $t$ y verifica cuidadosamente la aritmética al sustituir $t = 4$: $3(16) - 12(4) + 15$.",
      "whyCorrect": "¡Perfecto! La razón de cambio instantánea de la posición respecto al tiempo nos da la velocidad exacta en $t = 4\\text{ s}$.",
      "methodId": "numerica-laterales",
      "hintsByMethod": {
        "numerica-laterales": [
          "La velocidad instantánea es la derivada de la posición: $v(t) = s'(t)$.",
          "Derivando término a término: $v(t) = 3t^2 - 12t + 15$.",
          "Sustituye $t = 4$ en la expresión de $v(t)$."
        ],
        "definicion-h-cero": [
          "Usando el enfoque **Definición clásica con cociente incremental: $f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$**: Calcula cuidadosamente $f(x + h)$ metiendo $(x + h)$ dentro de cada $x$.",
          "Derivando término a término: $v(t) = 3t^2 - 12t + 15$.",
          "Sustituye $t = 4$ en la expresión de $v(t)$."
        ],
        "definicion-t-x": [
          "Enfoque alternativo (**Cambio t → x (denominador t - x)**): Escribe $\\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (si te dan un punto fijo $a$, puedes usar directo $\\lim_{t \\to a} \\frac{f(t) - f(a)}{t - a}$).",
          "Derivando término a término: $v(t) = 3t^2 - 12t + 15$.",
          "Sustituye $t = 4$ en la expresión de $v(t)$."
        ]
      }
    },
    {
      "id": "der-1-ex4",
      "level": "intermedio",
      "statement": "Usando la aproximación lineal $L(x) = f(a) + f'(a)(x - a)$ de $f(x) = x^2$ centrada en $a = 3$, calcula la aproximación de $(3.02)^2$.",
      "answer": "9.12",
      "alternatives": [
        "9.12",
        "228/25"
      ],
      "placeholder": "Ej: 9.12",
      "hints": [
        "Calcula $f(3) = 9$ y $f'(3) = 2(3) = 6$.",
        "El incremento es $dx = x - a = 3.02 - 3 = 0.02$.",
        "Evalúa $L(3.02) = 9 + 6(0.02)$."
      ],
      "solutionSteps": [
        "Como $f(x) = x^2$, tenemos $f(3) = 9$ y $f'(x) = 2x \\implies f'(3) = 6$.",
        "Aplicamos $L(3.02) = 9 + 6(3.02 - 3) = 9 + 6(0.02) = 9 + 0.12 = 9.12$."
      ],
      "reviewTip": "Aplica $L(3.02) = f(3) + f'(3)(0.02)$ usando el diferencial $dy = 6 \\cdot 0.02 = 0.12$.",
      "whyCorrect": "¡Correcto! La linealización en $a = 3$ da $9.12$, sumamente cercana al valor exacto $(3.02)^2 = 9.1204$.",
      "methodId": "definicion-h-cero",
      "hintsByMethod": {
        "definicion-h-cero": [
          "Calcula $f(3) = 9$ y $f'(3) = 2(3) = 6$.",
          "El incremento es $dx = x - a = 3.02 - 3 = 0.02$.",
          "Evalúa $L(3.02) = 9 + 6(0.02)$."
        ],
        "definicion-t-x": [
          "Usando el enfoque **Definición equivalente con $t - x$: $f'(x) = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (o $\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$)**: Escribe $\\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$ (si te dan un punto fijo $a$, puedes usar directo $\\lim_{t \\to a} \\frac{f(t) - f(a)}{t - a}$).",
          "El incremento es $dx = x - a = 3.02 - 3 = 0.02$.",
          "Evalúa $L(3.02) = 9 + 6(0.02)$."
        ],
        "secantes-tangente": [
          "Enfoque alternativo (**Geométrica (Secantes → Tangente)**): Halla el par completo $(x_0, y_0)$ evaluando la función original.",
          "El incremento es $dx = x - a = 3.02 - 3 = 0.02$.",
          "Evalúa $L(3.02) = 9 + 6(0.02)$."
        ]
      }
    },
    {
      "id": "der-1-ex5",
      "level": "avanzado",
      "statement": "El costo total en dólares de fabricar $x$ artículos sigue $C(x) = 0.5x^2 + 10x + 200$. Calcula el **costo marginal** $C'(20)$ en dólares por artículo cuando $x = 20$.",
      "answer": "30",
      "alternatives": [
        "30"
      ],
      "placeholder": "Costo marginal en x = 20...",
      "hints": [
        "El costo marginal es la función derivada $C'(x)$.",
        "Derivando: $C'(x) = 0.5(2x) + 10 = x + 10$.",
        "Evalúa $C'(20)$."
      ],
      "solutionSteps": [
        "Derivamos $C(x)$: $C'(x) = x + 10$.",
        "Evaluando en $x = 20$: $C'(20) = 20 + 10 = 30$ dólares/artículo."
      ],
      "reviewTip": "La derivada de $0.5x^2$ es $1.0x = x$; la constante $200$ tiene derivada cero.",
      "whyCorrect": "¡Muy bien! En $x = 20$, producir una unidad adicional incrementa el costo aproximadamente en 30 dólares.",
      "methodId": "razon-cambio-unidades",
      "hintsByMethod": {
        "razon-cambio-unidades": [
          "El costo marginal es la función derivada $C'(x)$.",
          "Derivando: $C'(x) = 0.5(2x) + 10 = x + 10$.",
          "Evalúa $C'(20)$."
        ],
        "definicion-h-cero": [
          "Usando el enfoque **Definición clásica con cociente incremental: $f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$**: Calcula cuidadosamente $f(x + h)$ metiendo $(x + h)$ dentro de cada $x$.",
          "Derivando: $C'(x) = 0.5(2x) + 10 = x + 10$.",
          "Evalúa $C'(20)$."
        ],
        "numerica-laterales": [
          "Enfoque alternativo (**Numérica Centrada y Derivadas Laterales**): Para verificar cualquier resultado $f'(x_0)$: evalúa $\\frac{f(x_0+0.001)-f(x_0-0.001)}{0.002}$ y compara.",
          "Derivando: $C'(x) = 0.5(2x) + 10 = x + 10$.",
          "Evalúa $C'(20)$."
        ]
      }
    },
    {
      "id": "der-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula el límite del cociente incremental: $$f'(x) = \\lim_{h \\to 0} \\frac{3(x + h)^2 - 3x^2}{h}$$",
      "answer": "6*x",
      "alternatives": [
        "6x",
        "6*x"
      ],
      "placeholder": "Ej: 6x",
      "whyCorrect": "Al desarrollar $3(x+h)^2 - 3x^2 = 6xh + 3h^2$, dividir entre $h$ deja $6x + 3h$, que tiende a $6x$ cuando $h \\to 0$.",
      "reviewTip": "Expande primero $(x + h)^2 = x^2 + 2xh + h^2$, cancela $3x^2$ y factoriza $h$ antes de evaluar $h = 0$.",
      "hints": [
        "Desarrolla $3(x + h)^2 = 3x^2 + 6xh + 3h^2$.",
        "Resta $3x^2$ y saca factor común $h$ en el numerador: $h(6x + 3h)$.",
        "Cancela $h$ con el denominador y evalúa el límite cuando $h \\to 0$."
      ],
      "solutionSteps": [
        "Expandimos el numerador: $3(x + h)^2 - 3x^2 = 3(x^2 + 2xh + h^2) - 3x^2 = 6xh + 3h^2$.",
        "Factorizamos $h$ y simplificamos: $\\lim_{h \\to 0} \\frac{h(6x + 3h)}{h} = \\lim_{h \\to 0} (6x + 3h)$.",
        "Evaluamos en $h = 0$: $f'(x) = 6x$."
      ],
      "methodId": "definicion-h-cero",
      "hintsByMethod": {
        "definicion-h-cero": [
          "Desarrolla $3(x + h)^2 = 3x^2 + 6xh + 3h^2$.",
          "Resta $3x^2$ y saca factor común $h$ en el numerador: $h(6x + 3h)$.",
          "Cancela $h$ con el denominador y evalúa el límite cuando $h \\to 0$."
        ],
        "definicion-t-x": [
          "Reescribe la definición con $t \\to x$: $\\lim_{t \\to x} \\frac{3t^2 - 3x^2}{t - x}$.",
          "Factoriza la diferencia de cuadrados: $\\frac{3(t - x)(t + x)}{t - x} = 3(t + x)$.",
          "Haz $t = x$ para obtener $3(2x) = 6x$."
        ]
      }
    },
    {
      "id": "der-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Evalúa la derivada en $a = 2$ mediante la definición: $$f'(2) = \\lim_{t \\to 2} \\frac{(t^3 - 5t) - (2^3 - 5\\cdot 2)}{t - 2}$$",
      "answer": "7",
      "alternatives": [
        "7",
        "7.0"
      ],
      "placeholder": "Ej: 7",
      "whyCorrect": "Como $t^3 - 5t + 2 = (t - 2)(t^2 + 2t - 1)$, al cancelar $(t - 2)$ y evaluar en $t = 2$ resulta $2^2 + 2(2) - 1 = 7$.",
      "reviewTip": "Simplifica primero $f(2) = 8 - 10 = -2$, de modo que el numerador sea $t^3 - 5t + 2$, y factoriza $(t - 2)$.",
      "hints": [
        "Calcula $f(2) = 2^3 - 5(2) = -2$, por lo que el numerador es $t^3 - 5t + 2$.",
        "Factoriza $t^3 - 5t + 2 = (t - 2)(t^2 + 2t - 1)$ usando división sintética o agrupamiento.",
        "Cancela $(t - 2)$ y sustituye $t = 2$ en $t^2 + 2t - 1$."
      ],
      "solutionSteps": [
        "Simplificamos la constante: $2^3 - 5(2) = -2$, luego el límite es $\\lim_{t \\to 2} \\frac{t^3 - 5t + 2}{t - 2}$.",
        "Factorizamos $(t - 2)$ en el numerador: $\\lim_{t \\to 2} \\frac{(t - 2)(t^2 + 2t - 1)}{t - 2} = \\lim_{t \\to 2} (t^2 + 2t - 1)$.",
        "Evaluamos en $t = 2$: $2^2 + 2(2) - 1 = 4 + 4 - 1 = 7$."
      ],
      "methodId": "definicion-t-x",
      "hintsByMethod": {
        "definicion-t-x": [
          "Calcula $f(2) = 2^3 - 5(2) = -2$, por lo que el numerador es $t^3 - 5t + 2$.",
          "Factoriza $t^3 - 5t + 2 = (t - 2)(t^2 + 2t - 1)$ usando división sintética o agrupamiento.",
          "Cancela $(t - 2)$ y sustituye $t = 2$ en $t^2 + 2t - 1$."
        ],
        "definicion-h-cero": [
          "Plantea $f(2 + h) - f(2) = [(2 + h)^3 - 5(2 + h)] - (-2)$.",
          "Desarrolla $(2 + h)^3 = 8 + 12h + 6h^2 + h^3$ para obtener $7h + 6h^2 + h^3$.",
          "Divide entre $h$ y haz $h \\to 0$ para llegar a $7$."
        ]
      }
    },
    {
      "id": "der-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Para $f(x) = \\frac{1}{x}$, calcula $f'(2) = \\lim_{t \\to 2} \\frac{f(t) - f(2)}{t - 2}$.",
      "answer": "-1/4",
      "alternatives": [
        "-1/4",
        "-0.25"
      ],
      "placeholder": "Ej: -1/4",
      "whyCorrect": "Al restar $\\frac{1}{t} - \\frac{1}{2} = \\frac{2 - t}{2t}$ y cancelar $(t - 2)$, queda $\\lim_{t \\to 2} \\frac{-1}{2t} = -\\frac{1}{4}$.",
      "reviewTip": "Saca denominador común en $\\frac{1}{t} - \\frac{1}{2}$ y recuerda que $2 - t = -(t - 2)$.",
      "hints": [
        "Escribe el cociente incremental: $\\lim_{t \\to 2} \\frac{\\frac{1}{t} - \\frac{1}{2}}{t - 2}$.",
        "Resta las fracciones del numerador: $\\frac{1}{t} - \\frac{1}{2} = \\frac{2 - t}{2t} = \\frac{-(t - 2)}{2t}$.",
        "Cancela $(t - 2)$ y evalúa $\\frac{-1}{2t}$ en $t = 2$."
      ],
      "solutionSteps": [
        "Planteamos el límite puntual: $f'(2) = \\lim_{t \\to 2} \\frac{\\frac{1}{t} - \\frac{1}{2}}{t - 2}$.",
        "Unificamos el numerador y simplificamos $(t - 2)$: $\\lim_{t \\to 2} \\frac{2 - t}{2t(t - 2)} = \\lim_{t \\to 2} \\frac{-1}{2t}$.",
        "Evaluamos en $t = 2$: $f'(2) = -\\frac{1}{2(2)} = -\\frac{1}{4}$."
      ],
      "methodId": "secantes-tangente",
      "hintsByMethod": {
        "secantes-tangente": [
          "Escribe la pendiente de la secante entre $2$ y $t$: $\\frac{\\frac{1}{t} - \\frac{1}{2}}{t - 2}$.",
          "Opera la fracción superior: $\\frac{2 - t}{2t(t - 2)} = -\\frac{1}{2t}$.",
          "Toma el límite cuando $t \\to 2$ para obtener la pendiente tangente $-\\frac{1}{4}$."
        ],
        "definicion-t-x": [
          "Resta $\\frac{1}{t} - \\frac{1}{2} = \\frac{2 - t}{2t}$.",
          "Usa $2 - t = -(t - 2)$ para cancelar el denominador $(t - 2)$.",
          "Sustituye $t = 2$ en $-\\frac{1}{2t}$ para hallar $-\\frac{1}{4}$."
        ],
        "definicion-h-cero": [
          "Plantea $\\lim_{h \\to 0} \\frac{\\frac{1}{2+h} - \\frac{1}{2}}{h}$.",
          "Combina el numerador: $\\frac{2 - (2 + h)}{2(2 + h)h} = \\frac{-1}{2(2 + h)}$.",
          "Evalúa en $h = 0$ para obtener $-\\frac{1}{4}$."
        ]
      }
    },
    {
      "id": "der-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "definicion-h-cero",
      "statement": "Para $f(x) = \\sqrt{2x + 3}$ (con dominio $x \\ge -\\frac{3}{2}$), calcula $f'(3)$ mediante la definición por límite: $$f'(3) = \\lim_{h \\to 0} \\frac{\\sqrt{2(3 + h) + 3} - 3}{h}$$",
      "placeholder": "Ej: 1/3",
      "answer": "1/3",
      "alternatives": [
        "1/3",
        "0.3333"
      ],
      "hints": [
        "Simplifica el radicando: $2(3 + h) + 3 = 9 + 2h$, de modo que queda $\\lim_{h \\to 0} \\frac{\\sqrt{9 + 2h} - 3}{h}$ (forma $\\frac{0}{0}$).",
        "Multiplica numerador y denominador por el conjugado $\\sqrt{9 + 2h} + 3$.",
        "Cancela $h \\neq 0$ y evalúa $\\dfrac{2}{\\sqrt{9 + 2h} + 3}$ cuando $h \\to 0$."
      ],
      "hintsByMethod": {
        "definicion-h-cero": [
          "Reescribe el cociente incremental como $\\dfrac{\\sqrt{9 + 2h} - 3}{h}$.",
          "Multiplica arriba y abajo por $\\sqrt{9 + 2h} + 3$: el numerador se reduce a $(9 + 2h) - 9 = 2h$.",
          "Cancela $h$ y sustituye $h = 0$: $\\dfrac{2}{3 + 3} = \\dfrac{1}{3}$."
        ],
        "definicion-t-x": [
          "Plantea $f'(3) = \\lim_{t \\to 3} \\dfrac{\\sqrt{2t + 3} - 3}{t - 3}$.",
          "Racionaliza multiplicando por $\\sqrt{2t + 3} + 3$: el numerador queda $(2t + 3) - 9 = 2(t - 3)$.",
          "Cancela $(t - 3)$ y evalúa en $t = 3$: $\\dfrac{2}{3 + 3} = \\dfrac{1}{3}$."
        ]
      },
      "solutionSteps": [
        "Simplificamos el numerador del cociente incremental: $f(3 + h) = \\sqrt{2(3 + h) + 3} = \\sqrt{9 + 2h}$ y $f(3) = \\sqrt{9} = 3$, dando la forma $\\frac{0}{0}$ en $h = 0$.",
        "Multiplicamos numerador y denominador por el conjugado $\\sqrt{9 + 2h} + 3$ (para $h \\neq 0$ y $9 + 2h > 0$): $\\dfrac{\\sqrt{9 + 2h} - 3}{h} = \\dfrac{(9 + 2h) - 9}{h(\\sqrt{9 + 2h} + 3)} = \\dfrac{2h}{h(\\sqrt{9 + 2h} + 3)} = \\dfrac{2}{\\sqrt{9 + 2h} + 3}$.",
        "Tomamos el límite cuando $h \\to 0$: $f'(3) = \\lim_{h \\to 0} \\dfrac{2}{\\sqrt{9 + 2h} + 3} = \\dfrac{2}{3 + 3} = \\dfrac{1}{3}$. $\\therefore f'(3) = \\dfrac{1}{3}$. $\\blacksquare$"
      ],
      "whyCorrect": "Al racionalizar el cociente incremental se cancela $h$ y queda $\\frac{2}{\\sqrt{9 + 2h} + 3} \\to \\frac{2}{6} = \\frac{1}{3}$.",
      "reviewTip": "Cuando calcules derivadas por definición de funciones con raíz cuadrada, multiplica siempre por el conjugado y mantén el denominador factorizado."
    },
    {
      "id": "der-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "numerica-laterales",
      "statement": "Determina el valor de la constante $b \\in \\mathbb{R}$ tal que la función a trozos sea **derivable** en $x = 1$: $$f(x) = \\begin{cases} x^2 + 3x, & x \\le 1 \\\\ ax + b, & x > 1 \\end{cases}$$",
      "placeholder": "Ej: -1",
      "answer": "-1",
      "alternatives": [
        "-1",
        "-1.0"
      ],
      "hints": [
        "Recuerda el teorema fundamental: toda función derivable en $x = 1$ debe ser primero **continua** en $x = 1$ y además tener derivadas laterales iguales ($f'_-(1) = f'_+(1)$).",
        "Iguala las derivadas laterales en $x = 1$: a la izquierda $(x^2 + 3x)'|_{x=1} = 2(1) + 3 = 5$, y a la derecha $(ax + b)' = a$, lo que determina $a = 5$.",
        "Impón continuidad en $x = 1$: $f(1) = \\lim_{x \\to 1^+} f(x) \\implies 1^2 + 3(1) = a(1) + b$, y despeja $b$."
      ],
      "hintsByMethod": {
        "numerica-laterales": [
          "Calcula la derivada lateral izquierda: $f'_-(1) = 2(1) + 3 = 5$.",
          "Iguala con la derivada lateral derecha $f'_+(1) = a \\implies a = 5$.",
          "Aplica continuidad en $x = 1$: $4 = 5(1) + b \\implies b = -1$."
        ],
        "secantes-tangente": [
          "Para que exista una única recta tangente en $(1, f(1)) = (1, 4)$, la rama lineal $y = ax + b$ debe coincidir exactamente con la tangente a $y = x^2 + 3x$ en $x = 1$.",
          "La pendiente tangente en $x = 1$ es $m_t = 2(1) + 3 = 5$, luego $y - 4 = 5(x - 1)$.",
          "Despejando $y = 5x - 1$ identificas directamente $a = 5$ y $b = -1$."
        ]
      },
      "solutionSteps": [
        "$\\because$ Derivabilidad en $x = 1$ implica continuidad en $x = 1$, exigimos $\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) = f(1)$, es decir, $1^2 + 3(1) = a(1) + b \\iff a + b = 4$.",
        "Para que exista $f'(1)$, las derivadas laterales deben coincidir: $f'_-(1) = \\left.(2x + 3)\\right|_{x=1} = 5$ y $f'_+(1) = a \\implies a = 5$.",
        "Sustituimos $a = 5$ en la condición de continuidad $a + b = 4$: $5 + b = 4 \\iff b = -1$.",
        "Verificación: con $a = 5, b = -1$, $f$ es continua en $1$ ($f(1)=4$) y $f'_-(1) = f'_+(1) = 5$. $\\therefore b = -1$. $\\blacksquare$"
      ],
      "whyCorrect": "Igualar las derivadas laterales fija $a = 5$, y la continuidad en $x = 1$ impone $a + b = 4$, de donde $b = -1$.",
      "reviewTip": "En problemas de derivabilidad por tramos siempre se necesitan dos ecuaciones: una de continuidad ($L_- = L_+ = f(x_0)$) y otra de pendientes ($f'_- = f'_+$)."
    }
  ],
  "quiz": [
    {
      "question": "¿Qué representa geométricamente el límite $\\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$?",
      "options": [
        "La pendiente de la recta tangente a la curva y = f(x) en el punto x = x₀",
        "La pendiente de la recta secante entre x = 0 y x = h",
        "El área encerrada bajo la curva y = f(x)",
        "La ordenada al origen de la curva original"
      ],
      "correctIndex": 0,
      "explanation": "Cuando $h \\to 0$, las rectas secantes que pasan por $(x_0, f(x_0))$ y $(x_0+h, f(x_0+h))$ convergen hacia la recta tangente, y sus pendientes convergen a $f'(x_0)$.",
      "methodId": "secantes-tangente"
    },
    {
      "question": "Si una función $f(x)$ es derivable en $x = a$, ¿cuál de las siguientes afirmaciones es siempre verdadera?",
      "options": [
        "La función f(x) es obligatoriamente continua en x = a",
        "La derivada f'(a) vale siempre cero",
        "La gráfica tiene una esquina angulosa en x = a",
        "La función no tiene límite cuando x tiende a a"
      ],
      "correctIndex": 0,
      "explanation": "Un teorema fundamental del cálculo establece que toda función derivable en un punto es necesariamente continua en dicho punto.",
      "methodId": "definicion-t-x"
    },
    {
      "methodId": "definicion-t-x",
      "question": "¿Qué límite equivale exactamente a la derivada $f'(x)$ usando la forma alternativa $t \\to x$?",
      "options": [
        "$\\lim_{t \\to \\infty} \\frac{f(t)}{t}$",
        "$\\lim_{t \\to 0} \\frac{f(t) - f(x)}{t}$",
        "$\\lim_{t \\to x} \\frac{f(t) + f(x)}{t - x}$",
        "$\\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}$"
      ],
      "correctIndex": 3,
      "explanation": "Haciendo $t = x + h$ (así $h = t - x \\to 0$), el cociente incremental se convierte en $\\lim_{t\\to x}\\frac{f(t)-f(x)}{t-x}$."
    },
    {
      "methodId": "linealizacion-diferenciales",
      "question": "Usando linealización en $a = 9$, ¿qué aproximación lineal se obtiene para $\\sqrt{9.12}$?",
      "options": [
        "$3.02$",
        "$3.06$",
        "$3.12$",
        "$3.01$"
      ],
      "correctIndex": 0,
      "explanation": "$f(9) = 3$, $f'(9) = \\frac{1}{2\\sqrt{9}} = \\frac{1}{6}$, $dx = 0.12 \\implies L(9.12) = 3 + \\frac{1}{6}(0.12) = 3.02$."
    }
  ]
});
})(window.MatInteractiva);
