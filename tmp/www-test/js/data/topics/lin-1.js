/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra Lineal y Vectores — Vectores en ℝ² y ℝ³, Producto Punto, Producto Cruz, Rectas y Planos en el Espacio
   Archivo: js/data/topics/lin-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra-lineal', {
    "id": "lin-1",
    "title": "Vectores en ℝ² y ℝ³, Producto Punto, Producto Cruz, Rectas y Planos en el Espacio",
    "summary": "Componentes y norma de vectores en ℝ² y ℝ³, vector unitario, producto punto, ángulo y proyecciones ortogonales, producto cruz y áreas, ecuaciones de rectas y planos en el espacio.",
    "graphPreset": "0.75*x",
    "interactiveGraph": {
      "mode": "general",
      "title": "Dirección Vectorial, Ortogonalidad y Trazas de Planos",
      "description": "Explora la línea de acción del vector $\\mathbf{u} = \\langle 4, 3 \\rangle$ ($y = 0.75x$), su dirección ortogonal $\\langle -3, 4 \\rangle$ y la traza en el plano $xy$ de un plano espacial.",
      "fnExpr": "0.75*x",
      "initialX0": 4,
      "presets": [
        {
          "label": "Vector $\\langle 4, 3 \\rangle$: $y = 0.75x$",
          "expr": "0.75*x",
          "x0": 4
        },
        {
          "label": "Ortogonal $\\langle -3, 4 \\rangle$: $y = -\\frac{4}{3}x$",
          "expr": "-(4/3)*x",
          "x0": -3
        },
        {
          "label": "Traza del plano $2x + y = 6$: $y = 6 - 2x$",
          "expr": "6 - 2*x",
          "x0": 2
        }
      ]
    },
    "theory": {
      "intro": [
        "En física, robótica, gráficos 3D y análisis estructural, magnitudes como la velocidad, la fuerza, el torque y el campo eléctrico requieren indicar no solo cuánto miden, sino **hacia dónde apuntan**. Un **vector** en $\\mathbb{R}^2$ o $\\mathbb{R}^3$ captura magnitud y dirección en un solo objeto algebraico.",
        "Mediante el **producto punto** medimos ángulos, ortogonalidad y proyecciones; mediante el **producto cruz** en $\\mathbb{R}^3$ construimos vectores normales y calculamos áreas y volúmenes; y combinando ambos describimos **rectas y planos** en el espacio tridimensional con total precisión analítica."
      ],
      "prerequisites": [
        "Coordenadas cartesianas en el plano $\\mathbb{R}^2$ y Teorema de Pitágoras para calcular distancias.",
        "Razones trigonométricas básicas ($\\sin\\theta, \\cos\\theta$) y Ley de Cosenos.",
        "Cálculo elemental de determinantes $2 \\times 2$ para desarrollar el producto cruz."
      ],
      "detailedExplanation": [
        "**1. Vectores en $\\mathbb{R}^2$ y $\\mathbb{R}^3$, norma y vector unitario:** Un vector con punto inicial $P(x_1, y_1, z_1)$ y punto final $Q(x_2, y_2, z_2)$ tiene componentes $\\overrightarrow{PQ} = \\langle x_2 - x_1, y_2 - y_1, z_2 - z_1 \\rangle$. Su **magnitud o norma euclidiana** es $\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$. Dividiendo un vector no nulo entre su norma se obtiene el **vector unitario** $\\hat{\\mathbf{u}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$ de longitud $1$ con su misma dirección.",
        "**2. Producto punto (escalar), ángulo y proyecciones:** Dados $\\mathbf{u} = \\langle u_1, u_2, u_3 \\rangle$ y $\\mathbf{v} = \\langle v_1, v_2, v_3 \\rangle$, su **producto punto** es el escalar $\\mathbf{u} \\cdot \\mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$. Dos vectores no nulos son **ortogonales** ($90^\\circ$) si y solo si $\\mathbf{u} \\cdot \\mathbf{v} = 0$. Además, la **proyección ortogonal** de $\\mathbf{v}$ sobre $\\mathbf{u}$ descompone a $\\mathbf{v}$ en una componente paralela y otra perpendicular a $\\mathbf{u}$.",
        "**3. Producto cruz (vectorial) en $\\mathbb{R}^3$:** Exclusivo del espacio tridimensional, el **producto cruz** $\\mathbf{u} \\times \\mathbf{v}$ produce un **vector** perpendicular simultáneamente a $\\mathbf{u}$ y a $\\mathbf{v}$ (regla de la mano derecha), calculable mediante el determinante simbólico con $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$. Su magnitud $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta$ mide exactamente el **área del paralelogramo** generado por $\\mathbf{u}$ y $\\mathbf{v}$.",
        "**4. Rectas y planos en $\\mathbb{R}^3$:** Una **recta** queda determinada por un punto $P_0(x_0, y_0, z_0)$ y un **vector director** $\\mathbf{d} = \\langle a, b, c \\rangle$ mediante $\\mathbf{r}(t) = \\mathbf{r}_0 + t\\mathbf{d}$. Un **plano** queda determinado por un punto $P_0$ y un **vector normal** $\\mathbf{n} = \\langle A, B, C \\rangle$ mediante $\\mathbf{n} \\cdot \\overrightarrow{P_0 P} = 0$, que al expandir da la ecuación general $Ax + By + Cz = D$."
      ],
      "simpleIntro": "Un vector es una flecha con coordenadas que te dice cuánto avanzas en $x$, en $y$ y en $z$. El producto punto devuelve un número que te dice qué tan alineadas están dos flechas; el producto cruz devuelve una nueva flecha perpendicular a las dos anteriores en 3D; y con estas piezas construyes cualquier recta o plano en el espacio.",
      "simplePrereqs": "Solo necesitas dominar Pitágoras para calcular longitudes, álgebra básica para restar coordenadas y trigonometría elemental para ángulos.",
      "detailedSimple": [
        "Para obtener el vector que va de $P$ a $Q$ siempre restas \"destino menos origen\" ($Q - P$). Su longitud es simplemente Pitágoras en 2 o 3 dimensiones.",
        "El producto punto multiplica componente a componente y suma: si da $0$, las flechas forman un ángulo recto perfecto de $90^\\circ$.",
        "El producto cruz solo vive en 3D: te entrega la flecha perpendicular que sobresale del plano formado por $\\mathbf{u}$ y $\\mathbf{v}$, y su largo es el área del paralelogramo entre ambos.",
        "Para definir una recta necesitas un punto y la flecha que indica hacia dónde avanza; para definir un plano necesitas un punto y la flecha que sale perpendicular a su superficie."
      ],
      "concepts": [
        {
          "title": "1. Norma, Vector Unitario y Base Canónica",
          "body": "Todo vector $\\mathbf{v} = \\langle v_1, v_2, v_3 \\rangle$ se escribe como combinación lineal $\\mathbf{v} = v_1\\mathbf{i} + v_2\\mathbf{j} + v_3\\mathbf{k}$, con norma $\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$ y dirección unitaria $\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$.",
          "simple": "Dividir cada coordenada de un vector entre su longitud lo encoge o estira hasta medir exactamente $1$ sin cambiar hacia dónde apunta."
        },
        {
          "title": "2. Producto Punto y Proyección Ortogonal",
          "body": "$$\\mathbf{u} \\cdot \\mathbf{v} = \\sum u_i v_i = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta, \\qquad \\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\left(\\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|^2}\\right)\\mathbf{u}$$",
          "simple": "La proyección es la \"sombra\" que proyecta el vector $\\mathbf{v}$ cuando alumbras perpendicularmente sobre la recta del vector $\\mathbf{u}$."
        },
        {
          "title": "3. Producto Cruz y Anticonmutatividad",
          "body": "$$\\mathbf{u} \\times \\mathbf{v} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ u_1 & u_2 & u_3 \\\\ v_1 & v_2 & v_3 \\end{vmatrix}, \\qquad \\mathbf{v} \\times \\mathbf{u} = -(\\mathbf{u} \\times \\mathbf{v})$$ Si $\\mathbf{u}$ y $\\mathbf{v}$ son paralelos, $\\mathbf{u} \\times \\mathbf{v} = \\mathbf{0}$.",
          "simple": "Cambiar el orden en el producto cruz voltea la flecha al sentido contrario (cambia todos los signos). Si dos flechas son paralelas, no forman área y su cruz es el vector cero."
        },
        {
          "title": "4. Rectas y Planos en $\\mathbb{R}^3$",
          "body": "Recta: $x = x_0 + at,\\; y = y_0 + bt,\\; z = z_0 + ct$. Plano: $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0 \\iff Ax + By + Cz = D$, donde $\\mathbf{n} = \\langle A, B, C \\rangle$ es normal al plano.",
          "simple": "En la ecuación de un plano $Ax + By + Cz = D$, los números que multiplican a $x, y, z$ forman directamente el vector perpendicular al plano."
        }
      ],
      "formulas": [
        {
          "label": "Ángulo entre Dos Vectores",
          "expr": "\\cos\\theta = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|}, \\qquad \\mathbf{u} \\perp \\mathbf{v} \\iff \\mathbf{u} \\cdot \\mathbf{v} = 0",
          "note": "El signo de u·v clasifica el ángulo: positivo (agudo), cero (recto) y negativo (obtuso).",
          "simple": "Divide el producto punto entre el producto de longitudes para obtener $\\cos\\theta$; si el numerador es $0$, son perpendiculares."
        },
        {
          "label": "Área de Paralelogramo, Triángulo y Triple Producto Escalar",
          "expr": "A_{\\text{paralelogramo}} = \\|\\mathbf{u} \\times \\mathbf{v}\\|, \\qquad A_{\\triangle} = \\frac{1}{2}\\|\\mathbf{u} \\times \\mathbf{v}\\|, \\qquad V_{\\text{paralelepípedo}} = |\\mathbf{w} \\cdot (\\mathbf{u} \\times \\mathbf{v})|",
          "note": "Si el triple producto escalar es 0, los tres vectores son coplanares.",
          "simple": "La longitud del producto cruz da el área del paralelogramo; la mitad es el área del triángulo, y el triple producto da el volumen 3D."
        },
        {
          "label": "Ecuaciones Simétricas de la Recta en $\\mathbb{R}^3$",
          "expr": "\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c} \\qquad (a, b, c \\neq 0)",
          "note": "Si alguna componente del vector director es 0 (p. ej. c = 0), se escribe por separado z = z₀.",
          "simple": "Despejas el parámetro $t$ de las tres ecuaciones paramétricas y las igualas entre sí."
        },
        {
          "label": "Distancia de un Punto $P_1(x_1, y_1, z_1)$ a un Plano $Ax + By + Cz = D$",
          "expr": "d(P_1, \\Pi) = \\frac{|Ax_1 + By_1 + Cz_1 - D|}{\\sqrt{A^2 + B^2 + C^2}}",
          "note": "Es la magnitud de la proyección escalar del vector P₀P₁ sobre el vector normal n = ⟨A, B, C⟩.",
          "simple": "Sustituyes el punto en la ecuación del plano igualada a cero, tomas valor absoluto y divides entre la longitud del vector normal."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Geométrico Fundamental",
          "title": "Equivalencia entre Forma Algebraica y Geométrica del Producto Punto",
          "hypothesis": "Sean $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^3$ dos vectores no nulos que forman un ángulo $\\theta \\in [0, \\pi]$.",
          "statement": "El producto punto algebraico satisface la identidad $$\\mathbf{u} \\cdot \\mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 = \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta$$",
          "proofSteps": [
            "Forma el triángulo cuyos lados son $\\mathbf{u}$, $\\mathbf{v}$ y el vector diferencia $\\mathbf{u} - \\mathbf{v}$, cuyo lado opuesto al ángulo $\\theta$ mide $\\|\\mathbf{u} - \\mathbf{v}\\|$.",
            "Por la Ley de Cosenos aplicada a ese triángulo: $\\|\\mathbf{u} - \\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2 - 2\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$.",
            "Por otro lado, expandiendo por componentes: $\\|\\mathbf{u} - \\mathbf{v}\\|^2 = \\sum_{i=1}^3 (u_i - v_i)^2 = \\sum u_i^2 + \\sum v_i^2 - 2\\sum u_i v_i = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2 - 2(\\mathbf{u} \\cdot \\mathbf{v})$.",
            "Igualando ambas expresiones y cancelando $\\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2$ y el factor $-2$, se concluye $\\mathbf{u} \\cdot \\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$. $\\blacksquare$"
          ],
          "simple": "Esta fórmula une el álgebra de coordenadas con la geometría de ángulos gracias directamente a la Ley de Cosenos en el triángulo formado por $\\mathbf{u}$, $\\mathbf{v}$ y $\\mathbf{u} - \\mathbf{v}$."
        },
        {
          "badge": "Teorema de Ortogonalidad en $\\mathbb{R}^3$",
          "title": "Ortogonalidad del Producto Cruz e Identidad de Lagrange",
          "hypothesis": "Sean $\\mathbf{u} = \\langle u_1, u_2, u_3 \\rangle$ y $\\mathbf{v} = \\langle v_1, v_2, v_3 \\rangle$ dos vectores en $\\mathbb{R}^3$.",
          "statement": "El vector $\\mathbf{w} = \\mathbf{u} \\times \\mathbf{v}$ es ortogonal tanto a $\\mathbf{u}$ como a $\\mathbf{v}$, y su norma cumple $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta$.",
          "proofSteps": [
            "Por definición $\\mathbf{u} \\times \\mathbf{v} = \\langle u_2 v_3 - u_3 v_2,\\; u_3 v_1 - u_1 v_3,\\; u_1 v_2 - u_2 v_1 \\rangle$.",
            "Calculando el producto punto con $\\mathbf{u}$: $\\mathbf{u} \\cdot (\\mathbf{u} \\times \\mathbf{v}) = u_1 u_2 v_3 - u_1 u_3 v_2 + u_2 u_3 v_1 - u_2 u_1 v_3 + u_3 u_1 v_2 - u_3 u_2 v_1 = 0$ (cancelación por pares); análogamente $\\mathbf{v} \\cdot (\\mathbf{u} \\times \\mathbf{v}) = 0$.",
            "Desarrollando algebraicamente los cuadrados se verifica la Identidad de Lagrange: $\\|\\mathbf{u} \\times \\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2\\|\\mathbf{v}\\|^2 - (\\mathbf{u} \\cdot \\mathbf{v})^2$.",
            "Sustituyendo $\\mathbf{u} \\cdot \\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$ resulta $\\|\\mathbf{u} \\times \\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2\\|\\mathbf{v}\\|^2(1 - \\cos^2\\theta) = \\|\\mathbf{u}\\|^2\\|\\mathbf{v}\\|^2\\sin^2\\theta$; al ser $\\sin\\theta \\ge 0$ para $\\theta \\in [0, \\pi]$, se obtiene $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta$. $\\blacksquare$"
          ],
          "simple": "Por construcción algebraica todos los términos de $\\mathbf{u} \\cdot (\\mathbf{u} \\times \\mathbf{v})$ se cancelan a cero, garantizando $90^\\circ$, y la Identidad de Lagrange demuestra que su longitud mide el área base $\\times$ altura."
        }
      ]
    },
    "methods": [
      {
        "id": "componentes-norma-unitario",
        "badge": "Forma 1 · Componentes, Norma y Unitario",
        "title": "Construir $\\overrightarrow{PQ} = Q - P$, calcular $\\|\\mathbf{v}\\|$ y normalizar $\\hat{\\mathbf{u}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$",
        "when": "Cuando necesitas expresar un desplazamiento entre dos puntos, sumar vectores o escalar un vector a longitud deseada.",
        "idea": "Resta punto final menos punto inicial componente a componente, aplica Pitágoras para la magnitud y divide por la norma para obtener dirección pura.",
        "simple": "Siempre \"final menos inicial\" para las componentes, raíz de suma de cuadrados para la longitud, y dividir entre esa longitud para hacerlo unitario.",
        "steps": [
          "Calcula $\\mathbf{v} = Q - P = \\langle x_2 - x_1, y_2 - y_1, z_2 - z_1 \\rangle$ (o realiza la combinación lineal $a\\mathbf{u} + b\\mathbf{v}$).",
          "Calcula la norma $\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$.",
          "Divide cada componente por $\\|\\mathbf{v}\\|$ para obtener el vector unitario $\\hat{\\mathbf{u}}$ (y multiplica por $L$ si necesitas longitud $L$)."
        ],
        "miniExample": "De $P(1,2,0)$ a $Q(4,6,0)$: $\\overrightarrow{PQ} = \\langle 3, 4, 0 \\rangle$, $\\|\\overrightarrow{PQ}\\| = 5$, unitario $\\langle 3/5, 4/5, 0 \\rangle$.",
        "moreExamples": [
          {
            "title": "Vector de magnitud dada en la misma dirección",
            "problem": "Halla un vector de longitud $14$ en la dirección de $\\mathbf{v} = \\langle 2, -3, 6 \\rangle$.",
            "steps": [
              "Calcula la norma: $\\|\\mathbf{v}\\| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.",
              "Vector unitario: $\\hat{\\mathbf{u}} = \\frac{1}{7}\\langle 2, -3, 6 \\rangle$.",
              "Escala a longitud $14$: $14\\hat{\\mathbf{u}} = 2\\langle 2, -3, 6 \\rangle = \\langle 4, -6, 12 \\rangle$."
            ],
            "result": "$\\langle 4, -6, 12 \\rangle$"
          },
          {
            "title": "Combinación lineal de vectores en $\\mathbb{R}^3$",
            "problem": "Si $\\mathbf{a} = \\langle 1, -2, 3 \\rangle$ y $\\mathbf{b} = \\langle 4, 0, -1 \\rangle$, calcula $\\|2\\mathbf{a} - \\mathbf{b}\\|$.",
            "steps": [
              "Escala $2\\mathbf{a} = \\langle 2, -4, 6 \\rangle$.",
              "Resta $\\mathbf{b}$: $2\\mathbf{a} - \\mathbf{b} = \\langle 2 - 4, -4 - 0, 6 - (-1) \\rangle = \\langle -2, -4, 7 \\rangle$.",
              "Calcula la norma: $\\sqrt{(-2)^2 + (-4)^2 + 7^2} = \\sqrt{4 + 16 + 49} = \\sqrt{69}$."
            ],
            "result": "$\\sqrt{69}$"
          }
        ],
        "tags": ["algebra-lineal", "vectores", "norma", "unitario"]
      },
      {
        "id": "producto-punto-angulo",
        "badge": "Forma 2 · Producto Punto y Ortogonalidad",
        "title": "Calcular $\\mathbf{u} \\cdot \\mathbf{v}$, hallar el ángulo $\\theta$ y verificar perpendicularidad",
        "when": "Para determinar ángulos entre vectores, trabajo mecánico $W = \\mathbf{F} \\cdot \\mathbf{d}$ o parámetros que garantizan ortogonalidad.",
        "idea": "Multiplica componentes homólogas y súmalas; usa $\\cos\\theta = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ o impón $\\mathbf{u} \\cdot \\mathbf{v} = 0$ para perpendicularidad.",
        "simple": "Multiplicas $x$ con $x$, $y$ con $y$, $z$ con $z$ y sumas todo. Si esa suma da $0$, los vectores forman $90^\\circ$.",
        "steps": [
          "Calcula el escalar $\\mathbf{u} \\cdot \\mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3$.",
          "Si solo buscas ortogonalidad, iguala $\\mathbf{u} \\cdot \\mathbf{v} = 0$ y despeja la incógnita.",
          "Si buscas el ángulo $\\theta$, calcula $\\|\\mathbf{u}\\|$ y $\\|\\mathbf{v}\\|$ y despeja $\\theta = \\arccos\\!\\left(\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}\\right)$."
        ],
        "miniExample": "$\\langle 1, 2, -1 \\rangle \\cdot \\langle 3, -1, 1 \\rangle = 3 - 2 - 1 = 0 \\implies$ vectores ortogonales ($\\theta = 90^\\circ$).",
        "moreExamples": [
          {
            "title": "Ángulo exacto entre dos vectores en $\\mathbb{R}^3$",
            "problem": "Halla el ángulo entre $\\mathbf{u} = \\langle 1, 1, 0 \\rangle$ y $\\mathbf{v} = \\langle 0, 1, 1 \\rangle$.",
            "steps": [
              "Producto punto: $\\mathbf{u} \\cdot \\mathbf{v} = 1(0) + 1(1) + 0(1) = 1$.",
              "Normas: $\\|\\mathbf{u}\\| = \\sqrt{2}$ y $\\|\\mathbf{v}\\| = \\sqrt{2}$, luego $\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| = 2$.",
              "Coseno: $\\cos\\theta = \\frac{1}{2} \\implies \\theta = 60^\\circ = \\frac{\\pi}{3}$."
            ],
            "result": "$\\theta = 60^\\circ = \\frac{\\pi}{3}$"
          },
          {
            "title": "Trabajo realizado por una fuerza constante",
            "problem": "Una fuerza $\\mathbf{F} = \\langle 10, 4, -2 \\rangle\\text{ N}$ desplaza una caja según $\\mathbf{d} = \\langle 3, 2, 5 \\rangle\\text{ m}$. Calcula el trabajo $W$.",
            "steps": [
              "Aplica la definición vectorial de trabajo: $W = \\mathbf{F} \\cdot \\mathbf{d}$.",
              "Multiplica componente a componente: $10(3) + 4(2) + (-2)(5) = 30 + 8 - 10$.",
              "Suma: $W = 28\\text{ J}$."
            ],
            "result": "$W = 28\\text{ J}$"
          }
        ],
        "tags": ["algebra-lineal", "vectores", "producto-punto", "angulo"]
      },
      {
        "id": "proyeccion-ortogonal",
        "badge": "Forma 3 · Proyección Escalar y Vectorial",
        "title": "Descomponer $\\mathbf{v} = \\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} + \\mathbf{v}_{\\perp}$",
        "when": "Para hallar la componente de una fuerza a lo largo de una rampa, distancias a rectas u ortogonalización (Gram-Schmidt).",
        "idea": "La componente escalar mide con signo cuánto mide la sombra de $\\mathbf{v}$ sobre $\\mathbf{u}$; al multiplicarla por el unitario $\\hat{\\mathbf{u}}$ se obtiene el vector proyección.",
        "simple": "Cuidado con el orden: al proyectar $\\mathbf{v}$ SOBRE $\\mathbf{u}$, quien va al cuadrado en el denominador y multiplicando afuera es siempre el vector base $\\mathbf{u}$.",
        "steps": [
          "Calcula $\\mathbf{u} \\cdot \\mathbf{v}$ y $\\|\\mathbf{u}\\|^2 = \\mathbf{u} \\cdot \\mathbf{u}$ (del vector base sobre el cual proyectas).",
          "Obtén la proyección escalar $\\operatorname{comp}_{\\mathbf{u}}\\mathbf{v} = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|}$ y la vectorial $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|^2}\\mathbf{u}$.",
          "Si necesitas la parte ortogonal, resta: $\\mathbf{v}_{\\perp} = \\mathbf{v} - \\operatorname{proy}_{\\mathbf{u}}\\mathbf{v}$ (y verifica que $\\mathbf{v}_{\\perp} \\cdot \\mathbf{u} = 0$)."
        ],
        "miniExample": "Proyectar $\\mathbf{v} = \\langle 4, 2 \\rangle$ sobre $\\mathbf{u} = \\langle 1, 1 \\rangle$: $\\frac{4+2}{1+1}\\langle 1, 1 \\rangle = 3\\langle 1, 1 \\rangle = \\langle 3, 3 \\rangle$.",
        "moreExamples": [
          {
            "title": "Descomposición ortogonal completa en $\\mathbb{R}^2$",
            "problem": "Descompón $\\mathbf{v} = \\langle 5, 1 \\rangle$ como suma de un vector paralelo y uno perpendicular a $\\mathbf{u} = \\langle 3, 4 \\rangle$.",
            "steps": [
              "Calcula $\\mathbf{u} \\cdot \\mathbf{v} = 15 + 4 = 19$ y $\\|\\mathbf{u}\\|^2 = 9 + 16 = 25$.",
              "Parte paralela: $\\mathbf{v}_{\\parallel} = \\frac{19}{25}\\langle 3, 4 \\rangle = \\left\\langle \\frac{57}{25}, \\frac{76}{25} \\right\\rangle$.",
              "Parte perpendicular: $\\mathbf{v}_{\\perp} = \\langle 5, 1 \\rangle - \\left\\langle \\frac{57}{25}, \\frac{76}{25} \\right\\rangle = \\left\\langle \\frac{68}{25}, -\\frac{51}{25} \\right\\rangle$ (comprobación: $3(68) + 4(-51) = 204 - 204 = 0$)."
            ],
            "result": "$\\mathbf{v}_{\\parallel} = \\left\\langle \\frac{57}{25}, \\frac{76}{25} \\right\\rangle$, $\\mathbf{v}_{\\perp} = \\left\\langle \\frac{68}{25}, -\\frac{51}{25} \\right\\rangle$"
          },
          {
            "title": "Componente escalar negativa (ángulo obtuso)",
            "problem": "Halla $\\operatorname{comp}_{\\mathbf{u}}\\mathbf{v}$ para $\\mathbf{v} = \\langle -2, 1, 0 \\rangle$ sobre $\\mathbf{u} = \\langle 1, 0, 0 \\rangle$.",
            "steps": [
              "Producto punto: $\\mathbf{u} \\cdot \\mathbf{v} = -2$.",
              "Norma del vector base: $\\|\\mathbf{u}\\| = 1$.",
              "Componente escalar: $\\operatorname{comp}_{\\mathbf{u}}\\mathbf{v} = \\frac{-2}{1} = -2$ (el signo menos indica que la proyección apunta en sentido opuesto a $\\mathbf{u}$)."
            ],
            "result": "$-2$"
          }
        ],
        "tags": ["algebra-lineal", "vectores", "proyeccion", "ortogonal"]
      },
      {
        "id": "producto-cruz-area",
        "badge": "Forma 4 · Producto Cruz, Normal y Áreas",
        "title": "Desarrollar $\\mathbf{u} \\times \\mathbf{v}$ por cofactores $3 \\times 3$ y hallar áreas",
        "when": "Para construir un vector normal a un plano, calcular torque $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}$ o áreas de paralelogramos y triángulos en 3D.",
        "idea": "Expande el determinante simbólico con $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ respetando los signos alternados $(+, -, +)$ y comprueba ortogonalidad haciendo producto punto con $\\mathbf{u}$ y $\\mathbf{v}$.",
        "simple": "Recuerda el signo MENOS en la componente central $\\mathbf{j}$; al terminar, haz producto punto con los vectores originales para verificar que dé cero.",
        "steps": [
          "Arma el determinante simbólico con $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ en la fila 1, $\\mathbf{u}$ en la fila 2 y $\\mathbf{v}$ en la fila 3.",
          "Expande por la primera fila: $(u_2 v_3 - u_3 v_2)\\mathbf{i} - (u_1 v_3 - u_3 v_1)\\mathbf{j} + (u_1 v_2 - u_2 v_1)\\mathbf{k}$.",
          "Comprueba que $(\\mathbf{u} \\times \\mathbf{v}) \\cdot \\mathbf{u} = 0$; si te piden área, calcula $\\|\\mathbf{u} \\times \\mathbf{v}\\|$ (o la mitad para un triángulo)."
        ],
        "miniExample": "$\\langle 1, 0, 0 \\rangle \\times \\langle 0, 1, 0 \\rangle = \\langle 0, 0, 1 \\rangle$ ($\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$).",
        "moreExamples": [
          {
            "title": "Vector unitario perpendicular a dos vectores",
            "problem": "Halla un vector unitario ortogonal tanto a $\\mathbf{u} = \\langle 1, 2, 0 \\rangle$ como a $\\mathbf{v} = \\langle 0, 1, 2 \\rangle$.",
            "steps": [
              "Calcula el producto cruz: $\\mathbf{w} = \\langle 2(2)-0(1), -(1(2)-0(0)), 1(1)-2(0) \\rangle = \\langle 4, -2, 1 \\rangle$.",
              "Verifica ortogonalidad: $\\mathbf{w} \\cdot \\mathbf{u} = 4 - 4 + 0 = 0$ y $\\mathbf{w} \\cdot \\mathbf{v} = 0 - 2 + 2 = 0$.",
              "Normaliza dividiendo por $\\|\\mathbf{w}\\| = \\sqrt{16 + 4 + 1} = \\sqrt{21}$: $\\hat{\\mathbf{n}} = \\frac{1}{\\sqrt{21}}\\langle 4, -2, 1 \\rangle$."
            ],
            "result": "$\\pm \\frac{1}{\\sqrt{21}}\\langle 4, -2, 1 \\rangle$"
          },
          {
            "title": "Volumen de un paralelepípedo por triple producto escalar",
            "problem": "Halla el volumen del paralelepípedo generado por $\\mathbf{a} = \\langle 2, 0, 0 \\rangle$, $\\mathbf{b} = \\langle 1, 3, 0 \\rangle$ y $\\mathbf{c} = \\langle 0, 2, 4 \\rangle$.",
            "steps": [
              "Calcula primero $\\mathbf{b} \\times \\mathbf{c} = \\langle 3(4) - 0, -(1(4) - 0), 1(2) - 0 \\rangle = \\langle 12, -4, 2 \\rangle$.",
              "Haz el producto punto con $\\mathbf{a}$: $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = 2(12) + 0 + 0 = 24$.",
              "Toma el valor absoluto: $V = |24| = 24$ unidades cúbicas."
            ],
            "result": "$V = 24$"
          }
        ],
        "tags": ["algebra-lineal", "vectores", "producto-cruz", "areas"]
      },
      {
        "id": "rectas-en-el-espacio",
        "badge": "Forma 5 · Rectas en $\\mathbb{R}^3$",
        "title": "Escribir ecuaciones vectorial, paramétricas y simétricas de una recta en el espacio",
        "when": "Cuando conoces dos puntos $P, Q$ o un punto $P_0$ y un vector director $\\mathbf{d}$, o debes hallar la intersección de dos rectas.",
        "idea": "Una recta en 3D no se describe con una sola ecuación lineal, sino con un parámetro $t$ que desplaza el punto inicial $P_0$ a lo largo de $\\mathbf{d}$.",
        "simple": "Tomas un punto de partida $P_0$ y le sumas $t$ veces el vector dirección $\\mathbf{d}$ en cada coordenada: $x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$.",
        "steps": [
          "Obtén el punto de apoyo $P_0(x_0, y_0, z_0)$ y el vector director $\\mathbf{d} = \\langle a, b, c \\rangle$ (si tienes $P$ y $Q$, usa $\\mathbf{d} = Q - P$).",
          "Escribe las ecuaciones paramétricas: $x = x_0 + at$, $y = y_0 + bt$, $z = z_0 + ct$ ($t \\in \\mathbb{R}$).",
          "Si $a, b, c \\neq 0$, despeja $t$ en las tres para escribir las ecuaciones simétricas."
        ],
        "miniExample": "Por $(2, 0, -1)$ con $\\mathbf{d} = \\langle 1, 3, -2 \\rangle$: $x = 2 + t,\\; y = 3t,\\; z = -1 - 2t$.",
        "moreExamples": [
          {
            "title": "Intersección de dos rectas en $\\mathbb{R}^3$",
            "problem": "Halla el punto de intersección de $L_1: (1+t, 2t, 3-t)$ y $L_2: (2s, 1+s, 1+s)$.",
            "steps": [
              "Usa parámetros DISTINTOS ($t$ y $s$) e iguala coordenadas: $1 + t = 2s$, $2t = 1 + s$, $3 - t = 1 + s$.",
              "De las dos últimas ecuaciones $2t = 3 - t \\implies 3t = 3 \\implies t = 1$, luego $s = 2(1) - 1 = 1$.",
              "Verifica la primera ecuación: $1 + 1 = 2(1)$ (cumple). Sustituye $t = 1$: punto $(2, 2, 2)$."
            ],
            "result": "Se intersecan en $(2, 2, 2)$"
          },
          {
            "title": "Recta con componente directora nula",
            "problem": "Escribe las ecuaciones paramétricas y simétricas de la recta por $(1, 4, 2)$ paralela a $\\mathbf{d} = \\langle 3, 0, -5 \\rangle$.",
            "steps": [
              "Paramétricas: $x = 1 + 3t$, $y = 4 + 0t = 4$, $z = 2 - 5t$.",
              "Como $b = 0$, no se puede dividir entre $0$; la coordenada $y$ permanece constante igual a $4$.",
              "Simétricas: $\\frac{x - 1}{3} = \\frac{z - 2}{-5}, \\quad y = 4$."
            ],
            "result": "$\\frac{x - 1}{3} = \\frac{z - 2}{-5},\\; y = 4$"
          }
        ],
        "tags": ["algebra-lineal", "rectas-3d", "parametricas"]
      },
      {
        "id": "planos-distancia-punto",
        "badge": "Forma 6 · Planos en $\\mathbb{R}^3$ y Distancia Punto–Plano",
        "title": "Construir $Ax + By + Cz = D$ a partir de $\\mathbf{n}$ y calcular distancias",
        "when": "Cuando conoces tres puntos no colineales, un punto y una normal, o debes hallar la distancia de un punto a un plano o el ángulo entre planos.",
        "idea": "Si te dan tres puntos $A, B, C$, el producto cruz $\\overrightarrow{AB} \\times \\overrightarrow{AC}$ te regala el vector normal $\\mathbf{n}$; luego solo expandes $\\mathbf{n} \\cdot (P - P_0) = 0$.",
        "simple": "Para armar un plano siempre buscas su flecha perpendicular $\\mathbf{n} = \\langle A, B, C \\rangle$, escribes $Ax + By + Cz = D$ y sustituyes un punto del plano para descubrir $D$.",
        "steps": [
          "Encuentra el vector normal $\\mathbf{n} = \\langle A, B, C \\rangle$ (directamente del enunciado o mediante $\\overrightarrow{AB} \\times \\overrightarrow{AC}$).",
          "Sustituye un punto $P_0(x_0, y_0, z_0)$ en $D = Ax_0 + By_0 + Cz_0$ y escribe $Ax + By + Cz = D$.",
          "Para la distancia desde un punto externo $P_1(x_1, y_1, z_1)$, aplica $d = \\frac{|Ax_1 + By_1 + Cz_1 - D|}{\\sqrt{A^2 + B^2 + C^2}}$."
        ],
        "miniExample": "Plano por $(1, 2, 3)$ con normal $\\langle 2, -1, 4 \\rangle$: $2x - y + 4z = 2(1) - 2 + 4(3) = 12$.",
        "moreExamples": [
          {
            "title": "Ángulo entre dos planos",
            "problem": "Halla el ángulo agudo entre los planos $x + y = 5$ y $y + z = 2$.",
            "steps": [
              "Lee sus vectores normales: $\\mathbf{n}_1 = \\langle 1, 1, 0 \\rangle$ y $\\mathbf{n}_2 = \\langle 0, 1, 1 \\rangle$.",
              "Calcula $\\cos\\theta = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{\\|\\mathbf{n}_1\\|\\|\\mathbf{n}_2\\|} = \\frac{|1|}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2}$.",
              "Concluye $\\theta = \\arccos(1/2) = 60^\\circ$."
            ],
            "result": "$\\theta = 60^\\circ$"
          },
          {
            "title": "Distancia entre dos planos paralelos",
            "problem": "Calcula la distancia entre $2x - 2y + z = 3$ y $2x - 2y + z = 12$.",
            "steps": [
              "Como tienen la misma normal $\\mathbf{n} = \\langle 2, -2, 1 \\rangle$ ($\\|\\mathbf{n}\\| = \\sqrt{4+4+1} = 3$), son paralelos.",
              "Toma un punto fácil del primer plano, p. ej. $P_1(0, 0, 3)$ (cumple $0 - 0 + 3 = 3$).",
              "Aplica la fórmula al segundo plano: $d = \\frac{|0 - 0 + 3 - 12|}{3} = \\frac{9}{3} = 3$."
            ],
            "result": "$d = 3$"
          }
        ],
        "tags": ["algebra-lineal", "planos-3d", "normal", "distancia"]
      }
    ],
    "examples": [
      {
        "methodId": "producto-punto-angulo",
        "title": "Ejemplo 1: Norma, producto punto, ángulo y proyección entre vectores en $\\mathbb{R}^3$",
        "problem": "Dados $\\mathbf{u} = \\langle 1, 2, 2 \\rangle$ y $\\mathbf{v} = \\langle 2, -1, 2 \\rangle$, calcula $\\|\\mathbf{u}\\|$, $\\|\\mathbf{v}\\|$, el producto punto $\\mathbf{u} \\cdot \\mathbf{v}$, el coseno del ángulo $\\theta$ y la proyección vectorial $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v}$.",
        "steps": [
          {
            "title": "Paso 1: Calcular las normas de $\\mathbf{u}$ y $\\mathbf{v}$",
            "math": "\\|\\mathbf{u}\\| = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3, \\qquad \\|\\mathbf{v}\\| = \\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9} = 3",
            "reason": "Ambos vectores tienen longitud entera igual a $3$."
          },
          {
            "title": "Paso 2: Calcular el producto punto $\\mathbf{u} \\cdot \\mathbf{v}$",
            "math": "\\mathbf{u} \\cdot \\mathbf{v} = (1)(2) + (2)(-1) + (2)(2) = 2 - 2 + 4 = 4",
            "reason": "Como $\\mathbf{u} \\cdot \\mathbf{v} = 4 > 0$, el ángulo entre ambos vectores es agudo."
          },
          {
            "title": "Paso 3: Determinar el ángulo $\\theta$ entre $\\mathbf{u}$ y $\\mathbf{v}$",
            "math": "\\cos\\theta = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|} = \\frac{4}{3 \\cdot 3} = \\frac{4}{9} \\implies \\theta = \\arccos\\!\\left(\\frac{4}{9}\\right) \\approx 63.6^\\circ",
            "reason": "Despejamos $\\theta$ con el arcocoseno del cociente."
          },
          {
            "title": "Paso 4: Calcular la proyección vectorial $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v}$",
            "math": "\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|^2}\\mathbf{u} = \\frac{4}{9}\\langle 1, 2, 2 \\rangle = \\left\\langle \\frac{4}{9}, \\frac{8}{9}, \\frac{8}{9} \\right\\rangle",
            "reason": "El vector proyección es paralelo a $\\mathbf{u}$ y tiene longitud $\\frac{4}{3}$."
          }
        ],
        "finalAnswer": "$\\|\\mathbf{u}\\| = \\|\\mathbf{v}\\| = 3$, $\\mathbf{u}\\cdot\\mathbf{v} = 4$, $\\cos\\theta = \\frac{4}{9}$ ($\\theta \\approx 63.6^\\circ$) y $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\left\\langle \\frac{4}{9}, \\frac{8}{9}, \\frac{8}{9} \\right\\rangle$.",
        "simple": "Ambos vectores miden $3$ y su producto punto es $4$, así que $\\cos\\theta = 4/9$. Para proyectar $\\mathbf{v}$ sobre $\\mathbf{u}$ solo multiplicas $\\mathbf{u}$ por $4/9$.",
        "alternativeMethods": [
          {
            "methodId": "componentes-norma-unitario",
            "badge": "Método 2 · Usar Vectores Unitarios $\\hat{\\mathbf{u}}$ y $\\hat{\\mathbf{v}}$",
            "title": "Normalizar primero ambos vectores para leer $\\cos\\theta = \\hat{\\mathbf{u}} \\cdot \\hat{\\mathbf{v}}$",
            "when": "Simplifica las fórmulas porque la proyección vectorial es simplemente $(\\mathbf{v} \\cdot \\hat{\\mathbf{u}})\\hat{\\mathbf{u}}$.",
            "simple": "Cuando dos vectores miden $1$, su producto punto es directamente el coseno del ángulo.",
            "steps": [
              "Normaliza: $\\hat{\\mathbf{u}} = \\langle 1/3, 2/3, 2/3 \\rangle$ y $\\hat{\\mathbf{v}} = \\langle 2/3, -1/3, 2/3 \\rangle$.",
              "Lee el coseno directo: $\\cos\\theta = \\hat{\\mathbf{u}} \\cdot \\hat{\\mathbf{v}} = \\frac{2 - 2 + 4}{9} = \\frac{4}{9}$.",
              "Proyección: $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = (\\mathbf{v} \\cdot \\hat{\\mathbf{u}})\\hat{\\mathbf{u}} = \\frac{4}{3}\\langle 1/3, 2/3, 2/3 \\rangle = \\langle 4/9, 8/9, 8/9 \\rangle$."
            ],
            "result": "$\\cos\\theta = \\frac{4}{9}$, $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\langle 4/9, 8/9, 8/9 \\rangle$"
          },
          {
            "methodId": "proyeccion-ortogonal",
            "badge": "Método 3 · Verificación de Ortogonalidad del Residuo",
            "title": "Comprobar que $\\mathbf{v}_{\\perp} = \\mathbf{v} - \\operatorname{proy}_{\\mathbf{u}}\\mathbf{v}$ es perpendicular a $\\mathbf{u}$",
            "when": "Garantiza que no invertiste el orden entre $\\mathbf{u}$ y $\\mathbf{v}$ al proyectar.",
            "simple": "Si tu proyección está bien hecha, lo que sobra de $\\mathbf{v}$ debe dar producto punto $0$ con $\\mathbf{u}$.",
            "steps": [
              "Calcula el residuo: $\\mathbf{v}_{\\perp} = \\langle 2, -1, 2 \\rangle - \\langle 4/9, 8/9, 8/9 \\rangle = \\langle 14/9, -17/9, 10/9 \\rangle$.",
              "Efectúa $\\mathbf{v}_{\\perp} \\cdot \\mathbf{u} = \\frac{14(1) - 17(2) + 10(2)}{9} = \\frac{14 - 34 + 20}{9} = 0$.",
              "Al dar $0$, la proyección ortogonal queda 100 % verificada."
            ],
            "result": "$\\mathbf{v}_{\\perp} \\cdot \\mathbf{u} = 0$ (proyección verificada)"
          }
        ]
      },
      {
        "methodId": "producto-cruz-area",
        "title": "Ejemplo 2: Producto cruz y área de un triángulo en el espacio $\\mathbb{R}^3$",
        "problem": "Dados los vértices $A(1, 0, 0)$, $B(1, 2, 1)$ y $C(3, 0, 2)$ en $\\mathbb{R}^3$, calcula el producto cruz $\\overrightarrow{AB} \\times \\overrightarrow{AC}$, el área del paralelogramo y el área del triángulo $ABC$.",
        "steps": [
          {
            "title": "Paso 1: Formar dos vectores de arista que partan del mismo vértice $A$",
            "math": "\\overrightarrow{AB} = B - A = \\langle 0, 2, 1 \\rangle, \\qquad \\overrightarrow{AC} = C - A = \\langle 2, 0, 2 \\rangle",
            "reason": "Ambos vectores deben compartir el mismo punto inicial $A$ para generar las dos aristas adyacentes."
          },
          {
            "title": "Paso 2: Desarrollar el producto cruz $\\overrightarrow{AB} \\times \\overrightarrow{AC}$",
            "math": "\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 0 & 2 & 1 \\\\ 2 & 0 & 2 \\end{vmatrix} = (4 - 0)\\mathbf{i} - (0 - 2)\\mathbf{j} + (0 - 4)\\mathbf{k} = \\langle 4, 2, -4 \\rangle",
            "reason": "Respetamos el signo menos en la componente $\\mathbf{j}$: $-(0 - 2) = +2$."
          },
          {
            "title": "Paso 3: Verificar ortogonalidad con ambas aristas",
            "math": "\\langle 4, 2, -4 \\rangle \\cdot \\langle 0, 2, 1 \\rangle = 0 + 4 - 4 = 0, \\qquad \\langle 4, 2, -4 \\rangle \\cdot \\langle 2, 0, 2 \\rangle = 8 + 0 - 8 = 0",
            "reason": "Ambos productos punto dan $0$, confirmando que no hubo errores de signo."
          },
          {
            "title": "Paso 4: Calcular la norma para el área del paralelogramo y dividir entre $2$ para el triángulo",
            "math": "A_{\\text{paralelogramo}} = \\|\\langle 4, 2, -4 \\rangle\\| = \\sqrt{16 + 4 + 16} = \\sqrt{36} = 6 \\implies A_{\\triangle ABC} = \\frac{6}{2} = 3",
            "reason": "El triángulo $ABC$ es exactamente la mitad del paralelogramo generado por $\\overrightarrow{AB}$ y $\\overrightarrow{AC}$."
          }
        ],
        "finalAnswer": "$\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\langle 4, 2, -4 \\rangle$, área del paralelogramo $= 6$ y área del triángulo $ABC = 3$.",
        "simple": "Armamos los dos lados desde $A$, calculamos su producto cruz $\\langle 4, 2, -4 \\rangle$ y sacamos su longitud $\\sqrt{36} = 6$. Ese es el área del paralelogramo, así que el triángulo mide la mitad: $3$.",
        "alternativeMethods": [
          {
            "methodId": "producto-punto-angulo",
            "badge": "Método 2 · Identidad de Lagrange (Sin Producto Cruz)",
            "title": "Usar $A_{\\text{paralelogramo}} = \\sqrt{\\|\\mathbf{u}\\|^2\\|\\mathbf{v}\\|^2 - (\\mathbf{u} \\cdot \\mathbf{v})^2}$",
            "when": "Funciona en cualquier dimensión $\\mathbb{R}^n$ (incluso en $\\mathbb{R}^4$ donde no existe producto cruz).",
            "simple": "Solo necesitas las longitudes de las dos aristas y su producto punto para calcular el área exacta.",
            "steps": [
              "Con $\\mathbf{u} = \\langle 0, 2, 1 \\rangle$ y $\\mathbf{v} = \\langle 2, 0, 2 \\rangle$: $\\|\\mathbf{u}\\|^2 = 5$, $\\|\\mathbf{v}\\|^2 = 8$ y $\\mathbf{u} \\cdot \\mathbf{v} = 2$.",
              "Aplica Lagrange: $A_{\\text{par}} = \\sqrt{(5)(8) - 2^2} = \\sqrt{40 - 4} = \\sqrt{36} = 6$.",
              "Divide entre $2$: $A_{\\triangle} = \\frac{6}{2} = 3$."
            ],
            "result": "$A_{\\triangle} = 3$"
          },
          {
            "methodId": "componentes-norma-unitario",
            "badge": "Método 3 · Comprobación por Base y Altura con Proyección",
            "title": "Hallar la altura $h = \\|\\mathbf{u} - \\operatorname{proy}_{\\mathbf{v}}\\mathbf{u}\\|$ y multiplicar $\\frac{1}{2}\\|\\mathbf{v}\\| h$",
            "when": "Conecta directamente con la fórmula clásica de geometría $\\frac{1}{2}\\text{base} \\times \\text{altura}$.",
            "simple": "Proyectas un lado sobre el otro para obtener la altura perpendicular y aplicas base por altura entre dos.",
            "steps": [
              "Base: $\\|\\mathbf{v}\\| = \\sqrt{8} = 2\\sqrt{2}$; proyección $\\operatorname{proy}_{\\mathbf{v}}\\mathbf{u} = \\frac{2}{8}\\langle 2, 0, 2 \\rangle = \\langle 1/2, 0, 1/2 \\rangle$.",
              "Vector altura: $\\mathbf{h} = \\langle 0, 2, 1 \\rangle - \\langle 1/2, 0, 1/2 \\rangle = \\langle -1/2, 2, 1/2 \\rangle$, con $h = \\sqrt{1/4 + 4 + 1/4} = \\sqrt{9/2} = \\frac{3}{\\sqrt{2}}$.",
              "Área del triángulo: $\\frac{1}{2}(2\\sqrt{2})\\left(\\frac{3}{\\sqrt{2}}\\right) = 3$."
            ],
            "result": "$A_{\\triangle} = 3$"
          }
        ]
      },
      {
        "methodId": "rectas-en-el-espacio",
        "title": "Ejemplo 3: Ecuaciones vectorial, paramétricas y simétricas de una recta en $\\mathbb{R}^3$",
        "problem": "Determina las ecuaciones vectorial, paramétricas y simétricas de la recta $L$ que pasa por $P(1, -2, 3)$ y $Q(4, 1, -3)$, y encuentra su intersección con el plano $xy$ ($z = 0$).",
        "steps": [
          {
            "title": "Paso 1: Calcular el vector director $\\mathbf{d}$ y simplificarlo",
            "math": "\\overrightarrow{PQ} = \\langle 4 - 1,\\; 1 - (-2),\\; -3 - 3 \\rangle = \\langle 3, 3, -6 \\rangle = 3\\langle 1, 1, -2 \\rangle \\implies \\mathbf{d} = \\langle 1, 1, -2 \\rangle",
            "reason": "Cualquier múltiplo no nulo de $\\overrightarrow{PQ}$ genera la misma recta; dividir por $3$ deja coeficientes más limpios."
          },
          {
            "title": "Paso 2: Escribir las ecuaciones vectorial y paramétricas usando $P(1, -2, 3)$",
            "math": "\\mathbf{r}(t) = \\langle 1, -2, 3 \\rangle + t\\langle 1, 1, -2 \\rangle \\iff \\begin{cases} x = 1 + t \\\\ y = -2 + t \\\\ z = 3 - 2t \\end{cases}",
            "reason": "Comprobación: en $t = 0$ da $P(1, -2, 3)$ y en $t = 3$ da $Q(4, 1, -3)$."
          },
          {
            "title": "Paso 3: Despejar $t$ para obtener las ecuaciones simétricas",
            "math": "t = x - 1 = y + 2 = \\frac{z - 3}{-2}",
            "reason": "Como las tres componentes de $\\mathbf{d}$ son distintas de cero, todas pueden escribirse en forma de cociente."
          },
          {
            "title": "Paso 4: Hallar la intersección de la recta con el plano $xy$ ($z = 0$)",
            "math": "z = 3 - 2t = 0 \\implies t = \\frac{3}{2} \\implies x = 1 + \\frac{3}{2} = \\frac{5}{2},\\; y = -2 + \\frac{3}{2} = -\\frac{1}{2} \\implies \\left(\\frac{5}{2}, -\\frac{1}{2}, 0\\right)",
            "reason": "Fijamos $z = 0$ para despejar $t$ y evaluamos $x$ e $y$ en ese parámetro."
          }
        ],
        "finalAnswer": "Paramétricas: $x = 1+t, y = -2+t, z = 3-2t$; simétricas: $x - 1 = y + 2 = \\frac{z - 3}{-2}$; corte con plano $xy$: $\\left(\\frac{5}{2}, -\\frac{1}{2}, 0\\right)$.",
        "simple": "Restamos $Q - P = \\langle 3, 3, -6 \\rangle$, lo simplificamos a $\\langle 1, 1, -2 \\rangle$ y lo sumamos multiplicado por $t$ al punto $P$. Luego igualamos $z = 0$ para ver dónde perfora el suelo.",
        "alternativeMethods": [
          {
            "methodId": "rectas-en-el-espacio",
            "badge": "Método 2 · Parametrización desde el Punto $Q(4, 1, -3)$",
            "title": "Mostrar que la representación paramétrica no es única pero produce el mismo corte",
            "when": "Aclara una duda muy común: elegir otro punto base o escalar $\\mathbf{d}$ describe exactamente la misma recta.",
            "simple": "Si arrancas desde $Q$ en vez de $P$, las fórmulas se ven distintas pero trazan los mismos puntos exactos del espacio.",
            "steps": [
              "Usa $Q(4, 1, -3)$ y $\\mathbf{d} = \\langle 1, 1, -2 \\rangle$: $x = 4 + s$, $y = 1 + s$, $z = -3 - 2s$.",
              "Impón $z = 0$: $-3 - 2s = 0 \\implies s = -\\frac{3}{2}$.",
              "Evalúa $x = 4 - \\frac{3}{2} = \\frac{5}{2}$ y $y = 1 - \\frac{3}{2} = -\\frac{1}{2}$ (el mismo punto de intersección)."
            ],
            "result": "Corte idéntico en $\\left(\\frac{5}{2}, -\\frac{1}{2}, 0\\right)$"
          },
          {
            "methodId": "planos-distancia-punto",
            "badge": "Método 3 · Recta como Intersección de Dos Planos",
            "title": "Reescribir las ecuaciones simétricas como el sistema de dos planos",
            "when": "Útil en Álgebra Lineal para conectar geometría de rectas con sistemas de ecuaciones $2 \\times 3$.",
            "simple": "Una recta en 3D siempre se puede ver como la esquina donde se cortan dos planos.",
            "steps": [
              "Toma las dos igualdades independientes de las simétricas: $x - 1 = y + 2$ y $2(x - 1) = -(z - 3)$.",
              "Simplifica en dos planos: $x - y = 3$ y $2x + z = 5$.",
              "Con $z = 0$: de $2x = 5 \\implies x = \\frac{5}{2}$, y de $\\frac{5}{2} - y = 3 \\implies y = -\\frac{1}{2}$."
            ],
            "result": "Planos $x - y = 3$ y $2x + z = 5$; corte $\\left(\\frac{5}{2}, -\\frac{1}{2}, 0\\right)$"
          }
        ]
      },
      {
        "methodId": "planos-distancia-punto",
        "title": "Ejemplo 4: Ecuación del plano por tres puntos y distancia de un punto al plano",
        "problem": "Halla la ecuación general del plano $\\Pi$ que pasa por $A(1, 0, 0)$, $B(1, 2, 1)$ y $C(3, 0, 2)$, y calcula la distancia desde el punto $P(4, 3, 1)$ hasta el plano $\\Pi$.",
        "steps": [
          {
            "title": "Paso 1: Obtener el vector normal $\\mathbf{n}$ usando el producto cruz",
            "math": "\\overrightarrow{AB} = \\langle 0, 2, 1 \\rangle, \\quad \\overrightarrow{AC} = \\langle 2, 0, 2 \\rangle \\implies \\overrightarrow{AB} \\times \\overrightarrow{AC} = \\langle 4, 2, -4 \\rangle \\parallel \\mathbf{n} = \\langle 2, 1, -2 \\rangle",
            "reason": "Dividimos el vector normal por $2$ para simplificar los coeficientes sin cambiar su dirección perpendicular."
          },
          {
            "title": "Paso 2: Construir la ecuación general del plano con $\\mathbf{n} = \\langle 2, 1, -2 \\rangle$ y $A(1, 0, 0)$",
            "math": "2(x - 1) + 1(y - 0) - 2(z - 0) = 0 \\implies 2x + y - 2z = 2",
            "reason": "Todo punto $(x, y, z)$ del plano satisface $\\mathbf{n} \\cdot \\overrightarrow{AP} = 0$."
          },
          {
            "title": "Paso 3: Verificar que los tres puntos $A, B, C$ pertenecen al plano",
            "math": "A: 2(1)+0-0 = 2; \\quad B: 2(1)+2-2(1) = 2; \\quad C: 2(3)+0-2(2) = 2",
            "reason": "Los tres puntos satisfacen la ecuación idénticamente, descartando cualquier error aritmético."
          },
          {
            "title": "Paso 4: Calcular la distancia desde $P(4, 3, 1)$ hasta el plano $2x + y - 2z = 2$",
            "math": "d(P, \\Pi) = \\frac{|2(4) + 1(3) - 2(1) - 2|}{\\sqrt{2^2 + 1^2 + (-2)^2}} = \\frac{|8 + 3 - 2 - 2|}{\\sqrt{9}} = \\frac{7}{3}",
            "reason": "Aplicamos la fórmula de distancia punto-plano usando $D = 2$ y $\\|\\mathbf{n}\\| = 3$."
          }
        ],
        "finalAnswer": "Plano $\\Pi$: $2x + y - 2z = 2$; distancia desde $P(4, 3, 1)$: $d = \\frac{7}{3}$.",
        "simple": "Con el producto cruz hallamos la normal $\\langle 2, 1, -2 \\rangle$, sustituimos $A(1,0,0)$ para obtener $2x + y - 2z = 2$, y metiendo $P(4,3,1)$ en la fórmula de distancia sale $7/3$.",
        "alternativeMethods": [
          {
            "methodId": "proyeccion-ortogonal",
            "badge": "Método 2 · Proyección Escalar de $\\overrightarrow{AP}$ sobre $\\mathbf{n}$",
            "title": "Calcular $d = \\left|\\operatorname{comp}_{\\mathbf{n}}\\overrightarrow{AP}\\right| = \\frac{|\\overrightarrow{AP} \\cdot \\mathbf{n}|}{\\|\\mathbf{n}\\|}$",
            "when": "Muestra de dónde sale la fórmula de distancia punto-plano sin memorizar nada.",
            "simple": "Trazas el vector desde cualquier punto del plano ($A$) hasta $P$ y mides cuánto mide su sombra sobre la normal $\\mathbf{n}$.",
            "steps": [
              "Vector desde $A(1, 0, 0)$ hasta $P(4, 3, 1)$: $\\overrightarrow{AP} = \\langle 3, 3, 1 \\rangle$.",
              "Producto punto con $\\mathbf{n} = \\langle 2, 1, -2 \\rangle$: $\\overrightarrow{AP} \\cdot \\mathbf{n} = 3(2) + 3(1) + 1(-2) = 6 + 3 - 2 = 7$.",
              "Divide por $\\|\\mathbf{n}\\| = 3$: $d = \\frac{|7|}{3} = \\frac{7}{3}$."
            ],
            "result": "$d = \\frac{7}{3}$"
          },
          {
            "methodId": "rectas-en-el-espacio",
            "badge": "Método 3 · Pie de la Perpendicular desde $P$ al Plano",
            "title": "Trazar la recta perpendicular por $P$ e hallar el punto más cercano $H$ en $\\Pi$",
            "when": "Además de la distancia, entrega las coordenadas exactas del punto más próximo del plano.",
            "simple": "Bajas desde $P$ siguiendo la dirección normal $\\mathbf{n}$ hasta tocar el plano y mides la longitud de ese segmento.",
            "steps": [
              "Recta perpendicular desde $P$: $x = 4 + 2t$, $y = 3 + t$, $z = 1 - 2t$.",
              "Sustituye en $2x + y - 2z = 2$: $2(4+2t) + (3+t) - 2(1-2t) = 2 \\implies 9 + 9t = 2 \\implies t = -\\frac{7}{9}$.",
              "La distancia es $|t|\\|\\mathbf{n}\\| = \\frac{7}{9} \\cdot 3 = \\frac{7}{3}$ (y el pie perpendicular es $H(22/9, 20/9, 23/9)$)."
            ],
            "result": "$d = \\frac{7}{3}$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Olvidar el signo negativo en la segunda componente ($\\mathbf{j}$) al desarrollar el producto cruz $\\mathbf{u} \\times \\mathbf{v}$.",
        "right": "Aplica siempre el patrón de signos alternados $(+, -, +)$: $+ (u_2 v_3 - u_3 v_2)\\mathbf{i} - (u_1 v_3 - u_3 v_1)\\mathbf{j} + (u_1 v_2 - u_2 v_1)\\mathbf{k}$.",
        "correct": "Aplica siempre el patrón de signos alternados $(+, -, +)$: $+ (u_2 v_3 - u_3 v_2)\\mathbf{i} - (u_1 v_3 - u_3 v_1)\\mathbf{j} + (u_1 v_2 - u_2 v_1)\\mathbf{k}$.",
        "explanation": "El cofactor de la posición $(1, 2)$ lleva $(-1)^{1+2} = -1$; omitirlo destruye la ortogonalidad con $\\mathbf{u}$ y $\\mathbf{v}$.",
        "why": "El cofactor de la posición $(1, 2)$ lleva $(-1)^{1+2} = -1$; omitirlo destruye la ortogonalidad con $\\mathbf{u}$ y $\\mathbf{v}$.",
        "simple": "Haz siempre la prueba de 3 segundos: si $(\\mathbf{u} \\times \\mathbf{v}) \\cdot \\mathbf{u} \\neq 0$, revisa primero el signo de la componente central $\\mathbf{j}$.",
        "methodId": "producto-cruz-area"
      },
      {
        "wrong": "Confundir $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v}$ con $\\operatorname{proy}_{\\mathbf{v}}\\mathbf{u}$, dividiendo por $\\|\\mathbf{v}\\|^2$ en lugar de $\\|\\mathbf{u}\\|^2$.",
        "right": "En $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|^2}\\mathbf{u}$, el subíndice $\\mathbf{u}$ (vector SOBRE el que se proyecta) aparece abajo al cuadrado y afuera multiplicando.",
        "correct": "En $\\operatorname{proy}_{\\mathbf{u}}\\mathbf{v} = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|^2}\\mathbf{u}$, el subíndice $\\mathbf{u}$ (vector SOBRE el que se proyecta) aparece abajo al cuadrado y afuera multiplicando.",
        "explanation": "La proyección sobre $\\mathbf{u}$ debe ser un múltiplo de $\\mathbf{u}$ e invariante si escalas $\\mathbf{u}$ por una constante positiva.",
        "why": "La proyección sobre $\\mathbf{u}$ debe ser un múltiplo de $\\mathbf{u}$ e invariante si escalas $\\mathbf{u}$ por una constante positiva.",
        "simple": "El vector que aparece en pequeñito abajo ($\\mathbf{u}$) es la \"carretera\" donde cae la sombra: ese vector va al cuadrado en el denominador y multiplicando al final.",
        "methodId": "proyeccion-ortogonal"
      },
      {
        "wrong": "Usar el mismo parámetro $t$ para dos rectas distintas $L_1$ y $L_2$ al buscar su punto de intersección en $\\mathbb{R}^3$.",
        "right": "Asigna parámetros independientes ($t$ para $L_1$ y $s$ para $L_2$), resuelve $2$ ecuaciones y verifica en la tercera ecuación.",
        "correct": "Asigna parámetros independientes ($t$ para $L_1$ y $s$ para $L_2$), resuelve $2$ ecuaciones y verifica en la tercera ecuación.",
        "explanation": "Dos partículas pueden cruzar el mismo punto geométrico en instantes de tiempo diferentes ($t \\neq s$); exigir $t = s$ solo detecta colisiones simultáneas.",
        "why": "Dos partículas pueden cruzar el mismo punto geométrico en instantes de tiempo diferentes ($t \\neq s$); exigir $t = s$ solo detecta colisiones simultáneas.",
        "simple": "Dos aviones pueden cruzar el mismo punto del cielo a horas distintas: usa $t$ para una recta y $s$ para la otra.",
        "methodId": "rectas-en-el-espacio"
      },
      {
        "wrong": "Tomar el producto cruz de dos puntos $A \\times B$ en lugar de dos vectores de arista $\\overrightarrow{AB} \\times \\overrightarrow{AC}$ para hallar la normal de un plano.",
        "right": "Resta siempre las coordenadas para construir dos vectores contenidos en el plano ($\\overrightarrow{AB} = B - A$ y $\\overrightarrow{AC} = C - A$) antes de hacer el producto cruz.",
        "correct": "Resta siempre las coordenadas para construir dos vectores contenidos en el plano ($\\overrightarrow{AB} = B - A$ y $\\overrightarrow{AC} = C - A$) antes de hacer el producto cruz.",
        "explanation": "El producto cruz de vectores posición $A \\times B$ es normal al plano que pasa por $A, B$ y el origen $(0,0,0)$, no al plano por $A, B, C$.",
        "why": "El producto cruz de vectores posición $A \\times B$ es normal al plano que pasa por $A, B$ y el origen $(0,0,0)$, no al plano por $A, B, C$.",
        "simple": "Los puntos son ubicaciones; necesitas dos flechas que vivan DENTRO del plano ($B - A$ y $C - A$) para sacar la normal.",
        "methodId": "planos-distancia-punto"
      }
    ],
    "exercises": [
      {
        "id": "lin-1-ex1",
        "level": "basico",
        "methodId": "componentes-norma-unitario",
        "statement": "Calcula la magnitud (norma euclidiana) $\\|\\mathbf{v}\\|$ del vector $\\mathbf{v} = \\langle 2, -3, 6 \\rangle$.",
        "answer": "7",
        "alternatives": ["7", "7.0"],
        "placeholder": "Ej: 7",
        "hints": [
          "Usa la fórmula de la norma en $\\mathbb{R}^3$: $\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$.",
          "Eleva cada componente al cuadrado (recordando que $(-3)^2 = +9$): $2^2 + (-3)^2 + 6^2 = 4 + 9 + 36$.",
          "Extrae la raíz cuadrada de $49$."
        ],
        "hintsByMethod": {
          "componentes-norma-unitario": [
            "Usa la fórmula de la norma en $\\mathbb{R}^3$: $\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$.",
            "Eleva cada componente al cuadrado (recordando que $(-3)^2 = +9$): $2^2 + (-3)^2 + 6^2 = 4 + 9 + 36$.",
            "Extrae la raíz cuadrada de $49$."
          ],
          "producto-punto-angulo": [
            "Recuerda la identidad $\\|\\mathbf{v}\\| = \\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$.",
            "Calcula $\\mathbf{v} \\cdot \\mathbf{v} = 4 + 9 + 36 = 49$ y toma raíz cuadrada."
          ]
        },
        "solutionSteps": [
          "Aplicamos la definición de norma en $\\mathbb{R}^3$: $\\|\\mathbf{v}\\| = \\sqrt{2^2 + (-3)^2 + 6^2}$.",
          "Sumamos los cuadrados: $\\sqrt{4 + 9 + 36} = \\sqrt{49}$.",
          "Obtenemos el resultado exacto: $\\|\\mathbf{v}\\| = 7$."
        ],
        "reviewTip": "Verifica que $(-3)^2 = +9$ (nunca negativo) antes de sumar los cuadrados.",
        "whyCorrect": "¡Correcto! $(2, -3, 6)$ forma una cuaterna pitagórica exacta con norma $\\sqrt{49} = 7$."
      },
      {
        "id": "lin-1-ex2",
        "level": "basico",
        "methodId": "producto-punto-angulo",
        "statement": "Determina el valor de $k$ para que los vectores $\\mathbf{u} = \\langle 3, k, -2 \\rangle$ y $\\mathbf{v} = \\langle 4, -2, 5 \\rangle$ sean ortogonales.",
        "answer": "1",
        "alternatives": ["1", "1.0"],
        "placeholder": "Ej: 1",
        "hints": [
          "Dos vectores son ortogonales si y solo si su producto punto vale cero: $\\mathbf{u} \\cdot \\mathbf{v} = 0$.",
          "Plantea la ecuación: $3(4) + k(-2) + (-2)(5) = 0$.",
          "Simplifica $12 - 2k - 10 = 0 \\implies 2 - 2k = 0$ y despeja $k$."
        ],
        "hintsByMethod": {
          "producto-punto-angulo": [
            "Dos vectores son ortogonales si y solo si su producto punto vale cero: $\\mathbf{u} \\cdot \\mathbf{v} = 0$.",
            "Plantea la ecuación: $3(4) + k(-2) + (-2)(5) = 0$.",
            "Simplifica $12 - 2k - 10 = 0 \\implies 2 - 2k = 0$ y despeja $k$."
          ],
          "proyeccion-ortogonal": [
            "Si $\\mathbf{u}$ y $\\mathbf{v}$ son ortogonales, la proyección de uno sobre el otro es el vector cero, lo que exige $\\mathbf{u} \\cdot \\mathbf{v} = 0$.",
            "Resuelve $12 - 2k - 10 = 0$."
          ]
        },
        "solutionSteps": [
          "Imponemos la condición de ortogonalidad $\\mathbf{u} \\cdot \\mathbf{v} = 0$.",
          "Calculamos el producto punto: $3(4) + k(-2) + (-2)(5) = 12 - 2k - 10 = 2 - 2k$.",
          "Igualamos a cero: $2 - 2k = 0 \\implies 2k = 2 \\implies k = 1$."
        ],
        "reviewTip": "Revisa los signos al multiplicar $(-2)(5) = -10$ y $k(-2) = -2k$.",
        "whyCorrect": "¡Exacto! Con $k = 1$, el producto punto es $12 - 2 - 10 = 0$, garantizando un ángulo de $90^\\circ$."
      },
      {
        "id": "lin-1-ex3",
        "level": "intermedio",
        "methodId": "proyeccion-ortogonal",
        "statement": "Calcula la componente escalar (proyección escalar) $\\operatorname{comp}_{\\mathbf{u}}\\mathbf{v} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|}$ del vector $\\mathbf{v} = \\langle 7, 1 \\rangle$ sobre $\\mathbf{u} = \\langle 3, 4 \\rangle$.",
        "answer": "5",
        "alternatives": ["5", "5.0"],
        "placeholder": "Ej: 5",
        "hints": [
          "Calcula el producto punto: $\\mathbf{u} \\cdot \\mathbf{v} = 3(7) + 4(1) = 25$.",
          "Calcula la norma del vector base $\\mathbf{u}$: $\\|\\mathbf{u}\\| = \\sqrt{3^2 + 4^2} = 5$.",
          "Divide $\\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|} = \\frac{25}{5}$."
        ],
        "hintsByMethod": {
          "proyeccion-ortogonal": [
            "Calcula el producto punto: $\\mathbf{u} \\cdot \\mathbf{v} = 3(7) + 4(1) = 25$.",
            "Calcula la norma del vector base $\\mathbf{u}$: $\\|\\mathbf{u}\\| = \\sqrt{3^2 + 4^2} = 5$.",
            "Divide $\\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|} = \\frac{25}{5}$."
          ],
          "componentes-norma-unitario": [
            "Halla primero el unitario $\\hat{\\mathbf{u}} = \\langle 3/5, 4/5 \\rangle$.",
            "Calcula $\\mathbf{v} \\cdot \\hat{\\mathbf{u}} = 7(3/5) + 1(4/5)$."
          ]
        },
        "solutionSteps": [
          "Producto punto: $\\mathbf{u} \\cdot \\mathbf{v} = 3(7) + 4(1) = 21 + 4 = 25$.",
          "Norma de $\\mathbf{u}$: $\\|\\mathbf{u}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.",
          "Componente escalar: $\\operatorname{comp}_{\\mathbf{u}}\\mathbf{v} = \\frac{25}{5} = 5$."
        ],
        "reviewTip": "Asegúrate de dividir entre $\\|\\mathbf{u}\\| = 5$ (no entre $\\|\\mathbf{v}\\|$ ni entre $\\|\\mathbf{u}\\|^2$).",
        "whyCorrect": "¡Muy bien! La sombra de $\\mathbf{v} = \\langle 7, 1 \\rangle$ sobre la dirección de $\\mathbf{u} = \\langle 3, 4 \\rangle$ mide exactamente $5$ unidades."
      },
      {
        "id": "lin-1-ex4",
        "level": "intermedio",
        "methodId": "producto-cruz-area",
        "statement": "Calcula el área del paralelogramo determinado por los vectores $\\mathbf{u} = \\langle 2, 1, 0 \\rangle$ y $\\mathbf{v} = \\langle 0, 2, 2 \\rangle$.",
        "answer": "6",
        "alternatives": ["6", "6.0"],
        "placeholder": "Ej: 6",
        "hints": [
          "Calcula el producto cruz $\\mathbf{u} \\times \\mathbf{v}$ expandiendo el determinante $3 \\times 3$.",
          "Obtienes $\\mathbf{u} \\times \\mathbf{v} = \\langle 1(2) - 0(2),\\; -(2(2) - 0),\\; 2(2) - 1(0) \\rangle = \\langle 2, -4, 4 \\rangle$.",
          "El área del paralelogramo es la norma $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\sqrt{2^2 + (-4)^2 + 4^2}$."
        ],
        "hintsByMethod": {
          "producto-cruz-area": [
            "Calcula el producto cruz $\\mathbf{u} \\times \\mathbf{v}$ expandiendo el determinante $3 \\times 3$.",
            "Obtienes $\\mathbf{u} \\times \\mathbf{v} = \\langle 1(2) - 0(2),\\; -(2(2) - 0),\\; 2(2) - 1(0) \\rangle = \\langle 2, -4, 4 \\rangle$.",
            "El área del paralelogramo es la norma $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\sqrt{2^2 + (-4)^2 + 4^2}$."
          ],
          "producto-punto-angulo": [
            "Usa la Identidad de Lagrange: $A = \\sqrt{\\|\\mathbf{u}\\|^2\\|\\mathbf{v}\\|^2 - (\\mathbf{u}\\cdot\\mathbf{v})^2}$.",
            "Con $\\|\\mathbf{u}\\|^2 = 5$, $\\|\\mathbf{v}\\|^2 = 8$ y $\\mathbf{u}\\cdot\\mathbf{v} = 2$, calcula $\\sqrt{40 - 4}$."
          ]
        },
        "solutionSteps": [
          "Calculamos el producto cruz: $\\mathbf{u} \\times \\mathbf{v} = (2 - 0)\\mathbf{i} - (4 - 0)\\mathbf{j} + (4 - 0)\\mathbf{k} = \\langle 2, -4, 4 \\rangle$.",
          "Calculamos su norma: $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\sqrt{2^2 + (-4)^2 + 4^2} = \\sqrt{4 + 16 + 16} = \\sqrt{36}$.",
          "Por tanto, el área del paralelogramo es $6$."
        ],
        "reviewTip": "El ejercicio pide el área del paralelogramo ($\\|\\mathbf{u} \\times \\mathbf{v}\\| = 6$), no la del triángulo (que sería la mitad).",
        "whyCorrect": "¡Excelente! Tanto por norma del producto cruz como por la Identidad de Lagrange, el área resulta $\\sqrt{36} = 6$."
      },
      {
        "id": "lin-1-ex5",
        "level": "avanzado",
        "methodId": "planos-distancia-punto",
        "statement": "Calcula la distancia exacta desde el punto $P(5, 2, -1)$ hasta el plano $2x - y + 2z = 15$.",
        "answer": "3",
        "alternatives": ["3", "3.0"],
        "placeholder": "Ej: 3",
        "hints": [
          "Identifica el vector normal $\\mathbf{n} = \\langle 2, -1, 2 \\rangle$ y la constante $D = 15$.",
          "Calcula el numerador: $|2(5) - 1(2) + 2(-1) - 15| = |10 - 2 - 2 - 15| = |-9| = 9$.",
          "Divide entre la norma del vector normal $\\|\\mathbf{n}\\| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$."
        ],
        "hintsByMethod": {
          "planos-distancia-punto": [
            "Identifica el vector normal $\\mathbf{n} = \\langle 2, -1, 2 \\rangle$ y la constante $D = 15$.",
            "Calcula el numerador: $|2(5) - 1(2) + 2(-1) - 15| = |10 - 2 - 2 - 15| = |-9| = 9$.",
            "Divide entre la norma del vector normal $\\|\\mathbf{n}\\| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$."
          ],
          "proyeccion-ortogonal": [
            "Elige un punto fácil del plano, por ejemplo $P_0(0, -15, 0)$, y forma $\\overrightarrow{P_0 P} = \\langle 5, 17, -1 \\rangle$.",
            "Calcula $\\frac{|\\overrightarrow{P_0 P} \\cdot \\langle 2, -1, 2 \\rangle|}{3}$."
          ]
        },
        "solutionSteps": [
          "Reescribimos el plano como $2x - y + 2z - 15 = 0$, con normal $\\mathbf{n} = \\langle 2, -1, 2 \\rangle$.",
          "Evaluamos en $P(5, 2, -1)$: $|2(5) - (2) + 2(-1) - 15| = |10 - 2 - 2 - 15| = |-9| = 9$.",
          "Dividimos entre $\\|\\mathbf{n}\\| = \\sqrt{4 + 1 + 4} = 3$: $d = \\frac{9}{3} = 3$."
        ],
        "reviewTip": "No olvides restar $D = 15$ en el numerador y aplicar valor absoluto antes de dividir entre $\\|\\mathbf{n}\\| = 3$.",
        "whyCorrect": "¡Impecable! La distancia perpendicular desde $P(5, 2, -1)$ al plano es $9/3 = 3$ unidades."
      },
      {
        "id": "lin-1-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula el producto punto $$\\langle 2, -1, 3 \\rangle \\cdot \\langle 4, 5, -2 \\rangle$$",
        "answer": "-3",
        "alternatives": ["-3", "-3.0"],
        "placeholder": "Ej: -3",
        "whyCorrect": "¡Correcto! Multiplicando componente a componente y sumando: $2(4) + (-1)(5) + 3(-2) = 8 - 5 - 6 = -3$.",
        "reviewTip": "El producto punto entrega un escalar (un solo número); revisa los signos de cada producto parcial.",
        "hints": [
          "Multiplica las primeras componentes: $2 \\cdot 4 = 8$.",
          "Multiplica las segundas y terceras componentes: $(-1)(5) = -5$ y $3(-2) = -6$.",
          "Suma los tres productos: $8 - 5 - 6$."
        ],
        "solutionSteps": [
          "Aplicamos la definición del producto punto: $\\mathbf{u} \\cdot \\mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3$.",
          "Sustituimos las componentes: $(2)(4) + (-1)(5) + (3)(-2) = 8 - 5 - 6$.",
          "Sumamos los términos: $8 - 11 = -3$."
        ],
        "methodId": "producto-punto-angulo",
        "hintsByMethod": {
          "producto-punto-angulo": [
            "Multiplica componente a componente: $2(4)$, $(-1)(5)$ y $3(-2)$.",
            "Obtienes $8$, $-5$ y $-6$.",
            "Suma los tres números: $8 - 5 - 6 = -3$."
          ],
          "componentes-norma-unitario": [
            "Identifica las tres coordenadas de cada vector en $\\mathbb{R}^3$: $(2, -1, 3)$ y $(4, 5, -2)$.",
            "Empareja ejes $x$, $y$ y $z$: $2(4) + (-1)(5) + 3(-2)$.",
            "El resultado escalar es $-3$ (al ser negativo, el ángulo entre los vectores es obtuso)."
          ]
        }
      },
      {
        "id": "lin-1-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Dados $\\mathbf{u} = \\langle 1, 2, 2 \\rangle$ y $\\mathbf{v} = \\langle 2, -2, 1 \\rangle$, calcula la norma del producto cruz $$\\|\\mathbf{u} \\times \\mathbf{v}\\|$$",
        "answer": "9",
        "alternatives": ["9", "9.0"],
        "placeholder": "Ej: 9",
        "whyCorrect": "¡Excelente! El producto cruz es $\\mathbf{u} \\times \\mathbf{v} = \\langle 6, 3, -6 \\rangle$, cuya norma es $\\sqrt{36 + 9 + 36} = \\sqrt{81} = 9$.",
        "reviewTip": "No olvides el signo menos del cofactor de la componente $\\mathbf{j}$ al expandir el determinante $3 \\times 3$.",
        "hints": [
          "Plantea el determinante $\\mathbf{u} \\times \\mathbf{v} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 1 & 2 & 2 \\\\ 2 & -2 & 1 \\end{vmatrix}$.",
          "Calcula las tres componentes: $\\langle (2)(1) - (2)(-2),\\; -[(1)(1) - (2)(2)],\\; (1)(-2) - (2)(2) \\rangle = \\langle 6, 3, -6 \\rangle$.",
          "Calcula la norma: $\\sqrt{6^2 + 3^2 + (-6)^2} = \\sqrt{81}$."
        ],
        "solutionSteps": [
          "Calculamos el producto cruz: $\\mathbf{u} \\times \\mathbf{v} = \\langle 2 - (-4),\\; -(1 - 4),\\; -2 - 4 \\rangle = \\langle 6, 3, -6 \\rangle$.",
          "Elevamos cada componente al cuadrado y sumamos: $6^2 + 3^2 + (-6)^2 = 36 + 9 + 36 = 81$.",
          "Extraemos la raíz cuadrada: $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\sqrt{81} = 9$."
        ],
        "methodId": "producto-cruz-area",
        "hintsByMethod": {
          "producto-cruz-area": [
            "Calcula $\\mathbf{u} \\times \\mathbf{v}$ expandiendo por la primera fila: $\\langle 6, 3, -6 \\rangle$.",
            "Suma los cuadrados de sus componentes: $36 + 9 + 36 = 81$.",
            "Saca la raíz cuadrada: $\\sqrt{81} = 9$."
          ],
          "componentes-norma-unitario": [
            "Observa que $\\mathbf{u} \\cdot \\mathbf{v} = 2 - 4 + 2 = 0$, por lo que $\\mathbf{u} \\perp \\mathbf{v}$ ($\\sin\\theta = 1$).",
            "Calcula las normas individuales: $\\|\\mathbf{u}\\| = \\sqrt{1 + 4 + 4} = 3$ y $\\|\\mathbf{v}\\| = \\sqrt{4 + 4 + 1} = 3$.",
            "Usa $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin(90^\\circ) = 3 \\cdot 3 = 9$."
          ]
        }
      },
      {
        "id": "lin-1-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Dada la recta $\\mathbf{r}(t) = \\langle 1 + 2t,\\, 3 - t,\\, 4 + 3t \\rangle$ y el plano $2x - y + z = 19$, calcula el valor del parámetro $t$ en su punto de intersección.",
        "answer": "2",
        "alternatives": ["2", "2.0"],
        "placeholder": "Ej: 2",
        "whyCorrect": "¡Impecable! Sustituyendo las ecuaciones paramétricas en el plano resulta $3 + 8t = 19$, de donde $t = 2$ (punto $(5, 1, 10)$).",
        "reviewTip": "Distribuye con cuidado el signo menos en $-(3 - t) = -3 + t$ antes de agrupar los términos con $t$.",
        "hints": [
          "Extrae las ecuaciones paramétricas: $x = 1 + 2t$, $y = 3 - t$, $z = 4 + 3t$.",
          "Sustituye en el plano: $2(1 + 2t) - (3 - t) + (4 + 3t) = 19$.",
          "Simplifica a $3 + 8t = 19$ y despeja $t$."
        ],
        "solutionSteps": [
          "Sustituimos $x = 1 + 2t$, $y = 3 - t$ y $z = 4 + 3t$ en la ecuación del plano: $2(1 + 2t) - (3 - t) + (4 + 3t) = 19$.",
          "Expandimos y agrupamos términos semejantes: $(2 - 3 + 4) + (4t + t + 3t) = 19 \\implies 3 + 8t = 19$.",
          "Despejamos el parámetro: $8t = 16 \\implies t = 2$."
        ],
        "methodId": "rectas-en-el-espacio",
        "hintsByMethod": {
          "rectas-en-el-espacio": [
            "Reemplaza $x(t) = 1 + 2t$, $y(t) = 3 - t$ y $z(t) = 4 + 3t$ en $2x - y + z = 19$.",
            "Reduce la ecuación lineal en $t$: $3 + 8t = 19$.",
            "Divide $16 / 8$ para obtener $t = 2$."
          ],
          "planos-distancia-punto": [
            "Usa la normal $\\mathbf{n} = \\langle 2, -1, 1 \\rangle$, el punto inicial $\\mathbf{r}_0 = \\langle 1, 3, 4 \\rangle$ y el director $\\mathbf{d} = \\langle 2, -1, 3 \\rangle$.",
            "Aplica $\\mathbf{n} \\cdot (\\mathbf{r}_0 + t\\mathbf{d}) = 19$: $\\mathbf{n}\\cdot\\mathbf{r}_0 = 3$ y $\\mathbf{n}\\cdot\\mathbf{d} = 8$.",
            "Despeja $t = \\frac{19 - 3}{8} = 2$."
          ]
        }
      },
      {
        "id": "lin-1-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "producto-cruz-area",
        "statement": "Calcula el **volumen** del paralelepípedo determinado por $\\mathbf{a} = \\langle 2, 0, 1 \\rangle$, $\\mathbf{b} = \\langle 0, 3, 2 \\rangle$ y $\\mathbf{c} = \\langle 1, 1, 4 \\rangle$ mediante el producto mixto $V = |\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$.",
        "placeholder": "Ej: 17",
        "answer": "17",
        "alternatives": [
          "17",
          "17.0"
        ],
        "hints": [
          "Recuerda que el volumen de un paralelepípedo en $\\mathbb{R}^3$ es el valor absoluto del producto mixto: $V = |\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$.",
          "Calcula primero $\\mathbf{b} \\times \\mathbf{c} = \\langle 3(4) - 2(1),\\; 2(1) - 0(4),\\; 0(1) - 3(1) \\rangle = \\langle 10, 2, -3 \\rangle$.",
          "Realiza el producto punto con $\\mathbf{a} = \\langle 2, 0, 1 \\rangle$ y toma el valor absoluto."
        ],
        "hintsByMethod": {
          "producto-cruz-area": [
            "Calcula el vector producto cruz $\\mathbf{b} \\times \\mathbf{c} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 0 & 3 & 2 \\\\ 1 & 1 & 4 \\end{vmatrix} = \\langle 10, 2, -3 \\rangle$.",
            "Evalúa el producto punto $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = 2(10) + 0(2) + 1(-3)$.",
            "Toma el valor absoluto: $|20 + 0 - 3| = 17$."
          ],
          "producto-punto-angulo": [
            "Plantea el determinante $3 \\times 3$ formado por las componentes de $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ como filas.",
            "Expande por la primera fila: $2\\begin{vmatrix} 3 & 2 \\\\ 1 & 4 \\end{vmatrix} - 0 + 1\\begin{vmatrix} 0 & 3 \\\\ 1 & 1 \\end{vmatrix}$.",
            "Simplifica $2(12 - 2) + 1(0 - 3) = 20 - 3 = 17$."
          ]
        },
        "solutionSteps": [
          "Calculamos primero el producto cruz $\\mathbf{b} \\times \\mathbf{c}$: $\\mathbf{b} \\times \\mathbf{c} = \\langle 3(4) - 2(1),\\; -(0(4) - 2(1)),\\; 0(1) - 3(1) \\rangle = \\langle 10, 2, -3 \\rangle$.",
          "Evaluamos el producto escalar (producto mixto): $\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = \\langle 2, 0, 1 \\rangle \\cdot \\langle 10, 2, -3 \\rangle = 2(10) + 0(2) + 1(-3) = 17$.",
          "Tomamos el valor absoluto para obtener el volumen: $V = |17| = 17$. $\\therefore$ El volumen del paralelepípedo es $17$. $\\blacksquare$"
        ],
        "whyCorrect": "El producto cruz es $\\mathbf{b} \\times \\mathbf{c} = \\langle 10, 2, -3 \\rangle$ y su producto punto con $\\mathbf{a} = \\langle 2, 0, 1 \\rangle$ da $20 - 3 = 17$.",
        "reviewTip": "El producto mixto equivale al determinante $3 \\times 3$ de los tres vectores; recuerda tomar siempre el valor absoluto porque el volumen es no negativo."
      },
      {
        "id": "lin-1-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "planos-distancia-punto",
        "statement": "Calcula la distancia exacta entre los dos planos paralelos $\\Pi_1: 2x - 2y + z = 5$ y $\\Pi_2: 2x - 2y + z = 17$.",
        "placeholder": "Ej: 4",
        "answer": "4",
        "alternatives": [
          "4",
          "4.0"
        ],
        "hints": [
          "Verifica que ambos planos comparten el mismo vector normal $\\mathbf{n} = \\langle 2, -2, 1 \\rangle$, lo que confirma que son paralelos.",
          "Calcula la norma del vector normal: $\\|\\mathbf{n}\\| = \\sqrt{2^2 + (-2)^2 + 1^2} = 3$.",
          "Aplica la fórmula de distancia entre planos paralelos $d = \\dfrac{|d_2 - d_1|}{\\|\\mathbf{n}\\|}$ (o elige un punto $P_1 \\in \\Pi_1$ como $(0, 0, 5)$ y mide su distancia a $\\Pi_2$)."
        ],
        "hintsByMethod": {
          "planos-distancia-punto": [
            "Elige un punto sencillo en $\\Pi_1$, por ejemplo $P_1(0, 0, 5)$ (pues $2(0) - 2(0) + 5 = 5$).",
            "Aplica la distancia de $P_1$ al plano $\\Pi_2: 2x - 2y + z - 17 = 0$: $d = \\dfrac{|2(0) - 2(0) + 5 - 17|}{\\sqrt{2^2 + (-2)^2 + 1^2}}$.",
            "Simplifica $\\dfrac{|-12|}{\\sqrt{9}} = \\dfrac{12}{3} = 4$."
          ],
          "componentes-norma-unitario": [
            "Identifica el vector normal $\\mathbf{n} = \\langle 2, -2, 1 \\rangle$ y calcula su norma $\\|\\mathbf{n}\\| = \\sqrt{4 + 4 + 1} = 3$.",
            "Como los coeficientes $(A, B, C)$ son idénticos en ambos planos, la distancia es $\\dfrac{|17 - 5|}{\\|\\mathbf{n}\\|}$.",
            "Obtienes $d = \\frac{12}{3} = 4$."
          ]
        },
        "solutionSteps": [
          "$\\because$ Ambos planos tienen el mismo vector normal $\\mathbf{n} = \\langle 2, -2, 1 \\rangle$ y términos independientes distintos ($5 \\neq 17$), $\\Pi_1$ y $\\Pi_2$ son planos paralelos disjuntos.",
          "Calculamos la norma de $\\mathbf{n}$: $\\|\\mathbf{n}\\| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3$.",
          "Elegimos $P_1(0, 0, 5) \\in \\Pi_1$ y aplicamos la fórmula de distancia punto-plano hacia $\\Pi_2: 2x - 2y + z - 17 = 0$: $d = \\dfrac{|2(0) - 2(0) + 1(5) - 17|}{3} = \\dfrac{|-12|}{3} = 4$. $\\therefore$ La distancia entre los planos es $4$. $\\blacksquare$"
        ],
        "whyCorrect": "Ambos planos comparten normal $\\mathbf{n} = \\langle 2, -2, 1 \\rangle$ de norma $3$, luego su separación es $\\frac{|17 - 5|}{3} = 4$.",
        "reviewTip": "Antes de usar $\\frac{|d_2 - d_1|}{\\|\\mathbf{n}\\|}$, asegúrate siempre de que los coeficientes $(A, B, C)$ de ambos planos estén escalados al mismo vector normal."
      }
    ],
    "quiz": [
      {
        "methodId": "producto-punto-angulo",
        "question": "Si $\\mathbf{u}$ y $\\mathbf{v}$ son vectores no nulos en $\\mathbb{R}^3$ tales que $\\mathbf{u} \\cdot \\mathbf{v} < 0$, ¿qué tipo de ángulo forman?",
        "options": [
          "Ángulo agudo ($0^\\circ < \\theta < 90^\\circ$)",
          "Ángulo recto ($\\theta = 90^\\circ$)",
          "Ángulo obtuso ($90^\\circ < \\theta \\le 180^\\circ$)",
          "Ángulo nulo ($\\theta = 0^\\circ$)"
        ],
        "correctIndex": 2,
        "explanation": "Como $\\cos\\theta = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ tiene el mismo signo que $\\mathbf{u}\\cdot\\mathbf{v}$, un producto punto negativo implica $\\cos\\theta < 0$, es decir, ángulo obtuso."
      },
      {
        "methodId": "producto-cruz-area",
        "question": "¿Cuál es el resultado de $\\mathbf{j} \\times \\mathbf{i}$ en la base canónica derecha de $\\mathbb{R}^3$?",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$1$"
        ],
        "correctIndex": 1,
        "explanation": "Como $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$ y el producto cruz es anticonmutativo, $\\mathbf{j} \\times \\mathbf{i} = -(\\mathbf{i} \\times \\mathbf{j}) = -\\mathbf{k}$."
      },
      {
        "methodId": "planos-distancia-punto",
        "question": "¿Cuál de los siguientes vectores es normal al plano $3x - 5y + 2z = 11$?",
        "options": [
          "$\\langle 3, 5, 2 \\rangle$",
          "$\\langle 3, -5, 2 \\rangle$",
          "$\\langle -3, -5, 11 \\rangle$",
          "$\\langle 11, 3, -5 \\rangle$"
        ],
        "correctIndex": 1,
        "explanation": "En $Ax + By + Cz = D$, el vector normal viene dado directamente por los coeficientes de las variables: $\\mathbf{n} = \\langle 3, -5, 2 \\rangle$."
      },
      {
        "methodId": "rectas-en-el-espacio",
        "question": "¿Cuál es el vector director de la recta dada por las ecuaciones simétricas $\\frac{x - 2}{4} = \\frac{y + 1}{-3} = z - 5$?",
        "options": [
          "$\\langle 2, -1, 5 \\rangle$",
          "$\\langle 4, -3, 0 \\rangle$",
          "$\\langle 4, -3, 1 \\rangle$",
          "$\\langle -2, 1, -5 \\rangle$"
        ],
        "correctIndex": 2,
        "explanation": "Al escribir $z - 5 = \\frac{z - 5}{1}$, los denominadores de las ecuaciones simétricas son exactamente las componentes del vector director: $\\langle 4, -3, 1 \\rangle$."
      },
      {
        "methodId": "componentes-norma-unitario",
        "question": "¿Qué ocurre con el producto cruz $\\mathbf{u} \\times \\mathbf{v}$ si $\\mathbf{u}$ y $\\mathbf{v}$ son paralelos?",
        "options": [
          "Es igual al escalar $0$",
          "Es igual al vector cero $\\mathbf{0} = \\langle 0, 0, 0 \\rangle$",
          "Tiene norma igual a $\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$",
          "Es igual al vector $\\mathbf{u}$"
        ],
        "correctIndex": 1,
        "explanation": "Al ser paralelos, $\\theta = 0$ o $\\pi$, luego $\\sin\\theta = 0$ y $\\|\\mathbf{u} \\times \\mathbf{v}\\| = 0$, lo que implica $\\mathbf{u} \\times \\mathbf{v} = \\mathbf{0}$."
      }
    ]
  });
})(window.MatInteractiva);
