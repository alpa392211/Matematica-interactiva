/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría — Triángulos, Teorema de Pitágoras, Áreas y Volúmenes
   Archivo: js/data/topics/geo-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria', {
  "id": "geo-1",
  "title": "Triángulos, Teorema de Pitágoras, Áreas y Volúmenes",
  "summary": "Relación pitagórica, semejanza de triángulos y fórmulas métricas esenciales para problemas de optimización.",
  "graphPreset": "sqrt(25 - x^2)",
  "interactiveGraph": {
    "mode": "general",
    "title": "Semicircunferencia y Relación Pitagórica x² + y² = r²",
    "description": "En la semicircunferencia $y = \\sqrt{25 - x^2}$ de radio $r = 5$, cualquier punto $(x_0, y_0)$ forma un triángulo rectángulo con hipotenusa constante $5$.",
    "fnExpr": "sqrt(25 - x^2)",
    "initialX0": 3,
    "presets": [
      {
        "label": "Radio $r = 5:\\; \\sqrt{25 - x^2}$",
        "expr": "sqrt(25 - x^2)",
        "x0": 3
      },
      {
        "label": "Radio $r = 4:\\; \\sqrt{16 - x^2}$",
        "expr": "sqrt(16 - x^2)",
        "x0": 2
      }
    ]
  },
  "theory": {
    "intro": [
      "La **Geometría Métrica** proporciona las ecuaciones de restricción y las funciones objetivo en los problemas de razones de cambio relacionadas y optimización en Cálculo (por ejemplo, maximizar el volumen de un cilindro o minimizar la superficie de un envase).",
      "El **Teorema de Pitágoras** ($a^2 + b^2 = c^2$) permite relacionar lados perpendiculares en cualquier configuración plana o espacial."
    ],
    "prerequisites": [
      "Unidades de longitud ($\\text{m}$), superficie ($\\text{m}^2$) y volumen ($\\text{m}^3$).",
      "Despeje de variables cuadráticas mediante raíz cuadrada positiva."
    ],
    "detailedExplanation": [
      "En todo triángulo rectángulo de catetos $a, b$ e hipotenusa $c$, el área del cuadrado construido sobre la hipotenusa iguala la suma de las áreas de los cuadrados sobre los catetos.",
      "En problemas tridimensionales del Cálculo se utilizan constantemente el volumen del cilindro ($V = \\pi r^2 h$), del cono ($V = \\frac{1}{3}\\pi r^2 h$) y de la esfera ($V = \\frac{4}{3}\\pi r^3$, cuya derivada respecto a $r$ es justamente el área superficial $4\\pi r^2$)."
    ],
    "concepts": [
      {
        "title": "Teorema de Pitágoras",
        "body": "Hipotenusa: $c = \\sqrt{a^2 + b^2}$. Cateto desconocido: $a = \\sqrt{c^2 - b^2}$.",
        "simple": "Pitágoras te deja hallar el tercer lado sabiendo dos cualesquiera de un triángulo rectángulo."
      },
      {
        "title": "Áreas Planas Esenciales",
        "body": "Triángulo: $A = \\frac{bh}{2}$. Trapecio: $A = \\frac{(B+b)h}{2}$. Círculo: $A = \\pi r^2$.",
        "simple": "Las áreas de rectángulo, triángulo y círculo son los bloques básicos para construir casi cualquier superficie más compleja."
      },
      {
        "title": "Volúmenes para Optimización",
        "body": "Caja rectangular: $V = x \\cdot y \\cdot z$. Cilindro: $V = \\pi r^2 h$. Esfera: $V = \\frac{4}{3}\\pi r^3$.",
        "simple": "En problemas de optimización, primero dibujas la caja o cilindro y relacionas su área de material con su volumen."
      }
    ],
    "formulas": [
      {
        "label": "Teorema de Pitágoras, Círculo y Cilindro",
        "expr": "a^2 + b^2 = c^2 \\quad ; \\quad A_{\\circ} = \\pi r^2, \\quad P_{\\circ} = 2\\pi r \\quad ; \\quad V_{\\text{cil}} = \\pi r^2 h",
        "note": "Todas las longitudes (a, b, c, r, h) representan magnitudes positivas (> 0).",
        "simple": "Para un círculo usas $\\pi r^2$ como área; si le das altura $h$, obtienes el cilindro $\\pi r^2 h$; para cualquier triángulo rectángulo la hipotenusa $c$ siempre va sola de un lado en $a^2 + b^2 = c^2$."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema Geométrico",
        "title": "Demostración Algebraica del Teorema de Pitágoras",
        "hypothesis": "Considérese un triángulo rectángulo en el plano euclidiano con catetos $a, b > 0$ e hipotenusa $c > 0$.",
        "statement": "Siempre se cumple $a^2 + b^2 = c^2$.",
        "proofSteps": [
          "Colocamos cuatro copias congruentes de dicho triángulo en las esquinas de un cuadrado exterior de lado $a + b$, de modo que los catetos $a$ y $b$ formen los cuatro bordes.",
          "En el centro queda un cuadrilátero de lado $c$ cuyos ángulos interiores miden $180^\\circ - (\\alpha + \\beta) = 180^\\circ - 90^\\circ = 90^\\circ$, es decir, un cuadrado de área $c^2$.",
          "Igualando el área total del cuadrado grande a la suma de sus cinco piezas: $(a + b)^2 = c^2 + 4\\left(\\frac{ab}{2}\\right)$.",
          "Desarrollando: $a^2 + 2ab + b^2 = c^2 + 2ab \\implies a^2 + b^2 = c^2$. $\\blacksquare$"
        ],
        "simple": "Si metes cuatro copias iguales de un triángulo rectángulo dentro de un cuadrado grande, el espacio vacío del centro es un cuadrado de área $c^2$; comparando las áreas ves por qué $a^2+b^2=c^2$."
      }
    ],
    "simpleIntro": "La geometría traduce longitudes, alturas, áreas y volúmenes en fórmulas que luego usarás para maximizar latas, cercas o cajas en Cálculo.",
    "simplePrereqs": "Solo necesitas recordar que el área mide cuadrados ($\\text{cm}^2$) en una superficie plana y el volumen mide cubos ($\\text{cm}^3$) en un cuerpo 3D.",
    "detailedSimple": [
      "En un triángulo con esquina de $90^\\circ$, los dos lados que forman esa L se elevan al cuadrado y sumados siempre igualan al lado inclinado más largo al cuadrado.",
      "Los volúmenes de prismas o cilindros son simplemente \"área del piso multiplicada por la altura\"; si termina en pico (cono o pirámide) tomas la tercera parte."
    ]
  },
  "methods": [
    {
      "id": "ternas-pitagoricas",
      "badge": "Forma 1 · Ternas pitagóricas",
      "title": "Reconocimiento rápido de ternas enteras ($3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$)",
      "when": "Ahorra muchísimo tiempo en exámenes con triángulos rectángulos de medidas enteras o múltiplos.",
      "idea": "Si identificas la proporción básica o un múltiplo de una terna conocida, obtienes el lado faltante de inmediato sin calcular raíces grandes.",
      "simple": "Casi todos los triángulos rectángulos escolares esconden versiones escaladas de $3$-$4$-$5$ o $5$-$12$-$13$.",
      "steps": [
        "Divide los dos lados conocidos por su MCD para ver si caen en $(3,4,5)$ o $(5,12,13)$.",
        "Deduce el tercer elemento de la terna.",
        "Multiplica nuevamente por el MCD para volver a la escala real."
      ],
      "miniExample": "Hipotenusa $26$ y cateto $10$: divide entre $2 \\implies (13, 5)$, falta $12 \\implies 12\\times 2 = 24$.",
      "moreExamples": [
        {
          "title": "Múltiplo de la terna 3-4-5",
          "problem": "En un triángulo rectángulo con catetos $9$ y $12$, halla la hipotenusa.",
          "steps": [
            "Identifica el factor común $3$: $9 = 3(3)$ y $12 = 3(4)$.",
            "La hipotenusa escala igual: $c = 3(5) = 15$."
          ],
          "result": "$15$"
        },
        {
          "title": "Múltiplo de la terna 5-12-13",
          "problem": "Una escalera de $26\\text{ m}$ se apoya a $10\\text{ m}$ de la pared. ¿Qué altura alcanza?",
          "steps": [
            "Divide entre $2$: hipotenusa $13$, base $5$, que corresponde a la terna $5$-$12$-$13$.",
            "Multiplica el cateto faltante por $2$: $h = 2(12) = 24\\text{ m}$."
          ],
          "result": "$24\\text{ m}$"
        }
      ],
      "tags": [
        "geometria",
        "pitagoras",
        "triangulos"
      ],
      "solverMethodId": "triangle"
    },
    {
      "id": "diferencia-cuadrados-pitagoras",
      "badge": "Forma 2 · Diferencia de cuadrados en Pitágoras",
      "title": "Calcular $\\sqrt{c^2 - a^2}$ factorizando $(c - a)(c + a)$",
      "when": "Excelente cuando $c$ y $a$ son números grandes y haces cálculos sin calculadora.",
      "idea": "En vez de calcular $25^2 - 24^2 = 625 - 576$, usas $(25-24)(25+24) = 1 \\cdot 49 = 49$.",
      "simple": "Usar $(c-a)(c+a)$ reemplaza elevar números enormes al cuadrado por una multiplicación facilita.",
      "steps": [
        "Escribe $b^2 = c^2 - a^2 = (c - a)(c + a)$.",
        "Calcula la resta y la suma (números mucho menores) y multiplícalos.",
        "Saca la raíz cuadrada del resultado."
      ],
      "miniExample": "$c=13, a=5 \\implies b^2 = (13-5)(13+5) = 8 \\cdot 18 = 144 \\implies b = 12$.",
      "moreExamples": [
        {
          "title": "Cateto con números grandes sin calculadora",
          "problem": "Halla el cateto $b$ si $c = 41$ y $a = 40$.",
          "steps": [
            "Usa $b^2 = c^2 - a^2 = (41 - 40)(41 + 40) = 1 \\cdot 81$.",
            "Extrae la raíz cuadrada: $b = \\sqrt{81} = 9$."
          ],
          "result": "$9$"
        },
        {
          "title": "Factorización rápida con raíz exacta",
          "problem": "Calcula $b = \\sqrt{29^2 - 21^2}$.",
          "steps": [
            "Factoriza la diferencia: $(29 - 21)(29 + 21) = 8 \\cdot 50 = 400$.",
            "Saca raíz: $\\sqrt{400} = 20$."
          ],
          "result": "$20$"
        }
      ],
      "tags": [
        "geometria",
        "pitagoras",
        "algebra"
      ],
      "solverMethodId": "triangle"
    },
    {
      "id": "heron-vs-altura",
      "badge": "Forma 3 · Herón vs. Altura",
      "title": "Área con fórmula de Herón vs. descomposición por altura",
      "when": "Cuando conoces los 3 lados de un triángulo cualquiera y no tienes ningún ángulo.",
      "idea": "Herón calcula el área directamente desde el semiperímetro $s$; alternativamente trazas una altura y aplicas Pitágoras en los dos triángulos rectángulos.",
      "simple": "Herón evita buscar ángulos o alturas; solo promedias la mitad del perímetro y multiplicas cuatro numeritos bajo la raíz.",
      "steps": [
        "Con Herón: calcula $s = \\frac{a+b+c}{2}$ y luego $A = \\sqrt{s(s-a)(s-b)(s-c)}$.",
        "Con altura: parte la base en $x$ y $c-x$, iguala $h^2 = a^2 - x^2 = b^2 - (c-x)^2$ y saca $h$."
      ],
      "miniExample": "Con lados $13, 14, 15$, $s=21 \\implies A = \\sqrt{21\\cdot 8\\cdot 7\\cdot 6} = 84$.",
      "moreExamples": [
        {
          "title": "Triángulo escaleno con fórmula de Herón",
          "problem": "Calcula el área del triángulo de lados $13$, $14$ y $15$.",
          "steps": [
            "Semiperímetro: $s = \\frac{13 + 14 + 15}{2} = 21$.",
            "$A = \\sqrt{21(8)(7)(6)} = \\sqrt{(3 \\cdot 7)(8)(7)(2 \\cdot 3)} = \\sqrt{3^2 \\cdot 7^2 \\cdot 4^2} = 3 \\cdot 7 \\cdot 4$."
          ],
          "result": "$84\\text{ u}^2$"
        },
        {
          "title": "Triángulo isósceles por altura",
          "problem": "Halla el área de un triángulo isósceles de lados $10, 10$ y base $12$.",
          "steps": [
            "La altura divide la base en dos mitades de $6$; por terna $6$-$8$-$10$, $h = 8$.",
            "Aplica $A = \\frac{12 \\cdot 8}{2} = 48$."
          ],
          "result": "$48\\text{ u}^2$"
        }
      ],
      "tags": [
        "geometria",
        "areas",
        "triangulos"
      ]
    },
    {
      "id": "determinante-shoelace",
      "badge": "Forma 4 · Determinante / Shoelace",
      "title": "Área de polígonos por coordenadas (Fórmula del Cordón / Determinante)",
      "when": "Cuando conoces las coordenadas $(x_i, y_i)$ de los vértices de un triángulo o polígono cualquiera en el plano.",
      "idea": "Ordena los vértices en sentido antihorario, repite el primero al final y calcula $A = \\frac{1}{2}\\left|\\sum (x_i y_{i+1} - y_i x_{i+1})\\right|$.",
      "simple": "Escribes los puntos uno debajo del otro, multiplicas en diagonal hacia abajo, restas las diagonales hacia arriba y divides entre $2$.",
      "steps": [
        "Lista los vértices $(x_1, y_1), (x_2, y_2), \\dots, (x_n, y_n)$ en orden consecutivo y repite $(x_1, y_1)$.",
        "Suma todos los productos diagonales descendentes $D = \\sum x_i y_{i+1}$ y ascendentes $U = \\sum y_i x_{i+1}$.",
        "El área exacta es $A = \\frac{1}{2}|D - U|$."
      ],
      "miniExample": "Triángulo $(0,0), (4,0), (1,3)$: $D = 0\\cdot 0 + 4\\cdot 3 + 1\\cdot 0 = 12$, $U = 0$, luego $A = \\frac{1}{2}|12 - 0| = 6$.",
      "moreExamples": [
        {
          "title": "Triángulo con vértices inclinados",
          "problem": "Calcula el área del triángulo con vértices $A(1, 2), B(5, 3), C(2, 6)$.",
          "steps": [
            "Diagonales descendentes: $1(3) + 5(6) + 2(2) = 3 + 30 + 4 = 37$.",
            "Diagonales ascendentes: $2(5) + 3(2) + 6(1) = 10 + 6 + 6 = 22$.",
            "Área: $A = \\frac{1}{2}|37 - 22| = \\frac{15}{2} = 7.5$."
          ],
          "result": "$7.5\\;\\text{u}^2$"
        },
        {
          "title": "Área de cuadrilátero",
          "problem": "Halla el área del cuadrilátero $(0,0), (3,1), (2,4), (0,3)$.",
          "steps": [
            "$D = 0(1) + 3(4) + 2(3) + 0(0) = 18$; $U = 0(3) + 1(2) + 4(0) + 3(0) = 2$.",
            "$A = \\frac{1}{2}|18 - 2| = 8$."
          ],
          "result": "$8\\;\\text{u}^2$"
        }
      ],
      "tags": [
        "geometria",
        "areas",
        "coordenadas"
      ]
    },
    {
      "id": "vectores-punto-cruz",
      "badge": "Forma 5 · Vectores y proyecciones",
      "title": "Vectores: producto punto, ángulos, proyecciones y producto cruz",
      "when": "Para comprobar perpendicularidad, hallar ángulos entre segmentos, proyectar fuerzas o calcular áreas de paralelogramos.",
      "idea": "Usa $\\vec{u}\\cdot\\vec{v} = u_x v_x + u_y v_y = |\\vec{u}||\\vec{v}|\\cos\\theta$ (cero si son perpendiculares) y $|\\vec{u}\\times\\vec{v}| = |u_x v_y - u_y v_x|$ para el área.",
      "simple": "El producto punto te dice qué tanto apuntan dos flechas hacia el mismo lado (si da $0$, forman $90^\\circ$); el producto cruz te da el área del paralelogramo que forman.",
      "steps": [
        "Construye los vectores desde un vértice común: $\\vec{u} = B - A$, $\\vec{v} = C - A$.",
        "Para ángulo o perpendicularidad calcula $\\vec{u}\\cdot\\vec{v}$; para proyección usa $\\operatorname{proy}_{\\vec{v}}\\vec{u} = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|^2}\\vec{v}$.",
        "Para área de triángulo con vectores usa $A = \\frac{1}{2}|u_x v_y - u_y v_x|$."
      ],
      "miniExample": "Para $\\vec{u} = (3, 4)$ y $\\vec{v} = (-4, 3)$: $\\vec{u}\\cdot\\vec{v} = -12 + 12 = 0 \\implies$ son perpendiculares.",
      "moreExamples": [
        {
          "title": "Proyección ortogonal de un vector",
          "problem": "Halla la proyección de $\\vec{u} = (4, 2)$ sobre $\\vec{v} = (3, 0)$.",
          "steps": [
            "Calculamos $\\vec{u}\\cdot\\vec{v} = 4(3) + 2(0) = 12$ y $|\\vec{v}|^2 = 9$.",
            "Proyección: $\\frac{12}{9}(3, 0) = (4, 0)$."
          ],
          "result": "$(4, 0)$"
        },
        {
          "title": "Área con producto cruz en 2D",
          "problem": "Halla el área del paralelogramo formado por $\\vec{u} = (3, 1)$ y $\\vec{v} = (1, 4)$.",
          "steps": [
            "Identificamos las componentes $u_x = 3, u_y = 1$ y $v_x = 1, v_y = 4$.",
            "Calculamos el determinante $2\\times 2$: $A = |u_x v_y - u_y v_x| = |3(4) - 1(1)| = |12 - 1| = 11$."
          ],
          "result": "$11\\;\\text{u}^2$"
        }
      ],
      "tags": [
        "geometria",
        "vectores",
        "proyeccion"
      ]
    }
  ],
  "examples": [
    {
      "title": "Cálculo de cateto desconocido y área de un triángulo rectángulo",
      "problem": "Un triángulo rectángulo tiene una hipotenusa de $13\\text{ cm}$ y una base de $5\\text{ cm}$. Calcula su altura $h$ y su área.",
      "steps": [
        {
          "title": "Despejar el cateto altura h del Teorema de Pitágoras",
          "math": "5^2 + h^2 = 13^2 \\Rightarrow h^2 = 169 - 25 = 144 \\Rightarrow h = \\sqrt{144} = 12\\text{ cm}",
          "reason": "Restamos el cuadrado del cateto conocido al cuadrado de la hipotenusa."
        },
        {
          "title": "Calcular el área del triángulo",
          "math": "A = \\frac{5 \\cdot 12}{2} = 30\\text{ cm}^2",
          "reason": "Multiplicamos la base por la altura y dividimos entre 2."
        }
      ],
      "simple": "Como conoces la hipotenusa ($13$) y un cateto ($5$), restas los cuadrados ($169 - 25 = 144$) y sacas raíz ($12$) antes de multiplicar base por altura entre $2$.",
      "alternativeMethods": [
        {
          "methodId": "diferencia-cuadrados-pitagoras",
          "badge": "Método 2 · Diferencia de cuadrados",
          "title": "Calcular $b^2 = (13 - 5)(13 + 5)$ sin cuadrados grandes",
          "when": "Atajo limpio para calcular catetos mentalmente.",
          "steps": [
            "$b^2 = (13 - 5)(13 + 5) = 8 \\cdot 18 = 144$.",
            "Saca raíz: $b = 12\\text{ cm}$.",
            "Área: $A = \\frac{5 \\cdot 12}{2} = 30\\text{ cm}^2$."
          ],
          "result": "Cateto $b = 12\\text{ cm}$, Área $= 30\\text{ cm}^2$",
          "simple": "Restar y sumar $13$ con $5$ ($8 \\times 18$) evita elevar al cuadrado números grandes."
        }
      ],
      "methodId": "diferencia-cuadrados-pitagoras"
    },
    {
      "title": "Volumen y área superficial de una esfera y un cilindro",
      "problem": "Calcula el volumen exacto de una esfera de radio $r = 3\\text{ cm}$ y compáralo con el volumen de un cilindro de igual radio $r = 3\\text{ cm}$ y altura $h = 4\\text{ cm}$.",
      "steps": [
        {
          "title": "Calcular el volumen de la esfera con V = (4/3)π r³",
          "math": "V_{\\text{esf}} = \\frac{4}{3}\\pi(3)^3 = \\frac{4}{3}\\pi(27) = 36\\pi\\text{ cm}^3 \\approx 113.10\\text{ cm}^3",
          "reason": "Sustituimos r = 3 y simplificamos 27/3 = 9."
        },
        {
          "title": "Calcular el volumen del cilindro con V = π r² h",
          "math": "V_{\\text{cil}} = \\pi(3)^2(4) = 36\\pi\\text{ cm}^3 \\approx 113.10\\text{ cm}^3",
          "reason": "Ambos sólidos tienen exactamente el mismo volumen de 36π cm³."
        }
      ],
      "simple": "Para la esfera solo metes el radio al cubo en $\\frac{4}{3}\\pi r^3$; para el cilindro multiplicas el área del círculo base por su altura y sumas las dos tapas si buscas la superficie.",
      "alternativeMethods": [
        {
          "methodId": "heron-vs-altura",
          "badge": "Método 2 · Comparación relativa de volúmenes (Arquímedes)",
          "title": "Relación $2:3$ entre esfera y cilindro circunscrito",
          "when": "Curiosidad geométrica útil para comprobar órdenes de magnitud.",
          "steps": [
            "Un cilindro que abraza justo a una esfera de radio $r=3$ tiene altura $h = 2r = 6$ y volumen $\\pi(9)(6) = 54\\pi$.",
            "La esfera siempre ocupa exactamente $\\frac{2}{3}$ de ese cilindro: $\\frac{2}{3}(54\\pi) = 36\\pi\\text{ cm}^3$."
          ],
          "result": "$V_{\\text{esf}} = 36\\pi\\text{ cm}^3$",
          "simple": "Arquímedes demostró que cualquier esfera ocupa exactamente dos terceras partes de la lata cilíndrica en la que encaja justo."
        }
      ],
      "methodId": "heron-vs-altura"
    },
    {
      "title": "Área exacta mediante la fórmula de Herón y altura perpendicular",
      "problem": "Un triángulo escaleno tiene lados $a = 13\\text{ cm}$, $b = 14\\text{ cm}$ y $c = 15\\text{ cm}$. Calcula su área mediante Herón y la altura relativa al lado $b$.",
      "steps": [
        {
          "title": "Obtener el semiperímetro s y aplicar Herón",
          "math": "s = \\frac{13 + 14 + 15}{2} = 21 \\implies A = \\sqrt{21(21-13)(21-14)(21-15)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6}",
          "reason": "Agrupamos factores primos: 21·8·7·6 = (3·7)·2³·7·(2·3) = 2⁴·3²·7²."
        },
        {
          "title": "Extraer raíces exactas y despejar la altura h_b",
          "math": "A = 2^2 \\cdot 3 \\cdot 7 = 84\\text{ cm}^2 \\quad ; \\quad h_b = \\frac{2A}{b} = \\frac{168}{14} = 12\\text{ cm}",
          "reason": "Esta altura divide la base 14 en dos segmentos 5 y 9, formando las ternas pitagóricas 5-12-13 y 9-12-15."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "sqrt(25 - x^2)",
        "tangentX": 3
      },
      "simple": "Calculas primero la mitad del perímetro ($s=21$), multiplicas $21(21-13)(21-14)(21-15)$ y le sacas raíz ($84$); una vez sabes el área, despejas la altura dividiendo el doble del área entre la base.",
      "alternativeMethods": [
        {
          "methodId": "ternas-pitagoricas",
          "badge": "Método 2 · Dos triángulos rectángulos (Pitágoras)",
          "title": "Dividir la base $b = 14$ usando la altura $h$",
          "when": "Si no recuerdas la fórmula de Herón y conoces las ternas pitagóricas.",
          "steps": [
            "Parte la base $14$ en $x$ y $14 - x$. Igualando $h^2$: $13^2 - x^2 = 15^2 - (14 - x)^2$.",
            "Simplifica: $169 - x^2 = 225 - (196 - 28x + x^2) \\implies 169 = 29 + 28x \\implies x = 5$.",
            "Entonces $h = \\sqrt{13^2 - 5^2} = 12$ (terna $5$-$12$-$13$ a la izquierda y $9$-$12$-$15$ a la derecha), y $A = \\frac{14 \\cdot 12}{2} = 84$."
          ],
          "result": "Área $= 84\\text{ cm}^2$, Altura $= 12\\text{ cm}$",
          "simple": "El triángulo $13\\text{-}14\\text{-}15$ está pegado por dos triángulos rectángulos famosos: uno $5\\text{-}12\\text{-}13$ y otro $9\\text{-}12\\text{-}15$ compartiendo altura $12$."
        }
      ],
      "methodId": "heron-vs-altura"
    }
  ],
  "commonMistakes": [
    {
      "title": "Distribuir la raíz cuadrada sobre una suma",
      "wrong": "$\\sqrt{a^2 + b^2} = a + b$",
      "right": "$\\sqrt{a^2 + b^2} \\neq a + b \\quad (\\text{por ejemplo, } \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5 \\neq 7)$",
      "advice": "La raíz cuadrada nunca es distributiva respecto a la suma ni a la resta.",
      "simple": "Una raíz cuadrada NO se puede repartir sobre una suma: calcula primero $3^2 + 4^2 = 25$ antes de sacar raíz para obtener $5$, jamás saques raíz a $3^2$ y $4^2$ por separado.",
      "methodId": "diferencia-cuadrados-pitagoras"
    }
  ],
  "exercises": [
    {
      "id": "geo-1-ex1",
      "level": "basico",
      "statement": "Calcula la longitud de la hipotenusa de un triángulo rectángulo cuyos catetos miden $6\\text{ m}$ y $8\\text{ m}$.",
      "answer": "10",
      "alternatives": [
        "10"
      ],
      "placeholder": "Longitud de la hipotenusa...",
      "whyCorrect": "Por el Teorema de Pitágoras, $c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.",
      "reviewTip": "Aplica $c = \\sqrt{a^2 + b^2}$ sumando los cuadrados de los catetos antes de extraer la raíz.",
      "hints": [
        "Usa la fórmula del Teorema de Pitágoras: $c = \\sqrt{a^2 + b^2}$.",
        "Eleva al cuadrado ambos catetos: $6^2 = 36$ y $8^2 = 64$.",
        "Suma $36 + 64$ y calcula su raíz cuadrada."
      ],
      "solutionSteps": [
        "$c^2 = 6^2 + 8^2 = 36 + 64 = 100$.",
        "$c = \\sqrt{100} = 10\\text{ m}$."
      ],
      "methodId": "diferencia-cuadrados-pitagoras",
      "hintsByMethod": {
        "diferencia-cuadrados-pitagoras": [
          "Usa la fórmula del Teorema de Pitágoras: $c = \\sqrt{a^2 + b^2}$.",
          "Eleva al cuadrado ambos catetos: $6^2 = 36$ y $8^2 = 64$.",
          "Suma $36 + 64$ y calcula su raíz cuadrada."
        ],
        "ternas-pitagoricas": [
          "Usando el enfoque **Reconocimiento rápido de ternas enteras ($3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$)**: Divide los dos lados conocidos por su MCD para ver si caen en $(3,4,5)$ o $(5,12,13)$.",
          "Eleva al cuadrado ambos catetos: $6^2 = 36$ y $8^2 = 64$.",
          "Suma $36 + 64$ y calcula su raíz cuadrada."
        ],
        "vectores-punto-cruz": [
          "Enfoque alternativo (**Vectores y proyecciones**): Construye los vectores desde un vértice común: $\\vec{u} = B - A$, $\\vec{v} = C - A$.",
          "Eleva al cuadrado ambos catetos: $6^2 = 36$ y $8^2 = 64$.",
          "Suma $36 + 64$ y calcula su raíz cuadrada."
        ]
      }
    },
    {
      "id": "geo-1-ex2",
      "level": "intermedio",
      "statement": "Una escalera de $15\\text{ m}$ se apoya contra una pared vertical. Si el pie de la escalera está a $9\\text{ m}$ de la base de la pared, ¿a qué altura alcanza la escalera?",
      "answer": "12",
      "alternatives": [
        "12"
      ],
      "placeholder": "Altura en metros...",
      "whyCorrect": "Despejando el cateto vertical: $h = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\text{ m}$.",
      "reviewTip": "Como conoces la hipotenusa ($15$) y un cateto ($9$), debes restar $15^2 - 9^2$ antes de sacar la raíz cuadrada.",
      "hints": [
        "La escalera actúa como la hipotenusa ($c = 15$) y la distancia al muro es un cateto ($a = 9$).",
        "Plantea $9^2 + h^2 = 15^2$.",
        "Despeja $h = \\sqrt{225 - 81}$."
      ],
      "solutionSteps": [
        "$h^2 = 15^2 - 9^2 = 225 - 81 = 144$.",
        "$h = \\sqrt{144} = 12\\text{ m}$."
      ],
      "methodId": "diferencia-cuadrados-pitagoras",
      "hintsByMethod": {
        "diferencia-cuadrados-pitagoras": [
          "La escalera actúa como la hipotenusa ($c = 15$) y la distancia al muro es un cateto ($a = 9$).",
          "Plantea $9^2 + h^2 = 15^2$.",
          "Despeja $h = \\sqrt{225 - 81}$."
        ],
        "ternas-pitagoricas": [
          "Usando el enfoque **Reconocimiento rápido de ternas enteras ($3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$)**: Divide los dos lados conocidos por su MCD para ver si caen en $(3,4,5)$ o $(5,12,13)$.",
          "Plantea $9^2 + h^2 = 15^2$.",
          "Despeja $h = \\sqrt{225 - 81}$."
        ]
      }
    },
    {
      "id": "geo-1-ex3",
      "level": "avanzado",
      "statement": "Halla el área exacta de un triángulo equilátero cuyo lado mide $L = 4\\text{ cm}$. (Puedes escribir `4*sqrt(3)`).",
      "answer": "4*sqrt(3)",
      "alternatives": [
        "4*sqrt(3)",
        "4sqrt(3)",
        "6.9282"
      ],
      "placeholder": "Ej: 4*sqrt(3)",
      "whyCorrect": "La altura divide la base en dos segmentos de $2\\text{ cm}$, por lo que $h = \\sqrt{4^2 - 2^2} = 2\\sqrt{3}$ y el área es $\\frac{4 \\cdot 2\\sqrt{3}}{2} = 4\\sqrt{3}$.",
      "reviewTip": "Calcula primero la altura $h = \\sqrt{L^2 - (L/2)^2}$ y luego multiplica base por altura entre $2$.",
      "hints": [
        "Al trazar la altura de un triángulo equilátero de lado $4$, la base se divide en dos segmentos de $2\\text{ cm}$.",
        "Por Pitágoras, la altura cumple $h = \\sqrt{4^2 - 2^2} = \\sqrt{12} = 2\\sqrt{3}$.",
        "Calcula el área como $A = \\frac{\\text{base} \\cdot h}{2} = \\frac{4 \\cdot 2\\sqrt{3}}{2}$."
      ],
      "solutionSteps": [
        "Altura por Pitágoras: $h = \\sqrt{4^2 - 2^2} = \\sqrt{12} = 2\\sqrt{3}\\text{ cm}$.",
        "Área: $A = \\frac{4 \\cdot 2\\sqrt{3}}{2} = 4\\sqrt{3}\\text{ cm}^2$."
      ],
      "methodId": "diferencia-cuadrados-pitagoras",
      "hintsByMethod": {
        "diferencia-cuadrados-pitagoras": [
          "Al trazar la altura de un triángulo equilátero de lado $4$, la base se divide en dos segmentos de $2\\text{ cm}$.",
          "Por Pitágoras, la altura cumple $h = \\sqrt{4^2 - 2^2} = \\sqrt{12} = 2\\sqrt{3}$.",
          "Calcula el área como $A = \\frac{\\text{base} \\cdot h}{2} = \\frac{4 \\cdot 2\\sqrt{3}}{2}$."
        ],
        "ternas-pitagoricas": [
          "Usando el enfoque **Reconocimiento rápido de ternas enteras ($3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$)**: Divide los dos lados conocidos por su MCD para ver si caen en $(3,4,5)$ o $(5,12,13)$.",
          "Por Pitágoras, la altura cumple $h = \\sqrt{4^2 - 2^2} = \\sqrt{12} = 2\\sqrt{3}$.",
          "Calcula el área como $A = \\frac{\\text{base} \\cdot h}{2} = \\frac{4 \\cdot 2\\sqrt{3}}{2}$."
        ]
      }
    },
    {
      "id": "geo-1-ex4",
      "level": "intermedio",
      "statement": "Una rampa recta de acceso mide $10\\text{ m}$ de longitud inclinada y alcanza una plataforma a $6\\text{ m}$ de altura vertical. ¿Cuántos metros mide su proyección horizontal sobre el suelo?",
      "answer": "8",
      "alternatives": [
        "8"
      ],
      "placeholder": "Distancia horizontal en m...",
      "whyCorrect": "Por el Teorema de Pitágoras con hipotenusa $c = 10$ y cateto vertical $b = 6$: $a = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ m}$.",
      "reviewTip": "La longitud inclinada de la rampa es siempre la hipotenusa del triángulo rectángulo.",
      "hints": [
        "Identifica la hipotenusa $c = 10\\text{ m}$ y el cateto conocido $b = 6\\text{ m}$.",
        "Despeja el cateto horizontal: $a^2 = 10^2 - 6^2 = 100 - 36$.",
        "Saca raíz cuadrada de $64$."
      ],
      "solutionSteps": [
        "Teorema de Pitágoras: $a^2 + 6^2 = 10^2$.",
        "$a = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ m}$."
      ],
      "methodId": "diferencia-cuadrados-pitagoras",
      "hintsByMethod": {
        "diferencia-cuadrados-pitagoras": [
          "Identifica la hipotenusa $c = 10\\text{ m}$ y el cateto conocido $b = 6\\text{ m}$.",
          "Despeja el cateto horizontal: $a^2 = 10^2 - 6^2 = 100 - 36$.",
          "Saca raíz cuadrada de $64$."
        ],
        "ternas-pitagoricas": [
          "Usando el enfoque **Reconocimiento rápido de ternas enteras ($3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$)**: Divide los dos lados conocidos por su MCD para ver si caen en $(3,4,5)$ o $(5,12,13)$.",
          "Despeja el cateto horizontal: $a^2 = 10^2 - 6^2 = 100 - 36$.",
          "Saca raíz cuadrada de $64$."
        ],
        "heron-vs-altura": [
          "Enfoque alternativo (**Herón vs. Altura**): Con Herón: calcula $s = \\frac{a+b+c}{2}$ y luego $A = \\sqrt{s(s-a)(s-b)(s-c)}$.",
          "Despeja el cateto horizontal: $a^2 = 10^2 - 6^2 = 100 - 36$.",
          "Saca raíz cuadrada de $64$."
        ]
      }
    },
    {
      "id": "geo-1-ex5",
      "level": "avanzado",
      "statement": "Un tanque cilíndrico para almacenar agua destilada tiene radio $r = 3\\text{ m}$ y altura $h = 5\\text{ m}$. Calcula su volumen exacto en $\\text{m}^3$ dejando la respuesta en términos de $\\pi$ (ej. `15*pi` o `15pi`).",
      "answer": "45*pi",
      "alternatives": [
        "45pi",
        "45*pi",
        "45\\pi"
      ],
      "placeholder": "Volumen exacto (ej: 45pi)...",
      "whyCorrect": "El volumen del cilindro es $V = \\pi r^2 h = \\pi (3)^2 (5) = 9 \\cdot 5\\pi = 45\\pi\\text{ m}^3$.",
      "reviewTip": "Aplica $V = \\pi r^2 h$ multiplicando el radio al cuadrado por la altura.",
      "hints": [
        "Usa la fórmula del volumen del cilindro: $V = \\pi r^2 h$.",
        "Eleva primero el radio al cuadrado: $r^2 = 3^2 = 9$.",
        "Multiplica $9 \\times 5$ manteniendo $\\pi$ simbólico."
      ],
      "solutionSteps": [
        "$V = \\pi r^2 h = \\pi (3)^2 (5) = 45\\pi\\text{ m}^3$."
      ],
      "methodId": "heron-vs-altura",
      "hintsByMethod": {
        "heron-vs-altura": [
          "Usa la fórmula del volumen del cilindro: $V = \\pi r^2 h$.",
          "Eleva primero el radio al cuadrado: $r^2 = 3^2 = 9$.",
          "Multiplica $9 \\times 5$ manteniendo $\\pi$ simbólico."
        ],
        "ternas-pitagoricas": [
          "Usando el enfoque **Reconocimiento rápido de ternas enteras ($3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$)**: Divide los dos lados conocidos por su MCD para ver si caen en $(3,4,5)$ o $(5,12,13)$.",
          "Eleva primero el radio al cuadrado: $r^2 = 3^2 = 9$.",
          "Multiplica $9 \\times 5$ manteniendo $\\pi$ simbólico."
        ],
        "determinante-shoelace": [
          "Enfoque alternativo (**Determinante / Shoelace**): Lista los vértices $(x_1, y_1), (x_2, y_2), \\dots, (x_n, y_n)$ en orden consecutivo y repite $(x_1, y_1)$.",
          "Eleva primero el radio al cuadrado: $r^2 = 3^2 = 9$.",
          "Multiplica $9 \\times 5$ manteniendo $\\pi$ simbólico."
        ]
      }
    },
    {
      "id": "geo-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "En un triángulo rectángulo con hipotenusa $c = 17$ y cateto $a = 8$, calcula la longitud del otro cateto $b$.",
      "answer": "15",
      "alternatives": [
        "15"
      ],
      "placeholder": "Longitud del cateto b...",
      "whyCorrect": "Por el Teorema de Pitágoras, $b = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15$ (terna pitagórica $8$-$15$-$17$).",
      "reviewTip": "Como buscas un cateto y no la hipotenusa, debes restar los cuadrados: $b = \\sqrt{c^2 - a^2}$ (o factorizar $(c - a)(c + a)$).",
      "hints": [
        "Plantea la relación pitagórica $a^2 + b^2 = c^2$ y despeja $b = \\sqrt{c^2 - a^2}$.",
        "Sustituye $c = 17$ y $a = 8$: $b = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64}$.",
        "Calcula $\\sqrt{225}$ (o reconoce la terna pitagórica $8$-$15$-$17$)."
      ],
      "solutionSteps": [
        "Despejamos el cateto desconocido: $b = \\sqrt{c^2 - a^2} = \\sqrt{17^2 - 8^2}$.",
        "Evaluamos el radicando: $289 - 64 = 225$.",
        "Extraemos la raíz positiva: $b = \\sqrt{225} = 15$."
      ],
      "methodId": "ternas-pitagoricas",
      "hintsByMethod": {
        "ternas-pitagoricas": [
          "Plantea la relación pitagórica $a^2 + b^2 = c^2$ y despeja $b = \\sqrt{c^2 - a^2}$.",
          "Sustituye $c = 17$ y $a = 8$: $b = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64}$.",
          "Calcula $\\sqrt{225}$ (o reconoce la terna pitagórica $8$-$15$-$17$)."
        ],
        "diferencia-cuadrados-pitagoras": [
          "Factoriza la diferencia de cuadrados: $17^2 - 8^2 = (17 - 8)(17 + 8)$.",
          "Calcula cada factor: $17 - 8 = 9$ y $17 + 8 = 25$.",
          "Saca la raíz de cada cuadrado perfecto: $b = \\sqrt{9 \\cdot 25} = 3 \\cdot 5 = 15$."
        ]
      }
    },
    {
      "id": "geo-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula el área exacta de un triángulo cuyos lados miden $a = 13$, $b = 14$ y $c = 15$.",
      "answer": "84",
      "alternatives": [
        "84"
      ],
      "placeholder": "Área exacta...",
      "whyCorrect": "Con semiperímetro $s = \\frac{13 + 14 + 15}{2} = 21$, la fórmula de Herón da $A = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84$.",
      "reviewTip": "Calcula primero el semiperímetro $s = \\frac{a + b + c}{2} = 21$ y factoriza los cuatro factores de $s(s-a)(s-b)(s-c)$ antes de extraer la raíz.",
      "hints": [
        "Calcula el semiperímetro: $s = \\frac{13 + 14 + 15}{2} = 21$.",
        "Aplica la fórmula de Herón: $A = \\sqrt{s(s - a)(s - b)(s - c)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6}$.",
        "Agrupa en cuadrados perfectos: $21 \\cdot 8 \\cdot 7 \\cdot 6 = (3 \\cdot 7) \\cdot 8 \\cdot 7 \\cdot (2 \\cdot 3) = 3^2 \\cdot 7^2 \\cdot 4^2$ y extrae la raíz."
      ],
      "solutionSteps": [
        "Hallamos el semiperímetro: $s = \\frac{13 + 14 + 15}{2} = \\frac{42}{2} = 21$.",
        "Sustituimos en la fórmula de Herón: $$A = \\sqrt{21(21 - 13)(21 - 14)(21 - 15)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6}$$",
        "Factorizamos bajo la raíz: $A = \\sqrt{(3 \\cdot 7)(2^3)(7)(2 \\cdot 3)} = \\sqrt{3^2 \\cdot 7^2 \\cdot 2^4} = 3 \\cdot 7 \\cdot 4 = 84$."
      ],
      "methodId": "heron-vs-altura",
      "hintsByMethod": {
        "heron-vs-altura": [
          "Calcula el semiperímetro: $s = \\frac{13 + 14 + 15}{2} = 21$.",
          "Aplica la fórmula de Herón: $A = \\sqrt{s(s - a)(s - b)(s - c)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6}$.",
          "Agrupa en cuadrados perfectos: $21 \\cdot 8 \\cdot 7 \\cdot 6 = (3 \\cdot 7) \\cdot 8 \\cdot 7 \\cdot (2 \\cdot 3) = 3^2 \\cdot 7^2 \\cdot 4^2$ y extrae la raíz."
        ],
        "ternas-pitagoricas": [
          "Traza la altura $h$ perpendicular al lado de longitud $14$, dividiéndolo en dos segmentos de longitudes $5$ y $9$.",
          "Reconoce las dos ternas pitagóricas pegadas por la altura común $h = 12$: $(5, 12, 13)$ y $(9, 12, 15)$.",
          "Calcula el área con base $14$ y altura $12$: $A = \\frac{14 \\cdot 12}{2} = 84$."
        ]
      }
    },
    {
      "id": "geo-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula el área del triángulo con vértices $A(1, 2)$, $B(7, 4)$ y $C(3, 10)$.",
      "answer": "22",
      "alternatives": [
        "22"
      ],
      "placeholder": "Área exacta...",
      "whyCorrect": "Aplicando la fórmula del determinante (cordón), $A = \\frac{1}{2}|1(4 - 10) + 7(10 - 2) + 3(2 - 4)| = \\frac{1}{2}|-6 + 56 - 6| = \\frac{44}{2} = 22$.",
      "reviewTip": "Verifica el orden cíclico de las coordenadas en $A = \\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$ y no olvides dividir por $2$ al final.",
      "hints": [
        "Aplica la fórmula del cordón (determinante): $A = \\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$.",
        "Sustituye $(1, 2)$, $(7, 4)$ y $(3, 10)$: $1(4 - 10) + 7(10 - 2) + 3(2 - 4) = -6 + 56 - 6$.",
        "Toma el valor absoluto $|44| = 44$ y divide entre $2$."
      ],
      "solutionSteps": [
        "Usamos la fórmula de área por coordenadas: $$A = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|$$",
        "Sustituimos $A(1, 2)$, $B(7, 4)$ y $C(3, 10)$: $$A = \\frac{1}{2}\\left|1(4 - 10) + 7(10 - 2) + 3(2 - 4)\\right| = \\frac{1}{2}|-6 + 56 - 6|$$",
        "Simplificamos: $A = \\frac{1}{2}|44| = 22$."
      ],
      "methodId": "determinante-shoelace",
      "hintsByMethod": {
        "determinante-shoelace": [
          "Aplica la fórmula del cordón (determinante): $A = \\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$.",
          "Sustituye $(1, 2)$, $(7, 4)$ y $(3, 10)$: $1(4 - 10) + 7(10 - 2) + 3(2 - 4) = -6 + 56 - 6$.",
          "Toma el valor absoluto $|44| = 44$ y divide entre $2$."
        ],
        "vectores-punto-cruz": [
          "Forma dos vectores desde el vértice $A(1, 2)$: $\\vec{AB} = \\langle 6, 2 \\rangle$ y $\\vec{AC} = \\langle 2, 8 \\rangle$.",
          "Calcula la magnitud de su producto cruz 2D: $|6 \\cdot 8 - 2 \\cdot 2| = |48 - 4| = 44$.",
          "El área del triángulo es la mitad del paralelogramo: $A = \\frac{44}{2} = 22$."
        ]
      }
    },
    {
      "id": "geo-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "vectores-punto-cruz",
      "statement": "Dados los vértices $A(2, -1)$, $B(6, 2)$ y $C(4, 7)$, calcula el área exacta del triángulo $\\triangle ABC$ mediante el producto cruz bidimensional de los vectores $\\vec{u} = \\overrightarrow{AB}$ y $\\vec{v} = \\overrightarrow{AC}$.",
      "answer": "13",
      "alternatives": [
        "13"
      ],
      "placeholder": "Área exacta del triángulo...",
      "whyCorrect": "Los vectores son $\\vec{u} = (6 - 2, 2 - (-1)) = (4, 3)$ y $\\vec{v} = (4 - 2, 7 - (-1)) = (2, 8)$. El área es $\\frac{1}{2}|u_x v_y - u_y v_x| = \\frac{1}{2}|4(8) - 3(2)| = \\frac{26}{2} = 13$.",
      "reviewTip": "Resta siempre las coordenadas del vértice común $A$ para formar $\\overrightarrow{AB}$ y $\\overrightarrow{AC}$, y recuerda multiplicar el determinante por $\\frac{1}{2}$.",
      "hints": [
        "Construye los dos vectores desde el vértice $A(2, -1)$: $\\vec{u} = B - A = (4, 3)$ y $\\vec{v} = C - A = (2, 8)$.",
        "Calcula el determinante (producto cruz 2D): $u_x v_y - u_y v_x = 4(8) - 3(2) = 26$.",
        "Divide el valor absoluto entre $2$ para hallar el área del triángulo: $\\frac{|26|}{2}$."
      ],
      "solutionSteps": [
        "Obtenemos los vectores de dos lados concurrentes en $A$: $\\vec{u} = \\overrightarrow{AB} = (6 - 2,\\; 2 - (-1)) = (4, 3)$ y $\\vec{v} = \\overrightarrow{AC} = (4 - 2,\\; 7 - (-1)) = (2, 8)$.",
        "Evaluamos la magnitud del producto cruz bidimensional: $|\\vec{u} \\times \\vec{v}| = |4(8) - 3(2)| = |32 - 6| = 26$.",
        "El área del triángulo es la mitad del área del paralelogramo generado: $A = \\frac{1}{2}(26) = 13 \\implies \\therefore\\; A = 13 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "vectores-punto-cruz": [
          "Construye los dos vectores desde el vértice $A(2, -1)$: $\\vec{u} = B - A = (4, 3)$ y $\\vec{v} = C - A = (2, 8)$.",
          "Calcula el determinante (producto cruz 2D): $u_x v_y - u_y v_x = 4(8) - 3(2) = 26$.",
          "Divide el valor absoluto entre $2$ para hallar el área del triángulo: $\\frac{|26|}{2}$."
        ],
        "determinante-shoelace": [
          "Aplica la fórmula del cordón (Shoelace): $A = \\frac{1}{2}|x_A(y_B - y_C) + x_B(y_C - y_A) + x_C(y_A - y_B)|$.",
          "Sustituye: $\\frac{1}{2}|2(2 - 7) + 6(7 - (-1)) + 4(-1 - 2)| = \\frac{1}{2}|-10 + 48 - 12|$.",
          "Evalúa $\\frac{1}{2}|26| = 13$."
        ]
      }
    },
    {
      "id": "geo-1-ex10",
      "level": "avanzado",
      "style": "aplicado",
      "methodId": "diferencia-cuadrados-pitagoras",
      "statement": "Un contenedor prismático rectangular tiene aristas de longitudes $a = 3\\text{ m}$, $b = 4\\text{ m}$ y altura $c = 12\\text{ m}$. Calcula la longitud exacta de su diagonal espacial interior $D$ (en metros).",
      "answer": "13",
      "alternatives": [
        "13",
        "D = 13"
      ],
      "placeholder": "Longitud exacta D en metros...",
      "whyCorrect": "La diagonal de la base mide $d = \\sqrt{3^2 + 4^2} = 5\\text{ m}$. Aplicando Pitágoras en el triángulo rectángulo vertical formado por $d$ y $c$, $D = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ m}$.",
      "reviewTip": "La diagonal espacial de un ortoedro de aristas $a, b, c$ cumple el Teorema de Pitágoras en 3D: $D = \\sqrt{a^2 + b^2 + c^2}$.",
      "hints": [
        "Calcula primero la diagonal $d$ de la base rectangular usando la terna pitagórica $(3, 4, 5)$.",
        "Forma un segundo triángulo rectángulo perpendicular a la base con catetos $d = 5$ y $c = 12$.",
        "Aplica Pitágoras: $D = \\sqrt{5^2 + 12^2} = \\sqrt{169}$."
      ],
      "solutionSteps": [
        "Calculamos la diagonal $d$ de la base rectangular: $d = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ m}$ ($\\because d > 0$).",
        "Como la arista vertical $c = 12\\text{ m}$ es perpendicular a la base, $d$ y $c$ son los catetos de un triángulo rectángulo cuya hipotenusa es $D$.",
        "Aplicamos Pitágoras en 3D: $D = \\sqrt{d^2 + c^2} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ m} \\implies \\therefore\\; D = 13\\text{ m} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "diferencia-cuadrados-pitagoras": [
          "Calcula primero la diagonal $d$ de la base rectangular usando la terna pitagórica $(3, 4, 5)$.",
          "Forma un segundo triángulo rectángulo perpendicular a la base con catetos $d = 5$ y $c = 12$.",
          "Aplica Pitágoras: $D = \\sqrt{5^2 + 12^2} = \\sqrt{169}$."
        ],
        "ternas-pitagoricas": [
          "Reconoce dos ternas pitagóricas encadenadas: primero $(3, 4, 5)$ en la base.",
          "Luego usa la hipotenusa $5$ como cateto junto con la altura $12$ en la terna $(5, 12, 13)$.",
          "Así la diagonal espacial mide directamente $D = 13\\text{ m}$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el área exacta de un círculo cuyo diámetro mide 10 cm?",
      "options": [
        "$25\\pi\\text{ cm}^2$",
        "$100\\pi\\text{ cm}^2$",
        "$10\\pi\\text{ cm}^2$",
        "$50\\pi\\text{ cm}^2$"
      ],
      "correctIndex": 0,
      "explanation": "Si el diámetro es $10\\text{ cm}$, el radio es $r = 5\\text{ cm}$. Por tanto $A = \\pi r^2 = \\pi (5)^2 = 25\\pi\\text{ cm}^2$.",
      "methodId": "heron-vs-altura"
    },
    {
      "methodId": "ternas-pitagoricas",
      "question": "En un triángulo rectángulo con hipotenusa $13$ y un cateto de $5$, ¿cuánto mide el otro cateto?",
      "options": [
        "$8$",
        "$12$",
        "$\\sqrt{194}$",
        "$10$"
      ],
      "correctIndex": 1,
      "explanation": "Es la terna pitagórica clásica $5$-$12$-$13$: $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$."
    },
    {
      "methodId": "heron-vs-altura",
      "question": "Un triángulo tiene lados $a = 5, b = 5, c = 6$ (semiperímetro $s = 8$). ¿Cuál es su área por Herón?",
      "options": [
        "$24$",
        "$15$",
        "$12$",
        "$10$"
      ],
      "correctIndex": 2,
      "explanation": "$A = \\sqrt{s(s-a)(s-b)(s-c)} = \\sqrt{8 \\cdot 3 \\cdot 3 \\cdot 2} = \\sqrt{144} = 12$."
    },
    {
      "methodId": "determinante-shoelace",
      "question": "Usando la fórmula del determinante (Shoelace), ¿cuál es el área del triángulo con vértices $(0,0), (6,0)$ y $(2,5)$?",
      "options": [
        "$12$",
        "$30$",
        "$10$",
        "$15$"
      ],
      "correctIndex": 3,
      "explanation": "$A = \\frac{1}{2}|0\\cdot 0 + 6\\cdot 5 + 2\\cdot 0 - 0| = \\frac{1}{2}(30) = 15$."
    },
    {
      "methodId": "vectores-punto-cruz",
      "question": "¿Qué valor de $k$ hace que los vectores $\\vec{u} = (2, 3)$ y $\\vec{v} = (6, k)$ sean perpendiculares?",
      "options": [
        "$k = -4$",
        "$k = 4$",
        "$k = 9$",
        "$k = -9$"
      ],
      "correctIndex": 0,
      "explanation": "Son perpendiculares cuando $\\vec{u}\\cdot\\vec{v} = 0$: $2(6) + 3k = 0 \\implies 3k = -12 \\implies k = -4$."
    }
  ]
});
})(window.MatInteractiva);
