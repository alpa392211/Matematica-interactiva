/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra — Ecuaciones Lineales, Cuadráticas y Sistemas 2×2
   Archivo: js/data/topics/alg-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra', {
  "id": "alg-3",
  "title": "Ecuaciones Lineales, Cuadráticas y Sistemas 2×2",
  "summary": "Resolución analítica de ecuaciones de primer y segundo grado, discriminante, fórmula general y sistemas simultáneos.",
  "graphPreset": "x^2 - 4*x + 3",
  "interactiveGraph": {
    "mode": "general",
    "title": "Interpretación Gráfica del Discriminante en Parábolas",
    "description": "Compara una parábola con $\\Delta > 0$ (dos cortes con el eje $X$), $\\Delta = 0$ (vértice tangente al eje $X$) y $\\Delta < 0$ (sin cortes reales).",
    "fnExpr": "x^2 - 4*x + 3",
    "initialX0": 2,
    "presets": [
      {
        "label": "$\\Delta > 0:\\; x^2 - 4x + 3$",
        "expr": "x^2 - 4*x + 3",
        "x0": 2
      },
      {
        "label": "$\\Delta = 0:\\; (x - 2)^2$",
        "expr": "(x - 2)^2",
        "x0": 2
      },
      {
        "label": "$\\Delta < 0:\\; x^2 - 2x + 3$",
        "expr": "x^2 - 2*x + 3",
        "x0": 1
      }
    ]
  },
  "theory": {
    "intro": [
      "Las **ecuaciones algebraicas** permiten determinar los valores exactos de una variable donde se cumple una condición: encontrar los cortes de una función con los ejes, las intersecciones entre dos curvas para integrar el área entre ellas, o los valores donde una derivada se hace cero.",
      "Toda ecuación cuadrática $ax^2 + bx + c = 0$ ($a \\neq 0$) puede analizarse mediante su **discriminante** $\\Delta = b^2 - 4ac$ y resolverse por factorización o con la **Fórmula General**."
    ],
    "prerequisites": [
      "Transposición de términos manteniendo el equilibrio de la igualdad.",
      "Factorización de trinomios y extracción de raíces cuadradas."
    ],
    "detailedExplanation": [
      "En una ecuación cuadrática $ax^2 + bx + c = 0$, si es fácilmente factorizable en $(x - r_1)(x - r_2) = 0$, por la **propiedad del producto nulo** ($A \\cdot B = 0 \\iff A = 0 \\text{ o } B = 0$) se obtienen de inmediato las raíces $x_1 = r_1$ y $x_2 = r_2$.",
      "Cuando no es evidente la factorización, la fórmula general $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ proporciona siempre las soluciones exactas."
    ],
    "concepts": [
      {
        "title": "Discriminante (Δ = b² - 4ac)",
        "body": "Si $\\Delta > 0$ hay dos raíces reales distintas; si $\\Delta = 0$ hay una raíz real doble; si $\\Delta < 0$ no existen raíces reales.",
        "simple": "El discriminante es el \"termómetro\" dentro de la raíz: positivo significa 2 respuestas, cero significa 1 respuesta repetida y negativo avisa que no hay respuesta en los números reales."
      },
      {
        "title": "Sistemas Lineales 2×2",
        "body": "Representan la intersección de dos rectas en el plano y se resuelven por reducción, sustitución, igualación o Regla de Cramer.",
        "simple": "En sistemas 2×2 buscas un solo par $(x, y)$ que cumpla ambas ecuaciones a la vez: geométricamente es el punto donde se chocan dos rectas."
      }
    ],
    "formulas": [
      {
        "label": "Fórmula General Cuadrática y Propiedades de Vieta",
        "expr": "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\quad ; \\quad x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 \\cdot x_2 = \\frac{c}{a}",
        "note": "Condición indispensable: el coeficiente cuadrático debe cumplir a ≠ 0 y la ecuación debe estar igualada a 0.",
        "simple": "Solo mete los coeficientes $a, b, c$ con todo y su signo en la fórmula general; además, la suma y multiplicación de las dos raíces te dejan comprobarlas sin rehacer la operación."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Resolución Cuadrática",
        "title": "Deducción de la Fórmula General por Completación de Cuadrados",
        "hypothesis": "Sea $a x^2 + b x + c = 0$ con coeficientes reales $a, b, c \\in \\mathbb{R}$ y $a \\neq 0$.",
        "statement": "Si $\\Delta = b^2 - 4ac \\ge 0$, las soluciones reales exactas son $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$; si $\\Delta < 0$, no existen soluciones en $\\mathbb{R}$.",
        "proofSteps": [
          "Como $a \\neq 0$, dividimos toda la ecuación entre $a$ y pasamos $\\frac{c}{a}$ al lado derecho: $x^2 + \\frac{b}{a}x = -\\frac{c}{a}$.",
          "Sumamos $\\left(\\frac{b}{2a}\\right)^2 = \\frac{b^2}{4a^2}$ en ambos miembros para completar un trinomio cuadrado perfecto: $\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}$.",
          "Si $\\Delta = b^2 - 4ac < 0$, el lado derecho es negativo y ningún cuadrado real puede igualarlo. Si $\\Delta \\ge 0$, tomamos raíz cuadrada (recordando $\\sqrt{4a^2} = 2|a|$ absorbibles en $\\pm$): $x + \\frac{b}{2a} = \\pm\\frac{\\sqrt{b^2 - 4ac}}{2a}$.",
          "Despejando $x$ se obtiene $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. $\\blacksquare$"
        ],
        "simple": "La fórmula general no cayó del cielo: viene de juntar $ax^2+bx+c=0$ formando un cuadrado perfecto y despejar la $x$ una vez para siempre."
      }
    ],
    "simpleIntro": "Resolver una ecuación es hallar qué número o pareja de números hacen verdadera una balanza; en Cálculo lo usarás todo el tiempo para hallar cortes con el eje $X$, intersecciones entre curvas y puntos críticos donde $f'(x)=0$.",
    "simplePrereqs": "Basta saber despejar $x$ moviendo operaciones contrarias al otro lado y respetar las reglas de signos.",
    "detailedSimple": [
      "Para una ecuación con $x^2$, intenta primero factorizar porque toma segundos; si no sale rápido, pasa directo a la fórmula general o completa el cuadrado.",
      "La fórmula general siempre funciona y lo que está dentro de la raíz ($b^2 - 4ac$) te avisa cuántas soluciones reales hay antes siquiera de terminar."
    ]
  },
  "methods": [
    {
      "id": "factorizacion-producto-cero",
      "badge": "Forma 1 · Factorización y raíces",
      "title": "Factorización rápida (Producto Cero $A \\cdot B = 0$)",
      "when": "La primera opción en ecuaciones cuadráticas si sus coeficientes son enteros pequeños.",
      "idea": "Si dos cosas multiplicadas dan cero, al menos una debe valer cero; igualas cada paréntesis a cero por separado.",
      "simple": "Si logras partir la cuadrática en dos paréntesis igualados a cero, ya prácticamente terminaste.",
      "steps": [
        "Lleva todo a un lado dejando $= 0$.",
        "Factoriza en $(px + m)(qx + n) = 0$.",
        "Resuelve cada ecuación lineal $px + m = 0$ y $qx + n = 0$."
      ],
      "miniExample": "$2x^2 - 7x + 3 = (2x - 1)(x - 3) = 0 \\implies x = \\frac{1}{2}$ o $x = 3$.",
      "moreExamples": [
        {
          "title": "Cuadrática mónica con producto cero",
          "problem": "Resuelve $x^2 - 5x - 14 = 0$.",
          "steps": [
            "Busca dos números que multipliquen $-14$ y sumen $-5$: $-7$ y $+2$.",
            "Factoriza $(x - 7)(x + 2) = 0$ e iguala cada factor a cero."
          ],
          "result": "$x_1 = 7,\\; x_2 = -2$"
        },
        {
          "title": "Cuadrática incompleta sin término constante",
          "problem": "Resuelve $4x^2 - 12x = 0$.",
          "steps": [
            "Nunca dividas entre $x$; extrae factor común: $4x(x - 3) = 0$.",
            "Iguala ambos factores a $0$: $4x = 0$ o $x - 3 = 0$."
          ],
          "result": "$x_1 = 0,\\; x_2 = 3$"
        }
      ],
      "tags": [
        "algebra",
        "ecuaciones",
        "cuadratica"
      ],
      "solverMethodId": "quadratic"
    },
    {
      "id": "formula-general-tcp",
      "badge": "Forma 2 · Fórmula General / TCP",
      "title": "Fórmula cuadrática universal o completar cuadrados",
      "when": "Cuando la ecuación no factoriza con enteros o las raíces llevan radicales.",
      "idea": "Identifica $(a, b, c)$ y sustituye en $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$, o completa el cuadrado.",
      "simple": "Completar el cuadrado o usar la fórmula general nunca falla, aunque la respuesta lleve raíces cuadradas.",
      "steps": [
        "Ordena como $ax^2 + bx + c = 0$ y lee $a, b, c$ con signo.",
        "Evalúa primero $\\Delta = b^2 - 4ac$.",
        "Aplica $-b \\pm \\sqrt{\\Delta}$ dividido entre $2a$ (o usa $(x+\\frac{b}{2a})^2 = \\frac{\\Delta}{4a^2}$)."
      ],
      "miniExample": "Para $x^2 - 6x + 4 = 0$: $(x-3)^2 = 5 \\implies x = 3 \\pm \\sqrt{5}$.",
      "moreExamples": [
        {
          "title": "Raíces irracionales con fórmula general",
          "problem": "Resuelve $2x^2 - 4x - 1 = 0$.",
          "steps": [
            "Calcula $\\Delta = (-4)^2 - 4(2)(-1) = 16 + 8 = 24$, con $\\sqrt{24} = 2\\sqrt{6}$.",
            "Sustituye: $x = \\frac{4 \\pm 2\\sqrt{6}}{4} = 1 \\pm \\frac{\\sqrt{6}}{2}$."
          ],
          "result": "$x = 1 \\pm \\frac{\\sqrt{6}}{2}$"
        },
        {
          "title": "Completar el cuadrado paso a paso",
          "problem": "Resuelve $x^2 + 8x + 11 = 0$ por TCP.",
          "steps": [
            "Aísla y suma $(8/2)^2 = 16$ en ambos lados: $(x + 4)^2 = -11 + 16 = 5$.",
            "Toma raíz cuadrada: $x + 4 = \\pm\\sqrt{5}$."
          ],
          "result": "$x = -4 \\pm \\sqrt{5}$"
        }
      ],
      "tags": [
        "algebra",
        "ecuaciones",
        "cuadratica",
        "tcp"
      ],
      "solverMethodId": "quadratic"
    },
    {
      "id": "sistemas-2x2",
      "badge": "Forma 3 · Sistemas 2×2",
      "title": "Reducción (Eliminación), Sustitución, Igualación y Cramer",
      "when": "Para sistemas de dos ecuaciones lineales con dos incógnitas.",
      "idea": "Reducción elimina una letra sumando ecuaciones; Sustitución despeja una y la mete en la otra; Cramer usa determinantes $2\\times 2$ en un paso.",
      "simple": "Elige sustitución si ves una $x$ o $y$ solita, reducción si ves números opuestos para cancelar sumando, o determinantes si quieres fórmula directa.",
      "steps": [
        "Reducción: iguala los coeficientes de una letra con signos opuestos y suma verticalmente.",
        "Sustitución: si una letra tiene coeficiente $1$ o $-1$, despéjala e insértala en la otra ecuación.",
        "Cramer: calcula $D = a_1 b_2 - a_2 b_1$ y halla $x = D_x / D$, $y = D_y / D$."
      ],
      "miniExample": "Con $3x+2y=16, 5x-2y=8$, sumar directo da $8x = 24 \\implies x=3$.",
      "moreExamples": [
        {
          "title": "Eliminación (Reducción) rápida",
          "problem": "Resuelve $\\begin{cases} 2x + 3y = 13 \\\\ 4x - 3y = 5 \\end{cases}$.",
          "steps": [
            "Suma ambas ecuaciones directamente para eliminar $y$: $6x = 18 \\Rightarrow x = 3$.",
            "Sustituye $x = 3$ en la primera: $6 + 3y = 13 \\Rightarrow y = \\frac{7}{3}$."
          ],
          "result": "$(3,\\; \\tfrac{7}{3})$"
        },
        {
          "title": "Regla de Cramer con determinantes",
          "problem": "Resuelve $\\begin{cases} 3x + y = 7 \\\\ x - 2y = -7 \\end{cases}$.",
          "steps": [
            "$D = 3(-2) - 1(1) = -7$, $D_x = 7(-2) - 1(-7) = -7$, $D_y = 3(-7) - 7(1) = -28$.",
            "Divide: $x = \\frac{-7}{-7} = 1$ y $y = \\frac{-28}{-7} = 4$."
          ],
          "result": "$(1,\\; 4)$"
        }
      ],
      "tags": [
        "algebra",
        "ecuaciones",
        "sistemas",
        "cramer"
      ],
      "solverMethodId": "system2x2"
    },
    {
      "id": "verificacion-vieta",
      "badge": "Forma 4 · Verificación Vieta / Gráfica",
      "title": "Comprobación instantánea con suma/producto y vértice",
      "when": "Para asegurarte al 100% de tus raíces en cualquier examen.",
      "idea": "Comprueba $x_1 + x_2 = -b/a$ y $x_1 \\cdot x_2 = c/a$ en segundos.",
      "simple": "Sumar y multiplicar tus respuestas y compararlas con los números originales es el detector de errores más rápido que existe.",
      "steps": [
        "Suma tus dos soluciones y verifica que igualen a $-b/a$.",
        "Multiplícalas y verifica que igualen a $c/a$."
      ],
      "miniExample": "Para $2x^2 - 7x + 3$: $\\frac{1}{2} + 3 = \\frac{7}{2} = -(-7)/2$ y $\\frac{1}{2}\\cdot 3 = \\frac{3}{2}$. ¡Exacto!",
      "moreExamples": [
        {
          "title": "Comprobación instantánea con Vieta",
          "problem": "Verifica si $x_1 = 3$ y $x_2 = -\\frac{1}{2}$ son raíces de $2x^2 - 5x - 3 = 0$.",
          "steps": [
            "Suma teórica $-\\frac{b}{a} = \\frac{5}{2}$; suma real: $3 + (-\\frac{1}{2}) = \\frac{5}{2}$ (coincide).",
            "Producto teórico $\\frac{c}{a} = -\\frac{3}{2}$; producto real: $3(-\\frac{1}{2}) = -\\frac{3}{2}$ (coincide)."
          ],
          "result": "Confirmado por Vieta"
        },
        {
          "title": "Ubicación del vértice desde las raíces",
          "problem": "Halla el vértice de $f(x) = x^2 - 6x + 5$ sabiendo que sus raíces son $1$ y $5$.",
          "steps": [
            "Por simetría de la parábola, la abscisa del vértice es el punto medio: $x_v = \\frac{1 + 5}{2} = 3$.",
            "Evalúa $f(3) = 9 - 18 + 5 = -4$."
          ],
          "result": "$V(3,\\; -4)$"
        }
      ],
      "tags": [
        "algebra",
        "ecuaciones",
        "vieta"
      ],
      "solverMethodId": "linear"
    },
    {
      "id": "completar-cuadrado-vieta",
      "badge": "Forma 5 · Completar cuadrados (TCP)",
      "title": "Completar el cuadrado perfecto y relaciones de Vieta",
      "when": "Cuando necesitas la forma vértice $a(x - h)^2 + k$, deducir la fórmula general o comprobar raíces al instante.",
      "idea": "Suma $(b/2a)^2$ en ambos lados para encerrar a $x$ dentro de un solo cuadrado $(x + h)^2 = k$; luego valida con $x_1 + x_2 = -b/a$ y $x_1 x_2 = c/a$.",
      "simple": "Es armar un trinomio cuadrado perfecto a propósito para poder sacar raíz cuadrada y despejar $x$ de un golpe.",
      "steps": [
        "Divide la ecuación entre $a$ y pasa el término independiente al otro lado.",
        "Suma la mitad del coeficiente lineal al cuadrado en ambos lados.",
        "Saca raíz cuadrada con $\\pm$ y verifica suma y producto con Vieta."
      ],
      "miniExample": "$x^2 - 6x + 5 = 0 \\Rightarrow x^2 - 6x + 9 = 4 \\Rightarrow (x - 3)^2 = 4 \\Rightarrow x = 3 \\pm 2 \\Rightarrow x_1 = 5,\\; x_2 = 1$.",
      "moreExamples": [
        {
          "title": "Ecuación con raíces irracionales",
          "problem": "Resuelve $x^2 + 4x - 2 = 0$ completando cuadrados.",
          "steps": [
            "Pasamos el $-2$ y sumamos $(4/2)^2 = 4$: $x^2 + 4x + 4 = 2 + 4 = 6$.",
            "Factorizamos y sacamos raíz: $(x + 2)^2 = 6 \\implies x = -2 \\pm \\sqrt{6}$."
          ],
          "result": "$x = -2 \\pm \\sqrt{6}$"
        },
        {
          "title": "Reconstrucción con Vieta",
          "problem": "Forma la ecuación cuadrática mónica cuyas raíces son $x_1 = 4$ y $x_2 = -3$.",
          "steps": [
            "Suma $S = 4 + (-3) = 1$, producto $P = 4(-3) = -12$.",
            "Sustituimos en $x^2 - Sx + P = 0$: $x^2 - x - 12 = 0$."
          ],
          "result": "$x^2 - x - 12 = 0$"
        }
      ],
      "tags": [
        "algebra",
        "ecuaciones",
        "tcp",
        "vieta"
      ],
      "solverMethodId": "quadratic"
    },
    {
      "id": "gauss-matriz-inversa",
      "badge": "Forma 6 · Gauss y matriz inversa",
      "title": "Eliminación gaussiana y matriz inversa ($A^{-1}\\mathbf{b}$) para sistemas",
      "when": "Para sistemas $2\\times 2$ y $3\\times 3$ o cuando necesitas resolver varios sistemas con la misma matriz de coeficientes.",
      "idea": "Escribe la matriz aumentada $[A|\\mathbf{b}]$ y haz ceros debajo de la diagonal (Gauss), o calcula $\\mathbf{x} = A^{-1}\\mathbf{b}$ usando $\\det(A) \\neq 0$.",
      "simple": "Trabajas solo con los números ordenados en una tabla (matriz) sin repetir las letras $x, y$ en cada renglón.",
      "steps": [
        "Escribe el sistema como $A\\mathbf{x} = \\mathbf{b}$ con matriz aumentada $[A|\\mathbf{b}]$.",
        "En Gauss: usa operaciones de fila para hacer $0$ bajo el pivote y sustituye hacia atrás.",
        "Con inversa $2\\times 2$: $A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ y multiplica $A^{-1}\\mathbf{b}$."
      ],
      "miniExample": "Para $\\begin{cases} 2x + y = 8 \\\\ x - y = 1 \\end{cases}$, $\\det(A) = -3$, $A^{-1} = -\\frac{1}{3}\\begin{pmatrix} -1 & -1 \\\\ -1 & 2 \\end{pmatrix}$, así que $\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$.",
      "moreExamples": [
        {
          "title": "Eliminación gaussiana en $2\\times 2$",
          "problem": "Resuelve $\\begin{cases} x + 2y = 7 \\\\ 3x - y = 7 \\end{cases}$ por filas.",
          "steps": [
            "Matriz aumentada: $[1, 2 | 7]$ y $[3, -1 | 7]$. Hacemos $F_2 \\leftarrow F_2 - 3F_1$: queda $[0, -7 | -14]$.",
            "De $-7y = -14$ sale $y = 2$; sustituimos en $F_1$: $x = 7 - 2(2) = 3$."
          ],
          "result": "$(x, y) = (3, 2)$"
        },
        {
          "title": "Verificación de existencia con determinante",
          "problem": "¿Tiene inversa la matriz del sistema $\\begin{cases} 2x - 4y = 6 \\\\ x - 2y = 5 \\end{cases}$?",
          "steps": [
            "Calculamos $\\det(A) = (2)(-2) - (-4)(1) = -4 + 4 = 0$.",
            "Como $\\det(A) = 0$, no existe $A^{-1}$ y las rectas son paralelas (sin solución)."
          ],
          "result": "Sin inversa ($\\det = 0$, incompatible)"
        }
      ],
      "tags": [
        "algebra",
        "sistemas",
        "matrices",
        "gauss"
      ],
      "solverMethodId": "system2x2"
    },
    {
      "id": "desigualdades-signos-valor-absoluto",
      "badge": "Forma 7 · Desigualdades y valor absoluto",
      "title": "Inecuaciones: tabla de signos, parábola y valor absoluto (casos vs. distancia)",
      "when": "Al resolver $x^2 - 4x + 3 > 0$, fracciones $\\frac{x-1}{x+2} \\le 0$ o expresiones con $|x - a| < r$.",
      "idea": "Factoriza y analiza signos por intervalos (cementerio) o interpreta $|x - a| < r$ geométricamente como distancia menor a $r$ desde el centro $a$.",
      "simple": "Para cuadráticas busca dónde se hacen $0$ y revisa si la parábola está arriba o abajo del eje. Para $|x - a| < r$, piensa en un tramo centrado en $a$ de radio $r$.",
      "steps": [
        "Pasa todo a un lado para comparar contra $0$ y factoriza completamente.",
        "Marca los ceros del numerador (incluidos si es $\\le, \\ge$) y del denominador (siempre excluidos).",
        "Evalúa un punto de prueba en cada intervalo o aplica $|u| < r \\iff -r < u < r$ y $|u| > r \\iff u < -r \\text{ o } u > r$."
      ],
      "miniExample": "$|x - 3| \\le 5 \\iff -5 \\le x - 3 \\le 5 \\iff -2 \\le x \\le 8$, es decir $x \\in [-2, 8]$.",
      "moreExamples": [
        {
          "title": "Desigualdad cuadrática por tabla de signos",
          "problem": "Resuelve $x^2 - 5x + 6 < 0$.",
          "steps": [
            "Factorizamos: $(x - 2)(x - 3) < 0$; puntos críticos $x = 2$ y $x = 3$.",
            "Signos en $(-\\infty, 2)$ es $+$, en $(2, 3)$ es $-$, en $(3, \\infty)$ es $+$."
          ],
          "result": "$x \\in (2, 3)$"
        },
        {
          "title": "Valor absoluto con mayor que",
          "problem": "Resuelve $|2x + 1| > 7$.",
          "steps": [
            "Separamos en dos colas: $2x + 1 > 7$ o $2x + 1 < -7$.",
            "Despejamos: $x > 3$ o $x < -4$."
          ],
          "result": "$(-\\infty, -4) \\cup (3, \\infty)$"
        }
      ],
      "tags": [
        "algebra",
        "desigualdades",
        "valor-absoluto"
      ]
    }
  ],
  "examples": [
    {
      "title": "Resolución completa de ecuación cuadrática",
      "problem": "Encuentra las soluciones reales de la ecuación: $$2x^2 - 7x + 3 = 0$$",
      "steps": [
        {
          "title": "Identificar coeficientes y calcular el discriminante",
          "math": "a = 2, \\; b = -7, \\; c = 3 \\Rightarrow \\Delta = (-7)^2 - 4(2)(3) = 49 - 24 = 25",
          "reason": "Como Δ = 25 > 0 y √25 = 5, existen dos soluciones racionales."
        },
        {
          "title": "Sustituir en la fórmula general y hallar x₁, x₂",
          "math": "x = \\frac{7 \\pm 5}{4} \\Rightarrow x_1 = \\frac{12}{4} = 3, \\quad x_2 = \\frac{2}{4} = \\frac{1}{2}",
          "reason": "Nota que -b = -(-7) = +7."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "2*x^2 - 7*x + 3",
        "tangentX": 3
      },
      "simple": "Aplicamos $a=2, b=-7, c=3$ en la fórmula general; como $\\Delta = 25$ es cuadrado perfecto, salen dos soluciones exactas: $3$ y $1/2$.",
      "alternativeMethods": [
        {
          "methodId": "factorizacion-producto-cero",
          "badge": "Método 2 · Factorización directa",
          "title": "Descomposición en $(2x - 1)(x - 3) = 0$",
          "when": "Mucho más rápida cuando el discriminante es cuadrado perfecto.",
          "steps": [
            "Busca dos números que sumen $-7$ y cuyo producto sea $2 \\cdot 3 = 6$: $-6$ y $-1$.",
            "Reescribe: $2x^2 - 6x - x + 3 = 2x(x - 3) - 1(x - 3) = (2x - 1)(x - 3) = 0$.",
            "Iguala cada factor a $0$: $x_1 = \\frac{1}{2}$, $x_2 = 3$."
          ],
          "result": "$x_1 = 3$, $x_2 = \\frac{1}{2}$",
          "simple": "Factorizando salen los dos números en apenas dos líneas."
        },
        {
          "methodId": "verificacion-vieta",
          "badge": "Método 3 · Completando el cuadrado",
          "title": "Dividir entre 2 y formar binomio al cuadrado",
          "when": "Muestra explícitamente la simetría alrededor del vértice $x = 7/4$.",
          "steps": [
            "Divide entre 2: $x^2 - \\frac{7}{2}x = -\\frac{3}{2}$.",
            "Suma $\\left(\\frac{7}{4}\\right)^2 = \\frac{49}{16}$ en ambos lados: $\\left(x - \\frac{7}{4}\\right)^2 = \\frac{25}{16}$.",
            "Saca raíz: $x = \\frac{7}{4} \\pm \\frac{5}{4} \\implies x_1 = 3, \\; x_2 = \\frac{1}{2}$."
          ],
          "result": "$x_1 = 3$, $x_2 = \\frac{1}{2}$",
          "simple": "Aíslas el cuadrado perfecto para despejar $x$ usando una simple raíz cuadrada."
        }
      ],
      "methodId": "formula-general-tcp"
    },
    {
      "title": "Sistema lineal 2×2 resuelto por método de reducción",
      "problem": "Resuelve el sistema de ecuaciones: $$\\begin{cases} 3x + 2y = 16 \\\\ 2x - y = 6 \\end{cases}$$",
      "steps": [
        {
          "title": "Multiplicar la segunda ecuación por 2 para igualar el coeficiente de y",
          "math": "4x - 2y = 12",
          "reason": "Al sumar +2y y -2y se cancelará la variable y."
        },
        {
          "title": "Sumar ambas ecuaciones y despejar x e y",
          "math": "(3x + 2y) + (4x - 2y) = 16 + 12 \\implies 7x = 28 \\implies x = 4 \\quad ; \\quad y = 2(4) - 6 = 2",
          "reason": "Verificamos en la primera ecuación: 3(4) + 2(2) = 12 + 4 = 16."
        }
      ],
      "simple": "Como la primera ecuación tiene $+2y$ y la segunda $-y$, multiplicamos la segunda por $2$ para convertirla en $-2y$; al sumar desaparece la $y$ quedando $7x = 28 \\implies x = 4$, y al regresar obtenemos $y = 2$.",
      "alternativeMethods": [
        {
          "methodId": "sistemas-2x2",
          "badge": "Método 2 · Regla de Cramer (Determinantes 2×2)",
          "title": "Cálculo directo mediante determinantes",
          "when": "Útil cuando el sistema tiene coeficientes que no son fáciles de eliminar o en programas.",
          "steps": [
            "$D = 3(-1) - 2(2) = -3 - 4 = -7$.",
            "$D_x = 16(-1) - 6(2) = -16 - 12 = -28 \\implies x = \\frac{-28}{-7} = 4$.",
            "$D_y = 3(6) - 2(16) = 18 - 32 = -14 \\implies y = \\frac{-14}{-7} = 2$."
          ],
          "result": "$(x, y) = (4, 2)$",
          "simple": "Con Cramer haces tres restas de multiplicaciones en cruz y te da $x$ e $y$ de inmediato sin sustituir nada."
        },
        {
          "methodId": "sistemas-2x2",
          "badge": "Método 3 · Sustitución directa despejando y",
          "title": "Despejar $y = 2x - 6$ en la segunda ecuación",
          "when": "Ideal porque aquí $y$ tiene coeficiente $-1$ y queda sin fracciones.",
          "steps": [
            "De $2x - y = 6$ despeja $y = 2x - 6$.",
            "Sustituye en la primera: $3x + 2(2x - 6) = 16 \\implies 7x - 12 = 16 \\implies 7x = 28 \\implies x = 4$.",
            "Evalúa $y = 2(4) - 6 = 2$."
          ],
          "result": "$(x, y) = (4, 2)$",
          "simple": "Como la $y$ de abajo está sola con signo menos, la despejas en un segundo ($y = 2x - 6$) y la metes en la de arriba."
        }
      ],
      "methodId": "sistemas-2x2"
    },
    {
      "title": "Ecuación cuadrática con raíz doble (Δ = 0)",
      "problem": "Resuelve $9x^2 - 12x + 4 = 0$ e interpreta geométricamente el discriminante.",
      "steps": [
        {
          "title": "Evaluar el discriminante Δ = b² - 4ac",
          "math": "\\Delta = (-12)^2 - 4(9)(4) = 144 - 144 = 0",
          "reason": "Cuando Δ = 0, el trinomio es un cuadrado perfecto y tiene una única raíz real de multiplicidad 2."
        },
        {
          "title": "Factorizar como binomio al cuadrado",
          "math": "(3x - 2)^2 = 0 \\implies x = \\frac{2}{3}",
          "reason": "La parábola y = 9x² - 12x + 4 es tangente al eje X exactamente en x = 2/3."
        }
      ],
      "graphPayload": {
        "kind": "derivative",
        "expr": "9*x^2 - 12*x + 4",
        "tangentX": 0.6667,
        "showDerivative": true
      },
      "simple": "El discriminante da exactamente $0$, señal de que toda la cuadrática es un binomio al cuadrado perfecto $(3x-2)^2=0$. Su parábola apenas besa al eje $X$ en un único punto ($x=2/3$) sin cruzarlo hacia abajo.",
      "alternativeMethods": [
        {
          "methodId": "formula-general-tcp",
          "badge": "Método 2 · Fórmula cuadrática directa",
          "title": "Usar $x = \\frac{-b \\pm \\sqrt{0}}{2a}$ cuando no ves el TCP a ojo",
          "when": "Para comprobar en segundos sin factorizar.",
          "steps": [
            "Sustituye $a=9, b=-12, c=4$: $x = \\frac{12 \\pm \\sqrt{(-12)^2 - 4(9)(4)}}{2(9)} = \\frac{12 \\pm 0}{18} = \\frac{2}{3}$.",
            "Vértice coincide en $x = -b/(2a) = 12/18 = 2/3$ con altura $f(2/3) = 0$."
          ],
          "result": "$x = \\frac{2}{3}$ (raíz doble)",
          "simple": "Cuando lo de adentro de la raíz da $0$, las dos soluciones $\\pm$ se colapsan en un solo punto que coincide justo con el vértice $-b/(2a)$."
        }
      ],
      "methodId": "factorizacion-producto-cero"
    }
  ],
  "commonMistakes": [
    {
      "title": "Olvidar cambiar el signo de b cuando b es negativo",
      "wrong": "En $x^2 - 6x + 5 = 0$, escribir $x = \\frac{-6 \\pm \\sqrt{\\Delta}}{2}$",
      "right": "Como $b = -6$, entonces $-b = -(-6) = +6$, por lo que $x = \\frac{6 \\pm \\sqrt{\\Delta}}{2}$",
      "advice": "Sustituye siempre $b$ entre paréntesis tanto en $-(b)$ como en $(b)^2$.",
      "simple": "Como la fórmula dice $-b$, si $b$ ya es negativo (ej. $-7$), entonces $-(-7)$ se vuelve $+7$ positivo al frente.",
      "methodId": "todos"
    }
  ],
  "exercises": [
    {
      "id": "alg-3-ex1",
      "level": "basico",
      "statement": "Resuelve la ecuación lineal y halla el valor de $x$: $5(x - 2) + 3 = 2x + 8$",
      "answer": "5",
      "alternatives": [
        "5",
        "x=5"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Al expandir $5x - 10 + 3 = 2x + 8$ se obtiene $3x = 15$, de donde $x = 5$.",
      "reviewTip": "Aplica primero la propiedad distributiva $5(x-2) = 5x - 10$ y agrupa las $x$ en el miembro izquierdo.",
      "hints": [
        "Primero aplica la propiedad distributiva en el miembro izquierdo: $5(x - 2) = 5x - 10$.",
        "La ecuación queda $5x - 7 = 2x + 8$. Pasa los términos con $x$ a la izquierda y los números a la derecha.",
        "Resuelve $3x = 15$."
      ],
      "solutionSteps": [
        "Expansión: $5x - 10 + 3 = 2x + 8 \\Rightarrow 5x - 7 = 2x + 8$.",
        "Transposición: $5x - 2x = 8 + 7 \\Rightarrow 3x = 15 \\Rightarrow x = 5$."
      ],
      "methodId": "factorizacion-producto-cero",
      "hintsByMethod": {
        "factorizacion-producto-cero": [
          "Primero aplica la propiedad distributiva en el miembro izquierdo: $5(x - 2) = 5x - 10$.",
          "La ecuación queda $5x - 7 = 2x + 8$. Pasa los términos con $x$ a la izquierda y los números a la derecha.",
          "Resuelve $3x = 15$."
        ],
        "formula-general-tcp": [
          "Usando el enfoque **Fórmula cuadrática universal o completar cuadrados**: Ordena como $ax^2 + bx + c = 0$ y lee $a, b, c$ con signo.",
          "La ecuación queda $5x - 7 = 2x + 8$. Pasa los términos con $x$ a la izquierda y los números a la derecha.",
          "Resuelve $3x = 15$."
        ],
        "desigualdades-signos-valor-absoluto": [
          "Enfoque alternativo (**Desigualdades y valor absoluto**): Pasa todo a un lado para comparar contra $0$ y factoriza completamente.",
          "La ecuación queda $5x - 7 = 2x + 8$. Pasa los términos con $x$ a la izquierda y los números a la derecha.",
          "Resuelve $3x = 15$."
        ]
      }
    },
    {
      "id": "alg-3-ex2",
      "level": "intermedio",
      "statement": "Halla las dos raíces reales de la ecuación cuadrática (sepáralas por coma): $x^2 - 8x + 15 = 0$",
      "answer": "3, 5",
      "alternatives": [
        "3, 5",
        "5, 3"
      ],
      "placeholder": "Ej: 3, 5",
      "whyCorrect": "Al factorizar $(x - 3)(x - 5) = 0$, las raíces que anulan cada factor son $x_1 = 3$ y $x_2 = 5$.",
      "reviewTip": "Factoriza el trinomio en $(x - 3)(x - 5) = 0$ e iguala cada factor a cero.",
      "hints": [
        "Puedes factorizar buscando dos números que sumados den $-8$ y multiplicados den $15$, o usar la fórmula general.",
        "Los números $-3$ y $-5$ cumplen $(-3) + (-5) = -8$ y $(-3)(-5) = 15$.",
        "Iguala cada factor a cero: $(x - 3)(x - 5) = 0$."
      ],
      "solutionSteps": [
        "Factorización: $x^2 - 8x + 15 = (x - 3)(x - 5) = 0$.",
        "Raíces: $x_1 = 3$ y $x_2 = 5$."
      ],
      "methodId": "factorizacion-producto-cero",
      "hintsByMethod": {
        "factorizacion-producto-cero": [
          "Puedes factorizar buscando dos números que sumados den $-8$ y multiplicados den $15$, o usar la fórmula general.",
          "Los números $-3$ y $-5$ cumplen $(-3) + (-5) = -8$ y $(-3)(-5) = 15$.",
          "Iguala cada factor a cero: $(x - 3)(x - 5) = 0$."
        ],
        "formula-general-tcp": [
          "Usando el enfoque **Fórmula cuadrática universal o completar cuadrados**: Ordena como $ax^2 + bx + c = 0$ y lee $a, b, c$ con signo.",
          "Los números $-3$ y $-5$ cumplen $(-3) + (-5) = -8$ y $(-3)(-5) = 15$.",
          "Iguala cada factor a cero: $(x - 3)(x - 5) = 0$."
        ]
      }
    },
    {
      "id": "alg-3-ex3",
      "level": "avanzado",
      "statement": "Resuelve el sistema de ecuaciones $2\\times 2$ e indica el par ordenado $(x, y)$: $2x + y = 11$ y $3x - y = 9$",
      "answer": "(4, 3)",
      "alternatives": [
        "4, 3",
        "(4,3)"
      ],
      "placeholder": "Ej: (4, 3)",
      "whyCorrect": "Sumando ambas ecuaciones se cancela $y$, dando $5x = 20 \\Rightarrow x = 4$, y al sustituir se obtiene $y = 3$.",
      "reviewTip": "Suma ambas ecuaciones verticalmente para eliminar $y$ y despejar $x$.",
      "hints": [
        "Observa que la incógnita $y$ tiene coeficientes $+1$ y $-1$ en las dos ecuaciones.",
        "Suma miembro a miembro ambas ecuaciones para eliminar $y$: $(2x + 3x) + (y - y) = 11 + 9$.",
        "Obtendrás $5x = 20$. Halla $x$ y sustitúyelo en $2x + y = 11$ para hallar $y$."
      ],
      "solutionSteps": [
        "Método de reducción: $(2x + y) + (3x - y) = 11 + 9 \\Rightarrow 5x = 20 \\Rightarrow x = 4$.",
        "Sustitución: $2(4) + y = 11 \\Rightarrow y = 3$. Solución: $(4, 3)$."
      ],
      "methodId": "sistemas-2x2",
      "hintsByMethod": {
        "sistemas-2x2": [
          "Observa que la incógnita $y$ tiene coeficientes $+1$ y $-1$ en las dos ecuaciones.",
          "Suma miembro a miembro ambas ecuaciones para eliminar $y$: $(2x + 3x) + (y - y) = 11 + 9$.",
          "Obtendrás $5x = 20$. Halla $x$ y sustitúyelo en $2x + y = 11$ para hallar $y$."
        ],
        "factorizacion-producto-cero": [
          "Usando el enfoque **Factorización rápida (Producto Cero $A \\cdot B = 0$)**: Lleva todo a un lado dejando $= 0$.",
          "Suma miembro a miembro ambas ecuaciones para eliminar $y$: $(2x + 3x) + (y - y) = 11 + 9$.",
          "Obtendrás $5x = 20$. Halla $x$ y sustitúyelo en $2x + y = 11$ para hallar $y$."
        ],
        "formula-general-tcp": [
          "Enfoque alternativo (**Fórmula General / TCP**): Ordena como $ax^2 + bx + c = 0$ y lee $a, b, c$ con signo.",
          "Suma miembro a miembro ambas ecuaciones para eliminar $y$: $(2x + 3x) + (y - y) = 11 + 9$.",
          "Obtendrás $5x = 20$. Halla $x$ y sustitúyelo en $2x + y = 11$ para hallar $y$."
        ]
      }
    },
    {
      "id": "alg-3-ex4",
      "level": "basico",
      "statement": "Un boleto de tren rápido más un pase de equipaje cuesta $420$ pesos en total. Si el boleto cuesta $180$ pesos más que el pase de equipaje, ¿cuál es el precio del boleto en pesos?",
      "answer": "300",
      "alternatives": [
        "300"
      ],
      "placeholder": "Precio en pesos...",
      "whyCorrect": "Del sistema $b + e = 420$ y $b - e = 180$, al sumar ambas ecuaciones resulta $2b = 600$, de donde $b = 300$ pesos (y el pase $120$ pesos).",
      "reviewTip": "Traduce cada condición del enunciado a una ecuación con dos incógnitas y suma las ecuaciones para eliminar $e$.",
      "hints": [
        "Llama $b$ al boleto y $e$ al equipaje: $b + e = 420$ y $b - e = 180$.",
        "Suma ambas ecuaciones término a término: $(b + b) + (e - e) = 420 + 180$.",
        "Divide $600$ entre $2$."
      ],
      "solutionSteps": [
        "Sistema: $b + e = 420$ y $b - e = 180$.",
        "Sumando: $2b = 600 \\Rightarrow b = 300$ pesos."
      ],
      "methodId": "verificacion-vieta",
      "hintsByMethod": {
        "verificacion-vieta": [
          "Llama $b$ al boleto y $e$ al equipaje: $b + e = 420$ y $b - e = 180$.",
          "Suma ambas ecuaciones término a término: $(b + b) + (e - e) = 420 + 180$.",
          "Divide $600$ entre $2$."
        ],
        "factorizacion-producto-cero": [
          "Usando el enfoque **Factorización rápida (Producto Cero $A \\cdot B = 0$)**: Lleva todo a un lado dejando $= 0$.",
          "Suma ambas ecuaciones término a término: $(b + b) + (e - e) = 420 + 180$.",
          "Divide $600$ entre $2$."
        ],
        "sistemas-2x2": [
          "Enfoque alternativo (**Sistemas 2×2**): Reducción: iguala los coeficientes de una letra con signos opuestos y suma verticalmente.",
          "Suma ambas ecuaciones término a término: $(b + b) + (e - e) = 420 + 180$.",
          "Divide $600$ entre $2$."
        ]
      }
    },
    {
      "id": "alg-3-ex5",
      "level": "avanzado",
      "statement": "Un dron agrícola delimita un terreno rectangular cuyo perímetro es $34\\text{ m}$ y cuya área es $60\\text{ m}^2$. Calcula la longitud en metros del lado más largo del terreno.",
      "answer": "12",
      "alternatives": [
        "12"
      ],
      "placeholder": "Lado mayor en metros...",
      "whyCorrect": "Si el semiperímetro es $L + A = 17$ y $LA = 60$, los lados cumplen $t^2 - 17t + 60 = (t - 12)(t - 5) = 0$; el lado mayor mide $12\\text{ m}$.",
      "reviewTip": "De $2L + 2A = P$ despeja $A = \\frac{P}{2} - L$ y sustituye en el área para formar una cuadrática.",
      "hints": [
        "Divide el perímetro entre $2$: $L + A = 17$, así que $A = 17 - L$.",
        "Sustituye en el área: $L(17 - L) = 60 \\Rightarrow L^2 - 17L + 60 = 0$.",
        "Busca dos números que sumen $17$ y multipliquen $60$."
      ],
      "solutionSteps": [
        "De $2(L + A) = 34$ tenemos $A = 17 - L$.",
        "Área: $L(17 - L) = 60 \\Rightarrow L^2 - 17L + 60 = 0 \\Rightarrow (L - 12)(L - 5) = 0$.",
        "Los lados miden $12\\text{ m}$ y $5\\text{ m}$; el lado más largo es $12$."
      ],
      "methodId": "factorizacion-producto-cero",
      "hintsByMethod": {
        "factorizacion-producto-cero": [
          "Divide el perímetro entre $2$: $L + A = 17$, así que $A = 17 - L$.",
          "Sustituye en el área: $L(17 - L) = 60 \\Rightarrow L^2 - 17L + 60 = 0$.",
          "Busca dos números que sumen $17$ y multipliquen $60$."
        ],
        "formula-general-tcp": [
          "Usando el enfoque **Fórmula cuadrática universal o completar cuadrados**: Ordena como $ax^2 + bx + c = 0$ y lee $a, b, c$ con signo.",
          "Sustituye en el área: $L(17 - L) = 60 \\Rightarrow L^2 - 17L + 60 = 0$.",
          "Busca dos números que sumen $17$ y multipliquen $60$."
        ],
        "verificacion-vieta": [
          "Enfoque alternativo (**Verificación Vieta / Gráfica**): Suma tus dos soluciones y verifica que igualen a $-b/a$.",
          "Sustituye en el área: $L(17 - L) = 60 \\Rightarrow L^2 - 17L + 60 = 0$.",
          "Busca dos números que sumen $17$ y multipliquen $60$."
        ]
      }
    },
    {
      "id": "alg-3-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Resuelve para $x$: $$4(2x - 3) - 5 = 3x + 13$$",
      "answer": "6",
      "alternatives": [
        "6",
        "x=6"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Al expandir queda $8x - 17 = 3x + 13$; restando $3x$ y sumando $17$ se obtiene $5x = 30$, de donde $x = 6$.",
      "reviewTip": "Distribuye el $4$ sobre ambos términos del paréntesis ($8x - 12$), combina $-12 - 5 = -17$ y agrupa las $x$ en un mismo lado.",
      "hints": [
        "Aplica la propiedad distributiva en el lado izquierdo: $4(2x - 3) = 8x - 12$.",
        "Agrupa las constantes del lado izquierdo: $8x - 17 = 3x + 13$.",
        "Pasa $3x$ restando a la izquierda y $-17$ sumando a la derecha: $5x = 30$, y despeja $x$."
      ],
      "solutionSteps": [
        "Distribuimos el paréntesis: $8x - 12 - 5 = 3x + 13 \\implies 8x - 17 = 3x + 13$.",
        "Agrupamos términos semejantes: $8x - 3x = 13 + 17 \\implies 5x = 30$.",
        "Dividimos entre $5$: $x = \\frac{30}{5} = 6$."
      ],
      "methodId": "factorizacion-producto-cero",
      "hintsByMethod": {
        "factorizacion-producto-cero": [
          "Aplica la propiedad distributiva en el lado izquierdo: $4(2x - 3) = 8x - 12$.",
          "Agrupa las constantes del lado izquierdo: $8x - 17 = 3x + 13$.",
          "Pasa $3x$ restando a la izquierda y $-17$ sumando a la derecha: $5x = 30$, y despeja $x$."
        ],
        "verificacion-vieta": [
          "Lleva todos los términos al primer miembro: $8x - 17 - 3x - 13 = 0 \\implies 5x - 30 = 0$.",
          "Factoriza el coeficiente principal: $5(x - 6) = 0$, de donde $x = 6$.",
          "Comprueba sustituyendo en la ecuación original: $4(12 - 3) - 5 = 31$ y $3(6) + 13 = 31$."
        ]
      }
    },
    {
      "id": "alg-3-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Resuelve para $x$ e indica únicamente la raíz positiva: $$2x^2 - 5x - 12 = 0$$",
      "answer": "4",
      "alternatives": [
        "4",
        "x=4"
      ],
      "placeholder": "Raíz positiva de x...",
      "whyCorrect": "Con $\\Delta = (-5)^2 - 4(2)(-12) = 121$, la fórmula general da $x = \\frac{5 \\pm 11}{4}$, cuyas raíces son $x_1 = 4$ y $x_2 = -\\frac{3}{2}$; la positiva es $4$.",
      "reviewTip": "Verifica el signo del discriminante: $-4(2)(-12) = +96$, por lo que $\\Delta = 25 + 96 = 121$ y $\\sqrt{\\Delta} = 11$.",
      "hints": [
        "Identifica $a = 2$, $b = -5$ y $c = -12$ y calcula el discriminante $\\Delta = b^2 - 4ac$.",
        "Como $\\Delta = 25 + 96 = 121$, su raíz es $\\sqrt{121} = 11$.",
        "Aplica $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{5 \\pm 11}{4}$ y elige la solución positiva."
      ],
      "solutionSteps": [
        "Calculamos el discriminante: $\\Delta = (-5)^2 - 4(2)(-12) = 25 + 96 = 121$.",
        "Aplicamos la fórmula general: $x = \\frac{5 \\pm \\sqrt{121}}{2(2)} = \\frac{5 \\pm 11}{4}$.",
        "Obtenemos $x_1 = \\frac{16}{4} = 4$ y $x_2 = \\frac{-6}{4} = -\\frac{3}{2}$; la raíz positiva es $x = 4$."
      ],
      "methodId": "formula-general-tcp",
      "hintsByMethod": {
        "formula-general-tcp": [
          "Identifica $a = 2$, $b = -5$ y $c = -12$ y calcula el discriminante $\\Delta = b^2 - 4ac$.",
          "Como $\\Delta = 25 + 96 = 121$, su raíz es $\\sqrt{121} = 11$.",
          "Aplica $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{5 \\pm 11}{4}$ y elige la solución positiva."
        ],
        "factorizacion-producto-cero": [
          "Multiplica $ac = 2(-12) = -24$ y busca dos números que sumen $-5$: $-8$ y $+3$.",
          "Reescribe y agrupa: $2x^2 - 8x + 3x - 12 = 2x(x - 4) + 3(x - 4) = (2x + 3)(x - 4) = 0$.",
          "Iguala cada factor a cero: $x = -\\frac{3}{2}$ o $x = 4$; la raíz positiva es $4$."
        ]
      }
    },
    {
      "id": "alg-3-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Resuelve el sistema lineal y calcula $x + y$: $$\\begin{cases} 3x + 2y = 19 \\\\ 5x - 4y = 17 \\end{cases}$$",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Valor de x + y...",
      "whyCorrect": "Multiplicando la primera ecuación por $2$ y sumándola a la segunda resulta $11x = 55 \\implies x = 5$; sustituyendo se obtiene $y = 2$, y $x + y = 7$.",
      "reviewTip": "Multiplica todos los términos de la primera ecuación (incluido el $19$) por $2$ para cancelar $+4y$ con $-4y$, y recuerda sumar $x + y$ al final.",
      "hints": [
        "Multiplica la primera ecuación por $2$ para igualar los coeficientes de $y$: $6x + 4y = 38$.",
        "Suma término a término $(6x + 4y) + (5x - 4y) = 38 + 17$ para obtener $11x = 55$ y despejar $x = 5$.",
        "Sustituye $x = 5$ en $3x + 2y = 19$ para hallar $y = 2$, y finalmente calcula $x + y$."
      ],
      "solutionSteps": [
        "Multiplicamos la primera ecuación por $2$: $6x + 4y = 38$.",
        "Sumamos con la segunda ecuación $5x - 4y = 17$: $11x = 55 \\implies x = 5$.",
        "Sustituimos $x = 5$ en $3(5) + 2y = 19 \\implies 2y = 4 \\implies y = 2$; por tanto, $x + y = 5 + 2 = 7$."
      ],
      "methodId": "sistemas-2x2",
      "hintsByMethod": {
        "sistemas-2x2": [
          "Multiplica la primera ecuación por $2$ para igualar los coeficientes de $y$: $6x + 4y = 38$.",
          "Suma término a término $(6x + 4y) + (5x - 4y) = 38 + 17$ para obtener $11x = 55$ y despejar $x = 5$.",
          "Sustituye $x = 5$ en $3x + 2y = 19$ para hallar $y = 2$, y finalmente calcula $x + y$."
        ],
        "gauss-matriz-inversa": [
          "Calcula el determinante del sistema: $\\Delta = (3)(-4) - (2)(5) = -12 - 10 = -22$.",
          "Calcula $\\Delta_x = (19)(-4) - (2)(17) = -110$ y $\\Delta_y = (3)(17) - (19)(5) = -44$.",
          "Divide por $\\Delta$: $x = \\frac{-110}{-22} = 5$, $y = \\frac{-44}{-22} = 2$, luego $x + y = 7$."
        ]
      }
    },
    {
      "id": "alg-3-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "verificacion-vieta",
      "statement": "Si $r_1$ y $r_2$ son las dos raíces reales de la ecuación cuadrática $$2x^2 - 7x + 4 = 0$$ calcula el valor exacto de $r_1^2 + r_2^2$ usando las relaciones de Vieta.",
      "answer": "33/4",
      "alternatives": [
        "33/4",
        "8.25"
      ],
      "placeholder": "Fracción irreducible (ej. 33/4)...",
      "whyCorrect": "Por las fórmulas de Vieta, $r_1 + r_2 = \\frac{7}{2}$ y $r_1 r_2 = \\frac{4}{2} = 2$ (con $\\Delta = 49 - 32 = 17 > 0$). Usando $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2$, resulta $\\frac{49}{4} - 4 = \\frac{33}{4}$.",
      "reviewTip": "Para sumas simétricas de raíces ($r_1^2 + r_2^2$, $\\frac{1}{r_1} + \\frac{1}{r_2}$) expresa todo en términos de $S = r_1 + r_2 = -\\frac{b}{a}$ y $P = r_1 r_2 = \\frac{c}{a}$.",
      "hints": [
        "Verifica que las raíces son reales: $\\Delta = (-7)^2 - 4(2)(4) = 17 > 0$.",
        "Aplica Vieta: $r_1 + r_2 = -\\frac{-7}{2} = \\frac{7}{2}$ y $r_1 r_2 = \\frac{4}{2} = 2$.",
        "Usa la identidad $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2$ y sustituye."
      ],
      "solutionSteps": [
        "Comprobamos la existencia de raíces reales: $\\Delta = (-7)^2 - 4(2)(4) = 49 - 32 = 17 > 0$.",
        "Aplicamos las relaciones de Vieta para $ax^2 + bx + c = 0$: $r_1 + r_2 = -\\frac{b}{a} = \\frac{7}{2}$ y $r_1 r_2 = \\frac{c}{a} = \\frac{4}{2} = 2$.",
        "Expresamos la suma de cuadrados: $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2 = \\left(\\frac{7}{2}\\right)^2 - 2(2) = \\frac{49}{4} - \\frac{16}{4} = \\frac{33}{4} \\implies \\therefore\\; \\frac{33}{4} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "verificacion-vieta": [
          "Verifica que las raíces son reales: $\\Delta = (-7)^2 - 4(2)(4) = 17 > 0$.",
          "Aplica Vieta: $r_1 + r_2 = -\\frac{-7}{2} = \\frac{7}{2}$ y $r_1 r_2 = \\frac{4}{2} = 2$.",
          "Usa la identidad $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2$ y sustituye."
        ],
        "formula-general-tcp": [
          "Las raíces por fórmula general son $r_{1,2} = \\frac{7 \\pm \\sqrt{17}}{4}$.",
          "Eleva cada una al cuadrado: $r_1^2 = \\frac{49 + 14\\sqrt{17} + 17}{16}$ y $r_2^2 = \\frac{49 - 14\\sqrt{17} + 17}{16}$.",
          "Al sumar, los términos con $\\sqrt{17}$ se cancelan: $r_1^2 + r_2^2 = \\frac{132}{16} = \\frac{33}{4}$."
        ]
      }
    },
    {
      "id": "alg-3-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "factorizacion-producto-cero",
      "statement": "Resuelve en $\\mathbb{R}$ la ecuación con radical (usando $\\implies$ al elevar al cuadrado y comprobando el dominio para descartar raíces extrañas): $$\\sqrt{4x + 5} - x = 0$$",
      "answer": "5",
      "alternatives": [
        "5",
        "x = 5"
      ],
      "placeholder": "Solución real exacta de x...",
      "whyCorrect": "Aislando el radical, $\\sqrt{4x + 5} = x$ exige $x \\ge 0$. Al elevar al cuadrado ($\\implies$), $4x + 5 = x^2 \\iff (x - 5)(x + 1) = 0$. Se descarta $x = -1$ ($\\because \\sqrt{1} - (-1) = 2 \\neq 0$) y solo queda $x = 5$.",
      "reviewTip": "Aísla siempre el radical antes de elevar al cuadrado, usa $\\implies$ en ese paso y verifica cada candidato en la ecuación original.",
      "hints": [
        "Aísla la raíz: $\\sqrt{4x + 5} = x$, lo que impone $4x + 5 \\ge 0$ y $x \\ge 0$.",
        "Eleva ambos lados al cuadrado usando $\\implies$: $4x + 5 = x^2 \\iff x^2 - 4x - 5 = 0$.",
        "Factoriza $(x - 5)(x + 1) = 0$ y comprueba cuál candidato satisface $\\sqrt{4x + 5} - x = 0$."
      ],
      "solutionSteps": [
        "Aislamos el radical y declaramos restricciones: $\\sqrt{4x + 5} = x$, lo que exige $4x + 5 \\ge 0$ y $x \\ge 0$.",
        "Elevamos al cuadrado con implicación simple: $\\sqrt{4x + 5} = x \\implies 4x + 5 = x^2 \\iff x^2 - 4x - 5 = 0$.",
        "Factorizamos por producto cero: $(x - 5)(x + 1) = 0 \\iff x = 5 \\lor x = -1$.",
        "Comprobamos en la ecuación original: $x = -1$ es extraña ($\\because \\sqrt{1} - (-1) = 2 \\neq 0$); $x = 5$ verifica ($\\because \\sqrt{25} - 5 = 0$) $\\implies \\therefore\\; x = 5 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "factorizacion-producto-cero": [
          "Aísla la raíz: $\\sqrt{4x + 5} = x$, lo que impone $4x + 5 \\ge 0$ y $x \\ge 0$.",
          "Eleva ambos lados al cuadrado usando $\\implies$: $4x + 5 = x^2 \\iff x^2 - 4x - 5 = 0$.",
          "Factoriza $(x - 5)(x + 1) = 0$ y comprueba cuál candidato satisface $\\sqrt{4x + 5} - x = 0$."
        ],
        "completar-cuadrado-vieta": [
          "Con $x \\ge 0$, eleva al cuadrado: $x^2 - 4x = 5$.",
          "Completa el cuadrado sumando $4$: $(x - 2)^2 = 9 \\iff x - 2 = \\pm 3 \\iff x = 5 \\lor x = -1$.",
          "Filtra con la restricción $x \\ge 0$ y comprueba $x = 5$ en la ecuación original."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuántas soluciones reales tiene la ecuación cuadrática $x^2 + 4x + 5 = 0$?",
      "options": [
        "Ninguna solución real (dos raíces complejas)",
        "Dos soluciones reales distintas",
        "Una única solución real doble",
        "Infinitas soluciones"
      ],
      "correctIndex": 0,
      "explanation": "Su discriminante es $\\Delta = 4^2 - 4(1)(5) = 16 - 20 = -4 < 0$, por lo que no corta al eje real $X$.",
      "methodId": "factorizacion-producto-cero"
    },
    {
      "methodId": "completar-cuadrado-vieta",
      "question": "Al completar el cuadrado en $x^2 - 6x + 5 = 0$, ¿qué forma equivalente se obtiene?",
      "options": [
        "$(x - 3)^2 = 14$",
        "$(x - 3)^2 = 4$",
        "$(x - 6)^2 = 31$",
        "$(x + 3)^2 = 4$"
      ],
      "correctIndex": 1,
      "explanation": "Pasamos $-5$ a la derecha y sumamos $(6/2)^2 = 9$ en ambos miembros: $x^2 - 6x + 9 = -5 + 9 = 4$, es decir $(x - 3)^2 = 4$."
    },
    {
      "methodId": "verificacion-vieta",
      "question": "Según las fórmulas de Vieta, ¿cuánto suman las raíces de $2x^2 - 10x + 7 = 0$?",
      "options": [
        "$\\frac{7}{2}$",
        "$-5$",
        "$5$",
        "$10$"
      ],
      "correctIndex": 2,
      "explanation": "La suma de raíces siempre es $x_1 + x_2 = -\\frac{b}{a} = -\\frac{-10}{2} = 5$."
    },
    {
      "methodId": "sistemas-2x2",
      "question": "¿Cuándo un sistema lineal $2\\times 2$ tiene solución única por la Regla de Cramer?",
      "options": [
        "Cuando las pendientes son iguales",
        "Cuando $\\Delta_s = 0$",
        "Solo cuando $c_1 = c_2 = 0$",
        "Cuando el determinante principal $\\Delta_s \\neq 0$"
      ],
      "correctIndex": 3,
      "explanation": "Si $\\Delta_s = a_1 b_2 - a_2 b_1 \\neq 0$, las rectas no son paralelas y se cortan en un único punto $(x, y)$."
    },
    {
      "methodId": "desigualdades-signos-valor-absoluto",
      "question": "¿Cuál es el conjunto solución de la inecuación con valor absoluto $|x - 2| \\le 5$?",
      "options": [
        "$[-3, 7]$",
        "$(-\\infty, -3] \\cup [7, \\infty)$",
        "$[-7, 3]$",
        "$[2, 7]$"
      ],
      "correctIndex": 0,
      "explanation": "$|x - 2| \\le 5 \\iff -5 \\le x - 2 \\le 5 \\iff -3 \\le x \\le 7$."
    }
  ]
});
})(window.MatInteractiva);
