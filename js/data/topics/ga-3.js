/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — La Parábola: Vértice, Foco, Directriz, Lado Recto y Traslaciones
   Archivo: js/data/topics/ga-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-3',
    title: 'La Parábola: Vértice, Foco, Directriz, Lado Recto y Traslaciones',
    summary: 'Definición geométrica de la parábola como lugar geométrico equidistante de foco y directriz, formas canónica, ordinaria y general, lado recto, tangentes y propiedad óptica reflectora.',
    graphPreset: 'x^2/4',
    interactiveGraph: {
      mode: 'conic',
      title: 'Explorador Interactivo de la Parábola',
      description: 'Visualiza el vértice $V(h, k)$, el foco $F$, la directriz y el lado recto $|4p|$ al variar el parámetro focal $p$ y la orientación.',
      conic: {
        type: 'parabola',
        h: 1,
        k: -2,
        p: 2,
        orientation: 'vertical'
      },
      fnExpr: '(x - 1)^2/8 - 2',
      initialX0: 1,
      presets: [
        {
          label: 'Vertical canónica: $x^2 = 4y$ ($p = 1$)',
          expr: 'x^2/4',
          conic: { type: 'parabola', h: 0, k: 0, p: 1, orientation: 'vertical' },
          x0: 2
        },
        {
          label: 'Trasladada: $(x - 1)^2 = 8(y + 2)$',
          expr: '(x - 1)^2/8 - 2',
          conic: { type: 'parabola', h: 1, k: -2, p: 2, orientation: 'vertical' },
          x0: 1
        },
        {
          label: 'Horizontal: $y^2 = 8x$ ($p = 2$)',
          expr: 'sqrt(8*x)',
          conic: { type: 'parabola', h: 0, k: 0, p: 2, orientation: 'horizontal' },
          x0: 2
        }
      ]
    },
    theory: {
      intro: [
        'La **parábola** es el lugar geométrico de todos los puntos $P(x, y)$ del plano cuya distancia a un punto fijo $F$ (el **foco**) es igual a su distancia perpendicular a una recta fija $D$ que no pasa por $F$ (la **directriz**). En términos de excentricidad, toda parábola tiene $e = 1$.',
        'Su geometría queda determinada por el **vértice $V(h, k)$**, el **eje de simetría** (horizontal o vertical) y el **parámetro focal dirigido $p$**, que mide la distancia con signo desde el vértice al foco y controla tanto la concavidad como la abertura mediante el **lado recto** $LR = |4p|$.'
      ],
      prerequisites: [
        'Distancia entre dos puntos y distancia perpendicular a rectas horizontales ($y = c$) y verticales ($x = c$).',
        'Completar el trinomio cuadrado perfecto (TCP) en una sola variable.',
        'Ecuación de la recta tangente y nociones básicas de simetría axial.'
      ],
      detailedExplanation: [
        'Si colocamos el vértice en el origen $V(0, 0)$, el foco en $F(p, 0)$ y la directriz en $x = -p$, la condición geométrica $d(P, F) = d(P, D)$ se traduce en $\\sqrt{(x - p)^2 + y^2} = |x + p|$. Elevando al cuadrado y simplificando términos se obtiene la **forma canónica horizontal** $y^2 = 4px$. De modo análogo, con foco $F(0, p)$ y directriz $y = -p$ resulta la **forma canónica vertical** $x^2 = 4py$. El signo de $p$ decide el sentido de abertura: si $p > 0$ abre hacia la derecha o hacia arriba; si $p < 0$ abre hacia la izquierda o hacia abajo.',
        'Al trasladar el vértice del origen al punto $V(h, k)$ sin rotar los ejes, las ecuaciones adquieren la **forma ordinaria**: $(y - k)^2 = 4p(x - h)$ cuando el eje focal es horizontal ($y = k$, foco $(h + p, k)$, directriz $x = h - p$), y $(x - h)^2 = 4p(y - k)$ cuando el eje focal es vertical ($x = h$, foco $(h, k + p)$, directriz $y = k - p$). La cuerda perpendicular al eje que pasa por el foco se llama **lado recto** y su longitud es siempre $LR = |4p|$, lo cual ofrece dos puntos exactos a distancia $|2p|$ del foco para trazar la curva con precisión.',
        'Al expandir la forma ordinaria se obtiene la **ecuación general de la parábola** con eje paralelo a uno de los ejes coordenados: $Ax^2 + Dx + Ey + F = 0$ ($A \\neq 0, E \\neq 0$, eje vertical) o $Cy^2 + Dx + Ey + F = 0$ ($C \\neq 0, D \\neq 0$, eje horizontal). Su rasgo distintivo es que **solo una de las variables aparece al cuadrado**. Completando el cuadrado en la variable cuadrática y factorizando el coeficiente de la variable lineal se regresa inmediatamente a la forma ordinaria.',
        'Toda parábola posee una extraordinaria **propiedad óptica reflectora**: la recta tangente en un punto $P_0(x_0, y_0)$ forma ángulos iguales con el segmento focal $FP_0$ y con la semirrecta paralela al eje de simetría que parte de $P_0$. Por esta razón, los faros automotrices colocan la lámpara en el foco para proyectar un haz paralelo, mientras que las antenas parabólicas y telescopios concentran las señales paralelas incidentes exactamente en el foco.'
      ],
      simpleIntro: 'Una parábola es la curva formada por todos los puntos que están igual de lejos de un punto llamado foco y de una línea llamada directriz. Un solo número —el parámetro $p$— te dice hacia dónde abre, dónde está el foco, dónde va la directriz y qué tan ancha es la curva.',
      simplePrereqs: 'Solo necesitas saber medir distancias, completar un cuadrado perfecto en $x$ o en $y$, y factorizar un número común.',
      detailedSimple: [
        'La variable que NO está al cuadrado te dice hacia qué eje abre la parábola: si es $y^2 = 4px$, abre a izquierda o derecha; si es $x^2 = 4py$, abre arriba o abajo.',
        'El foco siempre vive adentro de la curva a distancia $|p|$ del vértice, la directriz queda afuera a la misma distancia $|p|$, y a la altura del foco la parábola mide $|4p|$ de ancho.',
        'Cuando la ecuación viene desarrollada, reconoces que es parábola porque aparece $x^2$ o $y^2$, pero nunca ambos a la vez; completas el cuadrado en la letra repetida y listo.',
        'La propiedad reflectora explica por qué las antenas parabólicas tienen forma de plato: todo rayo que llega paralelo al eje rebota directo hacia el foco.'
      ],
      concepts: [
        {
          title: 'Parámetro Focal $p$ y Sentido de Abertura',
          body: 'Es la distancia dirigida del vértice $V$ al foco $F$. En $(y - k)^2 = 4p(x - h)$, abre a la derecha si $p > 0$ y a la izquierda si $p < 0$; en $(x - h)^2 = 4p(y - k)$, abre hacia arriba si $p > 0$ y hacia abajo si $p < 0$.',
          simple: 'El signo de $p$ es una flecha: te indica si la parábola mira hacia el lado positivo o negativo del eje.'
        },
        {
          title: 'Vértice, Foco, Directriz y Eje Focal',
          body: 'El vértice $V$ es el punto medio entre el foco $F$ y el pie de la perpendicular sobre la directriz $D$. El eje focal pasa por $V$ y $F$ y es perpendicular a la directriz.',
          simple: 'Piensa en tres marcas igualmente espaciadas a paso $|p|$: Directriz — Vértice — Foco.'
        },
        {
          title: 'Lado Recto ($LR = |4p|$)',
          body: 'Es la cuerda focal perpendicular al eje de simetría. Sus extremos distan $|2p|$ del foco a cada lado del eje, y su longitud total es exactamente $|4p|$, el coeficiente absoluto que multiplica al paréntesis lineal.',
          simple: 'El número que multiplica al paréntesis lineal en la forma ordinaria es ya el ancho exacto de la parábola pasando por el foco.'
        },
        {
          title: 'Propiedad Reflectora y Regla del Desdoblamiento',
          body: 'En $P_0(x_0, y_0)$ sobre $y^2 = 4px$, la tangente es $y_0 y = 2p(x + x_0)$, y sobre $x^2 = 4py$ es $x_0 x = 2p(y + y_0)$. Esta tangente biseca el ángulo entre el radio focal $FP_0$ y el rayo paralelo al eje.',
          simple: 'Para sacar la tangente en un punto de la parábola cambias $y^2$ por $y_0 y$ y $2x$ por $(x + x_0)$, sin necesidad de derivar.'
        }
      ],
      formulas: [
        {
          label: 'Formas Ordinarias (Eje Horizontal y Eje Vertical)',
          expr: '(y - k)^2 = 4p(x - h) \\qquad ; \\qquad (x - h)^2 = 4p(y - k)',
          note: 'Vértice $V(h, k)$, longitud del lado recto $LR = |4p|$, distancia vértice–foco = distancia vértice–directriz $= |p|$.',
          simple: 'El cuadrado señala qué coordenada se mantiene simétrica; la letra lineal señala el eje a lo largo del cual se mueven el foco y la directriz.'
        },
        {
          label: 'Elementos de la Parábola Trasladada',
          expr: '\\text{Horizontal: } F(h+p,\\, k),\\; D:\\, x = h - p \\qquad ; \\qquad \\text{Vertical: } F(h,\\, k+p),\\; D:\\, y = k - p',
          note: 'En ambos casos, el foco siempre está en el interior de la concavidad y la directriz en el exterior.',
          simple: 'Súmale $p$ al vértice sobre la coordenada lineal para hallar el foco, y réstale $p$ para escribir la directriz.'
        },
        {
          label: 'Tangente en $P_0(x_0, y_0)$ y con Pendiente Conocida $m$',
          expr: 'y_0 y = 2p(x + x_0) \\;\\;\\text{(para } y^2 = 4px\\text{)} \\qquad ; \\qquad y = mx + \\frac{p}{m} \\;\\; (m \\neq 0)',
          note: 'Para $x^2 = 4py$, la tangente en $P_0$ es $x_0 x = 2p(y + y_0)$ y la tangente con pendiente $m$ es $y = mx - pm^2$.',
          simple: 'Si conoces el punto sobre la parábola usas desdoblamiento; si conoces la pendiente $m$, el corte $b$ queda fijado por $p/m$ o $-pm^2$.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema de la Ecuación Canónica',
          title: 'Deducción de $y^2 = 4px$ desde la Definición Focal',
          hypothesis: 'Sea una parábola con vértice en el origen $V(0, 0)$, foco en $F(p, 0)$ ($p \\neq 0$) y directriz vertical $D: x = -p$.',
          statement: 'Un punto $P(x, y)$ pertenece a la parábola si y solo si satisface $y^2 = 4px$.',
          proofSteps: [
            'Por definición de lugar geométrico, $d(P, F) = d(P, D)$, es decir $\\sqrt{(x - p)^2 + (y - 0)^2} = |x - (-p)| = |x + p|$.',
            'Como ambos lados son no negativos, elevar al cuadrado produce una equivalencia exacta: $(x - p)^2 + y^2 = (x + p)^2$.',
            'Expandiendo los binomios: $x^2 - 2px + p^2 + y^2 = x^2 + 2px + p^2$.',
            'Cancelando $x^2$ y $p^2$ de ambos miembros y agrupando $2px$ queda $y^2 = 4px$. $\\blacksquare$'
          ],
          simple: 'Igualar la distancia al foco con la distancia horizontal a la directriz y elevar al cuadrado cancela los $x^2$ y deja limpiamente $y^2 = 4px$.'
        },
        {
          badge: 'Teorema Óptico de la Parábola',
          title: 'Propiedad Reflectora de la Recta Tangente',
          hypothesis: 'Sea $P_0(x_0, y_0)$ ($y_0 \\neq 0$) un punto sobre la parábola $y^2 = 4px$ ($p > 0$) con foco $F(p, 0)$, y sea $T$ la intersección de la recta tangente en $P_0$ con el eje $x$.',
          statement: 'El triángulo $TFP_0$ es isósceles con $TF = FP_0$, y en consecuencia la recta tangente forma ángulos iguales con el segmento focal $FP_0$ y con el rayo horizontal paralelo al eje $x$.',
          proofSteps: [
            'La recta tangente en $P_0(x_0, y_0)$ es $y_0 y = 2p(x + x_0)$. Al hacer $y = 0$, se obtiene $x = -x_0$, luego $T(-x_0, 0)$.',
            'La distancia sobre el eje $x$ entre $T(-x_0, 0)$ y el foco $F(p, 0)$ es $TF = p - (-x_0) = x_0 + p$ (pues $x_0 > 0, p > 0$).',
            'Por definición de parábola, $FP_0 = d(P_0, D) = x_0 - (-p) = x_0 + p$. Por lo tanto $TF = FP_0$, así que $\\triangle TFP_0$ es isósceles y $\\angle FTP_0 = \\angle FP_0T$.',
            'Al ser el rayo horizontal por $P_0$ paralelo al eje $x$, el ángulo alterno interno con la tangente coincide con $\\angle FTP_0 = \\angle FP_0T$, demostrando que los ángulos de incidencia y reflexión son iguales. $\\blacksquare$'
          ],
          simple: 'La tangente corta al eje justo al otro lado del vértice a distancia $x_0$, formando un triángulo isósceles perfecto con el foco; por eso los rayos paralelos rebotan directo al foco.'
        }
      ]
    },
    methods: [
      {
        id: 'parabola-canonica-origen',
        badge: 'Forma 1 · Canónica en el origen',
        title: 'Modelado rápido con $y^2 = 4px$ y $x^2 = 4py$',
        when: 'Cuando el vértice está en $(0, 0)$ (o puedes elegir el origen en el vértice en problemas aplicados de puentes, arcos y reflectores).',
        idea: 'Determina si el eje es horizontal ($y^2 = 4px$) o vertical ($x^2 = 4py$), halla $p$ a partir del foco, la directriz o un punto conocido, y escribe la ecuación.',
        simple: 'Pon el vértice en $(0, 0)$ siempre que el problema te deje elegir los ejes: solo te queda una incógnita $p$.',
        steps: [
          'Identifica la orientación del eje focal: horizontal ($y^2 = 4px$) o vertical ($x^2 = 4py$).',
          'Determina $p$ directamente del foco/directriz, o sustituyendo un punto $(x_1, y_1)$ de la curva.',
          'Escribe la ecuación y verifica el signo de $p$ según el cuadrante donde abre la parábola.'
        ],
        miniExample: 'Foco $F(0, -3)$ y vértice $V(0, 0)$: eje vertical con $p = -3 \\implies x^2 = 4(-3)y \\implies x^2 = -12y$.',
        moreExamples: [
          {
            title: 'Parábola canónica que pasa por un punto dado',
            problem: 'Halla la ecuación de la parábola con vértice en el origen, eje horizontal y que pasa por $P(-2, 4)$.',
            steps: [
              'Por eje horizontal y vértice en $(0, 0)$, usamos $y^2 = 4px$.',
              'Sustituimos $(-2, 4)$: $4^2 = 4p(-2) \\implies 16 = -8p \\implies p = -2$.',
              'Sustituimos $p = -2$: $y^2 = -8x$ (abre hacia la izquierda, foco $F(-2, 0)$).'
            ],
            result: '$y^2 = -8x$'
          },
          {
            title: 'Antena parabólica con profundidad y diámetro conocidos',
            problem: 'Una antena parabólica mide $8\\text{ m}$ de diámetro y $2\\text{ m}$ de profundidad. ¿A qué altura sobre el vértice debe colocarse el receptor (foco)?',
            steps: [
              'Colocamos el vértice en $(0, 0)$ con eje vertical $x^2 = 4py$; el borde superior pasa por $(4, 2)$.',
              'Sustituimos $(4, 2)$: $4^2 = 4p(2) \\implies 16 = 8p \\implies p = 2$.',
              'El receptor debe ubicarse en el foco $F(0, 2)$, a $2\\text{ m}$ sobre el vértice.'
            ],
            result: '$p = 2\\text{ m}$ sobre el vértice'
          }
        ],
        tags: ['geometria-analitica', 'parabola', 'canonica']
      },
      {
        id: 'parabola-trasladada-vertice',
        badge: 'Forma 2 · Ordinaria trasladada',
        title: 'Ecuación con vértice $V(h, k)$: $(x-h)^2=4p(y-k)$ y $(y-k)^2=4p(x-h)$',
        when: 'Cuando te dan el vértice fuera del origen junto con el foco, la directriz o un punto de paso.',
        idea: 'Usa el vector dirigido de $V$ a $F$ (o la posición de la directriz) para fijar la orientación y el valor con signo de $p$, y reemplaza $(h, k)$ y $4p$.',
        simple: 'Mira qué coordenada cambia entre el vértice y el foco: esa coordenada te dice la orientación y cuánto vale $p$ con todo y signo.',
        steps: [
          'Ubica $V(h, k)$ y determina si el eje es horizontal (misma $y$ entre $V$ y $F$) o vertical (misma $x$).',
          'Calcula el parámetro dirigido $p = x_F - h$ (horizontal) o $p = y_F - k$ (vertical), o bien la mitad de la distancia dirigida directriz–foco.',
          'Inserta $h, k$ y $4p$ en la ecuación ordinaria correspondiente.'
        ],
        miniExample: 'Vértice $V(3, -1)$ y foco $F(3, 2)$: misma $x \\implies$ vertical, $p = 2 - (-1) = 3 \\implies (x - 3)^2 = 12(y + 1)$.',
        moreExamples: [
          {
            title: 'Parábola dados el foco y la ecuación de la directriz',
            problem: 'Halla la ecuación ordinaria de la parábola con foco $F(5, 2)$ y directriz $x = -1$.',
            steps: [
              'Como la directriz $x = -1$ es vertical, el eje focal es horizontal ($y = 2$).',
              'El vértice es el punto medio entre $x = -1$ y $x = 5$: $h = \\frac{-1 + 5}{2} = 2$, luego $V(2, 2)$ y $p = 5 - 2 = 3$.',
              'Escribimos $(y - 2)^2 = 4(3)(x - 2) \\implies (y - 2)^2 = 12(x - 2)$.'
            ],
            result: '$(y - 2)^2 = 12(x - 2)$'
          },
          {
            title: 'Parábola vertical conocida la directriz y el vértice',
            problem: 'Encuentra la ecuación de la parábola con vértice $V(-2, 4)$ y directriz $y = 6$.',
            steps: [
              'Como la directriz está por encima del vértice ($6 > 4$), la parábola abre hacia abajo: $p = 4 - 6 = -2$.',
              'El foco está en $F(-2, 4 + (-2)) = (-2, 2)$ y $4p = -8$.',
              'La ecuación ordinaria es $(x + 2)^2 = -8(y - 4)$.'
            ],
            result: '$(x + 2)^2 = -8(y - 4)$'
          }
        ],
        tags: ['geometria-analitica', 'parabola', 'traslacion', 'vertice']
      },
      {
        id: 'parabola-general-tcp',
        badge: 'Forma 3 · Forma general por TCP',
        title: 'De $Ax^2 + Dx + Ey + F = 0$ o $Cy^2 + Dx + Ey + F = 0$ a forma ordinaria',
        when: 'Cuando la ecuación viene expandida y necesitas extraer vértice, foco, directriz y lado recto.',
        idea: 'Deja sola en el lado izquierdo la variable cuadrática y su término lineal, completa el TCP y factoriza el coeficiente de la otra variable en el lado derecho.',
        simple: 'Separa la letra que tiene cuadrado a la izquierda y todo lo demás a la derecha; completa el cuadrado a la izquierda y saca factor común a la derecha.',
        steps: [
          'Aísla los términos de la variable que aparece al cuadrado en el miembro izquierdo (dividiendo por su coeficiente principal si es distinto de $1$).',
          'Completa el TCP sumando el mismo término en ambos lados.',
          'Factoriza el miembro derecho como $4p(x - h)$ o $4p(y - k)$ para leer $V(h, k)$ y $p$.'
        ],
        miniExample: '$x^2 - 4x - 8y + 20 = 0 \\implies x^2 - 4x + 4 = 8y - 20 + 4 \\implies (x - 2)^2 = 8(y - 2)$ ($V(2, 2), p = 2$).',
        moreExamples: [
          {
            title: 'Parábola horizontal con coeficiente inicial distinto de 1',
            problem: 'Lleva $2y^2 + 12y - 16x + 34 = 0$ a forma ordinaria y halla su vértice.',
            steps: [
              'Dividimos entre $2$: $y^2 + 6y - 8x + 17 = 0 \\implies y^2 + 6y = 8x - 17$.',
              'Completamos el cuadrado en $y$ sumando $9$ a ambos lados: $(y + 3)^2 = 8x - 8$.',
              'Factorizamos $8$ a la derecha: $(y + 3)^2 = 8(x - 1)$, con vértice $V(1, -3)$ y $p = 2$.'
            ],
            result: '$(y + 3)^2 = 8(x - 1)$, $V(1, -3)$, $p = 2$'
          },
          {
            title: 'Parábola vertical invertida desde forma general',
            problem: 'Reduce $x^2 + 6x + 4y + 5 = 0$ a forma ordinaria.',
            steps: [
              'Aislamos los términos en $x$: $x^2 + 6x = -4y - 5$.',
              'Sumamos $(6/2)^2 = 9$ en ambos miembros: $(x + 3)^2 = -4y + 4$.',
              'Factorizamos $-4$: $(x + 3)^2 = -4(y - 1)$, con $V(-3, 1)$ y $p = -1$.'
            ],
            result: '$(x + 3)^2 = -4(y - 1)$, $V(-3, 1)$, $p = -1$'
          }
        ],
        tags: ['geometria-analitica', 'parabola', 'tcp']
      },
      {
        id: 'elementos-foco-directriz-lr',
        badge: 'Forma 4 · Elementos y trazo',
        title: 'Extracción sistemática de vértice, foco, directriz y extremos del lado recto',
        when: 'Para bosquejar con precisión cualquier parábola o verificar sus elementos notables a partir de la forma ordinaria.',
        idea: 'Lee $(h, k)$ y $p = \\frac{4p}{4}$; muévete $p$ unidades sobre el eje para hallar $F$ y $-p$ para la directriz, y $\\pm 2p$ perpendicularmente desde $F$ para los extremos del lado recto.',
        simple: 'Desde el vértice das un paso de tamaño $p$ hacia adentro para el foco, un paso atrás para la directriz, y desde el foco abres $2p$ a cada lado para marcar el ancho.',
        steps: [
          'Lee el vértice $V(h, k)$ y despeja $p$ dividiendo el coeficiente lineal entre $4$.',
          'Suma $p$ a la coordenada del eje focal para obtener $F$, y resta $p$ para escribir la ecuación de la directriz.',
          'Calcula los extremos del lado recto desplazándote $\\pm 2|p|$ desde $F$ en dirección perpendicular al eje.'
        ],
        miniExample: 'En $(y - 1)^2 = -12(x - 4)$: $V(4, 1)$, $p = -3$, $F(1, 1)$, directriz $x = 7$, $LR = 12$ con extremos $(1, 7)$ y $(1, -5)$.',
        moreExamples: [
          {
            title: 'Elementos completos de una parábola vertical',
            problem: 'Determina vértice, foco, directriz y extremos del lado recto de $(x + 1)^2 = 16(y - 2)$.',
            steps: [
              'Leemos $V(-1, 2)$ y $4p = 16 \\implies p = 4 > 0$ (abre hacia arriba).',
              'Foco: $F(-1, 2 + 4) = (-1, 6)$; directriz: $y = 2 - 4 = -2$; eje focal: $x = -1$.',
              'Extremos del lado recto ($\\pm 2p = \\pm 8$ en $x$): $(-1 - 8, 6) = (-9, 6)$ y $(-1 + 8, 6) = (7, 6)$.'
            ],
            result: '$V(-1, 2)$, $F(-1, 6)$, $y = -2$, extremos $(-9, 6)$ y $(7, 6)$'
          },
          {
            title: 'Determinar la ecuación a partir de los extremos del lado recto',
            problem: 'Una parábola abre hacia la derecha y los extremos de su lado recto son $L_1(3, 5)$ y $L_2(3, -3)$. Halla su ecuación.',
            steps: [
              'El foco es el punto medio del lado recto: $F = (3, 1)$, y la longitud es $LR = 5 - (-3) = 8 = 4p \\implies p = 2$.',
              'Como abre a la derecha ($p = +2$), el vértice está $2$ unidades a la izquierda del foco: $V(3 - 2, 1) = (1, 1)$.',
              'Ecuación ordinaria: $(y - 1)^2 = 8(x - 1)$.'
            ],
            result: '$(y - 1)^2 = 8(x - 1)$'
          }
        ],
        tags: ['geometria-analitica', 'foco', 'directriz', 'lado-recto']
      },
      {
        id: 'tangente-y-propiedad-focal',
        badge: 'Forma 5 · Tangentes y óptica',
        title: 'Tangentes por desdoblamiento, discriminante $\\Delta = 0$ y reflexión focal',
        when: 'Para hallar rectas tangentes o normales a una parábola (en un punto de contacto o con pendiente dada) y resolver problemas ópticos.',
        idea: 'En un punto de la parábola usa desdoblamiento; con pendiente $m$ o punto externo impón $\\Delta = 0$ al intersectar $y = mx + b$ con la parábola.',
        simple: 'Si te dan un punto sobre la curva, desdobla el cuadrado y el término lineal; si te dan pendiente o un punto externo, sustituye la recta y exige $\\Delta = 0$.',
        steps: [
          'Verifica si el punto $P_0(x_0, y_0)$ está sobre la parábola.',
          'Si pertenece, aplica la regla del desdoblamiento: $(y_0 - k)(y - k) = 2p((x - h) + (x_0 - h))$ (o análogo en $x$).',
          'Si te dan pendiente $m$ o punto externo, sustituye $y = mx + b$ en la parábola e impón $\\Delta = B^2 - 4AC = 0$.'
        ],
        miniExample: 'Tangente a $y^2 = 12x$ en $(3, 6)$: como $4p = 12 \\implies 2p = 6$, queda $6y = 6(x + 3) \\implies y = x + 3$.',
        moreExamples: [
          {
            title: 'Tangente a una parábola con pendiente conocida',
            problem: 'Halla la recta tangente a $y^2 = 16x$ cuya pendiente es $m = 2$.',
            steps: [
              'Identificamos $4p = 16 \\implies p = 4$.',
              'Usamos la fórmula $y = mx + \\frac{p}{m}$ (equivalente a imponer $\\Delta = 0$ en $(2x + b)^2 = 16x$).',
              'Sustituimos $m = 2$ y $p = 4$: $y = 2x + \\frac{4}{2} \\implies y = 2x + 2$.'
            ],
            result: '$y = 2x + 2$'
          },
          {
            title: 'Tangentes a $x^2 = 4y$ desde un punto externo',
            problem: 'Determina las pendientes de las rectas tangentes a $x^2 = 4y$ trazadas desde $P(1, -2)$.',
            steps: [
              'Planteamos el haz por $(1, -2)$: $y = m(x - 1) - 2 = mx - m - 2$.',
              'Sustituimos en $x^2 = 4y$: $x^2 - 4mx + (4m + 8) = 0$.',
              'Imponemos $\\Delta = (-4m)^2 - 4(4m + 8) = 16(m^2 - m - 2) = 16(m - 2)(m + 1) = 0 \\implies m_1 = 2,\\; m_2 = -1$.'
            ],
            result: '$m_1 = 2$ y $m_2 = -1$'
          }
        ],
        tags: ['geometria-analitica', 'tangente', 'parabola', 'propiedad-focal']
      }
    ],
    examples: [
      {
        title: 'Análisis completo de una parábola horizontal desde su forma general',
        difficulty: 'basico',
        problem: 'Dada la ecuación general $y^2 - 6y - 12x + 45 = 0$, determina su forma ordinaria, vértice, parámetro $p$, foco, directriz y los extremos del lado recto.',
        simple: 'Aislamos $y^2 - 6y$ a la izquierda, completamos el cuadrado sumando $9$ en ambos lados, factorizamos el $12$ a la derecha y leemos todos los elementos paso a paso.',
        methodId: 'parabola-general-tcp',
        steps: [
          {
            title: 'Separar los términos en y a la izquierda y los de x y constantes a la derecha',
            math: 'y^2 - 6y = 12x - 45',
            reason: 'Como solo la variable y aparece al cuadrado, el eje focal es horizontal.'
          },
          {
            title: 'Completar el trinomio cuadrado perfecto en y sumando (-6/2)² = 9 en ambos lados',
            math: 'y^2 - 6y + 9 = 12x - 45 + 9 \\implies (y - 3)^2 = 12x - 36',
            reason: 'Sumar 9 a ambos miembros conserva la equivalencia algebraica.'
          },
          {
            title: 'Factorizar 12 en el miembro derecho para obtener la forma ordinaria',
            math: '(y - 3)^2 = 12(x - 3) \\implies V(3, 3), \\quad 4p = 12 \\implies p = 3 > 0',
            reason: 'Al ser p = 3 > 0 y el cuadrado estar en y, la parábola abre hacia la derecha.'
          },
          {
            title: 'Calcular foco, directriz, lado recto y sus extremos',
            math: 'F(3 + 3,\\; 3) = (6, 3) \\quad ; \\quad D:\\; x = 3 - 3 = 0 \\quad ; \\quad LR = 12 \\implies L_1(6, 9),\\; L_2(6, -3)',
            reason: 'Los extremos del lado recto están a ±2p = ±6 unidades verticalmente desde el foco (6, 3).'
          }
        ],
        finalAnswer: '$(y - 3)^2 = 12(x - 3)$; $V(3, 3)$, $p = 3$, $F(6, 3)$, directriz $x = 0$, extremos del lado recto $(6, 9)$ y $(6, -3)$',
        alternativeMethods: [
          {
            methodId: 'elementos-foco-directriz-lr',
            badge: 'Método 2 · Verificación por definición $d(P, F) = d(P, D)$',
            title: 'Comprobar que los extremos del lado recto equidistan del foco y la directriz',
            when: 'Confirma instantáneamente que no hubo errores de signo en $h$, $k$ o $p$.',
            simple: 'Medimos la distancia de $L_1(6, 9)$ al foco $(6, 3)$ y a la directriz $x = 0$; ambas deben dar exactamente $6$.',
            steps: [
              'Distancia de $L_1(6, 9)$ a $F(6, 3)$: $|9 - 3| = 6$.',
              'Distancia horizontal de $L_1(6, 9)$ a la directriz $x = 0$: $|6 - 0| = 6$.',
              'Además, evaluando $(6, 9)$ en la ecuación original: $9^2 - 6(9) - 12(6) + 45 = 81 - 54 - 72 + 45 = 0$.'
            ],
            result: 'Verificado: $d(L_1, F) = d(L_1, D) = 6$'
          },
          {
            methodId: 'parabola-trasladada-vertice',
            badge: 'Método 3 · Fórmula del vértice para $x = ay^2 + by + c$',
            title: 'Despejar $x$ como función cuadrática de $y$ para leer el vértice',
            when: 'Muy práctico cuando prefieres usar $k = -\\frac{b}{2a}$ directamente.',
            simple: 'Despejamos $x$ en función de $y$ y sacamos la coordenada $k$ del vértice con $-b/(2a)$.',
            steps: [
              'Despejamos $x$: $x = \\frac{1}{12}y^2 - \\frac{1}{2}y + \\frac{15}{4}$.',
              'Coordenada $k$ del vértice: $k = -\\frac{-1/2}{2(1/12)} = \\frac{1/2}{1/6} = 3$; y $h = x(3) = \\frac{9}{12} - \\frac{3}{2} + \\frac{15}{4} = 3$.',
              'Como el coeficiente principal es $a = \\frac{1}{4p} = \\frac{1}{12}$, resulta $p = 3$, coincidiendo con $(y - 3)^2 = 12(x - 3)$.'
            ],
            result: '$V(3, 3)$, $p = 3$'
          }
        ]
      },
      {
        title: 'Construcción de una parábola a partir del foco y la directriz',
        difficulty: 'intermedio',
        problem: 'Determina la ecuación ordinaria y general de la parábola que tiene foco en $F(-1, -4)$ y cuya directriz es la recta horizontal $y = 2$.',
        simple: 'La directriz horizontal nos avisa que el eje es vertical; el vértice queda justo a la mitad entre $y = 2$ y $y = -4$ (en $y = -1$), y como el foco está abajo, $p$ es negativo ($-3$).',
        methodId: 'parabola-trasladada-vertice',
        steps: [
          {
            title: 'Identificar la orientación y el eje focal',
            math: '\\text{Directriz } y = 2 \\text{ (horizontal)} \\implies \\text{Eje focal vertical } x = -1',
            reason: 'El eje focal pasa por el foco F(-1, -4) y es siempre perpendicular a la directriz.'
          },
          {
            title: 'Hallar el vértice como punto medio entre F(-1, -4) y la proyección (-1, 2)',
            math: 'h = -1, \\quad k = \\frac{-4 + 2}{2} = -1 \\implies V(-1, -1)',
            reason: 'El vértice equidista del foco y de la directriz sobre el eje de simetría.'
          },
          {
            title: 'Calcular el parámetro dirigido p y escribir la forma ordinaria',
            math: 'p = y_F - k = -4 - (-1) = -3 \\implies 4p = -12 \\implies (x + 1)^2 = -12(y + 1)',
            reason: 'El signo negativo de p indica que la parábola abre hacia abajo.'
          },
          {
            title: 'Expandir para obtener la ecuación general',
            math: 'x^2 + 2x + 1 = -12y - 12 \\implies x^2 + 2x + 12y + 13 = 0',
            reason: 'Se trasladan todos los términos al primer miembro.'
          }
        ],
        finalAnswer: 'Ordinaria: $(x + 1)^2 = -12(y + 1)$; General: $x^2 + 2x + 12y + 13 = 0$',
        alternativeMethods: [
          {
            methodId: 'parabola-canonica-origen',
            badge: 'Método 2 · Definición directa de lugar geométrico $d(P, F) = d(P, D)$',
            title: 'Igualar las distancias sin hallar primero el vértice',
            when: 'No requiere recordar las fórmulas de traslación y funciona incluso con directrices oblicuas.',
            simple: 'Ponemos $\\sqrt{(x+1)^2 + (y+4)^2} = |y - 2|$ y elevamos al cuadrado directamente.',
            steps: [
              'Planteamos $(x + 1)^2 + (y + 4)^2 = (y - 2)^2$.',
              'Expandimos los cuadrados en $y$: $(x + 1)^2 + y^2 + 8y + 16 = y^2 - 4y + 4$.',
              'Cancelamos $y^2$ y agrupamos: $(x + 1)^2 = -12y - 12 = -12(y + 1)$.'
            ],
            result: '$(x + 1)^2 = -12(y + 1)$'
          },
          {
            methodId: 'elementos-foco-directriz-lr',
            badge: 'Método 3 · Verificación mediante los extremos del lado recto',
            title: 'Comprobar que los extremos del lado recto cumplen $d(P, F) = d(P, D)$',
            when: 'Garantiza que el signo de $4p$ y el centro de simetría son correctos.',
            simple: 'A la altura del foco $y = -4$, la parábola debe abrir $2|p| = 6$ unidades a cada lado: $(-7, -4)$ y $(5, -4)$.',
            steps: [
              'Evaluamos $x = 5, y = -4$ en $(x + 1)^2 = -12(y + 1)$: $(6)^2 = 36$ y $-12(-3) = 36$.',
              'Distancia de $(5, -4)$ a $F(-1, -4)$: $|5 - (-1)| = 6$.',
              'Distancia de $(5, -4)$ a la directriz $y = 2$: $|2 - (-4)| = 6$, confirmando la ecuación.'
            ],
            result: 'Verificado con $(5, -4)$ y $(-7, -4)$'
          }
        ]
      },
      {
        title: 'Aplicación en ingeniería: puente colgante con cable parabólico',
        difficulty: 'intermedio',
        problem: 'Las dos torres de un puente colgante están separadas $120\\text{ m}$ y tienen una altura de $30\\text{ m}$ sobre la calzada. El cable principal cuelga en forma parabólica y su punto más bajo está a $5\\text{ m}$ sobre la calzada en el centro del puente. Calcula la altura del cable respecto a la calzada a $30\\text{ m}$ del centro.',
        simple: 'Colocamos el vértice del cable en $(0, 5)$ (o en $(0, 0)$ y luego sumamos $5$), usamos el tope de una torre en $(60, 30)$ para hallar $4p$, y evaluamos la ecuación en $x = 30$.',
        methodId: 'parabola-trasladada-vertice',
        steps: [
          {
            title: 'Definir el sistema de coordenadas con el eje y en el centro y el eje x sobre la calzada',
            math: 'V(0, 5), \\quad \\text{Topes de las torres: } (-60, 30) \\text{ y } (60, 30)',
            reason: 'El vértice es el punto más bajo del cable (a 5 m sobre la calzada) y cada torre está a 120/2 = 60 m del centro.'
          },
          {
            title: 'Plantear la ecuación ordinaria de la parábola vertical',
            math: '(x - 0)^2 = 4p(y - 5) \\implies x^2 = 4p(y - 5)',
            reason: 'La parábola tiene vértice V(0, 5) y abre hacia arriba (p > 0).'
          },
          {
            title: 'Sustituir el punto (60, 30) para despejar 4p',
            math: '60^2 = 4p(30 - 5) \\implies 3600 = 4p(25) \\implies 4p = \\frac{3600}{25} = 144',
            reason: 'No es necesario despejar p por separado si solo necesitamos 4p = 144 (p = 36 m).'
          },
          {
            title: 'Evaluar la ecuación en x = 30 para hallar la altura y',
            math: '30^2 = 144(y - 5) \\implies 900 = 144(y - 5) \\implies y - 5 = \\frac{900}{144} = \\frac{25}{4} = 6.25 \\implies y = 11.25\\text{ m}',
            reason: 'A 30 m del centro, el cable se eleva 6.25 m sobre el vértice, quedando a 11.25 m sobre la calzada.'
          }
        ],
        finalAnswer: '$y = \\frac{45}{4}\\text{ m} = 11.25\\text{ m}$ sobre la calzada',
        alternativeMethods: [
          {
            methodId: 'parabola-canonica-origen',
            badge: 'Método 2 · Vértice en el origen y traslación final',
            title: 'Usar $x^2 = 4p\\tilde{y}$ con $\\tilde{y} = y - 5$',
            when: 'Aprovecha la proporcionalidad cuadrática $\\tilde{y} \\propto x^2$ para resolver mentalmente.',
            simple: 'Como $x = 30$ es la mitad de $x = 60$, la elevación sobre el vértice es $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$ de la elevación total ($25\\text{ m}$).',
            steps: [
              'Medimos alturas desde el vértice: en $x = 60$, la elevación es $\\tilde{y}(60) = 30 - 5 = 25\\text{ m}$.',
              'Como $\\tilde{y}$ es proporcional a $x^2$, en $x = 30 = \\frac{60}{2}$ la elevación es $\\frac{1}{4}(25) = 6.25\\text{ m}$.',
              'Sumamos los $5\\text{ m}$ de altura del vértice: $y = 5 + 6.25 = 11.25\\text{ m}$.'
            ],
            result: '$11.25\\text{ m}$'
          },
          {
            methodId: 'parabola-general-tcp',
            badge: 'Método 3 · Función cuadrática $y = ax^2 + c$',
            title: 'Modelar directamente con $y(x) = ax^2 + 5$',
            when: 'Conecta el enfoque de Geometría Analítica con el de Funciones Cuadráticas.',
            simple: 'Planteamos $y = ax^2 + 5$, hallamos $a$ con $(60, 30)$ y evaluamos en $30$.',
            steps: [
              'De $y(0) = 5$ y simetría par, $y = ax^2 + 5$.',
              'Con $(60, 30)$: $30 = 3600a + 5 \\implies a = \\frac{25}{3600} = \\frac{1}{144}$.',
              'Evaluamos $y(30) = \\frac{900}{144} + 5 = \\frac{25}{4} + 5 = 11.25\\text{ m}$.'
            ],
            result: '$11.25\\text{ m}$'
          }
        ]
      },
      {
        title: 'Recta tangente, recta normal y ángulo de reflexión en una parábola',
        difficulty: 'avanzado',
        problem: 'Dada la parábola $y^2 = 8x$ y el punto $P_0(2, 4)$ sobre ella, halla la ecuación de la recta tangente, la recta normal en $P_0$ y comprueba que el triángulo formado por $P_0$, el foco $F$ y el corte $T$ de la tangente con el eje $x$ es isósceles.',
        simple: 'Usamos desdoblamiento para sacar la tangente $y = x + 2$ al instante, volteamos su pendiente para la normal ($m_N = -1$) y medimos las distancias $FP_0$ y $TF$ para confirmar que ambas miden $4$.',
        methodId: 'tangente-y-propiedad-focal',
        steps: [
          {
            title: 'Identificar el parámetro p, el foco F y verificar pertenencia de P₀(2, 4)',
            math: '4p = 8 \\implies p = 2, \\quad F(2, 0) \\quad ; \\quad 4^2 = 16 = 8(2) \\;\\checkmark',
            reason: 'Confirmamos que P₀ está sobre la parábola y que F(2, 0) es el foco (de hecho P₀ es un extremo del lado recto).'
          },
          {
            title: 'Hallar la recta tangente en P₀(2, 4) por desdoblamiento',
            math: 'y_0 y = 2p(x + x_0) \\implies 4y = 4(x + 2) \\implies y = x + 2',
            reason: 'La pendiente de la recta tangente en P₀(2, 4) es m_T = 1.'
          },
          {
            title: 'Construir la recta normal perpendicular a la tangente en P₀(2, 4)',
            math: 'm_N = -\\frac{1}{m_T} = -1 \\implies y - 4 = -1(x - 2) \\implies y = -x + 6',
            reason: 'La recta normal es perpendicular a la tangente en el punto de contacto.'
          },
          {
            title: 'Hallar T (corte de la tangente con el eje x) y comprobar TF = FP₀',
            math: 'y = 0 \\implies T(-2, 0) \\quad ; \\quad TF = |2 - (-2)| = 4 \\quad ; \\quad FP_0 = \\sqrt{(2-2)^2 + (4-0)^2} = 4',
            reason: 'Como TF = FP₀ = 4, el triángulo TFP₀ es isósceles, ilustrando el teorema óptico reflector.'
          }
        ],
        finalAnswer: 'Tangente: $y = x + 2$; Normal: $y = -x + 6$; $TF = FP_0 = 4$ ($\\triangle TFP_0$ isósceles)',
        alternativeMethods: [
          {
            methodId: 'parabola-canonica-origen',
            badge: 'Método 2 · Tangente por discriminante $\\Delta = 0$',
            title: 'Sustituir $y = m(x - 2) + 4$ en $y^2 = 8x$ e imponer raíz doble',
            when: 'Muestra cómo obtener la tangente con álgebra pura sin memorizar la regla del desdoblamiento.',
            simple: 'Reemplazamos la recta en $y^2 = 8x$ y forzamos que el discriminante sea cero para descubrir $m = 1$.',
            steps: [
              'Despejamos $x = \\frac{y^2}{8}$ y sustituimos en $y - 4 = m\\left(\\frac{y^2}{8} - 2\\right)$, quedando $my^2 - 8y + (32 - 16m) = 0$.',
              'Imponemos $\\Delta = (-8)^2 - 4m(32 - 16m) = 64 - 128m + 64m^2 = 64(m - 1)^2 = 0$.',
              'Obtenemos $m = 1$, luego la tangente es $y - 4 = 1(x - 2) \\implies y = x + 2$.'
            ],
            result: 'Tangente: $y = x + 2$'
          },
          {
            methodId: 'elementos-foco-directriz-lr',
            badge: 'Método 3 · Verificación mediante la directriz $x = -2$',
            title: 'Notar que $T(-2, 0)$ es la intersección del eje focal con la directriz',
            when: 'En los extremos del lado recto de cualquier parábola, las dos tangentes se cortan sobre la directriz formando $90^\\circ$.',
            simple: 'Como $P_0(2, 4)$ está justo arriba del foco, su tangente tiene pendiente $1$ y siempre cruza el eje justo donde pasa la directriz.',
            steps: [
              'La directriz de $y^2 = 8x$ es $x = -p = -2$, y el corte de la tangente $y = x + 2$ con $y = 0$ es $T(-2, 0)$, justo sobre la directriz.',
              'En el otro extremo del lado recto $(2, -4)$, la tangente es $y = -x - 2$, que también pasa por $T(-2, 0)$.',
              'Sus pendientes son $1$ y $-1$, por lo que las tangentes en los extremos del lado recto son siempre perpendiculares sobre la directriz.'
            ],
            result: 'Tangente $y = x + 2$ y normal $y = -x + 6$'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Confundir el valor de $4p$ con el valor de $p$',
        wrong: 'En $(x - 1)^2 = 12(y + 2)$, afirmar que $p = 12$ y colocar el foco $12$ unidades arriba del vértice.',
        right: 'Recordar que el coeficiente del factor lineal es $4p = 12$, por lo que $p = \\frac{12}{4} = 3$ y el foco está $3$ unidades arriba: $F(1, 1)$.',
        advice: 'Divide siempre entre $4$ el coeficiente de $(x - h)$ o $(y - k)$ antes de calcular el foco o la directriz.',
        explanation: 'Divide siempre entre $4$ el coeficiente de $(x - h)$ o $(y - k)$ antes de calcular el foco o la directriz.',
        simple: 'El número que ves frente al paréntesis lineal es el lado recto ($4p$), NO la distancia al foco ($p$); divídelo entre $4$.',
        methodId: 'elementos-foco-directriz-lr'
      },
      {
        title: 'Equivocar la orientación horizontal y vertical de la parábola',
        wrong: 'Pensar que $(y - 2)^2 = 8(x - 1)$ abre hacia arriba porque aparece $y$ al cuadrado.',
        right: 'Recordar que la variable LINEAL (sin cuadrado) indica el eje focal: aquí es $x$, luego abre horizontalmente hacia la derecha.',
        advice: 'Piensa en la parábola clásica $y = x^2$: $x$ está al cuadrado y $y$ es lineal, y abre verticalmente.',
        explanation: 'Piensa en la parábola clásica $y = x^2$: $x$ está al cuadrado y $y$ es lineal, y abre verticalmente.',
        simple: 'La letra que NO lleva cuadrado manda la dirección: si es $x$, abre horizontal; si es $y$, abre vertical.',
        methodId: 'parabola-trasladada-vertice'
      },
      {
        title: 'No factorizar el coeficiente lineal al completar cuadrados',
        wrong: 'En $(y - 3)^2 = 8x - 16$, leer el vértice como $(16, 3)$ sin factorizar el $8$.',
        right: 'Factorizar completamente el coeficiente de la variable lineal: $(y - 3)^2 = 8(x - 2)$, revelando el vértice $V(2, 3)$.',
        advice: 'En la forma ordinaria, dentro del paréntesis lineal la variable debe tener coeficiente $+1$.',
        explanation: 'En la forma ordinaria, dentro del paréntesis lineal la variable debe tener coeficiente $+1$.',
        simple: 'Saca como factor común todo lo que multiplica a $x$ (incluido el signo menos) antes de leer el vértice.',
        methodId: 'parabola-general-tcp'
      }
    ],
    exercises: [
      {
        id: 'ga-3-ex1',
        level: 'basico',
        statement: 'Determina la longitud del lado recto $LR$ de la parábola $y^2 = 12x$.',
        answer: '12',
        alternatives: ['12', 'LR = 12'],
        placeholder: 'Longitud LR...',
        whyCorrect: 'Comparando con $y^2 = 4px$, tenemos $4p = 12$, por lo que la longitud del lado recto es $LR = |4p| = 12$.',
        reviewTip: 'El lado recto mide $|4p|$, no $|p|$.',
        hints: [
          'Compara $y^2 = 12x$ con la forma canónica $y^2 = 4px$.',
          'Identifica el valor de $4p = 12$ (por lo tanto $p = 3$).',
          'Recuerda que la longitud del lado recto es $LR = |4p|$.'
        ],
        solutionSteps: [
          'Comparamos $y^2 = 12x$ con $y^2 = 4px$ y obtenemos $4p = 12$ ($p = 3$).',
          'La fórmula del lado recto es $LR = |4p|$.',
          'Por lo tanto, $LR = |12| = 12$.'
        ],
        methodId: 'parabola-canonica-origen',
        hintsByMethod: {
          'parabola-canonica-origen': [
            'Compara $y^2 = 12x$ con la forma canónica $y^2 = 4px$.',
            'Identifica el valor de $4p = 12$ (por lo tanto $p = 3$).',
            'Recuerda que la longitud del lado recto es $LR = |4p|$.'
          ],
          'elementos-foco-directriz-lr': [
            'El foco está en $F(3, 0)$. Sustituye $x = 3$ en $y^2 = 12x$.',
            'Obtienes $y^2 = 36 \\implies y = \\pm 6$, dando los extremos $(3, 6)$ y $(3, -6)$.',
            'La distancia entre los extremos es $6 - (-6) = 12$.'
          ]
        }
      },
      {
        id: 'ga-3-ex2',
        level: 'basico',
        statement: 'En la parábola $(x - 2)^2 = 12(y + 1)$, calcula la coordenada $y_F$ (ordenada) de su foco.',
        answer: '2',
        alternatives: ['2', 'y = 2'],
        placeholder: 'Ordenada del foco...',
        whyCorrect: 'El vértice es $V(2, -1)$ y $4p = 12 \\implies p = 3$. Al ser vertical con $p > 0$, el foco es $F(2, -1 + 3) = (2, 2)$, luego $y_F = 2$.',
        reviewTip: 'Verifica el signo de $k = -1$ en $(y + 1)$ y recuerda dividir $12$ entre $4$ para hallar $p = 3$.',
        hints: [
          'Lee el vértice $V(h, k) = (2, -1)$ y despeja $p$ de $4p = 12$.',
          'Como el cuadrado está en $x$, la parábola es vertical y el foco es $(h, k + p)$.',
          'Calcula $y_F = -1 + 3$.'
        ],
        solutionSteps: [
          'Identificamos $V(2, -1)$ y $4p = 12 \\implies p = 3$.',
          'Como es vertical, el foco tiene coordenadas $F(h, k + p) = (2, -1 + 3)$.',
          'Obtenemos $F(2, 2)$, por lo que $y_F = 2$.'
        ],
        methodId: 'parabola-trasladada-vertice',
        hintsByMethod: {
          'parabola-trasladada-vertice': [
            'Lee el vértice $V(h, k) = (2, -1)$ y despeja $p$ de $4p = 12$.',
            'Como el cuadrado está en $x$, la parábola es vertical y el foco es $(h, k + p)$.',
            'Calcula $y_F = -1 + 3$.'
          ],
          'elementos-foco-directriz-lr': [
            'Dibuja mentalmente el vértice $(2, -1)$ y abre hacia arriba porque $12 > 0$.',
            'Avanza $p = \\frac{12}{4} = 3$ unidades hacia arriba desde $y = -1$.',
            'Llegas a $y_F = 2$.'
          ]
        }
      },
      {
        id: 'ga-3-ex3',
        level: 'intermedio',
        statement: 'Completa el cuadrado en $y^2 - 6y - 8x + 25 = 0$ para hallar la abscisa $h$ de su vértice $V(h, k)$.',
        answer: '2',
        alternatives: ['2', 'h = 2'],
        placeholder: 'Abscisa h del vértice...',
        whyCorrect: 'Completando el cuadrado: $(y - 3)^2 = 8x - 25 + 9 = 8x - 16 = 8(x - 2)$, por lo que $V(2, 3)$ y $h = 2$.',
        reviewTip: 'No olvides factorizar $8$ en el lado derecho $8x - 16 = 8(x - 2)$ para leer correctamente $h$.',
        hints: [
          'Aísla los términos en $y$: $y^2 - 6y = 8x - 25$.',
          'Suma $(-6/2)^2 = 9$ en ambos miembros: $(y - 3)^2 = 8x - 16$.',
          'Factoriza $8$ en la derecha para escribir $(y - 3)^2 = 8(x - h)$ y leer $h$.'
        ],
        solutionSteps: [
          'Reordenamos: $y^2 - 6y = 8x - 25$.',
          'Completamos cuadrado en $y$: $y^2 - 6y + 9 = 8x - 25 + 9 \\implies (y - 3)^2 = 8x - 16$.',
          'Factorizamos $8$: $(y - 3)^2 = 8(x - 2)$, luego el vértice es $V(2, 3)$ y $h = 2$.'
        ],
        methodId: 'parabola-general-tcp',
        hintsByMethod: {
          'parabola-general-tcp': [
            'Aísla los términos en $y$: $y^2 - 6y = 8x - 25$.',
            'Suma $(-6/2)^2 = 9$ en ambos miembros: $(y - 3)^2 = 8x - 16$.',
            'Factoriza $8$ en la derecha para escribir $(y - 3)^2 = 8(x - h)$ y leer $h$.'
          ],
          'parabola-trasladada-vertice': [
            'La ordenada del vértice de $x = \\frac{1}{8}y^2 - \\frac{3}{4}y + \\frac{25}{8}$ es $k = 3$.',
            'Sustituye $y = 3$ en la ecuación original: $9 - 18 - 8h + 25 = 0$.',
            'Despeja $8h = 16 \\implies h = 2$.'
          ]
        }
      },
      {
        id: 'ga-3-ex4',
        level: 'intermedio',
        statement: 'Un reflector parabólico vertical con vértice en el origen mide $12\\text{ m}$ de ancho total en su borde superior y $3\\text{ m}$ de profundidad. Calcula la distancia focal $p$ (en metros) desde el vértice hasta el foco.',
        answer: '3',
        alternatives: ['3', 'p = 3'],
        placeholder: 'Distancia focal p...',
        whyCorrect: 'El borde derecho del reflector pasa por $(6, 3)$. Sustituyendo en $x^2 = 4py$: $6^2 = 4p(3) \\implies 36 = 12p \\implies p = 3$.',
        reviewTip: 'Como el ancho total es $12\\text{ m}$, el radio desde el eje de simetría hasta el borde es la mitad: $x = 6\\text{ m}$.',
        hints: [
          'Usa la ecuación canónica vertical $x^2 = 4py$.',
          'Al medir $12\\text{ m}$ de ancho total y $3\\text{ m}$ de profundidad, un extremo del borde está en $(6, 3)$.',
          'Sustituye $x = 6, y = 3$ en $x^2 = 4py$ y despeja $p$.'
        ],
        solutionSteps: [
          'Modelamos el reflector con $x^2 = 4py$ (vértice en $(0, 0)$).',
          'El borde superior a $3\\text{ m}$ de altura tiene semiancho $\\frac{12}{2} = 6\\text{ m}$, luego pasa por $(6, 3)$.',
          'Sustituimos: $6^2 = 4p(3) \\implies 36 = 12p \\implies p = 3\\text{ m}$.'
        ],
        methodId: 'parabola-canonica-origen',
        hintsByMethod: {
          'parabola-canonica-origen': [
            'Usa la ecuación canónica vertical $x^2 = 4py$.',
            'Al medir $12\\text{ m}$ de ancho total y $3\\text{ m}$ de profundidad, un extremo del borde está en $(6, 3)$.',
            'Sustituye $x = 6, y = 3$ en $x^2 = 4py$ y despeja $p$.'
          ],
          'elementos-foco-directriz-lr': [
            'Observa que si $p = 3$, el foco queda justo a $3\\text{ m}$ de altura (en el plano del borde superior).',
            'A la altura del foco el ancho es el lado recto $LR = 4p = 4(3) = 12\\text{ m}$.',
            'Coincide exactamente con los datos, luego $p = 3$.'
          ]
        }
      },
      {
        id: 'ga-3-ex5',
        level: 'avanzado',
        statement: 'Calcula la pendiente $m$ de la recta tangente a la parábola $y^2 = 8x$ en el punto de contacto $P(2, 4)$.',
        answer: '1',
        alternatives: ['1', 'm = 1'],
        placeholder: 'Pendiente m...',
        whyCorrect: 'Con $4p = 8 \\implies 2p = 4$, la tangente por desdoblamiento es $y_0 y = 2p(x + x_0) \\implies 4y = 4(x + 2) \\implies y = x + 2$, cuya pendiente es $m = 1$.',
        reviewTip: 'Aplica la regla del desdoblamiento $y_0 y = 2p(x + x_0)$ o despeja $m$ imponiendo $\\Delta = 0$.',
        hints: [
          'Identifica $4p = 8 \\implies p = 2$, y verifica que $4^2 = 8(2)$.',
          'Aplica la ecuación de la tangente por desdoblamiento: $y_0 y = 2p(x + x_0)$.',
          'Sustituye $(2, 4)$ para obtener $4y = 4(x + 2)$ y lee la pendiente $m$.'
        ],
        solutionSteps: [
          'De $y^2 = 8x$ obtenemos $p = 2$ (así $2p = 4$).',
          'Aplicamos desdoblamiento en $P(2, 4)$: $4y = 4(x + 2) \\implies y = x + 2$.',
          'La pendiente de la recta tangente es $m = 1$.'
        ],
        methodId: 'tangente-y-propiedad-focal',
        hintsByMethod: {
          'tangente-y-propiedad-focal': [
            'Identifica $4p = 8 \\implies p = 2$, y verifica que $4^2 = 8(2)$.',
            'Aplica la ecuación de la tangente por desdoblamiento: $y_0 y = 2p(x + x_0)$.',
            'Sustituye $(2, 4)$ para obtener $4y = 4(x + 2)$ y lee la pendiente $m$.'
          ],
          'parabola-canonica-origen': [
            'Sabemos que la tangente a $y^2 = 4px$ con pendiente $m$ es $y = mx + \\frac{p}{m}$.',
            'Con $p = 2$ y pasando por $(2, 4)$: $4 = 2m + \\frac{2}{m} \\implies 2m^2 - 4m + 2 = 0$.',
            'Factoriza $2(m - 1)^2 = 0 \\implies m = 1$.'
          ]
        }
      },
      {
        id: 'ga-3-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Calcula el parámetro focal $p$ de la parábola $$x^2 = 20y$$',
        answer: '5',
        alternatives: ['5', 'p = 5'],
        placeholder: 'Valor de p...',
        whyCorrect: 'Comparando $x^2 = 20y$ con la forma canónica $x^2 = 4py$, se obtiene $4p = 20 \\implies p = 5$.',
        reviewTip: 'En la forma canónica $x^2 = 4py$, el coeficiente de $y$ siempre equivale a $4p$.',
        hints: [
          'Compara $x^2 = 20y$ con la forma canónica vertical $x^2 = 4py$.',
          'Iguala los coeficientes de $y$: $4p = 20$.',
          'Divide $20$ entre $4$.'
        ],
        solutionSteps: [
          'Identificamos la forma canónica de una parábola vertical con vértice en el origen: $x^2 = 4py$.',
          'Igualamos los coeficientes de la variable lineal $y$: $4p = 20$.',
          'Despejamos el parámetro focal: $p = \\frac{20}{4} = 5$.'
        ],
        methodId: 'parabola-canonica-origen',
        hintsByMethod: {
          'parabola-canonica-origen': [
            'Compara $x^2 = 20y$ con $x^2 = 4py$.',
            'Plantea $4p = 20$.',
            'Despeja $p = 5$.'
          ],
          'elementos-foco-directriz-lr': [
            'El lado recto mide $LR = |4p| = 20$.',
            'Como el coeficiente es positivo, la parábola abre hacia arriba ($p > 0$).',
            'Calcula $p = \\frac{LR}{4} = \\frac{20}{4} = 5$.'
          ]
        }
      },
      {
        id: 'ga-3-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Determina la abscisa $x$ de la recta directriz vertical de la parábola $$(y + 4)^2 = -16(x - 3)$$',
        answer: '7',
        alternatives: ['7', 'x = 7'],
        placeholder: 'Valor de x...',
        whyCorrect: 'El vértice es $V(3, -4)$ y $4p = -16 \\implies p = -4$; la directriz vertical es $x = h - p = 3 - (-4) = 7$.',
        reviewTip: 'Cuando $p < 0$ en $(y - k)^2 = 4p(x - h)$, la parábola abre a la izquierda, así que la directriz queda a la derecha del vértice ($x = h - p$).',
        hints: [
          'Lee el vértice $V(h, k) = (3, -4)$ y despeja $p$ de $4p = -16$.',
          'Obtienes $p = -4$ (la parábola abre hacia la izquierda).',
          'Sustituye $h = 3$ y $p = -4$ en la ecuación de la directriz $x = h - p$.'
        ],
        solutionSteps: [
          'Comparamos $(y + 4)^2 = -16(x - 3)$ con $(y - k)^2 = 4p(x - h)$, obteniendo $h = 3$, $k = -4$ y $4p = -16$.',
          'Despejamos el parámetro con signo: $p = \\frac{-16}{4} = -4$.',
          'Aplicamos la fórmula de la directriz horizontalmente orientada: $x = h - p = 3 - (-4) = 7$.'
        ],
        methodId: 'elementos-foco-directriz-lr',
        hintsByMethod: {
          'elementos-foco-directriz-lr': [
            'Identifica $h = 3$ y $4p = -16 \\implies p = -4$.',
            'La directriz está a distancia $|p| = 4$ en dirección opuesta a la abertura.',
            'Como abre a la izquierda, suma $4$ a $h = 3$: $x = 3 + 4 = 7$.'
          ],
          'parabola-trasladada-vertice': [
            'En la parábola base $Y^2 = -16X$, la directriz es $X = 4$.',
            'Regresa a las coordenadas originales usando $X = x - 3$.',
            'Resuelve $x - 3 = 4 \\implies x = 7$.'
          ]
        }
      },
      {
        id: 'ga-3-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Reduce la ecuación $x^2 - 6x - 16y - 7 = 0$ a su forma ordinaria y calcula la ordenada $y_F$ de su foco.',
        answer: '3',
        alternatives: ['3', 'y = 3'],
        placeholder: 'Valor de y_F...',
        whyCorrect: 'Completando el cuadrado se obtiene $(x - 3)^2 = 16(y + 1)$, con $V(3, -1)$ y $p = 4$, luego el foco es $F(3, -1 + 4) = (3, 3)$ y $y_F = 3$.',
        reviewTip: 'Deja en un lado los términos en $x^2$ y $x$, completa el cuadrado sumando $(-3)^2 = 9$ en ambos lados y factoriza el coeficiente de $y$.',
        hints: [
          'Aísla los términos con $x$: $x^2 - 6x = 16y + 7$.',
          'Suma $9$ en ambos miembros para completar el cuadrado: $(x - 3)^2 = 16y + 16 = 16(y + 1)$.',
          'Lee $k = -1$ y $p = 4$ de $4p = 16$, y calcula $y_F = k + p$.'
        ],
        solutionSteps: [
          'Reordenamos para aislar la variable cuadrática: $x^2 - 6x = 16y + 7$.',
          'Completamos el cuadrado sumando $\\left(\\frac{-6}{2}\\right)^2 = 9$ en ambos lados: $(x - 3)^2 = 16y + 16 = 16(y + 1)$.',
          'Identificamos $V(3, -1)$ y $4p = 16 \\implies p = 4$; por tanto el foco está en $F(3, -1 + 4) = (3, 3)$ y su ordenada es $y_F = 3$.'
        ],
        methodId: 'parabola-general-tcp',
        hintsByMethod: {
          'parabola-general-tcp': [
            'Escribe $x^2 - 6x = 16y + 7$ y suma $9$ a ambos miembros.',
            'Factoriza el lado derecho: $(x - 3)^2 = 16(y + 1)$.',
            'Con $k = -1$ y $p = 4$, obtienes $y_F = -1 + 4 = 3$.'
          ],
          'elementos-foco-directriz-lr': [
            'Tras llevarla a $(x - 3)^2 = 16(y + 1)$, reconoce que es una parábola vertical que abre hacia arriba.',
            'El foco se desplaza $p = \\frac{16}{4} = 4$ unidades arriba del vértice $V(3, -1)$.',
            'Calcula $y_F = -1 + 4 = 3$.'
          ]
        }
      },
      {
        "id": "ga-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "elementos-foco-directriz-lr",
        "statement": "Una parábola tiene su foco en $F(4, 1)$ y su directriz es la recta vertical $x = -2$. Calcula la longitud exacta de su lado recto $LR$.",
        "answer": "12",
        "alternatives": [
          "12",
          "LR = 12"
        ],
        "placeholder": "Longitud exacta de LR...",
        "whyCorrect": "La distancia perpendicular del foco $F(4, 1)$ a la directriz vertical $x = -2$ es $2|p| = |4 - (-2)| = 6$, por lo que $|p| = 3$ y el lado recto mide $LR = 4|p| = 12$.",
        "reviewTip": "La distancia del foco a la directriz siempre vale $2|p|$, y el lado recto es el doble de esa distancia: $LR = 4|p|$.",
        "hints": [
          "Como la directriz $x = -2$ es vertical, el eje focal es horizontal y la distancia del foco $F(4, 1)$ a la directriz es $|4 - (-2)| = 6$.",
          "Recuerda que la distancia foco-directriz es $2|p|$, de modo que $|p| = 3$.",
          "Calcula el lado recto: $LR = 4|p| = 4(3)$."
        ],
        "solutionSteps": [
          "Como la directriz $x = -2$ es vertical y $F(4, 1)$ está a su derecha, la parábola abre horizontalmente hacia la derecha.",
          "La distancia del foco a la directriz es $2p = 4 - (-2) = 6 \\iff p = 3$ (y el vértice es el punto medio $V(1, 1)$).",
          "El lado recto mide $LR = |4p| = 4(3) = 12 \\implies \\therefore\\; LR = 12 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "elementos-foco-directriz-lr": [
            "Como la directriz $x = -2$ es vertical, el eje focal es horizontal y la distancia del foco $F(4, 1)$ a la directriz es $|4 - (-2)| = 6$.",
            "Recuerda que la distancia foco-directriz es $2|p|$, de modo que $|p| = 3$.",
            "Calcula el lado recto: $LR = 4|p| = 4(3)$."
          ],
          "parabola-trasladada-vertice": [
            "Halla el vértice como punto medio entre $F(4, 1)$ y $(-2, 1)$: $V(1, 1)$.",
            "La distancia $V$ a $F$ es $p = 4 - 1 = 3$, dando $(y - 1)^2 = 12(x - 1)$.",
            "Lee directamente el coeficiente $4p = 12$, que es la longitud del lado recto $LR$."
          ]
        }
      },
      {
        "id": "ga-3-ex10",
        "level": "avanzado",
        "style": "aplicado",
        "methodId": "parabola-trasladada-vertice",
        "statement": "El cable principal de un puente colgante adopta forma parabólica con su punto más bajo (vértice) a $4\\text{ m}$ sobre la calzada en el centro del puente ($x = 0$). Las dos torres de soporte están separadas $80\\text{ m}$ entre sí ($x = \\pm 40\\text{ m}$) y sostienen el cable a $20\\text{ m}$ de altura sobre la calzada. Calcula la altura $y$ del cable (en metros) a $20\\text{ m}$ del centro del puente.",
        "answer": "8",
        "alternatives": [
          "8",
          "y = 8"
        ],
        "placeholder": "Altura y en metros...",
        "whyCorrect": "Con vértice $V(0, 4)$, la ecuación es $x^2 = 4p(y - 4)$. Imponiendo $(40, 20)$ resulta $1600 = 4p(16) \\iff 4p = 100$. Evaluando en $x = 20$: $400 = 100(y - 4) \\iff y = 8\\text{ m}$.",
        "reviewTip": "Sitúa el eje de simetría en $x = 0$ y el vértice en $V(0, k)$ para modelar puentes colgantes con la forma directa $x^2 = 4p(y - k)$.",
        "hints": [
          "Plantea la ecuación de la parábola vertical con vértice en $V(0, 4)$: $x^2 = 4p(y - 4)$.",
          "Sustituye la cima de una torre $(40, 20)$ para determinar $4p$: $40^2 = 4p(20 - 4) \\implies 4p = 100$.",
          "Evalúa $x = 20$ en $x^2 = 100(y - 4)$ y despeja $y$."
        ],
        "solutionSteps": [
          "Situamos la calzada en $y = 0$ y el vértice en $V(0, 4)$: la parábola vertical tiene ecuación $x^2 = 4p(y - 4)$.",
          "Usamos el punto de apoyo en la torre derecha $(40, 20)$: $40^2 = 4p(20 - 4) \\iff 1600 = 16(4p) \\iff 4p = 100$.",
          "Sustituimos $x = 20$ en $x^2 = 100(y - 4)$: $20^2 = 100(y - 4) \\iff 400 = 100(y - 4) \\iff y - 4 = 4 \\iff y = 8\\text{ m} \\implies \\therefore\\; y = 8\\text{ m} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "parabola-trasladada-vertice": [
            "Plantea la ecuación de la parábola vertical con vértice en $V(0, 4)$: $x^2 = 4p(y - 4)$.",
            "Sustituye la cima de una torre $(40, 20)$ para determinar $4p$: $40^2 = 4p(20 - 4) \\implies 4p = 100$.",
            "Evalúa $x = 20$ en $x^2 = 100(y - 4)$ y despeja $y$."
          ],
          "parabola-canonica-origen": [
            "Mide las alturas respecto al punto más bajo ($Y = y - 4$): el cable sube $Y = 16\\text{ m}$ al desplazarse $x = 40\\text{ m}$.",
            "Como $Y$ es proporcional a $x^2$, a la mitad de la distancia ($x = 20 = \\frac{40}{2}$) el ascenso es $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$ de $16\\text{ m}$, es decir $4\\text{ m}$.",
            "Suma la altura inicial del vértice: $y = 4 + 4 = 8\\text{ m}$."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'parabola-canonica-origen',
        question: '¿Cuál es el foco y la directriz de la parábola $x^2 = -16y$?',
        options: [
          'Foco $(0, -4)$ y directriz $y = 4$',
          'Foco $(-4, 0)$ y directriz $x = 4$',
          'Foco $(0, 4)$ y directriz $y = -4$',
          'Foco $(0, -16)$ y directriz $y = 16$'
        ],
        correctIndex: 0,
        explanation: 'Comparando con $x^2 = 4py$, se obtiene $4p = -16 \\implies p = -4$; al ser vertical con vértice en el origen, $F(0, -4)$ y directriz $y = 4$.'
      },
      {
        methodId: 'parabola-trasladada-vertice',
        question: '¿Hacia dónde abre la parábola $(y + 3)^2 = -8(x - 5)$ y cuál es su vértice?',
        options: [
          'Hacia abajo, con vértice $(-3, 5)$',
          'Hacia la izquierda, con vértice $(5, -3)$',
          'Hacia la derecha, con vértice $(5, -3)$',
          'Hacia la izquierda, con vértice $(-5, 3)$'
        ],
        correctIndex: 1,
        explanation: 'La variable lineal es $x$ y $4p = -8 < 0$, luego abre hacia la izquierda; el vértice es $V(h, k) = (5, -3)$.'
      },
      {
        methodId: 'parabola-general-tcp',
        question: '¿Qué característica algebraica distingue a la forma general de una parábola con eje paralelo a los ejes coordenados?',
        options: [
          'Los coeficientes de $x^2$ e $y^2$ son iguales y positivos',
          'Los coeficientes de $x^2$ e $y^2$ tienen signos opuestos',
          'Exactamente una de las variables ($x$ o $y$) aparece elevada al cuadrado',
          'No tiene términos lineales en $x$ ni en $y$'
        ],
        correctIndex: 2,
        explanation: 'En $Ax^2 + Cy^2 + Dx + Ey + F = 0$ (sin término $xy$), la parábola corresponde a que exactamente uno de $A$ o $C$ sea cero.'
      },
      {
        methodId: 'elementos-foco-directriz-lr',
        question: 'Si la distancia entre el foco y la directriz de una parábola es $10$ unidades, ¿cuánto mide su lado recto?',
        options: [
          '$5$ unidades',
          '$10$ unidades',
          '$40$ unidades',
          '$20$ unidades'
        ],
        correctIndex: 3,
        explanation: 'La distancia entre foco y directriz es $|2p| = 10$, luego $|p| = 5$ y el lado recto mide $LR = |4p| = 20$.'
      },
      {
        methodId: 'tangente-y-propiedad-focal',
        question: '¿Qué establece la propiedad reflectora de la parábola?',
        options: [
          'Todo rayo paralelo al eje de simetría se refleja pasando exactamente por el foco',
          'Todo rayo que sale del vértice se refleja perpendicular a la directriz',
          'Toda tangente pasa siempre por el foco de la parábola',
          'La suma de distancias desde cualquier punto al foco y al vértice es constante'
        ],
        correctIndex: 0,
        explanation: 'La tangente biseca el ángulo entre el radio focal y la paralela al eje focal, por lo que todo rayo paralelo al eje converge al foco.'
      }
    ]
  });
})(window.MatInteractiva);
