/* ==========================================================================
   MATETIC - Tema Autónomo: Probabilidad y Estadística — Variables Aleatorias, Esperanza Matemática y Distribuciones Binomial y Normal
   Archivo: js/data/topics/prob-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('probabilidad', {
    "id": "prob-3",
    "title": "Variables Aleatorias, Esperanza Matemática y Distribuciones Binomial y Normal",
    "summary": "Variables aleatorias discretas y continuas, esperanza matemática E[X], varianza Var(X), distribución Binomial B(n, p), distribución Normal N(μ, σ²), puntajes Z y regla empírica 68-95-99.7%.",
    "graphPreset": "exp(-0.5*x^2) / sqrt(2*pi)",
    "interactiveGraph": {
      "mode": "general",
      "title": "Campana de Gauss: Distribución Normal N(μ, σ²)",
      "description": "Visualiza la curva de densidad Normal estándar $N(0, 1)$ y observa cómo cambiar la media $\\mu$ desplaza el centro y cambiar $\\sigma$ ensancha o afila la campana.",
      "fnExpr": "exp(-0.5*x^2) / sqrt(2*pi)",
      "initialX0": 0,
      "presets": [
        {
          "label": "Normal estándar $N(0, 1)$",
          "expr": "exp(-0.5*x^2) / sqrt(2*pi)",
          "x0": 0
        },
        {
          "label": "Desplazada $N(2, 1)$",
          "expr": "exp(-0.5*(x - 2)^2) / sqrt(2*pi)",
          "x0": 2
        },
        {
          "label": "Más concentrada $N(0, 0.5^2)$",
          "expr": "exp(-0.5*(x/0.5)^2) / (0.5*sqrt(2*pi))",
          "x0": 0
        }
      ]
    },
    "theory": {
      "intro": [
        "Una **variable aleatoria** $X$ asigna un número real a cada resultado de un experimento aleatorio, permitiendo estudiar la incertidumbre con herramientas algebraicas y del Cálculo. Según sus valores posibles se clasifica en **discreta** (valores contables, como el número de caras) o **continua** (intervalos reales, como estatura o tiempo).",
        "El resumen más importante de cualquier variable aleatoria son su **esperanza matemática** $\\mu = E[X]$ (centro de masa o promedio teórico a largo plazo) y su **varianza** $\\sigma^2 = \\operatorname{Var}(X)$ (dispersión). Dos modelos universales dominan la ciencia y la ingeniería: la **distribución Binomial** $B(n, p)$ (discreta) y la **distribución Normal** $N(\\mu, \\sigma^2)$ (continua)."
      ],
      "prerequisites": [
        "Probabilidad básica, eventos independientes y combinaciones $\\binom{n}{k}$.",
        "Sumatorias ($\\Sigma$) y potencias decimales.",
        "Interpretación de áreas bajo una curva y promedio ponderado."
      ],
      "detailedExplanation": [
        "Para una **variable aleatoria discreta** $X$ con función de masa $p_i = P(X = x_i)$ (tal que $p_i \\ge 0$ y $\\sum p_i = 1$), la **esperanza matemática** es el promedio ponderado $E[X] = \\sum x_i p_i$, y la **varianza** es $\\operatorname{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$, cuya raíz positiva $\\sigma = \\sqrt{\\operatorname{Var}(X)}$ es la desviación estándar. Bajo una transformación lineal $Y = aX + b$, la esperanza cumple $E[aX + b] = aE[X] + b$, mientras la varianza ignora el corrimiento $b$ y escala cuadráticamente: $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$.",
        "Una variable sigue una **distribución Binomial** $X \\sim B(n, p)$ cuando cuenta el número de éxitos en $n$ ensayos de Bernoulli **independientes** con la misma probabilidad de éxito $p$ en cada intento. Su probabilidad exacta es $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}$ para $k = 0, 1, \\dots, n$, con media $\\mu = np$ y varianza $\\sigma^2 = np(1 - p)$.",
        "Una variable continua sigue una **distribución Normal** $X \\sim N(\\mu, \\sigma^2)$ cuando su densidad es la campana de Gauss $f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x - \\mu}{\\sigma}\\right)^2}$, simétrica alrededor de $\\mu$ y con área total igual a $1$. Cualquier Normal se reduce a la **Normal estándar** $Z \\sim N(0, 1)$ mediante la **estandarización** $Z = \\frac{X - \\mu}{\\sigma}$, y cumple la **regla empírica**: aproximadamente el $68\\%$ de los datos cae en $\\mu \\pm \\sigma$, el $95\\%$ en $\\mu \\pm 2\\sigma$ y el $99.7\\%$ en $\\mu \\pm 3\\sigma$."
      ],
      "simpleIntro": "La esperanza matemática $E[X]$ es el promedio que obtendrías si repitieras un experimento miles de veces, y la varianza mide qué tan dispersos salen los resultados. La Binomial cuenta cuántos éxitos logras en $n$ intentos repetidos e iguales, mientras la Normal es la famosa campana simétrica que modela estaturas, notas y errores de medición.",
      "simplePrereqs": "Solo necesitas dominar probabilidades básicas, combinaciones $\\binom{n}{k}$ y operaciones con decimales y raíces cuadradas.",
      "detailedSimple": [
        "Para calcular $E[X]$ multiplica cada valor posible por su probabilidad y suma todo; recuerda que sumar una constante $b$ mueve el promedio en $+b$ pero NO cambia la dispersión (varianza), mientras multiplicar por $a$ multiplica la varianza por $a^2$.",
        "Usa Binomial siempre que tengas $n$ intentos independientes con dos salidas (éxito/fracaso) y la misma chance $p$: el promedio de éxitos es simplemente $n \\cdot p$.",
        "El puntaje $Z = \\frac{X - \\mu}{\\sigma}$ te dice cuántas desviaciones estándar estás arriba o abajo del promedio: entre $-1$ y $+1$ vive el $68\\%$, entre $-2$ y $+2$ el $95\\%$, y entre $-3$ y $+3$ el $99.7\\%$."
      ],
      "concepts": [
        {
          "title": "Esperanza Matemática $E[X]$",
          "body": "Promedio ponderado de todos los valores posibles por sus probabilidades: $E[X] = \\sum x_i P(X = x_i)$. No tiene por qué ser uno de los valores posibles de $X$ (p. ej. $E[\\text{dado}] = 3.5$).",
          "simple": "Es el punto de equilibrio de la distribución; en un juego justo donde no pierdes ni ganas a largo plazo, la ganancia esperada es $E[X] = 0$."
        },
        {
          "title": "Condiciones del Modelo Binomial $B(n, p)$",
          "body": "Requiere $4$ condiciones: número fijo $n$ de ensayos, dos resultados (éxito/fracaso), ensayos independientes y probabilidad de éxito $p$ constante.",
          "simple": "Acrónimo útil: Fijo ($n$), Dos salidas, Independientes, Probabilidad constante ($p$). Si sacas sin reposición de un grupo chico, $p$ cambia y ya no es Binomial."
        },
        {
          "title": "Estandarización (Puntaje $Z$)",
          "body": "$Z = \\frac{X - \\mu}{\\sigma}$ transforma cualquier distribución Normal $N(\\mu, \\sigma^2)$ en la estándar $N(0, 1)$, midiendo la distancia a la media en unidades de $\\sigma$.",
          "simple": "Un puntaje $Z = +2$ significa \"dos desviaciones estándar por encima del promedio\", sin importar si medimos centímetros, segundos o puntos."
        },
        {
          "title": "Probabilidad Continua como Área",
          "body": "En una variable continua (como la Normal), $P(X = a) = 0$ para cualquier punto aislado, y las probabilidades se miden sobre intervalos $P(a \\le X \\le b) = \\int_a^b f(x)\\,dx$.",
          "simple": "En una curva continua no hay diferencia entre $<$ y $\\le$ porque un punto aislado tiene ancho cero y área cero."
        }
      ],
      "formulas": [
        {
          "label": "Esperanza matemática, varianza y transformaciones lineales",
          "expr": "E[X] = \\sum x_i p_i \\quad ; \\quad \\operatorname{Var}(X) = E[X^2] - (E[X])^2 \\quad ; \\quad E[aX + b] = aE[X] + b \\quad ; \\quad \\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)",
          "note": "La desviación estándar cumple $\\sigma(aX + b) = |a|\\sigma(X)$.",
          "simple": "Para la varianza usa casi siempre el atajo $E[X^2] - \\mu^2$; es más limpio que restar la media a cada dato."
        },
        {
          "label": "Distribución Binomial $X \\sim B(n, p)$",
          "expr": "P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k} \\quad ; \\quad \\mu = np \\quad ; \\quad \\sigma^2 = np(1 - p) \\quad ; \\quad \\sigma = \\sqrt{np(1 - p)}",
          "note": "Válida para $k \\in \\{0, 1, \\dots, n\\}$ y $0 \\le p \\le 1$.",
          "simple": "$\\binom{n}{k}$ cuenta las posiciones de los $k$ éxitos, $p^k$ es la chance de esos éxitos y $(1-p)^{n-k}$ la de los fracasos."
        },
        {
          "label": "Distribución Normal, estandarización $Z$ y regla empírica",
          "expr": "Z = \\frac{X - \\mu}{\\sigma} \\iff X = \\mu + Z\\sigma \\quad ; \\quad P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 0.68, \\quad \\pm 2\\sigma \\approx 0.95, \\quad \\pm 3\\sigma \\approx 0.997",
          "note": "Por simetría de la campana alrededor de $0$: $P(Z > z) = P(Z < -z) = 1 - P(Z \\le z)$.",
          "simple": "Si $95\\%$ está dentro de $\\mu \\pm 2\\sigma$, queda un $5\\%$ repartido en las dos colas: $2.5\\%$ a la izquierda y $2.5\\%$ a la derecha."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de Varianza",
          "title": "Fórmula Computacional de la Varianza y Escalamiento Lineal",
          "hypothesis": "Sea $X$ una variable aleatoria discreta con media finita $\\mu = E[X]$ y segundo momento finito $E[X^2]$, y sean $a, b \\in \\mathbb{R}$.",
          "statement": "$\\operatorname{Var}(X) = E[X^2] - \\mu^2$ y $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$.",
          "proofSteps": [
            "Partimos de la definición $\\operatorname{Var}(X) = E[(X - \\mu)^2]$ y expandimos el cuadrado: $E[X^2 - 2\\mu X + \\mu^2]$.",
            "Por linealidad de la esperanza: $E[X^2] - 2\\mu E[X] + \\mu^2 = E[X^2] - 2\\mu^2 + \\mu^2 = E[X^2] - \\mu^2$.",
            "Para $Y = aX + b$, su media es $\\mu_Y = a\\mu + b$, por lo que $Y - \\mu_Y = (aX + b) - (a\\mu + b) = a(X - \\mu)$.",
            "Elevando al cuadrado y tomando esperanza: $\\operatorname{Var}(aX + b) = E[a^2(X - \\mu)^2] = a^2 E[(X - \\mu)^2] = a^2\\operatorname{Var}(X)$. $\\blacksquare$"
          ],
          "simple": "Sumar $+b$ corre todos los datos y también el promedio en $+b$, así que las distancias al promedio no cambian nada; multiplicar por $a$ estira cada distancia por $a$, y al elevar al cuadrado sale $a^2$."
        },
        {
          "badge": "Teorema de la Binomial",
          "title": "Media y Varianza de la Distribución Binomial $B(n, p)$",
          "hypothesis": "Sea $X \\sim B(n, p)$ el número total de éxitos en $n$ ensayos independientes de Bernoulli $I_1, \\dots, I_n$, cada uno con $P(I_j = 1) = p$ y $P(I_j = 0) = 1 - p$.",
          "statement": "$E[X] = np$ y $\\operatorname{Var}(X) = np(1 - p)$.",
          "proofSteps": [
            "Descomponemos $X = I_1 + I_2 + \\dots + I_n$, donde cada indicadora $I_j$ vale $1$ si el ensayo $j$ es éxito y $0$ si es fracaso.",
            "Para una sola Bernoulli: $E[I_j] = 1\\cdot p + 0\\cdot(1-p) = p$ y $E[I_j^2] = 1^2\\cdot p = p$, luego $\\operatorname{Var}(I_j) = p - p^2 = p(1 - p)$.",
            "Por linealidad de la esperanza: $E[X] = \\sum_{j=1}^{n} E[I_j] = np$.",
            "Como los ensayos $I_1, \\dots, I_n$ son independientes, las varianzas se suman directamente: $\\operatorname{Var}(X) = \\sum_{j=1}^{n} \\operatorname{Var}(I_j) = np(1 - p)$. $\\blacksquare$"
          ],
          "simple": "Una Binomial es simplemente sumar $n$ monedas independientes que valen $1$ o $0$; cada una tiene promedio $p$ y varianza $p(1-p)$, así que $n$ copias dan $np$ y $np(1-p)$."
        }
      ]
    },
    "methods": [
      {
        "id": "esperanza-varianza-discreta",
        "badge": "Forma 1 · Esperanza y Varianza Discreta",
        "title": "Cálculo tabular de $E[X]$, $E[X^2]$ y $\\operatorname{Var}(X)$",
        "when": "Cuando conoces la tabla de valores $x_i$ y probabilidades $p_i$ de una variable discreta (juegos, rifas, ganancias, demandas).",
        "idea": "Verifica primero que $\\sum p_i = 1$; arma columnas para $x_i p_i$ y $x_i^2 p_i$, suma ambas y aplica $\\operatorname{Var}(X) = E[X^2] - (E[X])^2$.",
        "simple": "Haz dos sumas rápidas: valor por probabilidad ($E[X]$) y cuadrado por probabilidad ($E[X^2]$); luego resta el cuadrado del primero al segundo.",
        "steps": [
          "Comprueba validez de la distribución: $p_i \\ge 0$ y $\\sum p_i = 1$ (si falta una $p_i$, despéjala).",
          "Calcula $E[X] = \\sum x_i p_i$ y $E[X^2] = \\sum x_i^2 p_i$.",
          "Calcula $\\operatorname{Var}(X) = E[X^2] - (E[X])^2$ y, si se pide, $\\sigma = \\sqrt{\\operatorname{Var}(X)}$."
        ],
        "miniExample": "Dado justo $X \\in \\{1..6\\}$: $E[X] = \\frac{21}{6} = 3.5$, $E[X^2] = \\frac{91}{6}$, $\\operatorname{Var}(X) = \\frac{91}{6} - \\frac{49}{4} = \\frac{35}{12}$.",
        "moreExamples": [
          {
            "title": "Ganancia esperada de una rifa",
            "problem": "Un boleto cuesta $10$ pesos; hay $1\\%$ de probabilidad de ganar un premio de $500$ pesos (ganancia neta $+490$) y $99\\%$ de perder los $10$ pesos ($-10$). Calcula la ganancia neta esperada.",
            "steps": [
              "Define $X \\in \\{490, -10\\}$ con probabilidades $0.01$ y $0.99$.",
              "Calcula $E[X] = 490(0.01) + (-10)(0.99) = 4.90 - 9.90$.",
              "Resultado: $E[X] = -5$ pesos (en promedio pierdes $5$ pesos por boleto)."
            ],
            "result": "$E[X] = -5$ pesos"
          },
          {
            "title": "Hallar una probabilidad faltante $c$ y $E[X]$",
            "problem": "Una variable toma $x = 1, 3, 5$ con probabilidades $0.2, c, 0.5$. Halla $c$ y $E[X]$.",
            "steps": [
              "Como $\\sum p_i = 1$: $0.2 + c + 0.5 = 1 \\implies c = 0.3$.",
              "Evalúa $E[X] = 1(0.2) + 3(0.3) + 5(0.5) = 0.2 + 0.9 + 2.5$.",
              "Suma para obtener $E[X] = 3.6$."
            ],
            "result": "$c = 0.3$, $E[X] = 3.6$"
          }
        ],
        "tags": ["probabilidad", "esperanza", "varianza", "discreta"]
      },
      {
        "id": "distribucion-binomial",
        "badge": "Forma 2 · Distribución Binomial $B(n, p)$",
        "title": "Cálculo exacto $P(X = k)$, acumulado y media/varianza binomial",
        "when": "Para contar éxitos en $n$ intentos independientes con probabilidad fija $p$ (monedas, control de piezas, preguntas al azar).",
        "idea": "Identifica $n, p, 1-p$ y $k$; aplica $\\binom{n}{k}p^k(1-p)^{n-k}$ para valores puntuales y usa el complemento para \"al menos 1\" ($1 - (1-p)^n$).",
        "simple": "Identifica cuántos intentos ($n$), la chance de éxito ($p$) y cuántos éxitos quieres ($k$), y mete los tres números directo en la fórmula binomial.",
        "steps": [
          "Confirma las condiciones binomiales e identifica $n$, $p$ y $q = 1 - p$.",
          "Para $P(X = k)$ evalúa $\\binom{n}{k} p^k q^{n-k}$; para $P(X \\ge 1)$ usa el atajo $1 - q^n$.",
          "Para media y dispersión aplica directamente $\\mu = np$ y $\\sigma = \\sqrt{npq}$."
        ],
        "miniExample": "En $5$ tiros con $p = 0.2$: $E[X] = 1$, $\\operatorname{Var}(X) = 0.8$, $P(X = 0) = 0.8^5 = 0.32768$.",
        "moreExamples": [
          {
            "title": "Examen de opción múltiple al azar",
            "problem": "Un examen tiene $4$ preguntas con $4$ opciones cada una ($p = 0.25$). Si respondes al azar, ¿cuál es la probabilidad de acertar exactamente $2$?",
            "steps": [
              "Identifica $n = 4$, $p = \\frac{1}{4}$, $q = \\frac{3}{4}$ y $k = 2$.",
              "Sustituye: $P(X = 2) = \\binom{4}{2}\\left(\\frac{1}{4}\\right)^2\\left(\\frac{3}{4}\\right)^2 = 6 \\cdot \\frac{1}{16} \\cdot \\frac{9}{16}$.",
              "Simplifica: $\\frac{54}{256} = \\frac{27}{128} \\approx 0.2109$."
            ],
            "result": "$\\frac{27}{128} \\approx 0.2109$"
          },
          {
            "title": "Probabilidad acumulada $P(X \\le 1)$",
            "problem": "Sea $X \\sim B(3, 0.2)$. Calcula $P(X \\le 1)$.",
            "steps": [
              "Separa en eventos excluyentes: $P(X \\le 1) = P(X = 0) + P(X = 1)$.",
              "$P(X = 0) = (0.8)^3 = 0.512$; $P(X = 1) = \\binom{3}{1}(0.2)(0.8)^2 = 3(0.2)(0.64) = 0.384$.",
              "Suma: $0.512 + 0.384 = 0.896$."
            ],
            "result": "$0.896$"
          }
        ],
        "tags": ["probabilidad", "binomial", "combinatoria"]
      },
      {
        "id": "estandarizacion-z-normal",
        "badge": "Forma 3 · Estandarización Normal (Puntaje Z)",
        "title": "Conversión $Z = \\frac{X - \\mu}{\\sigma}$ y desestandarización $X = \\mu + Z\\sigma$",
        "when": "Para comparar puntajes de distintas pruebas normales, buscar probabilidades en tabla $Z$ o hallar percentiles.",
        "idea": "Resta la media $\\mu$ y divide entre la desviación estándar $\\sigma$ para pasar a $N(0, 1)$, y usa la simetría de la campana alrededor de $Z = 0$.",
        "simple": "Restas el promedio y divides entre la desviación estándar: así pones dos datos de escalas distintas en la misma regla universal $Z$.",
        "steps": [
          "Identifica la media $\\mu$ y la desviación estándar $\\sigma$ (cuidado: si dan la varianza $\\sigma^2$, saca primero la raíz cuadrada).",
          "Transforma cada límite $x$ en puntaje estándar $z = \\frac{x - \\mu}{\\sigma}$ (o despeja $x = \\mu + z\\sigma$ si dan $z$).",
          "Usa simetría: $P(Z > 0) = 0.5$, $P(a \\le Z \\le b) = \\Phi(b) - \\Phi(a)$ y $P(Z > z) = 1 - \\Phi(z)$."
        ],
        "miniExample": "Si $X \\sim N(50, 10^2)$, el valor $x = 65$ tiene $Z = \\frac{65 - 50}{10} = +1.5$ ($1.5$ desviaciones arriba de la media).",
        "moreExamples": [
          {
            "title": "Comparar rendimiento relativo entre dos exámenes distintos",
            "problem": "Ana sacó $82$ en Matemáticas ($\\mu = 70, \\sigma = 8$) y $88$ en Historia ($\\mu = 80, \\sigma = 10$). ¿En cuál se ubicó mejor respecto al grupo?",
            "steps": [
              "Calcula el puntaje $Z$ en Matemáticas: $Z_M = \\frac{82 - 70}{8} = 1.50$.",
              "Calcula el puntaje $Z$ en Historia: $Z_H = \\frac{88 - 80}{10} = 0.80$.",
              "Como $1.50 > 0.80$, su posición relativa fue mucho mejor en Matemáticas."
            ],
            "result": "Mejor posición relativa en Matemáticas ($Z = 1.5 > 0.8$)"
          },
          {
            "title": "Hallar el valor $x$ para un puntaje $Z$ dado",
            "problem": "En $X \\sim N(120, 15^2)$, ¿qué valor de $X$ queda exactamente $1.6$ desviaciones estándar por debajo de la media?",
            "steps": [
              "Identifica $Z = -1.6$, $\\mu = 120$, $\\sigma = 15$.",
              "Desestandariza: $X = \\mu + Z\\sigma = 120 + (-1.6)(15)$.",
              "Calcula $120 - 24 = 96$."
            ],
            "result": "$X = 96$"
          }
        ],
        "tags": ["probabilidad", "normal", "puntaje-z"]
      },
      {
        "id": "regla-empirica-68-95-997",
        "badge": "Forma 4 · Regla Empírica 68-95-99.7%",
        "title": "Cálculo rápido de áreas normales en múltiplos de $\\sigma$",
        "when": "Cuando los límites del intervalo coinciden con $\\mu \\pm 1\\sigma$, $\\mu \\pm 2\\sigma$ o $\\mu \\pm 3\\sigma$ (sin necesitar tabla $Z$).",
        "idea": "Divide la campana simétrica en sus bandas conocidas ($34\\%, 13.5\\%, 2.35\\%, 0.15\\%$ a cada lado de $\\mu$) y suma las bandas cubiertas.",
        "simple": "De la media a $+1\\sigma$ hay $34\\%$, de $+1\\sigma$ a $+2\\sigma$ hay $13.5\\%$, de $+2\\sigma$ a $+3\\sigma$ hay $2.35\\%$, y más allá de $+3\\sigma$ apenas $0.15\\%$ (y lo mismo a la izquierda).",
        "steps": [
          "Convierte los extremos del problema en puntajes $Z$ enteros ($-3, -2, -1, 0, +1, +2, +3$).",
          "Asigna las áreas de banda por simetría ($0\\text{ a }1\\sigma: 34\\%$, $1\\text{ a }2\\sigma: 13.5\\%$, $2\\text{ a }3\\sigma: 2.35\\%$, $>3\\sigma: 0.15\\%$).",
          "Suma las bandas correspondientes al intervalo pedido (o resta de $50\\%$ / $100\\%$)."
        ],
        "miniExample": "Para $N(50, 5^2)$, entre $45$ ($-1\\sigma$) y $60$ ($+2\\sigma$) hay $34\\% + 34\\% + 13.5\\% = 81.5\\%$.",
        "moreExamples": [
          {
            "title": "Porcentaje en una cola extrema ($X > \\mu + 2\\sigma$)",
            "problem": "Los tiempos de entrega siguen $N(30, 4^2)$ minutos. Estima qué porcentaje tarda más de $38$ minutos.",
            "steps": [
              "Calcula $Z = \\frac{38 - 30}{4} = +2$.",
              "Como el $95\\%$ está entre $-2\\sigma$ y $+2\\sigma$, queda $5\\%$ fuera repartido en dos colas iguales.",
              "La cola derecha ($Z > 2$) acumula $\\frac{5\\%}{2} = 2.5\\%$."
            ],
            "result": "$2.5\\%$ ($0.025$)"
          },
          {
            "title": "Porcentaje asimétrico entre $\\mu - 1\\sigma$ y $\\mu + 3\\sigma$",
            "problem": "Estima $P(-1 \\le Z \\le 3)$ con la regla empírica.",
            "steps": [
              "De $-1$ a $0$ hay la mitad de $68\\%$: $34\\%$.",
              "De $0$ a $+3$ hay la mitad de $99.7\\%$: $49.85\\%$.",
              "Suma ambas mitades: $34\\% + 49.85\\% = 83.85\\%$."
            ],
            "result": "$83.85\\%$ ($0.8385$)"
          }
        ],
        "tags": ["probabilidad", "normal", "regla-empirica"]
      },
      {
        "id": "transformaciones-lineales-esperanza",
        "badge": "Forma 5 · Transformaciones Lineales de Variables",
        "title": "Propiedades $E[aX + b] = aE[X] + b$ y $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$",
        "when": "Al convertir unidades (Celsius a Fahrenheit, costos fijos + variables) o combinar variables aleatorias independientes.",
        "idea": "No recalcules la tabla completa: aplica las reglas lineales directamente a la media y las reglas cuadráticas a la varianza.",
        "simple": "Si sumas un bono fijo $+b$, el promedio sube $+b$ pero la varianza ni se inmuta; si multiplicas todo por $a$, el promedio multiplica por $a$, la desviación por $|a|$ y la varianza por $a^2$.",
        "steps": [
          "Identifica la transformación lineal $Y = aX + b$ y los momentos conocidos $E[X]$ y $\\operatorname{Var}(X)$.",
          "Calcula la nueva media $E[Y] = aE[X] + b$.",
          "Calcula la nueva varianza $\\operatorname{Var}(Y) = a^2\\operatorname{Var}(X)$ (y desviación $\\sigma_Y = |a|\\sigma_X$)."
        ],
        "miniExample": "Si $E[X] = 10$ y $\\operatorname{Var}(X) = 4$, para $Y = 2X + 5$: $E[Y] = 25$, $\\operatorname{Var}(Y) = 4(4) = 16$, $\\sigma_Y = 4$.",
        "moreExamples": [
          {
            "title": "Conversión de temperatura Celsius a Fahrenheit",
            "problem": "Una temperatura diaria $C$ tiene $\\mu_C = 20^\\circ\\text{C}$ y $\\sigma_C = 3^\\circ\\text{C}$. Si $F = 1.8C + 32$, halla $\\mu_F$ y $\\sigma_F$.",
            "steps": [
              "Media: $\\mu_F = 1.8(20) + 32 = 36 + 32 = 68^\\circ\\text{F}$.",
              "Desviación estándar (el $+32$ no afecta dispersión): $\\sigma_F = |1.8| \\cdot 3 = 5.4^\\circ\\text{F}$.",
              "Varianza: $\\sigma_F^2 = 5.4^2 = 29.16$."
            ],
            "result": "$\\mu_F = 68^\\circ\\text{F}$, $\\sigma_F = 5.4^\\circ\\text{F}$"
          },
          {
            "title": "Suma y diferencia de dos variables independientes",
            "problem": "Sean $X, Y$ independientes con $\\operatorname{Var}(X) = 9$ y $\\operatorname{Var}(Y) = 16$. Halla $\\operatorname{Var}(X - Y)$ y $\\sigma(X - Y)$.",
            "steps": [
              "Recuerda que para variables independientes la varianza de una resta TAMBIÉN se suma: $\\operatorname{Var}(X - Y) = 1^2\\operatorname{Var}(X) + (-1)^2\\operatorname{Var}(Y)$.",
              "Calcula $\\operatorname{Var}(X - Y) = 9 + 16 = 25$.",
              "Toma raíz cuadrada: $\\sigma(X - Y) = \\sqrt{25} = 5$."
            ],
            "result": "$\\operatorname{Var}(X - Y) = 25$, $\\sigma = 5$"
          }
        ],
        "tags": ["probabilidad", "esperanza", "varianza", "transformaciones"]
      }
    ],
    "examples": [
      {
        "title": "Esperanza matemática, varianza y desviación estándar de una variable discreta",
        "problem": "Una variable aleatoria discreta $X$ toma los valores $0, 2$ y $5$ con probabilidades respectivas $0.5, 0.3$ y $0.2$. Calcula $E[X]$, $E[X^2]$, $\\operatorname{Var}(X)$ y $\\sigma$.",
        "methodId": "esperanza-varianza-discreta",
        "finalAnswer": "$E[X] = 1.6$, $\\operatorname{Var}(X) = 3.64$, $\\sigma \\approx 1.908$",
        "steps": [
          {
            "title": "Verificar que la distribución de probabilidad es válida",
            "math": "0.5 + 0.3 + 0.2 = 1.0 \\quad (\\text{todos } p_i \\ge 0\\;\\checkmark)",
            "reason": "La suma de las probabilidades de todos los valores posibles debe ser exactamente $1$."
          },
          {
            "title": "Calcular la esperanza matemática $E[X] = \\sum x_i p_i$",
            "math": "E[X] = 0(0.5) + 2(0.3) + 5(0.2) = 0 + 0.6 + 1.0 = 1.6",
            "reason": "Multiplicamos cada resultado posible por su peso probabilístico."
          },
          {
            "title": "Calcular el segundo momento $E[X^2] = \\sum x_i^2 p_i$",
            "math": "E[X^2] = 0^2(0.5) + 2^2(0.3) + 5^2(0.2) = 0 + 4(0.3) + 25(0.2) = 1.2 + 5.0 = 6.2",
            "reason": "Elevamos al cuadrado solo los valores $x_i$, nunca las probabilidades $p_i$."
          },
          {
            "title": "Obtener varianza $\\operatorname{Var}(X) = E[X^2] - (E[X])^2$ y desviación estándar",
            "math": "\\operatorname{Var}(X) = 6.2 - (1.6)^2 = 6.2 - 2.56 = 3.64 \\implies \\sigma = \\sqrt{3.64} \\approx 1.908",
            "reason": "La varianza siempre es no negativa y $\\sigma$ comparte las mismas unidades que $X$."
          }
        ],
        "simple": "El promedio ponderado da $1.6$; el promedio de los cuadrados da $6.2$; al restar $6.2 - 1.6^2$ queda una varianza de $3.64$ y desviación estándar cercana a $1.91$.",
        "alternativeMethods": [
          {
            "methodId": "esperanza-varianza-discreta",
            "badge": "Método 2 · Definición directa $E[(X - \\mu)^2]$",
            "title": "Sumar $(x_i - 1.6)^2 p_i$ paso a paso",
            "when": "Muestra explícitamente la contribución de cada valor a la dispersión.",
            "steps": [
              "Desviaciones respecto a $\\mu = 1.6$: $-1.6$, $+0.4$ y $+3.4$.",
              "Cuadrados ponderados: $(-1.6)^2(0.5) = 1.28$; $(0.4)^2(0.3) = 0.048$; $(3.4)^2(0.2) = 2.312$.",
              "Suma total: $1.28 + 0.048 + 2.312 = 3.64$."
            ],
            "result": "$\\operatorname{Var}(X) = 3.64$",
            "simple": "Mides qué tan lejos queda cada valor del promedio $1.6$, elevas al cuadrado, multiplicas por su probabilidad y sumas: da idéntico $3.64$."
          },
          {
            "methodId": "transformaciones-lineales-esperanza",
            "badge": "Método 3 · Escalamiento lineal a ganancia $Y = 10X - 5$",
            "title": "Obtener al instante $E[Y]$ y $\\operatorname{Var}(Y)$ sin reconstruir la tabla",
            "when": "Ahorra tiempo si el ejercicio transforma $X$ en ingresos o puntajes.",
            "steps": [
              "Aplica $E[10X - 5] = 10(1.6) - 5 = 11$.",
              "Aplica $\\operatorname{Var}(10X - 5) = 10^2(3.64) = 364$.",
              "La nueva desviación estándar es $\\sigma_Y = 10\\sigma_X \\approx 19.08$."
            ],
            "result": "$E[Y] = 11$, $\\operatorname{Var}(Y) = 364$",
            "simple": "Una vez tienes $E[X]$ y $\\operatorname{Var}(X)$, cualquier transformación lineal sale en dos líneas."
          }
        ]
      },
      {
        "title": "Distribución Binomial $B(4, 0.5)$: probabilidad puntual, media y desviación estándar",
        "problem": "Se lanzan $4$ monedas justas de manera independiente y sea $X$ el número de caras obtenidas ($X \\sim B(4, 0.5)$). Calcula $P(X = 3)$, $P(X \\ge 3)$, $E[X]$, $\\operatorname{Var}(X)$ y $\\sigma$.",
        "methodId": "distribucion-binomial",
        "finalAnswer": "$P(X = 3) = \\frac{1}{4}$, $P(X \\ge 3) = \\frac{5}{16}$, $E[X] = 2$, $\\operatorname{Var}(X) = 1$, $\\sigma = 1$",
        "steps": [
          {
            "title": "Identificar los parámetros del modelo Binomial",
            "math": "n = 4, \\quad p = 0.5 = \\frac{1}{2}, \\quad 1 - p = 0.5 = \\frac{1}{2}",
            "reason": "Son $4$ ensayos independientes con dos resultados posibles y probabilidad constante $\\frac{1}{2}$."
          },
          {
            "title": "Evaluar $P(X = 3)$ con la fórmula Binomial",
            "math": "P(X = 3) = \\binom{4}{3}(0.5)^3(0.5)^1 = 4 \\cdot \\frac{1}{16} = \\frac{4}{16} = \\frac{1}{4} = 0.25",
            "reason": "Hay $\\binom{4}{3} = 4$ secuencias con $3$ caras y $1$ sello, cada una con probabilidad $\\frac{1}{16}$."
          },
          {
            "title": "Calcular $P(X \\ge 3) = P(X = 3) + P(X = 4)$",
            "math": "P(X = 4) = \\binom{4}{4}(0.5)^4 = \\frac{1}{16} \\implies P(X \\ge 3) = \\frac{4}{16} + \\frac{1}{16} = \\frac{5}{16} = 0.3125",
            "reason": "Los sucesos $X = 3$ y $X = 4$ son mutuamente excluyentes."
          },
          {
            "title": "Calcular media, varianza y desviación estándar binomiales",
            "math": "E[X] = np = 4(0.5) = 2 \\quad ; \\quad \\operatorname{Var}(X) = np(1 - p) = 4(0.5)(0.5) = 1 \\quad ; \\quad \\sigma = \\sqrt{1} = 1",
            "reason": "En promedio salen $2$ caras con una desviación estándar exacta de $1$ cara."
          }
        ],
        "simple": "Al tirar $4$ monedas hay $16$ resultados posibles: $4$ tienen exactamente $3$ caras ($\\frac{4}{16} = 0.25$) y $1$ tiene $4$ caras (total $\\ge 3$ es $\\frac{5}{16}$). La media es $4 \\times 0.5 = 2$ y la varianza es $4 \\times 0.5 \\times 0.5 = 1$.",
        "alternativeMethods": [
          {
            "methodId": "esperanza-varianza-discreta",
            "badge": "Método 2 · Tabla completa de distribución discreta",
            "title": "Construir la tabla de $k = 0, 1, 2, 3, 4$ y comprobar $E[X] = 2$",
            "when": "Muestra que las fórmulas binomiales coinciden con la definición general.",
            "steps": [
              "Probabilidades $\\binom{4}{k}/16$: $\\frac{1}{16}, \\frac{4}{16}, \\frac{6}{16}, \\frac{4}{16}, \\frac{1}{16}$ (suman $1$).",
              "Media: $\\frac{0(1) + 1(4) + 2(6) + 3(4) + 4(1)}{16} = \\frac{32}{16} = 2$.",
              "Segundo momento: $\\frac{0(1) + 1(4) + 4(6) + 9(4) + 16(1)}{16} = \\frac{80}{16} = 5 \\implies \\operatorname{Var}(X) = 5 - 2^2 = 1$."
            ],
            "result": "$E[X] = 2$, $\\operatorname{Var}(X) = 1$",
            "simple": "Usar la tabla entera da exactamente $2$ y $1$, pero la fórmula $np$ y $np(1-p)$ te ahorra casi todas las cuentas."
          },
          {
            "methodId": "distribucion-binomial",
            "badge": "Método 3 · Simetría de la Binomial cuando $p = 0.5$",
            "title": "Usar $P(X \\ge 3) = \\frac{1 - P(X = 2)}{2}$",
            "when": "Atajo elegante cuando $p = 0.5$ y $n$ es par.",
            "steps": [
              "Por simetría, $P(X \\le 1) = P(X \\ge 3)$ y entre los dos más el centro $P(X = 2)$ suman $1$.",
              "Calcula el centro: $P(X = 2) = \\frac{\\binom{4}{2}}{16} = \\frac{6}{16}$.",
              "Despeja: $P(X \\ge 3) = \\frac{1 - 6/16}{2} = \\frac{10/16}{2} = \\frac{5}{16}$."
            ],
            "result": "$P(X \\ge 3) = \\frac{5}{16}$",
            "simple": "Como $p = 0.5$ es totalmente simétrico, quitas la columna central ($\\frac{6}{16}$) y partes lo que sobra ($\\frac{10}{16}$) a la mitad."
          }
        ]
      },
      {
        "title": "Estandarización $Z$ y desestandarización en una distribución Normal",
        "problem": "Las calificaciones de una prueba nacional siguen una distribución Normal $X \\sim N(70, 8^2)$ (media $\\mu = 70$, desviación $\\sigma = 8$). a) Calcula el puntaje $Z$ de $x_1 = 86$ y de $x_2 = 58$. b) ¿Qué calificación $x$ corresponde a un puntaje estándar $Z = 1.25$?",
        "methodId": "estandarizacion-z-normal",
        "finalAnswer": "a) $Z_1 = +2$ y $Z_2 = -1.5$; b) $x = 80$",
        "steps": [
          {
            "title": "Identificar los parámetros $\\mu$ y $\\sigma$",
            "math": "\\mu = 70 \\quad ; \\quad \\sigma = 8 \\quad (\\text{varianza } \\sigma^2 = 64)",
            "reason": "Usamos la desviación estándar $\\sigma = 8$ en el denominador de $Z$."
          },
          {
            "title": "Estandarizar $x_1 = 86$",
            "math": "Z_1 = \\frac{86 - 70}{8} = \\frac{16}{8} = +2.0",
            "reason": "Un puntaje de $86$ está exactamente $2$ desviaciones estándar por encima de la media."
          },
          {
            "title": "Estandarizar $x_2 = 58$",
            "math": "Z_2 = \\frac{58 - 70}{8} = \\frac{-12}{8} = -1.5",
            "reason": "El signo negativo indica que $58$ está $1.5$ desviaciones por debajo del promedio."
          },
          {
            "title": "Desestandarizar $Z = 1.25$ usando $x = \\mu + Z\\sigma$",
            "math": "x = 70 + (1.25)(8) = 70 + 10 = 80",
            "reason": "Comprobación: $\\frac{80 - 70}{8} = \\frac{10}{8} = 1.25$."
          }
        ],
        "simple": "Para pasar a $Z$ restas $70$ y divides entre $8$: $86$ da $+2$ y $58$ da $-1.5$. Al revés, para pasar de $Z = 1.25$ a nota real, multiplicas $1.25 \\times 8 = 10$ y se lo sumas a $70$, dando $80$.",
        "alternativeMethods": [
          {
            "methodId": "transformaciones-lineales-esperanza",
            "badge": "Método 2 · Verificar que $Z$ tiene media $0$ y varianza $1$",
            "title": "Aplicar propiedades lineales a $Z = \\frac{1}{8}X - \\frac{70}{8}$",
            "when": "Explica por qué la fórmula de estandarización siempre produce $N(0, 1)$.",
            "steps": [
              "Media: $E[Z] = \\frac{1}{8}E[X] - \\frac{70}{8} = \\frac{70 - 70}{8} = 0$.",
              "Varianza: $\\operatorname{Var}(Z) = \\left(\\frac{1}{8}\\right)^2 \\operatorname{Var}(X) = \\frac{1}{64} \\cdot 64 = 1$.",
              "Por tanto $Z \\sim N(0, 1)$, y despejar $X = 8Z + 70$ invierte la transformación lineal."
            ],
            "result": "$Z \\sim N(0, 1)$ y $x = 80$ para $Z = 1.25$",
            "simple": "Estandarizar es simplemente una transformación lineal hecha a medida para centrar el promedio en $0$ y ajustar la escala a $1$."
          },
          {
            "methodId": "regla-empirica-68-95-997",
            "badge": "Método 3 · Interpretar $x_1 = 86$ con la regla empírica",
            "title": "Estimar el percentil de $x_1 = 86$ ($Z = +2$)",
            "when": "Da significado práctico inmediato al puntaje $Z$ hallado.",
            "steps": [
              "Como $Z_1 = +2$, el intervalo $[-2, +2]$ ($54$ a $86$) concentra el $95\\%$ de los estudiantes.",
              "Fuera queda $5\\%$, repartido en $2.5\\%$ por debajo de $54$ y $2.5\\%$ por encima de $86$.",
              "Por tanto $x_1 = 86$ supera aproximadamente al $97.5\\%$ del grupo."
            ],
            "result": "$Z_1 = +2$ equivale aproximadamente al percentil $97.5$",
            "simple": "Estar en $Z = +2$ significa haber superado a cerca del $97.5\\%$ de todos los evaluados."
          }
        ]
      },
      {
        "title": "Aplicación de la Regla Empírica 68-95-99.7% en estaturas normales",
        "problem": "Las estaturas de una población siguen una distribución Normal con media $\\mu = 170\\text{ cm}$ y desviación estándar $\\sigma = 5\\text{ cm}$. Usando la regla empírica, estima el porcentaje de personas que miden: a) entre $165$ y $175\\text{ cm}$, b) entre $160$ y $180\\text{ cm}$, y c) más de $180\\text{ cm}$.",
        "methodId": "regla-empirica-68-95-997",
        "finalAnswer": "a) $68\\%$; b) $95\\%$; c) $2.5\\%$",
        "steps": [
          {
            "title": "Construir las marcas de $\\mu \\pm k\\sigma$ alrededor de $170\\text{ cm}$",
            "math": "\\mu \\pm 1\\sigma = [165, 175] \\quad ; \\quad \\mu \\pm 2\\sigma = [160, 180] \\quad ; \\quad \\mu \\pm 3\\sigma = [155, 185]",
            "reason": "Sumamos y restamos múltiplos de $\\sigma = 5\\text{ cm}$ a la media $170\\text{ cm}$."
          },
          {
            "title": "Responder el inciso a) ($[165, 175]$)",
            "math": "P(165 \\le X \\le 175) = P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 68\\%",
            "reason": "Corresponde exactamente a la banda central de $\\pm 1$ desviación estándar."
          },
          {
            "title": "Responder el inciso b) ($[160, 180]$)",
            "math": "P(160 \\le X \\le 180) = P(\\mu - 2\\sigma \\le X \\le \\mu + 2\\sigma) \\approx 95\\%",
            "reason": "Corresponde a la banda central de $\\pm 2$ desviaciones estándar."
          },
          {
            "title": "Calcular la cola derecha c) ($X > 180$) usando simetría",
            "math": "P(X > 180) = \\frac{100\\% - 95\\%}{2} = \\frac{5\\%}{2} = 2.5\\%",
            "reason": "El $5\\%$ exterior a $[160, 180]$ se divide en partes iguales entre $X < 160$ ($2.5\\%$) y $X > 180$ ($2.5\\%$)."
          }
        ],
        "simple": "Con promedio $170$ y paso $5$: un paso a cada lado ($165\\text{–}175$) guarda $68\\%$, dos pasos ($160\\text{–}180$) guardan $95\\%$, y del $5\\%$ sobrante la mitad ($2.5\\%$) queda arriba de $180\\text{ cm}$.",
        "alternativeMethods": [
          {
            "methodId": "estandarizacion-z-normal",
            "badge": "Método 2 · Estandarización directa a $Z$",
            "title": "Convertir cada cota a puntaje $Z$ antes de leer la regla",
            "when": "Generalizable cuando los extremos no son simétricos alrededor de $\\mu$.",
            "steps": [
              "$165 \\to Z = -1$, $175 \\to Z = +1 \\implies P(-1 \\le Z \\le 1) \\approx 68\\%$.",
              "$160 \\to Z = -2$, $180 \\to Z = +2 \\implies P(-2 \\le Z \\le 2) \\approx 95\\%$.",
              "$X > 180 \\iff Z > +2 \\implies 50\\% - \\frac{95\\%}{2} = 50\\% - 47.5\\% = 2.5\\%$."
            ],
            "result": "$68\\%$, $95\\%$, $2.5\\%$",
            "simple": "De la media hacia arriba hay $50\\%$; si restas el $47.5\\%$ que va de $0$ a $+2\\sigma$, sobra justo $2.5\\%$."
          },
          {
            "methodId": "regla-empirica-68-95-997",
            "badge": "Método 3 · Suma de subbandas elementales",
            "title": "Sumar las piezas $34\\%$, $13.5\\%$, $2.35\\%$ y $0.15\\%$",
            "when": "Te permite contestar cualquier pregunta combinada como $P(165 < X < 180)$.",
            "steps": [
              "Entre $165$ y $175$: $34\\% + 34\\% = 68\\%$.",
              "Entre $160$ y $180$: $13.5\\% + 34\\% + 34\\% + 13.5\\% = 95\\%$.",
              "Arriba de $180$ ($> +2\\sigma$): $2.35\\% + 0.15\\% = 2.5\\%$."
            ],
            "result": "$68\\%$, $95\\%$, $2.5\\%$",
            "simple": "Sumando las dos bandas finales ($2.35\\% + 0.15\\%$) ves al instante por qué la cola arriba de $+2\\sigma$ vale $2.5\\%$."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Elevar al cuadrado las probabilidades $p_i$ al calcular $E[X^2]$",
        "wrong": "$E[X^2] = \\sum (x_i p_i)^2$ o $\\sum x_i^2 p_i^2$",
        "right": "$E[X^2] = \\sum x_i^2 p_i$ (solo los valores $x_i$ van al cuadrado, las probabilidades $p_i$ nunca).",
        "advice": "La fórmula general del valor esperado de una función $g(X)$ es $E[g(X)] = \\sum g(x_i) p_i$; los pesos $p_i$ permanecen intactos.",
        "explanation": "La fórmula general del valor esperado de una función $g(X)$ es $E[g(X)] = \\sum g(x_i) p_i$; los pesos $p_i$ permanecen intactos.",
        "simple": "Las probabilidades son solo los pesos del promedio; jamás se elevan al cuadrado.",
        "methodId": "esperanza-varianza-discreta"
      },
      {
        "title": "Dividir entre la varianza $\\sigma^2$ en lugar de la desviación estándar $\\sigma$ en el puntaje $Z$",
        "wrong": "Para $X \\sim N(70, 16)$, calcular $Z = \\frac{78 - 70}{16} = 0.5$.",
        "right": "Como la notación $N(\\mu, \\sigma^2)$ indica varianza $\\sigma^2 = 16$, la desviación es $\\sigma = \\sqrt{16} = 4$ y $Z = \\frac{78 - 70}{4} = 2$.",
        "advice": "Verifica siempre si el enunciado entrega la desviación estándar $\\sigma$ o la varianza $\\sigma^2$ antes de dividir.",
        "explanation": "Verifica siempre si el enunciado entrega la desviación estándar $\\sigma$ o la varianza $\\sigma^2$ antes de dividir.",
        "simple": "El denominador de $Z$ tiene que tener las mismas unidades que $X$ (cm, puntos, segundos), y esa es $\\sigma$, nunca $\\sigma^2$.",
        "methodId": "estandarizacion-z-normal"
      },
      {
        "title": "Sumar la constante $b$ o multiplicar solo por $a$ en $\\operatorname{Var}(aX + b)$",
        "wrong": "$\\operatorname{Var}(3X + 10) = 3\\operatorname{Var}(X) + 10$",
        "right": "$\\operatorname{Var}(3X + 10) = 3^2\\operatorname{Var}(X) = 9\\operatorname{Var}(X)$",
        "advice": "Las constantes aditivas ($+b$) desaparecen en la varianza y los factores multiplicativos ($a$) salen elevados al cuadrado ($a^2$).",
        "explanation": "Las constantes aditivas ($+b$) desaparecen en la varianza y los factores multiplicativos ($a$) salen elevados al cuadrado ($a^2$).",
        "simple": "Sumar $10$ puntos a todo el salón sube el promedio en $10$, pero la distancia entre los alumnos no cambia ni un milímetro; multiplicar por $3$ estira las distancias por $3$ y sus cuadrados por $9$.",
        "methodId": "transformaciones-lineales-esperanza"
      },
      {
        "title": "Omitir el coeficiente binomial $\\binom{n}{k}$ en la distribución Binomial",
        "wrong": "Para $3$ monedas justas, $P(X = 2) = (0.5)^2 (0.5)^1 = \\frac{1}{8}$.",
        "right": "$P(X = 2) = \\binom{3}{2}(0.5)^2(0.5)^1 = 3 \\cdot \\frac{1}{8} = \\frac{3}{8}$.",
        "advice": "$(0.5)^2(0.5)^1$ es la probabilidad de UN solo orden específico (como CCS); multiplica siempre por $\\binom{n}{k}$ para contar todos los órdenes posibles.",
        "explanation": "$(0.5)^2(0.5)^1$ es la probabilidad de UN solo orden específico (como CCS); multiplica siempre por $\\binom{n}{k}$ para contar todos los órdenes posibles.",
        "simple": "Dos caras y un sello pueden salir como CCS, CSC o SCC ($3$ formas), no solo una.",
        "methodId": "distribucion-binomial"
      }
    ],
    "exercises": [
      {
        "id": "prob-3-ex1",
        "level": "basico",
        "statement": "Una variable aleatoria discreta $X$ toma los valores $1, 2$ y $4$ con probabilidades $0.5, 0.3$ y $0.2$ respectivamente. Calcula su esperanza matemática $E[X]$.",
        "answer": "1.9",
        "alternatives": ["1.9", "19/10", "\\frac{19}{10}"],
        "placeholder": "Ej: 1.9",
        "whyCorrect": "$E[X] = 1(0.5) + 2(0.3) + 4(0.2) = 0.5 + 0.6 + 0.8 = 1.9$.",
        "reviewTip": "Multiplica cada valor posible por su propia probabilidad y suma todos los productos.",
        "hints": [
          "Usa la fórmula de la esperanza discreta: $E[X] = \\sum x_i p_i$.",
          "Calcula cada producto: $1(0.5) = 0.5$, $2(0.3) = 0.6$ y $4(0.2) = 0.8$.",
          "Suma $0.5 + 0.6 + 0.8$."
        ],
        "solutionSteps": [
          "Verificamos que las probabilidades suman $0.5 + 0.3 + 0.2 = 1$.",
          "Planteamos $E[X] = 1(0.5) + 2(0.3) + 4(0.2) = 0.5 + 0.6 + 0.8$.",
          "Sumando obtenemos $E[X] = 1.9$."
        ],
        "methodId": "esperanza-varianza-discreta",
        "hintsByMethod": {
          "esperanza-varianza-discreta": [
            "Usa la fórmula de la esperanza discreta: $E[X] = \\sum x_i p_i$.",
            "Calcula cada producto: $1(0.5) = 0.5$, $2(0.3) = 0.6$ y $4(0.2) = 0.8$.",
            "Suma $0.5 + 0.6 + 0.8$."
          ],
          "transformaciones-lineales-esperanza": [
            "Puedes imaginar $10$ casos equiprobables: cinco veces $1$, tres veces $2$ y dos veces $4$.",
            "La suma total es $5(1) + 3(2) + 2(4) = 5 + 6 + 8 = 19$.",
            "Divide entre $10$: $\\frac{19}{10} = 1.9$."
          ]
        }
      },
      {
        "id": "prob-3-ex2",
        "level": "basico",
        "statement": "Sea $X \\sim B(20, 0.25)$ una variable aleatoria con distribución Binomial ($n = 20$ ensayos y probabilidad de éxito $p = 0.25$). Calcula su valor esperado $\\mu = E[X]$.",
        "answer": "5",
        "alternatives": ["5"],
        "placeholder": "Valor de E[X]...",
        "whyCorrect": "Para una distribución Binomial $B(n, p)$, la esperanza matemática es exactamente $\\mu = np = 20 \\times 0.25 = 5$.",
        "reviewTip": "En una Binomial no hace falta armar la tabla de $21$ filas: su media es siempre $n \\cdot p$.",
        "hints": [
          "Recuerda la fórmula cerrada de la media Binomial: $\\mu = n \\cdot p$.",
          "Identifica $n = 20$ y $p = 0.25 = \\frac{1}{4}$.",
          "Multiplica $20 \\times 0.25$."
        ],
        "solutionSteps": [
          "Identificamos $X \\sim B(20, 0.25)$, con $n = 20$ y $p = 0.25$.",
          "Aplicamos $\\mu = E[X] = np = 20 \\cdot 0.25$.",
          "Obtenemos $\\mu = 5$ éxitos esperados."
        ],
        "methodId": "distribucion-binomial",
        "hintsByMethod": {
          "distribucion-binomial": [
            "Recuerda la fórmula cerrada de la media Binomial: $\\mu = n \\cdot p$.",
            "Identifica $n = 20$ y $p = 0.25 = \\frac{1}{4}$.",
            "Multiplica $20 \\times 0.25$."
          ],
          "transformaciones-lineales-esperanza": [
            "Cada uno de los $20$ ensayos aporta en promedio $0.25$ éxitos.",
            "Por linealidad de la esperanza, sumamos $20$ veces $0.25$.",
            "$20 \\cdot \\frac{1}{4} = 5$."
          ]
        }
      },
      {
        "id": "prob-3-ex3",
        "level": "intermedio",
        "statement": "Si $X \\sim B(3, 0.5)$ representa el número de caras al lanzar $3$ monedas justas, calcula la probabilidad exacta $P(X = 2)$.",
        "answer": "3/8",
        "alternatives": ["3/8", "0.375", "\\frac{3}{8}"],
        "placeholder": "Ej: 3/8 o 0.375",
        "whyCorrect": "Aplicando la fórmula Binomial: $P(X = 2) = \\binom{3}{2}(0.5)^2(0.5)^1 = 3 \\cdot \\frac{1}{8} = \\frac{3}{8} = 0.375$.",
        "reviewTip": "No olvides multiplicar $(0.5)^3$ por el coeficiente binomial $\\binom{3}{2} = 3$.",
        "hints": [
          "Sustituye $n = 3$, $k = 2$ y $p = 0.5$ en $P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}$.",
          "Calcula el coeficiente binomial $\\binom{3}{2} = 3$ y las potencias $(1/2)^2(1/2)^1 = \\frac{1}{8}$.",
          "Multiplica $3 \\cdot \\frac{1}{8}$."
        ],
        "solutionSteps": [
          "Planteamos $P(X = 2) = \\binom{3}{2}\\left(\\frac{1}{2}\\right)^2\\left(\\frac{1}{2}\\right)^{3-2}$.",
          "Evaluamos $\\binom{3}{2} = 3$ y $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.",
          "Obtenemos $P(X = 2) = \\frac{3}{8} = 0.375$."
        ],
        "methodId": "distribucion-binomial",
        "hintsByMethod": {
          "distribucion-binomial": [
            "Sustituye $n = 3$, $k = 2$ y $p = 0.5$ en $P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}$.",
            "Calcula el coeficiente binomial $\\binom{3}{2} = 3$ y las potencias $(1/2)^2(1/2)^1 = \\frac{1}{8}$.",
            "Multiplica $3 \\cdot \\frac{1}{8}$."
          ],
          "esperanza-varianza-discreta": [
            "Hay $2^3 = 8$ resultados equiprobables al lanzar $3$ monedas.",
            "Los resultados con exactamente $2$ caras son CCS, CSC y SCC ($3$ casos).",
            "Divide $\\frac{3}{8} = 0.375$."
          ]
        }
      },
      {
        "id": "prob-3-ex4",
        "level": "intermedio",
        "statement": "En una distribución Normal con media $\\mu = 100$ y desviación estándar $\\sigma = 15$, ¿cuál es el puntaje estandarizado $Z$ correspondiente al valor $x = 130$?",
        "answer": "2",
        "alternatives": ["2", "+2"],
        "placeholder": "Valor de Z...",
        "whyCorrect": "Aplicando la fórmula de estandarización: $Z = \\frac{x - \\mu}{\\sigma} = \\frac{130 - 100}{15} = \\frac{30}{15} = 2$.",
        "reviewTip": "Resta la media $\\mu$ al valor $x$ y divide el resultado entre la desviación estándar $\\sigma$.",
        "hints": [
          "Usa la fórmula del puntaje estándar: $Z = \\frac{x - \\mu}{\\sigma}$.",
          "Sustituye $x = 130$, $\\mu = 100$ y $\\sigma = 15$.",
          "Calcula $\\frac{130 - 100}{15} = \\frac{30}{15}$."
        ],
        "solutionSteps": [
          "Identificamos $x = 130$, $\\mu = 100$ y $\\sigma = 15$.",
          "Sustituimos en $Z = \\frac{130 - 100}{15} = \\frac{30}{15}$.",
          "Obtenemos $Z = 2$ (dos desviaciones estándar arriba de la media)."
        ],
        "methodId": "estandarizacion-z-normal",
        "hintsByMethod": {
          "estandarizacion-z-normal": [
            "Usa la fórmula del puntaje estándar: $Z = \\frac{x - \\mu}{\\sigma}$.",
            "Sustituye $x = 130$, $\\mu = 100$ y $\\sigma = 15$.",
            "Calcula $\\frac{130 - 100}{15} = \\frac{30}{15}$."
          ],
          "regla-empirica-68-95-997": [
            "Desde $\\mu = 100$ suma pasos de $\\sigma = 15$: $+1\\sigma = 115$, $+2\\sigma = 130$.",
            "Por tanto $130$ cae exactamente en $\\mu + 2\\sigma$.",
            "El puntaje estandarizado es $Z = 2$."
          ]
        }
      },
      {
        "id": "prob-3-ex5",
        "level": "avanzado",
        "statement": "Si una variable aleatoria $X$ tiene varianza $\\operatorname{Var}(X) = 4$, calcula la varianza $\\operatorname{Var}(Y)$ de la variable transformada $Y = 3X + 10$.",
        "answer": "36",
        "alternatives": ["36"],
        "placeholder": "Valor de Var(Y)...",
        "whyCorrect": "Por la propiedad cuadrática de la varianza, $\\operatorname{Var}(3X + 10) = 3^2 \\operatorname{Var}(X) = 9 \\cdot 4 = 36$.",
        "reviewTip": "El $+10$ no afecta la varianza y el coeficiente $3$ sale elevado al cuadrado ($3^2 = 9$).",
        "hints": [
          "Aplica la propiedad $\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)$.",
          "Identifica $a = 3$ y $b = 10$ (el término constante $10$ no modifica la dispersión).",
          "Calcula $3^2 \\cdot 4 = 9 \\cdot 4$."
        ],
        "solutionSteps": [
          "Usamos la propiedad de transformación lineal de la varianza: $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$.",
          "Con $a = 3$, $b = 10$ y $\\operatorname{Var}(X) = 4$: $\\operatorname{Var}(3X + 10) = 3^2 \\cdot 4$.",
          "Operamos: $9 \\cdot 4 = 36$."
        ],
        "methodId": "transformaciones-lineales-esperanza",
        "hintsByMethod": {
          "transformaciones-lineales-esperanza": [
            "Aplica la propiedad $\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)$.",
            "Identifica $a = 3$ y $b = 10$ (el término constante $10$ no modifica la dispersión).",
            "Calcula $3^2 \\cdot 4 = 9 \\cdot 4$."
          ],
          "esperanza-varianza-discreta": [
            "La desviación estándar original es $\\sigma_X = \\sqrt{4} = 2$.",
            "Al multiplicar $X$ por $3$ y sumar $10$, la nueva desviación estándar es $\\sigma_Y = 3 \\cdot 2 = 6$.",
            "Eleva al cuadrado para volver a varianza: $6^2 = 36$."
          ]
        }
      },
      {
        "id": "prob-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Dada una variable aleatoria discreta $X$ con $P(X = 0) = 0.2$, $P(X = 2) = 0.5$ y $P(X = 6) = 0.3$, calcula $$E[X]$$",
        "answer": "2.8",
        "alternatives": ["2.8", "14/5", "\\frac{14}{5}"],
        "placeholder": "Ej: 2.8",
        "whyCorrect": "¡Correcto! La esperanza matemática es $E[X] = 0(0.2) + 2(0.5) + 6(0.3) = 0 + 1 + 1.8 = 2.8$.",
        "reviewTip": "Multiplica cada valor posible $x_i$ por su probabilidad $P(X = x_i)$ y suma todos los productos (verificando que $\\sum p_i = 1$).",
        "hints": [
          "Comprueba que las probabilidades suman $0.2 + 0.5 + 0.3 = 1$.",
          "Plantea $E[X] = \\sum x_i P(X = x_i) = 0(0.2) + 2(0.5) + 6(0.3)$.",
          "Suma los productos parciales: $0 + 1 + 1.8$."
        ],
        "solutionSteps": [
          "Aplicamos la definición de valor esperado: $E[X] = \\sum_{i} x_i P(X = x_i)$.",
          "Sustituimos cada par $(x_i, p_i)$: $E[X] = 0(0.2) + 2(0.5) + 6(0.3)$.",
          "Sumamos los términos: $E[X] = 0 + 1 + 1.8 = 2.8 = \\frac{14}{5}$."
        ],
        "methodId": "esperanza-varianza-discreta",
        "hintsByMethod": {
          "esperanza-varianza-discreta": [
            "Plantea $E[X] = 0(0.2) + 2(0.5) + 6(0.3)$.",
            "Calcula cada producto: $0$, $1.0$ y $1.8$.",
            "Suma $0 + 1 + 1.8 = 2.8$."
          ],
          "transformaciones-lineales-esperanza": [
            "Observa que todos los valores de $X$ son pares ($X = 2W$ con $W \\in \\{0, 1, 3\\}$).",
            "Calcula $E[W] = 0(0.2) + 1(0.5) + 3(0.3) = 1.4$.",
            "Multiplica por $2$: $E[X] = 2E[W] = 2.8$."
          ]
        }
      },
      {
        "id": "prob-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Dado $X \\sim B(4, 0.5)$, calcula la probabilidad exacta $$P(X = 3)$$",
        "answer": "1/4",
        "alternatives": ["1/4", "0.25", "\\frac{1}{4}"],
        "placeholder": "Ej: 1/4",
        "whyCorrect": "¡Muy bien! Con $n = 4$, $k = 3$ y $p = 0.5$, resulta $\\binom{4}{3}(0.5)^3(0.5)^1 = 4 \\cdot \\frac{1}{16} = \\frac{1}{4} = 0.25$.",
        "reviewTip": "No olvides multiplicar por el coeficiente binomial $\\binom{4}{3} = 4$ que cuenta las distintas posiciones de los $3$ éxitos.",
        "hints": [
          "Aplica la fórmula binomial: $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$ con $n = 4$, $k = 3$ y $p = 0.5$.",
          "Calcula el coeficiente binomial: $\\binom{4}{3} = \\frac{4!}{3!\\,1!} = 4$.",
          "Multiplica $4 \\cdot \\left(\\frac{1}{2}\\right)^3 \\left(\\frac{1}{2}\\right)^1 = 4 \\cdot \\frac{1}{16}$."
        ],
        "solutionSteps": [
          "Sustituimos $n = 4$, $k = 3$ y $p = \\frac{1}{2}$ en $P(X = 3) = \\binom{4}{3}\\left(\\frac{1}{2}\\right)^3\\left(\\frac{1}{2}\\right)^1$.",
          "Evaluamos el coeficiente binomial y la potencia: $\\binom{4}{3} = 4$ y $\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$.",
          "Multiplicamos y simplificamos: $P(X = 3) = \\frac{4}{16} = \\frac{1}{4} = 0.25$."
        ],
        "methodId": "distribucion-binomial",
        "hintsByMethod": {
          "distribucion-binomial": [
            "Usa $P(X = 3) = \\binom{4}{3}(0.5)^3(0.5)^1$.",
            "Evalúa $\\binom{4}{3} = 4$ y $(0.5)^4 = \\frac{1}{16}$.",
            "Simplifica $\\frac{4}{16} = \\frac{1}{4} = 0.25$."
          ],
          "esperanza-varianza-discreta": [
            "El espacio de $4$ ensayos simétricos ($p = 0.5$) tiene $2^4 = 16$ secuencias equiprobables.",
            "Hay exactamente $4$ secuencias con $3$ éxitos y $1$ fallo.",
            "Por tanto $P(X = 3) = \\frac{4}{16} = \\frac{1}{4}$."
          ]
        }
      },
      {
        "id": "prob-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Dada una variable aleatoria $X$ con $\\operatorname{Var}(X) = 9$, calcula la desviación estándar $\\sigma_Y$ de $$Y = 4X - 10$$",
        "answer": "12",
        "alternatives": ["12", "12.0"],
        "placeholder": "Ej: 12",
        "whyCorrect": "¡Impecable! La constante $-10$ no afecta la dispersión y $\\operatorname{Var}(4X - 10) = 4^2 \\operatorname{Var}(X) = 144$, luego $\\sigma_Y = \\sqrt{144} = 12$.",
        "reviewTip": "Al transformar $Y = aX + b$, la varianza se multiplica por $a^2$ y la desviación estándar por $|a|$; la traslación $+b$ no altera la dispersión.",
        "hints": [
          "Recuerda que $\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)$, donde $a = 4$ y $b = -10$.",
          "Calcula $\\operatorname{Var}(Y) = 4^2 \\cdot 9 = 16 \\cdot 9 = 144$.",
          "Extrae la raíz cuadrada para obtener la desviación estándar: $\\sigma_Y = \\sqrt{144}$."
        ],
        "solutionSteps": [
          "Aplicamos la propiedad de transformación lineal de la varianza: $\\operatorname{Var}(4X - 10) = 4^2 \\operatorname{Var}(X)$.",
          "Sustituimos $\\operatorname{Var}(X) = 9$: $\\operatorname{Var}(Y) = 16 \\cdot 9 = 144$.",
          "Calculamos la desviación estándar: $\\sigma_Y = \\sqrt{\\operatorname{Var}(Y)} = \\sqrt{144} = 12$."
        ],
        "methodId": "transformaciones-lineales-esperanza",
        "hintsByMethod": {
          "transformaciones-lineales-esperanza": [
            "Aplica $\\operatorname{Var}(4X - 10) = 4^2 \\operatorname{Var}(X) = 16(9) = 144$.",
            "Recuerda que restar $10$ solo desplaza la media sin cambiar la dispersión.",
            "Toma la raíz cuadrada: $\\sigma_Y = \\sqrt{144} = 12$."
          ],
          "esperanza-varianza-discreta": [
            "Calcula primero la desviación estándar de $X$: $\\sigma_X = \\sqrt{9} = 3$.",
            "Usa la regla directa $\\sigma_{aX + b} = |a|\\,\\sigma_X$ con $a = 4$.",
            "Multiplica $4 \\cdot 3 = 12$."
          ]
        }
      },
      {
        "id": "prob-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "esperanza-varianza-discreta",
        "statement": "Sea $X$ una variable aleatoria discreta con distribución $P(X = 0) = 0.25$, $P(X = 2) = 0.5$ y $P(X = 4) = 0.25$. Calcula su **varianza** $$\\operatorname{Var}(X)$$",
        "placeholder": "Ej: 2",
        "answer": "2",
        "alternatives": [
          "2",
          "2.0"
        ],
        "hints": [
          "Comprueba primero que las probabilidades suman $1$ ($0.25 + 0.5 + 0.25 = 1$) y calcula la esperanza $E[X] = \\sum x_i P(X = x_i)$.",
          "Calcula el segundo momento $E[X^2] = \\sum x_i^2 P(X = x_i) = 0^2(0.25) + 2^2(0.5) + 4^2(0.25)$.",
          "Aplica la fórmula $\\operatorname{Var}(X) = E[X^2] - (E[X])^2$."
        ],
        "hintsByMethod": {
          "esperanza-varianza-discreta": [
            "Calcula $E[X] = 0(0.25) + 2(0.5) + 4(0.25) = 2$.",
            "Calcula $E[X^2] = 0(0.25) + 4(0.5) + 16(0.25) = 2 + 4 = 6$.",
            "Resta el cuadrado de la media: $\\operatorname{Var}(X) = 6 - 2^2 = 2$."
          ],
          "transformaciones-lineales-esperanza": [
            "Nota que $X = 2Y$, donde $Y \\sim B(2, 0.5)$ toma valores $0, 1, 2$ con probabilidades $0.25, 0.5, 0.25$.",
            "La varianza de $Y$ es $\\operatorname{Var}(Y) = 2(0.5)(0.5) = 0.5$.",
            "Por propiedad cuadrática de la varianza: $\\operatorname{Var}(2Y) = 2^2 \\operatorname{Var}(Y) = 4(0.5) = 2$."
          ]
        },
        "solutionSteps": [
          "Verificamos que es una distribución válida: $0.25 + 0.5 + 0.25 = 1$. Calculamos la esperanza matemática: $E[X] = 0(0.25) + 2(0.5) + 4(0.25) = 2$.",
          "Calculamos el segundo momento: $E[X^2] = 0^2(0.25) + 2^2(0.5) + 4^2(0.25) = 0 + 2 + 4 = 6$.",
          "Aplicamos la identidad $\\operatorname{Var}(X) = E[X^2] - (E[X])^2$: $\\operatorname{Var}(X) = 6 - 2^2 = 2$. $\\therefore \\operatorname{Var}(X) = 2$. $\\blacksquare$"
        ],
        "whyCorrect": "Con $E[X] = 2$ y $E[X^2] = 6$, la varianza resulta $\\operatorname{Var}(X) = E[X^2] - (E[X])^2 = 6 - 4 = 2$.",
        "reviewTip": "Al usar $\\operatorname{Var}(X) = E[X^2] - (E[X])^2$, recuerda elevar al cuadrado solo los valores $x_i$ en $E[X^2]$, nunca las probabilidades $p_i$."
      },
      {
        "id": "prob-3-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "distribucion-binomial",
        "statement": "Sea $X \\sim B(25, 0.2)$ una variable aleatoria binomial, y defínase $Y = 3X + 5$. Calcula la **desviación estándar** $$\\sigma_Y = \\sqrt{\\operatorname{Var}(Y)}$$",
        "placeholder": "Ej: 6",
        "answer": "6",
        "alternatives": [
          "6",
          "6.0"
        ],
        "hints": [
          "Calcula primero la varianza de la binomial $X \\sim B(n, p)$ mediante $\\operatorname{Var}(X) = n\\,p\\,(1 - p)$.",
          "Con $n = 25$ y $p = 0.2$, obtienes $\\operatorname{Var}(X) = 25(0.2)(0.8) = 4$ (es decir, $\\sigma_X = 2$).",
          "Recuerda que sumar una constante ($+5$) no altera la dispersión, y multiplicar por $a = 3$ multiplica la varianza por $a^2 = 9$ (y la desviación estándar por $|a| = 3$)."
        ],
        "hintsByMethod": {
          "distribucion-binomial": [
            "Identifica $n = 25$, $p = 0.2$ y $1 - p = 0.8$.",
            "Calcula $\\operatorname{Var}(X) = 25(0.2)(0.8) = 4$, por lo que $\\sigma_X = \\sqrt{4} = 2$.",
            "Aplica la transformación $Y = 3X + 5$: $\\sigma_Y = |3|\\sigma_X = 3(2) = 6$."
          ],
          "transformaciones-lineales-esperanza": [
            "Usa $\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)$: la constante aditiva $b = 5$ desaparece.",
            "Con $\\operatorname{Var}(X) = 4$ y $a = 3$, resulta $\\operatorname{Var}(Y) = 3^2(4) = 36$.",
            "Extrae la raíz cuadrada para hallar la desviación estándar: $\\sigma_Y = \\sqrt{36} = 6$."
          ]
        },
        "solutionSteps": [
          "$\\because X \\sim B(25, 0.2)$, su varianza exacta es $\\operatorname{Var}(X) = n\\,p\\,(1 - p) = 25(0.2)(0.8) = 4$.",
          "Aplicamos la propiedad de transformaciones lineales para la varianza: $\\operatorname{Var}(3X + 5) = 3^2 \\operatorname{Var}(X) = 9(4) = 36$ (la traslación $+5$ no modifica la dispersión).",
          "Calculamos la desviación estándar: $\\sigma_Y = \\sqrt{\\operatorname{Var}(Y)} = \\sqrt{36} = 6$. $\\therefore \\sigma_Y = 6$. $\\blacksquare$"
        ],
        "whyCorrect": "Para $X \\sim B(25, 0.2)$ se tiene $\\operatorname{Var}(X) = 4$; luego $\\operatorname{Var}(3X + 5) = 3^2(4) = 36$ y $\\sigma_Y = 6$.",
        "reviewTip": "No sumes $+5$ a la varianza ni a la desviación estándar: las traslaciones solo desplazan la media $E[Y] = 3E[X] + 5$, pero dejan intacta la dispersión."
      }
    ],
    "quiz": [
      {
        "methodId": "esperanza-varianza-discreta",
        "question": "Si una variable discreta $X$ toma valores $\\{2, 6\\}$ con probabilidades iguales ($0.5$ cada una), ¿cuáles son su esperanza $E[X]$ y su varianza $\\operatorname{Var}(X)$?",
        "options": [
          "$E[X] = 4$ y $\\operatorname{Var}(X) = 2$",
          "$E[X] = 4$ y $\\operatorname{Var}(X) = 4$",
          "$E[X] = 8$ y $\\operatorname{Var}(X) = 4$",
          "$E[X] = 4$ y $\\operatorname{Var}(X) = 16$"
        ],
        "correctIndex": 1,
        "explanation": "$E[X] = 2(0.5) + 6(0.5) = 4$, y $E[X^2] = 4(0.5) + 36(0.5) = 20$, luego $\\operatorname{Var}(X) = 20 - 4^2 = 4$."
      },
      {
        "methodId": "distribucion-binomial",
        "question": "Para $X \\sim B(10, 0.4)$, ¿cuáles son su media $\\mu$ y su varianza $\\sigma^2$?",
        "options": [
          "$\\mu = 4$ y $\\sigma^2 = 4$",
          "$\\mu = 4$ y $\\sigma^2 = 2.4$",
          "$\\mu = 6$ y $\\sigma^2 = 2.4$",
          "$\\mu = 4$ y $\\sigma^2 = 1.6$"
        ],
        "correctIndex": 1,
        "explanation": "$\\mu = np = 10(0.4) = 4$ y $\\sigma^2 = np(1 - p) = 10(0.4)(0.6) = 2.4$."
      },
      {
        "methodId": "regla-empirica-68-95-997",
        "question": "Según la regla empírica en una distribución Normal $N(\\mu, \\sigma^2)$, ¿qué porcentaje aproximado de observaciones cae dentro del intervalo $[\\mu - 2\\sigma,\\; \\mu + 2\\sigma]$?",
        "options": ["$68\\%$", "$90\\%$", "$95\\%$", "$99.7\\%$"],
        "correctIndex": 2,
        "explanation": "La regla empírica $68\\text{-}95\\text{-}99.7\\%$ asigna aproximadamente $95\\%$ al intervalo de $\\pm 2$ desviaciones estándar."
      },
      {
        "methodId": "estandarizacion-z-normal",
        "question": "En una distribución Normal continua $X \\sim N(50, 5^2)$, ¿cuál es el valor exacto de $P(X = 50)$?",
        "options": ["$0.5$", "$0.68$", "$1$", "$0$"],
        "correctIndex": 3,
        "explanation": "En toda variable aleatoria continua, la probabilidad de un punto exacto aislado es siempre $0$ (el área de una línea vertical sin ancho es $0$)."
      },
      {
        "methodId": "transformaciones-lineales-esperanza",
        "question": "Si $E[X] = 8$ y $\\sigma_X = 3$, ¿cuál es la esperanza de $Y = 2X - 5$?",
        "options": ["$11$", "$16$", "$13$", "$21$"],
        "correctIndex": 0,
        "explanation": "Por linealidad de la esperanza, $E[2X - 5] = 2E[X] - 5 = 2(8) - 5 = 11$."
      }
    ]
  });
})(window.MatInteractiva);
