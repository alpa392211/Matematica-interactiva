/* ==========================================================================
   MATETIC - Tema Autónomo: Cálculo diferencial e integral — Cálculo Multivariable: Funciones z = f(x,y), Superficies Cuádricas, Derivadas Parciales y Gradiente
   Archivo: js/data/topics/calc-4.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('calculo', {
    "id": "calc-4",
    "title": "Cálculo Multivariable: Funciones z = f(x,y), Superficies Cuádricas, Derivadas Parciales y Gradiente",
    "summary": "Dominio y curvas de nivel de funciones de dos variables, superficies cuádricas, derivadas parciales, regla de la cadena, gradiente, derivada direccional y plano tangente.",
    "graphPreset": "x^2 + 1",
    "interactiveGraph": {
      "mode": "derivatives",
      "title": "Trazas Verticales y Derivada Parcial en una Superficie z = f(x, y)",
      "description": "Al fijar $y = y_0$ en una superficie $z = f(x, y)$, se obtiene una curva traza en 2D cuya pendiente en $x_0$ es exactamente la derivada parcial $\\frac{\\partial f}{\\partial x}(x_0, y_0)$.",
      "fnExpr": "x^2 + 1",
      "initialX0": 1.5,
      "presets": [
        {
          "label": "Traza de paraboloide $z = x^2 + 1$ ($y_0 = 1$)",
          "expr": "x^2 + 1",
          "x0": 1.5
        },
        {
          "label": "Traza de silla $z = x^2 - 1$ ($y_0 = 1$)",
          "expr": "x^2 - 1",
          "x0": 1
        },
        {
          "label": "Curva de nivel circular $y = \\sqrt{9 - x^2}$",
          "expr": "sqrt(9 - x^2)",
          "x0": 1.5
        }
      ]
    },
    "theory": {
      "intro": [
        "En fenómenos reales casi ninguna magnitud depende de una sola variable: la temperatura en una habitación depende de $(x, y, z)$, la presión de un gas depende del volumen y la temperatura $P(V, T)$, y la altura de un terreno depende de su latitud y longitud $z = f(x, y)$.",
        "El **Cálculo Multivariable** extiende el concepto de función, derivada y recta tangente al espacio tridimensional $\\mathbb{R}^3$. En lugar de una sola pendiente, una superficie tiene infinitas pendientes según la dirección en que camines, todas gobernadas por el **vector gradiente** $\\nabla f(x, y)$."
      ],
      "prerequisites": [
        "Derivación de funciones de una variable (potencias, exponenciales, logaritmos, trigonométricas y regla de la cadena).",
        "Cónicas en el plano (circunferencia, elipse, parábola e hipérbola) para reconocer trazas y curvas de nivel.",
        "Operaciones básicas con vectores en el plano $\\mathbb{R}^2$ (norma y producto punto)."
      ],
      "detailedExplanation": [
        "**1. Funciones de dos variables, dominio y curvas de nivel:** Una función $f: D \\subseteq \\mathbb{R}^2 \\to \\mathbb{R}$ asigna a cada par ordenado $(x, y) \\in D$ un único número real $z = f(x, y)$. Su gráfica es una **superficie** en $\\mathbb{R}^3$. Para visualizarla en el plano, se proyectan sus **curvas de nivel** $f(x, y) = c$ (como las curvas de altura en un mapa topográfico) y sus **trazas**, que resultan de cortar la superficie con planos paralelos a los ejes coordenados ($x = k$, $y = k$ o $z = k$).",
        "**2. Superficies cuádricas:** Son las análogas en $\\mathbb{R}^3$ de las secciones cónicas y obedecen ecuaciones de segundo grado en $x, y, z$. Entre las fundamentales destacan el **elipsoide** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$, el **paraboloide elíptico** $z=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$, el **paraboloide hiperbólico** (silla de montar) $z=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}$, el **cono elíptico** $z^2=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$ y los **hiperboloides** de una y dos hojas.",
        "**3. Derivadas parciales y derivadas de orden superior:** La **derivada parcial respecto a $x$**, denotada $f_x(x, y)$ o $\\frac{\\partial f}{\\partial x}$, se calcula derivando $f$ respecto a $x$ mientras se mantiene $y$ **constante**. De forma análoga se define $f_y(x, y) = \\frac{\\partial f}{\\partial y}$ manteniendo $x$ fija. Al derivar una segunda vez surgen cuatro derivadas parciales de segundo orden: $f_{xx}, f_{yy}, f_{xy}$ y $f_{yx}$.",
        "**4. Gradiente, derivada direccional y plano tangente:** El **vector gradiente** $\\nabla f(x, y) = \\langle f_x, f_y \\rangle$ apunta siempre hacia la dirección de **máximo crecimiento** de $f$ y es perpendicular a las curvas de nivel. La tasa de cambio en la dirección de un vector **unitario** $\\mathbf{u} = \\langle u_1, u_2 \\rangle$ es la **derivada direccional** $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$. Cuando $f$ es diferenciable en $(x_0, y_0)$, la superficie se aproxima localmente por su **plano tangente** $z = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$."
      ],
      "simpleIntro": "Una función $z = f(x, y)$ se imagina como un paisaje montañoso donde $(x, y)$ son tu posición en el mapa y $z$ es la altura. Las derivadas parciales miden qué tan empinado está el terreno si caminas solo al Este o solo al Norte, y el gradiente es una brújula que siempre apunta cuesta arriba por el camino más empinado.",
      "simplePrereqs": "Si ya sabes derivar una función normal $f(x)$, identificar elipses o parábolas y multiplicar vectores por producto punto, tienes todo listo para saltar a dos variables.",
      "detailedSimple": [
        "Las curvas de nivel son exactamente como las líneas de un mapa de montañas: cada línea une todos los puntos que están a la misma altura $z = c$.",
        "Las superficies cuádricas son figuras 3D clásicas (como un balón, una antena parabólica o una silla de montar) que reconoces al cortarlas con planos horizontales y verticales.",
        "Para sacar una derivada parcial solo finges que la otra letra es un número fijo (como un $5$) y derivas normalmente la variable que te piden.",
        "El gradiente junta las dos derivadas parciales en una flecha $\\langle f_x, f_y \\rangle$: su dirección te dice hacia dónde sube más rápido la montaña y el plano tangente es la \"tabla plana\" que mejor se apoya sobre la superficie en ese punto."
      ],
      "concepts": [
        {
          "title": "1. Curvas de Nivel y Trazas",
          "body": "La curva de nivel $c$ es el conjunto $\\{(x, y) \\in D : f(x, y) = c\\}$. Donde las curvas de nivel se agrupan muy juntas para incrementos iguales de $c$, la superficie tiene mayor pendiente.",
          "simple": "Piensa en un mapa topográfico: si las líneas de altura están muy pegadas, el terreno es un precipicio; si están muy separadas, el terreno es casi plano."
        },
        {
          "title": "2. Derivadas Parciales $f_x$ y $f_y$",
          "body": "$$f_x(x, y) = \\lim_{h \\to 0} \\frac{f(x + h, y) - f(x, y)}{h}, \\qquad f_y(x, y) = \\lim_{h \\to 0} \\frac{f(x, y + h) - f(x, y)}{h}$$ Geométricamente son las pendientes de las curvas traza obtenidas al cortar la superficie con los planos $y = y_0$ y $x = x_0$.",
          "simple": "Para $f_x$ congelas la $y$ y derivas la $x$; para $f_y$ congelas la $x$ y derivas la $y$."
        },
        {
          "title": "3. Vector Gradiente $\\nabla f$",
          "body": "$$\\nabla f(x, y) = \\left\\langle \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y} \\right\\rangle = f_x\\,\\mathbf{i} + f_y\\,\\mathbf{j}$$ Indica la dirección de máximo aumento de $f$, con razón máxima igual a $\\|\\nabla f\\|$, y es ortogonal a la curva de nivel que pasa por $(x, y)$.",
          "simple": "El gradiente es una flecha en el suelo que apunta hacia la subida más empinada y cuyo largo te dice qué tan fuerte es esa subida."
        },
        {
          "title": "4. Diferencial Total y Linealización",
          "body": "El incremento real $\\Delta z = f(x_0 + \\Delta x, y_0 + \\Delta y) - f(x_0, y_0)$ se aproxima mediante la **diferencial total** $$dz = f_x(x_0, y_0)\\,dx + f_y(x_0, y_0)\\,dy$$ base para propagación de errores en física e ingeniería.",
          "simple": "Si mueves un poquito $x$ y un poquito $y$, el cambio total de altura $dz$ es aproximadamente la suma del cambio debido a $x$ más el cambio debido a $y$."
        }
      ],
      "formulas": [
        {
          "label": "Derivada Direccional con Vector Unitario",
          "expr": "D_{\\mathbf{u}} f(x, y) = \\nabla f(x, y) \\cdot \\mathbf{u} = f_x(x, y)\\,u_1 + f_y(x, y)\\,u_2, \\quad \\|\\mathbf{u}\\| = 1",
          "note": "Si te dan un vector dirección v no unitario, divide primero por su norma: u = v / ||v||.",
          "simple": "Multiplica el gradiente por el vector dirección (ya ajustado a longitud 1) usando producto punto."
        },
        {
          "label": "Regla de la Cadena Multivariable",
          "expr": "\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt}",
          "note": "Se suma una rama por cada variable intermedia que dependa del parámetro t.",
          "simple": "Para ver cómo cambia $w$ con el tiempo $t$, sumas el efecto que viaja por la rama de $x$ más el efecto que viaja por la rama de $y$."
        },
        {
          "label": "Ecuación del Plano Tangente y Linealización",
          "expr": "z = L(x, y) = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)",
          "note": "Válido siempre que f sea diferenciable en (x₀, y₀), por ejemplo si f_x y f_y son continuas allí.",
          "simple": "Es la versión 3D de la recta tangente: altura inicial más pendiente en $x$ por avance en $x$, más pendiente en $y$ por avance en $y$."
        },
        {
          "label": "Derivación Implícita con Parciales",
          "expr": "F(x, y) = 0 \\implies \\frac{dy}{dx} = -\\frac{F_x(x, y)}{F_y(x, y)}, \\qquad F_y \\neq 0",
          "note": "Ahorra despejar y al derivar curvas implícitas; análogamente para F(x,y,z)=0: ∂z/∂x = -F_x/F_z.",
          "simple": "Pasas todo a un lado igualado a cero, divides la parcial respecto a $x$ entre la parcial respecto a $y$, y le cambias el signo."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de Simetría",
          "title": "Teorema de Clairaut (Igualdad de Derivadas Parciales Mixtas)",
          "hypothesis": "Sea $f(x, y)$ definida en un disco abierto $D$ que contiene al punto $(a, b)$. Si las derivadas parciales mixtas $f_{xy}$ y $f_{yx}$ existen y son continuas en $D$.",
          "statement": "Entonces el orden de derivación no altera el resultado en $(a, b)$: $$f_{xy}(a, b) = f_{yx}(a, b)$$",
          "proofSteps": [
            "Considera el incremento doble $\\Delta(h, k) = f(a+h, b+k) - f(a+h, b) - f(a, b+k) + f(a, b)$ para $h, k \\neq 0$ suficientemente pequeños.",
            "Define $g(x) = f(x, b+k) - f(x, b)$, de modo que $\\Delta(h, k) = g(a+h) - g(a)$. Por el Teorema del Valor Medio en $x$, existe $c_1$ entre $a$ y $a+h$ tal que $\\Delta(h, k) = h\\,[f_x(c_1, b+k) - f_x(c_1, b)]$.",
            "Aplicando de nuevo el Teorema del Valor Medio en $y$ a $f_x(c_1, y)$, existe $d_1$ entre $b$ y $b+k$ tal que $\\frac{\\Delta(h, k)}{hk} = f_{xy}(c_1, d_1)$.",
            "Repitiendo el razonamiento agrupando primero en $y$ se obtiene $\\frac{\\Delta(h, k)}{hk} = f_{yx}(c_2, d_2)$. Al tomar $(h, k) \\to (0, 0)$ y usar la continuidad de $f_{xy}$ y $f_{yx}$, resulta $f_{xy}(a, b) = f_{yx}(a, b)$. $\\blacksquare$"
          ],
          "simple": "Para casi todas las funciones suaves que verás, derivar primero respecto a $x$ y luego respecto a $y$ da exactamente lo mismo que hacerlo al revés. ¡Es un gran truco para comprobar que derivaste bien!"
        },
        {
          "badge": "Teorema Geométrico",
          "title": "Propiedad de Máximo Ascenso y Ortogonalidad del Gradiente",
          "hypothesis": "Sea $f(x, y)$ diferenciable en $(x_0, y_0)$ con $\\nabla f(x_0, y_0) \\neq \\mathbf{0}$, y sea $\\mathbf{u}$ cualquier vector unitario ($\\|\\mathbf{u}\\| = 1$).",
          "statement": "La derivada direccional satisface $-\\|\\nabla f\\| \\le D_{\\mathbf{u}} f(x_0, y_0) \\le \\|\\nabla f\\|$. El valor máximo $\\|\\nabla f(x_0, y_0)\\|$ se alcanza únicamente cuando $\\mathbf{u} = \\frac{\\nabla f(x_0, y_0)}{\\|\\nabla f(x_0, y_0)\\|}$, y $D_{\\mathbf{u}} f = 0$ a lo largo de la curva de nivel.",
          "proofSteps": [
            "Por diferenciabilidad de $f$ y la regla de la cadena aplicada a $g(t) = f(x_0 + t u_1, y_0 + t u_2)$, se tiene $D_{\\mathbf{u}} f(x_0, y_0) = g'(0) = \\nabla f(x_0, y_0) \\cdot \\mathbf{u}$.",
            "Usando la identidad geométrica del producto punto con $\\|\\mathbf{u}\\| = 1$: $D_{\\mathbf{u}} f(x_0, y_0) = \\|\\nabla f(x_0, y_0)\\|\\,\\|\\mathbf{u}\\|\\cos\\theta = \\|\\nabla f(x_0, y_0)\\|\\cos\\theta$, donde $\\theta$ es el ángulo entre $\\nabla f$ y $\\mathbf{u}$.",
            "Como $-1 \\le \\cos\\theta \\le 1$, el máximo $+\\|\\nabla f\\|$ ocurre cuando $\\theta = 0$ (misma dirección que $\\nabla f$), el mínimo $-\\|\\nabla f\\|$ cuando $\\theta = \\pi$ (dirección opuesta $-\\nabla f$), y $0$ cuando $\\theta = \\pi/2$ (tangente a la curva de nivel). $\\blacksquare$"
          ],
          "simple": "Como la derivada direccional es $\\|\\nabla f\\|\\cos\\theta$, la subida es máxima cuando $\\cos\\theta = 1$ (sigues exactamente la flecha del gradiente) y nula cuando caminas a $90^\\circ$ del gradiente (sobre una curva de nivel)."
        }
      ]
    },
    "methods": [
      {
        "id": "dominio-curvas-nivel",
        "badge": "Forma 1 · Dominio y Curvas de Nivel",
        "title": "Determinar el dominio $D \\subseteq \\mathbb{R}^2$ y bosquejar las curvas $f(x, y) = c$",
        "when": "Cuando necesitas conocer dónde está bien definida $f(x, y)$ o visualizar su relieve en el plano $xy$.",
        "idea": "Impón las restricciones algebraicas (denominadores $\\neq 0$, radicandos pares $\\ge 0$, argumentos de $\\ln$ mayores que $0$) y despeja $f(x, y) = c$ para varios valores de $c$.",
        "simple": "Primero buscas qué regiones del plano están prohibidas (raíces negativas, divisiones por cero, logaritmos $\\le 0$) y luego fijas $z = c$ para dibujar los contornos de altura.",
        "steps": [
          "Identifica todas las restricciones de dominio (raíces pares, logaritmos, fracciones) y exprésalas como desigualdades en $x$ e $y$.",
          "Describe geométricamente la región $D$ (por ejemplo, interior de un círculo o semiplano) indicando si incluye o no la frontera.",
          "Iguala $f(x, y) = c$ para constantes representativas $c$ y clasifica la familia de curvas obtenidas (rectas, circunferencias, parábolas, hipérbolas)."
        ],
        "miniExample": "Para $f(x,y) = \\sqrt{9 - x^2 - y^2}$: dominio $x^2 + y^2 \\le 9$ (disco cerrado de radio $3$); curvas de nivel $x^2 + y^2 = 9 - c^2$ son circunferencias concéntricas.",
        "moreExamples": [
          {
            "title": "Dominio con logaritmo natural en $\\mathbb{R}^2$",
            "problem": "Halla el dominio y las curvas de nivel de $f(x, y) = \\ln(y - x^2)$.",
            "steps": [
              "Exigimos argumento estrictamente positivo: $y - x^2 > 0 \\implies y > x^2$.",
              "El dominio es la región abierta estrictamente arriba de la parábola $y = x^2$ (sin incluir la frontera).",
              "Para las curvas de nivel fijamos $\\ln(y - x^2) = c \\implies y - x^2 = e^c \\implies y = x^2 + e^c$, familia de parábolas desplazadas hacia arriba."
            ],
            "result": "Dominio $D = \\{(x,y) : y > x^2\\}$; curvas de nivel $y = x^2 + e^c$"
          },
          {
            "title": "Curvas de nivel hiperbólicas",
            "problem": "Describe las curvas de nivel de $f(x, y) = x^2 - y^2$ para $c = -1, 0, 1$.",
            "steps": [
              "Para $c = 0$: $x^2 - y^2 = 0 \\implies y = \\pm x$ (dos rectas que se cruzan en el origen).",
              "Para $c = 1$: $x^2 - y^2 = 1$ (hipérbola que abre sobre el eje $x$).",
              "Para $c = -1$: $y^2 - x^2 = 1$ (hipérbola que abre sobre el eje $y$), revelando una silla de montar."
            ],
            "result": "Rectas $y = \\pm x$ en $c = 0$ e hipérbolas conjugadas para $c \\neq 0$"
          }
        ],
        "tags": ["calculo", "multivariable", "dominio", "curvas-nivel"]
      },
      {
        "id": "superficies-cuadricas",
        "badge": "Forma 2 · Superficies Cuádricas por Trazas",
        "title": "Clasificar superficies cuádricas mediante sus trazas en $xy$, $xz$ e $yz$",
        "when": "Cuando tienes una ecuación cuadrática en $x, y, z$ y debes identificar la superficie 3D y su eje de simetría.",
        "idea": "Reescribe la ecuación en forma estándar (completando cuadrados si es necesario) y analiza los cortes con $z = k$, $y = k$ y $x = k$.",
        "simple": "Corta la figura con planos horizontales y verticales: si ves elipses y parábolas es un paraboloide; si ves hipérbolas y parábolas es una silla; si todas las trazas son elipses es un elipsoide.",
        "steps": [
          "Agrupa las variables cuadráticas y lineales; completa cuadrados si aparecen términos lineales desplazados.",
          "Calcula las trazas horizontales fijando $z = k$ (identifica si son elipses, hipérbolas o vacías para ciertos $k$).",
          "Calcula las trazas verticales fijando $x = 0$ y $y = 0$, y contrasta con la tabla canónica de cuádricas."
        ],
        "miniExample": "En $z = \\frac{x^2}{4} + \\frac{y^2}{9}$: para $z = k > 0$ son elipses; para $x = 0$ y $y = 0$ son parábolas que abren hacia $+z$ $\\implies$ paraboloide elíptico.",
        "moreExamples": [
          {
            "title": "Identificación de hiperboloide de una hoja",
            "problem": "Clasifica la superficie $x^2 + y^2 - z^2 = 1$.",
            "steps": [
              "Trazas horizontales ($z = k$): $x^2 + y^2 = 1 + k^2$, circunferencias de radio $\\sqrt{1+k^2} \\ge 1$ para todo $k \\in \\mathbb{R}$.",
              "Traza en $y = 0$: $x^2 - z^2 = 1$ (hipérbola); traza en $x = 0$: $y^2 - z^2 = 1$ (hipérbola).",
              "Al tener un solo signo negativo en las tres variables cuadráticas igualadas a $+1$, es un hiperboloide de una hoja con eje en $z$."
            ],
            "result": "Hiperboloide de una hoja alrededor del eje $z$"
          },
          {
            "title": "Cono elíptico vs paraboloide",
            "problem": "Diferencia $z^2 = x^2 + 4y^2$ de $z = x^2 + 4y^2$.",
            "steps": [
              "En $z^2 = x^2 + 4y^2$, las trazas en $x = 0$ son $z = \\pm 2y$ (dos rectas) y en $y = 0$ son $z = \\pm x$ (dos rectas): es un cono elíptico doble.",
              "En $z = x^2 + 4y^2$, $z$ es lineal y nunca negativo; las trazas verticales son parábolas $z = 4y^2$ y $z = x^2$.",
              "Por lo tanto $z^2 = x^2 + 4y^2$ es cono elíptico y $z = x^2 + 4y^2$ es paraboloide elíptico."
            ],
            "result": "Cono elíptico ($z^2$) vs paraboloide elíptico ($z$ lineal)"
          }
        ],
        "tags": ["calculo", "multivariable", "cuadricas", "trazas"]
      },
      {
        "id": "derivadas-parciales",
        "badge": "Forma 3 · Derivadas Parciales y Clairaut",
        "title": "Calcular derivadas parciales de 1.º y 2.º orden congelando variables",
        "when": "Siempre que necesites $f_x, f_y, f_{xx}, f_{yy}$ o las mixtas $f_{xy}, f_{yx}$ en análisis o ecuaciones en derivadas parciales.",
        "idea": "Al derivar respecto a $x$, trata toda expresión que solo contenga $y$ como una constante multiplicativa o aditiva; luego aplica las reglas usuales de una variable.",
        "simple": "Pinta mentalmente de gris la variable que NO estás derivando y trátala igual que si fuera un número $5$.",
        "steps": [
          "Identifica la variable de derivación y marca las demás como constantes.",
          "Aplica reglas de potencia, producto, cociente o cadena únicamente sobre la variable activa.",
          "Para derivadas de segundo orden, repite el proceso sobre $f_x$ o $f_y$, y verifica $f_{xy} = f_{yx}$ usando el Teorema de Clairaut."
        ],
        "miniExample": "Para $f(x, y) = x^2 y^3 + \\sin(xy)$: $f_x = 2xy^3 + y\\cos(xy)$ y $f_y = 3x^2 y^2 + x\\cos(xy)$.",
        "moreExamples": [
          {
            "title": "Parciales de un cociente con exponencial",
            "problem": "Calcula $f_x$ y $f_y$ para $f(x, y) = x^2 e^{3y} + \\frac{y}{x}$.",
            "steps": [
              "Reescribe $f(x, y) = x^2 e^{3y} + y x^{-1}$ para derivar potencias limpiamente.",
              "Con $y$ constante: $f_x = 2x e^{3y} - y x^{-2} = 2x e^{3y} - \\frac{y}{x^2}$.",
              "Con $x$ constante: $f_y = 3x^2 e^{3y} + \\frac{1}{x}$."
            ],
            "result": "$f_x = 2x e^{3y} - \\frac{y}{x^2}$, $f_y = 3x^2 e^{3y} + \\frac{1}{x}$"
          },
          {
            "title": "Verificación de la ecuación de Laplace $u_{xx} + u_{yy} = 0$",
            "problem": "Comprueba que $u(x, y) = x^3 - 3xy^2$ es armónica ($u_{xx} + u_{yy} = 0$).",
            "steps": [
              "Deriva respecto a $x$: $u_x = 3x^2 - 3y^2 \\implies u_{xx} = 6x$.",
              "Deriva respecto a $y$: $u_y = -6xy \\implies u_{yy} = -6x$.",
              "Suma ambas segundas derivadas: $u_{xx} + u_{yy} = 6x + (-6x) = 0$."
            ],
            "result": "$u_{xx} + u_{yy} = 0$ (función armónica verificada)"
          }
        ],
        "tags": ["calculo", "multivariable", "derivadas-parciales", "clairaut"]
      },
      {
        "id": "regla-cadena-implicita",
        "badge": "Forma 4 · Regla de la Cadena e Implícita",
        "title": "Derivar funciones compuestas $w(x(t), y(t))$ y relaciones implícitas $F(x, y) = 0$",
        "when": "Cuando las variables $x, y$ dependen a su vez de $t$ (o de $(s, t)$), o cuando $y$ o $z$ está definida implícitamente.",
        "idea": "Dibuja un diagrama de árbol de dependencias: multiplica a lo largo de cada rama desde $w$ hasta la variable final y suma todas las ramas.",
        "simple": "Cada camino desde la variable de arriba hasta la letra que derivas aporta un producto de derivadas; sumas todos los caminos.",
        "steps": [
          "Construye el árbol de dependencias ($w \\to x, y \\to t$) para no omitir ninguna rama.",
          "Calcula las parciales externas ($w_x, w_y$) y las derivadas internas ($x'(t), y'(t)$).",
          "Suma los productos $\\frac{dw}{dt} = w_x x'(t) + w_y y'(t)$ y evalúa en el punto o parámetro solicitado."
        ],
        "miniExample": "Si $w = xy$ con $x = t^2, y = e^t$: $\\frac{dw}{dt} = y(2t) + x(e^t) = 2t e^t + t^2 e^t$.",
        "moreExamples": [
          {
            "title": "Tasa de cambio a lo largo de una trayectoria circular",
            "problem": "Sea $T(x, y) = x^2 + 3y$ y una partícula sigue $x = \\cos t$, $y = \\sin t$. Halla $\\frac{dT}{dt}$ en $t = \\frac{\\pi}{2}$.",
            "steps": [
              "Parciales: $T_x = 2x$ y $T_y = 3$; derivadas del camino: $x'(t) = -\\sin t$, $y'(t) = \\cos t$.",
              "Aplica la cadena: $\\frac{dT}{dt} = 2x(-\\sin t) + 3(\\cos t)$.",
              "En $t = \\frac{\\pi}{2}$: $x = 0$, $\\sin(\\pi/2) = 1$, $\\cos(\\pi/2) = 0 \\implies \\frac{dT}{dt} = 0 + 0 = 0$."
            ],
            "result": "$\\left.\\frac{dT}{dt}\\right|_{t=\\pi/2} = 0$"
          },
          {
            "title": "Derivación implícita rápida con $-F_x / F_y$",
            "problem": "Halla $\\frac{dy}{dx}$ para la curva $x^3 + y^3 - 6xy = 0$.",
            "steps": [
              "Define $F(x, y) = x^3 + y^3 - 6xy = 0$.",
              "Calcula $F_x = 3x^2 - 6y$ y $F_y = 3y^2 - 6x$.",
              "Aplica la fórmula: $\\frac{dy}{dx} = -\\frac{3x^2 - 6y}{3y^2 - 6x} = \\frac{2y - x^2}{y^2 - 2x}$."
            ],
            "result": "$\\frac{dy}{dx} = \\frac{2y - x^2}{y^2 - 2x}$"
          }
        ],
        "tags": ["calculo", "multivariable", "cadena", "implicita"]
      },
      {
        "id": "gradiente-derivada-direccional",
        "badge": "Forma 5 · Gradiente y Derivada Direccional",
        "title": "Evaluar $\\nabla f(P)$, normalizar $\\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$ y calcular $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$",
        "when": "Para hallar la pendiente en una dirección arbitraria, la dirección de máximo ascenso/descenso o la normal a una curva de nivel.",
        "idea": "El vector gradiente $\\nabla f(P)$ condensa toda la información direccional de primer orden: su proyección sobre cualquier vector unitario $\\mathbf{u}$ da la derivada direccional.",
        "simple": "Sacas el vector gradiente en el punto, reduces el vector dirección a longitud 1 dividiendo por su magnitud, y haces el producto punto entre ambos.",
        "steps": [
          "Calcula $\\nabla f(x, y) = \\langle f_x, f_y \\rangle$ y evalúalo en el punto $P(x_0, y_0)$.",
          "Comprueba si el vector dirección $\\mathbf{v}$ es unitario; si $\\|\\mathbf{v}\\| \\neq 1$, normalízalo: $\\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$.",
          "Calcula $D_{\\mathbf{u}} f(P) = \\nabla f(P) \\cdot \\mathbf{u}$. Recuerda que el ascenso máximo vale $\\|\\nabla f(P)\\|$."
        ],
        "miniExample": "Si $\\nabla f(P) = \\langle 6, 8 \\rangle$ y $\\mathbf{v} = \\langle 1, 0 \\rangle$: $D_{\\mathbf{u}} f(P) = 6$, y el crecimiento máximo es $\\|\\nabla f(P)\\| = \\sqrt{36+64} = 10$.",
        "moreExamples": [
          {
            "title": "Derivada direccional con ángulo $\\theta$",
            "problem": "Calcula $D_{\\mathbf{u}} f(1, 0)$ para $f(x, y) = e^{xy} + x^2$ en la dirección que forma $\\theta = \\frac{\\pi}{3}$ con el eje $x$.",
            "steps": [
              "Calcula el gradiente: $f_x = y e^{xy} + 2x$ y $f_y = x e^{xy}$. En $(1, 0)$: $\\nabla f(1, 0) = \\langle 2, 1 \\rangle$.",
              "Vector unitario por ángulo: $\\mathbf{u} = \\langle \\cos(\\pi/3), \\sin(\\pi/3) \\rangle = \\left\\langle \\frac{1}{2}, \\frac{\\sqrt{3}}{2} \\right\\rangle$.",
              "Producto punto: $D_{\\mathbf{u}} f(1, 0) = 2\\left(\\frac{1}{2}\\right) + 1\\left(\\frac{\\sqrt{3}}{2}\\right) = 1 + \\frac{\\sqrt{3}}{2}$."
            ],
            "result": "$1 + \\frac{\\sqrt{3}}{2}$"
          },
          {
            "title": "Dirección de máximo descenso térmico",
            "problem": "La temperatura en una placa es $T(x, y) = 50 - x^2 - 2y^2$. Desde $(2, 1)$, ¿en qué dirección unitaria desciende más rápido?",
            "steps": [
              "Calcula el gradiente: $\\nabla T = \\langle -2x, -4y \\rangle \\implies \\nabla T(2, 1) = \\langle -4, -4 \\rangle$.",
              "El máximo descenso ocurre en la dirección opuesta: $-\\nabla T(2, 1) = \\langle 4, 4 \\rangle$.",
              "Normaliza dividiendo por $\\|\\langle 4, 4 \\rangle\\| = 4\\sqrt{2}$: $\\mathbf{u} = \\left\\langle \\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}} \\right\\rangle$."
            ],
            "result": "$\\mathbf{u} = \\left\\langle \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2} \\right\\rangle$ (tasa $-4\\sqrt{2}$)"
          }
        ],
        "tags": ["calculo", "multivariable", "gradiente", "derivada-direccional"]
      },
      {
        "id": "plano-tangente-diferencial",
        "badge": "Forma 6 · Plano Tangente y Diferencial Total",
        "title": "Construir el plano tangente $L(x, y)$ y aproximar cambios con $dz$",
        "when": "Para hallar la ecuación del plano tangente a una superficie $z = f(x, y)$ o estimar valores cercanos sin calculadora.",
        "idea": "Sustituye localmente la superficie curva por el plano que comparte su misma altura y sus mismas pendientes parciales en $(x_0, y_0)$.",
        "simple": "Evalúas la altura $z_0$ y las dos pendientes $f_x, f_y$ en el punto conocido, y luego sumas cuánto cambias al moverte $\\Delta x$ y $\\Delta y$.",
        "steps": [
          "Evalúa el punto de apoyo $z_0 = f(x_0, y_0)$.",
          "Calcula y evalúa las pendientes parciales $a = f_x(x_0, y_0)$ y $b = f_y(x_0, y_0)$.",
          "Escribe el plano tangente $z - z_0 = a(x - x_0) + b(y - y_0)$ o la aproximación $f(x_0+\\Delta x, y_0+\\Delta y) \\approx z_0 + a\\,\\Delta x + b\\,\\Delta y$."
        ],
        "miniExample": "Para $z = x^2 + y^2$ en $(1, 2)$: $z_0 = 5$, $f_x = 2$, $f_y = 4 \\implies z = 5 + 2(x - 1) + 4(y - 2) = 2x + 4y - 5$.",
        "moreExamples": [
          {
            "title": "Aproximación de una raíz en dos variables",
            "problem": "Usa la linealización de $f(x, y) = \\sqrt{x^2 + y^2}$ en $(3, 4)$ para estimar $\\sqrt{3.02^2 + 3.97^2}$.",
            "steps": [
              "En $(3, 4)$: $f(3, 4) = \\sqrt{9 + 16} = 5$.",
              "Parciales: $f_x = \\frac{x}{\\sqrt{x^2+y^2}} = \\frac{3}{5} = 0.6$ y $f_y = \\frac{y}{\\sqrt{x^2+y^2}} = \\frac{4}{5} = 0.8$.",
              "Con $\\Delta x = 0.02$ y $\\Delta y = -0.03$: $L(3.02, 3.97) = 5 + 0.6(0.02) + 0.8(-0.03) = 5 + 0.012 - 0.024 = 4.988$."
            ],
            "result": "$\\sqrt{3.02^2 + 3.97^2} \\approx 4.988$"
          },
          {
            "title": "Plano tangente a superficie de nivel $F(x, y, z) = k$",
            "problem": "Halla el plano tangente a la esfera $x^2 + y^2 + z^2 = 14$ en el punto $(1, 2, 3)$.",
            "steps": [
              "Define $F(x, y, z) = x^2 + y^2 + z^2$ y calcula su vector normal $\\nabla F = \\langle 2x, 2y, 2z \\rangle$.",
              "Evalúa en $(1, 2, 3)$: $\\nabla F(1, 2, 3) = \\langle 2, 4, 6 \\rangle$.",
              "Escribe $2(x - 1) + 4(y - 2) + 6(z - 3) = 0$, divide por $2$ y simplifica: $x + 2y + 3z = 14$."
            ],
            "result": "$x + 2y + 3z = 14$"
          }
        ],
        "tags": ["calculo", "multivariable", "plano-tangente", "diferencial"]
      }
    ],
    "examples": [
      {
        "methodId": "superficies-cuadricas",
        "title": "Ejemplo 1: Clasificación de una superficie cuádrica, dominio y curvas de nivel",
        "problem": "Analiza la función $z = f(x, y) = \\frac{x^2}{4} + \\frac{y^2}{9}$. Determina su dominio, su rango, sus trazas principales, sus curvas de nivel e identifica la superficie cuádrica.",
        "steps": [
          {
            "title": "Paso 1: Determinar el dominio y el rango de la función",
            "math": "D = \\mathbb{R}^2, \\qquad \\frac{x^2}{4} \\ge 0 \\text{ y } \\frac{y^2}{9} \\ge 0 \\implies z \\ge 0 \\implies \\text{Rango} = [0, +\\infty)",
            "reason": "No hay divisiones por cero ni raíces de números negativos; la suma de cuadrados siempre es no negativa."
          },
          {
            "title": "Paso 2: Obtener las trazas horizontales (curvas de nivel $z = c$)",
            "math": "\\frac{x^2}{4} + \\frac{y^2}{9} = c \\implies \\frac{x^2}{4c} + \\frac{y^2}{9c} = 1 \\quad (c > 0)",
            "reason": "Para cada altura $c > 0$, la sección horizontal es una elipse centrada en el origen con semiejes $2\\sqrt{c}$ y $3\\sqrt{c}$; para $c = 0$ es solo el origen $(0,0)$."
          },
          {
            "title": "Paso 3: Obtener las trazas verticales en los planos $xz$ ($y = 0$) e $yz$ ($x = 0$)",
            "math": "y = 0 \\implies z = \\frac{x^2}{4} \\quad ; \\qquad x = 0 \\implies z = \\frac{y^2}{9}",
            "reason": "Ambos cortes verticales producen parábolas con vértice en el origen que abren hacia el semieje positivo $+z$."
          },
          {
            "title": "Paso 4: Concluir el tipo de superficie cuádrica",
            "math": "\\text{Trazas horizontales: elipses} \\quad + \\quad \\text{Trazas verticales: parábolas} \\implies \\text{Paraboloide elíptico}",
            "reason": "La ecuación coincide exactamente con la forma estándar del paraboloide elíptico con eje de simetría sobre el eje $z$."
          }
        ],
        "finalAnswer": "Paraboloide elíptico con dominio $\\mathbb{R}^2$, rango $[0, +\\infty)$ y curvas de nivel elípticas $\\frac{x^2}{4c} + \\frac{y^2}{9c} = 1$ ($c > 0$).",
        "simple": "Al cortar la superficie horizontalmente a altura $z = c > 0$ siempre salen elipses que crecen al subir; al cortarla verticalmente salen parábolas mirando hacia arriba. Esa combinación es un tazón ovalado: un paraboloide elíptico.",
        "alternativeMethods": [
          {
            "methodId": "dominio-curvas-nivel",
            "badge": "Método 2 · Mapeo de Contornos en el Plano xy",
            "title": "Analizar el espaciado entre las curvas de nivel para $c = 0, 1, 4, 9$",
            "when": "Útil cuando quieres saber cómo crece la pendiente de la superficie sin dibujar en 3D.",
            "simple": "Al evaluar en alturas $c = 1, 4, 9$, los semiejes crecen como $1, 2, 3$; eso demuestra que la altura crece cuadráticamente (como una parábola).",
            "steps": [
              "Para $c = 1$: $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$ (elipse de semiejes $a = 2, b = 3$).",
              "Para $c = 4$: $\\frac{x^2}{16} + \\frac{y^2}{36} = 1$ (elipse de semiejes $a = 4, b = 6$).",
              "Para $c = 9$: $\\frac{x^2}{36} + \\frac{y^2}{81} = 1$ (elipse de semiejes $a = 6, b = 9$), confirmando el perfil parabólico que se empina hacia afuera."
            ],
            "result": "Elipses concéntricas cuyos semiejes crecen como $\\sqrt{c}$"
          },
          {
            "methodId": "derivadas-parciales",
            "badge": "Método 3 · Verificación mediante Derivadas Parciales",
            "title": "Confirmar vértice y concavidad usando $f_x, f_y, f_{xx}, f_{yy}$",
            "when": "Ideal para verificar analíticamente dónde está el fondo del paraboloide y que abre hacia arriba.",
            "simple": "Si las dos primeras derivadas valen cero en $(0,0)$ y las dos segundas son positivas, la superficie tiene forma de cuenco mirando hacia arriba.",
            "steps": [
              "Calcula $f_x = \\frac{x}{2}$ y $f_y = \\frac{2y}{9}$; ambas se anulan únicamente en el origen $(0, 0)$.",
              "Calcula las segundas derivadas: $f_{xx} = \\frac{1}{2} > 0$ y $f_{yy} = \\frac{2}{9} > 0$.",
              "Como ambas curvaturas son constantes y positivas, la superficie es cóncava hacia arriba en toda dirección con mínimo global en $(0, 0, 0)$."
            ],
            "result": "Vértice mínimo global en $(0, 0, 0)$ y concavidad positiva en ambos ejes"
          }
        ]
      },
      {
        "methodId": "derivadas-parciales",
        "title": "Ejemplo 2: Derivadas parciales de 1.º y 2.º orden y Teorema de Clairaut",
        "problem": "Dada $f(x, y) = x^3 y^2 - 4x e^y + 5y$, calcula $f_x$, $f_y$, $f_{xx}$, $f_{yy}$, $f_{xy}$ y $f_{yx}$, y comprueba el Teorema de Clairaut.",
        "steps": [
          {
            "title": "Paso 1: Calcular la primera derivada parcial respecto a $x$ ($y$ constante)",
            "math": "f_x(x, y) = 3x^2 y^2 - 4e^y",
            "reason": "Derivamos $x^3 \\to 3x^2$ y $-4x \\to -4$ manteniendo $y^2$ y $e^y$ como constantes; la derivada de $5y$ respecto a $x$ es $0$."
          },
          {
            "title": "Paso 2: Calcular la primera derivada parcial respecto a $y$ ($x$ constante)",
            "math": "f_y(x, y) = 2x^3 y - 4x e^y + 5",
            "reason": "Derivamos $y^2 \\to 2y$, $e^y \\to e^y$ y $5y \\to 5$ manteniendo las potencias de $x$ como constantes."
          },
          {
            "title": "Paso 3: Calcular las segundas derivadas puras $f_{xx}$ y $f_{yy}$",
            "math": "f_{xx}(x, y) = \\frac{\\partial}{\\partial x}(3x^2 y^2 - 4e^y) = 6xy^2, \\qquad f_{yy}(x, y) = \\frac{\\partial}{\\partial y}(2x^3 y - 4x e^y + 5) = 2x^3 - 4x e^y",
            "reason": "En $f_{xx}$ el término $-4e^y$ desaparece por depender solo de $y$; en $f_{yy}$ la constante $+5$ desaparece."
          },
          {
            "title": "Paso 4: Calcular las derivadas parciales mixtas $f_{xy}$ y $f_{yx}$",
            "math": "f_{xy} = \\frac{\\partial}{\\partial y}(3x^2 y^2 - 4e^y) = 6x^2 y - 4e^y, \\qquad f_{yx} = \\frac{\\partial}{\\partial x}(2x^3 y - 4x e^y + 5) = 6x^2 y - 4e^y",
            "reason": "Ambas derivadas mixtas coinciden idénticamente en todo $\\mathbb{R}^2$, confirmando el Teorema de Clairaut."
          }
        ],
        "finalAnswer": "$f_x = 3x^2y^2 - 4e^y$, $f_y = 2x^3y - 4xe^y + 5$, $f_{xx} = 6xy^2$, $f_{yy} = 2x^3 - 4xe^y$, y $f_{xy} = f_{yx} = 6x^2y - 4e^y$.",
        "simple": "Congelando una letra a la vez obtienes las parciales. Al cruzar el orden (primero $x$ luego $y$, o primero $y$ luego $x$) sale exactamente $6x^2y - 4e^y$ por ambos caminos.",
        "alternativeMethods": [
          {
            "methodId": "plano-tangente-diferencial",
            "badge": "Método 2 · Diferencial Total Término a Término",
            "title": "Obtener $f_x$ y $f_y$ leyendo directamente los coeficientes de $df$",
            "when": "Excelente en física y termodinámica cuando trabajas con diferenciales de productos.",
            "simple": "Aplicas la regla del producto al diferencial $d(x^3 y^2)$ y luego agrupas todo lo que multiplica a $dx$ y todo lo que multiplica a $dy$.",
            "steps": [
              "Aplica el diferencial total término a término: $df = d(x^3 y^2) - 4\\,d(x e^y) + 5\\,dy$.",
              "Expande con la regla del producto: $df = (3x^2 y^2\\,dx + 2x^3 y\\,dy) - 4(e^y\\,dx + x e^y\\,dy) + 5\\,dy$.",
              "Agrupa $dx$ y $dy$: $df = (3x^2 y^2 - 4e^y)\\,dx + (2x^3 y - 4x e^y + 5)\\,dy$, de donde se leen $f_x$ y $f_y$."
            ],
            "result": "$f_x = 3x^2y^2 - 4e^y$ y $f_y = 2x^3y - 4xe^y + 5$"
          },
          {
            "methodId": "regla-cadena-implicita",
            "badge": "Método 3 · Comprobación por Evaluación en Trayectoria",
            "title": "Verificar $f_x$ y $f_y$ evaluando $\\frac{d}{dt}f(t, 0)$ y $\\frac{d}{dt}f(1, t)$",
            "when": "Sirve para detectar rápidamente errores de signo o coeficientes al derivar.",
            "simple": "Si evalúas en una recta horizontal o vertical, la derivada ordinaria debe coincidir con tu derivada parcial evaluada en esa misma recta.",
            "steps": [
              "Fija $y = 0$: $f(x, 0) = -4x$, cuya derivada ordinaria es $-4$; nuestra $f_x(x, 0) = 0 - 4e^0 = -4$ (coincide).",
              "Fija $x = 1$: $f(1, y) = y^2 - 4e^y + 5$, cuya derivada ordinaria es $2y - 4e^y + 5$.",
              "Evalúa nuestra $f_y(1, y) = 2(1)^3 y - 4(1)e^y + 5 = 2y - 4e^y + 5$ (coincide exactamente)."
            ],
            "result": "Parciales verificadas en cortes coordenados"
          }
        ]
      },
      {
        "methodId": "gradiente-derivada-direccional",
        "title": "Ejemplo 3: Gradiente, derivada direccional y razón máxima de cambio",
        "problem": "Para $f(x, y) = x^2 y + 3y^2$, calcula el gradiente $\\nabla f(2, 1)$, la derivada direccional en $P(2, 1)$ en la dirección de $\\mathbf{v} = \\langle 3, 4 \\rangle$, y la razón máxima de crecimiento en $P$.",
        "steps": [
          {
            "title": "Paso 1: Calcular el vector gradiente $\\nabla f(x, y)$",
            "math": "f_x(x, y) = 2xy, \\qquad f_y(x, y) = x^2 + 6y \\implies \\nabla f(x, y) = \\langle 2xy,\\, x^2 + 6y \\rangle",
            "reason": "El gradiente reúne ambas derivadas parciales de primer orden como componentes de un vector en $\\mathbb{R}^2$."
          },
          {
            "title": "Paso 2: Evaluar el gradiente en el punto $P(2, 1)$",
            "math": "\\nabla f(2, 1) = \\langle 2(2)(1),\\, 2^2 + 6(1) \\rangle = \\langle 4, 10 \\rangle",
            "reason": "Sustituimos $x = 2$ e $y = 1$ en ambas componentes del gradiente."
          },
          {
            "title": "Paso 3: Normalizar el vector dirección $\\mathbf{v} = \\langle 3, 4 \\rangle$",
            "math": "\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5 \\implies \\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} = \\left\\langle \\frac{3}{5}, \\frac{4}{5} \\right\\rangle",
            "reason": "La fórmula $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$ exige obligatoriamente que el vector dirección tenga norma $1$."
          },
          {
            "title": "Paso 4: Calcular la derivada direccional y la tasa máxima de crecimiento",
            "math": "D_{\\mathbf{u}} f(2, 1) = \\langle 4, 10 \\rangle \\cdot \\left\\langle \\frac{3}{5}, \\frac{4}{5} \\right\\rangle = \\frac{12 + 40}{5} = \\frac{52}{5} = 10.4, \\qquad \\|\\nabla f(2, 1)\\| = \\sqrt{4^2 + 10^2} = \\sqrt{116} = 2\\sqrt{29}",
            "reason": "El producto punto da la pendiente en la dirección de $\\mathbf{u}$, mientras que la norma del gradiente es la pendiente máxima posible en $(2, 1)$."
          }
        ],
        "finalAnswer": "$\\nabla f(2,1) = \\langle 4, 10 \\rangle$, $D_{\\mathbf{u}} f(2, 1) = \\frac{52}{5} = 10.4$ y razón máxima $2\\sqrt{29} \\approx 10.77$.",
        "simple": "En $(2,1)$ el gradiente es $\\langle 4, 10 \\rangle$. Como $\\langle 3, 4 \\rangle$ mide $5$, lo dividimos entre $5$ para hacerlo unitario y hacemos el producto punto: $(4\\cdot 3 + 10\\cdot 4)/5 = 52/5 = 10.4$.",
        "alternativeMethods": [
          {
            "methodId": "regla-cadena-implicita",
            "badge": "Método 2 · Definición Paramétrica $g(t) = f(P + t\\mathbf{u})$",
            "title": "Derivar la función de una variable $g(t) = f\\!\\left(2 + \\frac{3}{5}t,\\, 1 + \\frac{4}{5}t\\right)$ en $t = 0$",
            "when": "Conecta la derivada direccional directamente con el cálculo de una variable.",
            "simple": "Caminas en línea recta desde $(2,1)$ a velocidad unitaria $1$ y sacas la derivada normal en $t = 0$.",
            "steps": [
              "Parametriza el rayo con rapidez $1$: $x(t) = 2 + 0.6t$, $y(t) = 1 + 0.8t$.",
              "Sustituye en $f$: $g(t) = (2 + 0.6t)^2(1 + 0.8t) + 3(1 + 0.8t)^2$.",
              "Deriva y evalúa en $t = 0$: $g'(0) = 2(2)(0.6)(1) + 2^2(0.8) + 6(1)(0.8) = 2.4 + 3.2 + 4.8 = 10.4$."
            ],
            "result": "$g'(0) = 10.4 = \\frac{52}{5}$"
          },
          {
            "methodId": "plano-tangente-diferencial",
            "badge": "Método 3 · Pendiente sobre el Plano Tangente",
            "title": "Leer $D_{\\mathbf{u}} f$ como el incremento $dz$ del plano tangente para $(dx, dy) = \\mathbf{u}$",
            "when": "Ayuda a visualizar que la derivada direccional es simplemente la inclinación del plano tangente en esa dirección.",
            "simple": "Si das un paso de tamaño $1$ siguiendo $\\mathbf{u}$ sobre el plano tangente, lo que sube $z$ es exactamente $D_{\\mathbf{u}} f$.",
            "steps": [
              "El diferencial total en $(2,1)$ es $dz = 4\\,dx + 10\\,dy$.",
              "Asigna el desplazamiento unitario $dx = \\frac{3}{5}$, $dy = \\frac{4}{5}$.",
              "Calcula el cambio de altura en el plano tangente: $dz = 4\\left(\\frac{3}{5}\\right) + 10\\left(\\frac{4}{5}\\right) = \\frac{52}{5} = 10.4$."
            ],
            "result": "$dz = \\frac{52}{5} = 10.4$"
          }
        ]
      },
      {
        "methodId": "plano-tangente-diferencial",
        "title": "Ejemplo 4: Plano tangente y aproximación lineal de $z = x^2 + xy - y^2$",
        "problem": "Halla la ecuación del plano tangente a la superficie $z = f(x, y) = x^2 + xy - y^2$ en el punto $(2, 1, 5)$ y úsalo para aproximar $f(2.1, 0.9)$.",
        "steps": [
          {
            "title": "Paso 1: Verificar el punto de tangencia $(x_0, y_0, z_0)$",
            "math": "z_0 = f(2, 1) = 2^2 + (2)(1) - 1^2 = 4 + 2 - 1 = 5",
            "reason": "Confirmamos que el punto $(2, 1, 5)$ pertenece efectivamente a la superficie."
          },
          {
            "title": "Paso 2: Calcular y evaluar las derivadas parciales en $(2, 1)$",
            "math": "f_x(x, y) = 2x + y \\implies f_x(2, 1) = 5, \\qquad f_y(x, y) = x - 2y \\implies f_y(2, 1) = 0",
            "reason": "En el punto $(2, 1)$, la superficie sube con pendiente $5$ en dirección $x$ y es horizontal (pendiente $0$) en dirección $y$."
          },
          {
            "title": "Paso 3: Escribir la ecuación del plano tangente $z = L(x, y)$",
            "math": "z - 5 = 5(x - 2) + 0(y - 1) \\implies z = 5x - 5",
            "reason": "Al simplificar, el plano tangente resulta paralelo al eje $y$ porque $f_y(2, 1) = 0$."
          },
          {
            "title": "Paso 4: Aproximar $f(2.1, 0.9)$ y comparar con el valor exacto",
            "math": "L(2.1, 0.9) = 5 + 5(2.1 - 2) + 0(0.9 - 1) = 5 + 0.5 = 5.5 \\quad (\\text{valor exacto: } 5.49)",
            "reason": "La aproximación lineal acierta con un error de apenas $0.01$, validando la precisión local del plano tangente."
          }
        ],
        "finalAnswer": "Plano tangente: $z = 5x - 5$; aproximación lineal: $f(2.1, 0.9) \\approx 5.5$.",
        "simple": "En $(2,1)$ la altura es $5$, la pendiente en $x$ vale $5$ y la pendiente en $y$ vale $0$. Al movernos $+0.1$ en $x$, la altura sube $5 \\times 0.1 = 0.5$, pasando de $5$ a $5.5$ (casi idéntico al $5.49$ real).",
        "alternativeMethods": [
          {
            "methodId": "gradiente-derivada-direccional",
            "badge": "Método 2 · Vector Normal de la Superficie de Nivel $F(x,y,z) = 0$",
            "title": "Usar $\\nabla F(2, 1, 5)$ con $F(x, y, z) = x^2 + xy - y^2 - z$",
            "when": "Método unificado que sirve tanto para superficies explícitas $z = f(x, y)$ como implícitas.",
            "simple": "Pasas la $z$ restando y el gradiente en 3D te da directo el vector perpendicular al plano tangente.",
            "steps": [
              "Define $F(x, y, z) = x^2 + xy - y^2 - z = 0$.",
              "Calcula el vector normal: $\\nabla F = \\langle 2x + y,\\, x - 2y,\\, -1 \\rangle \\implies \\nabla F(2, 1, 5) = \\langle 5, 0, -1 \\rangle$.",
              "Aplica la ecuación del plano: $5(x - 2) + 0(y - 1) - 1(z - 5) = 0 \\implies z = 5x - 5$."
            ],
            "result": "$5x - z = 5 \\iff z = 5x - 5$"
          },
          {
            "methodId": "derivadas-parciales",
            "badge": "Método 3 · Diferencial Total $dz$ y Expansión Exacta $\\Delta z$",
            "title": "Separar la parte lineal $dz$ del término cuadrático de error",
            "when": "Permite ver exactamente por qué el error fue $-0.01$ en este ejemplo.",
            "simple": "Al sustituir $2 + \\Delta x$ y $1 + \\Delta y$ y desarrollar los cuadrados, los términos de grado 1 son la linealización y los de grado 2 son el error.",
            "steps": [
              "Con $\\Delta x = 0.1$ y $\\Delta y = -0.1$, el diferencial es $dz = 5(0.1) + 0(-0.1) = 0.5$.",
              "Al expandir exactamente $\\Delta z = f(2+\\Delta x, 1+\\Delta y) - 5 = 5\\Delta x + (\\Delta x)^2 + \\Delta x\\Delta y - (\\Delta y)^2$.",
              "El residuo cuadrático vale $(0.1)^2 + (0.1)(-0.1) - (-0.1)^2 = 0.01 - 0.01 - 0.01 = -0.01$, luego $f(2.1, 0.9) = 5.5 - 0.01 = 5.49$."
            ],
            "result": "$L = 5.5$, residuo exacto $-0.01$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Calcular la derivada direccional $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{v}$ usando directamente un vector dirección $\\mathbf{v}$ que NO es unitario (por ejemplo $\\mathbf{v} = \\langle 3, 4 \\rangle$).",
        "right": "Divide siempre $\\mathbf{v}$ entre su magnitud $\\|\\mathbf{v}\\|$ para obtener $\\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$ antes de hacer el producto punto con $\\nabla f$.",
        "correct": "Divide siempre $\\mathbf{v}$ entre su magnitud $\\|\\mathbf{v}\\|$ para obtener $\\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$ antes de hacer el producto punto con $\\nabla f$.",
        "explanation": "Sin normalizar, el resultado queda multiplicado por $\\|\\mathbf{v}\\|$, distorsionando la pendiente real de la superficie en esa dirección.",
        "why": "Sin normalizar, el resultado queda multiplicado por $\\|\\mathbf{v}\\|$, distorsionando la pendiente real de la superficie en esa dirección.",
        "simple": "Antes de multiplicar por el gradiente, revisa que la longitud del vector dirección sea $1$; si mide $5$, divide todo el vector por $5$.",
        "methodId": "gradiente-derivada-direccional"
      },
      {
        "wrong": "Derivar la constante $y$ como si valiera $0$ cuando está multiplicando a $x$ en $f(x, y) = x^2 y$, escribiendo $f_x = 2x \\cdot 0 = 0$.",
        "right": "Trata a $y$ como un coeficiente constante (igual que un número $5$): $\\frac{\\partial}{\\partial x}(x^2 y) = y \\cdot \\frac{\\partial}{\\partial x}(x^2) = 2xy$.",
        "correct": "Trata a $y$ como un coeficiente constante (igual que un número $5$): $\\frac{\\partial}{\\partial x}(x^2 y) = y \\cdot \\frac{\\partial}{\\partial x}(x^2) = 2xy$.",
        "explanation": "Una constante que suma tiene derivada $0$, pero una constante que multiplica sale intacta fuera de la derivada.",
        "why": "Una constante que suma tiene derivada $0$, pero una constante que multiplica sale intacta fuera de la derivada.",
        "simple": "La derivada de $5x^2$ no es $0$, es $5 \\cdot 2x$; lo mismo pasa con $y x^2$: la $y$ se queda multiplicando.",
        "methodId": "derivadas-parciales"
      },
      {
        "wrong": "Confundir las derivadas parciales evaluadas en $(x_0, y_0)$ con funciones de $(x, y)$ dentro de la ecuación del plano tangente, escribiendo $z - z_0 = (2x + y)(x - x_0) + (x - 2y)(y - y_0)$.",
        "right": "Evalúa primero $f_x(x_0, y_0)$ y $f_y(x_0, y_0)$ en números concretos antes de armar el plano tangente.",
        "correct": "Evalúa primero $f_x(x_0, y_0)$ y $f_y(x_0, y_0)$ en números concretos antes de armar el plano tangente.",
        "explanation": "Un plano tiene ecuación lineal $Ax + By + Cz = D$; si dejas $x$ e $y$ sin evaluar en las pendientes, obtienes una cuádrica en lugar de un plano.",
        "why": "Un plano tiene ecuación lineal $Ax + By + Cz = D$; si dejas $x$ e $y$ sin evaluar en las pendientes, obtienes una cuádrica en lugar de un plano.",
        "simple": "Un plano tangente solo puede tener $x$, $y$ y $z$ elevados a la potencia $1$; sustituye primero el punto $(x_0, y_0)$ en $f_x$ y $f_y$ para obtener números.",
        "methodId": "plano-tangente-diferencial"
      },
      {
        "wrong": "Omitir alguna rama en la regla de la cadena multivariable, por ejemplo calcular $\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt}$ olvidando la contribución de $y(t)$.",
        "right": "Incluye todas las variables intermedias: $\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt}$.",
        "correct": "Incluye todas las variables intermedias: $\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt}$.",
        "explanation": "Cuando tanto $x$ como $y$ varían con $t$, ambos cambios contribuyen simultáneamente a la variación total de $w$.",
        "why": "Cuando tanto $x$ como $y$ varían con $t$, ambos cambios contribuyen simultáneamente a la variación total de $w$.",
        "simple": "Si $t$ mueve a $x$ y también mueve a $y$, debes sumar el efecto de las dos ramas.",
        "methodId": "regla-cadena-implicita"
      }
    ],
    "exercises": [
      {
        "id": "calc-4-ex1",
        "level": "basico",
        "methodId": "derivadas-parciales",
        "statement": "Para la función $f(x, y) = 3x^2 y + 2y^3 - 5x$, calcula el valor numérico de la derivada parcial $\\frac{\\partial f}{\\partial x}(2, 1)$.",
        "answer": "7",
        "alternatives": ["7", "7.0"],
        "placeholder": "Ej: 7",
        "hints": [
          "Mantén $y$ constante y deriva cada término respecto a $x$.",
          "El término $2y^3$ no depende de $x$, así que su derivada parcial respecto a $x$ es $0$; obtienes $f_x(x, y) = 6xy - 5$.",
          "Sustituye $x = 2$ e $y = 1$ en $6xy - 5$."
        ],
        "hintsByMethod": {
          "derivadas-parciales": [
            "Mantén $y$ constante y deriva cada término respecto a $x$.",
            "El término $2y^3$ no depende de $x$, así que su derivada parcial respecto a $x$ es $0$; obtienes $f_x(x, y) = 6xy - 5$.",
            "Sustituye $x = 2$ e $y = 1$ en $6xy - 5$."
          ],
          "plano-tangente-diferencial": [
            "Fija $y = 1$ desde el inicio para obtener la curva traza $g(x) = f(x, 1) = 3x^2 + 2 - 5x$.",
            "Deriva $g'(x) = 6x - 5$ y evalúa en $x = 2$."
          ]
        },
        "solutionSteps": [
          "Derivamos respecto a $x$ tratando $y$ como constante: $f_x(x, y) = 3(2x)y + 0 - 5 = 6xy - 5$.",
          "Evaluamos en el punto $(2, 1)$: $f_x(2, 1) = 6(2)(1) - 5$.",
          "Operamos: $12 - 5 = 7$."
        ],
        "reviewTip": "Verifica que el término $2y^3$ se anule al derivar respecto a $x$ y que $3x^2y$ derive a $6xy$.",
        "whyCorrect": "¡Correcto! $f_x(x, y) = 6xy - 5$, que en $(2, 1)$ vale $12 - 5 = 7$."
      },
      {
        "id": "calc-4-ex2",
        "level": "basico",
        "methodId": "derivadas-parciales",
        "statement": "Dada $f(x, y) = x^3 y^2 + 4xy$, calcula el valor de la derivada parcial mixta $f_{xy}(1, 2) = \\frac{\\partial^2 f}{\\partial y \\partial x}(1, 2)$.",
        "answer": "16",
        "alternatives": ["16", "16.0"],
        "placeholder": "Ej: 16",
        "hints": [
          "Primero calcula $f_x(x, y)$ manteniendo $y$ constante: $f_x = 3x^2 y^2 + 4y$.",
          "Ahora deriva $f_x$ respecto a $y$ manteniendo $x$ constante: $f_{xy} = 6x^2 y + 4$.",
          "Evalúa $6x^2 y + 4$ en $(x, y) = (1, 2)$."
        ],
        "hintsByMethod": {
          "derivadas-parciales": [
            "Primero calcula $f_x(x, y)$ manteniendo $y$ constante: $f_x = 3x^2 y^2 + 4y$.",
            "Ahora deriva $f_x$ respecto a $y$ manteniendo $x$ constante: $f_{xy} = 6x^2 y + 4$.",
            "Evalúa $6x^2 y + 4$ en $(x, y) = (1, 2)$."
          ],
          "gradiente-derivada-direccional": [
            "Por Clairaut puedes comprobar calculando $f_y = 2x^3 y + 4x$ y luego derivando respecto a $x$.",
            "Evalúa $6x^2 y + 4$ en $(1, 2)$."
          ]
        },
        "solutionSteps": [
          "Primera parcial en $x$: $f_x(x, y) = 3x^2 y^2 + 4y$.",
          "Derivamos el resultado respecto a $y$: $f_{xy}(x, y) = 6x^2 y + 4$.",
          "Evaluamos en $(1, 2)$: $f_{xy}(1, 2) = 6(1)^2(2) + 4 = 12 + 4 = 16$."
        ],
        "reviewTip": "Asegúrate de derivar primero respecto a $x$ y luego respecto a $y$ (o viceversa por Clairaut) sin olvidar el término $+4xy$.",
        "whyCorrect": "¡Muy bien! Tanto $f_{xy}$ como $f_{yx}$ dan $6x^2 y + 4$, que evaluado en $(1, 2)$ resulta $16$."
      },
      {
        "id": "calc-4-ex3",
        "level": "intermedio",
        "methodId": "gradiente-derivada-direccional",
        "statement": "Dada $f(x, y) = x^2 + 3xy$, calcula la derivada direccional $D_{\\mathbf{u}} f(1, 2)$ en la dirección del vector $\\mathbf{v} = \\langle 3, 4 \\rangle$.",
        "answer": "36/5",
        "alternatives": ["7.2", "36/5"],
        "placeholder": "Ej: 36/5 o 7.2",
        "hints": [
          "Calcula el gradiente $\\nabla f(x, y) = \\langle 2x + 3y,\\, 3x \\rangle$ y evalúalo en $(1, 2)$.",
          "Normaliza el vector $\\mathbf{v} = \\langle 3, 4 \\rangle$ dividiendo entre $\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5$.",
          "Efectúa el producto punto $\\nabla f(1, 2) \\cdot \\mathbf{u} = \\langle 8, 3 \\rangle \\cdot \\left\\langle \\frac{3}{5}, \\frac{4}{5} \\right\\rangle$."
        ],
        "hintsByMethod": {
          "gradiente-derivada-direccional": [
            "Calcula el gradiente $\\nabla f(x, y) = \\langle 2x + 3y,\\, 3x \\rangle$ y evalúalo en $(1, 2)$.",
            "Normaliza el vector $\\mathbf{v} = \\langle 3, 4 \\rangle$ dividiendo entre $\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5$.",
            "Efectúa el producto punto $\\nabla f(1, 2) \\cdot \\mathbf{u} = \\langle 8, 3 \\rangle \\cdot \\left\\langle \\frac{3}{5}, \\frac{4}{5} \\right\\rangle$."
          ],
          "regla-cadena-implicita": [
            "Parametriza el camino con rapidez $1$: $x(t) = 1 + \\frac{3}{5}t$, $y(t) = 2 + \\frac{4}{5}t$.",
            "Calcula $\\frac{d}{dt}f(x(t), y(t))$ en $t = 0$."
          ]
        },
        "solutionSteps": [
          "Gradiente: $f_x = 2x + 3y$ y $f_y = 3x \\implies \\nabla f(1, 2) = \\langle 2(1) + 3(2),\\, 3(1) \\rangle = \\langle 8, 3 \\rangle$.",
          "Vector unitario: $\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5 \\implies \\mathbf{u} = \\left\\langle \\frac{3}{5}, \\frac{4}{5} \\right\\rangle$.",
          "Derivada direccional: $D_{\\mathbf{u}} f(1, 2) = 8\\left(\\frac{3}{5}\\right) + 3\\left(\\frac{4}{5}\\right) = \\frac{24 + 12}{5} = \\frac{36}{5} = 7.2$."
        ],
        "reviewTip": "Si obtuviste $36$, olvidaste dividir entre la norma $\\|\\mathbf{v}\\| = 5$ para hacer unitario al vector dirección.",
        "whyCorrect": "¡Exacto! Normalizando $\\mathbf{v}$ a $\\langle 3/5, 4/5 \\rangle$ y multiplicando por $\\nabla f(1,2) = \\langle 8, 3 \\rangle$ resulta $36/5 = 7.2$."
      },
      {
        "id": "calc-4-ex4",
        "level": "intermedio",
        "methodId": "plano-tangente-diferencial",
        "statement": "Usa la aproximación lineal (plano tangente) $L(x, y)$ de $f(x, y) = x^2 y + 2y$ en el punto $(2, 1)$ para estimar $f(2.1, 1.2)$.",
        "answer": "7.6",
        "alternatives": ["7.6", "38/5"],
        "placeholder": "Ej: 7.6",
        "hints": [
          "Evalúa $f(2, 1) = 2^2(1) + 2(1) = 6$.",
          "Calcula las parciales en $(2, 1)$: $f_x = 2xy \\implies f_x(2, 1) = 4$; $f_y = x^2 + 2 \\implies f_y(2, 1) = 6$.",
          "Sustituye $\\Delta x = 0.1$ y $\\Delta y = 0.2$ en $L(2.1, 1.2) = f(2, 1) + f_x(2, 1)\\Delta x + f_y(2, 1)\\Delta y$."
        ],
        "hintsByMethod": {
          "plano-tangente-diferencial": [
            "Evalúa $f(2, 1) = 2^2(1) + 2(1) = 6$.",
            "Calcula las parciales en $(2, 1)$: $f_x = 2xy \\implies f_x(2, 1) = 4$; $f_y = x^2 + 2 \\implies f_y(2, 1) = 6$.",
            "Sustituye $\\Delta x = 0.1$ y $\\Delta y = 0.2$ en $L(2.1, 1.2) = f(2, 1) + f_x(2, 1)\\Delta x + f_y(2, 1)\\Delta y$."
          ],
          "gradiente-derivada-direccional": [
            "Usa el producto punto $dz = \\nabla f(2, 1) \\cdot \\langle \\Delta x, \\Delta y \\rangle = \\langle 4, 6 \\rangle \\cdot \\langle 0.1, 0.2 \\rangle$.",
            "Suma $dz$ al valor inicial $f(2, 1) = 6$."
          ]
        },
        "solutionSteps": [
          "Altura inicial: $f(2, 1) = 2^2(1) + 2(1) = 6$.",
          "Pendientes parciales: $f_x(x, y) = 2xy \\implies f_x(2, 1) = 4$; $f_y(x, y) = x^2 + 2 \\implies f_y(2, 1) = 6$.",
          "Aproximación lineal con $\\Delta x = 0.1$ y $\\Delta y = 0.2$: $L(2.1, 1.2) = 6 + 4(0.1) + 6(0.2) = 6 + 0.4 + 1.2 = 7.6$."
        ],
        "reviewTip": "Recuerda que $\\Delta x = 2.1 - 2 = 0.1$ y $\\Delta y = 1.2 - 1 = 0.2$, y que $L$ usa las parciales evaluadas en $(2, 1)$.",
        "whyCorrect": "¡Excelente! El plano tangente estima $6 + 0.4 + 1.2 = 7.6$ (muy próximo al valor exacto $7.692$)."
      },
      {
        "id": "calc-4-ex5",
        "level": "avanzado",
        "methodId": "regla-cadena-implicita",
        "statement": "Sea $w = x^2 + y^2$, donde $x(t) = 2t$ e $y(t) = t^2 - 1$. Usa la regla de la cadena multivariable para calcular el valor de $\\frac{dw}{dt}$ en $t = 2$.",
        "answer": "40",
        "alternatives": ["40", "40.0"],
        "placeholder": "Ej: 40",
        "hints": [
          "Aplica la fórmula $\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt}$.",
          "Calcula las derivadas: $w_x = 2x$, $w_y = 2y$, $x'(t) = 2$, $y'(t) = 2t$.",
          "Evalúa en $t = 2$: $x(2) = 4$, $y(2) = 3$, $x'(2) = 2$ e $y'(2) = 4$, y suma $2x\\,x' + 2y\\,y'$."
        ],
        "hintsByMethod": {
          "regla-cadena-implicita": [
            "Aplica la fórmula $\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt}$.",
            "Calcula las derivadas: $w_x = 2x$, $w_y = 2y$, $x'(t) = 2$, $y'(t) = 2t$.",
            "Evalúa en $t = 2$: $x(2) = 4$, $y(2) = 3$, $x'(2) = 2$ e $y'(2) = 4$, y suma $2x\\,x' + 2y\\,y'$."
          ],
          "derivadas-parciales": [
            "También puedes comprobar sustituyendo directamente $w(t) = (2t)^2 + (t^2 - 1)^2 = t^4 + 2t^2 + 1$.",
            "Deriva $w'(t) = 4t^3 + 4t$ y evalúa en $t = 2$."
          ]
        },
        "solutionSteps": [
          "Calculamos las parciales y derivadas paramétricas: $w_x = 2x$, $w_y = 2y$, $x'(t) = 2$, $y'(t) = 2t$.",
          "En $t = 2$: $x(2) = 4$, $y(2) = 2^2 - 1 = 3$, $x'(2) = 2$ e $y'(2) = 4$.",
          "Aplicamos la regla de la cadena: $\\left.\\frac{dw}{dt}\\right|_{t=2} = 2(4)(2) + 2(3)(4) = 16 + 24 = 40$."
        ],
        "reviewTip": "Verifica tanto los valores $x(2) = 4, y(2) = 3$ como las derivadas $x'(2) = 2, y'(2) = 4$.",
        "whyCorrect": "¡Impecable! Ambas ramas aportan $16 + 24 = 40$, coincidiendo con $w'(t) = 4t^3 + 4t$ evaluado en $t = 2$."
      },
      {
        "id": "calc-4-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Dada $f(x, y) = 4x^2 y - 3y^2 + 2x$, calcula $$\\frac{\\partial f}{\\partial y}(2, 1)$$",
        "answer": "10",
        "alternatives": ["10", "10.0"],
        "placeholder": "Ej: 10",
        "whyCorrect": "¡Correcto! Al derivar respecto a $y$ tratando $x$ como constante resulta $f_y(x, y) = 4x^2 - 6y$, que en $(2, 1)$ vale $16 - 6 = 10$.",
        "reviewTip": "Al derivar respecto a $y$, el término $+2x$ se comporta como una constante y su derivada parcial es $0$.",
        "hints": [
          "Mantén $x$ constante y deriva cada término respecto a $y$.",
          "Obtienes $f_y(x, y) = 4x^2(1) - 6y + 0 = 4x^2 - 6y$.",
          "Sustituye $x = 2$ e $y = 1$: $4(2)^2 - 6(1)$."
        ],
        "solutionSteps": [
          "Derivamos $f(x, y) = 4x^2 y - 3y^2 + 2x$ parcialmente respecto a $y$ (con $x$ constante).",
          "Obtenemos $f_y(x, y) = 4x^2 - 6y$.",
          "Evaluamos en $(2, 1)$: $f_y(2, 1) = 4(4) - 6(1) = 16 - 6 = 10$."
        ],
        "methodId": "derivadas-parciales",
        "hintsByMethod": {
          "derivadas-parciales": [
            "Congela $x$ como constante y deriva respecto a $y$.",
            "Resulta $f_y(x, y) = 4x^2 - 6y$ (el término $2x$ se anula).",
            "Evalúa en $(2, 1)$: $4(4) - 6(1) = 10$."
          ],
          "gradiente-derivada-direccional": [
            "Calcula la segunda componente del gradiente $\\nabla f = \\langle f_x, f_y \\rangle$.",
            "La componente en $y$ es $f_y = 4x^2 - 6y$.",
            "En $(2, 1)$ equivale a $D_{\\mathbf{j}} f(2, 1) = 10$."
          ]
        }
      },
      {
        "id": "calc-4-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Dada $f(x, y) = x^2 y + 4y^2 + x$, calcula la razón máxima de crecimiento $$\\|\\nabla f(2, 1)\\|$$",
        "answer": "13",
        "alternatives": ["13", "13.0"],
        "placeholder": "Ej: 13",
        "whyCorrect": "¡Excelente! El gradiente en $(2, 1)$ es $\\nabla f(2, 1) = \\langle 5, 12 \\rangle$, cuya norma euclidiana es $\\sqrt{5^2 + 12^2} = 13$.",
        "reviewTip": "La razón máxima de crecimiento en un punto es siempre la norma del gradiente $\\sqrt{f_x^2 + f_y^2}$ evaluado en ese punto.",
        "hints": [
          "Calcula las dos derivadas parciales: $f_x = 2xy + 1$ y $f_y = x^2 + 8y$.",
          "Evalúa el gradiente en $(2, 1)$: $\\nabla f(2, 1) = \\langle 5, 12 \\rangle$.",
          "Calcula su norma: $\\|\\nabla f(2, 1)\\| = \\sqrt{5^2 + 12^2}$."
        ],
        "solutionSteps": [
          "Calculamos el vector gradiente: $f_x(x, y) = 2xy + 1$ y $f_y(x, y) = x^2 + 8y$.",
          "Evaluamos en $(2, 1)$: $\\nabla f(2, 1) = \\langle 2(2)(1) + 1,\\; 2^2 + 8(1) \\rangle = \\langle 5, 12 \\rangle$.",
          "Calculamos la razón máxima de crecimiento: $\\|\\nabla f(2, 1)\\| = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$."
        ],
        "methodId": "gradiente-derivada-direccional",
        "hintsByMethod": {
          "gradiente-derivada-direccional": [
            "Halla $\\nabla f(x, y) = \\langle 2xy + 1,\\; x^2 + 8y \\rangle$.",
            "Evalúa en $(2, 1)$ para obtener $\\langle 5, 12 \\rangle$.",
            "Calcula la norma $\\sqrt{5^2 + 12^2} = 13$."
          ],
          "derivadas-parciales": [
            "Calcula por separado $f_x(2, 1) = 2(2)(1) + 1 = 5$.",
            "Calcula $f_y(2, 1) = 2^2 + 8(1) = 12$.",
            "Combina ambas componentes en $\\sqrt{f_x^2 + f_y^2} = \\sqrt{169} = 13$."
          ]
        }
      },
      {
        "id": "calc-4-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Dada la relación implícita $x^2 + xy + y^2 = 7$, calcula $\\dfrac{dy}{dx}$ en el punto $(1, 2)$.",
        "answer": "-4/5",
        "alternatives": ["-4/5", "-0.8", "-\\frac{4}{5}"],
        "placeholder": "Ej: -4/5",
        "whyCorrect": "¡Impecable! Con $F(x, y) = x^2 + xy + y^2 - 7$, tenemos $F_x(1, 2) = 4$ y $F_y(1, 2) = 5$, luego $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{4}{5}$.",
        "reviewTip": "No olvides el signo menos delante del cociente en la fórmula implícita $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$.",
        "hints": [
          "Define $F(x, y) = x^2 + xy + y^2 - 7 = 0$ y calcula $F_x = 2x + y$ y $F_y = x + 2y$.",
          "Evalúa ambas parciales en $(1, 2)$: $F_x(1, 2) = 4$ y $F_y(1, 2) = 5$.",
          "Aplica la fórmula de derivación implícita $\\frac{dy}{dx} = -\\frac{F_x(1, 2)}{F_y(1, 2)}$."
        ],
        "solutionSteps": [
          "Definimos $F(x, y) = x^2 + xy + y^2 - 7$ y calculamos sus derivadas parciales: $F_x = 2x + y$ y $F_y = x + 2y$.",
          "Evaluamos en el punto $(1, 2)$: $F_x(1, 2) = 2(1) + 2 = 4$ y $F_y(1, 2) = 1 + 2(2) = 5$.",
          "Aplicamos $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{4}{5}$."
        ],
        "methodId": "regla-cadena-implicita",
        "hintsByMethod": {
          "regla-cadena-implicita": [
            "Escribe $F(x, y) = x^2 + xy + y^2 - 7 = 0$ y halla $F_x = 2x + y$, $F_y = x + 2y$.",
            "Evalúa en $(1, 2)$: $F_x = 4$ y $F_y = 5$.",
            "Sustituye en $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{4}{5}$."
          ],
          "derivadas-parciales": [
            "Deriva término a término respecto a $x$: $2x + y + xy' + 2yy' = 0$.",
            "Sustituye $(x, y) = (1, 2)$: $2 + 2 + (1 + 4)y' = 0 \\implies 4 + 5y' = 0$.",
            "Despeja $y' = -\\frac{4}{5}$."
          ]
        }
      },
      {
        "id": "calc-4-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "gradiente-derivada-direccional",
        "statement": "Dada $f(x, y) = x^2 y - y^3$, calcula la derivada direccional $D_{\\mathbf{u}} f(2, 1)$ en la dirección del vector $\\mathbf{v} = \\langle 3, -4 \\rangle$.",
        "placeholder": "Ej: 8/5 o 1.6",
        "answer": "8/5",
        "alternatives": [
          "8/5",
          "1.6"
        ],
        "hints": [
          "Primero normaliza el vector dirección $\\mathbf{v} = \\langle 3, -4 \\rangle$ dividiéndolo entre su norma $\\|\\mathbf{v}\\| = \\sqrt{3^2 + (-4)^2} = 5$.",
          "Calcula el gradiente $\\nabla f(x, y) = \\langle f_x, f_y \\rangle = \\langle 2xy,\\; x^2 - 3y^2 \\rangle$ y evalúalo en $(2, 1)$.",
          "Evalúa el producto punto $D_{\\mathbf{u}} f(2, 1) = \\nabla f(2, 1) \\cdot \\mathbf{u}$."
        ],
        "hintsByMethod": {
          "gradiente-derivada-direccional": [
            "Normaliza $\\mathbf{v}$: $\\mathbf{u} = \\frac{1}{5}\\langle 3, -4 \\rangle = \\left\\langle \\frac{3}{5}, -\\frac{4}{5} \\right\\rangle$.",
            "Evalúa el gradiente en $(2, 1)$: $\\nabla f(2, 1) = \\langle 2(2)(1),\\; 2^2 - 3(1)^2 \\rangle = \\langle 4, 1 \\rangle$.",
            "Calcula el producto punto: $4\\left(\\frac{3}{5}\\right) + 1\\left(-\\frac{4}{5}\\right) = \\frac{8}{5}$."
          ],
          "derivadas-parciales": [
            "Halla las derivadas parciales: $f_x(x, y) = 2xy$ y $f_y(x, y) = x^2 - 3y^2$ (continuas en $\\mathbb{R}^2$, luego $f$ es diferenciable).",
            "Evalúa en $(2, 1)$: $f_x(2, 1) = 4$ y $f_y(2, 1) = 1$.",
            "Combina con las componentes unitarias $u_1 = \\frac{3}{5}$, $u_2 = -\\frac{4}{5}$: $D_{\\mathbf{u}} f = 4\\left(\\frac{3}{5}\\right) + 1\\left(-\\frac{4}{5}\\right) = \\frac{8}{5}$."
          ]
        },
        "solutionSteps": [
          "$\\because f$ es polinómica, es diferenciable en todo $\\mathbb{R}^2$ y aplica $D_{\\mathbf{u}} f(2, 1) = \\nabla f(2, 1) \\cdot \\mathbf{u}$ con $\\|\\mathbf{u}\\| = 1$.",
          "Normalizamos el vector dirección $\\mathbf{v} = \\langle 3, -4 \\rangle$: $\\|\\mathbf{v}\\| = \\sqrt{9 + 16} = 5 \\implies \\mathbf{u} = \\left\\langle \\dfrac{3}{5}, -\\dfrac{4}{5} \\right\\rangle$.",
          "Calculamos el gradiente: $\\nabla f(x, y) = \\langle 2xy,\\; x^2 - 3y^2 \\rangle \\implies \\nabla f(2, 1) = \\langle 4, 1 \\rangle$.",
          "Efectuamos el producto punto: $D_{\\mathbf{u}} f(2, 1) = \\langle 4, 1 \\rangle \\cdot \\left\\langle \\dfrac{3}{5}, -\\dfrac{4}{5} \\right\\rangle = \\dfrac{12 - 4}{5} = \\dfrac{8}{5}$. $\\therefore D_{\\mathbf{u}} f(2, 1) = \\dfrac{8}{5}$. $\\blacksquare$"
        ],
        "whyCorrect": "Con $\\nabla f(2, 1) = \\langle 4, 1 \\rangle$ y el vector unitario $\\mathbf{u} = \\langle \\frac{3}{5}, -\\frac{4}{5} \\rangle$, el producto punto vale $\\frac{8}{5}$.",
        "reviewTip": "El error más frecuente en derivadas direccionales es olvidar normalizar $\\mathbf{v}$: verifica siempre que $\\|\\mathbf{u}\\| = 1$ antes de multiplicar."
      },
      {
        "id": "calc-4-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "plano-tangente-diferencial",
        "statement": "Dada la superficie $z = f(x, y) = x^2 + 2xy - y^2$, halla la coordenada $z$ sobre el **plano tangente** en el punto $(1, 2, 1)$ cuando $(x, y) = (2, 1)$.",
        "placeholder": "Ej: 9",
        "answer": "9",
        "alternatives": [
          "9",
          "9.0"
        ],
        "hints": [
          "Comprueba que $f(1, 2) = 1^2 + 2(1)(2) - 2^2 = 1$ y calcula las derivadas parciales $f_x(x, y)$ y $f_y(x, y)$.",
          "Evalúa $f_x(1, 2) = 6$ y $f_y(1, 2) = -2$ para escribir el plano tangente $z = f(1, 2) + f_x(1, 2)(x - 1) + f_y(1, 2)(y - 2)$.",
          "Sustituye $(x, y) = (2, 1)$ en la ecuación del plano tangente."
        ],
        "hintsByMethod": {
          "plano-tangente-diferencial": [
            "Calcula $f_x = 2x + 2y \\implies f_x(1, 2) = 6$, y $f_y = 2x - 2y \\implies f_y(1, 2) = -2$.",
            "Arma el plano tangente: $z = 1 + 6(x - 1) - 2(y - 2)$.",
            "Evalúa en $(x, y) = (2, 1)$: $z = 1 + 6(1) - 2(-1) = 9$."
          ],
          "derivadas-parciales": [
            "Usa el diferencial total $dz = f_x(1, 2)\\,dx + f_y(1, 2)\\,dy$ con $dx = 2 - 1 = 1$ y $dy = 1 - 2 = -1$.",
            "Sustituye las parciales evaluadas: $dz = 6(1) + (-2)(-1) = 8$.",
            "Suma el incremento al valor base $z_0 = 1$: $z = 1 + 8 = 9$."
          ]
        },
        "solutionSteps": [
          "Verificamos el punto de tangencia: $f(1, 2) = 1 + 4 - 4 = 1$. $\\because f$ es polinómica, es diferenciable en $(1, 2)$ y posee plano tangente único.",
          "Calculamos las derivadas parciales en $(1, 2)$: $f_x(x, y) = 2x + 2y \\implies f_x(1, 2) = 6$, y $f_y(x, y) = 2x - 2y \\implies f_y(1, 2) = -2$.",
          "Escribimos la ecuación del plano tangente en $(1, 2, 1)$: $z = 1 + 6(x - 1) - 2(y - 2)$.",
          "Evaluamos en $(x, y) = (2, 1)$: $z = 1 + 6(2 - 1) - 2(1 - 2) = 1 + 6 + 2 = 9$. $\\therefore z = 9$. $\\blacksquare$"
        ],
        "whyCorrect": "El plano tangente en $(1, 2, 1)$ es $z = 1 + 6(x - 1) - 2(y - 2)$, que al evaluarse en $(2, 1)$ da $z = 9$.",
        "reviewTip": "No evalúes $f(2, 1)$ en la superficie original: el problema pide la altura sobre el plano tangente $L(2, 1)$."
      }
    ],
    "quiz": [
      {
        "methodId": "superficies-cuadricas",
        "question": "¿Qué superficie cuádrica representa la ecuación $z = x^2 - y^2$?",
        "options": [
          "Elipsoide",
          "Paraboloide elíptico",
          "Paraboloide hiperbólico (silla de montar)",
          "Cono elíptico"
        ],
        "correctIndex": 2,
        "explanation": "Al ser $z$ lineal y tener los términos cuadráticos $x^2$ e $y^2$ con signos opuestos, las trazas horizontales son hipérbolas y las verticales son parábolas con concavidades opuestas: un paraboloide hiperbólico."
      },
      {
        "methodId": "dominio-curvas-nivel",
        "question": "¿Cuál es el dominio natural de la función $f(x, y) = \\ln(4 - x^2 - y^2)$?",
        "options": [
          "$x^2 + y^2 < 4$ (interior abierto del círculo de radio $2$)",
          "$x^2 + y^2 \\le 4$ (disco cerrado de radio $2$)",
          "$x^2 + y^2 > 4$ (exterior del círculo de radio $2$)",
          "Todo el plano $\\mathbb{R}^2$"
        ],
        "correctIndex": 0,
        "explanation": "El logaritmo natural requiere argumento estrictamente positivo: $4 - x^2 - y^2 > 0 \\iff x^2 + y^2 < 4$."
      },
      {
        "methodId": "derivadas-parciales",
        "question": "Si $f(x, y)$ tiene derivadas parciales de segundo orden continuas, ¿qué garantiza el Teorema de Clairaut?",
        "options": [
          "$f_{xx} = f_{yy}$ en todo punto del dominio",
          "$f_{xy} = f_{yx}$ en todo punto del dominio",
          "$f_x + f_y = 0$ en los puntos críticos",
          "$f_{xx} + f_{yy} = 0$ para toda función diferenciable"
        ],
        "correctIndex": 1,
        "explanation": "El Teorema de Clairaut garantiza la simetría de las derivadas parciales mixtas: $f_{xy} = f_{yx}$ siempre que sean continuas."
      },
      {
        "methodId": "gradiente-derivada-direccional",
        "question": "Si en un punto $P$ se tiene $\\nabla f(P) = \\langle 6, -8 \\rangle$, ¿cuál es la tasa máxima de crecimiento de $f$ en $P$?",
        "options": [
          "$-2$",
          "$14$",
          "$10$",
          "$100$"
        ],
        "correctIndex": 2,
        "explanation": "La razón máxima de crecimiento es la norma del gradiente: $\\|\\nabla f(P)\\| = \\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$."
      },
      {
        "methodId": "plano-tangente-diferencial",
        "question": "¿Cuál es el plano tangente a $z = f(x, y)$ en $(1, 2, 4)$ si $f_x(1, 2) = 3$ y $f_y(1, 2) = -1$?",
        "options": [
          "$z = 3x - y + 3$",
          "$z = 3x - y + 4$",
          "$z = x + 2y - 1$",
          "$z = 3x + y - 1$"
        ],
        "correctIndex": 0,
        "explanation": "$z - 4 = 3(x - 1) - 1(y - 2) \\implies z = 4 + 3x - 3 - y + 2 = 3x - y + 3$."
      }
    ]
  });
})(window.MatInteractiva);
