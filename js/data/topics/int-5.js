/* ==========================================================================
   MATETIC - Tema Autónomo: Integrales — Volúmenes de Revolución: Discos, Arandelas, Cascarones y Secciones Transversales
   Archivo: js/data/topics/int-5.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('integrales', {
    "id": "int-5",
    "title": "Volúmenes de Revolución: Discos, Arandelas, Cascarones y Secciones Transversales",
    "summary": "Cálculo exacto de volúmenes en 3D mediante los métodos de discos, arandelas alrededor de ejes estándar o desplazados, cascarones cilíndricos, secciones transversales conocidas y el Teorema de Pappus-Guldin.",
    "graphPreset": "sqrt(x)",
    "interactiveGraph": {
      "mode": "integrals",
      "title": "Laboratorio de Regiones Generadoras de Sólidos de Revolución",
      "description": "Observa la región bajo $y = \\sqrt{x}$ en $[0, 4]$: al girarla alrededor del eje $X$ cada rectángulo infinitesimal genera un disco circular de radio $R(x) = \\sqrt{x}$ y volumen $\\pi[R(x)]^2\\,dx$, formando un paraboloide de volumen $8\\pi$.",
      "fnExpr": "sqrt(x)",
      "a": 0,
      "b": 4,
      "n": 16,
      "xDomain": [-1, 5],
      "yDomain": [-1, 3.5],
      "presets": [
        {
          "label": "Paraboloide: giro de $\\sqrt{x}$ en $[0, 4]$",
          "expr": "sqrt(x)",
          "a": 0,
          "b": 4,
          "n": 16
        },
        {
          "label": "Cono recto: giro de $0.5x$ en $[0, 4]$",
          "expr": "0.5*x",
          "a": 0,
          "b": 4,
          "n": 16
        },
        {
          "label": "Esfera: giro de $\\sqrt{4 - x^2}$ en $[-2, 2]$",
          "expr": "sqrt(4 - x^2)",
          "a": -2,
          "b": 2,
          "n": 20
        },
        {
          "label": "Arco para cascarones: $2x - x^2$ en $[0, 2]$",
          "expr": "2*x - x^2",
          "a": 0,
          "b": 2,
          "n": 16
        }
      ]
    },
    "demoAnimations": [
      "int-suma-riemann"
    ],
    "theory": {
      "intro": [
        "La integral definida no solo mide áreas planas: al sumar infinitas rebanadas delgadas de área $A(x)$ y espesor $dx$, permite calcular con precisión absoluta el **volumen de cualquier sólido tridimensional** —desde esferas, conos y paraboloides hasta piezas torneadas con cavidades internas o sólidas no circulares.",
        "Dependiendo de cómo cortemos el sólido respecto al eje de giro surgen tres herramientas complementarias: **Discos** (rebanadas macizas perpendiculares al eje), **Arandelas** (rebanadas con hueco central) y **Cascarones Cilíndricos** (tubos concéntricos paralelos al eje), a las que sumamos el método general de **Secciones Transversales** y el **Teorema de Pappus-Guldin**."
      ],
      "simpleIntro": "Para hallar el volumen de un sólido 3D lo partimos en infinitas piezas delgaditas y sumamos sus volúmenes con una integral: si cortamos perpendicular al eje salen discos o arandelas; si cortamos paralelo al eje salen tubos cilíndricos (cascarones).",
      "prerequisites": [
        "Cálculo de integrales definidas con el Teorema Fundamental del Cálculo y área entre curvas.",
        "Identificación de intersecciones entre curvas y despeje de $y$ en función de $x$ (o $x$ en función de $y$).",
        "Fórmulas elementales de área del círculo ($\\pi r^2$), cuadrado ($s^2$), triángulo equilátero ($\\frac{\\sqrt{3}}{4}s^2$) y superficie lateral del cilindro ($2\\pi r h$)."
      ],
      "simplePrereqs": "Necesitas saber evaluar integrales definidas, hallar dónde se cruzan dos curvas y recordar el área de un círculo ($\\pi r^2$) y el área lateral de un cilindro ($2\\pi r h$).",
      "detailedExplanation": [
        "**1. Método de Discos y Arandelas (Rebanadas Perpendiculares al Eje):** Si una región plana limitada por $y = f(x) \\ge 0$ en $[a, b]$ gira alrededor del eje $X$, un rectángulo vertical de altura $R(x) = f(x)$ y ancho $dx$ genera un disco de volumen $dV = \\pi [R(x)]^2\\,dx$, dando $$V = \\pi \\int_a^b [R(x)]^2\\,dx$$ Cuando la región está encerrada entre una curva exterior $R(x)$ y una interior $r(x)$ respecto al eje de rotación (dejando un agujero central), cada rebanada es una **arandela** de área $\\pi(R^2 - r^2)$: $$V = \\pi \\int_a^b \\left([R(x)]^2 - [r(x)]^2\\right)\\,dx$$ Si el eje de giro es una recta desplazada $y = k$, los radios se miden siempre como **distancias al eje**: $R(x) = |f_{\\text{lej}}(x) - k|$ y $r(x) = |f_{\\text{cerc}}(x) - k|$.",
        "**2. Método de Cascarones Cilíndricos (Tubos Paralelos al Eje):** Al girar una región vertical $y = f(x)$ en $[a, b]$ ($a \\ge 0$) alrededor del **eje $Y$** (o de una recta vertical $x = k$), despejar $x(y)$ para usar arandelas puede resultar difícil o imposible (por ejemplo $y = 2x - x^2$ o $y = \\operatorname{sen}(x^2)$). En lugar de cambiar de variable, tomamos un rectángulo vertical paralelo al eje $Y$: al girar, barre un tubo cilíndrico de radio $p(x)$, altura $h(x)$ y espesor $dx$ cuyo volumen diferencial es $dV = 2\\pi\\,p(x)\\,h(x)\\,dx$: $$V = 2\\pi \\int_a^b (\\text{radio})(\\text{altura})\\,dx$$",
        "**3. Método de Secciones Transversales Conocidas y Teorema de Pappus:** No todo sólido es de revolución. Si conocemos el área $A(x)$ de cada corte perpendicular al eje $X$ (cuadrados, semicírculos o triángulos construidos sobre una base plana), el volumen total es directamente $$V = \\int_a^b A(x)\\,dx$$ Por otra parte, el **Teorema de Pappus-Guldin** establece que el volumen de un sólido de revolución generado por una región plana de área $A$ que no cruza el eje de giro es $V = 2\\pi\\bar{d}\\cdot A$, donde $\\bar{d}$ es la distancia del centroide de la región al eje."
      ],
      "detailedSimple": [
        "En discos y arandelas la tira va perpendicular al eje de giro: el volumen suma $\\pi(\\text{radio grande}^2 - \\text{radio chico}^2)$ por el grosor $dx$ (o $dy$). ¡Recuerda restar los cuadrados, nunca elevar la resta al cuadrado!",
        "En cascarones la tira va paralela al eje de giro: al dar la vuelta forma una lata hueca de área lateral $2\\pi\\cdot\\text{radio}\\cdot\\text{altura}$ y grosor $dx$, evitándote tener que despejar $x$ en función de $y$.",
        "Si el sólido tiene rebanadas cuadradas o triangulares en vez de circulares, simplemente hallas la fórmula del área $A(x)$ de una rebanada y la integras de $a$ a $b$."
      ],
      "concepts": [
        {
          "title": "1. Regla de Elección: ¿Arandelas o Cascarones?",
          "body": "- **Arandelas/Discos:** Rectángulo **perpendicular** al eje de rotación ($dx$ para eje horizontal; $dy$ para eje vertical).\n- **Cascarones:** Rectángulo **paralelo** al eje de rotación ($dx$ para eje vertical; $dy$ para eje horizontal).\nElige siempre el método que evite despejes con raíces dobles o partir la integral en múltiples tramos.",
          "simple": "Eje horizontal con $dx$ $\\to$ discos/arandelas. Eje vertical con $dx$ $\\to$ cascarones. Así nunca tienes que pelearte despejando $x(y)$.",
          "graphLabel": "Ver región y = √x en graficador",
          "graphPayload": {
            "kind": "integral",
            "expr": "sqrt(x)",
            "a": 0,
            "b": 4
          }
        },
        {
          "title": "2. Ejes de Giro Desplazados ($y = k$ o $x = k$)",
          "body": "Si giras alrededor de $y = k$ (horizontal), el radio NO es $y$, sino la distancia $|y - k|$: si la curva está debajo del eje $y = k$, el radio es $k - f(x)$; si está arriba, $f(x) - k$. En cascarones alrededor de $x = k$, el radio es $|x - k|$.",
          "simple": "Cuando el eje se mueve a $y = k$ o $x = k$, mide siempre la distancia positiva desde el eje hasta cada curva (el mayor menos el menor)."
        },
        {
          "title": "3. Áreas Frecuentes de Secciones Transversales de Base $s(x)$",
          "body": "Si el segmento transversal sobre la base mide $s = f_{\\text{sup}}(x) - f_{\\text{inf}}(x)$:\n- **Cuadrado de lado $s$:** $A(x) = s^2$\n- **Semicírculo de diámetro $s$:** $A(x) = \\frac{\\pi}{8}s^2$\n- **Triángulo equilátero de lado $s$:** $A(x) = \\frac{\\sqrt{3}}{4}s^2$",
          "simple": "Primero mide el ancho $s(x)$ de la base en la posición $x$, y luego mete $s(x)$ en la fórmula geométrica de la figura levantada."
        },
        {
          "title": "4. Principio de Cavalieri",
          "body": "Dos sólidos de la misma altura cuyas secciones transversales a cualquier nivel $x$ tienen igual área $A_1(x) = A_2(x)$ poseen exactamente el **mismo volumen** $\\int_a^b A_1(x)\\,dx = \\int_a^b A_2(x)\\,dx$, sin importar si uno está inclinado o deformado lateralmente.",
          "simple": "Si apilas una torre recta de monedas y otra torre inclinada con las mismas monedas, tienen exactamente el mismo volumen porque cada rebanada tiene igual área."
        }
      ],
      "theorems": [
        {
          "badge": "Fórmula Clásica",
          "title": "Deducción Integral del Volumen de la Esfera ($V = \\frac{4}{3}\\pi r^3$) y del Cono ($V = \\frac{1}{3}\\pi r^2 h$)",
          "hypothesis": "Una esfera de radio $r > 0$ se genera girando la semicircunferencia $y = \\sqrt{r^2 - x^2}$ ($x \\in [-r, r]$) alrededor del eje $X$.",
          "statement": "El volumen de la esfera de radio $r$ es $V = \\frac{4}{3}\\pi r^3$, y el de un cono recto de radio $r$ y altura $h$ (giro de $y = \\frac{r}{h}x$ en $[0, h]$) es $V = \\frac{1}{3}\\pi r^2 h$.",
          "proofSteps": [
            "Para la esfera aplicamos discos con $R(x) = \\sqrt{r^2 - x^2}$: $V = \\pi \\int_{-r}^{r} (r^2 - x^2)\\,dx$.",
            "Por simetría par: $V = 2\\pi \\left[r^2 x - \\frac{x^3}{3}\\right]_0^r = 2\\pi\\left(r^3 - \\frac{r^3}{3}\\right) = \\frac{4}{3}\\pi r^3$.",
            "Para el cono, $R(x) = \\frac{r}{h}x$ en $[0, h]$: $V = \\pi \\int_0^h \\frac{r^2}{h^2}x^2\\,dx = \\frac{\\pi r^2}{h^2}\\left[\\frac{x^3}{3}\\right]_0^h = \\frac{1}{3}\\pi r^2 h$. $\\blacksquare$"
          ],
          "simple": "El método de discos demuestra en tres renglones las fórmulas clásicas de la esfera y el cono que Arquímedes descubrió hace más de dos mil años."
        },
        {
          "badge": "Geometría Clásica",
          "title": "Teorema de Pappus-Guldin para Volúmenes de Revolución",
          "hypothesis": "Sea $R$ una región plana de área $A$ ubicada completamente a un lado de un eje de rotación $L$, con centroide a distancia $\\bar{d}$ de $L$.",
          "statement": "El volumen del sólido generado al rotar $R$ una vuelta completa alrededor de $L$ es $$V = 2\\pi\\bar{d} \\cdot A$$",
          "proofSteps": [
            "Tomando $L$ como el eje $Y$ y $R$ en $x \\ge 0$ entre $y = g(x)$ e $y = f(x)$, el área es $A = \\int_a^b [f(x) - g(x)]\\,dx$.",
            "La coordenada $\\bar{x}$ del centroide satisface $\\bar{x}\\cdot A = \\int_a^b x[f(x) - g(x)]\\,dx$.",
            "Por el método de cascarones cilíndricos, $V = 2\\pi \\int_a^b x[f(x) - g(x)]\\,dx = 2\\pi\\bar{x}\\cdot A$. $\\blacksquare$"
          ],
          "simple": "El volumen de revolución equivale al área plana multiplicada por la longitud de la circunferencia ($2\\pi\\bar{d}$) que recorre su centro de gravedad."
        }
      ],
      "formulas": [
        {
          "label": "Método de Discos (Eje $X$)",
          "expr": "V = \\pi \\int_a^b [R(x)]^2\\,dx",
          "note": "Cada rebanada circular perpendicular al eje $X$ tiene volumen $\\pi R^2\\,dx$.",
          "simple": "Integras $\\pi$ por el radio al cuadrado a lo largo del eje de giro."
        },
        {
          "label": "Método de Arandelas (Anillos)",
          "expr": "V = \\pi \\int_a^b \\left([R(x)]^2 - [r(x)]^2\\right)\\,dx",
          "note": "Siempre es $R^2 - r^2$ (diferencia de cuadrados), NUNCA $(R - r)^2$.",
          "simple": "Restas el área del círculo interno (hueco) al área del círculo externo."
        },
        {
          "label": "Método de Cascarones Cilíndricos (Eje $Y$)",
          "expr": "V = 2\\pi \\int_a^b x \\cdot h(x)\\,dx",
          "note": "Si el eje es $x = k$, sustituye el radio $x$ por $|x - k|$.",
          "simple": "Integras $2\\pi$ por el radio al eje, por la altura de la tira, por el espesor $dx$."
        },
        {
          "label": "Secciones Transversales y Teorema de Pappus",
          "expr": "V = \\int_a^b A(x)\\,dx \\quad ; \\quad V_{\\text{rev}} = 2\\pi\\bar{d}\\cdot A",
          "note": "Válida para cualquier forma de sección transversal $A(x)$ perpendicular al eje.",
          "simple": "El volumen general siempre es la integral del área de cada rebanada $A(x)$."
        }
      ]
    },
    "methods": [
      {
        "id": "metodo-discos",
        "badge": "Forma 1 · Método de Discos",
        "title": "Integrar $V = \\pi \\int_a^b [R(x)]^2\\,dx$ (o en $dy$) cuando la región toca el eje de giro",
        "when": "Cuando el borde de la región se apoya directamente sobre el eje de rotación sin dejar huecos interiores.",
        "idea": "Mide el radio $R$ desde el eje de giro hasta la curva frontera, elévalo al cuadrado, multiplica por $\\pi$ e integra en la variable a lo largo del eje.",
        "simple": "Toma la altura como radio $R$, calcula $\\pi R^2$ e intégralo a lo largo del eje donde gira la figura.",
        "steps": [
          "Esboza la región y verifica que está pegada al eje de giro (sin hueco).",
          "Expresa el radio $R$ en función de la variable del eje ($x$ si el eje es horizontal, $y$ si es vertical).",
          "Evalúa $V = \\pi \\int_a^b [R(x)]^2\\,dx$ (o $\\pi \\int_c^d [R(y)]^2\\,dy$)."
        ],
        "miniExample": "Giro de $y = x^2$ en $[0, 2]$ en torno al eje $X$: $V = \\pi \\int_0^2 (x^2)^2\\,dx = \\pi\\left[\\frac{x^5}{5}\\right]_0^2 = \\frac{32\\pi}{5}$.",
        "moreExamples": [
          {
            "title": "Discos en torno al eje $Y$ ($dy$)",
            "problem": "Halla el volumen al girar la región limitada por $x = \\sqrt{y}$, $x = 0$ e $y = 4$ alrededor del eje $Y$.",
            "steps": [
              "El eje es vertical, así que cortamos horizontalmente con radio $R(y) = \\sqrt{y}$ para $y \\in [0, 4]$.",
              "$V = \\pi \\int_0^4 (\\sqrt{y})^2\\,dy = \\pi \\int_0^4 y\\,dy = \\pi\\left[\\frac{y^2}{2}\\right]_0^4 = 8\\pi$."
            ],
            "result": "$8\\pi$"
          },
          {
            "title": "Trompeta finita con $y = \\frac{1}{x}$ en $[1, 3]$",
            "problem": "Calcula el volumen al girar $y = \\frac{1}{x}$ sobre $[1, 3]$ alrededor del eje $X$.",
            "steps": [
              "Planteamos $V = \\pi \\int_1^3 \\left(\\frac{1}{x}\\right)^2\\,dx = \\pi \\int_1^3 x^{-2}\\,dx$.",
              "$V = \\pi\\left[-\\frac{1}{x}\\right]_1^3 = \\pi\\left(-\\frac{1}{3} + 1\\right) = \\frac{2\\pi}{3}$."
            ],
            "result": "$\\frac{2\\pi}{3}$"
          }
        ],
        "tags": ["integrales", "volumenes", "discos"]
      },
      {
        "id": "metodo-arandelas",
        "badge": "Forma 2 · Método de Arandelas y Ejes Desplazados",
        "title": "Integrar $V = \\pi \\int_a^b (R^2 - r^2)\\,dx$ cuando existe cavidad o eje desplazado $y = k$",
        "when": "Cuando la región está acotada entre dos curvas o separada del eje de giro, dejando un hueco interior.",
        "idea": "Identifica cuál frontera está más lejos del eje ($R$, radio exterior) y cuál está más cerca ($r$, radio interior), y resta sus cuadrados antes de integrar.",
        "simple": "Mide dos distancias desde el eje: la más lejana ($R$) y la más cercana ($r$), y calcula $\\pi \\int (R^2 - r^2)$.",
        "steps": [
          "Encuentra los puntos de intersección de las curvas para fijar los límites $[a, b]$.",
          "Dibuja un segmento perpendicular al eje de giro y determina $R = \\text{distancia mayor}$ y $r = \\text{distancia menor}$.",
          "Integra $V = \\pi \\int_a^b (R^2 - r^2)\\,dx$ (o en $dy$ si el eje es vertical)."
        ],
        "miniExample": "Región entre $y = 2$ e $y = x^2$ en $[0, \\sqrt{2}]$ girada en torno al eje $X$: $V = \\pi\\int_0^{\\sqrt{2}}(4 - x^4)\\,dx = \\pi\\left(4\\sqrt{2} - \\frac{4\\sqrt{2}}{5}\\right) = \\frac{16\\sqrt{2}\\pi}{5}$.",
        "moreExamples": [
          {
            "title": "Giro alrededor de un eje desplazado $y = -1$",
            "problem": "Gira la región bajo $y = \\sqrt{x}$ en $[0, 1]$ (sobre $y = 0$) alrededor de la recta $y = -1$.",
            "steps": [
              "Como $y = -1$ está debajo, $R(x) = \\sqrt{x} - (-1) = \\sqrt{x} + 1$ y $r(x) = 0 - (-1) = 1$.",
              "$V = \\pi \\int_0^1 [(\\sqrt{x} + 1)^2 - 1^2]\\,dx = \\pi \\int_0^1 (x + 2\\sqrt{x})\\,dx = \\pi\\left[\\frac{x^2}{2} + \\frac{4}{3}x^{3/2}\\right]_0^1 = \\frac{11\\pi}{6}$."
            ],
            "result": "$\\frac{11\\pi}{6}$"
          },
          {
            "title": "Arandelas alrededor del eje $Y$ ($dy$)",
            "problem": "Región entre $y = x$ e $y = x^2$ en $[0, 1]$ girada en torno al eje $Y$.",
            "steps": [
              "Despejamos $x$ en función de $y$: curva más lejana $R(y) = \\sqrt{y}$ y más cercana $r(y) = y$, para $y \\in [0, 1]$.",
              "$V = \\pi \\int_0^1 (y - y^2)\\,dy = \\pi\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{\\pi}{6}$."
            ],
            "result": "$\\frac{\\pi}{6}$"
          }
        ],
        "tags": ["integrales", "volumenes", "arandelas"]
      },
      {
        "id": "cascarones-cilindricos",
        "badge": "Forma 3 · Método de Cascarones Cilíndricos",
        "title": "Integrar $V = 2\\pi \\int_a^b (\\text{radio})(\\text{altura})\\,dx$ con tiras paralelas al eje",
        "when": "Ideal cuando giras una curva $y = f(x)$ alrededor de un eje vertical ($x = 0$ o $x = k$) y despejar $x(y)$ sería incómodo.",
        "idea": "Cada tira vertical paralela al eje de giro barre un cilindro hueco delgado de circunferencia $2\\pi\\cdot\\text{radio}$, altura $h(x)$ y espesor $dx$.",
        "simple": "Imagina cortar una cebolla en capas cilíndricas concéntricas: sumas $2\\pi \\times \\text{radio} \\times \\text{altura}$ con una integral en $x$.",
        "steps": [
          "Dibuja una tira **paralela** al eje de rotación.",
          "Escribe el radio $p(x) = |x - k|$ (distancia de la tira al eje vertical $x = k$) y la altura $h(x) = f_{\\text{sup}}(x) - f_{\\text{inf}}(x)$.",
          "Evalúa $V = 2\\pi \\int_a^b p(x)\\,h(x)\\,dx$."
        ],
        "miniExample": "Región bajo $y = x^2$ en $[0, 2]$ alrededor del eje $Y$: $V = 2\\pi\\int_0^2 x(x^2)\\,dx = 2\\pi\\left[\\frac{x^4}{4}\\right]_0^2 = 8\\pi$.",
        "moreExamples": [
          {
            "title": "Cascarones en un eje vertical desplazado $x = -1$",
            "problem": "Gira $y = x^2$ en $[0, 1]$ (sobre $y = 0$) alrededor de $x = -1$.",
            "steps": [
              "Para una tira en $x \\in [0, 1]$, el radio al eje $x = -1$ es $p(x) = x - (-1) = x + 1$ y la altura es $h(x) = x^2$.",
              "$V = 2\\pi \\int_0^1 (x + 1)x^2\\,dx = 2\\pi\\left[\\frac{x^4}{4} + \\frac{x^3}{3}\\right]_0^1 = 2\\pi\\left(\\frac{7}{12}\\right) = \\frac{7\\pi}{6}$."
            ],
            "result": "$\\frac{7\\pi}{6}$"
          },
          {
            "title": "Caso imposible con arandelas: $y = \\operatorname{sen}(x^2)$ en $[0, \\sqrt{\\pi}]$",
            "problem": "Halla el volumen al girar $y = \\operatorname{sen}(x^2)$ ($x \\in [0, \\sqrt{\\pi}]$) alrededor del eje $Y$.",
            "steps": [
              "Por cascarones: $V = 2\\pi \\int_0^{\\sqrt{\\pi}} x\\operatorname{sen}(x^2)\\,dx$.",
              "Con $u = x^2, du = 2x\\,dx$: $V = \\pi \\int_0^{\\pi} \\operatorname{sen}(u)\\,du = \\pi[-\\cos u]_0^{\\pi} = 2\\pi$."
            ],
            "result": "$2\\pi$"
          }
        ],
        "tags": ["integrales", "volumenes", "cascarones"]
      },
      {
        "id": "secciones-transversales",
        "badge": "Forma 4 · Secciones Transversales Conocidas",
        "title": "Integrar $V = \\int_a^b A(x)\\,dx$ para rebanadas cuadradas, triangulares o semicirculares",
        "when": "Cuando el sólido se construye levantando figuras geométricas específicas perpendicularmente sobre una región base en el plano $XY$.",
        "idea": "Determina la longitud $s(x)$ de la cuerda sobre la base, expresa el área transversal $A(x)$ en función de $s(x)$ e integra de $a$ a $b$.",
        "simple": "Hallas el ancho $s(x)$ de la base, sacas la fórmula del área $A(x)$ de esa rebanada y la integras entre los extremos.",
        "steps": [
          "Dibuja la región base y encuentra la longitud $s(x) = y_{\\text{sup}}(x) - y_{\\text{inf}}(x)$ de la base de una rebanada típica.",
          "Escribe el área $A(x)$ de la figura (cuadrado $s^2$, equilátero $\\frac{\\sqrt{3}}{4}s^2$, semicírculo $\\frac{\\pi}{8}s^2$).",
          "Evalúa $V = \\int_a^b A(x)\\,dx$."
        ],
        "miniExample": "Base triangular $y = 1 - x$ en $[0, 1]$ con secciones cuadradas perpendiculares a $X$: $V = \\int_0^1 (1 - x)^2\\,dx = \\frac{1}{3}$.",
        "moreExamples": [
          {
            "title": "Base circular con secciones de triángulo equilátero",
            "problem": "La base es el disco $x^2 + y^2 \\le 1$ y las secciones perpendiculares al eje $X$ son triángulos equiláteros. Halla $V$.",
            "steps": [
              "El lado es $s(x) = 2\\sqrt{1 - x^2}$, luego $A(x) = \\frac{\\sqrt{3}}{4}s^2 = \\sqrt{3}(1 - x^2)$.",
              "$V = \\int_{-1}^1 \\sqrt{3}(1 - x^2)\\,dx = 2\\sqrt{3}\\left[x - \\frac{x^3}{3}\\right]_0^1 = \\frac{4\\sqrt{3}}{3}$."
            ],
            "result": "$\\frac{4\\sqrt{3}}{3}$"
          },
          {
            "title": "Base circular con secciones semicirculares",
            "problem": "Misma base $x^2 + y^2 \\le r^2$, pero secciones semicirculares con diámetro $s(x) = 2\\sqrt{r^2 - x^2}$.",
            "steps": [
              "Radio del semicírculo $\\frac{s}{2} = \\sqrt{r^2 - x^2}$, así $A(x) = \\frac{1}{2}\\pi(r^2 - x^2)$.",
              "$V = \\frac{\\pi}{2}\\int_{-r}^r (r^2 - x^2)\\,dx = \\frac{2}{3}\\pi r^3$ (¡exactamente una semiesfera!)."
            ],
            "result": "$\\frac{2}{3}\\pi r^3$"
          }
        ],
        "tags": ["integrales", "volumenes", "secciones"]
      },
      {
        "id": "teorema-pappus",
        "badge": "Forma 5 · Teorema de Pappus-Guldin",
        "title": "Calcular o verificar volúmenes con $V = 2\\pi\\bar{d} \\cdot A$ usando simetría del centroide",
        "when": "Para regiones con centroide inmediato (círculos, rectángulos, triángulos, arcos parabólicos simétricos) giradas alrededor de un eje externo.",
        "idea": "En vez de armar una integral laboriosa (como el volumen de un toro o dona), multiplica el área $A$ por la circunferencia $2\\pi\\bar{d}$ que describe su centro.",
        "simple": "Si sabes el área de la figura y dónde está su centro, multiplicas $2\\pi \\times (\\text{distancia del centro al eje}) \\times \\text{Área}$ y terminas en una línea.",
        "steps": [
          "Calcula el área $A$ de la región plana (y verifica que no cruce el eje de rotación).",
          "Localiza la distancia $\\bar{d}$ del centroide al eje de giro (por simetría si la figura es simétrica).",
          "Aplica $V = 2\\pi\\bar{d}\\cdot A$."
        ],
        "miniExample": "Toro (dona) generado al girar el círculo $(x - R)^2 + y^2 \\le r^2$ ($R > r$) alrededor del eje $Y$: $A = \\pi r^2$, $\\bar{d} = R \\implies V = 2\\pi^2 R r^2$.",
        "moreExamples": [
          {
            "title": "Volumen de un toro de radio mayor $R = 5$ y radio menor $r = 2$",
            "problem": "Halla el volumen del toro generado al girar $(x - 5)^2 + y^2 = 4$ alrededor del eje $Y$.",
            "steps": [
              "El círculo tiene área $A = \\pi(2^2) = 4\\pi$ y su centroide está en $(5, 0)$, a distancia $\\bar{d} = 5$ del eje $Y$.",
              "$V = 2\\pi(5)(4\\pi) = 40\\pi^2$."
            ],
            "result": "$40\\pi^2$"
          },
          {
            "title": "Comprobación rápida de un triángulo rectángulo girado",
            "problem": "Verifica con Pappus el volumen de un cono al girar el triángulo de vértices $(0,0), (r,0), (0,h)$ alrededor del eje $Y$.",
            "steps": [
              "Área $A = \\frac{1}{2}rh$; el baricentro está en $\\left(\\frac{r}{3}, \\frac{h}{3}\\right)$, a distancia $\\bar{d} = \\frac{r}{3}$ del eje $Y$.",
              "$V = 2\\pi\\left(\\frac{r}{3}\\right)\\left(\\frac{1}{2}rh\\right) = \\frac{1}{3}\\pi r^2 h$."
            ],
            "result": "$\\frac{1}{3}\\pi r^2 h$"
          }
        ],
        "tags": ["integrales", "volumenes", "pappus", "centroide"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: Método de Discos — Volumen de un paraboloide de revolución",
        "methodId": "metodo-discos",
        "problem": "Encuentra el volumen del paraboloide obtenido al girar la región acotada por $y = \\sqrt{x}$, el eje $X$ y la recta $x = 4$ alrededor del eje $X$.",
        "steps": [
          {
            "title": "Paso 1: Identificar el radio del disco perpendicular al eje X",
            "math": "R(x) = \\sqrt{x}, \\quad x \\in [0, 4]",
            "reason": "La región descansa directamente sobre el eje $X$, por lo que no hay cavidad interior y aplica el método de discos."
          },
          {
            "title": "Paso 2: Plantear la integral de volumen de discos",
            "math": "V = \\pi \\int_0^4 \\left(\\sqrt{x}\\right)^2\\,dx = \\pi \\int_0^4 x\\,dx",
            "reason": "Elevamos al cuadrado el radio $\\sqrt{x}$, eliminando limpiamente la raíz cuadrada."
          },
          {
            "title": "Paso 3: Evaluar con el Teorema Fundamental del Cálculo",
            "math": "V = \\pi \\left[\\frac{x^2}{2}\\right]_0^4 = \\pi\\left(\\frac{16}{2} - 0\\right) = 8\\pi",
            "reason": "Nota geométrica: el cilindro circunscrito de radio $2$ y altura $4$ tiene volumen $16\\pi$, así que el paraboloide ocupa exactamente la mitad."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "sqrt(x)",
          "a": 0,
          "b": 4
        },
        "simple": "El radio es $R(x) = \\sqrt{x}$, así que al elevarlo al cuadrado queda simplemente $x$; integrando $\\pi\\int_0^4 x\\,dx$ obtenemos $8\\pi$.",
        "alternativeMethods": [
          {
            "methodId": "cascarones-cilindricos",
            "badge": "Método 2 · Cascarones cilíndricos en variable $y$",
            "title": "Cortar en tiras horizontales paralelas al eje $X$",
            "when": "Excelente verificación cruzada de que discos y cascarones dan el mismo volumen.",
            "simple": "Cada tira horizontal a altura $y \\in [0, 2]$ tiene radio $y$ y largo $4 - y^2$; integrando $2\\pi y(4-y^2)\\,dy$ también da $8\\pi$.",
            "steps": [
              "De $y = \\sqrt{x}$ tenemos $x = y^2$, así que la longitud horizontal del cascarón es $h(y) = 4 - y^2$ para $y \\in [0, 2]$.",
              "$V = 2\\pi \\int_0^2 y(4 - y^2)\\,dy = 2\\pi\\left[2y^2 - \\frac{y^4}{4}\\right]_0^2 = 2\\pi(8 - 4) = 8\\pi$."
            ],
            "result": "$8\\pi$"
          },
          {
            "methodId": "teorema-pappus",
            "badge": "Método 3 · Verificación con el Teorema de Pappus",
            "title": "Usar el área $A = \\frac{16}{3}$ y la altura del centroide $\\bar{y} = \\frac{3}{4}$",
            "when": "Conecta el volumen con la ubicación del centroide de la región parabólica.",
            "simple": "Con área $A = \\frac{16}{3}$ y centroide a $\\bar{y} = \\frac{3}{4}$ del eje $X$, $2\\pi(\\frac{3}{4})(\\frac{16}{3}) = 8\\pi$.",
            "steps": [
              "Área $A = \\int_0^4 \\sqrt{x}\\,dx = \\frac{16}{3}$, y momento $\\int_0^4 \\frac{1}{2}(\\sqrt{x})^2\\,dx = 4 \\implies \\bar{y} = \\frac{4}{16/3} = \\frac{3}{4}$.",
              "$V = 2\\pi\\bar{y}A = 2\\pi\\left(\\frac{3}{4}\\right)\\left(\\frac{16}{3}\\right) = 8\\pi$."
            ],
            "result": "$8\\pi$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Método de Arandelas — Región entre y = x e y = x² alrededor del eje X",
        "methodId": "metodo-arandelas",
        "problem": "Calcula el volumen del sólido generado al girar la región encerrada entre la recta $y = x$ y la parábola $y = x^2$ alrededor del eje $X$.",
        "steps": [
          {
            "title": "Paso 1: Hallar intersecciones y determinar radios exterior R(x) e interior r(x)",
            "math": "x^2 = x \\implies x(x - 1) = 0 \\implies x = 0, \\; x = 1 \\quad ; \\quad \\text{en } [0, 1]: \\; R(x) = x \\ge r(x) = x^2",
            "reason": "En $(0, 1)$, la recta $y = x$ está por encima de $y = x^2$, luego es el borde más lejano del eje $X$."
          },
          {
            "title": "Paso 2: Plantear la integral de arandelas π ∫ (R² - r²) dx",
            "math": "V = \\pi \\int_0^1 \\left(x^2 - (x^2)^2\\right)\\,dx = \\pi \\int_0^1 (x^2 - x^4)\\,dx",
            "reason": "Restamos el cuadrado del radio interior al cuadrado del radio exterior."
          },
          {
            "title": "Paso 3: Evaluar la integral definida",
            "math": "V = \\pi \\left[\\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{2\\pi}{15}",
            "reason": "Obtenemos exactamente $\\frac{2\\pi}{15}$ unidades cúbicas."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "x - x^2",
          "a": 0,
          "b": 1
        },
        "simple": "En $[0, 1]$ el radio grande es $R = x$ y el chico es $r = x^2$; integramos $\\pi\\int_0^1 (x^2 - x^4)\\,dx$ obteniendo $\\frac{2\\pi}{15}$.",
        "alternativeMethods": [
          {
            "methodId": "cascarones-cilindricos",
            "badge": "Método 2 · Cascarones cilíndricos en variable $y$",
            "title": "Integrar $V = 2\\pi \\int_0^1 y(\\sqrt{y} - y)\\,dy$",
            "when": "Confirma el volumen cortando horizontalmente en paralelo al eje $X$.",
            "simple": "Cada tubo horizontal a altura $y$ tiene radio $y$ y largo $\\sqrt{y} - y$; integrando da el mismo $\\frac{2\\pi}{15}$.",
            "steps": [
              "Para $y \\in [0, 1]$, la curva derecha es $x = \\sqrt{y}$ y la izquierda es $x = y$, con radio $y$.",
              "$V = 2\\pi \\int_0^1 (y^{3/2} - y^2)\\,dy = 2\\pi\\left[\\frac{2}{5}y^{5/2} - \\frac{1}{3}y^3\\right]_0^1 = 2\\pi\\left(\\frac{2}{5} - \\frac{1}{3}\\right) = \\frac{2\\pi}{15}$."
            ],
            "result": "$\\frac{2\\pi}{15}$"
          },
          {
            "methodId": "metodo-arandelas",
            "badge": "Método 3 · Diferencia de dos volúmenes de discos",
            "title": "Restar el volumen del sólido interior ($y = x^2$) al del cono exterior ($y = x$)",
            "when": "Aporta gran intuición geométrica: cono menos cavidad parabólica.",
            "simple": "Un cono de radio $1$ y altura $1$ tiene volumen $\\frac{\\pi}{3}$, y al restarle el hueco interior $\\frac{\\pi}{5}$ queda $\\frac{2\\pi}{15}$.",
            "steps": [
              "Volumen del cono exterior: $V_{\\text{ext}} = \\frac{1}{3}\\pi(1^2)(1) = \\frac{\\pi}{3}$.",
              "Volumen del hueco interior: $V_{\\text{int}} = \\pi\\int_0^1 x^4\\,dx = \\frac{\\pi}{5}$. Diferencia: $\\frac{\\pi}{3} - \\frac{\\pi}{5} = \\frac{2\\pi}{15}$."
            ],
            "result": "$\\frac{2\\pi}{15}$"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Método de Cascarones Cilíndricos — Arco y = 2x - x² alrededor del eje Y",
        "methodId": "cascarones-cilindricos",
        "problem": "Determina el volumen del sólido obtenido al girar la región limitada por la parábola $y = 2x - x^2$ y el eje $X$ alrededor del eje $Y$.",
        "steps": [
          {
            "title": "Paso 1: Hallar los cortes con el eje X y definir radio y altura del cascarón",
            "math": "2x - x^2 = x(2 - x) = 0 \\implies x \\in [0, 2] \\quad ; \\quad \\text{radio } p(x) = x, \\quad \\text{altura } h(x) = 2x - x^2",
            "reason": "Con tiras verticales evitamos despejar $x = 1 \\pm \\sqrt{1 - y}$ que exigiría arandelas con dos ramas."
          },
          {
            "title": "Paso 2: Plantear la integral de cascarones cilíndricos",
            "math": "V = 2\\pi \\int_0^2 x(2x - x^2)\\,dx = 2\\pi \\int_0^2 (2x^2 - x^3)\\,dx",
            "reason": "Multiplicamos $2\\pi$ por el radio $x$ y la altura $2x - x^2$."
          },
          {
            "title": "Paso 3: Evaluar la antiderivada entre 0 y 2",
            "math": "V = 2\\pi \\left[\\frac{2}{3}x^3 - \\frac{1}{4}x^4\\right]_0^2 = 2\\pi\\left(\\frac{16}{3} - 4\\right) = 2\\pi\\left(\\frac{4}{3}\\right) = \\frac{8\\pi}{3}",
            "reason": "El volumen exacto de la cúpula toroidal es $\\frac{8\\pi}{3}$."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "2*x - x^2",
          "a": 0,
          "b": 2
        },
        "simple": "Con cascarones no hay que despejar $x(y)$: multiplicamos $2\\pi x(2x - x^2)$ e integramos de $0$ a $2$, obteniendo $\\frac{8\\pi}{3}$.",
        "alternativeMethods": [
          {
            "methodId": "teorema-pappus",
            "badge": "Método 2 · Atajo por simetría y Teorema de Pappus",
            "title": "Aprovechar que el arco es simétrico respecto a $x = 1$ ($\\bar{x} = 1$)",
            "when": "Resuelve el problema en dos líneas aprovechando la simetría de la parábola.",
            "simple": "Como el arco es simétrico en $[0, 2]$, su centroide está en $\\bar{x} = 1$ y su área es $\\frac{4}{3}$; por Pappus, $V = 2\\pi(1)(\\frac{4}{3}) = \\frac{8\\pi}{3}$.",
            "steps": [
              "Área bajo el arco: $A = \\int_0^2 (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$.",
              "Por simetría respecto a $x = 1$, $\\bar{d} = 1 \\implies V = 2\\pi(1)\\left(\\frac{4}{3}\\right) = \\frac{8\\pi}{3}$."
            ],
            "result": "$\\frac{8\\pi}{3}$"
          },
          {
            "methodId": "metodo-arandelas",
            "badge": "Método 3 · Comparación con arandelas en variable $y$",
            "title": "Despejar $x = 1 \\pm \\sqrt{1 - y}$ para $y \\in [0, 1]$",
            "when": "Demuestra por qué cascarones es mucho más limpio cuando una curva es no inyectiva.",
            "simple": "Usando arandelas con $R = 1 + \\sqrt{1-y}$ y $r = 1 - \\sqrt{1-y}$, la resta $R^2 - r^2$ simplifica a $4\\sqrt{1-y}$, dando también $\\frac{8\\pi}{3}$.",
            "steps": [
              "Completamos cuadrado: $(x - 1)^2 = 1 - y \\implies R(y) = 1 + \\sqrt{1-y}$, $r(y) = 1 - \\sqrt{1-y}$.",
              "$R^2 - r^2 = 4\\sqrt{1 - y} \\implies V = \\pi \\int_0^1 4\\sqrt{1-y}\\,dy = 4\\pi\\left[-\\frac{2}{3}(1-y)^{3/2}\\right]_0^1 = \\frac{8\\pi}{3}$."
            ],
            "result": "$\\frac{8\\pi}{3}$"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Volumen por Secciones Transversales Cuadradas sobre Base Circular",
        "methodId": "secciones-transversales",
        "problem": "Un sólido tiene como base el disco circular $x^2 + y^2 \\le 4$ en el plano $XY$. Cada sección transversal perpendicular al eje $X$ es un cuadrado apoyado sobre la base. Calcula el volumen del sólido.",
        "steps": [
          {
            "title": "Paso 1: Expresar el lado s(x) del cuadrado en función de x",
            "math": "y = \\pm\\sqrt{4 - x^2} \\implies s(x) = \\sqrt{4 - x^2} - (-\\sqrt{4 - x^2}) = 2\\sqrt{4 - x^2}, \\quad x \\in [-2, 2]",
            "reason": "El segmento vertical que cruza el círculo desde la rama inferior hasta la superior es el lado del cuadrado."
          },
          {
            "title": "Paso 2: Obtener el área transversal A(x) = [s(x)]²",
            "math": "A(x) = \\left(2\\sqrt{4 - x^2}\\right)^2 = 4(4 - x^2) = 16 - 4x^2",
            "reason": "El área de cada rebanada cuadrada es una función par polinomial muy sencilla."
          },
          {
            "title": "Paso 3: Integrar A(x) de -2 a 2 aprovechando simetría",
            "math": "V = \\int_{-2}^{2} 4(4 - x^2)\\,dx = 8 \\int_0^2 (4 - x^2)\\,dx = 8\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 8\\left(8 - \\frac{8}{3}\\right) = \\frac{128}{3}",
            "reason": "Observa que el resultado no lleva $\\pi$, pues las secciones transversales son cuadradas, no circulares."
          }
        ],
        "graphPayload": {
          "kind": "integral",
          "expr": "sqrt(4 - x^2)",
          "a": -2,
          "b": 2
        },
        "simple": "El lado del cuadrado en cada $x$ es el ancho completo del círculo $2\\sqrt{4-x^2}$, así que su área es $4(4-x^2)$; integrando de $-2$ a $2$ resulta $\\frac{128}{3}$.",
        "alternativeMethods": [
          {
            "methodId": "secciones-transversales",
            "badge": "Método 2 · Comparación con la esfera inscrita de radio $2$",
            "title": "Relacionar el área cuadrada $s^2$ con el área circular $\\frac{\\pi}{4}s^2$",
            "when": "Permite comprobar de golpe que el resultado $\\frac{128}{3}$ es razonable.",
            "simple": "Cada cuadrado tiene área $\\frac{4}{\\pi}$ veces el círculo del mismo diámetro, así que el volumen es $\\frac{4}{\\pi}$ veces el de la esfera de radio $2$.",
            "steps": [
              "El volumen de la esfera de radio $2$ (secciones circulares de diámetro $s$) es $V_{\\text{esf}} = \\frac{4}{3}\\pi(2^3) = \\frac{32\\pi}{3}$.",
              "Multiplicando por la razón de áreas $\\frac{s^2}{\\pi(s/2)^2} = \\frac{4}{\\pi}$ obtenemos $V = \\frac{4}{\\pi}\\cdot\\frac{32\\pi}{3} = \\frac{128}{3}$."
            ],
            "result": "$\\frac{128}{3}$"
          },
          {
            "methodId": "secciones-transversales",
            "badge": "Método 3 · Escalamiento general para radio $r$",
            "title": "Deducir $V(r) = \\frac{16}{3}r^3$ y evaluar en $r = 2$",
            "when": "Útil para resolver cualquier problema con la misma geometría cambiando solo el radio.",
            "simple": "Para radio $r$, integrar $4(r^2 - x^2)$ de $-r$ a $r$ da $\\frac{16}{3}r^3$; en $r = 2$ vale $\\frac{16}{3}(8) = \\frac{128}{3}$.",
            "steps": [
              "$V(r) = 8\\int_0^r (r^2 - x^2)\\,dx = 8\\left(r^3 - \\frac{r^3}{3}\\right) = \\frac{16}{3}r^3$.",
              "Evaluando en $r = 2$: $V(2) = \\frac{16}{3}(8) = \\frac{128}{3}$."
            ],
            "result": "$\\frac{128}{3}$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "En el método de arandelas, escribir $V = \\pi \\int_a^b [R(x) - r(x)]^2\\,dx$ en lugar de $\\pi \\int_a^b ([R(x)]^2 - [r(x)]^2)\\,dx$.",
        "correct": "Usar siempre la diferencia de cuadrados: $V = \\pi \\int_a^b ([R(x)]^2 - [r(x)]^2)\\,dx$.",
        "why": "El área de un anillo circular es el área del círculo mayor ($\\pi R^2$) menos el área del círculo menor ($\\pi r^2$), nunca $\\pi(R - r)^2$.",
        "simple": "Primero eleva cada radio al cuadrado y LUEGO resta: $R^2 - r^2 \\neq (R - r)^2$.",
        "methodId": "metodo-arandelas"
      },
      {
        "wrong": "Olvidar multiplicar por $\\pi$ en discos/arandelas o por $2\\pi$ en cascarones cilíndricos.",
        "correct": "Discos y arandelas llevan el factor $\\pi$ (área circular $\\pi r^2$), mientras que cascarones llevan $2\\pi$ (perímetro $2\\pi r$).",
        "why": "El factor geométrico proviene directamente del área del círculo o de la circunferencia del cilindro.",
        "simple": "Verifica las constantes al inicio: $\\pi$ para discos/arandelas, $2\\pi$ para cascarones y sin $\\pi$ en secciones poligonales.",
        "methodId": "cascarones-cilindricos"
      },
      {
        "wrong": "Usar solo $y = \\sqrt{r^2 - x^2}$ como lado completo de una sección transversal sobre la base circular $x^2 + y^2 \\le r^2$.",
        "correct": "La cuerda completa atraviesa desde $-\\sqrt{r^2 - x^2}$ hasta $+\\sqrt{r^2 - x^2}$, por lo que mide el doble: $s(x) = 2\\sqrt{r^2 - x^2}$.",
        "why": "La raíz positiva solo cubre la mitad superior del disco circular.",
        "simple": "Cuando la base es un círculo centrado en el origen, la cuerda de arriba a abajo siempre es $2\\sqrt{r^2 - x^2}$, no solo $\\sqrt{r^2 - x^2}$.",
        "methodId": "secciones-transversales"
      }
    ],
    "exercises": [
      {
        "id": "int-5-ex1",
        "level": "basico",
        "statement": "Calcula por el método de discos el volumen al girar la región bajo $y = \\sqrt{x}$ en $[0, 4]$ alrededor del eje $X$ (en términos de $\\pi$).",
        "answer": "8*pi",
        "alternatives": ["8pi", "8*pi", "25.1327"],
        "placeholder": "Ej: 8*pi",
        "hints": [
          "Usa la fórmula de discos $V = \\pi \\int_0^4 [R(x)]^2\\,dx$ con $R(x) = \\sqrt{x}$.",
          "Al elevar al cuadrado queda $V = \\pi \\int_0^4 x\\,dx$.",
          "Evalúa $\\pi\\left[\\frac{x^2}{2}\\right]_0^4$."
        ],
        "solutionSteps": [
          "Planteamos $V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx$.",
          "Evaluamos: $V = \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = \\pi(8 - 0) = 8\\pi$."
        ],
        "reviewTip": "Recuerda incluir el factor $\\pi$ en el volumen de revolución.",
        "whyCorrect": "¡Exacto! El paraboloide tiene un volumen de $8\\pi$ unidades cúbicas.",
        "methodId": "metodo-discos",
        "hintsByMethod": {
          "metodo-discos": [
            "Identifica $R(x) = \\sqrt{x}$ en $[0, 4]$.",
            "Calcula $\\pi \\int_0^4 x\\,dx = \\pi [x^2/2]_0^4$.",
            "Obtienes $8\\pi$."
          ],
          "cascarones-cilindricos": [
            "En variable $y \\in [0, 2]$, cada cascarón tiene radio $y$ y largo $4 - y^2$.",
            "Integra $2\\pi \\int_0^2 y(4 - y^2)\\,dy = 8\\pi$."
          ]
        }
      },
      {
        "id": "int-5-ex2",
        "level": "basico",
        "statement": "Halla el volumen del cono generado al girar la región bajo $y = x$ en $[0, 3]$ alrededor del eje $X$ (en términos de $\\pi$).",
        "answer": "9*pi",
        "alternatives": ["9pi", "9*pi", "28.2743"],
        "placeholder": "Ej: 9*pi",
        "hints": [
          "Plantea $V = \\pi \\int_0^3 x^2\\,dx$.",
          "La antiderivada de $x^2$ es $\\frac{x^3}{3}$.",
          "Evalúa $\\pi\\left(\\frac{27}{3} - 0\\right)$."
        ],
        "solutionSteps": [
          "Aplicamos discos con $R(x) = x$: $V = \\pi \\int_0^3 x^2\\,dx$.",
          "Evaluamos: $V = \\pi\\left[\\frac{x^3}{3}\\right]_0^3 = 9\\pi$ (coincide con $\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(3^2)(3) = 9\\pi$)."
        ],
        "reviewTip": "Verifica siempre contra la fórmula geométrica del cono $\\frac{1}{3}\\pi r^2 h$ con $r = 3, h = 3$.",
        "whyCorrect": "¡Muy bien! El volumen del cono es exactamente $9\\pi$.",
        "methodId": "metodo-discos",
        "hintsByMethod": {
          "metodo-discos": [
            "Integra $V = \\pi \\int_0^3 x^2\\,dx$.",
            "Evalúa $\\pi [x^3/3]_0^3 = 9\\pi$."
          ],
          "teorema-pappus": [
            "El triángulo tiene área $A = \\frac{1}{2}(3)(3) = \\frac{9}{2}$ y su baricentro está a altura $\\bar{y} = \\frac{3}{3} = 1$.",
            "Por Pappus: $V = 2\\pi(1)(\\frac{9}{2}) = 9\\pi$."
          ]
        }
      },
      {
        "id": "int-5-ex3",
        "level": "intermedio",
        "statement": "Calcula por el método de arandelas el volumen al girar la región encerrada entre $y = x$ e $y = x^2$ (en $[0, 1]$) alrededor del eje $X$ (en términos de $\\pi$).",
        "answer": "2*pi/15",
        "alternatives": ["(2*pi)/15", "2pi/15", "2*pi/15", "0.4189"],
        "placeholder": "Ej: 2*pi/15",
        "hints": [
          "En $[0, 1]$, la curva superior es $R(x) = x$ y la inferior es $r(x) = x^2$.",
          "Plantea $V = \\pi \\int_0^1 (x^2 - x^4)\\,dx$ (diferencia de cuadrados).",
          "Evalúa $\\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right)$."
        ],
        "solutionSteps": [
          "Con $R(x) = x$ y $r(x) = x^2$: $V = \\pi \\int_0^1 (x^2 - x^4)\\,dx$.",
          "Evaluando: $V = \\pi\\left[\\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{2\\pi}{15}$."
        ],
        "reviewTip": "No escribas $(x - x^2)^2$; recuerda que el área de la arandela es $\\pi(R^2 - r^2)$.",
        "whyCorrect": "¡Perfecto! Obtuviste $\\frac{2\\pi}{15}$ aplicando correctamente el método de arandelas.",
        "methodId": "metodo-arandelas",
        "hintsByMethod": {
          "metodo-arandelas": [
            "Identifica $R(x) = x$ y $r(x) = x^2$ en $[0, 1]$.",
            "Integra $\\pi \\int_0^1 (x^2 - x^4)\\,dx$.",
            "Simplifica $\\pi(\\frac{1}{3} - \\frac{1}{5}) = \\frac{2\\pi}{15}$."
          ],
          "cascarones-cilindricos": [
            "En variable $y \\in [0, 1]$, integra $2\\pi \\int_0^1 y(\\sqrt{y} - y)\\,dy$.",
            "Obtienes $2\\pi(\\frac{2}{5} - \\frac{1}{3}) = \\frac{2\\pi}{15}$."
          ]
        }
      },
      {
        "id": "int-5-ex4",
        "level": "intermedio",
        "statement": "Usa el método de cascarones cilíndricos para hallar el volumen al girar la región bajo $y = x^2$ sobre $[0, 2]$ (arriba del eje $X$) alrededor del eje $Y$ (en términos de $\\pi$).",
        "answer": "8*pi",
        "alternatives": ["8pi", "8*pi", "25.1327"],
        "placeholder": "Ej: 8*pi",
        "hints": [
          "En cascarones alrededor del eje $Y$, el radio es $x$ y la altura es $h(x) = x^2$.",
          "Plantea $V = 2\\pi \\int_0^2 x \\cdot x^2\\,dx = 2\\pi \\int_0^2 x^3\\,dx$.",
          "Evalúa $2\\pi\\left[\\frac{x^4}{4}\\right]_0^2$."
        ],
        "solutionSteps": [
          "Con radio $x$ y altura $x^2$: $V = 2\\pi \\int_0^2 x^3\\,dx$.",
          "Evaluando: $V = 2\\pi\\left[\\frac{x^4}{4}\\right]_0^2 = 2\\pi(4) = 8\\pi$."
        ],
        "reviewTip": "Verifica que multiplicaste la altura $x^2$ por el radio $x$ (dando $x^3$) y que usaste $2\\pi$ afuera.",
        "whyCorrect": "¡Excelente! El método de cascarones resuelve este volumen en un solo paso: $8\\pi$.",
        "methodId": "cascarones-cilindricos",
        "hintsByMethod": {
          "cascarones-cilindricos": [
            "Escribe $V = 2\\pi \\int_0^2 x(x^2)\\,dx = 2\\pi \\int_0^2 x^3\\,dx$.",
            "Evalúa $2\\pi [x^4/4]_0^2 = 8\\pi$."
          ],
          "metodo-arandelas": [
            "En variable $y \\in [0, 4]$, el radio exterior es $R = 2$ y el interior es $r = \\sqrt{y}$.",
            "Integra $\\pi \\int_0^4 (4 - y)\\,dy = \\pi[4y - y^2/2]_0^4 = 8\\pi$."
          ]
        }
      },
      {
        "id": "int-5-ex5",
        "level": "avanzado",
        "statement": "Un sólido tiene por base el disco unitario $x^2 + y^2 \\le 1$ y todas sus secciones transversales perpendiculares al eje $X$ son cuadrados. Calcula el volumen exacto del sólido.",
        "answer": "16/3",
        "alternatives": ["16/3", "5.3333"],
        "placeholder": "Ej: 16/3",
        "hints": [
          "El lado del cuadrado en la abscisa $x$ es la cuerda completa $s(x) = 2\\sqrt{1 - x^2}$.",
          "El área de la sección cuadrada es $A(x) = [s(x)]^2 = 4(1 - x^2)$.",
          "Integra $V = \\int_{-1}^1 4(1 - x^2)\\,dx = 8\\int_0^1 (1 - x^2)\\,dx$."
        ],
        "solutionSteps": [
          "Lado $s(x) = 2\\sqrt{1 - x^2} \\implies A(x) = 4(1 - x^2)$.",
          "$V = \\int_{-1}^1 4(1 - x^2)\\,dx = 8\\left[x - \\frac{x^3}{3}\\right]_0^1 = 8\\left(\\frac{2}{3}\\right) = \\frac{16}{3}$."
        ],
        "reviewTip": "No olvides el factor $2$ en $s(x) = 2\\sqrt{1 - x^2}$, que al elevarse al cuadrado produce el factor $4$.",
        "whyCorrect": "¡Magnífico! Integraste correctamente las secciones transversales cuadradas obteniendo $\\frac{16}{3}$.",
        "methodId": "secciones-transversales",
        "hintsByMethod": {
          "secciones-transversales": [
            "Mide la cuerda total $s(x) = 2\\sqrt{1 - x^2}$ y calcula $A(x) = 4(1 - x^2)$.",
            "Usa simetría: $V = 8\\int_0^1 (1 - x^2)\\,dx$.",
            "Evalúa $8(1 - \\frac{1}{3}) = \\frac{16}{3}$."
          ],
          "metodo-discos": [
            "Compara con la esfera unitaria ($V = \\frac{4}{3}\\pi$) donde las secciones son círculos de área $\\frac{\\pi}{4}s^2$.",
            "Como cada cuadrado tiene área $\\frac{4}{\\pi}$ veces mayor, $V = \\frac{4}{\\pi}\\cdot\\frac{4}{3}\\pi = \\frac{16}{3}$."
          ]
        }
      },
      {
        "id": "int-5-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula el volumen de revolución (en términos de $\\pi$): $$V = \\pi \\int_{0}^{2} (x^2)^2\\,dx$$",
        "answer": "32*pi/5",
        "alternatives": [
          "32*pi/5",
          "(32/5)*pi",
          "32pi/5"
        ],
        "placeholder": "Ej: 32*pi/5",
        "whyCorrect": "Simplificando $(x^2)^2 = x^4$, la integral da $\\pi \\left[\\frac{x^5}{5}\\right]_{0}^{2} = \\frac{32\\pi}{5}$.",
        "reviewTip": "Eleva primero el radio al cuadrado $(x^2)^2 = x^4$, integra respecto a $x$ y conserva el factor $\\pi$.",
        "hints": [
          "Simplifica el integrando: $(x^2)^2 = x^4$.",
          "Antideriva $x^4$: $\\int x^4\\,dx = \\frac{x^5}{5}$.",
          "Evalúa entre $0$ y $2$ y multiplica por $\\pi$: $\\pi \\cdot \\frac{2^5}{5}$."
        ],
        "solutionSteps": [
          "Simplificamos la potencia del radio: $V = \\pi \\int_{0}^{2} x^4\\,dx$.",
          "Calculamos la antiderivada: $V = \\pi \\left[\\frac{x^5}{5}\\right]_{0}^{2}$.",
          "Evaluamos en los límites: $V = \\pi \\left(\\frac{32}{5} - 0\\right) = \\frac{32\\pi}{5}$."
        ],
        "methodId": "metodo-discos",
        "hintsByMethod": {
          "metodo-discos": [
            "Simplifica el integrando del disco: $(x^2)^2 = x^4$.",
            "Antideriva $x^4$ para obtener $\\frac{x^5}{5}$.",
            "Evalúa en $[0, 2]$ y multiplica por $\\pi$: $\\frac{32\\pi}{5}$."
          ],
          "metodo-arandelas": [
            "Considera el disco como una arandela con radio exterior $R(x) = x^2$ y radio interior $r(x) = 0$.",
            "Plantea $V = \\pi \\int_{0}^{2} (R(x)^2 - 0^2)\\,dx = \\pi \\int_{0}^{2} x^4\\,dx$.",
            "Evalúa $\\pi\\left[\\frac{x^5}{5}\\right]_{0}^{2} = \\frac{32\\pi}{5}$."
          ]
        }
      },
      {
        "id": "int-5-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Evalúa el volumen por arandelas (en términos de $\\pi$): $$V = \\pi \\int_{0}^{2} (2^2 - x^2)\\,dx$$",
        "answer": "16*pi/3",
        "alternatives": [
          "16*pi/3",
          "(16/3)*pi",
          "16pi/3"
        ],
        "placeholder": "Ej: 16*pi/3",
        "whyCorrect": "Al integrar $4 - x^2$ en $[0, 2]$ se obtiene $\\pi \\left[4x - \\frac{x^3}{3}\\right]_{0}^{2} = \\pi\\left(8 - \\frac{8}{3}\\right) = \\frac{16\\pi}{3}$.",
        "reviewTip": "Integra $R^2 - r^2 = 4 - x^2$ término a término y multiplica el resultado final por $\\pi$.",
        "hints": [
          "Desarrolla el integrando: $2^2 - x^2 = 4 - x^2$.",
          "Halla la antiderivada: $4x - \\frac{x^3}{3}$.",
          "Evalúa en $x = 2$ (en $x = 0$ es $0$) y multiplica por $\\pi$: $\\pi\\left(8 - \\frac{8}{3}\\right)$."
        ],
        "solutionSteps": [
          "Reescribimos la diferencia de cuadrados: $V = \\pi \\int_{0}^{2} (4 - x^2)\\,dx$.",
          "Aplicamos la Regla de Barrow: $V = \\pi \\left[4x - \\frac{x^3}{3}\\right]_{0}^{2}$.",
          "Evaluamos: $V = \\pi\\left(4(2) - \\frac{2^3}{3}\\right) = \\pi\\left(8 - \\frac{8}{3}\\right) = \\frac{16\\pi}{3}$."
        ],
        "methodId": "metodo-arandelas",
        "hintsByMethod": {
          "metodo-arandelas": [
            "Desarrolla el integrando: $2^2 - x^2 = 4 - x^2$.",
            "Antideriva término a término: $4x - \\frac{x^3}{3}$.",
            "Evalúa en $[0, 2]$ y multiplica por $\\pi$ para obtener $\\frac{16\\pi}{3}$."
          ],
          "metodo-discos": [
            "Interpreta la arandela como un cilindro de radio $2$ y altura $2$ ($V_{\\text{cil}} = \\pi(2)^2(2) = 8\\pi$) menos un cono de radio $2$ y altura $2$.",
            "El volumen del cono es $V_{\\text{cono}} = \\frac{1}{3}\\pi(2)^2(2) = \\frac{8\\pi}{3}$.",
            "Resta ambos volúmenes: $8\\pi - \\frac{8\\pi}{3} = \\frac{16\\pi}{3}$."
          ]
        }
      },
      {
        "id": "int-5-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Evalúa el volumen por cascarones cilíndricos (en términos de $\\pi$): $$V = 2\\pi \\int_{0}^{4} x(4x - x^2)\\,dx$$",
        "answer": "128*pi/3",
        "alternatives": [
          "128*pi/3",
          "(128/3)*pi",
          "128pi/3"
        ],
        "placeholder": "Ej: 128*pi/3",
        "whyCorrect": "Expandiendo $x(4x - x^2) = 4x^2 - x^3$, resulta $2\\pi\\left[\\frac{4x^3}{3} - \\frac{x^4}{4}\\right]_{0}^{4} = 2\\pi\\left(\\frac{256}{3} - 64\\right) = \\frac{128\\pi}{3}$.",
        "reviewTip": "Distribuye primero la $x$ dentro del paréntesis antes de integrar y no olvides el factor $2\\pi$ de los cascarones.",
        "hints": [
          "Expande el integrando: $x(4x - x^2) = 4x^2 - x^3$.",
          "Calcula la antiderivada: $\\frac{4x^3}{3} - \\frac{x^4}{4}$.",
          "Evalúa en $x = 4$: $\\frac{4(64)}{3} - \\frac{256}{4} = \\frac{256}{3} - 64 = \\frac{64}{3}$, y multiplica por $2\\pi$."
        ],
        "solutionSteps": [
          "Distribuimos el factor radial $x$: $V = 2\\pi \\int_{0}^{4} (4x^2 - x^3)\\,dx$.",
          "Antiderivamos término a término: $V = 2\\pi \\left[\\frac{4x^3}{3} - \\frac{x^4}{4}\\right]_{0}^{4}$.",
          "Evaluamos en $x = 4$: $V = 2\\pi\\left(\\frac{256}{3} - 64\\right) = 2\\pi\\left(\\frac{64}{3}\\right) = \\frac{128\\pi}{3}$."
        ],
        "methodId": "cascarones-cilindricos",
        "hintsByMethod": {
          "cascarones-cilindricos": [
            "Expande el integrando: $x(4x - x^2) = 4x^2 - x^3$.",
            "Calcula la antiderivada: $\\frac{4x^3}{3} - \\frac{x^4}{4}$.",
            "Evalúa en $x = 4$ y multiplica por $2\\pi$: $2\\pi\\left(\\frac{64}{3}\\right) = \\frac{128\\pi}{3}$."
          ],
          "teorema-pappus": [
            "El área bajo $y = 4x - x^2$ en $[0, 4]$ es $A = \\int_{0}^{4} (4x - x^2)\\,dx = 32 - \\frac{64}{3} = \\frac{32}{3}$.",
            "Por simetría de la parábola sobre $[0, 4]$, la abscisa del centroide es $\\bar{x} = 2$.",
            "Por Pappus-Guldin: $V = 2\\pi \\bar{x} A = 2\\pi(2)\\left(\\frac{32}{3}\\right) = \\frac{128\\pi}{3}$."
          ]
        }
      },
      {
        "id": "int-5-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "cascarones-cilindricos",
        "statement": "Calcula el volumen de revolución (en términos de $\\pi$) al girar alrededor del **eje $Y$** la región acotada por $y = 3x - x^2$ y el eje $X$ en $[0, 3]$.",
        "placeholder": "Ej: 27*pi/2",
        "answer": "27*pi/2",
        "alternatives": [
          "27*pi/2",
          "(27/2)*pi",
          "13.5*pi"
        ],
        "hints": [
          "Como la región está dada en función de $x$ y el giro es alrededor del eje $Y$, aplica el método de cascarones cilíndricos: $V = 2\\pi \\int_{a}^{b} x\\,f(x)\\,dx$.",
          "Plantea $V = 2\\pi \\int_{0}^{3} x(3x - x^2)\\,dx = 2\\pi \\int_{0}^{3} (3x^2 - x^3)\\,dx$.",
          "Evalúa $2\\pi\\left[x^3 - \\dfrac{x^4}{4}\\right]_{0}^{3}$ y simplifica la fracción."
        ],
        "hintsByMethod": {
          "cascarones-cilindricos": [
            "Identifica radio $r = x$ y altura $h = 3x - x^2 \\ge 0$ para $x \\in [0, 3]$.",
            "Integra $V = 2\\pi \\int_{0}^{3} (3x^2 - x^3)\\,dx = 2\\pi\\left[x^3 - \\frac{x^4}{4}\\right]_{0}^{3}$.",
            "Calcula $2\\pi\\left(27 - \\frac{81}{4}\\right) = 2\\pi\\left(\\frac{27}{4}\\right) = \\frac{27\\pi}{2}$."
          ],
          "teorema-pappus": [
            "Calcula el área de la región: $A = \\int_{0}^{3} (3x - x^2)\\,dx = \\left[\\frac{3}{2}x^2 - \\frac{x^3}{3}\\right]_{0}^{3} = \\frac{9}{2}$.",
            "Por simetría de la parábola $y = x(3 - x)$ en $[0, 3]$, la abscisa del centroide es $\\bar{x} = \\frac{3}{2}$.",
            "Aplica Pappus: $V = 2\\pi \\bar{x} A = 2\\pi\\left(\\frac{3}{2}\\right)\\left(\\frac{9}{2}\\right) = \\frac{27\\pi}{2}$."
          ]
        },
        "solutionSteps": [
          "En $[0, 3]$ se cumple $y = x(3 - x) \\ge 0$. Al girar alrededor del eje $Y$, cada cascarón cilíndrico en $x$ tiene radio $x$ y altura $3x - x^2$.",
          "Planteamos la integral de volumen: $V = 2\\pi \\int_{0}^{3} x(3x - x^2)\\,dx = 2\\pi \\int_{0}^{3} (3x^2 - x^3)\\,dx$.",
          "Evaluamos por Barrow: $V = 2\\pi \\left[x^3 - \\dfrac{x^4}{4}\\right]_{0}^{3} = 2\\pi\\left(27 - \\dfrac{81}{4}\\right) = 2\\pi\\left(\\dfrac{27}{4}\\right) = \\dfrac{27\\pi}{2}$. $\\therefore V = \\dfrac{27\\pi}{2}$. $\\blacksquare$"
        ],
        "whyCorrect": "Mediante cascarones cilíndricos, $V = 2\\pi\\int_0^3 (3x^2 - x^3)\\,dx = 2\\pi(\\frac{27}{4}) = \\frac{27\\pi}{2}$.",
        "reviewTip": "Cuando una parábola simétrica en $[a, b]$ gira alrededor del eje $Y$, el Teorema de Pappus ($V = 2\\pi \\bar{x} A$) sirve como comprobación instantánea."
      },
      {
        "id": "int-5-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "secciones-transversales",
        "statement": "La base de un sólido es la región acotada por $y = \\sqrt{x}$, el eje $X$ y la recta $x = 4$. Cada sección transversal perpendicular al eje $X$ es un **triángulo equilátero** cuya base se apoya sobre dicha región. Calcula el volumen exacto del sólido (en términos de $\\sqrt{3}$).",
        "placeholder": "Ej: 2*sqrt(3)",
        "answer": "2*sqrt(3)",
        "alternatives": [
          "2*sqrt(3)",
          "sqrt(12)"
        ],
        "hints": [
          "En cada abscisa $x \\in [0, 4]$, la longitud del lado del triángulo equilátero es $s(x) = \\sqrt{x}$.",
          "El área de un triángulo equilátero de lado $s$ es $A_{\\triangle} = \\dfrac{\\sqrt{3}}{4}s^2$, luego $A(x) = \\dfrac{\\sqrt{3}}{4}x$.",
          "Integra el área transversal: $V = \\int_{0}^{4} A(x)\\,dx = \\dfrac{\\sqrt{3}}{4}\\int_{0}^{4} x\\,dx$."
        ],
        "hintsByMethod": {
          "secciones-transversales": [
            "Determina la longitud de la base del triángulo en $x$: $s(x) = \\sqrt{x} - 0 = \\sqrt{x}$.",
            "Sustituye en $A(x) = \\frac{\\sqrt{3}}{4}[s(x)]^2 = \\frac{\\sqrt{3}}{4}x$.",
            "Integra en $[0, 4]$: $V = \\frac{\\sqrt{3}}{4}\\left[\\frac{x^2}{2}\\right]_{0}^{4} = \\frac{\\sqrt{3}}{4}\\cdot 8 = 2\\sqrt{3}$."
          ],
          "metodo-discos": [
            "Aunque no es un sólido de revolución (no hay factor $\\pi$), el principio de rebanadas $V = \\int_a^b A(x)\\,dx$ es idéntico al de discos reemplazando $\\pi r^2$ por $\\frac{\\sqrt{3}}{4}s^2$.",
            "Aquí $s(x) = \\sqrt{x} \\implies s(x)^2 = x$.",
            "Integrando $\\frac{\\sqrt{3}}{4}x$ de $0$ a $4$ resulta $2\\sqrt{3}$."
          ]
        },
        "solutionSteps": [
          "Para cada $x \\in [0, 4]$, el segmento perpendicular al eje $X$ contenido en la base tiene longitud $s(x) = \\sqrt{x}$.",
          "El área de la sección transversal triangular equilátera de lado $s(x)$ es $A(x) = \\dfrac{\\sqrt{3}}{4}[s(x)]^2 = \\dfrac{\\sqrt{3}}{4}(\\sqrt{x})^2 = \\dfrac{\\sqrt{3}}{4}x$.",
          "Integramos $A(x)$ en $[0, 4]$: $V = \\int_{0}^{4} \\dfrac{\\sqrt{3}}{4}x\\,dx = \\dfrac{\\sqrt{3}}{4}\\left[\\dfrac{x^2}{2}\\right]_{0}^{4} = \\dfrac{\\sqrt{3}}{4}(8 - 0) = 2\\sqrt{3}$. $\\therefore V = 2\\sqrt{3}$. $\\blacksquare$"
        ],
        "whyCorrect": "Cada rebanada equilátera tiene área $A(x) = \\frac{\\sqrt{3}}{4}x$, cuya integral en $[0, 4]$ vale $\\frac{\\sqrt{3}}{4}\\cdot 8 = 2\\sqrt{3}$.",
        "reviewTip": "Recuerda que en volúmenes por secciones transversales poligonales NO aparece $\\pi$: solo integras el área geométrica $A(x)$ de cada rebanada."
      }
    ],
    "quiz": [
      {
        "methodId": "metodo-arandelas",
        "question": "Al girar la región entre $y = f(x)$ (superior) e $y = g(x) \\ge 0$ (inferior) alrededor del eje $X$ en $[a, b]$, ¿cuál es la integral correcta del volumen?",
        "options": [
          "$\\pi \\int_a^b [f(x) - g(x)]^2\\,dx$",
          "$\\pi \\int_a^b \\left([f(x)]^2 - [g(x)]^2\\right)\\,dx$",
          "$2\\pi \\int_a^b [f(x) - g(x)]\\,dx$",
          "$\\int_a^b \\left([f(x)]^2 - [g(x)]^2\\right)\\,dx$"
        ],
        "correctIndex": 1,
        "explanation": "El área de cada arandela es $\\pi R^2 - \\pi r^2 = \\pi([f(x)]^2 - [g(x)]^2)$."
      },
      {
        "methodId": "cascarones-cilindricos",
        "question": "¿Cuál integral calcula por cascarones cilíndricos el volumen al girar $y = f(x) \\ge 0$ en $[a, b]$ ($a \\ge 0$) alrededor del eje $Y$?",
        "options": [
          "$\\pi \\int_a^b [f(x)]^2\\,dx$",
          "$2\\pi \\int_a^b x\\,f(x)\\,dx$",
          "$2\\pi \\int_a^b [f(x)]^2\\,dx$",
          "$\\pi \\int_a^b x\\,f(x)\\,dx$"
        ],
        "correctIndex": 1,
        "explanation": "Cada cascarón vertical a distancia $x$ del eje $Y$ tiene circunferencia $2\\pi x$, altura $f(x)$ y espesor $dx$."
      },
      {
        "methodId": "metodo-arandelas",
        "question": "Si giramos la región bajo $y = x^2$ en $[0, 1]$ (con $0 \\le y \\le x^2$) alrededor de la recta horizontal $y = 2$, ¿cuál es el radio exterior $R(x)$ de cada arandela?",
        "options": [
          "$R(x) = x^2$",
          "$R(x) = 2 - x^2$",
          "$R(x) = 2$",
          "$R(x) = 2 + x^2$"
        ],
        "correctIndex": 2,
        "explanation": "La frontera más lejana a la recta $y = 2$ es el eje $X$ ($y = 0$), a distancia constante $R(x) = 2 - 0 = 2$; el borde más cercano es $y = x^2$, con $r(x) = 2 - x^2$."
      },
      {
        "methodId": "secciones-transversales",
        "question": "Si las secciones transversales perpendiculares al eje $X$ tienen base $s(x)$ y forma de triángulo equilátero, ¿qué expresión representa su área $A(x)$?",
        "options": [
          "$\\frac{1}{2}[s(x)]^2$",
          "$\\frac{\\sqrt{3}}{4}[s(x)]^2$",
          "$\\frac{\\pi}{8}[s(x)]^2$",
          "$[s(x)]^2$"
        ],
        "correctIndex": 1,
        "explanation": "Un triángulo equilátero de lado $s$ tiene altura $\\frac{\\sqrt{3}}{2}s$, luego su área es $\\frac{1}{2}s\\left(\\frac{\\sqrt{3}}{2}s\\right) = \\frac{\\sqrt{3}}{4}s^2$."
      },
      {
        "methodId": "teorema-pappus",
        "question": "Usando el Teorema de Pappus, ¿cuál es el volumen del toro generado al girar un disco de radio $r = 1$ cuyo centro está a distancia $R = 4$ del eje de rotación?",
        "options": [
          "$4\\pi^2$",
          "$8\\pi^2$",
          "$16\\pi^2$",
          "$8\\pi$"
        ],
        "correctIndex": 1,
        "explanation": "El disco tiene área $A = \\pi(1^2) = \\pi$ y su centroide recorre $2\\pi(4) = 8\\pi$, por lo que $V = (8\\pi)(\\pi) = 8\\pi^2$."
      }
    ]
  });
})(window.MatInteractiva);
