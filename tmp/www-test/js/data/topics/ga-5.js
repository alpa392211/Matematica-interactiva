/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — La Hipérbola: Vértices, Focos, Asíntotas e Hipérbola Equilátera
   Archivo: js/data/topics/ga-5.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-5',
    title: 'La Hipérbola: Vértices, Focos, Asíntotas e Hipérbola Equilátera',
    summary: 'Lugar geométrico de la hipérbola con diferencia constante de distancias focales, formas canónica, ordinaria y general, relación c² = a² + b², rectángulo fundamental, asíntotas, hipérbola equilátera y conjugada.',
    graphPreset: '4*sqrt(x^2/9 - 1)',
    interactiveGraph: {
      mode: 'conic',
      title: 'Explorador Interactivo de la Hipérbola y sus Asíntotas',
      description: 'Observa las dos ramas de la hipérbola, sus vértices, focos y el par de rectas asíntotas que guían su comportamiento al infinito.',
      conic: {
        type: 'hyperbola',
        h: 0,
        k: 0,
        a: 3,
        b: 4,
        orientation: 'horizontal'
      },
      fnExpr: '4*sqrt(x^2/9 - 1)',
      initialX0: 5,
      presets: [
        {
          label: 'Horizontal: $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$',
          expr: '4*sqrt(x^2/9 - 1)',
          conic: { type: 'hyperbola', h: 0, k: 0, a: 3, b: 4, orientation: 'horizontal' },
          x0: 5
        },
        {
          label: 'Vertical: $\\frac{y^2}{9} - \\frac{x^2}{16} = 1$',
          expr: '3*sqrt(1 + x^2/16)',
          conic: { type: 'hyperbola', h: 0, k: 0, a: 3, b: 4, orientation: 'vertical' },
          x0: 4
        },
        {
          label: 'Equilátera: $x^2 - y^2 = 9$ ($a = b = 3$)',
          expr: 'sqrt(x^2 - 9)',
          conic: { type: 'hyperbola', h: 0, k: 0, a: 3, b: 3, orientation: 'horizontal' },
          x0: 5
        }
      ]
    },
    theory: {
      intro: [
        'La **hipérbola** es el lugar geométrico de todos los puntos $P(x, y)$ del plano cuyo **valor absoluto de la diferencia de distancias** a dos puntos fijos $F_1$ y $F_2$ (los **focos**) es una constante positiva $2a$, estrictamente menor que la distancia focal $2c$: $\\left|d(P, F_1) - d(P, F_2)\\right| = 2a$.',
        'A diferencia de la elipse, la hipérbola consta de **dos ramas abiertas** que se extienden al infinito acercándose a dos rectas oblicuas llamadas **asíntotas**. Su geometría está gobernada por el semieje transverso $a$, el semieje conjugado $b$ y la semidistancia focal $c$, ligados por $c^2 = a^2 + b^2$, con excentricidad $e = \\frac{c}{a} > 1$.'
      ],
      prerequisites: [
        'Distancia entre dos puntos, Teorema de Pitágoras y ecuación de la recta.',
        'Completar el trinomio cuadrado perfecto (TCP) cuidando signos negativos al factorizar.',
        'Concepto de asíntota oblicua y comparación con la estructura de la elipse.'
      ],
      detailedExplanation: [
        'Al colocar los focos en $F_1(-c, 0)$ y $F_2(c, 0)$ con $c > a > 0$, la ecuación $|\\sqrt{(x + c)^2 + y^2} - \\sqrt{(x - c)^2 + y^2}| = 2a$ se simplifica tras elevar al cuadrado dos veces y definir $b^2 = c^2 - a^2 > 0$ hasta llegar a la **forma canónica horizontal** $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$. Si los focos están sobre el eje vertical $F_1(0, -c)$ y $F_2(0, c)$, el término positivo es el de $y^2$ y resulta la **forma canónica vertical** $\\frac{y^2}{a^2} - \\frac{x^2}{b^2} = 1$.',
        'En la hipérbola, **el término con signo positivo determina siempre la orientación del eje transverso** (donde se ubican los vértices y los focos), sin importar si $a$ es mayor, igual o menor que $b$. Con centro $C(h, k)$: la forma horizontal $\\frac{(x - h)^2}{a^2} - \\frac{(y - k)^2}{b^2} = 1$ tiene vértices $(h \\pm a, k)$, focos $(h \\pm c, k)$ y asíntotas $y - k = \\pm\\frac{b}{a}(x - h)$; la forma vertical $\\frac{(y - k)^2}{a^2} - \\frac{(x - h)^2}{b^2} = 1$ tiene vértices $(h, k \\pm a)$, focos $(h, k \\pm c)$ y asíntotas $y - k = \\pm\\frac{a}{b}(x - h)$.',
        'El **rectángulo fundamental** (de centro $C(h, k)$ y dimensiones $2a \\times 2b$) proporciona una guía visual inmediata: sus diagonales prolongadas son exactamente las **asíntotas**, y la circunferencia circunscrita a este rectángulo tiene radio $c = \\sqrt{a^2 + b^2}$, pasando por ambos focos. La **excentricidad** $e = \\frac{c}{a} = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$ mide qué tan abiertas son las ramas, y cada cuerda focal perpendicular al eje transverso (lado recto) mide $LR = \\frac{2b^2}{a}$.',
        'Dos casos especiales tienen gran protagonismo: la **hipérbola equilátera** (o rectangular), en la que $a = b$, sus asíntotas son perpendiculares ($m = \\pm 1$) y su excentricidad es siempre $e = \\sqrt{2}$ (cuando sus asíntotas coinciden con los ejes coordenados toma la forma $xy = k$ con $k \\neq 0$); y la **hipérbola conjugada** de $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, dada por $\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = 1$, que comparte exactamente el mismo centro, los mismos focos a distancia $c$ y las mismas asíntotas, pero intercambia los ejes transverso y conjugado.'
      ],
      simpleIntro: 'La hipérbola es prima hermana de la elipse, pero en vez de sumar distancias a los focos, las resta: $|PF_1 - PF_2| = 2a$. Por eso tiene un signo MENOS en su ecuación, se parte en dos ramas abiertas y se apoya en dos rectas cruzadas en "X" llamadas asíntotas.',
      simplePrereqs: 'Te conviene tener fresco el método de completar cuadrados con signos negativos, Pitágoras y cómo escribir rectas que pasan por un punto $(h, k)$.',
      detailedSimple: [
        'En la hipérbola, $c$ (la distancia al foco) es el más grande de los tres números, así que se suma: $c^2 = a^2 + b^2$.',
        'Aquí NO importa cuál denominador sea mayor: el término que tiene signo $+$ es siempre $a^2$ y te indica si las ramas abren hacia izquierda/derecha (horizontal) o arriba/abajo (vertical).',
        'Truco de oro para las asíntotas: simplemente cambia el $= 1$ de la ecuación ordinaria por $= 0$ y despeja $y - k$; las dos rectas salen sin tener que memorizar si es $b/a$ o $a/b$.',
        'Cuando $a = b$, el rectángulo central es un cuadrado, las asíntotas forman $90^\\circ$ y la excentricidad vale siempre $\\sqrt{2}$ (hipérbola equilátera).'
      ],
      concepts: [
        {
          title: 'Relación Pitagórica $c^2 = a^2 + b^2$ y Signo Director',
          body: 'En toda hipérbola, los focos quedan más lejos del centro que los vértices ($c > a$), cumpliendo $c^2 = a^2 + b^2$. El término positivo en la forma ordinaria siempre lleva $a^2$ en el denominador.',
          simple: 'Recuerda la regla del signo opuesto: la ecuación tiene signo $-$, por lo que $c^2 = a^2 + b^2$ lleva signo $+$.'
        },
        {
          title: 'Rectángulo Fundamental y Asíntotas',
          body: 'Igualando a cero la forma ordinaria $\\frac{(x - h)^2}{a^2} - \\frac{(y - k)^2}{b^2} = 0$ y factorizando como diferencia de cuadrados se obtienen directamente las dos asíntotas: $\\frac{x - h}{a} \\pm \\frac{y - k}{b} = 0$.',
          simple: 'Cambiar el $1$ por un $0$ es el atajo universal que funciona igual para hipérbolas horizontales y verticales.'
        },
        {
          title: 'Hipérbola Equilátera ($a = b$ y $xy = k$)',
          body: 'Cuando $a = b$, las ecuaciones $(x - h)^2 - (y - k)^2 = a^2$ tienen asíntotas ortogonales y excentricidad constante $e = \\sqrt{2}$. Al rotar $45^\\circ$ sus ejes, la ecuación toma la forma recíproca $xy = k$ ($k \\neq 0$).',
          simple: 'La famosa gráfica de proporcionalidad inversa $y = k/x$ es en realidad una hipérbola equilátera girada $45^\\circ$.'
        },
        {
          title: 'Hipérbola Conjugada y Propiedad de Navegación',
          body: 'Al intercambiar los signos de ambos miembros (cambiar $= 1$ por $= -1$) se obtiene la hipérbola conjugada con las mismas asíntotas. En navegación LORAN/GPS, la diferencia de tiempos de llegada de señales desde dos emisores fija una rama hiperbólica exacta.',
          simple: 'Si dos estaciones emiten un pulso a la vez y tú mides la diferencia de llegada, sabes exactamente sobre qué rama de hipérbola estás.'
        }
      ],
      formulas: [
        {
          label: 'Formas Ordinarias (Horizontal y Vertical) y Relación Fundamental',
          expr: '\\frac{(x - h)^2}{a^2} - \\frac{(y - k)^2}{b^2} = 1 \\quad ; \\quad \\frac{(y - k)^2}{a^2} - \\frac{(x - h)^2}{b^2} = 1 \\qquad (c = \\sqrt{a^2 + b^2})',
          note: 'En la hipérbola puede ocurrir $a > b$, $a = b$ o $a < b$; el término positivo siempre define el eje transverso y contiene $a^2$.',
          simple: 'No busques el denominador mayor: busca cuál fracción es positiva para saber si abre horizontal o vertical.'
        },
        {
          label: 'Ecuaciones de las Asíntotas',
          expr: '\\text{Horizontal: } y - k = \\pm\\frac{b}{a}(x - h) \\qquad ; \\qquad \\text{Vertical: } y - k = \\pm\\frac{a}{b}(x - h)',
          note: 'En ambos casos las asíntotas pasan por el centro $C(h, k)$ y coinciden con las diagonales del rectángulo fundamental.',
          simple: 'La pendiente siempre es $\\pm\\frac{\\text{raíz bajo } y}{\\text{raíz bajo } x}$, así jamás te equivocas entre $b/a$ y $a/b$.'
        },
        {
          label: 'Excentricidad, Lado Recto y Tangente en $P_0(x_0, y_0)$',
          expr: 'e = \\frac{c}{a} = \\sqrt{1 + \\frac{b^2}{a^2}} > 1 \\quad ; \\quad LR = \\frac{2b^2}{a} \\quad ; \\quad \\frac{(x_0 - h)(x - h)}{a^2} - \\frac{(y_0 - k)(y - k)}{b^2} = 1',
          note: 'Para toda hipérbola equilátera ($a = b$) se cumple $e = \\sqrt{2}$ y $LR = 2a$.',
          simple: 'Igual que en la elipse, el lado recto es $\\frac{2b^2}{a}$ y la tangente en un punto de la curva sale por desdoblamiento.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema de las Asíntotas',
          title: 'Convergencia Asintótica de la Hipérbola hacia $y = \\pm\\frac{b}{a}x$',
          hypothesis: 'Sea la rama en el primer cuadrante de la hipérbola canónica horizontal $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, dada por $y = \\frac{b}{a}\\sqrt{x^2 - a^2}$ para $x \\ge a$.',
          statement: 'La diferencia vertical entre la recta $y = \\frac{b}{a}x$ y la hipérbola tiende a cero cuando $x \\to +\\infty$, es decir $\\lim_{x \\to +\\infty}\\left(\\frac{b}{a}x - \\frac{b}{a}\\sqrt{x^2 - a^2}\\right) = 0$.',
          proofSteps: [
            'Factorizamos $\\frac{b}{a}$ en la diferencia vertical: $\\Delta y(x) = \\frac{b}{a}\\left(x - \\sqrt{x^2 - a^2}\\right)$.',
            'Multiplicamos numerador y denominador por el conjugado $x + \\sqrt{x^2 - a^2}$: $\\Delta y(x) = \\frac{b}{a} \\cdot \\frac{x^2 - (x^2 - a^2)}{x + \\sqrt{x^2 - a^2}} = \\frac{a b}{x + \\sqrt{x^2 - a^2}}$.',
            'Cuando $x \\to +\\infty$, el numerador $ab$ es constante y el denominador $x + \\sqrt{x^2 - a^2} \\to +\\infty$, por lo que $\\lim_{x \\to +\\infty} \\Delta y(x) = 0$ (y además $\\Delta y(x) > 0$, indicando que la curva nunca cruza su asíntota). $\\blacksquare$'
          ],
          simple: 'Al multiplicar por el conjugado, la distancia entre la hipérbola y la recta queda dividida entre $x + \\sqrt{x^2 - a^2}$, que se hace gigante y aplasta esa separación hasta cero.'
        },
        {
          badge: 'Teorema de las Hipérbolas Conjugadas',
          title: 'Relación entre Excentricidades de Hipérbolas Conjugadas',
          hypothesis: 'Sean la hipérbola $H_1: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ con excentricidad $e_1$ y su conjugada $H_2: \\frac{y^2}{b^2} - \\frac{x^2}{a^2} = 1$ con excentricidad $e_2$.',
          statement: 'Sus excentricidades satisfacen la identidad $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$.',
          proofSteps: [
            'Ambas hipérbolas tienen la misma semidistancia focal $c = \\sqrt{a^2 + b^2}$.',
            'Para $H_1$ el semieje transverso es $a$, luego $e_1 = \\frac{c}{a} \\implies \\frac{1}{e_1^2} = \\frac{a^2}{c^2}$. Para $H_2$ el semieje transverso es $b$, luego $e_2 = \\frac{c}{b} \\implies \\frac{1}{e_2^2} = \\frac{b^2}{c^2}$.',
            'Sumando ambas fracciones: $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = \\frac{a^2 + b^2}{c^2} = \\frac{c^2}{c^2} = 1$. $\\blacksquare$'
          ],
          simple: 'Como ambas hipérbolas comparten la misma hipotenusa $c$, los inversos al cuadrado de sus excentricidades son exactamente $\\cos^2$ y $\\sin^2$ del ángulo de las asíntotas, que suman $1$.'
        }
      ]
    },
    methods: [
      {
        id: 'hiperbola-canonica-ejes',
        badge: 'Forma 1 · Canónica centrada',
        title: 'Hipérbola en el origen con $c^2 = a^2 + b^2$ y signo director',
        when: 'Cuando el centro está en $(0, 0)$ y conoces vértices, focos o semiejes.',
        idea: 'Determina si los vértices/focos están sobre el eje $x$ o sobre el eje $y$ para poner el signo $+$ en la variable correspondiente, y halla el parámetro faltante con $c^2 = a^2 + b^2$.',
        simple: 'La letra donde viven los vértices y los focos va primero con signo $+$, y $c^2$ siempre es la suma $a^2 + b^2$.',
        steps: [
          'Identifica el eje transverso (horizontal si focos en $(\\pm c, 0)$; vertical si focos en $(0, \\pm c)$).',
          'Aplica $c^2 = a^2 + b^2$ para calcular $a^2$, $b^2$ o $c^2$.',
          'Escribe $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ (horizontal) o $\\frac{y^2}{a^2} - \\frac{x^2}{b^2} = 1$ (vertical).'
        ],
        miniExample: 'Vértices $(\\pm 3, 0)$ y focos $(\\pm 5, 0)$: $a = 3, c = 5 \\implies b^2 = 25 - 9 = 16 \\implies \\frac{x^2}{9} - \\frac{y^2}{16} = 1$.',
        moreExamples: [
          {
            title: 'Hipérbola vertical con vértices y focos en el eje $y$',
            problem: 'Halla la ecuación de la hipérbola con vértices $(0, \\pm 4)$ y focos $(0, \\pm 5)$.',
            steps: [
              'Como vértices y focos están en el eje $y$, es vertical con $a = 4$ y $c = 5$.',
              'Calculamos $b^2 = c^2 - a^2 = 25 - 16 = 9$.',
              'Escribimos la ecuación vertical: $\\frac{y^2}{16} - \\frac{x^2}{9} = 1$.'
            ],
            result: '$\\frac{y^2}{16} - \\frac{x^2}{9} = 1$'
          },
          {
            title: 'Hipérbola horizontal dada la diferencia focal y un punto',
            problem: 'Determina la hipérbola con focos $(\\pm 5, 0)$ cuya diferencia de distancias es $2a = 8$.',
            steps: [
              'De $2a = 8$ resulta $a = 4$, y de los focos tenemos $c = 5$.',
              'Hallamos $b^2 = c^2 - a^2 = 25 - 16 = 9$.',
              'Escribimos $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.'
            ],
            result: '$\\frac{x^2}{16} - \\frac{y^2}{9} = 1$'
          }
        ],
        tags: ['geometria-analitica', 'hiperbola', 'canonica']
      },
      {
        id: 'asintotas-rectangulo-fundamental',
        badge: 'Forma 2 · Asíntotas y trazo',
        title: 'Rectángulo fundamental y atajo de igualar a cero para asíntotas',
        when: 'Para encontrar las ecuaciones de las asíntotas o construir la hipérbola cuando te dan sus asíntotas y un vértice o foco.',
        idea: 'Cambia $= 1$ por $= 0$ en la forma ordinaria y despeja $y - k$; si te dan las asíntotas $y - k = \\pm m(x - h)$, usa $m = b/a$ (horizontal) o $m = a/b$ (vertical).',
        simple: 'Para sacar las asíntotas sin dudar, pon $= 0$ en vez de $= 1$ y saca raíz a los dos lados con $\\pm$.',
        steps: [
          'Lleva la hipérbola a forma ordinaria centrada en $C(h, k)$.',
          'Reemplaza el $1$ del miembro derecho por $0$ y pasa el término negativo sumando al otro lado.',
          'Extrae raíz cuadrada con $\\pm$ y despeja $y$ para escribir ambas rectas asíntotas.'
        ],
        miniExample: 'De $\\frac{(x - 1)^2}{9} - \\frac{(y + 2)^2}{4} = 1$, ponemos $= 0$: $\\frac{y + 2}{2} = \\pm\\frac{x - 1}{3} \\implies y + 2 = \\pm\\frac{2}{3}(x - 1)$.',
        moreExamples: [
          {
            title: 'Hipérbola a partir de sus asíntotas y un vértice',
            problem: 'Halla la hipérbola centrada en el origen con vértices $(\\pm 6, 0)$ y asíntotas $y = \\pm\\frac{2}{3}x$.',
            steps: [
              'Por los vértices en el eje $x$, es horizontal con $a = 6$.',
              'En una hipérbola horizontal, las pendientes de las asíntotas son $\\pm\\frac{b}{a} = \\pm\\frac{2}{3} \\implies \\frac{b}{6} = \\frac{2}{3} \\implies b = 4$.',
              'Escribimos $\\frac{x^2}{36} - \\frac{y^2}{16} = 1$.'
            ],
            result: '$\\frac{x^2}{36} - \\frac{y^2}{16} = 1$'
          },
          {
            title: 'Asíntotas de una hipérbola vertical trasladada',
            problem: 'Determina las asíntotas de $\\frac{(y - 3)^2}{25} - \\frac{(x + 2)^2}{4} = 1$.',
            steps: [
              'Igualamos a cero: $\\frac{(y - 3)^2}{25} = \\frac{(x + 2)^2}{4}$.',
              'Sacamos raíz cuadrada con $\\pm$: $\\frac{y - 3}{5} = \\pm\\frac{x + 2}{2}$.',
              'Despejamos $y$: $y - 3 = \\pm\\frac{5}{2}(x + 2)$, es decir $5x - 2y + 16 = 0$ y $5x + 2y + 4 = 0$.'
            ],
            result: '$y - 3 = \\pm\\frac{5}{2}(x + 2)$'
          }
        ],
        tags: ['geometria-analitica', 'asintotas', 'hiperbola']
      },
      {
        id: 'hiperbola-trasladada-tcp',
        badge: 'Forma 3 · Forma general por TCP',
        title: 'Reducir $Ax^2 + Cy^2 + Dx + Ey + F = 0$ ($AC < 0$) completando cuadrados',
        when: 'Cuando la ecuación viene desarrollada con $x^2$ e $y^2$ de signos opuestos ($AC < 0$).',
        idea: 'Factoriza el coeficiente (incluido el signo menos) de cada grupo cuadrático, compensa el lado derecho respetando ese signo menos, y divide entre el término independiente final.',
        simple: '¡Alerta de signo! Cuando factorizas un número negativo como $-9(y^2 + 2y)$, el cuadrado que agregas adentro se RESTA del lado derecho.',
        steps: [
          'Agrupa los términos en $x$ y en $y$, sacando factor común $A$ y $C$ (con todo y su signo negativo).',
          'Completa cuadrados en ambos paréntesis y suma $A(D/2A)^2 + C(E/2C)^2$ (uno sumará y el otro restará) en el miembro derecho.',
          'Divide toda la ecuación por el lado derecho (si resulta negativo, cambiará qué término queda positivo; si resulta $0$, degenera en dos rectas secantes).'
        ],
        miniExample: '$9x^2 - 4y^2 - 18x - 16y - 43 = 0 \\implies 9(x - 1)^2 - 4(y + 2)^2 = 43 + 9 - 16 = 36 \\implies \\frac{(x - 1)^2}{4} - \\frac{(y + 2)^2}{9} = 1$.',
        moreExamples: [
          {
            title: 'Reducción cuando el lado derecho sale negativo (cambia a vertical)',
            problem: 'Lleva $4x^2 - 9y^2 - 16x + 18y + 43 = 0$ a forma ordinaria.',
            steps: [
              'Agrupamos: $4(x^2 - 4x) - 9(y^2 - 2y) = -43$.',
              'Completamos cuadrados: $4(x - 2)^2 - 9(y - 1)^2 = -43 + 4(4) - 9(1) = -36$.',
              'Dividimos entre $-36$: $-\\frac{(x - 2)^2}{9} + \\frac{(y - 1)^2}{4} = 1 \\implies \\frac{(y - 1)^2}{4} - \\frac{(x - 2)^2}{9} = 1$ (hipérbola vertical).'
            ],
            result: '$\\frac{(y - 1)^2}{4} - \\frac{(x - 2)^2}{9} = 1$ (vertical, $C(2, 1)$)'
          },
          {
            title: 'Hipérbola degenerada en un par de rectas secantes',
            problem: 'Analiza $4x^2 - y^2 - 8x - 4y = 0$.',
            steps: [
              'Agrupamos: $4(x^2 - 2x) - (y^2 + 4y) = 0$.',
              'Completamos cuadrados: $4(x - 1)^2 - (y + 2)^2 = 0 + 4(1) - 1(4) = 0$.',
              'Factorizando como diferencia de cuadrados: $[2(x - 1) - (y + 2)][2(x - 1) + (y + 2)] = 0$, dos rectas que se cruzan en $(1, -2)$.'
            ],
            result: 'Par de rectas secantes: $2x - y - 4 = 0$ y $2x + y = 0$'
          }
        ],
        tags: ['geometria-analitica', 'hiperbola', 'tcp']
      },
      {
        id: 'excentricidad-lado-recto-hiperbola',
        badge: 'Forma 4 · Excentricidad y lado recto',
        title: 'Cálculo de $e = c/a > 1$, directrices y lado recto $2b^2/a$',
        when: 'Para determinar la ecuación desde datos de excentricidad, lado recto o directrices, o evaluar la abertura de las ramas.',
        idea: 'Combina $e = \\frac{c}{a} = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$ y $LR = \\frac{2b^2}{a}$ con $b^2 = c^2 - a^2 = a^2(e^2 - 1)$.',
        simple: 'En la hipérbola la excentricidad siempre supera $1$; si $e$ está cerca de $1$ las ramas son muy cerradas, y si $e$ es grande las ramas se abren muchísimo.',
        steps: [
          'Relaciona los datos usando $c = ea$ y $b^2 = a^2(e^2 - 1)$.',
          'Sustituye en $LR = \\frac{2b^2}{a}$ o en $d_{\\text{dir}} = \\frac{a}{e} = \\frac{a^2}{c}$ según lo que dé el problema.',
          'Despeja $a$ y $b$, y verifica que $e > 1$.'
        ],
        miniExample: 'Con $a = 4$ y $e = \\frac{5}{4}$: $c = 5$, $b^2 = 25 - 16 = 9$, $LR = \\frac{2(9)}{4} = \\frac{9}{2} = 4.5$.',
        moreExamples: [
          {
            title: 'Hipérbola dada su excentricidad y su lado recto',
            problem: 'Halla la hipérbola canónica horizontal con $e = \\frac{5}{3}$ y $LR = \\frac{32}{3}$.',
            steps: [
              'De $e = \\frac{5}{3}$ obtenemos $\\frac{b^2}{a^2} = e^2 - 1 = \\frac{25}{9} - 1 = \\frac{16}{9} \\implies b^2 = \\frac{16}{9}a^2$.',
              'Sustituimos en $LR = \\frac{2b^2}{a} = \\frac{32}{9}a = \\frac{32}{3} \\implies a = 3$.',
              'Resulta $a^2 = 9$ y $b^2 = 16$, por lo que $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.'
            ],
            result: '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$'
          },
          {
            title: 'Directrices de una hipérbola canónica',
            problem: 'Halla las ecuaciones de las directrices de $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.',
            steps: [
              'Tenemos $a = 4$, $b = 3$ y $c = \\sqrt{16 + 9} = 5$, luego $e = \\frac{5}{4}$.',
              'Las directrices son verticales a distancia $\\frac{a}{e} = \\frac{a^2}{c} = \\frac{16}{5}$ del centro.',
              'Sus ecuaciones son $x = \\frac{16}{5}$ y $x = -\\frac{16}{5}$.'
            ],
            result: '$x = \\pm\\frac{16}{5}$'
          }
        ],
        tags: ['geometria-analitica', 'excentricidad', 'lado-recto', 'hiperbola']
      },
      {
        id: 'hiperbola-equilatera-conjugada',
        badge: 'Forma 5 · Equilátera y conjugada',
        title: 'Hipérbola equilátera ($a = b$, $xy = k$) e hipérbola conjugada',
        when: 'Cuando las asíntotas son perpendiculares ($a = b$), cuando la ecuación tiene forma $xy = k$, o cuando piden la hipérbola conjugada.',
        idea: 'En la hipérbola equilátera estándar $x^2 - y^2 = a^2$ siempre es $e = \\sqrt{2}$; en forma rotada $xy = k$ ($k > 0$), los vértices son $(\\pm\\sqrt{k}, \\pm\\sqrt{k})$ y las asíntotas son los ejes coordenados.',
        simple: 'Si ves $xy = k$ (como $y = 4/x$), es una hipérbola equilátera cuyos ejes coordenados son sus asíntotas y cuyos vértices viven sobre la diagonal $y = x$ o $y = -x$.',
        steps: [
          'Para hipérbola equilátera con ejes coordenados como ejes de simetría, usa $x^2 - y^2 = \\pm a^2$ ($e = \\sqrt{2}$).',
          'Para la forma $xy = k$ ($k > 0$), los vértices están sobre $y = x$ en $(\\sqrt{k}, \\sqrt{k})$ y $(-\\sqrt{k}, -\\sqrt{k})$, con semieje $a = \\sqrt{2k}$ y $c = 2\\sqrt{k}$.',
          'Para la hipérbola conjugada, cambia el signo del miembro derecho ($= 1$ pasa a $= -1$) manteniendo intactas las asíntotas.'
        ],
        miniExample: 'Hipérbola $xy = 8$: vértices en $(2\\sqrt{2}, 2\\sqrt{2})$ y $(-2\\sqrt{2}, -2\\sqrt{2})$, $a = \\sqrt{16} = 4$, focos en $(4, 4)$ y $(-4, -4)$, $e = \\sqrt{2}$.',
        moreExamples: [
          {
            title: 'Elementos de la hipérbola equilátera $xy = 9$',
            problem: 'Halla los vértices, el semieje transverso $a$ y los focos de la hipérbola equilátera $xy = 9$.',
            steps: [
              'Como $k = 9 > 0$, el eje transverso es la recta $y = x$ y las asíntotas son los ejes $x = 0$ e $y = 0$.',
              'Intersectando $y = x$ con $xy = 9$ resulta $x^2 = 9 \\implies V_1(3, 3)$ y $V_2(-3, -3)$, con $a = \\sqrt{3^2 + 3^2} = 3\\sqrt{2}$.',
              'Como $e = \\sqrt{2}$, $c = a\\sqrt{2} = 6$, y los focos sobre $y = x$ a distancia $6$ del origen son $F_1(3\\sqrt{2}, 3\\sqrt{2})$ y $F_2(-3\\sqrt{2}, -3\\sqrt{2})$.'
            ],
            result: '$V(\\pm 3, \\pm 3)$, $a = 3\\sqrt{2}$, $F(\\pm 3\\sqrt{2}, \\pm 3\\sqrt{2})$'
          },
          {
            title: 'Hipérbola conjugada y verificación de focos compartidos a distancia $c$',
            problem: 'Escribe la hipérbola conjugada de $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ y compara sus asíntotas y excentricidades.',
            steps: [
              'Cambiamos $= 1$ por $= -1$: $\\frac{y^2}{16} - \\frac{x^2}{9} = 1$.',
              'Igualando a $0$, ambas producen las mismas asíntotas $y = \\pm\\frac{4}{3}x$ y el mismo $c = \\sqrt{9 + 16} = 5$.',
              'Sus excentricidades son $e_1 = \\frac{5}{3}$ y $e_2 = \\frac{5}{4}$, verificando $\\frac{9}{25} + \\frac{16}{25} = 1$.'
            ],
            result: '$\\frac{y^2}{16} - \\frac{x^2}{9} = 1$, mismas asíntotas $y = \\pm\\frac{4}{3}x$'
          }
        ],
        tags: ['geometria-analitica', 'hiperbola-equilatera', 'conjugada']
      }
    ],
    examples: [
      {
        title: 'Análisis completo de una hipérbola trasladada desde su forma general',
        difficulty: 'intermedio',
        problem: 'Dada la ecuación $9x^2 - 16y^2 - 36x - 32y - 124 = 0$, determina su forma ordinaria, centro, vértices, focos, asíntotas, excentricidad y lado recto.',
        simple: 'Agrupamos las $x$ y las $y$, sacamos $9$ y $-16$ de factor común (cuidando el signo menos al compensar la derecha), dividimos entre $144$ y leemos todos los elementos y asíntotas.',
        methodId: 'hiperbola-trasladada-tcp',
        steps: [
          {
            title: 'Agrupar términos y factorizar 9 en x y -16 en y',
            math: '9(x^2 - 4x) - 16(y^2 + 2y) = 124',
            reason: 'Al sacar -16 como factor común de -16y² - 32y, el segundo término dentro del paréntesis cambia a +2y.'
          },
          {
            title: 'Completar cuadrados compensando ambos signos en el miembro derecho',
            math: '9(x^2 - 4x + 4) - 16(y^2 + 2y + 1) = 124 + 9(4) - 16(1) \\implies 9(x - 2)^2 - 16(y + 1)^2 = 144',
            reason: 'Sumamos 36 por el bloque positivo y restamos 16 por el bloque negativo: 124 + 36 - 16 = 144.'
          },
          {
            title: 'Dividir toda la ecuación entre 144 para obtener la forma ordinaria',
            math: '\\frac{(x - 2)^2}{16} - \\frac{(y + 1)^2}{9} = 1 \\implies C(2, -1),\\; a = 4,\\; b = 3 \\text{ (eje transverso horizontal)}',
            reason: 'El término positivo corresponde a (x - 2)², luego la hipérbola es horizontal.'
          },
          {
            title: 'Calcular c, vértices, focos, asíntotas, excentricidad y lado recto',
            math: 'c = \\sqrt{16 + 9} = 5 \\implies V(2 \\pm 4, -1),\\; F(2 \\pm 5, -1),\\; y + 1 = \\pm\\frac{3}{4}(x - 2),\\; e = \\frac{5}{4},\\; LR = \\frac{2(9)}{4} = \\frac{9}{2}',
            reason: 'Vértices en (-2, -1) y (6, -1); focos en (-3, -1) y (7, -1); asíntotas con pendientes ±b/a = ±3/4.'
          }
        ],
        finalAnswer: '$\\frac{(x - 2)^2}{16} - \\frac{(y + 1)^2}{9} = 1$; $C(2, -1)$, $V(-2, -1)$ y $(6, -1)$, $F(-3, -1)$ y $(7, -1)$, asíntotas $y + 1 = \\pm\\frac{3}{4}(x - 2)$, $e = \\frac{5}{4}$, $LR = \\frac{9}{2}$',
        alternativeMethods: [
          {
            methodId: 'asintotas-rectangulo-fundamental',
            badge: 'Método 2 · Obtener asíntotas igualando a cero',
            title: 'Resolver $\\frac{(x - 2)^2}{16} - \\frac{(y + 1)^2}{9} = 0$ directamente',
            when: 'Evita confundir $\\frac{b}{a}$ con $\\frac{a}{b}$ al escribir las asíntotas.',
            simple: 'Reemplazamos el $1$ por $0$, despejamos $(y+1)^2$ y sacamos raíz cuadrada con $\\pm$.',
            steps: [
              'Planteamos $\\frac{(y + 1)^2}{9} = \\frac{(x - 2)^2}{16}$.',
              'Extraemos raíz cuadrada: $\\frac{y + 1}{3} = \\pm\\frac{x - 2}{4} \\implies y + 1 = \\pm\\frac{3}{4}(x - 2)$.',
              'En forma general: $3x - 4y - 10 = 0$ y $3x + 4y - 2 = 0$, ambas pasando por $C(2, -1)$.'
            ],
            result: '$3x - 4y - 10 = 0$ y $3x + 4y - 2 = 0$'
          },
          {
            methodId: 'excentricidad-lado-recto-hiperbola',
            badge: 'Método 3 · Verificar mediante las fórmulas del centro',
            title: 'Comprobar el centro con $h = -\\frac{D}{2A}$ y $k = -\\frac{E}{2C}$',
            when: 'Chequeo instantáneo para asegurar que el signo de $C = -16$ no alteró el centro.',
            simple: 'Calculamos $h$ y $k$ directo de los coeficientes originales y evaluamos el valor $R$ del lado derecho.',
            steps: [
              'Con $A = 9, D = -36$ y $C = -16, E = -32$: $h = -\\frac{-36}{18} = 2$ y $k = -\\frac{-32}{-32} = -1$.',
              'Calculamos $R = Ah^2 + Ck^2 - F = 9(4) - 16(1) - (-124) = 36 - 16 + 124 = 144$.',
              'Los denominadores son $\\frac{144}{9} = 16 = a^2$ y $\\frac{144}{16} = 9 = b^2$, confirmando el resultado.'
            ],
            result: '$C(2, -1)$, $a = 4$, $b = 3$'
          }
        ]
      },
      {
        title: 'Construcción de una hipérbola a partir de sus asíntotas y focos',
        difficulty: 'intermedio',
        problem: 'Determina la ecuación ordinaria de la hipérbola con centro en $(1, 2)$, focos en $(1, 2 + \\sqrt{13})$ y $(1, 2 - \\sqrt{13})$, y cuyas asíntotas tienen pendientes $\\pm\\frac{3}{2}$.',
        simple: 'Los focos cambian en $y$, así que la hipérbola es vertical con $c = \\sqrt{13}$. Como las asíntotas verticales tienen pendiente $\\pm a/b = \\pm 3/2$, resolvemos $a^2 + b^2 = 13$ junto con $a/b = 3/2$.',
        methodId: 'asintotas-rectangulo-fundamental',
        steps: [
          {
            title: 'Determinar la orientación y el valor de c desde los focos',
            math: 'C(1, 2), \\quad F(1, 2 \\pm \\sqrt{13}) \\implies \\text{Eje transverso vertical}, \\quad c = \\sqrt{13} \\; (c^2 = 13)',
            reason: 'Al tener los focos la misma abscisa x = 1, el eje transverso es paralelo al eje y.'
          },
          {
            title: 'Relacionar a y b con la pendiente de las asíntotas verticales',
            math: 'm_{\\text{asint}} = \\pm\\frac{a}{b} = \\pm\\frac{3}{2} \\implies a = \\frac{3}{2}b',
            reason: '¡Atención! En una hipérbola vertical, la pendiente de las asíntotas es ±a/b (raíz bajo y sobre raíz bajo x).'
          },
          {
            title: 'Sustituir en c² = a² + b² para hallar a² y b²',
            math: '\\left(\\frac{3}{2}b\\right)^2 + b^2 = 13 \\implies \\frac{9}{4}b^2 + b^2 = 13 \\implies \\frac{13}{4}b^2 = 13 \\implies b^2 = 4 \\implies b = 2,\\; a = 3',
            reason: 'Obtenemos valores enteros exactos: a = 3 (a² = 9) y b = 2 (b² = 4).'
          },
          {
            title: 'Escribir la ecuación ordinaria vertical',
            math: '\\frac{(y - 2)^2}{9} - \\frac{(x - 1)^2}{4} = 1',
            reason: 'El término positivo lleva (y - 2)² con denominador a² = 9.'
          }
        ],
        finalAnswer: '$\\frac{(y - 2)^2}{9} - \\frac{(x - 1)^2}{4} = 1$',
        alternativeMethods: [
          {
            methodId: 'hiperbola-canonica-ejes',
            badge: 'Método 2 · Proporcionalidad $a = 3t,\\; b = 2t$',
            title: 'Usar un factor de escala $t > 0$ para el rectángulo fundamental',
            when: 'Evita trabajar con fracciones al despejar $a$ y $b$.',
            simple: 'Como $a/b = 3/2$, ponemos $a = 3t$ y $b = 2t$, metemos en $a^2 + b^2 = 13$ y sale $13t^2 = 13 \\implies t = 1$.',
            steps: [
              'Definimos $a = 3t$ y $b = 2t$ con $t > 0$.',
              'Sustituimos en $a^2 + b^2 = c^2$: $9t^2 + 4t^2 = 13 \\implies 13t^2 = 13 \\implies t = 1$.',
              'Por tanto $a = 3$, $b = 2$ y la ecuación es $\\frac{(y - 2)^2}{9} - \\frac{(x - 1)^2}{4} = 1$.'
            ],
            result: '$\\frac{(y - 2)^2}{9} - \\frac{(x - 1)^2}{4} = 1$'
          },
          {
            methodId: 'excentricidad-lado-recto-hiperbola',
            badge: 'Método 3 · Verificar con la ecuación de las asíntotas',
            title: 'Multiplicar los factores lineales de las asíntotas e igualar a una constante $K$',
            when: 'Muestra la familia de hipérbolas que comparten un mismo par de asíntotas.',
            simple: 'Toda hipérbola con esas asíntotas tiene la forma $(y - 2)^2 - \\frac{9}{4}(x - 1)^2 = K$; fijando $c^2 = 13$ determinamos $K = 9$.',
            steps: [
              'Las asíntotas son $2(y - 2) = \\pm 3(x - 1)$, luego la familia vertical es $4(y - 2)^2 - 9(x - 1)^2 = K$ ($K > 0$).',
              'Dividiendo entre $K$: $a^2 = \\frac{K}{4}$ y $b^2 = \\frac{K}{9}$.',
              'Imponiendo $c^2 = \\frac{K}{4} + \\frac{K}{9} = \\frac{13K}{36} = 13 \\implies K = 36$, resultando $\\frac{(y - 2)^2}{9} - \\frac{(x - 1)^2}{4} = 1$.'
            ],
            result: '$\\frac{(y - 2)^2}{9} - \\frac{(x - 1)^2}{4} = 1$'
          }
        ]
      },
      {
        title: 'Aplicación de localización hiperbólica (Principio LORAN)',
        difficulty: 'avanzado',
        problem: 'Dos estaciones de radio $F_1(-100, 0)$ y $F_2(100, 0)$ (coordenadas en kilómetros) emiten señales simultáneas. Un barco recibe la señal de $F_2$ antes que la de $F_1$, con una diferencia de distancias recorridas de $120\\text{ km}$. Determina la ecuación de la rama hiperbólica sobre la que navega el barco y su abscisa $x$ cuando su latitud es $y = 64\\text{ km}$.',
        simple: 'La diferencia constante $120$ es $2a$ ($a = 60$), los focos dan $c = 100$, por Pitágoras $b = 80$, y como está más cerca de $F_2(100, 0)$ tomamos la rama derecha $x \\ge 60$.',
        methodId: 'hiperbola-canonica-ejes',
        steps: [
          {
            title: 'Identificar c, a y b a partir de las estaciones y la diferencia de distancias',
            math: 'c = 100, \\quad 2a = 120 \\implies a = 60, \\quad b = \\sqrt{c^2 - a^2} = \\sqrt{10000 - 3600} = \\sqrt{6400} = 80',
            reason: 'Las estaciones son los focos F₁(-100, 0) y F₂(100, 0), formando una terna pitagórica 60-80-100.'
          },
          {
            title: 'Escribir la ecuación de la hipérbola y seleccionar la rama correcta',
            math: '\\frac{x^2}{3600} - \\frac{y^2}{6400} = 1 \\quad \\text{con } x \\ge 60',
            reason: 'Como la señal de F₂ llega primero, el barco está más cerca de F₂(100, 0) que de F₁(-100, 0), lo que corresponde a la rama derecha (x > 0).'
          },
          {
            title: 'Sustituir y = 64 km para despejar x²',
            math: '\\frac{x^2}{3600} = 1 + \\frac{64^2}{6400} = 1 + \\frac{4096}{6400} = 1 + \\frac{16}{25} = \\frac{41}{25}',
            reason: 'Simplificamos 4096/6400 dividiendo numerador y denominador entre 256.'
          },
          {
            title: 'Extraer la raíz positiva para obtener la posición x del barco',
            math: 'x = 60\\sqrt{\\frac{41}{25}} = \\frac{60\\sqrt{41}}{5} = 12\\sqrt{41} \\approx 76.84\\text{ km}',
            reason: 'Tomamos el signo positivo porque el barco está en la rama derecha.'
          }
        ],
        finalAnswer: 'Rama derecha de $\\frac{x^2}{3600} - \\frac{y^2}{6400} = 1$ ($x \\ge 60$); para $y = 64\\text{ km}$, $x = 12\\sqrt{41} \\approx 76.84\\text{ km}$',
        alternativeMethods: [
          {
            methodId: 'excentricidad-lado-recto-hiperbola',
            badge: 'Método 2 · Radios focales $d_1 = ex + a$ y $d_2 = ex - a$',
            title: 'Comprobar las distancias exactas a ambas estaciones con $e = \\frac{5}{3}$',
            when: 'Permite verificar directamente que $d_1 - d_2 = 120\\text{ km}$ sin radicales anidados.',
            simple: 'Con la excentricidad $e = 100/60 = 5/3$, las distancias a los focos salen como $ex + a$ y $ex - a$.',
            steps: [
              'La excentricidad es $e = \\frac{c}{a} = \\frac{100}{60} = \\frac{5}{3}$.',
              'Para $x = 12\\sqrt{41}$: $d(P, F_1) = \\frac{5}{3}(12\\sqrt{41}) + 60 = 20\\sqrt{41} + 60$ y $d(P, F_2) = 20\\sqrt{41} - 60$.',
              'Su diferencia es exactamente $(20\\sqrt{41} + 60) - (20\\sqrt{41} - 60) = 120\\text{ km}$.'
            ],
            result: '$x = 12\\sqrt{41}\\text{ km}$ ($d_1 - d_2 = 120\\text{ km}$)'
          },
          {
            methodId: 'asintotas-rectangulo-fundamental',
            badge: 'Método 3 · Estimación rápida con la asíntota $y = \\frac{4}{3}x$',
            title: 'Acotar la posición $x$ usando la asíntota $x > \\frac{3}{4}y$',
            when: 'Sirve para verificar que el resultado $76.84\\text{ km}$ es físicamente coherente.',
            simple: 'La rama derecha siempre vive a la derecha de su asíntota $x = \\frac{3}{4}y$ y a la derecha del vértice $x = 60$.',
            steps: [
              'La asíntota en el primer cuadrante es $y = \\frac{80}{60}x = \\frac{4}{3}x \\implies x_{\\text{asint}} = \\frac{3}{4}(64) = 48\\text{ km}$.',
              'La rama derecha cumple siempre $x > \\max(60, 48) = 60\\text{ km}$.',
              'Nuestro resultado exacto $x = 12\\sqrt{41} \\approx 76.84\\text{ km}$ satisface esta cota con total coherencia.'
            ],
            result: '$x = 12\\sqrt{41} \\approx 76.84\\text{ km}$'
          }
        ]
      },
      {
        title: 'Hipérbola equilátera, recta tangente y triángulo de área constante con las asíntotas',
        difficulty: 'avanzado',
        problem: 'Dada la hipérbola equilátera $xy = 12$, halla la recta tangente en el punto $P_0(3, 4)$ y demuestra que el triángulo limitado por esta tangente y los ejes coordenados (las asíntotas) tiene área igual a $2k = 24$.',
        simple: 'Usamos la regla del desdoblamiento para $xy = k$ (reemplazar $xy$ por $\\frac{x_0 y + y_0 x}{2}$), encontramos los cortes de la tangente con los ejes ($6$ y $8$) y calculamos el área del triángulo rectángulo $\\frac{6 \\cdot 8}{2} = 24$.',
        methodId: 'hiperbola-equilatera-conjugada',
        steps: [
          {
            title: 'Verificar que P₀(3, 4) está sobre xy = 12 y aplicar desdoblamiento',
            math: '3 \\cdot 4 = 12 \\;\\checkmark \\quad ; \\quad \\frac{x_0 y + y_0 x}{2} = k \\implies \\frac{3y + 4x}{2} = 12 \\implies 4x + 3y = 24',
            reason: 'El desdoblamiento de xy = k en (x₀, y₀) produce siempre y₀x + x₀y = 2k.'
          },
          {
            title: 'Hallar las intersecciones A y B de la tangente con las asíntotas (ejes x e y)',
            math: 'y = 0 \\implies 4x = 24 \\implies A(6, 0) \\quad ; \\quad x = 0 \\implies 3y = 24 \\implies B(0, 8)',
            reason: 'Notemos que P₀(3, 4) es exactamente el punto medio del segmento AB entre las asíntotas.'
          },
          {
            title: 'Calcular el área del triángulo rectángulo OAB',
            math: '\\text{Área}(\\triangle OAB) = \\frac{1}{2} \\cdot OA \\cdot OB = \\frac{1}{2}(6)(8) = 24 = 2(12) = 2k',
            reason: 'Para todo punto P₀(x₀, y₀) sobre xy = k, el área vale siempre 2|k|, independiente del punto elegido.'
          },
          {
            title: 'Comprobar la independencia del punto en el caso general (x₀, y₀)',
            math: 'y_0 x + x_0 y = 2k \\implies x_{\\text{corte}} = \\frac{2k}{y_0},\\; y_{\\text{corte}} = \\frac{2k}{x_0} \\implies \\text{Área} = \\frac{1}{2}\\left|\\frac{4k^2}{x_0 y_0}\\right| = \\frac{2k^2}{|k|} = 2|k|',
            reason: 'Al sustituir x₀y₀ = k se cancela la dependencia de P₀.'
          }
        ],
        finalAnswer: 'Tangente: $4x + 3y = 24$; cortes $(6, 0)$ y $(0, 8)$; área del triángulo $= 24 = 2k$',
        alternativeMethods: [
          {
            methodId: 'hiperbola-canonica-ejes',
            badge: 'Método 2 · Tangente por discriminante $\\Delta = 0$',
            title: 'Sustituir $y = m(x - 3) + 4$ en $xy = 12$ e imponer $\\Delta = 0$',
            when: 'Permite hallar la tangente sin memorizar el desdoblamiento del término $xy$.',
            simple: 'Reemplazamos $y$ en $xy = 12$ y forzamos que la cuadrática en $x$ tenga raíz doble para obtener $m = -4/3$.',
            steps: [
              'Sustituimos: $x(mx - 3m + 4) = 12 \\implies mx^2 + (4 - 3m)x - 12 = 0$.',
              'Imponemos $\\Delta = (4 - 3m)^2 - 4m(-12) = 16 - 24m + 9m^2 + 48m = (3m + 4)^2 = 0$.',
              'Obtenemos $m = -\\frac{4}{3} \\implies y - 4 = -\\frac{4}{3}(x - 3) \\implies 4x + 3y = 24$.'
            ],
            result: '$4x + 3y = 24$, Área $= 24$'
          },
          {
            methodId: 'asintotas-rectangulo-fundamental',
            badge: 'Método 3 · Pendiente por derivación de $y = \\frac{12}{x}$',
            title: 'Usar $y\'(x) = -\\frac{12}{x^2}$ en $x_0 = 3$',
            when: 'Conecta Geometría Analítica con Cálculo Diferencial.',
            simple: 'Derivando $y = 12x^{-1}$ en $x = 3$ obtenemos $m = -12/9 = -4/3$ al instante.',
            steps: [
              'Escribimos $y = 12x^{-1}$, cuya derivada es $y\' = -\\frac{12}{x^2}$.',
              'Evaluamos en $x_0 = 3$: $m = -\\frac{12}{9} = -\\frac{4}{3}$.',
              'Recta tangente: $y - 4 = -\\frac{4}{3}(x - 3) \\implies 4x + 3y = 24$, con cortes $6$ y $8$ y área $\\frac{6 \\cdot 8}{2} = 24$.'
            ],
            result: '$4x + 3y = 24$, Área $= 24$'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Elegir el denominador mayor como $a^2$ en una hipérbola (confusión con la elipse)',
        wrong: 'En $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$, afirmar que $a = 4$ y que la hipérbola es vertical.',
        right: 'Identificar $a^2$ siempre en el término POSITIVO: aquí es $a^2 = 9$ ($a = 3$), $b^2 = 16$ ($b = 4$) y la hipérbola es horizontal.',
        advice: 'En la elipse manda el tamaño del denominador; en la hipérbola manda el SIGNO POSITIVO.',
        explanation: 'En la elipse manda el tamaño del denominador; en la hipérbola manda el SIGNO POSITIVO.',
        simple: 'En la hipérbola no gana el número más grande sino el que tiene signo $+$; incluso puede ser $a < b$.',
        methodId: 'hiperbola-canonica-ejes'
      },
      {
        title: 'Invertir la pendiente de las asíntotas en hipérbolas verticales',
        wrong: 'Para $\\frac{y^2}{9} - \\frac{x^2}{16} = 1$, escribir las asíntotas como $y = \\pm\\frac{b}{a}x = \\pm\\frac{4}{3}x$.',
        right: 'Igualar a cero $\\frac{y^2}{9} - \\frac{x^2}{16} = 0 \\implies y = \\pm\\frac{3}{4}x$ (la pendiente es siempre $\\pm\\frac{\\text{raíz bajo } y}{\\text{raíz bajo } x}$).',
        advice: 'Usa siempre el método de cambiar $= 1$ por $= 0$ y despejar $y$; así jamás intercambiarás $a$ y $b$.',
        explanation: 'Usa siempre el método de cambiar $= 1$ por $= 0$ y despejar $y$; así jamás intercambiarás $a$ y $b$.',
        simple: 'Pendiente es siempre "vertical entre horizontal": pon arriba la raíz que está debajo de $y$ y abajo la raíz que está debajo de $x$.',
        methodId: 'asintotas-rectangulo-fundamental'
      },
      {
        title: 'Sumar en lugar de restar en el lado derecho al completar cuadrados con coeficiente negativo',
        wrong: 'En $4(x^2 - 4x + 4) - 9(y^2 + 2y + 1) = 29 + 16 + 9$, sumar $+9$ al lado derecho.',
        right: 'Restar $9(1) = 9$ en el lado derecho porque el bloque lleva signo menos delante: $29 + 16 - 9 = 36$.',
        advice: 'Un $+1$ escrito dentro de $-9(y^2 + 2y + 1)$ equivale en realidad a añadir $-9$ a la ecuación.',
        explanation: 'Un $+1$ escrito dentro de $-9(y^2 + 2y + 1)$ equivale en realidad a añadir $-9$ a la ecuación.',
        simple: 'Multiplica siempre el número que inventaste para completar el cuadrado por el signo y coeficiente que está afuera del paréntesis.',
        methodId: 'hiperbola-trasladada-tcp'
      }
    ],
    exercises: [
      {
        id: 'ga-5-ex1',
        level: 'basico',
        statement: 'Calcula la semidistancia focal $c$ de la hipérbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.',
        answer: '5',
        alternatives: ['5', 'c = 5'],
        placeholder: 'Valor de c...',
        whyCorrect: 'En la hipérbola se cumple $c^2 = a^2 + b^2 = 9 + 16 = 25$, por lo tanto $c = 5$.',
        reviewTip: 'Recuerda que en la hipérbola los focos están fuera de los vértices, así que $c^2 = a^2 + b^2$ (con signo más).',
        hints: [
          'Identifica $a^2 = 9$ y $b^2 = 16$.',
          'Aplica la relación fundamental de la hipérbola: $c^2 = a^2 + b^2$.',
          'Calcula $\\sqrt{9 + 16}$.'
        ],
        solutionSteps: [
          'Leemos $a^2 = 9$ y $b^2 = 16$.',
          'Aplicamos $c^2 = a^2 + b^2 = 9 + 16 = 25$.',
          'Extraemos la raíz cuadrada positiva: $c = 5$.'
        ],
        methodId: 'hiperbola-canonica-ejes',
        hintsByMethod: {
          'hiperbola-canonica-ejes': [
            'Identifica $a^2 = 9$ y $b^2 = 16$.',
            'Aplica la relación fundamental de la hipérbola: $c^2 = a^2 + b^2$.',
            'Calcula $\\sqrt{9 + 16}$.'
          ],
          'asintotas-rectangulo-fundamental': [
            'El rectángulo fundamental tiene semilados $3$ y $4$.',
            'La semidiagonal del rectángulo mide exactamente $c$.',
            'Por Pitágoras ($3$-$4$-$5$), $c = 5$.'
          ]
        }
      },
      {
        id: 'ga-5-ex2',
        level: 'basico',
        statement: 'Determina la pendiente positiva $m$ de las asíntotas de la hipérbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.',
        answer: '3/4',
        alternatives: ['3/4', '0.75', '\\frac{3}{4}'],
        placeholder: 'Ej: 3/4',
        whyCorrect: 'Igualando a cero: $\\frac{y^2}{9} = \\frac{x^2}{16} \\implies y = \\pm\\frac{3}{4}x$, por lo que la pendiente positiva es $m = \\frac{3}{4}$.',
        reviewTip: 'La pendiente es la raíz del denominador de $y^2$ dividida entre la raíz del denominador de $x^2$: $\\frac{3}{4}$.',
        hints: [
          'Identifica $a = \\sqrt{16} = 4$ (bajo $x^2$) y $b = \\sqrt{9} = 3$ (bajo $y^2$).',
          'Iguala a cero: $\\frac{x^2}{16} - \\frac{y^2}{9} = 0$ y despeja $y$.',
          'Lee el coeficiente positivo de $x$.'
        ],
        solutionSteps: [
          'Reemplazamos el $1$ por $0$: $\\frac{y^2}{9} = \\frac{x^2}{16}$.',
          'Extraemos raíz cuadrada: $y = \\pm\\frac{3}{4}x$.',
          'La pendiente positiva es $m = \\frac{3}{4}$.'
        ],
        methodId: 'asintotas-rectangulo-fundamental',
        hintsByMethod: {
          'asintotas-rectangulo-fundamental': [
            'Identifica $a = \\sqrt{16} = 4$ (bajo $x^2$) y $b = \\sqrt{9} = 3$ (bajo $y^2$).',
            'Iguala a cero: $\\frac{x^2}{16} - \\frac{y^2}{9} = 0$ y despeja $y$.',
            'Lee el coeficiente positivo de $x$.'
          ],
          'hiperbola-canonica-ejes': [
            'Como la hipérbola es horizontal, la fórmula de asíntotas es $y = \\pm\\frac{b}{a}x$.',
            'Sustituye $b = 3$ y $a = 4$.',
            'Obtienes $m = \\frac{3}{4}$.'
          ]
        }
      },
      {
        id: 'ga-5-ex3',
        level: 'intermedio',
        statement: 'Calcula el valor exacto de la excentricidad $e$ de la hipérbola vertical $\\frac{(y - 2)^2}{25} - \\frac{(x + 1)^2}{144} = 1$.',
        answer: '13/5',
        alternatives: ['13/5', '2.6', '\\frac{13}{5}'],
        placeholder: 'Ej: 13/5',
        whyCorrect: 'Aquí $a^2 = 25$ ($a = 5$, bajo el término positivo) y $b^2 = 144$ ($b = 12$). Luego $c = \\sqrt{25 + 144} = 13$ y $e = \\frac{c}{a} = \\frac{13}{5}$.',
        reviewTip: '¡Cuidado! Aunque $144 > 25$, el término positivo es el de $(y - 2)^2$, así que $a = 5$ (no $12$).',
        hints: [
          'Identifica $a^2 = 25$ (denominador del término positivo) y $b^2 = 144$.',
          'Calcula $c = \\sqrt{25 + 144} = \\sqrt{169} = 13$.',
          'Aplica $e = \\frac{c}{a} = \\frac{13}{5}$.'
        ],
        solutionSteps: [
          'El término positivo indica $a^2 = 25 \\implies a = 5$, y $b^2 = 144 \\implies b = 12$.',
          'Calculamos $c = \\sqrt{a^2 + b^2} = \\sqrt{25 + 144} = 13$.',
          'La excentricidad es $e = \\frac{c}{a} = \\frac{13}{5} = 2.6$.'
        ],
        methodId: 'excentricidad-lado-recto-hiperbola',
        hintsByMethod: {
          'excentricidad-lado-recto-hiperbola': [
            'Identifica $a^2 = 25$ (denominador del término positivo) y $b^2 = 144$.',
            'Calcula $c = \\sqrt{25 + 144} = \\sqrt{169} = 13$.',
            'Aplica $e = \\frac{c}{a} = \\frac{13}{5}$.'
          ],
          'hiperbola-canonica-ejes': [
            'Usa $e = \\sqrt{1 + \\frac{b^2}{a^2}}$ con $a^2 = 25$ y $b^2 = 144$.',
            'Calcula $1 + \\frac{144}{25} = \\frac{169}{25}$.',
            'Saca raíz cuadrada: $e = \\frac{13}{5}$.'
          ]
        }
      },
      {
        id: 'ga-5-ex4',
        level: 'intermedio',
        statement: 'Reduce la hipérbola $4x^2 - 9y^2 - 16x - 18y - 29 = 0$ a su forma ordinaria y calcula la longitud de su eje transverso $2a$.',
        answer: '6',
        alternatives: ['6'],
        placeholder: 'Longitud 2a...',
        whyCorrect: 'Completando cuadrados: $4(x - 2)^2 - 9(y + 1)^2 = 29 + 16 - 9 = 36 \\implies \\frac{(x - 2)^2}{9} - \\frac{(y + 1)^2}{4} = 1$. Así $a = 3$ y el eje transverso mide $2a = 6$.',
        reviewTip: 'No olvides restar $9(1) = 9$ en el miembro derecho al completar cuadrados y multiplicar $a$ por $2$ al final.',
        hints: [
          'Agrupa $4(x^2 - 4x) - 9(y^2 + 2y) = 29$.',
          'Completa cuadrados: $4(x - 2)^2 - 9(y + 1)^2 = 29 + 16 - 9 = 36$.',
          'Divide entre $36$ para hallar $a^2 = 9 \\implies a = 3$, y calcula $2a$.'
        ],
        solutionSteps: [
          'Agrupamos: $4(x^2 - 4x) - 9(y^2 + 2y) = 29$.',
          'Completamos cuadrados: $4(x - 2)^2 - 9(y + 1)^2 = 29 + 4(4) - 9(1) = 36$.',
          'Dividimos entre $36$: $\\frac{(x - 2)^2}{9} - \\frac{(y + 1)^2}{4} = 1 \\implies a = 3 \\implies 2a = 6$.'
        ],
        methodId: 'hiperbola-trasladada-tcp',
        hintsByMethod: {
          'hiperbola-trasladada-tcp': [
            'Agrupa $4(x^2 - 4x) - 9(y^2 + 2y) = 29$.',
            'Completa cuadrados: $4(x - 2)^2 - 9(y + 1)^2 = 29 + 16 - 9 = 36$.',
            'Divide entre $36$ para hallar $a^2 = 9 \\implies a = 3$, y calcula $2a$.'
          ],
          'hiperbola-canonica-ejes': [
            'Halla el centro $h = \\frac{16}{8} = 2$ y $k = -\\frac{-18}{-18} = -1$.',
            'Calcula $R = 4(2)^2 - 9(-1)^2 - (-29) = 16 - 9 + 29 = 36$.',
            'Como $a^2 = \\frac{36}{4} = 9$, resulta $a = 3$ y $2a = 6$.'
          ]
        }
      },
      {
        id: 'ga-5-ex5',
        level: 'avanzado',
        statement: '¿Cuál es el valor exacto de la excentricidad $e$ de cualquier hipérbola equilátera ($a = b$)? (Escribe por ejemplo `sqrt(2)`).',
        answer: 'sqrt(2)',
        alternatives: ['sqrt(2)', '\\sqrt{2}', '1.4142'],
        placeholder: 'Ej: sqrt(2)',
        whyCorrect: 'Cuando $a = b$, tenemos $c = \\sqrt{a^2 + a^2} = a\\sqrt{2}$, por lo que $e = \\frac{c}{a} = \\sqrt{2}$ en toda hipérbola equilátera.',
        reviewTip: 'Sustituye $b = a$ en $e = \\frac{\\sqrt{a^2 + b^2}}{a}$.',
        hints: [
          'En una hipérbola equilátera se cumple $a = b$.',
          'Sustituye $b = a$ en $c = \\sqrt{a^2 + b^2}$ para obtener $c = a\\sqrt{2}$.',
          'Divide $e = \\frac{c}{a}$.'
        ],
        solutionSteps: [
          'Por definición de hipérbola equilátera, $b = a$.',
          'Calculamos $c = \\sqrt{a^2 + a^2} = \\sqrt{2a^2} = a\\sqrt{2}$.',
          'Obtenemos $e = \\frac{c}{a} = \\frac{a\\sqrt{2}}{a} = \\sqrt{2}$.'
        ],
        methodId: 'hiperbola-equilatera-conjugada',
        hintsByMethod: {
          'hiperbola-equilatera-conjugada': [
            'En una hipérbola equilátera se cumple $a = b$.',
            'Sustituye $b = a$ en $c = \\sqrt{a^2 + b^2}$ para obtener $c = a\\sqrt{2}$.',
            'Divide $e = \\frac{c}{a}$.'
          ],
          'excentricidad-lado-recto-hiperbola': [
            'Aplica la fórmula $e = \\sqrt{1 + \\frac{b^2}{a^2}}$.',
            'Como $b = a$, el cociente $\\frac{b^2}{a^2} = 1$.',
            'Resulta $e = \\sqrt{1 + 1} = \\sqrt{2}$.'
          ]
        }
      },
      {
        id: 'ga-5-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Calcula la longitud del lado recto $LR$ de la hipérbola $$\\frac{x^2}{16} - \\frac{y^2}{36} = 1$$',
        answer: '18',
        alternatives: ['18', 'LR = 18'],
        placeholder: 'Valor de LR...',
        whyCorrect: 'De $a^2 = 16$ ($a = 4$) y $b^2 = 36$, el lado recto mide $LR = \\frac{2b^2}{a} = \\frac{2(36)}{4} = 18$.',
        reviewTip: 'En la hipérbola, $a^2$ siempre es el denominador del término positivo (aunque sea menor que $b^2$), y $LR = \\frac{2b^2}{a}$.',
        hints: [
          'Identifica $a^2 = 16$ (término positivo) y $b^2 = 36$ (término negativo).',
          'Obtén $a = \\sqrt{16} = 4$.',
          'Sustituye en $LR = \\frac{2b^2}{a} = \\frac{2(36)}{4}$.'
        ],
        solutionSteps: [
          'En $\\frac{x^2}{16} - \\frac{y^2}{36} = 1$, el término positivo define $a^2 = 16 \\implies a = 4$, y el negativo define $b^2 = 36$.',
          'Aplicamos la fórmula del lado recto: $LR = \\frac{2b^2}{a} = \\frac{2(36)}{4}$.',
          'Simplificamos: $LR = \\frac{72}{4} = 18$.'
        ],
        methodId: 'excentricidad-lado-recto-hiperbola',
        hintsByMethod: {
          'excentricidad-lado-recto-hiperbola': [
            'Identifica $a = 4$ y $b^2 = 36$.',
            'Sustituye en $LR = \\frac{2b^2}{a}$.',
            'Calcula $\\frac{72}{4} = 18$.'
          ],
          'hiperbola-canonica-ejes': [
            'Calcula $c^2 = a^2 + b^2 = 16 + 36 = 52$ y evalúa $x = c$ en la ecuación de la hipérbola.',
            'Obtienes $\\frac{y^2}{36} = \\frac{52}{16} - 1 = \\frac{36}{16} = \\frac{9}{4} \\implies y^2 = 81 \\implies |y| = 9$.',
            'El lado recto mide $2|y| = 2(9) = 18$.'
          ]
        }
      },
      {
        id: 'ga-5-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Halla la pendiente positiva $m$ de las asíntotas de la hipérbola vertical $$\\frac{(y + 1)^2}{49} - \\frac{(x - 2)^2}{16} = 1$$',
        answer: '7/4',
        alternatives: ['7/4', '1.75', 'm = 7/4'],
        placeholder: 'Ej: 7/4 o 1.75',
        whyCorrect: 'Al igualar a cero resulta $\\frac{(y + 1)^2}{49} = \\frac{(x - 2)^2}{16} \\implies y + 1 = \\pm\\frac{7}{4}(x - 2)$, luego $m = \\frac{7}{4}$.',
        reviewTip: 'En una hipérbola vertical $\\frac{(y - k)^2}{a^2} - \\frac{(x - h)^2}{b^2} = 1$, las pendientes de las asíntotas son $\\pm\\frac{a}{b}$, no $\\pm\\frac{b}{a}$.',
        hints: [
          'Aplica el atajo de igualar a cero el miembro derecho: $\\frac{(y + 1)^2}{49} - \\frac{(x - 2)^2}{16} = 0$.',
          'Extrae raíz cuadrada a ambos lados: $\\frac{y + 1}{7} = \\pm\\frac{x - 2}{4}$.',
          'Despeja $y + 1$ para leer la pendiente positiva.'
        ],
        solutionSteps: [
          'Sustituimos el $1$ por $0$ para obtener el par de asíntotas: $\\frac{(y + 1)^2}{49} = \\frac{(x - 2)^2}{16}$.',
          'Sacamos raíz cuadrada en ambos lados: $\\frac{y + 1}{7} = \\pm\\frac{x - 2}{4}$.',
          'Multiplicamos por $7$: $y + 1 = \\pm\\frac{7}{4}(x - 2)$, de donde la pendiente positiva es $m = \\frac{7}{4}$.'
        ],
        methodId: 'asintotas-rectangulo-fundamental',
        hintsByMethod: {
          'asintotas-rectangulo-fundamental': [
            'Iguala a cero: $\\frac{(y + 1)^2}{49} = \\frac{(x - 2)^2}{16}$.',
            'Despeja $y + 1 = \\pm\\frac{7}{4}(x - 2)$.',
            'Lee directamente $m = \\frac{7}{4}$.'
          ],
          'hiperbola-canonica-ejes': [
            'Reconoce que el término positivo es en $y$, así que $a = \\sqrt{49} = 7$ y $b = \\sqrt{16} = 4$.',
            'Para hipérbolas verticales, las pendientes de las asíntotas son $\\pm\\frac{a}{b}$.',
            'Sustituye $m = \\frac{7}{4}$.'
          ]
        }
      },
      {
        id: 'ga-5-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Reduce la hipérbola $9x^2 - 16y^2 - 36x - 64y - 172 = 0$ a su forma ordinaria y calcula su excentricidad $e$.',
        answer: '5/4',
        alternatives: ['5/4', '1.25', 'e = 5/4'],
        placeholder: 'Ej: 5/4 o 1.25',
        whyCorrect: 'Completando cuadrados queda $\\frac{(x - 2)^2}{16} - \\frac{(y + 2)^2}{9} = 1$, con $a = 4$, $b = 3$ y $c = \\sqrt{16 + 9} = 5$, luego $e = \\frac{5}{4}$.',
        reviewTip: 'Al factorizar $-16$ de los términos en $y$, recuerda que sumar $+4$ dentro del paréntesis equivale a restar $64$ en el lado izquierdo.',
        hints: [
          'Agrupa y factoriza: $9(x^2 - 4x) - 16(y^2 + 4y) = 172$.',
          'Completa cuadrados cuidando signos: $9(x - 2)^2 - 16(y + 2)^2 = 172 + 36 - 64 = 144$.',
          'Divide entre $144$ para leer $a^2 = 16$, $b^2 = 9$ y calcula $e = \\frac{\\sqrt{a^2 + b^2}}{a}$.'
        ],
        solutionSteps: [
          'Agrupamos por variable y factorizamos coeficientes: $9(x^2 - 4x) - 16(y^2 + 4y) = 172$.',
          'Completamos cuadrados: $9(x^2 - 4x + 4) - 16(y^2 + 4y + 4) = 172 + 9(4) - 16(4) = 144$.',
          'Dividimos entre $144$: $\\frac{(x - 2)^2}{16} - \\frac{(y + 2)^2}{9} = 1$, con $a = 4$, $b = 3$, $c = \\sqrt{16 + 9} = 5$ y $e = \\frac{5}{4}$.'
        ],
        methodId: 'hiperbola-trasladada-tcp',
        hintsByMethod: {
          'hiperbola-trasladada-tcp': [
            'Factoriza $9(x^2 - 4x) - 16(y^2 + 4y) = 172$.',
            'Completa cuadrados y divide entre $144$ para llegar a $\\frac{(x - 2)^2}{16} - \\frac{(y + 2)^2}{9} = 1$.',
            'Calcula $c = \\sqrt{16 + 9} = 5$ y $e = \\frac{c}{a} = \\frac{5}{4}$.'
          ],
          'excentricidad-lado-recto-hiperbola': [
            'Una vez en forma ordinaria $\\frac{(x - 2)^2}{16} - \\frac{(y + 2)^2}{9} = 1$, identifica $a^2 = 16$ y $b^2 = 9$.',
            'Aplica $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{1 + \\frac{9}{16}}$.',
            'Simplifica $\\sqrt{\\frac{25}{16}} = \\frac{5}{4}$.'
          ]
        }
      },
      {
        "id": "ga-5-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "hiperbola-canonica-ejes",
        "statement": "Una hipérbola horizontal centrada en el origen tiene focos en $F(\\pm 10, 0)$ y asíntotas $y = \\pm \\frac{4}{3}x$. Calcula la longitud exacta de su eje transverso $2a$.",
        "answer": "12",
        "alternatives": [
          "12"
        ],
        "placeholder": "Longitud exacta de 2a...",
        "whyCorrect": "De las asíntotas horizontales $\\frac{b}{a} = \\frac{4}{3} \\implies b = \\frac{4}{3}a$. Sustituyendo en $c^2 = a^2 + b^2$ con $c = 10$: $100 = \\frac{25}{9}a^2 \\iff a^2 = 36 \\implies a = 6$ y $2a = 12$.",
        "reviewTip": "En la hipérbola horizontal $c^2 = a^2 + b^2$ y la pendiente de las asíntotas es $\\pm\\frac{b}{a}$; combinar ambas ecuaciones permite despejar $a$ y $b$ al instante.",
        "hints": [
          "Identifica $c = 10$ de los focos $(\\pm 10, 0)$ y $\\frac{b}{a} = \\frac{4}{3}$ de las asíntotas horizontales.",
          "Sustituye $b = \\frac{4}{3}a$ en la relación fundamental $c^2 = a^2 + b^2$: $100 = a^2 + \\frac{16}{9}a^2$.",
          "Resuelve $\\frac{25}{9}a^2 = 100$ para hallar $a = 6$, y recuerda que el eje transverso mide $2a$."
        ],
        "solutionSteps": [
          "De los focos $(\\pm 10, 0)$ leemos $c = 10$ (eje transverso horizontal), y de las asíntotas $y = \\pm\\frac{b}{a}x$ obtenemos $\\frac{b}{a} = \\frac{4}{3} \\iff b = \\frac{4}{3}a$.",
          "Sustituimos en $c^2 = a^2 + b^2$: $10^2 = a^2 + \\left(\\frac{4}{3}a\\right)^2 \\iff 100 = \\frac{25}{9}a^2 \\iff a^2 = 36$.",
          "Como $a > 0$, resulta $a = 6$ (y $b = 8$), luego el eje transverso mide $2a = 2(6) = 12 \\implies \\therefore\\; 2a = 12 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "hiperbola-canonica-ejes": [
            "Identifica $c = 10$ de los focos $(\\pm 10, 0)$ y $\\frac{b}{a} = \\frac{4}{3}$ de las asíntotas horizontales.",
            "Sustituye $b = \\frac{4}{3}a$ en la relación fundamental $c^2 = a^2 + b^2$: $100 = a^2 + \\frac{16}{9}a^2$.",
            "Resuelve $\\frac{25}{9}a^2 = 100$ para hallar $a = 6$, y recuerda que el eje transverso mide $2a$."
          ],
          "asintotas-rectangulo-fundamental": [
            "Como $\\frac{b}{a} = \\frac{4}{3}$, los semiejes y la distancia focal forman un triángulo semejante al $(3, 4, 5)$: $a = 3k$, $b = 4k$, $c = 5k$.",
            "Iguala $5k = 10 \\iff k = 2$, lo cual da $a = 6$ y $b = 8$.",
            "El eje transverso completo es $2a = 12$."
          ]
        }
      },
      {
        "id": "ga-5-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "hiperbola-equilatera-conjugada",
        "statement": "Dada la hipérbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ con excentricidad $e_1$ y su hipérbola conjugada $\\frac{y^2}{16} - \\frac{x^2}{9} = 1$ con excentricidad $e_2$, calcula el valor exacto de $e_1^2 + e_2^2$ (como fracción irreducible).",
        "answer": "625/144",
        "alternatives": [
          "625/144"
        ],
        "placeholder": "Fracción irreducible (ej. 625/144)...",
        "whyCorrect": "Ambas hipérbolas comparten $c = \\sqrt{9 + 16} = 5$. Para la primera $a_1 = 3 \\implies e_1 = \\frac{5}{3}$; para su conjugada $a_2 = 4 \\implies e_2 = \\frac{5}{4}$. Así $e_1^2 + e_2^2 = \\frac{25}{9} + \\frac{25}{16} = \\frac{625}{144}$.",
        "reviewTip": "Dos hipérbolas conjugadas comparten el mismo $c$ y cumplen siempre la identidad notable $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$, equivalente a $e_1^2 + e_2^2 = e_1^2 e_2^2$.",
        "hints": [
          "Calcula la semidistancia focal común: $c = \\sqrt{9 + 16} = 5$.",
          "Obtén cada excentricidad: en la primera el semieje transverso es $a_1 = 3$ ($e_1 = \\frac{5}{3}$); en la conjugada es $a_2 = 4$ ($e_2 = \\frac{5}{4}$).",
          "Suma $e_1^2 + e_2^2 = \\frac{25}{9} + \\frac{25}{16}$ con denominador común $144$."
        ],
        "solutionSteps": [
          "Ambas hipérbolas tienen la misma semidistancia focal: $c = \\sqrt{9 + 16} = \\sqrt{25} = 5$.",
          "Calculamos las excentricidades: para $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$, $a_1 = 3 \\implies e_1 = \\frac{5}{3}$; para su conjugada $\\frac{y^2}{16} - \\frac{x^2}{9} = 1$, $a_2 = 4 \\implies e_2 = \\frac{5}{4}$.",
          "Sumamos los cuadrados: $e_1^2 + e_2^2 = \\frac{25}{9} + \\frac{25}{16} = \\frac{25(16 + 9)}{144} = \\frac{25 \\cdot 25}{144} = \\frac{625}{144}$ ($\\because \\operatorname{MCD}(625, 144) = 1$) $\\implies \\therefore\\; \\frac{625}{144} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "hiperbola-equilatera-conjugada": [
            "Calcula la semidistancia focal común: $c = \\sqrt{9 + 16} = 5$.",
            "Obtén cada excentricidad: en la primera el semieje transverso es $a_1 = 3$ ($e_1 = \\frac{5}{3}$); en la conjugada es $a_2 = 4$ ($e_2 = \\frac{5}{4}$).",
            "Suma $e_1^2 + e_2^2 = \\frac{25}{9} + \\frac{25}{16}$ con denominador común $144$."
          ],
          "excentricidad-lado-recto-hiperbola": [
            "Recuerda que para cualquier par de hipérbolas conjugadas $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = \\frac{a_1^2 + b_1^2}{c^2} = 1$.",
            "Multiplica por $e_1^2 e_2^2$: $e_1^2 + e_2^2 = (e_1 e_2)^2$.",
            "Como $e_1 e_2 = \\frac{5}{3} \\cdot \\frac{5}{4} = \\frac{25}{12}$, resulta $\\left(\\frac{25}{12}\\right)^2 = \\frac{625}{144}$."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'hiperbola-canonica-ejes',
        question: '¿Cómo se identifica si una hipérbola en forma ordinaria es horizontal o vertical?',
        options: [
          'Observando cuál de los dos denominadores es más grande',
          'Observando cuál de los dos términos cuadráticos tiene signo positivo',
          'Calculando el valor del lado recto',
          'Revisando si el centro $(h, k)$ está en el primer cuadrante'
        ],
        correctIndex: 1,
        explanation: 'En la hipérbola el término con signo positivo determina el eje transverso: si es $(x - h)^2$, es horizontal; si es $(y - k)^2$, es vertical.'
      },
      {
        methodId: 'asintotas-rectangulo-fundamental',
        question: '¿Cuáles son las ecuaciones de las asíntotas de la hipérbola vertical $\\frac{y^2}{25} - \\frac{x^2}{4} = 1$?',
        options: [
          '$y = \\pm\\frac{5}{2}x$',
          '$y = \\pm\\frac{2}{5}x$',
          '$y = \\pm\\frac{25}{4}x$',
          '$y = \\pm x$'
        ],
        correctIndex: 0,
        explanation: 'Al igualar a cero queda $\\frac{y^2}{25} = \\frac{x^2}{4} \\implies y = \\pm\\frac{5}{2}x$.'
      },
      {
        methodId: 'excentricidad-lado-recto-hiperbola',
        question: '¿En qué intervalo se encuentra siempre la excentricidad $e$ de una hipérbola?',
        options: [
          '$0 < e < 1$',
          '$e = 1$',
          '$e > 1$',
          '$e = 0$'
        ],
        correctIndex: 2,
        explanation: 'Como $c = \\sqrt{a^2 + b^2} > a > 0$, el cociente $e = \\frac{c}{a}$ es siempre estrictamente mayor que $1$.'
      },
      {
        methodId: 'hiperbola-trasladada-tcp',
        question: '¿Qué condición sobre $A$ y $C$ en $Ax^2 + Cy^2 + Dx + Ey + F = 0$ caracteriza a una hipérbola (no degenerada)?',
        options: [
          '$A = C \\neq 0$',
          '$A \\cdot C = 0$',
          '$A \\cdot C > 0$ con $A \\neq C$',
          '$A \\cdot C < 0$ (signos opuestos)'
        ],
        correctIndex: 3,
        explanation: 'Una hipérbola sin rotación tiene coeficientes $A$ y $C$ de signos opuestos, es decir $AC < 0$.'
      },
      {
        methodId: 'hiperbola-equilatera-conjugada',
        question: '¿Qué propiedad geométrica cumplen las asíntotas de una hipérbola equilátera?',
        options: [
          'Son perpendiculares entre sí (forman un ángulo de $90^\\circ$)',
          'Son paralelas entre sí',
          'Siempre coinciden con las rectas $y = \\pm 2x$',
          'No existen asíntotas reales'
        ],
        correctIndex: 0,
        explanation: 'Cuando $a = b$, las pendientes de las asíntotas en posición estándar son $+1$ y $-1$, cuyo producto es $-1$ (perpendiculares).'
      }
    ]
  });
})(window.MatInteractiva);
