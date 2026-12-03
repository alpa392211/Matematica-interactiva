/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — La Circunferencia: Ecuación Ordinaria, General, Tangentes y Familias
   Archivo: js/data/topics/ga-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-2',
    title: 'La Circunferencia: Ecuación Ordinaria, General, Tangentes y Familias',
    summary: 'Lugar geométrico de la circunferencia, formas canónica, ordinaria y general, determinación por tres puntos, rectas tangentes, potencia de un punto y eje radical.',
    graphPreset: 'sqrt(25 - x^2)',
    interactiveGraph: {
      mode: 'conic',
      title: 'Explorador Interactivo de la Circunferencia',
      description: 'Observa cómo el centro $C(h, k)$ y el radio $r$ determinan la ecuación ordinaria $(x - h)^2 + (y - k)^2 = r^2$.',
      conic: {
        type: 'circle',
        h: 2,
        k: -1,
        r: 5
      },
      fnExpr: '-1 + sqrt(25 - (x - 2)^2)',
      initialX0: 2,
      presets: [
        {
          label: 'Centrada: $x^2 + y^2 = 25$',
          expr: 'sqrt(25 - x^2)',
          conic: { type: 'circle', h: 0, k: 0, r: 5 },
          x0: 3
        },
        {
          label: 'Trasladada: $(x - 2)^2 + (y + 1)^2 = 25$',
          expr: '-1 + sqrt(25 - (x - 2)^2)',
          conic: { type: 'circle', h: 2, k: -1, r: 5 },
          x0: 2
        },
        {
          label: 'Radio $r = 3$: $(x + 1)^2 + (y - 2)^2 = 9$',
          expr: '2 + sqrt(9 - (x + 1)^2)',
          conic: { type: 'circle', h: -1, k: 2, r: 3 },
          x0: -1
        }
      ]
    },
    theory: {
      intro: [
        'La **circunferencia** es el lugar geométrico de todos los puntos $P(x, y)$ del plano que se encuentran a una distancia constante $r > 0$ (llamada **radio**) de un punto fijo $C(h, k)$ (llamado **centro**).',
        'Su ecuación ordinaria $(x - h)^2 + (y - k)^2 = r^2$ resulta de aplicar directamente el Teorema de Pitágoras a la distancia $d(P, C) = r$, y al desarrollarse produce la forma general $x^2 + y^2 + Dx + Ey + F = 0$, punto de partida para estudiar tangentes, potencia de un punto y familias de circunferencias.'
      ],
      prerequisites: [
        'Distancia entre dos puntos y punto medio de un segmento.',
        'Completar el trinomio cuadrado perfecto (TCP) en una y dos variables.',
        'Distancia de un punto a una recta y condición de perpendicularidad $m_1 m_2 = -1$.'
      ],
      detailedExplanation: [
        'Al igualar la distancia de un punto genérico $P(x, y)$ al centro $C(h, k)$ con el radio $r > 0$, se obtiene $\\sqrt{(x - h)^2 + (y - k)^2} = r$. Elevando al cuadrado resulta la **ecuación ordinaria** $(x - h)^2 + (y - k)^2 = r^2$. Cuando el centro coincide con el origen $C(0, 0)$, se reduce a la **forma canónica** $x^2 + y^2 = r^2$.',
        'Desarrollando la forma ordinaria aparece la **ecuación general** $x^2 + y^2 + Dx + Ey + F = 0$, caracterizada porque los coeficientes de $x^2$ e $y^2$ son iguales y no existe término cruzado $xy$. Completando cuadrados se recupera el centro $C\\left(-\\frac{D}{2}, -\\frac{E}{2}\\right)$ y el radio $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F}$. El discriminante $\\Delta_c = D^2 + E^2 - 4F$ clasifica el lugar geométrico: si $\\Delta_c > 0$ es una circunferencia real; si $\\Delta_c = 0$ degenera en un único punto; y si $\\Delta_c < 0$ no existen puntos reales.',
        'La geometría de la **tangencia** a una circunferencia es particularmente limpia: una recta $L$ es tangente a una circunferencia de centro $C$ y radio $r$ si y solo si la distancia perpendicular del centro a la recta es igual al radio ($d(C, L) = r$), lo que equivale a que el radio en el punto de contacto $P_0(x_0, y_0)$ sea perpendicular a la tangente. Por la regla del desdoblamiento, la tangente en $P_0$ sobre $(x-h)^2+(y-k)^2=r^2$ es $(x_0 - h)(x - h) + (y_0 - k)(y - k) = r^2$.',
        'Para un punto exterior $P_0(x_0, y_0)$, la cantidad $\\Pi(P_0) = x_0^2 + y_0^2 + Dx_0 + Ey_0 + F = d(P_0, C)^2 - r^2$ se llama **potencia del punto** respecto a la circunferencia y equivale al cuadrado de la longitud del segmento tangente ($t = \\sqrt{\\Pi(P_0)}$). Dadas dos circunferencias $C_1 = 0$ y $C_2 = 0$, la ecuación $C_1 + k C_2 = 0$ describe una **familia de circunferencias**; en el caso especial $k = -1$ se cancelan $x^2$ e $y^2$ y aparece el **eje radical** $(D_1 - D_2)x + (E_1 - E_2)y + (F_1 - F_2) = 0$, lugar geométrico de los puntos con igual potencia respecto a ambas circunferencias.'
      ],
      simpleIntro: 'Una circunferencia es simplemente el borde de un compás: todos los puntos que están a la misma distancia $r$ del centro $(h, k)$. En álgebra eso se escribe $(x - h)^2 + (y - k)^2 = r^2$, y cuando viene expandida solo hay que completar cuadrados para descubrir dónde está el centro y cuánto mide el radio.',
      simplePrereqs: 'Debes dominar la fórmula de distancia, saber completar cuadrados y recordar cómo calcular la distancia de un punto a una recta.',
      detailedSimple: [
        'La ecuación $(x - h)^2 + (y - k)^2 = r^2$ es literalmente el Teorema de Pitágoras: cateto horizontal al cuadrado más cateto vertical al cuadrado igual al radio al cuadrado.',
        'Si ves $x^2 + y^2 + Dx + Ey + F = 0$, completa cuadrados; pero vigila el número del lado derecho: si da positivo hay circunferencia, si da cero es un solo punto y si da negativo no existe en el plano real.',
        'Toda recta tangente forma un ángulo de $90^\\circ$ con el radio que llega al punto de contacto, y su distancia al centro es exactamente $r$.',
        'Restar dos ecuaciones de circunferencias normalizadas elimina $x^2$ e $y^2$ y deja una recta llamada eje radical; si las circunferencias se cortan, esa recta pasa justo por sus dos puntos de choque.'
      ],
      concepts: [
        {
          title: 'Ecuación Ordinaria y Canónica',
          body: '$(x - h)^2 + (y - k)^2 = r^2$ describe una circunferencia de centro $C(h, k)$ y radio $r > 0$. Si $h = k = 0$, resulta $x^2 + y^2 = r^2$.',
          simple: 'Cambia de signo los números que acompañan a $x$ y a $y$ dentro de los paréntesis para leer el centro $(h, k)$, y saca raíz al lado derecho para el radio.'
        },
        {
          title: 'Criterio de Existencia $\\Delta_c = D^2 + E^2 - 4F$',
          body: 'La ecuación $x^2 + y^2 + Dx + Ey + F = 0$ representa una circunferencia real si $D^2 + E^2 - 4F > 0$, un punto único si vale $0$, y el conjunto vacío real si es negativo.',
          simple: 'Al completar cuadrados, el lado derecho equivale a $r^2$; si ese número resulta negativo no puede haber radio real.'
        },
        {
          title: 'Regla del Desdoblamiento para Tangentes',
          body: 'Si $P_0(x_0, y_0)$ pertenece a $x^2 + y^2 + Dx + Ey + F = 0$, su recta tangente se obtiene sustituyendo $x^2 \\to x_0x$, $y^2 \\to y_0y$, $x \\to \\frac{x + x_0}{2}$ e $y \\to \\frac{y + y_0}{2}$.',
          simple: 'Es un atajo infalible: cuando el punto de contacto ya está sobre la circunferencia, reemplaza un factor de cada cuadrado por las coordenadas del punto.'
        },
        {
          title: 'Potencia de un Punto y Eje Radical',
          body: 'La potencia de $P_0(x_0, y_0)$ respecto a $C: x^2 + y^2 + Dx + Ey + F = 0$ es $t^2 = x_0^2 + y_0^2 + Dx_0 + Ey_0 + F$. El eje radical $C_1 - C_2 = 0$ es perpendicular a la recta que une los centros.',
          simple: 'Enchufa un punto exterior en la ecuación general y saca raíz cuadrada: eso mide el segmento tangente desde ese punto hasta la circunferencia.'
        }
      ],
      formulas: [
        {
          label: 'Ecuación Ordinaria y Centro-Radio desde la Forma General',
          expr: '(x - h)^2 + (y - k)^2 = r^2 \\qquad ; \\qquad C\\left(-\\frac{D}{2},\\; -\\frac{E}{2}\\right), \\quad r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F}',
          note: 'Antes de leer $D, E, F$, asegúrate de que los coeficientes de $x^2$ e $y^2$ sean iguales a $1$.',
          simple: 'Si delante de $x^2$ e $y^2$ hay un número (como $4x^2 + 4y^2$), divide toda la ecuación entre ese número primero.'
        },
        {
          label: 'Tangente en un Punto de Contacto $P_0(x_0, y_0)$',
          expr: '(x_0 - h)(x - h) + (y_0 - k)(y - k) = r^2',
          note: 'Equivale a la condición de ortogonalidad $\\overrightarrow{CP_0} \\cdot \\overrightarrow{P_0P} = 0$ sobre el radio de contacto.',
          simple: 'Separa $(x - h)^2$ en $(x_0 - h)(x - h)$ y haz lo mismo con $y$; esa ya es la recta tangente.'
        },
        {
          label: 'Condición de Tangencia Recta–Circunferencia y Longitud Tangente',
          expr: 'd(C, L) = \\frac{|Ah + Bk + C_0|}{\\sqrt{A^2 + B^2}} = r \\qquad ; \\qquad t = \\sqrt{x_0^2 + y_0^2 + Dx_0 + Ey_0 + F}',
          note: 'En $t$, la ecuación de la circunferencia debe estar normalizada con coeficiente $1$ en $x^2$ e $y^2$ y el punto $P_0$ debe ser exterior ($t^2 > 0$).',
          simple: 'Una recta es tangente si su distancia al centro coincide con el radio; desde un punto externo, sustituyes el punto en la ecuación general y sacas raíz.'
        },
        {
          label: 'Familia de Circunferencias y Eje Radical',
          expr: '(x^2 + y^2 + D_1x + E_1y + F_1) + k(x^2 + y^2 + D_2x + E_2y + F_2) = 0 \\quad (k \\neq -1) \\qquad ; \\qquad (D_1 - D_2)x + (E_1 - E_2)y + (F_1 - F_2) = 0',
          note: 'Para $k = -1$ (con centros distintos) se obtiene el eje radical, siempre perpendicular a la línea de centros.',
          simple: 'Combina dos circunferencias con $k$ para generar toda una familia; usa $k = -1$ para sacar la recta del eje radical.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema de Tangencia',
          title: 'Ecuación de la Recta Tangente por Desdoblamiento',
          hypothesis: 'Sea una circunferencia $(x - h)^2 + (y - k)^2 = r^2$ con centro $C(h, k)$, y sea $P_0(x_0, y_0)$ un punto perteneciente a ella.',
          statement: 'La única recta tangente a la circunferencia en $P_0$ tiene por ecuación $(x_0 - h)(x - h) + (y_0 - k)(y - k) = r^2$.',
          proofSteps: [
            'La recta tangente en $P_0$ es perpendicular al vector radial $\\overrightarrow{CP_0} = (x_0 - h,\\; y_0 - k)$, por lo que todo punto $P(x, y)$ de la tangente cumple $\\overrightarrow{CP_0} \\cdot \\overrightarrow{P_0P} = 0$.',
            'Escribiendo $\\overrightarrow{P_0P} = (x - x_0,\\; y - y_0) = ((x - h) - (x_0 - h),\\; (y - k) - (y_0 - k))$, el producto punto se expande como $(x_0 - h)(x - h) + (y_0 - k)(y - k) - [(x_0 - h)^2 + (y_0 - k)^2] = 0$.',
            'Como $P_0$ está sobre la circunferencia, $(x_0 - h)^2 + (y_0 - k)^2 = r^2$. Sustituyendo este valor resulta $(x_0 - h)(x - h) + (y_0 - k)(y - k) = r^2$. $\\blacksquare$'
          ],
          simple: 'La tangente es perpendicular al radio en $P_0$; al escribir esa perpendicularidad con producto punto y recordar que $P_0$ cumple la ecuación del círculo, sale la fórmula exacta.'
        },
        {
          badge: 'Teorema del Eje Radical',
          title: 'Ortogonalidad del Eje Radical con la Línea de Centros',
          hypothesis: 'Sean dos circunferencias no concéntricas $C_1: x^2 + y^2 + D_1x + E_1y + F_1 = 0$ y $C_2: x^2 + y^2 + D_2x + E_2y + F_2 = 0$.',
          statement: 'El eje radical $(D_1 - D_2)x + (E_1 - E_2)y + (F_1 - F_2) = 0$ es perpendicular a la recta que une sus centros $C_1$ y $C_2$.',
          proofSteps: [
            'Los centros son $O_1\\left(-\\frac{D_1}{2}, -\\frac{E_1}{2}\\right)$ y $O_2\\left(-\\frac{D_2}{2}, -\\frac{E_2}{2}\\right)$.',
            'El vector que une $O_1$ con $O_2$ es $\\overrightarrow{O_1O_2} = \\left(\\frac{D_1 - D_2}{2},\\; \\frac{E_1 - E_2}{2}\\right) = \\frac{1}{2}(D_1 - D_2,\\; E_1 - E_2)$.',
            'Un vector normal al eje radical es justamente $\\vec{n} = (D_1 - D_2,\\; E_1 - E_2) = 2\\,\\overrightarrow{O_1O_2}$. Al ser el vector normal paralelo a $\\overrightarrow{O_1O_2}$, el eje radical es perpendicular a la línea de centros. $\\blacksquare$'
          ],
          simple: 'Los coeficientes de $x$ e $y$ en el eje radical apuntan en la misma dirección que el segmento entre los dos centros, y como esos coeficientes son siempre perpendiculares a su propia recta, el eje radical cruza la línea de centros a $90^\\circ$.'
        }
      ]
    },
    methods: [
      {
        id: 'forma-ordinaria-centro-radio',
        badge: 'Forma 1 · Ordinaria centro-radio',
        title: 'Construcción directa con $(x - h)^2 + (y - k)^2 = r^2$',
        when: 'Cuando conoces el centro y el radio, el centro y un punto de paso, los extremos de un diámetro, o el centro y una recta tangente.',
        idea: 'Determina $C(h, k)$ y $r$ (vía distancia entre puntos, punto medio o distancia punto-recta) y sustituye en la forma ordinaria.',
        simple: 'Busca siempre las dos piezas mágicas: el centro $(h, k)$ y el radio $r$. Con eso la ecuación está lista en un segundo.',
        steps: [
          'Identifica o calcula el centro $C(h, k)$ (por ejemplo, punto medio si te dan un diámetro).',
          'Calcula el radio $r$ mediante distancia a un punto de paso o distancia perpendicular a una recta tangente.',
          'Sustituye $(h, k)$ y $r^2$ en $(x - h)^2 + (y - k)^2 = r^2$ y expande solo si piden la forma general.'
        ],
        miniExample: 'Centro $(3, -2)$ y pasa por $(6, 2)$: $r^2 = (6 - 3)^2 + (2 + 2)^2 = 9 + 16 = 25 \\implies (x - 3)^2 + (y + 2)^2 = 25$.',
        moreExamples: [
          {
            title: 'Circunferencia dados los extremos de un diámetro',
            problem: 'Halla la ecuación ordinaria de la circunferencia cuyo diámetro tiene extremos $A(-2, 1)$ y $B(4, 9)$.',
            steps: [
              'El centro es el punto medio: $C = \\left(\\frac{-2 + 4}{2},\\; \\frac{1 + 9}{2}\\right) = (1, 5)$.',
              'El radio al cuadrado es $d(C, B)^2 = (4 - 1)^2 + (9 - 5)^2 = 9 + 16 = 25$.',
              'Escribimos la ecuación ordinaria: $(x - 1)^2 + (y - 5)^2 = 25$.'
            ],
            result: '$(x - 1)^2 + (y - 5)^2 = 25$'
          },
          {
            title: 'Circunferencia con centro conocido y tangente a una recta',
            problem: 'Encuentra la ecuación de la circunferencia con centro $C(2, -1)$ tangente a la recta $3x - 4y + 5 = 0$.',
            steps: [
              'El radio es la distancia del centro a la tangente: $r = \\frac{|3(2) - 4(-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{5}$.',
              'Calculamos $r = \\frac{15}{5} = 3$, por lo que $r^2 = 9$.',
              'Sustituimos en la forma ordinaria: $(x - 2)^2 + (y + 1)^2 = 9$.'
            ],
            result: '$(x - 2)^2 + (y + 1)^2 = 9$'
          }
        ],
        tags: ['geometria-analitica', 'circunferencia', 'forma-ordinaria']
      },
      {
        id: 'forma-general-completar-cuadrados',
        badge: 'Forma 2 · General por TCP',
        title: 'Reducir $Ax^2 + Ay^2 + Dx + Ey + F = 0$ completando cuadrados',
        when: 'Cuando la circunferencia viene desarrollada en forma general y necesitas centro, radio o comprobar si es real.',
        idea: 'Divide primero entre $A$ para dejar $x^2 + y^2$, agrupa variables y suma $(D/2)^2$ y $(E/2)^2$ en ambos lados.',
        simple: 'Primero deja $x^2$ y $y^2$ con coeficiente $1$, luego completa el cuadrado en $x$ y en $y$ sumando lo mismo del otro lado.',
        steps: [
          'Si $A \\neq 1$, divide toda la ecuación entre $A$ para obtener $x^2 + y^2 + Dx + Ey + F = 0$.',
          'Agrupa $(x^2 + Dx) + (y^2 + Ey) = -F$ y suma $\\left(\\frac{D}{2}\\right)^2 + \\left(\\frac{E}{2}\\right)^2$ en ambos miembros.',
          'Factoriza como $(x - h)^2 + (y - k)^2 = r^2$ y analiza el signo del lado derecho.'
        ],
        miniExample: '$2x^2 + 2y^2 - 8x + 12y - 6 = 0 \\implies x^2 + y^2 - 4x + 6y = 3 \\implies (x - 2)^2 + (y + 3)^2 = 3 + 4 + 9 = 16$ ($C(2, -3), r = 4$).',
        moreExamples: [
          {
            title: 'Circunferencia con coeficientes iniciales distintos de 1',
            problem: 'Halla centro y radio de $3x^2 + 3y^2 + 12x - 18y + 12 = 0$.',
            steps: [
              'Dividimos toda la ecuación entre $3$: $x^2 + y^2 + 4x - 6y + 4 = 0$.',
              'Completamos cuadrados: $(x^2 + 4x + 4) + (y^2 - 6y + 9) = -4 + 4 + 9$.',
              'Factorizamos: $(x + 2)^2 + (y - 3)^2 = 9$, así que $C(-2, 3)$ y $r = 3$.'
            ],
            result: 'Centro $C(-2, 3)$ y radio $r = 3$'
          },
          {
            title: 'Detectar una circunferencia imaginaria o degenerada',
            problem: 'Clasifica la ecuación $x^2 + y^2 - 6x + 4y + 15 = 0$.',
            steps: [
              'Agrupamos: $(x^2 - 6x + 9) + (y^2 + 4y + 4) = -15 + 9 + 4$.',
              'Simplificamos el lado derecho: $(x - 3)^2 + (y + 2)^2 = -2$.',
              'Como una suma de cuadrados reales nunca es negativa, el lugar geométrico es el conjunto vacío en $\\mathbb{R}^2$.'
            ],
            result: 'Conjunto vacío (no tiene gráfica real)'
          }
        ],
        tags: ['geometria-analitica', 'circunferencia', 'tcp']
      },
      {
        id: 'circunferencia-tres-puntos',
        badge: 'Forma 3 · Tres puntos no colineales',
        title: 'Sistema lineal $3 \\times 3$ en $(D, E, F)$ o intersección de mediatrices',
        when: 'Cuando te dan tres puntos por donde pasa la circunferencia (circunferencia circunscrita a un triángulo).',
        idea: 'Sustituye los tres puntos en $x^2 + y^2 + Dx + Ey + F = 0$ para resolver un sistema lineal en $D, E, F$, o bien intersecta dos mediatrices para hallar el circuncentro.',
        simple: 'Tres puntos no alineados fijan una única circunferencia: puedes enchufarlos en la forma general y resolver un sistema de 3 ecuaciones, o cruzar dos mediatrices.',
        steps: [
          'Sustituye cada punto $(x_i, y_i)$ en $Dx + Ey + F = -(x^2 + y^2)$ para formar tres ecuaciones lineales.',
          'Resuelve el sistema $3 \\times 3$ por reducción o sustitución para hallar $D, E, F$.',
          'Escribe la ecuación general y verifica que los tres puntos la satisfacen.'
        ],
        miniExample: 'Por $(0, 0)$, $(4, 0)$ y $(0, 6)$: $F = 0$, $4D = -16 \\implies D = -4$, $6E = -36 \\implies E = -6$, dando $x^2 + y^2 - 4x - 6y = 0$.',
        moreExamples: [
          {
            title: 'Circunferencia por tres puntos mediante sistema lineal',
            problem: 'Halla la circunferencia que pasa por $A(1, 0)$, $B(5, 0)$ y $C(1, 4)$.',
            steps: [
              'Sustituimos en $Dx + Ey + F = -(x^2 + y^2)$: $D + F = -1$; $5D + F = -25$; $D + 4E + F = -17$.',
              'Restando la primera a la segunda: $4D = -24 \\implies D = -6$, de donde $F = 5$.',
              'Restando la primera a la tercera: $4E = -16 \\implies E = -4$, quedando $x^2 + y^2 - 6x - 4y + 5 = 0$.'
            ],
            result: '$x^2 + y^2 - 6x - 4y + 5 = 0$'
          },
          {
            title: 'Mismo problema usando intersección de mediatrices',
            problem: 'Halla el centro y radio de la circunferencia por $A(1, 0)$, $B(5, 0)$ y $C(1, 4)$ con mediatrices.',
            steps: [
              'La mediatriz del segmento horizontal $AB$ es la recta vertical $x = \\frac{1 + 5}{2} = 3$.',
              'La mediatriz del segmento vertical $AC$ es la recta horizontal $y = \\frac{0 + 4}{2} = 2$.',
              'El circuncentro es $C(3, 2)$ y el radio al cuadrado es $(3 - 1)^2 + (2 - 0)^2 = 8$, luego $(x - 3)^2 + (y - 2)^2 = 8$.'
            ],
            result: '$(x - 3)^2 + (y - 2)^2 = 8$'
          }
        ],
        tags: ['geometria-analitica', 'circunferencia', 'sistema-lineal', 'mediatriz']
      },
      {
        id: 'tangente-y-normal-circunferencia',
        badge: 'Forma 4 · Tangentes y normales',
        title: 'Tangente en un punto, con pendiente dada o desde punto exterior',
        when: 'Para construir rectas tangentes o normales a una circunferencia en cualquiera de los tres casos clásicos.',
        idea: 'Si $P_0$ está en la curva usa desdoblamiento o perpendicularidad al radio; si dan pendiente $m$ o un punto exterior, impón $d(C, L) = r$.',
        simple: 'Punto sobre el círculo: desdobla la ecuación. Punto afuera o pendiente dada: exige que la distancia del centro a la recta sea igual al radio $r$.',
        steps: [
          'Comprueba si el punto $P_0$ pertenece a la circunferencia o es exterior.',
          'Si pertenece, aplica $(x_0 - h)(x - h) + (y_0 - k)(y - k) = r^2$ (y la normal pasa por $C$ y $P_0$).',
          'Si $P_0$ es exterior o dan $m$, escribe la familia de rectas e impón $d(C, L) = r$ para despejar el parámetro.'
        ],
        miniExample: 'Tangente a $x^2 + y^2 = 25$ en $(3, -4)$: por desdoblamiento, $3x - 4y = 25$.',
        moreExamples: [
          {
            title: 'Tangentes con pendiente conocida',
            problem: 'Halla las rectas tangentes a $x^2 + y^2 = 20$ que tienen pendiente $m = 2$.',
            steps: [
              'Planteamos la familia $y = 2x + b \\implies 2x - y + b = 0$.',
              'Imponemos $d(O, L) = r = \\sqrt{20}$: $\\frac{|b|}{\\sqrt{2^2 + (-1)^2}} = \\sqrt{20} \\implies \\frac{|b|}{\\sqrt{5}} = 2\\sqrt{5}$.',
              'Obtenemos $|b| = 10 \\implies b = \\pm 10$.'
            ],
            result: '$y = 2x + 10$ y $y = 2x - 10$'
          },
          {
            title: 'Recta normal en un punto de contacto',
            problem: 'Encuentra la tangente y la normal a $(x - 2)^2 + (y + 1)^2 = 13$ en $P_0(5, 1)$.',
            steps: [
              'Verificamos pertenencia: $(5 - 2)^2 + (1 + 1)^2 = 9 + 4 = 13$.',
              'Tangente por desdoblamiento: $(5 - 2)(x - 2) + (1 + 1)(y + 1) = 13 \\implies 3x + 2y - 17 = 0$.',
              'La normal une $C(2, -1)$ con $P_0(5, 1)$: $m_N = \\frac{2}{3} \\implies y - 1 = \\frac{2}{3}(x - 5) \\implies 2x - 3y - 7 = 0$.'
            ],
            result: 'Tangente: $3x + 2y - 17 = 0$; Normal: $2x - 3y - 7 = 0$'
          }
        ],
        tags: ['geometria-analitica', 'tangente', 'normal', 'circunferencia']
      },
      {
        id: 'familias-eje-radical',
        badge: 'Forma 5 · Familias y eje radical',
        title: 'Potencia de un punto, eje radical $C_1 - C_2 = 0$ y haces',
        when: 'Para hallar la longitud de tangentes externas, la cuerda común de dos circunferencias o una circunferencia que pasa por $C_1 \\cap C_2$.',
        idea: 'Normaliza $C_1$ y $C_2$ con coeficientes unitarios en $x^2, y^2$; su diferencia da el eje radical y $C_1 + kC_2 = 0$ genera la familia.',
        simple: 'Restar las dos ecuaciones normalizadas te regala la recta que pasa por los cortes de las circunferencias; sumarlas con $k$ crea todas las circunferencias que pasan por esos mismos cortes.',
        steps: [
          'Normaliza ambas circunferencias para que inicien con $x^2 + y^2$.',
          'Resta $C_1 - C_2 = 0$ para obtener el eje radical (o cuerda común si se intersectan).',
          'Para una circunferencia que pase por $C_1 \\cap C_2$ y cumpla una condición extra, usa $C_1 + kC_2 = 0$ (o $C_1 + k L_{\\text{rad}} = 0$) y despeja $k$.'
        ],
        miniExample: 'Eje radical de $x^2+y^2-4x=0$ y $x^2+y^2-6y+2=0$: restando queda $-4x + 6y - 2 = 0 \\implies 2x - 3y + 1 = 0$.',
        moreExamples: [
          {
            title: 'Longitud del segmento tangente desde un punto externo',
            problem: 'Calcula la longitud de la tangente trazada desde $P(6, 5)$ a $x^2 + y^2 - 4x - 2y - 4 = 0$.',
            steps: [
              'Como los coeficientes de $x^2$ e $y^2$ son $1$, evaluamos la potencia en $P(6, 5)$: $t^2 = 6^2 + 5^2 - 4(6) - 2(5) - 4$.',
              'Operamos: $t^2 = 36 + 25 - 24 - 10 - 4 = 23$.',
              'Extraemos raíz cuadrada: $t = \\sqrt{23}$.'
            ],
            result: '$t = \\sqrt{23}$'
          },
          {
            title: 'Circunferencia de una familia que pasa por un punto dado',
            problem: 'Halla la circunferencia que pasa por los cortes de $C_1: x^2 + y^2 - 2x - 4 = 0$ y $C_2: x^2 + y^2 - 4y - 4 = 0$ y por el punto $Q(1, 1)$.',
            steps: [
              'Planteamos la familia $C_1 + k C_2 = 0$: $(x^2 + y^2 - 2x - 4) + k(x^2 + y^2 - 4y - 4) = 0$.',
              'Sustituimos $Q(1, 1)$: $(1 + 1 - 2 - 4) + k(1 + 1 - 4 - 4) = 0 \\implies -4 - 6k = 0 \\implies k = -\\frac{2}{3}$.',
              'Reemplazamos $k = -\\frac{2}{3}$ y multiplicamos por $3$: $x^2 + y^2 - 6x + 8y - 4 = 0$.'
            ],
            result: '$x^2 + y^2 - 6x + 8y - 4 = 0$'
          }
        ],
        tags: ['geometria-analitica', 'potencia', 'eje-radical', 'familias']
      }
    ],
    examples: [
      {
        title: 'Centro, radio y análisis completo desde la forma general',
        difficulty: 'basico',
        problem: 'Determina el centro, el radio, el área del círculo encerrado y las intersecciones con el eje $x$ de la circunferencia $2x^2 + 2y^2 - 12x + 16y + 18 = 0$.',
        simple: 'Primero dividimos toda la ecuación entre $2$ para limpiar los cuadrados, completamos cuadrados en $x$ y en $y$ para leer el centro $(3, -4)$ y el radio $4$, y luego ponemos $y = 0$ para hallar los cortes con el eje $x$.',
        methodId: 'forma-general-completar-cuadrados',
        steps: [
          {
            title: 'Dividir toda la ecuación entre 2 para normalizar los términos cuadráticos',
            math: 'x^2 + y^2 - 6x + 8y + 9 = 0',
            reason: 'El método de completar cuadrados y las fórmulas de D, E, F requieren coeficientes iguales a 1 en x² e y².'
          },
          {
            title: 'Agrupar variables y completar el trinomio cuadrado perfecto en x e y',
            math: '(x^2 - 6x + 9) + (y^2 + 8y + 16) = -9 + 9 + 16',
            reason: 'Sumamos (-6/2)² = 9 y (8/2)² = 16 en ambos miembros para mantener la igualdad.'
          },
          {
            title: 'Escribir en forma ordinaria y leer centro, radio y área',
            math: '(x - 3)^2 + (y + 4)^2 = 16 \\implies C(3, -4), \\quad r = \\sqrt{16} = 4, \\quad A = \\pi r^2 = 16\\pi',
            reason: 'Comparando con (x - h)² + (y - k)² = r² obtenemos h = 3, k = -4 y r = 4.'
          },
          {
            title: 'Hallar las intersecciones con el eje x haciendo y = 0',
            math: '(x - 3)^2 + (0 + 4)^2 = 16 \\implies (x - 3)^2 = 0 \\implies x = 3',
            reason: 'Existe una única intersección en (3, 0), lo que demuestra que la circunferencia es tangente al eje x.'
          }
        ],
        finalAnswer: 'Centro $C(3, -4)$, radio $r = 4$, área $16\\pi$, tangente al eje $x$ en $(3, 0)$',
        alternativeMethods: [
          {
            methodId: 'forma-ordinaria-centro-radio',
            badge: 'Método 2 · Fórmulas directas de $D, E, F$',
            title: 'Aplicar $h = -\\frac{D}{2}$, $k = -\\frac{E}{2}$ y $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F}$',
            when: 'Ideal para extraer centro y radio rápidamente sin escribir el TCP completo.',
            simple: 'Divides entre $2$, lees $D = -6, E = 8, F = 9$ y aplicas las fórmulas directas.',
            steps: [
              'Tras dividir entre $2$, identificamos $D = -6$, $E = 8$ y $F = 9$.',
              'Centro: $h = -\\frac{-6}{2} = 3$, $k = -\\frac{8}{2} = -4$.',
              'Radio: $r = \\frac{1}{2}\\sqrt{(-6)^2 + 8^2 - 4(9)} = \\frac{1}{2}\\sqrt{36 + 64 - 36} = \\frac{1}{2}(8) = 4$.'
            ],
            result: '$C(3, -4)$, $r = 4$'
          },
          {
            methodId: 'tangente-y-normal-circunferencia',
            badge: 'Método 3 · Verificación de tangencia al eje $x$',
            title: 'Comprobar $d(C, \\text{eje } x) = |k| = r$',
            when: 'Permite detectar tangencia con los ejes coordenados sin resolver cuadráticas.',
            simple: 'La distancia de un centro $(h, k)$ al eje $x$ es $|k|$; si coincide con el radio $r$, el círculo toca justo en $(h, 0)$.',
            steps: [
              'Con $C(3, -4)$, la distancia al eje $x$ ($y = 0$) es $|k| = |-4| = 4$.',
              'Como $d(C, \\text{eje } x) = 4 = r$, la circunferencia es tangente al eje $x$.',
              'El punto de tangencia es la proyección vertical del centro sobre el eje $x$: $(h, 0) = (3, 0)$.'
            ],
            result: 'Tangente al eje $x$ en $(3, 0)$'
          }
        ]
      },
      {
        title: 'Circunferencia que pasa por tres puntos no colineales',
        difficulty: 'intermedio',
        problem: 'Determina la ecuación general y ordinaria de la circunferencia que pasa por los puntos $A(2, 3)$, $B(6, 3)$ y $C(6, -1)$.',
        simple: 'Sustituimos los tres puntos en $x^2 + y^2 + Dx + Ey + F = 0$ para resolver un sistema sencillo en $D, E, F$, y luego completamos cuadrados.',
        methodId: 'circunferencia-tres-puntos',
        steps: [
          {
            title: 'Sustituir los tres puntos en x² + y² + Dx + Ey + F = 0',
            math: '\\begin{cases} 2D + 3E + F = -13 & (1) \\\\ 6D + 3E + F = -45 & (2) \\\\ 6D - E + F = -37 & (3) \\end{cases}',
            reason: 'Cada punto genera una ecuación lineal en las incógnitas D, E y F (4+9=13, 36+9=45, 36+1=37).'
          },
          {
            title: 'Restar la ecuación (1) a la (2) para despejar D',
            math: '(6D + 3E + F) - (2D + 3E + F) = -45 - (-13) \\implies 4D = -32 \\implies D = -8',
            reason: 'Las incógnitas E y F se cancelan simultáneamente.'
          },
          {
            title: 'Restar la ecuación (3) a la (2) para despejar E',
            math: '(6D + 3E + F) - (6D - E + F) = -45 - (-37) \\implies 4E = -8 \\implies E = -2',
            reason: 'Las incógnitas D y F se cancelan simultáneamente.'
          },
          {
            title: 'Hallar F en (1) y expresar en forma general y ordinaria',
            math: '2(-8) + 3(-2) + F = -13 \\implies F = 9 \\implies x^2 + y^2 - 8x - 2y + 9 = 0 \\iff (x - 4)^2 + (y - 1)^2 = 8',
            reason: 'Completando cuadrados: (x - 4)² + (y - 1)² = -9 + 16 + 1 = 8, centro (4, 1) y radio r = 2√2.'
          }
        ],
        finalAnswer: '$x^2 + y^2 - 8x - 2y + 9 = 0$, o $(x - 4)^2 + (y - 1)^2 = 8$',
        alternativeMethods: [
          {
            methodId: 'forma-ordinaria-centro-radio',
            badge: 'Método 2 · Teorema de Tales (Triángulo rectángulo)',
            title: 'Reconocer que $\\triangle ABC$ es rectángulo en $B(6, 3)$',
            when: 'Cuando dos lados del triángulo son perpendiculares, la hipotenusa es automáticamente un diámetro.',
            simple: 'El segmento $AB$ es horizontal y $BC$ es vertical, así que forman $90^\\circ$ en $B$; el centro es el punto medio de $AC$.',
            steps: [
              '$AB$ está sobre $y = 3$ y $BC$ sobre $x = 6$, luego $\\angle B = 90^\\circ$ y $AC$ es un diámetro.',
              'El centro es el punto medio de $A(2, 3)$ y $C(6, -1)$: $O = \\left(\\frac{2+6}{2}, \\frac{3-1}{2}\\right) = (4, 1)$.',
              'El radio al cuadrado es $r^2 = d(O, A)^2 = (4 - 2)^2 + (1 - 3)^2 = 4 + 4 = 8$.'
            ],
            result: '$(x - 4)^2 + (y - 1)^2 = 8$'
          },
          {
            methodId: 'forma-general-completar-cuadrados',
            badge: 'Método 3 · Intersección de dos mediatrices',
            title: 'Cruzar la mediatriz de $AB$ con la mediatriz de $BC$',
            when: 'Método geométrico general válido para cualquier terna de puntos no colineales.',
            simple: 'El centro equidista de los tres puntos, así que vive exactamente donde se cruzan las mediatrices de dos cuerdas.',
            steps: [
              'Mediatriz de $AB$ (horizontal entre $x=2$ y $x=6$): $x = 4$.',
              'Mediatriz de $BC$ (vertical entre $y=-1$ y $y=3$): $y = 1$.',
              'Intersección: $O(4, 1)$ y $r^2 = (6 - 4)^2 + (3 - 1)^2 = 8$, dando $(x - 4)^2 + (y - 1)^2 = 8$.'
            ],
            result: '$(x - 4)^2 + (y - 1)^2 = 8$'
          }
        ]
      },
      {
        title: 'Rectas tangentes desde un punto exterior a una circunferencia',
        difficulty: 'avanzado',
        problem: 'Encuentra las ecuaciones de las dos rectas tangentes a la circunferencia $x^2 + y^2 = 5$ trazadas desde el punto exterior $P(3, 1)$.',
        simple: 'Escribimos todas las rectas que pasan por $(3, 1)$ con pendiente desconocida $m$ y exigimos que la distancia desde el centro $(0, 0)$ hasta la recta mida exactamente $\\sqrt{5}$.',
        methodId: 'tangente-y-normal-circunferencia',
        steps: [
          {
            title: 'Verificar que P(3, 1) es exterior y plantear el haz de rectas por P',
            math: '3^2 + 1^2 = 10 > 5 \\quad ; \\quad y - 1 = m(x - 3) \\implies mx - y + (1 - 3m) = 0',
            reason: 'Al ser 10 > 5, el punto es exterior y existen exactamente dos rectas tangentes.'
          },
          {
            title: 'Imponer la condición de tangencia d(O, L) = r = √5',
            math: '\\frac{|m(0) - (0) + (1 - 3m)|}{\\sqrt{m^2 + 1}} = \\sqrt{5} \\implies |1 - 3m| = \\sqrt{5(m^2 + 1)}',
            reason: 'La distancia perpendicular del centro (0, 0) a toda recta tangente es igual al radio.'
          },
          {
            title: 'Elevar al cuadrado y resolver la ecuación cuadrática en m',
            math: '(1 - 3m)^2 = 5m^2 + 5 \\implies 1 - 6m + 9m^2 = 5m^2 + 5 \\implies 4m^2 - 6m - 4 = 0 \\implies 2m^2 - 3m - 2 = 0',
            reason: 'Se simplifica dividiendo entre 2 para factorizar cómodamente.'
          },
          {
            title: 'Factorizar y construir ambas rectas tangentes',
            math: '(2m + 1)(m - 2) = 0 \\implies m_1 = -\\frac{1}{2},\\; m_2 = 2 \\implies x + 2y - 5 = 0 \\quad \\text{y} \\quad 2x - y - 5 = 0',
            reason: 'Sustituimos cada pendiente en y - 1 = m(x - 3) y escribimos en forma general.'
          }
        ],
        finalAnswer: '$x + 2y - 5 = 0$ y $2x - y - 5 = 0$',
        alternativeMethods: [
          {
            methodId: 'forma-ordinaria-centro-radio',
            badge: 'Método 2 · Discriminante $\\Delta = 0$',
            title: 'Sustituir $y = mx + (1 - 3m)$ en $x^2 + y^2 = 5$ e imponer $\\Delta = 0$',
            when: 'Enfoque puramente algebraico sin usar la fórmula de distancia punto-recta.',
            simple: 'Reemplazamos $y$ en el círculo y pedimos que la cuadrática en $x$ tenga una única raíz doble.',
            steps: [
              'Sustituyendo $y = mx + b$ (con $b = 1 - 3m$) en $x^2 + y^2 = 5$: $(1 + m^2)x^2 + 2mbx + (b^2 - 5) = 0$.',
              'La condición $\\Delta/4 = m^2b^2 - (1 + m^2)(b^2 - 5) = 0$ se simplifica a $b^2 = 5(1 + m^2)$.',
              'Como $b = 1 - 3m$, resulta $(1 - 3m)^2 = 5 + 5m^2 \\implies (2m + 1)(m - 2) = 0$, dando las mismas tangentes.'
            ],
            result: '$x + 2y - 5 = 0$ y $2x - y - 5 = 0$'
          },
          {
            methodId: 'familias-eje-radical',
            badge: 'Método 3 · Recta polar de los puntos de tangencia',
            title: 'Intersectar la polar $3x + y = 5$ con $x^2 + y^2 = 5$',
            when: 'Encuentra los puntos exactos de contacto $T_1$ y $T_2$ de forma rapidísima.',
            simple: 'La ecuación desdoblada con el punto externo $(3, 1)$ da la cuerda que une ambos puntos de tangencia.',
            steps: [
              'Escribimos la polar de $P(3, 1)$ respecto a $x^2 + y^2 = 5$: $3x + y = 5 \\implies y = 5 - 3x$.',
              'Intersectamos con $x^2 + y^2 = 5$: $x^2 + (5 - 3x)^2 = 5 \\implies 10x^2 - 30x + 20 = 0 \\implies (x - 1)(x - 2) = 0$.',
              'Los puntos de contacto son $T_1(1, 2)$ y $T_2(2, -1)$; desdoblando cada uno se obtienen $x + 2y = 5$ y $2x - y = 5$.'
            ],
            result: '$x + 2y - 5 = 0$ y $2x - y - 5 = 0$'
          }
        ]
      },
      {
        title: 'Eje radical, cuerda común y familia de circunferencias',
        difficulty: 'avanzado',
        problem: 'Dadas las circunferencias $C_1: x^2 + y^2 - 6x - 2y + 6 = 0$ y $C_2: x^2 + y^2 - 2x - 6y + 6 = 0$, determina la ecuación de su eje radical y la circunferencia que pasa por sus puntos de intersección y por el punto $Q(0, 2)$.',
        simple: 'Restamos $C_1 - C_2 = 0$ para sacar el eje radical ($y = x$), y luego enchufamos $Q(0, 2)$ en la familia $C_1 + k C_2 = 0$ para descubrir qué valor de $k$ produce la circunferencia buscada.',
        methodId: 'familias-eje-radical',
        steps: [
          {
            title: 'Restar C₁ - C₂ = 0 para hallar el eje radical',
            math: '(x^2 + y^2 - 6x - 2y + 6) - (x^2 + y^2 - 2x - 6y + 6) = 0 \\implies -4x + 4y = 0 \\implies y = x',
            reason: 'Al tener coeficientes 1 en x² e y², la resta cancela los términos cuadráticos y deja el eje radical.'
          },
          {
            title: 'Comprobar los puntos de intersección sobre el eje radical',
            math: 'y = x \\text{ en } C_1 \\implies 2x^2 - 8x + 6 = 0 \\implies (x - 1)(x - 3) = 0 \\implies P_1(1, 1),\\; P_2(3, 3)',
            reason: 'Existen dos puntos reales de intersección, por lo que el eje radical contiene la cuerda común P₁P₂.'
          },
          {
            title: 'Imponer que Q(0, 2) pertenezca a la familia C₁ + k C₂ = 0',
            math: '(0 + 4 - 0 - 4 + 6) + k(0 + 4 - 0 - 12 + 6) = 0 \\implies 6 - 2k = 0 \\implies k = 3',
            reason: 'Como Q(0, 2) no está sobre y = x, obtenemos un valor k ≠ -1 que define una circunferencia real.'
          },
          {
            title: 'Sustituir k = 3 en C₁ + k C₂ = 0 y dividir entre 4',
            math: '(x^2 + y^2 - 6x - 2y + 6) + 3(x^2 + y^2 - 2x - 6y + 6) = 0 \\implies 4x^2 + 4y^2 - 12x - 20y + 24 = 0 \\implies x^2 + y^2 - 3x - 5y + 6 = 0',
            reason: 'Se simplifica dividiendo entre 1 + k = 4 para dejarla en forma general normalizada.'
          }
        ],
        finalAnswer: 'Eje radical: $y = x$; circunferencia buscada: $x^2 + y^2 - 3x - 5y + 6 = 0$',
        alternativeMethods: [
          {
            methodId: 'circunferencia-tres-puntos',
            badge: 'Método 2 · Familia usando el eje radical $C_1 + \\lambda L_{\\text{rad}} = 0$',
            title: 'Formar la familia con $C_1$ y el eje radical $x - y = 0$',
            when: 'Ahorra multiplicar polinomios cuadráticos completos y evita el caso degenerado $k = -1$.',
            simple: 'Sumar $\\lambda$ veces el eje radical a $C_1$ deja intactos $x^2 + y^2$ y hace las cuentas mucho más cortas.',
            steps: [
              'Planteamos $(x^2 + y^2 - 6x - 2y + 6) + \\lambda(x - y) = 0$.',
              'Sustituimos $Q(0, 2)$: $(0 + 4 - 0 - 4 + 6) + \\lambda(0 - 2) = 0 \\implies 6 - 2\\lambda = 0 \\implies \\lambda = 3$.',
              'Reemplazando $\\lambda = 3$: $x^2 + y^2 - 6x - 2y + 6 + 3x - 3y = 0 \\implies x^2 + y^2 - 3x - 5y + 6 = 0$.'
            ],
            result: '$x^2 + y^2 - 3x - 5y + 6 = 0$'
          },
          {
            methodId: 'forma-general-completar-cuadrados',
            badge: 'Método 3 · Verificar ortogonalidad eje radical–línea de centros',
            title: 'Hallar ambos centros y confirmar que $y = x$ es perpendicular a $O_1O_2$',
            when: 'Asegura que el eje radical obtenido es geométricamente consistente.',
            simple: 'Calculamos los centros $(3, 1)$ y $(1, 3)$ y verificamos que la recta que los une tiene pendiente $-1$, perpendicular a $y = x$.',
            steps: [
              'De $C_1$: $(x - 3)^2 + (y - 1)^2 = 4$, centro $O_1(3, 1)$ y radio $r_1 = 2$.',
              'De $C_2$: $(x - 1)^2 + (y - 3)^2 = 4$, centro $O_2(1, 3)$ y radio $r_2 = 2$.',
              'Pendiente de $O_1O_2$: $m = \\frac{3 - 1}{1 - 3} = -1$, perpendicular a la pendiente $1$ del eje radical $y = x$.'
            ],
            result: 'Eje radical $y = x$ perpendicular a $O_1O_2$'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Olvidar cambiar el signo al leer el centro $(h, k)$',
        wrong: 'Leer el centro de $(x - 3)^2 + (y + 5)^2 = 16$ como $(-3, 5)$ y el radio como $16$.',
        right: 'Identificar $(x - 3)^2 + (y - (-5))^2 = 4^2$, por lo que el centro es $C(3, -5)$ y el radio es $r = 4$.',
        advice: 'Iguala cada paréntesis a cero para hallar el centro sin equivocarte de signo, y extrae siempre la raíz cuadrada al lado derecho.',
        explanation: 'Iguala cada paréntesis a cero para hallar el centro sin equivocarte de signo, y extrae siempre la raíz cuadrada al lado derecho.',
        simple: 'Pregúntate qué número hace cero a $(x - 3)$ (es $3$) y cuál hace cero a $(y + 5)$ (es $-5$); y nunca olvides sacar raíz cuadrada para el radio.',
        methodId: 'forma-ordinaria-centro-radio'
      },
      {
        title: 'Aplicar $h = -D/2$ sin dividir antes por el coeficiente de $x^2$ e $y^2$',
        wrong: 'En $2x^2 + 2y^2 - 8x + 4y - 10 = 0$, tomar $D = -8$ y concluir $h = 4$.',
        right: 'Dividir primero toda la ecuación entre $2$ para obtener $x^2 + y^2 - 4x + 2y - 5 = 0$, de donde $h = 2$ y $k = -1$.',
        advice: 'Las fórmulas $C(-D/2, -E/2)$, $r$, potencia y eje radical exigen que el coeficiente de $x^2$ e $y^2$ sea exactamente $1$.',
        explanation: 'Las fórmulas $C(-D/2, -E/2)$, $r$, potencia y eje radical exigen que el coeficiente de $x^2$ e $y^2$ sea exactamente $1$.',
        simple: 'Antes de usar cualquier atajo de la forma general, deja $x^2 + y^2$ limpios con coeficiente $1$.',
        methodId: 'forma-general-completar-cuadrados'
      },
      {
        title: 'Usar la regla del desdoblamiento con un punto que NO está en la circunferencia',
        wrong: 'Si $P_0(3, 1)$ es exterior a $x^2 + y^2 = 5$, escribir $3x + y = 5$ creyendo que es una recta tangente.',
        right: 'Comprobar primero si $P_0$ pertenece a la curva; si es exterior, $3x + y = 5$ es la recta polar que pasa por los dos puntos de contacto, no una tangente.',
        advice: 'Para puntos exteriores, aplica $d(C, L) = r$ sobre el haz $y - y_0 = m(x - x_0)$ para obtener las dos rectas tangentes.',
        explanation: 'Para puntos exteriores, aplica $d(C, L) = r$ sobre el haz $y - y_0 = m(x - x_0)$ para obtener las dos rectas tangentes.',
        simple: 'El desdoblamiento da la tangente solo cuando el punto toca el círculo; si está afuera, esa recta corta el círculo en los dos puntos donde tocan las verdaderas tangentes.',
        methodId: 'tangente-y-normal-circunferencia'
      }
    ],
    exercises: [
      {
        id: 'ga-2-ex1',
        level: 'basico',
        statement: 'Determina el radio $r$ de la circunferencia cuya ecuación general es $x^2 + y^2 - 6x + 8y - 11 = 0$.',
        answer: '6',
        alternatives: ['6', 'r = 6'],
        placeholder: 'Radio r...',
        whyCorrect: 'Completando cuadrados: $(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16 = 36$, por lo tanto $r = \\sqrt{36} = 6$.',
        reviewTip: 'No olvides pasar $-11$ sumando al lado derecho antes de sumar $9$ y $16$, y saca la raíz cuadrada al final.',
        hints: [
          'Agrupa $(x^2 - 6x) + (y^2 + 8y) = 11$.',
          'Suma $(-6/2)^2 = 9$ y $(8/2)^2 = 16$ en ambos lados.',
          'Obtienes $r^2 = 11 + 9 + 16 = 36$; calcula $r = \\sqrt{36}$.'
        ],
        solutionSteps: [
          'Agrupamos términos: $(x^2 - 6x) + (y^2 + 8y) = 11$.',
          'Completamos cuadrados: $(x - 3)^2 + (y + 4)^2 = 11 + 9 + 16 = 36$.',
          'Extraemos raíz cuadrada: $r = \\sqrt{36} = 6$.'
        ],
        methodId: 'forma-general-completar-cuadrados',
        hintsByMethod: {
          'forma-general-completar-cuadrados': [
            'Agrupa $(x^2 - 6x) + (y^2 + 8y) = 11$.',
            'Suma $(-6/2)^2 = 9$ y $(8/2)^2 = 16$ en ambos lados.',
            'Obtienes $r^2 = 11 + 9 + 16 = 36$; calcula $r = \\sqrt{36}$.'
          ],
          'forma-ordinaria-centro-radio': [
            'Identifica $D = -6$, $E = 8$ y $F = -11$.',
            'Usa $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F} = \\frac{1}{2}\\sqrt{36 + 64 + 44}$.',
            'Calcula $\\frac{1}{2}\\sqrt{144} = \\frac{12}{2} = 6$.'
          ]
        }
      },
      {
        id: 'ga-2-ex2',
        level: 'basico',
        statement: 'Una circunferencia tiene centro en $C(2, -3)$ y pasa por el punto $P(5, 1)$. Calcula el valor exacto de $r^2$ en su ecuación ordinaria $(x - 2)^2 + (y + 3)^2 = r^2$.',
        answer: '25',
        alternatives: ['25'],
        placeholder: 'Valor de r²...',
        whyCorrect: '$r^2 = (5 - 2)^2 + (1 - (-3))^2 = 3^2 + 4^2 = 9 + 16 = 25$.',
        reviewTip: 'Cuida el doble signo en $1 - (-3) = 4$, y recuerda que el enunciado pide $r^2$, no $r$.',
        hints: [
          'El radio al cuadrado es la distancia al cuadrado entre $C(2, -3)$ y $P(5, 1)$.',
          'Calcula $\\Delta x = 5 - 2 = 3$ y $\\Delta y = 1 - (-3) = 4$.',
          'Suma $r^2 = 3^2 + 4^2$.'
        ],
        solutionSteps: [
          'Sustituimos el punto $P(5, 1)$ en $(x - 2)^2 + (y + 3)^2 = r^2$.',
          'Calculamos $(5 - 2)^2 + (1 + 3)^2 = 3^2 + 4^2$.',
          'Obtenemos $r^2 = 9 + 16 = 25$.'
        ],
        methodId: 'forma-ordinaria-centro-radio',
        hintsByMethod: {
          'forma-ordinaria-centro-radio': [
            'El radio al cuadrado es la distancia al cuadrado entre $C(2, -3)$ y $P(5, 1)$.',
            'Calcula $\\Delta x = 5 - 2 = 3$ y $\\Delta y = 1 - (-3) = 4$.',
            'Suma $r^2 = 3^2 + 4^2$.'
          ],
          'forma-general-completar-cuadrados': [
            'Reconoce la terna pitagórica $3$-$4$-$5$ entre el centro y el punto de paso.',
            'Como $r = 5$, eleva al cuadrado.',
            'Obtienes $r^2 = 25$.'
          ]
        }
      },
      {
        id: 'ga-2-ex3',
        level: 'intermedio',
        statement: 'Una circunferencia tiene centro en $C(4, 2)$ y es tangente a la recta $3x + 4y - 5 = 0$. ¿Cuál es el valor exacto de su radio $r$?',
        answer: '3',
        alternatives: ['3', 'r = 3'],
        placeholder: 'Radio r...',
        whyCorrect: 'El radio es la distancia perpendicular del centro a la tangente: $r = \\frac{|3(4) + 4(2) - 5|}{\\sqrt{3^2 + 4^2}} = \\frac{|12 + 8 - 5|}{5} = \\frac{15}{5} = 3$.',
        reviewTip: 'Usa la fórmula de distancia punto-recta evaluando en el centro $(4, 2)$.',
        hints: [
          'La condición de tangencia establece que $r = d(C, L)$.',
          'Evalúa el numerador: $|3(4) + 4(2) - 5| = |12 + 8 - 5| = 15$.',
          'Divide entre $\\sqrt{3^2 + 4^2} = 5$.'
        ],
        solutionSteps: [
          'Aplicamos $r = \\frac{|Ah + Bk + C_0|}{\\sqrt{A^2 + B^2}}$ con $C(4, 2)$ y $3x + 4y - 5 = 0$.',
          'Calculamos $r = \\frac{|3(4) + 4(2) - 5|}{\\sqrt{9 + 16}} = \\frac{15}{5}$.',
          'Concluimos $r = 3$.'
        ],
        methodId: 'tangente-y-normal-circunferencia',
        hintsByMethod: {
          'tangente-y-normal-circunferencia': [
            'La condición de tangencia establece que $r = d(C, L)$.',
            'Evalúa el numerador: $|3(4) + 4(2) - 5| = |12 + 8 - 5| = 15$.',
            'Divide entre $\\sqrt{3^2 + 4^2} = 5$.'
          ],
          'forma-ordinaria-centro-radio': [
            'Traza la recta normal por $(4, 2)$ con dirección $(3, 4)$: $(4 + 3t, 2 + 4t)$.',
            'Sustituye en $3x + 4y - 5 = 0$: $25t + 15 = 0 \\implies t = -\\frac{3}{5}$.',
            'El radio mide $|t|\\sqrt{3^2 + 4^2} = \\frac{3}{5}(5) = 3$.'
          ]
        }
      },
      {
        id: 'ga-2-ex4',
        level: 'intermedio',
        statement: 'Calcula la pendiente $m_T$ de la recta tangente a la circunferencia $(x - 1)^2 + (y + 2)^2 = 25$ en el punto de contacto $P(4, 2)$.',
        answer: '-3/4',
        alternatives: ['-3/4', '-0.75', '-\\frac{3}{4}'],
        placeholder: 'Ej: -3/4',
        whyCorrect: 'El radio desde $C(1, -2)$ hasta $P(4, 2)$ tiene pendiente $m_r = \\frac{2 - (-2)}{4 - 1} = \\frac{4}{3}$; como la tangente es perpendicular al radio, $m_T = -\\frac{3}{4}$.',
        reviewTip: 'Calcula primero la pendiente del radio $CP$ y luego toma su recíproco negativo.',
        hints: [
          'Identifica el centro $C(1, -2)$ y el punto de tangencia $P(4, 2)$.',
          'Calcula la pendiente del radio: $m_r = \\frac{2 - (-2)}{4 - 1} = \\frac{4}{3}$.',
          'Aplica perpendicularidad: $m_T = -\\frac{1}{m_r}$.'
        ],
        solutionSteps: [
          'Leemos el centro $C(1, -2)$ de la ecuación ordinaria.',
          'Calculamos la pendiente radial: $m_r = \\frac{2 - (-2)}{4 - 1} = \\frac{4}{3}$.',
          'Por perpendicularidad entre radio y tangente: $m_T = -\\frac{3}{4}$.'
        ],
        methodId: 'tangente-y-normal-circunferencia',
        hintsByMethod: {
          'tangente-y-normal-circunferencia': [
            'Identifica el centro $C(1, -2)$ y el punto de tangencia $P(4, 2)$.',
            'Calcula la pendiente del radio: $m_r = \\frac{2 - (-2)}{4 - 1} = \\frac{4}{3}$.',
            'Aplica perpendicularidad: $m_T = -\\frac{1}{m_r}$.'
          ],
          'forma-ordinaria-centro-radio': [
            'Usa la regla del desdoblamiento: $(4 - 1)(x - 1) + (2 + 2)(y + 2) = 25$.',
            'Queda $3(x - 1) + 4(y + 2) = 25 \\implies 3x + 4y - 20 = 0$.',
            'Despeja la pendiente $m_T = -\\frac{A}{B} = -\\frac{3}{4}$.'
          ]
        }
      },
      {
        id: 'ga-2-ex5',
        level: 'avanzado',
        statement: 'Calcula la longitud $t$ del segmento tangente trazado desde el punto exterior $P(7, 1)$ hasta la circunferencia $x^2 + y^2 - 2x + 4y - 4 = 0$.',
        answer: '6',
        alternatives: ['6', 't = 6'],
        placeholder: 'Longitud t...',
        whyCorrect: 'Evaluando la potencia en $P(7, 1)$: $t^2 = 7^2 + 1^2 - 2(7) + 4(1) - 4 = 49 + 1 - 14 + 4 - 4 = 36$, de modo que $t = \\sqrt{36} = 6$.',
        reviewTip: 'Sustituye $(7, 1)$ directamente en el miembro izquierdo de la ecuación general normalizada y extrae la raíz cuadrada.',
        hints: [
          'Usa la fórmula de potencia de un punto: $t^2 = x_0^2 + y_0^2 + Dx_0 + Ey_0 + F$.',
          'Sustituye $x_0 = 7$ y $y_0 = 1$: $t^2 = 49 + 1 - 14 + 4 - 4 = 36$.',
          'Calcula $t = \\sqrt{36}$.'
        ],
        solutionSteps: [
          'Como la circunferencia ya tiene coeficientes unitarios en $x^2$ e $y^2$, calculamos su potencia en $P(7, 1)$.',
          '$t^2 = (7)^2 + (1)^2 - 2(7) + 4(1) - 4 = 49 + 1 - 14 + 4 - 4 = 36$.',
          'Extraemos la raíz cuadrada: $t = \\sqrt{36} = 6$.'
        ],
        methodId: 'familias-eje-radical',
        hintsByMethod: {
          'familias-eje-radical': [
            'Usa la fórmula de potencia de un punto: $t^2 = x_0^2 + y_0^2 + Dx_0 + Ey_0 + F$.',
            'Sustituye $x_0 = 7$ y $y_0 = 1$: $t^2 = 49 + 1 - 14 + 4 - 4 = 36$.',
            'Calcula $t = \\sqrt{36}$.'
          ],
          'forma-general-completar-cuadrados': [
            'Completa cuadrados: $(x - 1)^2 + (y + 2)^2 = 9$, luego $C(1, -2)$ y $r = 3$.',
            'Calcula $d(P, C)^2 = (7 - 1)^2 + (1 + 2)^2 = 36 + 9 = 45$.',
            'Por Pitágoras en el triángulo rectángulo $CTP$: $t = \\sqrt{d^2 - r^2} = \\sqrt{45 - 9} = 6$.'
          ]
        }
      },
      {
        id: 'ga-2-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Halla el radio $r$ de la circunferencia $$x^2 + y^2 - 8x + 6y = 0$$',
        answer: '5',
        alternatives: ['5', 'r = 5'],
        placeholder: 'Valor del radio r...',
        whyCorrect: 'Completando cuadrados resulta $(x - 4)^2 + (y + 3)^2 = 16 + 9 = 25$, por lo que $r = \\sqrt{25} = 5$.',
        reviewTip: 'Agrupa los términos en $x$ y en $y$, suma $\\left(\\frac{D}{2}\\right)^2$ y $\\left(\\frac{E}{2}\\right)^2$ a ambos lados y toma la raíz cuadrada de $r^2$.',
        hints: [
          'Agrupa $(x^2 - 8x) + (y^2 + 6y) = 0$.',
          'Completa cuadrados sumando $(-4)^2 = 16$ y $3^2 = 9$ en ambos miembros.',
          'Extrae la raíz cuadrada de $r^2 = 16 + 9 = 25$.'
        ],
        solutionSteps: [
          'Agrupamos los términos por variable: $(x^2 - 8x) + (y^2 + 6y) = 0$.',
          'Completamos ambos trinomios cuadrados perfectos: $(x^2 - 8x + 16) + (y^2 + 6y + 9) = 16 + 9$.',
          'Escribimos la forma ordinaria $(x - 4)^2 + (y + 3)^2 = 25$, de donde $r = \\sqrt{25} = 5$.'
        ],
        methodId: 'forma-general-completar-cuadrados',
        hintsByMethod: {
          'forma-general-completar-cuadrados': [
            'Agrupa $(x^2 - 8x) + (y^2 + 6y) = 0$.',
            'Suma $16$ y $9$ a ambos lados: $(x - 4)^2 + (y + 3)^2 = 25$.',
            'Calcula $r = \\sqrt{25} = 5$.'
          ],
          'forma-ordinaria-centro-radio': [
            'Aplica la fórmula directa $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F}$ con $D = -8$, $E = 6$, $F = 0$.',
            'Evalúa $D^2 + E^2 - 4F = 64 + 36 - 0 = 100$.',
            'Calcula $r = \\frac{1}{2}\\sqrt{100} = 5$.'
          ]
        }
      },
      {
        id: 'ga-2-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Halla el radio $r$ de la circunferencia cuyo diámetro tiene extremos $A(-2, 1)$ y $B(8, 25)$.',
        answer: '13',
        alternatives: ['13', 'r = 13'],
        placeholder: 'Valor de r...',
        whyCorrect: 'La longitud del diámetro es $d(A, B) = \\sqrt{(8 - (-2))^2 + (25 - 1)^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26$, luego $r = \\frac{26}{2} = 13$.',
        reviewTip: 'El radio es la mitad de la longitud del diámetro, o la distancia del punto medio $C$ a cualquiera de los extremos.',
        hints: [
          'Calcula las diferencias de coordenadas $\\Delta x = 8 - (-2) = 10$ y $\\Delta y = 25 - 1 = 24$.',
          'Obtén la longitud del diámetro: $D = \\sqrt{10^2 + 24^2} = \\sqrt{676}$.',
          'Divide el diámetro entre $2$ para obtener el radio $r$.'
        ],
        solutionSteps: [
          'Calculamos la longitud del diámetro $AB$: $D = \\sqrt{(8 - (-2))^2 + (25 - 1)^2} = \\sqrt{10^2 + 24^2}$.',
          'Simplificamos el radical: $D = \\sqrt{100 + 576} = \\sqrt{676} = 26$.',
          'Dividimos entre $2$ para hallar el radio: $r = \\frac{D}{2} = \\frac{26}{2} = 13$.'
        ],
        methodId: 'forma-ordinaria-centro-radio',
        hintsByMethod: {
          'forma-ordinaria-centro-radio': [
            'Halla primero el centro como punto medio: $C = \\left(\\frac{-2+8}{2},\\; \\frac{1+25}{2}\\right) = (3, 13)$.',
            'Calcula la distancia de $C(3, 13)$ a $B(8, 25)$: $r = \\sqrt{(8-3)^2 + (25-13)^2}$.',
            'Evalúa $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$.'
          ],
          'circunferencia-tres-puntos': [
            'La ecuación por extremos de diámetro es $(x + 2)(x - 8) + (y - 1)(y - 25) = 0$.',
            'Expande: $x^2 - 6x - 16 + y^2 - 26y + 25 = 0 \\implies (x - 3)^2 + (y - 13)^2 = 169$.',
            'Extrae $r = \\sqrt{169} = 13$.'
          ]
        }
      },
      {
        id: 'ga-2-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Determina la pendiente $m$ del eje radical de las circunferencias $C_1: x^2 + y^2 - 4x + 2y - 4 = 0$ y $C_2: x^2 + y^2 + 2x - 6y - 10 = 0$.',
        answer: '3/4',
        alternatives: ['3/4', '0.75', 'm = 3/4'],
        placeholder: 'Ej: 3/4 o 0.75',
        whyCorrect: 'Restando $C_1 - C_2 = 0$ se obtiene $-6x + 8y + 6 = 0 \\implies y = \\frac{3}{4}x - \\frac{3}{4}$, cuya pendiente es $m = \\frac{3}{4}$.',
        reviewTip: 'Cuando ambas circunferencias tienen coeficientes $1$ en $x^2$ e $y^2$, el eje radical se obtiene directamente restando $C_1 - C_2 = 0$.',
        hints: [
          'Resta término a término $C_1 - C_2 = 0$ para eliminar $x^2$ e $y^2$.',
          'Obtienes $(-4 - 2)x + (2 - (-6))y + (-4 - (-10)) = 0$, es decir $-6x + 8y + 6 = 0$.',
          'Despeja $y$ o usa $m = -\\frac{A}{B}$ para leer la pendiente.'
        ],
        solutionSteps: [
          'Como ambas ecuaciones están normalizadas (coeficiente $1$ en $x^2$ e $y^2$), restamos $C_1 - C_2 = 0$.',
          'Obtenemos la ecuación del eje radical: $(-4 - 2)x + (2 + 6)y + (-4 + 10) = 0 \\implies -6x + 8y + 6 = 0$.',
          'Despejamos $y$: $8y = 6x - 6 \\implies y = \\frac{3}{4}x - \\frac{3}{4}$, por lo que $m = \\frac{3}{4}$.'
        ],
        methodId: 'familias-eje-radical',
        hintsByMethod: {
          'familias-eje-radical': [
            'Plantea el eje radical como $C_1 - C_2 = 0$.',
            'Simplifica $(-4 - 2)x + (2 + 6)y + (-4 + 10) = 0$ a $-6x + 8y + 6 = 0$.',
            'Calcula $m = -\\frac{-6}{8} = \\frac{3}{4}$.'
          ],
          'forma-general-completar-cuadrados': [
            'Halla los centros: $C_1(2, -1)$ y $C_2(-1, 3)$.',
            'La línea de centros tiene pendiente $m_{C_1C_2} = \\frac{3 - (-1)}{-1 - 2} = -\\frac{4}{3}$.',
            'El eje radical siempre es perpendicular a la línea de centros, luego $m = -\\frac{1}{-4/3} = \\frac{3}{4}$.'
          ]
        }
      },
      {
        "id": "ga-2-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "circunferencia-tres-puntos",
        "statement": "Determina el radio exacto $r$ de la circunferencia circunscrita que pasa por los tres puntos $A(0, 0)$, $B(6, 0)$ y $C(0, 8)$.",
        "answer": "5",
        "alternatives": [
          "5",
          "r = 5"
        ],
        "placeholder": "Radio exacto r...",
        "whyCorrect": "Los puntos $A(0,0)$, $B(6,0)$ y $C(0,8)$ forman un triángulo rectángulo con ángulo recto en $A$. Por el teorema de Tales, el segmento $BC$ es un diámetro de longitud $\\sqrt{6^2 + 8^2} = 10$, de modo que $r = 5$.",
        "reviewTip": "Al hallar la circunferencia por tres puntos, revisa si forman un triángulo rectángulo: la hipotenusa es automáticamente un diámetro y su punto medio es el centro.",
        "hints": [
          "Observa que $AB$ yace sobre el eje $x$ y $AC$ sobre el eje $y$, luego $\\triangle ABC$ es rectángulo en $A(0, 0)$.",
          "Por el teorema de Tales, la hipotenusa $BC$ es un diámetro de la circunferencia circunscrita.",
          "Calcula $d(B, C) = \\sqrt{(6 - 0)^2 + (0 - 8)^2} = 10$ y divide entre $2$ para obtener $r$."
        ],
        "solutionSteps": [
          "Planteamos la ecuación general $x^2 + y^2 + Dx + Ey + F = 0$ e imponemos los tres puntos: $A(0,0) \\implies F = 0$; $B(6,0) \\implies 36 + 6D = 0 \\iff D = -6$; $C(0,8) \\implies 64 + 8E = 0 \\iff E = -8$.",
          "Completamos cuadrados en $x^2 + y^2 - 6x - 8y = 0$: $(x - 3)^2 + (y - 4)^2 = 9 + 16 = 25$.",
          "Extraemos el radio positivo: $r = \\sqrt{25} = 5$ ($\\because r > 0$; además coincide con la mitad de la hipotenusa $BC = 10$) $\\implies \\therefore\\; r = 5 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "circunferencia-tres-puntos": [
            "Sustituye $A(0,0)$, $B(6,0)$ y $C(0,8)$ en $x^2 + y^2 + Dx + Ey + F = 0$ para hallar $F = 0$, $D = -6$ y $E = -8$.",
            "Reescribe $(x - 3)^2 + (y - 4)^2 = 25$.",
            "Toma la raíz cuadrada positiva de $25$ para obtener $r = 5$."
          ],
          "forma-ordinaria-centro-radio": [
            "Como $\\angle BAC = 90^\\circ$, el segmento $BC$ es un diámetro y el centro es su punto medio $M(3, 4)$.",
            "El radio es la distancia del centro $M(3, 4)$ al origen $A(0, 0)$: $r = \\sqrt{3^2 + 4^2}$.",
            "Evalúa $r = 5$."
          ]
        }
      },
      {
        "id": "ga-2-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "tangente-y-normal-circunferencia",
        "statement": "Desde el punto exterior $P(0, 5)$ se trazan las dos rectas tangentes a la circunferencia $x^2 + y^2 = 9$. Calcula el valor **positivo** de la pendiente $m$ de dichas rectas tangentes (como fracción irreducible).",
        "answer": "4/3",
        "alternatives": [
          "4/3",
          "m = 4/3"
        ],
        "placeholder": "Pendiente positiva m (ej. 4/3)...",
        "whyCorrect": "Las rectas por $P(0, 5)$ tienen forma $mx - y + 5 = 0$. Imponiendo $d(O, L) = r = 3$, $\\frac{5}{\\sqrt{m^2 + 1}} = 3 \\iff 25 = 9(m^2 + 1) \\iff m^2 = \\frac{16}{9} \\iff m = \\pm\\frac{4}{3}$. La pendiente positiva es $\\frac{4}{3}$.",
        "reviewTip": "Para tangentes desde un punto exterior a una circunferencia, igualar la distancia del centro a la recta con el radio $r$ es mucho más rápido que usar el discriminante.",
        "hints": [
          "Escribe el haz de rectas que pasan por $P(0, 5)$: $y = mx + 5 \\iff mx - y + 5 = 0$.",
          "Impón que la distancia desde el centro $O(0, 0)$ a la recta sea el radio $r = 3$: $\\frac{|5|}{\\sqrt{m^2 + 1}} = 3$.",
          "Eleva al cuadrado (ambos miembros son positivos): $25 = 9(m^2 + 1)$, despeja $m^2$ y elige la raíz positiva."
        ],
        "solutionSteps": [
          "Verificamos que $P(0, 5)$ es exterior ($0^2 + 5^2 = 25 > 9$) y planteamos el haz de rectas por $P$: $y = mx + 5 \\iff mx - y + 5 = 0$.",
          "Imponemos la condición de tangencia $d(O, L) = r = 3$: $\\frac{|m(0) - 0 + 5|}{\\sqrt{m^2 + 1}} = 3 \\iff 5 = 3\\sqrt{m^2 + 1}$.",
          "Como ambos lados son positivos, elevamos al cuadrado con equivalencia: $25 = 9(m^2 + 1) \\iff 9m^2 = 16 \\iff m^2 = \\frac{16}{9} \\iff m = \\pm\\frac{4}{3}$.",
          "Tomamos la pendiente positiva solicitada: $\\therefore\\; m = \\frac{4}{3} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "tangente-y-normal-circunferencia": [
            "Escribe el haz de rectas que pasan por $P(0, 5)$: $y = mx + 5 \\iff mx - y + 5 = 0$.",
            "Impón que la distancia desde el centro $O(0, 0)$ a la recta sea el radio $r = 3$: $\\frac{|5|}{\\sqrt{m^2 + 1}} = 3$.",
            "Eleva al cuadrado (ambos miembros son positivos): $25 = 9(m^2 + 1)$, despeja $m^2$ y elige la raíz positiva."
          ],
          "forma-ordinaria-centro-radio": [
            "Sustituye $y = mx + 5$ en $x^2 + y^2 = 9$: $(1 + m^2)x^2 + 10mx + 16 = 0$.",
            "La tangencia exige $\\Delta = (10m)^2 - 4(1 + m^2)(16) = 0 \\iff 100m^2 - 64 - 64m^2 = 0$.",
            "Simplifica $36m^2 = 64 \\iff m^2 = \\frac{16}{9} \\implies m = \\frac{4}{3}$ (pendiente positiva)."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'forma-ordinaria-centro-radio',
        question: '¿Cuáles son el centro y el radio de la circunferencia $(x + 5)^2 + (y - 3)^2 = 49$?',
        options: [
          'Centro $(5, -3)$ y radio $7$',
          'Centro $(-5, 3)$ y radio $7$',
          'Centro $(-5, 3)$ y radio $49$',
          'Centro $(5, 3)$ y radio $7$'
        ],
        correctIndex: 1,
        explanation: 'Reescribiendo como $(x - (-5))^2 + (y - 3)^2 = 7^2$, el centro es $C(-5, 3)$ y el radio es $r = 7$.'
      },
      {
        methodId: 'forma-general-completar-cuadrados',
        question: '¿Qué condición debe cumplir $D^2 + E^2 - 4F$ para que $x^2 + y^2 + Dx + Ey + F = 0$ represente una circunferencia real de radio positivo?',
        options: [
          '$D^2 + E^2 - 4F = 0$',
          '$D^2 + E^2 - 4F < 0$',
          '$D^2 + E^2 - 4F > 0$',
          '$D + E - F > 0$'
        ],
        correctIndex: 2,
        explanation: 'Como $r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F}$, el radicando debe ser estrictamente positivo para que exista un radio real $r > 0$.'
      },
      {
        methodId: 'tangente-y-normal-circunferencia',
        question: '¿Cuál es la ecuación de la recta tangente a $x^2 + y^2 = 13$ en el punto $P_0(2, -3)$?',
        options: [
          '$2x - 3y = 13$',
          '$3x + 2y = 13$',
          '$2x + 3y = 13$',
          '$-2x + 3y = 13$'
        ],
        correctIndex: 0,
        explanation: 'Por la regla del desdoblamiento, $x_0 x + y_0 y = r^2$ produce $2x - 3y = 13$.'
      },
      {
        methodId: 'circunferencia-tres-puntos',
        question: '¿Cómo se ubica geométricamente el centro de la circunferencia que pasa por tres puntos no colineales $A$, $B$ y $C$?',
        options: [
          'En el baricentro (promedio de coordenadas)',
          'En la intersección de las alturas del triángulo $ABC$',
          'En el punto medio del lado más largo siempre',
          'En la intersección de las mediatrices de dos cuerdas (circuncentro)'
        ],
        correctIndex: 3,
        explanation: 'El centro equidista de $A, B, C$, por lo que pertenece a las mediatrices de $AB$, $BC$ y $AC$ (el circuncentro).'
      },
      {
        methodId: 'familias-eje-radical',
        question: '¿Qué representa la ecuación $C_1 - C_2 = 0$ obtenida al restar dos circunferencias normalizadas no concéntricas?',
        options: [
          'Una circunferencia concéntrica',
          'El eje radical, perpendicular a la recta que une los centros',
          'La recta que une ambos centros',
          'Una parábola tangente a ambas'
        ],
        correctIndex: 1,
        explanation: 'Al restar se eliminan $x^2$ e $y^2$ y queda la ecuación lineal del eje radical, siempre perpendicular a la línea de centros.'
      }
    ]
  });
})(window.MatInteractiva);
