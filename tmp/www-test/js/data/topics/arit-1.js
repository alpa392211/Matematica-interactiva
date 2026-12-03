/* ==========================================================================
   MATETIC - Tema Autónomo: Aritmética — Números Reales, Jerarquía y Leyes de los Exponentes
   Archivo: js/data/topics/arit-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('aritmetica', {
  "id": "arit-1",
  "title": "Números Reales, Jerarquía y Leyes de los Exponentes",
  "summary": "Estructura del conjunto ℝ, orden estricto de operaciones, leyes de los signos y propiedades de potencias y radicales.",
  "graphPreset": "2^x",
  "interactiveGraph": {
    "mode": "general",
    "title": "Crecimiento de Potencias y Efecto del Exponente",
    "description": "Inspecciona cómo varía la curva $f(x) = 2^x$ para exponentes negativos ($x < 0$, valores fraccionarios entre $0$ y $1$), $x = 0$ ($2^0 = 1$) y positivos ($x > 0$).",
    "fnExpr": "2^x",
    "initialX0": 2,
    "presets": [
      {
        "label": "$f(x) = 2^x$",
        "expr": "2^x",
        "x0": 2
      },
      {
        "label": "$f(x) = x^2$",
        "expr": "x^2",
        "x0": -2
      },
      {
        "label": "$f(x) = \\sqrt{x}$",
        "expr": "sqrt(x)",
        "x0": 4
      }
    ]
  },
  "theory": {
    "intro": [
      "La **Aritmética** y la estructura del conjunto de los **Números Reales** ($\\mathbb{R}$) constituyen los cimientos sobre los cuales se construyen el Álgebra y el Cálculo. Cada operación en una derivada, un límite o una integral depende de aplicar sin ambigüedad las reglas de prioridad operativa y las leyes de los exponentes.",
      "Los conjuntos numéricos se anidan progresivamente: los **Naturales** ($\\mathbb{N} = \\{1, 2, 3, \\dots\\}$), los **Enteros** ($\\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$), los **Racionales** ($\\mathbb{Q} = \\left\\{\\frac{a}{b} \\mid a, b \\in \\mathbb{Z},\\; b \\neq 0\\right\\}$) y los **Irracionales** ($\\mathbb{I}$, como $\\pi, e, \\sqrt{2}$), cuya unión forma el cuerpo completo de los **Números Reales** ($\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$)."
    ],
    "prerequisites": [
      "Operaciones elementales de suma, resta, multiplicación y división de números enteros.",
      "Comprensión de la recta numérica y el concepto de valor absoluto $|a|$ como distancia al origen.",
      "Distinción entre un signo de resta binario ($a - b$) y el opuesto aditivo de un número ($-a$)."
    ],
    "detailedExplanation": [
      "Para que cualquier expresión matemática tenga un único valor universal, se aplica la **Jerarquía de Operaciones** en cuatro niveles estrictos: **(1)** Signos de agrupación desde el más interno hacia el externo: paréntesis $( )$, corchetes $[ ]$ y llaves $\\{ \\}$; **(2)** Potencias $a^n$ y raíces $\\sqrt[n]{a}$; **(3)** Multiplicaciones y divisiones evaluadas de izquierda a derecha; **(4)** Sumas y restas de izquierda a derecha.",
      "En el Cálculo es esencial dominar los **exponentes negativos y fraccionarios**: toda potencia negativa representa un recíproco ($a^{-n} = \\frac{1}{a^n}$ para $a \\neq 0$) y toda raíz $n$-ésima equivale a un exponente fraccionario ($\\sqrt[n]{a^m} = a^{m/n}$). Por ejemplo, para derivar o integrar $\\frac{1}{\\sqrt{x}}$, primero se reescribe como $x^{-1/2}$."
    ],
    "concepts": [
      {
        "title": "1. Signos de Agrupación Anidados",
        "body": "Siempre se resuelve de adentro hacia afuera. Un signo negativo delante de un paréntesis invierte el signo de todos los términos internos: $-(a - b + c) = -a + b - c$.",
        "simple": "Cuando hay paréntesis dentro de corchetes, resuelve como pelando una cebolla: empieza por la capa más chiquita del centro y ve saliendo."
      },
      {
        "title": "2. Base Negativa en Potencias",
        "body": "En $(-a)^n$ el signo pertenece a la base: $(-3)^2 = (-3)(-3) = +9$. En cambio, en $-a^n$ la potencia afecta solo a $a$: $-3^2 = -(3 \\cdot 3) = -9$.",
        "simple": "El paréntesis decide a quién afecta el cuadrado: en $(-5)^2$ el signo también se multiplica $(-5)(-5)=25$, pero en $-5^2$ solo elevas el $5$ y dejas el menos esperando afuera: $-25$."
      },
      {
        "title": "3. Exponentes Negativos (Recíprocos)",
        "body": "Si $a \\neq 0$, entonces $a^0 = 1$ y $a^{-n} = \\frac{1}{a^n}$. Asimismo, $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$.",
        "simple": "Un exponente negativo no vuelve negativo al número; únicamente lo muda de piso en la fracción (de arriba hacia abajo, o de abajo hacia arriba)."
      },
      {
        "title": "4. Exponentes Racionales y Radicales",
        "body": "Para $a > 0$, $\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$. Esta conversión transforma radicales en potencias listas para las reglas del Cálculo.",
        "simple": "En cálculo es mucho más cómodo derivar o integrar una potencia escrita como fracción ($x^{1/2}$) o con signo negativo ($x^{-2}$) que dejarla atrapada dentro de una raíz o abajo de una división."
      }
    ],
    "formulas": [
      {
        "label": "Leyes Fundamentales de los Exponentes",
        "expr": "a^m \\cdot a^n = a^{m+n} \\quad ; \\quad \\frac{a^m}{a^n} = a^{m-n} \\quad (a \\neq 0) \\quad ; \\quad (a^m)^n = a^{m \\cdot n}",
        "note": "Restricción: En el cociente la base a debe ser distinta de cero. Si a = 0 y m = 0, la forma 0⁰ es indeterminada.",
        "simple": "Si multiplicas la misma base, sumas exponentes; si la divides, restas el exponente de abajo al de arriba; si elevas una potencia a otra, multiplicas sus exponentes."
      },
      {
        "label": "Conversión Radical ↔ Exponente Fraccionario y Negativo",
        "expr": "a^{-n} = \\frac{1}{a^n} \\quad ; \\quad \\sqrt[n]{a^m} = a^{\\frac{m}{n}} \\quad ; \\quad \\frac{1}{\\sqrt{x}} = x^{-\\frac{1}{2}}",
        "note": "Si el índice n es par, se requiere a ≥ 0 para que la raíz exista en el conjunto de los números reales ℝ.",
        "simple": "El denominador del exponente fraccionario es siempre el índice de la raíz: $\\sqrt[n]{x^m}$ siempre tiene $n$ abajo en $x^{m/n}$."
      }
    ],
    "theorems": [
      {
        "badge": "Propiedad Estructural",
        "title": "Consistencia de los Exponentes Negativos y Racionales",
        "hypothesis": "Sea $a > 0$ y sean $m \\in \\mathbb{Z},\\; n \\in \\mathbb{N}$.",
        "statement": "Definir $a^{-n} = \\frac{1}{a^n}$ y $a^{m/n} = (\\sqrt[n]{a})^m$ es el único modo de preservar la ley aditiva $a^{p+q} = a^p a^q$ en $\\mathbb{Q}$.",
        "proofSteps": [
          "Exigiendo $a^0 \\cdot a^n = a^{0+n} = a^n$ y siendo $a^n \\neq 0$, resulta $a^0 = 1$.",
          "Exigiendo $a^{-n} \\cdot a^n = a^0 = 1$, se deduce necesariamente $a^{-n} = \\frac{1}{a^n}$.",
          "Finalmente, si $(a^{1/n})^n = a^{(1/n)\\cdot n} = a^1 = a$ con $a > 0$, la raíz $n$-ésima principal positiva $\\sqrt[n]{a}$ satisface dicha ecuación. $\\blacksquare$"
        ],
        "simple": "Las reglas de los exponentes no son caprichos: salen obligatoriamente de pedir que $a^m \\cdot a^n = a^{m+n}$ siga funcionando aunque $m$ sea cero, negativo o fracción."
      }
    ],
    "simpleIntro": "Piensa en los números reales como todas las medidas posibles sobre una regla infinita (positivos, negativos, fracciones y decimales sin fin). Las reglas de jerarquía son el idioma universal para que cualquiera que lea una operación la resuelva en el mismo orden y obtenga el mismo número.",
    "simplePrereqs": "Solo necesitas recordar tus tablas básicas de multiplicar, cómo sumar o restar números negativos (como deber o tener dinero) y que elevar al cuadrado es multiplicar un número por sí mismo.",
    "detailedSimple": [
      "Cuando ves varias operaciones juntas, no se resuelven de izquierda a derecha a ciegas: primero abres los paréntesis más internos, luego calculas potencias y raíces, después multiplicaciones/divisiones y al final sumas/restas.",
      "Los exponentes negativos y en fracción son atajos de escritura: un signo menos en el exponente significa \"voltea la base al denominador\" ($x^{-n} = 1/x^n$), y una fracción $m/n$ combina potencia $m$ con raíz $n$-ésima."
    ]
  },
  "methods": [
    {
      "id": "pemdas",
      "badge": "Forma 1 · Paso a paso",
      "title": "Jerarquía estricta de adentro hacia afuera (PEMDAS)",
      "when": "Ideal cuando hay paréntesis, corchetes, potencias y operaciones combinadas largas.",
      "idea": "Divide la expresión en \"islas\" separadas por los signos $+$ y $-$ externos; resuelve cada isla siguiendo Paréntesis → Exponentes → Multiplicación/División → Suma/Resta.",
      "simple": "Piensa en los signos $+$ y $-$ como muros que separan bloques: resuelve primero lo que pasa dentro de cada bloque antes de juntarlos al final.",
      "steps": [
        "Ubica los paréntesis más internos y simplifica su contenido hasta tener un solo número.",
        "Evalúa primero potencias y radicales antes de multiplicar por coeficientes vecinos.",
        "Realiza multiplicaciones y divisiones de izquierda a derecha, y al final suma y resta."
      ],
      "miniExample": "$12 - 2(3^2 - 5) = 12 - 2(9 - 5) = 12 - 2(4) = 12 - 8 = 4$.",
      "moreExamples": [
        {
          "title": "Corchetes anidados con potencias",
          "problem": "Evalúa $40 - 3[2 + (5 - 2)^2]$.",
          "steps": [
            "Resuelve el paréntesis más interno: $5 - 2 = 3$, luego eleva al cuadrado: $3^2 = 9$.",
            "Simplifica el corchete: $2 + 9 = 11$, multiplica: $3 \\cdot 11 = 33$, y resta al final: $40 - 33$."
          ],
          "result": "$7$"
        },
        {
          "title": "Signo negativo con y sin paréntesis",
          "problem": "Calcula $-4^2 + (-4)^2 - 18 \\div 3 \\cdot 2$.",
          "steps": [
            "Evalúa las potencias respetando paréntesis: $-4^2 = -16$ y $(-4)^2 = 16$.",
            "Divide y multiplica de izquierda a derecha: $18 \\div 3 \\cdot 2 = 6 \\cdot 2 = 12$; combina: $-16 + 16 - 12$."
          ],
          "result": "$-12$"
        }
      ],
      "tags": [
        "aritmetica",
        "jerarquia",
        "pemdas"
      ]
    },
    {
      "id": "potencias-fraccionarias",
      "badge": "Forma 2 · Algebraica",
      "title": "Reescritura uniforme a potencias fraccionarias y negativas",
      "when": "Excelente cuando se mezclan raíces, divisiones y potencias con la misma base (o antes de derivar/integrar).",
      "idea": "Transforma todo a la forma $a^p$ sin raíces ni denominadores; así solo sumas o restas exponentes.",
      "simple": "Poner todo como $x^{\\text{algo}}$ vuelve un problema feo con raíces y fracciones en una simple suma o resta de numeritos arriba.",
      "steps": [
        "Cambia cada raíz $\\sqrt[n]{a^m}$ por $a^{m/n}$ y cada $\\frac{1}{a^k}$ por $a^{-k}$.",
        "Descompón las bases compuestas en factores primos (ej. $27 = 3^3$, $8 = 2^3$).",
        "Aplica $(a^m)^n = a^{mn}$ y agrupa sumando exponentes de bases iguales."
      ],
      "miniExample": "$\\frac{\\sqrt{x}}{x^2} = x^{1/2} \\cdot x^{-2} = x^{1/2 - 2} = x^{-3/2}$.",
      "moreExamples": [
        {
          "title": "Producto y cociente de radicales",
          "problem": "Simplifica $\\frac{\\sqrt[3]{x^2} \\cdot x^{1/2}}{x^{-1/6}}$.",
          "steps": [
            "Reescribe todo como potencias de $x$: $x^{2/3} \\cdot x^{1/2} \\cdot x^{1/6}$.",
            "Suma exponentes con denominador $6$: $\\frac{4}{6} + \\frac{3}{6} + \\frac{1}{6} = \\frac{8}{6} = \\frac{4}{3}$."
          ],
          "result": "$x^{4/3}$"
        },
        {
          "title": "Bases compuestas llevadas a base prima",
          "problem": "Simplifica $\\frac{8^2 \\cdot 4^{-1}}{2^3}$.",
          "steps": [
            "Expresa en base $2$: $8^2 = (2^3)^2 = 2^6$ y $4^{-1} = (2^2)^{-1} = 2^{-2}$.",
            "Combina exponentes: $2^{6 + (-2) - 3} = 2^1$."
          ],
          "result": "$2$"
        }
      ],
      "tags": [
        "aritmetica",
        "exponentes",
        "radicales"
      ]
    },
    {
      "id": "raiz-primero",
      "badge": "Forma 3 · Atajo numérico",
      "title": "Extraer primero la raíz antes de elevar en $a^{m/n}$",
      "when": "Cuando evalúas potencias fraccionarias a mano sin calculadora, como $27^{2/3}$ o $16^{3/4}$.",
      "idea": "En vez de calcular un número gigante ($27^2 = 729$) y luego buscar su raíz cúbica, primero saca la raíz pequeña ($\\sqrt[3]{27} = 3$) y al último eleva ($3^2 = 9$).",
      "simple": "Es mucho más fácil achicar primero el número sacando la raíz y agrandarlo después, que hacer crecer el número muchísimo y luego adivinar su raíz.",
      "steps": [
        "Reescribe $a^{m/n}$ como $(\\sqrt[n]{a})^m$.",
        "Calcula la raíz $\\sqrt[n]{a}$ mentalmente con números pequeños.",
        "Eleva ese resultado pequeño a la potencia $m$ (y si había signo negativo en el exponente, inviértelo al final)."
      ],
      "miniExample": "$32^{-3/5} = \\left(\\sqrt[5]{32}\\right)^{-3} = 2^{-3} = \\frac{1}{8}$.",
      "moreExamples": [
        {
          "title": "Potencia fraccionaria positiva sin calculadora",
          "problem": "Calcula $16^{3/4}$.",
          "steps": [
            "Reescribe extrayendo primero la raíz cuarta: $(\\sqrt[4]{16})^3$.",
            "Como $2^4 = 16$, queda $2^3$."
          ],
          "result": "$8$"
        },
        {
          "title": "Potencia fraccionaria negativa",
          "problem": "Evalúa $64^{-2/3}$.",
          "steps": [
            "Saca primero la raíz cúbica: $\\sqrt[3]{64} = 4$.",
            "Eleva al cuadrado e invierte por el signo negativo: $4^{-2} = \\frac{1}{4^2}$."
          ],
          "result": "$\\frac{1}{16}$"
        }
      ],
      "tags": [
        "aritmetica",
        "radicales",
        "atajo"
      ]
    },
    {
      "id": "notacion-cientifica",
      "badge": "Forma 4 · Notación científica",
      "title": "Operar cantidades muy grandes o pequeñas en notación científica ($a \\times 10^n$)",
      "when": "Cuando aparezcan muchos ceros, potencias de $10$, unidades científicas o productos/cocientes de magnitudes extremas.",
      "idea": "Reescribe cada número como $a \\times 10^n$ con $1 \\le |a| < 10$, opera por separado las mantisas y suma o resta los exponentes de $10$.",
      "simple": "Separa el número en dos partes fáciles: las cifras importantes y la cantidad de ceros como potencia de $10$. Luego multiplicas los números chicos y sumas los exponentes.",
      "steps": [
        "Expresa cada factor en la forma $a \\times 10^n$ con $1 \\le |a| < 10$.",
        "En productos, multiplica mantisas y suma exponentes: $(a\\times 10^m)(b\\times 10^n) = (ab)\\times 10^{m+n}$.",
        "En cocientes, divide mantisas y resta exponentes: $\\frac{a\\times 10^m}{b\\times 10^n} = \\frac{a}{b}\\times 10^{m-n}$.",
        "Ajusta el punto decimal al final si la mantisa resultante salió fuera de $[1, 10)$."
      ],
      "miniExample": "Calcular $(4\\times 10^5)(3\\times 10^{-2}) = 12 \\times 10^{5-2} = 12 \\times 10^3 = 1.2 \\times 10^4 = 12\\,000$.",
      "moreExamples": [
        {
          "title": "Cociente de magnitudes físicas",
          "problem": "Evalúa $\\dfrac{6.4 \\times 10^8}{1.6 \\times 10^3}$.",
          "steps": [
            "Dividimos las mantisas: $\\frac{6.4}{1.6} = 4$.",
            "Restamos exponentes de base $10$: $10^{8 - 3} = 10^5$."
          ],
          "result": "$4 \\times 10^5 = 400\\,000$"
        },
        {
          "title": "Suma igualando exponentes",
          "problem": "Calcula $3.5 \\times 10^4 + 2 \\times 10^3$.",
          "steps": [
            "Llevamos ambos términos a $10^4$: $2 \\times 10^3 = 0.2 \\times 10^4$.",
            "Sumamos las mantisas: $(3.5 + 0.2)\\times 10^4 = 3.7 \\times 10^4$."
          ],
          "result": "$3.7 \\times 10^4 = 37\\,000$"
        }
      ],
      "tags": [
        "aritmetica",
        "notacion-cientifica",
        "exponentes"
      ]
    },
    {
      "id": "calculo-mental-distributiva",
      "badge": "Forma 5 · Cálculo mental",
      "title": "Cálculo mental estratégico (propiedad distributiva y complementos a $10$)",
      "when": "Para multiplicar o sumar rápido sin calculadora y verificar si un resultado obtenido tiene orden de magnitud sensato.",
      "idea": "Descompón números incómodos cerca de múltiplos de $10$ o $100$ (como $99 = 100 - 1$ o $25 = 100/4$) y aplica la propiedad distributiva.",
      "simple": "En vez de pelear con números feos como $98 \\times 7$, piensa en $(100 - 2) \\times 7 = 700 - 14 = 686$. Es más rápido y evitas errores.",
      "steps": [
        "Reescribe un factor como suma o resta respecto a un múltiplo redondo ($10, 50, 100$).",
        "Aplica $a(b \\pm c) = ab \\pm ac$ mentalmente.",
        "Para multiplicar por $5$, $25$ o $50$, multiplica por $10, 100$ y divide entre $2$ o $4$."
      ],
      "miniExample": "Calcular $47 \\times 99 = 47(100 - 1) = 4700 - 47 = 4653$.",
      "moreExamples": [
        {
          "title": "Producto por $25$ usando $100/4$",
          "problem": "Calcula mentalmente $36 \\times 25$.",
          "steps": [
            "Reescribimos $25 = \\frac{100}{4}$.",
            "Dividimos primero $36 \\div 4 = 9$ y multiplicamos por $100$: $9 \\times 100 = 900$."
          ],
          "result": "$900$"
        },
        {
          "title": "Cuadrado cercano a decena con $(a-b)^2$",
          "problem": "Evalúa $49^2$ sin algoritmo largo.",
          "steps": [
            "Escribimos $49^2 = (50 - 1)^2 = 50^2 - 2(50)(1) + 1^2$.",
            "Operamos: $2500 - 100 + 1 = 2401$."
          ],
          "result": "$2401$"
        }
      ],
      "tags": [
        "aritmetica",
        "calculo-mental",
        "distributiva"
      ]
    }
  ],
  "examples": [
    {
      "title": "Evaluación con jerarquía de operaciones y potencias",
      "problem": "Calcula el valor exacto de la expresión: $$18 - 3 \\cdot (10 - 2^3) + 4^2 \\div 2$$",
      "steps": [
        {
          "title": "Resolver la potencia dentro del paréntesis",
          "math": "2^3 = 8 \\Rightarrow 18 - 3 \\cdot (10 - 8) + 4^2 \\div 2",
          "reason": "Dentro del paréntesis tiene prioridad el exponente antes que la resta."
        },
        {
          "title": "Completar la operación del paréntesis y evaluar la potencia exterior",
          "math": "10 - 8 = 2, \\quad 4^2 = 16 \\Rightarrow 18 - 3 \\cdot 2 + 16 \\div 2",
          "reason": "Eliminamos el paréntesis y calculamos el cuadrado de 4."
        },
        {
          "title": "Efectuar multiplicaciones y divisiones de izquierda a derecha",
          "math": "3 \\cdot 2 = 6, \\quad 16 \\div 2 = 8 \\Rightarrow 18 - 6 + 8",
          "reason": "Productos y cocientes se realizan antes que sumas y restas."
        },
        {
          "title": "Realizar sumas y restas finales",
          "math": "18 - 6 + 8 = 12 + 8 = 20",
          "reason": "Operamos de izquierda a derecha para obtener el resultado exacto 20."
        }
      ],
      "simple": "Resolvemos primero la potencia dentro del paréntesis ($2^3 = 8$) para reducir $(10 - 8)$ a $2$; luego calculamos aparte la multiplicación ($3 \\cdot 2 = 6$) y la división ($16 \\div 2 = 8$), y al final operamos $18 - 6 + 8 = 20$.",
      "alternativeMethods": [
        {
          "methodId": "raiz-primero",
          "badge": "Método 2 · Separación en términos (islas)",
          "title": "Evaluar cada sumando principal por separado",
          "when": "Útil para evitar restar $18 - 3$ antes de multiplicar y dividir.",
          "steps": [
            "Identifica los 3 términos separados por $-$ y $+$ externos: $T_1 = 18$, $T_2 = 3(10 - 2^3)$ y $T_3 = 4^2 \\div 2$.",
            "Calcula $T_2 = 3(10 - 8) = 3(2) = 6$ y $T_3 = 16 \\div 2 = 8$.",
            "Combina de izquierda a derecha: $18 - 6 + 8 = 12 + 8 = 20$."
          ],
          "result": "$20$",
          "simple": "Cortar la operación en bloques independientes evita el clásico error de restar $18 - 3$ antes de tiempo."
        }
      ],
      "methodId": "pemdas"
    },
    {
      "title": "Simplificación con exponentes negativos y fraccionarios",
      "problem": "Calcula el valor exacto sin calculadora de: $$27^{\\frac{2}{3}} + 4^{-1} - (-3)^2$$",
      "steps": [
        {
          "title": "Transformar el exponente fraccionario en raíz cúbica",
          "math": "27^{\\frac{2}{3}} = (\\sqrt[3]{27})^2 = 3^2 = 9",
          "reason": "Es más sencillo extraer primero la raíz cúbica de 27 (que es 3) y luego elevar al cuadrado."
        },
        {
          "title": "Evaluar el exponente negativo y el cuadrado de base negativa",
          "math": "4^{-1} = \\frac{1}{4}, \\quad (-3)^2 = 9",
          "reason": "4⁻¹ es el recíproco 1/4, y (-3)² es positivo (+9) pero tiene un signo menos delante en la expresión."
        },
        {
          "title": "Sustituir y simplificar",
          "math": "9 + \\frac{1}{4} - 9 = \\frac{1}{4} = 0.25",
          "reason": "9 y -9 se cancelan, quedando exactamente 1/4."
        }
      ],
      "simple": "En $27^{2/3}$ primero sacas la raíz cúbica ($3$) y la elevas al cuadrado ($9$); $4^{-1}$ es $\\frac{1}{4}$ y $(-3)^2 = 9$ se vuelve positivo por el paréntesis, así que $9$ y $-9$ se cancelan quedando solo $\\frac{1}{4} = 0.25$.",
      "alternativeMethods": [
        {
          "methodId": "potencias-fraccionarias",
          "badge": "Método 2 · Factorización en potencias primas",
          "title": "Reescribir bases como $27 = 3^3$ y $4 = 2^2$",
          "when": "Práctico cuando las bases son potencias exactas de números primos.",
          "steps": [
            "Sustituye: $(3^3)^{2/3} + (2^2)^{-1} - (-3)^2$.",
            "Multiplica exponentes $(a^m)^n = a^{mn}$: $3^2 + 2^{-2} - 9$.",
            "Evalúa: $9 + \\frac{1}{4} - 9 = \\frac{1}{4} = 0.25$."
          ],
          "result": "$\\frac{1}{4} = 0.25$",
          "simple": "Al escribir $27$ como $3^3$, el $3$ de arriba cancela al $3$ del denominador $2/3$ en un segundo."
        }
      ],
      "methodId": "raiz-primero"
    },
    {
      "title": "Potencia negativa de una fracción y exponente negativo multiplicativo",
      "problem": "Simplifica a fracción irreducible: $$\\left(\\frac{3}{4}\\right)^{-2} - \\sqrt{64} \\cdot 2^{-2}$$",
      "steps": [
        {
          "title": "Invertir la base fraccionaria de exponente negativo y calcular √64",
          "math": "\\left(\\frac{3}{4}\\right)^{-2} = \\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9} \\quad ; \\quad \\sqrt{64} \\cdot 2^{-2} = 8 \\cdot \\frac{1}{4} = 2",
          "reason": "Aplicamos (a/b)^(-n) = (b/a)^n y 2⁻² = 1/4."
        },
        {
          "title": "Efectuar la resta final con denominador común",
          "math": "\\frac{16}{9} - 2 = \\frac{16 - 18}{9} = -\\frac{2}{9}",
          "reason": "Expresamos 2 = 18/9 para restar fracciones homogéneas."
        }
      ],
      "simple": "Cuando una fracción tiene exponente negativo, la volteas a $\\frac{4}{3}$ al cuadrado ($\\frac{16}{9}$); en el segundo bloque $\\sqrt{64} = 8$ y $2^{-2} = \\frac{1}{4}$ se multiplican dando $2$, y al final restas $\\frac{16}{9} - \\frac{18}{9} = -\\frac{2}{9}$.",
      "alternativeMethods": [
        {
          "methodId": "potencias-fraccionarias",
          "badge": "Método 2 · Potencias de base 2 y fracción directa",
          "title": "Escribir $\\sqrt{64} = 2^3$ y combinar exponentes antes de restar",
          "when": "Útil si prefieres operar todo con leyes de potencias antes de sumar fracciones.",
          "steps": [
            "Invierte el exponente negativo: $\\left(\\frac{3}{4}\\right)^{-2} = \\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9}$.",
            "Convierte $\\sqrt{64} \\cdot 2^{-2} = 2^3 \\cdot 2^{-2} = 2^{3-2} = 2$.",
            "Resta convirtiendo $2 = \\frac{18}{9}$: $\\frac{16}{9} - \\frac{18}{9} = -\\frac{2}{9}$."
          ],
          "result": "$-\\frac{2}{9}$",
          "simple": "Voltear $\\frac{3}{4}$ borra el signo menos del exponente y $2^3 \\cdot 2^{-2}$ se reduce a $2^1 = 2$."
        }
      ],
      "methodId": "raiz-primero"
    }
  ],
  "commonMistakes": [
    {
      "title": "Confundir (-a)² con -a²",
      "wrong": "$-3^2 = +9$",
      "right": "$-3^2 = -(3^2) = -9 \\quad \\text{mientras que} \\quad (-3)^2 = +9$",
      "advice": "El exponente solo afecta al símbolo inmediatamente a su izquierda. Si el signo menos no está dentro de un paréntesis, no se eleva al cuadrado.",
      "simple": "Pregunta clave antes de elevar: \"¿El signo menos está abrazado por un paréntesis?\" Si sí, el menos también va al cuadrado y da positivo; si no, el resultado sigue negativo.",
      "methodId": "todos"
    },
    {
      "title": "Sumar antes de multiplicar",
      "wrong": "$10 - 2 \\cdot 4 = 8 \\cdot 4 = 32$",
      "right": "$10 - 2 \\cdot 4 = 10 - 8 = 2$",
      "advice": "Nunca restes o sumes un número que está multiplicando a otro factor; el producto tiene jerarquía superior.",
      "simple": "Multiplicar y dividir tienen prioridad sobre sumar y restar, igual que en un recibo primero calculas cantidad × precio y al último sumas los totales.",
      "methodId": "pemdas"
    },
    {
      "title": "Creer que el exponente negativo vuelve negativo al número",
      "wrong": "$2^{-3} = -8 \\quad \\text{o} \\quad 2^{-3} = -6$",
      "right": "$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$",
      "advice": "Un exponente negativo indica inversión (división entre la potencia), jamás cambio de signo.",
      "simple": "Nunca conviertas $2^{-3}$ en $-8$: el menos arriba significa \"recíproco\", es decir $\\frac{1}{2^3} = \\frac{1}{8}$ (positivo).",
      "methodId": "todos"
    }
  ],
  "exercises": [
    {
      "id": "arit-1-ex1",
      "level": "basico",
      "statement": "Calcula el resultado respetando la jerarquía de operaciones: $24 - 4 \\cdot (9 - 6) + 2^3$",
      "answer": "20",
      "alternatives": [
        "20"
      ],
      "placeholder": "Escribe el número entero...",
      "whyCorrect": "Al resolver primero $(9-6)=3$ y $2^3=8$, la multiplicación $4\\cdot 3=12$ lleva a $24 - 12 + 8 = 20$.",
      "reviewTip": "Recuerda evaluar primero el paréntesis $(9-6)$ y la potencia $2^3$, después multiplicar por $4$ y al final sumar y restar.",
      "hints": [
        "Primero resuelve la resta dentro del paréntesis $(9 - 6)$ y la potencia $2^3$.",
        "Dado que $9 - 6 = 3$ y $2^3 = 8$, la expresión se transforma en $24 - 4 \\cdot 3 + 8$.",
        "Realiza primero la multiplicación $4 \\cdot 3 = 12$ y luego calcula $24 - 12 + 8$."
      ],
      "solutionSteps": [
        "Paréntesis y potencia: $(9 - 6) = 3$ y $2^3 = 8$.",
        "Multiplicación: $4 \\cdot 3 = 12$.",
        "Suma y resta de izquierda a derecha: $24 - 12 + 8 = 20$."
      ],
      "methodId": "pemdas",
      "hintsByMethod": {
        "pemdas": [
          "Primero resuelve la resta dentro del paréntesis $(9 - 6)$ y la potencia $2^3$.",
          "Dado que $9 - 6 = 3$ y $2^3 = 8$, la expresión se transforma en $24 - 4 \\cdot 3 + 8$.",
          "Realiza primero la multiplicación $4 \\cdot 3 = 12$ y luego calcula $24 - 12 + 8$."
        ],
        "potencias-fraccionarias": [
          "Usando el enfoque **Reescritura uniforme a potencias fraccionarias y negativas**: Cambia cada raíz $\\sqrt[n]{a^m}$ por $a^{m/n}$ y cada $\\frac{1}{a^k}$ por $a^{-k}$.",
          "Dado que $9 - 6 = 3$ y $2^3 = 8$, la expresión se transforma en $24 - 4 \\cdot 3 + 8$.",
          "Realiza primero la multiplicación $4 \\cdot 3 = 12$ y luego calcula $24 - 12 + 8$."
        ],
        "calculo-mental-distributiva": [
          "Enfoque alternativo (**Cálculo mental**): Reescribe un factor como suma o resta respecto a un múltiplo redondo ($10, 50, 100$).",
          "Dado que $9 - 6 = 3$ y $2^3 = 8$, la expresión se transforma en $24 - 4 \\cdot 3 + 8$.",
          "Realiza primero la multiplicación $4 \\cdot 3 = 12$ y luego calcula $24 - 12 + 8$."
        ]
      }
    },
    {
      "id": "arit-1-ex2",
      "level": "intermedio",
      "statement": "Determina el valor de la expresión con signos de agrupación: $50 - 2 \\cdot [15 - 3 \\cdot (6 - 4)^2]$",
      "answer": "44",
      "alternatives": [
        "44"
      ],
      "placeholder": "Resultado numérico...",
      "whyCorrect": "Porque $(6-4)^2 = 4$, luego dentro del corchete $15 - 3(4) = 3$, y finalmente $50 - 2(3) = 44$.",
      "reviewTip": "Revisa que dentro del corchete $[15 - 3\\cdot 4]$ debes efectuar primero la multiplicación $3\\cdot 4 = 12$ antes de restar de $15$.",
      "hints": [
        "Comienza evaluando el paréntesis interno: $(6 - 4) = 2$ y luego elévalo al cuadrado.",
        "Como $2^2 = 4$, dentro del corchete queda $[15 - 3 \\cdot 4]$.",
        "Calcula $15 - 12 = 3$, multiplícalo por $2$ y réstalo de $50$."
      ],
      "solutionSteps": [
        "Paréntesis y cuadrado: $(6 - 4)^2 = 2^2 = 4$.",
        "Corchete: $15 - 3 \\cdot 4 = 15 - 12 = 3$.",
        "Operación final: $50 - 2 \\cdot 3 = 50 - 6 = 44$."
      ],
      "methodId": "potencias-fraccionarias",
      "hintsByMethod": {
        "potencias-fraccionarias": [
          "Comienza evaluando el paréntesis interno: $(6 - 4) = 2$ y luego elévalo al cuadrado.",
          "Como $2^2 = 4$, dentro del corchete queda $[15 - 3 \\cdot 4]$.",
          "Calcula $15 - 12 = 3$, multiplícalo por $2$ y réstalo de $50$."
        ],
        "pemdas": [
          "Usando el enfoque **Jerarquía estricta de adentro hacia afuera (PEMDAS)**: Ubica los paréntesis más internos y simplifica su contenido hasta tener un solo número.",
          "Como $2^2 = 4$, dentro del corchete queda $[15 - 3 \\cdot 4]$.",
          "Calcula $15 - 12 = 3$, multiplícalo por $2$ y réstalo de $50$."
        ]
      }
    },
    {
      "id": "arit-1-ex3",
      "level": "avanzado",
      "statement": "Evalúa la expresión con exponentes fraccionarios y negativos: $8^{\\frac{2}{3}} + 16^{\\frac{1}{2}} - 2^{-1} + \\frac{1}{2}$",
      "answer": "8",
      "alternatives": [
        "8"
      ],
      "placeholder": "Valor exacto...",
      "whyCorrect": "Porque $8^{2/3} = (\\sqrt[3]{8})^2 = 4$, $16^{1/2} = \\sqrt{16} = 4$ y $-2^{-1} + \\frac{1}{2} = -\\frac{1}{2} + \\frac{1}{2} = 0$, sumando $4 + 4 = 8$.",
      "reviewTip": "Revisa la conversión de exponentes fraccionarios: $a^{m/n} = (\\sqrt[n]{a})^m$ y recuerda que $2^{-1} = \\frac{1}{2}$.",
      "hints": [
        "Convierte cada potencia fraccionaria en radical: $8^{2/3} = (\\sqrt[3]{8})^2$ y $16^{1/2} = \\sqrt{16}$.",
        "Como $\\sqrt[3]{8} = 2$, entonces $2^2 = 4$. Además $\\sqrt{16} = 4$ y $2^{-1} = \\frac{1}{2}$.",
        "Sustituye en $4 + 4 - \\frac{1}{2} + \\frac{1}{2}$."
      ],
      "solutionSteps": [
        "$8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$.",
        "$16^{1/2} = \\sqrt{16} = 4$ y $2^{-1} = \\frac{1}{2}$.",
        "Suma total: $4 + 4 - \\frac{1}{2} + \\frac{1}{2} = 8$."
      ],
      "methodId": "potencias-fraccionarias",
      "hintsByMethod": {
        "potencias-fraccionarias": [
          "Convierte cada potencia fraccionaria en radical: $8^{2/3} = (\\sqrt[3]{8})^2$ y $16^{1/2} = \\sqrt{16}$.",
          "Como $\\sqrt[3]{8} = 2$, entonces $2^2 = 4$. Además $\\sqrt{16} = 4$ y $2^{-1} = \\frac{1}{2}$.",
          "Sustituye en $4 + 4 - \\frac{1}{2} + \\frac{1}{2}$."
        ],
        "pemdas": [
          "Usando el enfoque **Jerarquía estricta de adentro hacia afuera (PEMDAS)**: Ubica los paréntesis más internos y simplifica su contenido hasta tener un solo número.",
          "Como $\\sqrt[3]{8} = 2$, entonces $2^2 = 4$. Además $\\sqrt{16} = 4$ y $2^{-1} = \\frac{1}{2}$.",
          "Sustituye en $4 + 4 - \\frac{1}{2} + \\frac{1}{2}$."
        ]
      }
    },
    {
      "id": "arit-1-ex4",
      "level": "intermedio",
      "statement": "En un laboratorio, un cultivo inicia con $500$ bacterias y su población se duplica cada hora ($P(t) = 500 \\cdot 2^t$). Si tras $3$ horas se retiran exactamente $1200$ bacterias para análisis, ¿cuántas bacterias quedan en el cultivo?",
      "answer": "2800",
      "alternatives": [
        "2800"
      ],
      "placeholder": "Cantidad de bacterias...",
      "whyCorrect": "Porque por jerarquía primero calculamos la potencia $2^3 = 8$, luego el producto $500 \\cdot 8 = 4000$ y finalmente restamos $4000 - 1200 = 2800$.",
      "reviewTip": "Aplica el orden de operaciones: potencia antes de multiplicación y multiplicación antes de resta.",
      "hints": [
        "Sustituye $t = 3$ en $500 \\cdot 2^3 - 1200$.",
        "Evalúa la potencia $2^3 = 8$ antes de multiplicar por $500$.",
        "Calcula $4000 - 1200$."
      ],
      "solutionSteps": [
        "Población a las 3 horas: $500 \\cdot 2^3 = 500 \\cdot 8 = 4000$ bacterias.",
        "Tras retirar $1200$: $4000 - 1200 = 2800$ bacterias."
      ],
      "methodId": "raiz-primero",
      "hintsByMethod": {
        "raiz-primero": [
          "Sustituye $t = 3$ en $500 \\cdot 2^3 - 1200$.",
          "Evalúa la potencia $2^3 = 8$ antes de multiplicar por $500$.",
          "Calcula $4000 - 1200$."
        ],
        "pemdas": [
          "Usando el enfoque **Jerarquía estricta de adentro hacia afuera (PEMDAS)**: Ubica los paréntesis más internos y simplifica su contenido hasta tener un solo número.",
          "Evalúa la potencia $2^3 = 8$ antes de multiplicar por $500$.",
          "Calcula $4000 - 1200$."
        ]
      }
    },
    {
      "id": "arit-1-ex5",
      "level": "avanzado",
      "statement": "Un sensor sísmico registra una energía liberada $E = 2 \\cdot 10^6\\text{ J}$ y otro registra $E_0 = 5 \\cdot 10^3\\text{ J}$. Calcula el cociente numérico $\\frac{E}{E_0}$ usando las leyes de los exponentes.",
      "answer": "400",
      "alternatives": [
        "400",
        "4*10^2"
      ],
      "placeholder": "Valor del cociente...",
      "whyCorrect": "Al dividir coeficientes $\\frac{2}{5} = 0.4$ y restar exponentes $10^{6-3} = 10^3 = 1000$, obtenemos $0.4 \\cdot 1000 = 400$.",
      "reviewTip": "Recuerda la ley $\\frac{a^m}{a^n} = a^{m-n}$ y separa el cociente decimal de la potencia de $10$.",
      "hints": [
        "Separa el cociente en $(\\frac{2}{5}) \\cdot \\frac{10^6}{10^3}$.",
        "Usa la resta de exponentes: $10^{6-3} = 10^3 = 1000$.",
        "Multiplica $0.4 \\times 1000$."
      ],
      "solutionSteps": [
        "$\\frac{2 \\cdot 10^6}{5 \\cdot 10^3} = \\frac{2}{5} \\cdot 10^{6-3} = 0.4 \\cdot 1000 = 400$."
      ],
      "methodId": "potencias-fraccionarias",
      "hintsByMethod": {
        "potencias-fraccionarias": [
          "Separa el cociente en $(\\frac{2}{5}) \\cdot \\frac{10^6}{10^3}$.",
          "Usa la resta de exponentes: $10^{6-3} = 10^3 = 1000$.",
          "Multiplica $0.4 \\times 1000$."
        ],
        "pemdas": [
          "Usando el enfoque **Jerarquía estricta de adentro hacia afuera (PEMDAS)**: Ubica los paréntesis más internos y simplifica su contenido hasta tener un solo número.",
          "Usa la resta de exponentes: $10^{6-3} = 10^3 = 1000$.",
          "Multiplica $0.4 \\times 1000$."
        ],
        "notacion-cientifica": [
          "Enfoque alternativo (**Notación científica**): Expresa cada factor en la forma $a \\times 10^n$ con $1 \\le |a| < 10$.",
          "Usa la resta de exponentes: $10^{6-3} = 10^3 = 1000$.",
          "Multiplica $0.4 \\times 1000$."
        ]
      }
    },
    {
      "id": "arit-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula: $$36 - 5 \\cdot (8 - 3) + (-2)^4$$",
      "answer": "27",
      "alternatives": [
        "27"
      ],
      "placeholder": "Resultado entero...",
      "whyCorrect": "Al evaluar primero $(8 - 3) = 5$ y $(-2)^4 = 16$, luego la multiplicación $5 \\cdot 5 = 25$, resulta $36 - 25 + 16 = 27$.",
      "reviewTip": "Recuerda que $(-2)^4 = +16$ porque el signo negativo está dentro del paréntesis elevado a potencia par, y la multiplicación se realiza antes de sumar o restar.",
      "hints": [
        "Resuelve primero el paréntesis $(8 - 3)$ y la potencia $(-2)^4$.",
        "Dado que $8 - 3 = 5$ y $(-2)^4 = 16$, la expresión queda $36 - 5 \\cdot 5 + 16$.",
        "Efectúa la multiplicación $5 \\cdot 5 = 25$ y luego calcula $36 - 25 + 16$ de izquierda a derecha."
      ],
      "solutionSteps": [
        "Paréntesis y potencia: $(8 - 3) = 5$ y $(-2)^4 = (-2)(-2)(-2)(-2) = 16$.",
        "Multiplicación: $5 \\cdot 5 = 25$.",
        "Sumas y restas de izquierda a derecha: $36 - 25 + 16 = 11 + 16 = 27$."
      ],
      "methodId": "pemdas",
      "hintsByMethod": {
        "pemdas": [
          "Resuelve primero el paréntesis $(8 - 3)$ y la potencia $(-2)^4$.",
          "Dado que $8 - 3 = 5$ y $(-2)^4 = 16$, la expresión queda $36 - 5 \\cdot 5 + 16$.",
          "Efectúa la multiplicación $5 \\cdot 5 = 25$ y luego calcula $36 - 25 + 16$ de izquierda a derecha."
        ],
        "calculo-mental-distributiva": [
          "Separa la operación en bloques independientes: $36$, $-5(8 - 3)$ y $+(-2)^4$.",
          "Calcula cada bloque: $-5(5) = -25$ y $(-2)^4 = 16$.",
          "Agrupa mentalmente $(36 - 25) + 16 = 11 + 16 = 27$."
        ]
      }
    },
    {
      "id": "arit-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Simplifica y evalúa: $$\\frac{9^3 \\cdot 3^{-2}}{27}$$",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Valor exacto...",
      "whyCorrect": "Al expresar todas las potencias en base $3$ se obtiene $\\frac{(3^2)^3 \\cdot 3^{-2}}{3^3} = \\frac{3^6 \\cdot 3^{-2}}{3^3} = 3^{6 - 2 - 3} = 3^1 = 3$.",
      "reviewTip": "Convierte las bases compuestas $9 = 3^2$ y $27 = 3^3$ antes de aplicar $(a^m)^n = a^{mn}$ y sumar o restar exponentes.",
      "hints": [
        "Reescribe $9$ y $27$ como potencias de base $3$: $9 = 3^2$ y $27 = 3^3$.",
        "Aplica potencia de una potencia en el numerador: $9^3 = (3^2)^3 = 3^6$.",
        "Combina los exponentes de base $3$: $3^{6 + (-2) - 3} = 3^1$."
      ],
      "solutionSteps": [
        "Expresamos cada base como potencia de $3$: $9^3 = (3^2)^3 = 3^6$ y $27 = 3^3$.",
        "Aplicamos la ley del producto en el numerador: $3^6 \\cdot 3^{-2} = 3^{6 - 2} = 3^4$.",
        "Aplicamos la ley del cociente: $\\frac{3^4}{3^3} = 3^{4 - 3} = 3^1 = 3$."
      ],
      "methodId": "potencias-fraccionarias",
      "hintsByMethod": {
        "potencias-fraccionarias": [
          "Reescribe $9$ y $27$ como potencias de base $3$: $9 = 3^2$ y $27 = 3^3$.",
          "Aplica potencia de una potencia en el numerador: $9^3 = (3^2)^3 = 3^6$.",
          "Combina los exponentes de base $3$: $3^{6 + (-2) - 3} = 3^1$."
        ],
        "pemdas": [
          "Convierte $3^{-2} = \\frac{1}{9}$ y reescribe el cociente como $\\frac{9^3}{9 \\cdot 27}$.",
          "Simplifica un factor de $9$: $\\frac{9^2}{27} = \\frac{81}{27}$.",
          "Efectúa la división exacta $81 \\div 27 = 3$."
        ]
      }
    },
    {
      "id": "arit-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula el valor exacto: $$27^{\\frac{2}{3}} + 16^{-\\frac{3}{4}} \\cdot 8 - 5^0$$",
      "answer": "9",
      "alternatives": [
        "9"
      ],
      "placeholder": "Valor exacto...",
      "whyCorrect": "Porque $27^{2/3} = (\\sqrt[3]{27})^2 = 9$, $16^{-3/4} \\cdot 8 = \\frac{1}{8} \\cdot 8 = 1$ y $5^0 = 1$, por lo que $9 + 1 - 1 = 9$.",
      "reviewTip": "Extrae primero la raíz en cada potencia fraccionaria ($\\sqrt[3]{27} = 3$, $\\sqrt[4]{16} = 2$), aplica el recíproco del exponente negativo y recuerda que $5^0 = 1$.",
      "hints": [
        "Evalúa $27^{2/3}$ sacando primero la raíz cúbica: $(\\sqrt[3]{27})^2 = 3^2$.",
        "Calcula $16^{-3/4}$ como $(\\sqrt[4]{16})^{-3} = 2^{-3} = \\frac{1}{8}$ y multiplícalo por $8$.",
        "Recuerda que $5^0 = 1$ y combina los resultados: $9 + 1 - 1$."
      ],
      "solutionSteps": [
        "Primera potencia: $27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$.",
        "Segunda potencia y producto: $16^{-3/4} = (\\sqrt[4]{16})^{-3} = 2^{-3} = \\frac{1}{8}$, por lo que $\\frac{1}{8} \\cdot 8 = 1$.",
        "Exponente cero y suma final: $5^0 = 1$, entonces $9 + 1 - 1 = 9$."
      ],
      "methodId": "raiz-primero",
      "hintsByMethod": {
        "raiz-primero": [
          "Evalúa $27^{2/3}$ sacando primero la raíz cúbica: $(\\sqrt[3]{27})^2 = 3^2$.",
          "Calcula $16^{-3/4}$ como $(\\sqrt[4]{16})^{-3} = 2^{-3} = \\frac{1}{8}$ y multiplícalo por $8$.",
          "Recuerda que $5^0 = 1$ y combina los resultados: $9 + 1 - 1$."
        ],
        "potencias-fraccionarias": [
          "Descompón en bases primas: $27 = 3^3$, $16 = 2^4$ y $8 = 2^3$.",
          "Multiplica exponentes: $(3^3)^{2/3} = 3^2 = 9$ y $(2^4)^{-3/4} \\cdot 2^3 = 2^{-3} \\cdot 2^3 = 2^0 = 1$.",
          "Sustituye $5^0 = 1$ y calcula $9 + 1 - 1 = 9$."
        ]
      }
    },
    {
      "id": "arit-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "potencias-fraccionarias",
      "statement": "Evalúa el valor exacto (como fracción irreducible): $$\\left(\\frac{2}{3}\\right)^{-2} - \\left(\\frac{1}{4}\\right)^{-1} + 8^{-\\frac{2}{3}}$$",
      "answer": "-3/2",
      "alternatives": [
        "-3/2",
        "-1.5"
      ],
      "placeholder": "Fracción irreducible (ej. -3/2)...",
      "whyCorrect": "Aplicando leyes de exponentes negativos y fraccionarios: $\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4}$, $\\left(\\frac{1}{4}\\right)^{-1} = 4 = \\frac{16}{4}$ y $8^{-2/3} = \\frac{1}{(\\sqrt[3]{8})^2} = \\frac{1}{4}$. Sumando: $\\frac{9 - 16 + 1}{4} = -\\frac{6}{4} = -\\frac{3}{2}$.",
      "reviewTip": "Un exponente negativo invierte la base ($a^{-n} = \\frac{1}{a^n}$ para $a \\neq 0$); en exponentes fraccionarios extrae la raíz antes de elevar.",
      "hints": [
        "Invierte las fracciones con exponente negativo: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$ y $\\left(\\frac{1}{4}\\right)^{-1} = 4$.",
        "Evalúa $8^{-2/3} = \\frac{1}{(\\sqrt[3]{8})^2} = \\frac{1}{2^2} = \\frac{1}{4}$.",
        "Combina con denominador común $4$: $\\frac{9}{4} - \\frac{16}{4} + \\frac{1}{4}$ y simplifica la fracción."
      ],
      "solutionSteps": [
        "Aplicamos $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$ ($\\because a, b \\neq 0$): $\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4}$ y $\\left(\\frac{1}{4}\\right)^{-1} = 4$.",
        "Convertimos la potencia fraccionaria negativa: $8^{-\\frac{2}{3}} = \\frac{1}{(\\sqrt[3]{8})^2} = \\frac{1}{2^2} = \\frac{1}{4}$.",
        "Operamos con denominador común $4$: $\\frac{9}{4} - 4 + \\frac{1}{4} = \\frac{9 - 16 + 1}{4} = -\\frac{6}{4} = -\\frac{3}{2} \\implies \\therefore\\; -\\frac{3}{2} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "potencias-fraccionarias": [
          "Invierte las fracciones con exponente negativo: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$ y $\\left(\\frac{1}{4}\\right)^{-1} = 4$.",
          "Evalúa $8^{-2/3} = \\frac{1}{(\\sqrt[3]{8})^2} = \\frac{1}{2^2} = \\frac{1}{4}$.",
          "Combina con denominador común $4$: $\\frac{9}{4} - \\frac{16}{4} + \\frac{1}{4}$ y simplifica la fracción."
        ],
        "raiz-primero": [
          "Reescribe $8 = 2^3$ para obtener $8^{-2/3} = (2^3)^{-2/3} = 2^{-2} = \\frac{1}{4}$.",
          "Calcula los otros dos términos: $\\frac{9}{4}$ y $-4$.",
          "Suma primero las fracciones con denominador $4$: $\\frac{9}{4} + \\frac{1}{4} = \\frac{10}{4} = \\frac{5}{2}$, luego resta $4 = \\frac{8}{2}$."
        ]
      }
    },
    {
      "id": "arit-1-ex10",
      "level": "avanzado",
      "style": "aplicado",
      "methodId": "notacion-cientifica",
      "statement": "Una central solar genera una potencia constante $P = 3.6 \\times 10^{8}\\text{ W}$ durante un intervalo $t = 2.5 \\times 10^{3}\\text{ s}$, produciendo una energía total $E = P \\cdot t$. Si cada módulo de baterías almacena exactamente $E_0 = 1.5 \\times 10^{10}\\text{ J}$, calcula el número exacto de módulos que se cargan por completo.",
      "answer": "60",
      "alternatives": [
        "60"
      ],
      "placeholder": "Número exacto de módulos...",
      "whyCorrect": "La energía total es $E = (3.6 \\times 10^8)(2.5 \\times 10^3) = 9.0 \\times 10^{11}\\text{ J}$. Al dividir entre $E_0 = 1.5 \\times 10^{10}\\text{ J}$ resulta $\\frac{9.0}{1.5} \\times 10^{11 - 10} = 6 \\times 10^1 = 60$ módulos.",
      "reviewTip": "En notación científica opera mantisas por un lado y potencias de $10$ por otro usando $10^m \\cdot 10^n = 10^{m+n}$ y $\\frac{10^m}{10^n} = 10^{m-n}$.",
      "hints": [
        "Calcula la energía total $E = P \\cdot t = (3.6 \\times 2.5) \\times 10^{8 + 3}\\text{ J}$.",
        "Verifica que $3.6 \\times 2.5 = 9.0$, así que $E = 9.0 \\times 10^{11}\\text{ J}$.",
        "Divide $N = \\frac{E}{E_0} = \\frac{9.0 \\times 10^{11}}{1.5 \\times 10^{10}} = \\frac{9.0}{1.5} \\times 10^{11 - 10}$."
      ],
      "solutionSteps": [
        "Calculamos la energía total generada: $E = P \\cdot t = (3.6 \\times 10^8)(2.5 \\times 10^3) = (3.6 \\cdot 2.5) \\times 10^{8 + 3} = 9.0 \\times 10^{11}\\text{ J}$.",
        "Planteamos el cociente de módulos: $N = \\frac{E}{E_0} = \\frac{9.0 \\times 10^{11}}{1.5 \\times 10^{10}}$ ($\\because E_0 > 0$).",
        "Simplificamos mantisas y potencias de $10$: $N = \\frac{9.0}{1.5} \\times 10^{11 - 10} = 6 \\times 10^1 = 60 \\implies \\therefore\\; N = 60 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "notacion-cientifica": [
          "Calcula la energía total $E = P \\cdot t = (3.6 \\times 2.5) \\times 10^{8 + 3}\\text{ J}$.",
          "Verifica que $3.6 \\times 2.5 = 9.0$, así que $E = 9.0 \\times 10^{11}\\text{ J}$.",
          "Divide $N = \\frac{E}{E_0} = \\frac{9.0 \\times 10^{11}}{1.5 \\times 10^{10}} = \\frac{9.0}{1.5} \\times 10^{11 - 10}$."
        ],
        "pemdas": [
          "Plantea una sola expresión: $N = \\frac{3.6 \\cdot 2.5 \\cdot 10^{8+3}}{1.5 \\cdot 10^{10}}$.",
          "Simplifica $\\frac{3.6}{1.5} = 2.4$ y multiplica por $2.5$: $2.4 \\times 2.5 = 6$.",
          "Multiplica el coeficiente $6$ por $10^{11-10} = 10$ para obtener $60$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el resultado correcto de la operación $12 + 8 \\div 4 \\cdot 2 - 3^2$?",
      "options": [
        "7",
        "1",
        "11",
        "-1"
      ],
      "correctIndex": 0,
      "explanation": "Primero $3^2 = 9$. Luego división y multiplicación de izquierda a derecha: $8 \\div 4 = 2$ y $2 \\cdot 2 = 4$. Finalmente: $12 + 4 - 9 = 7$.",
      "methodId": "raiz-primero"
    },
    {
      "question": "¿Cómo se expresa $\\frac{1}{\\sqrt[3]{x^2}}$ como una sola potencia con exponente racional para $x > 0$?",
      "options": [
        "$x^{-2/3}$",
        "$x^{-3/2}$",
        "$x^{2/3}$",
        "$-x^{2/3}$"
      ],
      "correctIndex": 0,
      "explanation": "Como $\\sqrt[3]{x^2} = x^{2/3}$, al estar en el denominador pasa al numerador con exponente negativo: $x^{-2/3}$.",
      "methodId": "potencias-fraccionarias"
    },
    {
      "question": "Al simplificar $\\frac{2^5 \\cdot 2^3}{2^6}$ aplicando leyes de los exponentes se obtiene:",
      "options": [
        "4",
        "2",
        "8",
        "16"
      ],
      "correctIndex": 0,
      "explanation": "Sumamos exponentes en el numerador: $2^{5+3} = 2^8$. Luego restamos el exponente del denominador: $2^{8-6} = 2^2 = 4$.",
      "methodId": "potencias-fraccionarias"
    },
    {
      "methodId": "notacion-cientifica",
      "question": "¿Cuál es el resultado de multiplicar $(4 \\times 10^5)(2.5 \\times 10^{-2})$ en notación científica?",
      "options": [
        "$10 \\times 10^4$",
        "$1 \\times 10^4$",
        "$1 \\times 10^3$",
        "$6.5 \\times 10^3$"
      ],
      "correctIndex": 1,
      "explanation": "Multiplicamos las mantisas $4 \\times 2.5 = 10$ y sumamos exponentes $10^{5-2} = 10^3$: $10 \\times 10^3 = 1 \\times 10^4$."
    },
    {
      "methodId": "calculo-mental-distributiva",
      "question": "Aplicando la propiedad distributiva mentalmente, ¿cuánto vale $38 \\times 99$?",
      "options": [
        "$3838$",
        "$3742$",
        "$3762$",
        "$3662$"
      ],
      "correctIndex": 2,
      "explanation": "$38(100 - 1) = 3800 - 38 = 3762$."
    }
  ]
});
})(window.MatInteractiva);
