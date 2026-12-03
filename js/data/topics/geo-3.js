/* ==========================================================================
   MATETIC - Tema Autónomo: Geometría — Circunferencia Euclidiana, Polígonos, Semejanza y Geometría Sólida en 3D
   Archivo: js/data/topics/geo-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('geometria', {
    "id": "geo-3",
    "title": "Circunferencia Euclidiana, Polígonos, Semejanza y Geometría Sólida en 3D",
    "summary": "Ángulos y arcos en la circunferencia, potencia de un punto, polígonos regulares, semejanza y Teorema de Tales, y áreas/volúmenes de prismas, cilindros, conos, pirámides y esferas.",
    "graphPreset": "sqrt(25 - x^2)",
    "interactiveGraph": {
      "mode": "general",
      "title": "Curvas de Circunferencia y Leyes de Escalamiento 2D / 3D",
      "description": "Visualiza el arco superior de una circunferencia de radio $r = 5$ y compáralo con cómo crecen el área ($\\propto r^2$) y el volumen ($\\propto r^3$) al escalar figuras.",
      "fnExpr": "sqrt(25 - x^2)",
      "initialX0": 3,
      "presets": [
        {
          "label": "Semicircunferencia $r = 5$",
          "expr": "sqrt(25 - x^2)",
          "x0": 3
        },
        {
          "label": "Área de círculo $A(r) = \\pi r^2$",
          "expr": "pi*x^2",
          "x0": 2
        },
        {
          "label": "Volumen de cubo $V(a) = a^3$",
          "expr": "x^3",
          "x0": 2
        }
      ]
    },
    "theory": {
      "intro": [
        "La **geometría euclidiana plana y espacial** estudia invariantes fundamentales de la forma y el tamaño: las relaciones angulares y métricas en la **circunferencia**, la regularidad de los **polígonos**, las proporciones en figuras **semejantes** y la medición de superficies y volúmenes en **sólidos 3D**.",
        "Estos resultados son la base directa de los problemas de optimización geométrica, razones de cambio relacionadas y volúmenes de sólidos de revolución en Cálculo Diferencial e Integral."
      ],
      "prerequisites": [
        "Teorema de Pitágoras, clasificación de triángulos y suma de ángulos interiores de un triángulo ($180^\\circ$).",
        "Proporciones numéricas y regla de tres directa.",
        "Fórmulas básicas de área de rectángulos, triángulos y círculos ($\\pi r^2$)."
      ],
      "detailedExplanation": [
        "En una **circunferencia** de radio $r$, un **ángulo central** $\\theta$ (medido en radianes) subtiende un arco de longitud $s = r\\theta$ y encierra un sector de área $A = \\frac{1}{2} r^2 \\theta$. Todo **ángulo inscrito** que subtiende el mismo arco mide exactamente la mitad del ángulo central ($\\alpha = \\frac{\\theta}{2}$); como caso célebre (Teorema de Tales en la circunferencia), todo ángulo inscrito sobre un diámetro es recto ($90^\\circ$). Además, dos cuerdas que se cortan dentro cumplen $a \\cdot b = c \\cdot d$.",
        "Todo **polígono convexo** de $n$ lados se triangula desde un vértice en $n - 2$ triángulos, por lo que sus ángulos interiores suman $(n - 2) \\cdot 180^\\circ$ y posee $\\frac{n(n - 3)}{2}$ diagonales. En un **polígono regular**, todos sus lados y ángulos son iguales y su área es $A = \\frac{P \\cdot a}{2}$, donde $P$ es el perímetro y $a$ la apotema.",
        "Dos figuras son **semejantes** (criterios $AA$, $LAL$, $LLL$ para triángulos) cuando tienen la misma forma y sus longitudes guardan una razón constante $k$. Al escalar cualquier figura plana o sólida por un factor lineal $k$, todas las **longitudes** se multiplican por $k$, todas las **áreas** por $k^2$ y todos los **volúmenes** por $k^3$. En 3D, los sólidos de sección uniforme (prismas y cilindros) cumplen $V = A_{\\text{base}} \\cdot h$, mientras los puntiagudos (pirámides y conos) cumplen $V = \\frac{1}{3} A_{\\text{base}} \\cdot h$, y la esfera satisface $V = \\frac{4}{3}\\pi r^3$ y $A = 4\\pi r^2$."
      ],
      "simpleIntro": "Este tema reúne las herramientas geométricas estrella del plano y del espacio: cómo medir ángulos y cuerdas en un círculo, cómo calcular ángulos y áreas en polígonos, cómo usar semejanza para escalar figuras ($k$, $k^2$, $k^3$) y cómo hallar área y volumen de cuerpos 3D.",
      "simplePrereqs": "Necesitas recordar el Teorema de Pitágoras, el área de triángulos y círculos, y resolver proporciones simples.",
      "detailedSimple": [
        "En una circunferencia, el ángulo desde el borde siempre vale la mitad del ángulo desde el centro que mira al mismo arco; si mira a un diámetro entero ($180^\\circ$), el ángulo inscrito siempre mide $90^\\circ$.",
        "Cualquier polígono de $n$ lados se parte en $n - 2$ triángulos, por eso sus ángulos interiores suman $(n - 2)\\times 180^\\circ$. Si es regular, su área es la mitad del perímetro por la apotema.",
        "Si agrandas un objeto al doble ($k = 2$), su superficie se cuadruplica ($2^2 = 4$) y su volumen se multiplica por ocho ($2^3 = 8$). Y en 3D recuerda el factor $\\frac{1}{3}$: un cono o pirámide guarda exactamente un tercio del volumen del cilindro o prisma que lo envuelve."
      ],
      "concepts": [
        {
          "title": "Ángulo Central vs. Ángulo Inscrito",
          "body": "El ángulo central tiene su vértice en el centro $O$; el ángulo inscrito tiene su vértice sobre la circunferencia y mide $\\frac{1}{2}$ del ángulo central que subtiende el mismo arco.",
          "simple": "Al alejar el vértice del centro hasta la orilla del círculo, la abertura se encoge exactamente a la mitad."
        },
        {
          "title": "Potencia de un Punto (Cuerdas y Secantes)",
          "body": "Para dos cuerdas que se cortan en $P$, $PA \\cdot PB = PC \\cdot PD$. Para una tangente $PT$ y una secante $PAB$ desde un punto externo, $PT^2 = PA \\cdot PB$.",
          "simple": "Los pedazos de cada cuerda multiplicados entre sí siempre dan el mismo producto."
        },
        {
          "title": "Escalamiento en Semejanza ($k, k^2, k^3$)",
          "body": "Si la razón de semejanza lineal entre dos figuras es $k = \\frac{L_2}{L_1}$, entonces $\\frac{A_2}{A_1} = k^2$ y $\\frac{V_2}{V_1} = k^3$.",
          "simple": "Las longitudes crecen con $k$, las áreas con el cuadrado $k^2$ y los volúmenes con el cubo $k^3$."
        },
        {
          "title": "Relación Cilindro-Cono-Esfera de Arquímedes",
          "body": "Un cono, una semiesfera y un cilindro con el mismo radio $r$ y altura $h = r$ tienen volúmenes en la proporción exacta $1 : 2 : 3$.",
          "simple": "Dentro de un cilindro con altura igual al radio caben exactamente un cono más una media esfera sin sobrar ni una gota."
        }
      ],
      "formulas": [
        {
          "label": "Longitud de arco, área de sector y ángulo inscrito",
          "expr": "s = r\\theta \\quad ; \\quad A_{\\text{sector}} = \\frac{1}{2} r^2 \\theta = \\frac{s \\cdot r}{2} \\quad ; \\quad \\alpha_{\\text{inscrito}} = \\frac{\\theta_{\\text{central}}}{2}",
          "note": "En $s = r\\theta$ y $A = \\frac{1}{2}r^2\\theta$, el ángulo central $\\theta$ debe estar en radianes ($\\theta_{\\text{rad}} = \\theta^\\circ \\cdot \\frac{\\pi}{180^\\circ}$).",
          "simple": "Convierte siempre grados a radianes antes de usar $s = r\\theta$; si trabajas con fracciones de $360^\\circ$, multiplica la circunferencia o el área total por $\\frac{\\theta^\\circ}{360^\\circ}$."
        },
        {
          "label": "Polígono convexo y polígono regular de $n$ lados",
          "expr": "\\Sigma_{\\text{int}} = (n - 2)\\cdot 180^\\circ \\quad ; \\quad D = \\frac{n(n - 3)}{2} \\quad ; \\quad A_{\\text{reg}} = \\frac{P \\cdot a}{2}",
          "note": "En todo polígono convexo, la suma de los ángulos exteriores (uno por vértice) es siempre $360^\\circ$.",
          "simple": "Para un polígono regular de $n$ lados, cada ángulo exterior mide $\\frac{360^\\circ}{n}$ y cada interior es $180^\\circ - \\frac{360^\\circ}{n}$."
        },
        {
          "label": "Volúmenes de sólidos fundamentales en 3D",
          "expr": "V_{\\text{cilindro}} = \\pi r^2 h \\quad ; \\quad V_{\\text{cono}} = \\frac{1}{3}\\pi r^2 h \\quad ; \\quad V_{\\text{pirámide}} = \\frac{1}{3}A_b h \\quad ; \\quad V_{\\text{esfera}} = \\frac{4}{3}\\pi r^3",
          "note": "Todas las alturas $h$ son perpendiculares a la base, nunca la arista inclinada.",
          "simple": "Cilindro y prisma son base por altura; cono y pirámide son exactamente un tercio de eso."
        },
        {
          "label": "Áreas superficiales de cilindro, cono y esfera",
          "expr": "A_{\\text{cil}} = 2\\pi r^2 + 2\\pi r h \\quad ; \\quad A_{\\text{cono}} = \\pi r^2 + \\pi r g \\; (g = \\sqrt{r^2 + h^2}) \\quad ; \\quad A_{\\text{esf}} = 4\\pi r^2",
          "note": "$g$ es la generatriz (altura inclinada) del cono recto.",
          "simple": "En el cono no confundas altura vertical $h$ (para el volumen) con generatriz inclinada $g$ (para el área lateral)."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de la Circunferencia",
          "title": "Teorema del Ángulo Inscrito",
          "hypothesis": "Sea una circunferencia de centro $O$, y sean $A, B, P$ tres puntos distintos sobre ella tales que $\\angle APB$ es un ángulo inscrito que subtiende el arco $AB$ cuyo ángulo central es $\\angle AOB$.",
          "statement": "$\\angle APB = \\frac{1}{2}\\angle AOB$. En particular, si $AB$ es un diámetro, entonces $\\angle APB = 90^\\circ$.",
          "proofSteps": [
            "Consideramos primero el caso donde el segmento $PB$ pasa por el centro $O$. Entonces $OA = OP = r$, por lo que el triángulo $AOP$ es isósceles con $\\angle OAP = \\angle OPA = \\alpha$.",
            "Por el teorema del ángulo exterior en el triángulo $AOP$, el ángulo central $\\angle AOB = \\angle OAP + \\angle OPA = 2\\alpha$, de donde $\\alpha = \\frac{1}{2}\\angle AOB$.",
            "En el caso general, trazamos el diámetro $PD$ que divide o extiende la figura en dos casos del tipo anterior: $\\angle APB = \\angle APD \\pm \\angle BPD = \\frac{1}{2}\\angle AOD \\pm \\frac{1}{2}\\angle BOD = \\frac{1}{2}\\angle AOB$.",
            "Cuando $AB$ es diámetro, $\\angle AOB = 180^\\circ$, lo que implica $\\angle APB = 90^\\circ$. $\\blacksquare$"
          ],
          "simple": "Trazar el radio al vértice forma triángulos isósceles cuyos dos ángulos iguales suman exactamente el ángulo del centro."
        },
        {
          "badge": "Teorema Métrico",
          "title": "Teorema de las Cuerdas Secantes (Potencia Interna)",
          "hypothesis": "Sean $AB$ y $CD$ dos cuerdas de una misma circunferencia que se intersectan en un punto interior $P$.",
          "statement": "Los productos de los segmentos en que quedan divididas ambas cuerdas son iguales: $PA \\cdot PB = PC \\cdot PD$.",
          "proofSteps": [
            "Unimos $A$ con $C$ y $B$ con $D$ para formar los triángulos $\\triangle PAC$ y $\\triangle PDB$.",
            "Los ángulos $\\angle APC$ y $\\angle DPB$ son opuestos por el vértice, por lo que son congruentes.",
            "Los ángulos inscritos $\\angle CAB$ y $\\angle CDB$ subtienden el mismo arco $BC$, por lo que $\\angle PAC = \\angle PDB$.",
            "Por criterio de semejanza $AA$, $\\triangle PAC \\sim \\triangle PDB$, luego $\\frac{PA}{PD} = \\frac{PC}{PB} \\iff PA \\cdot PB = PC \\cdot PD$. $\\blacksquare$"
          ],
          "simple": "Al unir las puntas de las dos cuerdas salen dos triángulos semejantes, y su regla de tres en cruz da directamente $PA \\cdot PB = PC \\cdot PD$."
        }
      ]
    },
    "methods": [
      {
        "id": "angulos-arcos-circunferencia",
        "badge": "Forma 1 · Ángulos y Arcos en la Circunferencia",
        "title": "Relación central-inscrito, longitud de arco y área de sector",
        "when": "Para problemas de ángulos inscritos, arcos, sectores circulares o triángulos inscritos en un semicírculo.",
        "idea": "Identifica el arco subtendido en común, relaciona central $= 2\\times$ inscrito y usa la fracción $\\frac{\\theta^\\circ}{360^\\circ}$ (o radianes) para arco y área.",
        "simple": "Siempre pregúntate qué arco mira cada ángulo: si dos ángulos miran el mismo arco, el del centro vale el doble que el de la orilla.",
        "steps": [
          "Identifica si el vértice del ángulo está en el centro (central), sobre la circunferencia (inscrito) o es tangente al radio ($90^\\circ$).",
          "Aplica $\\angle_{\\text{inscrito}} = \\frac{1}{2}\\angle_{\\text{central}}$ (o igualdad entre inscritos que miran el mismo arco).",
          "Para arco y sector, convierte $\\theta$ a radianes y aplica $s = r\\theta$ y $A = \\frac{1}{2}r^2\\theta$."
        ],
        "miniExample": "Radio $r = 10$, ángulo central $90^\\circ = \\frac{\\pi}{2}$: $s = 5\\pi$, $A = 25\\pi$, ángulo inscrito $= 45^\\circ$.",
        "moreExamples": [
          {
            "title": "Triángulo inscrito con un lado sobre el diámetro",
            "problem": "En una circunferencia de radio $5$, el segmento $AB$ es diámetro y $P$ es un punto del borde tal que $AP = 6$. Halla $PB$.",
            "steps": [
              "Como $AB$ es diámetro, mide $AB = 2r = 10$ y por Tales $\\angle APB = 90^\\circ$.",
              "Aplica Pitágoras al triángulo rectángulo $APB$: $6^2 + PB^2 = 10^2$.",
              "Despeja $PB = \\sqrt{100 - 36} = \\sqrt{64} = 8$."
            ],
            "result": "$PB = 8$"
          },
          {
            "title": "Área de segmento circular (sector menos triángulo)",
            "problem": "Halla el área del segmento circular de radio $r = 6$ y ángulo central $90^\\circ$.",
            "steps": [
              "Calcula el área del sector ($\\frac{1}{4}$ de círculo): $A_{\\text{sector}} = \\frac{1}{4}\\pi(6^2) = 9\\pi$.",
              "Calcula el área del triángulo rectángulo isósceles de catetos $6$: $A_{\\triangle} = \\frac{6 \\cdot 6}{2} = 18$.",
              "Resta: $A_{\\text{seg}} = 9\\pi - 18$."
            ],
            "result": "$9\\pi - 18$"
          }
        ],
        "tags": ["geometria", "circunferencia", "arcos"]
      },
      {
        "id": "poligonos-regulares",
        "badge": "Forma 2 · Polígonos Regulares",
        "title": "Ángulos interiores/exteriores, diagonales y área con apotema",
        "when": "Para hallar ángulos, número de lados, diagonales o área de cualquier polígono convexo o regular.",
        "idea": "Usa el ángulo exterior $\\frac{360^\\circ}{n}$ (es más corto que la fórmula interior) y descompón un polígono regular en $n$ triángulos isósceles desde el centro.",
        "simple": "El ángulo exterior siempre es $\\frac{360^\\circ}{n}$ y el interior lo que le falta para $180^\\circ$; el área siempre es perímetro por apotema entre $2$.",
        "steps": [
          "Usa $\\Sigma_{\\text{int}} = (n - 2)\\cdot 180^\\circ$ y en regulares $\\beta_{\\text{ext}} = \\frac{360^\\circ}{n}$, $\\alpha_{\\text{int}} = 180^\\circ - \\beta_{\\text{ext}}$.",
          "Para diagonales aplica $D = \\frac{n(n - 3)}{2}$.",
          "Calcula el perímetro $P = n \\cdot L$ y la apotema $a$ (usando Pitágoras o trigonometría en el triángulo central) para hallar $A = \\frac{P \\cdot a}{2}$."
        ],
        "miniExample": "Pentágono regular ($n = 5$): $\\beta_{\\text{ext}} = 72^\\circ$, $\\alpha_{\\text{int}} = 108^\\circ$, $D = \\frac{5 \\cdot 2}{2} = 5$.",
        "moreExamples": [
          {
            "title": "Descubrir el número de lados desde el ángulo interior",
            "problem": "Cada ángulo interior de un polígono regular mide $150^\\circ$. ¿Cuántos lados tiene?",
            "steps": [
              "Halla el ángulo exterior suplementario: $\\beta_{\\text{ext}} = 180^\\circ - 150^\\circ = 30^\\circ$.",
              "Aplica $n = \\frac{360^\\circ}{\\beta_{\\text{ext}}} = \\frac{360^\\circ}{30^\\circ}$.",
              "Obtenemos $n = 12$ (dodecágono regular)."
            ],
            "result": "$n = 12$ lados"
          },
          {
            "title": "Área de un octágono con apotema dada",
            "problem": "Un octágono regular tiene lado $L = 4\\text{ cm}$ y apotema $a = 4.83\\text{ cm}$. Calcula su área.",
            "steps": [
              "Calcula el perímetro: $P = 8 \\cdot 4 = 32\\text{ cm}$.",
              "Sustituye en $A = \\frac{P \\cdot a}{2} = \\frac{32 \\cdot 4.83}{2}$.",
              "Opera: $16 \\cdot 4.83 = 77.28\\text{ cm}^2$."
            ],
            "result": "$77.28\\text{ cm}^2$"
          }
        ],
        "tags": ["geometria", "poligonos", "apotema"]
      },
      {
        "id": "semejanza-tales",
        "badge": "Forma 3 · Semejanza y Teorema de Tales",
        "title": "Proporciones lineales ($k$), de áreas ($k^2$) y volúmenes ($k^3$)",
        "when": "Para triángulos con rectas paralelas, sombras/alturas inaccesibles y problemas de escalamiento de áreas o volúmenes.",
        "idea": "Empareja lados homólogos (frente a ángulos iguales) para hallar la razón $k$, y recuerda elevar $k$ al cuadrado para áreas y al cubo para volúmenes.",
        "simple": "Asegúrate de emparejar grande con grande y pequeño con pequeño; para áreas multiplica por $k^2$, y para volúmenes por $k^3$.",
        "steps": [
          "Verifica semejanza por criterio $AA$ (dos ángulos iguales), $LAL$ o $LLL$.",
          "Escribe la razón constante $k = \\frac{L_{\\text{grande}}}{L_{\\text{pequeño}}}$ respetando lados homólogos.",
          "Aplica $L_2 = k L_1$, $A_2 = k^2 A_1$ o $V_2 = k^3 V_1$ según la magnitud pedida."
        ],
        "miniExample": "Un poste da sombra de $6\\text{ m}$ mientras una vara de $1.5\\text{ m}$ da sombra de $2\\text{ m}$: $\\frac{h}{1.5} = \\frac{6}{2} \\implies h = 4.5\\text{ m}$.",
        "moreExamples": [
          {
            "title": "Escalamiento de volumen en esferas semejantes",
            "problem": "Si el radio de un globo esférico se triplica, ¿por qué factor aumenta su volumen?",
            "steps": [
              "La razón lineal de radios es $k = 3$.",
              "Por semejanza en 3D, el volumen escala con $k^3$.",
              "Calcula $3^3 = 27$: el volumen se multiplica por $27$."
            ],
            "result": "Aumenta por un factor de $27$"
          },
          {
            "title": "Recta paralela a la base en un triángulo (Tales)",
            "problem": "En $\\triangle ABC$, una paralela a $BC$ corta $AB$ en $D$ y $AC$ en $E$. Si $AD = 4$, $DB = 6$ y $BC = 15$, halla $DE$.",
            "steps": [
              "Como $DE \\parallel BC$, $\\triangle ADE \\sim \\triangle ABC$ por criterio $AA$.",
              "El lado completo es $AB = AD + DB = 4 + 6 = 10$.",
              "Plantea la proporción: $\\frac{DE}{15} = \\frac{4}{10} \\implies DE = 6$."
            ],
            "result": "$DE = 6$"
          }
        ],
        "tags": ["geometria", "semejanza", "tales"]
      },
      {
        "id": "potencia-cuerdas-tangentes",
        "badge": "Forma 4 · Cuerdas, Secantes y Tangentes",
        "title": "Teorema de cuerdas ($ab = cd$) y tangente-secante ($t^2 = a\\cdot b$)",
        "when": "Cuando dos rectas (cuerdas, secantes o tangentes) cortan una circunferencia desde un punto común interior o exterior.",
        "idea": "Mide TODOS los segmentos siempre partiendo desde el punto de intersección $P$ hasta los puntos de contacto con la circunferencia.",
        "simple": "En cuerdas internas multiplicas los dos tramos de cada cuerda; en secantes externas multiplicas la parte de afuera por la secante ENTERA.",
        "steps": [
          "Identifica el punto de intersección $P$ (interior o exterior a la circunferencia).",
          "Si $P$ es interior: aplica $PA \\cdot PB = PC \\cdot PD$. Si $P$ es exterior con dos secantes: $PA_{\\text{ext}} \\cdot PB_{\\text{total}} = PC_{\\text{ext}} \\cdot PD_{\\text{total}}$.",
          "Si hay una tangente $PT$ y una secante $PAB$: aplica $PT^2 = PA_{\\text{ext}} \\cdot PB_{\\text{total}}$ y despeja."
        ],
        "miniExample": "Tangente $PT = 6$ y parte exterior de secante $PA = 4$: $6^2 = 4 \\cdot PB \\implies PB = 9$ (cuerda interior $AB = 5$).",
        "moreExamples": [
          {
            "title": "Intersección de dos secantes desde un punto exterior",
            "problem": "Desde $P$ exterior se trazan dos secantes: la primera tiene tramo exterior $3$ y cuerda interior $5$; la segunda tiene tramo exterior $4$ y cuerda interior $x$. Halla $x$.",
            "steps": [
              "Calcula las longitudes totales desde $P$: primera $3 + 5 = 8$, segunda $4 + x$.",
              "Aplica potencia externa: $3 \\cdot 8 = 4(4 + x) \\implies 24 = 16 + 4x$.",
              "Despeja $4x = 8 \\implies x = 2$."
            ],
            "result": "$x = 2$"
          },
          {
            "title": "Radio perpendicular que biseca una cuerda",
            "problem": "Una cuerda de longitud $16$ está a distancia $6$ del centro de una circunferencia. Halla el radio $r$.",
            "steps": [
              "La perpendicular desde el centro parte la cuerda en dos mitades iguales de longitud $8$.",
              "Forma un triángulo rectángulo con catetos $6$ y $8$ e hipotenusa $r$.",
              "Aplica Pitágoras: $r = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$."
            ],
            "result": "$r = 10$"
          }
        ],
        "tags": ["geometria", "circunferencia", "cuerdas", "tangentes"]
      },
      {
        "id": "solidos-3d-areas-volumenes",
        "badge": "Forma 5 · Sólidos 3D (Áreas y Volúmenes)",
        "title": "Prismas, cilindros, pirámides, conos y esferas",
        "when": "Para calcular capacidad (volumen), superficie lateral/total o dimensiones faltantes de sólidos tridimensionales.",
        "idea": "Descompón el sólido en base(s) y superficie lateral, distingue altura perpendicular $h$ de generatriz/apotema lateral $g$, y aplica la familia de fórmulas correspondiente.",
        "simple": "Para el área imagina desarmar la caja o lata en un plano de cartón; para el volumen multiplica área de la base por altura (y divide entre $3$ si termina en punta).",
        "steps": [
          "Identifica el tipo de sólido y sus dimensiones exactas (radio $r$, altura perpendicular $h$, arista o generatriz $g$).",
          "Si falta $h$ o $g$ en un cono o pirámide recta, aplica Pitágoras en el triángulo rectángulo axial ($g^2 = r^2 + h^2$).",
          "Evalúa área superficial y volumen manteniendo $\\pi$ exacto cuando se indique."
        ],
        "miniExample": "Cilindro con $r = 3, h = 5$: $V = \\pi(3^2)(5) = 45\\pi$, $A_T = 2\\pi(9) + 2\\pi(3)(5) = 48\\pi$.",
        "moreExamples": [
          {
            "title": "Pirámide recta de base cuadrada",
            "problem": "Halla el volumen y el área total de una pirámide de base cuadrada de lado $6$ y altura $h = 4$.",
            "steps": [
              "Área de la base $A_b = 6^2 = 36$, volumen $V = \\frac{1}{3} A_b h = \\frac{1}{3}(36)(4) = 48$.",
              "La apotema de la base es $3$; la altura inclinada de cada cara lateral es $g = \\sqrt{3^2 + 4^2} = 5$.",
              "Área lateral de $4$ triángulos: $4 \\cdot \\frac{6 \\cdot 5}{2} = 60$; área total $A_T = 36 + 60 = 96$."
            ],
            "result": "$V = 48$, $A_T = 96$"
          },
          {
            "title": "Sólido compuesto: cilindro con cúpula semiesférica",
            "problem": "Un silo consiste en un cilindro de radio $r = 3\\text{ m}$ y altura $h = 8\\text{ m}$ coronado por una semiesfera del mismo radio. Calcula su volumen total.",
            "steps": [
              "Volumen del cilindro: $V_{\\text{cil}} = \\pi(3^2)(8) = 72\\pi\\text{ m}^3$.",
              "Volumen de la semiesfera: $V_{\\text{semi}} = \\frac{1}{2} \\cdot \\frac{4}{3}\\pi(3^3) = \\frac{2}{3}\\pi(27) = 18\\pi\\text{ m}^3$.",
              "Suma ambos volúmenes: $V_{\\text{total}} = 72\\pi + 18\\pi = 90\\pi\\text{ m}^3$."
            ],
            "result": "$90\\pi\\text{ m}^3$"
          }
        ],
        "tags": ["geometria", "solidos-3d", "volumen", "area"]
      }
    ],
    "examples": [
      {
        "title": "Arco, sector circular y ángulo inscrito en la circunferencia",
        "problem": "En una circunferencia de radio $r = 12\\text{ cm}$, un ángulo central mide $60^\\circ$. Calcula: a) la longitud del arco $s$, b) el área del sector circular y c) la medida de cualquier ángulo inscrito que subtienda ese mismo arco.",
        "methodId": "angulos-arcos-circunferencia",
        "finalAnswer": "a) $s = 4\\pi\\text{ cm}$; b) $A = 24\\pi\\text{ cm}^2$; c) $\\alpha = 30^\\circ$",
        "steps": [
          {
            "title": "Convertir el ángulo central de grados a radianes",
            "math": "\\theta = 60^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{\\pi}{3}\\text{ rad}",
            "reason": "Las fórmulas $s = r\\theta$ y $A = \\frac{1}{2}r^2\\theta$ requieren estrictamente radianes."
          },
          {
            "title": "Calcular la longitud del arco $s = r\\theta$",
            "math": "s = 12 \\cdot \\frac{\\pi}{3} = 4\\pi\\text{ cm}",
            "reason": "Multiplicamos el radio $12$ por el ángulo central en radianes."
          },
          {
            "title": "Calcular el área del sector circular $A = \\frac{1}{2}r^2\\theta$",
            "math": "A_{\\text{sector}} = \\frac{1}{2}(12^2)\\left(\\frac{\\pi}{3}\\right) = \\frac{144\\pi}{6} = 24\\pi\\text{ cm}^2",
            "reason": "Comprobación alternativa: $A = \\frac{s \\cdot r}{2} = \\frac{4\\pi \\cdot 12}{2} = 24\\pi$."
          },
          {
            "title": "Hallar el ángulo inscrito correspondiente",
            "math": "\\alpha = \\frac{\\theta_{\\text{central}}}{2} = \\frac{60^\\circ}{2} = 30^\\circ",
            "reason": "Por el Teorema del Ángulo Inscrito, mide exactamente la mitad del ángulo central."
          }
        ],
        "simple": "$60^\\circ$ es exactamente la sexta parte del círculo entero ($\\frac{\\pi}{3}$ radianes): divides el perímetro total $24\\pi$ entre $6$ ($4\\pi$), el área total $144\\pi$ entre $6$ ($24\\pi$), y el ángulo inscrito es la mitad de $60^\\circ$ ($30^\\circ$).",
        "alternativeMethods": [
          {
            "methodId": "angulos-arcos-circunferencia",
            "badge": "Método 2 · Proporción directa de $360^\\circ$",
            "title": "Usar la fracción $\\frac{60^\\circ}{360^\\circ} = \\frac{1}{6}$ del círculo completo",
            "when": "Ahorra convertir a radianes cuando trabajas en grados exactos.",
            "steps": [
              "Calcula la fracción del giro completo: $\\frac{60^\\circ}{360^\\circ} = \\frac{1}{6}$.",
              "Arco: $s = \\frac{1}{6}(2\\pi r) = \\frac{1}{6}(24\\pi) = 4\\pi\\text{ cm}$.",
              "Sector: $A = \\frac{1}{6}(\\pi r^2) = \\frac{1}{6}(144\\pi) = 24\\pi\\text{ cm}^2$."
            ],
            "result": "$s = 4\\pi\\text{ cm}$, $A = 24\\pi\\text{ cm}^2$",
            "simple": "Un sector de $60^\\circ$ es literalmente una rebanada de una pizza cortada en $6$ partes iguales."
          },
          {
            "methodId": "poligonos-regulares",
            "badge": "Método 3 · Relación con el hexágono inscrito",
            "title": "Ver el arco de $60^\\circ$ como uno de los $6$ arcos del hexágono regular",
            "when": "Conecta la circunferencia con polígonos regulares inscritos.",
            "steps": [
              "Un hexágono regular inscrito divide la circunferencia en $6$ ángulos centrales de $\\frac{360^\\circ}{6} = 60^\\circ$.",
              "Cada arco mide $\\frac{2\\pi(12)}{6} = 4\\pi\\text{ cm}$ y cada sector cubre $\\frac{\\pi(12)^2}{6} = 24\\pi\\text{ cm}^2$.",
              "Cualquier ángulo inscrito que abarque un lado del hexágono vale $\\frac{60^\\circ}{2} = 30^\\circ$."
            ],
            "result": "$s = 4\\pi$, $A = 24\\pi$, $\\alpha = 30^\\circ$",
            "simple": "Como $60^\\circ$ cabe $6$ veces exactas en $360^\\circ$, es una de las $6$ porciones simétricas de un hexágono."
          }
        ]
      },
      {
        "title": "Ángulos, apotema y área exacta de un hexágono regular",
        "problem": "Un hexágono regular tiene lado $L = 6\\text{ cm}$. Calcula la medida de cada ángulo interior, su apotema $a$ y su área exacta.",
        "methodId": "poligonos-regulares",
        "finalAnswer": "Ángulo interior $120^\\circ$, apotema $3\\sqrt{3}\\text{ cm}$, área $54\\sqrt{3}\\text{ cm}^2$",
        "steps": [
          {
            "title": "Calcular cada ángulo interior con $n = 6$",
            "math": "\\alpha_{\\text{int}} = \\frac{(6 - 2)\\cdot 180^\\circ}{6} = \\frac{720^\\circ}{6} = 120^\\circ",
            "reason": "La suma interior del hexágono es $720^\\circ$ repartida equitativamente en $6$ vértices."
          },
          {
            "title": "Descomponer el hexágono en $6$ triángulos equiláteros de lado $6$",
            "math": "\\theta_{\\text{central}} = \\frac{360^\\circ}{6} = 60^\\circ \\implies \\text{radio} = L = 6\\text{ cm}",
            "reason": "El hexágono regular es el único polígono cuyo radio circunscrito es igual a su lado."
          },
          {
            "title": "Hallar la apotema $a$ mediante el Teorema de Pitágoras",
            "math": "a = \\sqrt{6^2 - 3^2} = \\sqrt{36 - 9} = \\sqrt{27} = 3\\sqrt{3}\\text{ cm}",
            "reason": "La apotema es la altura del triángulo equilátero de lado $6$, que biseca la base en dos segmentos de $3$."
          },
          {
            "title": "Calcular el perímetro y aplicar $A = \\frac{P \\cdot a}{2}$",
            "math": "P = 6 \\cdot 6 = 36\\text{ cm} \\implies A = \\frac{36 \\cdot 3\\sqrt{3}}{2} = 54\\sqrt{3}\\text{ cm}^2",
            "reason": "El área exacta mantiene el radical $\\sqrt{3}$ sin redondeos."
          }
        ],
        "simple": "Un hexágono regular son $6$ triángulos equiláteros pegados. Cada triángulo de lado $6$ tiene altura (apotema) $3\\sqrt{3}$, y al multiplicar $\\frac{\\text{perímetro} \\cdot \\text{apotema}}{2}$ da $54\\sqrt{3}$.",
        "alternativeMethods": [
          {
            "methodId": "poligonos-regulares",
            "badge": "Método 2 · Suma de $6$ triángulos equiláteros",
            "title": "Usar $A_{\\text{hex}} = 6 \\cdot \\frac{\\sqrt{3}}{4} L^2 = \\frac{3\\sqrt{3}}{2} L^2$",
            "when": "Fórmula directa muy usada en ingeniería y problemas de áreas máximas.",
            "steps": [
              "El área de un triángulo equilátero de lado $L = 6$ es $\\frac{\\sqrt{3}}{4}(6^2) = 9\\sqrt{3}$.",
              "Como el hexágono contiene exactamente $6$ de estos triángulos, multiplicamos por $6$.",
              "$A = 6 \\cdot 9\\sqrt{3} = 54\\sqrt{3}\\text{ cm}^2$."
            ],
            "result": "$54\\sqrt{3}\\text{ cm}^2$",
            "simple": "Sacas el área de uno de los $6$ triángulos equiláteros ($9\\sqrt{3}$) y la multiplicas por $6$."
          },
          {
            "methodId": "semejanza-tales",
            "badge": "Método 3 · Escalamiento desde el hexágono unitario ($L = 1$)",
            "title": "Multiplicar el área unitaria por $k^2 = 6^2 = 36$",
            "when": "Refuerza la ley de semejanza para figuras regulares de cualquier lado $L$.",
            "steps": [
              "Un hexágono regular de lado $1$ tiene área $A_1 = \\frac{3\\sqrt{3}}{2}$.",
              "Nuestro hexágono de lado $6$ es semejante con factor lineal $k = 6$.",
              "Por escalamiento de áreas: $A = k^2 A_1 = 36 \\cdot \\frac{3\\sqrt{3}}{2} = 54\\sqrt{3}\\text{ cm}^2$."
            ],
            "result": "$54\\sqrt{3}\\text{ cm}^2$",
            "simple": "Al multiplicar el lado por $6$, el área crece $6^2 = 36$ veces respecto al hexágono de lado $1$."
          }
        ]
      },
      {
        "title": "Semejanza de triángulos (Teorema de Tales) y ley de escalamiento $k^2, k^3$",
        "problem": "a) Una torre proyecta una sombra de $24\\text{ m}$ al mismo instante en que un poste vertical de $2.5\\text{ m}$ proyecta una sombra de $4\\text{ m}$. Halla la altura $H$ de la torre. b) Dos depósitos cilíndricos semejantes tienen alturas $2\\text{ m}$ y $6\\text{ m}$; si el pequeño tiene volumen $500\\text{ L}$, ¿qué volumen tiene el grande?",
        "methodId": "semejanza-tales",
        "finalAnswer": "a) $H = 15\\text{ m}$; b) $V_{\\text{grande}} = 13500\\text{ L}$",
        "steps": [
          {
            "title": "Justificar la semejanza entre los triángulos de sombra",
            "math": "\\angle_{\\text{suelo}} = 90^\\circ, \\; \\angle_{\\text{rayos solares}} \\text{ iguales} \\implies \\triangle_{\\text{torre}} \\sim \\triangle_{\\text{poste}} \\;(\\text{criterio } AA)",
            "reason": "Los rayos del sol llegan paralelos formando ángulos iguales con el suelo."
          },
          {
            "title": "Plantear y resolver la proporción lineal para $H$",
            "math": "\\frac{H}{2.5} = \\frac{24}{4} = 6 \\implies H = 6 \\cdot 2.5 = 15\\text{ m}",
            "reason": "La razón entre sombras ($k = 6$) coincide con la razón entre alturas."
          },
          {
            "title": "Hallar la razón de semejanza lineal $k$ entre los dos depósitos",
            "math": "k = \\frac{h_{\\text{grande}}}{h_{\\text{pequeño}}} = \\frac{6}{2} = 3",
            "reason": "Todas las dimensiones lineales del depósito grande son el triple del pequeño."
          },
          {
            "title": "Aplicar la ley cúbica de volúmenes ($V_2 = k^3 V_1$)",
            "math": "V_{\\text{grande}} = 3^3 \\cdot 500\\text{ L} = 27 \\cdot 500\\text{ L} = 13500\\text{ L}",
            "reason": "En tres dimensiones el volumen escala como el cubo del factor lineal ($k^3 = 27$)."
          }
        ],
        "simple": "En a), la sombra de la torre es $6$ veces la del poste, así que su altura es $6 \\times 2.5 = 15\\text{ m}$. En b), si triplicas todas las medidas de un tanque, su volumen crece $3^3 = 27$ veces: $27 \\times 500 = 13500\\text{ L}$.",
        "alternativeMethods": [
          {
            "methodId": "semejanza-tales",
            "badge": "Método 2 · Razón interna (tangente del ángulo solar)",
            "title": "Igualar la razón $\\frac{\\text{altura}}{\\text{sombra}}$ en ambos objetos",
            "when": "Equivalente directo sin necesidad de hallar $k$ entre figuras.",
            "steps": [
              "En el poste, la pendiente del rayo solar es $\\frac{2.5}{4} = 0.625$.",
              "En la torre se mantiene la misma pendiente: $\\frac{H}{24} = 0.625$.",
              "Despeja $H = 24 \\cdot 0.625 = 15\\text{ m}$."
            ],
            "result": "$H = 15\\text{ m}$",
            "simple": "La inclinación del sol es la misma para ambos, así que altura entre sombra da el mismo número."
          },
          {
            "methodId": "solidos-3d-areas-volumenes",
            "badge": "Método 3 · Verificación con fórmula del cilindro $V = \\pi r^2 h$",
            "title": "Sustituir $r_2 = 3r_1$ y $h_2 = 3h_1$ en $V = \\pi r^2 h$",
            "when": "Demuestra algebraicamente de dónde sale el factor $27$.",
            "steps": [
              "Escribe $V_1 = \\pi r_1^2 h_1 = 500$.",
              "Para el cilindro semejante: $V_2 = \\pi (3r_1)^2 (3h_1) = \\pi (9 r_1^2)(3 h_1) = 27(\\pi r_1^2 h_1)$.",
              "Sustituye $V_1 = 500$: $V_2 = 27 \\cdot 500 = 13500\\text{ L}$."
            ],
            "result": "$13500\\text{ L}$",
            "simple": "El radio al cuadrado aporta $3^2 = 9$ y la altura aporta otro $\\times 3$; juntos multiplican por $27$."
          }
        ]
      },
      {
        "title": "Generatriz, área superficial total y volumen de un cono circular recto",
        "problem": "Un cono circular recto tiene radio de la base $r = 6\\text{ cm}$ y altura perpendicular $h = 8\\text{ cm}$. Calcula su generatriz $g$, su volumen $V$ y su área superficial total $A_T$.",
        "methodId": "solidos-3d-areas-volumenes",
        "finalAnswer": "$g = 10\\text{ cm}$, $V = 96\\pi\\text{ cm}^3$, $A_T = 96\\pi\\text{ cm}^2$",
        "steps": [
          {
            "title": "Hallar la generatriz $g$ usando Pitágoras en el corte axial",
            "math": "g = \\sqrt{r^2 + h^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ cm}",
            "reason": "El radio $r$, la altura $h$ y la generatriz $g$ forman la terna pitagórica $6\\text{-}8\\text{-}10$."
          },
          {
            "title": "Calcular el volumen del cono $V = \\frac{1}{3}\\pi r^2 h$",
            "math": "V = \\frac{1}{3}\\pi (6^2)(8) = \\frac{1}{3}\\pi (36)(8) = 12\\pi \\cdot 8 = 96\\pi\\text{ cm}^3",
            "reason": "El cono tiene exactamente un tercio del volumen del cilindro de igual base y altura."
          },
          {
            "title": "Calcular el área de la base y el área lateral",
            "math": "A_{\\text{base}} = \\pi r^2 = 36\\pi\\text{ cm}^2 \\quad ; \\quad A_{\\text{lat}} = \\pi r g = \\pi(6)(10) = 60\\pi\\text{ cm}^2",
            "reason": "El área lateral del cono desplegado es un sector circular de radio $g$ y arco $2\\pi r$."
          },
          {
            "title": "Sumar ambas superficies para obtener el área total $A_T$",
            "math": "A_T = A_{\\text{base}} + A_{\\text{lat}} = 36\\pi + 60\\pi = 96\\pi\\text{ cm}^2",
            "reason": "También puede factorizarse como $A_T = \\pi r(r + g) = 6\\pi(6 + 10) = 96\\pi\\text{ cm}^2$."
          }
        ],
        "simple": "Con $r = 6$ y $h = 8$, Pitágoras te da la pared inclinada $g = 10$. El volumen es un tercio de base por altura ($96\\pi$), y el área total es el círculo de abajo ($36\\pi$) más la pared curva ($60\\pi$), que curiosamente también suma $96\\pi$.",
        "alternativeMethods": [
          {
            "methodId": "angulos-arcos-circunferencia",
            "badge": "Método 2 · Desarrollo plano del área lateral como sector circular",
            "title": "Calcular $A_{\\text{lat}}$ usando $A_{\\text{sector}} = \\frac{s \\cdot R}{2}$",
            "when": "Te evita memorizar $\\pi r g$ entendiéndolo desde el área de un sector circular.",
            "steps": [
              "Al cortar y aplanar la pared lateral del cono obtienes un sector circular de radio $R = g = 10$.",
              "La longitud del borde curvo del sector es la circunferencia de la base: $s = 2\\pi r = 12\\pi$.",
              "Aplica $A_{\\text{sector}} = \\frac{s \\cdot R}{2} = \\frac{12\\pi \\cdot 10}{2} = 60\\pi$, y suma la base $36\\pi$ para obtener $96\\pi$."
            ],
            "result": "$A_T = 96\\pi\\text{ cm}^2$",
            "simple": "Si abres el cono con tijeras queda un abanico de radio $10$ y borde $12\\pi$; su área es $\\frac{\\text{arco} \\cdot \\text{radio}}{2} = 60\\pi$."
          },
          {
            "methodId": "semejanza-tales",
            "badge": "Método 3 · Escalamiento desde el cono $3\\text{-}4\\text{-}5$",
            "title": "Usar factor de escala $k = 2$ sobre el cono $(r=3, h=4, g=5)$",
            "when": "Práctico para verificar cálculos mentales rápidos con ternas pitagóricas.",
            "steps": [
              "Para el cono base $(r = 3, h = 4, g = 5)$: $V_1 = \\frac{1}{3}\\pi(9)(4) = 12\\pi$ y $A_{T1} = \\pi(3)(3 + 5) = 24\\pi$.",
              "Nuestro cono tiene dimensiones dobles ($k = 2$).",
              "Escalamos: $V = 2^3(12\\pi) = 96\\pi$ y $A_T = 2^2(24\\pi) = 96\\pi$."
            ],
            "result": "$V = 96\\pi\\text{ cm}^3$, $A_T = 96\\pi\\text{ cm}^2$",
            "simple": "Al duplicar un cono $3\\text{-}4\\text{-}5$, el área se multiplica por $4$ ($24\\pi \\to 96\\pi$) y el volumen por $8$ ($12\\pi \\to 96\\pi$)."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Usar grados directamente en $s = r\\theta$ o $A = \\frac{1}{2}r^2\\theta$",
        "wrong": "Para $r = 10$ y $\\theta = 60^\\circ$, escribir $s = 10 \\cdot 60 = 600$.",
        "right": "Convertir primero $\\theta = 60^\\circ = \\frac{\\pi}{3}\\text{ rad}$ y calcular $s = 10 \\cdot \\frac{\\pi}{3} = \\frac{10\\pi}{3}$.",
        "advice": "Las fórmulas con $\\theta$ sin factor $\\frac{\\pi}{180}$ son exclusivas de radianes.",
        "explanation": "Las fórmulas con $\\theta$ sin factor $\\frac{\\pi}{180}$ son exclusivas de radianes.",
        "simple": "Un círculo de radio $10$ mide apenas $62.8$ en toda su vuelta; un arco jamás puede medir $600$. Pasa siempre a radianes primero.",
        "methodId": "angulos-arcos-circunferencia"
      },
      {
        "title": "Escalar áreas o volúmenes con el factor lineal $k$ en lugar de $k^2$ o $k^3$",
        "wrong": "Si duplico los lados de un triángulo, su área se duplica.",
        "right": "Si duplico las longitudes ($k = 2$), el área se cuadruplica ($k^2 = 4$) y en 3D el volumen se multiplica por $8$ ($k^3 = 8$).",
        "advice": "Relaciona el exponente de $k$ con la dimensión de la magnitud: $1$D $\\to k^1$, $2$D (área) $\\to k^2$, $3$D (volumen) $\\to k^3$.",
        "explanation": "Relaciona el exponente de $k$ con la dimensión de la magnitud: $1$D $\\to k^1$, $2$D (área) $\\to k^2$, $3$D (volumen) $\\to k^3$.",
        "simple": "Un cuadrado de $2 \\times 2$ contiene $4$ cuadrados de $1 \\times 1$, no $2$. Cada dimensión aporta su propio factor $k$.",
        "methodId": "semejanza-tales"
      },
      {
        "title": "Confundir la altura perpendicular $h$ con la generatriz $g$ en el cono",
        "wrong": "Usar $A_{\\text{lat}} = \\pi r h$ o $V = \\frac{1}{3}\\pi r^2 g$.",
        "right": "Volumen usa altura vertical $h$ ($V = \\frac{1}{3}\\pi r^2 h$); área lateral usa generatriz inclinada $g$ ($A_{\\text{lat}} = \\pi r g$).",
        "advice": "Recuerda que $g = \\sqrt{r^2 + h^2} > h$: el volumen mide elevación vertical y el área lateral mide la superficie inclinada.",
        "explanation": "Recuerda que $g = \\sqrt{r^2 + h^2} > h$: el volumen mide elevación vertical y el área lateral mide la superficie inclinada.",
        "simple": "La pared que pintas está inclinada (usa $g$), mientras la altura del agua que llena el cono es vertical (usa $h$).",
        "methodId": "solidos-3d-areas-volumenes"
      },
      {
        "title": "En el teorema de secantes, multiplicar tramo exterior por cuerda interior",
        "wrong": "$PA \\cdot AB = PC \\cdot CD$ para secantes desde un punto exterior $P$.",
        "right": "$PA_{\\text{ext}} \\cdot PB_{\\text{total}} = PC_{\\text{ext}} \\cdot PD_{\\text{total}}$, donde $PB_{\\text{total}} = PA + AB$.",
        "advice": "Mide siempre ambos factores desde el punto exterior $P$: primero hasta el primer corte, y segundo hasta el segundo corte.",
        "explanation": "Mide siempre ambos factores desde el punto exterior $P$: primero hasta el primer corte, y segundo hasta el segundo corte.",
        "simple": "Desde afuera siempre es \"lo de afuera por TODO completo\", nunca \"lo de afuera por lo de adentro\".",
        "methodId": "potencia-cuerdas-tangentes"
      }
    ],
    "exercises": [
      {
        "id": "geo-3-ex1",
        "level": "basico",
        "statement": "Calcula la **suma de los ángulos interiores** (en grados) de un octágono convexo ($n = 8$ lados).",
        "answer": "1080",
        "alternatives": ["1080", "1080°"],
        "placeholder": "Suma en grados...",
        "whyCorrect": "Aplicando $(n - 2) \\cdot 180^\\circ$ con $n = 8$ resulta $6 \\cdot 180^\\circ = 1080^\\circ$.",
        "reviewTip": "Todo polígono convexo de $n$ lados se triangula en $n - 2$ triángulos de $180^\\circ$ cada uno.",
        "hints": [
          "Usa la fórmula de la suma de ángulos interiores: $\\Sigma_{\\text{int}} = (n - 2)\\cdot 180^\\circ$.",
          "Sustituye $n = 8$: $(8 - 2) \\cdot 180^\\circ = 6 \\cdot 180^\\circ$.",
          "Multiplica $6 \\times 180$."
        ],
        "solutionSteps": [
          "La fórmula de la suma interior de un polígono de $n$ lados es $(n - 2)\\cdot 180^\\circ$.",
          "Para un octágono ($n = 8$): $(8 - 2)\\cdot 180^\\circ = 6 \\cdot 180^\\circ$.",
          "Efectuamos la multiplicación: $1080^\\circ$."
        ],
        "methodId": "poligonos-regulares",
        "hintsByMethod": {
          "poligonos-regulares": [
            "Usa la fórmula de la suma de ángulos interiores: $\\Sigma_{\\text{int}} = (n - 2)\\cdot 180^\\circ$.",
            "Sustituye $n = 8$: $(8 - 2) \\cdot 180^\\circ = 6 \\cdot 180^\\circ$.",
            "Multiplica $6 \\times 180$."
          ],
          "angulos-arcos-circunferencia": [
            "En un octágono regular, cada ángulo exterior mide $\\frac{360^\\circ}{8} = 45^\\circ$.",
            "Luego cada ángulo interior mide $180^\\circ - 45^\\circ = 135^\\circ$.",
            "Multiplica $8 \\cdot 135^\\circ = 1080^\\circ$."
          ]
        }
      },
      {
        "id": "geo-3-ex2",
        "level": "basico",
        "statement": "En una circunferencia, un arco corresponde a un ángulo central de $110^\\circ$. ¿Cuántos grados mide cualquier **ángulo inscrito** que subtiende ese mismo arco?",
        "answer": "55",
        "alternatives": ["55", "55°"],
        "placeholder": "Ángulo inscrito en grados...",
        "whyCorrect": "Por el Teorema del Ángulo Inscrito, $\\alpha = \\frac{110^\\circ}{2} = 55^\\circ$.",
        "reviewTip": "El ángulo inscrito siempre mide exactamente la mitad del ángulo central del mismo arco.",
        "hints": [
          "Recuerda el Teorema del Ángulo Inscrito: $\\alpha_{\\text{inscrito}} = \\frac{1}{2}\\theta_{\\text{central}}$.",
          "Sustituye $\\theta_{\\text{central}} = 110^\\circ$.",
          "Divide $110 \\div 2$."
        ],
        "solutionSteps": [
          "Identificamos el ángulo central $\\theta = 110^\\circ$ subtendiendo el mismo arco.",
          "Aplicamos $\\alpha = \\frac{\\theta}{2} = \\frac{110^\\circ}{2}$.",
          "Obtenemos $\\alpha = 55^\\circ$."
        ],
        "methodId": "angulos-arcos-circunferencia",
        "hintsByMethod": {
          "angulos-arcos-circunferencia": [
            "Recuerda el Teorema del Ángulo Inscrito: $\\alpha_{\\text{inscrito}} = \\frac{1}{2}\\theta_{\\text{central}}$.",
            "Sustituye $\\theta_{\\text{central}} = 110^\\circ$.",
            "Divide $110 \\div 2$."
          ],
          "poligonos-regulares": [
            "Si el vértice inscrito se conecta con el centro, se forman triángulos isósceles cuyos radios son iguales.",
            "La propiedad universal de esos triángulos garantiza $\\angle_{\\text{central}} = 2\\angle_{\\text{inscrito}}$.",
            "Despeja $\\frac{110^\\circ}{2} = 55^\\circ$."
          ]
        }
      },
      {
        "id": "geo-3-ex3",
        "level": "intermedio",
        "statement": "Dos triángulos son semejantes con razón de semejanza lineal $k = 3$. Si el área del triángulo pequeño es $14\\text{ cm}^2$, ¿cuál es el área del triángulo grande (en $\\text{cm}^2$)?",
        "answer": "126",
        "alternatives": ["126"],
        "placeholder": "Área en cm²...",
        "whyCorrect": "Las áreas de figuras semejantes escalan con el cuadrado de la razón lineal: $A_2 = k^2 A_1 = 3^2 \\cdot 14 = 9 \\cdot 14 = 126\\text{ cm}^2$.",
        "reviewTip": "No multipliques por $k = 3$; para áreas siempre multiplica por $k^2$.",
        "hints": [
          "Recuerda la ley de escalamiento de áreas en figuras semejantes: $\\frac{A_2}{A_1} = k^2$.",
          "Eleva al cuadrado la razón lineal: $k^2 = 3^2 = 9$.",
          "Multiplica $9 \\cdot 14$."
        ],
        "solutionSteps": [
          "Como los triángulos son semejantes con factor lineal $k = 3$, la razón entre sus áreas es $k^2 = 9$.",
          "Planteamos $A_{\\text{grande}} = 9 \\cdot A_{\\text{pequeño}} = 9 \\cdot 14$.",
          "Calculamos el resultado: $A_{\\text{grande}} = 126\\text{ cm}^2$."
        ],
        "methodId": "semejanza-tales",
        "hintsByMethod": {
          "semejanza-tales": [
            "Recuerda la ley de escalamiento de áreas en figuras semejantes: $\\frac{A_2}{A_1} = k^2$.",
            "Eleva al cuadrado la razón lineal: $k^2 = 3^2 = 9$.",
            "Multiplica $9 \\cdot 14$."
          ],
          "solidos-3d-areas-volumenes": [
            "Piensa en $A = \\frac{b \\cdot h}{2}$: al triplicar tanto la base ($3b$) como la altura ($3h$), el área queda $\\frac{(3b)(3h)}{2} = 9 \\cdot \\frac{bh}{2}$.",
            "Sustituye el área original $14$.",
            "Opera $9 \\cdot 14 = 126$."
          ]
        }
      },
      {
        "id": "geo-3-ex4",
        "level": "intermedio",
        "statement": "Dos cuerdas se intersectan dentro de una circunferencia. La primera queda dividida en segmentos de longitudes $4$ y $9$; la segunda en segmentos de longitudes $6$ y $x$. Calcula el valor de $x$.",
        "answer": "6",
        "alternatives": ["6"],
        "placeholder": "Valor de x...",
        "whyCorrect": "Por el Teorema de las Cuerdas, $4 \\cdot 9 = 6 \\cdot x \\implies 36 = 6x \\implies x = 6$.",
        "reviewTip": "Iguala el producto de los dos segmentos de una cuerda con el producto de los dos segmentos de la otra.",
        "hints": [
          "Aplica el Teorema de las Cuerdas Secantes: $a \\cdot b = c \\cdot d$.",
          "Sustituye los segmentos dados: $4 \\cdot 9 = 6 \\cdot x$.",
          "Despeja $x = \\frac{36}{6}$."
        ],
        "solutionSteps": [
          "Por potencia interior de un punto (Teorema de Cuerdas): $4 \\cdot 9 = 6 \\cdot x$.",
          "Multiplicamos el lado izquierdo: $36 = 6x$.",
          "Dividimos entre $6$: $x = 6$."
        ],
        "methodId": "potencia-cuerdas-tangentes",
        "hintsByMethod": {
          "potencia-cuerdas-tangentes": [
            "Aplica el Teorema de las Cuerdas Secantes: $a \\cdot b = c \\cdot d$.",
            "Sustituye los segmentos dados: $4 \\cdot 9 = 6 \\cdot x$.",
            "Despeja $x = \\frac{36}{6}$."
          ],
          "semejanza-tales": [
            "Al unir los extremos se forman dos triángulos semejantes donde $\\frac{4}{6} = \\frac{x}{9}$.",
            "Multiplica en cruz: $6x = 4 \\cdot 9 = 36$.",
            "Despeja $x = 6$."
          ]
        }
      },
      {
        "id": "geo-3-ex5",
        "level": "avanzado",
        "statement": "Un cono circular recto tiene radio de la base $r = 3\\text{ cm}$ y altura $h = 4\\text{ cm}$. Su volumen exacto se escribe como $V = k\\pi\\text{ cm}^3$. ¿Cuál es el valor de $k$?",
        "answer": "12",
        "alternatives": ["12"],
        "placeholder": "Valor de k...",
        "whyCorrect": "$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi (3^2)(4) = \\frac{36\\pi}{3} = 12\\pi$, por lo que $k = 12$.",
        "reviewTip": "No olvides el factor $\\frac{1}{3}$ del volumen de un cono y eleva al cuadrado el radio $r$, no la altura $h$.",
        "hints": [
          "Plantea la fórmula del volumen del cono: $V = \\frac{1}{3}\\pi r^2 h$.",
          "Sustituye $r = 3$ y $h = 4$: $V = \\frac{1}{3}\\pi (9)(4)$.",
          "Simplifica $\\frac{36}{3}$ para leer el coeficiente $k$ de $\\pi$."
        ],
        "solutionSteps": [
          "Fórmula del volumen de un cono recto: $V = \\frac{1}{3}\\pi r^2 h$.",
          "Sustituimos $r = 3$ y $h = 4$: $V = \\frac{1}{3}\\pi (3^2)(4) = \\frac{1}{3}\\pi (36) = 12\\pi$.",
          "Comparando con $V = k\\pi$, obtenemos $k = 12$."
        ],
        "methodId": "solidos-3d-areas-volumenes",
        "hintsByMethod": {
          "solidos-3d-areas-volumenes": [
            "Plantea la fórmula del volumen del cono: $V = \\frac{1}{3}\\pi r^2 h$.",
            "Sustituye $r = 3$ y $h = 4$: $V = \\frac{1}{3}\\pi (9)(4)$.",
            "Simplifica $\\frac{36}{3}$ para leer el coeficiente $k$ de $\\pi$."
          ],
          "semejanza-tales": [
            "El cilindro envolvente de igual base y altura tiene volumen $\\pi(3^2)(4) = 36\\pi$.",
            "El cono ocupa exactamente $\\frac{1}{3}$ del volumen de ese cilindro.",
            "Divide $\\frac{36}{3} = 12$, luego $k = 12$."
          ]
        }
      },
      {
        "id": "geo-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula el número total de diagonales $D$ de un decágono convexo ($n = 10$ lados).",
        "answer": "35",
        "alternatives": [
          "35"
        ],
        "placeholder": "Número de diagonales...",
        "whyCorrect": "Aplicando $D = \\frac{n(n - 3)}{2}$ con $n = 10$ se obtiene $D = \\frac{10 \\cdot 7}{2} = 35$.",
        "reviewTip": "Recuerda que desde cada vértice salen $(n - 3)$ diagonales (se excluyen el propio vértice y sus $2$ adyacentes) y se divide entre $2$ para no contar cada diagonal dos veces.",
        "hints": [
          "Utiliza la fórmula del número total de diagonales de un polígono convexo de $n$ lados: $D = \\frac{n(n - 3)}{2}$.",
          "Sustituye $n = 10$: $D = \\frac{10(10 - 3)}{2} = \\frac{10 \\cdot 7}{2}$.",
          "Efectúa la operación $\\frac{70}{2} = 35$."
        ],
        "solutionSteps": [
          "Escribimos la fórmula para el total de diagonales: $D = \\frac{n(n - 3)}{2}$.",
          "Sustituimos $n = 10$: $D = \\frac{10(10 - 3)}{2} = \\frac{10 \\cdot 7}{2}$.",
          "Simplificamos: $D = \\frac{70}{2} = 35$."
        ],
        "methodId": "poligonos-regulares",
        "hintsByMethod": {
          "poligonos-regulares": [
            "Utiliza la fórmula del número total de diagonales de un polígono convexo de $n$ lados: $D = \\frac{n(n - 3)}{2}$.",
            "Sustituye $n = 10$: $D = \\frac{10(10 - 3)}{2} = \\frac{10 \\cdot 7}{2}$.",
            "Efectúa la operación $\\frac{70}{2} = 35$."
          ],
          "semejanza-tales": [
            "De los $10$ vértices, cualquier par forma un segmento: hay $\\binom{10}{2} = \\frac{10 \\cdot 9}{2} = 45$ segmentos en total.",
            "De esos $45$ segmentos, exactamente $n = 10$ son los lados del decágono.",
            "Resta los lados del total de pares de vértices: $45 - 10 = 35$ diagonales."
          ]
        }
      },
      {
        "id": "geo-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Desde un punto exterior a una circunferencia se traza una tangente de longitud $t$ y una secante con segmento externo $a = 4$ y longitud total $b = 16$. Calcula $t$.",
        "answer": "8",
        "alternatives": [
          "8"
        ],
        "placeholder": "Valor exacto de t...",
        "whyCorrect": "Por el teorema tangente-secante, $t^2 = a \\cdot b = 4 \\cdot 16 = 64$, por lo que $t = \\sqrt{64} = 8$.",
        "reviewTip": "En el teorema tangente-secante $t^2 = a \\cdot b$, asegúrate de usar el segmento externo $a = 4$ multiplicado por la longitud total $b = 16$ y sacar raíz al final.",
        "hints": [
          "Aplica el teorema de la potencia de un punto (tangente-secante): $t^2 = a \\cdot b$.",
          "Sustituye $a = 4$ y $b = 16$: $t^2 = 4 \\cdot 16 = 64$.",
          "Extrae la raíz cuadrada positiva: $t = \\sqrt{64}$."
        ],
        "solutionSteps": [
          "Planteamos el teorema tangente-secante: $t^2 = a \\cdot b$.",
          "Sustituimos los datos $a = 4$ y $b = 16$: $t^2 = 4 \\cdot 16 = 64$.",
          "Como $t > 0$, extraemos la raíz cuadrada: $t = \\sqrt{64} = 8$."
        ],
        "methodId": "potencia-cuerdas-tangentes",
        "hintsByMethod": {
          "potencia-cuerdas-tangentes": [
            "Aplica el teorema de la potencia de un punto (tangente-secante): $t^2 = a \\cdot b$.",
            "Sustituye $a = 4$ y $b = 16$: $t^2 = 4 \\cdot 16 = 64$.",
            "Extrae la raíz cuadrada positiva: $t = \\sqrt{64}$."
          ],
          "semejanza-tales": [
            "Los triángulos formados por el punto exterior, el punto de tangencia y los dos cortes de la secante son semejantes (criterio AA).",
            "De la semejanza resulta la proporción $\\frac{t}{a} = \\frac{b}{t}$, es decir $\\frac{t}{4} = \\frac{16}{t}$.",
            "Despeja $t^2 = 64$, de donde $t = 8$."
          ]
        }
      },
      {
        "id": "geo-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Si una esfera tiene área superficial $A = 144\\pi$, calcula su volumen exacto $V$ en términos de $\\pi$ (ej. `k*pi`).",
        "answer": "288*pi",
        "alternatives": [
          "288*pi",
          "288pi",
          "288\\pi"
        ],
        "placeholder": "Ej. k*pi...",
        "whyCorrect": "De $4\\pi r^2 = 144\\pi$ obtenemos $r^2 = 36 \\implies r = 6$, y al sustituir en $V = \\frac{4}{3}\\pi r^3$ resulta $V = \\frac{4}{3}\\pi (216) = 288\\pi$.",
        "reviewTip": "Despeja primero el radio desde $A = 4\\pi r^2 = 144\\pi$ ($r = 6$) antes de evaluar $V = \\frac{4}{3}\\pi r^3$.",
        "hints": [
          "Iguala la fórmula del área superficial de la esfera al dato: $4\\pi r^2 = 144\\pi$.",
          "Divide entre $4\\pi$ para obtener $r^2 = 36$, de donde $r = 6$.",
          "Sustituye $r = 6$ en la fórmula de volumen $V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi(6^3)$."
        ],
        "solutionSteps": [
          "Hallamos el radio usando $A = 4\\pi r^2$: $4\\pi r^2 = 144\\pi \\implies r^2 = 36 \\implies r = 6$.",
          "Aplicamos la fórmula del volumen esférico: $$V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi (6^3) = \\frac{4}{3}\\pi (216)$$",
          "Simplificamos $\\frac{216}{3} = 72$ y multiplicamos por $4$: $V = 4 \\cdot 72\\pi = 288\\pi$."
        ],
        "methodId": "solidos-3d-areas-volumenes",
        "hintsByMethod": {
          "solidos-3d-areas-volumenes": [
            "Iguala la fórmula del área superficial de la esfera al dato: $4\\pi r^2 = 144\\pi$.",
            "Divide entre $4\\pi$ para obtener $r^2 = 36$, de donde $r = 6$.",
            "Sustituye $r = 6$ en la fórmula de volumen $V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi(6^3)$."
          ],
          "semejanza-tales": [
            "Observa la relación directa entre volumen y área de una esfera: $V = \\frac{1}{3} r \\cdot A$.",
            "Como $A = 4\\pi r^2 = 144\\pi$ implica $r = 6$, sustituye $r = 6$ y $A = 144\\pi$.",
            "Calcula $V = \\frac{1}{3}(6)(144\\pi) = 2(144\\pi) = 288\\pi$."
          ]
        }
      },
      {
        "id": "geo-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "potencia-cuerdas-tangentes",
        "statement": "Desde un punto exterior $P$ a una circunferencia se trazan dos secantes: la primera tiene segmento externo $a = 4$ y segmento interno (cuerda) $b = 11$; la segunda tiene segmento externo $c = 5$. Calcula la longitud del segmento interno $d$ de la segunda secante.",
        "answer": "7",
        "alternatives": [
          "7",
          "d = 7"
        ],
        "placeholder": "Longitud exacta de d...",
        "whyCorrect": "Por el teorema de las secantes (potencia de un punto), $a(a + b) = c(c + d) \\iff 4(4 + 11) = 5(5 + d) \\iff 60 = 5(5 + d) \\iff 12 = 5 + d \\iff d = 7$.",
        "reviewTip": "El teorema de las secantes multiplica el segmento EXTERNO por la secante TOTAL ($a(a + b)$, jamás $a \\cdot b$).",
        "hints": [
          "Recuerda el teorema de las secantes: $(\\text{externo}) \\times (\\text{total}) = a(a + b) = c(c + d)$.",
          "Calcula la potencia con la primera secante: $4 \\cdot (4 + 11) = 4 \\cdot 15 = 60$.",
          "Iguala $5(5 + d) = 60$, divide entre $5$ y despeja $d$."
        ],
        "solutionSteps": [
          "Aplicamos el teorema de las dos secantes desde un punto exterior: $a(a + b) = c(c + d)$ ($\\because$ ambos productos igualan la potencia de $P$).",
          "Sustituimos los datos conocidos: $4(4 + 11) = 5(5 + d) \\iff 4(15) = 5(5 + d) \\iff 60 = 5(5 + d)$.",
          "Dividimos entre $5 \\neq 0$ y despejamos: $12 = 5 + d \\iff d = 7$ ($\\because 7 > 0$ es una longitud válida) $\\implies \\therefore\\; d = 7 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "potencia-cuerdas-tangentes": [
            "Recuerda el teorema de las secantes: $(\\text{externo}) \\times (\\text{total}) = a(a + b) = c(c + d)$.",
            "Calcula la potencia con la primera secante: $4 \\cdot (4 + 11) = 4 \\cdot 15 = 60$.",
            "Iguala $5(5 + d) = 60$, divide entre $5$ y despeja $d$."
          ],
          "semejanza-tales": [
            "Los triángulos formados al unir los extremos alternos de ambas secantes son semejantes por el criterio AA (comparten el ángulo en $P$ y tienen ángulos inscritos iguales).",
            "La proporción de lados homólogos da $\\frac{a}{c} = \\frac{c + d}{a + b} \\iff \\frac{4}{5} = \\frac{5 + d}{15}$.",
            "Despeja $5 + d = 12 \\iff d = 7$."
          ]
        }
      },
      {
        "id": "geo-3-ex10",
        "level": "avanzado",
        "style": "aplicado",
        "methodId": "solidos-3d-areas-volumenes",
        "statement": "Un cono circular recto de radio $R = 6\\text{ cm}$ y altura $H = 12\\text{ cm}$ se corta mediante un plano paralelo a su base exactamente a la mitad de su altura (a $6\\text{ cm}$ del vértice), formando un tronco de cono en la parte inferior. Calcula el volumen exacto del tronco de cono en términos de $\\pi$ (escribe p. ej. `k*pi`).",
        "answer": "126*pi",
        "alternatives": [
          "126*pi",
          "126pi"
        ],
        "placeholder": "Volumen exacto en términos de pi (ej. 126*pi)...",
        "whyCorrect": "El volumen del cono completo es $V_{\\text{total}} = \\frac{1}{3}\\pi(6^2)(12) = 144\\pi$. Por semejanza con razón lineal $k = \\frac{1}{2}$, el cono superior tiene volumen $k^3 V_{\\text{total}} = \\frac{1}{8}(144\\pi) = 18\\pi$. Restando, $V_{\\text{tronco}} = 144\\pi - 18\\pi = 126\\pi$.",
        "reviewTip": "Cuando un cono o pirámide se secciona paralelamente a la base a razón lineal $k$, el volumen de la punta escala como $k^3$, y el tronco conserva la fracción $1 - k^3$.",
        "hints": [
          "Calcula el volumen del cono completo: $V_{\\text{total}} = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi (6^2)(12) = 144\\pi$.",
          "Por semejanza a media altura ($k = \\frac{6}{12} = \\frac{1}{2}$), el cono superior tiene radio $r = 3\\text{ cm}$, altura $h = 6\\text{ cm}$ y volumen $V_{\\text{sup}} = \\frac{1}{3}\\pi(3^2)(6) = 18\\pi$.",
          "Resta $V_{\\text{tronco}} = V_{\\text{total}} - V_{\\text{sup}}$ y expresa en términos de $\\pi$."
        ],
        "solutionSteps": [
          "Calculamos el volumen del cono original: $V_{\\text{total}} = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi (6)^2(12) = 144\\pi\\text{ cm}^3$.",
          "Por semejanza de triángulos en el corte a altura $h = 6\\text{ cm}$, la razón lineal es $k = \\frac{6}{12} = \\frac{1}{2}$, luego $r = kR = 3\\text{ cm}$ y $V_{\\text{sup}} = k^3 V_{\\text{total}} = \\frac{1}{8}(144\\pi) = 18\\pi\\text{ cm}^3$.",
          "Restamos para obtener el tronco de cono: $V_{\\text{tronco}} = 144\\pi - 18\\pi = 126\\pi\\text{ cm}^3$ (comprobación: $\\frac{1}{3}\\pi(6)(6^2 + 6\\cdot 3 + 3^2) = 2\\pi(63) = 126\\pi$) $\\implies \\therefore\\; V = 126\\pi\\text{ cm}^3 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "solidos-3d-areas-volumenes": [
            "Calcula el volumen del cono completo: $V_{\\text{total}} = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi (6^2)(12) = 144\\pi$.",
            "Por semejanza a media altura ($k = \\frac{6}{12} = \\frac{1}{2}$), el cono superior tiene radio $r = 3\\text{ cm}$, altura $h = 6\\text{ cm}$ y volumen $V_{\\text{sup}} = \\frac{1}{3}\\pi(3^2)(6) = 18\\pi$.",
            "Resta $V_{\\text{tronco}} = V_{\\text{total}} - V_{\\text{sup}}$ y expresa en términos de $\\pi$."
          ],
          "semejanza-tales": [
            "La razón lineal entre el cono superior y el cono completo es $k = \\frac{1}{2}$.",
            "La razón de volúmenes es $k^3 = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$, por lo que el tronco conserva $\\frac{7}{8}$ del volumen total.",
            "Calcula $\\frac{7}{8} \\cdot 144\\pi = 7 \\cdot 18\\pi = 126\\pi$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "angulos-arcos-circunferencia",
        "question": "Si un triángulo está inscrito en una circunferencia y uno de sus lados coincide con un diámetro, el ángulo opuesto al diámetro mide siempre:",
        "options": ["$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
        "correctIndex": 2,
        "explanation": "Un diámetro subtiende un ángulo central de $180^\\circ$; por el Teorema del Ángulo Inscrito (Tales), el ángulo opuesto mide $\\frac{180^\\circ}{2} = 90^\\circ$."
      },
      {
        "methodId": "poligonos-regulares",
        "question": "¿Cuántas diagonales en total posee un hexágono convexo ($n = 6$)?",
        "options": ["$6$", "$9$", "$12$", "$18$"],
        "correctIndex": 1,
        "explanation": "Aplicando $D = \\frac{n(n - 3)}{2}$ con $n = 6$ resulta $D = \\frac{6 \\cdot 3}{2} = 9$ diagonales."
      },
      {
        "methodId": "semejanza-tales",
        "question": "Si duplicamos el radio de una esfera ($k = 2$), ¿qué ocurre con su área superficial y su volumen?",
        "options": [
          "El área se duplica y el volumen se cuadruplica",
          "El área se cuadruplica y el volumen se multiplica por $6$",
          "El área se cuadruplica y el volumen se multiplica por $8$",
          "Ambos se multiplican por $8$"
        ],
        "correctIndex": 2,
        "explanation": "Con factor lineal $k = 2$, el área escala como $k^2 = 4$ y el volumen escala como $k^3 = 8$."
      },
      {
        "methodId": "potencia-cuerdas-tangentes",
        "question": "Desde un punto externo $P$ se traza una tangente $PT = 6$ y una secante cuyo tramo exterior mide $PA = 3$. ¿Cuál es la longitud total $PB$ de la secante?",
        "options": ["$9$", "$12$", "$18$", "$6$"],
        "correctIndex": 1,
        "explanation": "Por el teorema tangente-secante, $PT^2 = PA \\cdot PB \\implies 36 = 3 \\cdot PB \\implies PB = 12$."
      },
      {
        "methodId": "solidos-3d-areas-volumenes",
        "question": "Un cilindro y un cono tienen exactamente el mismo radio $r$ y la misma altura $h$. Si el volumen del cilindro es $90\\text{ cm}^3$, ¿cuál es el volumen del cono?",
        "options": ["$45\\text{ cm}^3$", "$30\\text{ cm}^3$", "$22.5\\text{ cm}^3$", "$15\\text{ cm}^3$"],
        "correctIndex": 1,
        "explanation": "El volumen del cono es exactamente un tercio del cilindro con igual base y altura: $\\frac{90}{3} = 30\\text{ cm}^3$."
      }
    ]
  });
})(window.MatInteractiva);
