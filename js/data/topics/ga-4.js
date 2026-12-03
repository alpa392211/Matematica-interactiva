/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — La Elipse: Focos, Ejes, Excentricidad y Propiedades Geométricas
   Archivo: js/data/topics/ga-4.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-4',
    title: 'La Elipse: Focos, Ejes, Excentricidad y Propiedades Geométricas',
    summary: 'Lugar geométrico de la elipse con suma constante de distancias a los focos, formas canónica, ordinaria y general, relación pitagórica a² = b² + c², excentricidad, lado recto y propiedad acústica/óptica.',
    graphPreset: '3*sqrt(1 - x^2/25)',
    interactiveGraph: {
      mode: 'conic',
      title: 'Explorador Interactivo de la Elipse',
      description: 'Explora los semiejes $a$ y $b$, la ubicación de los focos $F_1, F_2$ y cómo la excentricidad $e = c/a$ controla el alargamiento de la elipse.',
      conic: {
        type: 'ellipse',
        h: 0,
        k: 0,
        a: 5,
        b: 3,
        orientation: 'horizontal'
      },
      fnExpr: '3*sqrt(1 - x^2/25)',
      initialX0: 0,
      presets: [
        {
          label: 'Horizontal: $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$',
          expr: '3*sqrt(1 - x^2/25)',
          conic: { type: 'ellipse', h: 0, k: 0, a: 5, b: 3, orientation: 'horizontal' },
          x0: 0
        },
        {
          label: 'Vertical: $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$',
          expr: '5*sqrt(1 - x^2/9)',
          conic: { type: 'ellipse', h: 0, k: 0, a: 5, b: 3, orientation: 'vertical' },
          x0: 0
        },
        {
          label: 'Trasladada: $\\frac{(x-2)^2}{16} + \\frac{(y+1)^2}{9} = 1$',
          expr: '-1 + 3*sqrt(1 - (x - 2)^2/16)',
          conic: { type: 'ellipse', h: 2, k: -1, a: 4, b: 3, orientation: 'horizontal' },
          x0: 2
        }
      ]
    },
    theory: {
      intro: [
        'La **elipse** es el lugar geométrico de todos los puntos $P(x, y)$ del plano cuya **suma de distancias** a dos puntos fijos $F_1$ y $F_2$ (llamados **focos**) es una constante positiva $2a$, estrictamente mayor que la distancia $2c$ entre los focos: $d(P, F_1) + d(P, F_2) = 2a$.',
        'Su forma y tamaño quedan regidos por el **semieje mayor $a$**, el **semieje menor $b$** y la **semidistancia focal $c$**, ligados por la relación fundamental $a^2 = b^2 + c^2$ ($a > b > 0$). Las órbitas planetarias de Kepler, los arcos arquitectónicos y las cámaras acústicas elípticas se modelan directamente con esta cónica.'
      ],
      prerequisites: [
        'Distancia entre dos puntos y Teorema de Pitágoras.',
        'Completar el trinomio cuadrado perfecto (TCP) con coeficientes distintos de $1$ en $x^2$ e $y^2$.',
        'Simetría respecto a los ejes coordenados y traslación de ejes al centro $C(h, k)$.'
      ],
      detailedExplanation: [
        'Al situar los focos en $F_1(-c, 0)$ y $F_2(c, 0)$ con $0 < c < a$, la condición $d(P, F_1) + d(P, F_2) = 2a$ se traduce en $\\sqrt{(x + c)^2 + y^2} + \\sqrt{(x - c)^2 + y^2} = 2a$. Aislando un radical, elevando al cuadrado dos veces y definiendo $b^2 = a^2 - c^2 > 0$, se obtiene la **forma canónica horizontal** $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$. Si los focos se ubican sobre el eje vertical $F_1(0, -c)$ y $F_2(0, c)$, el denominador mayor $a^2$ acompaña a $y^2$: $\\frac{x^2}{b^2} + \\frac{y^2}{a^2} = 1$.',
        'En la **forma ordinaria trasladada** con centro $C(h, k)$, la orientación se reconoce inmediatamente buscando cuál denominador es el mayor ($a^2 > b^2$): en $\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1$ el eje mayor es horizontal, con vértices $(h \\pm a, k)$, covértices $(h, k \\pm b)$ y focos $(h \\pm c, k)$; en $\\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1$ el eje mayor es vertical, con vértices $(h, k \\pm a)$, covértices $(h \\pm b, k)$ y focos $(h, k \\pm c)$.',
        'La **excentricidad** $e = \\frac{c}{a} = \\sqrt{1 - \\frac{b^2}{a^2}}$ satisface siempre $0 < e < 1$ y mide qué tan achatada es la elipse: cuando $e \\to 0$ ($c \\to 0$), los focos se acercan al centro y la elipse se aproxima a una circunferencia; cuando $e \\to 1$, la elipse se vuelve muy alargada. Además, cada foco posee un **lado recto** de longitud $LR = \\frac{2b^2}{a}$, una directriz asociada a distancia $\\frac{a}{e} = \\frac{a^2}{c}$ del centro, y el área encerrada por la elipse es $A = \\pi ab$.',
        'En forma general sin rotación, $Ax^2 + Cy^2 + Dx + Ey + F = 0$ representa una elipse cuando $A$ y $C$ tienen el **mismo signo** y $A \\neq C$ (siempre que al completar cuadrados el miembro derecho resulte positivo). Geométricamente, la elipse cumple la **propiedad reflectora focal**: toda onda de luz o sonido emitida desde el foco $F_1$ rebota en cualquier punto de la elipse y converge exactamente en el otro foco $F_2$.'
      ],
      simpleIntro: 'Imagina clavar dos chinchetas (los focos) y atar entre ellas una cuerda floja de longitud $2a$: si tensas la cuerda con un lápiz y das toda la vuelta, dibujas una elipse perfecta. En su ecuación siempre hay un signo $+$ entre fracciones igualadas a $1$, y el denominador más grande te dice si la elipse está acostada o parada.',
      simplePrereqs: 'Necesitas manejar Pitágoras, completar cuadrados sacando factor común, y reconocer fracciones equivalentes.',
      detailedSimple: [
        'En la elipse el número más grande siempre es $a$ (la mitad del eje mayor), que funciona como la hipotenusa en $a^2 = b^2 + c^2$.',
        'Mira debajo de $x^2$ y de $y^2$: el denominador mayor es $a^2$ y te avisa de inmediato hacia qué dirección se estira la elipse y dónde viven sus focos.',
        'La excentricidad $e = c/a$ es un número entre $0$ y $1$: cerca de $0$ parece un círculo casi redondo; cerca de $1$ parece un óvalo muy estirado.',
        'En forma general reconoces una elipse porque $x^2$ e $y^2$ tienen el mismo signo pero números diferentes; completa cuadrados y divide todo por el número de la derecha para dejar un $1$.'
      ],
      concepts: [
        {
          title: 'Relación Pitagórica $a^2 = b^2 + c^2$',
          body: 'En toda elipse, $a$ es el semieje mayor (distancia centro–vértice), $b$ es el semieje menor (centro–covértice) y $c$ es la semidistancia focal (centro–foco). Un covértice $B$ satisface $BF_1 = BF_2 = a$, formando un triángulo rectángulo de catetos $b, c$ e hipotenusa $a$.',
          simple: 'Recuerda que en la elipse $a$ manda (siempre es mayor que $b$ y que $c$), así que $c = \\sqrt{a^2 - b^2}$ lleva signo menos.'
        },
        {
          title: 'Excentricidad $e = \\frac{c}{a} \\in (0, 1)$',
          body: 'Mide el grado de alargamiento de la elipse. Cuanto menor es $e$, más circular es la curva; cuanto más se acerca $e$ a $1$, más estrecha y alargada se vuelve.',
          simple: 'Piensa en $e$ como el porcentaje de "estiramiento": $0$ sería un círculo perfecto y $0.99$ un óvalo casi plano.'
        },
        {
          title: 'Lado Recto $LR = \\frac{2b^2}{a}$ y Directrices',
          body: 'Cada cuerda focal perpendicular al eje mayor mide $\\frac{2b^2}{a}$. Las dos directrices son perpendiculares al eje mayor y se sitúan a distancia $\\frac{a}{e} = \\frac{a^2}{c}$ del centro.',
          simple: 'El lado recto te da el ancho exacto de la elipse pasando por cada foco, lo que ayuda a dibujarla sin deformarla.'
        },
        {
          title: 'Propiedad Reflectora Bifocal y Tangente',
          body: 'La recta normal en cualquier punto $P_0$ de la elipse biseca el ángulo $\\angle F_1P_0F_2$. En forma canónica horizontal, la tangente en $P_0(x_0, y_0)$ es $\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1$.',
          simple: 'En una sala elíptica, si susurras desde un foco, todas las ondas rebotan en las paredes y llegan nítidas al otro foco.'
        }
      ],
      formulas: [
        {
          label: 'Formas Ordinarias (Horizontal y Vertical) y Relación Fundamental',
          expr: '\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1 \\quad ; \\quad \\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1 \\qquad (a > b > 0,\\; c = \\sqrt{a^2 - b^2})',
          note: 'Siempre se cumple $a > b > 0$: el denominador mayor indica la orientación del eje mayor (donde se ubican vértices y focos).',
          simple: 'Signo $+$ entre las fracciones e igual a $1$; el denominador más grande es siempre $a^2$.'
        },
        {
          label: 'Excentricidad, Lado Recto, Directrices y Área',
          expr: 'e = \\frac{c}{a} \\in (0, 1) \\quad ; \\quad LR = \\frac{2b^2}{a} \\quad ; \\quad d_{\\text{dir}} = \\frac{a^2}{c} \\quad ; \\quad \\text{Área} = \\pi a b',
          note: 'Para cualquier punto $P$ de la elipse se cumple también la definición foco–directriz $\\frac{d(P, F)}{d(P, D)} = e$.',
          simple: 'Conocer $a, b$ y $c$ te desbloquea al instante todas las métricas clave de la elipse.'
        },
        {
          label: 'Tangente en $P_0(x_0, y_0)$ y con Pendiente $m$',
          expr: '\\frac{(x_0 - h)(x - h)}{a^2} + \\frac{(y_0 - k)(y - k)}{b^2} = 1 \\qquad ; \\qquad y = mx \\pm \\sqrt{a^2 m^2 + b^2}',
          note: 'La segunda fórmula corresponde a la elipse canónica horizontal $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
          simple: 'La regla del desdoblamiento vuelve a funcionar en elipses: cambia un factor de cada cuadrado por las coordenadas del punto de contacto.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema de la Ecuación Canónica',
          title: 'Deducción de $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ desde la Suma Constante $2a$',
          hypothesis: 'Sean los focos $F_1(-c, 0)$ y $F_2(c, 0)$ con $0 < c < a$, y sea $b = \\sqrt{a^2 - c^2} > 0$.',
          statement: 'Un punto $P(x, y)$ satisface $d(P, F_1) + d(P, F_2) = 2a$ si y solo si $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
          proofSteps: [
            'Escribimos $\\sqrt{(x + c)^2 + y^2} = 2a - \\sqrt{(x - c)^2 + y^2}$ y elevamos al cuadrado: $(x + c)^2 + y^2 = 4a^2 - 4a\\sqrt{(x - c)^2 + y^2} + (x - c)^2 + y^2$.',
            'Simplificando $x^2, y^2, c^2$ y dividiendo entre $4$ resulta $a\\sqrt{(x - c)^2 + y^2} = a^2 - cx$.',
            'Elevamos nuevamente al cuadrado: $a^2(x^2 - 2cx + c^2 + y^2) = a^4 - 2a^2cx + c^2x^2$, que al agrupar produce $(a^2 - c^2)x^2 + a^2y^2 = a^2(a^2 - c^2)$.',
            'Sustituyendo $b^2 = a^2 - c^2$ y dividiendo entre $a^2 b^2 > 0$ se obtiene $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$. $\\blacksquare$'
          ],
          simple: 'Aislar una raíz y elevar al cuadrado dos veces elimina ambos radicales y revela de forma natural la relación $b^2 = a^2 - c^2$.'
        },
        {
          badge: 'Teorema del Lado Recto',
          title: 'Longitud de la Cuerda Focal Perpendicular ($LR = \\frac{2b^2}{a}$)',
          hypothesis: 'Sea la elipse canónica horizontal $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ con focos en $(\\pm c, 0)$ y $c^2 = a^2 - b^2$.',
          statement: 'La cuerda que pasa por cualquiera de los focos perpendicularmente al eje mayor tiene longitud exacta $\\frac{2b^2}{a}$.',
          proofSteps: [
            'Evaluamos la ecuación de la elipse en la abscisa focal $x = c$: $\\frac{c^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
            'Despejamos $\\frac{y^2}{b^2} = 1 - \\frac{c^2}{a^2} = \\frac{a^2 - c^2}{a^2} = \\frac{b^2}{a^2}$, de donde $y^2 = \\frac{b^4}{a^2}$.',
            'Extraemos raíz cuadrada: $y = \\pm \\frac{b^2}{a}$. Los extremos del lado recto son $\\left(c, \\frac{b^2}{a}\\right)$ y $\\left(c, -\\frac{b^2}{a}\\right)$, cuya distancia es $LR = \\frac{b^2}{a} - \\left(-\\frac{b^2}{a}\\right) = \\frac{2b^2}{a}$. $\\blacksquare$'
          ],
          simple: 'Al enchufar $x = c$ en la ecuación de la elipse y usar $a^2 - c^2 = b^2$, la altura sale $b^2/a$ hacia arriba y hacia abajo, sumando $2b^2/a$.'
        }
      ]
    },
    methods: [
      {
        id: 'elipse-canonica-ejes',
        badge: 'Forma 1 · Canónica centrada',
        title: 'Elipse con centro en $(0, 0)$ y relación $a^2 = b^2 + c^2$',
        when: 'Cuando el centro está en el origen (por simetría de focos o vértices) y conoces dos de los tres parámetros $a, b, c$.',
        idea: 'Identifica si el eje mayor es horizontal o vertical, usa $a^2 = b^2 + c^2$ para hallar el parámetro faltante y coloca $a^2$ bajo la variable del eje mayor.',
        simple: 'Encuentra $a^2$ y $b^2$ con Pitágoras invertido ($b^2 = a^2 - c^2$), y pon el grande debajo de la letra donde están los focos.',
        steps: [
          'Determina si los vértices y focos están sobre el eje $x$ (horizontal) o sobre el eje $y$ (vertical).',
          'Halla los valores de $a, b, c$ usando $a^2 = b^2 + c^2$.',
          'Escribe $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ (horizontal) o $\\frac{x^2}{b^2} + \\frac{y^2}{a^2} = 1$ (vertical).'
        ],
        miniExample: 'Focos $(\\pm 3, 0)$ y vértices $(\\pm 5, 0)$: $a = 5, c = 3 \\implies b^2 = 25 - 9 = 16 \\implies \\frac{x^2}{25} + \\frac{y^2}{16} = 1$.',
        moreExamples: [
          {
            title: 'Elipse vertical a partir de eje mayor y focos',
            problem: 'Halla la ecuación de la elipse con focos en $(0, \\pm 4)$ y eje mayor de longitud $10$.',
            steps: [
              'Como los focos están en el eje $y$, el eje mayor es vertical y $c = 4$.',
              'De $2a = 10$ resulta $a = 5$, luego $b^2 = a^2 - c^2 = 25 - 16 = 9$.',
              'Escribimos la forma canónica vertical: $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$.'
            ],
            result: '$\\frac{x^2}{9} + \\frac{y^2}{25} = 1$'
          },
          {
            title: 'Elipse centrada que pasa por un punto dado',
            problem: 'Halla la elipse centrada en el origen con eje mayor horizontal $2a = 12$ que pasa por $(3, 2)$.',
            steps: [
              'Tenemos $a = 6$ ($a^2 = 36$), luego $\\frac{x^2}{36} + \\frac{y^2}{b^2} = 1$.',
              'Sustituimos $(3, 2)$: $\\frac{9}{36} + \\frac{4}{b^2} = 1 \\implies \\frac{4}{b^2} = \\frac{3}{4} \\implies b^2 = \\frac{16}{3}$.',
              'La ecuación es $\\frac{x^2}{36} + \\frac{3y^2}{16} = 1$.'
            ],
            result: '$\\frac{x^2}{36} + \\frac{3y^2}{16} = 1$'
          }
        ],
        tags: ['geometria-analitica', 'elipse', 'canonica']
      },
      {
        id: 'elipse-trasladada-centro',
        badge: 'Forma 2 · Ordinaria trasladada',
        title: 'Elipse con centro $C(h, k)$ a partir de vértices, focos o ejes',
        when: 'Cuando el centro no está en el origen y se proporcionan vértices, focos o extremos de los ejes.',
        idea: 'Calcula el centro $C(h, k)$ como punto medio de los vértices o de los focos, obtén $a, b, c$ por distancias al centro y arma la ecuación ordinaria.',
        simple: 'El centro siempre está exactamente a la mitad entre los dos focos (o entre los dos vértices); desde ahí mides $a$, $b$ y $c$.',
        steps: [
          'Calcula el centro $C(h, k)$ como punto medio del par de focos o vértices dado.',
          'Observa cuál coordenada varía entre los focos para decidir si la elipse es horizontal o vertical.',
          'Determina $a, b, c$ con $a^2 = b^2 + c^2$ y escribe la ecuación ordinaria.'
        ],
        miniExample: 'Focos $(1, 2)$ y $(7, 2)$ con $a = 5$: centro $C(4, 2)$, $c = 3$, $b^2 = 16 \\implies \\frac{(x - 4)^2}{25} + \\frac{(y - 2)^2}{16} = 1$.',
        moreExamples: [
          {
            title: 'Elipse vertical a partir de vértices y focos',
            problem: 'Halla la ecuación de la elipse con vértices $V_1(2, -1)$, $V_2(2, 9)$ y focos $F_1(2, 1)$, $F_2(2, 7)$.',
            steps: [
              'El centro es el punto medio de $V_1$ y $V_2$: $C(2, 4)$, con eje mayor vertical.',
              'Medimos $a = 9 - 4 = 5$ y $c = 7 - 4 = 3$, por lo que $b^2 = 25 - 9 = 16$.',
              'Escribimos $\\frac{(x - 2)^2}{16} + \\frac{(y - 4)^2}{25} = 1$.'
            ],
            result: '$\\frac{(x - 2)^2}{16} + \\frac{(y - 4)^2}{25} = 1$'
          },
          {
            title: 'Elipse con centro, excentricidad y un vértice',
            problem: 'Determina la elipse de centro $C(-3, 1)$, un vértice en $(2, 1)$ y excentricidad $e = \\frac{3}{5}$.',
            steps: [
              'Como $C(-3, 1)$ y $V(2, 1)$ tienen igual ordenada, el eje mayor es horizontal y $a = 2 - (-3) = 5$.',
              'De $e = \\frac{c}{a} = \\frac{3}{5}$ resulta $c = 3$, y por tanto $b^2 = 25 - 9 = 16$.',
              'La ecuación ordinaria es $\\frac{(x + 3)^2}{25} + \\frac{(y - 1)^2}{16} = 1$.'
            ],
            result: '$\\frac{(x + 3)^2}{25} + \\frac{(y - 1)^2}{16} = 1$'
          }
        ],
        tags: ['geometria-analitica', 'elipse', 'traslacion']
      },
      {
        id: 'elipse-forma-general-tcp',
        badge: 'Forma 3 · Forma general por TCP',
        title: 'Reducir $Ax^2 + Cy^2 + Dx + Ey + F = 0$ completando cuadrados',
        when: 'Cuando la ecuación viene expandida con $A$ y $C$ del mismo signo ($A \\neq C$).',
        idea: 'Agrupa $x$ con $x$ y $y$ con $y$, factoriza $A$ y $C$ antes de completar cuadrados, compensa el lado derecho multiplicando por $A$ y $C$, y divide toda la ecuación para igualar a $1$.',
        simple: 'Saca factor común a $A$ y a $C$, completa cuadrados cuidando multiplicar por $A$ y $C$ lo que sumas a la derecha, y divide todo entre el número final para dejar un $1$.',
        steps: [
          'Agrupa $A(x^2 + \\frac{D}{A}x) + C(y^2 + \\frac{E}{C}y) = -F$.',
          'Completa el TCP dentro de cada paréntesis y suma $A\\left(\\frac{D}{2A}\\right)^2 + C\\left(\\frac{E}{2C}\\right)^2$ en el miembro derecho.',
          'Divide toda la ecuación por el valor positivo del miembro derecho para obtener la forma ordinaria igualada a $1$.'
        ],
        miniExample: '$4x^2 + 9y^2 - 16x + 18y - 11 = 0 \\implies 4(x - 2)^2 + 9(y + 1)^2 = 11 + 16 + 9 = 36 \\implies \\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{4} = 1$.',
        moreExamples: [
          {
            title: 'Reducción de elipse vertical desde forma general',
            problem: 'Lleva $25x^2 + 9y^2 + 50x - 36y - 164 = 0$ a forma ordinaria y halla sus semiejes.',
            steps: [
              'Agrupamos: $25(x^2 + 2x) + 9(y^2 - 4y) = 164$.',
              'Completamos cuadrados: $25(x + 1)^2 + 9(y - 2)^2 = 164 + 25(1) + 9(4) = 225$.',
              'Dividimos entre $225$: $\\frac{(x + 1)^2}{9} + \\frac{(y - 2)^2}{25} = 1$, centro $(-1, 2)$, $a = 5, b = 3$ (vertical).'
            ],
            result: '$\\frac{(x + 1)^2}{9} + \\frac{(y - 2)^2}{25} = 1$ ($a = 5, b = 3$)'
          },
          {
            title: 'Detectar elipse degenerada en un punto o conjunto vacío',
            problem: 'Clasifica $4x^2 + y^2 - 8x + 6y + 13 = 0$.',
            steps: [
              'Agrupamos: $4(x^2 - 2x) + (y^2 + 6y) = -13$.',
              'Completamos cuadrados: $4(x - 1)^2 + (y + 3)^2 = -13 + 4(1) + 9 = 0$.',
              'Como la suma de dos términos no negativos vale $0$, la única solución real es el punto único $(1, -3)$.'
            ],
            result: 'Elipse degenerada: punto único $(1, -3)$'
          }
        ],
        tags: ['geometria-analitica', 'elipse', 'tcp']
      },
      {
        id: 'excentricidad-lado-recto',
        badge: 'Forma 4 · Excentricidad y métricas',
        title: 'Cálculo de $e = c/a$, lado recto $2b^2/a$, directrices y área $\\pi ab$',
        when: 'Cuando el ejercicio combina condiciones de excentricidad, lado recto, directrices o área para hallar la ecuación o analizar la elipse.',
        idea: 'Expresa $c = ea$ y $b^2 = a^2(1 - e^2)$, o despeja $a$ y $b$ usando $LR = \\frac{2b^2}{a}$ junto con $a^2 = b^2 + c^2$.',
        simple: 'Si te dan $e$, recuerda que $c = e \\cdot a$; con esa sustitución casi cualquier problema se convierte en una ecuación sencilla en $a$.',
        steps: [
          'Identifica los datos métricos dados ($e$, $LR$, directrices o área).',
          'Relaciónalos mediante $e = \\frac{c}{a}$, $LR = \\frac{2b^2}{a}$, $d_{\\text{dir}} = \\frac{a^2}{c}$ y $a^2 = b^2 + c^2$.',
          'Resuelve el sistema para $a^2$ y $b^2$ y comprueba que $0 < b < a$ y $0 < e < 1$.'
        ],
        miniExample: 'Si $a = 10$ y $e = \\frac{3}{5}$: $c = 6$, $b^2 = 100 - 36 = 64$, $b = 8$, $LR = \\frac{2(64)}{10} = \\frac{64}{5} = 12.8$.',
        moreExamples: [
          {
            title: 'Hallar la elipse a partir del lado recto y la excentricidad',
            problem: 'Halla la elipse canónica horizontal con excentricidad $e = \\frac{4}{5}$ y lado recto $LR = \\frac{18}{5}$.',
            steps: [
              'De $e = \\frac{4}{5}$ tenemos $\\frac{b^2}{a^2} = 1 - e^2 = 1 - \\frac{16}{25} = \\frac{9}{25}$, así que $b^2 = \\frac{9}{25}a^2$.',
              'Sustituimos en $LR = \\frac{2b^2}{a} = \\frac{18}{25}a = \\frac{18}{5} \\implies a = 5$.',
              'Entonces $a^2 = 25$ y $b^2 = 9$, dando $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$.'
            ],
            result: '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$'
          },
          {
            title: 'Órbita planetaria: perihelio y afelio',
            problem: 'Un planeta sigue una órbita elíptica con semieje mayor $a = 10$ UA y excentricidad $e = 0.2$. Halla sus distancias mínima (perihelio) y máxima (afelio) al Sol ubicado en un foco.',
            steps: [
              'Calculamos $c = ea = 0.2(10) = 2$ UA.',
              'La distancia mínima del foco al vértice cercano es $r_{\\min} = a - c = 10 - 2 = 8$ UA.',
              'La distancia máxima al vértice lejano es $r_{\\max} = a + c = 10 + 2 = 12$ UA.'
            ],
            result: 'Perihelio: $8$ UA; Afelio: $12$ UA'
          }
        ],
        tags: ['geometria-analitica', 'excentricidad', 'lado-recto', 'elipse']
      },
      {
        id: 'propiedad-focal-tangentes',
        badge: 'Forma 5 · Propiedad focal y tangentes',
        title: 'Suma focal $PF_1 + PF_2 = 2a$, arcos y tangentes por desdoblamiento',
        when: 'Para problemas de suma de distancias a focos, arcos semielípticos, galerías de susurros y tangentes a elipses.',
        idea: 'Usa $d(P, F_1) + d(P, F_2) = 2a$ para relacionar radios focales o perímetros de triángulos focales, y aplica desdoblamiento $\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1$ para tangentes.',
        simple: 'Cualquier punto de la elipse cumple que sus dos distancias a los focos suman exactamente $2a$; y para tangentes en un punto de la curva, desdobla los cuadrados.',
        steps: [
          'En problemas de distancias focales, identifica $a$ y $c$ para explotar $PF_1 + PF_2 = 2a$ y $F_1F_2 = 2c$.',
          'En problemas de tangencia en $P_0(x_0, y_0)$ sobre la curva, aplica $\\frac{(x_0 - h)(x - h)}{a^2} + \\frac{(y_0 - k)(y - k)}{b^2} = 1$.',
          'Si te dan una pendiente $m$, usa $y = mx \\pm \\sqrt{a^2 m^2 + b^2}$ (o sustituye e impón $\\Delta = 0$).'
        ],
        miniExample: 'Tangente a $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ en $\\left(4, \\frac{9}{5}\\right)$: $\\frac{4x}{25} + \\frac{(9/5)y}{9} = 1 \\implies \\frac{4x}{25} + \\frac{y}{5} = 1 \\implies 4x + 5y = 25$.',
        moreExamples: [
          {
            title: 'Perímetro constante del triángulo focal $\\triangle PF_1F_2$',
            problem: 'Si $P$ es cualquier punto de $\\frac{x^2}{169} + \\frac{y^2}{144} = 1$, calcula el perímetro del triángulo $PF_1F_2$.',
            steps: [
              'Identificamos $a = \\sqrt{169} = 13$ y $b = \\sqrt{144} = 12$.',
              'Hallamos $c = \\sqrt{a^2 - b^2} = \\sqrt{169 - 144} = 5$, por lo que $F_1F_2 = 2c = 10$.',
              'El perímetro es $PF_1 + PF_2 + F_1F_2 = 2a + 2c = 26 + 10 = 36$.'
            ],
            result: 'Perímetro $= 36$'
          },
          {
            title: 'Tangentes a una elipse paralelas a una recta dada',
            problem: 'Halla las rectas tangentes a $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ que son paralelas a $y = x + 3$.',
            steps: [
              'Identificamos $a^2 = 16$, $b^2 = 9$ y pendiente $m = 1$.',
              'Aplicamos la condición de tangencia $y = mx \\pm \\sqrt{a^2 m^2 + b^2}$.',
              'Calculamos $\\sqrt{16(1)^2 + 9} = \\sqrt{25} = 5$, resultando $y = x + 5$ y $y = x - 5$.'
            ],
            result: '$y = x + 5$ y $y = x - 5$'
          }
        ],
        tags: ['geometria-analitica', 'tangente', 'propiedad-focal', 'elipse']
      }
    ],
    examples: [
      {
        title: 'Reducción completa de una elipse general a forma ordinaria',
        difficulty: 'intermedio',
        problem: 'Dada la ecuación $9x^2 + 4y^2 - 36x + 24y + 36 = 0$, determina su forma ordinaria, centro, vértices, covértices, focos, excentricidad y lado recto.',
        simple: 'Agrupamos las $x$ y las $y$, sacamos $9$ y $4$ como factor común, completamos cuadrados compensando el lado derecho, dividimos entre $36$ y leemos todos los elementos.',
        methodId: 'elipse-forma-general-tcp',
        steps: [
          {
            title: 'Agrupar las variables y factorizar los coeficientes cuadráticos',
            math: '9(x^2 - 4x) + 4(y^2 + 6y) = -36',
            reason: 'Tanto 9 como 4 son positivos y distintos, señal típica de una elipse.'
          },
          {
            title: 'Completar cuadrados dentro de cada paréntesis y compensar el lado derecho',
            math: '9(x^2 - 4x + 4) + 4(y^2 + 6y + 9) = -36 + 9(4) + 4(9) \\implies 9(x - 2)^2 + 4(y + 3)^2 = 36',
            reason: 'Se suma 9·4 = 36 y 4·9 = 36 al miembro derecho para preservar la igualdad.'
          },
          {
            title: 'Dividir toda la ecuación entre 36 para llegar a la forma ordinaria',
            math: '\\frac{(x - 2)^2}{4} + \\frac{(y + 3)^2}{9} = 1 \\implies C(2, -3),\\; a = 3,\\; b = 2 \\text{ (eje mayor vertical)}',
            reason: 'El denominador mayor (9) está debajo de (y + 3)², por lo que el eje mayor es vertical.'
          },
          {
            title: 'Calcular c, vértices, covértices, focos, excentricidad y lado recto',
            math: 'c = \\sqrt{9 - 4} = \\sqrt{5} \\implies V(2, -3 \\pm 3),\\; B(2 \\pm 2, -3),\\; F(2, -3 \\pm \\sqrt{5}),\\; e = \\frac{\\sqrt{5}}{3},\\; LR = \\frac{2(4)}{3} = \\frac{8}{3}',
            reason: 'En una elipse vertical, a y c se suman/restan en la coordenada y del centro, mientras b se aplica en x.'
          }
        ],
        finalAnswer: '$\\frac{(x - 2)^2}{4} + \\frac{(y + 3)^2}{9} = 1$; $C(2, -3)$, $V_1(2, 0)$, $V_2(2, -6)$, $F(2, -3 \\pm \\sqrt{5})$, $e = \\frac{\\sqrt{5}}{3}$, $LR = \\frac{8}{3}$',
        alternativeMethods: [
          {
            methodId: 'elipse-trasladada-centro',
            badge: 'Método 2 · Hallar el centro mediante derivadas parciales / fórmulas directas',
            title: 'Usar $h = -\\frac{D}{2A}$ y $k = -\\frac{E}{2C}$ para localizar el centro al instante',
            when: 'Atajo útil para verificar que no hubo errores al completar cuadrados.',
            simple: 'Divides el coeficiente lineal entre el doble del cuadrático con signo cambiado para sacar el centro de una vez.',
            steps: [
              'Con $A = 9, D = -36$ y $C = 4, E = 24$: $h = -\\frac{-36}{2(9)} = 2$ y $k = -\\frac{24}{2(4)} = -3$.',
              'Evaluamos el lado derecho $R = Ah^2 + Ck^2 - F = 9(4) + 4(9) - 36 = 36$.',
              'Los denominadores son $\\frac{R}{A} = \\frac{36}{9} = 4 = b^2$ y $\\frac{R}{C} = \\frac{36}{4} = 9 = a^2$.'
            ],
            result: '$C(2, -3)$, $a = 3, b = 2$'
          },
          {
            methodId: 'excentricidad-lado-recto',
            badge: 'Método 3 · Verificación con el área y la relación $e = \\sqrt{1 - b^2/a^2}$',
            title: 'Comprobar excentricidad sin calcular $c$ previamente',
            when: 'Confirmación rápida de la razón geométrica entre los semiejes.',
            simple: 'Metemos $b^2/a^2 = 4/9$ dentro de $\\sqrt{1 - b^2/a^2}$ para verificar la excentricidad.',
            steps: [
              'Calculamos $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{4}{9}} = \\sqrt{\\frac{5}{9}} = \\frac{\\sqrt{5}}{3}$.',
              'Calculamos el área encerrada: $A = \\pi ab = \\pi(3)(2) = 6\\pi$.',
              'Confirmamos que $0 < e \\approx 0.745 < 1$, coherente con una elipse moderadamente alargada.'
            ],
            result: '$e = \\frac{\\sqrt{5}}{3}$, Área $= 6\\pi$'
          }
        ]
      },
      {
        title: 'Elipse a partir de sus focos y un punto sobre la curva',
        difficulty: 'intermedio',
        problem: 'Determina la ecuación canónica de la elipse cuyos focos son $F_1(-4, 0)$ y $F_2(4, 0)$ y que pasa por el punto $P(4, \\frac{9}{5})$.',
        simple: 'Como $P$ está justo arriba del foco $F_2(4, 0)$, la suma de sus distancias a los focos nos da $2a$ de golpe, y luego sacamos $b^2 = a^2 - c^2$.',
        methodId: 'propiedad-focal-tangentes',
        steps: [
          {
            title: 'Calcular las distancias desde P(4, 9/5) a ambos focos',
            math: 'd(P, F_2) = \\sqrt{(4 - 4)^2 + \\left(\\frac{9}{5} - 0\\right)^2} = \\frac{9}{5} \\quad ; \\quad d(P, F_1) = \\sqrt{(4 - (-4))^2 + \\left(\\frac{9}{5}\\right)^2} = \\sqrt{64 + \\frac{81}{25}}',
            reason: 'Aplicamos directamente la definición de elipse d(P, F₁) + d(P, F₂) = 2a.'
          },
          {
            title: 'Simplificar la raíz para d(P, F₁) con denominador común 25',
            math: 'd(P, F_1) = \\sqrt{\\frac{1600 + 81}{25}} = \\sqrt{\\frac{1681}{25}} = \\frac{41}{5}',
            reason: 'Notemos que 41² = 1681 (terna pitagórica 9-40-41 escalada por 1/5).'
          },
          {
            title: 'Sumar ambas distancias para hallar a',
            math: '2a = \\frac{41}{5} + \\frac{9}{5} = \\frac{50}{5} = 10 \\implies a = 5',
            reason: 'La suma focal constante es exactamente 2a.'
          },
          {
            title: 'Calcular b² = a² - c² y escribir la ecuación canónica',
            math: 'c = 4 \\implies b^2 = 5^2 - 4^2 = 25 - 16 = 9 \\implies \\frac{x^2}{25} + \\frac{y^2}{9} = 1',
            reason: 'Los focos están sobre el eje x, luego el eje mayor es horizontal.'
          }
        ],
        finalAnswer: '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$',
        alternativeMethods: [
          {
            methodId: 'excentricidad-lado-recto',
            badge: 'Método 2 · Reconocer la ordenada del lado recto $y = \\frac{b^2}{a}$',
            title: 'Usar que $x = c = 4$ implica $|y| = \\frac{b^2}{a}$',
            when: 'Cuando el punto dado tiene exactamente la abscisa de uno de los focos.',
            simple: 'Como $P$ está verticalmente encima del foco $F_2(4, 0)$, su altura $\\frac{9}{5}$ es la mitad del lado recto: $\\frac{b^2}{a} = \\frac{9}{5}$.',
            steps: [
              'De $\\frac{b^2}{a} = \\frac{9}{5}$ y $b^2 = a^2 - c^2 = a^2 - 16$, planteamos $\\frac{a^2 - 16}{a} = \\frac{9}{5}$.',
              'Multiplicamos por $5a$: $5a^2 - 9a - 80 = 0 \\implies (5a + 16)(a - 5) = 0$.',
              'Como $a > 0$, resulta $a = 5$ y $b^2 = 25 - 16 = 9$, dando $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$.'
            ],
            result: '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$'
          },
          {
            methodId: 'elipse-canonica-ejes',
            badge: 'Método 3 · Sustitución directa en $\\frac{x^2}{a^2} + \\frac{y^2}{a^2 - 16} = 1$',
            title: 'Resolver la ecuación bicuadrática en $a^2$',
            when: 'Funciona para cualquier punto $P(x_0, y_0)$ sobre la elipse, esté o no sobre un foco.',
            simple: 'Reemplazamos $b^2$ por $a^2 - 16$ y sustituimos el punto $(4, 9/5)$ para despejar $a^2$.',
            steps: [
              'Sustituimos $(4, 9/5)$: $\\frac{16}{a^2} + \\frac{81/25}{a^2 - 16} = 1$.',
              'Llamando $u = a^2 > 16$: $16(u - 16) + \\frac{81}{25}u = u(u - 16) \\implies 25u^2 - 881u + 6400 = 0$.',
              'Factorizamos $(u - 25)(25u - 256) = 0$; como $u > 16$, la única raíz válida es $u = a^2 = 25$ y $b^2 = 9$.'
            ],
            result: '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$'
          }
        ]
      },
      {
        title: 'Aplicación arquitectónica: arco semielíptico de un puente',
        difficulty: 'basico',
        problem: 'Un puente posee un arco semielíptico con una luz (base total) de $20\\text{ m}$ y una altura máxima en el centro de $6\\text{ m}$. Determina la altura del arco a $6\\text{ m}$ del centro y verifica si un camión de $4.5\\text{ m}$ de altura y $12\\text{ m}$ de ancho centrado puede cruzar sin tocar el arco.',
        simple: 'La base total es $2a = 20$ ($a = 10$) y la altura máxima es $b = 6$; armamos $\\frac{x^2}{100} + \\frac{y^2}{36} = 1$, enchufamos $x = 6$ y comparamos la altura resultante ($4.8\\text{ m}$) con $4.5\\text{ m}$.',
        methodId: 'elipse-canonica-ejes',
        steps: [
          {
            title: 'Plantear el sistema de coordenadas y los semiejes',
            math: '2a = 20 \\implies a = 10, \\quad b = 6 \\implies \\frac{x^2}{100} + \\frac{y^2}{36} = 1 \\quad (y \\ge 0)',
            reason: 'Ubicamos el origen en el centro de la calzada bajo el arco, con eje mayor horizontal.'
          },
          {
            title: 'Sustituir x = 6 (mitad del ancho del camión de 12 m)',
            math: '\\frac{6^2}{100} + \\frac{y^2}{36} = 1 \\implies \\frac{36}{100} + \\frac{y^2}{36} = 1',
            reason: 'Al circular centrado, los bordes superiores del camión se encuentran en x = -6 y x = 6.'
          },
          {
            title: 'Despejar y² y extraer la raíz positiva',
            math: '\\frac{y^2}{36} = 1 - \\frac{36}{100} = \\frac{64}{100} \\implies y^2 = 36 \\cdot \\frac{64}{100} \\implies y = 6 \\cdot \\frac{8}{10} = \\frac{24}{5} = 4.8\\text{ m}',
            reason: 'Se toma la raíz positiva porque el arco está por encima de la calzada (y ≥ 0).'
          },
          {
            title: 'Comparar el claro disponible con la altura del vehículo',
            math: 'y(6) = 4.8\\text{ m} > 4.5\\text{ m} \\implies \\text{Holgura} = 0.3\\text{ m} = 30\\text{ cm}',
            reason: 'Como 4.8 m > 4.5 m, el camión pasa sin tocar el arco con 30 cm de margen.'
          }
        ],
        finalAnswer: 'Altura a $6\\text{ m}$ del centro: $y = 4.8\\text{ m}$; sí cruza con $0.3\\text{ m}$ de holgura',
        alternativeMethods: [
          {
            methodId: 'excentricidad-lado-recto',
            badge: 'Método 2 · Parametrización trigonométrica $x = a\\cos t, y = b\\sin t$',
            title: 'Usar el ángulo excéntrico $t$ con $\\cos t = \\frac{6}{10} = \\frac{3}{5}$',
            when: 'Aprovecha ternas pitagóricas $3$-$4$-$5$ sin trabajar con cuadrados grandes.',
            simple: 'Si $\\cos t = 3/5$, por Pitágoras $\\sin t = 4/5$, así que $y = 6(4/5) = 4.8\\text{ m}$ al instante.',
            steps: [
              'Escribimos $x = 10\\cos t = 6 \\implies \\cos t = \\frac{3}{5}$.',
              'Como el arco está en $y \\ge 0$, $\\sin t = \\sqrt{1 - (3/5)^2} = \\frac{4}{5}$.',
              'Entonces $y = 6\\sin t = 6\\left(\\frac{4}{5}\\right) = 4.8\\text{ m} > 4.5\\text{ m}$.'
            ],
            result: '$y = 4.8\\text{ m}$ (sí cruza)'
          },
          {
            methodId: 'elipse-trasladada-centro',
            badge: 'Método 3 · Verificar que la esquina $(6, 4.5)$ es interior a la elipse',
            title: 'Evaluar $\\frac{x^2}{100} + \\frac{y^2}{36} < 1$ en $(6, 4.5)$',
            when: 'Responde la pregunta de seguridad directamente sin despejar $y$.',
            simple: 'Un punto queda adentro del arco si al enchufarlo en la ecuación de la elipse el resultado da menor que $1$.',
            steps: [
              'Evaluamos en la esquina superior derecha del camión $(6, 4.5)$: $\\frac{6^2}{100} + \\frac{4.5^2}{36}$.',
              'Operamos: $0.36 + \\frac{20.25}{36} = 0.36 + 0.5625 = 0.9225$.',
              'Como $0.9225 < 1$, la esquina queda estrictamente en el interior del arco y el camión pasa con seguridad.'
            ],
            result: '$0.9225 < 1 \\implies$ el camión pasa'
          }
        ]
      },
      {
        title: 'Tangente y normal a una elipse y verificación de la propiedad focal',
        difficulty: 'avanzado',
        problem: 'Dada la elipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, encuentra la ecuación de la recta tangente y de la recta normal en el punto $P_0\\left(3, \\frac{16}{5}\\right)$, y determina las distancias focales $PF_1$ y $PF_2$.',
        simple: 'Primero comprobamos que $P_0$ está en la elipse, aplicamos la regla del desdoblamiento para hallar la tangente $12x + 25y = 116$, invertimos su pendiente para la normal y calculamos las dos distancias a los focos $(\\pm 3, 0)$.',
        methodId: 'propiedad-focal-tangentes',
        steps: [
          {
            title: 'Verificar pertenencia de P₀(3, 16/5) y hallar los focos',
            math: '\\frac{3^2}{25} + \\frac{(16/5)^2}{16} = \\frac{9}{25} + \\frac{16}{25} = 1 \\;\\checkmark \\quad ; \\quad c = \\sqrt{25 - 16} = 3 \\implies F_1(-3, 0),\\; F_2(3, 0)',
            reason: 'P₀ pertenece a la elipse y además tiene x₀ = c = 3 (es extremo del lado recto derecho).'
          },
          {
            title: 'Obtener la recta tangente por desdoblamiento',
            math: '\\frac{3x}{25} + \\frac{(16/5)y}{16} = 1 \\implies \\frac{3x}{25} + \\frac{y}{5} = 1 \\implies 3x + 5y = 25',
            reason: 'Multiplicando toda la ecuación por 25 se obtiene la forma entera 3x + 5y - 25 = 0, de pendiente m_T = -3/5.'
          },
          {
            title: 'Construir la recta normal perpendicular a la tangente en P₀',
            math: 'm_N = -\\frac{1}{m_T} = \\frac{5}{3} \\implies y - \\frac{16}{5} = \\frac{5}{3}(x - 3) \\implies 25x - 15y - 27 = 0',
            reason: 'Multiplicamos por 15 para eliminar denominadores: 15y - 48 = 25x - 75.'
          },
          {
            title: 'Calcular las distancias focales y comprobar su suma 2a = 10',
            math: 'P_0F_2 = \\frac{16}{5}, \\quad P_0F_1 = \\sqrt{(3 - (-3))^2 + \\left(\\frac{16}{5}\\right)^2} = \\sqrt{36 + \\frac{256}{25}} = \\frac{34}{5} \\implies P_0F_1 + P_0F_2 = \\frac{50}{5} = 10 = 2a',
            reason: 'La suma focal resulta exactamente 2a = 10, confirmando todos los cálculos.'
          }
        ],
        finalAnswer: 'Tangente: $3x + 5y = 25$; Normal: $25x - 15y = 27$; $P_0F_1 = \\frac{34}{5}$, $P_0F_2 = \\frac{16}{5}$',
        alternativeMethods: [
          {
            methodId: 'excentricidad-lado-recto',
            badge: 'Método 2 · Fórmulas de radios focales $a \\pm ex_0$',
            title: 'Calcular $P_0F_1$ y $P_0F_2$ sin usar raíces cuadradas',
            when: 'En toda elipse horizontal centrada, los radios focales son lineales en $x_0$: $a + ex_0$ y $a - ex_0$.',
            simple: 'Con $e = 3/5$ y $x_0 = 3$, los radios focales salen con una simple suma y resta: $5 \\pm (3/5)(3)$.',
            steps: [
              'La excentricidad es $e = \\frac{c}{a} = \\frac{3}{5}$.',
              'Radio focal izquierdo: $P_0F_1 = a + e x_0 = 5 + \\frac{3}{5}(3) = 5 + \\frac{9}{5} = \\frac{34}{5}$.',
              'Radio focal derecho: $P_0F_2 = a - e x_0 = 5 - \\frac{9}{5} = \\frac{16}{5}$, sumando $\\frac{50}{5} = 10$.'
            ],
            result: '$P_0F_1 = \\frac{34}{5}$ y $P_0F_2 = \\frac{16}{5}$'
          },
          {
            methodId: 'elipse-canonica-ejes',
            badge: 'Método 3 · Verificar la tangente con $b^2 = a^2 m^2 + b^2$',
            title: 'Confirmar que $y = -\\frac{3}{5}x + 5$ cumple $n^2 = a^2 m^2 + b^2$',
            when: 'Verificación algebraica independiente de la condición de tangencia.',
            simple: 'Comprobamos que la ordenada al origen $5$ coincide con $\\sqrt{a^2 m^2 + b^2}$.',
            steps: [
              'De $3x + 5y = 25$ despejamos $y = -\\frac{3}{5}x + 5$ ($m = -\\frac{3}{5}, n = 5$).',
              'Calculamos $a^2 m^2 + b^2 = 25\\left(\\frac{9}{25}\\right) + 16 = 9 + 16 = 25 = 5^2$.',
              'Como $n^2 = a^2 m^2 + b^2$ y la recta pasa por $P_0$, la tangencia queda garantizada.'
            ],
            result: 'Tangente verificada: $3x + 5y = 25$'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Usar $c^2 = a^2 + b^2$ en lugar de $c^2 = a^2 - b^2$ en la elipse',
        wrong: 'En $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, calcular $c = \\sqrt{25 + 9} = \\sqrt{34}$.',
        right: 'Recordar que en la elipse los focos están DENTRO de los vértices ($c < a$), por lo que $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = 4$.',
        advice: 'Regla nemotécnica: el signo en la relación de $c^2$ es el OPUESTO al signo de la ecuación de la cónica (elipse tiene $+$, luego $c^2 = a^2 - b^2$).',
        explanation: 'Regla nemotécnica: el signo en la relación de $c^2$ es el OPUESTO al signo de la ecuación de la cónica (elipse tiene $+$, luego $c^2 = a^2 - b^2$).',
        simple: 'En la elipse los focos viven adentro de la curva, así que $c$ tiene que ser más pequeño que $a$: siempre restas $a^2 - b^2$.',
        methodId: 'elipse-canonica-ejes'
      },
      {
        title: 'Asumir que $a^2$ es siempre el primer denominador',
        wrong: 'En $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$, tomar $a = 3$ y $b = 5$.',
        right: 'Elegir siempre $a^2$ como el MAYOR de los dos denominadores ($a^2 = 25 \\implies a = 5$, $b = 3$, elipse vertical).',
        advice: 'En la elipse, la orientación depende de qué variable tiene el denominador más grande, no del orden en que aparecen los términos.',
        explanation: 'En la elipse, la orientación depende de qué variable tiene el denominador más grande, no del orden en que aparecen los términos.',
        simple: 'El más grande gana: $a^2$ siempre es el mayor de los dos números de abajo, esté debajo de $x^2$ o de $y^2$.',
        methodId: 'elipse-trasladada-centro'
      },
      {
        title: 'Olvidar multiplicar por $A$ y $C$ al compensar el lado derecho en el TCP',
        wrong: 'En $4(x^2 - 4x + 4) + 9(y^2 + 2y + 1) = 11 + 4 + 1$, sumar solo $4$ y $1$ a la derecha.',
        right: 'Multiplicar cada número agregado por el factor fuera del paréntesis: $11 + 4(4) + 9(1) = 11 + 16 + 9 = 36$.',
        advice: 'Cuando sumas un número dentro de un paréntesis multiplicado por $A$, en realidad estás añadiendo $A$ veces ese número a la ecuación.',
        explanation: 'Cuando sumas un número dentro de un paréntesis multiplicado por $A$, en realidad estás añadiendo $A$ veces ese número a la ecuación.',
        simple: 'Si metes un $+4$ dentro de $4(\\dots)$, a la balanza le pusiste $4 \\times 4 = 16$, no $4$.',
        methodId: 'elipse-forma-general-tcp'
      }
    ],
    exercises: [
      {
        id: 'ga-4-ex1',
        level: 'basico',
        statement: 'Calcula la semidistancia focal $c$ de la elipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$.',
        answer: '4',
        alternatives: ['4', 'c = 4'],
        placeholder: 'Valor de c...',
        whyCorrect: 'Aquí $a^2 = 25$ y $b^2 = 9$, luego $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$.',
        reviewTip: 'En la elipse se resta: $c^2 = a^2 - b^2$, nunca se suma.',
        hints: [
          'Identifica $a^2 = 25$ (denominador mayor) y $b^2 = 9$.',
          'Aplica la relación fundamental $c^2 = a^2 - b^2$.',
          'Calcula $\\sqrt{25 - 9}$.'
        ],
        solutionSteps: [
          'Leemos $a^2 = 25$ y $b^2 = 9$.',
          'Calculamos $c^2 = 25 - 9 = 16$.',
          'Extraemos raíz cuadrada positiva: $c = 4$.'
        ],
        methodId: 'elipse-canonica-ejes',
        hintsByMethod: {
          'elipse-canonica-ejes': [
            'Identifica $a^2 = 25$ (denominador mayor) y $b^2 = 9$.',
            'Aplica la relación fundamental $c^2 = a^2 - b^2$.',
            'Calcula $\\sqrt{25 - 9}$.'
          ],
          'excentricidad-lado-recto': [
            'Observa que $a = 5$ y $b = 3$ forman parte de la terna pitagórica $3$-$4$-$5$.',
            'Como $a = 5$ es la hipotenusa y $b = 3$ un cateto, el otro cateto es $c$.',
            'Concluye $c = 4$.'
          ]
        }
      },
      {
        id: 'ga-4-ex2',
        level: 'basico',
        statement: 'Determina el valor exacto de la excentricidad $e$ de la elipse $\\frac{x^2}{169} + \\frac{y^2}{144} = 1$.',
        answer: '5/13',
        alternatives: ['5/13', '\\frac{5}{13}'],
        placeholder: 'Ej: 5/13',
        whyCorrect: 'Tenemos $a = 13$, $b = 12$, $c = \\sqrt{169 - 144} = 5$, por lo que $e = \\frac{c}{a} = \\frac{5}{13}$.',
        reviewTip: 'Calcula primero $c = \\sqrt{a^2 - b^2}$ y luego divide entre $a$ (no entre $a^2$).',
        hints: [
          'Identifica $a = \\sqrt{169} = 13$ y $b = \\sqrt{144} = 12$.',
          'Calcula $c = \\sqrt{169 - 144} = \\sqrt{25} = 5$.',
          'Divide $e = \\frac{c}{a}$.'
        ],
        solutionSteps: [
          'Obtenemos $a = 13$ y $b = 12$.',
          'Hallamos $c = \\sqrt{13^2 - 12^2} = \\sqrt{25} = 5$.',
          'Calculamos la excentricidad: $e = \\frac{c}{a} = \\frac{5}{13}$.'
        ],
        methodId: 'excentricidad-lado-recto',
        hintsByMethod: {
          'excentricidad-lado-recto': [
            'Identifica $a = \\sqrt{169} = 13$ y $b = \\sqrt{144} = 12$.',
            'Calcula $c = \\sqrt{169 - 144} = \\sqrt{25} = 5$.',
            'Divide $e = \\frac{c}{a}$.'
          ],
          'elipse-canonica-ejes': [
            'Usa la expresión equivalente $e = \\sqrt{1 - \\frac{b^2}{a^2}}$.',
            'Sustituye $1 - \\frac{144}{169} = \\frac{25}{169}$.',
            'Extrae la raíz: $e = \\frac{5}{13}$.'
          ]
        }
      },
      {
        id: 'ga-4-ex3',
        level: 'intermedio',
        statement: 'Calcula la longitud exacta del lado recto $LR$ de la elipse $\\frac{(x - 1)^2}{25} + \\frac{(y + 2)^2}{16} = 1$.',
        answer: '32/5',
        alternatives: ['32/5', '6.4', '\\frac{32}{5}'],
        placeholder: 'Ej: 32/5',
        whyCorrect: 'Aquí $a = 5$ y $b^2 = 16$, por lo que $LR = \\frac{2b^2}{a} = \\frac{2(16)}{5} = \\frac{32}{5} = 6.4$.',
        reviewTip: 'La fórmula del lado recto en la elipse es $\\frac{2b^2}{a}$ (lleva $b^2$ arriba y $a$ sin cuadrado abajo).',
        hints: [
          'Identifica $a^2 = 25 \\implies a = 5$ y $b^2 = 16$.',
          'Aplica la fórmula del lado recto: $LR = \\frac{2b^2}{a}$.',
          'Sustituye y simplifica $\\frac{2(16)}{5}$.'
        ],
        solutionSteps: [
          'De la forma ordinaria leemos $a^2 = 25$ ($a = 5$) y $b^2 = 16$.',
          'Sustituimos en $LR = \\frac{2b^2}{a} = \\frac{2(16)}{5}$.',
          'Obtenemos $LR = \\frac{32}{5} = 6.4$.'
        ],
        methodId: 'excentricidad-lado-recto',
        hintsByMethod: {
          'excentricidad-lado-recto': [
            'Identifica $a^2 = 25 \\implies a = 5$ y $b^2 = 16$.',
            'Aplica la fórmula del lado recto: $LR = \\frac{2b^2}{a}$.',
            'Sustituye y simplifica $\\frac{2(16)}{5}$.'
          ],
          'elipse-trasladada-centro': [
            'El centro es $(1, -2)$ y $c = \\sqrt{25 - 16} = 3$, luego el foco derecho está en $x = 1 + 3 = 4$.',
            'Sustituye $x = 4$ en la ecuación: $\\frac{9}{25} + \\frac{(y+2)^2}{16} = 1 \\implies |y + 2| = \\frac{16}{5}$.',
            'La cuerda total mide $2 \\cdot \\frac{16}{5} = \\frac{32}{5}$.'
          ]
        }
      },
      {
        id: 'ga-4-ex4',
        level: 'intermedio',
        statement: 'Reduce la elipse $9x^2 + 4y^2 - 36x + 24y + 36 = 0$ a su forma ordinaria e indica el valor de su semieje mayor $a$.',
        answer: '3',
        alternatives: ['3', 'a = 3'],
        placeholder: 'Semieje mayor a...',
        whyCorrect: 'Completando cuadrados: $9(x - 2)^2 + 4(y + 3)^2 = 36 \\implies \\frac{(x - 2)^2}{4} + \\frac{(y + 3)^2}{9} = 1$. El denominador mayor es $a^2 = 9$, luego $a = 3$.',
        reviewTip: 'No olvides dividir toda la ecuación por $36$ y extraer la raíz cuadrada al denominador mayor.',
        hints: [
          'Agrupa $9(x^2 - 4x) + 4(y^2 + 6y) = -36$.',
          'Completa cuadrados: $9(x - 2)^2 + 4(y + 3)^2 = -36 + 36 + 36 = 36$.',
          'Divide entre $36$ para leer $a^2 = 9$ y calcula $a = \\sqrt{9}$.'
        ],
        solutionSteps: [
          'Factorizamos coeficientes: $9(x^2 - 4x) + 4(y^2 + 6y) = -36$.',
          'Completamos cuadrados: $9(x - 2)^2 + 4(y + 3)^2 = -36 + 9(4) + 4(9) = 36$.',
          'Dividimos entre $36$: $\\frac{(x - 2)^2}{4} + \\frac{(y + 3)^2}{9} = 1 \\implies a^2 = 9 \\implies a = 3$.'
        ],
        methodId: 'elipse-forma-general-tcp',
        hintsByMethod: {
          'elipse-forma-general-tcp': [
            'Agrupa $9(x^2 - 4x) + 4(y^2 + 6y) = -36$.',
            'Completa cuadrados: $9(x - 2)^2 + 4(y + 3)^2 = -36 + 36 + 36 = 36$.',
            'Divide entre $36$ para leer $a^2 = 9$ y calcula $a = \\sqrt{9}$.'
          ],
          'elipse-trasladada-centro': [
            'El centro es $h = \\frac{36}{18} = 2$ y $k = -\\frac{24}{8} = -3$.',
            'El lado derecho tras completar cuadrados es $R = 9(2)^2 + 4(-3)^2 - 36 = 36$.',
            'El denominador mayor es $\\frac{36}{4} = 9$, por lo tanto $a = 3$.'
          ]
        }
      },
      {
        id: 'ga-4-ex5',
        level: 'avanzado',
        statement: 'Un túnel tiene sección transversal en forma de semielipse horizontal de $20\\text{ m}$ de ancho en la base y $6\\text{ m}$ de altura máxima en el centro. Calcula la altura exacta del techo del túnel a $6\\text{ m}$ de distancia del centro.',
        answer: '24/5',
        alternatives: ['24/5', '4.8', '\\frac{24}{5}'],
        placeholder: 'Ej: 24/5 o 4.8',
        whyCorrect: 'Con $a = 10$ y $b = 6$, la ecuación es $\\frac{x^2}{100} + \\frac{y^2}{36} = 1$. En $x = 6$: $\\frac{y^2}{36} = 1 - \\frac{36}{100} = \\frac{64}{100} \\implies y = 6(0.8) = \\frac{24}{5} = 4.8\\text{ m}$.',
        reviewTip: 'El ancho total es $2a = 20\\text{ m}$, así que $a = 10\\text{ m}$ (no $20$).',
        hints: [
          'Identifica $a = \\frac{20}{2} = 10$ y $b = 6$ en $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
          'Sustituye $x = 6$: $\\frac{36}{100} + \\frac{y^2}{36} = 1$.',
          'Despeja $y = 6\\sqrt{1 - 0.36} = 6\\sqrt{0.64}$.'
        ],
        solutionSteps: [
          'Planteamos la semielipse: $\\frac{x^2}{100} + \\frac{y^2}{36} = 1$ ($y \\ge 0$).',
          'Sustituimos $x = 6$: $\\frac{y^2}{36} = 1 - \\frac{36}{100} = \\frac{64}{100}$.',
          'Extraemos raíz positiva: $y = 6 \\cdot \\frac{8}{10} = \\frac{24}{5} = 4.8\\text{ m}$.'
        ],
        methodId: 'propiedad-focal-tangentes',
        hintsByMethod: {
          'propiedad-focal-tangentes': [
            'Identifica $a = \\frac{20}{2} = 10$ y $b = 6$ en $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
            'Sustituye $x = 6$: $\\frac{36}{100} + \\frac{y^2}{36} = 1$.',
            'Despeja $y = 6\\sqrt{1 - 0.36} = 6\\sqrt{0.64}$.'
          ],
          'elipse-canonica-ejes': [
            'Usa $x = 10\\cos t = 6 \\implies \\cos t = \\frac{3}{5}$.',
            'Por identidad pitagórica, $\\sin t = \\frac{4}{5}$.',
            'Calcula $y = 6\\sin t = \\frac{24}{5} = 4.8$.'
          ]
        }
      },
      {
        id: 'ga-4-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Determina la excentricidad $e$ de la elipse $$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$$',
        answer: '4/5',
        alternatives: ['4/5', '0.8', 'e = 4/5'],
        placeholder: 'Ej: 4/5 o 0.8',
        whyCorrect: 'De $a^2 = 25$ y $b^2 = 9$ resulta $a = 5$ y $c = \\sqrt{25 - 9} = 4$, por lo que $e = \\frac{c}{a} = \\frac{4}{5}$.',
        reviewTip: 'En toda elipse se cumple $c = \\sqrt{a^2 - b^2}$ con $a > b$, y la excentricidad $e = \\frac{c}{a}$ siempre está entre $0$ y $1$.',
        hints: [
          'Identifica $a^2 = 25 \\implies a = 5$ y $b^2 = 9$.',
          'Calcula la semidistancia focal $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9}$.',
          'Divide $e = \\frac{c}{a}$.'
        ],
        solutionSteps: [
          'Identificamos los denominadores: $a^2 = 25$ (el mayor) y $b^2 = 9$, luego $a = 5$.',
          'Calculamos la semidistancia focal mediante $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$.',
          'Evaluamos la excentricidad: $e = \\frac{c}{a} = \\frac{4}{5} = 0.8$.'
        ],
        methodId: 'excentricidad-lado-recto',
        hintsByMethod: {
          'excentricidad-lado-recto': [
            'Identifica $a = 5$ y $b = 3$ de los denominadores $25$ y $9$.',
            'Calcula $c = \\sqrt{25 - 9} = 4$.',
            'Evalúa $e = \\frac{c}{a} = \\frac{4}{5}$.'
          ],
          'elipse-canonica-ejes': [
            'Aplica la relación equivalente $e = \\sqrt{1 - \\frac{b^2}{a^2}}$.',
            'Sustituye $\\frac{b^2}{a^2} = \\frac{9}{25}$ para obtener $\\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}}$.',
            'Simplifica la raíz: $e = \\frac{4}{5}$.'
          ]
        }
      },
      {
        id: 'ga-4-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Calcula la longitud del eje menor $2b$ de la elipse con focos $F_1(-3, 2)$, $F_2(5, 2)$ y eje mayor $2a = 10$.',
        answer: '6',
        alternatives: ['6', '2b = 6'],
        placeholder: 'Valor de 2b...',
        whyCorrect: 'La distancia focal es $2c = 5 - (-3) = 8 \\implies c = 4$; con $a = 5$ se obtiene $b = \\sqrt{5^2 - 4^2} = 3$, y el eje menor mide $2b = 6$.',
        reviewTip: 'No olvides multiplicar el semieje $b$ por $2$ cuando te piden la longitud total del eje menor $2b$.',
        hints: [
          'Calcula la distancia entre los focos $2c = d(F_1, F_2) = 5 - (-3) = 8$, así que $c = 4$.',
          'De $2a = 10$ obtienes $a = 5$, y luego $b = \\sqrt{a^2 - c^2} = \\sqrt{25 - 16} = 3$.',
          'Multiplica $b$ por $2$ para hallar la longitud del eje menor $2b$.'
        ],
        solutionSteps: [
          'Hallamos la distancia focal entre $F_1(-3, 2)$ y $F_2(5, 2)$: $2c = |5 - (-3)| = 8 \\implies c = 4$.',
          'Del eje mayor $2a = 10$ obtenemos $a = 5$, y despejamos $b = \\sqrt{a^2 - c^2} = \\sqrt{25 - 16} = \\sqrt{9} = 3$.',
          'Por tanto, la longitud completa del eje menor es $2b = 2(3) = 6$.'
        ],
        methodId: 'elipse-trasladada-centro',
        hintsByMethod: {
          'elipse-trasladada-centro': [
            'El centro es el punto medio de los focos: $C(1, 2)$, a distancia $c = 4$ de cada foco.',
            'Usa $b^2 = a^2 - c^2 = 5^2 - 4^2 = 9 \\implies b = 3$.',
            'Calcula $2b = 6$.'
          ],
          'elipse-canonica-ejes': [
            'La relación pitagórica $a^2 = b^2 + c^2$ se conserva bajo traslaciones.',
            'Sustituye $a = 5$ y $c = 4$ para hallar $b = 3$.',
            'Multiplica por $2$ para obtener el eje menor $2b = 6$.'
          ]
        }
      },
      {
        id: 'ga-4-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Calcula la pendiente $m_T$ de la recta tangente a la elipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ en el punto $P\\left(3,\\; \\frac{16}{5}\\right)$.',
        answer: '-3/5',
        alternatives: ['-3/5', '-0.6', 'm = -3/5'],
        placeholder: 'Ej: -3/5 o -0.6',
        whyCorrect: 'Por desdoblamiento polar, la tangente es $\\frac{3x}{25} + \\frac{(16/5)y}{16} = 1 \\implies 3x + 5y = 25$, cuya pendiente es $m_T = -\\frac{3}{5}$.',
        reviewTip: 'La regla de desdoblamiento $\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1$ entrega directamente la ecuación de la tangente en $(x_0, y_0)$.',
        hints: [
          'Aplica la regla de desdoblamiento en $P\\left(3, \\frac{16}{5}\\right)$: $\\frac{x_0 x}{25} + \\frac{y_0 y}{16} = 1$.',
          'Sustituye $x_0 = 3$ e $y_0 = \\frac{16}{5}$: $\\frac{3x}{25} + \\frac{y}{5} = 1$.',
          'Multiplica por $25$ para obtener $3x + 5y = 25$ y despeja la pendiente $m_T$.'
        ],
        solutionSteps: [
          'Comprobamos que $P\\left(3, \\frac{16}{5}\\right)$ pertenece a la elipse: $\\frac{9}{25} + \\frac{256/25}{16} = \\frac{9}{25} + \\frac{16}{25} = 1$.',
          'Aplicamos desdoblamiento polar: $\\frac{3x}{25} + \\frac{(16/5)y}{16} = 1 \\implies \\frac{3x}{25} + \\frac{y}{5} = 1$.',
          'Multiplicamos por $25$: $3x + 5y = 25 \\implies y = -\\frac{3}{5}x + 5$, por lo que $m_T = -\\frac{3}{5}$.'
        ],
        methodId: 'propiedad-focal-tangentes',
        hintsByMethod: {
          'propiedad-focal-tangentes': [
            'Usa el desdoblamiento $\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1$ con $a^2 = 25$, $b^2 = 16$.',
            'Simplifica $\\frac{3x}{25} + \\frac{y}{5} = 1$ a $3x + 5y = 25$.',
            'Lee la pendiente $m_T = -\\frac{3}{5}$.'
          ],
          'elipse-canonica-ejes': [
            'Por derivación implícita de $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, la pendiente es $m_T = -\\frac{b^2 x_0}{a^2 y_0}$.',
            'Sustituye $x_0 = 3$, $y_0 = \\frac{16}{5}$, $a^2 = 25$ y $b^2 = 16$: $m_T = -\\frac{16(3)}{25(16/5)}$.',
            'Simplifica el factor $16$: $m_T = -\\frac{3}{5}$.'
          ]
        }
      },
      {
        "id": "ga-4-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "elipse-forma-general-tcp",
        "statement": "Reduce la elipse a su forma ordinaria completando cuadrados y calcula su semidistancia focal exacta $c$: $$9x^2 + 25y^2 - 36x + 150y + 36 = 0$$",
        "answer": "4",
        "alternatives": [
          "4",
          "c = 4"
        ],
        "placeholder": "Valor exacto de c...",
        "whyCorrect": "Completando cuadrados: $9(x - 2)^2 + 25(y + 3)^2 = 225 \\iff \\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1$. Así $a^2 = 25$, $b^2 = 9$ y $c = \\sqrt{a^2 - b^2} = \\sqrt{16} = 4$.",
        "reviewTip": "Al factorizar $A$ y $C$ para completar cuadrados, recuerda multiplicar los cuadrados añadidos por esos coeficientes al equilibrar el miembro derecho.",
        "hints": [
          "Agrupa términos y extrae factores comunes: $9(x^2 - 4x) + 25(y^2 + 6y) = -36$.",
          "Completa cuadrados compensando a la derecha: $9(x - 2)^2 + 25(y + 3)^2 = -36 + 9(4) + 25(9) = 225$.",
          "Divide entre $225$ para leer $a^2 = 25$ y $b^2 = 9$, y aplica $c = \\sqrt{a^2 - b^2}$."
        ],
        "solutionSteps": [
          "Agrupamos por variable y factorizamos: $9(x^2 - 4x) + 25(y^2 + 6y) = -36$.",
          "Completamos ambos trinomios cuadrados perfectos: $9(x^2 - 4x + 4) + 25(y^2 + 6y + 9) = -36 + 36 + 225 \\iff 9(x - 2)^2 + 25(y + 3)^2 = 225$.",
          "Dividimos entre $225 \\neq 0$: $\\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1 \\implies a^2 = 25,\\; b^2 = 9$.",
          "Calculamos la semidistancia focal ($c > 0$): $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4 \\implies \\therefore\\; c = 4 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "elipse-forma-general-tcp": [
            "Agrupa términos y extrae factores comunes: $9(x^2 - 4x) + 25(y^2 + 6y) = -36$.",
            "Completa cuadrados compensando a la derecha: $9(x - 2)^2 + 25(y + 3)^2 = -36 + 9(4) + 25(9) = 225$.",
            "Divide entre $225$ para leer $a^2 = 25$ y $b^2 = 9$, y aplica $c = \\sqrt{a^2 - b^2}$."
          ],
          "elipse-trasladada-centro": [
            "Una vez obtenida $\\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1$, identifica el centro $(2, -3)$, $a = 5$ y $b = 3$.",
            "Usa la relación pitagórica de la elipse $c^2 = a^2 - b^2$ (con $a > b$).",
            "Obtienes $c = \\sqrt{25 - 9} = 4$."
          ]
        }
      },
      {
        "id": "ga-4-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "propiedad-focal-tangentes",
        "statement": "Un punto $P(x_0, y_0)$ pertenece a la elipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, cuyos focos son $F_1(-3, 0)$ y $F_2(3, 0)$. Si la distancia desde $P$ al foco izquierdo es $d(P, F_1) = 7$, calcula el valor exacto de la abscisa $x_0$ (como fracción irreducible).",
        "answer": "10/3",
        "alternatives": [
          "10/3",
          "x_0 = 10/3"
        ],
        "placeholder": "Valor exacto de x_0 (ej. 10/3)...",
        "whyCorrect": "Con $a = 5$, $b = 4$ y $c = 3$, la excentricidad es $e = \\frac{3}{5}$. Por la definición focal, $d(P, F_1) + d(P, F_2) = 10 \\implies d(P, F_2) = 3$; restando los cuadrados de ambas distancias se obtiene $12x_0 = 7^2 - 3^2 = 40 \\iff x_0 = \\frac{10}{3}$ (o directamente $a + ex_0 = 7$).",
        "reviewTip": "En la elipse horizontal $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, los radios focales de cualquier punto $(x_0, y_0)$ son $d(P, F_1) = a + ex_0$ y $d(P, F_2) = a - ex_0$.",
        "hints": [
          "De la elipse identifica $a = 5$, $b = 4$, $c = \\sqrt{25 - 16} = 3$ y $e = \\frac{3}{5}$.",
          "Por definición de elipse, $d(P, F_1) + d(P, F_2) = 2a = 10$, así que $d(P, F_2) = 10 - 7 = 3$.",
          "Resta $d(P, F_1)^2 - d(P, F_2)^2 = [(x_0 + 3)^2 + y_0^2] - [(x_0 - 3)^2 + y_0^2] = 12x_0 = 7^2 - 3^2$ y despeja $x_0$."
        ],
        "solutionSteps": [
          "Identificamos los parámetros: $a = 5$, $b = 4$, $c = \\sqrt{25 - 16} = 3$ y $e = \\frac{c}{a} = \\frac{3}{5}$.",
          "Por la propiedad focal de la elipse, $d(P, F_1) + d(P, F_2) = 2a = 10 \\implies d(P, F_2) = 10 - 7 = 3$ ($\\because 7 \\in [a - c, a + c] = [2, 8]$).",
          "Restamos los cuadrados de las distancias focales para eliminar $y_0^2$: $[(x_0 + 3)^2 + y_0^2] - [(x_0 - 3)^2 + y_0^2] = 7^2 - 3^2 \\iff 12x_0 = 40$.",
          "Despejamos $x_0$: $x_0 = \\frac{40}{12} = \\frac{10}{3}$ (comprobación: $a + ex_0 = 5 + \\frac{3}{5}\\cdot\\frac{10}{3} = 7$ y $|\\frac{10}{3}| < 5$) $\\implies \\therefore\\; x_0 = \\frac{10}{3} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "propiedad-focal-tangentes": [
            "De la elipse identifica $a = 5$, $b = 4$, $c = \\sqrt{25 - 16} = 3$ y $e = \\frac{3}{5}$.",
            "Por definición de elipse, $d(P, F_1) + d(P, F_2) = 2a = 10$, así que $d(P, F_2) = 10 - 7 = 3$.",
            "Resta $d(P, F_1)^2 - d(P, F_2)^2 = [(x_0 + 3)^2 + y_0^2] - [(x_0 - 3)^2 + y_0^2] = 12x_0 = 7^2 - 3^2$ y despeja $x_0$."
          ],
          "excentricidad-lado-recto": [
            "Usa la fórmula del radio focal izquierdo: $d(P, F_1) = a + ex_0$.",
            "Sustituye $a = 5$, $e = \\frac{3}{5}$ y $d(P, F_1) = 7$: $5 + \\frac{3}{5}x_0 = 7$.",
            "Despeja $\\frac{3}{5}x_0 = 2 \\iff x_0 = \\frac{10}{3}$."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'elipse-canonica-ejes',
        question: '¿Cuál es la relación fundamental entre $a$ (semieje mayor), $b$ (semieje menor) y $c$ (semidistancia focal) en toda elipse?',
        options: [
          '$c^2 = a^2 + b^2$',
          '$a^2 = b^2 + c^2$',
          '$b^2 = a^2 + c^2$',
          '$a = b + c$'
        ],
        correctIndex: 1,
        explanation: 'En la elipse el semieje mayor $a$ es siempre la hipotenusa del triángulo formado por el centro, un foco y un covértice: $a^2 = b^2 + c^2$.'
      },
      {
        methodId: 'elipse-trasladada-centro',
        question: '¿Cuál es el centro y la orientación del eje mayor de la elipse $\\frac{(x + 4)^2}{9} + \\frac{(y - 1)^2}{36} = 1$?',
        options: [
          'Centro $(-4, 1)$ y eje mayor vertical',
          'Centro $(4, -1)$ y eje mayor horizontal',
          'Centro $(-4, 1)$ y eje mayor horizontal',
          'Centro $(4, -1)$ y eje mayor vertical'
        ],
        correctIndex: 0,
        explanation: 'El centro es $C(-4, 1)$ y como el denominador mayor ($36$) está bajo $(y - 1)^2$, el eje mayor es vertical.'
      },
      {
        methodId: 'excentricidad-lado-recto',
        question: '¿Qué ocurre con la forma de una elipse a medida que su excentricidad $e = \\frac{c}{a}$ se aproxima a $0$?',
        options: [
          'Se vuelve cada vez más alargada y estrecha',
          'Se transforma en una hipérbola',
          'Se aproxima cada vez más a una circunferencia',
          'Degenera en una línea recta'
        ],
        correctIndex: 2,
        explanation: 'Si $e \\to 0$, entonces $c \\to 0$ y $b = \\sqrt{a^2 - c^2} \\to a$, acercándose a una circunferencia de radio $a$.'
      },
      {
        methodId: 'elipse-forma-general-tcp',
        question: '¿Qué condición cumplen los coeficientes $A$ y $C$ en $Ax^2 + Cy^2 + Dx + Ey + F = 0$ para corresponder a una elipse (no degenerada)?',
        options: [
          '$A = C$',
          '$A$ y $C$ tienen signos opuestos',
          'Uno de los dos es igual a cero',
          '$A$ y $C$ tienen el mismo signo y $A \\neq C$'
        ],
        correctIndex: 3,
        explanation: 'Cuando $A$ y $C$ tienen igual signo con $A \\neq C$ (y el miembro derecho tras completar cuadrados es del mismo signo), resulta una elipse.'
      },
      {
        methodId: 'propiedad-focal-tangentes',
        question: 'Si un punto $P$ pertenece a la elipse $\\frac{x^2}{49} + \\frac{y^2}{24} = 1$ con focos $F_1$ y $F_2$, ¿cuánto vale $d(P, F_1) + d(P, F_2)$?',
        options: [
          '$14$',
          '$7$',
          '$10$',
          '$49$'
        ],
        correctIndex: 0,
        explanation: 'Por definición de elipse, la suma de distancias a los focos es constante e igual a $2a = 2\\sqrt{49} = 14$.'
      }
    ]
  });
})(window.MatInteractiva);
