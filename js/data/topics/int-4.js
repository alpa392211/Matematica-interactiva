/* ==========================================================================
   MATETIC - Tema Autónomo: Integrales — Integrales Trigonométricas, Sustitución Trigonométrica y Fracciones Parciales
   Archivo: js/data/topics/int-4.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('integrales', {
    "id": "int-4",
    "title": "Integrales Trigonométricas, Sustitución Trigonométrica y Fracciones Parciales",
    "summary": "Técnicas avanzadas de integración exacta: potencias trigonométricas, eliminación de radicales cuadráticos con sustitución trigonométrica y descomposición de funciones racionales en fracciones parciales.",
    "graphPreset": "1/(x^2 + 1)",
    "interactiveGraph": {
      "mode": "integrals",
      "title": "Laboratorio de Integrales Avanzadas: Radicales, Racionales y Trigonométricas",
      "description": "Visualiza el área bajo $\\frac{1}{x^2 + 1}$ en $[0, 1]$ (que vale $\\arctan(1) = \\frac{\\pi}{4}$) y explora el semicírculo $\\sqrt{4 - x^2}$ (sustitución trigonométrica) y potencias como $\\operatorname{sen}^2(x)$.",
      "fnExpr": "1/(x^2 + 1)",
      "a": 0,
      "b": 1,
      "n": 16,
      "xDomain": [-3, 4],
      "yDomain": [-1, 3],
      "presets": [
        {
          "label": "Cuadrático irreducible: $\\frac{1}{x^2 + 1}$ en $[0, 1]$",
          "expr": "1/(x^2 + 1)",
          "a": 0,
          "b": 1,
          "n": 16
        },
        {
          "label": "Semicírculo $\\sqrt{4 - x^2}$ en $[-2, 2]$",
          "expr": "sqrt(4 - x^2)",
          "a": -2,
          "b": 2,
          "n": 20
        },
        {
          "label": "Potencia par $\\operatorname{sen}^2(x)$ en $[0, \\pi]$",
          "expr": "sin(x)^2",
          "a": 0,
          "b": 3.1416,
          "n": 16
        },
        {
          "label": "Fracciones parciales $\\frac{1}{x^2 - 1}$ en $[2, 4]$",
          "expr": "1/(x^2 - 1)",
          "a": 2,
          "b": 4,
          "n": 16
        }
      ]
    },
    "demoAnimations": [
      "int-suma-riemann"
    ],
    "theory": {
      "intro": [
        "Cuando la sustitución simple y la integración por partes no bastan, existen tres técnicas algebraico-analíticas que cubren prácticamente todas las integrales elementales de cálculo y física: las **Integrales Trigonométricas**, la **Sustitución Trigonométrica** y la **Descomposición en Fracciones Parciales**.",
        "Cada técnica responde a una estructura visual inconfundible: productos de potencias trigonométricas ($\\operatorname{sen}^m x\\cos^n x$, $\\tan^m x\\sec^n x$), radicales cuadráticos ($\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$, $\\sqrt{x^2 - a^2}$) y cocientes de polinomios $\\frac{P(x)}{Q(x)}$."
      ],
      "simpleIntro": "Tres herramientas maestras para integrales que parecen imposibles: identidades para potencias de seno/coseno, un triángulo trigonométrico para destruir raíces como $\\sqrt{a^2 - x^2}$, y separar fracciones gigantes en fracciones chiquitas fáciles de integrar.",
      "prerequisites": [
        "Integración por sustitución $u$ y antiderivadas inmediatas ($\\ln|u|$, $\\arctan(u)$, $\\operatorname{arcsen}(u)$).",
        "Identidades pitagóricas ($\\operatorname{sen}^2 x + \\cos^2 x = 1$, $1 + \\tan^2 x = \\sec^2 x$) y de ángulo mitad.",
        "Factorización de polinomios, división polinomial y resolución de sistemas lineales."
      ],
      "simplePrereqs": "Necesitas soltura en sustitución $u$, identidades pitagóricas y de ángulo doble, factorización de polinomios y completar el cuadrado.",
      "detailedExplanation": [
        "**1. Integrales de Potencias Trigonométricas:** En $\\int \\operatorname{sen}^m x \\cos^n x\\,dx$, si algún exponente es **impar y positivo**, reserva un factor para el diferencial $du$ y transforma el resto (que queda con exponente par) mediante $\\operatorname{sen}^2 x = 1 - \\cos^2 x$ o $\\cos^2 x = 1 - \\operatorname{sen}^2 x$. Si **ambos exponentes son pares**, reduce el grado con las identidades de ángulo doble: $$\\operatorname{sen}^2 x = \\frac{1 - \\cos(2x)}{2} \\quad ; \\quad \\cos^2 x = \\frac{1 + \\cos(2x)}{2}$$ Para $\\int \\tan^m x \\sec^n x\\,dx$, si $n$ es par reserva $\\sec^2 x\\,dx$ (sustitución $u = \\tan x$); si $m$ es impar reserva $\\sec x\\tan x\\,dx$ (sustitución $u = \\sec x$).",
        "**2. Sustitución Trigonométrica para Radicales Cuadráticos:** Cuando el integrando contiene una raíz cuadrática sin su derivada afuera, la identidad pitagórica elimina la raíz:\n- Para $\\sqrt{a^2 - x^2}$: sustituye $x = a\\operatorname{sen}\\theta$, $dx = a\\cos\\theta\\,d\\theta \\implies \\sqrt{a^2 - x^2} = a\\cos\\theta$.\n- Para $\\sqrt{a^2 + x^2}$: sustituye $x = a\\tan\\theta$, $dx = a\\sec^2\\theta\\,d\\theta \\implies \\sqrt{a^2 + x^2} = a\\sec\\theta$.\n- Para $\\sqrt{x^2 - a^2}$: sustituye $x = a\\sec\\theta$, $dx = a\\sec\\theta\\tan\\theta\\,d\\theta \\implies \\sqrt{x^2 - a^2} = a\\tan\\theta$.\nAl terminar de integrar en $\\theta$, construye un **triángulo rectángulo** para volver a la variable original $x$ (o cambia los límites de integración si la integral es definida).",
        "**3. Fracciones Parciales para Funciones Racionales $\\frac{P(x)}{Q(x)}$:** Si $\\deg P \\ge \\deg Q$, realiza primero la **división polinomial** para dejar una fracción propia. Luego factoriza $Q(x)$ en factores lineales $(ax+b)^k$ y cuadráticos irreducibles $(ax^2+bx+c)^m$:\n- Cada factor lineal $(x - r)^k$ aporta $\\frac{A_1}{x-r} + \\frac{A_2}{(x-r)^2} + \\dots + \\frac{A_k}{(x-r)^k}$.\n- Cada cuadrático irreducible $(ax^2+bx+c)$ aporta $\\frac{Bx + C}{ax^2 + bx + c}$, que se integra separando un término logarítmico ($u'/u$) y un término arcotangente tras completar el cuadrado."
      ],
      "detailedSimple": [
        "En potencias de seno y coseno: si hay un exponente impar, guarda uno solito para el $du$ y cambia los demás con $\\operatorname{sen}^2 + \\cos^2 = 1$; si todos son pares, baja el grado con las fórmulas del ángulo doble.",
        "Cuando veas $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$ o $\\sqrt{x^2 - a^2}$, usa $x = a\\operatorname{sen}\\theta$, $a\\tan\\theta$ o $a\\sec\\theta$ para que la raíz desaparezca por Pitágoras, y al final dibuja el triángulo rectángulo para regresar a $x$.",
        "Para cocientes de polinomios, asegúrate primero de que el grado de arriba sea menor que el de abajo, factoriza el denominador y parte la fracción grande en sumas de fracciones sencillas que salen con $\\ln$ o $\\arctan$."
      ],
      "concepts": [
        {
          "title": "1. Tabla Rápida de Sustitución Trigonométrica",
          "body": "- $\\sqrt{a^2 - x^2} \\implies x = a\\operatorname{sen}\\theta$, $1 - \\operatorname{sen}^2\\theta = \\cos^2\\theta$\n- $\\sqrt{a^2 + x^2} \\implies x = a\\tan\\theta$, $1 + \\tan^2\\theta = \\sec^2\\theta$\n- $\\sqrt{x^2 - a^2} \\implies x = a\\sec\\theta$, $\\sec^2\\theta - 1 = \\tan^2\\theta$",
          "simple": "Aprende el mapa de los tres casos: menos $x^2$ usa seno, más $x^2$ usa tangente, y $x^2$ menos constante usa secante.",
          "graphLabel": "Ver área del semicírculo √(4-x²) en graficador",
          "graphPayload": {
            "kind": "integral",
            "expr": "sqrt(4 - x^2)",
            "a": -2,
            "b": 2
          }
        },
        {
          "title": "2. Método de Cobertura de Heaviside (Factores Lineales Distintos)",
          "body": "Para $\\frac{P(x)}{(x - r_1)(x - r_2)} = \\frac{A}{x - r_1} + \\frac{B}{x - r_2}$, cada constante se halla tapando su propio factor y evaluando el resto en la raíz: $$A = \\left.\\frac{P(x)}{x - r_2}\\right|_{x = r_1} \\quad ; \\quad B = \\left.\\frac{P(x)}{x - r_1}\\right|_{x = r_2}$$",
          "simple": "Para hallar $A$ en $\\frac{A}{x - r_1}$, tapas con el dedo $(x - r_1)$ en la fracción original y metes $x = r_1$ en lo que queda visible."
        },
        {
          "title": "3. Integral Estándar de Cuadrático Irreducible",
          "body": "Tras completar el cuadrado en un denominador sin raíces reales: $$\\int \\frac{du}{u^2 + a^2} = \\frac{1}{a}\\arctan\\!\\left(\\frac{u}{a}\\right) + C$$ y si el numerador es lineal $Bx + C$, se separa en un múltiplo de $\\frac{2u}{u^2+a^2}$ (que da $\\ln(u^2+a^2)$) más una constante sobre $u^2+a^2$ (que da $\\arctan$).",
          "simple": "Un cuadrático que no factoriza siempre se parte en dos integrales amigables: la de arriba con $u$ da logaritmo, y la de arriba constante da arcotangente."
        },
        {
          "title": "4. Identidades de Producto a Suma (Frecuencias Distintas)",
          "body": "Cuando aparecen ángulos distintos como $\\operatorname{sen}(mx)\\cos(nx)$: $$\\operatorname{sen} A \\cos B = \\frac{1}{2}[\\operatorname{sen}(A-B) + \\operatorname{sen}(A+B)]$$ que convierte el producto en dos integrales inmediatas.",
          "simple": "Si los ángulos adentro de seno y coseno son diferentes, las identidades de producto a suma los separan en una suma trivial de integrar."
        }
      ],
      "theorems": [
        {
          "badge": "Álgebra y Cálculo",
          "title": "Teorema de Descomposición en Fracciones Parciales sobre $\\mathbb{R}$",
          "hypothesis": "Sea $R(x) = \\frac{P(x)}{Q(x)}$ una función racional propia ($\\deg P < \\deg Q$) con coeficientes reales.",
          "statement": "$R(x)$ se expresa de manera **única** como suma finita de fracciones elementales de tipo $\\frac{A}{(ax+b)^j}$ y $\\frac{Bx + C}{(px^2 + qx + r)^k}$ (con $q^2 - 4pr < 0$), por lo que toda función racional posee antiderivada elemental.",
          "proofSteps": [
            "Por el Teorema Fundamental del Álgebra, todo polinomio real $Q(x)$ factoriza en factores lineales reales y cuadráticos irreducibles reales.",
            "Si $Q(x) = Q_1(x)Q_2(x)$ con $\\gcd(Q_1, Q_2) = 1$, por la identidad de Bézout existen polinomios $U, V$ tales que $U Q_1 + V Q_2 = 1$, permitiendo separar $\\frac{P}{Q_1 Q_2} = \\frac{P_1}{Q_1} + \\frac{P_2}{Q_2}$.",
            "Repitiendo por inducción y expandiendo los numeradores en potencias de cada factor irreducible se obtiene la descomposición única.",
            "Cada fracción elemental se integra en términos de funciones racionales, $\\ln$ y $\\arctan$. $\\blacksquare$"
          ],
          "simple": "Toda fracción de polinomios siempre se puede romper en bloques básicos cuya integral nunca falla: solo salen fracciones simples, logaritmos y arcotangentes."
        },
        {
          "badge": "Integrales Definidas",
          "title": "Fórmula de Wallis / Simetría para $\\int_0^{\\pi} \\operatorname{sen}^2(x)\\,dx = \\int_0^{\\pi} \\cos^2(x)\\,dx = \\frac{\\pi}{2}$",
          "hypothesis": "Consideramos las integrales definidas $I = \\int_0^{\\pi} \\operatorname{sen}^2(x)\\,dx$ y $J = \\int_0^{\\pi} \\cos^2(x)\\,dx$.",
          "statement": "Se cumple $I = J = \\frac{\\pi}{2}$ (el valor promedio de $\\operatorname{sen}^2 x$ y $\\cos^2 x$ en un semiperiodo es exactamente $\\frac{1}{2}$).",
          "proofSteps": [
            "Sumando ambas integrales: $I + J = \\int_0^{\\pi} (\\operatorname{sen}^2 x + \\cos^2 x)\\,dx = \\int_0^{\\pi} 1\\,dx = \\pi$.",
            "Por la identidad de ángulo doble, $J - I = \\int_0^{\\pi} \\cos(2x)\\,dx = \\left[\\frac{1}{2}\\operatorname{sen}(2x)\\right]_0^{\\pi} = 0$, luego $I = J$.",
            "Por lo tanto $2I = \\pi \\implies I = J = \\frac{\\pi}{2}$. $\\blacksquare$"
          ],
          "simple": "Como $\\operatorname{sen}^2 x$ y $\\cos^2 x$ tienen la misma forma desplazada y juntas suman $1$, en $[0, \\pi]$ se reparten el área $\\pi$ por mitades exactas: $\\frac{\\pi}{2}$ cada una."
        }
      ],
      "formulas": [
        {
          "label": "Reducción de Potencias Pares",
          "expr": "\\operatorname{sen}^2 x = \\frac{1 - \\cos(2x)}{2} \\quad ; \\quad \\cos^2 x = \\frac{1 + \\cos(2x)}{2}",
          "note": "Esenciales cuando todos los exponentes en $\\operatorname{sen}^m x \\cos^n x$ son pares.",
          "simple": "Cambian un cuadrado difícil por un coseno de ángulo doble facilísimo de integrar."
        },
        {
          "label": "Integrales Trigonométricas con Secante y Tangente",
          "expr": "\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C \\quad ; \\quad \\int \\tan x\\,dx = \\ln|\\sec x| + C",
          "note": "Aparecen frecuentemente al aplicar sustitución trigonométrica con $x = a\\tan\\theta$ o $x = a\\sec\\theta$.",
          "simple": "Tenlas siempre a mano porque brotan en casi todas las sustituciones con tangente y secante."
        },
        {
          "label": "Cuadrático Irreducible y Radicales Clásicos",
          "expr": "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\!\\left(\\frac{x}{a}\\right) + C \\quad ; \\quad \\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\operatorname{arcsen}\\!\\left(\\frac{x}{a}\\right) + C",
          "note": "El factor $\\frac{1}{a}$ aparece afuera en $\\arctan$, pero NO aparece afuera en $\\operatorname{arcsen}$.",
          "simple": "Dos fórmulas de oro: suma de cuadrados abajo da $\\frac{1}{a}\\arctan(x/a)$; raíz de $a^2 - x^2$ abajo da $\\operatorname{arcsen}(x/a)$."
        },
        {
          "label": "Fracción Parcial de Diferencia de Cuadrados",
          "expr": "\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x - a}{x + a}\\right| + C",
          "note": "Se deduce separando $\\frac{1}{x^2 - a^2} = \\frac{1}{2a}\\left(\\frac{1}{x - a} - \\frac{1}{x + a}\\right)$.",
          "simple": "Recuerda que $x^2 - a^2$ sí factoriza y produce diferencia de logaritmos, nunca arcotangente."
        }
      ]
    },
    "methods": [
      {
        "id": "potencias-trig-seno-coseno",
        "badge": "Forma 1 · Potencias de Seno y Coseno",
        "title": "Estrategia par/impar para $\\int \\operatorname{sen}^m(x)\\cos^n(x)\\,dx$",
        "when": "Cuando el integrando es producto o potencia de senos y cosenos con el mismo argumento.",
        "idea": "Si $m$ o $n$ es impar, separa una copia de esa función para formar $du$ y convierte las restantes con $\\operatorname{sen}^2 + \\cos^2 = 1$; si ambos son pares, aplica las identidades de ángulo doble.",
        "simple": "Exponente impar: aparta uno para el $du$ y cambia el resto por su pareja. Ambos pares: usa $\\frac{1 \\pm \\cos(2x)}{2}$.",
        "steps": [
          "Revisa la paridad de los exponentes $m$ y $n$.",
          "Si $m$ es impar, reserva $\\operatorname{sen} x\\,dx$, convierte $\\operatorname{sen}^{m-1} x$ a $\\cos x$ y usa $u = \\cos x$ (análogo si $n$ es impar con $u = \\operatorname{sen} x$).",
          "Si $m$ y $n$ son pares, sustituye $\\operatorname{sen}^2 x = \\frac{1 - \\cos 2x}{2}$ y $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$ e integra."
        ],
        "miniExample": "$\\int \\cos^3 x\\,dx = \\int (1 - \\operatorname{sen}^2 x)\\cos x\\,dx = \\operatorname{sen} x - \\frac{\\operatorname{sen}^3 x}{3} + C$.",
        "moreExamples": [
          {
            "title": "Potencia par $\\int \\cos^2(3x)\\,dx$",
            "problem": "Calcula $\\int \\cos^2(3x)\\,dx$.",
            "steps": [
              "Aplicamos ángulo doble: $\\cos^2(3x) = \\frac{1 + \\cos(6x)}{2}$.",
              "Integramos término a término: $\\frac{1}{2}x + \\frac{1}{12}\\operatorname{sen}(6x) + C$."
            ],
            "result": "$\\frac{x}{2} + \\frac{\\operatorname{sen}(6x)}{12} + C$"
          },
          {
            "title": "Producto impar-par $\\int \\operatorname{sen}^2(x)\\cos^3(x)\\,dx$",
            "problem": "Calcula $\\int \\operatorname{sen}^2(x)\\cos^3(x)\\,dx$.",
            "steps": [
              "Apartamos $\\cos x\\,dx$: $\\int \\operatorname{sen}^2(x)(1 - \\operatorname{sen}^2 x)\\cos x\\,dx$.",
              "Con $u = \\operatorname{sen} x$, $du = \\cos x\\,dx$: $\\int (u^2 - u^4)\\,du = \\frac{\\operatorname{sen}^3 x}{3} - \\frac{\\operatorname{sen}^5 x}{5} + C$."
            ],
            "result": "$\\frac{\\operatorname{sen}^3 x}{3} - \\frac{\\operatorname{sen}^5 x}{5} + C$"
          }
        ],
        "tags": ["integrales", "trigonometria", "potencias"]
      },
      {
        "id": "potencias-secante-tangente",
        "badge": "Forma 2 · Potencias de Tangente y Secante",
        "title": "Reservar $\\sec^2 x\\,dx$ ($u = \\tan x$) o $\\sec x\\tan x\\,dx$ ($u = \\sec x$)",
        "when": "En integrales de la forma $\\int \\tan^m(x)\\sec^n(x)\\,dx$ o resultantes de sustituciones trigonométricas.",
        "idea": "Usa $1 + \\tan^2 x = \\sec^2 x$ para dejar todo en términos de $\\tan x$ cuando la secante tiene exponente par, o de $\\sec x$ cuando la tangente tiene exponente impar.",
        "simple": "Secante par $\\implies$ guarda $\\sec^2 x\\,dx$ y usa $u = \\tan x$. Tangente impar $\\implies$ guarda $\\sec x\\tan x\\,dx$ y usa $u = \\sec x$.",
        "steps": [
          "Si $n$ (exponente de $\\sec$) es par y $\\ge 2$, separa $\\sec^2 x\\,dx$, convierte el resto de secantes con $\\sec^2 x = 1 + \\tan^2 x$ y haz $u = \\tan x$.",
          "Si $m$ (exponente de $\\tan$) es impar y $n \\ge 1$, separa $\\sec x\\tan x\\,dx$, convierte $\\tan^2 x = \\sec^2 x - 1$ y haz $u = \\sec x$.",
          "Integra el polinomio resultante en $u$ y regresa a $x$."
        ],
        "miniExample": "$\\int \\tan^2 x\\sec^4 x\\,dx = \\int \\tan^2 x(1+\\tan^2 x)\\sec^2 x\\,dx = \\frac{\\tan^3 x}{3} + \\frac{\\tan^5 x}{5} + C$.",
        "moreExamples": [
          {
            "title": "Tangente impar con secante",
            "problem": "Calcula $\\int \\tan^3(x)\\sec(x)\\,dx$.",
            "steps": [
              "Separamos $\\sec x\\tan x\\,dx$: $\\int (\\sec^2 x - 1)\\sec x\\tan x\\,dx$.",
              "Con $u = \\sec x$, $du = \\sec x\\tan x\\,dx$: $\\frac{\\sec^3 x}{3} - \\sec x + C$."
            ],
            "result": "$\\frac{\\sec^3 x}{3} - \\sec x + C$"
          },
          {
            "title": "Tangente al cuadrado sola",
            "problem": "Calcula $\\int \\tan^2(x)\\,dx$.",
            "steps": [
              "Reemplazamos $\\tan^2 x = \\sec^2 x - 1$.",
              "Integramos directo: $\\tan x - x + C$."
            ],
            "result": "$\\tan x - x + C$"
          }
        ],
        "tags": ["integrales", "secante", "tangente"]
      },
      {
        "id": "sustitucion-trigonometrica",
        "badge": "Forma 3 · Sustitución Trigonométrica",
        "title": "Eliminar radicales $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$ y $\\sqrt{x^2 - a^2}$ y volver con el triángulo",
        "when": "Cuando aparece un radical cuadrático donde la sustitución $u$ ordinaria falla porque no está $x\\,dx$ disponible.",
        "idea": "Elige $x = a\\operatorname{sen}\\theta$, $a\\tan\\theta$ o $a\\sec\\theta$ según los signos bajo la raíz, integra la función trigonométrica resultante y traduce las razones de $\\theta$ a $x$ con el triángulo rectángulo.",
        "simple": "Cambias $x$ por seno, tangente o secante para borrar la raíz, integras en $\\theta$ y dibujas el triángulo rectángulo para devolver el resultado en $x$.",
        "steps": [
          "Identifica el patrón ($a^2 - x^2 \\to a\\operatorname{sen}\\theta$; $a^2 + x^2 \\to a\\tan\\theta$; $x^2 - a^2 \\to a\\sec\\theta$) y calcula $dx$ y la raíz.",
          "Sustituye todo en la integral (incluyendo $dx$ y límites si es definida) e integra respecto a $\\theta$.",
          "En integrales indefinidas, dibuja el triángulo rectángulo asociado para expresar el resultado final en $x$."
        ],
        "miniExample": "Para $\\int \\frac{dx}{x^2\\sqrt{9 - x^2}}$: $x = 3\\operatorname{sen}\\theta \\implies \\frac{1}{9}\\int \\csc^2\\theta\\,d\\theta = -\\frac{1}{9}\\cot\\theta + C = -\\frac{\\sqrt{9-x^2}}{9x} + C$.",
        "moreExamples": [
          {
            "title": "Área de un cuarto de círculo con $x = 2\\operatorname{sen}\\theta$",
            "problem": "Evalúa $\\int_0^2 \\sqrt{4 - x^2}\\,dx$.",
            "steps": [
              "Con $x = 2\\operatorname{sen}\\theta$, $dx = 2\\cos\\theta\\,d\\theta$, $\\sqrt{4 - x^2} = 2\\cos\\theta$; límites: $x = 0 \\to \\theta = 0$, $x = 2 \\to \\theta = \\frac{\\pi}{2}$.",
              "$\\int_0^{\\pi/2} 4\\cos^2\\theta\\,d\\theta = 2\\int_0^{\\pi/2}(1 + \\cos 2\\theta)\\,d\\theta = 2\\left[\\theta + \\frac{\\operatorname{sen} 2\\theta}{2}\\right]_0^{\\pi/2} = \\pi$."
            ],
            "result": "$\\pi$"
          },
          {
            "title": "Radical $\\sqrt{x^2 - 1}$ con $x = \\sec\\theta$",
            "problem": "Calcula $\\int \\frac{\\sqrt{x^2 - 1}}{x}\\,dx$ para $x > 1$.",
            "steps": [
              "Sea $x = \\sec\\theta$, $dx = \\sec\\theta\\tan\\theta\\,d\\theta$, $\\sqrt{x^2 - 1} = \\tan\\theta$: queda $\\int \\tan^2\\theta\\,d\\theta = \\tan\\theta - \\theta + C$.",
              "Del triángulo ($\\sec\\theta = x$, $\\tan\\theta = \\sqrt{x^2 - 1}$): $\\sqrt{x^2 - 1} - \\operatorname{arcsec}(x) + C$."
            ],
            "result": "$\\sqrt{x^2 - 1} - \\operatorname{arcsec}(x) + C$"
          }
        ],
        "tags": ["integrales", "sustitucion-trigonometrica", "radicales"]
      },
      {
        "id": "fracciones-parciales-lineales",
        "badge": "Forma 4 · Fracciones Parciales (Factores Lineales)",
        "title": "Descomponer $\\frac{P(x)}{Q(x)}$ en fracciones simples y usar el método de Heaviside",
        "when": "En integrales racionales propias cuyo denominador factoriza en términos lineales distintos o repetidos.",
        "idea": "Factoriza $Q(x)$, escribe una fracción por cada potencia del factor lineal, halla los coeficientes evaluando en las raíces (Heaviside) e integra cada fracción como $\\ln|x - r|$ o potencia negativa.",
        "simple": "Factoriza abajo, parte la fracción en suma de fracciones con cada factor lineal, halla $A, B, \\dots$ probando las raíces del denominador e integra con logaritmos.",
        "steps": [
          "Verifica que $\\deg P < \\deg Q$ y factoriza completamente $Q(x)$.",
          "Plantea la suma de fracciones parciales (incluyendo potencias $1, 2, \\dots, k$ si hay factores repetidos) y multiplica por $Q(x)$.",
          "Halla las constantes sustituyendo las raíces de $Q(x)$ e integra cada término."
        ],
        "miniExample": "$\\int \\frac{2}{x^2 - 1}\\,dx = \\int \\left(\\frac{1}{x - 1} - \\frac{1}{x + 1}\\right)\\,dx = \\ln\\left|\\frac{x - 1}{x + 1}\\right| + C$.",
        "moreExamples": [
          {
            "title": "Factor lineal repetido",
            "problem": "Calcula $\\int \\frac{3x + 5}{(x + 1)^2}\\,dx$.",
            "steps": [
              "Planteamos $\\frac{3x + 5}{(x+1)^2} = \\frac{A}{x+1} + \\frac{B}{(x+1)^2} \\implies 3x + 5 = A(x+1) + B$, de donde $A = 3$ y $B = 2$.",
              "Integramos: $3\\ln|x + 1| - \\frac{2}{x + 1} + C$."
            ],
            "result": "$3\\ln|x + 1| - \\frac{2}{x + 1} + C$"
          },
          {
            "title": "Tres factores lineales distintos",
            "problem": "Descompón e integra $\\int \\frac{x + 2}{x(x - 1)(x + 2)}\\,dx$.",
            "steps": [
              "Primero simplifica el factor común $(x + 2)$: $\\int \\frac{1}{x(x - 1)}\\,dx = \\int \\left(\\frac{1}{x - 1} - \\frac{1}{x}\\right)\\,dx$.",
              "Resultado: $\\ln\\left|\\frac{x - 1}{x}\\right| + C$."
            ],
            "result": "$\\ln\\left|\\frac{x - 1}{x}\\right| + C$"
          }
        ],
        "tags": ["integrales", "fracciones-parciales", "racionales"]
      },
      {
        "id": "fracciones-parciales-cuadraticos",
        "badge": "Forma 5 · División Polinomial, Cuadráticos Irreducibles y Completar el Cuadrado",
        "title": "Integrar fracciones impropias o con factores cuadráticos sin raíces reales",
        "when": "Cuando $\\deg P \\ge \\deg Q$ o el denominador contiene factores como $(x^2 + 1)$ o $(x^2 + 2x + 5)$ con discriminante negativo.",
        "idea": "Divide primero si es impropia; para cada cuadrático irreducible coloca $Bx + C$ arriba, completa el cuadrado abajo y separa la integral en un $\\ln$ y un $\\arctan$.",
        "simple": "Si el grado de arriba es mayor o igual al de abajo, divide polinomios primero; si abajo queda un cuadrático que no factoriza, completa el cuadrado y sepáralo en logaritmo más arcotangente.",
        "steps": [
          "Si $\\deg P \\ge \\deg Q$, efectúa división larga para obtener $\\text{Cociente}(x) + \\frac{\\text{Residuo}(x)}{Q(x)}$.",
          "Asigna $\\frac{Bx + C}{ax^2 + bx + c}$ a cada cuadrático irreducible y halla los coeficientes igualando potencias de $x$.",
          "Separa cada fracción cuadrática en una parte con derivada del denominador ($\\ln$) y una parte constante ($\\arctan$ tras completar el cuadrado)."
        ],
        "miniExample": "$\\int \\frac{dx}{x^2 + 2x + 5} = \\int \\frac{dx}{(x+1)^2 + 4} = \\frac{1}{2}\\arctan\\!\\left(\\frac{x+1}{2}\\right) + C$.",
        "moreExamples": [
          {
            "title": "Fracción impropia reducida por división previa",
            "problem": "Calcula $\\int \\frac{x^2}{x^2 + 1}\\,dx$.",
            "steps": [
              "Sumamos y restamos $1$ arriba: $\\frac{x^2 + 1 - 1}{x^2 + 1} = 1 - \\frac{1}{x^2 + 1}$.",
              "Integramos directamente: $x - \\arctan(x) + C$."
            ],
            "result": "$x - \\arctan(x) + C$"
          },
          {
            "title": "Separar $\\ln$ y $\\arctan$ sobre cuadrático irreducible",
            "problem": "Calcula $\\int \\frac{4x + 3}{x^2 + 4}\\,dx$.",
            "steps": [
              "Separamos en dos fracciones: $2\\int \\frac{2x}{x^2 + 4}\\,dx + 3\\int \\frac{dx}{x^2 + 2^2}$.",
              "Integramos cada una: $2\\ln(x^2 + 4) + \\frac{3}{2}\\arctan\\!\\left(\\frac{x}{2}\\right) + C$."
            ],
            "result": "$2\\ln(x^2 + 4) + \\frac{3}{2}\\arctan\\!\\left(\\frac{x}{2}\\right) + C$"
          }
        ],
        "tags": ["integrales", "cuadraticos", "completar-cuadrado"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: Integral trigonométrica de potencias — ∫ sen³(x) cos²(x) dx",
        "methodId": "potencias-trig-seno-coseno",
        "problem": "Calcula la integral indefinida $\\int \\operatorname{sen}^3(x)\\cos^2(x)\\,dx$.",
        "steps": [
          {
            "title": "Paso 1: Apartar un factor sen(x) del exponente impar",
            "math": "\\int \\operatorname{sen}^3(x)\\cos^2(x)\\,dx = \\int \\operatorname{sen}^2(x)\\cos^2(x)\\,\\operatorname{sen}(x)\\,dx",
            "reason": "Como el exponente de $\\operatorname{sen}(x)$ es impar ($3$), reservamos $\\operatorname{sen}(x)\\,dx$ para el diferencial."
          },
          {
            "title": "Paso 2: Expresar sen²(x) en función de cos(x) y sustituir u = cos(x)",
            "math": "\\int (1 - \\cos^2 x)\\cos^2 x\\,\\operatorname{sen} x\\,dx = -\\int (1 - u^2)u^2\\,du = \\int (u^4 - u^2)\\,du",
            "reason": "Con $u = \\cos x$ tenemos $du = -\\operatorname{sen} x\\,dx$, por lo que $\\operatorname{sen} x\\,dx = -du$."
          },
          {
            "title": "Paso 3: Integrar el polinomio en u y volver a x",
            "math": "\\frac{u^5}{5} - \\frac{u^3}{3} + C = \\frac{\\cos^5(x)}{5} - \\frac{\\cos^3(x)}{3} + C",
            "reason": "Al derivar comprobamos: $\\cos^4 x(-\\operatorname{sen} x) - \\cos^2 x(-\\operatorname{sen} x) = \\operatorname{sen} x\\cos^2 x(1 - \\cos^2 x) = \\operatorname{sen}^3 x\\cos^2 x$."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "sin(x)^3*cos(x)^2",
          "a": 0,
          "b": 3.1416
        },
        "simple": "Apartamos un $\\operatorname{sen} x$ para el diferencial, cambiamos $\\operatorname{sen}^2 x$ por $1 - \\cos^2 x$ y con $u = \\cos x$ queda un polinomio elemental $\\int (u^4 - u^2)\\,du$.",
        "alternativeMethods": [
          {
            "methodId": "potencias-trig-seno-coseno",
            "badge": "Método 2 · Verificación por derivación directa",
            "title": "Comprobar que la derivada del resultado recupera $\\operatorname{sen}^3 x \\cos^2 x$",
            "when": "Imprescindible para validar signos con $u = \\cos x$ (donde $du = -\\operatorname{sen} x\\,dx$).",
            "simple": "Derivar el resultado y sacar factor común $\\operatorname{sen} x\\cos^2 x$ confirma de inmediato que el signo es correcto.",
            "steps": [
              "Derivamos $\\frac{1}{5}\\cos^5 x - \\frac{1}{3}\\cos^3 x$: obtenemos $-\\cos^4 x\\operatorname{sen} x + \\cos^2 x\\operatorname{sen} x$.",
              "Factorizamos $\\operatorname{sen} x\\cos^2 x(1 - \\cos^2 x) = \\operatorname{sen} x\\cos^2 x\\operatorname{sen}^2 x = \\operatorname{sen}^3 x\\cos^2 x$."
            ],
            "result": "$\\frac{\\cos^5 x}{5} - \\frac{\\cos^3 x}{3} + C$"
          },
          {
            "methodId": "potencias-trig-seno-coseno",
            "badge": "Método 3 · Uso de ángulo doble $\\operatorname{sen}(2x) = 2\\operatorname{sen} x\\cos x$",
            "title": "Reescribir $\\operatorname{sen}^2 x \\cos^2 x = \\frac{1}{4}\\operatorname{sen}^2(2x)$",
            "when": "Útil para practicar identidades trigonométricas y obtener formas equivalentes.",
            "simple": "Podemos agrupar $(\\operatorname{sen} x\\cos x)^2 = \\frac{1}{4}\\operatorname{sen}^2(2x)$ y expandir en frecuencias múltiples.",
            "steps": [
              "$\\operatorname{sen}^3 x\\cos^2 x = \\frac{1}{4}\\operatorname{sen}^2(2x)\\operatorname{sen} x = \\frac{1}{8}(1 - \\cos 4x)\\operatorname{sen} x$.",
              "Integrando con producto a suma se llega a una expresión equivalente salvo constante: $-\\frac{\\cos x}{8} + \\frac{\\cos 3x}{48} - \\frac{\\cos 5x}{80} + C$."
            ],
            "result": "$\\frac{\\cos^5 x}{5} - \\frac{\\cos^3 x}{3} + C$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Sustitución trigonométrica — ∫ dx / (x² + 4)^(3/2)",
        "methodId": "sustitucion-trigonometrica",
        "problem": "Calcula mediante sustitución trigonométrica $\\int \\frac{dx}{(x^2 + 4)^{3/2}}$.",
        "steps": [
          {
            "title": "Paso 1: Elegir x = 2 tan θ para la estructura x² + a² (a = 2)",
            "math": "\\begin{aligned} x &= 2\\tan\\theta, \\quad dx = 2\\sec^2\\theta\\,d\\theta \\\\ \\sqrt{x^2 + 4} &= 2\\sec\\theta \\implies (x^2 + 4)^{3/2} = 8\\sec^3\\theta \\end{aligned}",
            "reason": "Usamos la identidad $4\\tan^2\\theta + 4 = 4\\sec^2\\theta$ con $\\theta \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$."
          },
          {
            "title": "Paso 2: Sustituir en la integral y simplificar en θ",
            "math": "\\begin{aligned} \\int \\frac{2\\sec^2\\theta\\,d\\theta}{8\\sec^3\\theta} &= \\frac{1}{4}\\int \\frac{1}{\\sec\\theta}\\,d\\theta \\\\ &= \\frac{1}{4}\\int \\cos\\theta\\,d\\theta = \\frac{1}{4}\\operatorname{sen}\\theta + C \\end{aligned}",
            "reason": "Al simplificar las secantes la integral se vuelve completamente inmediata."
          },
          {
            "title": "Paso 3: Volver a la variable x mediante el triángulo rectángulo",
            "math": "\\begin{aligned} \\tan\\theta &= \\frac{x}{2} \\implies \\text{opuesto} = x, \\; \\text{adyacente} = 2 \\\\ \\text{hipotenusa} &= \\sqrt{x^2 + 4} \\implies \\operatorname{sen}\\theta = \\frac{x}{\\sqrt{x^2 + 4}} \\end{aligned}",
            "reason": "Sustituyendo $\\operatorname{sen}\\theta$ obtenemos el resultado final: $\\frac{x}{4\\sqrt{x^2 + 4}} + C$."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "1/((x^2 + 4)^1.5)",
          "a": 0,
          "b": 2
        },
        "simple": "Como vemos $x^2 + 4$, sustituimos $x = 2\\tan\\theta$; la integral se reduce a $\\frac{1}{4}\\int \\cos\\theta\\,d\\theta = \\frac{1}{4}\\operatorname{sen}\\theta + C$, y del triángulo rectángulo leemos $\\operatorname{sen}\\theta = \\frac{x}{\\sqrt{x^2+4}}$.",
        "alternativeMethods": [
          {
            "methodId": "sustitucion-trigonometrica",
            "badge": "Método 2 · Sustitución hiperbólica $x = 2\\operatorname{senh}(t)$",
            "title": "Usar $1 + \\operatorname{senh}^2 t = \\cosh^2 t$",
            "when": "Alternativa muy limpia para expresiones con $x^2 + a^2$.",
            "simple": "Con $x = 2\\operatorname{senh} t$ la integral se vuelve $\\frac{1}{4}\\int \\operatorname{sech}^2 t\\,dt = \\frac{1}{4}\\tanh t + C$.",
            "steps": [
              "Con $x = 2\\operatorname{senh} t$, $dx = 2\\cosh t\\,dt$ y $(x^2+4)^{3/2} = 8\\cosh^3 t$.",
              "Queda $\\frac{1}{4}\\int \\operatorname{sech}^2 t\\,dt = \\frac{1}{4}\\tanh t + C = \\frac{1}{4}\\frac{\\operatorname{senh} t}{\\cosh t} + C = \\frac{x}{4\\sqrt{x^2 + 4}} + C$."
            ],
            "result": "$\\frac{x}{4\\sqrt{x^2 + 4}} + C$"
          },
          {
            "methodId": "sustitucion-trigonometrica",
            "badge": "Método 3 · Factorización algebraica $x^3$ y sustitución $u = 1 + 4x^{-2}$",
            "title": "Resolver sin trigonometría sacando $x^3$ del radical",
            "when": "Truco algebraico elegante para $x > 0$ cuando aparece $(x^2 + a^2)^{3/2}$ abajo.",
            "simple": "Sacamos $x^3$ del paréntesis dejando $x^{-3}$ afuera, que es justo el diferencial de $1 + 4x^{-2}$.",
            "steps": [
              "Reescribe $(x^2+4)^{3/2} = x^3(1 + 4x^{-2})^{3/2}$ y sea $u = 1 + 4x^{-2}$, $du = -8x^{-3}\\,dx$.",
              "$-\\frac{1}{8}\\int u^{-3/2}\\,du = \\frac{1}{4}u^{-1/2} + C = \\frac{x}{4\\sqrt{x^2 + 4}} + C$."
            ],
            "result": "$\\frac{x}{4\\sqrt{x^2 + 4}} + C$"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Fracciones parciales con factores lineales — Método de Heaviside",
        "methodId": "fracciones-parciales-lineales",
        "problem": "Calcula la integral racional $\\int \\frac{5x + 3}{(x - 1)(x + 3)}\\,dx$.",
        "steps": [
          {
            "title": "Paso 1: Plantear la descomposición en fracciones parciales",
            "math": "\\frac{5x + 3}{(x - 1)(x + 3)} = \\frac{A}{x - 1} + \\frac{B}{x + 3} \\implies 5x + 3 = A(x + 3) + B(x - 1)",
            "reason": "La fracción es propia ($\\deg 1 < \\deg 2$) y el denominador tiene dos factores lineales distintos."
          },
          {
            "title": "Paso 2: Determinar A y B sustituyendo las raíces x = 1 y x = -3",
            "math": "x = 1: \\; 8 = 4A \\implies A = 2 \\quad ; \\quad x = -3: \\; -12 = -4B \\implies B = 3",
            "reason": "Cada raíz anula el otro término, despejando $A$ y $B$ de inmediato sin sistema de ecuaciones."
          },
          {
            "title": "Paso 3: Integrar cada fracción simple",
            "math": "\\int \\left(\\frac{2}{x - 1} + \\frac{3}{x + 3}\\right)\\,dx = 2\\ln|x - 1| + 3\\ln|x + 3| + C",
            "reason": "Aplicamos $\\int \\frac{dx}{x - r} = \\ln|x - r| + C$ y comprobamos que $2(x+3) + 3(x-1) = 5x + 3$."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "(5*x + 3)/((x - 1)*(x + 3))",
          "a": 2,
          "b": 4
        },
        "simple": "Partimos la fracción en $\\frac{A}{x-1} + \\frac{B}{x+3}$; probando $x = 1$ sale $A = 2$ y probando $x = -3$ sale $B = 3$, integrando directo a $2\\ln|x-1| + 3\\ln|x+3| + C$.",
        "alternativeMethods": [
          {
            "methodId": "fracciones-parciales-lineales",
            "badge": "Método 2 · Igualación de coeficientes polinomiales",
            "title": "Resolver el sistema $A + B = 5$ y $3A - B = 3$",
            "when": "Método universal que funciona incluso con factores repetidos o cuadráticos.",
            "simple": "Agrupamos coeficientes de $x$ y constantes para armar un sistema $2\\times 2$ muy fácil.",
            "steps": [
              "Expandimos $A(x+3) + B(x-1) = (A+B)x + (3A - B) = 5x + 3$.",
              "Sumando las ecuaciones $A + B = 5$ y $3A - B = 3$ obtenemos $4A = 8 \\implies A = 2, B = 3$."
            ],
            "result": "$2\\ln|x - 1| + 3\\ln|x + 3| + C$"
          },
          {
            "methodId": "fracciones-parciales-cuadraticos",
            "badge": "Método 3 · Compactar el resultado con propiedades de logaritmos",
            "title": "Expresar la antiderivada como un único logaritmo $\\ln\\left|(x-1)^2(x+3)^3\\right| + C$",
            "when": "Muy conveniente para evaluar integrales definidas o resolver ecuaciones diferenciales.",
            "simple": "Los coeficientes $2$ y $3$ suben como exponentes y la suma de logaritmos se vuelve un producto.",
            "steps": [
              "Aplicamos $k\\ln|u| = \\ln|u|^k$: $\\ln|(x-1)^2| + \\ln|(x+3)^3| + C$.",
              "Combinamos en un solo logaritmo: $\\ln|(x-1)^2(x+3)^3| + C$."
            ],
            "result": "$\\ln|(x - 1)^2(x + 3)^3| + C$"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Fracciones parciales con factor cuadrático irreducible",
        "methodId": "fracciones-parciales-cuadraticos",
        "problem": "Calcula la integral $\\int \\frac{2x + 3}{x(x^2 + 1)}\\,dx$.",
        "steps": [
          {
            "title": "Paso 1: Plantear factor lineal más cuadrático irreducible",
            "math": "\\frac{2x + 3}{x(x^2 + 1)} = \\frac{A}{x} + \\frac{Bx + C}{x^2 + 1} \\implies 2x + 3 = A(x^2 + 1) + (Bx + C)x",
            "reason": "Como $x^2 + 1$ no tiene raíces reales, su numerador debe ser un polinomio lineal $Bx + C$."
          },
          {
            "title": "Paso 2: Igualar coeficientes para hallar A, B y C",
            "math": "(A + B)x^2 + Cx + A = 0x^2 + 2x + 3 \\implies A = 3, \\; C = 2, \\; B = -3",
            "reason": "De $A = 3$ y $A + B = 0$ obtenemos $B = -3$, y del término lineal $C = 2$."
          },
          {
            "title": "Paso 3: Separar la fracción cuadrática en logaritmo y arcotangente",
            "math": "\\int \\left(\\frac{3}{x} - \\frac{3x}{x^2 + 1} + \\frac{2}{x^2 + 1}\\right)\\,dx = 3\\ln|x| - \\frac{3}{2}\\ln(x^2 + 1) + 2\\arctan(x) + C",
            "reason": "Para $-\\frac{3x}{x^2+1}$ usamos $u = x^2 + 1, du = 2x\\,dx$, dando $-\\frac{3}{2}\\ln(x^2+1)$; y para $\\frac{2}{x^2+1}$ resulta $2\\arctan(x)$."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "(2*x + 3)/(x*(x^2 + 1))",
          "a": 1,
          "b": 3
        },
        "simple": "Escribimos $\\frac{A}{x} + \\frac{Bx+C}{x^2+1}$, hallamos $A=3, B=-3, C=2$, y separamos el segundo bloque en un logaritmo ($-\\frac{3}{2}\\ln(x^2+1)$) más un arcotangente ($2\\arctan x$).",
        "alternativeMethods": [
          {
            "methodId": "fracciones-parciales-cuadraticos",
            "badge": "Método 2 · Truco algebraico rápido sin plantear sistema",
            "title": "Sumar y restar $3x^2$ en el numerador $2x + 3$",
            "when": "Ideal cuando el denominador es $x(x^2 + 1)$.",
            "simple": "Escribiendo $3 = 3(x^2 + 1) - 3x^2$ se separan las fracciones de golpe.",
            "steps": [
              "$\\frac{2x + 3(x^2 + 1) - 3x^2}{x(x^2 + 1)} = \\frac{3}{x} + \\frac{2 - 3x}{x^2 + 1}$.",
              "Integramos término a término: $3\\ln|x| - \\frac{3}{2}\\ln(x^2 + 1) + 2\\arctan(x) + C$."
            ],
            "result": "$3\\ln|x| - \\frac{3}{2}\\ln(x^2 + 1) + 2\\arctan(x) + C$"
          },
          {
            "methodId": "sustitucion-trigonometrica",
            "badge": "Método 3 · Sustitución $x = \\tan\\theta$",
            "title": "Evaluar con $x = \\tan\\theta, dx = \\sec^2\\theta\\,d\\theta$ (para $x > 0$)",
            "when": "Muestra la conexión entre fracciones parciales y sustitución trigonométrica cuando hay $x^2 + 1$.",
            "simple": "Con $x = \\tan\\theta$, $x^2 + 1 = \\sec^2\\theta$ se cancela directo con $dx = \\sec^2\\theta\\,d\\theta$.",
            "steps": [
              "Sustituimos $x = \\tan\\theta$: $\\int \\frac{2\\tan\\theta + 3}{\\tan\\theta}\\,d\\theta = \\int (2 + 3\\cot\\theta)\\,d\\theta = 2\\theta + 3\\ln|\\operatorname{sen}\\theta| + C$.",
              "Como $\\theta = \\arctan x$ y $\\operatorname{sen}\\theta = \\frac{x}{\\sqrt{x^2+1}}$, resulta $2\\arctan x + 3\\ln|x| - \\frac{3}{2}\\ln(x^2+1) + C$."
            ],
            "result": "$3\\ln|x| - \\frac{3}{2}\\ln(x^2 + 1) + 2\\arctan(x) + C$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Aplicar fracciones parciales directamente a una fracción impropia como $\\frac{x^2 + 1}{x - 1}$ sin dividir polinomios primero.",
        "correct": "Si $\\deg P \\ge \\deg Q$, realizar primero la división polinomial: $\\frac{x^2 + 1}{x - 1} = x + 1 + \\frac{2}{x - 1}$.",
        "why": "La suma de fracciones propias $\\frac{A}{x-1}$ siempre tiende a $0$ cuando $x \\to \\infty$ y jamás puede igualar a un polinomio no constante.",
        "simple": "Revisa los grados antes de empezar: si el de arriba es mayor o igual al de abajo, primero haz la división.",
        "methodId": "fracciones-parciales-cuadraticos"
      },
      {
        "wrong": "Olvidar sustituir $dx$ al aplicar una sustitución trigonométrica (por ejemplo cambiar $\\sqrt{4-x^2}$ por $2\\cos\\theta$ y dejar $d\\theta$ sin el factor $2\\cos\\theta$).",
        "correct": "Sustituir siempre el diferencial completo: si $x = 2\\operatorname{sen}\\theta$, entonces $dx = 2\\cos\\theta\\,d\\theta$, produciendo $4\\cos^2\\theta\\,d\\theta$.",
        "why": "El diferencial $dx = x'(\\theta)\\,d\\theta$ es obligatorio en todo cambio de variable.",
        "simple": "En sustitución trigonométrica nunca olvides multiplicar por $dx$ ($a\\cos\\theta\\,d\\theta$, $a\\sec^2\\theta\\,d\\theta$ o $a\\sec\\theta\\tan\\theta\\,d\\theta$).",
        "methodId": "sustitucion-trigonometrica"
      },
      {
        "wrong": "Usar solo una constante $B$ en el numerador de un factor cuadrático irreducible: $\\frac{B}{x^2 + 1}$.",
        "correct": "Un factor cuadrático irreducible $ax^2 + bx + c$ exige un numerador lineal completo: $\\frac{Bx + C}{ax^2 + bx + c}$.",
        "why": "El numerador debe poder ser cualquier polinomio de grado estrictamente menor que el factor del denominador (grado $1$ para un denominador de grado $2$).",
        "simple": "Abajo cuadrático irreducible $\\implies$ arriba lineal $Bx + C$ (dos letras, no solo una).",
        "methodId": "fracciones-parciales-cuadraticos"
      }
    ],
    "exercises": [
      {
        "id": "int-4-ex1",
        "level": "basico",
        "statement": "Calcula el valor exacto de la integral trigonométrica $\\int_0^{\\pi} \\operatorname{sen}^2(x)\\,dx$ (en términos de $\\pi$).",
        "answer": "pi/2",
        "alternatives": ["0.5*pi", "pi/2", "1.5708"],
        "placeholder": "Ej: pi/2",
        "hints": [
          "Usa la identidad de ángulo doble $\\operatorname{sen}^2(x) = \\frac{1 - \\cos(2x)}{2}$.",
          "Integra término a término: $\\left[\\frac{x}{2} - \\frac{\\operatorname{sen}(2x)}{4}\\right]_0^{\\pi}$.",
          "Evalúa en $\\pi$ y en $0$ (recuerda que $\\operatorname{sen}(2\\pi) = 0$)."
        ],
        "solutionSteps": [
          "Reemplazamos $\\operatorname{sen}^2(x) = \\frac{1 - \\cos(2x)}{2}$.",
          "Integramos: $\\left[\\frac{x}{2} - \\frac{\\operatorname{sen}(2x)}{4}\\right]_0^{\\pi} = \\left(\\frac{\\pi}{2} - 0\\right) - (0 - 0) = \\frac{\\pi}{2}$."
        ],
        "reviewTip": "No olvides el factor $\\frac{1}{2}$ en la identidad $\\operatorname{sen}^2(x) = \\frac{1 - \\cos(2x)}{2}$.",
        "whyCorrect": "¡Correcto! La integral definida de $\\operatorname{sen}^2(x)$ en $[0, \\pi]$ vale exactamente $\\frac{\\pi}{2}$.",
        "methodId": "potencias-trig-seno-coseno",
        "hintsByMethod": {
          "potencias-trig-seno-coseno": [
            "Reescribe $\\operatorname{sen}^2(x) = \\frac{1 - \\cos(2x)}{2}$.",
            "Halla la antiderivada $\\frac{x}{2} - \\frac{\\operatorname{sen}(2x)}{4}$.",
            "Evalúa entre $0$ y $\\pi$ para obtener $\\frac{\\pi}{2}$."
          ],
          "potencias-secante-tangente": [
            "Por simetría en $[0, \\pi]$, $\\int_0^\\pi \\operatorname{sen}^2 x\\,dx = \\int_0^\\pi \\cos^2 x\\,dx$.",
            "Como su suma es $\\int_0^\\pi 1\\,dx = \\pi$, cada integral vale $\\frac{\\pi}{2}$."
          ]
        }
      },
      {
        "id": "int-4-ex2",
        "level": "basico",
        "statement": "Evalúa la integral racional con cuadrático irreducible: $\\int_0^1 \\frac{1}{x^2 + 1}\\,dx$ (en términos de $\\pi$).",
        "answer": "pi/4",
        "alternatives": ["0.25*pi", "pi/4", "0.7854"],
        "placeholder": "Ej: pi/4",
        "hints": [
          "La antiderivada de $\\frac{1}{x^2 + 1}$ es $\\arctan(x)$.",
          "Aplica la Regla de Barrow: $\\arctan(1) - \\arctan(0)$.",
          "Recuerda que $\\tan(\\pi/4) = 1$."
        ],
        "solutionSteps": [
          "La antiderivada inmediata es $\\arctan(x)$.",
          "Evaluando de $0$ a $1$: $\\arctan(1) - \\arctan(0) = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}$."
        ],
        "reviewTip": "Expresa siempre el ángulo de $\\arctan(1)$ en radianes ($\\frac{\\pi}{4}$, no $45$).",
        "whyCorrect": "¡Exacto! $\\int_0^1 \\frac{dx}{x^2+1} = \\frac{\\pi}{4}$.",
        "methodId": "fracciones-parciales-cuadraticos",
        "hintsByMethod": {
          "fracciones-parciales-cuadraticos": [
            "Identifica la forma estándar $\\int \\frac{dx}{x^2 + a^2}$ con $a = 1$.",
            "Evalúa $[\\arctan(x)]_0^1 = \\frac{\\pi}{4}$."
          ],
          "sustitucion-trigonometrica": [
            "Usa $x = \\tan\\theta, dx = \\sec^2\\theta\\,d\\theta$; los límites pasan a $\\theta = 0$ y $\\theta = \\frac{\\pi}{4}$.",
            "La integral se reduce a $\\int_0^{\\pi/4} 1\\,d\\theta = \\frac{\\pi}{4}$."
          ]
        }
      },
      {
        "id": "int-4-ex3",
        "level": "intermedio",
        "statement": "En la descomposición en fracciones parciales $\\frac{5x + 3}{(x - 1)(x + 3)} = \\frac{A}{x - 1} + \\frac{B}{x + 3}$, determina el valor numérico de la suma $A + B$.",
        "answer": "5",
        "alternatives": ["5", "5.0"],
        "placeholder": "Ej: 5",
        "hints": [
          "Multiplica ambos lados por $(x - 1)(x + 3)$: $5x + 3 = A(x + 3) + B(x - 1)$.",
          "Sustituye $x = 1$ para obtener $A = 2$, y $x = -3$ para obtener $B = 3$.",
          "Suma $A + B$ (o iguala directamente el coeficiente de $x$)."
        ],
        "solutionSteps": [
          "De $5x + 3 = (A + B)x + (3A - B)$, por Heaviside hallamos $A = 2$ y $B = 3$.",
          "Por tanto $A + B = 2 + 3 = 5$."
        ],
        "reviewTip": "Fíjate que igualar coeficientes de $x$ da $A + B = 5$ en un segundo.",
        "whyCorrect": "¡Muy bien! Con $A = 2$ y $B = 3$ la suma es exactamente $5$.",
        "methodId": "fracciones-parciales-lineales",
        "hintsByMethod": {
          "fracciones-parciales-lineales": [
            "Aplica Heaviside en $x = 1$: $A = \\frac{5(1)+3}{1+3} = 2$.",
            "Aplica Heaviside en $x = -3$: $B = \\frac{5(-3)+3}{-3-1} = 3$.",
            "Suma $A + B = 5$."
          ],
          "fracciones-parciales-cuadraticos": [
            "Compara los coeficientes de $x$ en $5x + 3 = (A + B)x + (3A - B)$.",
            "Directamente resulta $A + B = 5$."
          ]
        }
      },
      {
        "id": "int-4-ex4",
        "level": "intermedio",
        "statement": "Evalúa usando sustitución trigonométrica ($x = 2\\operatorname{sen}\\theta$): $\\int_0^2 \\sqrt{4 - x^2}\\,dx$ (en términos de $\\pi$).",
        "answer": "pi",
        "alternatives": ["1*pi", "pi", "3.1416"],
        "placeholder": "Ej: pi",
        "hints": [
          "Sustituye $x = 2\\operatorname{sen}\\theta$, $dx = 2\\cos\\theta\\,d\\theta$ y $\\sqrt{4 - x^2} = 2\\cos\\theta$.",
          "Cambia los límites: $x = 0 \\implies \\theta = 0$ y $x = 2 \\implies \\theta = \\frac{\\pi}{2}$.",
          "Evalúa $\\int_0^{\\pi/2} 4\\cos^2\\theta\\,d\\theta$ con $\\cos^2\\theta = \\frac{1 + \\cos(2\\theta)}{2}$."
        ],
        "solutionSteps": [
          "Con $x = 2\\operatorname{sen}\\theta$ la integral se convierte en $\\int_0^{\\pi/2} 4\\cos^2\\theta\\,d\\theta$.",
          "Usando ángulo doble: $2\\int_0^{\\pi/2}(1 + \\cos 2\\theta)\\,d\\theta = 2\\left[\\theta + \\frac{\\operatorname{sen} 2\\theta}{2}\\right]_0^{\\pi/2} = \\pi$."
        ],
        "reviewTip": "Comprueba geométricamente: la integral mide el área de un cuarto de círculo de radio $2$, que es $\\frac{1}{4}\\pi(2^2) = \\pi$.",
        "whyCorrect": "¡Perfecto! Tanto por sustitución trigonométrica como por geometría del círculo, el área es $\\pi$.",
        "methodId": "sustitucion-trigonometrica",
        "hintsByMethod": {
          "sustitucion-trigonometrica": [
            "Haz $x = 2\\operatorname{sen}\\theta$ y $dx = 2\\cos\\theta\\,d\\theta$ con $\\theta \\in [0, \\pi/2]$.",
            "Obtienes $\\int_0^{\\pi/2} 4\\cos^2\\theta\\,d\\theta$.",
            "Usa ángulo doble para obtener $\\pi$."
          ],
          "potencias-trig-seno-coseno": [
            "Una vez obtenida $4\\int_0^{\\pi/2} \\cos^2\\theta\\,d\\theta$, recuerda que el promedio de $\\cos^2\\theta$ en $[0, \\pi/2]$ es $\\frac{1}{2}$.",
            "Multiplica $4 \\cdot \\frac{1}{2} \\cdot \\frac{\\pi}{2} = \\pi$."
          ]
        }
      },
      {
        "id": "int-4-ex5",
        "level": "avanzado",
        "statement": "Evalúa por fracciones parciales la integral definida $\\int_2^3 \\frac{2}{x^2 - 1}\\,dx$ (escribe tu respuesta con logaritmo natural, ej. `ln(3/2)`).",
        "answer": "ln(3/2)",
        "alternatives": ["ln(1.5)", "ln(3) - ln(2)", "ln(3/2)", "0.4055"],
        "placeholder": "Ej: ln(3/2)",
        "hints": [
          "Factoriza $x^2 - 1 = (x - 1)(x + 1)$ y descompón $\\frac{2}{x^2 - 1} = \\frac{1}{x - 1} - \\frac{1}{x + 1}$.",
          "La antiderivada es $\\ln\\left|\\frac{x - 1}{x + 1}\\right|$.",
          "Evalúa entre $x = 2$ y $x = 3$: $\\ln(2/4) - \\ln(1/3) = \\ln(3/2)$."
        ],
        "solutionSteps": [
          "Separamos en fracciones parciales: $\\frac{2}{(x-1)(x+1)} = \\frac{1}{x-1} - \\frac{1}{x+1}$.",
          "Integramos en $[2, 3]$ (donde $\\frac{x-1}{x+1} > 0$): $\\left[\\ln\\left|\\frac{x-1}{x+1}\\right|\\right]_2^3 = \\ln\\!\\left(\\frac{2}{4}\\right) - \\ln\\!\\left(\\frac{1}{3}\\right) = \\ln\\!\\left(\\frac{1/2}{1/3}\\right) = \\ln\\!\\left(\\frac{3}{2}\\right)$."
        ],
        "reviewTip": "Al restar logaritmos, $\\ln(1/2) - \\ln(1/3) = \\ln(3/2) > 0$, consistente con un integrando positivo en $[2, 3]$.",
        "whyCorrect": "¡Excelente! Aplicaste fracciones parciales y simplificaste los logaritmos a $\\ln(3/2)$.",
        "methodId": "fracciones-parciales-lineales",
        "hintsByMethod": {
          "fracciones-parciales-lineales": [
            "Descompón $\\frac{2}{(x-1)(x+1)} = \\frac{1}{x-1} - \\frac{1}{x+1}$.",
            "Integra a $\\ln\\left|\\frac{x-1}{x+1}\\right|$.",
            "Evalúa en $3$ y $2$ para obtener $\\ln(1/2) - \\ln(1/3) = \\ln(3/2)$."
          ],
          "sustitucion-trigonometrica": [
            "También puedes usar $x = \\sec\\theta$ para $x > 1$, llegando a la misma antiderivada $\\ln\\left|\\frac{x-1}{x+1}\\right|$.",
            "Al evaluar entre $2$ y $3$ obtienes $\\ln(3/2)$."
          ]
        }
      },
      {
        "id": "int-4-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula $$\\int_{0}^{\\pi/2} \\operatorname{sen}^3(x)\\,dx$$",
        "answer": "2/3",
        "alternatives": [
          "2/3",
          "0.6667"
        ],
        "placeholder": "Ej: 2/3",
        "whyCorrect": "Separando $\\operatorname{sen}^3(x) = (1 - \\cos^2 x)\\operatorname{sen}(x)$ y haciendo $u = \\cos(x)$, resulta $\\int_{0}^{1} (1 - u^2)\\,du = 1 - \\frac{1}{3} = \\frac{2}{3}$.",
        "reviewTip": "Cuando el exponente de $\\operatorname{sen}(x)$ es impar, separa un factor $\\operatorname{sen}(x)$ para el diferencial y pasa el resto a cosenos con $\\operatorname{sen}^2(x) = 1 - \\cos^2(x)$.",
        "hints": [
          "Reescribe $\\operatorname{sen}^3(x) = \\operatorname{sen}^2(x)\\operatorname{sen}(x) = (1 - \\cos^2(x))\\operatorname{sen}(x)$.",
          "Aplica el cambio $u = \\cos(x)$, $du = -\\operatorname{sen}(x)\\,dx$, con límites $u(0) = 1$ y $u(\\pi/2) = 0$.",
          "Evalúa $\\int_{0}^{1} (1 - u^2)\\,du = \\left[u - \\frac{u^3}{3}\\right]_{0}^{1}$."
        ],
        "solutionSteps": [
          "Factorizamos un seno y aplicamos la identidad pitagórica: $\\int_{0}^{\\pi/2} (1 - \\cos^2 x)\\operatorname{sen}(x)\\,dx$.",
          "Con $u = \\cos(x)$, $du = -\\operatorname{sen}(x)\\,dx$ ($u: 1 \\to 0$): $\\int_{1}^{0} -(1 - u^2)\\,du = \\int_{0}^{1} (1 - u^2)\\,du$.",
          "Evaluamos por Barrow: $\\left[u - \\frac{u^3}{3}\\right]_{0}^{1} = 1 - \\frac{1}{3} = \\frac{2}{3}$."
        ],
        "methodId": "potencias-trig-seno-coseno",
        "hintsByMethod": {
          "potencias-trig-seno-coseno": [
            "Reescribe $\\operatorname{sen}^3(x) = (1 - \\cos^2(x))\\operatorname{sen}(x)$.",
            "Haz $u = \\cos(x)$, $du = -\\operatorname{sen}(x)\\,dx$ y actualiza los límites a $1$ y $0$.",
            "Integra $\\int_{0}^{1} (1 - u^2)\\,du = 1 - \\frac{1}{3} = \\frac{2}{3}$."
          ],
          "potencias-secante-tangente": [
            "En este integrando solo interviene una potencia impar de seno, por lo que basta la identidad pitagórica $\\operatorname{sen}^2(x) = 1 - \\cos^2(x)$.",
            "Antideriva directamente en $x$: $-\\cos(x) + \\frac{1}{3}\\cos^3(x)$.",
            "Evalúa entre $0$ y $\\frac{\\pi}{2}$: $0 - \\left(-1 + \\frac{1}{3}\\right) = \\frac{2}{3}$."
          ]
        }
      },
      {
        "id": "int-4-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Evalúa $$\\int_{0}^{\\pi/4} \\tan(x)\\sec^2(x)\\,dx$$",
        "answer": "1/2",
        "alternatives": [
          "1/2",
          "0.5"
        ],
        "placeholder": "Ej: 1/2",
        "whyCorrect": "Haciendo $u = \\tan(x)$ y $du = \\sec^2(x)\\,dx$, los límites pasan a $u = 0$ y $u = 1$, dando $\\int_{0}^{1} u\\,du = \\frac{1}{2}$.",
        "reviewTip": "Como el exponente de $\\sec(x)$ es par ($2$), reserva $\\sec^2(x)\\,dx$ como el diferencial de $u = \\tan(x)$.",
        "hints": [
          "Elige el cambio $u = \\tan(x)$, cuya derivada es $du = \\sec^2(x)\\,dx$.",
          "Cambia los límites de integración: $\\tan(0) = 0$ y $\\tan(\\pi/4) = 1$.",
          "Evalúa $\\int_{0}^{1} u\\,du = \\left[\\frac{u^2}{2}\\right]_{0}^{1}$."
        ],
        "solutionSteps": [
          "Definimos $u = \\tan(x)$, de modo que $du = \\sec^2(x)\\,dx$.",
          "Transformamos los límites: $u(0) = \\tan(0) = 0$ y $u(\\pi/4) = \\tan(\\pi/4) = 1$.",
          "Evaluamos la integral en $u$: $\\int_{0}^{1} u\\,du = \\left[\\frac{u^2}{2}\\right]_{0}^{1} = \\frac{1}{2}$."
        ],
        "methodId": "potencias-secante-tangente",
        "hintsByMethod": {
          "potencias-secante-tangente": [
            "Elige el cambio $u = \\tan(x)$, cuya derivada es $du = \\sec^2(x)\\,dx$.",
            "Cambia los límites: $\\tan(0) = 0$ y $\\tan(\\pi/4) = 1$.",
            "Evalúa $\\int_{0}^{1} u\\,du = \\frac{1}{2}$."
          ],
          "potencias-trig-seno-coseno": [
            "También puedes reescribir $\\tan(x)\\sec^2(x) = \\frac{\\operatorname{sen}(x)}{\\cos^3(x)}$.",
            "Haz $w = \\cos(x)$, $dw = -\\operatorname{sen}(x)\\,dx$ con límites $w(0) = 1$ y $w(\\pi/4) = \\frac{\\sqrt{2}}{2}$.",
            "Obtienes $\\left[\\frac{1}{2w^2}\\right]_{1}^{\\sqrt{2}/2} = 1 - \\frac{1}{2} = \\frac{1}{2}$."
          ]
        }
      },
      {
        "id": "int-4-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Evalúa por fracciones parciales $$\\int_{1}^{2} \\frac{3}{x(x + 3)}\\,dx$$",
        "answer": "ln(8/5)",
        "alternatives": [
          "ln(8/5)",
          "ln(1.6)",
          "ln(8) - ln(5)"
        ],
        "placeholder": "Ej: ln(8/5)",
        "whyCorrect": "Descomponiendo $\\frac{3}{x(x + 3)} = \\frac{1}{x} - \\frac{1}{x + 3}$, la integral vale $\\left[\\ln\\left(\\frac{x}{x + 3}\\right)\\right]_{1}^{2} = \\ln\\left(\\frac{2}{5}\\right) - \\ln\\left(\\frac{1}{4}\\right) = \\ln\\left(\\frac{8}{5}\\right)$.",
        "reviewTip": "Al restar dos logaritmos usa $\\ln(a) - \\ln(b) = \\ln\\left(\\frac{a}{b}\\right)$ para compactar el resultado.",
        "hints": [
          "Plantea la descomposición $\\frac{3}{x(x + 3)} = \\frac{A}{x} + \\frac{B}{x + 3}$ y halla $A = 1$, $B = -1$.",
          "Integra cada fracción simple: $\\ln|x| - \\ln|x + 3| = \\ln\\left|\\frac{x}{x + 3}\\right|$.",
          "Evalúa entre $x = 1$ y $x = 2$: $\\ln\\left(\\frac{2}{5}\\right) - \\ln\\left(\\frac{1}{4}\\right) = \\ln\\left(\\frac{8}{5}\\right)$."
        ],
        "solutionSteps": [
          "Descomponemos en fracciones parciales: $3 = A(x + 3) + Bx$; en $x = 0$ sale $A = 1$ y en $x = -3$ sale $B = -1$, luego $\\frac{3}{x(x + 3)} = \\frac{1}{x} - \\frac{1}{x + 3}$.",
          "Integramos en $[1, 2]$ (donde $x > 0$ y $x + 3 > 0$): $\\left[\\ln|x| - \\ln|x + 3|\\right]_{1}^{2} = \\left[\\ln\\left|\\frac{x}{x + 3}\\right|\\right]_{1}^{2}$.",
          "Aplicamos Barrow y leyes de logaritmos: $\\ln\\left(\\frac{2}{5}\\right) - \\ln\\left(\\frac{1}{4}\\right) = \\ln\\left(\\frac{2/5}{1/4}\\right) = \\ln\\left(\\frac{8}{5}\\right)$."
        ],
        "methodId": "fracciones-parciales-lineales",
        "hintsByMethod": {
          "fracciones-parciales-lineales": [
            "Plantea $\\frac{3}{x(x + 3)} = \\frac{A}{x} + \\frac{B}{x + 3}$ y usa el método de encubrimiento para hallar $A = 1$ y $B = -1$.",
            "Integra $\\int \\left(\\frac{1}{x} - \\frac{1}{x + 3}\\right)dx = \\ln\\left|\\frac{x}{x + 3}\\right| + C$ (en $[1, 2]$ el cociente es positivo).",
            "Evalúa en $2$ y resta en $1$ para llegar a $\\ln\\left(\\frac{8}{5}\\right)$."
          ],
          "fracciones-parciales-cuadraticos": [
            "Completa el cuadrado en el denominador: $x^2 + 3x = \\left(x + \\frac{3}{2}\\right)^2 - \\left(\\frac{3}{2}\\right)^2$.",
            "Como el discriminante es positivo, el cuadrático se factoriza en factores lineales reales $x(x + 3)$.",
            "Usando $\\frac{1}{x} - \\frac{1}{x + 3}$ entre $1$ y $2$ resulta $\\ln\\left(\\frac{8}{5}\\right)$."
          ]
        }
      },
      {
        "id": "int-4-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "sustitucion-trigonometrica",
        "statement": "Evalúa mediante sustitución trigonométrica el valor exacto de: $$\\int_{0}^{3} \\frac{dx}{(x^2 + 9)^{3/2}}$$",
        "placeholder": "Ej: sqrt(2)/18",
        "answer": "sqrt(2)/18",
        "alternatives": [
          "1/(9*sqrt(2))",
          "sqrt(2)/18",
          "0.0786"
        ],
        "hints": [
          "Ante la forma $x^2 + a^2$ con $a = 3$, usa la sustitución $x = 3\\tan(\\theta)$, $dx = 3\\sec^2(\\theta)\\,d\\theta$ con $\\theta \\in [0, \\frac{\\pi}{4}]$.",
          "Como $\\sec(\\theta) > 0$ en $[0, \\frac{\\pi}{4}]$, simplifica $(x^2 + 9)^{3/2} = (9\\sec^2\\theta)^{3/2} = 27\\sec^3(\\theta)$.",
          "Reduce el integrando a $\\frac{1}{9}\\cos(\\theta)\\,d\\theta$ e integra entre $\\theta = 0$ y $\\theta = \\frac{\\pi}{4}$."
        ],
        "hintsByMethod": {
          "sustitucion-trigonometrica": [
            "Haz $x = 3\\tan(\\theta)$ con $\\theta \\in [0, \\frac{\\pi}{4}]$: $x = 0 \\implies \\theta = 0$ y $x = 3 \\implies \\theta = \\frac{\\pi}{4}$.",
            "Sustituye: $\\int_{0}^{\\pi/4} \\frac{3\\sec^2\\theta}{27\\sec^3\\theta}\\,d\\theta = \\frac{1}{9}\\int_{0}^{\\pi/4} \\cos(\\theta)\\,d\\theta$.",
            "Evalúa $\\frac{1}{9}[\\operatorname{sen}(\\theta)]_{0}^{\\pi/4} = \\frac{1}{9}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2}}{18}$."
          ],
          "fracciones-parciales-cuadraticos": [
            "Observa que el denominador contiene una potencia fraccionaria $(x^2 + 9)^{3/2}$, por lo que no es una función racional y conviene la sustitución trigonométrica $x = 3\\tan\\theta$.",
            "Al volver al triángulo rectángulo ($\\operatorname{sen}\\theta = \\frac{x}{\\sqrt{x^2 + 9}}$), la antiderivada es $\\frac{x}{9\\sqrt{x^2 + 9}}$.",
            "Evalúa entre $0$ y $3$: $\\frac{3}{9\\sqrt{18}} - 0 = \\frac{1}{9\\sqrt{2}} = \\frac{\\sqrt{2}}{18}$."
          ]
        },
        "solutionSteps": [
          "Para $x^2 + 3^2$, elegimos $x = 3\\tan(\\theta)$ con $\\theta \\in \\left[0, \\frac{\\pi}{4}\\right]$, de modo que $dx = 3\\sec^2(\\theta)\\,d\\theta$ y $\\sec(\\theta) > 0$.",
          "Transformamos el denominador y los límites: $(x^2 + 9)^{3/2} = (9\\sec^2\\theta)^{3/2} = 27\\sec^3(\\theta)$, $x = 0 \\implies \\theta = 0$ y $x = 3 \\implies \\theta = \\frac{\\pi}{4}$.",
          "Simplificamos e integramos: $\\int_{0}^{\\pi/4} \\dfrac{3\\sec^2(\\theta)}{27\\sec^3(\\theta)}\\,d\\theta = \\dfrac{1}{9}\\int_{0}^{\\pi/4} \\cos(\\theta)\\,d\\theta = \\dfrac{1}{9}\\Big[\\operatorname{sen}(\\theta)\\Big]_{0}^{\\pi/4} = \\dfrac{1}{9}\\left(\\dfrac{\\sqrt{2}}{2} - 0\\right) = \\dfrac{\\sqrt{2}}{18}$. $\\therefore$ El valor exacto es $\\dfrac{\\sqrt{2}}{18}$. $\\blacksquare$"
        ],
        "whyCorrect": "Con $x = 3\\tan\\theta$ la integral se reduce a $\\frac{1}{9}\\int_0^{\\pi/4} \\cos\\theta\\,d\\theta = \\frac{\\sqrt{2}}{18}$.",
        "reviewTip": "Cuando cambies a $\\theta$ en una integral definida, actualizar los límites te ahorra reconstruir el triángulo rectángulo."
      },
      {
        "id": "int-4-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "fracciones-parciales-cuadraticos",
        "statement": "Evalúa el valor exacto (en términos de $\\ln$ y $\\pi$): $$\\int_{0}^{1} \\frac{2x + 4}{x^2 + 1}\\,dx$$",
        "placeholder": "Ej: ln(2) + pi",
        "answer": "ln(2) + pi",
        "alternatives": [
          "pi + ln(2)",
          "ln(2)+pi"
        ],
        "hints": [
          "El denominador $x^2 + 1$ es un cuadrático irreducible en $\\mathbb{R}$; separa el numerador en la derivada del denominador más una constante.",
          "Escribe $\\dfrac{2x + 4}{x^2 + 1} = \\dfrac{2x}{x^2 + 1} + \\dfrac{4}{x^2 + 1}$.",
          "Integra el primer término como $\\ln(x^2 + 1)$ (pues $x^2 + 1 > 0$) y el segundo como $4\\arctan(x)$, y evalúa entre $0$ y $1$."
        ],
        "hintsByMethod": {
          "fracciones-parciales-cuadraticos": [
            "Separa la fracción en $\\int_{0}^{1} \\frac{2x}{x^2 + 1}\\,dx + 4\\int_{0}^{1} \\frac{1}{x^2 + 1}\\,dx$.",
            "La primera integral da $[\\ln|x^2 + 1|]_0^1 = \\ln(2) - \\ln(1) = \\ln(2)$ (nota que $x^2 + 1 > 0$).",
            "La segunda da $4[\\arctan(x)]_0^1 = 4\\left(\\frac{\\pi}{4} - 0\\right) = \\pi$; sumando obtienes $\\ln(2) + \\pi$."
          ],
          "sustitucion-trigonometrica": [
            "Con $x = \\tan(\\theta)$, $dx = \\sec^2(\\theta)\\,d\\theta$ y $\\theta \\in [0, \\frac{\\pi}{4}]$, la integral pasa a $\\int_{0}^{\\pi/4} (2\\tan\\theta + 4)\\,d\\theta$.",
            "Integra término a término: $[2\\ln|\\sec\\theta| + 4\\theta]_{0}^{\\pi/4}$.",
            "Evalúa usando $\\sec(\\pi/4) = \\sqrt{2}$: $2\\ln(\\sqrt{2}) + \\pi = \\ln(2) + \\pi$."
          ]
        },
        "solutionSteps": [
          "$\\because x^2 + 1 \\ge 1 > 0$ en $[0, 1]$, el integrando es continuo y se separa en dos integrales elementales: $\\int_{0}^{1} \\dfrac{2x + 4}{x^2 + 1}\\,dx = \\int_{0}^{1} \\dfrac{2x}{x^2 + 1}\\,dx + 4\\int_{0}^{1} \\dfrac{1}{x^2 + 1}\\,dx$.",
          "Para la primera integral, con $u = x^2 + 1 > 0$ y $du = 2x\\,dx$: $\\Big[\\ln|x^2 + 1|\\Big]_{0}^{1} = \\ln(2) - \\ln(1) = \\ln(2)$.",
          "Para la segunda integral: $4\\Big[\\arctan(x)\\Big]_{0}^{1} = 4\\left(\\dfrac{\\pi}{4} - 0\\right) = \\pi$.",
          "Sumamos ambos aportes: $\\therefore \\int_{0}^{1} \\dfrac{2x + 4}{x^2 + 1}\\,dx = \\ln(2) + \\pi$. $\\blacksquare$"
        ],
        "whyCorrect": "Al separar en $\\frac{2x}{x^2 + 1}$ y $\\frac{4}{x^2 + 1}$, la integral definida produce $\\ln(2) + 4(\\frac{\\pi}{4}) = \\ln(2) + \\pi$.",
        "reviewTip": "Toda fracción de la forma $\\frac{Bx + C}{x^2 + a^2}$ se descompone siempre en un término logarítmico (con $2x$) y un término de $\\arctan$."
      }
    ],
    "quiz": [
      {
        "methodId": "potencias-trig-seno-coseno",
        "question": "Para evaluar $\\int \\operatorname{sen}^4(x)\\cos^2(x)\\,dx$ (ambos exponentes pares), ¿cuál estrategia es la adecuada?",
        "options": [
          "Sustituir $u = \\cos(x)$ directamente",
          "Usar las identidades de ángulo doble $\\operatorname{sen}^2 x = \\frac{1 - \\cos 2x}{2}$ y $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$",
          "Aplicar la sustitución $x = \\operatorname{sen}\\theta$",
          "Descomponer en fracciones parciales"
        ],
        "correctIndex": 1,
        "explanation": "Cuando todos los exponentes de $\\operatorname{sen}$ y $\\cos$ son pares no podemos aislar un factor impar para $du$, por lo que reducimos el grado con ángulo doble."
      },
      {
        "methodId": "sustitucion-trigonometrica",
        "question": "¿Qué sustitución trigonométrica elimina directamente el radical $\\sqrt{9 + x^2}$?",
        "options": [
          "$x = 3\\operatorname{sen}\\theta$",
          "$x = 3\\tan\\theta$",
          "$x = 3\\sec\\theta$",
          "$x = 9\\cos\\theta$"
        ],
        "correctIndex": 1,
        "explanation": "Con $x = 3\\tan\\theta$, $9 + x^2 = 9(1 + \\tan^2\\theta) = 9\\sec^2\\theta$, cuya raíz simplifica a $3\\sec\\theta$."
      },
      {
        "methodId": "fracciones-parciales-lineales",
        "question": "¿Cuál es la forma correcta de la descomposición en fracciones parciales de $\\frac{x + 4}{x(x - 2)^2}$?",
        "options": [
          "$\\frac{A}{x} + \\frac{B}{(x - 2)^2}$",
          "$\\frac{A}{x} + \\frac{B}{x - 2} + \\frac{C}{(x - 2)^2}$",
          "$\\frac{A}{x} + \\frac{Bx + C}{x - 2}$",
          "$\\frac{A}{x^2} + \\frac{B}{x - 2}$"
        ],
        "correctIndex": 1,
        "explanation": "Un factor lineal repetido $(x - 2)^2$ requiere todas sus potencias desde $1$ hasta $2$: $\\frac{B}{x-2} + \\frac{C}{(x-2)^2}$."
      },
      {
        "methodId": "fracciones-parciales-cuadraticos",
        "question": "Antes de aplicar fracciones parciales a $\\int \\frac{x^3 + 2x}{x^2 - 1}\\,dx$, ¿qué paso obligatorio debe realizarse primero?",
        "options": [
          "Completar el cuadrado en el numerador",
          "Realizar división polinomial porque $\\deg(\\text{num}) \\ge \\deg(\\text{den})$",
          "Aplicar sustitución $x = \\operatorname{sen}\\theta$",
          "Integrar numerador y denominador por separado"
        ],
        "correctIndex": 1,
        "explanation": "Las fracciones parciales solo aplican a fracciones propias ($\\deg P < \\deg Q$); primero se divide para obtener $x + \\frac{3x}{x^2 - 1}$."
      },
      {
        "methodId": "potencias-secante-tangente",
        "question": "En $\\int \\tan^4(x)\\sec^4(x)\\,dx$, ¿qué sustitución transforma la integral inmediatamente en un polinomio?",
        "options": [
          "$u = \\sec(x)$ apartando $\\sec x\\tan x\\,dx$",
          "$u = \\tan(x)$ apartando $\\sec^2(x)\\,dx$ y usando $\\sec^2 x = 1 + \\tan^2 x$",
          "$u = \\cos(x)$",
          "$u = x^4$"
        ],
        "correctIndex": 1,
        "explanation": "Al ser par el exponente de $\\sec(x)$, guardamos $\\sec^2 x\\,dx = du$ para $u = \\tan x$ y reemplazamos el otro $\\sec^2 x$ por $1 + u^2$."
      }
    ]
  });
})(window.MatInteractiva);
