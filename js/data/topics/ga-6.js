/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría Analítica y Cónicas — Ecuación General de 2.º Grado, Discriminante y Rotación de Ejes
   Archivo: js/data/topics/ga-6.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria-analitica', {
    id: 'ga-6',
    title: 'Ecuación General de 2.º Grado, Discriminante y Rotación de Ejes',
    summary: 'Clasificación unificada de las secciones cónicas mediante el discriminante I = B² - 4AC, eliminación del término cruzado Bxy por rotación de ejes, identidades de ángulo mitad, invariantes ortogonales y casos degenerados.',
    graphPreset: 'sqrt(16 - x^2)/2',
    interactiveGraph: {
      mode: 'conic',
      title: 'Cónicas Rotadas y Clasificación por Discriminante',
      description: 'Explora cómo el término $Bxy$ rota los ejes principales de una cónica un ángulo $\\theta$ y cómo $I = B^2 - 4AC$ conserva intacto el tipo de cónica.',
      conic: {
        type: 'ellipse',
        h: 0,
        k: 0,
        a: 4,
        b: 2,
        orientation: 'horizontal',
        angleDeg: 45
      },
      fnExpr: 'sqrt(16 - x^2)/2',
      initialX0: 0,
      presets: [
        {
          label: 'Elipse rotada $45^\\circ$: $5x^2 - 6xy + 5y^2 = 32$',
          expr: '(3*x + sqrt(160 - 16*x^2))/5',
          conic: { type: 'ellipse', h: 0, k: 0, a: 4, b: 2, orientation: 'horizontal', angleDeg: 45 },
          x0: 0
        },
        {
          label: 'Hipérbola rotada $45^\\circ$: $xy = 4$',
          expr: '4/x',
          conic: { type: 'hyperbola', h: 0, k: 0, a: 2.83, b: 2.83, orientation: 'horizontal', angleDeg: 45 },
          x0: 2
        },
        {
          label: 'Parábola rotada ($B^2 - 4AC = 0$): $(x + y)^2 = 4(x - y)$',
          expr: '-x - 2 + 2*sqrt(2*x + 1)',
          conic: { type: 'parabola', h: 0, k: 0, p: 1, orientation: 'vertical', angleDeg: 45 },
          x0: 0
        }
      ]
    },
    theory: {
      intro: [
        'Todas las secciones cónicas del plano (circunferencia, elipse, parábola, hipérbola y sus casos degenerados) quedan unificadas por una única **ecuación general de segundo grado en dos variables**: $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, con $A, B, C$ no todos nulos.',
        'Cuando $B \\neq 0$, el **término cruzado $Bxy$** indica que los ejes de simetría de la cónica están **rotados** respecto a los ejes coordenados. Mediante el **discriminante $I = B^2 - 4AC$** podemos clasificar instantáneamente la cónica antes de rotar, y eligiendo el ángulo adecuado $\\theta$ con $\\cot(2\\theta) = \\frac{A - C}{B}$ eliminamos $Bxy$ para llevarla a su forma canónica.'
      ],
      prerequisites: [
        'Ecuaciones ordinarias de circunferencia, parábola, elipse e hipérbola.',
        'Identidades trigonométricas de ángulo doble y ángulo mitad ($\\cos 2\\theta$, $\\sin\\theta$, $\\cos\\theta$).',
        'Operaciones algebraicas con polinomios en dos variables y determinantes $3 \\times 3$.'
      ],
      detailedExplanation: [
        'Al girar los ejes coordenados un ángulo $\\theta$ en sentido antihorario alrededor del origen, las coordenadas antiguas $(x, y)$ se expresan en función de las nuevas coordenadas rotadas $(x\', y\')$ mediante las **ecuaciones de rotación**: $x = x\'\\cos\\theta - y\'\\sin\\theta$ y $y = x\'\\sin\\theta + y\'\\cos\\theta$. Sustituyendo estas expresiones en $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ se obtiene una nueva ecuación $A\'x\'^2 + B\'x\'y\' + C\'y\'^2 + D\'x\' + E\'y\' + F\' = 0$.',
        'El nuevo coeficiente cruzado resulta ser $B\' = (C - A)\\sin(2\\theta) + B\\cos(2\\theta)$. Para eliminar el término $x\'y\'$ imponemos $B\' = 0$, lo que conduce directamente a la **ecuación del ángulo de rotación**: $\\cot(2\\theta) = \\frac{A - C}{B}$ (si $A = C$, entonces $\\cot(2\\theta) = 0 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$). Una vez conocido $\\cot(2\\theta)$ con $2\\theta \\in (0, \\pi)$, se construye un triángulo rectángulo para hallar $\\cos(2\\theta)$ y se obtienen los valores exactos de $\\cos\\theta = \\sqrt{\\frac{1 + \\cos(2\\theta)}{2}}$ y $\\sin\\theta = \\sqrt{\\frac{1 - \\cos(2\\theta)}{2}}$ sin aproximaciones decimales.',
        'Dos combinaciones fundamentales de los coeficientes permanecen estrictamente **invariantes bajo cualquier rotación de ejes**: la traza $T = A + C = A\' + C\'$ y el **discriminante** $I = B^2 - 4AC = B\'^2 - 4A\'C\'$. Como tras eliminar $B\' = 0$ queda $I = -4A\'C\'$, el signo de $B^2 - 4AC$ clasifica de inmediato la cónica (no degenerada): si $B^2 - 4AC < 0$ ($A\'C\' > 0$) es una **elipse** (o circunferencia si $A = C$ y $B = 0$); si $B^2 - 4AC = 0$ ($A\'C\' = 0$) es una **parábola**; y si $B^2 - 4AC > 0$ ($A\'C\' < 0$) es una **hipérbola**.',
        'Para distinguir una cónica genuina de un **caso degenerado** (punto único, par de rectas secantes, paralelas o coincidentes, o conjunto vacío), se analiza el determinante simétrico $3 \\times 3$: $\\Delta = \\begin{vmatrix} A & B/2 & D/2 \\\\ B/2 & C & E/2 \\\\ D/2 & E/2 & F \\end{vmatrix}$, el cual es invariante tanto bajo rotaciones como bajo traslaciones. Si $\\Delta = 0$, la cónica es degenerada; si $\\Delta \\neq 0$, es una cónica propia (aunque con $B^2 - 4AC < 0$ puede ser imaginaria si $A\'$ y el término constante tienen igual signo). Cuando además hay términos lineales $Dx + Ey$, una traslación al centro (en elipses e hipérbolas) combinada con la rotación completa la reducción canónica.'
      ],
      simpleIntro: 'Toda cónica —esté derecha o inclinada— obedece a la misma ecuación maestra $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$. El culpable de que la curva esté chueca es el término $Bxy$. Antes de hacer cuentas largas, el número $B^2 - 4AC$ te dice al instante si es elipse, parábola o hipérbola, y una rotación de ángulo $\\theta$ la endereza por completo.',
      simplePrereqs: 'Necesitas reconocer las ecuaciones ordinarias de las cónicas y manejar las fórmulas trigonométricas de ángulo doble y ángulo mitad.',
      detailedSimple: [
        'Girar los ejes un ángulo $\\theta$ es como rotar tu hoja de papel para alinear la cónica con la cuadrícula; las fórmulas $x = x\'\\cos\\theta - y\'\\sin\\theta$ y $y = x\'\\sin\\theta + y\'\\cos\\theta$ hacen ese cambio de coordenadas.',
        'Para saber cuántos grados girar, calcula $\\cot(2\\theta) = \\frac{A - C}{B}$; si $A = C$, ni lo pienses: gira exactamente $45^\\circ$.',
        'El discriminante $B^2 - 4AC$ no cambia jamás al girar la hoja: negativo significa elipse, cero significa parábola y positivo significa hipérbola.',
        'El determinante $\\Delta$ de la matriz $3 \\times 3$ sirve de detector de casos degenerados: si $\\Delta = 0$, tu cónica en realidad se aplastó en un punto o en un par de rectas.'
      ],
      concepts: [
        {
          title: 'Discriminante $I = B^2 - 4AC$',
          body: 'Invariante cuadrático bajo rotaciones y traslaciones. Clasifica el género de la cónica no degenerada: $I < 0$ (género elíptico), $I = 0$ (género parabólico) e $I > 0$ (género hiperbólico).',
          simple: 'Recuerda el paralelo con la fórmula cuadrática: negativo = curva cerrada (elipse), cero = una rama (parábola), positivo = dos ramas abiertas (hipérbola).'
        },
        {
          title: 'Ecuaciones de Rotación de Ejes',
          body: 'Al rotar el sistema coordenado un ángulo $\\theta$ antihorario: $x = x\'\\cos\\theta - y\'\\sin\\theta$ e $y = x\'\\sin\\theta + y\'\\cos\\theta$. La transformación es ortogonal y preserva longitudes y ángulos.',
          simple: 'Piensa que multiplicas el vector $(x\', y\')$ por la matriz de rotación; los signos son menos arriba y más abajo.'
        },
        {
          title: 'Invariantes Ortogonales ($A + C$, $B^2 - 4AC$, $\\Delta$)',
          body: 'Bajo rotación se mantienen constantes $A\' + C\' = A + C$ y $A\' - C\' = \\frac{B}{\\sin(2\\theta)}$ (o bien $B\'^2 - 4A\'C\' = B^2 - 4AC$), lo que permite hallar $A\'$ y $C\'$ sin expandir la sustitución completa.',
          simple: 'Los invariantes son atajos geniales: te permiten descubrir los coeficientes nuevos $A\'$ y $C\'$ resolviendo un sistema diminuto de suma y diferencia.'
        },
        {
          title: 'Casos Degenerados ($\\Delta = 0$)',
          body: 'Cuando el determinante $3 \\times 3$ de la cónica se anula, la ecuación se factoriza o se reduce a un punto único ($I < 0$), dos rectas paralelas/coincidentes ($I = 0$) o dos rectas secantes ($I > 0$).',
          simple: 'Ocurren cuando el plano corta al cono justo por el vértice: en vez de una curva suave obtienes un punto o líneas rectas.'
        }
      ],
      formulas: [
        {
          label: 'Transformación de Rotación y Ángulo para Eliminar $Bxy$',
          expr: 'x = x\'\\cos\\theta - y\'\\sin\\theta, \\quad y = x\'\\sin\\theta + y\'\\cos\\theta \\qquad ; \\qquad \\cot(2\\theta) = \\frac{A - C}{B} \\;\\; (B \\neq 0)',
          note: 'Se elige siempre $0 < 2\\theta < \\pi$, es decir $0 < \\theta < \\frac{\\pi}{2}$, por lo que $\\cos\\theta > 0$ y $\\sin\\theta > 0$.',
          simple: 'Si $A = C$, entonces $\\cot(2\\theta) = 0$ y el ángulo es siempre $\\theta = 45^\\circ$ ($\\cos\\theta = \\sin\\theta = \\frac{\\sqrt{2}}{2}$).'
        },
        {
          label: 'Identidades de Ángulo Mitad y Coeficientes Rotados Rápidos',
          expr: '\\cos\\theta = \\sqrt{\\frac{1 + \\cos(2\\theta)}{2}}, \\quad \\sin\\theta = \\sqrt{\\frac{1 - \\cos(2\\theta)}{2}} \\qquad ; \\qquad A\' + C\' = A + C, \\quad A\' - C\' = \\frac{B}{\\sin(2\\theta)}',
          note: 'El signo de $\\cos(2\\theta)$ coincide con el signo de $\\cot(2\\theta) = \\frac{A - C}{B}$, mientras $\\sin(2\\theta) > 0$ siempre en $(0, \\pi)$.',
          simple: 'Con $A\' + C\'$ y $A\' - C\'$ sacas $A\'$ y $C\'$ en dos líneas sumando y restando, sin tener que expandir todo el polinomio.'
        },
        {
          label: 'Criterio del Discriminante y Determinante de Degeneración',
          expr: 'I = B^2 - 4AC \\begin{cases} < 0 & \\text{Elipse} \\\\ = 0 & \\text{Parábola} \\\\ > 0 & \\text{Hipérbola} \\end{cases} \\qquad ; \\qquad \\Delta = \\begin{vmatrix} A & B/2 & D/2 \\\\ B/2 & C & E/2 \\\\ D/2 & E/2 & F \\end{vmatrix}',
          note: 'Si $\\Delta = 0$, la cónica es degenerada (punto o par de rectas). Si $I < 0$ y $\\Delta \\neq 0$, puede ser elipse real o imaginaria según el signo de $(A+C)\\Delta$.',
          simple: 'Primero mira $I = B^2 - 4AC$ para saber la familia; si quieres confirmar que no está degenerada, comprueba que $\\Delta \\neq 0$.'
        }
      ],
      theorems: [
        {
          badge: 'Teorema de Eliminación del Término $Bxy$',
          title: 'Condición $\\cot(2\\theta) = \\frac{A - C}{B}$ para Anular $B\'$',
          hypothesis: 'Sea la forma cuadrática $Q(x, y) = Ax^2 + Bxy + Cy^2$ con $B \\neq 0$, sometida a la rotación antihoraria $x = x\'\\cos\\theta - y\'\\sin\\theta$, $y = x\'\\sin\\theta + y\'\\cos\\theta$.',
          statement: 'El coeficiente $B\'$ de $x\'y\'$ en la ecuación transformada es $B\' = (C - A)\\sin(2\\theta) + B\\cos(2\\theta)$, y se anula si y solo si $\\cot(2\\theta) = \\frac{A - C}{B}$.',
          proofSteps: [
            'Expandiendo los tres términos y recopilando únicamente los coeficientes de $x\'y\'$: de $Ax^2$ proviene $-2A\\sin\\theta\\cos\\theta$; de $Bxy$ proviene $B(\\cos^2\\theta - \\sin^2\\theta)$; y de $Cy^2$ proviene $+2C\\sin\\theta\\cos\\theta$.',
            'Sumando las tres contribuciones: $B\' = (C - A)(2\\sin\\theta\\cos\\theta) + B(\\cos^2\\theta - \\sin^2\\theta)$.',
            'Aplicando las identidades del ángulo doble $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$ y $\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta$, queda $B\' = (C - A)\\sin(2\\theta) + B\\cos(2\\theta)$.',
            'Igualando $B\' = 0$ y dividiendo entre $B\\sin(2\\theta) \\neq 0$ (pues $B \\neq 0$ y $0 < 2\\theta < \\pi$), resulta $\\frac{\\cos(2\\theta)}{\\sin(2\\theta)} = \\cot(2\\theta) = \\frac{A - C}{B}$. $\\blacksquare$'
          ],
          simple: 'Al juntar todo lo que multiplica a $x\'y\'$, aparecen automáticamente $\\sin(2\\theta)$ y $\\cos(2\\theta)$; igualarlo a cero despeja $\\cot(2\\theta) = (A - C)/B$.'
        },
        {
          badge: 'Teorema de Invariancia del Discriminante',
          title: 'Conservación de $A + C$ y de $B^2 - 4AC$ bajo Rotaciones',
          hypothesis: 'Sea $M = \\begin{pmatrix} A & B/2 \\\\ B/2 & C \\end{pmatrix}$ la matriz simétrica de la parte cuadrática y $R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ la matriz ortogonal de rotación.',
          statement: 'Tras rotar un ángulo $\\theta$, la nueva matriz es $M\' = R_\\theta^T M R_\\theta$, por lo que $A\' + C\' = A + C$ y $B\'^2 - 4A\'C\' = B^2 - 4AC$.',
          proofSteps: [
            'En notación matricial, $Q(x, y) = \\mathbf{x}^T M \\mathbf{x}$. Con $\\mathbf{x} = R_\\theta \\mathbf{x}\'$, resulta $Q = (\\mathbf{x}\')^T (R_\\theta^T M R_\\theta) \\mathbf{x}\'$, luego $M\' = R_\\theta^T M R_\\theta$.',
            'Como $R_\\theta$ es ortogonal ($R_\\theta^T = R_\\theta^{-1}$ y $\\det R_\\theta = 1$), $M\'$ y $M$ son matrices semejantes.',
            'Dos matrices semejantes tienen igual traza e igual determinante: $\\operatorname{tr}(M\') = A\' + C\' = A + C = \\operatorname{tr}(M)$, y $\\det(M\') = A\'C\' - \\frac{B\'^2}{4} = AC - \\frac{B^2}{4} = \\det(M)$. Multiplicando por $-4$ resulta $B\'^2 - 4A\'C\' = B^2 - 4AC$. $\\blacksquare$'
          ],
          simple: 'Rotar ejes equivale a cambiar de base con una matriz de determinante $1$: eso nunca altera ni la suma de la diagonal ($A+C$) ni el determinante (que da $B^2 - 4AC$).'
        }
      ]
    },
    methods: [
      {
        id: 'clasificacion-discriminante',
        badge: 'Forma 1 · Discriminante B² - 4AC',
        title: 'Clasificación rápida de $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$',
        when: 'Cuando solo necesitas identificar el tipo de cónica (elipse, parábola, hipérbola o circunferencia) o hallar un parámetro $k$ para fijar el género.',
        idea: 'Extrae con cuidado los signos de $A, B, C$ y evalúa $I = B^2 - 4AC$; recuerda revisar también si $A = C$ y $B = 0$ (circunferencia).',
        simple: 'Calcula $B^2 - 4AC$: menor que cero es elipse, cero es parábola y mayor que cero es hipérbola.',
        steps: [
          'Ordena la ecuación como $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ e identifica $A, B, C$ (si falta un término, su coeficiente es $0$).',
          'Calcula el discriminante $I = B^2 - 4AC$.',
          'Clasifica: $I < 0$ (elipse; circunferencia si $A = C$ y $B = 0$), $I = 0$ (parábola), $I > 0$ (hipérbola).'
        ],
        miniExample: 'En $2x^2 + 4xy + 5y^2 - 3x + 1 = 0$: $I = 4^2 - 4(2)(5) = 16 - 40 = -24 < 0 \\implies$ género elíptico (elipse).',
        moreExamples: [
          {
            title: 'Clasificación de una parábola rotada',
            problem: 'Clasifica la cónica $x^2 - 6xy + 9y^2 + 4x - 2y + 1 = 0$.',
            steps: [
              'Identificamos $A = 1$, $B = -6$ y $C = 9$.',
              'Calculamos $I = (-6)^2 - 4(1)(9) = 36 - 36 = 0$.',
              'Como $I = 0$ (y la parte lineal no es múltiplo de $x - 3y$), corresponde a una parábola rotada.'
            ],
            result: 'Parábola ($I = 0$)'
          },
          {
            title: 'Determinar un parámetro para que la cónica sea hipérbola',
            problem: '¿Para qué valores de $k$ la ecuación $3x^2 + 6xy + ky^2 - 12 = 0$ pertenece al género hiperbólico?',
            steps: [
              'Identificamos $A = 3$, $B = 6$ y $C = k$.',
              'Imponemos $I = B^2 - 4AC > 0$: $36 - 12k > 0$.',
              'Resolvemos: $12k < 36 \\implies k < 3$.'
            ],
            result: '$k < 3$'
          }
        ],
        tags: ['geometria-analitica', 'discriminante', 'clasificacion']
      },
      {
        id: 'rotacion-ejes-angulo',
        badge: 'Forma 2 · Rotación con cot(2θ)',
        title: 'Eliminación de $Bxy$ mediante $\\cot(2\\theta) = \\frac{A - C}{B}$',
        when: 'Cuando debes rotar la ecuación para eliminar el término cruzado, especialmente en ángulos notables ($45^\\circ, 30^\\circ, 60^\\circ$).',
        idea: 'Calcula $\\cot(2\\theta) = \\frac{A - C}{B}$ para determinar $\\theta \\in (0^\\circ, 90^\\circ)$, sustituye $x = x\'\\cos\\theta - y\'\\sin\\theta$ y $y = x\'\\sin\\theta + y\'\\cos\\theta$ y simplifica.',
        simple: 'Encuentra el ángulo $\\theta$, sustituye $x$ y $y$ por sus fórmulas con $x\'$ e $y\'$, y verás cómo todos los términos $x\'y\'$ se cancelan mágicamente.',
        steps: [
          'Calcula $\\cot(2\\theta) = \\frac{A - C}{B}$ y determina $\\theta \\in (0^\\circ, 90^\\circ)$.',
          'Escribe $x = x\'\\cos\\theta - y\'\\sin\\theta$ e $y = x\'\\sin\\theta + y\'\\cos\\theta$.',
          'Sustituye en la ecuación, verifica que el coeficiente de $x\'y\'$ se anule y simplifica a forma canónica.'
        ],
        miniExample: 'Para $xy = 4$: $A = C = 0 \\implies \\theta = 45^\\circ$, $x = \\frac{x\' - y\'}{\\sqrt{2}}$, $y = \\frac{x\' + y\'}{\\sqrt{2}} \\implies \\frac{x\'^2 - y\'^2}{2} = 4 \\implies \\frac{x\'^2}{8} - \\frac{y\'^2}{8} = 1$.',
        moreExamples: [
          {
            title: 'Rotación de $45^\\circ$ cuando $A = C$',
            problem: 'Elimina el término $xy$ de $5x^2 + 6xy + 5y^2 = 32$.',
            steps: [
              'Como $A = C = 5$, tenemos $\\cot(2\\theta) = 0 \\implies \\theta = 45^\\circ$, con $x = \\frac{x\' - y\'}{\\sqrt{2}}$ y $y = \\frac{x\' + y\'}{\\sqrt{2}}$.',
              'Notamos $x^2 + y^2 = x\'^2 + y\'^2$ y $xy = \\frac{x\'^2 - y\'^2}{2}$, luego $5(x\'^2 + y\'^2) + 3(x\'^2 - y\'^2) = 32$.',
              'Simplificamos: $8x\'^2 + 2y\'^2 = 32 \\implies \\frac{x\'^2}{4} + \\frac{y\'^2}{16} = 1$ (elipse).'
            ],
            result: '$\\frac{x\'^2}{4} + \\frac{y\'^2}{16} = 1$ ($\\theta = 45^\\circ$)'
          },
          {
            title: 'Rotación de $30^\\circ$ con radical $\\sqrt{3}$',
            problem: 'Determina el ángulo agudo de rotación para $7x^2 + 6\\sqrt{3}\\,xy + 13y^2 = 16$.',
            steps: [
              'Calculamos $\\cot(2\\theta) = \\frac{7 - 13}{6\\sqrt{3}} = \\frac{-6}{6\\sqrt{3}} = -\\frac{1}{\\sqrt{3}}$.',
              'Como $2\\theta \\in (0^\\circ, 180^\\circ)$ y la cotangente es negativa, $2\\theta = 120^\\circ$.',
              'Dividiendo entre $2$ obtenemos $\\theta = 60^\\circ$ ($\\cos 60^\\circ = \\frac{1}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$).'
            ],
            result: '$\\theta = 60^\\circ$'
          }
        ],
        tags: ['geometria-analitica', 'rotacion-de-ejes', 'conicas']
      },
      {
        id: 'identidades-angulo-mitad',
        badge: 'Forma 3 · Ángulo mitad exacto',
        title: 'Hallar $\\cos\\theta$ y $\\sin\\theta$ racionales sin calculadora',
        when: 'Cuando $\\cot(2\\theta) = \\frac{A - C}{B}$ no da un ángulo notable ($30^\\circ, 45^\\circ, 60^\\circ$), pero sí una terna pitagórica como $3$-$4$-$5$ o $7$-$24$-$25$.',
        idea: 'Dibuja el triángulo de $2\\theta$ para sacar $\\cos(2\\theta)$ con su signo correcto y aplica $\\cos\\theta = \\sqrt{\\frac{1 + \\cos(2\\theta)}{2}}$, $\\sin\\theta = \\sqrt{\\frac{1 - \\cos(2\\theta)}{2}}$.',
        simple: 'No saques decimales con $\\arctan$: usa el triángulo rectángulo de $2\\theta$ y las fórmulas de ángulo mitad para conseguir fracciones exactas como $3/5$ y $4/5$.',
        steps: [
          'Calcula $\\cot(2\\theta) = \\frac{A - C}{B}$ y la hipotenusa $h = \\sqrt{(A - C)^2 + B^2}$.',
          'Escribe $\\cos(2\\theta) = \\frac{\\operatorname{signo}(\\cot 2\\theta)\\,|A - C|}{h}$ (o más simple: con el mismo signo que $\\cot(2\\theta)$).',
          'Aplica $\\cos\\theta = \\sqrt{\\frac{1 + \\cos(2\\theta)}{2}}$ y $\\sin\\theta = \\sqrt{\\frac{1 - \\cos(2\\theta)}{2}}$ (ambos positivos pues $\\theta \\in (0, \\frac{\\pi}{2})$).'
        ],
        miniExample: 'Si $\\cot(2\\theta) = \\frac{7}{24}$: hipotenusa $25$, $\\cos(2\\theta) = \\frac{7}{25} \\implies \\cos\\theta = \\sqrt{\\frac{32}{50}} = \\frac{4}{5}$, $\\sin\\theta = \\sqrt{\\frac{18}{50}} = \\frac{3}{5}$.',
        moreExamples: [
          {
            title: 'Terna pitagórica con $\\cot(2\\theta)$ negativo',
            problem: 'Halla los valores exactos de $\\cos\\theta$ y $\\sin\\theta$ si $\\cot(2\\theta) = -\\frac{7}{24}$.',
            steps: [
              'La hipotenusa es $\\sqrt{7^2 + 24^2} = 25$; como $\\cot(2\\theta) < 0$, resulta $\\cos(2\\theta) = -\\frac{7}{25}$.',
              'Aplicamos ángulo mitad: $\\cos\\theta = \\sqrt{\\frac{1 - 7/25}{2}} = \\sqrt{\\frac{9}{25}} = \\frac{3}{5}$.',
              'Análogamente, $\\sin\\theta = \\sqrt{\\frac{1 + 7/25}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.'
            ],
            result: '$\\cos\\theta = \\frac{3}{5}$, $\\sin\\theta = \\frac{4}{5}$'
          },
          {
            title: 'Caso con terna $3$-$4$-$5$ produciendo radicales simples',
            problem: 'Determina $\\cos\\theta$ y $\\sin\\theta$ cuando $\\cot(2\\theta) = \\frac{3}{4}$.',
            steps: [
              'Hipotenusa $\\sqrt{3^2 + 4^2} = 5$, luego $\\cos(2\\theta) = \\frac{3}{5}$.',
              '$\\cos\\theta = \\sqrt{\\frac{1 + 3/5}{2}} = \\sqrt{\\frac{4}{5}} = \\frac{2}{\\sqrt{5}}$.',
              '$\\sin\\theta = \\sqrt{\\frac{1 - 3/5}{2}} = \\sqrt{\\frac{1}{5}} = \\frac{1}{\\sqrt{5}}$.'
            ],
            result: '$\\cos\\theta = \\frac{2}{\\sqrt{5}}$, $\\sin\\theta = \\frac{1}{\\sqrt{5}}$'
          }
        ],
        tags: ['geometria-analitica', 'angulo-mitad', 'rotacion-de-ejes']
      },
      {
        id: 'invariantes-rotacion-traslacion',
        badge: 'Forma 4 · Invariantes y degeneradas',
        title: 'Cálculo directo de $A\'$ y $C\'$ con invariantes y prueba $\\Delta = 0$',
        when: 'Para hallar la forma diagonal $A\'x\'^2 + C\'y\'^2 + F = 0$ sin expandir sustituciones largas, o para comprobar si una cónica es degenerada.',
        idea: 'Usa $A\' + C\' = A + C$ y $A\' - C\' = \\frac{B}{\\sin(2\\theta)} = \\operatorname{signo}(B)\\sqrt{(A - C)^2 + B^2}$ para hallar $A\'$ y $C\'$ al instante, y evalúa $\\Delta$ para descartar degeneración.',
        simple: 'Si no hay términos lineales ($D = E = 0$), los invariantes te dan $A\'$ y $C\'$ en 10 segundos sumando y restando dos números.',
        steps: [
          'Calcula $S = A + C$ y $R = \\sqrt{(A - C)^2 + B^2}$.',
          'Asigna el signo de $B$ a $R$: $A\' + C\' = S$ y $A\' - C\' = \\operatorname{signo}(B) \\cdot R$.',
          'Resuelve el sistema $2 \\times 2$ para $A\'$ y $C\'$, y verifica que $A\'C\' = AC - \\frac{B^2}{4}$.'
        ],
        miniExample: 'Para $11x^2 + 24xy + 4y^2 = 20$: $A + C = 15$, $R = \\sqrt{7^2 + 24^2} = 25$ ($B > 0$), luego $A\' = \\frac{15 + 25}{2} = 20$ y $C\' = \\frac{15 - 25}{2} = -5 \\implies 20x\'^2 - 5y\'^2 = 20$.',
        moreExamples: [
          {
            title: 'Diagonalización relámpago de una elipse rotada',
            problem: 'Halla $A\'$ y $C\'$ para $13x^2 - 10xy + 13y^2 = 72$ usando invariantes.',
            steps: [
              'Calculamos $A + C = 26$ y $R = \\sqrt{(13 - 13)^2 + (-10)^2} = 10$.',
              'Como $B = -10 < 0$, tomamos $A\' - C\' = -10$.',
              'Sumando y restando con $A\' + C\' = 26$: $A\' = 8$ y $C\' = 18$, quedando $8x\'^2 + 18y\'^2 = 72 \\implies \\frac{x\'^2}{9} + \\frac{y\'^2}{4} = 1$.'
            ],
            result: '$\\frac{x\'^2}{9} + \\frac{y\'^2}{4} = 1$'
          },
          {
            title: 'Detectar un par de rectas mediante el determinante $\\Delta$',
            problem: 'Comprueba con $\\Delta$ que $x^2 - 4xy + 3y^2 = 0$ es una hipérbola degenerada.',
            steps: [
              'Aquí $A = 1, B/2 = -2, C = 3$ y $D = E = F = 0$, luego toda la tercera fila y columna de $\\Delta$ es cero.',
              'Por lo tanto $\\Delta = 0$, confirmando que la cónica es degenerada (aunque $I = 16 - 12 = 4 > 0$).',
              'Factorizando: $(x - y)(x - 3y) = 0$, un par de rectas que se cortan en el origen.'
            ],
            result: 'Degenerada ($\\Delta = 0$): rectas $x - y = 0$ y $x - 3y = 0$'
          }
        ],
        tags: ['geometria-analitica', 'invariantes', 'degeneradas']
      },
      {
        id: 'traslacion-y-rotacion-combinada',
        badge: 'Forma 5 · Rotación + Traslación',
        title: 'Reducción completa cuando existen $Bxy$, $Dx$ y $Ey$',
        when: 'Cuando la ecuación general tiene término cruzado $Bxy$ y además términos lineales $Dx + Ey$.',
        idea: 'En cónicas con centro ($I \\neq 0$), halla primero el centro resolviendo el sistema $2Ax + By + D = 0$, $Bx + 2Cy + E = 0$, traslada al centro y luego rota. Alternativamente, rota primero y completa cuadrados después.',
        simple: 'Si la cónica tiene centro (elipse o hipérbola), encuentra ese centro primero para borrar $Dx$ y $Ey$, y luego solo te queda una rotación limpia; en parábolas, rota primero y completa cuadrados al final.',
        steps: [
          'Evalúa $I = B^2 - 4AC$. Si $I \\neq 0$, resuelve el sistema del centro $2Ah + Bk + D = 0$ y $Bh + 2Ck + E = 0$.',
          'Traslada con $x = u + h$, $y = v + k$ (el nuevo término constante es $F_1 = \\frac{Dh + Ek}{2} + F$) para eliminar los términos lineales.',
          'Aplica rotación (o invariantes) a $Au^2 + Buv + Cv^2 + F_1 = 0$ para llegar a la forma canónica final.'
        ],
        miniExample: 'En $5x^2 + 6xy + 5y^2 - 16x - 16y + 16 = 0$: centro $10h + 6k = 16, 6h + 10k = 16 \\implies h = k = 1$, $F_1 = \\frac{-16 - 16}{2} + 16 = 0$ (punto único $(1, 1)$).',
        moreExamples: [
          {
            title: 'Traslación al centro y rotación de una elipse completa',
            problem: 'Reduce $5x^2 + 6xy + 5y^2 - 16x - 16y - 16 = 0$ a su forma canónica.',
            steps: [
              'Sistema del centro: $10h + 6k = 16$ y $6h + 10k = 16 \\implies h = 1, k = 1$.',
              'Nuevo término constante: $F_1 = \\frac{-16(1) - 16(1)}{2} - 16 = -32$, quedando $5u^2 + 6uv + 5v^2 = 32$.',
              'Rotando $45^\\circ$ ($A\' = 8, C\' = 2$): $8x\'^2 + 2y\'^2 = 32 \\implies \\frac{x\'^2}{4} + \\frac{y\'^2}{16} = 1$ (elipse de semiejes $4$ y $2$).'
            ],
            result: '$\\frac{x\'^2}{4} + \\frac{y\'^2}{16} = 1$ centrada en $(1, 1)$ y rotada $45^\\circ$'
          },
          {
            title: 'Parábola rotada con términos lineales (rotar primero, TCP después)',
            problem: 'Reduce $x^2 - 2xy + y^2 - 4\\sqrt{2}\\,x - 4\\sqrt{2}\\,y = 0$.',
            steps: [
              'Como $I = (-2)^2 - 4(1)(1) = 0$ y $A = C = 1$, rotamos $\\theta = 45^\\circ$: $x = \\frac{x\' - y\'}{\\sqrt{2}}$, $y = \\frac{x\' + y\'}{\\sqrt{2}}$.',
              'Notemos que $x - y = -\\sqrt{2}\\,y\'$ y $x + y = \\sqrt{2}\\,x\'$, por lo que $(x - y)^2 - 4\\sqrt{2}(x + y) = 0$ se convierte en $2y\'^2 - 8x\' = 0$.',
              'Dividiendo entre $2$ queda la parábola canónica $y\'^2 = 4x\'$ ($p = 1$).'
            ],
            result: '$y\'^2 = 4x\'$ ($\\theta = 45^\\circ$)'
          }
        ],
        tags: ['geometria-analitica', 'traslacion', 'rotacion-de-ejes']
      }
    ],
    examples: [
      {
        title: 'Rotación de $45^\\circ$ de una elipse centrada en el origen',
        difficulty: 'basico',
        problem: 'Identifica y reduce a forma canónica la cónica $5x^2 - 6xy + 5y^2 = 32$ mediante una rotación de ejes adecuada, indicando el ángulo $\\theta$ y los semiejes $a$ y $b$.',
        simple: 'Primero confirmamos con $B^2 - 4AC = -64 < 0$ que es una elipse. Como $A = C = 5$, el ángulo es automáticamente $45^\\circ$; sustituimos $x$ e $y$ y simplificamos hasta ver $\\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1$.',
        methodId: 'rotacion-ejes-angulo',
        steps: [
          {
            title: 'Clasificar la cónica con el discriminante I = B² - 4AC',
            math: 'A = 5,\\; B = -6,\\; C = 5 \\implies I = (-6)^2 - 4(5)(5) = 36 - 100 = -64 < 0',
            reason: 'Al ser I < 0, la ecuación corresponde al género elíptico.'
          },
          {
            title: 'Determinar el ángulo de rotación θ y las fórmulas de transformación',
            math: '\\cot(2\\theta) = \\frac{5 - 5}{-6} = 0 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ \\implies x = \\frac{x\' - y\'}{\\sqrt{2}},\\; y = \\frac{x\' + y\'}{\\sqrt{2}}',
            reason: 'Siempre que A = C con B ≠ 0, la rotación que elimina Bxy es exactamente de 45°.'
          },
          {
            title: 'Sustituir en la ecuación aprovechando x² + y² = x\'² + y\'² y xy = (x\'² - y\'²)/2',
            math: '5(x\'^2 + y\'^2) - 6\\left(\\frac{x\'^2 - y\'^2}{2}\\right) = 32 \\implies 5x\'^2 + 5y\'^2 - 3x\'^2 + 3y\'^2 = 32 \\implies 2x\'^2 + 8y\'^2 = 32',
            reason: 'El término cruzado x\'y\' se elimina por completo.'
          },
          {
            title: 'Dividir entre 32 para escribir la forma canónica y leer los semiejes',
            math: '\\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1 \\implies a = 4, \\quad b = 2, \\quad c = \\sqrt{16 - 4} = 2\\sqrt{3}',
            reason: 'Se trata de una elipse centrada en el origen con eje mayor sobre la recta y = x (ángulo 45°).'
          }
        ],
        finalAnswer: 'Elipse rotada $\\theta = 45^\\circ$: $\\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1$ ($a = 4$, $b = 2$)',
        alternativeMethods: [
          {
            methodId: 'invariantes-rotacion-traslacion',
            badge: 'Método 2 · Invariantes $A\' + C\'$ y $A\' - C\'$',
            title: 'Hallar $A\'$ y $C\'$ sin realizar la sustitución algebraica',
            when: 'Método ultrarrápido cuando $D = E = 0$.',
            simple: 'Sumamos $A + C = 10$ y tomamos $A\' - C\' = -\\sqrt{0 + 36} = -6$; en dos segundos salen $A\' = 2$ y $C\' = 8$.',
            steps: [
              'Traza invariante: $A\' + C\' = 5 + 5 = 10$.',
              'Diferencia con el signo de $B = -6 < 0$: $A\' - C\' = -\\sqrt{(5 - 5)^2 + (-6)^2} = -6$.',
              'Sumando: $2A\' = 4 \\implies A\' = 2$ y $C\' = 8$, resultando $2x\'^2 + 8y\'^2 = 32 \\implies \\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1$.'
            ],
            result: '$\\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1$'
          },
          {
            methodId: 'clasificacion-discriminante',
            badge: 'Método 3 · Factorización simétrica en $(x + y)$ y $(x - y)$',
            title: 'Reescribir directamente en términos de $u = x + y$ y $v = x - y$',
            when: 'Siempre que $A = C$, escribir la ecuación con $(x + y)^2$ y $(x - y)^2$ evita raíces.',
            simple: 'Como $(x + y)^2 = x^2 + 2xy + y^2$ y $(x - y)^2 = x^2 - 2xy + y^2$, combinamos ambos cuadrados para fabricar $5x^2 - 6xy + 5y^2$.',
            steps: [
              'Probamos $p(x + y)^2 + q(x - y)^2 = (p + q)(x^2 + y^2) + 2(p - q)xy$.',
              'Igualando: $p + q = 5$ y $2(p - q) = -6 \\implies p - q = -3$, de donde $p = 1$ y $q = 4$.',
              'Queda $(x + y)^2 + 4(x - y)^2 = 32$. Con la rotación de $+45^\\circ$ ($x\' = \\frac{x + y}{\\sqrt{2}}$ y $y\' = \\frac{-x + y}{\\sqrt{2}}$), tenemos $(x + y)^2 = 2x\'^2$ y $(x - y)^2 = 2y\'^2$, obteniendo $2x\'^2 + 8y\'^2 = 32 \\implies \\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1$.'
            ],
            result: '$\\frac{x\'^2}{16} + \\frac{y\'^2}{4} = 1$'
          }
        ]
      },
      {
        title: 'Rotación con ángulo no notable usando terna pitagórica $7$-$24$-$25$',
        difficulty: 'avanzado',
        problem: 'Elimina el término $xy$ de la ecuación $11x^2 + 24xy + 4y^2 = 20$ utilizando identidades de ángulo mitad exactas (sin decimales), identifica la cónica y escribe su forma canónica.',
        simple: 'Calculamos $\\cot(2\\theta) = 7/24$, sacamos $\\cos(2\\theta) = 7/25$ con la terna $7$-$24$-$25$, aplicamos ángulo mitad para obtener $\\cos\\theta = 4/5$ y $\\sin\\theta = 3/5$, y sustituimos.',
        methodId: 'identidades-angulo-mitad',
        steps: [
          {
            title: 'Evaluar el discriminante y calcular cot(2θ)',
            math: 'I = 24^2 - 4(11)(4) = 576 - 176 = 400 > 0 \\text{ (hipérbola)} \\quad ; \\quad \\cot(2\\theta) = \\frac{11 - 4}{24} = \\frac{7}{24}',
            reason: 'I > 0 confirma que es una hipérbola y cot(2θ) = 7/24 forma una terna pitagórica exacta.'
          },
          {
            title: 'Obtener cos(2θ) y los valores exactos de cos θ y sen θ por ángulo mitad',
            math: '\\cos(2\\theta) = \\frac{7}{25} \\implies \\cos\\theta = \\sqrt{\\frac{1 + 7/25}{2}} = \\frac{4}{5}, \\quad \\sin\\theta = \\sqrt{\\frac{1 - 7/25}{2}} = \\frac{3}{5}',
            reason: 'Como 2θ está en el primer cuadrante, cos(2θ) > 0 y tanto cos θ como sen θ son racionales exactos.'
          },
          {
            title: 'Sustituir x = (4x\' - 3y\')/5 y y = (3x\' + 4y\')/5 en la ecuación',
            math: '\\frac{11(16x\'^2 - 24x\'y\' + 9y\'^2) + 24(12x\'^2 + 7x\'y\' - 12y\'^2) + 4(9x\'^2 + 24x\'y\' + 16y\'^2)}{25} = 20',
            reason: 'Agrupamos los coeficientes de x\'², x\'y\' e y\'² sobre el denominador común 25.'
          },
          {
            title: 'Simplificar cada coeficiente y llevar a forma canónica',
            math: '\\frac{(176 + 288 + 36)x\'^2 + (-264 + 168 + 96)x\'y\' + (99 - 288 + 64)y\'^2}{25} = 20 \\implies \\frac{500x\'^2 - 125y\'^2}{25} = 20 \\implies 20x\'^2 - 5y\'^2 = 20 \\implies x\'^2 - \\frac{y\'^2}{4} = 1',
            reason: 'El coeficiente de x\'y\' resulta -264 + 168 + 96 = 0, verificando la exactitud de la rotación.'
          }
        ],
        finalAnswer: 'Hipérbola canónica $x\'^2 - \\frac{y\'^2}{4} = 1$ ($a = 1, b = 2$) con $\\cos\\theta = \\frac{4}{5}$, $\\sin\\theta = \\frac{3}{5}$',
        alternativeMethods: [
          {
            methodId: 'invariantes-rotacion-traslacion',
            badge: 'Método 2 · Atajo por invariantes $A\' + C\'$ y $A\' - C\'$',
            title: 'Hallar $A\' = 20$ y $C\' = -5$ en tres pasos',
            when: 'Evita expandir los tres trinomios al cuadrado cuando solo buscas la ecuación canónica.',
            simple: 'Sumamos $11 + 4 = 15$ y la hipotenusa pitagórica da $25$; resolviendo suma $15$ y diferencia $+25$ salen $20$ y $-5$ de inmediato.',
            steps: [
              'Traza invariante: $A\' + C\' = 11 + 4 = 15$.',
              'Como $B = 24 > 0$, $A\' - C\' = +\\sqrt{(11 - 4)^2 + 24^2} = +25$.',
              'Resolviendo: $A\' = \\frac{15 + 25}{2} = 20$ y $C\' = \\frac{15 - 25}{2} = -5$, dando $20x\'^2 - 5y\'^2 = 20 \\implies x\'^2 - \\frac{y\'^2}{4} = 1$.'
            ],
            result: '$x\'^2 - \\frac{y\'^2}{4} = 1$'
          },
          {
            methodId: 'clasificacion-discriminante',
            badge: 'Método 3 · Verificación mediante el invariante $B^2 - 4AC$',
            title: 'Comprobar que $-4A\'C\'$ coincide con el discriminante original $400$',
            when: 'Chequeo de seguridad obligatorio tras cualquier rotación.',
            simple: 'Si tu rotación está bien hecha, $-4A\'C\'$ tiene que devolver exactamente el mismo $400$ que calculaste al principio.',
            steps: [
              'Discriminante original: $I = 24^2 - 4(11)(4) = 576 - 176 = 400$.',
              'Discriminante rotado: $I\' = 0^2 - 4(20)(-5) = +400$.',
              'Traza rotada: $A\' + C\' = 20 + (-5) = 15 = 11 + 4$. Ambos invariantes coinciden exactamente.'
            ],
            result: 'Verificado: $I\' = I = 400$ y $T\' = T = 15$'
          }
        ]
      },
      {
        title: 'Rotación completa de una parábola inclinada con términos lineales',
        difficulty: 'avanzado',
        problem: 'Identifica y reduce a forma ordinaria la cónica $9x^2 - 24xy + 16y^2 - 40x - 30y = 0$, indicando su vértice en el sistema rotado y el parámetro focal $p$.',
        simple: 'Notamos que $9x^2 - 24xy + 16y^2 = (3x - 4y)^2$ ($I = 0$, parábola). Rotamos con la terna $3$-$4$-$5$ para convertir $3x - 4y$ en una sola variable $-5y\'$ y $4x + 3y$ en $5x\'$.',
        methodId: 'traslacion-y-rotacion-combinada',
        steps: [
          {
            title: 'Verificar el discriminante y hallar el ángulo de rotación con ángulo mitad',
            math: 'I = (-24)^2 - 4(9)(16) = 576 - 576 = 0 \\text{ (parábola)} \\quad ; \\quad \\cot(2\\theta) = \\frac{9 - 16}{-24} = \\frac{7}{24}',
            reason: 'Con cot(2θ) = 7/24 obtenemos cos(2θ) = 7/25, cos θ = 4/5 y sen θ = 3/5.'
          },
          {
            title: 'Expresar las combinaciones lineales (3x - 4y) y (4x + 3y) en coordenadas rotadas',
            math: 'x = \\frac{4x\' - 3y\'}{5},\\; y = \\frac{3x\' + 4y\'}{5} \\implies 3x - 4y = -5y\', \\quad 4x + 3y = 5x\'',
            reason: 'Observar que la parte cuadrática es (3x - 4y)² y la lineal es -10(4x + 3y) simplifica radicalmente el álgebra.'
          },
          {
            title: 'Sustituir en la ecuación original y simplificar',
            math: '(3x - 4y)^2 - 10(4x + 3y) = 0 \\implies (-5y\')^2 - 10(5x\') = 0 \\implies 25y\'^2 - 50x\' = 0',
            reason: 'Todos los términos cruzados desaparecen y queda una ecuación parabólica directa.'
          },
          {
            title: 'Dividir entre 25 para obtener la forma canónica y leer vértice y parámetro p',
            math: 'y\'^2 = 2x\' \\implies V\'(0, 0), \\quad 4p = 2 \\implies p = \\frac{1}{2}, \\quad LR = 2',
            reason: 'La curva es una parábola con vértice en el origen, eje focal sobre 3x - 4y = 0 y p = 1/2.'
          }
        ],
        finalAnswer: 'Parábola $y\'^2 = 2x\'$ ($V\'(0, 0)$, $p = \\frac{1}{2}$) con $\\cos\\theta = \\frac{4}{5}$, $\\sin\\theta = \\frac{3}{5}$',
        alternativeMethods: [
          {
            methodId: 'identidades-angulo-mitad',
            badge: 'Método 2 · Sustitución término a término de $(x, y)$',
            title: 'Verificar expandiendo los cinco términos con $\\cos\\theta = \\frac{4}{5}, \\sin\\theta = \\frac{3}{5}$',
            when: 'Procedimiento sistemático que sirve incluso cuando no detectas el cuadrado perfecto a simple vista.',
            simple: 'Reemplazamos $x$ e $y$ en cada término; $A\' = 0, C\' = 25$ y la parte lineal da $-50x\'$.',
            steps: [
              'Por invariantes: $A\' + C\' = 25$ y $A\' - C\' = -\\sqrt{(-7)^2 + (-24)^2} = -25$, luego $A\' = 0$ y $C\' = 25$.',
              'Parte lineal: $-40\\left(\\frac{4x\' - 3y\'}{5}\\right) - 30\\left(\\frac{3x\' + 4y\'}{5}\\right) = (-32 - 18)x\' + (24 - 24)y\' = -50x\'$.',
              'Uniendo ambas partes: $25y\'^2 - 50x\' = 0 \\implies y\'^2 = 2x\'$.'
            ],
            result: '$y\'^2 = 2x\'$'
          },
          {
            methodId: 'rotacion-ejes-angulo',
            badge: 'Método 3 · Lectura geométrica del eje focal y de la tangente en el vértice',
            title: 'Identificar la recta eje $3x - 4y = 0$ y la tangente $4x + 3y = 0$ directamente',
            when: 'Permite graficar la parábola rotada en el plano original $(x, y)$ al instante.',
            simple: 'Como $(3x - 4y)^2 = 10(4x + 3y)$, el eje de simetría es $3x - 4y = 0$ y la recta perpendicular en el vértice es $4x + 3y = 0$.',
            steps: [
              'Dividiendo ambos lados por $5^2 = 25$: $\\left(\\frac{3x - 4y}{5}\\right)^2 = 2\\left(\\frac{4x + 3y}{5}\\right)$.',
              'Notamos que $\\frac{|3x - 4y|}{5}$ es la distancia a la recta eje $3x - 4y = 0$, y $\\frac{4x + 3y}{5}$ es la distancia dirigida a la recta perpendicular $4x + 3y = 0$.',
              'De inmediato se lee que la parábola tiene vértice en el cruce $(0, 0)$ y $4p = 2 \\implies p = \\frac{1}{2}$.'
            ],
            result: '$y\'^2 = 2x\'$, eje $3x - 4y = 0$'
          }
        ]
      },
      {
        title: 'Clasificación completa y análisis de degeneración mediante el determinante $\\Delta$',
        difficulty: 'intermedio',
        problem: 'Determina el valor de $F$ para que la ecuación $2x^2 + 5xy + 2y^2 - 3x - 3y + F = 0$ represente una hipérbola degenerada (un par de rectas secantes), y factorízala para hallar dichas rectas.',
        simple: 'Primero confirmamos $B^2 - 4AC = 9 > 0$ (género hiperbólico). Luego igualamos a cero el determinante $3 \\times 3$ de la cónica para despejar $F = 1$ y factorizamos el polinomio en dos rectas.',
        methodId: 'invariantes-rotacion-traslacion',
        steps: [
          {
            title: 'Evaluar el discriminante I = B² - 4AC para conocer el género',
            math: 'A = 2,\\; B = 5,\\; C = 2 \\implies I = 5^2 - 4(2)(2) = 25 - 16 = 9 > 0',
            reason: 'Al ser I > 0, el caso degenerado corresponde a un par de rectas secantes.'
          },
          {
            title: 'Plantear la condición de degeneración Δ = 0 con la matriz simétrica 3 × 3',
            math: '\\Delta = \\begin{vmatrix} 2 & \\frac{5}{2} & -\\frac{3}{2} \\\\ \\frac{5}{2} & 2 & -\\frac{3}{2} \\\\ -\\frac{3}{2} & -\\frac{3}{2} & F \\end{vmatrix} = 0',
            reason: 'Una cónica es degenerada si y solo si su determinante 3 × 3 es nulo.'
          },
          {
            title: 'Desarrollar el determinante y despejar F',
            math: '2\\left(2F - \\frac{9}{4}\\right) - \\frac{5}{2}\\left(\\frac{5}{2}F - \\frac{9}{4}\\right) - \\frac{3}{2}\\left(-\\frac{15}{4} + 3\\right) = 0 \\implies -\\frac{9}{4}F + \\frac{9}{4} = 0 \\implies F = 1',
            reason: 'Simplificando fracciones: (4 - 25/4)F + (-9/2 + 45/8 + 9/8) = (-9/4)F + 9/4 = 0.'
          },
          {
            title: 'Factorizar 2x² + 5xy + 2y² - 3x - 3y + 1 = 0 en dos factores lineales',
            math: '(2x + y - 1)(x + 2y - 1) = 0 \\implies L_1:\\; 2x + y - 1 = 0, \\quad L_2:\\; x + 2y - 1 = 0',
            reason: 'Comprobación: (2x + y)(x + 2y) = 2x² + 5xy + 2y², y los términos lineales dan -2x - y - x - 2y = -3x - 3y.'
          }
        ],
        finalAnswer: '$F = 1$; par de rectas secantes $2x + y - 1 = 0$ y $x + 2y - 1 = 0$',
        alternativeMethods: [
          {
            methodId: 'traslacion-y-rotacion-combinada',
            badge: 'Método 2 · Trasladar al centro e imponer $F_1 = 0$',
            title: 'Hallar el centro $(h, k)$ y exigir que el nuevo término constante sea $0$',
            when: 'Evita calcular un determinante $3 \\times 3$ con fracciones.',
            simple: 'Un par de rectas secantes se corta justo en el centro $(h, k)$; al trasladar allí, la constante tiene que anularse.',
            steps: [
              'Sistema del centro: $4h + 5k - 3 = 0$ y $5h + 4k - 3 = 0 \\implies h = \\frac{1}{3},\\; k = \\frac{1}{3}$.',
              'El término constante trasladado es $F_1 = \\frac{Dh + Ek}{2} + F = \\frac{-3(1/3) - 3(1/3)}{2} + F = -1 + F$.',
              'Para que degenere en dos rectas secantes imponemos $F_1 = 0 \\implies F = 1$.'
            ],
            result: '$F = 1$'
          },
          {
            methodId: 'clasificacion-discriminante',
            badge: 'Método 3 · Factorización directa por aspa doble',
            title: 'Factorizar $2x^2 + 5xy + 2y^2 = (2x + y)(x + 2y)$ y ajustar constantes $p, q$',
            when: 'El método más corto cuando la parte cuadrática factoriza fácilmente en enteros.',
            simple: 'Escribimos $(2x + y + p)(x + 2y + q)$ e igualamos los coeficientes de $x$ e $y$ para descubrir $p = -1$ y $q = -1$.',
            steps: [
              'Planteamos $(2x + y + p)(x + 2y + q) = 2x^2 + 5xy + 2y^2 + (p + 2q)x + (2p + q)y + pq$.',
              'Igualando con $-3x - 3y$: $p + 2q = -3$ y $2p + q = -3 \\implies p = -1$ y $q = -1$.',
              'Por tanto $F = pq = (-1)(-1) = 1$ y las rectas son $2x + y - 1 = 0$ y $x + 2y - 1 = 0$.'
            ],
            result: '$F = 1$; $(2x + y - 1)(x + 2y - 1) = 0$'
          }
        ]
      }
    ],
    commonMistakes: [
      {
        title: 'Equivocar el signo de $\\cos(2\\theta)$ en las identidades de ángulo mitad',
        wrong: 'Si $\\cot(2\\theta) = -\\frac{7}{24}$, tomar $\\cos(2\\theta) = +\\frac{7}{25}$ olvidando el signo negativo.',
        right: 'Como $2\\theta \\in (0^\\circ, 180^\\circ)$, $\\sin(2\\theta)$ es siempre positivo, por lo que $\\cos(2\\theta)$ tiene SIEMPRE el mismo signo que $\\cot(2\\theta)$: aquí $\\cos(2\\theta) = -\\frac{7}{25}$.',
        advice: 'Un error en el signo de $\\cos(2\\theta)$ intercambia $\\cos\\theta$ y $\\sin\\theta$, haciendo que el término $x\'y\'$ no se cancele.',
        explanation: 'Un error en el signo de $\\cos(2\\theta)$ intercambia $\\cos\\theta$ y $\\sin\\theta$, haciendo que el término $x\'y\'$ no se cancele.',
        simple: 'Si $\\cot(2\\theta)$ sale negativo, $2\\theta$ está en el segundo cuadrante y $\\cos(2\\theta)$ también debe ser negativo.',
        methodId: 'identidades-angulo-mitad'
      },
      {
        title: 'Invertir los signos en las ecuaciones de rotación de ejes',
        wrong: 'Escribir $x = x\'\\cos\\theta + y\'\\sin\\theta$ y $y = x\'\\sin\\theta - y\'\\cos\\theta$.',
        right: 'Usar $x = x\'\\cos\\theta - y\'\\sin\\theta$ e $y = x\'\\sin\\theta + y\'\\cos\\theta$ (para rotación antihoraria de ángulo $\\theta$).',
        advice: 'Verifica siempre con $\\theta = 90^\\circ$: el eje $x\'$ coincide con el eje $+y$ ($x = 0, y = x\'$), lo cual solo ocurre con el signo $-$ en $x$ y $+$ en $y$.',
        explanation: 'Verifica siempre con $\\theta = 90^\\circ$: el eje $x\'$ coincide con el eje $+y$ ($x = 0, y = x\'$), lo cual solo ocurre con el signo $-$ en $x$ y $+$ en $y$.',
        simple: 'Prueba mental rápida con $\\theta = 90^\\circ$: el nuevo punto $(1, 0)$ rotado $90^\\circ$ debe caer en $(0, 1)$, lo que confirma $x = -y\'$ y $y = x\'$.',
        methodId: 'rotacion-ejes-angulo'
      },
      {
        title: 'Concluir que $I < 0$ garantiza siempre una elipse real no degenerada',
        wrong: 'Afirmar sin revisar que $x^2 + xy + y^2 + 5 = 0$ es una elipse real solo porque $I = 1 - 4 = -3 < 0$.',
        right: 'Comprobar tras completar/rotar (o con $\\Delta$) si existen soluciones reales: aquí $x^2 + xy + y^2 + 5 = (x + \\frac{y}{2})^2 + \\frac{3}{4}y^2 + 5 \\ge 5 > 0$ no tiene puntos reales.',
        advice: 'El discriminante $B^2 - 4AC$ determina el género de la cónica, pero los casos degenerados o imaginarios dependen de los términos $D, E, F$.',
        explanation: 'El discriminante $B^2 - 4AC$ determina el género de la cónica, pero los casos degenerados o imaginarios dependen de los términos $D, E, F$.',
        simple: 'El discriminante te dice la familia, pero no olvides comprobar al final que la ecuación sí tenga puntos reales y no sea un punto suelto o vacía.',
        methodId: 'clasificacion-discriminante'
      }
    ],
    exercises: [
      {
        id: 'ga-6-ex1',
        level: 'basico',
        statement: 'Calcula el valor del discriminante $I = B^2 - 4AC$ para la ecuación $3x^2 - 4xy + 2y^2 - 5x + 1 = 0$.',
        answer: '-8',
        alternatives: ['-8', 'I = -8'],
        placeholder: 'Valor de B² - 4AC...',
        whyCorrect: 'Con $A = 3$, $B = -4$ y $C = 2$, obtenemos $I = (-4)^2 - 4(3)(2) = 16 - 24 = -8$ (género elíptico).',
        reviewTip: 'Recuerda que $(-4)^2 = +16$ y que $4AC = 4(3)(2) = 24$.',
        hints: [
          'Identifica $A = 3$, $B = -4$ y $C = 2$.',
          'Sustituye en $I = B^2 - 4AC$: $(-4)^2 - 4(3)(2)$.',
          'Calcula $16 - 24$.'
        ],
        solutionSteps: [
          'Leemos los coeficientes cuadráticos: $A = 3$, $B = -4$, $C = 2$.',
          'Evaluamos $I = (-4)^2 - 4(3)(2) = 16 - 24$.',
          'Obtenemos $I = -8 < 0$ (género elíptico).'
        ],
        methodId: 'clasificacion-discriminante',
        hintsByMethod: {
          'clasificacion-discriminante': [
            'Identifica $A = 3$, $B = -4$ y $C = 2$.',
            'Sustituye en $I = B^2 - 4AC$: $(-4)^2 - 4(3)(2)$.',
            'Calcula $16 - 24$.'
          ],
          'invariantes-rotacion-traslacion': [
            'Forma la matriz cuadrática $M = \\begin{pmatrix} 3 & -2 \\\\ -2 & 2 \\end{pmatrix}$.',
            'Su determinante es $\\det(M) = 3(2) - (-2)^2 = 6 - 4 = 2$.',
            'El discriminante es $I = -4\\det(M) = -8$.'
          ]
        }
      },
      {
        id: 'ga-6-ex2',
        level: 'basico',
        statement: '¿Cuál es el ángulo agudo de rotación $\\theta$ (en grados, escribe solo el número) que elimina el término $xy$ en $5x^2 + 4xy + 5y^2 = 28$?',
        answer: '45',
        alternatives: ['45', '45°'],
        placeholder: 'Ángulo en grados...',
        whyCorrect: 'Como $A = C = 5$ y $B = 4 \\neq 0$, tenemos $\\cot(2\\theta) = \\frac{5 - 5}{4} = 0 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$.',
        reviewTip: 'Siempre que $A = C$ con $B \\neq 0$, el ángulo agudo de rotación es $45^\\circ$.',
        hints: [
          'Aplica $\\cot(2\\theta) = \\frac{A - C}{B}$ con $A = 5$, $C = 5$ y $B = 4$.',
          'Obtienes $\\cot(2\\theta) = 0$, lo que en $(0^\\circ, 180^\\circ)$ implica $2\\theta = 90^\\circ$.',
          'Divide $90^\\circ$ entre $2$ para hallar $\\theta$.'
        ],
        solutionSteps: [
          'Calculamos $\\cot(2\\theta) = \\frac{5 - 5}{4} = 0$.',
          'En el intervalo $0^\\circ < 2\\theta < 180^\\circ$, $\\cot(2\\theta) = 0$ implica $2\\theta = 90^\\circ$.',
          'Por lo tanto $\\theta = 45^\\circ$.'
        ],
        methodId: 'rotacion-ejes-angulo',
        hintsByMethod: {
          'rotacion-ejes-angulo': [
            'Aplica $\\cot(2\\theta) = \\frac{A - C}{B}$ con $A = 5$, $C = 5$ y $B = 4$.',
            'Obtienes $\\cot(2\\theta) = 0$, lo que en $(0^\\circ, 180^\\circ)$ implica $2\\theta = 90^\\circ$.',
            'Divide $90^\\circ$ entre $2$ para hallar $\\theta$.'
          ],
          'identidades-angulo-mitad': [
            'Con $\\cos(2\\theta) = 0$, usa $\\cos\\theta = \\sqrt{\\frac{1 + 0}{2}} = \\frac{\\sqrt{2}}{2}$.',
            'El ángulo agudo cuyo coseno es $\\frac{\\sqrt{2}}{2}$ es $45^\\circ$.',
            'Concluye $\\theta = 45$.'
          ]
        }
      },
      {
        id: 'ga-6-ex3',
        level: 'intermedio',
        statement: 'Calcula el valor exacto de $\\cot(2\\theta)$ para eliminar el término $xy$ de la ecuación $11x^2 + 24xy + 4y^2 = 20$.',
        answer: '7/24',
        alternatives: ['7/24', '\\frac{7}{24}'],
        placeholder: 'Ej: 7/24',
        whyCorrect: 'Aplicando $\\cot(2\\theta) = \\frac{A - C}{B}$ con $A = 11$, $C = 4$ y $B = 24$, obtenemos $\\frac{11 - 4}{24} = \\frac{7}{24}$.',
        reviewTip: 'Asegúrate de usar $\\frac{A - C}{B}$ (y no $\\frac{B}{A - C}$, que corresponde a $\\tan(2\\theta)$).',
        hints: [
          'Identifica $A = 11$, $B = 24$ y $C = 4$.',
          'Recuerda la fórmula $\\cot(2\\theta) = \\frac{A - C}{B}$.',
          'Calcula $\\frac{11 - 4}{24}$.'
        ],
        solutionSteps: [
          'Leemos $A = 11$, $B = 24$ y $C = 4$.',
          'Sustituimos en $\\cot(2\\theta) = \\frac{A - C}{B} = \\frac{11 - 4}{24}$.',
          'Obtenemos $\\cot(2\\theta) = \\frac{7}{24}$.'
        ],
        methodId: 'identidades-angulo-mitad',
        hintsByMethod: {
          'identidades-angulo-mitad': [
            'Identifica $A = 11$, $B = 24$ y $C = 4$.',
            'Recuerda la fórmula $\\cot(2\\theta) = \\frac{A - C}{B}$.',
            'Calcula $\\frac{11 - 4}{24}$.'
          ],
          'rotacion-ejes-angulo': [
            'De $B\' = (C - A)\\sin(2\\theta) + B\\cos(2\\theta) = 0$, despeja $\\frac{\\cos(2\\theta)}{\\sin(2\\theta)}$.',
            'Queda $\\cot(2\\theta) = \\frac{A - C}{B}$.',
            'Sustituye $11$, $4$ y $24$ para obtener $\\frac{7}{24}$.'
          ]
        }
      },
      {
        id: 'ga-6-ex4',
        level: 'intermedio',
        statement: 'Al rotar los ejes un ángulo $\\theta = 45^\\circ$ en sentido antihorario para eliminar el término $xy$ de $x^2 + 4xy + y^2 = 6$, se obtiene $A\'x\'^2 + C\'y\'^2 = 6$. Calcula el valor exacto del coeficiente $A\'$.',
        answer: '3',
        alternatives: ['3', "A' = 3"],
        placeholder: 'Valor de A\'...',
        whyCorrect: 'Con $x = \\frac{x\' - y\'}{\\sqrt{2}}$ y $y = \\frac{x\' + y\'}{\\sqrt{2}}$: $x^2 + y^2 = x\'^2 + y\'^2$ y $4xy = 2(x\'^2 - y\'^2)$, sumando $3x\'^2 - y\'^2 = 6$, luego $A\' = 3$.',
        reviewTip: 'Con invariantes: $A\' + C\' = 2$ y $A\' - C\' = +4$ (signo de $B = 4$), de donde $A\' = 3$ y $C\' = -1$.',
        hints: [
          'Usa $x^2 + y^2 = x\'^2 + y\'^2$ y $xy = \\frac{x\'^2 - y\'^2}{2}$ para $\\theta = 45^\\circ$.',
          'Sustituye en $x^2 + 4xy + y^2$: $(x\'^2 + y\'^2) + 2(x\'^2 - y\'^2)$.',
          'Agrupa los coeficientes de $x\'^2$ para leer $A\'$.'
        ],
        solutionSteps: [
          'Para $\\theta = 45^\\circ$, $x = \\frac{x\' - y\'}{\\sqrt{2}}$ y $y = \\frac{x\' + y\'}{\\sqrt{2}}$.',
          'Calculamos $x^2 + y^2 = x\'^2 + y\'^2$ y $4xy = 4\\left(\\frac{x\'^2 - y\'^2}{2}\\right) = 2x\'^2 - 2y\'^2$.',
          'Sumamos: $3x\'^2 - y\'^2 = 6$, por lo que $A\' = 3$.'
        ],
        methodId: 'invariantes-rotacion-traslacion',
        hintsByMethod: {
          'invariantes-rotacion-traslacion': [
            'Aplica los invariantes: $A\' + C\' = A + C = 1 + 1 = 2$.',
            'Como $B = 4 > 0$, $A\' - C\' = +\\sqrt{(1 - 1)^2 + 4^2} = 4$.',
            'Suma ambas ecuaciones: $2A\' = 6 \\implies A\' = 3$.'
          ],
          'rotacion-ejes-angulo': [
            'Usa $x^2 + y^2 = x\'^2 + y\'^2$ y $xy = \\frac{x\'^2 - y\'^2}{2}$ para $\\theta = 45^\\circ$.',
            'Sustituye en $x^2 + 4xy + y^2$: $(x\'^2 + y\'^2) + 2(x\'^2 - y\'^2)$.',
            'Agrupa los coeficientes de $x\'^2$ para leer $A\' = 3$.'
          ]
        }
      },
      {
        id: 'ga-6-ex5',
        level: 'avanzado',
        statement: 'Determina el valor positivo de $k$ para que la ecuación $4x^2 + kxy + 9y^2 - 6x + 2y = 0$ represente una parábola.',
        answer: '12',
        alternatives: ['12', 'k = 12'],
        placeholder: 'Valor positivo de k...',
        whyCorrect: 'Para una parábola se requiere $I = B^2 - 4AC = 0$, es decir $k^2 - 4(4)(9) = 0 \\implies k^2 = 144 \\implies k = 12$ (tomando el valor positivo).',
        reviewTip: 'Iguala el discriminante $B^2 - 4AC$ a cero y recuerda que piden el valor positivo de $k$.',
        hints: [
          'Una parábola satisface $B^2 - 4AC = 0$.',
          'Sustituye $A = 4$, $B = k$ y $C = 9$: $k^2 - 4(4)(9) = 0$.',
          'Resuelve $k^2 = 144$ con $k > 0$.'
        ],
        solutionSteps: [
          'Identificamos $A = 4$, $B = k$ y $C = 9$.',
          'Imponemos la condición parabólica $I = B^2 - 4AC = 0 \\implies k^2 - 144 = 0$.',
          'Despejamos el valor positivo: $k = \\sqrt{144} = 12$.'
        ],
        methodId: 'clasificacion-discriminante',
        hintsByMethod: {
          'clasificacion-discriminante': [
            'Una parábola satisface $B^2 - 4AC = 0$.',
            'Sustituye $A = 4$, $B = k$ y $C = 9$: $k^2 - 4(4)(9) = 0$.',
            'Resuelve $k^2 = 144$ con $k > 0$.'
          ],
          'traslacion-y-rotacion-combinada': [
            'En toda parábola rotada, la parte cuadrática $4x^2 + kxy + 9y^2$ debe ser un trinomio cuadrado perfecto $(2x + 3y)^2$.',
            'Expande $(2x + 3y)^2 = 4x^2 + 12xy + 9y^2$.',
            'Lee directamente $k = 12$.'
          ]
        }
      },
      {
        id: 'ga-6-ex6',
        level: 'basico',
        style: 'directo',
        statement: 'Calcula el discriminante $I = B^2 - 4AC$ de la ecuación cuadrática $$2x^2 + 6xy - 3y^2 + x - 4 = 0$$',
        answer: '60',
        alternatives: ['60', 'I = 60'],
        placeholder: 'Valor de I...',
        whyCorrect: 'Con $A = 2$, $B = 6$ y $C = -3$, resulta $I = 6^2 - 4(2)(-3) = 36 + 24 = 60$.',
        reviewTip: 'Cuida el signo de $C = -3$ en $-4AC$: el producto $-4(2)(-3)$ es positivo ($+24$).',
        hints: [
          'Identifica $A = 2$ (coeficiente de $x^2$), $B = 6$ (de $xy$) y $C = -3$ (de $y^2$).',
          'Sustituye en el invariante discriminante $I = B^2 - 4AC = 6^2 - 4(2)(-3)$.',
          'Suma $36 + 24$.'
        ],
        solutionSteps: [
          'Leemos los coeficientes cuadráticos: $A = 2$, $B = 6$ y $C = -3$.',
          'Sustituimos en el discriminante: $I = B^2 - 4AC = 6^2 - 4(2)(-3) = 36 - (-24)$.',
          'Simplificamos: $I = 36 + 24 = 60$ (al ser $I > 0$, la cónica es de género hipérbola).'
        ],
        methodId: 'clasificacion-discriminante',
        hintsByMethod: {
          'clasificacion-discriminante': [
            'Identifica $A = 2$, $B = 6$ y $C = -3$.',
            'Evalúa $I = 6^2 - 4(2)(-3)$.',
            'Calcula $36 + 24 = 60$.'
          ],
          'invariantes-rotacion-traslacion': [
            'El discriminante $I = B^2 - 4AC$ depende únicamente de la forma cuadrática $2x^2 + 6xy - 3y^2$.',
            'Calcula el determinante de la matriz simétrica $\\begin{pmatrix} 2 & 3 \\\\ 3 & -3 \\end{pmatrix}$: $-6 - 9 = -15$.',
            'Multiplica por $-4$: $I = -4(-15) = 60$.'
          ]
        }
      },
      {
        id: 'ga-6-ex7',
        level: 'intermedio',
        style: 'directo',
        statement: 'Para eliminar el término $xy$ de $16x^2 + 24xy + 9y^2 - 10x = 0$ mediante una rotación aguda $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$, calcula el valor exacto de $\\cos\\theta$.',
        answer: '4/5',
        alternatives: ['4/5', '0.8'],
        placeholder: 'Ej: 4/5 o 0.8',
        whyCorrect: 'Se tiene $\\cot(2\\theta) = \\frac{16 - 9}{24} = \\frac{7}{24}$, luego $\\cos(2\\theta) = \\frac{7}{25}$ y $\\cos\\theta = \\sqrt{\\frac{1 + 7/25}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.',
        reviewTip: 'A partir de $\\cot(2\\theta) = \\frac{A - C}{B}$ construye el triángulo rectángulo para hallar $\\cos(2\\theta)$ y aplica $\\cos\\theta = \\sqrt{\\frac{1 + \\cos(2\\theta)}{2}}$.',
        hints: [
          'Calcula $\\cot(2\\theta) = \\frac{A - C}{B} = \\frac{16 - 9}{24} = \\frac{7}{24}$.',
          'En el triángulo rectángulo de catetos $7$ y $24$, la hipotenusa es $\\sqrt{7^2 + 24^2} = 25$, así que $\\cos(2\\theta) = \\frac{7}{25}$.',
          'Aplica la identidad de ángulo mitad $\\cos\\theta = \\sqrt{\\frac{1 + \\cos(2\\theta)}{2}}$.'
        ],
        solutionSteps: [
          'Calculamos $\\cot(2\\theta) = \\frac{A - C}{B} = \\frac{16 - 9}{24} = \\frac{7}{24}$.',
          'Como $2\\theta \\in (0, \\frac{\\pi}{2})$, con la terna pitagórica $(7, 24, 25)$ obtenemos $\\cos(2\\theta) = \\frac{7}{25}$.',
          'Aplicamos ángulo mitad: $\\cos\\theta = \\sqrt{\\frac{1 + 7/25}{2}} = \\sqrt{\\frac{32/25}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.'
        ],
        methodId: 'identidades-angulo-mitad',
        hintsByMethod: {
          'identidades-angulo-mitad': [
            'Halla $\\cot(2\\theta) = \\frac{16 - 9}{24} = \\frac{7}{24}$.',
            'Deduce $\\cos(2\\theta) = \\frac{7}{\\sqrt{7^2 + 24^2}} = \\frac{7}{25}$.',
            'Sustituye en $\\cos\\theta = \\sqrt{\\frac{1 + 7/25}{2}} = \\frac{4}{5}$.'
          ],
          'rotacion-ejes-angulo': [
            'Nota que $16x^2 + 24xy + 9y^2 = (4x + 3y)^2$, cuyo vector director unitario es $\\left(\\frac{4}{5}, \\frac{3}{5}\\right)$.',
            'Al alinear el eje $x\'$ con $(4, 3)$, la rotación tiene $\\cos\\theta = \\frac{4}{\\sqrt{4^2 + 3^2}}$.',
            'Simplifica $\\cos\\theta = \\frac{4}{5}$.'
          ]
        }
      },
      {
        id: 'ga-6-ex8',
        level: 'avanzado',
        style: 'directo',
        statement: 'Al eliminar el término $xy$ de $5x^2 + 6xy + 5y^2 = 32$ mediante rotación de ejes, determina el mayor de los nuevos coeficientes $A\'$ y $C\'$ usando invariantes de rotación.',
        answer: '8',
        alternatives: ['8'],
        placeholder: 'Valor del coeficiente mayor...',
        whyCorrect: 'Por invariantes, $A\' + C\' = 5 + 5 = 10$ y $-4A\'C\' = 6^2 - 4(5)(5) = -64 \\implies A\'C\' = 16$; resolviendo $t^2 - 10t + 16 = 0$ salen $8$ y $2$, siendo el mayor $8$.',
        reviewTip: 'La traza $A + C$ y el discriminante $B^2 - 4AC$ no cambian al rotar los ejes; con $B\' = 0$ permiten hallar $A\'$ y $C\'$ con una cuadrática.',
        hints: [
          'Usa el invariante de traza: $A\' + C\' = A + C = 5 + 5 = 10$.',
          'Usa el invariante discriminante con $B\' = 0$: $-4A\'C\' = 6^2 - 4(5)(5) = -64 \\implies A\'C\' = 16$.',
          'Resuelve la cuadrática $t^2 - 10t + 16 = 0$ y elige la raíz mayor.'
        ],
        solutionSteps: [
          'Aplicamos el primer invariante (traza): $A\' + C\' = A + C = 5 + 5 = 10$.',
          'Aplicamos el segundo invariante con $B\' = 0$: $-4A\'C\' = B^2 - 4AC = 36 - 100 = -64 \\implies A\'C\' = 16$.',
          'Resolvemos $t^2 - 10t + 16 = (t - 8)(t - 2) = 0$, obteniendo $\\{A\', C\'\\} = \\{8, 2\\}$; el mayor coeficiente es $8$.'
        ],
        methodId: 'invariantes-rotacion-traslacion',
        hintsByMethod: {
          'invariantes-rotacion-traslacion': [
            'Plantea $A\' + C\' = 10$ y $-4A\'C\' = 36 - 100 = -64$.',
            'Deduce $A\'C\' = 16$ y forma $t^2 - 10t + 16 = 0$.',
            'Factoriza $(t - 8)(t - 2) = 0$ y toma el mayor valor: $8$.'
          ],
          'rotacion-ejes-angulo': [
            'Como $A = C = 5$, el ángulo de rotación es $\\theta = 45^\\circ$.',
            'Calcula $A\' = A\\cos^2 45^\\circ + B\\sin 45^\\circ\\cos 45^\\circ + C\\sin^2 45^\\circ = \\frac{5 + 6 + 5}{2}$.',
            'Evalúa $\\frac{16}{2} = 8$ (y $C\' = \\frac{5 - 6 + 5}{2} = 2$).'
          ]
        }
      },
      {
        "id": "ga-6-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "invariantes-rotacion-traslacion",
        "statement": "Al eliminar el término $xy$ de la ecuación $$7x^2 - 6\\sqrt{3}\\,xy + 13y^2 = 16$$ mediante una rotación de ejes se obtiene $A'(x')^2 + C'(y')^2 = 16$ con $A' < C'$. Usando los invariantes de rotación $A' + C' = A + C$ y $A'C' = AC - \\frac{B^2}{4}$, determina el valor exacto de $A'$.",
        "answer": "4",
        "alternatives": [
          "4",
          "A' = 4"
        ],
        "placeholder": "Valor exacto de A'...",
        "whyCorrect": "Con $A = 7$, $B = -6\\sqrt{3}$ y $C = 13$, los invariantes dan $A' + C' = 20$ y $A'C' = 91 - \\frac{108}{4} = 64$. Resolviendo $\\lambda^2 - 20\\lambda + 64 = (\\lambda - 4)(\\lambda - 16) = 0$ con $A' < C'$ se obtiene $A' = 4$.",
        "reviewTip": "Los coeficientes rotados $A'$ y $C'$ son siempre las raíces de la ecuación cuadrática invariante $\\lambda^2 - (A + C)\\lambda + \\left(AC - \\frac{B^2}{4}\\right) = 0$.",
        "hints": [
          "Identifica $A = 7$, $B = -6\\sqrt{3}$ y $C = 13$, y calcula la traza $A' + C' = A + C = 20$.",
          "Calcula el determinante $A'C' = 7(13) - \\frac{(-6\\sqrt{3})^2}{4} = 91 - 27 = 64$.",
          "Resuelve $\\lambda^2 - 20\\lambda + 64 = 0$ y elige la menor raíz porque $A' < C'$."
        ],
        "solutionSteps": [
          "Identificamos $A = 7$, $B = -6\\sqrt{3}$, $C = 13$ y evaluamos los invariantes de rotación: $A' + C' = 7 + 13 = 20$.",
          "Evaluamos el invariante cuadrático: $A'C' = AC - \\frac{B^2}{4} = 7(13) - \\frac{108}{4} = 91 - 27 = 64$.",
          "Resolvemos la cuadrática característica: $\\lambda^2 - 20\\lambda + 64 = 0 \\iff (\\lambda - 4)(\\lambda - 16) = 0 \\iff \\lambda = 4 \\lor \\lambda = 16$.",
          "Como $A' < C'$, concluimos $A' = 4$ y $C' = 16$ ($\\because 4 + 16 = 20$ y $4 \\cdot 16 = 64$) $\\implies \\therefore\\; A' = 4 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "invariantes-rotacion-traslacion": [
            "Identifica $A = 7$, $B = -6\\sqrt{3}$ y $C = 13$, y calcula la traza $A' + C' = A + C = 20$.",
            "Calcula el determinante $A'C' = 7(13) - \\frac{(-6\\sqrt{3})^2}{4} = 91 - 27 = 64$.",
            "Resuelve $\\lambda^2 - 20\\lambda + 64 = 0$ y elige la menor raíz porque $A' < C'$."
          ],
          "rotacion-ejes-angulo": [
            "Calcula $\\cot(2\\theta) = \\frac{A - C}{B} = \\frac{-6}{-6\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\implies 2\\theta = 60^\\circ \\implies \\theta = 30^\\circ$.",
            "Aplica $A' = A\\cos^2 30^\\circ + B\\sin 30^\\circ\\cos 30^\\circ + C\\sin^2 30^\\circ$.",
            "Sustituye: $7\\left(\\frac{3}{4}\\right) - 6\\sqrt{3}\\left(\\frac{\\sqrt{3}}{4}\\right) + 13\\left(\\frac{1}{4}\\right) = \\frac{21 - 18 + 13}{4} = 4$."
          ]
        }
      },
      {
        "id": "ga-6-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "traslacion-y-rotacion-combinada",
        "statement": "Determina el centro $(h, k)$ que elimina los términos lineales de la cónica rotada y trasladada $$x^2 + 4xy + y^2 - 6x - 6y + 2 = 0$$ e indica el valor exacto de $h + k$.",
        "answer": "2",
        "alternatives": [
          "2",
          "h + k = 2"
        ],
        "placeholder": "Valor exacto de h + k...",
        "whyCorrect": "El centro $(h, k)$ satisface el sistema lineal $2Ah + Bk + D = 0$ y $Bh + 2Ck + E = 0$, es decir $2h + 4k - 6 = 0$ y $4h + 2k - 6 = 0$, cuya solución única es $(h, k) = (1, 1)$. Por tanto $h + k = 2$.",
        "reviewTip": "Para eliminar los términos lineales en $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, traslada $x = u + h$, $y = v + k$ e iguala a cero los coeficientes de $u$ y $v$.",
        "hints": [
          "Identifica $A = 1$, $B = 4$, $C = 1$, $D = -6$ y $E = -6$ (observa que $B^2 - 4AC = 12 \\neq 0$, luego existe centro único).",
          "Plantea el sistema del centro: $2Ah + Bk + D = 0 \\implies 2h + 4k = 6$, y $Bh + 2Ck + E = 0 \\implies 4h + 2k = 6$.",
          "Suma ambas ecuaciones ($6h + 6k = 12$) o resuelve para $(h, k) = (1, 1)$ y calcula $h + k$."
        ],
        "solutionSteps": [
          "Verificamos que es una cónica central: $I = B^2 - 4AC = 4^2 - 4(1)(1) = 12 \\neq 0$ (hipérbola con centro único).",
          "Sustituimos $x = u + h$, $y = v + k$ e igualamos a cero los coeficientes lineales: $\\begin{cases} 2h + 4k - 6 = 0 \\\\ 4h + 2k - 6 = 0 \\end{cases} \\iff \\begin{cases} h + 2k = 3 \\\\ 2h + k = 3 \\end{cases}$.",
          "Sumando ambas ecuaciones obtenemos $3(h + k) = 6 \\iff h + k = 2$ (y restando, $h = k = 1$).",
          "Comprobación: con $x = u + 1,\\; y = v + 1$ la ecuación se reduce a $u^2 + 4uv + v^2 - 4 = 0$ sin términos lineales $\\implies \\therefore\\; h + k = 2 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "traslacion-y-rotacion-combinada": [
            "Identifica $A = 1$, $B = 4$, $C = 1$, $D = -6$ y $E = -6$ (observa que $B^2 - 4AC = 12 \\neq 0$, luego existe centro único).",
            "Plantea el sistema del centro: $2Ah + Bk + D = 0 \\implies 2h + 4k = 6$, y $Bh + 2Ck + E = 0 \\implies 4h + 2k = 6$.",
            "Suma ambas ecuaciones ($6h + 6k = 12$) o resuelve para $(h, k) = (1, 1)$ y calcula $h + k$."
          ],
          "invariantes-rotacion-traslacion": [
            "Por simetría entre $x$ e $y$ en la ecuación dada, el centro debe cumplir $h = k$.",
            "Sustituyendo $h = k$ en $2h + 4k - 6 = 0$ queda $6h = 6 \\iff h = 1$, luego $(h, k) = (1, 1)$.",
            "Calcula $h + k = 1 + 1 = 2$."
          ]
        }
      }
    ],
    quiz: [
      {
        methodId: 'clasificacion-discriminante',
        question: 'Si en la ecuación general $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ (no degenerada) el discriminante satisface $B^2 - 4AC > 0$, ¿qué tipo de cónica representa?',
        options: [
          'Una elipse',
          'Una parábola',
          'Una hipérbola',
          'Una circunferencia'
        ],
        correctIndex: 2,
        explanation: 'El discriminante positivo ($B^2 - 4AC > 0$) caracteriza al género hiperbólico (hipérbola en el caso no degenerado).'
      },
      {
        methodId: 'rotacion-ejes-angulo',
        question: '¿Qué ángulo agudo de rotación $\\theta$ elimina siempre el término $Bxy$ ($B \\neq 0$) cuando $A = C$?',
        options: [
          '$45^\\circ$',
          '$30^\\circ$',
          '$60^\\circ$',
          '$90^\\circ$'
        ],
        correctIndex: 0,
        explanation: 'Cuando $A = C$, $\\cot(2\\theta) = \\frac{A - C}{B} = 0$, por lo que $2\\theta = 90^\\circ$ y $\\theta = 45^\\circ$.'
      },
      {
        methodId: 'invariantes-rotacion-traslacion',
        question: '¿Cuál de las siguientes cantidades NO cambia al aplicar una rotación de ejes a una ecuación de segundo grado?',
        options: [
          'El coeficiente $A$ de $x^2$',
          'La suma $A + C$ y el discriminante $B^2 - 4AC$',
          'El coeficiente $B$ de $xy$',
          'El coeficiente $D$ de $x$'
        ],
        correctIndex: 1,
        explanation: 'La traza $A + C$ y el discriminante $B^2 - 4AC$ son invariantes ortogonales bajo toda rotación de ejes.'
      },
      {
        methodId: 'identidades-angulo-mitad',
        question: 'Si $\\cot(2\\theta) = -\\frac{3}{4}$ con $2\\theta \\in (0^\\circ, 180^\\circ)$, ¿cuál es el valor exacto de $\\cos(2\\theta)$?',
        options: [
          '$\\frac{3}{5}$',
          '$\\frac{4}{5}$',
          '$-\\frac{4}{5}$',
          '$-\\frac{3}{5}$'
        ],
        correctIndex: 3,
        explanation: 'Con catetos $3$ y $4$ la hipotenusa es $5$, y como $\\cot(2\\theta) < 0$ en $(0^\\circ, 180^\\circ)$, el ángulo $2\\theta$ está en el segundo cuadrante, donde $\\cos(2\\theta) = -\\frac{3}{5}$.'
      },
      {
        methodId: 'traslacion-y-rotacion-combinada',
        question: '¿Qué indica que el determinante simétrico $3 \\times 3$ de una ecuación de segundo grado valga $\\Delta = 0$?',
        options: [
          'Que la cónica es un caso degenerado (punto o par de rectas)',
          'Que la cónica es una circunferencia',
          'Que la cónica está centrada en el origen',
          'Que la ecuación no tiene término $xy$'
        ],
        correctIndex: 0,
        explanation: 'El determinante $\\Delta = 0$ es la condición exacta de degeneración de una cónica en el plano.'
      }
    ]
  });
})(window.MatInteractiva);
