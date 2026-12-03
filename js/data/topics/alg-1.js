/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra — Factorización Completa (Preparación para Límites y Cálculo)
   Archivo: js/data/topics/alg-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra', {
  "id": "alg-1",
  "title": "Factorización Completa (Preparación para Límites y Cálculo)",
  "summary": "Factor común, agrupación, diferencia de cuadrados, trinomios x²+bx+c y ax²+bx+c, suma/diferencia de cubos y exponentes fraccionarios.",
  "graphPreset": "x^2 - 5*x + 6",
  "interactiveGraph": {
    "mode": "general",
    "title": "Relación Geométrica entre Factorización y Raíces Reales",
    "description": "Observa que cuando factorizas $f(x) = x^2 - 5x + 6 = (x - 2)(x - 3)$, los factores revelan inmediatamente los puntos $(2, 0)$ y $(3, 0)$ donde la curva corta al eje $X$.",
    "fnExpr": "x^2 - 5*x + 6",
    "initialX0": 2,
    "presets": [
      {
        "label": "$x^2 - 5x + 6 = (x-2)(x-3)$",
        "expr": "x^2 - 5*x + 6",
        "x0": 2
      },
      {
        "label": "$x^2 - 4 = (x-2)(x+2)$",
        "expr": "x^2 - 4",
        "x0": -2
      },
      {
        "label": "$x^3 - 4x = x(x-2)(x+2)$",
        "expr": "x^3 - 4*x",
        "x0": 0
      }
    ]
  },
  "theory": {
    "intro": [
      "La **Factorización** consiste en transformar una suma o resta algebraica (un polinomio) en una **multiplicación de factores más simples**. En el Cálculo Diferencial e Integral, saber factorizar con fluidez es el requisito número uno para cancelar indeterminaciones $\\frac{0}{0}$ en límites, hallar los puntos críticos donde la derivada se anula ($f'(x) = 0$) y descomponer fracciones racionales para integrarlas.",
      "Todo método de factorización debe aplicarse siguiendo un orden estratégico: primero buscar siempre un **factor común**, y luego contar el número de términos (binomios de dos términos, trinomios de tres términos o polinomios de cuatro términos por agrupación)."
    ],
    "prerequisites": [
      "Propiedad distributiva: $a(b + c) = ab + ac$.",
      "Leyes de los exponentes para división de monomios: $\\frac{x^m}{x^n} = x^{m-n}$.",
      "Productos notables: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ y $(a+b)(a-b) = a^2 - b^2$."
    ],
    "detailedExplanation": [
      "**1. Factor Común y Factorización por Agrupación:** Si todos los términos comparten un factor numérico (el MCD de los coeficientes) o una variable, se extrae con su **menor exponente**: $6x^4 - 9x^2 = 3x^2(2x^2 - 3)$. Incluso con exponentes fraccionarios o negativos (muy frecuentes al derivar productos), se extrae la menor potencia: en $x^{-1/2}(x+1) + 2x^{1/2}$, el factor común es $x^{-1/2}$, dando $x^{-1/2}[(x+1) + 2x] = x^{-1/2}(3x+1)$. Cuando un polinomio tiene $4$ términos como $ax + ay + bx + by$, se agrupan de dos en dos: $a(x+y) + b(x+y) = (x+y)(a+b)$.",
      "**2. Factorización de Binomios (Diferencia de Cuadrados y Suma/Diferencia de Cubos):** Una diferencia de cuadrados $a^2 - b^2$ se factoriza en binomios conjugados $(a - b)(a + b)$. Una diferencia de cubos $a^3 - b^3$ se factoriza como $(a - b)(a^2 + ab + b^2)$, y una suma de cubos $a^3 + b^3$ como $(a + b)(a^2 - ab + b^2)$. Nota que el signo del primer factor coincide con el original y el término central del trinomio lleva el signo opuesto.",
      "**3. Factorización de Trinomios ($x^2 + bx + c$, Trinomio Cuadrado Perfecto y $ax^2 + bx + c$):** En $x^2 + bx + c$, buscamos dos números $p$ y $q$ cuya suma sea $p + q = b$ y cuyo producto sea $p \\cdot q = c$, obteniendo $(x + p)(x + q)$. En el caso general $ax^2 + bx + c$ (con $a \\neq 1$), buscamos dos números cuya suma sea $b$ y cuyo producto sea $a \\cdot c$, descomponemos el término central $bx$ en dos sumandos y factorizamos por agrupación."
    ],
    "concepts": [
      {
        "title": "1. Factor Común y Agrupación",
        "body": "Extrae el MCD de los coeficientes y las variables comunes con el menor exponente: $ab + ac = a(b+c)$. En 4 términos: $ax + ay + bx + by = (a+b)(x+y)$.",
        "simple": "Factor común es el reverso de multiplicar: buscas la mayor cantidad que cabe en todos los términos y la sacas multiplicando."
      },
      {
        "title": "2. Diferencia de Cuadrados y Cubos",
        "body": "Cuadrados: $a^2 - b^2 = (a - b)(a + b)$. Cubos: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ y $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.",
        "simple": "Diferencia de cuadrados siempre abre en dos paréntesis iguales pero con signos opuestos ($+$ y $-$). Diferencia de cubos siempre saca el signo en $(a-b)$ y deja todo positivo en $(a^2+ab+b^2)$."
      },
      {
        "title": "3. Trinomios Cuadráticos (x²+bx+c y ax²+bx+c)",
        "body": "En $x^2 + bx + c = (x+p)(x+q)$ con $p+q=b$ y $pq=c$. En $ax^2+bx+c$, descompón $bx = mx + nx$ tal que $m \\cdot n = a \\cdot c$ y agrupa.",
        "simple": "Para $ax^2+bx+c$ (cuando $a \\neq 1$), partes el término central $bx$ usando dos números cuya multiplicación sea $a \\cdot c$, y después agrupas en parejas."
      },
      {
        "title": "4. Factorización con Exponentes Negativos/Fraccionarios",
        "body": "Siempre saca como factor común el término con el exponente **más pequeño** (más negativo). Al dividir entre $x^k$, resta $k$ a cada exponente.",
        "simple": "Incluso exponentes negativos o fracciones comparten factor común: saca siempre la potencia con el exponente más chico (más negativo) de todos."
      }
    ],
    "formulas": [
      {
        "label": "Diferencia de Cuadrados y Trinomio Cuadrado Perfecto (TCP)",
        "expr": "a^2 - b^2 = (a - b)(a + b) \\quad ; \\quad a^2 \\pm 2ab + b^2 = (a \\pm b)^2",
        "note": "Importante: La suma de cuadrados a² + b² es prima (irreducible) en los números reales ℝ.",
        "simple": "Resta de cuadrados: $(a-b)(a+b)$. Trinomio perfecto: $(a\\pm b)^2$. Suma de cuadrados $a^2+b^2$ NO se parte en números reales."
      },
      {
        "label": "Diferencia y Suma de Cubos Perfectos",
        "expr": "a^3 - b^3 = (a - b)(a^2 + ab + b^2) \\quad ; \\quad a^3 + b^3 = (a + b)(a^2 - ab + b^2)",
        "note": "El factor cuadrático (a² ± ab + b²) nunca lleva el número 2 en el término central y es irreducible en ℝ.",
        "simple": "Regla mnemotécnica SOPA para cubos $a^3 \\pm b^3$: el primer paréntesis lleva el Mismo signo, el segundo empieza con el Opuesto y termina siempre Positivo."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema del Factor (Álgebra Polinomial)",
        "title": "Relación entre Raíces de un Polinomio y Factores Lineales",
        "hypothesis": "Sea $P(x)$ un polinomio de grado $n \\ge 1$ con coeficientes reales y sea $a \\in \\mathbb{R}$.",
        "statement": "El binomio $(x - a)$ es un factor de $P(x)$ si y solo si $P(a) = 0$.",
        "proofSteps": [
          "Por el algoritmo de la división de polinomios entre el divisor lineal $(x - a)$, existen un cociente $Q(x)$ y un residuo constante $r \\in \\mathbb{R}$ únicos tales que $P(x) = (x - a)Q(x) + r$.",
          "Evaluando ambos lados en $x = a$ se anula $(a - a)Q(a) = 0$, resultando el Teorema del Residuo: $P(a) = r$.",
          "Por tanto $(x - a)$ divide exactamente a $P(x)$ ($r = 0$) si y solo si $P(a) = 0$. Esto fundamenta por qué las formas $\\frac{0}{0}$ en límites racionales siempre comparten el factor $(x - a)$. $\\blacksquare$"
        ],
        "simple": "Si pruebas un número $r$ en un polinomio y el resultado da $0$, tienes garantía total de que $(x - r)$ es uno de los factores de ese polinomio."
      }
    ],
    "simpleIntro": "Factorizar es desarmar una suma o resta en una multiplicación de piezas más simples. En Cálculo y Límites esto es oro puro, porque solo puedes cancelar factores que estén multiplicando arriba y abajo para eliminar el $0/0$.",
    "simplePrereqs": "Necesitas soltura con las tablas de multiplicar, suma y resta de signos y la propiedad distributiva al revés (sacar lo repetido fuera del paréntesis).",
    "detailedSimple": [
      "El primer chequeo SIEMPRE es buscar si todos los términos comparten un número o una $x$: si lo tienen, sácalo primero con factor común y el resto se vuelve muchísimo más pequeño.",
      "Si ves dos términos restándose con cuadrados o cubos, no tanteas: aplicas el molde exacto de diferencia de cuadrados $(a-b)(a+b)$ o cubos.",
      "Si ves un trinomio con $x^2$, buscas dos números que multiplicados den el término independiente y sumados den el de en medio (ajustando si $a \\neq 1$)."
    ]
  },
  "methods": [
    {
      "id": "diagnostico-terminos",
      "badge": "Forma 1 · Diagnóstico por términos",
      "title": "Árbol de decisión rápido según cuántos términos ves",
      "when": "Úsalo siempre al principio frente a cualquier polinomio.",
      "idea": "Cuenta los términos tras sacar el factor común: 2 términos usan cuadrados/cubos; 3 usan trinomios; 4 usan agrupación.",
      "simple": "Contar los términos después de sacar el factor común te dice al instante qué fórmula usar.",
      "steps": [
        "Paso 0 obligatorio: saca el Máximo Factor Común (MFC).",
        "Si quedan 2 términos con resta: revisa diferencia de cuadrados $a^2-b^2$ o cubos $a^3\\pm b^3$.",
        "Si quedan 3 términos: prueba TCP o tanteo de dos paréntesis; si quedan 4, agrupa de dos en dos."
      ],
      "miniExample": "$2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)$.",
      "moreExamples": [
        {
          "title": "Factor común + diferencia de cuadrados (2 términos)",
          "problem": "Factoriza $3x^3 - 27x$.",
          "steps": [
            "Extrae primero el factor común $3x$: $3x(x^2 - 9)$.",
            "Reconoce la diferencia de cuadrados $x^2 - 3^2 = (x - 3)(x + 3)$."
          ],
          "result": "$3x(x - 3)(x + 3)$"
        },
        {
          "title": "Agrupación de 4 términos",
          "problem": "Factoriza $x^3 + 2x^2 - 9x - 18$.",
          "steps": [
            "Agrupa en parejas: $x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9)$.",
            "Factoriza $x^2 - 9 = (x - 3)(x + 3)$."
          ],
          "result": "$(x + 2)(x - 3)(x + 3)$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "factor-comun"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "metodo-ac",
      "badge": "Forma 2 · Trinomios ax²+bx+c",
      "title": "Método ac (agrupación) vs. Método de multiplicar y dividir por a",
      "when": "Cuando $a \\neq 1$ en $ax^2 + bx + c$ (como $6x^2 + 7x - 3$).",
      "idea": "Puedes partir $bx$ en dos términos cuyo producto sea $ac$, O multiplicar por $a$ usando $u = ax$ para volverlo un trinomio sencillo $u^2 + bu + ac$.",
      "simple": "Con el truco $\\frac{(ax+p)(ax+q)}{a}$ solo buscas dos números y simplificas arriba y abajo.",
      "steps": [
        "Calcula el producto $a \\cdot c$ y busca $p, q$ con $p \\cdot q = a \\cdot c$ y $p + q = b$.",
        "Camino A: reescribe $ax^2 + px + qx + c$ y agrupa 2 y 2.",
        "Camino B: escribe $\\frac{(ax + p)(ax + q)}{a}$ y simplifica el denominador $a$ dividiendo los paréntesis."
      ],
      "miniExample": "En $6x^2+7x-3$: $p=9, q=-2 \\implies \\frac{(6x+9)(6x-2)}{6} = \\frac{3(2x+3)\\cdot 2(3x-1)}{6} = (2x+3)(3x-1)$.",
      "moreExamples": [
        {
          "title": "Método ac por agrupación",
          "problem": "Factoriza $2x^2 + 7x + 3$.",
          "steps": [
            "Calcula $ac = 2 \\cdot 3 = 6$ y busca dos números que sumen $7$: $6$ y $1$.",
            "Reescribe y agrupa: $2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)$."
          ],
          "result": "$(2x + 1)(x + 3)$"
        },
        {
          "title": "Trinomio con coeficiente principal 6",
          "problem": "Factoriza $6x^2 - 11x - 10$.",
          "steps": [
            "Producto $ac = 6(-10) = -60$; el par que suma $-11$ es $-15$ y $+4$.",
            "Agrupa: $6x^2 - 15x + 4x - 10 = 3x(2x - 5) + 2(2x - 5) = (3x + 2)(2x - 5)$."
          ],
          "result": "$(3x + 2)(2x - 5)$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "trinomios"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "ruffini",
      "badge": "Forma 3 · Polinomios grado ≥ 3",
      "title": "Teorema del Factor y División Sintética (Ruffini)",
      "when": "Indispensable en límites $0/0$ con polinomios cúbicos o de grado 4 que no tienen factor común obvio.",
      "idea": "Si sabes que $x = r$ anula al polinomio (en límites suele ser el punto $x \\to r$), divides sintéticamente entre $(x - r)$ para bajar un grado en segundos.",
      "simple": "Si ya sabes qué número vuelve cero al polinomio, la división sintética saca el factor $(x - r)$ automáticamente sin memorizar fórmulas.",
      "steps": [
        "Busca una raíz $r$ (divisor del término constante, o en $\\lim_{x \\to a}$, prueba directamente $x = a$).",
        "Aplica la tabla de división sintética con los coeficientes (rellenando con $0$ si falta un grado).",
        "Escribe $(x - r)$ multiplicado por el cociente de un grado menor y sigue factorizando."
      ],
      "miniExample": "Para $x^3 - 8$ en $x=2$: coeficientes $[1, 0, 0, -8]$ entre $2$ dan cociente $[1, 2, 4]$, es decir $(x - 2)(x^2 + 2x + 4)$.",
      "moreExamples": [
        {
          "title": "Polinomio cúbico con raíz entera",
          "problem": "Factoriza $P(x) = x^3 - 4x^2 + x + 6$.",
          "steps": [
            "Prueba divisores de $6$: $P(-1) = -1 - 4 - 1 + 6 = 0$, así que $(x + 1)$ es factor.",
            "División sintética entre $-1$ da cociente $x^2 - 5x + 6 = (x - 2)(x - 3)$."
          ],
          "result": "$(x + 1)(x - 2)(x - 3)$"
        },
        {
          "title": "Cúbica con raíz repetida",
          "problem": "Factoriza $P(x) = x^3 - 3x^2 + 4$.",
          "steps": [
            "Observa que $P(-1) = -1 - 3 + 4 = 0$, luego divide por $(x + 1)$ con coeficientes $1, -3, 0, 4$.",
            "El cociente es $x^2 - 4x + 4 = (x - 2)^2$."
          ],
          "result": "$(x + 1)(x - 2)^2$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "polinomios",
        "ruffini"
      ],
      "solverMethodId": "poly-ruffini"
    },
    {
      "id": "completar-cuadrados-fact",
      "badge": "Forma 4 · Completar cuadrados",
      "title": "Transformar a $(x + h)^2 - k^2$ para usar diferencia de cuadrados",
      "when": "Cuando un trinomio no tiene números enteros fáciles para tantear.",
      "idea": "Completa el cuadrado sumando y restando $(b/2)^2$ para convertirlo en resta de cuadrados.",
      "simple": "Aunque no se te ocurran los dos números al principio, completar el cuadrado siempre revela la factorización exacta.",
      "steps": [
        "Toma la mitad del coeficiente lineal y elévala al cuadrado: suma y resta $(b/2)^2$.",
        "Agrupa el TCP $(x + b/2)^2$ y deja fuera la constante resultante.",
        "Si queda resta, factoriza como diferencia de cuadrados $A^2 - B^2 = (A-B)(A+B)$."
      ],
      "miniExample": "$x^2 + 4x - 5 = (x^2 + 4x + 4) - 9 = (x + 2)^2 - 3^2 = (x + 2 - 3)(x + 2 + 3) = (x - 1)(x + 5)$.",
      "moreExamples": [
        {
          "title": "Factorización con raíces enteras vía TCP",
          "problem": "Factoriza $x^2 + 6x - 16$ completando cuadrados.",
          "steps": [
            "Suma y resta $(6/2)^2 = 9$: $(x^2 + 6x + 9) - 9 - 16 = (x + 3)^2 - 25$.",
            "Aplica diferencia de cuadrados: $((x + 3) - 5)((x + 3) + 5) = (x - 2)(x + 8)$."
          ],
          "result": "$(x - 2)(x + 8)$"
        },
        {
          "title": "Factorización sobre los reales con radicales",
          "problem": "Factoriza $x^2 - 4x - 1$ sobre $\\mathbb{R}$.",
          "steps": [
            "Completa el cuadrado: $(x - 2)^2 - 4 - 1 = (x - 2)^2 - (\\sqrt{5})^2$.",
            "Aplica diferencia de cuadrados: $(x - 2 - \\sqrt{5})(x - 2 + \\sqrt{5})$."
          ],
          "result": "$(x - 2 - \\sqrt{5})(x - 2 + \\sqrt{5})$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "tcp"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "suma-diferencia-cubos",
      "badge": "Forma 5 · Suma y diferencia de cubos",
      "title": "Factorización de suma y diferencia de cubos ($a^3 \\pm b^3$)",
      "when": "Cuando ves dos términos elevados al cubo (o múltiplos de $3$ en el exponente) como $x^3 - 8$, $8x^3 + 27$ o $x^6 - 1$.",
      "idea": "Usa la regla nemotécnica SOAP (Mismo signo, Opuesto, Siempre Positivo): $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$.",
      "simple": "Sacas la raíz cúbica de cada pieza para el paréntesis chico, y en el grande pones: cuadrado del primero, producto con signo contrario, y cuadrado del segundo.",
      "steps": [
        "Extrae las raíces cúbicas exactas $a = \\sqrt[3]{T_1}$ y $b = \\sqrt[3]{T_2}$.",
        "Arma el factor lineal $(a + b)$ si es suma o $(a - b)$ si es resta.",
        "Arma el factor cuadrático $(a^2 - ab + b^2)$ para suma o $(a^2 + ab + b^2)$ para resta (este trinomio no tiene raíces reales)."
      ],
      "miniExample": "$8x^3 - 27 = (2x)^3 - 3^3 = (2x - 3)(4x^2 + 6x + 9)$.",
      "moreExamples": [
        {
          "title": "Suma de cubos",
          "problem": "Factoriza completamente $x^3 + 64$.",
          "steps": [
            "Identificamos $a = x$ y $b = \\sqrt[3]{64} = 4$.",
            "Aplicamos $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$: $(x + 4)(x^2 - 4x + 16)$."
          ],
          "result": "$(x + 4)(x^2 - 4x + 16)$"
        },
        {
          "title": "Factor común seguido de diferencia de cubos",
          "problem": "Factoriza $2x^4 - 16x$.",
          "steps": [
            "Extraemos factor común $2x$: $2x(x^3 - 8)$.",
            "Aplicamos diferencia de cubos con $a = x, b = 2$: $2x(x - 2)(x^2 + 2x + 4)$."
          ],
          "result": "$2x(x - 2)(x^2 + 2x + 4)$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "cubos"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "factor-comun-agrupacion",
      "badge": "Forma 6 · Factor común por agrupación",
      "title": "Factor común por agrupación de términos (4 términos)",
      "when": "Cuando un polinomio de $4$ términos no tiene un factor común global, pero sus parejas sí comparten un binomio repetido.",
      "idea": "Agrupa de dos en dos, extrae el factor común de cada pareja y luego factoriza el paréntesis idéntico que aparece en ambos bloques.",
      "simple": "Juntas los dos primeros y los dos últimos, sacas lo repetido de cada pareja y verás que aparece el mismo paréntesis dos veces; lo sacas como factor común.",
      "steps": [
        "Agrupa los términos en dos parejas: $(t_1 + t_2) + (t_3 + t_4)$.",
        "Saca el máximo factor común de cada pareja (ajusta el signo en la segunda si hace falta).",
        "Extrae el binomio común para obtener el producto final de dos factores."
      ],
      "miniExample": "$x^3 + 3x^2 - 4x - 12 = x^2(x + 3) - 4(x + 3) = (x + 3)(x^2 - 4) = (x + 3)(x - 2)(x + 2)$.",
      "moreExamples": [
        {
          "title": "Agrupación con dos variables",
          "problem": "Factoriza $ax + ay + 2x + 2y$.",
          "steps": [
            "Agrupamos: $(ax + ay) + (2x + 2y) = a(x + y) + 2(x + y)$.",
            "Extraemos $(x + y)$: $(x + y)(a + 2)$."
          ],
          "result": "$(x + y)(a + 2)$"
        },
        {
          "title": "Agrupación con signo negativo",
          "problem": "Factoriza $2x^3 - 6x^2 - x + 3$.",
          "steps": [
            "Extraemos $2x^2$ del primer par y $-1$ del segundo: $2x^2(x - 3) - 1(x - 3)$.",
            "Factorizamos $(x - 3)$: $(x - 3)(2x^2 - 1)$."
          ],
          "result": "$(x - 3)(2x^2 - 1)$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "agrupacion"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "teorema-residuo-raices-racionales",
      "badge": "Forma 7 · Teorema del Residuo y ±p/q",
      "title": "Teorema del Residuo y lista de posibles raíces racionales ($\\pm p/q$)",
      "when": "Para localizar candidatos exactos antes de dividir por Ruffini en polinomios de grado $\\ge 3$ con coeficiente líder $a_n \\neq 1$.",
      "idea": "Toda raíz racional $r = p/q$ cumple que $p$ divide al término independiente $a_0$ y $q$ divide al coeficiente líder $a_n$; además el residuo de dividir por $(x - r)$ es $P(r)$.",
      "simple": "No adivines raíces al azar: arma una lista corta con divisores del último número divididos entre divisores del primero, y evalúa cuál da $0$.",
      "steps": [
        "Lista los divisores $p$ del término independiente $a_0$ y los divisores $q$ del coeficiente principal $a_n$.",
        "Evalúa $P(r)$ para candidatos simples ($\\pm 1, \\pm 2, \\pm 1/2\\dots$): si $P(r) = 0$, entonces $(qx - p)$ es factor.",
        "Reduce el grado con Ruffini y factoriza el cociente."
      ],
      "miniExample": "En $2x^3 - 3x^2 - 8x + 12$, los candidatos son $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm\\frac{1}{2}, \\pm\\frac{3}{2}$. Como $P(2) = 16 - 12 - 16 + 12 = 0$, $(x - 2)$ divide exacto.",
      "moreExamples": [
        {
          "title": "Factorización con raíz fraccionaria $3/2$",
          "problem": "Factoriza $2x^3 - 3x^2 - 2x + 3$.",
          "steps": [
            "Probamos $x = 1$: $P(1) = 2 - 3 - 2 + 3 = 0$, así que $(x - 1)$ es factor.",
            "Dividiendo por Ruffini queda $(x - 1)(2x^2 - x - 3) = (x - 1)(x + 1)(2x - 3)$."
          ],
          "result": "$(x - 1)(x + 1)(2x - 3)$"
        },
        {
          "title": "Uso del Teorema del Residuo sin dividir",
          "problem": "Halla el residuo de dividir $P(x) = x^4 - 5x^2 + 4$ entre $(x - 3)$.",
          "steps": [
            "Por el Teorema del Residuo, $R = P(3)$.",
            "Evaluamos: $P(3) = 3^4 - 5(3^2) + 4 = 81 - 45 + 4 = 40$."
          ],
          "result": "$R = 40$"
        }
      ],
      "tags": [
        "algebra",
        "factorizacion",
        "ruffini",
        "residuo"
      ],
      "solverMethodId": "poly-ruffini"
    }
  ],
  "examples": [
    {
      "title": "Factorización de trinomio de la forma ax² + bx + c por agrupación",
      "problem": "Factoriza completamente el trinomio: $$6x^2 + 7x - 3$$",
      "steps": [
        {
          "title": "Multiplicar el coeficiente principal a = 6 por el término independiente c = -3",
          "math": "a \\cdot c = 6 \\cdot (-3) = -18",
          "reason": "Buscamos dos números enteros cuyo producto sea -18 y cuya suma sea el coeficiente central b = +7."
        },
        {
          "title": "Encontrar el par de números y descomponer el término central 7x",
          "math": "9 \\cdot (-2) = -18 \\quad \\text{y} \\quad 9 + (-2) = 7 \\Rightarrow 6x^2 + 9x - 2x - 3",
          "reason": "Reescribimos +7x como +9x - 2x sin alterar el polinomio."
        },
        {
          "title": "Factorizar por agrupación de términos",
          "math": "3x(2x + 3) - 1(2x + 3) = (2x + 3)(3x - 1)",
          "reason": "Extraemos el factor común binomio (2x + 3) de ambos grupos."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "6*x^2 + 7*x - 3",
        "tangentX": 0.3333
      },
      "simple": "Multiplicamos $6 \\times (-3) = -18$ y buscamos dos números que multiplicados den $-18$ y restados den $+7$ ($9$ y $-2$). Partimos el $7x$ en $9x - 2x$ y sacamos factor común de cada pareja.",
      "alternativeMethods": [
        {
          "methodId": "metodo-ac",
          "badge": "Método 2 · Multiplicar y dividir por a",
          "title": "Fórmula rápida $\\frac{(6x + p)(6x + q)}{6}$",
          "when": "Alternativa muy mecánica y rápida sin pasos de agrupación.",
          "steps": [
            "Como $a \\cdot c = 6(-3) = -18$ y $9 + (-2) = 7$, colocamos $6x$ en ambos paréntesis: $\\frac{(6x + 9)(6x - 2)}{6}$.",
            "Sacamos $3$ del primer factor y $2$ del segundo: $\\frac{3(2x + 3) \\cdot 2(3x - 1)}{6}$.",
            "Cancelamos $3 \\cdot 2 = 6$ con el denominador: $(2x + 3)(3x - 1)$."
          ],
          "result": "$(2x + 3)(3x - 1)$",
          "simple": "Pones $(6x+9)(6x-2)$ y simplemente divides entre $6$ simplificando mitades y terceras."
        },
        {
          "methodId": "ruffini",
          "badge": "Método 3 · Tijera / Aspa simple",
          "title": "Descomposición cruzada directa",
          "when": "Útil cuando los coeficientes son pequeños.",
          "steps": [
            "Descompón $6x^2 = (2x)(3x)$ y $-3 = (+3)(-1)$.",
            "Verifica el cruce: $(2x)(-1) + (3x)(3) = -2x + 9x = +7x$ (coincide).",
            "Lee horizontalmente: $(2x + 3)(3x - 1)$."
          ],
          "result": "$(2x + 3)(3x - 1)$",
          "simple": "Pruebas dos parejas que den la punta izquierda y la derecha hasta que su cruce sume el término central."
        }
      ],
      "methodId": "diagnostico-terminos"
    },
    {
      "title": "Factorización de diferencia de cubos aplicada a una simplificación para límites",
      "problem": "Factoriza y simplifica la fracción racional para $x \\neq 2$: $$\\frac{x^3 - 8}{x^2 - 4}$$",
      "steps": [
        {
          "title": "Factorizar el numerador como diferencia de cubos (x³ - 2³)",
          "math": "x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)",
          "reason": "Aplicamos a³ - b³ = (a - b)(a² + ab + b²) con a = x y b = 2."
        },
        {
          "title": "Factorizar el denominador como diferencia de cuadrados (x² - 2²)",
          "math": "x^2 - 4 = (x - 2)(x + 2)",
          "reason": "Aplicamos a² - b² = (a - b)(a + b)."
        },
        {
          "title": "Cancelar el factor común (x - 2) para x ≠ 2",
          "math": "\\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \\frac{x^2 + 2x + 4}{x + 2} \\quad (x \\neq \\pm 2)",
          "reason": "Como x ≠ 2 (y x ≠ -2 en el denominador), cancelar (x - 2) es válido y elimina la indeterminación 0/0 cuando x → 2."
        }
      ],
      "graphPayload": {
        "kind": "limit",
        "expr": "(x^3 - 8)/(x^2 - 4)",
        "tangentX": 2
      },
      "simple": "Arriba aplicas diferencia de cubos a $x^3 - 2^3$ para sacar $(x - 2)(x^2 + 2x + 4)$ y abajo diferencia de cuadrados en $x^2 - 4 = (x - 2)(x + 2)$; al cancelar $(x - 2)$ queda $\\frac{x^2 + 2x + 4}{x + 2}$.",
      "alternativeMethods": [
        {
          "methodId": "ruffini",
          "badge": "Método 2 · División sintética (Ruffini)",
          "title": "Dividir numerador y denominador entre $(x - 2)$ por tabla",
          "when": "Útil si olvidaste la fórmula de diferencia de cubos.",
          "steps": [
            "En el numerador $[1, 0, 0, -8]$ entre $r = 2$: da cociente $x^2 + 2x + 4$, luego $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.",
            "En el denominador $[1, 0, -4]$ entre $r = 2$: da cociente $x + 2$, luego $x^2 - 4 = (x - 2)(x + 2)$.",
            "Cancela $(x - 2)$ para $x \\neq 2$: queda $\\frac{x^2 + 2x + 4}{x + 2}$ ($x \\neq \\pm 2$)."
          ],
          "result": "$\\frac{x^2 + 2x + 4}{x + 2}$ ($x \\neq \\pm 2$)",
          "simple": "La tabla de Ruffini te reconstruye $(x^2+2x+4)$ arriba y $(x+2)$ abajo sin tener que memorizar ninguna fórmula."
        }
      ],
      "methodId": "completar-cuadrados-fact"
    },
    {
      "title": "Factorización completa iterada de un polinomio de grado 4",
      "problem": "Factoriza al máximo en factores irreducibles reales el polinomio $$P(x) = x^4 - 16$$ y verifica todas sus raíces reales.",
      "steps": [
        {
          "title": "Aplicar diferencia de cuadrados sobre (x²)² - 4²",
          "math": "x^4 - 16 = (x^2 - 4)(x^2 + 4)",
          "reason": "El primer factor aún admite otra diferencia de cuadrados; el segundo es suma de cuadrados irreducible en ℝ."
        },
        {
          "title": "Volver a factorizar (x² - 4) y comprobar raíces",
          "math": "P(x) = (x - 2)(x + 2)(x^2 + 4) \\implies \\text{Raíces reales: } x = 2 \\text{ y } x = -2",
          "reason": "Como x² + 4 ≥ 4 > 0 nunca se anula en ℝ, la factorización real es completa."
        }
      ],
      "simple": "Como $x^4 = (x^2)^2$ y $16 = 4^2$, primero abres una diferencia de cuadrados en $(x^2 - 4)(x^2 + 4)$; el paréntesis con suma ya no se parte en los reales, y el de resta vuelve a abrirse como $(x - 2)(x + 2)$, revelando las raíces reales $x = 2$ y $x = -2$.",
      "alternativeMethods": [
        {
          "methodId": "ruffini",
          "badge": "Método 2 · Teorema de Raíces + Ruffini y Agrupación",
          "title": "Evaluar $x = \\pm 2$ y bajar grado $4 \\to 3$ por división sintética",
          "when": "Alternativa útil cuando prefieres probar ceros enteros del polinomio.",
          "steps": [
            "Prueba divisores de $16$: para $x = 2$, $P(2) = 16 - 16 = 0 \\implies (x - 2)$ divide exacto a $x^4 - 16$.",
            "Divide sintéticamente $[1, 0, 0, 0, -16]$ entre $r = 2$: cociente $x^3 + 2x^2 + 4x + 8$.",
            "Agrupa de dos en dos el cociente: $x^2(x + 2) + 4(x + 2) = (x + 2)(x^2 + 4)$, resultando $P(x) = (x - 2)(x + 2)(x^2 + 4)$ con únicas raíces reales $x = \\pm 2$."
          ],
          "result": "$(x - 2)(x + 2)(x^2 + 4)$; raíces reales $x = 2, -2$",
          "simple": "Como $2^4 = 16$, sabes al instante que $x=2$ anula el polinomio; divides por Ruffini y agrupas el resto en $(x+2)(x^2+4)$."
        }
      ],
      "methodId": "completar-cuadrados-fact"
    }
  ],
  "commonMistakes": [
    {
      "title": "Intentar factorizar una suma de cuadrados en los reales",
      "wrong": "$x^2 + 9 = (x + 3)(x + 3) \\quad \\text{o} \\quad (x + 3)(x - 3)$",
      "right": "$x^2 + 9$ es **irreducible** en $\\mathbb{R}$ (pues $(x+3)^2 = x^2 + 6x + 9$)",
      "advice": "Solo la diferencia de cuadrados $a^2 - b^2$ se factoriza en factores lineales reales.",
      "simple": "Una suma de cuadrados ($x^2 + 9$) nunca da cero con números reales, así que jamás la partas en $(x+3)^2$ porque $(x+3)^2$ lleva un $+6x$ oculto.",
      "methodId": "completar-cuadrados-fact"
    },
    {
      "title": "Poner el coeficiente 2 en el trinomio de una diferencia de cubos",
      "wrong": "$x^3 - 8 = (x - 2)(x^2 + 4x + 4)$",
      "right": "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$",
      "advice": "En $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, el término central del segundo paréntesis es simplemente $ab$, no $2ab$.",
      "simple": "En el segundo paréntesis de $(a-b)(a^2 + ab + b^2)$ NO hay ningún $2$ delante de $ab$; por eso ese trinomio tampoco se factoriza más.",
      "methodId": "diagnostico-terminos"
    }
  ],
  "exercises": [
    {
      "id": "alg-1-ex1",
      "level": "basico",
      "statement": "Factoriza completamente el trinomio de la forma $x^2 + bx + c$: $x^2 - 7x + 12$",
      "answer": "(x - 3)*(x - 4)",
      "alternatives": [
        "(x-3)(x-4)",
        "(x-4)(x-3)",
        "(x - 4)*(x - 3)"
      ],
      "requireFactored": true,
      "placeholder": "Ej: (x - 3)(x - 4)",
      "whyCorrect": "Los números $-3$ y $-4$ cumplen $(-3) + (-4) = -7$ y $(-3)(-4) = +12$, por lo que $x^2 - 7x + 12 = (x - 3)(x - 4)$.",
      "reviewTip": "Busca dos números negativos que sumados den $-7$ y multiplicados den $+12$, y escríbelos como producto $(x - p)(x - q)$.",
      "hints": [
        "Busca dos números enteros $p$ y $q$ tales que $p + q = -7$ y $p \\cdot q = +12$.",
        "Como el producto es positivo ($+12$) y la suma es negativa ($-7$), ambos números deben ser negativos.",
        "Prueba con $-3$ y $-4$: escribe el producto de binomios $(x - 3)(x - 4)$."
      ],
      "solutionSteps": [
        "Buscamos dos números que sumen $-7$ y multipliquen $12$: son $-3$ y $-4$.",
        "Factorización: $x^2 - 7x + 12 = (x - 3)(x - 4)$."
      ],
      "methodId": "diagnostico-terminos",
      "hintsByMethod": {
        "diagnostico-terminos": [
          "Busca dos números enteros $p$ y $q$ tales que $p + q = -7$ y $p \\cdot q = +12$.",
          "Como el producto es positivo ($+12$) y la suma es negativa ($-7$), ambos números deben ser negativos.",
          "Prueba con $-3$ y $-4$: escribe el producto de binomios $(x - 3)(x - 4)$."
        ],
        "metodo-ac": [
          "Usando el enfoque **Método ac (agrupación) vs. Método de multiplicar y dividir por a**: Calcula el producto $a \\cdot c$ y busca $p, q$ con $p \\cdot q = a \\cdot c$ y $p + q = b$.",
          "Como el producto es positivo ($+12$) y la suma es negativa ($-7$), ambos números deben ser negativos.",
          "Prueba con $-3$ y $-4$: escribe el producto de binomios $(x - 3)(x - 4)$."
        ],
        "teorema-residuo-raices-racionales": [
          "Enfoque alternativo (**Teorema del Residuo y ±p/q**): Lista los divisores $p$ del término independiente $a_0$ y los divisores $q$ del coeficiente principal $a_n$.",
          "Como el producto es positivo ($+12$) y la suma es negativa ($-7$), ambos números deben ser negativos.",
          "Prueba con $-3$ y $-4$: escribe el producto de binomios $(x - 3)(x - 4)$."
        ]
      }
    },
    {
      "id": "alg-1-ex2",
      "level": "intermedio",
      "statement": "Factoriza por agrupación o método de aspa el trinomio de la forma $ax^2 + bx + c$: $2x^2 + 5x - 3$",
      "answer": "(2*x - 1)*(x + 3)",
      "alternatives": [
        "(2x-1)(x+3)",
        "(x+3)(2x-1)",
        "(2*x - 1)(x + 3)"
      ],
      "requireFactored": true,
      "placeholder": "Ej: (2x - 1)(x + 3)",
      "whyCorrect": "Descomponiendo $5x = 6x - x$ obtenemos $2x^2 + 6x - x - 3 = 2x(x + 3) - 1(x + 3) = (2x - 1)(x + 3)$.",
      "reviewTip": "Multiplica $a \\cdot c = 2(-3) = -6$, busca dos números que multiplicados den $-6$ y sumados den $+5$ (que son $+6$ y $-1$) y agrupa.",
      "hints": [
        "Multiplica $a \\cdot c = 2 \\cdot (-3) = -6$. Busca dos números que multiplicados den $-6$ y sumados den $+5$.",
        "Los números son $+6$ y $-1$. Reescribe el trinomio como $2x^2 + 6x - x - 3$.",
        "Agrupa los dos primeros y los dos últimos: $2x(x + 3) - 1(x + 3)$ y extrae el factor común $(x + 3)$."
      ],
      "solutionSteps": [
        "Descomposición del término central: $2x^2 + 6x - x - 3$.",
        "Agrupación: $2x(x + 3) - 1(x + 3) = (2x - 1)(x + 3)$."
      ],
      "methodId": "diagnostico-terminos",
      "hintsByMethod": {
        "diagnostico-terminos": [
          "Multiplica $a \\cdot c = 2 \\cdot (-3) = -6$. Busca dos números que multiplicados den $-6$ y sumados den $+5$.",
          "Los números son $+6$ y $-1$. Reescribe el trinomio como $2x^2 + 6x - x - 3$.",
          "Agrupa los dos primeros y los dos últimos: $2x(x + 3) - 1(x + 3)$ y extrae el factor común $(x + 3)$."
        ],
        "metodo-ac": [
          "Usando el enfoque **Método ac (agrupación) vs. Método de multiplicar y dividir por a**: Calcula el producto $a \\cdot c$ y busca $p, q$ con $p \\cdot q = a \\cdot c$ y $p + q = b$.",
          "Los números son $+6$ y $-1$. Reescribe el trinomio como $2x^2 + 6x - x - 3$.",
          "Agrupa los dos primeros y los dos últimos: $2x(x + 3) - 1(x + 3)$ y extrae el factor común $(x + 3)$."
        ]
      }
    },
    {
      "id": "alg-1-ex3",
      "level": "avanzado",
      "statement": "Factoriza la diferencia de cubos en el numerador y simplifica para $x \\neq 3$: $\\frac{x^3 - 27}{x - 3}$",
      "answer": "x^2 + 3*x + 9",
      "alternatives": [
        "x^2+3x+9",
        "x^2 + 3*x + 9"
      ],
      "placeholder": "Ej: x^2 + 3x + 9",
      "whyCorrect": "Como $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$, al cancelar el factor $(x - 3)$ queda el trinomio $x^2 + 3x + 9$.",
      "reviewTip": "Aplica la fórmula de diferencia de cubos $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ con $a = x$ y $b = 3$.",
      "hints": [
        "Observa que $27 = 3^3$, por lo que el numerador es una diferencia de cubos $x^3 - 3^3$.",
        "Usa la identidad $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ con $a = x$ y $b = 3$.",
        "Sustituye $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$ y cancela el factor $(x - 3)$ con el denominador."
      ],
      "solutionSteps": [
        "Diferencia de cubos: $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$.",
        "Cancelación: $\\frac{(x - 3)(x^2 + 3x + 9)}{x - 3} = x^2 + 3x + 9$."
      ],
      "methodId": "completar-cuadrados-fact",
      "hintsByMethod": {
        "completar-cuadrados-fact": [
          "Observa que $27 = 3^3$, por lo que el numerador es una diferencia de cubos $x^3 - 3^3$.",
          "Usa la identidad $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ con $a = x$ y $b = 3$.",
          "Sustituye $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$ y cancela el factor $(x - 3)$ con el denominador."
        ],
        "diagnostico-terminos": [
          "Usando el enfoque **Árbol de decisión rápido según cuántos términos ves**: Paso 0 obligatorio: saca el Máximo Factor Común (MFC).",
          "Usa la identidad $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ con $a = x$ y $b = 3$.",
          "Sustituye $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$ y cancela el factor $(x - 3)$ con el denominador."
        ],
        "metodo-ac": [
          "Enfoque alternativo (**Trinomios ax²+bx+c**): Calcula el producto $a \\cdot c$ y busca $p, q$ con $p \\cdot q = a \\cdot c$ y $p + q = b$.",
          "Usa la identidad $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ con $a = x$ y $b = 3$.",
          "Sustituye $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$ y cancela el factor $(x - 3)$ con el denominador."
        ]
      }
    },
    {
      "id": "alg-1-ex4",
      "level": "intermedio",
      "statement": "El área rectangular de una plaza cívica está modelada por $A(x) = x^2 - 9$, mientras que su ancho mide $(x - 3)$ metros (con $x > 3$). Factoriza el área y escribe la expresión simplificada de su largo.",
      "answer": "x + 3",
      "alternatives": [
        "x+3",
        "3+x"
      ],
      "placeholder": "Expresión del largo (ej: x+3)...",
      "whyCorrect": "Por diferencia de cuadrados $x^2 - 9 = (x - 3)(x + 3)$. Al dividir entre el ancho $(x - 3)$ se obtiene $x + 3$.",
      "reviewTip": "Identifica la diferencia de cuadrados $a^2 - b^2 = (a - b)(a + b)$.",
      "hints": [
        "El largo se obtiene dividiendo el área entre el ancho: $\\frac{x^2 - 9}{x - 3}$.",
        "Factoriza $x^2 - 9 = (x - 3)(x + 3)$.",
        "Cancela el factor común $(x - 3)$."
      ],
      "solutionSteps": [
        "Factorización: $x^2 - 3^2 = (x - 3)(x + 3)$.",
        "Largo: $\\frac{(x - 3)(x + 3)}{x - 3} = x + 3$."
      ],
      "methodId": "diagnostico-terminos",
      "hintsByMethod": {
        "diagnostico-terminos": [
          "El largo se obtiene dividiendo el área entre el ancho: $\\frac{x^2 - 9}{x - 3}$.",
          "Factoriza $x^2 - 9 = (x - 3)(x + 3)$.",
          "Cancela el factor común $(x - 3)$."
        ],
        "metodo-ac": [
          "Usando el enfoque **Método ac (agrupación) vs. Método de multiplicar y dividir por a**: Calcula el producto $a \\cdot c$ y busca $p, q$ con $p \\cdot q = a \\cdot c$ y $p + q = b$.",
          "Factoriza $x^2 - 9 = (x - 3)(x + 3)$.",
          "Cancela el factor común $(x - 3)$."
        ],
        "ruffini": [
          "Enfoque alternativo (**Polinomios grado ≥ 3**): Busca una raíz $r$ (divisor del término constante, o en $\\lim_{x \\to a}$, prueba directamente $x = a$).",
          "Factoriza $x^2 - 9 = (x - 3)(x + 3)$.",
          "Cancela el factor común $(x - 3)$."
        ]
      }
    },
    {
      "id": "alg-1-ex5",
      "level": "avanzado",
      "statement": "En el diseño de un canal de flujo continuo, el perfil geométrico depende de $\\frac{x^3 - 8}{x - 2}$ para $x \\neq 2$. Factoriza la diferencia de cubos y escribe el polinomio cuadrático resultante.",
      "answer": "x^2 + 2x + 4",
      "alternatives": [
        "x^2+2x+4",
        "x^2 + 2*x + 4"
      ],
      "placeholder": "Polinomio simplificado...",
      "whyCorrect": "Con $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ y $b = 2$, $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$, simplificando a $x^2 + 2x + 4$.",
      "reviewTip": "La fórmula de diferencia de cubos lleva signo positivo en los tres términos del factor cuadrático.",
      "hints": [
        "Reescribe $8 = 2^3$ para aplicar $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.",
        "Con $a = x$ y $b = 2$, obtienes $(x - 2)(x^2 + 2x + 4)$.",
        "Cancela $(x - 2)$ con el denominador."
      ],
      "solutionSteps": [
        "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.",
        "Al dividir entre $(x - 2)$ resulta $x^2 + 2x + 4$."
      ],
      "methodId": "completar-cuadrados-fact",
      "hintsByMethod": {
        "completar-cuadrados-fact": [
          "Reescribe $8 = 2^3$ para aplicar $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.",
          "Con $a = x$ y $b = 2$, obtienes $(x - 2)(x^2 + 2x + 4)$.",
          "Cancela $(x - 2)$ con el denominador."
        ],
        "diagnostico-terminos": [
          "Usando el enfoque **Árbol de decisión rápido según cuántos términos ves**: Paso 0 obligatorio: saca el Máximo Factor Común (MFC).",
          "Con $a = x$ y $b = 2$, obtienes $(x - 2)(x^2 + 2x + 4)$.",
          "Cancela $(x - 2)$ con el denominador."
        ]
      }
    },
    {
      "id": "alg-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Factoriza completamente en $\\mathbb{R}$: $$x^2 - 9x + 20$$",
      "answer": "(x - 4)*(x - 5)",
      "alternatives": [
        "(x-4)(x-5)",
        "(x-5)(x-4)",
        "(x - 5)*(x - 4)",
        "(x - 4)(x - 5)"
      ],
      "placeholder": "Ej. (x - a)(x - b)...",
      "whyCorrect": "Buscamos dos enteros cuya suma sea $-9$ y cuyo producto sea $+20$: $-4$ y $-5$, por lo que $x^2 - 9x + 20 = (x - 4)(x - 5)$.",
      "reviewTip": "Verifica que al expandir $(x + p)(x + q) = x^2 + (p + q)x + pq$ obtengas exactamente $p + q = -9$ y $pq = 20$.",
      "hints": [
        "Como el coeficiente de $x^2$ es $1$, busca dos números $p$ y $q$ tales que $p + q = -9$ y $p \\cdot q = 20$.",
        "Dado que el producto es positivo ($+20$) y la suma es negativa ($-9$), ambos números deben ser negativos.",
        "Prueba divisores de $20$: $(-4) + (-5) = -9$ y $(-4)(-5) = 20$, luego escribe $(x - 4)(x - 5)$."
      ],
      "solutionSteps": [
        "Identificamos el trinomio mónico $x^2 + bx + c$ con $b = -9$ y $c = 20$.",
        "Hallamos $p = -4$ y $q = -5$, que cumplen $(-4) + (-5) = -9$ y $(-4)(-5) = 20$.",
        "Factorización final: $x^2 - 9x + 20 = (x - 4)(x - 5)$."
      ],
      "methodId": "diagnostico-terminos",
      "hintsByMethod": {
        "diagnostico-terminos": [
          "Como el coeficiente de $x^2$ es $1$, busca dos números $p$ y $q$ tales que $p + q = -9$ y $p \\cdot q = 20$.",
          "Dado que el producto es positivo ($+20$) y la suma es negativa ($-9$), ambos números deben ser negativos.",
          "Prueba divisores de $20$: $(-4) + (-5) = -9$ y $(-4)(-5) = 20$, luego escribe $(x - 4)(x - 5)$."
        ],
        "completar-cuadrados-fact": [
          "Completa el cuadrado sumando y restando $(9/2)^2 = \\frac{81}{4}$: $\\left(x - \\frac{9}{2}\\right)^2 - \\frac{81}{4} + \\frac{80}{4}$.",
          "Simplifica a diferencia de cuadrados: $\\left(x - \\frac{9}{2}\\right)^2 - \\left(\\frac{1}{2}\\right)^2$.",
          "Aplica $A^2 - B^2 = (A - B)(A + B)$: $\\left(x - \\frac{9}{2} - \\frac{1}{2}\\right)\\left(x - \\frac{9}{2} + \\frac{1}{2}\\right) = (x - 5)(x - 4)$."
        ]
      }
    },
    {
      "id": "alg-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Factoriza completamente en $\\mathbb{R}$: $$3x^2 - 11x + 6$$",
      "answer": "(3*x - 2)*(x - 3)",
      "alternatives": [
        "(3x-2)(x-3)",
        "(x-3)(3x-2)",
        "(x - 3)*(3*x - 2)",
        "(3*x - 2)(x - 3)"
      ],
      "placeholder": "Ej. (ax + b)(cx + d)...",
      "whyCorrect": "Con $a \\cdot c = 18$, descomponemos $-11x = -9x - 2x$ y agrupamos: $3x(x - 3) - 2(x - 3) = (3x - 2)(x - 3)$.",
      "reviewTip": "En el método $ac$, busca dos enteros que multipliquen $a \\cdot c = 3 \\cdot 6 = 18$ y sumen $b = -11$, luego factoriza por agrupación.",
      "hints": [
        "Calcula el producto $a \\cdot c = 3 \\cdot 6 = 18$ y busca dos números que multipliquen $18$ y sumen $-11$.",
        "Los números son $-9$ y $-2$; reescribe el trinomio como $3x^2 - 9x - 2x + 6$.",
        "Agrupa de dos en dos: $3x(x - 3) - 2(x - 3)$, y extrae el factor común $(x - 3)$."
      ],
      "solutionSteps": [
        "Calculamos $ac = 3 \\cdot 6 = 18$ y hallamos $-9$ y $-2$, tales que $(-9)(-2) = 18$ y $-9 - 2 = -11$.",
        "Descomponemos el término lineal y agrupamos: $3x^2 - 9x - 2x + 6 = 3x(x - 3) - 2(x - 3)$.",
        "Extraemos el factor común binomial: $(3x - 2)(x - 3)$."
      ],
      "methodId": "metodo-ac",
      "hintsByMethod": {
        "metodo-ac": [
          "Calcula el producto $a \\cdot c = 3 \\cdot 6 = 18$ y busca dos números que multipliquen $18$ y sumen $-11$.",
          "Los números son $-9$ y $-2$; reescribe el trinomio como $3x^2 - 9x - 2x + 6$.",
          "Agrupa de dos en dos: $3x(x - 3) - 2(x - 3)$, y extrae el factor común $(x - 3)$."
        ],
        "factor-comun-agrupacion": [
          "Parte el término central $-11x$ en $-9x - 2x$ para formar cuatro términos: $(3x^2 - 9x) + (-2x + 6)$.",
          "Extrae $3x$ del primer par y $-2$ del segundo par: $3x(x - 3) - 2(x - 3)$.",
          "Factoriza el binomio repetido $(x - 3)$ para obtener $(3x - 2)(x - 3)$."
        ]
      }
    },
    {
      "id": "alg-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Factoriza y simplifica para $x \\neq -2$: $$\\frac{x^3 + 8}{x + 2}$$",
      "answer": "x^2 - 2*x + 4",
      "alternatives": [
        "x^2-2x+4",
        "x^2 - 2x + 4",
        "x^2 - 2*x + 4"
      ],
      "placeholder": "Expresión cuadrática simplificada...",
      "whyCorrect": "Aplicando la suma de cubos $x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$ y cancelando $(x + 2)$ con $x \\neq -2$, resulta $x^2 - 2x + 4$.",
      "reviewTip": "Recuerda la identidad $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$: el signo del término medio $-ab$ es opuesto al del primer factor.",
      "hints": [
        "Reconoce el numerador como suma de cubos: $x^3 + 8 = x^3 + 2^3$.",
        "Aplica la fórmula $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ con $a = x$ y $b = 2$.",
        "Cancela el factor común $(x + 2)$ del numerador y el denominador (válido para $x \\neq -2$)."
      ],
      "solutionSteps": [
        "Reescribimos el numerador como suma de cubos: $x^3 + 8 = x^3 + 2^3$.",
        "Factorizamos con $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$: $$\\frac{(x + 2)(x^2 - 2x + 4)}{x + 2}$$",
        "Simplificamos el factor $(x + 2)$ para $x \\neq -2$, obteniendo $x^2 - 2x + 4$."
      ],
      "methodId": "suma-diferencia-cubos",
      "hintsByMethod": {
        "suma-diferencia-cubos": [
          "Reconoce el numerador como suma de cubos: $x^3 + 8 = x^3 + 2^3$.",
          "Aplica la fórmula $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ con $a = x$ y $b = 2$.",
          "Cancela el factor común $(x + 2)$ del numerador y el denominador (válido para $x \\neq -2$)."
        ],
        "ruffini": [
          "Escribe los coeficientes completos de $x^3 + 0x^2 + 0x + 8$: $[1, 0, 0, 8]$ y aplica Ruffini con $c = -2$.",
          "Al bajar el $1$ y multiplicar sucesivamente por $-2$ obtienes los coeficientes del cociente $[1, -2, 4]$ con residuo $0$.",
          "Lee el polinomio cociente de grado $2$: $x^2 - 2x + 4$."
        ]
      }
    },
    {
      "id": "alg-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "ruffini",
      "statement": "Factoriza completamente en $\\mathbb{R}$ el polinomio cúbico: $$x^3 - 4x^2 + x + 6$$",
      "answer": "(x + 1)*(x - 2)*(x - 3)",
      "alternatives": [
        "(x + 1)*(x - 2)*(x - 3)",
        "(x+1)(x-2)(x-3)",
        "(x - 3)*(x - 2)*(x + 1)",
        "(x - 2)*(x - 3)*(x + 1)"
      ],
      "placeholder": "Producto de factores lineales...",
      "whyCorrect": "Al probar divisores de $6$, $P(-1) = -1 - 4 - 1 + 6 = 0$, luego $(x + 1)$ es factor. Por Ruffini el cociente es $x^2 - 5x + 6 = (x - 2)(x - 3)$, obteniendo $(x + 1)(x - 2)(x - 3)$.",
      "reviewTip": "Busca primero una raíz racional entre los divisores del término independiente, divide con Ruffini y factoriza la cuadrática resultante.",
      "hints": [
        "Los posibles ceros racionales son los divisores de $6$: $\\pm 1, \\pm 2, \\pm 3, \\pm 6$. Evalúa $P(-1)$.",
        "Como $P(-1) = 0$, aplica división sintética (Ruffini) a $[1, -4, 1, 6]$ con $r = -1$ para obtener el cociente $x^2 - 5x + 6$.",
        "Factoriza el trinomio cuadrático $x^2 - 5x + 6 = (x - 2)(x - 3)$ y reúne los tres factores."
      ],
      "solutionSteps": [
        "Evaluamos posibles raíces racionales en $P(x) = x^3 - 4x^2 + x + 6$: $P(-1) = (-1)^3 - 4(-1)^2 + (-1) + 6 = 0 \\implies (x + 1)$ es factor.",
        "Dividimos por Ruffini entre $(x + 1)$: coeficientes $[1, -4, 1, 6]$ con $r = -1$ producen $[1, -5, 6]$ y residuo $0$, es decir $P(x) = (x + 1)(x^2 - 5x + 6)$.",
        "Factorizamos el trinomio cuadrático: $x^2 - 5x + 6 = (x - 2)(x - 3)$ ($\\because (-2) + (-3) = -5$ y $(-2)(-3) = 6$).",
        "Concluimos la factorización completa en $\\mathbb{R}$: $\\therefore\\; x^3 - 4x^2 + x + 6 = (x + 1)(x - 2)(x - 3) \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "ruffini": [
          "Los posibles ceros racionales son los divisores de $6$: $\\pm 1, \\pm 2, \\pm 3, \\pm 6$. Evalúa $P(-1)$.",
          "Como $P(-1) = 0$, aplica división sintética (Ruffini) a $[1, -4, 1, 6]$ con $r = -1$ para obtener el cociente $x^2 - 5x + 6$.",
          "Factoriza el trinomio cuadrático $x^2 - 5x + 6 = (x - 2)(x - 3)$ y reúne los tres factores."
        ],
        "teorema-residuo-raices-racionales": [
          "Evalúa $P(2) = 8 - 16 + 2 + 6 = 0$ y $P(3) = 27 - 36 + 3 + 6 = 0$.",
          "Como ya tienes dos raíces ($2$ y $3$) y el producto de las tres raíces es $-6$ (por Vieta, $(-1)^3 \\cdot 6 = -6$), la tercera raíz es $-1$.",
          "Construye la factorización mónica: $(x + 1)(x - 2)(x - 3)$."
        ]
      }
    },
    {
      "id": "alg-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "completar-cuadrados-fact",
      "statement": "Factoriza el numerador completando el cuadrado (identidad de Sophie Germain) y simplifica la fracción racional (válida $\\forall x \\in \\mathbb{R}$, pues el denominador nunca se anula en $\\mathbb{R}$): $$\\frac{x^4 + 4}{x^2 + 2x + 2}$$",
      "answer": "x^2 - 2*x + 2",
      "alternatives": [
        "x^2 - 2*x + 2",
        "x^2 - 2x + 2",
        "x^2-2x+2"
      ],
      "placeholder": "Polinomio simplificado...",
      "whyCorrect": "Sumando y restando $4x^2$ en el numerador, $x^4 + 4 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$. Como $x^2 + 2x + 2 = (x + 1)^2 + 1 \\ge 1 > 0$, la cancelación es válida para todo $x \\in \\mathbb{R}$ y resulta $x^2 - 2x + 2$.",
      "reviewTip": "Para factorizar $a^4 + 4b^4$, suma y resta $4a^2b^2$ para formar un trinomio cuadrado perfecto menos un cuadrado y aplicar diferencia de cuadrados.",
      "hints": [
        "Completa el cuadrado en $x^4 + 4$ sumando y restando $4x^2$: $x^4 + 4x^2 + 4 - 4x^2$.",
        "Reconoce la diferencia de cuadrados: $(x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.",
        "Verifica que $x^2 + 2x + 2 = (x + 1)^2 + 1 > 0\\;\\forall x \\in \\mathbb{R}$ y cancela el factor común."
      ],
      "solutionSteps": [
        "Verificamos el dominio: $x^2 + 2x + 2 = (x + 1)^2 + 1 \\ge 1 > 0 \\implies x^2 + 2x + 2 \\neq 0\\; \\forall x \\in \\mathbb{R}$.",
        "Completamos el cuadrado en el numerador: $x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2$.",
        "Aplicamos diferencia de cuadrados: $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.",
        "Cancelamos el denominador ($\\because x^2 + 2x + 2 \\neq 0\\; \\forall x \\in \\mathbb{R}$): $\\frac{(x^2 - 2x + 2)(x^2 + 2x + 2)}{x^2 + 2x + 2} = x^2 - 2x + 2 \\implies \\therefore\\; x^2 - 2x + 2 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "completar-cuadrados-fact": [
          "Completa el cuadrado en $x^4 + 4$ sumando y restando $4x^2$: $x^4 + 4x^2 + 4 - 4x^2$.",
          "Reconoce la diferencia de cuadrados: $(x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.",
          "Verifica que $x^2 + 2x + 2 = (x + 1)^2 + 1 > 0\\;\\forall x \\in \\mathbb{R}$ y cancela el factor común."
        ],
        "diagnostico-terminos": [
          "El numerador es una suma de potencias pares $x^4 + 4$ que no tiene raíces reales, así que busca una diferencia de cuadrados oculta.",
          "Al sumar y restar $4x^2$ aparece $(x^2 + 2)^2 - (2x)^2$, uno de cuyos factores es exactamente el denominador $x^2 + 2x + 2$.",
          "Al dividir (válido $\\forall x \\in \\mathbb{R}$) sobrevive el otro factor cuadrático $x^2 - 2x + 2$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es la factorización completa por agrupación del polinomio $x^3 - 2x^2 + 5x - 10$?",
      "options": [
        "$(x - 2)(x^2 + 5)$",
        "$(x + 2)(x^2 - 5)$",
        "$(x - 5)(x^2 + 2)$",
        "$x(x - 2)(x + 5)$"
      ],
      "correctIndex": 0,
      "explanation": "Agrupando los dos primeros y los dos últimos términos: $x^2(x - 2) + 5(x - 2) = (x - 2)(x^2 + 5)$.",
      "methodId": "diagnostico-terminos"
    },
    {
      "question": "Al extraer el factor común con menor exponente en la expresión $3x^{-1/2} + 6x^{1/2}$ se obtiene:",
      "options": [
        "$3x^{-1/2}(1 + 2x)$",
        "$3x^{1/2}(1 + 2x)$",
        "$3x^{-1/2}(1 + 2x^2)$",
        "$9x^0$"
      ],
      "correctIndex": 0,
      "explanation": "El menor exponente es $-1/2$. Al dividir $6x^{1/2}$ entre $3x^{-1/2}$ se restan los exponentes: $\\frac{1}{2} - \\left(-\\frac{1}{2}\\right) = 1$, quedando $3x^{-1/2}(1 + 2x)$.",
      "methodId": "diagnostico-terminos"
    },
    {
      "methodId": "suma-diferencia-cubos",
      "question": "¿Cuál es la factorización exacta de la diferencia de cubos $8x^3 - 27$?",
      "options": [
        "$(2x - 3)(4x^2 + 6x + 9)$",
        "$(2x - 3)(4x^2 - 6x + 9)$",
        "$(2x - 3)^3$",
        "$(2x + 3)(4x^2 - 6x + 9)$"
      ],
      "correctIndex": 0,
      "explanation": "Con $a = 2x$ y $b = 3$, $a^3 - b^3 = (a - b)(a^2 + ab + b^2) = (2x - 3)(4x^2 + 6x + 9)$."
    },
    {
      "methodId": "ruffini",
      "question": "Por el Teorema del Residuo, ¿cuál es el residuo al dividir $P(x) = x^3 - 4x + 5$ entre $(x - 2)$?",
      "options": [
        "$1$",
        "$5$",
        "$0$",
        "$9$"
      ],
      "correctIndex": 1,
      "explanation": "El residuo es exactamente $P(2) = 2^3 - 4(2) + 5 = 8 - 8 + 5 = 5$."
    },
    {
      "methodId": "metodo-ac",
      "question": "¿Cuál es la factorización del trinomio $2x^2 + 5x - 3$ usando el método $ac$?",
      "options": [
        "$(2x + 3)(x - 1)$",
        "$(2x + 1)(x - 3)$",
        "$(2x - 1)(x + 3)$",
        "$(x + 1)(2x - 3)$"
      ],
      "correctIndex": 2,
      "explanation": "Buscamos dos números con producto $ac = -6$ y suma $5$: $6$ y $-1$. Agrupando: $2x^2 + 6x - x - 3 = (2x - 1)(x + 3)$."
    }
  ]
});
})(window.MatInteractiva);
