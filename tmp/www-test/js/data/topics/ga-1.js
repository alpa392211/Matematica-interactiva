/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — Lugares Geométricos, Recta Avanzada, Ángulo entre Rectas y Familias
   Archivo: js/data/topics/ga-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-1',
    title: 'Lugares Geométricos, Recta Avanzada, Ángulo entre Rectas y Familias',
    summary: 'Ecuación de lugares geométricos, división de segmentos en una razón dada, ángulo entre rectas, forma normal de Hesse y familias de rectas concurrentes o paralelas.',
    graphPreset: '2*x - 1',
    interactiveGraph: {
      mode: 'general',
      title: 'Rectas Avanzadas, Intersecciones y Familias',
      description: 'Explora distintas rectas del plano cartesiano, observa cómo varía su inclinación $m$ y analiza su posición respecto a puntos y ejes.',
      fnExpr: '2*x - 1',
      initialX0: 1,
      presets: [
        {
          label: 'Recta $y = 2x - 1$',
          expr: '2*x - 1',
          x0: 1
        },
        {
          label: 'Ángulo $45^\\circ$: $y = -\\frac{1}{3}x + \\frac{4}{3}$',
          expr: '-(1/3)*x + 4/3',
          x0: 1
        },
        {
          label: 'Forma normal: $3x + 4y - 10 = 0$',
          expr: '(10 - 3*x)/4',
          x0: 2
        }
      ]
    },
    theory: {
      intro: [
        'En **Geometría Analítica**, toda figura geométrica se describe como un **lugar geométrico**: el conjunto de todos los puntos $P(x, y)$ del plano cartesiano que satisfacen una o varias condiciones geométricas traducidas a una ecuación algebraica $F(x, y) = 0$.',
        'A partir de la recta básica $y = mx + b$, el estudio avanzado incorpora la **división de segmentos en una razón dada**, el **ángulo dirigido entre dos rectas**, la **forma normal de Hesse** (clave para distancias dirigidas y bisectrices) y las **familias o haces de rectas** dependientes de un parámetro $k$.'
      ],
      prerequisites: [
        'Cálculo de distancia entre dos puntos $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ y punto medio.',
        'Pendiente de una recta, condiciones de paralelismo ($m_1 = m_2$) y perpendicularidad ($m_1 m_2 = -1$).',
        'Identidades trigonométricas básicas, en especial la tangente de la diferencia de dos ángulos.'
      ],
      detailedExplanation: [
        'Un **lugar geométrico** se obtiene traduciendo la propiedad que cumplen sus puntos $P(x, y)$ a distancias, pendientes o áreas y simplificando la ecuación resultante hasta verificar que no se introdujeron soluciones extrañas. Por ejemplo, el conjunto de puntos equidistantes de dos puntos fijos $A$ y $B$ produce la mediatriz del segmento $AB$, mientras que los puntos equidistantes de dos rectas secantes generan sus dos bisectrices perpendiculares.',
        'Dado un segmento orientado $\\overline{P_1P_2}$, un punto $P(x, y)$ lo divide en la razón $r = \\frac{\\overline{P_1P}}{\\overline{PP_2}}$ ($r \\neq -1$) cuando sus coordenadas satisfacen $x = \\frac{x_1 + r x_2}{1 + r}$ y $y = \\frac{y_1 + r y_2}{1 + r}$. Cuando $r > 0$, el punto es interior al segmento; cuando $r < 0$ ($r \\neq -1$), es exterior sobre la prolongación de la recta. En particular, $r = 1$ recupera el punto medio y $r = 2$ permite demostrar que el baricentro de un triángulo es el promedio de sus tres vértices.',
        'El **ángulo dirigido $\\theta$** medido en sentido antihorario desde la recta $L_1$ (pendiente $m_1$) hasta la recta $L_2$ (pendiente $m_2$), siempre que no sean perpendiculares ($m_1 m_2 \\neq -1$), satisface $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$. Por otro lado, toda recta $Ax + By + C = 0$ admite la **forma normal de Hesse** $x\\cos\\omega + y\\sin\\omega - p = 0$ ($p \\ge 0$), obtenida al dividir la forma general entre $\\pm\\sqrt{A^2 + B^2}$ con el signo contrario a $C$, lo que mide directamente la distancia dirigida de cualquier punto a la recta.',
        'Una **familia de rectas** es un conjunto infinito de rectas que comparten una propiedad común y dependen de un parámetro real $k$. El caso más poderoso es el **haz de rectas concurrentes** que pasan por la intersección de $L_1: A_1x + B_1y + C_1 = 0$ y $L_2: A_2x + B_2y + C_2 = 0$, dado por $(A_1x + B_1y + C_1) + k(A_2x + B_2y + C_2) = 0$. Esta ecuación permite imponer condiciones adicionales (pasar por otro punto, tener una pendiente dada o distar cierto valor del origen) sin necesidad de calcular explícitamente el punto de intersección.'
      ],
      simpleIntro: 'Un lugar geométrico es simplemente una regla convertida en ecuación: si dibujas todos los puntos que cumplen esa regla, aparece la curva o recta. Con esta idea puedes dividir segmentos en cualquier proporción, medir el ángulo exacto entre dos rectas y describir familias completas de rectas con una sola letra $k$.',
      simplePrereqs: 'Necesitas sentirte cómodo con distancia entre puntos, pendiente $m$, rectas paralelas/perpendiculares y saber despejar ecuaciones lineales.',
      detailedSimple: [
        'Traducir un lugar geométrico es poner un punto genérico $(x, y)$, escribir en fórmulas la condición que le piden (por ejemplo, "estar a la misma distancia de $A$ que de $B$") y limpiar el álgebra.',
        'Dividir un segmento en razón $r$ funciona como un promedio ponderado: das peso $1$ al punto inicial y peso $r$ al final, y divides entre $1 + r$.',
        'Para medir el ángulo entre dos rectas usas sus pendientes en la fórmula de $\\tan\\theta$, y con la forma normal de Hesse la ecuación de la recta queda "calibrada" para entregarte distancias de inmediato.',
        'Una familia de rectas es un molde con un control deslizante $k$: cada número que metas en $k$ fabrica una recta distinta que pasa por el mismo cruce, ahorrándote resolver el sistema de intersección.'
      ],
      concepts: [
        {
          title: 'Lugar Geométrico $F(x, y) = 0$',
          body: 'Conjunto de puntos $P(x, y) \\in \\mathbb{R}^2$ que cumplen una propiedad geométrica específica. Dos problemas fundamentales rigen la disciplina: dada la condición geométrica hallar la ecuación, y dada la ecuación analizar su gráfica (intersecciones, simetrías, extensión y asíntotas).',
          simple: 'Es el diccionario bidireccional entre el dibujo en el plano y la ecuación con $x$ y $y$.'
        },
        {
          title: 'Razón de División de un Segmento',
          body: 'Si $P$ está en la recta que pasa por $P_1(x_1, y_1)$ y $P_2(x_2, y_2)$, la razón $r = \\frac{\\overline{P_1P}}{\\overline{PP_2}}$ determina de forma única a $P$ mediante $P = \\left(\\frac{x_1 + rx_2}{1 + r},\\; \\frac{y_1 + ry_2}{1 + r}\\right)$ para todo $r \\neq -1$.',
          simple: 'Te dice en qué proporción parte el punto $P$ al recorrido desde $P_1$ hasta $P_2$: por ejemplo, $r = 2$ significa que el primer tramo mide el doble que el segundo.'
        },
        {
          title: 'Forma Normal de Hesse y Distancia Dirigida',
          body: 'Representa la recta mediante la distancia perpendicular $p \\ge 0$ desde el origen y el ángulo normal $\\omega \\in [0, 2\\pi)$: $x\\cos\\omega + y\\sin\\omega - p = 0$. El signo de $d = \\frac{Ax_0 + By_0 + C}{\\pm\\sqrt{A^2 + B^2}}$ indica si $P_0$ y el origen están en el mismo semiplano o en semiplanos opuestos.',
          simple: 'En la forma normal los coeficientes de $x$ y $y$ forman un vector unitario; así, al enchufar cualquier punto en la ecuación, el resultado ya es su distancia con signo a la recta.'
        },
        {
          title: 'Haz o Familia de Rectas Concurrentes',
          body: 'Dadas dos rectas secantes $L_1 = 0$ y $L_2 = 0$, la combinación lineal $L_1 + k L_2 = 0$ describe todas las rectas que pasan por $L_1 \\cap L_2$ (excepto la propia $L_2$, que correspondería al límite $k \\to \\infty$).',
          simple: 'Sumar la ecuación de una recta más $k$ veces otra genera automáticamente todas las rectas que pasan por su punto de cruce, sin tener que calcular ese punto.'
        }
      ],
      formulas: [
        {
          label: 'División de un Segmento en Razón $r$ y Baricentro',
          expr: 'x = \\frac{x_1 + r x_2}{1 + r}, \\quad y = \\frac{y_1 + r y_2}{1 + r} \\; (r \\neq -1) \\qquad ; \\qquad G = \\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3}\\right)',
          note: 'Si $r > 0$, el punto es interior; si $r = 1$, se obtiene el punto medio; si $r < 0$ ($r \\neq -1$), es exterior.',
          simple: 'Multiplica el extremo $P_2$ por $r$, súmale $P_1$ y divide entre $1 + r$. Para el baricentro, simplemente promedia los tres vértices.'
        },
        {
          label: 'Ángulo Dirigido entre Dos Rectas',
          expr: '\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2} \\qquad (m_1 m_2 \\neq -1)',
          note: 'El ángulo $\\theta$ se mide en sentido antihorario desde la recta inicial $L_1$ (pendiente $m_1$) hasta la recta final $L_2$ (pendiente $m_2$). Para el ángulo agudo se toma $|\\tan\\theta|$.',
          simple: 'Resta la pendiente final menos la inicial arriba y divide entre uno más el producto de ambas pendientes.'
        },
        {
          label: 'Forma Normal de Hesse y Bisectrices de Dos Rectas',
          expr: '\\frac{Ax + By + C}{\\pm\\sqrt{A^2 + B^2}} = 0 \\qquad ; \\qquad \\frac{A_1x + B_1y + C_1}{\\sqrt{A_1^2 + B_1^2}} = \\pm \\frac{A_2x + B_2y + C_2}{\\sqrt{A_2^2 + B_2^2}}',
          note: 'El signo del radical en la forma normal se elige opuesto al signo de $C$ (o igual al de $B$ si $C = 0$) para garantizar $p \\ge 0$.',
          simple: 'Dividir entre $\\sqrt{A^2+B^2}$ normaliza la recta; igualar dos rectas normalizadas con $\\pm$ te entrega de golpe las dos bisectrices de sus ángulos.'
        },
        {
          label: 'Área de un Triángulo por Determinante (Fórmula de la Lazada)',
          expr: 'A = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right| = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|',
          note: 'Los tres puntos son colineales si y solo si el determinante vale $0$.',
          simple: 'Un área igual a cero con esta fórmula demuestra al instante que tres puntos están perfectamente alineados.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema del Ángulo entre Rectas',
          title: 'Fórmula de la Tangente del Ángulo Dirigido',
          hypothesis: 'Sean $L_1$ y $L_2$ dos rectas no verticales con ángulos de inclinación $\\alpha_1, \\alpha_2 \\in [0, \\pi)$ y pendientes $m_1 = \\tan\\alpha_1$, $m_2 = \\tan\\alpha_2$, tales que $m_1 m_2 \\neq -1$.',
          statement: 'El ángulo dirigido $\\theta$ medido en sentido antihorario desde $L_1$ hasta $L_2$ satisface $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$.',
          proofSteps: [
            'Por geometría elemental del triángulo formado por $L_1$, $L_2$ y el eje $x$, el ángulo exterior $\\alpha_2$ satisface $\\alpha_2 = \\alpha_1 + \\theta$ (o bien $\\theta = \\pi + \\alpha_2 - \\alpha_1$ si $\\alpha_2 < \\alpha_1$), de modo que en ambos casos $\\tan\\theta = \\tan(\\alpha_2 - \\alpha_1)$.',
            'Aplicando la identidad trigonométrica de la tangente de una diferencia: $\\tan(\\alpha_2 - \\alpha_1) = \\frac{\\tan\\alpha_2 - \\tan\\alpha_1}{1 + \\tan\\alpha_1 \\tan\\alpha_2}$.',
            'Como $m_1 = \\tan\\alpha_1$ y $m_2 = \\tan\\alpha_2$, y el denominador $1 + m_1 m_2 \\neq 0$ por hipótesis, se concluye que $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$. $\\blacksquare$'
          ],
          simple: 'Como la pendiente es la tangente del ángulo con el eje $x$, el ángulo entre dos rectas es la diferencia de sus inclinaciones y hereda directamente la fórmula de $\\tan(\\alpha_2 - \\alpha_1)$.'
        },
        {
          badge: 'Teorema del Haz de Rectas',
          title: 'Invariancia del Punto de Intersección en $L_1 + kL_2 = 0$',
          hypothesis: 'Sean $L_1: A_1x + B_1y + C_1 = 0$ y $L_2: A_2x + B_2y + C_2 = 0$ dos rectas secantes que se cortan en el punto único $P_0(x_0, y_0)$.',
          statement: 'Para todo $k \\in \\mathbb{R}$, la ecuación $(A_1x + B_1y + C_1) + k(A_2x + B_2y + C_2) = 0$ representa una recta que pasa por $P_0(x_0, y_0)$.',
          proofSteps: [
            'Agrupando términos, la ecuación toma la forma lineal $(A_1 + kA_2)x + (B_1 + kB_2)y + (C_1 + kC_2) = 0$.',
            'Los coeficientes de $x$ e $y$ no pueden anularse simultáneamente, pues si $A_1 + kA_2 = 0$ y $B_1 + kB_2 = 0$, entonces $A_1B_2 - A_2B_1 = 0$, contradiciendo que $L_1$ y $L_2$ son secantes.',
            'Por lo tanto define una recta para cada $k \\in \\mathbb{R}$. Además, al evaluar en $P_0(x_0, y_0)$ se obtiene $0 + k \\cdot 0 = 0$, lo que demuestra que $P_0$ pertenece a todas las rectas de la familia. $\\blacksquare$'
          ],
          simple: 'En el punto donde se cruzan $L_1$ y $L_2$, ambas ecuaciones valen cero; por eso $0 + k \\cdot 0$ siempre sigue dando cero sin importar qué valor elijas para $k$.'
        }
      ]
    },
    methods: [
      {
        id: 'lugar-geometrico-ecuacion',
        badge: 'Forma 1 · Lugar geométrico',
        title: 'Traducción de una condición geométrica a $F(x, y) = 0$',
        when: 'Cuando el problema describe una propiedad de distancia, pendiente o área que cumple un punto móvil $P(x, y)$.',
        idea: 'Fija un punto genérico $P(x, y)$, expresa la condición en términos de coordenadas y simplifica algebraicamente eliminando raíces con cuidado.',
        simple: 'Ponle nombre $(x, y)$ al punto que se mueve, escribe la condición como ecuación y simplifica hasta reconocer la recta o curva.',
        steps: [
          'Asigna coordenadas genéricas $P(x, y)$ al punto representativo del lugar geométrico.',
          'Traduce verbalmente la condición geométrica usando fórmulas de distancia, pendiente o área.',
          'Eleva al cuadrado si hay radicales, agrupa términos semejantes y verifica que no haya soluciones extrañas.'
        ],
        miniExample: 'Puntos equidistantes de $A(0, 0)$ y $B(4, 0)$: $\\sqrt{x^2 + y^2} = \\sqrt{(x - 4)^2 + y^2} \\implies x^2 = x^2 - 8x + 16 \\implies x = 2$.',
        moreExamples: [
          {
            title: 'Mediatriz como lugar geométrico de puntos equidistantes',
            problem: 'Halla el lugar geométrico de los puntos $P(x, y)$ cuya distancia a $A(1, 2)$ es igual a su distancia a $B(5, 6)$.',
            steps: [
              'Planteamos $d(P, A) = d(P, B) \\implies (x - 1)^2 + (y - 2)^2 = (x - 5)^2 + (y - 6)^2$.',
              'Expandimos ambos miembros: $x^2 - 2x + 1 + y^2 - 4y + 4 = x^2 - 10x + 25 + y^2 - 12y + 36$.',
              'Cancelamos $x^2 + y^2$ y reducimos: $8x + 8y - 56 = 0 \\implies x + y - 7 = 0$.'
            ],
            result: '$x + y - 7 = 0$ (mediatriz de $AB$)'
          },
          {
            title: 'Puntos que forman ángulo recto con dos puntos fijos',
            problem: 'Halla la ecuación del lugar geométrico de $P(x, y)$ tal que $PA \\perp PB$, con $A(-2, 0)$ y $B(2, 0)$.',
            steps: [
              'Expresamos la perpendicularidad con producto de pendientes: $m_{PA} \\cdot m_{PB} = -1 \\implies \\frac{y}{x + 2} \\cdot \\frac{y}{x - 2} = -1$.',
              'Multiplicamos por $(x + 2)(x - 2) = x^2 - 4$: $y^2 = -(x^2 - 4)$.',
              'Reordenamos: $x^2 + y^2 = 4$, con $P \\neq A, B$ (circunferencia de diámetro $AB$).'
            ],
            result: '$x^2 + y^2 = 4$ (excluyendo $A$ y $B$)'
          }
        ],
        tags: ['geometria-analitica', 'lugar-geometrico', 'ecuacion']
      },
      {
        id: 'division-segmento-razon',
        badge: 'Forma 2 · Razón de división',
        title: 'División de un segmento en razón $r$ y puntos notables',
        when: 'Para encontrar puntos que dividen un segmento en una proporción dada (tercios, razón $2:3$, prolongaciones o baricentro).',
        idea: 'Aplica $x = \\frac{x_1 + r x_2}{1 + r}$ y $y = \\frac{y_1 + r y_2}{1 + r}$ respetando siempre el orden desde $P_1$ hacia $P_2$.',
        simple: 'Fíjate cuál es el punto de salida $P_1$ y cuál es la llegada $P_2$; luego usa el promedio ponderado con $r$.',
        steps: [
          'Identifica el punto inicial $P_1(x_1, y_1)$, el final $P_2(x_2, y_2)$ y la razón $r = \\frac{\\overline{P_1P}}{\\overline{PP_2}}$.',
          'Sustituye en $x = \\frac{x_1 + rx_2}{1 + r}$ y $y = \\frac{y_1 + ry_2}{1 + r}$.',
          'Simplifica las fracciones y comprueba que $P$ queda del lado esperado según el signo de $r$.'
        ],
        miniExample: 'Dividir $A(2, 1)$ y $B(8, 7)$ en razón $r = 2$: $x = \\frac{2 + 2(8)}{3} = 6$, $y = \\frac{1 + 2(7)}{3} = 5 \\implies P(6, 5)$.',
        moreExamples: [
          {
            title: 'Puntos de trisección de un segmento',
            problem: 'Halla el punto de trisección más cercano a $A(-1, 2)$ del segmento que une $A(-1, 2)$ con $B(8, 11)$.',
            steps: [
              'Como el punto divide el segmento en $1$ parte desde $A$ y $2$ partes hasta $B$, la razón es $r = \\frac{1}{2}$.',
              'Calculamos $x = \\frac{-1 + \\frac{1}{2}(8)}{1 + \\frac{1}{2}} = \\frac{3}{3/2} = 2$.',
              'Calculamos $y = \\frac{2 + \\frac{1}{2}(11)}{3/2} = \\frac{15/2}{3/2} = 5$.'
            ],
            result: '$P(2, 5)$'
          },
          {
            title: 'División externa con razón negativa',
            problem: 'Encuentra el punto $P$ que divide al segmento $A(1, 3)$ a $B(4, 9)$ en razón $r = -\\frac{1}{2}$.',
            steps: [
              'Sustituimos $r = -\\frac{1}{2}$ en las fórmulas con denominador $1 + r = \\frac{1}{2}$.',
              'Abscisa: $x = \\frac{1 + (-\\frac{1}{2})(4)}{1/2} = \\frac{1 - 2}{1/2} = -2$.',
              'Ordenada: $y = \\frac{3 + (-\\frac{1}{2})(9)}{1/2} = \\frac{-3/2}{1/2} = -3$.'
            ],
            result: '$P(-2, -3)$'
          }
        ],
        tags: ['geometria-analitica', 'segmento', 'razon']
      },
      {
        id: 'angulo-entre-rectas',
        badge: 'Forma 3 · Ángulo entre rectas',
        title: 'Ángulo dirigido $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$',
        when: 'Para calcular el ángulo entre dos rectas dadas o hallar la pendiente desconocida de una recta que forma cierto ángulo con otra.',
        idea: 'Determina $m_1$ (recta inicial) y $m_2$ (recta final en sentido antihorario), verifica si $m_1 m_2 = -1$ ($90^\\circ$) y aplica la fórmula de tangente.',
        simple: 'Si buscas el ángulo agudo, usa valor absoluto; si buscas una pendiente incógnita $m$, plantea los dos signos $\\pm\\tan\\theta$ porque hay dos rectas posibles.',
        steps: [
          'Obtén las pendientes $m_1$ y $m_2$ despejando $y$ o usando $m = -A/B$.',
          'Verifica primero si $1 + m_1 m_2 = 0$; en ese caso el ángulo es exactamente $90^\\circ$.',
          'Calcula $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$ y aplica $\\arctan$ cuidando si el ángulo es agudo ($\\tan\\theta > 0$) u obtuso ($\\tan\\theta < 0$).'
        ],
        miniExample: 'Entre $m_1 = \\frac{1}{2}$ y $m_2 = 3$: $\\tan\\theta = \\frac{3 - 1/2}{1 + 3/2} = \\frac{5/2}{5/2} = 1 \\implies \\theta = 45^\\circ$.',
        moreExamples: [
          {
            title: 'Ángulo agudo entre dos rectas en forma general',
            problem: 'Calcula el ángulo agudo entre $L_1: 2x - y + 3 = 0$ y $L_2: x - 3y - 1 = 0$.',
            steps: [
              'Hallamos las pendientes: $m_1 = 2$ y $m_2 = \\frac{1}{3}$.',
              'Aplicamos la fórmula en valor absoluto: $\\tan\\theta = \\left|\\frac{2 - 1/3}{1 + 2(1/3)}\\right| = \\left|\\frac{5/3}{5/3}\\right| = 1$.',
              'Como $\\tan\\theta = 1$ y $\\theta$ es agudo, concluimos $\\theta = 45^\\circ = \\frac{\\pi}{4}$.'
            ],
            result: '$\\theta = 45^\\circ$'
          },
          {
            title: 'Hallar la pendiente de una recta que forma $45^\\circ$ con otra',
            problem: 'Encuentra la pendiente $m_2$ de la recta que se obtiene al girar $L_1$ ($m_1 = \\frac{1}{3}$) un ángulo de $45^\\circ$ en sentido antihorario.',
            steps: [
              'Planteamos $\\tan 45^\\circ = \\frac{m_2 - 1/3}{1 + (1/3)m_2} \\implies 1 = \\frac{3m_2 - 1}{3 + m_2}$.',
              'Resolvemos la ecuación lineal: $3 + m_2 = 3m_2 - 1 \\implies 4 = 2m_2$.',
              'Despejamos $m_2 = 2$.'
            ],
            result: '$m_2 = 2$'
          }
        ],
        tags: ['geometria-analitica', 'angulo', 'pendiente']
      },
      {
        id: 'forma-normal-hessiana',
        badge: 'Forma 4 · Forma normal de Hesse',
        title: 'Normalización $x\\cos\\omega + y\\sin\\omega - p = 0$ y bisectrices',
        when: 'Para hallar la distancia del origen a una recta, distancias dirigidas con signo y ecuaciones de bisectrices de ángulos.',
        idea: 'Divide $Ax + By + C = 0$ entre $r = \\pm\\sqrt{A^2 + B^2}$, eligiendo el signo de $r$ opuesto al de $C$ para que $-p = C/r \\le 0$.',
        simple: 'Divides toda la recta por el tamaño del vector $(A, B)$ con el signo que deje el término independiente negativo; así el número final es directamente la distancia al origen.',
        steps: [
          'Calcula el módulo normalizador $\\sqrt{A^2 + B^2}$.',
          'Elige el signo contrario al de $C$ (si $C = 0$, igual al de $B$; si $C = B = 0$, igual al de $A$) y divide toda la ecuación por $\\pm\\sqrt{A^2 + B^2}$.',
          'Lee $\\cos\\omega$, $\\sin\\omega$ y $p$, o evalúa el lado izquierdo en $(x_0, y_0)$ para obtener la distancia dirigida $d$.'
        ],
        miniExample: 'Recta $3x + 4y - 15 = 0$: como $C = -15 < 0$, dividimos entre $+\\sqrt{9+16} = +5$ y queda $\\frac{3}{5}x + \\frac{4}{5}y - 3 = 0$, luego $p = 3$.',
        moreExamples: [
          {
            title: 'Distancia dirigida y posición relativa respecto al origen',
            problem: 'Halla la distancia dirigida de $P(1, -2)$ a la recta $5x - 12y + 26 = 0$.',
            steps: [
              'Como $C = +26 > 0$, el factor normalizador lleva signo negativo: $-\\sqrt{5^2 + (-12)^2} = -13$.',
              'La forma normal es $-\\frac{5}{13}x + \\frac{12}{13}y - 2 = 0$ (con $p = 2$).',
              'Evaluamos en $(1, -2)$: $d = -\\frac{5(1)}{13} + \\frac{12(-2)}{13} - 2 = -\\frac{29}{13} - \\frac{26}{13} = -\\frac{55}{13}$. El signo negativo indica que $P$ y el origen están en el mismo semiplano.'
            ],
            result: '$d = -\\frac{55}{13}$ (mismo lado que el origen)'
          },
          {
            title: 'Bisectrices de dos rectas secantes',
            problem: 'Halla las ecuaciones de las bisectrices de $L_1: 3x + 4y - 5 = 0$ y $L_2: 4x - 3y + 10 = 0$.',
            steps: [
              'Ambas rectas tienen norma $\\sqrt{3^2 + 4^2} = 5$, por lo que igualamos $\\frac{3x + 4y - 5}{5} = \\pm\\frac{4x - 3y + 10}{5}$.',
              'Con el signo $+$: $3x + 4y - 5 = 4x - 3y + 10 \\implies x - 7y + 15 = 0$.',
              'Con el signo $-$: $3x + 4y - 5 = -4x + 3y - 10 \\implies 7x + y + 5 = 0$.'
            ],
            result: '$x - 7y + 15 = 0$ y $7x + y + 5 = 0$'
          }
        ],
        tags: ['geometria-analitica', 'forma-normal', 'bisectriz', 'distancia']
      },
      {
        id: 'familias-de-rectas',
        badge: 'Forma 5 · Familias de rectas',
        title: 'Haces de rectas $L_1 + k L_2 = 0$ y familias uniparamétricas',
        when: 'Cuando buscas una recta que pasa por la intersección de otras dos y cumple una condición extra, sin calcular el punto de cruce.',
        idea: 'Escribe la familia $L_1 + k L_2 = 0$, agrupa en forma $(A_1 + kA_2)x + (B_1 + kB_2)y + (C_1 + kC_2) = 0$ e impón la condición dada para despejar $k$.',
        simple: 'Junta ambas rectas con un parámetro $k$, aplica el dato extra (punto, pendiente o distancia) para descubrir $k$, y sustitúyelo de vuelta.',
        steps: [
          'Plantea el haz $L_1 + kL_2 = 0$ con las dos rectas dadas en forma general.',
          'Reagrupa los coeficientes de $x$, de $y$ y el término independiente en función de $k$.',
          'Impón la condición geométrica (sustituir un punto, igualar pendiente o distancia), resuelve para $k$ y simplifica la ecuación final.'
        ],
        miniExample: 'Recta por $L_1 \\cap L_2$ de $x+y-3=0$ y $2x-y=0$ que pasa por $(0, 5)$: $(0+5-3) + k(0-5) = 0 \\implies k = \\frac{2}{5}$.',
        moreExamples: [
          {
            title: 'Recta de un haz con pendiente dada',
            problem: 'Halla la recta que pasa por la intersección de $2x + y - 5 = 0$ y $x - 3y + 1 = 0$ y es paralela a $3x - y + 4 = 0$.',
            steps: [
              'Formamos el haz: $(2x + y - 5) + k(x - 3y + 1) = 0 \\implies (2 + k)x + (1 - 3k)y + (k - 5) = 0$.',
              'Su pendiente debe ser $m = 3$: $-\\frac{2 + k}{1 - 3k} = 3 \\implies -2 - k = 3 - 9k \\implies 8k = 5 \\implies k = \\frac{5}{8}$.',
              'Sustituimos $k = \\frac{5}{8}$ y multiplicamos por $8$: $(16+5)x + (8-15)y + (5-40) = 0 \\implies 21x - 7y - 35 = 0 \\implies 3x - y - 5 = 0$.'
            ],
            result: '$3x - y - 5 = 0$'
          },
          {
            title: 'Familia de rectas paralelas con distancia fija al origen',
            problem: 'Encuentra las rectas paralelas a $3x - 4y + 2 = 0$ que distan $4$ unidades del origen.',
            steps: [
              'La familia de rectas paralelas es $3x - 4y + k = 0$.',
              'Imponemos distancia al origen igual a $4$: $\\frac{|k|}{\\sqrt{3^2 + (-4)^2}} = 4 \\implies \\frac{|k|}{5} = 4$.',
              'Obtenemos $|k| = 20 \\implies k = 20$ o $k = -20$.'
            ],
            result: '$3x - 4y + 20 = 0$ y $3x - 4y - 20 = 0$'
          }
        ],
        tags: ['geometria-analitica', 'familias', 'haz-de-rectas']
      }
    ],
    examples: [
      {
        title: 'Lugar geométrico de puntos con razón de distancias $2:1$ (Circunferencia de Apolonio)',
        difficulty: 'intermedio',
        problem: 'Determina la ecuación del lugar geométrico de todos los puntos $P(x, y)$ tales que su distancia al punto $A(0, 0)$ es el doble de su distancia al punto $B(3, 0)$.',
        simple: 'Escribimos $d(P, A) = 2\\,d(P, B)$, elevamos ambos lados al cuadrado para quitar las raíces y agrupamos todos los términos; aparece una circunferencia centrada en $(4, 0)$.',
        methodId: 'lugar-geometrico-ecuacion',
        steps: [
          {
            title: 'Traducir la condición geométrica a distancias',
            math: 'd(P, A) = 2\\,d(P, B) \\implies \\sqrt{(x - 0)^2 + (y - 0)^2} = 2\\sqrt{(x - 3)^2 + (y - 0)^2}',
            reason: 'Se aplica la fórmula de distancia entre puntos con el punto genérico P(x, y).'
          },
          {
            title: 'Elevar al cuadrado ambos miembros (ambos son no negativos)',
            math: 'x^2 + y^2 = 4\\left[(x - 3)^2 + y^2\\right] = 4(x^2 - 6x + 9 + y^2)',
            reason: 'Como las distancias son siempre ≥ 0, elevar al cuadrado produce una ecuación equivalente sin raíces.'
          },
          {
            title: 'Desarrollar, pasar todos los términos a un lado y dividir entre 3',
            math: 'x^2 + y^2 = 4x^2 - 24x + 36 + 4y^2 \\implies 3x^2 + 3y^2 - 24x + 36 = 0 \\implies x^2 + y^2 - 8x + 12 = 0',
            reason: 'Se reducen términos semejantes y se simplifica dividiendo toda la ecuación entre 3.'
          },
          {
            title: 'Completar el cuadrado en x para interpretar geométricamente el resultado',
            math: '(x^2 - 8x + 16) + y^2 = -12 + 16 \\implies (x - 4)^2 + y^2 = 4',
            reason: 'El lugar geométrico es una circunferencia de centro C(4, 0) y radio r = 2.'
          }
        ],
        finalAnswer: '$(x - 4)^2 + y^2 = 4$ (o en forma general $x^2 + y^2 - 8x + 12 = 0$)',
        alternativeMethods: [
          {
            methodId: 'division-segmento-razon',
            badge: 'Método 2 · División armónica de Apolonio',
            title: 'Hallar el diámetro usando los puntos de división interior y exterior',
            when: 'Permite encontrar centro y radio sin expandir ecuaciones cuadráticas.',
            simple: 'Los dos puntos sobre el eje $x$ que cumplen la razón $2:1$ (uno adentro y otro afuera) son los extremos del diámetro de la circunferencia.',
            steps: [
              'División interior con $r = 2$ desde $A(0, 0)$ hacia $B(3, 0)$: $x_1 = \\frac{0 + 2(3)}{1 + 2} = 2$, dando $Q_1(2, 0)$.',
              'División exterior con $r = -2$: $x_2 = \\frac{0 + (-2)(3)}{1 - 2} = \\frac{-6}{-1} = 6$, dando $Q_2(6, 0)$.',
              'Por el teorema de Apolonio, el lugar geométrico es la circunferencia de diámetro $Q_1Q_2$: centro $C(4, 0)$ y radio $r = \\frac{6 - 2}{2} = 2$.'
            ],
            result: '$(x - 4)^2 + y^2 = 4$'
          },
          {
            methodId: 'familias-de-rectas',
            badge: 'Método 3 · Comprobación por puntos simétricos sobre la curva',
            title: 'Verificar la simetría y los cortes con ejes del lugar geométrico',
            when: 'Útil para confirmar que la ecuación obtenida no perdió ni agregó puntos.',
            simple: 'Probamos los puntos clave $(2, 0)$, $(6, 0)$ y $(4, 2)$ para confirmar que en todos ellos la distancia a $A$ es el doble de la distancia a $B$.',
            steps: [
              'En $P_1(2, 0)$: $d(P_1, A) = 2$ y $d(P_1, B) = 1$, cumpliendo $2 = 2(1)$.',
              'En $P_2(6, 0)$: $d(P_2, A) = 6$ y $d(P_2, B) = 3$, cumpliendo $6 = 2(3)$.',
              'En $P_3(4, 2)$: $d(P_3, A) = \\sqrt{16 + 4} = \\sqrt{20} = 2\\sqrt{5}$ y $d(P_3, B) = \\sqrt{1 + 4} = \\sqrt{5}$, verificando la ecuación $(x - 4)^2 + y^2 = 4$.'
            ],
            result: '$(x - 4)^2 + y^2 = 4$'
          }
        ]
      },
      {
        title: 'Ángulos interiores de un triángulo mediante pendientes',
        difficulty: 'intermedio',
        problem: 'Un triángulo tiene vértices $A(0, 0)$, $B(4, 2)$ y $C(1, 5)$. Calcula el valor exacto de $\\tan A$ (el ángulo interior en el vértice $A$) y determina el ángulo interior $A$ en grados aproximados.',
        simple: 'Calculamos las pendientes de los dos lados que salen de $A$ ($AB$ y $AC$) y las metemos en la fórmula de la tangente en orden antihorario.',
        methodId: 'angulo-entre-rectas',
        steps: [
          {
            title: 'Calcular las pendientes de los lados AB y AC que concurren en A',
            math: 'm_{AB} = \\frac{2 - 0}{4 - 0} = \\frac{1}{2} \\quad ; \\quad m_{AC} = \\frac{5 - 0}{1 - 0} = 5',
            reason: 'Ambos segmentos parten de A(0, 0) y definen los lados del ángulo interior A.'
          },
          {
            title: 'Identificar la recta inicial y la final en sentido antihorario',
            math: 'L_1 = AB \\;\\left(m_1 = \\frac{1}{2}\\right) \\longrightarrow L_2 = AC \\;\\left(m_2 = 5\\right)',
            reason: 'Al recorrer el plano en sentido antihorario desde el primer cuadrante inferior, AB está antes que AC.'
          },
          {
            title: 'Aplicar la fórmula de la tangente del ángulo dirigido',
            math: '\\tan A = \\frac{m_2 - m_1}{1 + m_1 m_2} = \\frac{5 - \\frac{1}{2}}{1 + \\left(\\frac{1}{2}\\right)(5)} = \\frac{\\frac{9}{2}}{\\frac{7}{2}} = \\frac{9}{7}',
            reason: 'Se simplifican las fracciones multiplicando numerador y denominador por 2.'
          },
          {
            title: 'Calcular el ángulo en grados',
            math: 'A = \\arctan\\left(\\frac{9}{7}\\right) \\approx 52.13^\\circ',
            reason: 'Como tan A > 0, el ángulo interior A es agudo.'
          }
        ],
        finalAnswer: '$\\tan A = \\frac{9}{7}$ ($A \\approx 52.13^\\circ$)',
        alternativeMethods: [
          {
            methodId: 'lugar-geometrico-ecuacion',
            badge: 'Método 2 · Producto escalar de vectores',
            title: 'Usar los vectores $\\overrightarrow{AB} = (4, 2)$ y $\\overrightarrow{AC} = (1, 5)$',
            when: 'Evita preocuparse por rectas verticales cuya pendiente no está definida.',
            simple: 'Calculamos $\\cos A$ con el producto punto y el producto de longitudes, y de ahí sacamos $\\tan A$.',
            steps: [
              'Producto punto: $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = (4)(1) + (2)(5) = 14$.',
              'Normas: $\\|\\overrightarrow{AB}\\| = \\sqrt{20} = 2\\sqrt{5}$ y $\\|\\overrightarrow{AC}\\| = \\sqrt{26}$, luego $\\cos A = \\frac{14}{2\\sqrt{130}} = \\frac{7}{\\sqrt{130}}$.',
              'Por Pitágoras, $\\sin A = \\frac{\\sqrt{130 - 49}}{\\sqrt{130}} = \\frac{9}{\\sqrt{130}}$, así que $\\tan A = \\frac{\\sin A}{\\cos A} = \\frac{9}{7}$.'
            ],
            result: '$\\tan A = \\frac{9}{7}$ ($A \\approx 52.13^\\circ$)'
          },
          {
            methodId: 'forma-normal-hessiana',
            badge: 'Método 3 · Área por determinante y producto de lados',
            title: 'Relacionar $A_{\\triangle} = \\frac{1}{2}bc\\sin A$ con el determinante',
            when: 'Cuando ya conoces el área y las longitudes de los lados adyacentes.',
            simple: 'El determinante nos da el área exacta ($9$), que comparada con $\\frac{1}{2}|AB||AC|\\sin A$ entrega $\\sin A$ directo.',
            steps: [
              'Área por determinante: $A_{\\triangle} = \\frac{1}{2}|4(5) - 2(1)| = \\frac{18}{2} = 9$.',
              'Como $A_{\\triangle} = \\frac{1}{2}(2\\sqrt{5})(\\sqrt{26})\\sin A = \\sqrt{130}\\sin A$, se obtiene $\\sin A = \\frac{9}{\\sqrt{130}}$.',
              'Sabiendo que el producto punto es positivo ($A < 90^\\circ$), $\\cos A = \\frac{7}{\\sqrt{130}}$ y $\\tan A = \\frac{9}{7}$.'
            ],
            result: '$\\tan A = \\frac{9}{7}$'
          }
        ]
      },
      {
        title: 'Recta perteneciente a un haz concurrente sin hallar la intersección',
        difficulty: 'avanzado',
        problem: 'Halla la ecuación general de la recta que pasa por el punto de intersección de $L_1: 3x - 2y + 4 = 0$ y $L_2: x + 4y - 10 = 0$, y que además es perpendicular a la recta $L_3: 2x + 5y - 1 = 0$.',
        simple: 'Combinamos $L_1 + k L_2 = 0$, obligamos a que su pendiente sea $\\frac{5}{2}$ (perpendicular a $-\\frac{2}{5}$) y despejamos $k$.',
        methodId: 'familias-de-rectas',
        steps: [
          {
            title: 'Construir la familia de rectas que pasan por L₁ ∩ L₂',
            math: '(3x - 2y + 4) + k(x + 4y - 10) = 0',
            reason: 'Toda recta del haz (excepto L₂) se expresa como L₁ + k L₂ = 0 para algún k ∈ ℝ.'
          },
          {
            title: 'Agrupar los coeficientes de x, de y y el término independiente',
            math: '(3 + k)x + (-2 + 4k)y + (4 - 10k) = 0',
            reason: 'Dejarla en forma Ax + By + C = 0 permite leer inmediatamente su pendiente m = -A/B.'
          },
          {
            title: 'Imponer perpendicularidad respecto a L₃: 2x + 5y - 1 = 0',
            math: 'm_{L_3} = -\\frac{2}{5} \\implies m_{\\perp} = \\frac{5}{2} \\implies -\\frac{3 + k}{-2 + 4k} = \\frac{5}{2}',
            reason: 'Dos rectas son perpendiculares cuando sus pendientes cumplen m₁ · m₂ = -1.'
          },
          {
            title: 'Resolver para k y sustituir en la ecuación del haz',
            math: '-2(3 + k) = 5(-2 + 4k) \\implies -6 - 2k = -10 + 20k \\implies 22k = 4 \\implies k = \\frac{2}{11}',
            reason: 'Despejamos k con aritmética exacta.'
          },
          {
            title: 'Sustituir k = 2/11 y eliminar denominadores',
            math: '\\left(3 + \\frac{2}{11}\\right)x + \\left(-2 + \\frac{8}{11}\\right)y + \\left(4 - \\frac{20}{11}\\right) = 0 \\implies 35x - 14y + 24 = 0',
            reason: 'Multiplicando toda la ecuación por 11 se obtiene la forma general con coeficientes enteros.'
          }
        ],
        finalAnswer: '$35x - 14y + 24 = 0$',
        alternativeMethods: [
          {
            methodId: 'angulo-entre-rectas',
            badge: 'Método 2 · Resolver el sistema y aplicar punto-pendiente',
            title: 'Calcular explícitamente $P_0 = L_1 \\cap L_2$ y usar $m = \\frac{5}{2}$',
            when: 'Útil como verificación independiente del método del haz.',
            simple: 'Resolvemos el sistema $2 \\times 2$ para hallar el cruce exacto y luego aplicamos punto-pendiente.',
            steps: [
              'Multiplicamos $L_1$ por $2$ y sumamos con $L_2$: $(6x - 4y + 8) + (x + 4y - 10) = 0 \\implies 7x = 2 \\implies x = \\frac{2}{7}$.',
              'Sustituimos en $L_2$: $4y = 10 - \\frac{2}{7} = \\frac{68}{7} \\implies y = \\frac{17}{7}$, luego $P_0\\left(\\frac{2}{7}, \\frac{17}{7}\\right)$.',
              'Con $m = \\frac{5}{2}$: $y - \\frac{17}{7} = \\frac{5}{2}\\left(x - \\frac{2}{7}\\right) \\implies 14y - 34 = 35x - 10 \\implies 35x - 14y + 24 = 0$.'
            ],
            result: '$35x - 14y + 24 = 0$'
          },
          {
            methodId: 'forma-normal-hessiana',
            badge: 'Método 3 · Condición de ortogonalidad de vectores normales',
            title: 'Usar $A_H A_3 + B_H B_3 = 0$ directamente sobre el haz',
            when: 'Evita fracciones y divisiones por cero si alguna recta resulta vertical.',
            simple: 'Dos rectas $A_1x+B_1y+C_1=0$ y $A_2x+B_2y+C_2=0$ son perpendiculares cuando $A_1A_2 + B_1B_2 = 0$.',
            steps: [
              'Vectores normales: $\\vec{n}_H = (3 + k, -2 + 4k)$ y $\\vec{n}_3 = (2, 5)$.',
              'Imponemos $\\vec{n}_H \\cdot \\vec{n}_3 = 0$: $2(3 + k) + 5(-2 + 4k) = 0 \\implies 6 + 2k - 10 + 20k = 0 \\implies 22k = 4 \\implies k = \\frac{2}{11}$.',
              'Reemplazando $k = \\frac{2}{11}$ en el haz y multiplicando por $11$ queda $35x - 14y + 24 = 0$.'
            ],
            result: '$35x - 14y + 24 = 0$'
          }
        ]
      },
      {
        title: 'Forma normal de Hesse y ecuación de las bisectrices de dos rectas',
        difficulty: 'avanzado',
        problem: 'Dadas las rectas $L_1: 5x + 12y - 26 = 0$ y $L_2: 3x - 4y - 10 = 0$, lleva $L_1$ a su forma normal de Hesse y encuentra las dos ecuaciones de las bisectrices de los ángulos formados por $L_1$ y $L_2$.',
        simple: 'Normalizamos cada recta dividiendo entre su norma ($13$ y $5$); luego igualamos las distancias con signo $+$ y $-$ para obtener las dos bisectrices.',
        methodId: 'forma-normal-hessiana',
        steps: [
          {
            title: 'Llevar L₁ a su forma normal de Hesse',
            math: '\\sqrt{5^2 + 12^2} = 13,\\; C_1 = -26 < 0 \\implies \\frac{5}{13}x + \\frac{12}{13}y - 2 = 0',
            reason: 'Como C₁ es negativo, se divide entre +13 para obtener p = 2 ≥ 0, cos ω = 5/13 y sen ω = 12/13.'
          },
          {
            title: 'Normalizar L₂ con su módulo √(3² + (-4)²) = 5',
            math: '\\frac{3x - 4y - 10}{5} = 0 \\implies \\frac{3}{5}x - \\frac{4}{5}y - 2 = 0',
            reason: 'Una bisectriz es el lugar geométrico de puntos que equidistan de ambas rectas.'
          },
          {
            title: 'Obtener la primera bisectriz igualando con signo positivo',
            math: '\\frac{5x + 12y - 26}{13} = \\frac{3x - 4y - 10}{5} \\implies 25x + 60y - 130 = 39x - 52y - 130 \\implies 14x - 112y = 0 \\implies x - 8y = 0',
            reason: 'Multiplicamos en cruz y dividimos entre 14 para simplificar.'
          },
          {
            title: 'Obtener la segunda bisectriz igualando con signo negativo',
            math: '\\frac{5x + 12y - 26}{13} = -\\frac{3x - 4y - 10}{5} \\implies 25x + 60y - 130 = -39x + 52y + 130 \\implies 64x + 8y - 260 = 0 \\implies 16x + 2y - 65 = 0',
            reason: 'Notemos que sus pendientes son 1/8 y -8, cuyo producto es -1: las dos bisectrices siempre son perpendiculares.'
          }
        ],
        finalAnswer: 'Forma normal de $L_1$: $\\frac{5}{13}x + \\frac{12}{13}y - 2 = 0$; bisectrices: $x - 8y = 0$ y $16x + 2y - 65 = 0$',
        alternativeMethods: [
          {
            methodId: 'lugar-geometrico-ecuacion',
            badge: 'Método 2 · Definición de lugar geométrico $d(P, L_1) = d(P, L_2)$',
            title: 'Igualar distancias con valor absoluto',
            when: 'Recuerda directamente la definición geométrica sin memorizar signos de $p$.',
            simple: 'Ponemos barras de valor absoluto en ambas distancias y al quitarlas salen automáticamente los dos signos $\\pm$.',
            steps: [
              'Planteamos $\\frac{|5x + 12y - 26|}{13} = \\frac{|3x - 4y - 10|}{5}$.',
              'Separamos en dos casos: $5(5x + 12y - 26) = 13(3x - 4y - 10)$ y $5(5x + 12y - 26) = -13(3x - 4y - 10)$.',
              'Al simplificar ambos casos resultan $x - 8y = 0$ y $16x + 2y - 65 = 0$.'
            ],
            result: '$x - 8y = 0$ y $16x + 2y - 65 = 0$'
          },
          {
            methodId: 'familias-de-rectas',
            badge: 'Método 3 · Verificación de pertenencia al haz $L_1 + kL_2 = 0$',
            title: 'Comprobar que las bisectrices pertenecen al haz con $k = \\pm\\frac{13}{5}$',
            when: 'Confirma que las bisectrices pasan exactamente por $L_1 \\cap L_2$.',
            simple: 'Las dos bisectrices son simplemente miembros especiales del haz $L_1 + k L_2 = 0$ donde $k = \\pm \\frac{\\|\\vec{n}_1\\|}{\\|\\vec{n}_2\\|}$.',
            steps: [
              'Con $k = -\\frac{13}{5}$: $(5x + 12y - 26) - \\frac{13}{5}(3x - 4y - 10) = 0 \\implies -14x + 112y = 0 \\implies x - 8y = 0$.',
              'Con $k = +\\frac{13}{5}$: $(5x + 12y - 26) + \\frac{13}{5}(3x - 4y - 10) = 0 \\implies 64x + 8y - 260 = 0 \\implies 16x + 2y - 65 = 0$.',
              'Además, el producto de sus vectores normales es $(1)(16) + (-8)(2) = 0$, confirmando ortogonalidad.'
            ],
            result: '$x - 8y = 0$ y $16x + 2y - 65 = 0$'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Invertir el orden de $P_1$ y $P_2$ en la razón de división',
        wrong: 'Tomar $x = \\frac{r x_1 + x_2}{1 + r}$ al buscar el punto que divide $\\overline{P_1P_2}$ en razón $r = \\frac{\\overline{P_1P}}{\\overline{PP_2}}$.',
        right: 'Multiplicar por $r$ las coordenadas del punto final $P_2$: $x = \\frac{x_1 + r x_2}{1 + r}$, $y = \\frac{y_1 + r y_2}{1 + r}$.',
        advice: 'Verifica con un caso extremo: si $r$ es muy grande, $P$ debe acercarse a $P_2$, por lo que $r$ debe multiplicar a $x_2$ y $y_2$.',
        explanation: 'Verifica con un caso extremo: si $r$ es muy grande, $P$ debe acercarse a $P_2$, por lo que $r$ debe multiplicar a $x_2$ y $y_2$.',
        simple: 'Regla mental: $r$ siempre multiplica al extremo al que te acercas cuando $r$ crece, es decir $P_2$.',
        methodId: 'division-segmento-razon'
      },
      {
        title: 'Confundir el orden $m_2 - m_1$ en la fórmula del ángulo entre rectas',
        wrong: 'Usar siempre $m_1 - m_2$ sin revisar cuál es la recta inicial y cuál la final, obteniendo el suplemento ($180^\\circ - \\theta$) o el signo opuesto.',
        right: 'Medir $\\theta$ en sentido antihorario de $L_1$ a $L_2$ con $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$, o tomar valor absoluto cuando solo se pide el ángulo agudo.',
        advice: 'Si el resultado de $\\tan\\theta$ sale negativo, el ángulo dirigido es obtuso ($\\theta = 180^\\circ + \\arctan(\\tan\\theta)$).',
        explanation: 'Si el resultado de $\\tan\\theta$ sale negativo, el ángulo dirigido es obtuso ($\\theta = 180^\\circ + \\arctan(\\tan\\theta)$).',
        simple: 'Si solo te piden el ángulo agudo entre dos rectas, pon barras de valor absoluto para evitar signos negativos.',
        methodId: 'angulo-entre-rectas'
      },
      {
        title: 'Elegir mal el signo del radical en la forma normal de Hesse',
        wrong: 'Dividir siempre $Ax + By + C = 0$ entre $+\\sqrt{A^2 + B^2}$ aunque $C$ sea positivo.',
        right: 'Elegir el signo de $\\pm\\sqrt{A^2 + B^2}$ opuesto al signo de $C$ para garantizar que el término constante sea $-p \\le 0$.',
        advice: 'Como la distancia $p$ desde el origen a la recta nunca es negativa, el signo del radical debe volver negativo a $C/(\\pm\\sqrt{A^2+B^2})$.',
        explanation: 'Como la distancia $p$ desde el origen a la recta nunca es negativa, el signo del radical debe volver negativo a $C/(\\pm\\sqrt{A^2+B^2})$.',
        simple: 'En la forma normal, el número suelto al final siempre debe quedar con signo menos ($-p$), porque una distancia nunca es negativa.',
        methodId: 'forma-normal-hessiana'
      }
    ],
    exercises: [
      {
        id: 'ga-1-ex1',
        level: 'basico',
        statement: 'El punto $P(x, y)$ divide al segmento que va desde $A(1, 2)$ hasta $B(10, 8)$ en la razón $r = 2$. Calcula el valor exacto de la abscisa $x$ de $P$.',
        answer: '7',
        alternatives: ['7', 'x = 7'],
        placeholder: 'Valor de x...',
        whyCorrect: 'Aplicando $x = \\frac{x_1 + rx_2}{1 + r} = \\frac{1 + 2(10)}{1 + 2} = \\frac{21}{3} = 7$.',
        reviewTip: 'Recuerda que $r$ multiplica a la coordenada del punto final $B(10, 8)$, no a la del inicial $A(1, 2)$.',
        hints: [
          'Identifica $x_1 = 1$, $x_2 = 10$ y $r = 2$.',
          'Sustituye en la fórmula de división de segmento: $x = \\frac{x_1 + rx_2}{1 + r}$.',
          'Calcula $\\frac{1 + 20}{3}$.'
        ],
        solutionSteps: [
          'Identificamos los datos: $x_1 = 1$, $x_2 = 10$ y razón $r = 2$.',
          'Sustituimos en la fórmula: $x = \\frac{1 + 2(10)}{1 + 2} = \\frac{1 + 20}{3}$.',
          'Simplificamos: $x = \\frac{21}{3} = 7$.'
        ],
        methodId: 'division-segmento-razon',
        hintsByMethod: {
          'division-segmento-razon': [
            'Identifica $x_1 = 1$, $x_2 = 10$ y $r = 2$.',
            'Sustituye en la fórmula de división de segmento: $x = \\frac{x_1 + rx_2}{1 + r}$.',
            'Calcula $\\frac{1 + 20}{3}$.'
          ],
          'lugar-geometrico-ecuacion': [
            'El desplazamiento total en $x$ de $A$ a $B$ es $10 - 1 = 9$.',
            'Como la razón es $2:1$, $P$ recorre $\\frac{2}{3}$ del trayecto total desde $A$.',
            'Suma $x = 1 + \\frac{2}{3}(9) = 1 + 6$.'
          ]
        }
      },
      {
        id: 'ga-1-ex2',
        level: 'basico',
        statement: 'Calcula el valor exacto de $\\tan\\theta$, donde $\\theta$ es el ángulo agudo formado por las rectas $L_1: y = x + 1$ y $L_2: y = 3x - 2$.',
        answer: '1/2',
        alternatives: ['1/2', '0.5', '\\frac{1}{2}'],
        placeholder: 'Ej: 1/2',
        whyCorrect: 'Con $m_1 = 1$ y $m_2 = 3$, $\\tan\\theta = \\left|\\frac{3 - 1}{1 + (1)(3)}\\right| = \\frac{2}{4} = \\frac{1}{2}$.',
        reviewTip: 'Revisa que el denominador es $1 + m_1 m_2$ (con signo más) y no $1 - m_1 m_2$.',
        hints: [
          'Lee las pendientes directamente: $m_1 = 1$ y $m_2 = 3$.',
          'Aplica $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.',
          'Simplifica la fracción $\\frac{3 - 1}{1 + 3} = \\frac{2}{4}$.'
        ],
        solutionSteps: [
          'Identificamos las pendientes $m_1 = 1$ y $m_2 = 3$.',
          'Sustituimos en la fórmula: $\\tan\\theta = \\frac{3 - 1}{1 + (1)(3)} = \\frac{2}{4}$.',
          'Simplificamos: $\\tan\\theta = \\frac{1}{2}$.'
        ],
        methodId: 'angulo-entre-rectas',
        hintsByMethod: {
          'angulo-entre-rectas': [
            'Lee las pendientes directamente: $m_1 = 1$ y $m_2 = 3$.',
            'Aplica $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.',
            'Simplifica la fracción $\\frac{3 - 1}{1 + 3} = \\frac{2}{4}$.'
          ],
          'forma-normal-hessiana': [
            'Los vectores directores son $\\vec{u} = (1, 1)$ y $\\vec{v} = (1, 3)$.',
            'Su producto punto es $1 + 3 = 4$ y el determinante $|1(3) - 1(1)| = 2$.',
            'Entonces $\\tan\\theta = \\frac{|\\det(\\vec{u}, \\vec{v})|}{\\vec{u} \\cdot \\vec{v}} = \\frac{2}{4}$.'
          ]
        }
      },
      {
        id: 'ga-1-ex3',
        level: 'intermedio',
        statement: 'Calcula la distancia perpendicular $d$ desde el punto $P(5, 3)$ hasta la recta $3x + 4y - 12 = 0$.',
        answer: '3',
        alternatives: ['3', 'd = 3'],
        placeholder: 'Distancia d...',
        whyCorrect: 'En forma normal, $\\frac{3x + 4y - 12}{5} = 0$. Evaluando en $(5, 3)$: $d = \\frac{|3(5) + 4(3) - 12|}{\\sqrt{3^2 + 4^2}} = \\frac{|15 + 12 - 12|}{5} = \\frac{15}{5} = 3$.',
        reviewTip: 'No olvides incluir el término independiente $-12$ dentro del numerador y dividir entre $\\sqrt{3^2 + 4^2} = 5$.',
        hints: [
          'Identifica $A = 3$, $B = 4$ y $C = -12$.',
          'Calcula el módulo normalizador $\\sqrt{3^2 + 4^2} = 5$.',
          'Evalúa $\\frac{|3(5) + 4(3) - 12|}{5}$.'
        ],
        solutionSteps: [
          'Normalizamos la recta dividiendo entre $+\\sqrt{3^2 + 4^2} = 5$: $\\frac{3}{5}x + \\frac{4}{5}y - \\frac{12}{5} = 0$.',
          'Evaluamos en $P(5, 3)$: $d = \\frac{|3(5) + 4(3) - 12|}{5} = \\frac{|15 + 12 - 12|}{5}$.',
          'Simplificamos: $d = \\frac{15}{5} = 3$.'
        ],
        methodId: 'forma-normal-hessiana',
        hintsByMethod: {
          'forma-normal-hessiana': [
            'Identifica $A = 3$, $B = 4$ y $C = -12$.',
            'Calcula el módulo normalizador $\\sqrt{3^2 + 4^2} = 5$.',
            'Evalúa $\\frac{|3(5) + 4(3) - 12|}{5}$.'
          ],
          'lugar-geometrico-ecuacion': [
            'La recta perpendicular por $(5, 3)$ tiene vector director $(3, 4)$: $(5 + 3t, 3 + 4t)$.',
            'Sustituye en $3x + 4y - 12 = 0$: $25t + 15 = 0 \\implies t = -\\frac{3}{5}$.',
            'La distancia es $|t|\\sqrt{3^2 + 4^2} = \\frac{3}{5} \\cdot 5 = 3$.'
          ]
        }
      },
      {
        id: 'ga-1-ex4',
        level: 'intermedio',
        statement: 'Determina el valor del parámetro $k$ para que la recta del haz $(2x - y + 1) + k(x + y - 4) = 0$ pase por el punto $P(2, 3)$.',
        answer: '-2',
        alternatives: ['-2', 'k = -2'],
        placeholder: 'Valor de k...',
        whyCorrect: 'Sustituyendo $(2, 3)$ en la familia: $(2(2) - 3 + 1) + k(2 + 3 - 4) = 0 \\implies 2 + k(1) = 0 \\implies k = -2$.',
        reviewTip: 'Evalúa cuidadosamente ambos paréntesis en $x = 2$, $y = 3$ antes de despejar $k$.',
        hints: [
          'Sustituye $x = 2$ y $y = 3$ directamente en $(2x - y + 1) + k(x + y - 4) = 0$.',
          'Calcula el primer paréntesis: $2(2) - 3 + 1 = 2$.',
          'Calcula el segundo paréntesis: $2 + 3 - 4 = 1$, y resuelve $2 + k = 0$.'
        ],
        solutionSteps: [
          'Evaluamos el primer bloque en $(2, 3)$: $2(2) - 3 + 1 = 4 - 3 + 1 = 2$.',
          'Evaluamos el segundo bloque en $(2, 3)$: $2 + 3 - 4 = 1$.',
          'Resolvemos la ecuación lineal en $k$: $2 + k(1) = 0 \\implies k = -2$.'
        ],
        methodId: 'familias-de-rectas',
        hintsByMethod: {
          'familias-de-rectas': [
            'Sustituye $x = 2$ y $y = 3$ directamente en $(2x - y + 1) + k(x + y - 4) = 0$.',
            'Calcula el primer paréntesis: $2(2) - 3 + 1 = 2$.',
            'Calcula el segundo paréntesis: $2 + 3 - 4 = 1$, y resuelve $2 + k = 0$.'
          ],
          'lugar-geometrico-ecuacion': [
            'Despeja $k$ simbólicamente: $k = -\\frac{2x - y + 1}{x + y - 4}$.',
            'Evalúa numerador y denominador en $(2, 3)$.',
            'Obtienes $k = -\\frac{2}{1} = -2$.'
          ]
        }
      },
      {
        id: 'ga-1-ex5',
        level: 'avanzado',
        statement: 'Calcula el área del triángulo cuyos vértices son $A(0, 0)$, $B(6, 2)$ y $C(2, 8)$ usando el método del determinante.',
        answer: '22',
        alternatives: ['22'],
        placeholder: 'Área del triángulo...',
        whyCorrect: 'Aplicando $A = \\frac{1}{2}|x_B y_C - x_C y_B| = \\frac{1}{2}|6(8) - 2(2)| = \\frac{1}{2}|48 - 4| = 22$.',
        reviewTip: 'No olvides multiplicar por $\\frac{1}{2}$ al final de calcular el determinante.',
        hints: [
          'Como $A(0, 0)$ es el origen, el determinante $3 \\times 3$ se reduce a $|x_B y_C - x_C y_B|$.',
          'Calcula $6(8) - 2(2) = 48 - 4 = 44$.',
          'Multiplica el valor absoluto por $\\frac{1}{2}$.'
        ],
        solutionSteps: [
          'Planteamos el área: $A = \\frac{1}{2}\\left|0(2 - 8) + 6(8 - 0) + 2(0 - 2)\\right|$.',
          'Calculamos el interior del valor absoluto: $|0 + 48 - 4| = 44$.',
          'Dividimos entre $2$: $A = \\frac{44}{2} = 22$ unidades cuadradas.'
        ],
        methodId: 'lugar-geometrico-ecuacion',
        hintsByMethod: {
          'lugar-geometrico-ecuacion': [
            'Como $A(0, 0)$ es el origen, el determinante $3 \\times 3$ se reduce a $|x_B y_C - x_C y_B|$.',
            'Calcula $6(8) - 2(2) = 48 - 4 = 44$.',
            'Multiplica el valor absoluto por $\\frac{1}{2}$.'
          ],
          'forma-normal-hessiana': [
            'La recta $AB$ es $x - 3y = 0$ y la base mide $|AB| = \\sqrt{6^2 + 2^2} = \\sqrt{40}$.',
            'La altura desde $C(2, 8)$ a $x - 3y = 0$ es $h = \\frac{|2 - 24|}{\\sqrt{10}} = \\frac{22}{\\sqrt{10}}$.',
            'Calcula $A = \\frac{1}{2} \\cdot \\sqrt{40} \\cdot \\frac{22}{\\sqrt{10}} = \\frac{1}{2}(2)(22) = 22$.'
          ]
        }
      },
      {
        id: 'ga-1-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Calcula la ordenada $y$ del punto $P(x, y)$ que divide al segmento de $A(-2, 1)$ a $B(10, 13)$ en la razón $r = 3$.',
        answer: '10',
        alternatives: ['10', 'y = 10'],
        placeholder: 'Valor de y...',
        whyCorrect: 'Aplicando la fórmula de división en razón $r = 3$: $y = \\frac{y_1 + r y_2}{1 + r} = \\frac{1 + 3(13)}{1 + 3} = \\frac{40}{4} = 10$.',
        reviewTip: 'Multiplica la ordenada del punto final $B(10, 13)$ por $r = 3$, súmale $y_1 = 1$ y divide entre $1 + r = 4$.',
        hints: [
          'Identifica $y_1 = 1$, $y_2 = 13$ y la razón $r = 3$.',
          'Sustituye en $y = \\frac{y_1 + r y_2}{1 + r} = \\frac{1 + 3(13)}{1 + 3}$.',
          'Calcula $\\frac{1 + 39}{4}$.'
        ],
        solutionSteps: [
          'Identificamos las ordenadas extremas $y_1 = 1$, $y_2 = 13$ y la razón $r = 3$.',
          'Sustituimos en la fórmula de división de segmentos: $y = \\frac{1 + 3(13)}{1 + 3} = \\frac{1 + 39}{4}$.',
          'Simplificamos el cociente: $y = \\frac{40}{4} = 10$.'
        ],
        methodId: 'division-segmento-razon',
        hintsByMethod: {
          'division-segmento-razon': [
            'Identifica $y_1 = 1$, $y_2 = 13$ y la razón $r = 3$.',
            'Sustituye en $y = \\frac{y_1 + r y_2}{1 + r} = \\frac{1 + 3(13)}{1 + 3}$.',
            'Calcula $\\frac{1 + 39}{4} = 10$.'
          ],
          'lugar-geometrico-ecuacion': [
            'La condición $\\frac{y - y_1}{y_2 - y} = r$ equivale a $\\frac{y - 1}{13 - y} = 3$.',
            'Multiplica ambos lados por $(13 - y)$: $y - 1 = 39 - 3y$.',
            'Despeja $4y = 40 \\implies y = 10$.'
          ]
        }
      },
      {
        id: 'ga-1-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Determina la distancia $p$ desde el origen a la recta $5x - 12y + 39 = 0$ mediante su forma normal de Hesse.',
        answer: '3',
        alternatives: ['3', 'p = 3'],
        placeholder: 'Valor de p...',
        whyCorrect: 'La norma del vector normal es $\\sqrt{5^2 + (-12)^2} = 13$; al dividir entre $-13$ queda $-\\frac{5}{13}x + \\frac{12}{13}y - 3 = 0$, de donde $p = 3$.',
        reviewTip: 'En la forma normal $x\\cos\\omega + y\\sin\\omega - p = 0$, el término $p = \\frac{|C|}{\\sqrt{A^2 + B^2}}$ es siempre no negativo.',
        hints: [
          'Calcula el factor normalizador $\\sqrt{A^2 + B^2} = \\sqrt{5^2 + (-12)^2}$.',
          'Como $C = +39 > 0$, divide la ecuación entre $-13$ para obtener el término $-p$.',
          'Lee $p$ en $-\\frac{5}{13}x + \\frac{12}{13}y - 3 = 0$.'
        ],
        solutionSteps: [
          'Calculamos la norma del vector normal $(5, -12)$: $\\sqrt{5^2 + (-12)^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$.',
          'Como $C = 39 > 0$, elegimos el signo opuesto ($-13$) y dividimos toda la ecuación: $-\\frac{5}{13}x + \\frac{12}{13}y - \\frac{39}{13} = 0$.',
          'Simplificamos a $-\\frac{5}{13}x + \\frac{12}{13}y - 3 = 0$ e identificamos $p = 3$.'
        ],
        methodId: 'forma-normal-hessiana',
        hintsByMethod: {
          'forma-normal-hessiana': [
            'Calcula el factor normalizador $\\sqrt{5^2 + (-12)^2} = 13$.',
            'Divide $5x - 12y + 39 = 0$ entre $-13$ para dejar $-p \\le 0$.',
            'Obtienes $p = \\frac{39}{13} = 3$.'
          ],
          'lugar-geometrico-ecuacion': [
            'Usa la fórmula de distancia de un punto $(x_0, y_0)$ a una recta con $(x_0, y_0) = (0, 0)$.',
            'Sustituye en $p = \\frac{|5(0) - 12(0) + 39|}{\\sqrt{5^2 + (-12)^2}}$.',
            'Evalúa $\\frac{39}{13} = 3$.'
          ]
        }
      },
      {
        id: 'ga-1-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Halla la pendiente $m_2$ de la recta $L_2$ que se obtiene al girar $L_1: y = \\frac{1}{2}x + 3$ un ángulo de $45^\\circ$ en sentido antihorario.',
        answer: '3',
        alternatives: ['3', 'm = 3'],
        placeholder: 'Valor de m₂...',
        whyCorrect: 'Con $m_1 = \\frac{1}{2}$ y $\\tan 45^\\circ = 1$, se cumple $1 = \\frac{m_2 - 1/2}{1 + m_2/2} \\implies 1 + \\frac{m_2}{2} = m_2 - \\frac{1}{2} \\implies m_2 = 3$.',
        reviewTip: 'Al girar en sentido antihorario desde $L_1$ hacia $L_2$, usa $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$ con $m_1$ como recta inicial.',
        hints: [
          'Identifica $m_1 = \\frac{1}{2}$ y $\\tan 45^\\circ = 1$.',
          'Plantea la ecuación $1 = \\frac{m_2 - \\frac{1}{2}}{1 + \\frac{1}{2}m_2}$.',
          'Multiplica ambos lados por $1 + \\frac{1}{2}m_2$ y despeja $m_2$.'
        ],
        solutionSteps: [
          'Identificamos la pendiente inicial $m_1 = \\frac{1}{2}$ y el ángulo dirigido $\\theta = 45^\\circ$, cuya tangente es $\\tan 45^\\circ = 1$.',
          'Aplicamos la fórmula del ángulo dirigido: $1 = \\frac{m_2 - \\frac{1}{2}}{1 + \\frac{1}{2}m_2} = \\frac{2m_2 - 1}{2 + m_2}$.',
          'Resolvemos la ecuación lineal: $2 + m_2 = 2m_2 - 1 \\implies m_2 = 3$.'
        ],
        methodId: 'angulo-entre-rectas',
        hintsByMethod: {
          'angulo-entre-rectas': [
            'Identifica $m_1 = \\frac{1}{2}$ y $\\tan 45^\\circ = 1$.',
            'Sustituye en $\\tan\\theta = \\frac{m_2 - m_1}{1 + m_1 m_2}$ para obtener $1 = \\frac{2m_2 - 1}{2 + m_2}$.',
            'Despeja $2 + m_2 = 2m_2 - 1 \\implies m_2 = 3$.'
          ],
          'familias-de-rectas': [
            'Toda recta que forma $45^\\circ$ antihorario con $L_1$ tiene pendiente $m_2$ dada por $\\tan(\\alpha_1 + 45^\\circ)$.',
            'Usa $\\tan(\\alpha_1 + 45^\\circ) = \\frac{\\tan\\alpha_1 + 1}{1 - \\tan\\alpha_1}$ con $\\tan\\alpha_1 = \\frac{1}{2}$.',
            'Evalúa $\\frac{\\frac{1}{2} + 1}{1 - \\frac{1}{2}} = \\frac{3/2}{1/2} = 3$.'
          ]
        }
      },
      {
        "id": "ga-1-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "forma-normal-hessiana",
        "statement": "Calcula la distancia perpendicular exacta $d$ entre el par de rectas paralelas $$L_1: 6x - 8y + 15 = 0 \\qquad \\text{y} \\qquad L_2: 3x - 4y - 10 = 0$$",
        "answer": "7/2",
        "alternatives": [
          "7/2",
          "3.5"
        ],
        "placeholder": "Distancia exacta d (ej. 7/2)...",
        "whyCorrect": "Igualando los coeficientes $A$ y $B$ (multiplicando $L_2$ por $2$): $L_1: 6x - 8y + 15 = 0$ y $L_2: 6x - 8y - 20 = 0$. Entonces $d = \\frac{|15 - (-20)|}{\\sqrt{6^2 + (-8)^2}} = \\frac{35}{10} = \\frac{7}{2}$.",
        "reviewTip": "Antes de aplicar $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$, asegúrate siempre de que ambas rectas paralelas tengan EXACTAMENTE los mismos coeficientes $A$ y $B$.",
        "hints": [
          "Multiplica $L_2$ por $2$ para igualar los coeficientes de $x$ e $y$ con $L_1$: $6x - 8y - 20 = 0$.",
          "Aplica la fórmula de distancia entre rectas paralelas: $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$ con $C_1 = 15$ y $C_2 = -20$.",
          "Calcula $\\frac{|15 - (-20)|}{\\sqrt{36 + 64}} = \\frac{35}{10}$ y simplifica la fracción."
        ],
        "solutionSteps": [
          "Verificamos paralelismo e igualamos los coeficientes $(A, B)$ multiplicando $L_2$ por $2$: $L_1: 6x - 8y + 15 = 0$ y $L_2: 6x - 8y - 20 = 0$.",
          "Aplicamos la distancia normal de Hesse entre paralelas: $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}} = \\frac{|15 - (-20)|}{\\sqrt{6^2 + (-8)^2}}$.",
          "Simplificamos: $d = \\frac{35}{\\sqrt{100}} = \\frac{35}{10} = \\frac{7}{2} \\implies \\therefore\\; d = \\frac{7}{2} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "forma-normal-hessiana": [
            "Multiplica $L_2$ por $2$ para igualar los coeficientes de $x$ e $y$ con $L_1$: $6x - 8y - 20 = 0$.",
            "Aplica la fórmula de distancia entre rectas paralelas: $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$ con $C_1 = 15$ y $C_2 = -20$.",
            "Calcula $\\frac{|15 - (-20)|}{\\sqrt{36 + 64}} = \\frac{35}{10}$ y simplifica la fracción."
          ],
          "lugar-geometrico-ecuacion": [
            "Toma un punto cualquiera sobre $L_2$, por ejemplo $P_0(2, -1)$ ($\\because 3(2) - 4(-1) - 10 = 0$).",
            "Calcula la distancia de $P_0(2, -1)$ a $L_1: 6x - 8y + 15 = 0$: $d = \\frac{|6(2) - 8(-1) + 15|}{10}$.",
            "Evalúa $\\frac{|12 + 8 + 15|}{10} = \\frac{35}{10} = \\frac{7}{2}$."
          ]
        }
      },
      {
        "id": "ga-1-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "familias-de-rectas",
        "statement": "Del haz de rectas $(3x - y - 5) + k(x + 2y - 4) = 0$, determina el valor exacto del parámetro $k$ para que la recta resultante sea perpendicular a la recta $2x - 5y + 1 = 0$.",
        "answer": "11/8",
        "alternatives": [
          "11/8",
          "1.375",
          "k = 11/8"
        ],
        "placeholder": "Valor exacto de k (ej. 11/8)...",
        "whyCorrect": "Agrupando la familia se obtiene $(3 + k)x + (-1 + 2k)y + (-5 - 4k) = 0$, con vector normal $\\vec{n}_1 = (3 + k, -1 + 2k)$. La perpendicularidad con $2x - 5y + 1 = 0$ exige $\\vec{n}_1 \\cdot (2, -5) = 0 \\iff 2(3 + k) - 5(-1 + 2k) = 0 \\iff 11 - 8k = 0 \\iff k = \\frac{11}{8}$.",
        "reviewTip": "Dos rectas generales $A_1 x + B_1 y + C_1 = 0$ y $A_2 x + B_2 y + C_2 = 0$ son perpendiculares si y solo si $A_1 A_2 + B_1 B_2 = 0$, evitando así dividir por pendientes nulas.",
        "hints": [
          "Reagrupa el haz en forma general $Ax + By + C = 0$: $(3 + k)x + (2k - 1)y + (-5 - 4k) = 0$.",
          "Impón la condición de perpendicularidad $A_1 A_2 + B_1 B_2 = 0$ con $A_2 = 2$ y $B_2 = -5$.",
          "Resuelve $2(3 + k) - 5(2k - 1) = 0$ para hallar $k$."
        ],
        "solutionSteps": [
          "Agrupamos términos en $x$ e $y$ del haz: $(3 + k)x + (2k - 1)y - (5 + 4k) = 0$.",
          "Aplicamos la condición exacta de perpendicularidad con $2x - 5y + 1 = 0$: $A_1 A_2 + B_1 B_2 = 0 \\iff 2(3 + k) + (-5)(2k - 1) = 0$.",
          "Desarrollamos y despejamos $k$: $6 + 2k - 10k + 5 = 0 \\iff 11 - 8k = 0 \\iff k = \\frac{11}{8}$.",
          "Comprobación: $m_1 = -\\frac{3 + 11/8}{2(11/8) - 1} = -\\frac{35/8}{14/8} = -\\frac{5}{2}$ y $m_2 = \\frac{2}{5}$ cumplen $m_1 m_2 = -1 \\implies \\therefore\\; k = \\frac{11}{8} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "familias-de-rectas": [
            "Reagrupa el haz en forma general $Ax + By + C = 0$: $(3 + k)x + (2k - 1)y + (-5 - 4k) = 0$.",
            "Impón la condición de perpendicularidad $A_1 A_2 + B_1 B_2 = 0$ con $A_2 = 2$ y $B_2 = -5$.",
            "Resuelve $2(3 + k) - 5(2k - 1) = 0$ para hallar $k$."
          ],
          "angulo-entre-rectas": [
            "La recta $2x - 5y + 1 = 0$ tiene pendiente $m_2 = \\frac{2}{5}$, así que toda perpendicular debe tener pendiente $m_1 = -\\frac{5}{2}$.",
            "Iguala la pendiente del haz: $-\\frac{3 + k}{2k - 1} = -\\frac{5}{2}$ (con $k \\neq \\frac{1}{2}$).",
            "Resuelve $2(3 + k) = 5(2k - 1) \\iff 8k = 11 \\iff k = \\frac{11}{8}$."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'lugar-geometrico-ecuacion',
        question: '¿Qué lugar geométrico forman todos los puntos $P(x, y)$ que equidistan de dos puntos fijos $A$ y $B$?',
        options: [
          'La mediatriz perpendicular del segmento $AB$',
          'Una circunferencia con centro en el punto medio de $AB$',
          'Una parábola con focos en $A$ y $B$',
          'La recta que pasa por $A$ y $B$'
        ],
        correctIndex: 0,
        explanation: 'Al igualar $d(P, A) = d(P, B)$ se cancelan $x^2$ e $y^2$, quedando la ecuación lineal de la recta perpendicular por el punto medio (mediatriz).'
      },
      {
        methodId: 'division-segmento-razon',
        question: 'Si un punto $P$ divide al segmento $\\overline{P_1P_2}$ en la razón $r = 1$, ¿qué punto representa $P$?',
        options: [
          'El extremo $P_1$',
          'El punto medio del segmento $\\overline{P_1P_2}$',
          'Un punto exterior más allá de $P_2$',
          'El extremo $P_2$'
        ],
        correctIndex: 1,
        explanation: 'Con $r = 1$, las fórmulas dan $x = \\frac{x_1 + x_2}{2}$ y $y = \\frac{y_1 + y_2}{2}$, que son exactamente las coordenadas del punto medio.'
      },
      {
        methodId: 'angulo-entre-rectas',
        question: '¿Cuál es el ángulo agudo entre dos rectas con pendientes $m_1 = -2$ y $m_2 = 3$?',
        options: [
          '$30^\\circ$',
          '$60^\\circ$',
          '$45^\\circ$',
          '$90^\\circ$'
        ],
        correctIndex: 2,
        explanation: 'Calculamos $\\tan\\theta = \\left|\\frac{3 - (-2)}{1 + (-2)(3)}\\right| = \\left|\\frac{5}{-5}\\right| = 1$, de donde $\\theta = 45^\\circ$.'
      },
      {
        methodId: 'forma-normal-hessiana',
        question: 'Al transformar $6x - 8y + 30 = 0$ a su forma normal de Hesse $x\\cos\\omega + y\\sin\\omega - p = 0$, ¿cuál es el valor de $p$?',
        options: [
          '$p = 30$',
          '$p = -3$',
          '$p = 5$',
          '$p = 3$'
        ],
        correctIndex: 3,
        explanation: 'Como $C = +30 > 0$, dividimos entre $-\\sqrt{6^2 + (-8)^2} = -10$, obteniendo $-\\frac{3}{5}x + \\frac{4}{5}y - 3 = 0$, luego $p = 3$.'
      },
      {
        methodId: 'familias-de-rectas',
        question: '¿Qué propiedad cumplen todas las rectas descritas por $(A_1x + B_1y + C_1) + k(A_2x + B_2y + C_2) = 0$ cuando $L_1$ y $L_2$ son secantes?',
        options: [
          'Todas pasan por el punto de intersección $L_1 \\cap L_2$',
          'Todas tienen la misma pendiente',
          'Todas son perpendiculares a $L_2$',
          'Todas pasan por el origen $(0, 0)$'
        ],
        correctIndex: 0,
        explanation: 'En el punto de cruce $L_1 \\cap L_2$, ambas expresiones valen $0$, por lo que $0 + k \\cdot 0 = 0$ se cumple para cualquier $k \\in \\mathbb{R}$.'
      }
    ]
  });
})(window.MatInteractiva);
