/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra — Polinomios de Grado Superior, Teorema del Residuo/Factor y Números Complejos
   Archivo: js/data/topics/alg-5.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra', {
    "id": "alg-5",
    "title": "Polinomios de Grado Superior, Teorema del Residuo/Factor y Números Complejos",
    "summary": "División sintética (Ruffini), Teorema del Residuo y del Factor, raíces racionales, Teorema Fundamental del Álgebra y aritmética binómica y polar en ℂ.",
    "graphPreset": "x^3 - 6*x^2 + 11*x - 6",
    "interactiveGraph": {
      "mode": "general",
      "title": "Raíces Reales, Multiplicidad y Polinomios Sin Raíces Reales",
      "description": "Observa cómo las raíces simples cruzan el eje $x$, las raíces dobles rebotan tangencialmente y los polinomios con raíces puramente complejas no tocan el eje $x$.",
      "fnExpr": "x^3 - 6*x^2 + 11*x - 6",
      "initialX0": 2,
      "presets": [
        {
          "label": "3 raíces reales $(x-1)(x-2)(x-3)$",
          "expr": "x^3 - 6*x^2 + 11*x - 6",
          "x0": 2
        },
        {
          "label": "Raíz doble $(x-1)^2(x+2)$",
          "expr": "(x - 1)^2*(x + 2)",
          "x0": 1
        },
        {
          "label": "Raíces complejas $x^2 + 4$",
          "expr": "x^2 + 4",
          "x0": 0
        }
      ]
    },
    "theory": {
      "intro": [
        "Los **polinomios de grado superior** ($n \\ge 3$) no siempre se factorizan por inspección directa. Para encontrar sus raíces y reducir su grado usamos la **división sintética (regla de Ruffini)** junto con los teoremas del **Residuo**, del **Factor** y de las **Raíces Racionales**.",
        "Cuando un polinomio con coeficientes reales tiene factores irreducibles en $\\mathbb{R}$ (como $x^2 + 1 = 0$), el sistema numérico se extiende a los **números complejos** $\\mathbb{C} = \\{a + bi : a, b \\in \\mathbb{R},\\; i^2 = -1\\}$, donde el **Teorema Fundamental del Álgebra** asegura que todo polinomio de grado $n$ posee exactamente $n$ raíces contando multiplicidades."
      ],
      "prerequisites": [
        "División de polinomios, factorización de cuadráticas y fórmula general cuadrática.",
        "Propiedades de potencias, radicales y plano cartesiano.",
        "Razones trigonométricas básicas ($\\sin\\theta$, $\\cos\\theta$) para la forma polar de un número complejo."
      ],
      "detailedExplanation": [
        "El **Algoritmo de la División** afirma que para todo polinomio $P(x)$ y todo divisor lineal $(x - c)$ existen un cociente único $Q(x)$ y una constante $R$ tales que $P(x) = (x - c)Q(x) + R$. Evaluando en $x = c$ resulta inmediatamente $P(c) = R$ (**Teorema del Residuo**), y en consecuencia $(x - c)$ es factor de $P(x)$ si y solo si $P(c) = 0$ (**Teorema del Factor**).",
        "Si $P(x) = a_n x^n + \\dots + a_1 x + a_0$ tiene coeficientes enteros, el **Teorema de las Raíces Racionales** limita todas las posibles raíces fraccionarias irreducibles $p/q$ a que $p$ divida al término independiente $a_0$ y $q$ divida al coeficiente principal $a_n$. Al encontrar una raíz $c$, la regla de Ruffini reduce el grado en $1$ hasta llegar a una ecuación cuadrática.",
        "Un **número complejo** $z = a + bi$ se representa en el plano de Argand como el punto $(a, b)$ con **conjugado** $\\bar{z} = a - bi$, **módulo** $r = |z| = \\sqrt{a^2 + b^2}$ y **argumento** $\\theta$. En **forma polar** $z = r(\\cos\\theta + i\\sin\\theta)$, multiplicar complejos multiplica módulos y suma ángulos, conduciendo a la **Fórmula de De Moivre**: $z^n = r^n(\\cos(n\\theta) + i\\sin(n\\theta))$."
      ],
      "simpleIntro": "Para desarmar polinomios de grado $3, 4$ o mayor, primero buscas candidatos a raíz dividiendo los extremos, los pruebas con Ruffini para bajar el grado paso a paso, y si al final te queda una raíz cuadrada de un negativo, entran los números complejos con $i = \\sqrt{-1}$ para completar todas las soluciones.",
      "simplePrereqs": "Necesitas manejar la fórmula cuadrática, multiplicar paréntesis y conocer los ángulos notables de seno y coseno.",
      "detailedSimple": [
        "El Teorema del Residuo es un súper atajo: para saber qué sobra al dividir $P(x)$ entre $(x - c)$, ni siquiera dividas; solo evalúa $P(c)$. Si da $0$, encontraste un factor exacto.",
        "El Teorema de Raíces Racionales te da una lista corta de sospechosos $p/q$ para no adivinar al azar; con cada raíz que encuentras, Ruffini achica el polinomio un grado.",
        "Un número complejo $a + bi$ es simplemente un punto $(a, b)$ en un plano: en forma binómica es fácil sumar y multiplicar, y en forma polar es facilísimo elevar a potencias grandes con De Moivre."
      ],
      "concepts": [
        {
          "title": "División Sintética (Regla de Ruffini)",
          "body": "Algoritmo compacto para dividir cualquier polinomio $P(x)$ entre un binomio mónico $(x - c)$ usando únicamente los coeficientes ordenados (poniendo $0$ en potencias faltantes).",
          "simple": "Es una tabla rápida de multiplicar y sumar que te da el cociente y el residuo de dividir entre $(x - c)$ en segundos."
        },
        {
          "title": "Unidad Imaginaria $i$ y Ciclicidad de Potencias",
          "body": "Se define $i^2 = -1$. Sus potencias se repiten en ciclos de $4$: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$. En general, $i^n = i^{n \\bmod 4}$.",
          "simple": "Las potencias de $i$ dan vueltas cada $4$ pasos como las manecillas de un reloj; solo divide el exponente entre $4$ y quédate con el residuo."
        },
        {
          "title": "Conjugado y Módulo Complejo",
          "body": "Para $z = a + bi$, su conjugado es $\\bar{z} = a - bi$ y cumple $z \\cdot \\bar{z} = a^2 + b^2 = |z|^2 \\in \\mathbb{R}_{\\ge 0}$.",
          "simple": "Multiplicar un complejo por su conjugado siempre destruye la $i$ y devuelve un número real positivo; es el truco clave para dividir complejos."
        },
        {
          "title": "Pares de Raíces Conjugadas",
          "body": "Si un polinomio con coeficientes reales tiene la raíz compleja $a + bi$ ($b \\neq 0$), entonces $a - bi$ también es raíz suya.",
          "simple": "En polinomios con números reales, las raíces complejas siempre llegan en parejas gemelas $a + bi$ y $a - bi$."
        }
      ],
      "formulas": [
        {
          "label": "Teorema del Residuo y del Factor",
          "expr": "P(x) = (x - c)Q(x) + P(c) \\quad ; \\quad (x - c) \\mid P(x) \\iff P(c) = 0",
          "note": "Cuidado con el signo: el divisor $(x + k) = (x - (-k))$ se evalúa en $c = -k$.",
          "simple": "Al dividir por $(x - c)$ el residuo siempre es $P(c)$; si da cero, la división es exacta."
        },
        {
          "label": "Aritmética y División en Forma Binómica",
          "expr": "\\frac{a + bi}{c + di} = \\frac{(a + bi)(c - di)}{c^2 + d^2} = \\frac{(ac + bd) + (bc - ad)i}{c^2 + d^2}",
          "note": "Válida para cualquier denominador complejo no nulo ($c^2 + d^2 > 0$).",
          "simple": "Para dividir dos complejos, multiplica arriba y abajo por el conjugado del de abajo."
        },
        {
          "label": "Forma Polar y Fórmula de De Moivre",
          "expr": "z = r(\\cos\\theta + i\\sin\\theta) \\implies z^n = r^n\\big(\\cos(n\\theta) + i\\sin(n\\theta)\\big)",
          "note": "Aquí $r = \\sqrt{a^2 + b^2}$ y $\\theta$ se ajusta al cuadrante de $(a, b)$.",
          "simple": "Para elevar un complejo a la potencia $n$, elevas su radio a la $n$ y multiplicas su ángulo por $n$."
        },
        {
          "label": "Relaciones de Vieta para Polinomio Cúbico",
          "expr": "a x^3 + b x^2 + c x + d = 0 \\implies r_1 + r_2 + r_3 = -\\frac{b}{a} \\; ; \\; r_1 r_2 r_3 = -\\frac{d}{a}",
          "note": "Permite hallar sumas y productos de raíces sin calcular cada raíz por separado.",
          "simple": "Los coeficientes del polinomio guardan escondidas la suma y la multiplicación de todas sus raíces."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Fundamental de Divisibilidad",
          "title": "Teorema del Residuo y Teorema del Factor",
          "hypothesis": "Sea $P(x)$ un polinomio de grado $n \\ge 1$ y $c \\in \\mathbb{C}$ cualquier constante.",
          "statement": "El residuo de dividir $P(x)$ entre $(x - c)$ es $P(c)$; además, $(x - c)$ divide a $P(x)$ si y solo si $P(c) = 0$.",
          "proofSteps": [
            "Por el algoritmo de división polinomial, existen únicos $Q(x)$ y $R(x)$ tales que $P(x) = (x - c)Q(x) + R(x)$ con $\\deg(R) < \\deg(x - c) = 1$.",
            "Como $\\deg(R) < 1$, el residuo $R(x) = R$ es necesariamente una constante.",
            "Evaluando ambos lados en $x = c$: $P(c) = (c - c)Q(c) + R = 0 + R = R$.",
            "En particular, $R = 0 \\iff P(c) = 0 \\iff P(x) = (x - c)Q(x)$, es decir $(x - c)$ es factor de $P(x)$. $\\blacksquare$"
          ],
          "simple": "Cuando sustituyes $x = c$ en $P(x) = (x - c)Q(x) + R$, el pedazo $(c - c)Q(c)$ desaparece y te queda solito el residuo $R$."
        },
        {
          "badge": "Teorema de Simetría en ℂ",
          "title": "Teorema de las Raíces Complejas Conjugadas",
          "hypothesis": "Sea $P(x) = a_n x^n + \\dots + a_1 x + a_0$ un polinomio con todos sus coeficientes reales ($a_k \\in \\mathbb{R}$) y sea $z \\in \\mathbb{C}$ una raíz de $P(x)$.",
          "statement": "El conjugado $\\bar{z}$ también es raíz de $P(x)$, es decir $P(\\bar{z}) = 0$.",
          "proofSteps": [
            "Partimos de $P(z) = a_n z^n + \\dots + a_1 z + a_0 = 0$ y aplicamos conjugación compleja a ambos lados.",
            "Usamos las propiedades $\\overline{u + v} = \\bar{u} + \\bar{v}$ y $\\overline{u \\cdot v} = \\bar{u} \\cdot \\bar{v}$: $\\overline{a_n}(\\bar{z})^n + \\dots + \\overline{a_1}\\bar{z} + \\overline{a_0} = \\overline{0} = 0$.",
            "Como cada coeficiente $a_k$ es real, cumple $\\overline{a_k} = a_k$.",
            "Por tanto $a_n (\\bar{z})^n + \\dots + a_1 \\bar{z} + a_0 = P(\\bar{z}) = 0$. $\\blacksquare$"
          ],
          "simple": "La conjugación reparte bien en sumas y productos y deja quietos a los números reales, así que si $z$ da cero, $\\bar{z}$ obligatoriamente también da cero."
        }
      ]
    },
    "methods": [
      {
        "id": "division-sintetica-ruffini",
        "badge": "Forma 1 · División Sintética (Ruffini)",
        "title": "Algoritmo de Ruffini para dividir por $(x - c)$",
        "when": "Siempre que dividas un polinomio entre un divisor lineal $(x - c)$ o evalúes $P(c)$ reduciendo el grado simultáneamente.",
        "idea": "Coloca los coeficientes completos en fila (incluyendo ceros faltantes), baja el primero, y alterna multiplicar por $c$ y sumar hacia abajo.",
        "simple": "Bajas el primer número, multiplicas en diagonal por $c$, sumas en vertical y repites hasta llegar al último cuadrito, que es el residuo.",
        "steps": [
          "Ordena $P(x)$ de mayor a menor potencia colocando $0$ en cualquier grado ausente y anota $c$ (si divides por $x + k$, usa $c = -k$).",
          "Baja el coeficiente líder; multiplícalo por $c$, escribe el producto debajo del siguiente coeficiente y suma la columna.",
          "Repite hasta terminar: el último número es el residuo $R$ y los anteriores son los coeficientes de $Q(x)$ de grado $n - 1$."
        ],
        "miniExample": "$(x^3 - 2x^2 - 5x + 6) \\div (x - 3)$: coeficientes $[1, -2, -5, 6]$ con $c = 3$ producen $[1, 1, -2 \\mid 0] \\implies Q(x) = x^2 + x - 2$.",
        "moreExamples": [
          {
            "title": "Ruffini con término faltante ($0x^2$)",
            "problem": "Divide $x^3 - 7x + 6$ entre $x - 2$.",
            "steps": [
              "Completa el término cuadrático faltante: coeficientes $[1, 0, -7, 6]$ con $c = 2$.",
              "Ejecuta Ruffini: baja $1$; $1\\cdot 2 = 2 \\to 0+2 = 2$; $2\\cdot 2 = 4 \\to -7+4 = -3$; $(-3)\\cdot 2 = -6 \\to 6-6 = 0$.",
              "Lee cociente $Q(x) = x^2 + 2x - 3$ y residuo $R = 0$."
            ],
            "result": "$Q(x) = x^2 + 2x - 3$, $R = 0$"
          },
          {
            "title": "División con divisor $(x + 2)$",
            "problem": "Divide $2x^3 + 3x^2 - 2x + 5$ entre $x + 2$.",
            "steps": [
              "Identifica $c = -2$ y coeficientes $[2, 3, -2, 5]$.",
              "Ruffini: baja $2$; $2(-2)=-4 \\to -1$; $(-1)(-2)=2 \\to 0$; $0(-2)=0 \\to 5$.",
              "Resultado: $Q(x) = 2x^2 - x$ y residuo $R = 5$."
            ],
            "result": "$2x^2 - x + \\frac{5}{x + 2}$"
          }
        ],
        "tags": ["algebra", "polinomios", "ruffini"]
      },
      {
        "id": "teorema-residuo-factor",
        "badge": "Forma 2 · Teorema del Residuo y del Factor",
        "title": "Evaluación directa $R = P(c)$ y determinación de parámetros",
        "when": "Cuando solo te piden el residuo de una división por $(x - c)$ o hallar una constante $k$ para que la división sea exacta.",
        "idea": "Sustituye $x = c$ directamente en $P(x)$ sin efectuar la división completa; iguala a $0$ si te indican que $(x - c)$ es factor.",
        "simple": "En vez de hacer toda la división, mete el número $c$ dentro del polinomio y listo: ese resultado ya es el residuo.",
        "steps": [
          "Iguala el divisor a cero ($ax - b = 0 \\implies c = \\frac{b}{a}$) para hallar el valor de prueba.",
          "Evalúa $P(c)$ respetando signos y potencias.",
          "Si el problema exige divisibilidad exacta, resuelve la ecuación $P(c) = 0$."
        ],
        "miniExample": "Residuo de $(x^4 - 3x^2 + 5) \\div (x + 1)$: $P(-1) = (-1)^4 - 3(-1)^2 + 5 = 1 - 3 + 5 = 3$.",
        "moreExamples": [
          {
            "title": "Hallar parámetro $k$ para divisibilidad exacta",
            "problem": "Halla $k$ para que $x - 3$ sea factor de $P(x) = x^3 - 2x^2 + kx - 6$.",
            "steps": [
              "Por Teorema del Factor, exigimos $P(3) = 0$.",
              "Evalúa: $3^3 - 2(3^2) + 3k - 6 = 27 - 18 + 3k - 6 = 3 + 3k$.",
              "Resuelve $3 + 3k = 0 \\implies k = -1$."
            ],
            "result": "$k = -1$"
          },
          {
            "title": "Divisor lineal no mónico $(2x - 1)$",
            "problem": "Halla el residuo de dividir $P(x) = 4x^3 + 2x - 1$ entre $2x - 1$.",
            "steps": [
              "Iguala $2x - 1 = 0 \\implies c = \\frac{1}{2}$.",
              "Evalúa $P\\left(\\frac{1}{2}\\right) = 4\\left(\\frac{1}{8}\\right) + 2\\left(\\frac{1}{2}\\right) - 1$.",
              "Simplifica: $\\frac{1}{2} + 1 - 1 = \\frac{1}{2}$."
            ],
            "result": "$R = \\frac{1}{2}$"
          }
        ],
        "tags": ["algebra", "polinomios", "residuo", "factor"]
      },
      {
        "id": "raices-racionales",
        "badge": "Forma 3 · Raíces Racionales ($p/q$)",
        "title": "Lista de candidatos $p/q$ y reducción en cadena",
        "when": "Para factorizar o resolver ecuaciones polinomiales de grado $\\ge 3$ con coeficientes enteros.",
        "idea": "Construye todos los cocientes $\\pm \\frac{\\text{divisor de } a_0}{\\text{divisor de } a_n}$, prueba hasta hallar una raíz, reduce con Ruffini y repite hasta llegar a grado $2$.",
        "simple": "En lugar de probar números al azar, solo buscas entre los divisores del último número divididos por los del primero.",
        "steps": [
          "Lista los divisores de $a_0$ ($p$) y los de $a_n$ ($q$) para formar candidatos $\\pm p/q$.",
          "Prueba candidatos simples ($1, -1, 2, -2, \\dots$) hasta obtener $P(c) = 0$.",
          "Aplica Ruffini para bajar el grado en $1$ y resuelve la cuadrática resultante."
        ],
        "miniExample": "Para $x^3 - 2x^2 - x + 2$: candidatos $\\pm 1, \\pm 2$. $P(1) = 0 \\implies (x-1)(x^2-x-2) = (x-1)(x-2)(x+1)$.",
        "moreExamples": [
          {
            "title": "Polinomio con coeficiente principal distinto de 1",
            "problem": "Encuentra las raíces de $2x^3 - 3x^2 - 8x - 3 = 0$.",
            "steps": [
              "Candidatos $\\pm p/q$ con $p \\mid 3$ y $q \\mid 2$: $\\pm 1, \\pm 3, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$.",
              "Probamos $c = -1$: $P(-1) = -2 - 3 + 8 - 3 = 0$. Ruffini da $2x^2 - 5x - 3$.",
              "Factorizamos $2x^2 - 5x - 3 = (2x + 1)(x - 3) \\implies$ raíces $-1, -\\frac{1}{2}, 3$."
            ],
            "result": "$x \\in \\{-1, -\\frac{1}{2}, 3\\}$"
          },
          {
            "title": "Polinomio con una raíz real y dos complejas",
            "problem": "Factoriza en $\\mathbb{R}$ y halla todas las raíces en $\\mathbb{C}$ de $x^3 - 3x^2 + 4x - 12 = 0$.",
            "steps": [
              "Candidatos divisores de $12$: probando $c = 3$ obtenemos $27 - 27 + 12 - 12 = 0$.",
              "Ruffini con $c = 3$ da cociente $x^2 + 4$.",
              "Las raíces de $x^2 + 4 = 0$ son $\\pm 2i$; conjunto total $\\{3, 2i, -2i\\}$."
            ],
            "result": "$x = 3, \\; x = 2i, \\; x = -2i$"
          }
        ],
        "tags": ["algebra", "polinomios", "raices-racionales"]
      },
      {
        "id": "aritmetica-complejos",
        "badge": "Forma 4 · Aritmética Compleja (Binómica)",
        "title": "Operaciones con $a + bi$, potencias de $i$ y división por conjugado",
        "when": "Para sumar, restar, multiplicar, dividir o simplificar potencias enteras de $i$ en forma cartesiana $a + bi$.",
        "idea": "Opera como binomios algebraicos sustituyendo siempre $i^2 = -1$, y elimina la $i$ del denominador multiplicando por el conjugado.",
        "simple": "Trata a $i$ como si fuera una letra $x$, pero cada vez que aparezca $i^2$ cámbiala al instante por $-1$.",
        "steps": [
          "Suma/resta: agrupa parte real con parte real y parte imaginaria con parte imaginaria.",
          "Multiplicación: distribuye y reemplaza $i^2$ por $-1$.",
          "División: multiplica numerador y denominador por el conjugado del denominador ($c - di$) para dejar $c^2 + d^2$ abajo."
        ],
        "miniExample": "$(2 + 3i)(1 - 4i) = 2 - 8i + 3i - 12i^2 = 2 - 5i + 12 = 14 - 5i$.",
        "moreExamples": [
          {
            "title": "Simplificación de potencia alta de $i$",
            "problem": "Calcula $i^{75} + i^{42}$.",
            "steps": [
              "Divide cada exponente entre $4$ y toma el residuo: $75 = 4(18) + 3$ y $42 = 4(10) + 2$.",
              "Sustituye: $i^{75} = i^3 = -i$ y $i^{42} = i^2 = -1$.",
              "Suma en forma binómica: $-1 - i$."
            ],
            "result": "$-1 - i$"
          },
          {
            "title": "División de números complejos",
            "problem": "Expresa $\\frac{4 + 2i}{1 + i}$ en forma $a + bi$.",
            "steps": [
              "Multiplica arriba y abajo por el conjugado $(1 - i)$: $\\frac{(4 + 2i)(1 - i)}{1^2 + 1^2}$.",
              "Desarrolla el numerador: $4 - 4i + 2i - 2i^2 = 6 - 2i$.",
              "Divide entre $2$: $\\frac{6 - 2i}{2} = 3 - i$."
            ],
            "result": "$3 - i$"
          }
        ],
        "tags": ["algebra", "complejos", "binomica"]
      },
      {
        "id": "forma-polar-moivre",
        "badge": "Forma 5 · Forma Polar y De Moivre",
        "title": "Módulo, argumento, potencias $z^n$ y raíces $n$-ésimas",
        "when": "Para calcular potencias grandes como $(1 + i)^8$ o encontrar todas las raíces $n$-ésimas de un número complejo.",
        "idea": "Convierte $z = a + bi$ a $r(\\cos\\theta + i\\sin\\theta)$ cuidando el cuadrante, eleva $r$ a la $n$ y multiplica $\\theta$ por $n$.",
        "simple": "En lugar de multiplicar un paréntesis diez veces seguidas, pásalo a radio y ángulo: elevas el radio y multiplicas el ángulo.",
        "steps": [
          "Calcula el módulo $r = \\sqrt{a^2 + b^2}$ y el argumento $\\theta$ ubicando el cuadrante exacto de $(a, b)$.",
          "Aplica De Moivre: $z^n = r^n(\\cos(n\\theta) + i\\sin(n\\theta))$.",
          "Evalúa el coseno y el seno de $n\\theta$ para regresar a forma binómica $a + bi$."
        ],
        "miniExample": "$(\\sqrt{3} + i)^3$: $r = 2, \\theta = \\frac{\\pi}{6} \\implies 2^3\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right) = 8i$.",
        "moreExamples": [
          {
            "title": "Conversión a forma polar en el segundo cuadrante",
            "problem": "Escribe $z = -1 + \\sqrt{3}\\,i$ en forma polar.",
            "steps": [
              "Calcula el módulo: $r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = 2$.",
              "Ángulo de referencia: $\\tan\\alpha = \\frac{\\sqrt{3}}{1} = \\sqrt{3} \\implies \\alpha = \\frac{\\pi}{3}$.",
              "Como $a < 0$ y $b > 0$ (Cuadrante II), $\\theta = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$, así que $z = 2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)$."
            ],
            "result": "$2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)$"
          },
          {
            "title": "Raíces cúbicas de la unidad ($z^3 = 1$)",
            "problem": "Encuentra las $3$ raíces cúbicas complejas de $1$.",
            "steps": [
              "Escribe $1 = 1(\\cos 0 + i\\sin 0)$ y usa $\\theta_k = \\frac{0 + 2\\pi k}{3}$ para $k = 0, 1, 2$.",
              "$k = 0 \\implies 1$; $k = 1 \\implies \\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3} = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$.",
              "$k = 2 \\implies \\cos\\frac{4\\pi}{3} + i\\sin\\frac{4\\pi}{3} = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$."
            ],
            "result": "$1, \\; -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i, \\; -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$"
          }
        ],
        "tags": ["algebra", "complejos", "polar", "moivre"]
      },
      {
        "id": "teorema-fundamental-conjugadas",
        "badge": "Forma 6 · Construcción con Raíces Conjugadas y Vieta",
        "title": "Construir polinomios reales a partir de raíces dadas y usar Vieta",
        "when": "Cuando te dan las raíces (incluyendo complejas) para reconstruir $P(x)$, o te piden la suma/producto de las raíces.",
        "idea": "Empareja cada raíz compleja $a + bi$ con su conjugada $a - bi$ para formar el factor real $(x - a)^2 + b^2$, o lee suma y producto directo por Vieta.",
        "simple": "Si te dan $2 + 3i$ como raíz de un polinomio real, regálate gratis su pareja $2 - 3i$: al multiplicar $(x - 2 - 3i)(x - 2 + 3i)$ desaparecen todas las $i$.",
        "steps": [
          "Si una raíz es $a + bi$ ($b \\neq 0$) y el polinomio es real, incluye automáticamente $a - bi$.",
          "Multiplica el par conjugado usando $(x - a)^2 + b^2 = x^2 - 2ax + (a^2 + b^2)$.",
          "Multiplica por los demás factores reales y ajusta el coeficiente líder si dan una condición como $P(0)$."
        ],
        "miniExample": "Polinomio real mínimo con raíces $2$ y $1 + i$: $(x - 2)\\big[(x - 1)^2 + 1\\big] = (x - 2)(x^2 - 2x + 2) = x^3 - 4x^2 + 6x - 4$.",
        "moreExamples": [
          {
            "title": "Suma y producto de raíces por Vieta",
            "problem": "Sin resolver $3x^3 - 12x^2 + 5x + 18 = 0$, halla la suma y el producto de sus tres raíces.",
            "steps": [
              "Identifica $a = 3, b = -12, c = 5, d = 18$.",
              "Suma: $r_1 + r_2 + r_3 = -\\frac{b}{a} = -\\frac{-12}{3} = 4$.",
              "Producto: $r_1 r_2 r_3 = -\\frac{d}{a} = -\\frac{18}{3} = -6$."
            ],
            "result": "Suma $= 4$, Producto $= -6$"
          },
          {
            "title": "Polinomio real de grado 2 con raíz $3 - 2i$",
            "problem": "Halla el polinomio mónico de grado mínimo con coeficientes reales que tiene raíz $3 - 2i$.",
            "steps": [
              "Por raíces conjugadas, $3 + 2i$ también debe ser raíz.",
              "Forma el producto: $\\big(x - (3 - 2i)\\big)\\big(x - (3 + 2i)\\big) = (x - 3)^2 - (2i)^2$.",
              "Simplifica: $(x - 3)^2 + 4 = x^2 - 6x + 13$."
            ],
            "result": "$x^2 - 6x + 13$"
          }
        ],
        "tags": ["algebra", "complejos", "vieta", "conjugadas"]
      }
    ],
    "examples": [
      {
        "title": "Factorización completa de un polinomio cúbico por raíces racionales y Ruffini",
        "problem": "Factoriza completamente $P(x) = x^3 - 6x^2 + 11x - 6$ y encuentra todas sus raíces.",
        "methodId": "raices-racionales",
        "finalAnswer": "$P(x) = (x - 1)(x - 2)(x - 3)$, raíces $x \\in \\{1, 2, 3\\}$",
        "steps": [
          {
            "title": "Listar los candidatos racionales $p/q$",
            "math": "a_0 = -6,\\; a_3 = 1 \\implies \\text{candidatos: } \\pm 1, \\pm 2, \\pm 3, \\pm 6",
            "reason": "Al ser mónico ($a_3 = 1$), toda raíz racional debe ser un divisor entero de $-6$."
          },
          {
            "title": "Probar $x = 1$ usando el Teorema del Factor",
            "math": "P(1) = 1^3 - 6(1)^2 + 11(1) - 6 = 1 - 6 + 11 - 6 = 0",
            "reason": "Como $P(1) = 0$, concluimos que $(x - 1)$ es factor exacto de $P(x)$."
          },
          {
            "title": "Reducir el grado aplicando división sintética (Ruffini) con $c = 1$",
            "math": "[1, -6, 11, -6] \\xrightarrow{c=1} [1, -5, 6 \\mid 0] \\implies Q(x) = x^2 - 5x + 6",
            "reason": "La división exacta nos deja $P(x) = (x - 1)(x^2 - 5x + 6)$."
          },
          {
            "title": "Factorizar el cociente cuadrático restante",
            "math": "x^2 - 5x + 6 = (x - 2)(x - 3) \\implies P(x) = (x - 1)(x - 2)(x - 3)",
            "reason": "Buscamos dos números que multipliquen $+6$ y sumen $-5$: son $-2$ y $-3$."
          }
        ],
        "simple": "Como los coeficientes suman $0$ ($1-6+11-6=0$), $x = 1$ es raíz inmediata. Ruffini baja el cúbico a $x^2 - 5x + 6$, que se factoriza al ojo en $(x - 2)(x - 3)$.",
        "alternativeMethods": [
          {
            "methodId": "division-sintetica-ruffini",
            "badge": "Método 2 · Ruffini encadenado",
            "title": "Aplicar Ruffini dos veces seguidas ($c = 2$ y luego $c = 3$)",
            "when": "Práctico si comienzas probando $c = 2$ primero.",
            "steps": [
              "Con $c = 2$ sobre $[1, -6, 11, -6]$: baja $1$, luego $-4$, luego $3$, residuo $0$, dando $x^2 - 4x + 3$.",
              "Con $c = 3$ sobre $[1, -4, 3]$: baja $1$, luego $-1$, residuo $0$, dando $(x - 1)$.",
              "Reúne todos los factores: $(x - 2)(x - 3)(x - 1)$."
            ],
            "result": "$(x - 1)(x - 2)(x - 3)$",
            "simple": "Cada vez que Ruffini deja residuo $0$, arrancas un factor lineal y reduces el polinomio un escalón más."
          },
          {
            "methodId": "teorema-fundamental-conjugadas",
            "badge": "Método 3 · Verificación con Relaciones de Vieta",
            "title": "Comprobar las raíces $1, 2, 3$ con suma y producto",
            "when": "Verificación instantánea en exámenes para descartar errores de signo.",
            "steps": [
              "Suma de raíces: $1 + 2 + 3 = 6$, que coincide con $-\\frac{b}{a} = -\\frac{-6}{1} = 6$.",
              "Suma de productos binarios: $1\\cdot 2 + 1\\cdot 3 + 2\\cdot 3 = 11$, igual a $\\frac{c}{a} = 11$.",
              "Producto triple: $1 \\cdot 2 \\cdot 3 = 6$, igual a $-\\frac{d}{a} = -(-6) = 6$."
            ],
            "result": "Raíces verificadas: $1, 2, 3$",
            "simple": "Multiplicas y sumas tus tres raíces: si reproducen $6, 11$ y $6$, tu factorización es $100\\%$ correcta."
          }
        ]
      },
      {
        "title": "Determinación de parámetro $k$ por Teorema del Factor",
        "problem": "Determina el valor de $k$ para que el binomio $(x - 2)$ sea factor exacto de $P(x) = 2x^3 + kx^2 - 5x + 6$, y obtén luego el cociente.",
        "methodId": "teorema-residuo-factor",
        "finalAnswer": "$k = -3$ y cociente $Q(x) = 2x^2 + x - 3$",
        "steps": [
          {
            "title": "Aplicar el Teorema del Factor en $c = 2$",
            "math": "(x - 2) \\mid P(x) \\iff P(2) = 0",
            "reason": "La división es exacta si y solo si el residuo $P(2)$ vale cero."
          },
          {
            "title": "Evaluar $P(2)$ en función de $k$",
            "math": "P(2) = 2(2)^3 + k(2)^2 - 5(2) + 6 = 16 + 4k - 10 + 6 = 4k + 12",
            "reason": "Calculamos cada potencia cuidadosamente: $2^3 = 8$ y $2^2 = 4$."
          },
          {
            "title": "Despejar $k$ de la ecuación $P(2) = 0$",
            "math": "4k + 12 = 0 \\implies 4k = -12 \\implies k = -3",
            "reason": "Obtenemos así $P(x) = 2x^3 - 3x^2 - 5x + 6$."
          },
          {
            "title": "Obtener el cociente $Q(x)$ mediante Ruffini con $c = 2$",
            "math": "[2, -3, -5, 6] \\xrightarrow{c=2} [2, 1, -3 \\mid 0] \\implies Q(x) = 2x^2 + x - 3",
            "reason": "Confirmamos residuo $0$ y hallamos el cociente exacto."
          }
        ],
        "simple": "Metes $x = 2$ en el polinomio, igualas a cero y descubres que $k = -3$. Luego pasas Ruffini con $2$ para sacar el cociente $2x^2 + x - 3$.",
        "alternativeMethods": [
          {
            "methodId": "division-sintetica-ruffini",
            "badge": "Método 2 · Ruffini simbólico con $k$",
            "title": "Hacer Ruffini arrastrando $k$ desde el principio",
            "when": "Te da $k$ y el cociente en una sola tabla simultánea.",
            "steps": [
              "Coeficientes $[2, k, -5, 6]$ con $c = 2$: baja $2$; siguiente columna $k + 4$.",
              "Multiplica por $2$: $2k + 8$; suma con $-5$ para obtener $2k + 3$.",
              "Multiplica por $2$: $4k + 6$; suma con $6$ para el residuo $4k + 12 = 0 \\implies k = -3$, y el cociente queda $[2, 1, -3]$."
            ],
            "result": "$k = -3$, $Q(x) = 2x^2 + x - 3$",
            "simple": "Haces Ruffini llevando la letra $k$ en la tabla: al final el último número es $4k + 12 = 0$, de donde sacas $k = -3$ y ya tienes el cociente listo."
          },
          {
            "methodId": "raices-racionales",
            "badge": "Método 3 · Comprobación factorizando todo $P(x)$",
            "title": "Factorizar el cociente $2x^2 + x - 3$",
            "when": "Completa todas las raíces del polinomio resultante.",
            "steps": [
              "Factoriza $2x^2 + x - 3 = (2x + 3)(x - 1)$.",
              "Escribe $P(x) = (x - 2)(x - 1)(2x + 3)$.",
              "Verifica expandiendo el término independiente: $(-2)(-1)(3) = +6$ y el término en $x^2$: $-3x^2$."
            ],
            "result": "$P(x) = (x - 2)(x - 1)(2x + 3)$",
            "simple": "Factorizar el cociente te permite comprobar multiplicando que el término cuadrático realmente da $-3x^2$."
          }
        ]
      },
      {
        "title": "División de números complejos y cálculo de módulo",
        "problem": "Simplifica el cociente $z = \\displaystyle \\frac{5 + 5i}{2 - i}$ a la forma binómica $a + bi$ y calcula su módulo $|z|$.",
        "methodId": "aritmetica-complejos",
        "finalAnswer": "$z = 1 + 3i$ y $|z| = \\sqrt{10}$",
        "steps": [
          {
            "title": "Multiplicar numerador y denominador por el conjugado $(2 + i)$",
            "math": "z = \\frac{(5 + 5i)(2 + i)}{(2 - i)(2 + i)}",
            "reason": "El conjugado de $2 - i$ es $2 + i$ y elimina la unidad imaginaria del denominador."
          },
          {
            "title": "Desarrollar numerador y denominador usando $i^2 = -1$",
            "math": "\\text{Num} = 10 + 5i + 10i + 5i^2 = 5 + 15i \\quad ; \\quad \\text{Den} = 2^2 + 1^2 = 5",
            "reason": "Nota que $5i^2 = -5$ se resta a $10$ dejando parte real $5$."
          },
          {
            "title": "Separar parte real y parte imaginaria",
            "math": "z = \\frac{5 + 15i}{5} = 1 + 3i",
            "reason": "Dividimos ambos términos entre el denominador real $5$."
          },
          {
            "title": "Calcular el módulo $|z| = \\sqrt{a^2 + b^2}$",
            "math": "|z| = \\sqrt{1^2 + 3^2} = \\sqrt{1 + 9} = \\sqrt{10}",
            "reason": "El módulo mide la distancia euclidiana del punto $(1, 3)$ al origen."
          }
        ],
        "simple": "Multiplicas arriba y abajo por el conjugado $2 + i$, abajo queda $2^2 + 1^2 = 5$, arriba queda $5 + 15i$, divides entre $5$ para sacar $1 + 3i$ y por Pitágoras su módulo es $\\sqrt{10}$.",
        "alternativeMethods": [
          {
            "methodId": "forma-polar-moivre",
            "badge": "Método 2 · Propiedad del módulo de un cociente",
            "title": "Calcular $|z| = \\frac{|5 + 5i|}{|2 - i|}$ directamente",
            "when": "Si el problema solo pide el módulo $|z|$, evita hacer toda la división.",
            "steps": [
              "Calcula el módulo del numerador: $|5 + 5i| = \\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2}$.",
              "Calcula el módulo del denominador: $|2 - i| = \\sqrt{4 + 1} = \\sqrt{5}$.",
              "Divide: $|z| = \\frac{5\\sqrt{2}}{\\sqrt{5}} = \\sqrt{5} \\cdot \\sqrt{2} = \\sqrt{10}$."
            ],
            "result": "$|z| = \\sqrt{10}$",
            "simple": "El módulo de una división es la división de los módulos: $\\frac{\\sqrt{50}}{\\sqrt{5}} = \\sqrt{10}$ en dos segundos."
          },
          {
            "methodId": "aritmetica-complejos",
            "badge": "Método 3 · Sistema lineal $z(2 - i) = 5 + 5i$",
            "title": "Plantear $(a + bi)(2 - i) = 5 + 5i$",
            "when": "Sirve para verificar o entender la división como operación inversa del producto.",
            "steps": [
              "Expande $(2a + b) + (2b - a)i = 5 + 5i$.",
              "Iguala parte real e imaginaria: $2a + b = 5$ y $-a + 2b = 5$.",
              "Resuelve el sistema $2\\times 2$: $a = 1$ y $b = 3$, confirmando $z = 1 + 3i$."
            ],
            "result": "$z = 1 + 3i$",
            "simple": "Buscas qué $a + bi$ multiplicado por $2 - i$ devuelve $5 + 5i$; salen dos ecuaciones lineales muy simples."
          }
        ]
      },
      {
        "title": "Potencia compleja mediante el Teorema de De Moivre",
        "problem": "Calcula el valor exacto en forma binómica de $(1 + i)^6$.",
        "methodId": "forma-polar-moivre",
        "finalAnswer": "$-8i$",
        "steps": [
          {
            "title": "Calcular el módulo $r$ de $z = 1 + i$",
            "math": "r = |1 + i| = \\sqrt{1^2 + 1^2} = \\sqrt{2}",
            "reason": "El punto $(1, 1)$ está en la diagonal del primer cuadrante."
          },
          {
            "title": "Determinar el argumento $\\theta$ en el Cuadrante I",
            "math": "\\tan\\theta = \\frac{1}{1} = 1 \\implies \\theta = \\frac{\\pi}{4} \\;(45^\\circ)",
            "reason": "Al ser $a > 0$ y $b > 0$, el ángulo exacto es $\\frac{\\pi}{4}$ radianes."
          },
          {
            "title": "Aplicar la Fórmula de De Moivre para $n = 6$",
            "math": "(1 + i)^6 = (\\sqrt{2})^6 \\left[\\cos\\left(6\\cdot\\frac{\\pi}{4}\\right) + i\\sin\\left(6\\cdot\\frac{\\pi}{4}\\right)\\right] = 8\\left(\\cos\\frac{3\\pi}{2} + i\\sin\\frac{3\\pi}{2}\\right)",
            "reason": "$(\\sqrt{2})^6 = (2^{1/2})^6 = 2^3 = 8$ y $\\frac{6\\pi}{4} = \\frac{3\\pi}{2}$ ($270^\\circ$)."
          },
          {
            "title": "Evaluar las funciones trigonométricas en $\\frac{3\\pi}{2}$",
            "math": "8(0 + i(-1)) = -8i",
            "reason": "En $270^\\circ$ el coseno es $0$ y el seno es $-1$."
          }
        ],
        "simple": "$1 + i$ tiene radio $\\sqrt{2}$ y ángulo $45^\\circ$. Al elevar a la $6$, el radio se vuelve $(\\sqrt{2})^6 = 8$ y el ángulo gira a $6 \\times 45^\\circ = 270^\\circ$ (apuntando hacia abajo en el eje imaginario): $-8i$.",
        "alternativeMethods": [
          {
            "methodId": "aritmetica-complejos",
            "badge": "Método 2 · Potencias sucesivas $(1 + i)^2 = 2i$",
            "title": "Reescribir $(1 + i)^6 = \\big[(1 + i)^2\\big]^3$",
            "when": "Atajo ultrarrápido porque $(1 + i)^2 = 2i$ es imaginario puro.",
            "steps": [
              "Calcula el cuadrado: $(1 + i)^2 = 1 + 2i + i^2 = 2i$.",
              "Eleva al cubo: $(2i)^3 = 2^3 \\cdot i^3 = 8(-i)$.",
              "Simplifica directamente a $-8i$."
            ],
            "result": "$-8i$",
            "simple": "Como $(1+i)^2$ da limpiamente $2i$, solo elevas $2i$ al cubo y sale $-8i$ en un renglón."
          },
          {
            "methodId": "aritmetica-complejos",
            "badge": "Método 3 · Binomio de Newton con potencias de $i$",
            "title": "Expandir $(1 + i)^6$ con la fila $6$ de Pascal",
            "when": "Útil para verificar que las partes reales se cancelan exactamente.",
            "steps": [
              "Usa la fila $6$ de Pascal ($1, 6, 15, 20, 15, 6, 1$): $1 + 6i + 15i^2 + 20i^3 + 15i^4 + 6i^5 + i^6$.",
              "Sustituye potencias de $i$: $(1 - 15 + 15 - 1) + (6 - 20 + 6)i$.",
              "Simplifica: $0 - 8i = -8i$."
            ],
            "result": "$-8i$",
            "simple": "Las partes reales suman $1 - 15 + 15 - 1 = 0$ y las imaginarias $6 - 20 + 6 = -8$."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Omitir ceros en las potencias faltantes al aplicar Ruffini",
        "wrong": "Para dividir $x^3 - 4x + 5$ entre $x - 1$, escribir los coeficientes $[1, -4, 5]$.",
        "right": "Insertar un $0$ para $x^2$: coeficientes $[1, 0, -4, 5]$.",
        "advice": "Un polinomio de grado $n$ siempre debe tener exactamente $n + 1$ coeficientes en la fila de Ruffini.",
        "explanation": "Un polinomio de grado $n$ siempre debe tener exactamente $n + 1$ coeficientes en la fila de Ruffini.",
        "simple": "Si falta $x^2$, debes reservar su silla con un $0$, si no Ruffini cree que estás dividiendo una cuadrática.",
        "methodId": "division-sintetica-ruffini"
      },
      {
        "title": "Evaluar con el signo equivocado en el Teorema del Residuo",
        "wrong": "Al dividir $P(x)$ entre $(x + 2)$, calcular $P(2)$.",
        "right": "Como $x + 2 = x - (-2)$, el residuo es $P(-2)$.",
        "advice": "Iguala siempre el divisor a cero ($x + 2 = 0 \\implies x = -2$) antes de evaluar o poner $c$ en Ruffini.",
        "explanation": "Iguala siempre el divisor a cero ($x + 2 = 0 \\implies x = -2$) antes de evaluar o poner $c$ en Ruffini.",
        "simple": "El número que metes en el polinomio es el que vuelve cero al divisor, así que para $(x + 2)$ es $-2$.",
        "methodId": "teorema-residuo-factor"
      },
      {
        "title": "Incluir la $i$ al calcular el módulo $|a + bi|$",
        "wrong": "$|3 + 4i| = \\sqrt{3^2 + (4i)^2} = \\sqrt{9 - 16} = \\sqrt{-7}$",
        "right": "$|3 + 4i| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$",
        "advice": "El módulo es una distancia real no negativa que usa solo las coordenadas reales $a$ y $b$, nunca la $i$.",
        "explanation": "El módulo es una distancia real no negativa que usa solo las coordenadas reales $a$ y $b$, nunca la $i$.",
        "simple": "En el plano complejo $3 + 4i$ es el punto $(3, 4)$; su distancia al origen es Pitágoras normal $\\sqrt{3^2 + 4^2} = 5$.",
        "methodId": "forma-polar-moivre"
      },
      {
        "title": "Olvidar que $i^2 = -1$ al multiplicar complejos",
        "wrong": "$(3 + 2i)(4 - 5i) = 12 - 7i - 10 = 2 - 7i$",
        "right": "$(3 + 2i)(4 - 5i) = 12 - 7i - 10i^2 = 12 - 7i + 10 = 22 - 7i$",
        "advice": "El producto $(bi)(di) = bd\\,i^2 = -bd$ siempre cambia de signo al volverse real.",
        "explanation": "El producto $(bi)(di) = bd\\,i^2 = -bd$ siempre cambia de signo al volverse real.",
        "simple": "$-10i^2$ es $-10(-1) = +10$, así que se suma al $12$ y da $22$, no se resta.",
        "methodId": "aritmetica-complejos"
      }
    ],
    "exercises": [
      {
        "id": "alg-5-ex1",
        "level": "basico",
        "statement": "Calcula el residuo de dividir el polinomio $P(x) = x^3 - 4x^2 + 2x + 7$ entre $(x - 3)$.",
        "answer": "4",
        "alternatives": ["4"],
        "placeholder": "Valor del residuo...",
        "whyCorrect": "Por el Teorema del Residuo, $R = P(3) = 3^3 - 4(3^2) + 2(3) + 7 = 27 - 36 + 6 + 7 = 4$.",
        "reviewTip": "Evalúa $P(c)$ en el valor que anula al divisor: $x - 3 = 0 \\implies c = 3$.",
        "hints": [
          "Identifica el valor de evaluación: $x - 3 = 0 \\implies c = 3$.",
          "Sustituye $x = 3$ en $P(x)$: $3^3 - 4(3^2) + 2(3) + 7$.",
          "Calcula $27 - 36 + 6 + 7$."
        ],
        "solutionSteps": [
          "Por el Teorema del Residuo, el resto es $R = P(3)$.",
          "Evaluamos: $P(3) = 27 - 4(9) + 6 + 7 = 27 - 36 + 13$.",
          "Obtenemos el residuo exacto $R = 4$."
        ],
        "methodId": "teorema-residuo-factor",
        "hintsByMethod": {
          "teorema-residuo-factor": [
            "Identifica el valor de evaluación: $x - 3 = 0 \\implies c = 3$.",
            "Sustituye $x = 3$ en $P(x)$: $3^3 - 4(3^2) + 2(3) + 7$.",
            "Calcula $27 - 36 + 6 + 7$."
          ],
          "division-sintetica-ruffini": [
            "Coloca los coeficientes $[1, -4, 2, 7]$ con $c = 3$.",
            "Baja $1$; $1(3)-4 = -1$; $(-1)(3)+2 = -1$; $(-1)(3)+7 = 4$.",
            "El último número de la fila es el residuo $4$."
          ]
        }
      },
      {
        "id": "alg-5-ex2",
        "level": "basico",
        "statement": "Determina el valor de $k$ para que $(x + 1)$ sea un factor exacto de $P(x) = x^3 + kx^2 - 4x + 5$.",
        "answer": "-8",
        "alternatives": ["-8"],
        "placeholder": "Valor de k...",
        "whyCorrect": "Exigiendo $P(-1) = 0$: $(-1)^3 + k(-1)^2 - 4(-1) + 5 = -1 + k + 4 + 5 = k + 8 = 0 \\implies k = -8$.",
        "reviewTip": "Como el divisor es $(x + 1)$, evalúa en $c = -1$ cuidando $(-1)^3 = -1$ y $(-1)^2 = +1$.",
        "hints": [
          "Iguala el divisor a cero: $x + 1 = 0 \\implies c = -1$.",
          "Evalúa $P(-1) = (-1)^3 + k(-1)^2 - 4(-1) + 5 = -1 + k + 4 + 5$.",
          "Iguala $k + 8 = 0$ y despeja $k$."
        ],
        "solutionSteps": [
          "Por el Teorema del Factor, $(x + 1)$ es factor si y solo si $P(-1) = 0$.",
          "Evaluamos: $P(-1) = -1 + k + 4 + 5 = k + 8$.",
          "Igualamos a cero: $k + 8 = 0 \\implies k = -8$."
        ],
        "methodId": "teorema-residuo-factor",
        "hintsByMethod": {
          "teorema-residuo-factor": [
            "Iguala el divisor a cero: $x + 1 = 0 \\implies c = -1$.",
            "Evalúa $P(-1) = (-1)^3 + k(-1)^2 - 4(-1) + 5 = -1 + k + 4 + 5$.",
            "Iguala $k + 8 = 0$ y despeja $k$."
          ],
          "division-sintetica-ruffini": [
            "Aplica Ruffini a $[1, k, -4, 5]$ con $c = -1$.",
            "La fila inferior da $1$, $k - 1$, $-k - 3$, y residuo $k + 8$.",
            "Resuelve $k + 8 = 0$ para hallar $k = -8$."
          ]
        }
      },
      {
        "id": "alg-5-ex3",
        "level": "intermedio",
        "statement": "Calcula la **parte real** del producto de números complejos $(3 + 2i)(4 - 5i)$.",
        "answer": "22",
        "alternatives": ["22"],
        "placeholder": "Parte real...",
        "whyCorrect": "$(3 + 2i)(4 - 5i) = 12 - 15i + 8i - 10i^2 = 12 - 7i + 10 = 22 - 7i$, cuya parte real es $22$.",
        "reviewTip": "Recuerda sustituir $i^2 = -1$ en el último término $-10i^2 = +10$.",
        "hints": [
          "Aplica propiedad distributiva: $3(4) + 3(-5i) + 2i(4) + 2i(-5i)$.",
          "Sustituye $i^2 = -1$ en $-10i^2$ para obtener $+10$.",
          "Suma los términos reales: $12 + 10$."
        ],
        "solutionSteps": [
          "Distribuimos: $(3 + 2i)(4 - 5i) = 12 - 15i + 8i - 10i^2$.",
          "Sustituimos $i^2 = -1$: $12 - 7i + 10 = 22 - 7i$.",
          "La parte real es $\\operatorname{Re}(22 - 7i) = 22$."
        ],
        "methodId": "aritmetica-complejos",
        "hintsByMethod": {
          "aritmetica-complejos": [
            "Aplica propiedad distributiva: $3(4) + 3(-5i) + 2i(4) + 2i(-5i)$.",
            "Sustituye $i^2 = -1$ en $-10i^2$ para obtener $+10$.",
            "Suma los términos reales: $12 + 10$."
          ],
          "forma-polar-moivre": [
            "La parte real del producto $(a+bi)(c+di)$ equivale siempre a $ac - bd$.",
            "Identifica $a = 3, b = 2, c = 4, d = -5$.",
            "Calcula $3(4) - 2(-5) = 12 + 10 = 22$."
          ]
        }
      },
      {
        "id": "alg-5-ex4",
        "level": "intermedio",
        "statement": "Calcula el módulo $|z|$ del número complejo $z = 6 - 8i$.",
        "answer": "10",
        "alternatives": ["10"],
        "placeholder": "Valor de |z|...",
        "whyCorrect": "$|6 - 8i| = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.",
        "reviewTip": "Usa $|a + bi| = \\sqrt{a^2 + b^2}$ sin incluir la unidad imaginaria $i$ dentro de la raíz.",
        "hints": [
          "Identifica la parte real $a = 6$ y la parte imaginaria $b = -8$.",
          "Sustituye en $|z| = \\sqrt{a^2 + b^2} = \\sqrt{6^2 + (-8)^2}$.",
          "Calcula $\\sqrt{36 + 64}$."
        ],
        "solutionSteps": [
          "Identificamos $a = 6$ y $b = -8$.",
          "Aplicamos la fórmula del módulo: $|z| = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64}$.",
          "Simplificamos: $|z| = \\sqrt{100} = 10$."
        ],
        "methodId": "forma-polar-moivre",
        "hintsByMethod": {
          "forma-polar-moivre": [
            "Identifica la parte real $a = 6$ y la parte imaginaria $b = -8$.",
            "Sustituye en $|z| = \\sqrt{a^2 + b^2} = \\sqrt{6^2 + (-8)^2}$.",
            "Calcula $\\sqrt{36 + 64}$."
          ],
          "aritmetica-complejos": [
            "Usa la identidad $|z|^2 = z \\cdot \\bar{z} = (6 - 8i)(6 + 8i)$.",
            "Desarrolla $36 - 64i^2 = 36 + 64 = 100$.",
            "Toma la raíz cuadrada positiva: $|z| = \\sqrt{100} = 10$."
          ]
        }
      },
      {
        "id": "alg-5-ex5",
        "level": "avanzado",
        "statement": "Encuentra la **suma de las tres raíces** de la ecuación polinomial $x^3 - 7x^2 + 14x - 8 = 0$.",
        "answer": "7",
        "alternatives": ["7"],
        "placeholder": "Suma r1 + r2 + r3...",
        "whyCorrect": "Factorizando $(x - 1)(x - 2)(x - 4) = 0$ las raíces son $1, 2, 4$ cuya suma es $7$ (y por Vieta, $-\\frac{b}{a} = -\\frac{-7}{1} = 7$).",
        "reviewTip": "Puedes factorizar con Ruffini o aplicar directamente las relaciones de Vieta: $r_1 + r_2 + r_3 = -\\frac{b}{a}$.",
        "hints": [
          "Prueba candidatos divisores de $8$ (como $1, 2, 4$): $P(1) = 1 - 7 + 14 - 8 = 0$.",
          "Aplica Ruffini con $c = 1$ para obtener $x^2 - 6x + 8 = (x - 2)(x - 4)$.",
          "Suma las tres raíces halladas: $1 + 2 + 4$."
        ],
        "solutionSteps": [
          "Evaluando $x = 1$: $1 - 7 + 14 - 8 = 0$, luego $(x - 1)$ es factor.",
          "Con Ruffini reducimos a $x^2 - 6x + 8 = (x - 2)(x - 4)$, obteniendo raíces $1, 2$ y $4$.",
          "La suma de las raíces es $1 + 2 + 4 = 7$ (coincide con Vieta: $-(-7)/1 = 7$)."
        ],
        "methodId": "raices-racionales",
        "hintsByMethod": {
          "raices-racionales": [
            "Prueba candidatos divisores de $8$ (como $1, 2, 4$): $P(1) = 1 - 7 + 14 - 8 = 0$.",
            "Aplica Ruffini con $c = 1$ para obtener $x^2 - 6x + 8 = (x - 2)(x - 4)$.",
            "Suma las tres raíces halladas: $1 + 2 + 4$."
          ],
          "teorema-fundamental-conjugadas": [
            "Aplica directamente la relación de Vieta para cúbicas: $r_1 + r_2 + r_3 = -\\frac{b}{a}$.",
            "Identifica $a = 1$ y $b = -7$.",
            "Calcula $-\\frac{-7}{1} = 7$."
          ]
        }
      },
      {
        "id": "alg-5-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula el residuo de dividir el polinomio $P(x) = 2x^3 - 5x^2 + 3x - 7$ entre $(x - 2)$.",
        "answer": "-5",
        "alternatives": [
          "-5"
        ],
        "placeholder": "Residuo entero...",
        "whyCorrect": "Por división sintética con $c = 2$ (o evaluando $P(2)$), obtenemos $2(8) - 5(4) + 3(2) - 7 = 16 - 20 + 6 - 7 = -5$.",
        "reviewTip": "Verifica el signo de $c$: al dividir entre $(x - 2)$, se evalúa en $c = +2$ y se cuida el signo en cada suma de la tabla de Ruffini.",
        "hints": [
          "Escribe los coeficientes de $P(x)$ en orden descendente: $2, -5, 3, -7$, y coloca $c = 2$ a la izquierda.",
          "Baja el $2$, multiplica por $2$ para sumar a $-5$ (queda $-1$), vuelve a multiplicar por $2$ y suma a $3$ (queda $1$).",
          "Multiplica $1 \\cdot 2 = 2$ y suma con $-7$ para obtener el último valor, que es el residuo."
        ],
        "solutionSteps": [
          "Aplicamos división sintética (Ruffini) con $c = 2$ sobre $[2, -5, 3, -7]$: bajamos $2$.",
          "Multiplicamos y sumamos paso a paso: $2(2) - 5 = -1$, $(-1)(2) + 3 = 1$, y $1(2) - 7 = -5$.",
          "Comprobación por el Teorema del Residuo: $P(2) = 2(2^3) - 5(2^2) + 3(2) - 7 = 16 - 20 + 6 - 7 = -5$."
        ],
        "methodId": "division-sintetica-ruffini",
        "hintsByMethod": {
          "division-sintetica-ruffini": [
            "Escribe los coeficientes de $P(x)$ en orden descendente: $2, -5, 3, -7$, y coloca $c = 2$ a la izquierda.",
            "Baja el $2$, multiplica por $2$ para sumar a $-5$ (queda $-1$), vuelve a multiplicar por $2$ y suma a $3$ (queda $1$).",
            "Multiplica $1 \\cdot 2 = 2$ y suma con $-7$ para obtener el último valor, que es el residuo."
          ],
          "teorema-residuo-factor": [
            "Por el Teorema del Residuo, el resto de dividir $P(x)$ entre $(x - 2)$ es exactamente $P(2)$.",
            "Evalúa cada término en $x = 2$: $2(2^3) = 16$, $-5(2^2) = -20$ y $3(2) = 6$.",
            "Suma los cuatro términos: $16 - 20 + 6 - 7 = -5$."
          ]
        }
      },
      {
        "id": "alg-5-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Calcula la parte imaginaria del cociente complejo: $$\\frac{5 + 5i}{1 - 2i}$$",
        "answer": "3",
        "alternatives": [
          "3"
        ],
        "placeholder": "Solo el coeficiente real de i...",
        "whyCorrect": "Multiplicando por el conjugado $(1 + 2i)$ obtenemos $\\frac{(5 + 5i)(1 + 2i)}{1^2 + 2^2} = \\frac{-5 + 15i}{5} = -1 + 3i$, cuya parte imaginaria es $3$.",
        "reviewTip": "Multiplica numerador y denominador por el conjugado $(1 + 2i)$, usa $i^2 = -1$ y recuerda que la parte imaginaria de $a + bi$ es el número real $b$ (sin la $i$).",
        "hints": [
          "Multiplica numerador y denominador por el conjugado del denominador: $(1 + 2i)$.",
          "En el denominador obtienes $(1 - 2i)(1 + 2i) = 1^2 + 2^2 = 5$, y en el numerador $(5 + 5i)(1 + 2i) = 5 + 15i + 10i^2$.",
          "Reemplaza $i^2 = -1$ para obtener $\\frac{-5 + 15i}{5} = -1 + 3i$ y lee el coeficiente de $i$."
        ],
        "solutionSteps": [
          "Multiplicamos por el conjugado del denominador: $$\\frac{5 + 5i}{1 - 2i} \\cdot \\frac{1 + 2i}{1 + 2i} = \\frac{5 + 10i + 5i + 10i^2}{1^2 + 2^2}$$",
          "Usamos $i^2 = -1$: $$\\frac{(5 - 10) + 15i}{5} = \\frac{-5 + 15i}{5} = -1 + 3i$$",
          "Identificamos la parte imaginaria $\\operatorname{Im}(-1 + 3i) = 3$."
        ],
        "methodId": "aritmetica-complejos",
        "hintsByMethod": {
          "aritmetica-complejos": [
            "Multiplica numerador y denominador por el conjugado del denominador: $(1 + 2i)$.",
            "En el denominador obtienes $(1 - 2i)(1 + 2i) = 1^2 + 2^2 = 5$, y en el numerador $(5 + 5i)(1 + 2i) = 5 + 15i + 10i^2$.",
            "Reemplaza $i^2 = -1$ para obtener $\\frac{-5 + 15i}{5} = -1 + 3i$ y lee el coeficiente de $i$."
          ],
          "forma-polar-moivre": [
            "Factoriza $5$ en el numerador: $5 \\cdot \\frac{1 + i}{1 - 2i}$, y plantea $a + bi = \\frac{5 + 5i}{1 - 2i}$.",
            "Equivale a $(a + bi)(1 - 2i) = (a + 2b) + (b - 2a)i = 5 + 5i$.",
            "Resuelve el sistema $a + 2b = 5$ y $-2a + b = 5$ para obtener $a = -1$ y $b = 3$."
          ]
        }
      },
      {
        "id": "alg-5-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula el valor exacto en $\\mathbb{C}$: $$(1 + i)^8$$",
        "answer": "16",
        "alternatives": [
          "16"
        ],
        "placeholder": "Valor exacto...",
        "whyCorrect": "En forma polar $1 + i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)$; por De Moivre, $(1 + i)^8 = (\\sqrt{2})^8(\\cos 2\\pi + i\\sin 2\\pi) = 16(1 + 0i) = 16$.",
        "reviewTip": "Calcula el módulo $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ y el argumento $\\theta = \\frac{\\pi}{4}$, luego eleva $r^8$ y multiplica el ángulo por $8$.",
        "hints": [
          "Convierte $z = 1 + i$ a forma polar: módulo $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ y argumento $\\theta = \\frac{\\pi}{4}$.",
          "Aplica la fórmula de De Moivre: $z^8 = r^8(\\cos(8\\theta) + i\\sin(8\\theta)) = (\\sqrt{2})^8(\\cos 2\\pi + i\\sin 2\\pi)$.",
          "Evalúa $(\\sqrt{2})^8 = 2^4 = 16$, $\\cos(2\\pi) = 1$ y $\\sin(2\\pi) = 0$."
        ],
        "solutionSteps": [
          "Escribimos $z = 1 + i$ en forma polar: $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ y $\\theta = \\arctan(1) = \\frac{\\pi}{4}$.",
          "Aplicamos el Teorema de De Moivre para $n = 8$: $$z^8 = (\\sqrt{2})^8\\left(\\cos\\left(8 \\cdot \\frac{\\pi}{4}\\right) + i\\sin\\left(8 \\cdot \\frac{\\pi}{4}\\right)\\right) = 2^4(\\cos 2\\pi + i\\sin 2\\pi)$$",
          "Evaluamos $\\cos 2\\pi = 1$ y $\\sin 2\\pi = 0$: $(1 + i)^8 = 16(1 + 0i) = 16$."
        ],
        "methodId": "forma-polar-moivre",
        "hintsByMethod": {
          "forma-polar-moivre": [
            "Convierte $z = 1 + i$ a forma polar: módulo $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ y argumento $\\theta = \\frac{\\pi}{4}$.",
            "Aplica la fórmula de De Moivre: $z^8 = r^8(\\cos(8\\theta) + i\\sin(8\\theta)) = (\\sqrt{2})^8(\\cos 2\\pi + i\\sin 2\\pi)$.",
            "Evalúa $(\\sqrt{2})^8 = 2^4 = 16$, $\\cos(2\\pi) = 1$ y $\\sin(2\\pi) = 0$."
          ],
          "aritmetica-complejos": [
            "Eleva primero al cuadrado: $(1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$.",
            "Reescribe $(1 + i)^8 = \\left((1 + i)^2\\right)^4 = (2i)^4 = 2^4 \\cdot i^4$.",
            "Como $i^4 = 1$, obtienes $16 \\cdot 1 = 16$."
          ]
        }
      },
      {
        "id": "alg-5-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "teorema-fundamental-conjugadas",
        "statement": "Un polinomio mónico de grado $3$ con coeficientes reales, $P(x) = x^3 + ax^2 + bx + c$, tiene a $x_1 = 2$ y $x_2 = 1 + 2i$ entre sus raíces. Calcula el valor exacto del término independiente $c$.",
        "answer": "-10",
        "alternatives": [
          "-10",
          "c = -10"
        ],
        "placeholder": "Valor exacto de c...",
        "whyCorrect": "Como los coeficientes de $P(x)$ son reales, la conjugada $x_3 = 1 - 2i$ también es raíz. Así $P(x) = (x - 2)(x^2 - 2x + 5) = x^3 - 4x^2 + 9x - 10$, de donde $c = -10$.",
        "reviewTip": "En todo polinomio con coeficientes reales, las raíces complejas no reales siempre aparecen en pares conjugados $a \\pm bi$, cuyo producto es $a^2 + b^2$.",
        "hints": [
          "Por el Teorema de Raíces Conjugadas (coeficientes reales), si $1 + 2i$ es raíz, entonces $x_3 = 1 - 2i$ también es raíz.",
          "Multiplica los factores complejos conjugados: $(x - (1 + 2i))(x - (1 - 2i)) = (x - 1)^2 + 4 = x^2 - 2x + 5$.",
          "Multiplica por $(x - 2)$ o usa Vieta ($c = -x_1 x_2 x_3$) para hallar $c$."
        ],
        "solutionSteps": [
          "Como $P(x) \\in \\mathbb{R}[x]$ y $x_2 = 1 + 2i$ es raíz, por el Teorema de Raíces Conjugadas también es raíz $x_3 = \\overline{x_2} = 1 - 2i$.",
          "Formamos el factor cuadrático real: $(x - 1 - 2i)(x - 1 + 2i) = (x - 1)^2 - (2i)^2 = x^2 - 2x + 1 + 4 = x^2 - 2x + 5$ ($\\because i^2 = -1$).",
          "Como $P$ es mónico, $P(x) = (x - 2)(x^2 - 2x + 5) = x^3 - 4x^2 + 9x - 10$.",
          "Comparando el término independiente: $c = -10$ (verificable por Vieta: $c = -2(1^2 + 2^2) = -10$) $\\implies \\therefore\\; c = -10 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "teorema-fundamental-conjugadas": [
            "Por el Teorema de Raíces Conjugadas (coeficientes reales), si $1 + 2i$ es raíz, entonces $x_3 = 1 - 2i$ también es raíz.",
            "Multiplica los factores complejos conjugados: $(x - (1 + 2i))(x - (1 - 2i)) = (x - 1)^2 + 4 = x^2 - 2x + 5$.",
            "Multiplica por $(x - 2)$ o usa Vieta ($c = -x_1 x_2 x_3$) para hallar $c$."
          ],
          "aritmetica-complejos": [
            "Calcula el producto de las raíces conjugadas: $(1 + 2i)(1 - 2i) = 1^2 + 2^2 = 5$.",
            "El término independiente de $P(x) = (x - x_1)(x - x_2)(x - x_3)$ es $P(0) = -x_1 x_2 x_3$.",
            "Sustituye: $c = -2 \\cdot 5 = -10$."
          ]
        }
      },
      {
        "id": "alg-5-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "forma-polar-moivre",
        "statement": "Utiliza la fórmula de De Moivre para calcular la parte real $\\operatorname{Re}(z)$ del número complejo: $$z = \\left(\\sqrt{3} + i\\right)^6$$",
        "answer": "-64",
        "alternatives": [
          "-64"
        ],
        "placeholder": "Valor exacto de Re(z)...",
        "whyCorrect": "En forma polar, $\\sqrt{3} + i = 2\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)$. Por De Moivre, $z = 2^6\\left(\\cos\\pi + i\\sin\\pi\\right) = 64(-1 + 0i) = -64$, por lo que $\\operatorname{Re}(z) = -64$.",
        "reviewTip": "Para potencias altas de números complejos, convierte primero $a + bi$ a $r(\\cos\\theta + i\\sin\\theta)$ y aplica $z^n = r^n(\\cos(n\\theta) + i\\sin(n\\theta))$.",
        "hints": [
          "Calcula el módulo de $w = \\sqrt{3} + i$: $r = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$.",
          "Determina el argumento principal en el primer cuadrante: $\\tan\\theta = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\frac{\\pi}{6}$.",
          "Aplica De Moivre: $w^6 = 2^6\\left(\\cos\\left(6 \\cdot \\frac{\\pi}{6}\\right) + i\\sin\\left(6 \\cdot \\frac{\\pi}{6}\\right)\\right) = 64(\\cos\\pi + i\\sin\\pi)$."
        ],
        "solutionSteps": [
          "Expresamos $w = \\sqrt{3} + i$ en forma polar: $r = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$ y $\\theta = \\arctan\\left(\\frac{1}{\\sqrt{3}}\\right) = \\frac{\\pi}{6}$ ($\\because w$ está en el primer cuadrante).",
          "Aplicamos el Teorema de De Moivre: $z = w^6 = 2^6\\left(\\cos\\left(6 \\cdot \\frac{\\pi}{6}\\right) + i\\sin\\left(6 \\cdot \\frac{\\pi}{6}\\right)\\right) = 64(\\cos\\pi + i\\sin\\pi)$.",
          "Evaluamos $\\cos\\pi = -1$ y $\\sin\\pi = 0$: $z = 64(-1 + 0i) = -64 \\implies \\therefore\\; \\operatorname{Re}(z) = -64 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "forma-polar-moivre": [
            "Calcula el módulo de $w = \\sqrt{3} + i$: $r = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$.",
            "Determina el argumento principal en el primer cuadrante: $\\tan\\theta = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\frac{\\pi}{6}$.",
            "Aplica De Moivre: $w^6 = 2^6\\left(\\cos\\left(6 \\cdot \\frac{\\pi}{6}\\right) + i\\sin\\left(6 \\cdot \\frac{\\pi}{6}\\right)\\right) = 64(\\cos\\pi + i\\sin\\pi)$."
          ],
          "aritmetica-complejos": [
            "Calcula primero el cubo: $(\\sqrt{3} + i)^2 = 3 + 2\\sqrt{3}i - 1 = 2 + 2\\sqrt{3}i$.",
            "Multiplica por $(\\sqrt{3} + i)$: $(\\sqrt{3} + i)^3 = (2 + 2\\sqrt{3}i)(\\sqrt{3} + i) = 2\\sqrt{3} + 2i + 6i - 2\\sqrt{3} = 8i$.",
            "Eleva al cuadrado: $z = (8i)^2 = 64i^2 = -64$, luego $\\operatorname{Re}(z) = -64$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "teorema-residuo-factor",
        "question": "Si al evaluar $P(x)$ en $x = -2$ obtenemos $P(-2) = 0$, ¿qué binomio es necesariamente factor de $P(x)$?",
        "options": ["$(x - 2)$", "$(x + 2)$", "$(2x - 1)$", "$(x^2 + 4)$"],
        "correctIndex": 1,
        "explanation": "Por el Teorema del Factor, $P(c) = 0 \\iff (x - c)$ divide a $P(x)$. Con $c = -2$, el factor es $x - (-2) = x + 2$."
      },
      {
        "methodId": "raices-racionales",
        "question": "Según el Teorema de las Raíces Racionales, ¿cuál de los siguientes números NO puede ser raíz de $3x^3 - 2x^2 + x - 4 = 0$?",
        "options": ["$\\frac{4}{3}$", "$-\\frac{2}{3}$", "$\\frac{3}{2}$", "$-1$"],
        "correctIndex": 2,
        "explanation": "Los candidatos $p/q$ requieren $p \\mid 4$ y $q \\mid 3$. En $\\frac{3}{2}$, ni $3$ divide a $4$ ni $2$ divide a $3$."
      },
      {
        "methodId": "aritmetica-complejos",
        "question": "¿Cuál es el valor exacto de $i^{23}$?",
        "options": ["$1$", "$-1$", "$i$", "$-i$"],
        "correctIndex": 3,
        "explanation": "Dividiendo $23 = 4(5) + 3$, obtenemos $i^{23} = i^3 = -i$."
      },
      {
        "methodId": "teorema-fundamental-conjugadas",
        "question": "Un polinomio con coeficientes reales tiene grado $4$ y sus raíces incluyen $3$ (real) y $1 - 2i$. ¿Qué otra raíz debe tener obligatoriamente?",
        "options": ["$-1 - 2i$", "$1 + 2i$", "$-1 + 2i$", "$-3$"],
        "correctIndex": 1,
        "explanation": "En todo polinomio con coeficientes reales, las raíces complejas no reales aparecen en pares conjugados: si $1 - 2i$ es raíz, entonces $1 + 2i$ también lo es."
      },
      {
        "methodId": "forma-polar-moivre",
        "question": "Si $z = 2\\left(\\cos 30^\\circ + i\\sin 30^\\circ\\right)$, ¿cuál es $z^3$ por el Teorema de De Moivre?",
        "options": ["$8i$", "$6i$", "$-8$", "$8$"],
        "correctIndex": 0,
        "explanation": "$z^3 = 2^3(\\cos 90^\\circ + i\\sin 90^\\circ) = 8(0 + i) = 8i$."
      }
    ]
  });
})(window.MatInteractiva);
