/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — Coordenadas Polares y Ecuaciones Paramétricas de Cónicas y Curvas
   Archivo: js/data/topics/ga-7.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-7',
    title: 'Coordenadas Polares y Ecuaciones Paramétricas de Cónicas y Curvas',
    summary: 'Sistema de coordenadas polares (r, θ), conversión polar–cartesiana, simetrías y curvas clásicas (cardioides, limaçons, rosas, lemniscatas), ecuación polar unificada de cónicas y parametrización de curvas y cónicas.',
    graphPreset: '2*(1 + cos(x))',
    interactiveGraph: {
      mode: 'polar',
      title: 'Explorador de Curvas Polares y Paramétricas',
      description: 'Explora curvas polares $r = f(\\theta)$ y sus representaciones paramétricas $x(t), y(t)$ desde cardioides y rosas hasta cónicas en coordenadas polares.',
      rExpr: '2*(1 + cos(t))',
      xExpr: '2*(1 + cos(t))*cos(t)',
      yExpr: '2*(1 + cos(t))*sin(t)',
      tMin: 0,
      tMax: 6.2831853,
      fnExpr: '2*(1 + cos(x))',
      initialX0: 0,
      presets: [
        {
          label: 'Cardioide: $r = 2(1 + \\cos\\theta)$',
          expr: '2*(1 + cos(x))',
          rExpr: '2*(1 + cos(t))',
          xExpr: '2*(1 + cos(t))*cos(t)',
          yExpr: '2*(1 + cos(t))*sin(t)',
          tMin: 0,
          tMax: 6.2831853,
          x0: 0
        },
        {
          label: 'Rosa de 4 pétalos: $r = 3\\cos(2\\theta)$',
          expr: '3*cos(2*x)',
          rExpr: '3*cos(2*t)',
          xExpr: '3*cos(2*t)*cos(t)',
          yExpr: '3*cos(2*t)*sin(t)',
          tMin: 0,
          tMax: 6.2831853,
          x0: 0
        },
        {
          label: 'Elipse polar: $r = \\frac{6}{2 + \\cos\\theta}$ ($e = 1/2$)',
          expr: '6/(2 + cos(x))',
          rExpr: '6/(2 + cos(t))',
          xExpr: '(6/(2 + cos(t)))*cos(t)',
          yExpr: '(6/(2 + cos(t)))*sin(t)',
          tMin: 0,
          tMax: 6.2831853,
          x0: 0
        }
      ]
    },
    theory: {
      intro: [
        'Muchas trayectorias naturales —como órbitas planetarias, pétalos, espirales y movimientos dependientes del tiempo— resultan complicadas en coordenadas cartesianas $(x, y)$, pero adquieren una sencillez extraordinaria mediante **coordenadas polares $(r, \\theta)$** o **ecuaciones paramétricas $x = f(t),\\; y = g(t)$**.',
        'En coordenadas polares un punto se localiza por su **distancia dirigida $r$** desde el **polo** (origen) y su **ángulo polar $\\theta$** respecto al **eje polar** (semieje $+x$). En forma paramétrica, tanto $x$ como $y$ dependen de un tercer parámetro $t$, permitiendo describir curvas no funcionales, su orientación de recorrido y todas las secciones cónicas con identidades trigonométricas.'
      ],
      prerequisites: [
        'Trigonometría en radianes, círculo unitario e identidades pitagóricas ($\\cos^2 t + \\sin^2 t = 1$, $\\sec^2 t - \\tan^2 t = 1$).',
        'Ecuaciones ordinarias de circunferencia, parábola, elipse e hipérbola y concepto de excentricidad $e$.',
        'Resolución de ecuaciones cuadráticas y despeje algebraico de variables.'
      ],
      detailedExplanation: [
        'La relación entre coordenadas **polares $(r, \\theta)$** y **cartesianas $(x, y)$** se establece por trigonometría del triángulo rectángulo: $x = r\\cos\\theta$, $y = r\\sin\\theta$, junto con las fórmulas inversas $r^2 = x^2 + y^2$ y $\\tan\\theta = \\frac{y}{x}$ ($x \\neq 0$, ajustando el cuadrante de $\\theta$ según los signos de $x$ e $y$). A diferencia de las coordenadas cartesianas, la representación polar de un punto **no es única**: $(r, \\theta)$, $(r, \\theta + 2\\pi k)$ y $(-r, \\theta + \\pi)$ representan el mismo punto del plano.',
        'Las ecuaciones polares generan familias célebres de curvas simétricas: los **caracoles o limaçons** $r = a \\pm b\\cos\\theta$ (y con $\\sin\\theta$), que producen un lazo interior si $|a| < |b|$, una **cardioide** si $|a| = |b|$, y un caracol sin lazo si $|a| > |b|$; las **rosas polares** $r = a\\cos(n\\theta)$ y $r = a\\sin(n\\theta)$, que tienen **$n$ pétalos si $n$ es impar** y **$2n$ pétalos si $n$ es par**; las **lemniscatas** $r^2 = a^2\\cos(2\\theta)$ en forma de infinito; y las circunferencias desplazadas $r = 2a\\cos\\theta$ o $r = 2a\\sin\\theta$.',
        'Una joya de la Geometría Analítica es la **ecuación polar unificada de las secciones cónicas** con un foco situado en el polo y directriz perpendicular o paralela al eje polar a distancia $d > 0$: $r = \\frac{ed}{1 \\pm e\\cos\\theta}$ (directriz vertical $x = \\pm d$) y $r = \\frac{ed}{1 \\pm e\\sin\\theta}$ (directriz horizontal $y = \\pm d$). Para leer la excentricidad $e$ basta dividir numerador y denominador por la constante del denominador hasta que aparezca un $1$: si $0 < e < 1$ es **elipse**, si $e = 1$ es **parábola**, y si $e > 1$ es **hipérbola**.',
        'En **ecuaciones paramétricas** $x = f(t)$, $y = g(t)$ ($t \\in I$), el parámetro $t$ (a menudo el tiempo o un ángulo) añade información de **orientación y velocidad** sobre la curva. Todas las cónicas se parametrizan limpiamente: la circunferencia como $x = h + r\\cos t,\\; y = k + r\\sin t$; la elipse como $x = h + a\\cos t,\\; y = k + b\\sin t$; la hipérbola como $x = h + a\\sec t,\\; y = k + b\\tan t$ (o con $\\cosh t, \\sinh t$); y curvas trascendentes como la **cicloide** $x = R(t - \\sin t),\\; y = R(1 - \\cos t)$. Para pasar a la ecuación cartesiana se **elimina el parámetro $t$** por despeje o mediante una identidad trigonométrica, cuidando siempre conservar las restricciones de dominio de $x$ e $y$.'
      ],
      simpleIntro: 'En vez de dar instrucciones de "camina $x$ pasos a la derecha y $y$ hacia arriba", las coordenadas polares te dicen "gira un ángulo $\\theta$ y avanza una distancia $r$". Y las ecuaciones paramétricas te dicen exactamente en qué punto $(x(t), y(t))$ estás en cada instante $t$. Con ambos sistemas, dibujar flores, corazones, cicloides y órbitas planetarias se vuelve facilísimo.',
      simplePrereqs: 'Necesitas sentirte cómodo con seno, coseno, radianes, Pitágoras y las identidades $\\cos^2 t + \\sin^2 t = 1$ y $\\sec^2 t - \\tan^2 t = 1$.',
      detailedSimple: [
        'Para ir de polar a cartesiano solo multiplicas $r$ por $\\cos\\theta$ (para $x$) y por $\\sin\\theta$ (para $y$); para volver, usas Pitágoras $r = \\sqrt{x^2+y^2}$ y revisas el cuadrante del punto para no errar el ángulo.',
        'En rosas polares $r = a\\cos(n\\theta)$ la regla es súper fácil: si $n$ es impar hay $n$ pétalos; si $n$ es par se duplican a $2n$ pétalos.',
        'Todas las cónicas caben en una sola fórmula polar $r = \\frac{ed}{1 \\pm e\\cos\\theta}$: normaliza el denominador para que empiece con $1$ y el número pegado a $\\cos\\theta$ o $\\sin\\theta$ ya es la excentricidad $e$.',
        'Para eliminar el parámetro $t$: si es algebraico, despejas $t$ de una ecuación y lo metes en la otra; si trae $\\cos t$ y $\\sin t$, despejas ambos y los elevas al cuadrado para sumarlos igual a $1$.'
      ],
      concepts: [
        {
          title: 'Conversión Polar $\\leftrightarrow$ Cartesiana',
          body: '$x = r\\cos\\theta$, $y = r\\sin\\theta$; inversamente $r^2 = x^2 + y^2$ y $\\tan\\theta = \\frac{y}{x}$. Si $r < 0$, el punto se grafica a distancia $|r|$ en la dirección opuesta $\\theta + \\pi$.',
          simple: 'Un radio negativo $r < 0$ simplemente significa "da media vuelta ($180^\\circ$) y camina hacia atrás".'
        },
        {
          title: 'Familias Polares Clásicas (Limaçons y Rosas)',
          body: 'En $r = a \\pm b\\cos\\theta$ ($a, b > 0$): $|a| < |b|$ da lazo interno, $|a| = |b|$ da cardioide, $|a| > |b|$ no tiene lazo. En $r = a\\cos(n\\theta)$ o $a\\sin(n\\theta)$: $n$ impar $\\to n$ pétalos; $n$ par $\\to 2n$ pétalos.',
          simple: 'Compara $a$ y $b$ en el caracol para saber si hace rizo interno, y mira si $n$ es par o impar en la rosa para contar sus pétalos.'
        },
        {
          title: 'Ecuación Polar Unificada de las Cónicas',
          body: 'Con un foco en el polo, $r = \\frac{ed}{1 \\pm e\\cos\\theta}$ o $r = \\frac{ed}{1 \\pm e\\sin\\theta}$ clasifica la cónica por el coeficiente $e$ del coseno o seno una vez que la constante del denominador es $1$.',
          simple: 'Divide arriba y abajo entre el número suelto del denominador para dejar un $1 + \\dots$ o $1 - \\dots$, y lee $e$ al instante.'
        },
        {
          title: 'Curvas Paramétricas y Eliminación de $t$',
          body: 'Un par $(x(t), y(t))$ describe trayectoria y sentido de movimiento. Al eliminar $t$ se obtiene la ecuación cartesiana $F(x, y) = 0$, pero el rango de $x(t)$ y $y(t)$ puede restringir la gráfica a un arco o semirrecta.',
          simple: 'Eliminar $t$ te dice sobre qué carretera viaja la partícula, pero los valores permitidos de $t$ te dicen qué tramo de esa carretera recorre realmente.'
        }
      ],
      formulas: [
        {
          label: 'Relaciones entre Coordenadas Polares y Cartesianas',
          expr: 'x = r\\cos\\theta, \\quad y = r\\sin\\theta \\qquad ; \\qquad r^2 = x^2 + y^2, \\quad \\tan\\theta = \\frac{y}{x} \\; (x \\neq 0)',
          note: 'Para convertir ecuaciones polares a cartesianas suele ser útil multiplicar ambos lados por $r$ para generar $r^2$, $r\\cos\\theta$ y $r\\sin\\theta$.',
          simple: 'Siempre busca fabricar $r^2$, $r\\cos\\theta$ o $r\\sin\\theta$, porque se cambian directo por $x^2 + y^2$, $x$ y $y$.'
        },
        {
          label: 'Ecuación Polar de Cónicas con Foco en el Polo',
          expr: 'r = \\frac{e d}{1 \\pm e\\cos\\theta} \\quad (\\text{directriz } x = \\pm d) \\qquad ; \\qquad r = \\frac{e d}{1 \\pm e\\sin\\theta} \\quad (\\text{directriz } y = \\pm d)',
          note: 'Clasificación: $0 < e < 1$ (elipse), $e = 1$ (parábola), $e > 1$ (hipérbola). El numerador $ed$ equivale a la mitad del lado recto.',
          simple: 'Si lleva $\\cos\\theta$ el eje focal es horizontal; si lleva $\\sin\\theta$ el eje focal es vertical.'
        },
        {
          label: 'Parametrizaciones Canónicas de Cónicas y Cicloide',
          expr: '\\text{Elipse: } \\begin{cases} x = h + a\\cos t \\\\ y = k + b\\sin t \\end{cases} \\quad ; \\quad \\text{Hipérbola: } \\begin{cases} x = h + a\\sec t \\\\ y = k + b\\tan t \\end{cases} \\quad ; \\quad \\text{Cicloide: } \\begin{cases} x = R(t - \\sin t) \\\\ y = R(1 - \\cos t) \\end{cases}',
          note: 'Para la circunferencia basta tomar $a = b = r$; para una rama de hipérbola también se usa $x = h + a\\cosh t,\\; y = k + b\\sinh t$.',
          simple: 'La elipse usa $\\cos^2 t + \\sin^2 t = 1$ y la hipérbola usa $\\sec^2 t - \\tan^2 t = 1$; así eliminas $t$ en un paso.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema Polar de las Cónicas',
          title: 'Deducción de $r = \\frac{ed}{1 + e\\cos\\theta}$ desde la Definición Foco–Directriz',
          hypothesis: 'Sea una cónica de excentricidad $e > 0$ con un foco ubicado en el polo $O(0, 0)$ y cuya directriz vertical asociada es la recta $D: x = d$ ($d > 0$).',
          statement: 'Todo punto $P(r, \\theta)$ ($r > 0$) de la cónica satisface la ecuación polar $r = \\frac{ed}{1 + e\\cos\\theta}$.',
          proofSteps: [
            'Por la definición general foco–directriz de una cónica, $\\frac{d(P, O)}{d(P, D)} = e \\implies d(P, O) = e \\cdot d(P, D)$.',
            'En coordenadas polares, la distancia al polo es $d(P, O) = r$, y la distancia horizontal a la directriz $x = d$ (para puntos a la izquierda de la directriz) es $d(P, D) = d - x = d - r\\cos\\theta$.',
            'Sustituyendo: $r = e(d - r\\cos\\theta) = ed - er\\cos\\theta \\implies r(1 + e\\cos\\theta) = ed$.',
            'Despejando $r$ se obtiene la ecuación polar unificada $r = \\frac{ed}{1 + e\\cos\\theta}$. $\\blacksquare$'
          ],
          simple: 'La relación "distancia al foco = $e$ veces distancia a la directriz" se escribe en polares como $r = e(d - r\\cos\\theta)$, y despejar $r$ toma literalmente una línea.'
        },
        {
          badge: 'Teorema de Simetría en Coordenadas Polares',
          title: 'Criterios Suficientes de Simetría de una Curva Polar $f(r, \\theta) = 0$',
          hypothesis: 'Sea una curva definida por una ecuación polar $F(r, \\theta) = 0$.',
          statement: 'La gráfica es simétrica respecto al eje polar si es invariante al cambiar $\\theta \\to -\\theta$; respecto al eje $\\theta = \\frac{\\pi}{2}$ si es invariante al cambiar $\\theta \\to \\pi - \\theta$; y respecto al polo si es invariante al cambiar $r \\to -r$ o $\\theta \\to \\theta + \\pi$.',
          proofSteps: [
            'Reflejar un punto $(r, \\theta)$ respecto al eje polar (eje $x$) conserva $r$ e invierte el signo de $y = r\\sin\\theta$, lo cual equivale a $(r, -\\theta)$ (o $(-r, \\pi - \\theta)$).',
            'Reflejar respecto al eje vertical $\\theta = \\frac{\\pi}{2}$ (eje $y$) invierte $x = r\\cos\\theta$ y conserva $y$, lo cual equivale a $(r, \\pi - \\theta)$ (o $(-r, -\\theta)$).',
            'Reflejar respecto al polo (origen) invierte simultáneamente $x$ e $y$, correspondiendo a $(-r, \\theta)$ o $(r, \\theta + \\pi)$. Si cualquiera de estas sustituciones devuelve una ecuación equivalente, la simetría queda garantizada. $\\blacksquare$'
          ],
          simple: 'Por eso las ecuaciones con solo $\\cos\\theta$ son simétricas respecto al eje horizontal (porque $\\cos(-\\theta) = \\cos\\theta$) y las que solo tienen $\\sin\\theta$ son simétricas respecto al eje vertical.'
        }
      ]
    },
    methods: [
      {
        id: 'conversion-polar-cartesiana',
        badge: 'Forma 1 · Conversión polar ↔ cartesiana',
        title: 'Transformación de puntos y ecuaciones entre $(r, \\theta)$ y $(x, y)$',
        when: 'Para pasar coordenadas de un punto o una ecuación completa de forma polar a cartesiana o viceversa.',
        idea: 'Para puntos usa $x = r\\cos\\theta, y = r\\sin\\theta$ o $r = \\sqrt{x^2+y^2}$ con ajuste de cuadrante; para ecuaciones busca formar $r^2$, $r\\cos\\theta$ y $r\\sin\\theta$.',
        simple: 'Si ves una ecuación polar como $r = 6\\cos\\theta$, multiplica los dos lados por $r$: aparece $r^2 = 6r\\cos\\theta$, que al instante es $x^2 + y^2 = 6x$.',
        steps: [
          'Si conviertes un punto $(r, \\theta) \\to (x, y)$, evalúa $x = r\\cos\\theta$ y $y = r\\sin\\theta$.',
          'Si conviertes $(x, y) \\to (r, \\theta)$, calcula $r = \\sqrt{x^2 + y^2}$ y determina $\\theta$ ubicando primero el cuadrante de $(x, y)$.',
          'Si conviertes ecuaciones polares a cartesianas, multiplica por $r$ o eleva al cuadrado para sustituir $r^2 = x^2 + y^2$, $r\\cos\\theta = x$ y $r\\sin\\theta = y$.'
        ],
        miniExample: 'Ecuación polar $r = 4\\sin\\theta$: multiplicando por $r$ queda $r^2 = 4r\\sin\\theta \\implies x^2 + y^2 = 4y \\implies x^2 + (y - 2)^2 = 4$.',
        moreExamples: [
          {
            title: 'Conversión de punto cartesiano en el segundo cuadrante a polar',
            problem: 'Convierte el punto cartesiano $(-\\sqrt{3}, 1)$ a coordenadas polares con $r > 0$ y $0 \\le \\theta < 2\\pi$.',
            steps: [
              'Calculamos $r = \\sqrt{(-\\sqrt{3})^2 + 1^2} = \\sqrt{3 + 1} = 2$.',
              'Hallamos $\\tan\\theta = \\frac{1}{-\\sqrt{3}} = -\\frac{1}{\\sqrt{3}}$, cuyo ángulo de referencia es $\\frac{\\pi}{6}$.',
              'Como $x < 0$ y $y > 0$, el punto está en el segundo cuadrante: $\\theta = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$, dando $\\left(2, \\frac{5\\pi}{6}\\right)$.'
            ],
            result: '$\\left(2, \\frac{5\\pi}{6}\\right)$'
          },
          {
            title: 'Conversión de recta cartesiana a forma polar',
            problem: 'Expresa la recta $3x - 2y = 6$ en coordenadas polares.',
            steps: [
              'Sustituimos $x = r\\cos\\theta$ e $y = r\\sin\\theta$: $3r\\cos\\theta - 2r\\sin\\theta = 6$.',
              'Factorizamos $r$: $r(3\\cos\\theta - 2\\sin\\theta) = 6$.',
              'Despejamos $r = \\frac{6}{3\\cos\\theta - 2\\sin\\theta}$.'
            ],
            result: '$r = \\frac{6}{3\\cos\\theta - 2\\sin\\theta}$'
          }
        ],
        tags: ['geometria-analitica', 'coordenadas-polares', 'conversion']
      },
      {
        id: 'graficas-curvas-polares',
        badge: 'Forma 2 · Curvas polares clásicas',
        title: 'Identificación de simetrías, cardioides, limaçons, rosas y lemniscatas',
        when: 'Cuando debes clasificar o bosquejar curvas polares notables y hallar sus ceros (tangentes en el polo) y máximos de $|r|$.',
        idea: 'Reconoce el patrón de la ecuación ($a \\pm b\\cos\\theta$, $a\\cos(n\\theta)$, $r^2 = a^2\\cos(2\\theta)$), verifica simetrías y evalúa ángulos clave ($0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}$).',
        simple: 'Clasifica primero la familia (caracol, rosa, circunferencia o lemniscata) y luego evalúa cuatro ángulos notables para saber dónde quedan las puntas.',
        steps: [
          'Identifica la familia polar: circunferencia, limaçon/cardioide, rosa o lemniscata.',
          'Determina las simetrías ($\\cos\\theta \\to$ eje polar; $\\sin\\theta \\to$ eje vertical) y el número de pétalos o presencia de lazo.',
          'Resuelve $r = 0$ para las tangentes en el polo y evalúa en los múltiplos de $\\frac{\\pi}{2}$ (o $\\frac{\\pi}{2n}$) para fijar los vértices.'
        ],
        miniExample: 'Para $r = 3\\sin(3\\theta)$: rosa con $n = 3$ (impar) $\\implies 3$ pétalos de longitud $3$, con puntas en $\\theta = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{3\\pi}{2}$.',
        moreExamples: [
          {
            title: 'Clasificación de un limaçon con lazo interior',
            problem: 'Analiza la curva $r = 1 + 2\\cos\\theta$: tipo de curva, simetría, cortes con los ejes y ángulos donde pasa por el polo.',
            steps: [
              'Comparamos $a = 1$ y $b = 2$: como $a < b$, es un limaçon (caracol) con lazo interior, simétrico respecto al eje polar.',
              'Puntos cardinales: en $\\theta = 0$, $r = 3$; en $\\theta = \\frac{\\pi}{2}$, $r = 1$; en $\\theta = \\pi$, $r = -1$ (punta del lazo interno en $(1, 0)$).',
              'Paso por el polo ($r = 0$): $1 + 2\\cos\\theta = 0 \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = \\frac{2\\pi}{3},\\; \\frac{4\\pi}{3}$.'
            ],
            result: 'Limaçon con lazo interno; pasa por el polo en $\\theta = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$'
          },
          {
            title: 'Rosa polar de número par de pétalos',
            problem: 'Determina el número de pétalos, su longitud y la orientación del primer pétalo de $r = 4\\cos(2\\theta)$.',
            steps: [
              'Como $n = 2$ es par, la rosa posee $2n = 4$ pétalos de longitud máxima $a = 4$.',
              'Los máximos de $|r|$ ocurren cuando $|\\cos(2\\theta)| = 1 \\implies 2\\theta = 0, \\pi, 2\\pi, 3\\pi \\implies \\theta = 0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}$.',
              'Los $4$ pétalos se extienden a lo largo de los cuatro semiejes coordenados.'
            ],
            result: '$4$ pétalos de longitud $4$ sobre los ejes coordenados'
          }
        ],
        tags: ['geometria-analitica', 'curvas-polares', 'rosas', 'cardioide']
      },
      {
        id: 'conicas-en-polares',
        badge: 'Forma 3 · Cónicas en polares',
        title: 'Clasificación y elementos desde $r = \\frac{ed}{1 \\pm e\\cos\\theta}$ y $r = \\frac{ed}{1 \\pm e\\sin\\theta}$',
        when: 'Cuando una cónica viene en forma polar con un foco en el polo y necesitas identificar su tipo, excentricidad, directriz y vértices.',
        idea: 'Divide numerador y denominador por la constante del denominador para dejar la forma $\\frac{ed}{1 \\pm e\\cos\\theta}$ (o $\\sin\\theta$), lee $e$ y $d$, y evalúa en los ángulos del eje focal para obtener los vértices.',
        simple: 'Haz que el número suelto de abajo se vuelva $1$ dividiendo todo; el número que queda junto al coseno o seno es la excentricidad $e$, y listo.',
        steps: [
          'Divide numerador y denominador por el término constante del denominador para obtener $1 \\pm e\\cos\\theta$ o $1 \\pm e\\sin\\theta$.',
          'Lee $e$ (clasifica: $e < 1$ elipse, $e = 1$ parábola, $e > 1$ hipérbola) y despeja $d = \\frac{\\text{numerador}}{e}$ para la directriz.',
          'Evalúa $r$ en $\\theta = 0, \\pi$ (si hay $\\cos\\theta$) o $\\theta = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$ (si hay $\\sin\\theta$) para localizar los vértices.'
        ],
        miniExample: '$r = \\frac{12}{3 - 3\\sin\\theta} = \\frac{4}{1 - \\sin\\theta} \\implies e = 1$ (parábola vertical), $d = 4$ (directriz $y = -4$), vértice en $\\left(2, \\frac{3\\pi}{2}\\right)$.',
        moreExamples: [
          {
            title: 'Identificación completa de una elipse en polares',
            problem: 'Clasifica $r = \\frac{15}{5 + 3\\cos\\theta}$ y halla su excentricidad, directriz, vértices y semieje mayor $a$.',
            steps: [
              'Dividimos entre $5$: $r = \\frac{3}{1 + \\frac{3}{5}\\cos\\theta}$, luego $e = \\frac{3}{5} < 1$ (elipse horizontal) y $ed = 3 \\implies d = 5$ (directriz $x = 5$).',
              'Vértices sobre el eje polar: en $\\theta = 0$, $r_1 = \\frac{15}{8}$; en $\\theta = \\pi$, $r_2 = \\frac{15}{2}$.',
              'El eje mayor mide $2a = r_1 + r_2 = \\frac{15}{8} + \\frac{60}{8} = \\frac{75}{8}$, por lo que $a = \\frac{75}{16}$.'
            ],
            result: 'Elipse, $e = \\frac{3}{5}$, directriz $x = 5$, $a = \\frac{75}{16}$'
          },
          {
            title: 'Hipérbola en polares con foco en el polo',
            problem: 'Analiza la cónica $r = \\frac{8}{2 - 4\\sin\\theta}$.',
            steps: [
              'Dividimos entre $2$: $r = \\frac{4}{1 - 2\\sin\\theta}$, por lo que $e = 2 > 1$ (hipérbola vertical).',
              'Como $ed = 4$, resulta $d = 2$ y la directriz asociada es la recta horizontal $y = -2$.',
              'Vértices: en $\\theta = \\frac{3\\pi}{2}$, $r_1 = \\frac{4}{3}$ (en $(0, -\\frac{4}{3})$); en $\\theta = \\frac{\\pi}{2}$, $r_2 = -4$ (en $(0, -4)$), dando $2a = 4 - \\frac{4}{3} = \\frac{8}{3}$.'
            ],
            result: 'Hipérbola vertical, $e = 2$, directriz $y = -2$'
          }
        ],
        tags: ['geometria-analitica', 'conicas-polares', 'excentricidad']
      },
      {
        id: 'parametrizacion-conicas-curvas',
        badge: 'Forma 4 · Parametrización de cónicas',
        title: 'Construcción de $(x(t), y(t))$ para rectas, cónicas y curvas clásicas',
        when: 'Cuando necesitas parametrizar una recta, circunferencia, elipse, parábola o hipérbola con una orientación y punto inicial dados.',
        idea: 'Usa parametrización lineal para segmentos/rectas, trigonométrica ($\\cos t, \\sin t$) para circunferencias y elipses, y secante/tangente (o hiperbólica) para hipérbolas.',
        simple: 'Asocia cada cónica a su identidad gemela: círculo y elipse van con $\\cos t$ y $\\sin t$; hipérbola va con $\\sec t$ y $\\tan t$; parábola permite elegir la variable cuadrática como $t$.',
        steps: [
          'Lleva primero la cónica a su forma ordinaria centrada en $(h, k)$.',
          'Asigna la parametrización estándar según el tipo: elipse ($h + a\\cos t, k + b\\sin t$), hipérbola ($h + a\\sec t, k + b\\tan t$), parábola ($x = t, y = f(t)$ o viceversa).',
          'Ajusta el sentido de recorrido (cambiando $t$ por $-t$ para sentido horario) y especifica el intervalo del parámetro $t$.'
        ],
        miniExample: 'Elipse $\\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{4} = 1$ en sentido antihorario: $x = 2 + 3\\cos t$, $y = -1 + 2\\sin t$, $t \\in [0, 2\\pi]$.',
        moreExamples: [
          {
            title: 'Parametrización de una circunferencia en sentido horario',
            problem: 'Parametriza $(x + 3)^2 + (y - 5)^2 = 16$ comenzando en $(1, 5)$ y recorriéndola en sentido horario.',
            steps: [
              'Identificamos centro $(-3, 5)$ y radio $r = 4$; en $t = 0$ queremos $(1, 5) = (-3 + 4, 5)$, lo cual cumple $\\cos 0 = 1, \\sin 0 = 0$.',
              'Para recorrido horario invertimos el signo del seno: $y = 5 - 4\\sin t$.',
              'La parametrización es $x = -3 + 4\\cos t$, $y = 5 - 4\\sin t$ con $t \\in [0, 2\\pi]$.'
            ],
            result: '$x = -3 + 4\\cos t,\\; y = 5 - 4\\sin t,\\; t \\in [0, 2\\pi]$'
          },
          {
            title: 'Parametrización de un segmento orientado de $A$ a $B$',
            problem: 'Escribe ecuaciones paramétricas para el segmento que va de $A(1, -2)$ a $B(7, 4)$ para $t \\in [0, 1]$.',
            steps: [
              'Calculamos el vector dirección $\\overrightarrow{AB} = (7 - 1, 4 - (-2)) = (6, 6)$.',
              'Aplicamos $P(t) = A + t\\,\\overrightarrow{AB}$: $x(t) = 1 + 6t$ y $y(t) = -2 + 6t$.',
              'Verificamos extremos: $t = 0 \\to (1, -2)$ y $t = 1 \\to (7, 4)$.'
            ],
            result: '$x = 1 + 6t,\\; y = -2 + 6t,\\; t \\in [0, 1]$'
          }
        ],
        tags: ['geometria-analitica', 'parametricas', 'conicas']
      },
      {
        id: 'eliminacion-del-parametro',
        badge: 'Forma 5 · Eliminación del parámetro',
        title: 'Recuperar $F(x, y) = 0$ y las restricciones de dominio desde $(x(t), y(t))$',
        when: 'Cuando te dan ecuaciones paramétricas $x = f(t), y = g(t)$ y debes identificar la curva cartesiana exacta y qué parte de ella se traza.',
        idea: 'Despeja $t$ si es algebraico o despeja las funciones trigonométricas para combinarlas mediante $\\cos^2 t + \\sin^2 t = 1$ o $\\sec^2 t - \\tan^2 t = 1$, verificando siempre el rango de $x(t)$ e $y(t)$.',
        simple: 'Si ves $\\cos t$ y $\\sin t$, ¡nunca despejes $\\arccos$! Mejor despeja $\\cos t$ y $\\sin t$, elévalos al cuadrado y súmalos igual a $1$.',
        steps: [
          'Observa si la eliminación conviene por despeje directo de $t$ o por identidad trigonométrica/hiperbólica.',
          'Sustituye o combina las ecuaciones para obtener $F(x, y) = 0$ sin el parámetro $t$.',
          'Determina los valores que realmente alcanzan $x(t)$ e $y(t)$ en el intervalo de $t$ para acotar la gráfica.'
        ],
        miniExample: 'De $x = 2 + 3\\cos t$, $y = -1 + 5\\sin t$: $\\cos t = \\frac{x - 2}{3}$, $\\sin t = \\frac{y + 1}{5} \\implies \\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{25} = 1$.',
        moreExamples: [
          {
            title: 'Eliminación trigonométrica de una hipérbola',
            problem: 'Elimina el parámetro en $x = 1 + 2\\sec t$, $y = 3 + 5\\tan t$ ($-\\frac{\\pi}{2} < t < \\frac{\\pi}{2}$).',
            steps: [
              'Despejamos las funciones trigonométricas: $\\sec t = \\frac{x - 1}{2}$ y $\\tan t = \\frac{y - 3}{5}$.',
              'Aplicamos la identidad $\\sec^2 t - \\tan^2 t = 1$: $\\frac{(x - 1)^2}{4} - \\frac{(y - 3)^2}{25} = 1$.',
              'Como en $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ se cumple $\\sec t \\ge 1$, solo se traza la rama derecha ($x \\ge 3$).'
            ],
            result: '$\\frac{(x - 1)^2}{4} - \\frac{(y - 3)^2}{25} = 1$ (rama derecha $x \\ge 3$)'
          },
          {
            title: 'Eliminación con restricción de dominio (parábola truncada)',
            problem: 'Elimina $t$ en $x = \\sin t$, $y = \\cos(2t)$ para $t \\in \\mathbb{R}$ e indica qué porción de curva se obtiene.',
            steps: [
              'Usamos la identidad del ángulo doble $\\cos(2t) = 1 - 2\\sin^2 t$.',
              'Sustituimos $\\sin t = x$: resulta $y = 1 - 2x^2$ (una parábola que abre hacia abajo).',
              'Como $-1 \\le \\sin t \\le 1$, la partícula oscila únicamente sobre el arco parabólico con $-1 \\le x \\le 1$.'
            ],
            result: '$y = 1 - 2x^2$ restringida a $-1 \\le x \\le 1$'
          }
        ],
        tags: ['geometria-analitica', 'parametricas', 'eliminacion-parametro']
      }
    ],
    examples: [
      {
        title: 'Conversión de una ecuación polar a cartesiana e identificación geométrica',
        difficulty: 'basico',
        problem: 'Convierte la ecuación polar $r = 6\\cos\\theta - 8\\sin\\theta$ a coordenadas cartesianas, identifica exactamente la figura geométrica y determina su centro y radio.',
        simple: 'Multiplicamos ambos lados por $r$ para que aparezcan $r^2$, $r\\cos\\theta$ y $r\\sin\\theta$; los cambiamos por $x^2 + y^2$, $x$ y $y$, y completamos cuadrados para descubrir un círculo de centro $(3, -4)$ y radio $5$.',
        methodId: 'conversion-polar-cartesiana',
        steps: [
          {
            title: 'Multiplicar ambos miembros por r para generar r², r cos θ y r sen θ',
            math: 'r^2 = 6r\\cos\\theta - 8r\\sin\\theta',
            reason: 'Esta multiplicación conserva el polo r = 0 (que ya satisface la ecuación original cuando tan θ = 3/4).'
          },
          {
            title: 'Sustituir las identidades cartesianas r² = x² + y², r cos θ = x y r sen θ = y',
            math: 'x^2 + y^2 = 6x - 8y \\implies x^2 - 6x + y^2 + 8y = 0',
            reason: 'Pasamos todos los términos al lado izquierdo para preparar el método de completar cuadrados.'
          },
          {
            title: 'Completar cuadrados en x y en y',
            math: '(x^2 - 6x + 9) + (y^2 + 8y + 16) = 9 + 16 \\implies (x - 3)^2 + (y + 4)^2 = 25',
            reason: 'Sumamos 9 y 16 en ambos lados para obtener la forma ordinaria de una circunferencia.'
          },
          {
            title: 'Leer centro, radio y comprobar que pasa por el polo',
            math: 'C(3, -4), \\quad r = \\sqrt{25} = 5 \\quad ; \\quad (0 - 3)^2 + (0 + 4)^2 = 25 \\;\\checkmark',
            reason: 'Toda ecuación polar de la forma r = A cos θ + B sen θ representa una circunferencia que pasa por el origen con centro (A/2, B/2).'
          }
        ],
        finalAnswer: 'Circunferencia $(x - 3)^2 + (y + 4)^2 = 25$, centro $C(3, -4)$ y radio $r = 5$',
        alternativeMethods: [
          {
            methodId: 'graficas-curvas-polares',
            badge: 'Método 2 · Identidad del coseno de una diferencia',
            title: 'Reescribir $6\\cos\\theta - 8\\sin\\theta = 10\\cos(\\theta + \\alpha)$',
            when: 'Permite leer directamente el diámetro $10$ y la orientación del diámetro desde el polo.',
            simple: 'Factorizando $\\sqrt{6^2 + (-8)^2} = 10$ se ve al instante que es una circunferencia de diámetro $10$ (radio $5$).',
            steps: [
              'Calculamos la amplitud $2R = \\sqrt{6^2 + (-8)^2} = 10 \\implies R = 5$.',
              'Escribimos $r = 10\\left(\\frac{3}{5}\\cos\\theta - \\frac{4}{5}\\sin\\theta\\right) = 10\\cos(\\theta + \\alpha)$, donde $\\cos\\alpha = \\frac{3}{5}, \\sin\\alpha = \\frac{4}{5}$.',
              'El diámetro parte del polo en ángulo $-\\alpha$, por lo que el centro está a distancia $5$ en $(5\\cos(-\\alpha), 5\\sin(-\\alpha)) = (3, -4)$.'
            ],
            result: 'Circunferencia $C(3, -4)$, $r = 5$'
          },
          {
            methodId: 'parametrizacion-conicas-curvas',
            badge: 'Método 3 · Verificar mediante tres puntos polares clave',
            title: 'Evaluar la curva polar en $\\theta = 0$, $\\theta = \\frac{\\pi}{2}$ y en el polo',
            when: 'Confirmación rápida de que la circunferencia cartesiana coincide punto a punto.',
            simple: 'Calculamos los puntos en $\\theta = 0$ (da $(6, 0)$), $\\theta = \\pi/2$ (da $(0, -8)$) y el polo $(0, 0)$, formando un triángulo rectángulo cuya hipotenusa es el diámetro.',
            steps: [
              'En $\\theta = 0$: $r = 6 \\to P_1(6, 0)$. En $\\theta = \\frac{\\pi}{2}$: $r = -8 \\to P_2(0, -8)$. Y pasa por $O(0, 0)$.',
              'El triángulo $OP_1P_2$ es rectángulo en $O$, así que $P_1P_2$ es un diámetro de la circunferencia.',
              'El punto medio de $(6, 0)$ y $(0, -8)$ es $C(3, -4)$ y el radio es $\\frac{\\sqrt{36 + 64}}{2} = 5$.'
            ],
            result: '$(x - 3)^2 + (y + 4)^2 = 25$'
          }
        ]
      },
      {
        title: 'Clasificación y paso a cartesianas de una cónica en forma polar',
        difficulty: 'intermedio',
        problem: 'Dada la ecuación polar $r = \\frac{12}{4 + 2\\cos\\theta}$, identifica la cónica, determina su excentricidad, su directriz, sus vértices, sus semiejes $a, b$ y su ecuación cartesiana ordinaria.',
        simple: 'Dividimos arriba y abajo entre $4$ para leer $e = 1/2 < 1$ (elipse) y $ed = 3 \\implies d = 6$. Luego evaluamos en $\\theta = 0$ y $\\theta = \\pi$ para hallar los dos vértices $(2, 0)$ y $(-6, 0)$, cuyo punto medio nos da el centro $(-2, 0)$.',
        methodId: 'conicas-en-polares',
        steps: [
          {
            title: 'Normalizar el denominador dividiendo numerador y denominador entre 4',
            math: 'r = \\frac{12 / 4}{(4 + 2\\cos\\theta) / 4} = \\frac{3}{1 + \\frac{1}{2}\\cos\\theta} \\implies e = \\frac{1}{2} < 1 \\text{ (elipse horizontal)}',
            reason: 'Al ser 0 < e < 1 con cos θ, es una elipse con eje mayor sobre el eje polar y un foco en el origen.'
          },
          {
            title: 'Determinar la ecuación de la directriz y los dos vértices',
            math: 'ed = 3 \\implies d = \\frac{3}{1/2} = 6 \\; (\\text{directriz } x = 6) \\quad ; \\quad r(0) = \\frac{12}{6} = 2,\\; r(\\pi) = \\frac{12}{2} = 6',
            reason: 'Los vértices cartesianos son V₁(2, 0) (para θ = 0) y V₂(-6, 0) (para θ = π).'
          },
          {
            title: 'Calcular el centro, a, c y b a partir de los vértices',
            math: 'C = \\left(\\frac{2 + (-6)}{2},\\; 0\\right) = (-2, 0), \\quad a = \\frac{2 - (-6)}{2} = 4, \\quad c = ea = 2, \\quad b^2 = a^2 - c^2 = 16 - 4 = 12',
            reason: 'El foco derecho está en el origen (0, 0), exactamente a distancia c = 2 a la derecha del centro (-2, 0).'
          },
          {
            title: 'Escribir la ecuación cartesiana ordinaria de la elipse',
            math: '\\frac{(x + 2)^2}{16} + \\frac{y^2}{12} = 1',
            reason: 'Comprobación: el semilado recto es b²/a = 12/4 = 3 = ed, exacto.'
          }
        ],
        finalAnswer: 'Elipse $e = \\frac{1}{2}$, directriz $x = 6$, vértices $(2, 0)$ y $(-6, 0)$, ecuación $\\frac{(x + 2)^2}{16} + \\frac{y^2}{12} = 1$',
        alternativeMethods: [
          {
            methodId: 'conversion-polar-cartesiana',
            badge: 'Método 2 · Conversión algebraica directa a $(x, y)$',
            title: 'Despejar $4r = 12 - 2r\\cos\\theta$ y elevar al cuadrado',
            when: 'Permite llegar a la ecuación cartesiana sin pasar por vértices ni excentricidad.',
            simple: 'Multiplicamos en cruz, cambiamos $r\\cos\\theta$ por $x$, elevamos al cuadrado y completamos el cuadrado en $x$.',
            steps: [
              'De $4r + 2r\\cos\\theta = 12$ simplificamos $2r = 6 - x$.',
              'Elevamos al cuadrado: $4(x^2 + y^2) = 36 - 12x + x^2 \\implies 3x^2 + 12x + 4y^2 = 36$.',
              'Completamos cuadrados: $3(x + 2)^2 + 4y^2 = 36 + 12 = 48 \\implies \\frac{(x + 2)^2}{16} + \\frac{y^2}{12} = 1$.'
            ],
            result: '$\\frac{(x + 2)^2}{16} + \\frac{y^2}{12} = 1$'
          },
          {
            methodId: 'parametrizacion-conicas-curvas',
            badge: 'Método 3 · Comprobación por puntos sobre el eje vertical ($\\theta = \\pm\\frac{\\pi}{2}$)',
            title: 'Evaluar el lado recto en el polo ($x = 0$) para verificar $b^2 = 12$',
            when: 'Confirma rápidamente la escala vertical de la elipse.',
            simple: 'Cuando $\\theta = \\frac{\\pi}{2}$, $\\cos\\theta = 0$ y sale $r = 3$, es decir el punto $(0, 3)$ debe cumplir la ecuación cartesiana.',
            steps: [
              'En $\\theta = \\frac{\\pi}{2}$: $r = \\frac{12}{4 + 0} = 3$, dando el punto $(0, 3)$ sobre la curva.',
              'Sustituimos $(0, 3)$ en $\\frac{(x + 2)^2}{16} + \\frac{y^2}{12}$: $\\frac{4}{16} + \\frac{9}{12} = \\frac{1}{4} + \\frac{3}{4} = 1$.',
              'Queda verificada tanto la posición del centro como el semieje menor $b = 2\\sqrt{3}$.'
            ],
            result: 'Verificado con $(0, 3)$ y $(0, -3)$'
          }
        ]
      },
      {
        title: 'Eliminación del parámetro en una elipse y análisis de orientación',
        difficulty: 'intermedio',
        problem: 'Dadas las ecuaciones paramétricas $x(t) = 3 + 4\\cos t$ y $y(t) = -2 + 2\\sin t$ para $0 \\le t \\le \\pi$, elimina el parámetro $t$ para hallar la ecuación cartesiana, indica exactamente qué porción de la curva se traza y en qué sentido se recorre.',
        simple: 'Despejamos $\\cos t$ y $\\sin t$, los elevamos al cuadrado y los sumamos igual a $1$ para obtener la elipse. Como $t$ solo llega de $0$ a $\\pi$, $\\sin t \\ge 0$ y solo se dibuja la mitad superior desde $(7, -2)$ hasta $(-1, -2)$.',
        methodId: 'eliminacion-del-parametro',
        steps: [
          {
            title: 'Despejar cos t y sen t de cada ecuación paramétrica',
            math: '\\cos t = \\frac{x - 3}{4}, \\qquad \\sin t = \\frac{y + 2}{2}',
            reason: 'Aislar las funciones trigonométricas permite aplicar directamente la identidad pitagórica.'
          },
          {
            title: 'Aplicar cos² t + sen² t = 1 para eliminar t',
            math: '\\left(\\frac{x - 3}{4}\\right)^2 + \\left(\\frac{y + 2}{2}\\right)^2 = 1 \\implies \\frac{(x - 3)^2}{16} + \\frac{(y + 2)^2}{4} = 1',
            reason: 'La trayectoria subyacente es una elipse horizontal de centro (3, -2), a = 4 y b = 2.'
          },
          {
            title: 'Determinar la porción exacta trazada en 0 ≤ t ≤ π',
            math: 't \\in [0, \\pi] \\implies \\cos t \\in [-1, 1] \\; (-1 \\le x \\le 7) \\quad \\text{y} \\quad \\sin t \\in [0, 1] \\; (-2 \\le y \\le 0)',
            reason: 'Al ser sen t ≥ 0 en [0, π], solo se traza la semielipse superior (y ≥ -2).'
          },
          {
            title: 'Evaluar puntos de control para identificar el sentido de recorrido',
            math: 't = 0 \\to (7, -2), \\quad t = \\frac{\\pi}{2} \\to (3, 0), \\quad t = \\pi \\to (-1, -2)',
            reason: 'La partícula parte del vértice derecho (7, -2), sube por (3, 0) y termina en el vértice izquierdo (-1, -2): sentido antihorario.'
          }
        ],
        finalAnswer: 'Semielipse superior de $\\frac{(x - 3)^2}{16} + \\frac{(y + 2)^2}{4} = 1$ ($y \\ge -2$), recorrida en sentido antihorario de $(7, -2)$ a $(-1, -2)$',
        alternativeMethods: [
          {
            methodId: 'parametrizacion-conicas-curvas',
            badge: 'Método 2 · Reversión de orientación sustituyendo $t \\to \\pi - t$',
            title: 'Comparar cómo se invierte el recorrido sobre el mismo arco',
            when: 'Ayuda a dominar cómo manipular parametrizaciones en integrales de línea y movimiento.',
            simple: 'Si cambias $t$ por $\\pi - t$, recorres exactamente la misma semielipse superior pero de izquierda a derecha (horario).',
            steps: [
              'Sustituyendo $t$ por $\\pi - u$ ($u \\in [0, \\pi]$): $\\cos(\\pi - u) = -\\cos u$ y $\\sin(\\pi - u) = \\sin u$.',
              'Obtenemos $x(u) = 3 - 4\\cos u$, $y(u) = -2 + 2\\sin u$, que satisface la misma ecuación cartesiana con $y \\ge -2$.',
              'Ahora $u = 0 \\to (-1, -2)$ y $u = \\pi \\to (7, -2)$, confirmando que la parametrización original iba en sentido antihorario.'
            ],
            result: 'Misma semielipse superior; original en sentido antihorario'
          },
          {
            methodId: 'conversion-polar-cartesiana',
            badge: 'Método 3 · Verificar mediante forma explícita $y = -2 + 2\\sqrt{1 - (x-3)^2/16}$',
            title: 'Despejar $y(x)$ con el signo positivo de la raíz',
            when: 'Muestra explícitamente la gráfica como función de $x$ en el intervalo $[-1, 7]$.',
            simple: 'Como $y \\ge -2$, podemos despejar $y$ con la raíz positiva y verificar los tres puntos clave.',
            steps: [
              'De $\\frac{(y + 2)^2}{4} = 1 - \\frac{(x - 3)^2}{16}$ y $y + 2 \\ge 0$ resulta $y = -2 + 2\\sqrt{1 - \\frac{(x - 3)^2}{16}}$.',
              'El radicando exige $|x - 3| \\le 4 \\iff -1 \\le x \\le 7$.',
              'Evaluando en $x = 7, 3, -1$ se recuperan $y = -2, 0, -2$, coincidiendo exactamente con la parametrización.'
            ],
            result: '$y = -2 + 2\\sqrt{1 - \\frac{(x - 3)^2}{16}}$, $x \\in [-1, 7]$'
          }
        ]
      },
      {
        title: 'Intersecciones de curvas polares (Cardioide y Circunferencia)',
        difficulty: 'avanzado',
        problem: 'Encuentra todos los puntos de intersección (en coordenadas polares con $r \\ge 0$, $0 \\le \\theta < 2\\pi$) entre la cardioide $r = 1 + \\cos\\theta$ y la circunferencia $r = 3\\cos\\theta$.',
        simple: 'Primero igualamos ambas ecuaciones para hallar los cortes donde coinciden $(r, \\theta)$ ($\\theta = \\frac{\\pi}{3}$ y $\\frac{5\\pi}{3}$), y ¡MUY IMPORTANTE! verificamos por separado si ambas curvas pasan por el polo en ángulos distintos.',
        methodId: 'graficas-curvas-polares',
        steps: [
          {
            title: 'Igualar ambas ecuaciones para encontrar intersecciones simultáneas',
            math: '1 + \\cos\\theta = 3\\cos\\theta \\implies 2\\cos\\theta = 1 \\implies \\cos\\theta = \\frac{1}{2}',
            reason: 'Esto encuentra todos los puntos donde ambas ecuaciones comparten exactamente el mismo par (r, θ).'
          },
          {
            title: 'Resolver para θ en [0, 2π) y calcular el radio r correspondiente',
            math: '\\theta_1 = \\frac{\\pi}{3}, \\quad \\theta_2 = \\frac{5\\pi}{3} \\implies r = 3\\left(\\frac{1}{2}\\right) = \\frac{3}{2} \\implies P_1\\left(\\frac{3}{2},\\; \\frac{\\pi}{3}\\right),\\; P_2\\left(\\frac{3}{2},\\; \\frac{5\\pi}{3}\\right)',
            reason: 'Ambos puntos son simétricos respecto al eje polar.'
          },
          {
            title: 'Comprobar por separado si ambas curvas pasan por el polo (r = 0)',
            math: '\\text{Cardioide: } 1 + \\cos\\theta = 0 \\implies \\theta = \\pi \\quad ; \\quad \\text{Circunferencia: } 3\\cos\\theta = 0 \\implies \\theta = \\frac{\\pi}{2},\\; \\frac{3\\pi}{2}',
            reason: 'Aunque alcanzan r = 0 en ángulos distintos, el polo es un único punto geométrico y por tanto SÍ es punto de intersección.'
          },
          {
            title: 'Reunir el conjunto completo de los 3 puntos de intersección',
            math: '\\left(\\frac{3}{2},\\; \\frac{\\pi}{3}\\right), \\quad \\left(\\frac{3}{2},\\; \\frac{5\\pi}{3}\\right), \\quad \\text{y el polo } O(0, 0)',
            reason: 'No existen otros cortes porque el cardioide siempre tiene r ≥ 0 y nunca coincide con la representación (-r, θ + π) de la circunferencia fuera del polo.'
          }
        ],
        finalAnswer: '$\\left(\\frac{3}{2}, \\frac{\\pi}{3}\\right)$, $\\left(\\frac{3}{2}, \\frac{5\\pi}{3}\\right)$ y el polo $(0, 0)$',
        alternativeMethods: [
          {
            methodId: 'conversion-polar-cartesiana',
            badge: 'Método 2 · Verificación en coordenadas cartesianas',
            title: 'Intersectar $(x^2 + y^2 - x)^2 = x^2 + y^2$ con $x^2 + y^2 = 3x$',
            when: 'En coordenadas cartesianas nunca se pierden intersecciones ocultas como el polo.',
            simple: 'Reemplazamos $x^2 + y^2$ por $3x$ en la ecuación cartesiana de la cardioide y salen las soluciones exactas en $x$ e $y$.',
            steps: [
              'La circunferencia es $x^2 + y^2 = 3x$ y la cardioide es $r^2 = r + r\\cos\\theta \\implies (x^2 + y^2 - x)^2 = x^2 + y^2$.',
              'Sustituimos $x^2 + y^2 = 3x$: $(3x - x)^2 = 3x \\implies 4x^2 - 3x = 0 \\implies x(4x - 3) = 0$.',
              'De $x = 0$ sale el polo $(0, 0)$; de $x = \\frac{3}{4}$ sale $y^2 = \\frac{9}{4} - \\frac{9}{16} = \\frac{27}{16} \\implies y = \\pm\\frac{3\\sqrt{3}}{4}$, exactamente $\\left(\\frac{3}{2}, \\frac{\\pi}{3}\\right)$ y $\\left(\\frac{3}{2}, \\frac{5\\pi}{3}\\right)$.'
            ],
            result: '$(0, 0)$ y $\\left(\\frac{3}{4}, \\pm\\frac{3\\sqrt{3}}{4}\\right)$ (3 puntos)'
          },
          {
            methodId: 'eliminacion-del-parametro',
            badge: 'Método 3 · Comprobación de la rama opuesta $(-r, \\theta + \\pi)$',
            title: 'Verificar que igualar $-r_1(\\theta + \\pi) = r_2(\\theta)$ no añade cortes extra',
            when: 'Garantiza rigor total al buscar intersecciones puramente en polares.',
            simple: 'Probamos si la circunferencia con radio negativo coincide en algún otro ángulo con la cardioide.',
            steps: [
              'Sustituyendo $(r, \\theta) \\to (-r, \\theta + \\pi)$ en $r = 3\\cos\\theta$ da $-r = 3\\cos(\\theta + \\pi) = -3\\cos\\theta \\implies r = 3\\cos\\theta$ (es invariante).',
              'Sustituyendo en $r = 1 + \\cos\\theta$ da $-r = 1 - \\cos\\theta \\implies r = \\cos\\theta - 1$.',
              'Igualando $\\cos\\theta - 1 = 3\\cos\\theta \\implies \\cos\\theta = -\\frac{1}{2}$ da $r = -\\frac{3}{2}$ en $\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$, que son exactamente los mismos puntos $\\left(\\frac{3}{2}, \\frac{5\\pi}{3}\\right)$ y $\\left(\\frac{3}{2}, \\frac{\\pi}{3}\\right)$.'
            ],
            result: 'Confirmados exactamente los 3 puntos de intersección'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Olvidar ajustar el cuadrante de $\\theta$ al usar $\\arctan(y/x)$',
        wrong: 'Para el punto cartesiano $(-1, -1)$, calcular $\\theta = \\arctan\\left(\\frac{-1}{-1}\\right) = \\arctan(1) = \\frac{\\pi}{4}$.',
        right: 'Ubicar primero $(-1, -1)$ en el tercer cuadrante y sumar $\\pi$: $\\theta = \\frac{\\pi}{4} + \\pi = \\frac{5\\pi}{4}$, dando $\\left(\\sqrt{2}, \\frac{5\\pi}{4}\\right)$.',
        advice: 'La función $\\arctan$ solo devuelve ángulos en $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ (cuadrantes I y IV); si $x < 0$, debes sumar $\\pi$.',
        explanation: 'La función $\\arctan$ solo devuelve ángulos en $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ (cuadrantes I y IV); si $x < 0$, debes sumar $\\pi$.',
        simple: 'Antes de escribir el ángulo polar, dibuja mentalmente en qué cuadrante vive $(x, y)$; si $x$ es negativo, súmale $180^\\circ$ ($\\pi$) al resultado de $\\arctan$.',
        methodId: 'conversion-polar-cartesiana'
      },
      {
        title: 'Leer la excentricidad $e$ sin normalizar el denominador a $1$',
        wrong: 'En $r = \\frac{12}{4 + 2\\cos\\theta}$, leer $e = 2$ y concluir que es una hipérbola.',
        right: 'Dividir primero numerador y denominador entre $4$: $r = \\frac{3}{1 + \\frac{1}{2}\\cos\\theta}$, revelando $e = \\frac{1}{2} < 1$ (elipse).',
        advice: 'El término independiente del denominador debe ser obligatoriamente $1$ antes de leer $e$ y $ed$.',
        explanation: 'El término independiente del denominador debe ser obligatoriamente $1$ antes de leer $e$ y $ed$.',
        simple: 'Si abajo dice $4 + 2\\cos\\theta$, ese $2$ todavía NO es la excentricidad: divide todo entre $4$ primero.',
        methodId: 'conicas-en-polares'
      },
      {
        title: 'Perder el polo al hallar intersecciones de curvas polares',
        wrong: 'Resolver únicamente $f_1(\\theta) = f_2(\\theta)$ y afirmar que esas son todas las intersecciones.',
        right: 'Comprobar siempre por separado si ambas ecuaciones admiten $r = 0$ (aunque sea para ángulos distintos) y si hay cortes mediante $(-r, \\theta + \\pi)$.',
        advice: 'En coordenadas polares, el origen $(0, \\theta)$ tiene infinitas representaciones, por lo que dos curvas pueden cruzarse allí sin coincidir en el mismo $\\theta$.',
        explanation: 'En coordenadas polares, el origen $(0, \\theta)$ tiene infinitas representaciones, por lo que dos curvas pueden cruzarse allí sin coincidir en el mismo $\\theta$.',
        simple: 'Dos trenes pueden cruzar la misma estación central a horas distintas: igual, dos curvas polares pueden cruzar el polo en ángulos distintos.',
        methodId: 'graficas-curvas-polares'
      }
    ],
    exercises: [
      {
        id: 'ga-7-ex1',
        level: 'basico',
        statement: 'Calcula la coordenada radial polar $r \\ge 0$ del punto cartesiano $P(-3, 4)$.',
        answer: '5',
        alternatives: ['5', 'r = 5'],
        placeholder: 'Radio polar r...',
        whyCorrect: 'Aplicando $r = \\sqrt{x^2 + y^2} = \\sqrt{(-3)^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.',
        reviewTip: 'Recuerda que $(-3)^2 = +9$, nunca $-9$.',
        hints: [
          'Usa la fórmula de distancia al polo: $r = \\sqrt{x^2 + y^2}$.',
          'Sustituye $x = -3$ y $y = 4$: $r = \\sqrt{(-3)^2 + 4^2}$.',
          'Calcula $\\sqrt{9 + 16}$.'
        ],
        solutionSteps: [
          'Aplicamos $r = \\sqrt{x^2 + y^2}$ con $x = -3$ y $y = 4$.',
          'Calculamos $r = \\sqrt{9 + 16} = \\sqrt{25}$.',
          'Obtenemos $r = 5$.'
        ],
        methodId: 'conversion-polar-cartesiana',
        hintsByMethod: {
          'conversion-polar-cartesiana': [
            'Usa la fórmula de distancia al polo: $r = \\sqrt{x^2 + y^2}$.',
            'Sustituye $x = -3$ y $y = 4$: $r = \\sqrt{(-3)^2 + 4^2}$.',
            'Calcula $\\sqrt{9 + 16}$.'
          ],
          'parametrizacion-conicas-curvas': [
            'Reconoce la terna pitagórica $3$-$4$-$5$ en los catetos $|x| = 3$ y $|y| = 4$.',
            'La hipotenusa mide exactamente el radio polar $r$.',
            'Concluye $r = 5$.'
          ]
        }
      },
      {
        id: 'ga-7-ex2',
        level: 'basico',
        statement: 'Determina la coordenada cartesiana $x$ del punto dado en coordenadas polares por $(r, \\theta) = \\left(8,\\; \\frac{\\pi}{3}\\right)$.',
        answer: '4',
        alternatives: ['4', 'x = 4'],
        placeholder: 'Valor de x...',
        whyCorrect: 'Aplicando $x = r\\cos\\theta = 8\\cos\\left(\\frac{\\pi}{3}\\right) = 8\\left(\\frac{1}{2}\\right) = 4$.',
        reviewTip: 'Recuerda que $\\frac{\\pi}{3} = 60^\\circ$ y que $\\cos(60^\\circ) = \\frac{1}{2}$.',
        hints: [
          'Usa la fórmula de conversión $x = r\\cos\\theta$.',
          'Evalúa $\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$.',
          'Multiplica $8 \\cdot \\frac{1}{2}$.'
        ],
        solutionSteps: [
          'Identificamos $r = 8$ y $\\theta = \\frac{\\pi}{3}$.',
          'Aplicamos $x = r\\cos\\theta = 8\\cos\\left(\\frac{\\pi}{3}\\right)$.',
          'Como $\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$, obtenemos $x = 4$.'
        ],
        methodId: 'conversion-polar-cartesiana',
        hintsByMethod: {
          'conversion-polar-cartesiana': [
            'Usa la fórmula de conversión $x = r\\cos\\theta$.',
            'Evalúa $\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$.',
            'Multiplica $8 \\cdot \\frac{1}{2}$.'
          ],
          'parametrizacion-conicas-curvas': [
            'Un punto sobre la circunferencia de radio $8$ con ángulo $60^\\circ$ forma medio triángulo equilátero.',
            'Su proyección horizontal $x$ es exactamente la mitad de la hipotenusa $8$.',
            'Calcula $\\frac{8}{2} = 4$.'
          ]
        }
      },
      {
        id: 'ga-7-ex3',
        level: 'intermedio',
        statement: 'Determina el valor exacto de la excentricidad $e$ de la cónica polar $r = \\frac{12}{4 + 2\\cos\\theta}$.',
        answer: '1/2',
        alternatives: ['1/2', '0.5', '\\frac{1}{2}'],
        placeholder: 'Ej: 1/2',
        whyCorrect: 'Dividiendo numerador y denominador entre $4$ queda $r = \\frac{3}{1 + \\frac{1}{2}\\cos\\theta}$, de donde $e = \\frac{1}{2}$ (elipse).',
        reviewTip: 'Divide toda la fracción entre $4$ para que el término constante del denominador sea $1$ antes de leer $e$.',
        hints: [
          'Lleva la ecuación a la forma estándar $r = \\frac{ed}{1 + e\\cos\\theta}$.',
          'Divide numerador y denominador entre $4$: $r = \\frac{3}{1 + \\frac{2}{4}\\cos\\theta}$.',
          'Lee el coeficiente de $\\cos\\theta$ en el denominador simplificado.'
        ],
        solutionSteps: [
          'Dividimos numerador y denominador entre $4$: $r = \\frac{12/4}{4/4 + (2/4)\\cos\\theta}$.',
          'Simplificamos: $r = \\frac{3}{1 + \\frac{1}{2}\\cos\\theta}$.',
          'Comparando con $\\frac{ed}{1 + e\\cos\\theta}$, concluimos $e = \\frac{1}{2}$.'
        ],
        methodId: 'conicas-en-polares',
        hintsByMethod: {
          'conicas-en-polares': [
            'Lleva la ecuación a la forma estándar $r = \\frac{ed}{1 + e\\cos\\theta}$.',
            'Divide numerador y denominador entre $4$: $r = \\frac{3}{1 + \\frac{2}{4}\\cos\\theta}$.',
            'Lee el coeficiente de $\\cos\\theta$ en el denominador simplificado.'
          ],
          'conversion-polar-cartesiana': [
            'Los vértices en $\\theta = 0$ y $\\theta = \\pi$ dan $r_{\\min} = 2$ y $r_{\\max} = 6$.',
            'En una elipse, $e = \\frac{r_{\\max} - r_{\\min}}{r_{\\max} + r_{\\min}}$.',
            'Calcula $\\frac{6 - 2}{6 + 2} = \\frac{4}{8} = \\frac{1}{2}$.'
          ]
        }
      },
      {
        id: 'ga-7-ex4',
        level: 'intermedio',
        statement: '¿Cuántos pétalos en total tiene la rosa polar definida por $r = 5\\sin(4\\theta)$?',
        answer: '8',
        alternatives: ['8'],
        placeholder: 'Número de pétalos...',
        whyCorrect: 'En una rosa polar $r = a\\sin(n\\theta)$, cuando $n$ es par el número total de pétalos es $2n$. Aquí $n = 4$, luego tiene $2(4) = 8$ pétalos.',
        reviewTip: 'Regla de rosas polares: si $n$ es impar hay $n$ pétalos; si $n$ es par hay $2n$ pétalos.',
        hints: [
          'Identifica el valor de $n$ en $r = 5\\sin(n\\theta)$: aquí $n = 4$.',
          'Comprueba si $n = 4$ es par o impar.',
          'Como $n$ es par, aplica la regla $2n$.'
        ],
        solutionSteps: [
          'En la rosa polar $r = 5\\sin(4\\theta)$ tenemos $n = 4$.',
          'Como $n = 4$ es un número par, los lóbulos con $r > 0$ y $r < 0$ no se superponen.',
          'Por lo tanto el número total de pétalos es $2n = 2(4) = 8$.'
        ],
        methodId: 'graficas-curvas-polares',
        hintsByMethod: {
          'graficas-curvas-polares': [
            'Identifica el valor de $n$ en $r = 5\\sin(n\\theta)$: aquí $n = 4$.',
            'Comprueba si $n = 4$ es par o impar.',
            'Como $n$ es par, aplica la regla $2n$.'
          ],
          'conicas-en-polares': [
            'Los extremos $|\\sin(4\\theta)| = 1$ ocurren cada $\\frac{\\pi}{4}$ radianes en $[0, 2\\pi)$.',
            'Cuenta cuántos múltiplos impares de $\\frac{\\pi}{8}$ caben en una vuelta completa $2\\pi = \\frac{16\\pi}{8}$.',
            'Hay exactamente $8$ puntas distintas ($8$ pétalos).'
          ]
        }
      },
      {
        id: 'ga-7-ex5',
        level: 'avanzado',
        statement: 'Al eliminar el parámetro $t$ en las ecuaciones $x = 2t - 1$ y $y = 4t^2 + 3$, se obtiene una función cartesiana $y = f(x)$. Escribe la expresión simplificada de $y$ en función de $x$ (por ejemplo `x^2 + 2x + 4`).',
        answer: 'x^2 + 2*x + 4',
        alternatives: ['x^2 + 2x + 4', '(x + 1)^2 + 3', 'x^2+2*x+4', 'x^2+2x+4'],
        placeholder: 'Ej: x^2 + 2x + 4',
        whyCorrect: 'Despejando $2t = x + 1$ y sustituyendo en $y = (2t)^2 + 3$ resulta $y = (x + 1)^2 + 3 = x^2 + 2x + 4$.',
        reviewTip: 'Observa que $4t^2 = (2t)^2$, así que basta sustituir $2t = x + 1$ directamente.',
        hints: [
          'De $x = 2t - 1$, despeja $2t = x + 1$ (o $t = \\frac{x + 1}{2}$).',
          'Reescribe $y = 4t^2 + 3$ como $y = (2t)^2 + 3$.',
          'Sustituye $2t = x + 1$ y expande $(x + 1)^2 + 3$.'
        ],
        solutionSteps: [
          'Despejamos $t$ de la primera ecuación: $2t = x + 1 \\implies t = \\frac{x + 1}{2}$.',
          'Sustituimos en la segunda ecuación: $y = 4\\left(\\frac{x + 1}{2}\\right)^2 + 3 = (x + 1)^2 + 3$.',
          'Expandiendo el cuadrado: $y = x^2 + 2x + 1 + 3 = x^2 + 2x + 4$.'
        ],
        methodId: 'eliminacion-del-parametro',
        hintsByMethod: {
          'eliminacion-del-parametro': [
            'De $x = 2t - 1$, despeja $2t = x + 1$ (o $t = \\frac{x + 1}{2}$).',
            'Reescribe $y = 4t^2 + 3$ como $y = (2t)^2 + 3$.',
            'Sustituye $2t = x + 1$ y expande $(x + 1)^2 + 3$.'
          ],
          'parametrizacion-conicas-curvas': [
            'Nota que cuando $t = 0$, estamos en el vértice $(-1, 3)$ de la parábola vertical.',
            'Como $y - 3 = (2t)^2 = (x + 1)^2$, la ecuación ordinaria es $y = (x + 1)^2 + 3$.',
            'Expande para obtener $x^2 + 2x + 4$.'
          ]
        }
      },
      {
        id: 'ga-7-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Calcula la coordenada cartesiana $y$ del punto dado en coordenadas polares por $(r, \\theta) = \\left(10,\\; \\frac{\\pi}{6}\\right)$.',
        answer: '5',
        alternatives: ['5', 'y = 5'],
        placeholder: 'Valor de y...',
        whyCorrect: 'Usando $y = r\\sin\\theta$ con $r = 10$ y $\\theta = \\frac{\\pi}{6}$, resulta $y = 10\\sin\\left(\\frac{\\pi}{6}\\right) = 10\\left(\\frac{1}{2}\\right) = 5$.',
        reviewTip: 'La ordenada cartesiana corresponde al seno ($y = r\\sin\\theta$) y la abscisa al coseno ($x = r\\cos\\theta$).',
        hints: [
          'Identifica $r = 10$ y $\\theta = \\frac{\\pi}{6} = 30^\\circ$.',
          'Recuerda que la conversión a ordenada cartesiana es $y = r\\sin\\theta$.',
          'Sustituye $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ y multiplica por $10$.'
        ],
        solutionSteps: [
          'Identificamos las coordenadas polares: $r = 10$ y $\\theta = \\frac{\\pi}{6}$.',
          'Aplicamos la fórmula de conversión $y = r\\sin\\theta = 10\\sin\\left(\\frac{\\pi}{6}\\right)$.',
          'Evaluamos $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ para obtener $y = 10 \\cdot \\frac{1}{2} = 5$.'
        ],
        methodId: 'conversion-polar-cartesiana',
        hintsByMethod: {
          'conversion-polar-cartesiana': [
            'Aplica $y = r\\sin\\theta$ con $r = 10$ y $\\theta = \\frac{\\pi}{6}$.',
            'Sustituye $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$.',
            'Calcula $10 \\cdot \\frac{1}{2} = 5$.'
          ],
          'graficas-curvas-polares': [
            'Ubica el radio vector de longitud $10$ inclinado $30^\\circ$ sobre el eje polar.',
            'En un triángulo rectángulo $30^\\circ$-$60^\\circ$-$90^\\circ$, el cateto opuesto a $30^\\circ$ mide la mitad de la hipotenusa.',
            'Concluye $y = \\frac{10}{2} = 5$.'
          ]
        }
      },
      {
        id: 'ga-7-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Determina la distancia $d$ del foco a la directriz en la cónica polar $$r = \\frac{15}{3 - 5\\sin\\theta}$$',
        answer: '3',
        alternatives: ['3', 'd = 3'],
        placeholder: 'Valor de d...',
        whyCorrect: 'Dividiendo numerador y denominador entre $3$ queda $r = \\frac{5}{1 - \\frac{5}{3}\\sin\\theta}$, por lo que $e = \\frac{5}{3}$ y $ed = 5 \\implies d = 3$.',
        reviewTip: 'Antes de leer $e$ y $ed$ en $r = \\frac{ed}{1 \\pm e\\sin\\theta}$, normaliza el término constante del denominador a $1$.',
        hints: [
          'Divide numerador y denominador entre $3$ para que el término independiente del denominador sea $1$.',
          'Obtienes $r = \\frac{5}{1 - \\frac{5}{3}\\sin\\theta}$, de donde $e = \\frac{5}{3}$ y $ed = 5$.',
          'Despeja $d = \\frac{ed}{e} = \\frac{5}{5/3}$.'
        ],
        solutionSteps: [
          'Dividimos numerador y denominador entre $3$ para llevar a la forma estándar: $r = \\frac{15/3}{3/3 - (5/3)\\sin\\theta} = \\frac{5}{1 - \\frac{5}{3}\\sin\\theta}$.',
          'Comparamos con $r = \\frac{ed}{1 - e\\sin\\theta}$ e identificamos $e = \\frac{5}{3}$ y $ed = 5$.',
          'Despejamos la distancia focal a la directriz: $d = \\frac{5}{5/3} = 3$.'
        ],
        methodId: 'conicas-en-polares',
        hintsByMethod: {
          'conicas-en-polares': [
            'Normaliza dividiendo entre $3$: $r = \\frac{5}{1 - \\frac{5}{3}\\sin\\theta}$.',
            'Identifica $e = \\frac{5}{3}$ y $ed = 5$.',
            'Divide $d = \\frac{5}{5/3} = 3$.'
          ],
          'conversion-polar-cartesiana': [
            'Reescribe $r(3 - 5\\sin\\theta) = 15 \\implies 3r = 15 + 5r\\sin\\theta = 15 + 5y$.',
            'Divide entre $3$: $r = \\frac{5}{3}(3 + y) = e\\,|y - (-3)|$.',
            'La directriz es la recta horizontal $y = -3$, a distancia $d = 3$ del foco en el origen.'
          ]
        }
      },
      {
        id: 'ga-7-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Elimina el parámetro $t$ del sistema $x = 3t + 2$, $y = 9t^2 - 1$ y escribe la función cartesiana $y = f(x)$ resultante.',
        answer: 'x^2 - 4*x + 3',
        alternatives: ['x^2 - 4x + 3', '(x - 2)^2 - 1', 'x^2-4x+3'],
        placeholder: 'Ej: x^2 - 4x + 3',
        whyCorrect: 'De $x = 3t + 2$ se tiene $3t = x - 2$; sustituyendo en $y = (3t)^2 - 1$ queda $y = (x - 2)^2 - 1 = x^2 - 4x + 3$.',
        reviewTip: 'Nota que $9t^2 = (3t)^2$: despejar $3t$ directamente de $x = 3t + 2$ evita trabajar con fracciones.',
        hints: [
          'Despeja $3t$ de la primera ecuación: $3t = x - 2$.',
          'Reescribe $y = 9t^2 - 1$ como $y = (3t)^2 - 1$.',
          'Sustituye $3t = x - 2$ y expande $(x - 2)^2 - 1$.'
        ],
        solutionSteps: [
          'De la ecuación lineal $x = 3t + 2$, aislamos el bloque $3t = x - 2$.',
          'Reconocemos que $9t^2 = (3t)^2$ y sustituimos en $y$: $y = (x - 2)^2 - 1$.',
          'Expandimos el binomio al cuadrado: $y = (x^2 - 4x + 4) - 1 = x^2 - 4x + 3$.'
        ],
        methodId: 'eliminacion-del-parametro',
        hintsByMethod: {
          'eliminacion-del-parametro': [
            'Despeja $3t = x - 2$ de $x = 3t + 2$.',
            'Sustituye en $y = (3t)^2 - 1$ para obtener $y = (x - 2)^2 - 1$.',
            'Expande a $x^2 - 4x + 3$.'
          ],
          'parametrizacion-conicas-curvas': [
            'Evalúa en $t = 0$: obtienes el vértice $V(2, -1)$ de una parábola vertical.',
            'Como $y + 1 = 9t^2 = (3t)^2 = (x - 2)^2$, la forma ordinaria es $y = (x - 2)^2 - 1$.',
            'Desarrolla el cuadrado para obtener $x^2 - 4x + 3$.'
          ]
        }
      },
      {
        "id": "ga-7-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "conicas-en-polares",
        "statement": "Determina la longitud exacta del semieje mayor $a$ de la elipse dada en coordenadas polares por $$r = \\frac{12}{5 - 3\\cos\\theta}$$ (escribe la fracción irreducible).",
        "answer": "15/4",
        "alternatives": [
          "15/4",
          "3.75",
          "a = 15/4"
        ],
        "placeholder": "Semieje mayor a (ej. 15/4)...",
        "whyCorrect": "Normalizando a $r = \\frac{12/5}{1 - \\frac{3}{5}\\cos\\theta}$, tenemos $e = \\frac{3}{5} < 1$ (elipse). Los vértices polares están en $\\theta = 0$ ($r = 6$) y $\\theta = \\pi$ ($r = \\frac{3}{2}$), de modo que $2a = 6 + \\frac{3}{2} = \\frac{15}{2} \\iff a = \\frac{15}{4}$.",
        "reviewTip": "En una elipse polar con $\\cos\\theta$, el eje mayor es la suma de las distancias radiales en $\\theta = 0$ y $\\theta = \\pi$: $2a = r(0) + r(\\pi)$.",
        "hints": [
          "Divide numerador y denominador entre $5$ para confirmar que $e = \\frac{3}{5} < 1$ (se trata de una elipse horizontal).",
          "Evalúa $r$ en los dos vértices sobre el eje polar: $r(0) = \\frac{12}{5 - 3} = 6$ y $r(\\pi) = \\frac{12}{5 + 3} = \\frac{3}{2}$.",
          "Suma $2a = r(0) + r(\\pi) = \\frac{15}{2}$ y divide entre $2$ para hallar $a$."
        ],
        "solutionSteps": [
          "Escribimos la ecuación en forma canónica polar dividiendo entre $5$: $r = \\frac{12/5}{1 - \\frac{3}{5}\\cos\\theta} \\implies e = \\frac{3}{5} < 1$ (elipse con foco en el polo).",
          "Evaluamos los vértices sobre el eje mayor ($\\theta = 0$ y $\\theta = \\pi$): $r(0) = \\frac{12}{5 - 3} = 6$ y $r(\\pi) = \\frac{12}{5 + 3} = \\frac{12}{8} = \\frac{3}{2}$.",
          "Como el foco está entre ambos vértices, $2a = r(0) + r(\\pi) = 6 + \\frac{3}{2} = \\frac{15}{2} \\iff a = \\frac{15}{4}$ (comprobación: $a = \\frac{ed}{1 - e^2} = \\frac{12/5}{16/25} = \\frac{15}{4}$) $\\implies \\therefore\\; a = \\frac{15}{4} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "conicas-en-polares": [
            "Divide numerador y denominador entre $5$ para confirmar que $e = \\frac{3}{5} < 1$ (se trata de una elipse horizontal).",
            "Evalúa $r$ en los dos vértices sobre el eje polar: $r(0) = \\frac{12}{5 - 3} = 6$ y $r(\\pi) = \\frac{12}{5 + 3} = \\frac{3}{2}$.",
            "Suma $2a = r(0) + r(\\pi) = \\frac{15}{2}$ y divide entre $2$ para hallar $a$."
          ],
          "conversion-polar-cartesiana": [
            "De $5r - 3r\\cos\\theta = 12$ obtén $5r = 12 + 3x$ y eleva al cuadrado ($\\implies 25(x^2 + y^2) = 144 + 72x + 9x^2$).",
            "Agrupa: $16x^2 - 72x + 25y^2 = 144$, completa el cuadrado en $x$: $16\\left(x - \\frac{9}{4}\\right)^2 + 25y^2 = 225$.",
            "Divide entre $225$ para leer $a^2 = \\frac{225}{16} \\implies a = \\frac{15}{4}$."
          ]
        }
      },
      {
        "id": "ga-7-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "parametrizacion-conicas-curvas",
        "statement": "Una curva paramétrica se define por $x(t) = 2 + 3\\cos t$ y $y(t) = -1 + 4\\sin t$ para $t \\in [0, 2\\pi)$. Al eliminar el parámetro $t$ se obtiene una elipse $\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1$. Calcula el área exacta de la región encerrada por dicha elipse ($A = \\pi a b$) en términos de $\\pi$ (escribe p. ej. `k*pi`).",
        "answer": "12*pi",
        "alternatives": [
          "12*pi",
          "12pi"
        ],
        "placeholder": "Área exacta en términos de pi (ej. 12*pi)...",
        "whyCorrect": "Despejando $\\cos t = \\frac{x - 2}{3}$ y $\\sin t = \\frac{y + 1}{4}$, la identidad pitagórica produce $\\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{16} = 1$. Sus semiejes miden $3$ y $4$, por lo que $A = \\pi(3)(4) = 12\\pi$.",
        "reviewTip": "En parametrizaciones trigonométricas $x = h + r_x\\cos t$, $y = k + r_y\\sin t$, los coeficientes positivos $r_x$ y $r_y$ son directamente los semiejes de la elipse.",
        "hints": [
          "Despeja las razones trigonométricas: $\\cos t = \\frac{x - 2}{3}$ y $\\sin t = \\frac{y + 1}{4}$.",
          "Eleva al cuadrado y suma usando $\\cos^2 t + \\sin^2 t = 1$ para obtener la ecuación ordinaria de la elipse.",
          "Identifica los semiejes $3$ y $4$ y calcula $A = \\pi(3)(4)$."
        ],
        "solutionSteps": [
          "Aislamos $\\cos t$ y $\\sin t$: $\\cos t = \\frac{x - 2}{3}$ y $\\sin t = \\frac{y + 1}{4}$.",
          "Aplicamos la identidad $\\cos^2 t + \\sin^2 t = 1$: $\\frac{(x - 2)^2}{3^2} + \\frac{(y + 1)^2}{4^2} = 1$ (recorrida exactamente una vez en $t \\in [0, 2\\pi)$).",
          "Identificamos los semiejes $a = 4$ y $b = 3$ y evaluamos el área: $A = \\pi a b = \\pi(4)(3) = 12\\pi \\implies \\therefore\\; A = 12\\pi \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "parametrizacion-conicas-curvas": [
            "Despeja las razones trigonométricas: $\\cos t = \\frac{x - 2}{3}$ y $\\sin t = \\frac{y + 1}{4}$.",
            "Eleva al cuadrado y suma usando $\\cos^2 t + \\sin^2 t = 1$ para obtener la ecuación ordinaria de la elipse.",
            "Identifica los semiejes $3$ y $4$ y calcula $A = \\pi(3)(4)$."
          ],
          "eliminacion-del-parametro": [
            "Reescribe $x - 2 = 3\\cos t$ y $y + 1 = 4\\sin t$.",
            "Elimina $t$ mediante $\\left(\\frac{x - 2}{3}\\right)^2 + \\left(\\frac{y + 1}{4}\\right)^2 = 1$, elipse con centro $(2, -1)$ y semiejes $3$ y $4$.",
            "El área encerrada es $A = \\pi \\cdot 3 \\cdot 4 = 12\\pi$."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'conversion-polar-cartesiana',
        question: '¿Cuál de los siguientes pares polares representa el MISMO punto del plano que $\\left(4,\\; \\frac{\\pi}{6}\\right)$?',
        options: [
          '$\\left(-4,\\; \\frac{7\\pi}{6}\\right)$',
          '$\\left(-4,\\; \\frac{\\pi}{6}\\right)$',
          '$\\left(4,\\; -\\frac{\\pi}{6}\\right)$',
          '$\\left(4,\\; \\frac{7\\pi}{6}\\right)$'
        ],
        correctIndex: 0,
        explanation: 'Un punto $(r, \\theta)$ coincide con $(-r, \\theta + \\pi)$: al sumar $\\pi$ a $\\frac{\\pi}{6}$ se obtiene $\\frac{7\\pi}{6}$ y cambiar el signo de $r$ devuelve exactamente al mismo punto.'
      },
      {
        methodId: 'graficas-curvas-polares',
        question: '¿Qué curva representa la ecuación polar $r = 3 + 3\\sin\\theta$?',
        options: [
          'Una rosa de $3$ pétalos',
          'Una cardioide simétrica respecto al eje vertical $\\theta = \\frac{\\pi}{2}$',
          'Un limaçon con lazo interior',
          'Una lemniscata'
        ],
        correctIndex: 1,
        explanation: 'En $r = a + b\\sin\\theta$, como $|a| = |b| = 3$, la curva es una cardioide; y al depender de $\\sin\\theta$, es simétrica respecto al eje vertical.'
      },
      {
        methodId: 'conicas-en-polares',
        question: '¿Qué tipo de cónica representa la ecuación polar $r = \\frac{10}{2 - 5\\sin\\theta}$?',
        options: [
          'Una elipse',
          'Una parábola',
          'Una hipérbola',
          'Una circunferencia'
        ],
        correctIndex: 2,
        explanation: 'Dividiendo entre $2$ queda $r = \\frac{5}{1 - \\frac{5}{2}\\sin\\theta}$, cuya excentricidad es $e = \\frac{5}{2} > 1$, correspondiente a una hipérbola.'
      },
      {
        methodId: 'parametrizacion-conicas-curvas',
        question: '¿Qué curva describen las ecuaciones paramétricas $x = 2 + 5\\cos t$, $y = -1 + 5\\sin t$ ($0 \\le t < 2\\pi$)?',
        options: [
          'Una elipse de semiejes $2$ y $5$',
          'Una hipérbola con centro $(2, -1)$',
          'Una parábola de foco $(2, -1)$',
          'Una circunferencia de centro $(2, -1)$ y radio $5$'
        ],
        correctIndex: 3,
        explanation: 'Al eliminar $t$ con $\\cos^2 t + \\sin^2 t = 1$ resulta $(x - 2)^2 + (y + 1)^2 = 25$, una circunferencia de centro $(2, -1)$ y radio $5$.'
      },
      {
        methodId: 'eliminacion-del-parametro',
        question: 'Al eliminar $t$ en $x = 3\\sec t$, $y = 4\\tan t$, ¿qué identidad trigonométrica relaciona $x$ e $y$?',
        options: [
          '$\\sec^2 t - \\tan^2 t = 1$, resultando la hipérbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$',
          '$\\sec^2 t + \\tan^2 t = 1$, resultando una elipse',
          '$\\sin^2 t + \\cos^2 t = 1$, resultando una circunferencia',
          '$\\tan^2 t - \\sec^2 t = 1$, resultando $\\frac{y^2}{16} - \\frac{x^2}{9} = 1$'
        ],
        correctIndex: 0,
        explanation: 'Sustituyendo $\\sec t = \\frac{x}{3}$ y $\\tan t = \\frac{y}{4}$ en $\\sec^2 t - \\tan^2 t = 1$ se obtiene la hipérbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.'
      }
    ]
  });
})(window.MatInteractiva);
