/* ==========================================================================
   MATETIC - Tema Autónomo: Cálculo diferencial e integral — Ecuaciones Diferenciales Ordinarias de 1.º y 2.º Orden (Factor Integrante, Exactas y Homogéneas)
   Archivo: js/data/topics/calc-6.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('calculo', {
    "id": "calc-6",
    "title": "Ecuaciones Diferenciales Ordinarias de 1.º y 2.º Orden (Factor Integrante, Exactas y Homogéneas)",
    "summary": "EDO lineales de 1.º orden por factor integrante, ecuaciones exactas, sustituciones homogéneas y Bernoulli, EDO lineales de 2.º orden con coeficientes constantes, coeficientes indeterminados y variación de parámetros.",
    "graphPreset": "3 + 2*exp(-2*x)",
    "interactiveGraph": {
      "mode": "general",
      "title": "Soluciones de EDO Lineales de 1.º y 2.º Orden",
      "description": "Visualiza cómo se estabiliza la solución $y(x) = 3 + 2e^{-2x}$ de la EDO lineal $y' + 2y = 6$ hacia su equilibrio $y = 3$, y compárala con osciladores amortiguados y de raíz doble.",
      "fnExpr": "3 + 2*exp(-2*x)",
      "initialX0": 0,
      "presets": [
        {
          "label": "Lineal 1.º orden: $y = 3 + 2e^{-2x}$",
          "expr": "3 + 2*exp(-2*x)",
          "x0": 0
        },
        {
          "label": "Oscilador amortiguado: $e^{-0.4x}\\cos(3x)$",
          "expr": "exp(-0.4*x)*cos(3*x)",
          "x0": 0
        },
        {
          "label": "Raíz doble: $(1 + 2x)e^{-x}$",
          "expr": "(1 + 2*x)*exp(-x)",
          "x0": 0
        }
      ]
    },
    "theory": {
      "intro": [
        "Muchas ecuaciones diferenciales de la física y la ingeniería no pueden resolverse separando variables: circuitos $RL$ y $RC$ con fuentes externas, mezclas en tanques con flujo variable, sistemas masa-resorte amortiguados y osciladores forzados conducen a **EDO lineales de 1.º orden**, **ecuaciones exactas** y **EDO lineales de 2.º orden**.",
        "Dominar estos métodos te da un recetario sistemático: primero clasificas el orden y la estructura de la ecuación, luego eliges el método algebraico-analítico exacto (factor integrante, función potencial, ecuación característica o superposición $y = y_h + y_p$) y finalmente ajustas las constantes con las condiciones iniciales."
      ],
      "prerequisites": [
        "Resolución de EDO de variables separables e integración de funciones elementales (exponenciales, trigonométricas y racionales).",
        "Derivadas parciales básicas ($\\partial M/\\partial y$ y $\\partial N/\\partial x$) para verificar exactitud.",
        "Resolución de ecuaciones cuadráticas con raíces reales distintas, repetidas y complejas conjugadas."
      ],
      "detailedExplanation": [
        "**1. EDO lineales de primer orden y factor integrante:** Toda EDO lineal de 1.º orden puede escribirse en **forma estándar** $y' + P(x)y = Q(x)$. Aunque $x$ e $y$ están mezcladas por suma, al multiplicar ambos lados por el **factor integrante** $\\mu(x) = e^{\\int P(x)\\,dx}$ el miembro izquierdo colapsa exactamente en la derivada de un producto: $\\frac{d}{dx}[\\mu(x)y] = \\mu(x)Q(x)$, permitiendo integrar directamente.",
        "**2. Ecuaciones exactas, homogéneas y de Bernoulli:** Una ecuación diferencial $M(x, y)\\,dx + N(x, y)\\,dy = 0$ es **exacta** cuando $M_y = N_x$; entonces existe una función potencial $\\Phi(x, y)$ tal que $\\Phi_x = M$ y $\\Phi_y = N$, y la solución implícita es $\\Phi(x, y) = C$. Si la EDO es **homogénea de grado cero** ($y' = F(y/x)$), el cambio $v = y/x$ la vuelve separable; si es de **Bernoulli** ($y' + P(x)y = Q(x)y^n$), el cambio $v = y^{1-n}$ la linealiza.",
        "**3. EDO lineales homogéneas de 2.º orden con coeficientes constantes:** La ecuación $ay'' + by' + cy = 0$ ($a \\neq 0$) tiene un espacio vectorial de soluciones de dimensión $2$. Al ensayar $y = e^{rx}$ se obtiene la **ecuación característica** $ar^2 + br + c = 0$, cuyo discriminante $\\Delta = b^2 - 4ac$ decide si la solución general es exponencial pura ($\\Delta > 0$), exponencial con factor $x$ ($\\Delta = 0$) o sinusoidal amortiguada ($\\Delta < 0$).",
        "**4. EDO no homogéneas de 2.º orden ($ay'' + by' + cy = g(x)$):** Por el principio de superposición, la solución general es $y(x) = y_h(x) + y_p(x)$, donde $y_h$ resuelve la homogénea asociada y $y_p$ es cualquier solución particular. Si $g(x)$ es polinomio, exponencial o seno/coseno se usa **coeficientes indeterminados**; para cualquier $g(x)$ continua (como $\\sec x$ o $e^x/x$) se aplica **variación de parámetros** usando el **Wronskiano** $W(y_1, y_2) = y_1 y_2' - y_2 y_1'$."
      ],
      "simpleIntro": "Cuando una EDO ya no se deja separar, tenemos una caja de herramientas especializada: el factor integrante convierte lineales de 1.º orden en una regla del producto al revés; las exactas buscan la función de dos variables de la que vino el diferencial; y las de 2.º orden con coeficientes constantes se resuelven simplemente con una ecuación cuadrática.",
      "simplePrereqs": "Necesitas soltura integrando exponenciales y polinomios, sacando derivadas parciales sencillas y resolviendo ecuaciones cuadráticas (incluso con raíces complejas $\\alpha \\pm \\beta i$).",
      "detailedSimple": [
        "El factor integrante $\\mu(x) = e^{\\int P(x)\\,dx}$ es un multiplicador diseñado a medida para que el lado izquierdo sea la derivada exacta de $(\\mu \\cdot y)$.",
        "Una EDO exacta es como reconstruir una montaña $\\Phi(x,y)$ sabiendo sus dos pendientes $M$ y $N$; la prueba $M_y = N_x$ solo comprueba que ambas pendientes sí pertenecen a la misma montaña.",
        "En $ay'' + by' + cy = 0$ cambias $y''$ por $r^2$, $y'$ por $r$ y $y$ por $1$: las dos raíces de esa cuadrática te dictan la fórmula exacta de la solución.",
        "Cuando el lado derecho no es cero ($= g(x)$), sumas la solución libre $y_h$ (cuando $g=0$) más una solución particular $y_p$ que imita la forma de $g(x)$."
      ],
      "concepts": [
        {
          "title": "1. Forma Estándar y Factor Integrante",
          "body": "Para $y' + P(x)y = Q(x)$, el factor integrante es $$\\mu(x) = e^{\\int P(x)\\,dx} \\implies \\frac{d}{dx}[\\mu(x)\\,y] = \\mu(x)\\,Q(x)$$ Antes de leer $P(x)$, divide siempre por el coeficiente que acompañe a $y'$.",
          "simple": "Si la ecuación empieza con $x y' + 2y = 5$, primero divides todo entre $x$ para que $y'$ quede solo con coeficiente $1$."
        },
        {
          "title": "2. Criterio de Exactitud $M_y = N_x$",
          "body": "$M(x, y)\\,dx + N(x, y)\\,dy = 0$ es exacta en un dominio simplemente conexo si y solo si $$\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$$ en cuyo caso $\\Phi(x, y) = \\int M\\,dx + g(y) = C$.",
          "simple": "Derivas lo que acompaña a $dx$ respecto a $y$, y lo que acompaña a $dy$ respecto a $x$: si coinciden, la EDO es exacta."
        },
        {
          "title": "3. Los Tres Casos de la Ecuación Característica",
          "body": "Para $ar^2 + br + c = 0$: raíces reales distintas $r_1 \\neq r_2 \\implies C_1 e^{r_1 x} + C_2 e^{r_2 x}$; raíz doble $r \\implies (C_1 + C_2 x)e^{rx}$; complejas $\\alpha \\pm \\beta i \\implies e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$.",
          "simple": "Discriminante positivo da exponenciales puras, cero multiplica el segundo término por $x$, y negativo produce ondas de seno y coseno."
        },
        {
          "title": "4. Wronskiano e Independencia Lineal",
          "body": "Dos soluciones $y_1, y_2$ de una EDO lineal homogénea de 2.º orden forman un conjunto fundamental si su **Wronskiano** no se anula: $$W(y_1, y_2)(x) = \\begin{vmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{vmatrix} = y_1 y_2' - y_2 y_1' \\neq 0$$",
          "simple": "El Wronskiano verifica que $y_1$ e $y_2$ no sean simplemente múltiplos una de la otra, garantizando que juntas generen todas las soluciones."
        }
      ],
      "formulas": [
        {
          "label": "Solución General de la EDO Lineal de 1.º Orden",
          "expr": "y(x) = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)\\,Q(x)\\,dx + C\\right), \\qquad \\mu(x) = e^{\\int P(x)\\,dx}",
          "note": "No olvides multiplicar también a la constante +C por 1/μ(x) al despejar y(x).",
          "simple": "Encuentras $\\mu(x)$, integras $\\mu(x)Q(x)$ sin olvidar $+C$, y divides TODO (incluida la $C$) entre $\\mu(x)$."
        },
        {
          "label": "Cambio de Variable de Bernoulli y Homogénea",
          "expr": "\\text{Bernoulli: } v = y^{1-n} \\implies v' + (1-n)P(x)v = (1-n)Q(x) \\quad ; \\quad \\text{Homogénea: } y = vx \\implies y' = v + xv'",
          "note": "Ambos cambios transforman una EDO no lineal en una lineal de 1.º orden o en una separable.",
          "simple": "Dos cambios mágicos: $v = y/x$ separa las homogéneas, y $v = y^{1-n}$ convierte las de Bernoulli en lineales."
        },
        {
          "label": "Superposición en EDO Lineal No Homogénea de 2.º Orden",
          "expr": "y(x) = y_h(x) + y_p(x) = C_1 y_1(x) + C_2 y_2(x) + y_p(x)",
          "note": "Si algún término propuesto para y_p ya aparece en y_h, multiplícalo por x (o x² si sigue repitiéndose).",
          "simple": "La solución completa suma la parte libre ($y_h$) con la respuesta forzada ($y_p$); si chocan en forma, multiplicas $y_p$ por $x$."
        },
        {
          "label": "Fórmulas de Variación de Parámetros",
          "expr": "y_p = u_1 y_1 + u_2 y_2, \\qquad u_1' = -\\frac{y_2\\,g(x)}{a\\,W}, \\qquad u_2' = \\frac{y_1\\,g(x)}{a\\,W}, \\qquad W = y_1 y_2' - y_2 y_1'",
          "note": "Funciona para cualquier término forzado continuo g(x) sobre el intervalo donde W ≠ 0.",
          "simple": "Cuando $g(x)$ no sirve para coeficientes indeterminados (como $\\tan x$ o $\\ln x$), calculas $W$, integras $u_1'$ y $u_2'$, y armas $u_1 y_1 + u_2 y_2$."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Constructivo",
          "title": "Validez del Factor Integrante en EDO Lineales de Primer Orden",
          "hypothesis": "Sean $P(x)$ y $Q(x)$ funciones continuas en un intervalo abierto $I \\subseteq \\mathbb{R}$, y considere la EDO lineal $y' + P(x)y = Q(x)$.",
          "statement": "Con $\\mu(x) = e^{\\int P(x)\\,dx} > 0$, toda solución $y(x)$ en $I$ está dada de forma única (salvo constante $C$) por $$y(x) = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)Q(x)\\,dx + C\\right)$$",
          "proofSteps": [
            "Como $P(x)$ es continua en $I$, admite una primitiva $A(x) = \\int P(x)\\,dx$ con $A'(x) = P(x)$. Define $\\mu(x) = e^{A(x)} > 0$ en todo $I$.",
            "Por la regla de la cadena, $\\mu'(x) = A'(x)e^{A(x)} = P(x)\\mu(x)$.",
            "Al multiplicar $y' + P(x)y = Q(x)$ por $\\mu(x) \\neq 0$ (operación reversible), resulta $\\mu(x)y' + \\mu'(x)y = \\mu(x)Q(x)$, cuyo miembro izquierdo es exactamente $\\frac{d}{dx}[\\mu(x)y]$ por la regla del producto.",
            "Integrando ambos miembros en $I$ se obtiene $\\mu(x)y(x) = \\int \\mu(x)Q(x)\\,dx + C$; dividiendo entre $\\mu(x) > 0$ se concluye la fórmula general. $\\blacksquare$"
          ],
          "simple": "El truco funciona porque la derivada de $e^{\\int P(x)dx}$ es $P(x)$ por ella misma, lo cual reproduce exactamente los dos términos de la regla del producto $(\\mu y)' = \\mu y' + \\mu' y$."
        },
        {
          "badge": "Teorema de Estructura",
          "title": "Principio de Superposición para EDO Lineales de Segundo Orden",
          "hypothesis": "Sea el operador diferencial lineal $L[y] = ay'' + by' + cy$ con $a \\neq 0$. Suponga que $y_1, y_2$ satisfacen $L[y_1] = L[y_2] = 0$ con $W(y_1, y_2) \\neq 0$, y que $y_p$ satisface $L[y_p] = g(x)$.",
          "statement": "Toda solución de la ecuación no homogénea $L[y] = g(x)$ tiene la forma única $$y(x) = C_1 y_1(x) + C_2 y_2(x) + y_p(x)$$",
          "proofSteps": [
            "Por la linealidad de la derivada, $L[C_1 y_1 + C_2 y_2 + y_p] = C_1 L[y_1] + C_2 L[y_2] + L[y_p] = 0 + 0 + g(x) = g(x)$, así que toda función de esa forma es solución.",
            "Recíprocamente, sea $y(x)$ cualquier otra solución de $L[y] = g(x)$, y define la diferencia $z(x) = y(x) - y_p(x)$.",
            "Aplicando linealidad: $L[z] = L[y] - L[y_p] = g(x) - g(x) = 0$, luego $z$ es solución de la homogénea asociada.",
            "Como $W(y_1, y_2) \\neq 0$, el sistema para las condiciones iniciales de $z$ tiene solución única $(C_1, C_2)$, de modo que $z = C_1 y_1 + C_2 y_2$ y por ende $y = C_1 y_1 + C_2 y_2 + y_p$. $\\blacksquare$"
          ],
          "simple": "Si restas dos soluciones cualesquiera de la ecuación no homogénea, la parte $g(x)$ se cancela y te queda una solución homogénea; por eso basta encontrar UNA particular $y_p$ y sumarle todas las homogéneas."
        }
      ]
    },
    "methods": [
      {
        "id": "factor-integrante",
        "badge": "Forma 1 · Factor Integrante (Lineal 1.º Orden)",
        "title": "Resolver $y' + P(x)y = Q(x)$ multiplicando por $\\mu(x) = e^{\\int P(x)\\,dx}$",
        "when": "Para toda EDO lineal de primer orden (tanques de mezcla, circuitos $RL/RC$, caída con arrastre lineal).",
        "idea": "Normaliza el coeficiente de $y'$ a $1$, calcula $\\mu(x) = e^{\\int P(x)\\,dx}$, colapsa el lado izquierdo en $(\\mu y)'$, integra y despeja $y$.",
        "simple": "Pones $y'$ con coeficiente $1$, armas $\\mu(x) = e^{\\int P(x)\\,dx}$, escribes $(\\mu y)' = \\mu Q$, integras los dos lados y despejas $y$.",
        "steps": [
          "Lleva la ecuación a forma estándar $y' + P(x)y = Q(x)$ dividiendo por el coeficiente de $y'$.",
          "Calcula $\\mu(x) = e^{\\int P(x)\\,dx}$ (sin constante de integración) y multiplica toda la ecuación por $\\mu(x)$.",
          "Escribe $\\frac{d}{dx}[\\mu(x)y] = \\mu(x)Q(x)$, integra con $+C$ y divide toda la expresión entre $\\mu(x)$."
        ],
        "miniExample": "$y' + \\frac{2}{x}y = 3$ ($x>0$): $\\mu = e^{2\\ln x} = x^2 \\implies (x^2 y)' = 3x^2 \\implies x^2 y = x^3 + C \\implies y = x + \\frac{C}{x^2}$.",
        "moreExamples": [
          {
            "title": "Lineal de 1.º orden con coeficiente variable $x$",
            "problem": "Resuelve $xy' + 2y = 4x^2$ para $x > 0$ con $y(1) = 3$.",
            "steps": [
              "Divide entre $x$: $y' + \\frac{2}{x}y = 4x$, luego $P(x) = \\frac{2}{x}$ y $\\mu(x) = e^{\\int \\frac{2}{x}dx} = e^{2\\ln x} = x^2$.",
              "Colapsa e integra: $(x^2 y)' = 4x^3 \\implies x^2 y = x^4 + C \\implies y(x) = x^2 + \\frac{C}{x^2}$.",
              "Con $y(1) = 3$: $1 + C = 3 \\implies C = 2$, por lo que $y(x) = x^2 + \\frac{2}{x^2}$."
            ],
            "result": "$y(x) = x^2 + \\frac{2}{x^2}$"
          },
          {
            "title": "Lineal con término exponencial forzado",
            "problem": "Resuelve $y' - y = e^{2x}$ con $y(0) = 4$.",
            "steps": [
              "Con $P(x) = -1$: $\\mu(x) = e^{-x}$.",
              "Multiplica: $(e^{-x}y)' = e^{-x}e^{2x} = e^x \\implies e^{-x}y = e^x + C \\implies y = e^{2x} + Ce^x$.",
              "Evalúa $y(0) = 1 + C = 4 \\implies C = 3$, dando $y(x) = e^{2x} + 3e^x$."
            ],
            "result": "$y(x) = e^{2x} + 3e^x$"
          }
        ],
        "tags": ["calculo", "edo", "factor-integrante", "lineal"]
      },
      {
        "id": "edo-exactas",
        "badge": "Forma 2 · EDO Exactas y Función Potencial",
        "title": "Verificar $M_y = N_x$ y reconstruir $\\Phi(x, y) = C$",
        "when": "Cuando la ecuación viene en forma diferencial $M(x, y)\\,dx + N(x, y)\\,dy = 0$ y las derivadas cruzadas coinciden.",
        "idea": "Integra $M(x, y)$ respecto a $x$ agregando una función desconocida $g(y)$, deriva ese resultado respecto a $y$ e iguálalo a $N(x, y)$ para hallar $g'(y)$.",
        "simple": "Compruebas que $M_y = N_x$; luego integras $M$ respecto a $x$ sumando un $+g(y)$, derivas en $y$ y comparas con $N$ para descubrir qué faltaba de $y$.",
        "steps": [
          "Identifica $M(x, y)$ y $N(x, y)$ y verifica la condición de exactitud $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$.",
          "Integra $M$ respecto a $x$: $\\Phi(x, y) = \\int M(x, y)\\,dx + g(y)$.",
          "Deriva $\\Phi$ respecto a $y$, iguala a $N(x, y)$ para despejar $g'(y)$, integra $g(y)$ y escribe la solución $\\Phi(x, y) = C$."
        ],
        "miniExample": "$(2x + y)\\,dx + (x + 2y)\\,dy = 0$: $M_y = 1 = N_x$; $\\Phi = x^2 + xy + g(y)$; $\\Phi_y = x + g'(y) = x + 2y \\implies g(y) = y^2 \\implies x^2 + xy + y^2 = C$.",
        "moreExamples": [
          {
            "title": "EDO exacta con término trigonométrico",
            "problem": "Resuelve $(2xy + \\cos x)\\,dx + (x^2 - 3y^2)\\,dy = 0$.",
            "steps": [
              "Prueba de exactitud: $M_y = 2x$ y $N_x = 2x$ (exacta).",
              "Integra $M$ en $x$: $\\Phi(x, y) = x^2 y + \\sin x + g(y)$.",
              "Iguala $\\Phi_y = x^2 + g'(y) = x^2 - 3y^2 \\implies g'(y) = -3y^2 \\implies g(y) = -y^3$."
            ],
            "result": "$x^2 y + \\sin x - y^3 = C$"
          },
          {
            "title": "Ajustar un parámetro para hacer exacta una EDO",
            "problem": "Halla $a$ para que $(3x^2 y + a y^2)\\,dx + (x^3 + 6xy)\\,dy = 0$ sea exacta y resuélvela.",
            "steps": [
              "Calcula $M_y = 3x^2 + 2ay$ y $N_x = 3x^2 + 6y$.",
              "Iguala $M_y = N_x \\implies 2a = 6 \\implies a = 3$.",
              "Integra $\\Phi(x, y) = \\int (3x^2 y + 3y^2)\\,dx + g(y) = x^3 y + 3xy^2 + g(y)$, y como $\\Phi_y = x^3 + 6xy = N$, resulta $g'(y) = 0$."
            ],
            "result": "$a = 3$; solución $x^3 y + 3xy^2 = C$"
          }
        ],
        "tags": ["calculo", "edo", "exactas", "potencial"]
      },
      {
        "id": "homogeneas-bernoulli",
        "badge": "Forma 3 · Sustituciones (Homogéneas y Bernoulli)",
        "title": "Reducir EDO no lineales con $v = y/x$ (homogénea) o $v = y^{1-n}$ (Bernoulli)",
        "when": "Cuando la EDO de 1.º orden no es separable ni lineal ni exacta, pero depende solo del cociente $y/x$ o tiene un término $Q(x)y^n$.",
        "idea": "Una sustitución adecuada destruye la no linealidad: $y = vx$ transforma una homogénea en separable, y $v = y^{1-n}$ transforma una de Bernoulli en lineal.",
        "simple": "Si todos los términos tienen el mismo grado total en $x$ e $y$, pon $y = vx$; si ves $y' + P(x)y = Q(x)y^n$, haz $v = y^{1-n}$ y vuélvela lineal.",
        "steps": [
          "Reconoce el patrón: homogénea si $y' = F(y/x)$, o Bernoulli si $y' + P(x)y = Q(x)y^n$ ($n \\neq 0, 1$).",
          "Aplica el cambio ($y = vx, y' = v + xv'$ o bien $v = y^{1-n}, v' = (1-n)y^{-n}y'$) y simplifica.",
          "Resuelve la ecuación separable o lineal resultante en $v(x)$ y deshaz la sustitución para volver a $y(x)$."
        ],
        "miniExample": "Bernoulli $y' + y = y^2$ ($n=2$): haz $v = y^{-1} \\implies v' - v = -1 \\implies v = 1 + Ce^x \\implies y = \\frac{1}{1 + Ce^x}$.",
        "moreExamples": [
          {
            "title": "EDO homogénea de primer orden",
            "problem": "Resuelve $y' = \\frac{x + y}{x}$ para $x > 0$.",
            "steps": [
              "Reescribe $y' = 1 + \\frac{y}{x}$ y sustituye $y = vx$, $y' = v + xv'$.",
              "Queda $v + xv' = 1 + v \\implies xv' = 1 \\implies dv = \\frac{dx}{x} \\implies v = \\ln x + C$.",
              "Deshaz el cambio ($v = y/x$): $y(x) = x\\ln x + Cx$."
            ],
            "result": "$y(x) = x\\ln x + Cx$"
          },
          {
            "title": "Ecuación de Bernoulli con $n = 2$",
            "problem": "Resuelve $y' - y = x y^2$.",
            "steps": [
              "Divide entre $y^2$: $y^{-2}y' - y^{-1} = x$, y define $v = y^{-1}$ ($v' = -y^{-2}y'$).",
              "Resulta la lineal $v' + v = -x$ con $\\mu(x) = e^x$: $(e^x v)' = -x e^x \\implies e^x v = (-x + 1)e^x + C$.",
              "Despeja $v = 1 - x + Ce^{-x}$ e invierte: $y(x) = \\frac{1}{1 - x + Ce^{-x}}$."
            ],
            "result": "$y(x) = \\frac{1}{1 - x + Ce^{-x}}$"
          }
        ],
        "tags": ["calculo", "edo", "homogeneas", "bernoulli"]
      },
      {
        "id": "caracteristica-segundo-orden",
        "badge": "Forma 4 · Ecuación Característica (2.º Orden Homogénea)",
        "title": "Resolver $ay'' + by' + cy = 0$ mediante $ar^2 + br + c = 0$",
        "when": "Para toda EDO lineal homogénea de 2.º orden con coeficientes constantes (osciladores, resortes, circuitos $RLC$).",
        "idea": "Sustituye $y = e^{rx}$ para obtener una cuadrática en $r$ y escribe $y_h(x)$ directamente según el tipo de raíces $r_1, r_2$.",
        "simple": "Cambias $y''$ por $r^2$, $y'$ por $r$ y $y$ por $1$, resuelves la cuadrática y armas la solución según si las raíces son distintas, iguales o complejas.",
        "steps": [
          "Plantea la ecuación característica $ar^2 + br + c = 0$ y calcula $r_1, r_2$.",
          "Escribe la solución general según el discriminante $\\Delta = b^2 - 4ac$ (reales distintas, raíz doble o complejas $\\alpha \\pm \\beta i$).",
          "Si es un PVI con $y(x_0)$ e $y'(x_0)$, deriva $y(x)$ y resuelve el sistema $2 \\times 2$ para $C_1$ y $C_2$."
        ],
        "miniExample": "$y'' + 2y' + 5y = 0 \\implies r^2 + 2r + 5 = 0 \\implies r = -1 \\pm 2i \\implies y = e^{-x}(C_1\\cos 2x + C_2\\sin 2x)$.",
        "moreExamples": [
          {
            "title": "PVI con raíz real repetida",
            "problem": "Resuelve $y'' - 6y' + 9y = 0$ con $y(0) = 2$ y $y'(0) = 5$.",
            "steps": [
              "Característica: $r^2 - 6r + 9 = (r - 3)^2 = 0 \\implies r = 3$ doble, luego $y = (C_1 + C_2 x)e^{3x}$.",
              "Condición $y(0) = 2 \\implies C_1 = 2$. Deriva: $y' = C_2 e^{3x} + 3(C_1 + C_2 x)e^{3x}$.",
              "Evalúa $y'(0) = C_2 + 3(2) = 5 \\implies C_2 = -1$, resultando $y(x) = (2 - x)e^{3x}$."
            ],
            "result": "$y(x) = (2 - x)e^{3x}$"
          },
          {
            "title": "Oscilador subamortiguado con raíces complejas",
            "problem": "Resuelve $y'' + 4y' + 13y = 0$ con $y(0) = 1$ y $y'(0) = 1$.",
            "steps": [
              "Característica: $r = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = -2 \\pm 3i$ ($\\alpha = -2, \\beta = 3$).",
              "Solución general: $y = e^{-2x}(C_1\\cos 3x + C_2\\sin 3x)$. De $y(0) = 1 \\implies C_1 = 1$.",
              "En $x = 0$: $y'(0) = -2C_1 + 3C_2 = 1 \\implies -2 + 3C_2 = 1 \\implies C_2 = 1$."
            ],
            "result": "$y(x) = e^{-2x}(\\cos 3x + \\sin 3x)$"
          }
        ],
        "tags": ["calculo", "edo", "segundo-orden", "caracteristica"]
      },
      {
        "id": "coeficientes-indeterminados",
        "badge": "Forma 5 · Coeficientes Indeterminados (No Homogénea)",
        "title": "Construir $y = y_h + y_p$ proponiendo una forma de prueba para $g(x)$",
        "when": "En $ay'' + by' + cy = g(x)$ cuando $g(x)$ es suma/producto de polinomios, exponenciales $e^{kx}$, $\\sin(\\omega x)$ o $\\cos(\\omega x)$.",
        "idea": "Primero halla $y_h$; luego propón $y_p$ de la misma familia que $g(x)$ (multiplicando por $x$ o $x^2$ si hay duplicidad con $y_h$), sustituye en la EDO e iguala coeficientes.",
        "simple": "Propones una función $y_p$ parecida al lado derecho $g(x)$ con letras $A, B$ desconocidas, la derivas dos veces, la metes en la EDO y despejas $A$ y $B$.",
        "steps": [
          "Resuelve primero la homogénea $ay'' + by' + cy = 0$ para obtener $y_h$ (indispensable para detectar resonancia/duplicidad).",
          "Propón la forma de $y_p$ según $g(x)$; si algún término coincide con $y_h$, multiplica toda esa parte por la potencia mínima de $x$ que elimine la coincidencia.",
          "Sustituye $y_p, y_p', y_p''$ en la EDO, despeja los coeficientes indeterminados y escribe $y = y_h + y_p$."
        ],
        "miniExample": "$y'' + y = 6e^{2x}$: $y_h = C_1\\cos x + C_2\\sin x$; prueba $y_p = Ae^{2x} \\implies 5Ae^{2x} = 6e^{2x} \\implies A = \\frac{6}{5}$.",
        "moreExamples": [
          {
            "title": "Caso con duplicidad (resonancia exponencial)",
            "problem": "Halla una solución particular de $y'' - 3y' + 2y = 5e^{x}$.",
            "steps": [
              "Homogénea: $r^2 - 3r + 2 = (r - 1)(r - 2) = 0 \\implies y_h = C_1 e^x + C_2 e^{2x}$.",
              "Como $e^x$ ya está en $y_h$, multiplicamos por $x$: $y_p = A x e^x$, con $y_p' = A(1+x)e^x$ y $y_p'' = A(2+x)e^x$.",
              "Sustituye en la EDO: $A[(2+x) - 3(1+x) + 2x]e^x = -A e^x = 5e^x \\implies A = -5$, luego $y_p = -5x e^x$."
            ],
            "result": "$y_p(x) = -5x e^x$"
          },
          {
            "title": "Término forzado polinomial",
            "problem": "Halla la solución general de $y'' - y = 2x + 1$.",
            "steps": [
              "Homogénea: $r^2 - 1 = 0 \\implies y_h = C_1 e^x + C_2 e^{-x}$.",
              "Propón $y_p = Ax + B$ ($y_p'' = 0$); sustituye: $0 - (Ax + B) = 2x + 1$.",
              "Iguala coeficientes: $-A = 2 \\implies A = -2$ y $-B = 1 \\implies B = -1$, luego $y = C_1 e^x + C_2 e^{-x} - 2x - 1$."
            ],
            "result": "$y(x) = C_1 e^x + C_2 e^{-x} - 2x - 1$"
          }
        ],
        "tags": ["calculo", "edo", "no-homogenea", "coeficientes-indeterminados"]
      },
      {
        "id": "variacion-parametros",
        "badge": "Forma 6 · Variación de Parámetros y Wronskiano",
        "title": "Hallar $y_p = u_1(x)y_1(x) + u_2(x)y_2(x)$ para cualquier $g(x)$ continua",
        "when": "Cuando $g(x)$ contiene funciones como $\\sec x$, $\\tan x$, $\\ln x$ o $\\frac{e^x}{x}$ que no funcionan con coeficientes indeterminados.",
        "idea": "Reemplaza las constantes $C_1, C_2$ de $y_h$ por funciones $u_1(x), u_2(x)$, calcula el Wronskiano $W = y_1 y_2' - y_2 y_1'$ e integra $u_1', u_2'$.",
        "simple": "En vez de adivinar $y_p$, dejas que las constantes $C_1$ y $C_2$ se vuelvan funciones $u_1(x)$ y $u_2(x)$ y las encuentras con dos integrales usando el Wronskiano.",
        "steps": [
          "Normaliza la EDO a $y'' + p(x)y' + q(x)y = f(x)$ (dividiendo entre $a$ si $a \\neq 1$) y obtén $y_1, y_2$ de la homogénea.",
          "Calcula el Wronskiano $W(x) = y_1 y_2' - y_2 y_1'$.",
          "Integra $u_1(x) = -\\int \\frac{y_2 f(x)}{W}\\,dx$ y $u_2(x) = \\int \\frac{y_1 f(x)}{W}\\,dx$, y arma $y_p = u_1 y_1 + u_2 y_2$."
        ],
        "miniExample": "Para $y'' + y = \\sec x$: $y_1 = \\cos x$, $y_2 = \\sin x$, $W = 1$; $u_1 = \\ln|\\cos x|$, $u_2 = x \\implies y_p = \\cos x\\ln|\\cos x| + x\\sin x$.",
        "moreExamples": [
          {
            "title": "Variación de parámetros con $g(x) = \\frac{e^x}{x}$",
            "problem": "Halla una solución particular de $y'' - 2y' + y = \\frac{e^x}{x}$ para $x > 0$.",
            "steps": [
              "Homogénea: $(r - 1)^2 = 0 \\implies y_1 = e^x$, $y_2 = x e^x$; Wronskiano $W = e^x(1+x)e^x - x e^x(e^x) = e^{2x}$.",
              "Calcula $u_1' = -\\frac{x e^x (e^x / x)}{e^{2x}} = -1 \\implies u_1 = -x$, y $u_2' = \\frac{e^x (e^x / x)}{e^{2x}} = \\frac{1}{x} \\implies u_2 = \\ln x$.",
              "Arma $y_p = (-x)e^x + (\\ln x)(x e^x)$; como $-xe^x$ ya está en $y_h$, basta tomar $y_p = x e^x \\ln x$."
            ],
            "result": "$y_p(x) = x e^x \\ln x$"
          },
          {
            "title": "Cálculo del Wronskiano para confirmar independencia",
            "problem": "Verifica que $y_1 = e^{2x}$ e $y_2 = e^{-3x}$ forman un conjunto fundamental de $y'' + y' - 6y = 0$.",
            "steps": [
              "Calcula las derivadas: $y_1' = 2e^{2x}$ y $y_2' = -3e^{-3x}$.",
              "Arma el determinante: $W = e^{2x}(-3e^{-3x}) - e^{-3x}(2e^{2x}) = -3e^{-x} - 2e^{-x} = -5e^{-x}$.",
              "Como $-5e^{-x} \\neq 0$ para todo $x \\in \\mathbb{R}$, son linealmente independientes en toda la recta real."
            ],
            "result": "$W(x) = -5e^{-x} \\neq 0$ (conjunto fundamental válido)"
          }
        ],
        "tags": ["calculo", "edo", "variacion-parametros", "wronskiano"]
      }
    ],
    "examples": [
      {
        "methodId": "factor-integrante",
        "title": "Ejemplo 1: EDO lineal de primer orden con condición inicial (factor integrante)",
        "problem": "Resuelve el problema de valor inicial $y' + 2y = 6$ con $y(0) = 5$.",
        "steps": [
          {
            "title": "Paso 1: Identificar $P(x)$ y $Q(x)$ en forma estándar",
            "math": "y' + P(x)y = Q(x) \\implies P(x) = 2, \\qquad Q(x) = 6",
            "reason": "El coeficiente de $y'$ ya es $1$, por lo que leemos directamente $P(x) = 2$ y $Q(x) = 6$."
          },
          {
            "title": "Paso 2: Calcular el factor integrante $\\mu(x)$ y multiplicar la EDO",
            "math": "\\mu(x) = e^{\\int 2\\,dx} = e^{2x} \\implies e^{2x}y' + 2e^{2x}y = 6e^{2x} \\implies \\frac{d}{dx}\\left(e^{2x}y\\right) = 6e^{2x}",
            "reason": "El lado izquierdo coincide exactamente con la derivada del producto $e^{2x}y$."
          },
          {
            "title": "Paso 3: Integrar ambos lados y despejar $y(x)$",
            "math": "e^{2x}y = \\int 6e^{2x}\\,dx = 3e^{2x} + C \\implies y(x) = 3 + Ce^{-2x}",
            "reason": "Al dividir toda la igualdad por $e^{2x}$, la constante $C$ queda multiplicada por $e^{-2x}$."
          },
          {
            "title": "Paso 4: Aplicar la condición inicial $y(0) = 5$",
            "math": "y(0) = 3 + Ce^0 = 5 \\implies C = 2 \\implies y(x) = 3 + 2e^{-2x}",
            "reason": "Comprobación: $y' = -4e^{-2x}$, luego $y' + 2y = -4e^{-2x} + 6 + 4e^{-2x} = 6$ y $y(0) = 5$."
          }
        ],
        "finalAnswer": "$y(x) = 3 + 2e^{-2x}$.",
        "simple": "Multiplicamos por $e^{2x}$ para compactar la izquierda en $(e^{2x}y)' = 6e^{2x}$. Integrando da $e^{2x}y = 3e^{2x} + C$, dividimos entre $e^{2x}$ para tener $y = 3 + Ce^{-2x}$ y con $y(0) = 5$ sale $C = 2$.",
        "alternativeMethods": [
          {
            "methodId": "homogeneas-bernoulli",
            "badge": "Método 2 · Variables Separables (por ser $P$ y $Q$ constantes)",
            "title": "Reescribir $y' = 6 - 2y = -2(y - 3)$ y separar variables",
            "when": "Atajo directo cuando $P$ y $Q$ son constantes (como enfriamiento de Newton o circuitos con fuente DC).",
            "simple": "Como no aparece ninguna $x$ explícita, puedes pasar $6 - 2y$ dividiendo y separar variables como en las EDO más básicas.",
            "steps": [
              "Reescribe $\\frac{dy}{dx} = -2(y - 3) \\implies \\frac{dy}{y - 3} = -2\\,dx$.",
              "Integra: $\\ln|y - 3| = -2x + C_1 \\implies y - 3 = Ke^{-2x} \\implies y = 3 + Ke^{-2x}$.",
              "Impón $y(0) = 5$: $3 + K = 5 \\implies K = 2$, obteniendo $y(x) = 3 + 2e^{-2x}$."
            ],
            "result": "$y(x) = 3 + 2e^{-2x}$"
          },
          {
            "methodId": "coeficientes-indeterminados",
            "badge": "Método 3 · Superposición $y = y_h + y_p$ (Equilibrio + Transitorio)",
            "title": "Sumar la solución homogénea $y_h = Ce^{-2x}$ y la constante de equilibrio $y_p = 3$",
            "when": "Muy usado en ingeniería porque separa el estado estacionario ($3$) de la respuesta transitoria ($2e^{-2x}$).",
            "simple": "Buscas el valor constante donde $y' = 0$ ($2y = 6 \\implies y_p = 3$) y le sumas la solución de $y' + 2y = 0$ ($Ce^{-2x}$).",
            "steps": [
              "Homogénea $y' + 2y = 0 \\implies y_h = Ce^{-2x}$.",
              "Solución particular constante $y_p = A$: $0 + 2A = 6 \\implies A = 3$.",
              "Solución general $y = 3 + Ce^{-2x}$; con $y(0) = 5$ se fija $C = 2$."
            ],
            "result": "$y(x) = 3 + 2e^{-2x}$"
          }
        ]
      },
      {
        "methodId": "edo-exactas",
        "title": "Ejemplo 2: EDO exacta y función potencial con condición inicial",
        "problem": "Resuelve la ecuación diferencial $(2xy + 3)\\,dx + (x^2 + 4y)\\,dy = 0$ sujeta a $y(1) = 2$.",
        "steps": [
          {
            "title": "Paso 1: Verificar el criterio de exactitud $M_y = N_x$",
            "math": "M(x, y) = 2xy + 3 \\implies M_y = 2x, \\qquad N(x, y) = x^2 + 4y \\implies N_x = 2x",
            "reason": "Como $M_y = N_x = 2x$ en todo $\\mathbb{R}^2$, la ecuación es exacta y existe $\\Phi(x, y)$."
          },
          {
            "title": "Paso 2: Integrar $M(x, y)$ respecto a $x$ para iniciar $\\Phi(x, y)$",
            "math": "\\Phi(x, y) = \\int (2xy + 3)\\,dx + g(y) = x^2 y + 3x + g(y)",
            "reason": "Al integrar parcialmente respecto a $x$, la \"constante\" de integración puede ser cualquier función $g(y)$."
          },
          {
            "title": "Paso 3: Determinar $g(y)$ imponiendo $\\Phi_y = N(x, y)$",
            "math": "\\Phi_y = x^2 + g'(y) = x^2 + 4y \\implies g'(y) = 4y \\implies g(y) = 2y^2",
            "reason": "Los términos con $x$ ($x^2$) se cancelan necesariamente, dejando una ecuación pura en $y$."
          },
          {
            "title": "Paso 4: Escribir la familia implícita y hallar $C$ con $y(1) = 2$",
            "math": "x^2 y + 3x + 2y^2 = C \\implies (1)^2(2) + 3(1) + 2(2)^2 = 2 + 3 + 8 = 13 \\implies x^2 y + 3x + 2y^2 = 13",
            "reason": "Sustituimos $x = 1$ e $y = 2$ directamente en la función potencial para fijar la curva solución."
          }
        ],
        "finalAnswer": "$x^2 y + 3x + 2y^2 = 13$.",
        "simple": "Comprobamos $M_y = 2x = N_x$. Integrando $2xy + 3$ en $x$ sale $x^2 y + 3x$; falta el término de $4y\\,dy$ que aporta $2y^2$. Evaluando en $(1, 2)$ la suma da $13$.",
        "alternativeMethods": [
          {
            "methodId": "edo-exactas",
            "badge": "Método 2 · Agrupación Directa de Diferenciales Exactos",
            "title": "Reconocer $d(x^2 y) = 2xy\\,dx + x^2\\,dy$ sin fórmulas intermedias",
            "when": "Rapidísimo cuando el término mixto salta a la vista como regla del producto.",
            "simple": "Juntas $2xy\\,dx + x^2\\,dy$ porque es exactamente la derivada total de $x^2 y$, e integras cada pieza por separado.",
            "steps": [
              "Reordena la ecuación: $(2xy\\,dx + x^2\\,dy) + 3\\,dx + 4y\\,dy = 0$.",
              "Reconoce cada diferencial exacto: $d(x^2 y) + d(3x) + d(2y^2) = 0 \\implies d(x^2 y + 3x + 2y^2) = 0$.",
              "Integra: $x^2 y + 3x + 2y^2 = C$; con $(1, 2)$ resulta $C = 13$."
            ],
            "result": "$x^2 y + 3x + 2y^2 = 13$"
          },
          {
            "methodId": "edo-exactas",
            "badge": "Método 3 · Integrar Primero $N(x, y)$ Respecto a $y$",
            "title": "Partir de $\\Phi(x, y) = \\int (x^2 + 4y)\\,dy + h(x)$",
            "when": "Alternativa equivalente muy útil cuando $N$ es más sencilla de integrar que $M$.",
            "simple": "Puedes empezar por la integral en $y$ y hallar luego lo que falta en $x$: el resultado siempre es la misma función potencial.",
            "steps": [
              "Integra $N$ en $y$: $\\Phi(x, y) = x^2 y + 2y^2 + h(x)$.",
              "Deriva en $x$ e iguala a $M$: $\\Phi_x = 2xy + h'(x) = 2xy + 3 \\implies h'(x) = 3 \\implies h(x) = 3x$.",
              "Concluye $x^2 y + 2y^2 + 3x = 13$ al evaluar en $(1, 2)$."
            ],
            "result": "$x^2 y + 3x + 2y^2 = 13$"
          }
        ]
      },
      {
        "methodId": "caracteristica-segundo-orden",
        "title": "Ejemplo 3: PVI de EDO homogénea de 2.º orden con coeficientes constantes",
        "problem": "Resuelve el problema de valor inicial $y'' - 5y' + 6y = 0$ con $y(0) = 3$ y $y'(0) = 7$.",
        "steps": [
          {
            "title": "Paso 1: Escribir y factorizar la ecuación característica",
            "math": "r^2 - 5r + 6 = 0 \\implies (r - 2)(r - 3) = 0 \\implies r_1 = 2, \\quad r_2 = 3",
            "reason": "Al ensayar $y = e^{rx}$ obtenemos dos raíces reales distintas."
          },
          {
            "title": "Paso 2: Construir la solución general y su primera derivada",
            "math": "y(x) = C_1 e^{2x} + C_2 e^{3x}, \\qquad y'(x) = 2C_1 e^{2x} + 3C_2 e^{3x}",
            "reason": "El conjunto $\\{e^{2x}, e^{3x}\\}$ es linealmente independiente ($W = e^{5x} \\neq 0$)."
          },
          {
            "title": "Paso 3: Plantear el sistema $2 \\times 2$ con $y(0) = 3$ e $y'(0) = 7$",
            "math": "\\begin{cases} C_1 + C_2 = 3 \\\\ 2C_1 + 3C_2 = 7 \\end{cases}",
            "reason": "Evaluamos tanto $y(x)$ como $y'(x)$ en $x = 0$ (donde $e^0 = 1$)."
          },
          {
            "title": "Paso 4: Resolver el sistema y escribir la solución particular",
            "math": "(2C_1 + 3C_2) - 2(C_1 + C_2) = 7 - 6 \\implies C_2 = 1, \\quad C_1 = 2 \\implies y(x) = 2e^{2x} + e^{3x}",
            "reason": "Verificación: $y(0) = 2 + 1 = 3$ e $y'(0) = 4 + 3 = 7$."
          }
        ],
        "finalAnswer": "$y(x) = 2e^{2x} + e^{3x}$.",
        "simple": "La cuadrática $r^2 - 5r + 6 = 0$ tiene raíces $2$ y $3$, así que $y = C_1 e^{2x} + C_2 e^{3x}$. Las condiciones en $x = 0$ dan $C_1 + C_2 = 3$ y $2C_1 + 3C_2 = 7$, de donde $C_1 = 2$ y $C_2 = 1$.",
        "alternativeMethods": [
          {
            "methodId": "factor-integrante",
            "badge": "Método 2 · Factorización de Operadores $(D - 3)(D - 2)y = 0$",
            "title": "Resolver en cascada dos EDO lineales de 1.º orden haciendo $u = y' - 2y$",
            "when": "Explica por qué las raíces de la cuadrática generan exactamente las exponenciales $e^{2x}$ y $e^{3x}$.",
            "simple": "Partes la ecuación de 2.º orden en dos ecuaciones de 1.º orden encadenadas y resuelves cada una con factor integrante.",
            "steps": [
              "Define $u = y' - 2y$; entonces $u' - 3u = y'' - 5y' + 6y = 0$, cuya solución es $u(x) = A e^{3x}$.",
              "Sustituye: $y' - 2y = A e^{3x}$. Con factor integrante $\\mu = e^{-2x}$: $(e^{-2x}y)' = A e^x \\implies y = A e^{3x} + C_1 e^{2x}$.",
              "Imponiendo $y(0) = 3$ e $y'(0) = 7$ se obtiene $A = 1$ y $C_1 = 2$."
            ],
            "result": "$y(x) = 2e^{2x} + e^{3x}$"
          },
          {
            "methodId": "variacion-parametros",
            "badge": "Método 3 · Verificación Directa por Wronskiano y Sustitución",
            "title": "Comprobar independencia lineal $W(e^{2x}, e^{3x})$ y sustituir en la EDO",
            "when": "Garantiza al 100 % que tu solución final cumple tanto la ecuación como las dos condiciones iniciales.",
            "simple": "Derivas $2e^{2x} + e^{3x}$ dos veces, lo metes en $y'' - 5y' + 6y$ y confirmas que todo se cancela a cero.",
            "steps": [
              "Wronskiano: $W(e^{2x}, e^{3x}) = e^{2x}(3e^{3x}) - e^{3x}(2e^{2x}) = e^{5x} \\neq 0$.",
              "Derivadas de $y = 2e^{2x} + e^{3x}$: $y' = 4e^{2x} + 3e^{3x}$ y $y'' = 8e^{2x} + 9e^{3x}$.",
              "Sustitución: $(8e^{2x} + 9e^{3x}) - 5(4e^{2x} + 3e^{3x}) + 6(2e^{2x} + e^{3x}) = (8-20+12)e^{2x} + (9-15+6)e^{3x} = 0$."
            ],
            "result": "Solución verificada idénticamente"
          }
        ]
      },
      {
        "methodId": "coeficientes-indeterminados",
        "title": "Ejemplo 4: EDO lineal no homogénea de 2.º orden ($y'' - 3y' + 2y = 4e^{3x}$)",
        "problem": "Halla la solución general de la ecuación no homogénea $y'' - 3y' + 2y = 4e^{3x}$.",
        "steps": [
          {
            "title": "Paso 1: Resolver la ecuación homogénea asociada $y'' - 3y' + 2y = 0$",
            "math": "r^2 - 3r + 2 = (r - 1)(r - 2) = 0 \\implies y_h(x) = C_1 e^x + C_2 e^{2x}",
            "reason": "Necesitamos $y_h$ tanto para la solución general como para verificar que $e^{3x}$ no choca con ella."
          },
          {
            "title": "Paso 2: Proponer la solución particular $y_p(x)$ y calcular sus derivadas",
            "math": "y_p(x) = A e^{3x}, \\qquad y_p'(x) = 3A e^{3x}, \\qquad y_p''(x) = 9A e^{3x}",
            "reason": "Como $r = 3$ no es raíz de la ecuación característica, no hace falta multiplicar por $x$."
          },
          {
            "title": "Paso 3: Sustituir $y_p$ en la EDO y despejar $A$",
            "math": "(9A - 3(3A) + 2A)e^{3x} = 4e^{3x} \\implies 2A e^{3x} = 4e^{3x} \\implies A = 2 \\implies y_p(x) = 2e^{3x}",
            "reason": "Al ser $e^{3x} > 0$, igualamos directamente los coeficientes de ambos miembros."
          },
          {
            "title": "Paso 4: Combinar por superposición $y(x) = y_h(x) + y_p(x)$",
            "math": "y(x) = C_1 e^x + C_2 e^{2x} + 2e^{3x}",
            "reason": "Sumamos la solución general homogénea y la particular hallada."
          }
        ],
        "finalAnswer": "$y(x) = C_1 e^x + C_2 e^{2x} + 2e^{3x}$.",
        "simple": "La homogénea da $C_1 e^x + C_2 e^{2x}$. Probamos $y_p = Ae^{3x}$, lo sustituimos en la EDO y sale $(9 - 9 + 2)A = 4$, o sea $A = 2$. Sumamos todo y listo.",
        "alternativeMethods": [
          {
            "methodId": "variacion-parametros",
            "badge": "Método 2 · Variación de Parámetros con Wronskiano",
            "title": "Usar $y_1 = e^x$, $y_2 = e^{2x}$ y $W = e^{3x}$ para integrar $u_1$ y $u_2$",
            "when": "Demuestra que variación de parámetros reproduce exactamente la misma $y_p$ sin necesidad de proponer formas de prueba.",
            "simple": "Calculas $W = e^{3x}$, integras dos exponenciales directas y obtienes el mismo $2e^{3x}$.",
            "steps": [
              "Wronskiano: $W = e^x(2e^{2x}) - e^{2x}(e^x) = e^{3x}$.",
              "Integra $u_1 = -\\int \\frac{e^{2x}(4e^{3x})}{e^{3x}}\\,dx = -\\int 4e^{2x}\\,dx = -2e^{2x}$ y $u_2 = \\int \\frac{e^x(4e^{3x})}{e^{3x}}\\,dx = 4e^x$.",
              "Arma $y_p = (-2e^{2x})e^x + (4e^x)e^{2x} = -2e^{3x} + 4e^{3x} = 2e^{3x}$."
            ],
            "result": "$y_p(x) = 2e^{3x}$"
          },
          {
            "methodId": "caracteristica-segundo-orden",
            "badge": "Método 3 · Atajo del Polinomio Característico $A = \\frac{4}{P(3)}$",
            "title": "Evaluar $P(r) = r^2 - 3r + 2$ directamente en el exponente $r = 3$",
            "when": "El truco más rápido cuando $g(x) = K e^{kx}$ y $P(k) \\neq 0$: siempre vale $y_p = \\frac{K}{P(k)}e^{kx}$.",
            "simple": "Solo evalúas la cuadrática característica en el exponente $3$ ($3^2 - 9 + 2 = 2$) y divides $4$ entre $2$.",
            "steps": [
              "Evalúa el polinomio característico $P(r) = r^2 - 3r + 2$ en $r = 3$: $P(3) = 9 - 9 + 2 = 2 \\neq 0$.",
              "Aplica el atajo exponencial: $y_p(x) = \\frac{4}{P(3)}e^{3x} = \\frac{4}{2}e^{3x} = 2e^{3x}$.",
              "Suma con $y_h$: $y(x) = C_1 e^x + C_2 e^{2x} + 2e^{3x}$."
            ],
            "result": "$y(x) = C_1 e^x + C_2 e^{2x} + 2e^{3x}$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Calcular el factor integrante $\\mu(x)$ sin haber dividido primero por el coeficiente de $y'$ en ecuaciones como $x y' + 2y = 5$.",
        "right": "Divide toda la ecuación por el coeficiente de $y'$ para obtener $y' + \\frac{2}{x}y = \\frac{5}{x}$, y solo entonces toma $P(x) = \\frac{2}{x}$.",
        "correct": "Divide toda la ecuación por el coeficiente de $y'$ para obtener $y' + \\frac{2}{x}y = \\frac{5}{x}$, y solo entonces toma $P(x) = \\frac{2}{x}$.",
        "explanation": "La identidad $\\mu(y' + Py) = (\\mu y)'$ solo es cierta cuando el coeficiente que multiplica a $y'$ es estrictamente $1$.",
        "why": "La identidad $\\mu(y' + Py) = (\\mu y)'$ solo es cierta cuando el coeficiente que multiplica a $y'$ es estrictamente $1$.",
        "simple": "Antes de buscar $P(x)$, asegúrate siempre de que $y'$ esté completamente solo al principio.",
        "methodId": "factor-integrante"
      },
      {
        "wrong": "Olvidar dividir la constante $+C$ entre $\\mu(x)$ al despejar $y(x)$, escribiendo $y = 3 + C$ en lugar de $y = 3 + Ce^{-2x}$.",
        "right": "Integra primero obteniendo $\\mu(x)y = \\int \\mu(x)Q(x)\\,dx + C$ y divide TODO el lado derecho (incluida $+C$) entre $\\mu(x)$.",
        "correct": "Integra primero obteniendo $\\mu(x)y = \\int \\mu(x)Q(x)\\,dx + C$ y divide TODO el lado derecho (incluida $+C$) entre $\\mu(x)$.",
        "explanation": "La constante $C$ aparece al integrar $\\mu(x)Q(x)$, cuando todavía está multiplicada por $1$ al lado de $\\mu(x)y$; al despejar $y$ debe quedar $C/\\mu(x)$.",
        "why": "La constante $C$ aparece al integrar $\\mu(x)Q(x)$, cuando todavía está multiplicada por $1$ al lado de $\\mu(x)y$; al despejar $y$ debe quedar $C/\\mu(x)$.",
        "simple": "La constante $+C$ va pegada a la integral ANTES de despejar $y$, así que también se divide entre $\\mu(x)$.",
        "methodId": "factor-integrante"
      },
      {
        "wrong": "Proponer $y_p = Ae^{rx}$ cuando $e^{rx}$ ya forma parte de la solución homogénea $y_h$, obteniendo el absurdo $0 = g(x)$.",
        "right": "Resuelve siempre $y_h$ primero; si tu propuesta choca con $y_h$, multiplícala por $x$ (o por $x^2$ si $r$ es raíz doble).",
        "correct": "Resuelve siempre $y_h$ primero; si tu propuesta choca con $y_h$, multiplícala por $x$ (o por $x^2$ si $r$ es raíz doble).",
        "explanation": "Cualquier término que pertenezca a $y_h$ se anula al aplicársele el operador diferencial $L$, por lo que jamás podrá reproducir un término forzado no nulo.",
        "why": "Cualquier término que pertenezca a $y_h$ se anula al aplicársele el operador diferencial $L$, por lo que jamás podrá reproducir un término forzado no nulo.",
        "simple": "Si tu $y_p$ desaparece por completo al sustituirla en la EDO, es señal segura de duplicidad: multiplícala por $x$ e inténtalo de nuevo.",
        "methodId": "coeficientes-indeterminados"
      },
      {
        "wrong": "Escribir $y = C_1 e^{rx} + C_2 e^{rx}$ cuando la ecuación característica tiene una raíz real repetida $r_1 = r_2 = r$.",
        "right": "Multiplica la segunda solución por $x$ para garantizar independencia lineal: $y = (C_1 + C_2 x)e^{rx}$.",
        "correct": "Multiplica la segunda solución por $x$ para garantizar independencia lineal: $y = (C_1 + C_2 x)e^{rx}$.",
        "explanation": "$C_1 e^{rx} + C_2 e^{rx} = (C_1 + C_2)e^{rx}$ solo tiene una constante independiente y no puede satisfacer dos condiciones iniciales arbitrarias.",
        "why": "$C_1 e^{rx} + C_2 e^{rx} = (C_1 + C_2)e^{rx}$ solo tiene una constante independiente y no puede satisfacer dos condiciones iniciales arbitrarias.",
        "simple": "Una EDO de 2.º orden SIEMPRE necesita dos funciones realmente distintas; cuando las raíces empatan, multiplicas una por $x$.",
        "methodId": "caracteristica-segundo-orden"
      }
    ],
    "exercises": [
      {
        "id": "calc-6-ex1",
        "level": "basico",
        "methodId": "factor-integrante",
        "statement": "Resuelve el problema de valor inicial lineal $y' + 3y = 12$ con $y(0) = 5$. Escribe la función solución $y(x)$.",
        "answer": "4 + exp(-3*x)",
        "alternatives": ["4 + exp(-3*x)", "4 + e^(-3x)", "4 + e^(-3*x)", "e^(-3x) + 4", "exp(-3*x) + 4"],
        "placeholder": "Ej: 4 + e^(-3x)",
        "hints": [
          "El factor integrante es $\\mu(x) = e^{\\int 3\\,dx} = e^{3x}$.",
          "Reescribe $(e^{3x}y)' = 12e^{3x}$, integra para obtener $e^{3x}y = 4e^{3x} + C$ y despeja $y = 4 + Ce^{-3x}$.",
          "Sustituye $y(0) = 5$ para hallar $C = 1$."
        ],
        "hintsByMethod": {
          "factor-integrante": [
            "El factor integrante es $\\mu(x) = e^{\\int 3\\,dx} = e^{3x}$.",
            "Reescribe $(e^{3x}y)' = 12e^{3x}$, integra para obtener $e^{3x}y = 4e^{3x} + C$ y despeja $y = 4 + Ce^{-3x}$.",
            "Sustituye $y(0) = 5$ para hallar $C = 1$."
          ],
          "coeficientes-indeterminados": [
            "Halla la homogénea $y_h = Ce^{-3x}$ y la particular constante $y_p = 4$ (porque $3(4) = 12$).",
            "Impón $y(0) = 4 + C = 5$ para despejar $C$."
          ]
        },
        "solutionSteps": [
          "Con $P(x) = 3$, el factor integrante es $\\mu(x) = e^{3x}$.",
          "Multiplicamos e integramos: $(e^{3x}y)' = 12e^{3x} \\implies e^{3x}y = 4e^{3x} + C \\implies y(x) = 4 + Ce^{-3x}$.",
          "Aplicando $y(0) = 5$: $4 + C = 5 \\implies C = 1$, por lo que $y(x) = 4 + e^{-3x}$."
        ],
        "reviewTip": "Asegúrate de dividir también $+C$ entre $e^{3x}$ (dando $Ce^{-3x}$) y verificar que $y(0) = 5$.",
        "whyCorrect": "¡Correcto! Al derivar $4 + e^{-3x}$ resulta $-3e^{-3x}$, y $-3e^{-3x} + 3(4 + e^{-3x}) = 12$ con $y(0) = 5$."
      },
      {
        "id": "calc-6-ex2",
        "level": "intermedio",
        "methodId": "edo-exactas",
        "statement": "Determina el valor de la constante $k$ para que la ecuación diferencial $(2xy^3 + 1)\\,dx + (k x^2 y^2 - 5)\\,dy = 0$ sea exacta.",
        "answer": "3",
        "alternatives": ["3", "3.0"],
        "placeholder": "Ej: 3",
        "hints": [
          "Identifica $M(x, y) = 2xy^3 + 1$ y $N(x, y) = k x^2 y^2 - 5$.",
          "Calcula las derivadas parciales cruzadas: $M_y = 6xy^2$ y $N_x = 2k x y^2$.",
          "Iguala $M_y = N_x$ y despeja $k$."
        ],
        "hintsByMethod": {
          "edo-exactas": [
            "Identifica $M(x, y) = 2xy^3 + 1$ y $N(x, y) = k x^2 y^2 - 5$.",
            "Calcula las derivadas parciales cruzadas: $M_y = 6xy^2$ y $N_x = 2k x y^2$.",
            "Iguala $M_y = N_x$ y despeja $k$."
          ],
          "factor-integrante": [
            "La condición para que el factor integrante sea trivial $\\mu = 1$ es justamente $\\frac{\\partial M}{\\partial y} - \\frac{\\partial N}{\\partial x} = 0$.",
            "Resuelve $6xy^2 - 2kxy^2 = 0$."
          ]
        },
        "solutionSteps": [
          "Calculamos $M_y = \\frac{\\partial}{\\partial y}(2xy^3 + 1) = 6xy^2$.",
          "Calculamos $N_x = \\frac{\\partial}{\\partial x}(k x^2 y^2 - 5) = 2k x y^2$.",
          "Para exactitud exigimos $6xy^2 = 2kxy^2 \\implies 2k = 6 \\implies k = 3$."
        ],
        "reviewTip": "Recuerda que $M$ se deriva respecto a $y$ y $N$ respecto a $x$ (no al revés).",
        "whyCorrect": "¡Exacto! Con $k = 3$ ambas derivadas cruzadas valen $6xy^2$ y la potencial es $\\Phi(x,y) = x^2 y^3 + x - 5y = C$."
      },
      {
        "id": "calc-6-ex3",
        "level": "intermedio",
        "methodId": "caracteristica-segundo-orden",
        "statement": "Resuelve el problema de valor inicial $y'' - 4y' + 3y = 0$ con $y(0) = 3$ y $y'(0) = 5$. Escribe la función solución $y(x)$.",
        "answer": "2*exp(x) + exp(3*x)",
        "alternatives": ["2*exp(x) + exp(3*x)", "2*e^x + e^(3x)", "2e^x + e^(3x)", "e^(3x) + 2e^x", "exp(3*x) + 2*exp(x)"],
        "placeholder": "Ej: 2*e^x + e^(3x)",
        "hints": [
          "Resuelve la ecuación característica $r^2 - 4r + 3 = (r - 1)(r - 3) = 0$, obteniendo $y(x) = C_1 e^x + C_2 e^{3x}$.",
          "Deriva: $y'(x) = C_1 e^x + 3C_2 e^{3x}$.",
          "Resuelve el sistema $C_1 + C_2 = 3$ y $C_1 + 3C_2 = 5$."
        ],
        "hintsByMethod": {
          "caracteristica-segundo-orden": [
            "Resuelve la ecuación característica $r^2 - 4r + 3 = (r - 1)(r - 3) = 0$, obteniendo $y(x) = C_1 e^x + C_2 e^{3x}$.",
            "Deriva: $y'(x) = C_1 e^x + 3C_2 e^{3x}$.",
            "Resuelve el sistema $C_1 + C_2 = 3$ y $C_1 + 3C_2 = 5$."
          ],
          "variacion-parametros": [
            "Usa $y_1 = e^x, y_2 = e^{3x}$ y despeja $C_1, C_2$ directamente con las condiciones iniciales en $x = 0$.",
            "Resta $C_1 + C_2 = 3$ de $C_1 + 3C_2 = 5$ para obtener $2C_2 = 2$."
          ]
        },
        "solutionSteps": [
          "Ecuación característica: $r^2 - 4r + 3 = (r - 1)(r - 3) = 0 \\implies r_1 = 1, r_2 = 3$.",
          "Solución general $y = C_1 e^x + C_2 e^{3x}$ y derivada $y' = C_1 e^x + 3C_2 e^{3x}$.",
          "Sistema inicial: $C_1 + C_2 = 3$ y $C_1 + 3C_2 = 5 \\implies 2C_2 = 2 \\implies C_2 = 1, C_1 = 2$, dando $y(x) = 2e^x + e^{3x}$."
        ],
        "reviewTip": "Verifica al final que tu función cumpla simultáneamente $y(0) = 3$ y $y'(0) = 5$.",
        "whyCorrect": "¡Excelente! $y(x) = 2e^x + e^{3x}$ cumple la EDO y en $x = 0$ da $y(0) = 3$ e $y'(0) = 2 + 3 = 5$."
      },
      {
        "id": "calc-6-ex4",
        "level": "intermedio",
        "methodId": "coeficientes-indeterminados",
        "statement": "Para la EDO no homogénea $y'' + 4y = 20e^x$, determina el valor del coeficiente $A$ de la solución particular $y_p(x) = A e^x$.",
        "answer": "4",
        "alternatives": ["4", "4.0"],
        "placeholder": "Ej: 4",
        "hints": [
          "Comprueba primero que $y_h = C_1\\cos(2x) + C_2\\sin(2x)$ no contiene a $e^x$, así que no hay duplicidad.",
          "Calcula $y_p''(x) = A e^x$ y sustituye en $y'' + 4y = 20e^x$.",
          "Obtienes $A e^x + 4A e^x = 5A e^x = 20e^x$; despeja $A$."
        ],
        "hintsByMethod": {
          "coeficientes-indeterminados": [
            "Comprueba primero que $y_h = C_1\\cos(2x) + C_2\\sin(2x)$ no contiene a $e^x$, así que no hay duplicidad.",
            "Calcula $y_p''(x) = A e^x$ y sustituye en $y'' + 4y = 20e^x$.",
            "Obtienes $A e^x + 4A e^x = 5A e^x = 20e^x$; despeja $A$."
          ],
          "caracteristica-segundo-orden": [
            "Usa el atajo $A = \\frac{20}{P(1)}$ con $P(r) = r^2 + 4$.",
            "Evalúa $P(1) = 1^2 + 4 = 5$ y divide $20 / 5$."
          ]
        },
        "solutionSteps": [
          "Para $y_p(x) = A e^x$, sus derivadas son $y_p'(x) = A e^x$ y $y_p''(x) = A e^x$.",
          "Sustituyendo en $y'' + 4y = 20e^x$ resulta $A e^x + 4A e^x = 20e^x \\implies 5A e^x = 20e^x$.",
          "Dividiendo entre $5e^x$ obtenemos $A = 4$ (es decir, $y_p(x) = 4e^x$)."
        ],
        "reviewTip": "No olvides que $y_p''(x) = A e^x$ también aporta $1\\cdot A$, sumando $1 + 4 = 5$ veces $A$.",
        "whyCorrect": "¡Perfecto! Con $A = 4$, $(4e^x)'' + 4(4e^x) = 4e^x + 16e^x = 20e^x$."
      },
      {
        "id": "calc-6-ex5",
        "level": "avanzado",
        "methodId": "caracteristica-segundo-orden",
        "statement": "Resuelve el oscilador armónico $y'' + 9y = 0$ con condiciones iniciales $y(0) = 2$ y $y'(0) = 0$. Escribe la función solución $y(x)$.",
        "answer": "2*cos(3*x)",
        "alternatives": ["2*cos(3*x)", "2cos(3x)", "2*cos(3x)"],
        "placeholder": "Ej: 2*cos(3x)",
        "hints": [
          "Ecuación característica: $r^2 + 9 = 0 \\implies r = \\pm 3i$ ($\\alpha = 0, \\beta = 3$).",
          "La solución general es $y(x) = C_1\\cos(3x) + C_2\\sin(3x)$ y su derivada $y'(x) = -3C_1\\sin(3x) + 3C_2\\cos(3x)$.",
          "De $y(0) = 2$ resulta $C_1 = 2$, y de $y'(0) = 0$ resulta $3C_2 = 0 \\implies C_2 = 0$."
        ],
        "hintsByMethod": {
          "caracteristica-segundo-orden": [
            "Ecuación característica: $r^2 + 9 = 0 \\implies r = \\pm 3i$ ($\\alpha = 0, \\beta = 3$).",
            "La solución general es $y(x) = C_1\\cos(3x) + C_2\\sin(3x)$ y su derivada $y'(x) = -3C_1\\sin(3x) + 3C_2\\cos(3x)$.",
            "De $y(0) = 2$ resulta $C_1 = 2$, y de $y'(0) = 0$ resulta $3C_2 = 0 \\implies C_2 = 0$."
          ],
          "variacion-parametros": [
            "Con $y_1 = \\cos(3x)$ e $y_2 = \\sin(3x)$, una velocidad inicial nula $y'(0) = 0$ elimina el término seno.",
            "Ajusta la amplitud del coseno para que $y(0) = 2$."
          ]
        },
        "solutionSteps": [
          "Característica: $r^2 + 9 = 0 \\implies r = \\pm 3i$, luego $y(x) = C_1\\cos(3x) + C_2\\sin(3x)$.",
          "Imponemos $y(0) = C_1(1) + C_2(0) = 2 \\implies C_1 = 2$.",
          "Derivamos $y'(x) = -6\\sin(3x) + 3C_2\\cos(3x)$; de $y'(0) = 3C_2 = 0 \\implies C_2 = 0$, luego $y(x) = 2\\cos(3x)$."
        ],
        "reviewTip": "Verifica que la frecuencia angular sea $\\beta = \\sqrt{9} = 3$ (y no $9$).",
        "whyCorrect": "¡Impecable! La segunda derivada de $2\\cos(3x)$ es $-18\\cos(3x) = -9y$, con $y(0)=2$ e $y'(0)=0$."
      },
      {
        "id": "calc-6-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Resuelve el problema de valor inicial $$y' + 4y = 8, \\qquad y(0) = 5$$ Escribe la función solución $y(x)$.",
        "answer": "2 + 3*exp(-4*x)",
        "alternatives": ["2 + 3*exp(-4*x)", "2 + 3*e^(-4*x)", "2 + 3e^(-4x)", "3*exp(-4*x) + 2"],
        "placeholder": "Ej: 2 + 3*e^(-4x)",
        "whyCorrect": "¡Correcto! Con factor integrante $\\mu(x) = e^{4x}$ se obtiene $y(x) = 2 + Ce^{-4x}$, y la condición $y(0) = 5$ fija $C = 3$.",
        "reviewTip": "Recuerda dividir también la constante de integración $+C$ entre $\\mu(x) = e^{4x}$ al despejar $y(x)$.",
        "hints": [
          "Identifica $P(x) = 4$ y calcula el factor integrante $\\mu(x) = e^{\\int 4\\,dx} = e^{4x}$.",
          "Multiplica la EDO por $e^{4x}$: $(e^{4x}y)' = 8e^{4x} \\implies e^{4x}y = 2e^{4x} + C$.",
          "Despeja $y(x) = 2 + Ce^{-4x}$ y usa $y(0) = 5$ para hallar $C$."
        ],
        "solutionSteps": [
          "Con $P(x) = 4$, el factor integrante es $\\mu(x) = e^{\\int 4\\,dx} = e^{4x}$.",
          "Multiplicamos la ecuación: $\\frac{d}{dx}(e^{4x}y) = 8e^{4x} \\implies e^{4x}y = 2e^{4x} + C \\implies y(x) = 2 + Ce^{-4x}$.",
          "Aplicamos $y(0) = 2 + C = 5 \\implies C = 3$, obteniendo $y(x) = 2 + 3e^{-4x}$."
        ],
        "methodId": "factor-integrante",
        "hintsByMethod": {
          "factor-integrante": [
            "Calcula $\\mu(x) = e^{4x}$ y escribe $(e^{4x}y)' = 8e^{4x}$.",
            "Integra ambos lados: $e^{4x}y = 2e^{4x} + C \\implies y(x) = 2 + Ce^{-4x}$.",
            "Imponiendo $y(0) = 5$ resulta $C = 3$."
          ],
          "coeficientes-indeterminados": [
            "Resuelve la homogénea $y' + 4y = 0 \\implies y_h = Ce^{-4x}$.",
            "Propón la constante particular $y_p = A$: $0 + 4A = 8 \\implies A = 2$.",
            "Combina $y = 2 + Ce^{-4x}$ y fija $C = 3$ con $y(0) = 5$."
          ]
        }
      },
      {
        "id": "calc-6-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Resuelve el problema de valor inicial $$y'' - 4y' + 4y = 0, \\qquad y(0) = 1, \\qquad y'(0) = 5$$ Escribe la función solución $y(x)$.",
        "answer": "(1 + 3*x)*exp(2*x)",
        "alternatives": ["(1 + 3*x)*exp(2*x)", "(1 + 3x)*e^(2x)", "(1 + 3*x)*e^(2*x)", "exp(2*x) + 3*x*exp(2*x)"],
        "placeholder": "Ej: (1 + 3x)*e^(2x)",
        "whyCorrect": "¡Muy bien! La raíz doble $r = 2$ produce $y(x) = (C_1 + C_2 x)e^{2x}$, y las condiciones iniciales determinan $C_1 = 1$ y $C_2 = 3$.",
        "reviewTip": "Cuando hay raíz característica repetida $r = 2$, el segundo término debe multiplicarse por $x$: $y = (C_1 + C_2 x)e^{2x}$.",
        "hints": [
          "Resuelve la ecuación característica: $r^2 - 4r + 4 = (r - 2)^2 = 0 \\implies r = 2$ (raíz doble).",
          "Escribe $y(x) = (C_1 + C_2 x)e^{2x}$ y usa $y(0) = 1$ para obtener $C_1 = 1$.",
          "Deriva $y'(x) = C_2 e^{2x} + 2(1 + C_2 x)e^{2x}$ e impón $y'(0) = C_2 + 2 = 5$."
        ],
        "solutionSteps": [
          "Planteamos la ecuación característica: $r^2 - 4r + 4 = (r - 2)^2 = 0$, con raíz doble $r = 2$.",
          "La solución general es $y(x) = (C_1 + C_2 x)e^{2x}$; de $y(0) = C_1 = 1$ fijamos $C_1 = 1$.",
          "Derivamos: $y'(x) = C_2 e^{2x} + 2(1 + C_2 x)e^{2x}$. Evaluando en $x = 0$: $C_2 + 2 = 5 \\implies C_2 = 3$, luego $y(x) = (1 + 3x)e^{2x}$."
        ],
        "methodId": "caracteristica-segundo-orden",
        "hintsByMethod": {
          "caracteristica-segundo-orden": [
            "Factoriza $r^2 - 4r + 4 = (r - 2)^2 = 0$ para identificar la raíz repetida $r = 2$.",
            "Escribe $y(x) = (C_1 + C_2 x)e^{2x}$ y aplica $y(0) = 1 \\implies C_1 = 1$.",
            "Calcula $y'(0) = C_2 + 2C_1 = 5 \\implies C_2 = 3$."
          ],
          "variacion-parametros": [
            "Verifica el conjunto fundamental $y_1 = e^{2x}$, $y_2 = xe^{2x}$ con Wronskiano $W = e^{4x} \\neq 0$.",
            "Arma $y = C_1 e^{2x} + C_2 x e^{2x}$ y evalúa en $x = 0$: $C_1 = 1$.",
            "Evalúa $y'(0) = 2C_1 + C_2 = 5$ para obtener $C_2 = 3$."
          ]
        }
      },
      {
        "id": "calc-6-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula el Wronskiano $W(y_1, y_2)(0)$ evaluado en $x = 0$ para $y_1(x) = e^{2x}$ e $y_2(x) = e^{-4x}$: $$W(y_1, y_2)(x) = \\begin{vmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{vmatrix}$$",
        "answer": "-6",
        "alternatives": ["-6", "-6.0"],
        "placeholder": "Ej: -6",
        "whyCorrect": "¡Impecable! El Wronskiano es $W(x) = e^{2x}(-4e^{-4x}) - e^{-4x}(2e^{2x}) = -6e^{-2x}$, cuyo valor en $x = 0$ es $-6$.",
        "reviewTip": "Cuida el orden del determinante $2 \\times 2$: es $y_1 y_2' - y_2 y_1'$, no $y_2 y_1' - y_1 y_2'$.",
        "hints": [
          "Calcula las derivadas: $y_1'(x) = 2e^{2x}$ e $y_2'(x) = -4e^{-4x}$.",
          "Evalúa en $x = 0$: $y_1(0) = 1$, $y_2(0) = 1$, $y_1'(0) = 2$ e $y_2'(0) = -4$.",
          "Calcula el determinante $W(0) = (1)(-4) - (1)(2)$."
        ],
        "solutionSteps": [
          "Calculamos las primeras derivadas: $y_1'(x) = 2e^{2x}$ e $y_2'(x) = -4e^{-4x}$.",
          "Armamos el Wronskiano: $W(x) = y_1 y_2' - y_2 y_1' = e^{2x}(-4e^{-4x}) - e^{-4x}(2e^{2x}) = -6e^{-2x}$.",
          "Evaluamos en $x = 0$: $W(0) = -6e^{0} = -6$."
        ],
        "methodId": "variacion-parametros",
        "hintsByMethod": {
          "variacion-parametros": [
            "Deriva ambas funciones: $y_1' = 2e^{2x}$ e $y_2' = -4e^{-4x}$.",
            "Evalúa en $x = 0$: $\\begin{vmatrix} 1 & 1 \\\\ 2 & -4 \\end{vmatrix}$.",
            "Calcula $(1)(-4) - (1)(2) = -6$."
          ],
          "caracteristica-segundo-orden": [
            "Observa que $y_1 = e^{2x}$ e $y_2 = e^{-4x}$ corresponden a raíces $r_1 = 2$ y $r_2 = -4$.",
            "Para exponenciales $e^{r_1 x}$ y $e^{r_2 x}$, el Wronskiano en $x = 0$ es siempre $r_2 - r_1$.",
            "Calcula $-4 - 2 = -6$."
          ]
        }
      },
      {
        "id": "calc-6-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "homogeneas-bernoulli",
        "statement": "Resuelve el problema de valor inicial de Bernoulli (con $y > 0$): $$y' - y = -y^2, \\qquad y(0) = \\frac{1}{2}$$ y calcula el valor exacto de $y(\\ln 2)$.",
        "placeholder": "Ej: 2/3",
        "answer": "2/3",
        "alternatives": [
          "2/3",
          "0.6667"
        ],
        "hints": [
          "Es una ecuación de Bernoulli con $n = 2$: divide entre $y^2$ ($y > 0$) y haz el cambio linealizador $v = y^{1 - 2} = y^{-1}$.",
          "Como $v' = -y^{-2} y'$, la ecuación se transforma en la EDO lineal $v' + v = 1$ con $v(0) = \\frac{1}{y(0)} = 2$.",
          "Resuelve $v(x) = 1 + e^{-x}$, invierte para obtener $y(x) = \\dfrac{1}{1 + e^{-x}}$ y evalúa en $x = \\ln 2$."
        ],
        "hintsByMethod": {
          "homogeneas-bernoulli": [
            "Divide entre $y^2$: $y^{-2}y' - y^{-1} = -1$, y define $v = y^{-1} \\implies v' = -y^{-2}y'$.",
            "Resuelve la lineal $v' + v = 1$ con $v(0) = 2$: $v(x) = 1 + e^{-x}$, luego $y(x) = \\frac{1}{1 + e^{-x}}$.",
            "Evalúa en $x = \\ln 2$ usando $e^{-\\ln 2} = \\frac{1}{2}$: $y(\\ln 2) = \\frac{1}{1 + 1/2} = \\frac{2}{3}$."
          ],
          "factor-integrante": [
            "Tras sustituir $v = y^{-1}$, aplica el factor integrante $\\mu(x) = e^x$ a $v' + v = 1$: $(e^x v)' = e^x$.",
            "Integra: $e^x v = e^x + C \\implies v(x) = 1 + C e^{-x}$; con $v(0) = 2$ resulta $C = 1$.",
            "Regresa a $y(x) = \\frac{1}{1 + e^{-x}}$ y evalúa $y(\\ln 2) = \\frac{2}{3}$."
          ]
        },
        "solutionSteps": [
          "$\\because y > 0$, dividimos entre $y^2$: $y^{-2} y' - y^{-1} = -1$. Introducimos el cambio de Bernoulli $v = y^{-1}$, luego $v' = -y^{-2} y'$, transformando la EDO en $v' + v = 1$ con $v(0) = 2$.",
          "Multiplicamos por el factor integrante $\\mu(x) = e^x$: $(e^x v)' = e^x \\implies e^x v = e^x + C \\implies v(x) = 1 + C e^{-x}$.",
          "Imponemos $v(0) = 2$: $1 + C = 2 \\iff C = 1 \\implies v(x) = 1 + e^{-x} \\implies y(x) = \\dfrac{1}{1 + e^{-x}}$.",
          "Evaluamos en $x = \\ln 2$ (usando $e^{-\\ln 2} = 2^{-1} = \\frac{1}{2}$): $y(\\ln 2) = \\dfrac{1}{1 + 1/2} = \\dfrac{2}{3}$. $\\therefore y(\\ln 2) = \\dfrac{2}{3}$. $\\blacksquare$"
        ],
        "whyCorrect": "El cambio $v = y^{-1}$ linealiza la ecuación a $v' + v = 1$, dando $y(x) = \\frac{1}{1 + e^{-x}}$ y $y(\\ln 2) = \\frac{2}{3}$.",
        "reviewTip": "Al convertir $y(0)$ a $v(0)$ en Bernoulli, no olvides aplicar también la transformación a la condición inicial: $v(0) = [y(0)]^{1 - n}$."
      },
      {
        "id": "calc-6-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "coeficientes-indeterminados",
        "statement": "Resuelve el problema de valor inicial no homogéneo $$y'' - 3y' + 2y = 10e^{3x}, \\qquad y(0) = 6, \\qquad y'(0) = 19$$ e indica el valor exacto de la constante $C_2$ en la solución $y(x) = C_1 e^x + C_2 e^{2x} + y_p(x)$.",
        "placeholder": "Ej: 3",
        "answer": "3",
        "alternatives": [
          "3",
          "3.0"
        ],
        "hints": [
          "Resuelve primero la ecuación homogénea característica $r^2 - 3r + 2 = 0 \\implies r_1 = 1, r_2 = 2$, dando $y_h = C_1 e^x + C_2 e^{2x}$.",
          "Como $r = 3$ no es raíz característica, propón $y_p(x) = A e^{3x}$, sustituye en la EDO y halla $A = 5$.",
          "Aplica $y(0) = 6$ y $y'(0) = 19$ sobre la solución general completa $y(x) = C_1 e^x + C_2 e^{2x} + 5e^{3x}$ para despejar $C_2$."
        ],
        "hintsByMethod": {
          "coeficientes-indeterminados": [
            "Sustituye $y_p = A e^{3x}$ en la EDO: $(9 - 9 + 2)A e^{3x} = 10e^{3x} \\implies 2A = 10 \\implies A = 5$.",
            "Forma la solución general $y(x) = C_1 e^x + C_2 e^{2x} + 5e^{3x}$ y su derivada $y'(x) = C_1 e^x + 2C_2 e^{2x} + 15e^{3x}$.",
            "Resuelve el sistema $C_1 + C_2 = 1$ y $C_1 + 2C_2 = 4$ para obtener $C_2 = 3$."
          ],
          "caracteristica-segundo-orden": [
            "Factoriza el polinomio característico: $r^2 - 3r + 2 = (r - 1)(r - 2) = 0 \\implies y_h(x) = C_1 e^x + C_2 e^{2x}$.",
            "Suma la solución particular $y_p(x) = 5e^{3x}$ ANTES de aplicar las condiciones iniciales.",
            "Restando $y'(0) - y(0)$ obtienes $(C_1 + 2C_2 + 15) - (C_1 + C_2 + 5) = 19 - 6 \\implies C_2 + 10 = 13 \\implies C_2 = 3$."
          ]
        },
        "solutionSteps": [
          "La ecuación característica de la homogénea es $r^2 - 3r + 2 = 0 \\iff (r - 1)(r - 2) = 0 \\iff r_1 = 1,\\; r_2 = 2$, luego $y_h(x) = C_1 e^x + C_2 e^{2x}$.",
          "$\\because r = 3$ no es raíz característica, ensayamos $y_p(x) = A e^{3x}$: $y_p'' - 3y_p' + 2y_p = (9 - 9 + 2)A e^{3x} = 2A e^{3x} = 10e^{3x} \\iff A = 5$.",
          "La solución general es $y(x) = C_1 e^x + C_2 e^{2x} + 5e^{3x}$, con $y'(x) = C_1 e^x + 2C_2 e^{2x} + 15e^{3x}$.",
          "Aplicamos condiciones iniciales: $y(0) = C_1 + C_2 + 5 = 6 \\iff C_1 + C_2 = 1$, y $y'(0) = C_1 + 2C_2 + 15 = 19 \\iff C_1 + 2C_2 = 4$. Restando ambas ecuaciones resulta $C_2 = 3$ (y $C_1 = -2$). $\\therefore C_2 = 3$. $\\blacksquare$"
        ],
        "whyCorrect": "Con $y_p(x) = 5e^{3x}$, las condiciones iniciales dan $C_1 + C_2 = 1$ y $C_1 + 2C_2 = 4$, de donde $C_2 = 3$.",
        "reviewTip": "Aplica las condiciones iniciales siempre sobre la solución general completa $y = y_h + y_p$, nunca únicamente sobre $y_h$."
      }
    ],
    "quiz": [
      {
        "methodId": "factor-integrante",
        "question": "¿Cuál es el factor integrante $\\mu(x)$ para la EDO lineal $x y' + 3y = x^2$ ($x > 0$)?",
        "options": [
          "$\\mu(x) = e^{3x}$",
          "$\\mu(x) = x^3$",
          "$\\mu(x) = 3\\ln x$",
          "$\\mu(x) = x^{-3}$"
        ],
        "correctIndex": 1,
        "explanation": "Al llevarla a forma estándar $y' + \\frac{3}{x}y = x$, se tiene $P(x) = \\frac{3}{x}$, por lo que $\\mu(x) = e^{\\int \\frac{3}{x}dx} = e^{3\\ln x} = x^3$."
      },
      {
        "methodId": "edo-exactas",
        "question": "¿Qué condición debe cumplirse para que $M(x, y)\\,dx + N(x, y)\\,dy = 0$ sea una EDO exacta?",
        "options": [
          "$\\frac{\\partial M}{\\partial x} = \\frac{\\partial N}{\\partial y}$",
          "$M(x, y) + N(x, y) = 0$",
          "$\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$",
          "$M_x + N_y = 1$"
        ],
        "correctIndex": 2,
        "explanation": "La exactitud proviene del Teorema de Clairaut ($\\Phi_{xy} = \\Phi_{yx}$), lo cual equivale a $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$."
      },
      {
        "methodId": "homogeneas-bernoulli",
        "question": "¿Qué sustitución linealiza la ecuación de Bernoulli $y' + P(x)y = Q(x)y^4$?",
        "options": [
          "$v = y^4$",
          "$v = y^{-3}$",
          "$v = y^3$",
          "$v = y/x$"
        ],
        "correctIndex": 1,
        "explanation": "En Bernoulli con exponente $n = 4$, la sustitución estándar es $v = y^{1 - n} = y^{1 - 4} = y^{-3}$."
      },
      {
        "methodId": "caracteristica-segundo-orden",
        "question": "¿Cuál es la solución general de $y'' + 4y' + 4y = 0$?",
        "options": [
          "$y = C_1 e^{-2x} + C_2 e^{2x}$",
          "$y = (C_1 + C_2 x)e^{-2x}$",
          "$y = e^{-2x}(C_1\\cos 2x + C_2\\sin 2x)$",
          "$y = (C_1 + C_2 x)e^{2x}$"
        ],
        "correctIndex": 1,
        "explanation": "La ecuación característica es $(r + 2)^2 = 0$, con raíz real repetida $r = -2$, por lo que $y = (C_1 + C_2 x)e^{-2x}$."
      },
      {
        "methodId": "coeficientes-indeterminados",
        "question": "Para resolver $y'' - 4y = 3e^{2x}$ por coeficientes indeterminados, ¿qué forma correcta debe proponerse para $y_p(x)$?",
        "options": [
          "$y_p = A e^{2x}$",
          "$y_p = A x e^{2x}$",
          "$y_p = A x^2 e^{2x}$",
          "$y_p = A\\cos(2x) + B\\sin(2x)$"
        ],
        "correctIndex": 1,
        "explanation": "Como $y_h = C_1 e^{2x} + C_2 e^{-2x}$ ya contiene a $e^{2x}$ con multiplicidad $1$, la propuesta correcta debe multiplicarse por $x$: $y_p = A x e^{2x}$."
      }
    ]
  });
})(window.MatInteractiva);
