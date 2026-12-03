/* ==========================================================================
   MATETIC - Tema Autónomo: Derivadas — Razones de Cambio Relacionadas, Diferenciales y Polinomios de Taylor
   Archivo: js/data/topics/der-5.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('derivadas', {
    "id": "der-5",
    "title": "Razones de Cambio Relacionadas, Diferenciales y Polinomios de Taylor",
    "summary": "Tasas de variación conectadas mediante derivación implícita en el tiempo, aproximación lineal, diferenciales, propagación de errores, polinomios de Taylor/Maclaurin y resto de Lagrange.",
    "graphPreset": "sin(x)",
    "interactiveGraph": {
      "mode": "derivatives",
      "title": "Laboratorio de Linealización, Diferenciales y Aproximación de Taylor",
      "description": "Compara una curva suave con su recta tangente $L(x) = f(a) + f'(a)(x - a)$ (polinomio de Taylor de grado $1$) y observa cómo el error se vuelve diminuto cerca de $x_0$.",
      "fnExpr": "sin(x)",
      "x0": 0,
      "h": 0.4,
      "xDomain": [-4, 4],
      "yDomain": [-2.5, 2.5],
      "presets": [
        {
          "label": "$\\operatorname{sen}(x)$ y linealización en $x_0 = 0$",
          "expr": "sin(x)",
          "x0": 0,
          "h": 0.4
        },
        {
          "label": "Taylor $P_3(x) = x - x^3/6$ de $\\operatorname{sen}(x)$",
          "expr": "x - x^3/6",
          "x0": 0,
          "h": 0.4
        },
        {
          "label": "Raíz $\\sqrt{x}$ y aproximación en $x_0 = 4$",
          "expr": "sqrt(x)",
          "x0": 4,
          "h": 0.5
        },
        {
          "label": "Exponencial $e^x$ en $x_0 = 0$",
          "expr": "exp(x)",
          "x0": 0,
          "h": 0.4
        }
      ]
    },
    "demoAnimations": [
      "der-velocidad-instantanea",
      "der-secante-tangente"
    ],
    "theory": {
      "intro": [
        "En fenómenos dinámicos reales, distintas magnitudes geométricas o físicas cambian simultáneamente al transcurrir el tiempo $t$: el radio y el volumen de un globo que se infla, los extremos de una escalera que desliza o la sombra proyectada por una persona que camina. El método de **Razones de Cambio Relacionadas** conecta sus velocidades instantáneas derivando implícitamente respecto a $t$.",
        "Por otro lado, los **Diferenciales** y los **Polinomios de Taylor** permiten aproximar funciones complejas ($\\sqrt{x}$, $e^x$, $\\operatorname{sen} x$, $\\ln x$) mediante polinomios de grado $1, 2, 3, \\dots$ con control riguroso del error gracias al **Resto de Lagrange**, constituyendo el cimiento del cálculo numérico y de la ingeniería moderna."
      ],
      "simpleIntro": "Aquí usamos la derivada para tres superpoderes prácticos: conectar qué tan rápido cambian dos medidas ligadas al tiempo, estimar errores pequeños con diferenciales, y reemplazar funciones difíciles por polinomios fáciles (Taylor) controlando qué tan exacta es la aproximación.",
      "prerequisites": [
        "Regla de la cadena y derivación implícita de ecuaciones geométricas.",
        "Derivadas de orden superior $f''(x), f'''(x), \\dots, f^{(n)}(x)$ y notación factorial $n!$.",
        "Fórmulas básicas de geometría plana y del espacio (Pitágoras, áreas y volúmenes)."
      ],
      "simplePrereqs": "Debes dominar la regla de la cadena, calcular segunda y tercera derivada, y recordar fórmulas básicas como Pitágoras, área del círculo y volumen de esfera o cono.",
      "detailedExplanation": [
        "**1. Estrategia para Razones de Cambio Relacionadas:** Cuando dos o más variables $x(t), y(t), r(t), V(t)$ dependen del tiempo $t$, vincula las variables mediante una ecuación geométrica **general** (válida en cualquier instante $t$, nunca sustituyendo datos instantáneos antes de derivar). Luego deriva ambos miembros respecto a $t$ aplicando regla de la cadena —por ejemplo, $\\frac{d}{dt}(r^3) = 3r^2 \\frac{dr}{dt}$— y **solo al final** sustituye el instante dado para despejar la tasa desconocida.",
        "**2. Linealización y Diferenciales:** Cerca de $x = a$, una función derivable se aproxima mediante su recta tangente: $$L(x) = f(a) + f'(a)(x - a)$$ Si llamamos $dx = \\Delta x = x - a$ al incremento en la entrada, el **diferencial** $dy = f'(a)\\,dx$ aproxima el cambio real $\\Delta y = f(a + dx) - f(a)$. Esto permite estimar raíces o logaritmos mentalmente y cuantificar la **propagación de errores**: error absoluto $|\\Delta y| \\approx |dy|$ y error relativo $\\frac{dy}{y}$.",
        "**3. Polinomios de Taylor y Maclaurin:** Mientras la linealización iguala solo valor y primera derivada en $a$, el **Polinomio de Taylor de grado $n$ centrado en $a$** iguala todas las derivadas hasta orden $n$: $$P_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f'(a)(x-a) + \\frac{f''(a)}{2!}(x-a)^2 + \\dots + \\frac{f^{(n)}(a)}{n!}(x-a)^n$$ Cuando $a = 0$, recibe el nombre de **Polinomio de Maclaurin**.",
        "**4. Teorema de Taylor y Resto de Lagrange:** La diferencia exacta $R_n(x) = f(x) - P_n(x)$ satisface que existe un punto intermedio $c$ entre $a$ y $x$ tal que $$R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$$ Si conocemos una cota superior $M \\ge |f^{(n+1)}(t)|$ en el intervalo entre $a$ y $x$, garantizamos rigurosamente que $|R_n(x)| \\le \\frac{M}{(n+1)!}|x - a|^{n+1}$."
      ],
      "detailedSimple": [
        "En razones relacionadas, primero armas la ecuación con letras (como $x^2 + y^2 = L^2$), derivas todo respecto al tiempo $t$ sacando $\\frac{dx}{dt}$ y $\\frac{dy}{dt}$, y solo al final metes los números del instante pedido.",
        "La linealización reemplaza un tramo pequeño de curva por su recta tangente; el diferencial $dy = f'(a)\\,dx$ mide cuánto sube o baja esa tangente y sirve para estimar valores y errores de medición.",
        "Un polinomio de Taylor mejora la tangente agregando términos cuadráticos, cúbicos, etc., ajustados con $\\frac{f^{(k)}(a)}{k!}$ para abrazar la curva cada vez más lejos del punto $a$.",
        "El resto de Lagrange te dice el tamaño máximo que puede tener el error al cortar el polinomio en grado $n$: depende de la derivada siguiente $f^{(n+1)}$ y de $(x - a)^{n+1}$."
      ],
      "concepts": [
        {
          "title": "1. Regla de Oro en Razones Relacionadas",
          "body": "**Nunca** sustituyas los valores numéricos de variables cambiantes antes de derivar respecto a $t$. Solo las constantes fijas del problema (como el largo rígido de una escalera) se colocan como números desde el inicio.",
          "simple": "Si algo cambia con el tiempo, déjalo como letra hasta DESPUÉS de derivar; si lo pones como número antes, su derivada saldría cero por error."
        },
        {
          "title": "2. Diferencial $dy$ vs. Incremento Real $\\Delta y$",
          "body": "El cambio real sobre la curva es $\\Delta y = f(a + \\Delta x) - f(a)$, mientras el diferencial es el cambio sobre la tangente: $dy = f'(a)\\,dx$. Para $dx$ pequeño, $\\Delta y \\approx dy$ y el error relativo de $y = x^k$ cumple $\\frac{dy}{y} = k\\frac{dx}{x}$.",
          "simple": "$\\Delta y$ es el salto exacto en la curva y $dy$ es el salto sobre la recta tangente; cuando $dx$ es pequeño son prácticamente iguales.",
          "graphLabel": "Ver linealización de √x en graficador",
          "graphPayload": {
            "kind": "derivative",
            "expr": "sqrt(x)",
            "tangentX": 4,
            "showDerivative": true
          }
        },
        {
          "title": "3. Polinomios de Maclaurin Fundamentales ($a = 0$)",
          "body": "- $e^x \\approx 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$\n- $\\operatorname{sen}(x) \\approx x - \\frac{x^3}{3!} + \\frac{x^5}{5!}$\n- $\\cos(x) \\approx 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!}$\n- $\\ln(1 + x) \\approx x - \\frac{x^2}{2} + \\frac{x^3}{3}$",
          "simple": "Observa la simetría: $\\operatorname{sen}(x)$ (impar) solo tiene potencias impares, $\\cos(x)$ (par) solo pares, y $e^x$ las lleva todas positivas."
        },
        {
          "title": "4. Cota de Error de Lagrange",
          "body": "Para acotar $|f(x) - P_n(x)|$ en un intervalo que contiene a $a$ y $x$, busca el máximo $M$ de $|f^{(n+1)}(t)|$ en ese intervalo y aplica: $$|R_n(x)| \\le \\frac{M}{(n+1)!}|x - a|^{n+1}$$",
          "simple": "A mayor grado $n$ o menor distancia $|x - a|$, el factorial $(n+1)!$ abajo y la potencia $(x-a)^{n+1}$ aplastan el error rapidísimo."
        }
      ],
      "theorems": [
        {
          "badge": "Aproximación Local",
          "title": "Teorema de Taylor con Resto de Lagrange",
          "hypothesis": "Sea $f$ una función con derivadas continuas hasta orden $n$ en el intervalo cerrado entre $a$ y $x$, y derivable de orden $n+1$ en el intervalo abierto.",
          "statement": "Existe un número $c$ estrictamente entre $a$ y $x$ tal que $$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$$",
          "proofSteps": [
            "Definimos $R_n(x) = f(x) - P_n(x)$ y el número $K$ tal que $R_n(x) = K(x - a)^{n+1}$.",
            "Construimos la función auxiliar $g(t) = f(x) - \\sum_{k=0}^{n} \\frac{f^{(k)}(t)}{k!}(x - t)^k - K(x - t)^{n+1}$, verificando $g(x) = 0$ y $g(a) = 0$.",
            "Por el Teorema de Rolle existe $c$ entre $a$ y $x$ con $g'(c) = 0$; al derivar $g(t)$, la suma se cancela telescópicamente dejando $g'(t) = -\\frac{f^{(n+1)}(t)}{n!}(x - t)^n + (n+1)K(x - t)^n$.",
            "Igualando $g'(c) = 0$ y despejando $K$ resulta $K = \\frac{f^{(n+1)}(c)}{(n+1)!}$, completando la fórmula. $\\blacksquare$"
          ],
          "simple": "El Teorema de Taylor generaliza el Teorema del Valor Medio: el error exacto tiene la misma forma que el siguiente término del polinomio, evaluado en algún punto intermedio $c$."
        },
        {
          "badge": "Propagación",
          "title": "Regla Logarítmica de Error Relativo para Productos y Potencias",
          "hypothesis": "Sea $y = C \\cdot x_1^{p_1} x_2^{p_2}$ con $y > 0$ y variables medidas con errores pequeños $dx_1, dx_2$.",
          "statement": "El error relativo aproximado cumple $$\\frac{dy}{y} = p_1 \\frac{dx_1}{x_1} + p_2 \\frac{dx_2}{x_2}$$",
          "proofSteps": [
            "Tomamos logaritmo natural: $\\ln y = \\ln C + p_1 \\ln x_1 + p_2 \\ln x_2$.",
            "Aplicamos el operador diferencial a ambos miembros: $\\frac{dy}{y} = 0 + p_1 \\frac{dx_1}{x_1} + p_2 \\frac{dx_2}{x_2}$.",
            "En particular, para una sola variable $V = \\frac{4}{3}\\pi r^3$, $\\frac{dV}{V} = 3\\frac{dr}{r}$: un error del $1\\%$ en el radio produce un error del $3\\%$ en el volumen. $\\blacksquare$"
          ],
          "simple": "En fórmulas de potencias como áreas ($r^2$) o volúmenes ($r^3$), el error porcentual simplemente se multiplica por el exponente."
        }
      ],
      "formulas": [
        {
          "label": "Linealización y Diferencial",
          "expr": "L(x) = f(a) + f'(a)(x - a) \\quad ; \\quad dy = f'(a)\\,dx",
          "note": "Es el polinomio de Taylor de primer grado $P_1(x)$ centrado en $a$.",
          "simple": "Sumas al valor conocido $f(a)$ la pendiente $f'(a)$ multiplicada por el paso pequeño $(x - a)$."
        },
        {
          "label": "Polinomio de Taylor de Grado $n$ en $x = a$",
          "expr": "P_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k",
          "note": "Si $a = 0$ se llama Polinomio de Maclaurin.",
          "simple": "Cada término toma la $k$-ésima derivada en $a$, la divide entre $k!$ y multiplica por $(x - a)^k$."
        },
        {
          "label": "Resto de Lagrange (Error de Truncamiento)",
          "expr": "R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}, \\quad c \\text{ entre } a \\text{ y } x",
          "note": "Permite certificar cuántas cifras decimales exactas garantiza $P_n(x)$.",
          "simple": "Es el término siguiente al último que incluiste, pero con la derivada evaluada en un punto intermedio $c$."
        },
        {
          "label": "Derivación de Razones Relacionadas en el Tiempo",
          "expr": "\\frac{d}{dt}[g(u(t))] = g'(u(t))\\cdot\\frac{du}{dt}",
          "note": "Respeta siempre los signos: una magnitud que disminuye tiene tasa negativa ($du/dt < 0$).",
          "simple": "Cada variable geométrica que depende del tiempo saca su velocidad $\\frac{du}{dt}$ al derivar."
        }
      ]
    },
    "methods": [
      {
        "id": "razones-relacionadas",
        "badge": "Forma 1 · Razones de Cambio Relacionadas",
        "title": "Protocolo en 4 pasos: Ecuación geométrica, derivación en $t$ y sustitución final",
        "when": "Cuando dos o más magnitudes geométricas (longitudes, ángulos, áreas, volúmenes) varían con el tiempo $t$ y conoces la velocidad de una para hallar otra.",
        "idea": "Plantea la relación estática que vincula las variables (Pitágoras, semejanza de triángulos, trigonometría o volumen), deriva implícitamente respecto a $t$ y evalúa en el instante dado.",
        "simple": "Dibuja el esquema con letras, escribe la fórmula que une las variables, deriva todo respecto a $t$ y solo al final mete los números del instante.",
        "steps": [
          "Dibuja la situación y distingue claramente qué cantidades son constantes y cuáles varían con $t$.",
          "Escribe una ecuación que relacione la variable con tasa conocida y la variable con tasa incógnita.",
          "Deriva ambos lados respecto a $t$ usando la regla de la cadena y despeja la tasa buscada sustituyendo los valores instantáneos."
        ],
        "miniExample": "En un círculo $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$. Si $r = 5$ y $\\frac{dr}{dt} = 2$, entonces $\\frac{dA}{dt} = 20\\pi$.",
        "moreExamples": [
          {
            "title": "Cubo en expansión térmica",
            "problem": "La arista $L$ de un cubo crece a razón de $0.5\\text{ cm/s}$. Halla $\\frac{dV}{dt}$ cuando $L = 4\\text{ cm}$.",
            "steps": [
              "Volumen $V = L^3 \\implies \\frac{dV}{dt} = 3L^2 \\frac{dL}{dt}$.",
              "Sustituimos $L = 4$ y $\\frac{dL}{dt} = 0.5$: $\\frac{dV}{dt} = 3(16)(0.5) = 24\\text{ cm}^3/\\text{s}$."
            ],
            "result": "$24\\text{ cm}^3/\\text{s}$"
          },
          {
            "title": "Ángulo de elevación con trigonometría",
            "problem": "Un globo sube verticalmente a $4\\text{ m/s}$ a $30\\text{ m}$ horizontales de un observador. Halla $\\frac{d\\theta}{dt}$ cuando la altura es $y = 40\\text{ m}$.",
            "steps": [
              "Relación $\\tan\\theta = \\frac{y}{30} \\implies \\sec^2\\theta \\frac{d\\theta}{dt} = \\frac{1}{30}\\frac{dy}{dt}$.",
              "Cuando $y = 40$, la hipotenusa es $50$, así $\\cos\\theta = \\frac{3}{5}$ y $\\sec^2\\theta = \\frac{25}{9}$; luego $\\frac{d\\theta}{dt} = \\frac{9}{25}\\cdot\\frac{4}{30} = \\frac{6}{125}\\text{ rad/s}$."
            ],
            "result": "$\\frac{6}{125}\\text{ rad/s}$"
          }
        ],
        "tags": ["derivadas", "razones-relacionadas", "implicita"]
      },
      {
        "id": "linealizacion-diferenciales",
        "badge": "Forma 2 · Linealización $L(x)$ y Diferencial $dy$",
        "title": "Aproximar valores de funciones mediante la recta tangente en un punto cómodo $a$",
        "when": "Para estimar sin calculadora expresiones como $\\sqrt{4.08}$, $\\sqrt[3]{8.12}$ o $\\ln(1.03)$ cerca de un punto exacto $a$.",
        "idea": "Elige un punto cercano $a$ donde $f(a)$ y $f'(a)$ sean exactos y sencillos, y calcula $f(a + dx) \\approx f(a) + f'(a)\\,dx$.",
        "simple": "Toma el valor fácil más cercano $a$, calcula la pendiente ahí y súmale pendiente por la pequeña diferencia $dx$.",
        "steps": [
          "Identifica la función $f(x)$, un punto cómodo $a$ cercano al valor pedido y el incremento $dx = x - a$.",
          "Calcula $f(a)$ y la derivada $f'(a)$.",
          "Aplica $f(a + dx) \\approx f(a) + f'(a)\\,dx$."
        ],
        "miniExample": "Para $\\ln(1.04)$ con $f(x) = \\ln x$ en $a = 1$: $f(1) = 0$, $f'(1) = 1$, $dx = 0.04 \\implies \\ln(1.04) \\approx 0 + 1(0.04) = 0.04$.",
        "moreExamples": [
          {
            "title": "Aproximación de raíz cúbica",
            "problem": "Estima $\\sqrt[3]{8.12}$ mediante diferenciales.",
            "steps": [
              "Tomamos $f(x) = x^{1/3}$, $a = 8$, $dx = 0.12$. Entonces $f(8) = 2$ y $f'(x) = \\frac{1}{3x^{2/3}} \\implies f'(8) = \\frac{1}{12}$.",
              "$\\sqrt[3]{8.12} \\approx 2 + \\frac{1}{12}(0.12) = 2.01$."
            ],
            "result": "$2.01$"
          },
          {
            "title": "Aproximación de una potencia cercana a $2$",
            "problem": "Estima $(1.98)^5$ usando linealización en $a = 2$.",
            "steps": [
              "$f(x) = x^5$, $f(2) = 32$, $f'(x) = 5x^4 \\implies f'(2) = 80$, con $dx = -0.02$.",
              "$(1.98)^5 \\approx 32 + 80(-0.02) = 32 - 1.6 = 30.4$."
            ],
            "result": "$30.4$"
          }
        ],
        "tags": ["derivadas", "diferenciales", "linealizacion"]
      },
      {
        "id": "propagacion-errores",
        "badge": "Forma 3 · Propagación de Errores con Diferenciales",
        "title": "Estimar error máximo absoluto ($|dy|$) y error relativo ($|dy/y|$)",
        "when": "En física e ingeniería cuando una medida tiene tolerancia $\\pm\\Delta x$ y necesitas la tolerancia resultante en el área, volumen o resistencia.",
        "idea": "Usa $|\\Delta y| \\approx |f'(x)\\,dx|$ para el error absoluto y divide entre $y$ (o usa derivación logarítmica) para el error relativo porcentual.",
        "simple": "El diferencial traduce el margen de error de tu regla o sensor en el margen de error final del cálculo.",
        "steps": [
          "Escribe la magnitud dependiente $y = f(x)$ y el error de medición $dx$.",
          "Calcula el error absoluto máximo aproximado $|dy| = |f'(x)|\\,|dx|$.",
          "Divide $\\frac{|dy|}{|y|}$ (y multiplica por $100\\%$ si se pide en porcentaje) para hallar el error relativo."
        ],
        "miniExample": "Si el radio $r = 10\\text{ cm}$ tiene error $dr = 0.1\\text{ cm}$ ($1\\%$), el área $A = \\pi r^2$ tiene error relativo $\\frac{dA}{A} = 2\\frac{dr}{r} = 2\\%$.",
        "moreExamples": [
          {
            "title": "Error absoluto en volumen de esfera",
            "problem": "El radio de una esfera se mide como $r = 10\\text{ cm}$ con error máximo $0.05\\text{ cm}$. Estima el error máximo en $V = \\frac{4}{3}\\pi r^3$.",
            "steps": [
              "Derivamos: $dV = 4\\pi r^2\\,dr$.",
              "Sustituimos $r = 10$ y $dr = 0.05$: $dV = 4\\pi(100)(0.05) = 20\\pi \\approx 62.83\\text{ cm}^3$."
            ],
            "result": "$20\\pi\\text{ cm}^3$"
          },
          {
            "title": "Error relativo porcentual en energía cinética",
            "problem": "Si la velocidad $v$ en $E = \\frac{1}{2}mv^2$ ($m$ fija) se mide con $1.5\\%$ de error, ¿cuál es el error relativo porcentual en $E$?",
            "steps": [
              "Como $E$ es proporcional a $v^2$, por diferencial logarítmico $\\frac{dE}{E} = 2\\frac{dv}{v}$.",
              "Multiplicamos $2 \\times 1.5\\% = 3\\%$."
            ],
            "result": "$3\\%$"
          }
        ],
        "tags": ["derivadas", "errores", "diferenciales"]
      },
      {
        "id": "polinomio-taylor-maclaurin",
        "badge": "Forma 4 · Polinomios de Taylor y Maclaurin",
        "title": "Construir $P_n(x)$ calculando derivadas en $a$ o sustituyendo en polinomios conocidos",
        "when": "Para aproximar funciones con precisión cuadrática, cúbica o superior alrededor de $x = a$.",
        "idea": "Calcula $f^{(k)}(a)$ para $k = 0, 1, \\dots, n$ y arma $\\sum \\frac{f^{(k)}(a)}{k!}(x - a)^k$; para composiciones como $e^{-x^2}$, sustituye directamente $-x^2$ en el Maclaurin de $e^u$.",
        "simple": "Arma una tablita con $f(a), f'(a), f''(a), \\dots$, divide cada una entre $0!, 1!, 2!, \\dots$ y multiplícala por $(x - a)^k$.",
        "steps": [
          "Calcula las derivadas sucesivas $f(x), f'(x), \\dots, f^{(n)}(x)$ y evalúalas en $x = a$.",
          "Forma cada coeficiente $c_k = \\frac{f^{(k)}(a)}{k!}$.",
          "Escribe $P_n(x) = c_0 + c_1(x - a) + c_2(x - a)^2 + \\dots + c_n(x - a)^n$."
        ],
        "miniExample": "Para $f(x) = \\cos x$ en $a = 0$: $f(0) = 1, f'(0) = 0, f''(0) = -1 \\implies P_2(x) = 1 - \\frac{x^2}{2}$.",
        "moreExamples": [
          {
            "title": "Polinomio de Taylor de $\\ln(x)$ centrado en $a = 1$",
            "problem": "Halla el polinomio de Taylor $P_3(x)$ de $f(x) = \\ln(x)$ en $a = 1$.",
            "steps": [
              "$f(1) = 0$, $f'(x) = x^{-1} \\implies f'(1) = 1$, $f''(x) = -x^{-2} \\implies f''(1) = -1$, $f'''(x) = 2x^{-3} \\implies f'''(1) = 2$.",
              "$P_3(x) = 0 + 1(x-1) + \\frac{-1}{2!}(x-1)^2 + \\frac{2}{3!}(x-1)^3 = (x-1) - \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{3}$."
            ],
            "result": "$(x-1) - \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{3}$"
          },
          {
            "title": "Atajo por sustitución en Maclaurin de $e^u$",
            "problem": "Halla $P_4(x)$ en $a = 0$ para $g(x) = e^{-x^2}$.",
            "steps": [
              "Partimos de $e^u \\approx 1 + u + \\frac{u^2}{2}$ y sustituimos $u = -x^2$.",
              "Obtenemos directamente $P_4(x) = 1 - x^2 + \\frac{x^4}{2}$ sin calcular cuatro derivadas por producto."
            ],
            "result": "$1 - x^2 + \\frac{x^4}{2}$"
          }
        ],
        "tags": ["derivadas", "taylor", "maclaurin"]
      },
      {
        "id": "resto-lagrange",
        "badge": "Forma 5 · Cota del Error con Resto de Lagrange",
        "title": "Garantizar el error máximo $|R_n(x)| \\le \\frac{M}{(n+1)!}|x - a|^{n+1}$",
        "when": "Cuando necesitas demostrar con rigor cuánta precisión tiene un polinomio de Taylor o qué grado $n$ elegir para lograr cierto error.",
        "idea": "Acota la derivada de orden $(n+1)$ en el intervalo $[a, x]$ por un número sencillo $M$ y evalúa $\\frac{M|x-a|^{n+1}}{(n+1)!}$.",
        "simple": "Calcula una derivada más que el grado del polinomio, busca su valor más grande $M$ en el intervalo y aplica $\\frac{M|x-a|^{n+1}}{(n+1)!}$.",
        "steps": [
          "Calcula $f^{(n+1)}(t)$ y encuentra una cota superior $M$ de $|f^{(n+1)}(t)|$ para todo $t$ entre $a$ y $x$.",
          "Sustituye $M$, $n+1$ y $|x - a|$ en $|R_n(x)| \\le \\frac{M}{(n+1)!}|x - a|^{n+1}$.",
          "Compara la cota obtenida con la tolerancia deseada."
        ],
        "miniExample": "Para $\\operatorname{sen}(0.2) \\approx 0.2$ con $P_1(x) = x$: $|f''(t)| = |{-\\operatorname{sen} t}| \\le 1$, pero como $P_2(x) = x$ también, usamos $n = 2$: $|R_2(0.2)| \\le \\frac{1}{6}(0.2)^3 \\approx 0.00133$.",
        "moreExamples": [
          {
            "title": "Cota de error para $\\cos(0.1)$ con $P_2(x) = 1 - \\frac{x^2}{2}$",
            "problem": "Acota el error de aproximar $\\cos(0.1)$ mediante $P_2(0.1) = 0.995$.",
            "steps": [
              "Como el término de grado $3$ es cero ($P_3 = P_2$), usamos $n = 3$ y $f^{(4)}(t) = \\cos t$, con $|\\cos t| \\le 1 = M$.",
              "$|R_3(0.1)| \\le \\frac{1}{4!}(0.1)^4 = \\frac{0.0001}{24} \\approx 4.17 \\times 10^{-6}$."
            ],
            "result": "$|R_3(0.1)| \\le 4.17 \\times 10^{-6}$"
          },
          {
            "title": "Elegir el grado $n$ para aproximar $e^{0.5}$",
            "problem": "Halla la cota de Lagrange al aproximar $e^{0.5}$ con $P_3(x)$ (usando $e^{0.5} < 2$).",
            "steps": [
              "Para $t \\in [0, 0.5]$, $f^{(4)}(t) = e^t \\le e^{0.5} < 2 = M$.",
              "$|R_3(0.5)| \\le \\frac{2}{24}(0.5)^4 = \\frac{1}{12}\\cdot\\frac{1}{16} = \\frac{1}{192} \\approx 0.0052$."
            ],
            "result": "$\\frac{1}{192} \\approx 0.0052$"
          }
        ],
        "tags": ["derivadas", "taylor", "lagrange", "error"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: Razones relacionadas — Escalera deslizándose sobre una pared",
        "methodId": "razones-relacionadas",
        "problem": "Una escalera rígida de $5\\text{ m}$ está apoyada contra una pared vertical. Si su base se aleja de la pared a razón constante de $\\frac{dx}{dt} = 0.6\\text{ m/s}$, ¿con qué rapidez desciende el extremo superior $\\frac{dy}{dt}$ en el instante en que la base está a $x = 3\\text{ m}$ de la pared?",
        "steps": [
          {
            "title": "Paso 1: Plantear la relación geométrica general (Teorema de Pitágoras)",
            "math": "x(t)^2 + y(t)^2 = 5^2 = 25",
            "reason": "La longitud $5\\text{ m}$ es constante, pero tanto $x$ como $y$ varían con el tiempo $t$."
          },
          {
            "title": "Paso 2: Derivar implícitamente respecto al tiempo t",
            "math": "2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}",
            "reason": "Derivamos cada cuadrado con regla de la cadena y despejamos $\\frac{dy}{dt}$."
          },
          {
            "title": "Paso 3: Hallar y en el instante x = 3 y sustituir",
            "math": "y = \\sqrt{25 - 3^2} = 4\\text{ m} \\implies \\frac{dy}{dt} = -\\frac{3}{4}(0.6) = -0.45\\text{ m/s}",
            "reason": "El signo negativo confirma que la altura $y$ disminuye a razón de $0.45\\text{ m/s}$."
          }
        ],
        "graphPayload": {
          "kind": "derivative",
          "expr": "sqrt(25 - x^2)",
          "tangentX": 3,
          "showDerivative": true
        },
        "simple": "Unimos $x$ e $y$ con Pitágoras ($x^2 + y^2 = 25$), derivamos respecto al tiempo ($2x\\dot{x} + 2y\\dot{y} = 0$) y al sustituir $x = 3, y = 4, \\dot{x} = 0.6$ obtenemos $-0.45\\text{ m/s}$.",
        "alternativeMethods": [
          {
            "methodId": "razones-relacionadas",
            "badge": "Método 2 · Despeje explícito $y(t) = \\sqrt{25 - x(t)^2}$",
            "title": "Derivar la raíz con regla de la cadena",
            "when": "Confirma que la derivación explícita produce la misma fórmula $-\\frac{x}{y}\\frac{dx}{dt}$.",
            "simple": "Aunque despejes $y = \\sqrt{25 - x^2}$ antes de derivar, la cadena da exactamente lo mismo.",
            "steps": [
              "Derivamos $y = (25 - x^2)^{1/2}$ respecto a $t$: $\\frac{dy}{dt} = \\frac{-x}{\\sqrt{25 - x^2}}\\frac{dx}{dt}$.",
              "Evaluando en $x = 3$ y $\\frac{dx}{dt} = 0.6$: $\\frac{dy}{dt} = \\frac{-3}{4}(0.6) = -0.45\\text{ m/s}$."
            ],
            "result": "$-0.45\\text{ m/s}$"
          },
          {
            "methodId": "linealizacion-diferenciales",
            "badge": "Método 3 · Enfoque de diferenciales $dy = -\\frac{x}{y}\\,dx$",
            "title": "Estimar el descenso en $\\Delta t = 0.01\\text{ s}$",
            "when": "Ayuda a interpretar físicamente la velocidad instantánea como razón de diferenciales.",
            "simple": "En $0.01\\text{ s}$ la base avanza $0.006\\text{ m}$ y la punta baja $0.0045\\text{ m}$, lo que equivale a $-0.45\\text{ m/s}$.",
            "steps": [
              "En $\\Delta t = 0.01\\text{ s}$, el desplazamiento horizontal es $dx = 0.6(0.01) = 0.006\\text{ m}$.",
              "El diferencial vertical es $dy = -\\frac{3}{4}(0.006) = -0.0045\\text{ m}$, luego $\\frac{dy}{dt} = \\frac{-0.0045}{0.01} = -0.45\\text{ m/s}$."
            ],
            "result": "$-0.45\\text{ m/s}$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Razones relacionadas en 3D — Globo esférico inflándose",
        "methodId": "razones-relacionadas",
        "problem": "Se bombea aire a un globo esférico a razón constante de $\\frac{dV}{dt} = 100\\pi\\text{ cm}^3/\\text{s}$. ¿Con qué rapidez aumenta el radio $\\frac{dr}{dt}$ y el área superficial $\\frac{dS}{dt}$ cuando $r = 5\\text{ cm}$?",
        "steps": [
          {
            "title": "Paso 1: Relacionar volumen V y radio r, y derivar respecto a t",
            "math": "V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}",
            "reason": "Observa que $\\frac{dV}{dr} = 4\\pi r^2$ es precisamente el área superficial de la esfera."
          },
          {
            "title": "Paso 2: Sustituir dV/dt = 100π y r = 5 para hallar dr/dt",
            "math": "100\\pi = 4\\pi (5)^2 \\frac{dr}{dt} = 100\\pi \\frac{dr}{dt} \\implies \\frac{dr}{dt} = 1\\text{ cm/s}",
            "reason": "En ese instante el radio crece exactamente $1\\text{ cm/s}$."
          },
          {
            "title": "Paso 3: Calcular la rapidez de cambio del área superficial S = 4πr²",
            "math": "\\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} = 8\\pi (5)(1) = 40\\pi\\text{ cm}^2/\\text{s}",
            "reason": "Reutilizamos el valor recién hallado $\\frac{dr}{dt} = 1\\text{ cm/s}$."
          }
        ],
        "simple": "Derivamos $V = \\frac{4}{3}\\pi r^3$ obteniendo $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$; al sustituir $r = 5$ sale $\\frac{dr}{dt} = 1\\text{ cm/s}$ y con eso $\\frac{dS}{dt} = 40\\pi\\text{ cm}^2/\\text{s}$.",
        "alternativeMethods": [
          {
            "methodId": "razones-relacionadas",
            "badge": "Método 2 · Relación directa entre S y V sin pasar por dr/dt",
            "title": "Combinar $\\frac{dS}{dt} = \\frac{2}{r}\\frac{dV}{dt}$",
            "when": "Ahorra un paso cuando solo piden $\\frac{dS}{dt}$ a partir de $\\frac{dV}{dt}$.",
            "simple": "Dividiendo $\\frac{dS}{dr} = 8\\pi r$ entre $\\frac{dV}{dr} = 4\\pi r^2$ obtenemos $\\frac{dS}{dV} = \\frac{2}{r}$.",
            "steps": [
              "Por regla de la cadena: $\\frac{dS}{dt} = \\frac{dS/dr}{dV/dr}\\frac{dV}{dt} = \\frac{8\\pi r}{4\\pi r^2}\\frac{dV}{dt} = \\frac{2}{r}\\frac{dV}{dt}$.",
              "Evaluando en $r = 5$: $\\frac{dS}{dt} = \\frac{2}{5}(100\\pi) = 40\\pi\\text{ cm}^2/\\text{s}$."
            ],
            "result": "$\\frac{dr}{dt} = 1\\text{ cm/s}$, $\\frac{dS}{dt} = 40\\pi\\text{ cm}^2/\\text{s}$"
          },
          {
            "methodId": "propagacion-errores",
            "badge": "Método 3 · Verificación mediante tasas relativas logarítmicas",
            "title": "Comprobar con $\\frac{\\dot{V}}{V} = 3\\frac{\\dot{r}}{r}$ y $\\frac{\\dot{S}}{S} = 2\\frac{\\dot{r}}{r}$",
            "when": "Excelente comprobación de consistencia dimensional.",
            "simple": "Como $V \\propto r^3$ y $S \\propto r^2$, la tasa porcentual del volumen siempre es $3$ veces la del radio y la del área es $2$ veces.",
            "steps": [
              "En $r = 5$, $V = \\frac{500\\pi}{3}$ y $\\frac{\\dot{V}}{V} = \\frac{100\\pi}{500\\pi/3} = \\frac{3}{5}\\text{ s}^{-1}$.",
              "Luego $\\frac{\\dot{r}}{r} = \\frac{1}{5} \\implies \\dot{r} = 1\\text{ cm/s}$, y $\\dot{S} = \\frac{2}{5}S = \\frac{2}{5}(100\\pi) = 40\\pi\\text{ cm}^2/\\text{s}$."
            ],
            "result": "$\\frac{dr}{dt} = 1\\text{ cm/s}$, $\\frac{dS}{dt} = 40\\pi\\text{ cm}^2/\\text{s}$"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Linealización y diferencial para aproximar √4.08",
        "methodId": "linealizacion-diferenciales",
        "problem": "Usa la linealización de $f(x) = \\sqrt{x}$ en $a = 4$ para aproximar $\\sqrt{4.08}$ y compara con una aproximación cuadrática $P_2(4.08)$.",
        "steps": [
          {
            "title": "Paso 1: Evaluar f(a) y f'(a) en el punto exacto a = 4",
            "math": "f(4) = \\sqrt{4} = 2 \\quad ; \\quad f'(x) = \\frac{1}{2\\sqrt{x}} \\implies f'(4) = \\frac{1}{4} = 0.25",
            "reason": "Elegimos $a = 4$ porque es el cuadrado perfecto más próximo a $4.08$."
          },
          {
            "title": "Paso 2: Construir L(x) y calcular el diferencial dy",
            "math": "L(x) = 2 + \\frac{1}{4}(x - 4) \\quad ; \\quad dx = 4.08 - 4 = 0.08 \\implies dy = \\frac{1}{4}(0.08) = 0.02",
            "reason": "El diferencial estima cuánto crece la raíz al aumentar $x$ en $0.08$."
          },
          {
            "title": "Paso 3: Obtener la aproximación lineal y verificar concavidad",
            "math": "\\sqrt{4.08} \\approx L(4.08) = 2 + 0.02 = 2.02",
            "reason": "Como $f''(x) = -\\frac{1}{4x^{3/2}} < 0$ (cóncava hacia abajo), la tangente queda ligeramente por encima del valor exacto $2.019901\\dots$"
          }
        ],
        "graphPayload": {
          "kind": "derivative",
          "expr": "sqrt(x)",
          "tangentX": 4,
          "showDerivative": false
        },
        "simple": "Partiendo de $\\sqrt{4} = 2$ con pendiente $\\frac{1}{4}$, multiplicamos $\\frac{1}{4} \\times 0.08 = 0.02$ y sumamos para obtener $2.02$, a menos de $0.0001$ del valor exacto.",
        "alternativeMethods": [
          {
            "methodId": "polinomio-taylor-maclaurin",
            "badge": "Método 2 · Refinamiento con Taylor de grado 2",
            "title": "Agregar el término cuadrático $\\frac{f''(4)}{2!}(0.08)^2$",
            "when": "Para ganar varias cifras decimales extra a mano.",
            "simple": "Al incluir la curvatura $f''(4) = -\\frac{1}{32}$, restamos $0.0001$ y clavamos $2.0199$.",
            "steps": [
              "Calculamos $f''(x) = -\\frac{1}{4}x^{-3/2} \\implies f''(4) = -\\frac{1}{32}$.",
              "$P_2(4.08) = 2.02 + \\frac{-1/32}{2}(0.08)^2 = 2.02 - \\frac{0.0064}{64} = 2.0199$ (error $< 10^{-6}$)."
            ],
            "result": "$2.0199$"
          },
          {
            "methodId": "resto-lagrange",
            "badge": "Método 3 · Cota de Lagrange para certificar el error de L(4.08)",
            "title": "Acotar $|R_1(4.08)|$ usando $|f''(t)| \\le \\frac{1}{32}$ en $[4, 4.08]$",
            "when": "Garantiza sin calculadora qué tan cerca estamos del valor real.",
            "simple": "Como $|f''(t)|$ es decreciente, su máximo en $[4, 4.08]$ está en $t = 4$, dando error menor que $0.0001$.",
            "steps": [
              "En $[4, 4.08]$, $|f''(t)| = \\frac{1}{4t^{3/2}} \\le \\frac{1}{4(4)^{3/2}} = \\frac{1}{32}$.",
              "$|R_1(4.08)| \\le \\frac{1/32}{2!}(0.08)^2 = 0.0001$, asegurando exactitud de $3$ decimales."
            ],
            "result": "$2.02$ con error $\\le 0.0001$"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Polinomio de Maclaurin de grado 3 de e^x y cota de Lagrange",
        "methodId": "polinomio-taylor-maclaurin",
        "problem": "Construye el polinomio de Maclaurin $P_3(x)$ de $f(x) = e^x$, utilízalo para aproximar $e^{0.1}$ y acota el error mediante el Resto de Lagrange.",
        "steps": [
          {
            "title": "Paso 1: Calcular derivadas sucesivas en a = 0",
            "math": "f^{(k)}(x) = e^x \\implies f(0) = f'(0) = f''(0) = f'''(0) = 1",
            "reason": "Todas las derivadas de $e^x$ son iguales a $e^x$, y en $x = 0$ valen $1$."
          },
          {
            "title": "Paso 2: Armar el polinomio P₃(x) y evaluar en x = 0.1",
            "math": "P_3(x) = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} \\implies P_3(0.1) = 1 + 0.1 + 0.005 + \\frac{0.001}{6} \\approx 1.105167",
            "reason": "Sustituimos $x = 0.1$ en cada término polinomial."
          },
          {
            "title": "Paso 3: Acotar el error con el Resto de Lagrange (n = 3)",
            "math": "|R_3(0.1)| = \\frac{e^c}{4!}(0.1)^4 \\le \\frac{e^{0.1}}{24}(10^{-4}) < \\frac{1.2}{24}(10^{-4}) = 5 \\times 10^{-6}",
            "reason": "Para $c \\in (0, 0.1)$ se cumple $e^c < e^{0.1} < 1.2$, lo que garantiza al menos $5$ decimales exactos."
          }
        ],
        "graphPayload": {
          "kind": "derivative",
          "expr": "exp(x)",
          "tangentX": 0,
          "showDerivative": false
        },
        "simple": "Todas las derivadas de $e^x$ en $0$ valen $1$, así que $P_3(x) = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$; en $0.1$ da $1.105167$ con un error menor a $5 \\times 10^{-6}$.",
        "alternativeMethods": [
          {
            "methodId": "linealizacion-diferenciales",
            "badge": "Método 2 · Comparación con aproximación lineal $P_1(x) = 1 + x$",
            "title": "Medir la mejora al pasar de grado $1$ a grado $3$",
            "when": "Ilustra el poder del polinomio de Taylor frente a la simple tangente.",
            "simple": "La tangente da $1.1$ (error $\\sim 0.005$), mientras $P_3$ reduce el error a menos de $0.000005$ (mil veces más preciso).",
            "steps": [
              "Con $P_1(0.1) = 1.1$, el error real respecto a $e^{0.1} \\approx 1.1051709$ es $5.17 \\times 10^{-3}$.",
              "Con $P_3(0.1) \\approx 1.1051667$, el error real baja a $4.2 \\times 10^{-6}$, confirmando nuestra cota de Lagrange."
            ],
            "result": "$1.105167$ (error real $\\approx 4.2 \\times 10^{-6}$)"
          },
          {
            "methodId": "resto-lagrange",
            "badge": "Método 3 · Determinar el grado $n$ necesario para error $< 10^{-7}$",
            "title": "Aumentar un grado a $P_4(x)$ con $R_4(0.1)$",
            "when": "Así es como las calculadoras científicas deciden cuántos términos sumar.",
            "simple": "Solo añadiendo $\\frac{x^4}{24}$ ya bajamos el error por debajo de $10^{-7}$.",
            "steps": [
              "Para $n = 4$: $|R_4(0.1)| \\le \\frac{1.2}{5!}(0.1)^5 = \\frac{1.2}{120} \\times 10^{-5} = 10^{-7}$.",
              "Evaluando $P_4(0.1) = P_3(0.1) + \\frac{0.0001}{24} \\approx 1.10517083$ obtenemos $7$ decimales exactos."
            ],
            "result": "$P_4(0.1) \\approx 1.1051708$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Sustituir $x = 3$ dentro de $x^2 + y^2 = 25$ antes de derivar respecto a $t$, obteniendo $9 + y^2 = 25 \\implies 2y\\frac{dy}{dt} = 0$.",
        "correct": "Derivar primero con las variables generales ($2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$) y sustituir $x = 3, y = 4$ después de derivar.",
        "why": "Si congelas una variable en un número antes de derivar, el cálculo asume que nunca se mueve ($\\frac{dx}{dt} = 0$).",
        "simple": "En razones relacionadas, los números del instante se meten SIEMPRE después de derivar, jamás antes.",
        "methodId": "razones-relacionadas"
      },
      {
        "wrong": "Olvidar los factoriales $k!$ en el polinomio de Taylor y escribir $P_3(x) = 1 + x + x^2 + x^3$ para $e^x$.",
        "correct": "Dividir cada $k$-ésima derivada entre $k!$: $P_3(x) = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$.",
        "why": "Al derivar $(x - a)^k$ exactamente $k$ veces aparece el factor $k!$, que debe cancelarse en el denominador para igualar $f^{(k)}(a)$.",
        "simple": "Cada potencia $(x - a)^k$ en Taylor lleva obligatoriamente su $k!$ abajo; sin eso, a partir del grado $2$ las derivadas ya no coinciden.",
        "methodId": "polinomio-taylor-maclaurin"
      },
      {
        "wrong": "En el Resto de Lagrange evaluar $f^{(n+1)}$ en $a$ en lugar de acotar el máximo $M$ de $|f^{(n+1)}(t)|$ en todo el intervalo entre $a$ y $x$.",
        "correct": "Buscar una cota superior $M \\ge |f^{(n+1)}(t)|$ válida para todo $t$ en el intervalo $[a, x]$ (o $[x, a]$).",
        "why": "El punto $c$ es desconocido dentro del intervalo, así que la garantía de error requiere el peor caso $M$.",
        "simple": "Como no sabemos dónde cae exactamente $c$, tomamos el valor más grande posible de la derivada en ese tramo para estar 100% seguros.",
        "methodId": "resto-lagrange"
      }
    ],
    "exercises": [
      {
        "id": "der-5-ex1",
        "level": "basico",
        "statement": "El radio $r$ de una onda circular en el agua crece a razón de $\\frac{dr}{dt} = 3\\text{ cm/s}$. Calcula la rapidez de cambio del área $\\frac{dA}{dt}$ (en $\\text{cm}^2/\\text{s}$, en términos de $\\pi$) cuando $r = 4\\text{ cm}$.",
        "answer": "24*pi",
        "alternatives": ["24pi", "24*pi", "75.398"],
        "placeholder": "Ej: 24*pi",
        "hints": [
          "Usa la fórmula del área del círculo $A = \\pi r^2$.",
          "Deriva respecto al tiempo $t$: $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$.",
          "Sustituye $r = 4$ y $\\frac{dr}{dt} = 3$."
        ],
        "solutionSteps": [
          "Derivando $A = \\pi r^2$ respecto a $t$: $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$.",
          "Evaluando en $r = 4$ y $\\frac{dr}{dt} = 3$: $\\frac{dA}{dt} = 2\\pi(4)(3) = 24\\pi\\text{ cm}^2/\\text{s}$."
        ],
        "reviewTip": "Verifica que incluiste el factor $2$ de la derivada de $r^2$ y la constante $\\pi$.",
        "whyCorrect": "¡Exacto! Aplicaste correctamente $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 24\\pi$.",
        "methodId": "razones-relacionadas",
        "hintsByMethod": {
          "razones-relacionadas": [
            "Plantea $A = \\pi r^2$ sin sustituir $r = 4$ todavía.",
            "Deriva en el tiempo: $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$.",
            "Sustituye $r = 4$ y $\\frac{dr}{dt} = 3$ para obtener $24\\pi$."
          ],
          "propagacion-errores": [
            "Usa la razón relativa $\\frac{dA}{A} = 2\\frac{dr}{r}$ dividiendo ambos lados entre $dt$.",
            "En $r = 4$, $A = 16\\pi$ y $\\frac{dr/dt}{r} = \\frac{3}{4}$.",
            "Multiplica $\\frac{dA}{dt} = 2\\left(\\frac{3}{4}\\right)(16\\pi) = 24\\pi$."
          ]
        }
      },
      {
        "id": "der-5-ex2",
        "level": "basico",
        "statement": "Usa la linealización de $f(x) = \\sqrt{x}$ en $a = 9$ para estimar el valor de $\\sqrt{9.12}$.",
        "answer": "3.02",
        "alternatives": ["3.02", "151/50"],
        "placeholder": "Ej: 3.02",
        "hints": [
          "Calcula $f(9) = 3$ y $f'(x) = \\frac{1}{2\\sqrt{x}} \\implies f'(9) = \\frac{1}{6}$.",
          "El incremento es $dx = 9.12 - 9 = 0.12$.",
          "Suma $f(9) + f'(9)\\,dx = 3 + \\frac{1}{6}(0.12)$."
        ],
        "solutionSteps": [
          "$f(9) = 3$, $f'(9) = \\frac{1}{2\\sqrt{9}} = \\frac{1}{6}$ y $dx = 0.12$.",
          "$L(9.12) = 3 + \\frac{1}{6}(0.12) = 3 + 0.02 = 3.02$."
        ],
        "reviewTip": "Revisa que $f'(9) = \\frac{1}{2\\cdot 3} = \\frac{1}{6}$, no $\\frac{1}{3}$.",
        "whyCorrect": "¡Muy bien! La linealización produce $3.02$ (el valor exacto es $3.01993\\dots$).",
        "methodId": "linealizacion-diferenciales",
        "hintsByMethod": {
          "linealizacion-diferenciales": [
            "Halla $f(9) = 3$ y $f'(9) = \\frac{1}{6}$.",
            "Calcula el diferencial $dy = \\frac{1}{6}(0.12) = 0.02$.",
            "Suma $3 + 0.02 = 3.02$."
          ],
          "polinomio-taylor-maclaurin": [
            "Construye $P_1(x) = f(9) + f'(9)(x - 9) = 3 + \\frac{1}{6}(x - 9)$.",
            "Evalúa en $x = 9.12$, donde $x - 9 = 0.12$.",
            "Obtienes $3.02$."
          ]
        }
      },
      {
        "id": "der-5-ex3",
        "level": "intermedio",
        "statement": "Una escalera de $10\\text{ m}$ desliza por una pared vertical. Si su base se aleja a $\\frac{dx}{dt} = 2\\text{ m/s}$, calcula $\\frac{dy}{dt}$ (en $\\text{m/s}$, incluyendo el signo) cuando $x = 6\\text{ m}$.",
        "answer": "-1.5",
        "alternatives": ["-3/2", "-1.5"],
        "placeholder": "Ej: -1.5 o -3/2",
        "hints": [
          "Usa $x^2 + y^2 = 100$ y deriva respecto a $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
          "Cuando $x = 6$, halla $y = \\sqrt{100 - 36} = 8\\text{ m}$.",
          "Despeja $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt} = -\\frac{6}{8}(2)$."
        ],
        "solutionSteps": [
          "De $x^2 + y^2 = 100$ derivamos en $t$: $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$.",
          "Cuando $x = 6$, $y = 8$, así que $\\frac{dy}{dt} = -\\frac{6}{8}(2) = -\\frac{3}{2} = -1.5\\text{ m/s}$."
        ],
        "reviewTip": "Como la escalera baja, $\\frac{dy}{dt}$ debe llevar signo negativo.",
        "whyCorrect": "¡Perfecto! El extremo superior desciende a $-1.5\\text{ m/s}$.",
        "methodId": "razones-relacionadas",
        "hintsByMethod": {
          "razones-relacionadas": [
            "Deriva $x^2 + y^2 = 100$ respecto a $t$ para obtener $x\\dot{x} + y\\dot{y} = 0$.",
            "Determina $y = 8$ con el triángulo $6\\text{-}8\\text{-}10$.",
            "Sustituye: $\\dot{y} = -\\frac{6}{8}(2) = -\\frac{3}{2}$."
          ],
          "linealizacion-diferenciales": [
            "De $x\\,dx + y\\,dy = 0$ despeja $dy = -\\frac{x}{y}\\,dx$.",
            "Divide entre $dt$ para obtener $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$.",
            "Evalúa con $x = 6, y = 8, \\frac{dx}{dt} = 2$."
          ]
        }
      },
      {
        "id": "der-5-ex4",
        "level": "intermedio",
        "statement": "Al medir la arista $L$ de un cubo se comete un error relativo del $2\\%$. Usando diferenciales, ¿cuál es el error relativo porcentual aproximado en el volumen $V = L^3$? (escribe solo el número del porcentaje).",
        "answer": "6",
        "alternatives": ["6", "6%"],
        "placeholder": "Ej: 6",
        "hints": [
          "Calcula el diferencial $dV = 3L^2\\,dL$.",
          "Divide entre $V = L^3$ para hallar $\\frac{dV}{V} = 3\\frac{dL}{L}$.",
          "Multiplica $3 \\times 2\\%$."
        ],
        "solutionSteps": [
          "Diferenciando $V = L^3$ obtenemos $dV = 3L^2\\,dL$.",
          "Dividiendo entre $V = L^3$: $\\frac{dV}{V} = 3\\frac{dL}{L} = 3(2\\%) = 6\\%$."
        ],
        "reviewTip": "El error relativo de una potencia $L^n$ es siempre $n$ veces el error relativo de la base $L$.",
        "whyCorrect": "¡Exacto! Un error del $2\\%$ en la arista se triplica a $6\\%$ en el volumen.",
        "methodId": "propagacion-errores",
        "hintsByMethod": {
          "propagacion-errores": [
            "Usa la regla logarítmica para $V = L^3$: $\\frac{dV}{V} = 3\\frac{dL}{L}$.",
            "Sustituye $\\frac{dL}{L} = 2\\%$.",
            "Obtienes $6\\%$."
          ],
          "linealizacion-diferenciales": [
            "Aproxima $(1.02)^3$ mediante $L(1.02) = 1 + 3(0.02) = 1.06$.",
            "El incremento relativo es $0.06$, es decir $6\\%$."
          ]
        }
      },
      {
        "id": "der-5-ex5",
        "level": "avanzado",
        "statement": "Encuentra el polinomio de Maclaurin de grado $2$, $P_2(x)$, para la función $f(x) = \\cos(x)$.",
        "answer": "1 - x^2/2",
        "alternatives": ["1 - 0.5*x^2", "1 - (x^2)/2", "1 - x^2/2"],
        "placeholder": "Ej: 1 - x^2/2",
        "hints": [
          "Calcula $f(0) = \\cos(0) = 1$, $f'(0) = -\\operatorname{sen}(0) = 0$ y $f''(0) = -\\cos(0) = -1$.",
          "Aplica $P_2(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2$.",
          "Simplifica los coeficientes."
        ],
        "solutionSteps": [
          "Evaluamos en $a = 0$: $f(0) = 1$, $f'(0) = 0$, $f''(0) = -1$.",
          "Sustituimos en Maclaurin: $P_2(x) = 1 + 0\\cdot x + \\frac{-1}{2}x^2 = 1 - \\frac{x^2}{2}$."
        ],
        "reviewTip": "No olvides dividir el término cuadrático entre $2! = 2$.",
        "whyCorrect": "¡Genial! $P_2(x) = 1 - \\frac{x^2}{2}$ es la famosa aproximación parabólica del coseno cerca de $0$.",
        "methodId": "polinomio-taylor-maclaurin",
        "hintsByMethod": {
          "polinomio-taylor-maclaurin": [
            "Halla las derivadas en $0$: $f(0) = 1$, $f'(0) = 0$, $f''(0) = -1$.",
            "Divide $f''(0)$ entre $2! = 2$.",
            "Arma $P_2(x) = 1 - \\frac{x^2}{2}$."
          ],
          "resto-lagrange": [
            "Como $\\cos(x)$ es par, su término lineal en $a = 0$ es $0$.",
            "El primer término de curvatura en $0$ viene de $f''(0) = -1$, dando $1 - \\frac{x^2}{2}$."
          ]
        }
      },
      {
        "id": "der-5-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula el diferencial $dy = f'(x)\\,dx$ de $f(x) = x^3 - 2x$ en $x = 2$ con $dx = 0.05$.",
        "answer": "0.5",
        "alternatives": [
          "0.5",
          "1/2"
        ],
        "placeholder": "Ej: 0.5",
        "whyCorrect": "Como $f'(x) = 3x^2 - 2$, en $x = 2$ vale $f'(2) = 10$, luego $dy = 10 \\cdot 0.05 = 0.5$.",
        "reviewTip": "Evalúa primero $f'(x)$ en el punto base $x = 2$ y multiplica ese valor por el incremento $dx$.",
        "hints": [
          "Calcula la derivada de la función: $f'(x) = 3x^2 - 2$.",
          "Evalúa la derivada en $x = 2$: $f'(2) = 3(2)^2 - 2 = 10$.",
          "Multiplica por el diferencial $dx = 0.05$: $dy = 10(0.05)$."
        ],
        "solutionSteps": [
          "Derivamos $f(x) = x^3 - 2x$: $f'(x) = 3x^2 - 2$.",
          "Evaluamos en $x = 2$: $f'(2) = 3(4) - 2 = 10$.",
          "Aplicamos $dy = f'(2)\\,dx$: $dy = 10 \\cdot 0.05 = 0.5$."
        ],
        "methodId": "linealizacion-diferenciales",
        "hintsByMethod": {
          "linealizacion-diferenciales": [
            "Calcula la derivada de la función: $f'(x) = 3x^2 - 2$.",
            "Evalúa la derivada en $x = 2$: $f'(2) = 3(2)^2 - 2 = 10$.",
            "Multiplica por $dx = 0.05$: $dy = 10(0.05) = 0.5$."
          ],
          "propagacion-errores": [
            "Interpreta $dy$ como la variación linealizada ante una perturbación $dx = 0.05$.",
            "El factor de sensibilidad local es $f'(2) = 3(2)^2 - 2 = 10$.",
            "El cambio aproximado es $dy = 10 \\cdot 0.05 = 0.5$."
          ]
        }
      },
      {
        "id": "der-5-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Si $x^2 + y^2 = 25$ con $x = 3$, $y = 4$ y $\\frac{dx}{dt} = 8$, calcula $\\frac{dy}{dt}$.",
        "answer": "-6",
        "alternatives": [
          "-6",
          "-6.0"
        ],
        "placeholder": "Ej: -6",
        "whyCorrect": "Derivando respecto a $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt} = -\\frac{3}{4}(8) = -6$.",
        "reviewTip": "Deriva ambos lados respecto al tiempo $t$ antes de sustituir los valores instantáneos $x = 3$ e $y = 4$.",
        "hints": [
          "Deriva implícitamente $x^2 + y^2 = 25$ respecto a $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
          "Despeja la razón buscada: $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$.",
          "Sustituye $x = 3$, $y = 4$ y $\\frac{dx}{dt} = 8$."
        ],
        "solutionSteps": [
          "Derivamos la relación geométrica respecto a $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
          "Dividimos entre $2$ y despejamos: $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$.",
          "Sustituimos los datos: $\\frac{dy}{dt} = -\\frac{3}{4}(8) = -6$."
        ],
        "methodId": "razones-relacionadas",
        "hintsByMethod": {
          "razones-relacionadas": [
            "Deriva implícitamente $x^2 + y^2 = 25$ respecto a $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
            "Despeja $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$.",
            "Sustituye $x = 3$, $y = 4$ y $\\frac{dx}{dt} = 8$ para obtener $-6$."
          ],
          "linealizacion-diferenciales": [
            "Toma diferenciales en $x^2 + y^2 = 25$: $2x\\,dx + 2y\\,dy = 0$.",
            "Divide entre $dt$ para pasar a tasas: $x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$.",
            "Evalúa $3(8) + 4\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -6$."
          ]
        }
      },
      {
        "id": "der-5-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Halla el polinomio de Maclaurin $P_3(x)$ de grado $3$ para $f(x) = e^x$.",
        "answer": "1 + x + x^2/2 + x^3/6",
        "alternatives": [
          "1+x+x^2/2+x^3/6",
          "1 + x + (1/2)*x^2 + (1/6)*x^3"
        ],
        "placeholder": "Ej: 1 + x + x^2/2 + x^3/6",
        "whyCorrect": "Como $f^{(k)}(0) = e^0 = 1$ para todo $k$, la fórmula $\\sum_{k=0}^{3} \\frac{f^{(k)}(0)}{k!}x^k$ da $1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$.",
        "reviewTip": "No olvides dividir cada término $x^k$ entre el factorial $k!$: $0! = 1$, $1! = 1$, $2! = 2$ y $3! = 6$.",
        "hints": [
          "Calcula $f(0), f'(0), f''(0), f'''(0)$ para $f(x) = e^x$: todas las derivadas en $0$ valen $1$.",
          "Sustituye en $P_3(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3$.",
          "Simplifica $2! = 2$ y $3! = 6$."
        ],
        "solutionSteps": [
          "Todas las derivadas de $f(x) = e^x$ son $f^{(k)}(x) = e^x$, por lo que $f(0) = f'(0) = f''(0) = f'''(0) = 1$.",
          "Construimos el polinomio de Maclaurin: $P_3(x) = \\frac{1}{0!} + \\frac{1}{1!}x + \\frac{1}{2!}x^2 + \\frac{1}{3!}x^3$.",
          "Evaluando los factoriales: $P_3(x) = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$."
        ],
        "methodId": "polinomio-taylor-maclaurin",
        "hintsByMethod": {
          "polinomio-taylor-maclaurin": [
            "Calcula $f(0), f'(0), f''(0), f'''(0)$ para $f(x) = e^x$: todas valen $1$.",
            "Sustituye en $P_3(x) = \\sum_{k=0}^{3} \\frac{f^{(k)}(0)}{k!}x^k$.",
            "Simplifica $2! = 2$ y $3! = 6$ para obtener $1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$."
          ],
          "resto-lagrange": [
            "Recuerda que $e^x = P_3(x) + R_3(x)$, donde $R_3(x) = \\frac{e^c}{4!}x^4$ corresponde al término de orden $4$.",
            "Por tanto $P_3(x)$ reúne exactamente las potencias desde $x^0$ hasta $x^3$ con coeficientes $\\frac{1}{k!}$.",
            "Obtienes $P_3(x) = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$."
          ]
        }
      },
      {
        "id": "der-5-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "polinomio-taylor-maclaurin",
        "statement": "Halla el polinomio de Maclaurin de grado $3$, $P_3(x)$, para $f(x) = \\ln(1 + x)$ (válido en $x > -1$).",
        "placeholder": "Ej: x - x^2/2 + x^3/3",
        "answer": "x - x^2/2 + x^3/3",
        "alternatives": [
          "x - (x^2)/2 + (x^3)/3",
          "x - 0.5*x^2 + (1/3)*x^3"
        ],
        "hints": [
          "Recuerda la fórmula de Maclaurin: $P_3(x) = f(0) + f'(0)x + \\dfrac{f''(0)}{2!}x^2 + \\dfrac{f'''(0)}{3!}x^3$.",
          "Calcula las derivadas sucesivas: $f'(x) = (1+x)^{-1}$, $f''(x) = -(1+x)^{-2}$ y $f'''(x) = 2(1+x)^{-3}$.",
          "Evalúa en $x = 0$ ($0, 1, -1, 2$) y divide cada coeficiente por $k!$ ($1, 1, 2, 6$)."
        ],
        "hintsByMethod": {
          "polinomio-taylor-maclaurin": [
            "Evalúa $f(0) = \\ln(1) = 0$ y $f'(0) = 1$.",
            "Evalúa $f''(0) = -1$ y $f'''(0) = 2$.",
            "Arma $P_3(x) = 0 + 1\\cdot x + \\frac{-1}{2}x^2 + \\frac{2}{6}x^3 = x - \\frac{x^2}{2} + \\frac{x^3}{3}$."
          ],
          "linealizacion-diferenciales": [
            "La linealización en $a = 0$ aporta los términos hasta grado $1$: $L(x) = f(0) + f'(0)x = x$.",
            "Añade la corrección cuadrática $\\frac{f''(0)}{2!}x^2 = -\\frac{x^2}{2}$.",
            "Añade la corrección cúbica $\\frac{f'''(0)}{3!}x^3 = \\frac{2}{6}x^3 = \\frac{x^3}{3}$ para obtener $x - \\frac{x^2}{2} + \\frac{x^3}{3}$."
          ]
        },
        "solutionSteps": [
          "Calculamos las derivadas sucesivas de $f(x) = \\ln(1 + x)$ en su dominio $x > -1$: $f'(x) = (1 + x)^{-1}$, $f''(x) = -(1 + x)^{-2}$ y $f'''(x) = 2(1 + x)^{-3}$.",
          "Evaluamos en el centro $a = 0$: $f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$ y $f'''(0) = 2$.",
          "Sustituimos en la fórmula de Maclaurin $P_3(x) = \\sum_{k=0}^{3} \\frac{f^{(k)}(0)}{k!}x^k$: $P_3(x) = 0 + x + \\dfrac{-1}{2!}x^2 + \\dfrac{2}{3!}x^3 = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3}$. $\\therefore P_3(x) = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3}$. $\\blacksquare$"
        ],
        "whyCorrect": "Las derivadas de $\\ln(1 + x)$ en $0$ son $0, 1, -1, 2$, y al dividir entre $0!, 1!, 2!, 3!$ se obtiene $x - \\frac{x^2}{2} + \\frac{x^3}{3}$.",
        "reviewTip": "Nota que en el polinomio de Maclaurin de $\\ln(1 + x)$ el denominador de $x^k$ es $k$ (y no $k!$), porque $(k - 1)!$ del numerador cancela casi todo $k!$."
      },
      {
        "id": "der-5-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "resto-lagrange",
        "statement": "Al aproximar $f(x) = \\operatorname{sen}(x)$ en $x = 0.3$ mediante su polinomio de Maclaurin de grado $2$, $P_2(x) = x$, calcula la cota superior exacta de Lagrange para $|R_2(0.3)|$ usando $M = \\max_{t \\in [0, 0.3]} |f'''(t)| = 1$ (escribe como fracción irreducible o decimal exacto).",
        "placeholder": "Ej: 9/2000 o 0.0045",
        "answer": "9/2000",
        "alternatives": [
          "0.0045",
          "9/2000"
        ],
        "hints": [
          "Por el Teorema del Resto de Lagrange para grado $n = 2$ centrado en $a = 0$, existe $\\xi \\in (0, 0.3)$ tal que $R_2(0.3) = \\dfrac{f'''(\\xi)}{3!}(0.3)^3$.",
          "Verifica que $f'''(t) = -\\cos(t)$, luego $|f'''(t)| = |\\cos(t)| \\le 1$ para todo $t \\in [0, 0.3]$ (con máximo $M = 1$ en $t = 0$).",
          "Calcula $\\dfrac{1 \\cdot (0.3)^3}{6} = \\dfrac{0.027}{6}$ y exprésalo como decimal exacto o fracción irreducible."
        ],
        "hintsByMethod": {
          "resto-lagrange": [
            "Escribe la fórmula de acotación para $n = 2$: $|R_2(x)| \\le \\dfrac{M |x|^3}{3!}$.",
            "Sustituye $M = 1$, $x = 0.3 = \\frac{3}{10}$ y $3! = 6$.",
            "Simplifica $\\dfrac{27}{1000 \\cdot 6} = \\dfrac{9}{2000} = 0.0045$."
          ],
          "polinomio-taylor-maclaurin": [
            "Comprueba que para $\\operatorname{sen}(x)$ el término cuadrático es $0$, luego $P_2(x) = x$ y el primer término omitido es $-\\frac{x^3}{3!}$.",
            "El error cometido en $x = 0.3$ queda acotado por la magnitud del término cúbico con $M = \\max |\\cos t| = 1$.",
            "Evalúa $\\frac{(0.3)^3}{6} = \\frac{0.027}{6} = 0.0045 = \\frac{9}{2000}$."
          ]
        },
        "solutionSteps": [
          "$\\because f(x) = \\operatorname{sen}(x)$ es de clase $C^3$ en $[0, 0.3]$, el Teorema del Resto de Lagrange garantiza $\\xi \\in (0, 0.3)$ tal que $R_2(0.3) = \\dfrac{f'''(\\xi)}{3!}(0.3)^3$.",
          "Calculamos la tercera derivada: $f'(t) = \\cos(t)$, $f''(t) = -\\operatorname{sen}(t)$ y $f'''(t) = -\\cos(t)$. En $[0, 0.3]$, $|f'''(t)| = |\\cos(t)| \\le 1 = M$.",
          "Acotamos el error: $|R_2(0.3)| \\le \\dfrac{M |0.3|^3}{3!} = \\dfrac{1 \\cdot (3/10)^3}{6} = \\dfrac{27}{6000} = \\dfrac{9}{2000} = 0.0045$. $\\therefore$ La cota de Lagrange es $\\dfrac{9}{2000} = 0.0045$. $\\blacksquare$"
        ],
        "whyCorrect": "Con $n = 2$, $M = \\max_{[0, 0.3]} |-\\cos t| = 1$ y $3! = 6$, la cota de Lagrange es $\\frac{(0.3)^3}{6} = \\frac{9}{2000} = 0.0045$.",
        "reviewTip": "El resto de Lagrange de un polinomio de grado $n$ siempre involucra la derivada de orden $n + 1$ dividida entre $(n + 1)!$."
      }
    ],
    "quiz": [
      {
        "methodId": "razones-relacionadas",
        "question": "En un problema de razones relacionadas, ¿en qué momento deben sustituirse los valores numéricos de las magnitudes variables?",
        "options": [
          "Antes de plantear la ecuación geométrica",
          "Antes de derivar respecto al tiempo $t$",
          "Exclusivamente después de derivar la ecuación respecto al tiempo $t$",
          "Nunca se sustituyen valores numéricos"
        ],
        "correctIndex": 2,
        "explanation": "Sustituir variables cambiantes antes de derivar convierte sus tasas en cero; siempre se deriva primero y se evalúa en el instante dado al final."
      },
      {
        "methodId": "linealizacion-diferenciales",
        "question": "¿Cuál es la linealización $L(x)$ de $f(x) = e^{2x}$ en $a = 0$?",
        "options": [
          "$L(x) = 1 + x$",
          "$L(x) = 1 + 2x$",
          "$L(x) = 2 + 2x$",
          "$L(x) = 1 + 2x^2$"
        ],
        "correctIndex": 1,
        "explanation": "Tenemos $f(0) = 1$ y $f'(x) = 2e^{2x} \\implies f'(0) = 2$, por lo que $L(x) = 1 + 2(x - 0) = 1 + 2x$."
      },
      {
        "methodId": "propagacion-errores",
        "question": "Si el radio de una esfera tiene un error relativo del $1\\%$, ¿cuál es el error relativo aproximado en su volumen $V = \\frac{4}{3}\\pi r^3$?",
        "options": [
          "$1\\%$",
          "$2\\%$",
          "$3\\%$",
          "$4\\%$"
        ],
        "correctIndex": 2,
        "explanation": "Por diferenciales, $\\frac{dV}{V} = \\frac{4\\pi r^2\\,dr}{(4/3)\\pi r^3} = 3\\frac{dr}{r} = 3(1\\%) = 3\\%$."
      },
      {
        "methodId": "polinomio-taylor-maclaurin",
        "question": "¿Cuál es el coeficiente de $x^3$ en el polinomio de Maclaurin de $f(x) = \\operatorname{sen}(x)$?",
        "options": [
          "$-\\frac{1}{3}$",
          "$\\frac{1}{6}$",
          "$-\\frac{1}{6}$",
          "$-1$"
        ],
        "correctIndex": 2,
        "explanation": "Como $f'''(x) = -\\cos(x)$, resulta $f'''(0) = -1$, y dividiendo entre $3! = 6$ el coeficiente es $-\\frac{1}{6}$."
      },
      {
        "methodId": "resto-lagrange",
        "question": "Al aproximar $f(x)$ con $P_n(x)$ centrado en $a$, el Resto de Lagrange $R_n(x)$ depende de:",
        "options": [
          "La derivada $f^{(n+1)}(c)$ dividida entre $(n+1)!$ y multiplicada por $(x - a)^{n+1}$",
          "La derivada $f^{(n)}(a)$ dividida entre $n!$ y multiplicada por $(x - a)^n$",
          "Únicamente el valor $f(a)$ y la distancia $|x - a|$",
          "La integral de $f(x)$ entre $0$ y $a$"
        ],
        "correctIndex": 0,
        "explanation": "Por el Teorema de Taylor, $R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$ para algún $c$ entre $a$ y $x$."
      }
    ]
  });
})(window.MatInteractiva);
