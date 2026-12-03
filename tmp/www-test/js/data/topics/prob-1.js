/* ==========================================================================
   MATETIC - Tema Autónomo: Probabilidad y Estadística — Estadística Descriptiva: Frecuencias, Tendencia Central, Varianza y Dispersión
   Archivo: js/data/topics/prob-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('probabilidad', {
    "id": "prob-1",
    "title": "Estadística Descriptiva: Frecuencias, Tendencia Central, Varianza y Dispersión",
    "summary": "Tablas de frecuencias absoluta, relativa y acumulada; media, mediana y moda para datos sueltos y agrupados; varianza poblacional y muestral, desviación estándar, cuartiles, IQR, coeficiente de variación y z-score.",
    "graphPreset": "exp(-0.5*((x - 2)/1)^2)",
    "interactiveGraph": {
      "mode": "general",
      "title": "Centro (Media μ) y Dispersión (Desviación Estándar σ) de una Distribución",
      "description": "Compara cómo la media $\\mu$ fija el centro de la distribución mientras que la desviación estándar $\\sigma$ controla qué tan concentrados o dispersos están los datos alrededor del centro.",
      "fnExpr": "exp(-0.5*((x - 2)/1)^2)",
      "initialX0": 2,
      "presets": [
        {
          "label": "Baja dispersión ($\\mu = 2, \\sigma = 0.7$)",
          "expr": "exp(-0.5*((x - 2)/0.7)^2)",
          "x0": 2
        },
        {
          "label": "Alta dispersión ($\\mu = 2, \\sigma = 1.6$)",
          "expr": "exp(-0.5*((x - 2)/1.6)^2)",
          "x0": 2
        },
        {
          "label": "Error cuadrático $\\sum(x_i - c)^2$ mínimo en $c = 4$",
          "expr": "(x - 4)^2 + 2",
          "x0": 4
        }
      ]
    },
    "theory": {
      "intro": [
        "Antes de modelar incertidumbre o hacer inferencias, la **Estadística Descriptiva** organiza, resume e interpreta conjuntos de datos reales mediante tablas de frecuencias y medidas numéricas que capturan dónde se concentran las observaciones y qué tanto varían entre sí.",
        "Conocer únicamente el promedio no basta: dos grupos de estudiantes pueden tener exactamente la misma **media** de $75$ puntos, pero en uno casi todos sacaron entre $72$ y $78$ (baja dispersión) y en el otro la mitad sacó $50$ y la otra mitad $100$ (alta dispersión). Por eso combinamos **medidas de tendencia central**, **medidas de posición (cuartiles)** y **medidas de dispersión (varianza y desviación estándar)**."
      ],
      "prerequisites": [
        "Notación de sumatoria $\\sum_{i=1}^n x_i$, potencias y extracción de raíces cuadradas.",
        "Ordenamiento de números reales, porcentajes y manejo de fracciones y decimales.",
        "Lectura básica de tablas y gráficos de barras."
      ],
      "detailedExplanation": [
        "**1. Tablas de frecuencias y datos agrupados:** Para resumir $N$ observaciones, la **frecuencia absoluta** $f_i$ cuenta cuántas veces aparece cada valor o intervalo de clase; la **frecuencia relativa** es $h_i = f_i / N$ (que suma $1$ o $100\\%$); y la **frecuencia acumulada** $F_i = \\sum_{k=1}^i f_k$ suma los conteos hasta la clase $i$. Cuando los datos se agrupan en intervalos $[L_i, U_i)$, cada clase se representa por su **marca de clase** (punto medio) $x_i = \\frac{L_i + U_i}{2}$.",
        "**2. Medidas de tendencia central (media, mediana y moda):** La **media aritmética** $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i$ es el centro de gravedad de los datos, pero es sensible a valores extremos (atípicos). La **mediana** ($Me$) es el valor que divide los datos **ordenados** en dos mitades iguales ($50\\%$ abajo y $50\\%$ arriba), siendo robusta frente a atípicos. La **moda** ($Mo$) es el valor o categoría de mayor frecuencia (una distribución puede ser unimodal, bimodal o amodal).",
        "**3. Medidas de dispersión (rango, varianza y desviación estándar):** El **rango** $R = x_{\\max} - x_{\\min}$ solo mira los extremos. La **varianza** mide el promedio de las desviaciones al cuadrado respecto a la media: en una **población completa** de tamaño $N$ se divide entre $N$ ($\\sigma^2 = \\frac{1}{N}\\sum (x_i - \\mu)^2$), mientras que en una **muestra** de tamaño $n$ se divide entre $n - 1$ ($s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$, corrección de Bessel para evitar subestimar la varianza poblacional). La **desviación estándar** ($\\sigma = \\sqrt{\\sigma^2}$ o $s = \\sqrt{s^2}$) recupera las mismas unidades originales de los datos.",
        "**4. Medidas de posición y comparación adimensional (cuartiles, IQR, CV y $z$-score):** Los **cuartiles** $Q_1, Q_2 (= Me), Q_3$ dividen el conjunto ordenado en cuatro cuartos de $25\\%$. El **rango intercuartílico** $\\text{IQR} = Q_3 - Q_1$ mide la dispersión del $50\\%$ central y detecta **datos atípicos** con las vallas de Tukey ($< Q_1 - 1.5\\,\\text{IQR}$ o $> Q_3 + 1.5\\,\\text{IQR}$). Para comparar conjuntos con distintas escalas se usa el **coeficiente de variación** $\\text{CV} = \\frac{\\sigma}{|\\mu|} \\times 100\\%$ y la **puntuación estandarizada** $z = \\frac{x - \\mu}{\\sigma}$."
      ],
      "simpleIntro": "La estadística descriptiva responde tres preguntas sobre cualquier lista de datos: ¿dónde está el centro? (media, mediana, moda), ¿qué tan regados o juntos están los datos? (varianza, desviación estándar, IQR) y ¿qué lugar ocupa un dato en particular frente al grupo? (cuartiles y $z$-score).",
      "simplePrereqs": "Solo necesitas sumar con cuidado, ordenar números de menor a mayor, elevar al cuadrado y sacar raíces cuadradas.",
      "detailedSimple": [
        "Una tabla de frecuencias agrupa los datos repetidos para no trabajar con listas gigantes; si los datos vienen en rangos (como edades de $10$ a $20$), usas el punto medio ($15$) como representante.",
        "La media es el promedio de siempre; la mediana es el dato del puro medio al ordenar de menor a mayor (no se deja engañar por un dato exagerado); y la moda es el que más se repite.",
        "La varianza eleva al cuadrado las distancias al promedio para que los signos $+$ y $-$ no se cancelen, y luego sacamos raíz cuadrada (desviación estándar) para volver a las unidades originales.",
        "El IQR mide el ancho de la mitad central de los datos, y el $z$-score te dice a cuántas desviaciones estándar está tu puntuación por encima o por debajo del promedio."
      ],
      "concepts": [
        {
          "title": "1. Robustez: Media vs Mediana frente a Atípicos",
          "body": "En distribuciones simétricas $\\bar{x} \\approx Me \\approx Mo$. Si hay **sesgo a la derecha** (cola larga con valores muy altos), los extremos arrastran la media hacia arriba: $Mo < Me < \\bar{x}$. Si hay **sesgo a la izquierda**: $\\bar{x} < Me < Mo$.",
          "simple": "Si en una sala de $9$ personas con ingresos moderados entra un multimillonario, el promedio se dispara, pero la mediana casi ni se mueve."
        },
        {
          "title": "2. Varianza Poblacional ($\\sigma^2$) vs Muestral ($s^2$)",
          "body": "$$\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2, \\qquad s^2 = \\frac{1}{n - 1}\\sum_{i=1}^n (x_i - \\bar{x})^2$$ El denominador $n - 1$ (grados de libertad) convierte a $s^2$ en un estimador insesgado de $\\sigma^2$.",
          "simple": "Si tienes TODOS los datos del grupo completo divides entre $N$; si solo tienes una muestra para estimar una población más grande, divides entre $n - 1$."
        },
        {
          "title": "3. Cuartiles, Diagrama de Caja y Atípicos (Tukey)",
          "body": "El resumen de cinco números es $(\\min, Q_1, Q_2, Q_3, \\max)$, con $\\text{IQR} = Q_3 - Q_1$. Un dato se considera **atípico (outlier)** si cae fuera de $$[Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}]$$",
          "simple": "La \"caja\" encierra al $50\\%$ central de los datos (de $Q_1$ a $Q_3$); todo dato que se aleje más de $1.5$ cajas desde los bordes se marca como atípico."
        },
        {
          "title": "4. Puntuación Estandarizada ($z$-score) y Coeficiente de Variación",
          "body": "$$z = \\frac{x - \\mu}{\\sigma}, \\qquad \\text{CV} = \\frac{\\sigma}{|\\mu|} \\cdot 100\\%$$ Ambos son adimensionales: $z$ ubica un dato individual en unidades de $\\sigma$, y $\\text{CV}$ compara la dispersión relativa de dos variables en escalas distintas.",
          "simple": "Un $z = +2$ significa que estás $2$ desviaciones estándar por encima del promedio; un $\\text{CV}$ menor significa un grupo más homogéneo y estable."
        }
      ],
      "formulas": [
        {
          "label": "Media Aritmética y Media Ponderada / Agrupada",
          "expr": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad \\bar{x} = \\frac{\\sum_{i=1}^{k} f_i\\,x_i}{\\sum_{i=1}^{k} f_i}",
          "note": "En datos agrupados, xᵢ es la marca de clase (punto medio) y N = ∑ fᵢ.",
          "simple": "Para tablas de frecuencia, multiplicas cada valor por su frecuencia, sumas todo y divides entre el total de datos $N$."
        },
        {
          "label": "Fórmula Abreviada (Computacional) de la Varianza",
          "expr": "\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^{N} x_i^2 - \\mu^2, \\qquad s^2 = \\frac{1}{n - 1}\\left(\\sum_{i=1}^{n} x_i^2 - n\\bar{x}^2\\right)",
          "note": "Evita restar decimales en cada dato; equivale algebraicamente a la definición por desviaciones.",
          "simple": "Promedio de los cuadrados menos el cuadrado del promedio: muchísimo más rápido cuando la media no es un número entero."
        },
        {
          "label": "Mediana para Datos Agrupados en Intervalos",
          "expr": "Me \\approx L_i + \\left(\\frac{\\frac{N}{2} - F_{i-1}}{f_i}\\right) A",
          "note": "Lᵢ es el límite inferior de la clase mediana (primera con Fᵢ ≥ N/2), F_{i-1} la acumulada previa y A la amplitud.",
          "simple": "Ubicas el intervalo donde cae el dato de la mitad ($N/2$) e interpolas proporcionalmente dentro de ese intervalo."
        },
        {
          "label": "Transformación Lineal de Media y Desviación Estándar",
          "expr": "y_i = a x_i + b \\implies \\bar{y} = a\\bar{x} + b, \\qquad s_y = |a|\\,s_x, \\qquad s_y^2 = a^2 s_x^2",
          "note": "Sumar una constante b desplaza la media pero NO altera la dispersión; multiplicar por a escala σ por |a|.",
          "simple": "Si le regalas $+5$ puntos a toda la clase, el promedio sube $5$ puntos pero la desviación estándar no cambia nada."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Algebraico Fundamental",
          "title": "Identidad Computacional de la Varianza y Suma Nula de Desviaciones",
          "hypothesis": "Sea un conjunto finito de datos $x_1, x_2, \\dots, x_N$ con media $\\mu = \\frac{1}{N}\\sum_{i=1}^N x_i$.",
          "statement": "La suma de desviaciones respecto a la media es siempre cero ($\\sum_{i=1}^N (x_i - \\mu) = 0$) y la varianza poblacional satisface $$\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2 = \\left(\\frac{1}{N}\\sum_{i=1}^N x_i^2\\right) - \\mu^2$$",
          "proofSteps": [
            "Para la suma de desviaciones: $\\sum_{i=1}^N (x_i - \\mu) = \\sum_{i=1}^N x_i - \\sum_{i=1}^N \\mu = N\\mu - N\\mu = 0$.",
            "Para la varianza, desarrolla el binomio al cuadrado: $\\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i^2 - 2\\mu x_i + \\mu^2)$.",
            "Distribuye la sumatoria y extrae las constantes $\\mu$: $\\frac{1}{N}\\sum_{i=1}^N x_i^2 - 2\\mu\\left(\\frac{1}{N}\\sum_{i=1}^N x_i\\right) + \\frac{1}{N}(N\\mu^2)$.",
            "Reconociendo $\\frac{1}{N}\\sum x_i = \\mu$, queda $\\frac{1}{N}\\sum_{i=1}^N x_i^2 - 2\\mu^2 + \\mu^2 = \\frac{1}{N}\\sum_{i=1}^N x_i^2 - \\mu^2$. $\\blacksquare$"
          ],
          "simple": "Por esta identidad nunca puedes medir dispersión sumando $(x_i - \\mu)$ sin elevar al cuadrado (siempre daría $0$), y al expandir el cuadrado sale la famosa fórmula \"promedio de cuadrados menos cuadrado del promedio\"."
        },
        {
          "badge": "Teorema de Dispersión Universal",
          "title": "Desigualdad de Chebyshev",
          "hypothesis": "Sea cualquier conjunto de datos (o variable aleatoria) de media $\\mu$ y desviación estándar finita $\\sigma > 0$, sin importar la forma de su distribución, y sea cualquier constante $k > 1$.",
          "statement": "Al menos la fracción $1 - \\frac{1}{k^2}$ de todos los datos se encuentra dentro del intervalo $[\\mu - k\\sigma,\\; \\mu + k\\sigma]$.",
          "proofSteps": [
            "Divide el conjunto de índices $\\{1, \\dots, N\\}$ en el subconjunto $A = \\{i : |x_i - \\mu| \\ge k\\sigma\\}$ (datos alejados al menos $k\\sigma$) y su complemento $A^c$.",
            "Como todos los términos $(x_i - \\mu)^2 \\ge 0$, acota inferiormente la suma total conservando solo los índices de $A$: $N\\sigma^2 = \\sum_{i=1}^N (x_i - \\mu)^2 \\ge \\sum_{i \\in A} (x_i - \\mu)^2$.",
            "Para todo $i \\in A$ se cumple $(x_i - \\mu)^2 \\ge k^2\\sigma^2$, luego $N\\sigma^2 \\ge |A|\\cdot k^2\\sigma^2$, donde $|A|$ es la cantidad de datos fuera del intervalo.",
            "Dividiendo por $N k^2\\sigma^2 > 0$ se obtiene $\\frac{|A|}{N} \\le \\frac{1}{k^2}$, por lo que la proporción dentro del intervalo es $1 - \\frac{|A|}{N} \\ge 1 - \\frac{1}{k^2}$. $\\blacksquare$"
          ],
          "simple": "Sin importar si los datos tienen forma de campana o son totalmente irregulares, para $k = 2$ al menos $1 - 1/4 = 75\\%$ cae a menos de $2\\sigma$ de la media, y para $k = 3$ al menos $88.9\\%$ cae a menos de $3\\sigma$."
        }
      ]
    },
    "methods": [
      {
        "id": "tabla-frecuencias",
        "badge": "Forma 1 · Tabla de Frecuencias y Marcas de Clase",
        "title": "Construir frecuencias absolutas ($f_i$), relativas ($h_i$) y acumuladas ($F_i$)",
        "when": "Cuando partes de datos brutos numerosos o debes completar columnas faltantes en una tabla estadística.",
        "idea": "Cuenta las apariciones por categoría o intervalo, verifica $\\sum f_i = N$, divide cada $f_i$ entre $N$ para $h_i$ y acumula progresivamente para $F_i$.",
        "simple": "Vas sumando en escalera para llenar $F_i$ (el último número siempre debe ser el total $N$) y divides cada $f_i$ entre $N$ para obtener porcentajes.",
        "steps": [
          "Ordena los datos o define intervalos de igual amplitud $A$ y calcula cada marca de clase $x_i = (L_i + U_i)/2$.",
          "Cuenta la frecuencia absoluta $f_i$ y comprueba que $\\sum f_i = N$.",
          "Calcula $h_i = f_i / N$ (suma $1$ o $100\\%$) y las acumuladas $F_i = F_{i-1} + f_i$."
        ],
        "miniExample": "Con $f_i = [4, 10, 6]$ ($N = 20$): $h_i = [20\\%, 50\\%, 30\\%]$ y $F_i = [4, 14, 20]$.",
        "moreExamples": [
          {
            "title": "Reconstrucción de frecuencias a partir de porcentajes",
            "problem": "En una encuesta a $N = 50$ personas, las frecuencias relativas de $3$ categorías son $0.24$, $0.46$ y $h_3$. Halla $h_3$ y las tres frecuencias absolutas.",
            "steps": [
              "Como $\\sum h_i = 1$: $h_3 = 1 - (0.24 + 0.46) = 0.30$.",
              "Multiplica cada $h_i$ por $N = 50$: $f_1 = 50(0.24) = 12$, $f_2 = 50(0.46) = 23$, $f_3 = 50(0.30) = 15$.",
              "Verifica la suma: $12 + 23 + 15 = 50$."
            ],
            "result": "$h_3 = 0.30$; $f_1 = 12,\\; f_2 = 23,\\; f_3 = 15$"
          },
          {
            "title": "Marcas de clase y frecuencias acumuladas",
            "problem": "Dadas las clases $[10, 20)$, $[20, 30)$, $[30, 40)$ con $f_i = 5, 8, 7$, determina las marcas de clase y $F_i$.",
            "steps": [
              "Marcas de clase (puntos medios): $x_1 = 15$, $x_2 = 25$, $x_3 = 35$.",
              "Acumuladas: $F_1 = 5$, $F_2 = 5 + 8 = 13$, $F_3 = 13 + 7 = 20$.",
              "El $65\\%$ de los datos ($13/20$) son menores que $30$."
            ],
            "result": "$x_i = 15, 25, 35$; $F_i = 5, 13, 20$"
          }
        ],
        "tags": ["probabilidad", "estadistica", "frecuencias", "tablas"]
      },
      {
        "id": "tendencia-central",
        "badge": "Forma 2 · Media, Mediana y Moda (Datos Sueltos)",
        "title": "Calcular $\\bar{x}$, ordenar para $Me$ e identificar $Mo$",
        "when": "Para resumir el centro de cualquier conjunto pequeño o mediano de observaciones numéricas.",
        "idea": "Suma y divide entre $n$ para la media; ordena obligatoriamente de menor a mayor para la mediana (elemento central si $n$ es impar, promedio de los dos centrales si $n$ es par); busca la mayor frecuencia para la moda.",
        "simple": "Para la mediana, NUNCA tomes el número del medio sin haber ordenado la lista primero de menor a mayor.",
        "steps": [
          "Ordena todos los datos de menor a mayor (facilita tanto la mediana como la moda).",
          "Calcula la media $\\bar{x} = \\frac{1}{n}\\sum x_i$.",
          "Halla la mediana (posición $\\frac{n+1}{2}$ si $n$ es impar; promedio de posiciones $\\frac{n}{2}$ y $\\frac{n}{2}+1$ si $n$ es par) y la moda (valor más repetido)."
        ],
        "miniExample": "Para $\\{3, 7, 7, 10, 13\\}$: $\\bar{x} = 40/5 = 8$, $Me = 7$ (posición 3), $Mo = 7$.",
        "moreExamples": [
          {
            "title": "Media ponderada de calificaciones",
            "problem": "Un curso pondera tareas $20\\%$, parciales $30\\%$ y examen final $50\\%$. Si un alumno obtuvo $90$, $80$ y $70$ respectivamente, ¿cuál es su promedio final?",
            "steps": [
              "Multiplica cada calificación por su peso: $0.20(90) + 0.30(80) + 0.50(70)$.",
              "Calcula cada aporte: $18 + 24 + 35$.",
              "Suma los aportes (los pesos ya suman $1$): $18 + 24 + 35 = 77$."
            ],
            "result": "$77$"
          },
          {
            "title": "Mediana con cantidad par de datos desordenados",
            "problem": "Halla la media, mediana y moda de $\\{15, 8, 12, 8, 20, 9\\}$.",
            "steps": [
              "Ordena de menor a mayor: $\\{8, 8, 9, 12, 15, 20\\}$ ($n = 6$, par).",
              "Media: $(8 + 8 + 9 + 12 + 15 + 20)/6 = 72/6 = 12$.",
              "Mediana (promedio de posiciones 3 y 4): $(9 + 12)/2 = 10.5$; moda: $8$."
            ],
            "result": "$\\bar{x} = 12$, $Me = 10.5$, $Mo = 8$"
          }
        ],
        "tags": ["probabilidad", "estadistica", "media", "mediana", "moda"]
      },
      {
        "id": "datos-agrupados",
        "badge": "Forma 3 · Media y Mediana en Datos Agrupados",
        "title": "Estimar $\\bar{x} = \\frac{\\sum f_i x_i}{N}$ y $Me$ con tabla de intervalos",
        "when": "Cuando los datos vienen resumidos en intervalos de clase $[L_i, U_i)$ con sus frecuencias $f_i$.",
        "idea": "Usa la marca de clase $x_i$ como representante de cada intervalo para la media y varianza, y la interpolación lineal dentro de la clase mediana para $Me$.",
        "simple": "En una tabla agrupada añades la columna $f_i \\cdot x_i$, sumas esa columna y divides entre el total de datos $N$ (no entre el número de filas).",
        "steps": [
          "Calcula la marca de clase $x_i = (L_i + U_i)/2$ y el total $N = \\sum f_i$.",
          "Agrega la columna $f_i x_i$ y calcula $\\bar{x} = \\frac{\\sum f_i x_i}{N}$.",
          "Para la mediana, ubica la primera clase con $F_i \\ge N/2$ y aplica $Me \\approx L_i + \\frac{N/2 - F_{i-1}}{f_i} A$."
        ],
        "miniExample": "Valores $x_i = 2, 5, 8$ con $f_i = 2, 5, 3$ ($N = 10$): $\\bar{x} = (4 + 25 + 24)/10 = 5.3$.",
        "moreExamples": [
          {
            "title": "Mediana interpolada en tabla agrupada",
            "problem": "Dadas las clases $[0, 10)$, $[10, 20)$, $[20, 30)$ con $f_i = 4, 10, 6$ ($N = 20$), estima la mediana $Me$.",
            "steps": [
              "Acumuladas: $F_1 = 4$, $F_2 = 14$, $F_3 = 20$. Como $N/2 = 10$, la clase mediana es $[10, 20)$ ($L_i = 10, f_i = 10, F_{i-1} = 4, A = 10$).",
              "Aplica la fórmula: $Me = 10 + \\left(\\frac{10 - 4}{10}\\right)(10) = 10 + 6$.",
              "Resultado: $Me = 16$."
            ],
            "result": "$Me = 16$"
          },
          {
            "title": "Media de tiempos en intervalos de clase",
            "problem": "Halla la media para $[0, 4)$ ($f=3$), $[4, 8)$ ($f=5$) y $[8, 12)$ ($f=2$).",
            "steps": [
              "Marcas de clase: $x_1 = 2$, $x_2 = 6$, $x_3 = 10$; total $N = 3 + 5 + 2 = 10$.",
              "Productos $f_i x_i$: $3(2) = 6$, $5(6) = 30$, $2(10) = 20$; suma $= 56$.",
              "Media: $\\bar{x} = \\frac{56}{10} = 5.6$."
            ],
            "result": "$\\bar{x} = 5.6$"
          }
        ],
        "tags": ["probabilidad", "estadistica", "datos-agrupados"]
      },
      {
        "id": "varianza-desviacion",
        "badge": "Forma 4 · Varianza y Desviación Estándar ($\\sigma$ vs $s$)",
        "title": "Calcular $\\sigma^2, \\sigma$ (población) y $s^2, s$ (muestra) por definición o fórmula abreviada",
        "when": "Para cuantificar la dispersión alrededor de la media, controlar calidad industrial o evaluar riesgo financiero.",
        "idea": "Si la media es entera, resta $x_i - \\bar{x}$, eleva al cuadrado y promedia (dividiendo por $N$ o $n - 1$); si la media es decimal, usa la fórmula abreviada con $\\sum x_i^2$.",
        "simple": "1) Saca la media; 2) resta la media a cada dato y eleva al cuadrado; 3) suma y divide por $N$ (población) o $n - 1$ (muestra); 4) saca raíz cuadrada para la desviación estándar.",
        "steps": [
          "Determina si el enunciado describe una **población** (divide entre $N$) o una **muestra** (divide entre $n - 1$).",
          "Calcula la suma de cuadrados $\\text{SC} = \\sum (x_i - \\bar{x})^2$ (o $\\sum x_i^2 - n\\bar{x}^2$).",
          "Divide $\\text{SC}$ entre $N$ o $n - 1$ para obtener la varianza, y extrae la raíz cuadrada para la desviación estándar."
        ],
        "miniExample": "Para $\\{4, 6, 8\\}$ ($\\mu = 6$): $\\text{SC} = 4 + 0 + 4 = 8$; $\\sigma^2 = 8/3 \\approx 2.67$, $s^2 = 8/2 = 4 \\implies s = 2$.",
        "moreExamples": [
          {
            "title": "Varianza muestral exacta con fórmula abreviada",
            "problem": "Calcula la varianza muestral $s^2$ y la desviación estándar muestral $s$ de la muestra $\\{3, 5, 7, 9, 11\\}$.",
            "steps": [
              "Media: $\\bar{x} = 35/5 = 7$. Desviaciones: $-4, -2, 0, 2, 4$.",
              "Suma de cuadrados: $(-4)^2 + (-2)^2 + 0 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40$.",
              "Como es muestra ($n = 5$), divide entre $n - 1 = 4$: $s^2 = 40/4 = 10 \\implies s = \\sqrt{10} \\approx 3.162$."
            ],
            "result": "$s^2 = 10$, $s = \\sqrt{10} \\approx 3.162$"
          },
          {
            "title": "Fórmula abreviada cuando la media no es entera",
            "problem": "Calcula la varianza poblacional $\\sigma^2$ de $\\{1, 2, 4, 7\\}$.",
            "steps": [
              "Calcula $\\sum x_i = 14 \\implies \\mu = 14/4 = 3.5$, y $\\sum x_i^2 = 1 + 4 + 16 + 49 = 70$.",
              "Aplica $\\sigma^2 = \\frac{70}{4} - (3.5)^2 = 17.5 - 12.25$.",
              "Obtiene $\\sigma^2 = 5.25$ y $\\sigma = \\sqrt{5.25} \\approx 2.291$."
            ],
            "result": "$\\sigma^2 = 5.25$, $\\sigma \\approx 2.291$"
          }
        ],
        "tags": ["probabilidad", "estadistica", "varianza", "desviacion-estandar"]
      },
      {
        "id": "cuartiles-rango-iqr",
        "badge": "Forma 5 · Cuartiles, IQR y Detección de Atípicos",
        "title": "Hallar $Q_1, Q_2, Q_3$, el rango intercuartílico $\\text{IQR}$ y las vallas de Tukey",
        "when": "Para construir diagramas de caja y bigotes (boxplot), analizar distribuciones asimétricas o identificar valores atípicos.",
        "idea": "Ordena los datos, parte el conjunto por la mediana $Q_2$, halla la mediana de la mitad inferior ($Q_1$) y la de la mitad superior ($Q_3$), y calcula $\\text{IQR} = Q_3 - Q_1$.",
        "simple": "Sacas la mediana tres veces: primero de toda la lista ($Q_2$), luego de la primera mitad ($Q_1$) y luego de la segunda mitad ($Q_3$). Su resta es el IQR.",
        "steps": [
          "Ordena los datos de menor a mayor y calcula la mediana $Q_2$.",
          "Calcula $Q_1$ como la mediana de la mitad inferior (excluyendo $Q_2$ si $n$ es impar) y $Q_3$ como la mediana de la mitad superior.",
          "Calcula $\\text{IQR} = Q_3 - Q_1$ y verifica si algún dato cae fuera de $[Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}]$."
        ],
        "miniExample": "Para $\\{2, 4, 6, 8, 10, 12, 14\\}$: $Q_2 = 8$, $Q_1 = 4$, $Q_3 = 12$, $\\text{IQR} = 8$.",
        "moreExamples": [
          {
            "title": "Resumen de cinco números con $n = 8$ par",
            "problem": "Halla $Q_1, Q_2, Q_3$ e $\\text{IQR}$ de $\\{5, 7, 9, 10, 12, 14, 18, 22\\}$.",
            "steps": [
              "Como $n = 8$, divide en dos mitades exactas de $4$: $\\{5, 7, 9, 10\\}$ y $\\{12, 14, 18, 22\\}$; $Q_2 = (10+12)/2 = 11$.",
              "$Q_1 = (7 + 9)/2 = 8$ y $Q_3 = (14 + 18)/2 = 16$.",
              "$\\text{IQR} = 16 - 8 = 8$; valla superior $16 + 1.5(8) = 28$ (no hay atípicos pues $\\max = 22$)."
            ],
            "result": "$Q_1 = 8,\\; Q_2 = 11,\\; Q_3 = 16,\\; \\text{IQR} = 8$"
          },
          {
            "title": "Detección de un dato atípico inferior",
            "problem": "Si $Q_1 = 40$ y $Q_3 = 52$, ¿es el dato $x = 18$ un valor atípico según el criterio de Tukey?",
            "steps": [
              "Calcula $\\text{IQR} = 52 - 40 = 12$.",
              "Valla inferior: $Q_1 - 1.5\\,\\text{IQR} = 40 - 1.5(12) = 40 - 18 = 22$.",
              "Como $18 < 22$, el valor $x = 18$ SÍ se clasifica como dato atípico inferior."
            ],
            "result": "Sí es atípico ($18 < 22$)"
          }
        ],
        "tags": ["probabilidad", "estadistica", "cuartiles", "iqr", "atipicos"]
      },
      {
        "id": "coeficiente-variacion-z",
        "badge": "Forma 6 · Coeficiente de Variación y $z$-score",
        "title": "Estandarizar con $z = \\frac{x - \\mu}{\\sigma}$ y comparar dispersión con $\\text{CV} = \\frac{\\sigma}{|\\mu|}\\cdot 100\\%$",
        "when": "Cuando comparas resultados de exámenes con distintas escalas o la estabilidad de dos variables con distintas unidades (p. ej. estatura en cm vs peso en kg).",
        "idea": "Al dividir entre $\\sigma$ (o entre $|\\mu|$), las unidades se cancelan y obtienes medidas puras que permiten comparaciones justas.",
        "simple": "El $z$-score te dice \"cuántos pasos de desviación estándar\" estás del promedio; el CV te dice qué porcentaje representa la desviación estándar respecto a la media.",
        "steps": [
          "Identifica la media $\\mu$ y la desviación estándar $\\sigma$ de cada grupo.",
          "Para comparar un dato individual $x$, calcula $z = (x - \\mu)/\\sigma$ (un $z$ mayor indica mejor posición relativa).",
          "Para comparar la homogeneidad entre grupos, calcula $\\text{CV} = (\\sigma / |\\mu|) \\times 100\\%$ (menor $\\text{CV}$ significa menor dispersión relativa)."
        ],
        "miniExample": "Examen A ($\\mu=70, \\sigma=5$, nota $80 \\implies z=+2.0$) supera relativamente al examen B ($\\mu=80, \\sigma=10$, nota $95 \\implies z=+1.5$).",
        "moreExamples": [
          {
            "title": "Comparación de dispersión relativa con $\\text{CV}$",
            "problem": "Una acción A tiene precio medio $50$ y $\\sigma_A = 5$; la acción B tiene precio medio $200$ y $\\sigma_B = 12$. ¿Cuál es relativamente más volátil?",
            "steps": [
              "Calcula $\\text{CV}_A = \\frac{5}{50} \\times 100\\% = 10\\%$.",
              "Calcula $\\text{CV}_B = \\frac{12}{200} \\times 100\\% = 6\\%$.",
              "Aunque $\\sigma_B > \\sigma_A$, la acción A tiene mayor volatilidad relativa ($10\\% > 6\\%$)."
            ],
            "result": "La acción A es relativamente más volátil ($10\\%$ vs $6\\%$)"
          },
          {
            "title": "Recuperar el dato original $x$ a partir de su $z$-score",
            "problem": "En una prueba con $\\mu = 65$ y $\\sigma = 10$, ¿qué calificación corresponde a $z = -1.5$?",
            "steps": [
              "Despeja $x$ de $z = \\frac{x - \\mu}{\\sigma} \\implies x = \\mu + z\\sigma$.",
              "Sustituye: $x = 65 + (-1.5)(10) = 65 - 15$.",
              "Resultado: $x = 50$ puntos."
            ],
            "result": "$x = 50$"
          }
        ],
        "tags": ["probabilidad", "estadistica", "z-score", "coeficiente-variacion"]
      }
    ],
    "examples": [
      {
        "methodId": "tendencia-central",
        "title": "Ejemplo 1: Media, mediana, moda y efecto de un dato atípico",
        "problem": "Dadas las seis calificaciones $\\{4, 6, 6, 8, 10, 14\\}$, calcula la media $\\bar{x}$, la mediana $Me$ y la moda $Mo$, y analiza qué ocurre si el último valor ($14$) cambia a un dato atípico ($50$).",
        "steps": [
          {
            "title": "Paso 1: Verificar el orden y calcular la media aritmética $\\bar{x}$",
            "math": "\\text{Ordenados: } \\{4, 6, 6, 8, 10, 14\\} \\; (n = 6) \\implies \\bar{x} = \\frac{4 + 6 + 6 + 8 + 10 + 14}{6} = \\frac{48}{6} = 8",
            "reason": "La suma total es $48$, que dividida entre $6$ observaciones da media exacta $8$."
          },
          {
            "title": "Paso 2: Determinar la mediana $Me$ para $n = 6$ (par)",
            "math": "Me = \\frac{x_{(3)} + x_{(4)}}{2} = \\frac{6 + 8}{2} = 7",
            "reason": "Al ser $n$ par, la mediana es el promedio de los dos valores centrales (posiciones 3 y 4)."
          },
          {
            "title": "Paso 3: Identificar la moda $Mo$ y la asimetría",
            "math": "Mo = 6 \\; (\\text{aparece } 2 \\text{ veces}); \\qquad Mo = 6 < Me = 7 < \\bar{x} = 8",
            "reason": "El orden $Mo < Me < \\bar{x}$ revela una ligera asimetría positiva (sesgo a la derecha)."
          },
          {
            "title": "Paso 4: Recalcular si $14$ se reemplaza por el atípico $50$",
            "math": "\\bar{x}_{\\text{nuevo}} = \\frac{4 + 6 + 6 + 8 + 10 + 50}{6} = \\frac{84}{6} = 14, \\qquad Me_{\\text{nuevo}} = \\frac{6 + 8}{2} = 7, \\qquad Mo_{\\text{nuevo}} = 6",
            "reason": "La media salta de $8$ a $14$ ($+75\\%$), mientras que la mediana y la moda permanecen completamente inalteradas."
          }
        ],
        "finalAnswer": "Original: $\\bar{x} = 8$, $Me = 7$, $Mo = 6$. Con el atípico $50$: $\\bar{x} = 14$, pero $Me = 7$ y $Mo = 6$ no cambian.",
        "simple": "En el grupo original la media es $8$, la mediana $7$ y la moda $6$. Al cambiar $14$ por $50$, la media se dispara a $14$, demostrando por qué la mediana es mucho más confiable cuando hay datos extremos.",
        "alternativeMethods": [
          {
            "methodId": "tendencia-central",
            "badge": "Método 2 · Atajo del Cambio en la Media ($\\Delta\\bar{x} = \\Delta x / n$)",
            "title": "Calcular la nueva media sin volver a sumar todos los datos",
            "when": "Muy útil cuando se corrige un solo registro erróneo en una base de datos grande.",
            "simple": "Si un solo dato sube $36$ puntos entre $6$ datos, el promedio sube exactamente $36 / 6 = 6$ puntos.",
            "steps": [
              "Calcula el incremento del dato modificado: $\\Delta x = 50 - 14 = 36$.",
              "Reparte el incremento entre los $n = 6$ datos: $\\Delta\\bar{x} = \\frac{36}{6} = 6$.",
              "Suma al promedio anterior: $\\bar{x}_{\\text{nuevo}} = 8 + 6 = 14$."
            ],
            "result": "$\\bar{x}_{\\text{nuevo}} = 14$"
          },
          {
            "methodId": "tabla-frecuencias",
            "badge": "Método 3 · Cálculo mediante Tabla de Frecuencias Ponderadas",
            "title": "Agrupar los valores repetidos ($6$ con $f = 2$) y aplicar $\\frac{\\sum f_i x_i}{N}$",
            "when": "Escala limpiamente cuando los valores se repiten muchas veces.",
            "simple": "Anotas cada valor único con las veces que aparece y usas la suma ponderada.",
            "steps": [
              "Tabla: $x_i = [4, 6, 8, 10, 14]$ con $f_i = [1, 2, 1, 1, 1]$ ($N = 6$).",
              "Acumuladas: $F_i = [1, 3, 4, 5, 6]$; como $N/2 = 3$ coincide con $F_2$, la mediana promedia $x_2 = 6$ y $x_3 = 8$, dando $7$.",
              "Media: $(4 + 12 + 8 + 10 + 14)/6 = 48/6 = 8$."
            ],
            "result": "$\\bar{x} = 8$, $Me = 7$, $Mo = 6$"
          }
        ]
      },
      {
        "methodId": "varianza-desviacion",
        "title": "Ejemplo 2: Varianza poblacional, varianza muestral y desviación estándar",
        "problem": "Para el conjunto de $8$ mediciones $\\{2, 4, 4, 4, 5, 5, 7, 9\\}$, calcula la media, la varianza poblacional $\\sigma^2$, la desviación estándar poblacional $\\sigma$, y la varianza/desviación muestral ($s^2, s$).",
        "steps": [
          {
            "title": "Paso 1: Calcular la media aritmética",
            "math": "\\mu = \\frac{2 + 4 + 4 + 4 + 5 + 5 + 7 + 9}{8} = \\frac{40}{8} = 5",
            "reason": "La media exacta es entera ($5$), lo que hace muy limpio el cálculo por desviaciones."
          },
          {
            "title": "Paso 2: Calcular las desviaciones $(x_i - 5)$ y sus cuadrados",
            "math": "\\text{Desviaciones: } (-3, -1, -1, -1, 0, 0, 2, 4) \\implies \\text{Cuadrados: } (9, 1, 1, 1, 0, 0, 4, 16)",
            "reason": "Comprobación rápida: la suma de desviaciones es $-3 - 3 + 6 = 0$."
          },
          {
            "title": "Paso 3: Sumar cuadrados y calcular la varianza y desviación poblacional ($N = 8$)",
            "math": "\\text{SC} = 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32 \\implies \\sigma^2 = \\frac{32}{8} = 4 \\implies \\sigma = \\sqrt{4} = 2",
            "reason": "Dividiendo la suma de cuadrados entre $N = 8$ obtenemos varianza poblacional $4$ y desviación estándar exacta $2$."
          },
          {
            "title": "Paso 4: Calcular la varianza y desviación muestral ($n - 1 = 7$)",
            "math": "s^2 = \\frac{32}{8 - 1} = \\frac{32}{7} \\approx 4.571 \\implies s = \\sqrt{\\frac{32}{7}} \\approx 2.138",
            "reason": "Si estos $8$ datos fuesen una muestra de una población mayor, dividimos entre $n - 1 = 7$ (corrección de Bessel)."
          }
        ],
        "finalAnswer": "Media $= 5$; poblacional: $\\sigma^2 = 4$, $\\sigma = 2$; muestral: $s^2 = \\frac{32}{7} \\approx 4.571$, $s \\approx 2.138$.",
        "simple": "El promedio es $5$. Las distancias al cuadrado respecto a $5$ suman $32$. Si es población divides $32 / 8 = 4$ (raíz $\\sigma = 2$); si es muestra divides $32 / 7 \\approx 4.57$ (raíz $s \\approx 2.14$).",
        "alternativeMethods": [
          {
            "methodId": "varianza-desviacion",
            "badge": "Método 2 · Fórmula Abreviada $\\frac{1}{N}\\sum x_i^2 - \\mu^2$",
            "title": "Evitar restar la media a cada dato sumando solo $x_i^2$",
            "when": "Mucho más rápido con calculadora y menos propenso a errores de redondeo cuando $\\mu$ es decimal.",
            "simple": "Elevas cada dato al cuadrado, sacas su promedio ($232/8 = 29$) y le restas la media al cuadrado ($5^2 = 25$): $29 - 25 = 4$.",
            "steps": [
              "Suma de cuadrados originales: $\\sum x_i^2 = 4 + 16 + 16 + 16 + 25 + 25 + 49 + 81 = 232$.",
              "Varianza poblacional: $\\sigma^2 = \\frac{232}{8} - 5^2 = 29 - 25 = 4 \\implies \\sigma = 2$.",
              "Varianza muestral: $s^2 = \\frac{232 - 8(25)}{7} = \\frac{32}{7} \\approx 4.571$."
            ],
            "result": "$\\sigma^2 = 4, \\sigma = 2$; $s^2 = \\frac{32}{7}$"
          },
          {
            "methodId": "tabla-frecuencias",
            "badge": "Método 3 · Cálculo Agrupado por Frecuencias",
            "title": "Aprovechar las repeticiones ($4$ aparece $3$ veces, $5$ aparece $2$ veces)",
            "when": "Reduce el número de operaciones en conjuntos con muchos valores repetidos.",
            "simple": "Multiplicas cada desviación al cuadrado por cuántas veces se repite ese dato.",
            "steps": [
              "Valores y frecuencias: $(2, f=1)$, $(4, f=3)$, $(5, f=2)$, $(7, f=1)$, $(9, f=1)$.",
              "$\\text{SC} = 1(-3)^2 + 3(-1)^2 + 2(0)^2 + 1(2)^2 + 1(4)^2 = 9 + 3 + 0 + 4 + 16 = 32$.",
              "Divide entre $8$ para $\\sigma^2 = 4$ (o entre $7$ para $s^2 = 32/7$)."
            ],
            "result": "$\\sigma = 2$, $s \\approx 2.138$"
          }
        ]
      },
      {
        "methodId": "datos-agrupados",
        "title": "Ejemplo 3: Media y desviación estándar de datos agrupados en intervalos",
        "problem": "Las calificaciones de un grupo completo de $N = 20$ estudiantes se resumen en tres intervalos: $[0, 10)$ con $f_1 = 4$, $[10, 20)$ con $f_2 = 10$ y $[20, 30)$ con $f_3 = 6$. Calcula la media $\\mu$, la varianza poblacional $\\sigma^2$ y la desviación estándar $\\sigma$.",
        "steps": [
          {
            "title": "Paso 1: Obtener las marcas de clase $x_i$ y verificar $N$",
            "math": "x_1 = 5,\\; x_2 = 15,\\; x_3 = 25; \\qquad N = 4 + 10 + 6 = 20",
            "reason": "Cada intervalo se representa por su punto medio $x_i = (L_i + U_i)/2$."
          },
          {
            "title": "Paso 2: Calcular la media agrupada $\\mu = \\frac{\\sum f_i x_i}{N}$",
            "math": "\\sum f_i x_i = 4(5) + 10(15) + 6(25) = 20 + 150 + 150 = 320 \\implies \\mu = \\frac{320}{20} = 16",
            "reason": "Dividimos siempre entre el total de estudiantes $N = 20$, nunca entre las $3$ clases."
          },
          {
            "title": "Paso 3: Calcular $\\sum f_i (x_i - \\mu)^2$",
            "math": "4(5 - 16)^2 + 10(15 - 16)^2 + 6(25 - 16)^2 = 4(121) + 10(1) + 6(81) = 484 + 10 + 486 = 980",
            "reason": "Cada desviación al cuadrado se pondera por la frecuencia absoluta $f_i$ de su intervalo."
          },
          {
            "title": "Paso 4: Hallar la varianza $\\sigma^2$ y la desviación estándar $\\sigma$",
            "math": "\\sigma^2 = \\frac{980}{20} = 49 \\implies \\sigma = \\sqrt{49} = 7",
            "reason": "Obtenemos una desviación estándar poblacional exacta de $7$ puntos."
          }
        ],
        "finalAnswer": "$\\mu = 16$, $\\sigma^2 = 49$ y $\\sigma = 7$.",
        "simple": "Usamos los puntos medios $5, 15, 25$ con pesos $4, 10, 6$: el promedio sale $320/20 = 16$, las desviaciones cuadradas ponderadas suman $980$, y $980/20 = 49$, cuya raíz es $\\sigma = 7$.",
        "alternativeMethods": [
          {
            "methodId": "varianza-desviacion",
            "badge": "Método 2 · Fórmula Abreviada para Tablas $\\frac{\\sum f_i x_i^2}{N} - \\mu^2$",
            "title": "Calcular $\\sum f_i x_i^2 = 6100$ y restar $\\mu^2 = 256$",
            "when": "Muy práctica en hojas de cálculo y calculadoras científicas.",
            "simple": "Multiplicas cada frecuencia por $x_i^2$, divides entre $20$ (da $305$) y le restas $16^2 = 256$: $305 - 256 = 49$.",
            "steps": [
              "Calcula $\\sum f_i x_i^2 = 4(25) + 10(225) + 6(625) = 100 + 2250 + 3750 = 6100$.",
              "Divide entre $N = 20$: $\\frac{6100}{20} = 305$.",
              "Resta $\\mu^2 = 16^2 = 256$: $\\sigma^2 = 305 - 256 = 49 \\implies \\sigma = 7$."
            ],
            "result": "$\\sigma^2 = 49, \\sigma = 7$"
          },
          {
            "methodId": "coeficiente-variacion-z",
            "badge": "Método 3 · Método de Codificación Lineal $u_i = \\frac{x_i - 15}{10}$",
            "title": "Reducir las marcas $5, 15, 25$ a números pequeños $-1, 0, +1$",
            "when": "El truco favorito para hacer estadística mentalmente sin números grandes.",
            "simple": "Restar $15$ y dividir por $10$ transforma las marcas en $-1, 0, 1$; calculas todo con números chiquitos y al final escalas por $10$.",
            "steps": [
              "Define $u_i = \\frac{x_i - 15}{10} \\implies u = [-1, 0, 1]$ con $f = [4, 10, 6]$.",
              "Media en $u$: $\\bar{u} = \\frac{-4 + 0 + 6}{20} = 0.1 \\implies \\mu = 15 + 10(0.1) = 16$.",
              "Varianza en $u$: $\\sigma_u^2 = \\frac{4(1) + 10(0) + 6(1)}{20} - (0.1)^2 = 0.5 - 0.01 = 0.49 \\implies \\sigma = 10\\sqrt{0.49} = 7$."
            ],
            "result": "$\\mu = 16, \\sigma = 7$"
          }
        ]
      },
      {
        "methodId": "cuartiles-rango-iqr",
        "title": "Ejemplo 4: Cuartiles, rango intercuartílico (IQR) y detección de datos atípicos",
        "problem": "Dado el conjunto ordenado de tiempos de respuesta (en segundos) $\\{12, 15, 18, 20, 22, 24, 26, 28, 50\\}$, halla $Q_1, Q_2, Q_3$, el rango intercuartílico $\\text{IQR}$ y determina con las vallas de Tukey si $50$ es un dato atípico.",
        "steps": [
          {
            "title": "Paso 1: Hallar la mediana $Q_2$ del conjunto ($n = 9$, impar)",
            "math": "n = 9 \\implies \\text{posición central } \\frac{9 + 1}{2} = 5 \\implies Q_2 = 22",
            "reason": "Quedan exactamente $4$ datos por debajo de $22$ y $4$ datos por encima."
          },
          {
            "title": "Paso 2: Calcular $Q_1$ y $Q_3$ en las dos mitades de $4$ datos",
            "math": "\\text{Inferior } \\{12, 15, 18, 20\\} \\implies Q_1 = \\frac{15 + 18}{2} = 16.5; \\qquad \\text{Superior } \\{24, 26, 28, 50\\} \\implies Q_3 = \\frac{26 + 28}{2} = 27",
            "reason": "Cada mitad tiene tamaño par ($4$), así que promediamos sus dos valores centrales."
          },
          {
            "title": "Paso 3: Calcular el rango intercuartílico $\\text{IQR}$ y las vallas de Tukey",
            "math": "\\text{IQR} = Q_3 - Q_1 = 27 - 16.5 = 10.5; \\qquad 1.5\\,\\text{IQR} = 15.75",
            "reason": "El $50\\%$ central de los tiempos abarca un ancho de $10.5$ segundos."
          },
          {
            "title": "Paso 4: Evaluar los límites de detección de atípicos",
            "math": "\\text{Valla inferior: } 16.5 - 15.75 = 0.75; \\qquad \\text{Valla superior: } 27 + 15.75 = 42.75 \\implies 50 > 42.75 \\;(\\text{dato atípico})",
            "reason": "Ningún dato es menor que $0.75$, pero $50$ excede la valla superior $42.75$, confirmándose como atípico."
          }
        ],
        "finalAnswer": "$Q_1 = 16.5$, $Q_2 = 22$, $Q_3 = 27$, $\\text{IQR} = 10.5$; el valor $50$ es un dato atípico ($50 > 42.75$).",
        "simple": "El dato del medio es $22$, el primer cuartil $16.5$ y el tercer cuartil $27$, dando una caja de ancho $10.5$. La frontera superior es $27 + 1.5(10.5) = 42.75$, así que $50$ se sale claramente y es atípico.",
        "alternativeMethods": [
          {
            "methodId": "coeficiente-variacion-z",
            "badge": "Método 2 · Diagnóstico Alternativo con $z$-score",
            "title": "Medir a cuántas desviaciones estándar se aleja $50$ de la media",
            "when": "Complementa el criterio de Tukey usando la escala de desviaciones estándar.",
            "simple": "Calculas cuántas veces cabe la desviación estándar entre el promedio y el $50$: un $z$ alto confirma que es inusual.",
            "steps": [
              "Media de los $9$ datos: $\\mu = \\frac{215}{9} \\approx 23.89$; desviación poblacional $\\sigma \\approx 10.35$.",
              "Calcula el $z$-score de $x = 50$: $z = \\frac{50 - 23.89}{10.35} \\approx +2.52$.",
              "Como $z > 2$ (y sin $50$, la media bajaría a $20.625$ con $\\sigma \\approx 5.29$, dando $z \\approx +5.55$), el $50$ es claramente anómalo."
            ],
            "result": "$z \\approx +2.52$ (anómalo respecto al resto del grupo)"
          },
          {
            "methodId": "cuartiles-rango-iqr",
            "badge": "Método 3 · Comparación de Rango Total vs $\\text{IQR}$",
            "title": "Observar la sensibilidad del rango total frente a la estabilidad del $\\text{IQR}$",
            "when": "Explica por qué los reportes estadísticos profesionales prefieren $\\text{IQR}$ cuando hay valores extremos.",
            "simple": "Si borras el atípico $50$, el rango total cae a menos de la mitad ($38 \\to 16$), mientras que el $\\text{IQR}$ casi no se inmuta.",
            "steps": [
              "Con $50$: rango total $= 50 - 12 = 38$, $\\text{IQR} = 10.5$.",
              "Sin $50$ ($\\{12, 15, 18, 20, 22, 24, 26, 28\\}$): rango total $= 28 - 12 = 16$ (cae $58\\%$).",
              "En cambio, $Q_1 = 16.5$ y $Q_3 = 25 \\implies \\text{IQR} = 8.5$, mucho más estable."
            ],
            "result": "El $\\text{IQR}$ resiste atípicos; el rango total se distorsiona"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Calcular la mediana tomando el dato de la posición central sin ordenar previamente el conjunto de menor a mayor.",
        "right": "Ordena SIEMPRE todos los datos de menor a mayor (incluyendo repeticiones) antes de localizar $Q_1$, $Me$ o $Q_3$.",
        "correct": "Ordena SIEMPRE todos los datos de menor a mayor (incluyendo repeticiones) antes de localizar $Q_1$, $Me$ o $Q_3$.",
        "explanation": "La mediana es una medida de posición en la distribución ordenada; el orden en que llegaron las mediciones es arbitrario.",
        "why": "La mediana es una medida de posición en la distribución ordenada; el orden en que llegaron las mediciones es arbitrario.",
        "simple": "Primer paso obligatorio para mediana y cuartiles: ordena la lista de menor a mayor sin borrar ningún repetido.",
        "methodId": "tendencia-central"
      },
      {
        "wrong": "Dividir entre el número de filas $k$ de una tabla de frecuencias en lugar de dividir entre el total de datos $N = \\sum f_i$ al calcular la media o varianza.",
        "right": "Divide siempre entre la suma de frecuencias $N = \\sum f_i$ (o $N - 1$ para varianza muestral).",
        "correct": "Divide siempre entre la suma de frecuencias $N = \\sum f_i$ (o $N - 1$ para varianza muestral).",
        "explanation": "Una tabla de $3$ filas con frecuencias $4, 10, 6$ contiene $20$ observaciones reales, no $3$.",
        "why": "Una tabla de $3$ filas con frecuencias $4, 10, 6$ contiene $20$ observaciones reales, no $3$.",
        "simple": "Mira siempre el total de la columna de frecuencias ($N$), nunca cuentes cuántas filas tiene la tabla.",
        "methodId": "datos-agrupados"
      },
      {
        "wrong": "Confundir varianza ($\\sigma^2$ o $s^2$) con desviación estándar ($\\sigma$ o $s$), olvidando extraer la raíz cuadrada al final.",
        "right": "Revisa siempre qué pide el enunciado: varianza queda en unidades al cuadrado ($\\text{cm}^2$); desviación estándar lleva raíz cuadrada ($\\sigma = \\sqrt{\\sigma^2}$).",
        "correct": "Revisa siempre qué pide el enunciado: varianza queda en unidades al cuadrado ($\\text{cm}^2$); desviación estándar lleva raíz cuadrada ($\\sigma = \\sqrt{\\sigma^2}$).",
        "explanation": "La varianza promedia desviaciones al cuadrado; solo después de aplicar raíz cuadrada recuperas la escala original de los datos.",
        "why": "La varianza promedia desviaciones al cuadrado; solo después de aplicar raíz cuadrada recuperas la escala original de los datos.",
        "simple": "Varianza lleva el cuadrado ($\\sigma^2$); desviación estándar es su raíz cuadrada ($\\sigma$). ¡Revisa siempre si te piden una o la otra!",
        "methodId": "varianza-desviacion"
      },
      {
        "wrong": "Comparar la dispersión de dos conjuntos con medias muy distintas mirando únicamente cuál tiene mayor desviación estándar $\\sigma$.",
        "right": "Usa el coeficiente de variación $\\text{CV} = \\frac{\\sigma}{|\\mu|} \\cdot 100\\%$ para comparar dispersión relativa entre escalas diferentes.",
        "correct": "Usa el coeficiente de variación $\\text{CV} = \\frac{\\sigma}{|\\mu|} \\cdot 100\\%$ para comparar dispersión relativa entre escalas diferentes.",
        "explanation": "Una desviación de $10\\text{ kg}$ es enorme en recién nacidos ($\\mu \\approx 3.5\\text{ kg}$), pero diminuta en elefantes ($\\mu \\approx 4000\\text{ kg}$).",
        "why": "Una desviación de $10\\text{ kg}$ es enorme en recién nacidos ($\\mu \\approx 3.5\\text{ kg}$), pero diminuta en elefantes ($\\mu \\approx 4000\\text{ kg}$).",
        "simple": "Un error de $10$ pesos importa mucho en un café de $40$ pesos, pero nada en una casa de $2{,}000{,}000$: para comparar escalas distintas usa siempre $\\text{CV}$.",
        "methodId": "coeficiente-variacion-z"
      }
    ],
    "exercises": [
      {
        "id": "prob-1-ex1",
        "level": "basico",
        "methodId": "tendencia-central",
        "statement": "Calcula la media aritmética $\\bar{x}$ del conjunto de datos $\\{12, 15, 18, 21, 24\\}$.",
        "answer": "18",
        "alternatives": ["18", "18.0"],
        "placeholder": "Ej: 18",
        "hints": [
          "Suma todos los elementos del conjunto: $12 + 15 + 18 + 21 + 24$.",
          "La suma total es $90$ y hay $n = 5$ datos.",
          "Divide $90 / 5$."
        ],
        "hintsByMethod": {
          "tendencia-central": [
            "Suma todos los elementos del conjunto: $12 + 15 + 18 + 21 + 24$.",
            "La suma total es $90$ y hay $n = 5$ datos.",
            "Divide $90 / 5$."
          ],
          "cuartiles-rango-iqr": [
            "Como los datos forman una progresión aritmética perfectamente simétrica (saltos de $+3$), la media coincide exactamente con la mediana $Q_2$.",
            "Lee el dato central."
          ]
        },
        "solutionSteps": [
          "Sumamos las $5$ observaciones: $12 + 15 + 18 + 21 + 24 = 90$.",
          "Dividimos entre el tamaño del conjunto $n = 5$: $\\bar{x} = \\frac{90}{5}$.",
          "Obtenemos $\\bar{x} = 18$."
        ],
        "reviewTip": "Verifica que sumaste los $5$ valores correctamente ($90$) y dividiste entre $5$.",
        "whyCorrect": "¡Correcto! La suma es $90$ y $90 / 5 = 18$ (que además coincide con la mediana por simetría)."
      },
      {
        "id": "prob-1-ex2",
        "level": "basico",
        "methodId": "tendencia-central",
        "statement": "Halla la mediana $Me$ del conjunto de datos desordenados $\\{9, 3, 14, 7, 11, 5\\}$.",
        "answer": "8",
        "alternatives": ["8", "8.0"],
        "placeholder": "Ej: 8",
        "hints": [
          "Primero ordena todos los datos de menor a mayor: $\\{3, 5, 7, 9, 11, 14\\}$.",
          "Como hay $n = 6$ datos (cantidad par), identifica los dos valores centrales (posiciones 3 y 4): $7$ y $9$.",
          "Promedia los dos valores centrales: $\\frac{7 + 9}{2}$."
        ],
        "hintsByMethod": {
          "tendencia-central": [
            "Primero ordena todos los datos de menor a mayor: $\\{3, 5, 7, 9, 11, 14\\}$.",
            "Como hay $n = 6$ datos (cantidad par), identifica los dos valores centrales (posiciones 3 y 4): $7$ y $9$.",
            "Promedia los dos valores centrales: $\\frac{7 + 9}{2}$."
          ],
          "cuartiles-rango-iqr": [
            "La mediana es el segundo cuartil $Q_2$ que parte la lista ordenada en dos mitades de $3$ datos: $\\{3, 5, 7\\}$ y $\\{9, 11, 14\\}$.",
            "Calcula el punto medio entre $7$ y $9$."
          ]
        },
        "solutionSteps": [
          "Ordenamos de menor a mayor: $3, 5, 7, 9, 11, 14$.",
          "Al ser $n = 6$ par, los dos datos centrales son el 3.º ($7$) y el 4.º ($9$).",
          "Calculamos su promedio: $Me = \\frac{7 + 9}{2} = \\frac{16}{2} = 8$."
        ],
        "reviewTip": "Asegúrate de haber ordenado primero la lista; sin ordenar habrías tomado valores equivocados.",
        "whyCorrect": "¡Muy bien! Tras ordenar $\\{3, 5, 7, 9, 11, 14\\}$, el promedio de los dos centrales es $(7 + 9)/2 = 8$."
      },
      {
        "id": "prob-1-ex3",
        "level": "intermedio",
        "methodId": "varianza-desviacion",
        "statement": "Calcula la **desviación estándar poblacional** $\\sigma$ del conjunto completo de datos $\\{7, 9, 10, 11, 13\\}$.",
        "answer": "2",
        "alternatives": ["2", "2.0"],
        "placeholder": "Ej: 2",
        "hints": [
          "Calcula la media poblacional: $\\mu = \\frac{7 + 9 + 10 + 11 + 13}{5} = \\frac{50}{5} = 10$.",
          "Calcula las desviaciones respecto a $10$ ($-3, -1, 0, 1, 3$) y suma sus cuadrados: $9 + 1 + 0 + 1 + 9 = 20$.",
          "Divide entre $N = 5$ para la varianza poblacional ($\\sigma^2 = 20/5 = 4$) y extrae la raíz cuadrada."
        ],
        "hintsByMethod": {
          "varianza-desviacion": [
            "Calcula la media poblacional: $\\mu = \\frac{7 + 9 + 10 + 11 + 13}{5} = \\frac{50}{5} = 10$.",
            "Calcula las desviaciones respecto a $10$ ($-3, -1, 0, 1, 3$) y suma sus cuadrados: $9 + 1 + 0 + 1 + 9 = 20$.",
            "Divide entre $N = 5$ para la varianza poblacional ($\\sigma^2 = 20/5 = 4$) y extrae la raíz cuadrada."
          ],
          "coeficiente-variacion-z": [
            "También puedes usar la fórmula abreviada: $\\sum x_i^2 = 49 + 81 + 100 + 121 + 169 = 520$.",
            "Calcula $\\sigma^2 = \\frac{520}{5} - 10^2 = 104 - 100 = 4$ y toma raíz cuadrada."
          ]
        },
        "solutionSteps": [
          "Media poblacional: $\\mu = \\frac{7 + 9 + 10 + 11 + 13}{5} = 10$.",
          "Suma de cuadrados de desviaciones: $(-3)^2 + (-1)^2 + 0^2 + 1^2 + 3^2 = 9 + 1 + 0 + 1 + 9 = 20$.",
          "Varianza y desviación estándar poblacional ($N = 5$): $\\sigma^2 = \\frac{20}{5} = 4 \\implies \\sigma = \\sqrt{4} = 2$."
        ],
        "reviewTip": "Si respondiste $4$, hallaste la varianza $\\sigma^2$ y olvidaste sacar la raíz cuadrada para la desviación estándar $\\sigma$.",
        "whyCorrect": "¡Exacto! La varianza poblacional es $20/5 = 4$, y al extraer la raíz cuadrada resulta $\\sigma = 2$."
      },
      {
        "id": "prob-1-ex4",
        "level": "intermedio",
        "methodId": "datos-agrupados",
        "statement": "En una tabla de frecuencias, los valores $x_1 = 10$, $x_2 = 20$ y $x_3 = 30$ tienen frecuencias absolutas $f_1 = 3$, $f_2 = 5$ y $f_3 = 2$ respectivamente. Calcula la media ponderada $\\bar{x}$.",
        "answer": "19",
        "alternatives": ["19", "19.0"],
        "placeholder": "Ej: 19",
        "hints": [
          "Calcula el número total de observaciones sumando las frecuencias: $N = 3 + 5 + 2 = 10$.",
          "Calcula $\\sum f_i x_i = 3(10) + 5(20) + 2(30) = 30 + 100 + 60 = 190$.",
          "Divide $\\bar{x} = \\frac{190}{10}$."
        ],
        "hintsByMethod": {
          "datos-agrupados": [
            "Calcula el número total de observaciones sumando las frecuencias: $N = 3 + 5 + 2 = 10$.",
            "Calcula $\\sum f_i x_i = 3(10) + 5(20) + 2(30) = 30 + 100 + 60 = 190$.",
            "Divide $\\bar{x} = \\frac{190}{10}$."
          ],
          "tabla-frecuencias": [
            "Usa frecuencias relativas $h_i = [0.3, 0.5, 0.2]$ y calcula $0.3(10) + 0.5(20) + 0.2(30)$.",
            "Suma los tres resultados."
          ]
        },
        "solutionSteps": [
          "Total de observaciones: $N = 3 + 5 + 2 = 10$.",
          "Suma ponderada: $\\sum f_i x_i = 3(10) + 5(20) + 2(30) = 30 + 100 + 60 = 190$.",
          "Media ponderada: $\\bar{x} = \\frac{190}{10} = 19$."
        ],
        "reviewTip": "No promedies $(10 + 20 + 30)/3 = 20$: cada valor pesa distinto según su frecuencia $f_i$.",
        "whyCorrect": "¡Perfecto! El mayor peso en $10$ ($f=3$) frente a $30$ ($f=2$) baja ligeramente la media desde $20$ hasta $19$."
      },
      {
        "id": "prob-1-ex5",
        "level": "avanzado",
        "methodId": "coeficiente-variacion-z",
        "statement": "En un examen de ingreso la calificación media fue $\\mu = 72$ puntos con desviación estándar $\\sigma = 8$ puntos. Calcula la puntuación estandarizada ($z$-score) de un estudiante que obtuvo $x = 88$ puntos.",
        "answer": "2",
        "alternatives": ["2", "2.0", "+2"],
        "placeholder": "Ej: 2",
        "hints": [
          "Aplica la fórmula del $z$-score: $z = \\frac{x - \\mu}{\\sigma}$.",
          "Resta la media a la calificación obtenida: $x - \\mu = 88 - 72 = 16$.",
          "Divide la diferencia entre la desviación estándar $\\sigma = 8$."
        ],
        "hintsByMethod": {
          "coeficiente-variacion-z": [
            "Aplica la fórmula del $z$-score: $z = \\frac{x - \\mu}{\\sigma}$.",
            "Resta la media a la calificación obtenida: $x - \\mu = 88 - 72 = 16$.",
            "Divide la diferencia entre la desviación estándar $\\sigma = 8$."
          ],
          "varianza-desviacion": [
            "Pregúntate cuántas desviaciones estándar de tamaño $8$ separan a $88$ del promedio $72$.",
            "Calcula $(88 - 72)/8$."
          ]
        },
        "solutionSteps": [
          "Identificamos $x = 88$, $\\mu = 72$ y $\\sigma = 8$.",
          "Sustituimos en $z = \\frac{x - \\mu}{\\sigma} = \\frac{88 - 72}{8} = \\frac{16}{8}$.",
          "Obtenemos $z = 2$ (dos desviaciones estándar por encima de la media)."
        ],
        "reviewTip": "El orden es siempre dato menos media ($x - \\mu$); si $x > \\mu$, el $z$-score debe ser positivo.",
        "whyCorrect": "¡Impecable! Una nota de $88$ está exactamente $16/8 = 2$ desviaciones estándar arriba del promedio."
      },
      {
        "id": "prob-1-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula la media aritmética $\\bar{x}$ del conjunto $$\\{4, 8, 10, 14, 19\\}$$",
        "answer": "11",
        "alternatives": ["11", "11.0"],
        "placeholder": "Ej: 11",
        "whyCorrect": "¡Correcto! La suma de los $5$ datos es $55$ y al dividir entre $n = 5$ resulta $\\bar{x} = 11$.",
        "reviewTip": "Suma primero todos los valores del conjunto y divide el total entre la cantidad exacta de elementos ($n = 5$).",
        "hints": [
          "Cuenta cuántos datos tiene el conjunto: $n = 5$.",
          "Suma todos los elementos: $4 + 8 + 10 + 14 + 19 = 55$.",
          "Divide la suma entre $n = 5$: $\\bar{x} = \\frac{55}{5}$."
        ],
        "solutionSteps": [
          "Identificamos el tamaño de la muestra $n = 5$.",
          "Calculamos la suma total: $\\sum_{i=1}^{5} x_i = 4 + 8 + 10 + 14 + 19 = 55$.",
          "Dividimos entre $n$: $\\bar{x} = \\frac{55}{5} = 11$."
        ],
        "methodId": "tendencia-central",
        "hintsByMethod": {
          "tendencia-central": [
            "Aplica $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$ con $n = 5$.",
            "Suma $4 + 8 + 10 + 14 + 19 = 55$.",
            "Calcula $\\frac{55}{5} = 11$."
          ],
          "tabla-frecuencias": [
            "Cada valor distinto aparece con frecuencia absoluta $f_i = 1$, sumando $N = 5$.",
            "La suma ponderada $\\sum x_i f_i$ es $55$.",
            "Divide $\\frac{55}{5} = 11$."
          ]
        }
      },
      {
        "id": "prob-1-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Calcula el rango intercuartílico $\\text{IQR} = Q_3 - Q_1$ del conjunto ordenado $$\\{3, 6, 9, 12, 16, 20, 25\\}$$",
        "answer": "14",
        "alternatives": ["14", "14.0"],
        "placeholder": "Ej: 14",
        "whyCorrect": "¡Muy bien! Al excluir la mediana $Q_2 = 12$, la mitad inferior da $Q_1 = 6$ y la superior da $Q_3 = 20$, luego $\\text{IQR} = 20 - 6 = 14$.",
        "reviewTip": "Cuando $n$ es impar, excluye la mediana central $Q_2$ para formar las dos mitades de igual tamaño y hallar $Q_1$ y $Q_3$.",
        "hints": [
          "Como $n = 7$ es impar, identifica la mediana $Q_2 = 12$ (cuarto dato).",
          "Halla la mediana de la mitad inferior $\\{3, 6, 9\\}$ ($Q_1 = 6$) y de la mitad superior $\\{16, 20, 25\\}$ ($Q_3 = 20$).",
          "Calcula $\\text{IQR} = Q_3 - Q_1 = 20 - 6$."
        ],
        "solutionSteps": [
          "Con $n = 7$ datos ordenados, la mediana es el cuarto valor: $Q_2 = 12$.",
          "La mitad inferior es $\\{3, 6, 9\\} \\implies Q_1 = 6$, y la mitad superior es $\\{16, 20, 25\\} \\implies Q_3 = 20$.",
          "Calculamos el rango intercuartílico: $\\text{IQR} = Q_3 - Q_1 = 20 - 6 = 14$."
        ],
        "methodId": "cuartiles-rango-iqr",
        "hintsByMethod": {
          "cuartiles-rango-iqr": [
            "Identifica $Q_2 = 12$ y separa en $\\{3, 6, 9\\}$ y $\\{16, 20, 25\\}$.",
            "Toma las medianas de cada mitad: $Q_1 = 6$ y $Q_3 = 20$.",
            "Resta $Q_3 - Q_1 = 20 - 6 = 14$."
          ],
          "tendencia-central": [
            "Encuentra la mediana central $Q_2 = 12$ en la posición $\\frac{7 + 1}{2} = 4$.",
            "Ubica los cuartiles en las posiciones $\\frac{7 + 1}{4} = 2$ ($Q_1 = 6$) y $\\frac{3(7 + 1)}{4} = 6$ ($Q_3 = 20$).",
            "Calcula $20 - 6 = 14$."
          ]
        }
      },
      {
        "id": "prob-1-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula la varianza muestral $$s^2 = \\frac{1}{n - 1}\\sum_{i=1}^{n} (x_i - \\bar{x})^2$$ del conjunto $\\{2, 6, 8, 10, 14\\}$.",
        "answer": "20",
        "alternatives": ["20", "20.0"],
        "placeholder": "Ej: 20",
        "whyCorrect": "¡Impecable! La media es $\\bar{x} = 8$, la suma de cuadrados es $36 + 4 + 0 + 4 + 36 = 80$, y al dividir entre $n - 1 = 4$ resulta $s^2 = 20$.",
        "reviewTip": "Para la varianza muestral $s^2$ divide entre $n - 1 = 4$ (y no entre $n = 5$); además aquí se pide la varianza, sin extraer raíz.",
        "hints": [
          "Calcula la media: $\\bar{x} = \\frac{2 + 6 + 8 + 10 + 14}{5} = \\frac{40}{5} = 8$.",
          "Calcula la suma de cuadrados de desviaciones: $(-6)^2 + (-2)^2 + 0^2 + 2^2 + 6^2 = 80$.",
          "Divide entre $n - 1 = 4$: $s^2 = \\frac{80}{4}$."
        ],
        "solutionSteps": [
          "Calculamos la media muestral: $\\bar{x} = \\frac{2 + 6 + 8 + 10 + 14}{5} = \\frac{40}{5} = 8$.",
          "Calculamos las desviaciones al cuadrado: $(-6)^2 + (-2)^2 + 0^2 + 2^2 + 6^2 = 36 + 4 + 0 + 4 + 36 = 80$.",
          "Dividimos entre $n - 1 = 5 - 1 = 4$: $s^2 = \\frac{80}{4} = 20$."
        ],
        "methodId": "varianza-desviacion",
        "hintsByMethod": {
          "varianza-desviacion": [
            "Halla la media $\\bar{x} = 8$ y las desviaciones $-6, -2, 0, 2, 6$.",
            "Suma sus cuadrados: $36 + 4 + 0 + 4 + 36 = 80$.",
            "Divide entre $n - 1 = 4$: $s^2 = 20$."
          ],
          "tendencia-central": [
            "Usa la fórmula abreviada $s^2 = \\frac{\\sum x_i^2 - n\\bar{x}^2}{n - 1}$ con $\\bar{x} = 8$.",
            "Calcula $\\sum x_i^2 = 4 + 36 + 64 + 100 + 196 = 400$ y $n\\bar{x}^2 = 5(64) = 320$.",
            "Evalúa $\\frac{400 - 320}{4} = \\frac{80}{4} = 20$."
          ]
        }
      },
      {
        "id": "prob-1-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "coeficiente-variacion-z",
        "statement": "Un conjunto de datos estrictamente positivos tiene media aritmética $\\bar{x} = 50$ y desviación estándar muestral $s = 12$. Calcula el **coeficiente de variación** porcentual $$\\text{CV} = \\frac{s}{\\bar{x}} \\times 100\\%$$ (escribe el valor numérico porcentual).",
        "placeholder": "Ej: 24",
        "answer": "24",
        "alternatives": [
          "24",
          "24%",
          "24.0"
        ],
        "hints": [
          "Recuerda que el coeficiente de variación mide la dispersión relativa respecto a la media y solo se define cuando $\\bar{x} > 0$.",
          "Sustituye $s = 12$ y $\\bar{x} = 50$ en la razón $\\dfrac{s}{\\bar{x}} = \\dfrac{12}{50}$.",
          "Multiplica $\\dfrac{12}{50} = 0.24$ por $100$ para expresarlo en porcentaje."
        ],
        "hintsByMethod": {
          "coeficiente-variacion-z": [
            "Aplica directamente $\\text{CV} = \\dfrac{s}{\\bar{x}} \\times 100\\%$.",
            "Calcula el cociente $\\dfrac{12}{50} = 0.24$.",
            "Multiplica por $100$: $0.24 \\times 100 = 24\\%$."
          ],
          "varianza-desviacion": [
            "Identifica que ya se proporciona la desviación estándar $s = 12$ (no la varianza $s^2$), por lo que no debes extraer raíz cuadrada.",
            "Divide $s = 12$ entre la media $\\bar{x} = 50$ para adimensionalizar la dispersión.",
            "Convierte $0.24$ a porcentaje: $24\\%$."
          ]
        },
        "solutionSteps": [
          "$\\because \\bar{x} = 50 > 0$, el coeficiente de variación está bien definido mediante $\\text{CV} = \\dfrac{s}{\\bar{x}} \\times 100\\%$.",
          "Sustituimos $s = 12$ y $\\bar{x} = 50$: $\\dfrac{12}{50} = \\dfrac{24}{100} = 0.24$.",
          "Expresamos en porcentaje: $\\text{CV} = 0.24 \\times 100\\% = 24\\%$. $\\therefore \\text{CV} = 24\\%$. $\\blacksquare$"
        ],
        "whyCorrect": "El cociente $\\frac{s}{\\bar{x}} = \\frac{12}{50} = 0.24$ corresponde a un coeficiente de variación de $24\\%$.",
        "reviewTip": "El coeficiente de variación es adimensional y permite comparar la variabilidad relativa de dos conjuntos medidos en unidades o escalas distintas."
      },
      {
        "id": "prob-1-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "datos-agrupados",
        "statement": "En una distribución de datos agrupados con marcas de clase $x_1 = 5$, $x_2 = 15$ y $x_3 = 25$, y frecuencias absolutas $f_1 = 4$, $f_2 = 6$ y $f_3 = 10$, calcula la **varianza poblacional** $\\sigma^2$ utilizando las marcas de clase.",
        "placeholder": "Ej: 61",
        "answer": "61",
        "alternatives": [
          "61",
          "61.0"
        ],
        "hints": [
          "Halla primero el total de observaciones $N = f_1 + f_2 + f_3 = 20$ y la media ponderada $\\mu = \\dfrac{1}{N}\\sum f_i x_i$.",
          "Verifica que $\\mu = \\dfrac{4(5) + 6(15) + 10(25)}{20} = \\dfrac{360}{20} = 18$.",
          "Calcula $\\sigma^2 = \\dfrac{1}{N}\\sum f_i (x_i - \\mu)^2$ (o usa la identidad abreviada $\\sigma^2 = \\frac{1}{N}\\sum f_i x_i^2 - \\mu^2$)."
        ],
        "hintsByMethod": {
          "datos-agrupados": [
            "Calcula $N = 4 + 6 + 10 = 20$ y $\\mu = \\frac{20 + 90 + 250}{20} = 18$.",
            "Suma los cuadrados ponderados de las desviaciones: $4(5 - 18)^2 + 6(15 - 18)^2 + 10(25 - 18)^2 = 676 + 54 + 490 = 1220$.",
            "Divide entre $N = 20$: $\\sigma^2 = \\frac{1220}{20} = 61$."
          ],
          "varianza-desviacion": [
            "Usa la fórmula computacional $\\sigma^2 = \\frac{1}{N}\\sum f_i x_i^2 - \\mu^2$ con $\\mu = 18$.",
            "Calcula $\\sum f_i x_i^2 = 4(25) + 6(225) + 10(625) = 100 + 1350 + 6250 = 7700$.",
            "Evalúa $\\frac{7700}{20} - 18^2 = 385 - 324 = 61$."
          ]
        },
        "solutionSteps": [
          "Calculamos el tamaño poblacional $N = 4 + 6 + 10 = 20$ y la media agrupada: $\\mu = \\dfrac{4(5) + 6(15) + 10(25)}{20} = \\dfrac{360}{20} = 18$.",
          "Calculamos las desviaciones respecto a $\\mu = 18$ y sus cuadrados ponderados: $4(-13)^2 + 6(-3)^2 + 10(7)^2 = 4(169) + 6(9) + 10(49) = 676 + 54 + 490 = 1220$.",
          "Dividimos entre $N = 20$ (varianza poblacional): $\\sigma^2 = \\dfrac{1220}{20} = 61$. $\\therefore \\sigma^2 = 61$. $\\blacksquare$"
        ],
        "whyCorrect": "Con $N = 20$ y $\\mu = 18$, la suma ponderada $\\sum f_i(x_i - \\mu)^2 = 1220$, por lo que $\\sigma^2 = \\frac{1220}{20} = 61$.",
        "reviewTip": "No olvides multiplicar cada $(x_i - \\mu)^2$ por su frecuencia $f_i$, y recuerda dividir entre $N$ (no entre el número de clases $3$)."
      }
    ],
    "quiz": [
      {
        "methodId": "tendencia-central",
        "question": "¿Qué medida de tendencia central es más resistente (robusta) ante la presencia de uno o dos valores extremos atípicos?",
        "options": [
          "La media aritmética",
          "La mediana",
          "El rango total",
          "La varianza"
        ],
        "correctIndex": 1,
        "explanation": "La mediana depende únicamente de la posición central en la lista ordenada y no se ve arrastrada por valores extremos."
      },
      {
        "methodId": "varianza-desviacion",
        "question": "¿Por qué se divide entre $n - 1$ (y no entre $n$) al calcular la varianza muestral $s^2$?",
        "options": [
          "Para que el resultado sea siempre un número entero",
          "Porque la muestra siempre tiene un dato repetido",
          "Para corregir el sesgo y obtener un estimador insesgado de la varianza poblacional $\\sigma^2$",
          "Para eliminar los signos negativos de las desviaciones"
        ],
        "correctIndex": 2,
        "explanation": "La corrección de Bessel ($n - 1$ grados de libertad) compensa que las desviaciones respecto a $\\bar{x}$ son ligeramente menores que respecto a la verdadera media $\\mu$."
      },
      {
        "methodId": "varianza-desviacion",
        "question": "Si a todos los datos de una muestra se les suma $+10$ unidades, ¿qué sucede con la media $\\bar{x}$ y con la desviación estándar $s$?",
        "options": [
          "Ambas aumentan en $10$ unidades",
          "La media aumenta en $10$ unidades y la desviación estándar permanece igual",
          "La media permanece igual y la desviación estándar aumenta en $10$",
          "La media aumenta en $10$ y la desviación estándar se multiplica por $10$"
        ],
        "correctIndex": 1,
        "explanation": "Sumar una constante traslada toda la distribución $+10$ unidades sin cambiar las distancias entre los datos, así que $\\bar{x}$ sube $10$ y $s$ no cambia."
      },
      {
        "methodId": "cuartiles-rango-iqr",
        "question": "En un conjunto de datos con $Q_1 = 20$ y $Q_3 = 32$, ¿a partir de qué valor superior se considera atípico un dato según la regla de Tukey?",
        "options": [
          "Mayor que $44$",
          "Mayor que $50$",
          "Mayor que $38$",
          "Mayor que $48$"
        ],
        "correctIndex": 1,
        "explanation": "$\\text{IQR} = 32 - 20 = 12$, luego la valla superior es $Q_3 + 1.5\\,\\text{IQR} = 32 + 1.5(12) = 32 + 18 = 50$."
      },
      {
        "methodId": "coeficiente-variacion-z",
        "question": "Según la Desigualdad de Chebyshev, ¿qué porcentaje MÍNIMO de los datos de cualquier distribución cae dentro del intervalo $[\\mu - 2\\sigma,\\; \\mu + 2\\sigma]$?",
        "options": [
          "$50\\%$",
          "$68\\%$",
          "$75\\%$",
          "$95\\%$"
        ],
        "correctIndex": 2,
        "explanation": "Para $k = 2$, Chebyshev garantiza al menos $1 - \\frac{1}{2^2} = 1 - \\frac{1}{4} = \\frac{3}{4} = 75\\%$ sin asumir normalidad."
      }
    ]
  });
})(window.MatInteractiva);
