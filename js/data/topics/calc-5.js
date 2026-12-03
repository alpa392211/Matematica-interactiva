/* ==========================================================================
   MATETIC - Tema Autónomo: Cálculo diferencial e integral — Integrales Múltiples y Optimización en Varias Variables (Hessiano y Lagrange)
   Archivo: js/data/topics/calc-5.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('calculo', {
    "id": "calc-5",
    "title": "Integrales Múltiples y Optimización en Varias Variables (Hessiano y Lagrange)",
    "summary": "Teorema de Fubini, integrales dobles en regiones generales y coordenadas polares, integrales triples, criterio del Hessiano para extremos locales y multiplicadores de Lagrange.",
    "graphPreset": "x^2 + 1",
    "interactiveGraph": {
      "mode": "integrals",
      "title": "Secciones Transversales de Integrales Iteradas y Regiones de Integración",
      "description": "Por el Teorema de Fubini, el volumen bajo una superficie $z = f(x, y)$ se obtiene integrando primero una rebanada $A(x) = \\int_{g_1(x)}^{g_2(x)} f(x, y)\\,dy$ y luego acumulando esas áreas a lo largo de $x \\in [a, b]$.",
      "fnExpr": "x^2 + 1",
      "initialX0": 1,
      "initialA": 0,
      "initialB": 2,
      "presets": [
        {
          "label": "Área de sección $A(x) = x^2 + 1$",
          "expr": "x^2 + 1",
          "x0": 1
        },
        {
          "label": "Altura de región Tipo I: $y = x - x^2$",
          "expr": "x - x^2",
          "x0": 0.5
        },
        {
          "label": "Perfil con extremos: $x^3 - 3x$",
          "expr": "x^3 - 3*x",
          "x0": 1
        }
      ]
    },
    "theory": {
      "intro": [
        "Así como la integral simple $\\int_a^b f(x)\\,dx$ acumula área bajo una curva en un intervalo, la **integral doble** $\\iint_D f(x, y)\\,dA$ acumula **volumen** bajo una superficie $z = f(x, y)$ sobre una región plana $D$, y la **integral triple** $\\iiint_E f(x, y, z)\\,dV$ acumula masa o carga total en un sólido tridimensional $E$.",
        "En paralelo, la **optimización en varias variables** permite encontrar máximos, mínimos y puntos de silla de funciones de costo, energía o ganancia, tanto en dominios libres (mediante el **determinante Hessiano**) como sujetos a restricciones geométricas o presupuestarias (mediante **multiplicadores de Lagrange**)."
      ],
      "prerequisites": [
        "Integración definida de funciones de una variable (Teorema Fundamental del Cálculo y sustitución).",
        "Derivadas parciales de primer y segundo orden y vector gradiente $\\nabla f(x, y)$.",
        "Coordenadas polares $(r, \\theta)$ en el plano: $x = r\\cos\\theta$, $y = r\\sin\\theta$, $x^2 + y^2 = r^2$."
      ],
      "detailedExplanation": [
        "**1. Integrales dobles y Teorema de Fubini:** Si $f(x, y)$ es continua sobre un rectángulo $R = [a, b] \\times [c, d]$, la integral doble se evalúa como dos integrales simples anidadas (**integrales iteradas**) en cualquier orden: $$\\iint_R f(x, y)\\,dA = \\int_a^b \\int_c^d f(x, y)\\,dy\\,dx = \\int_c^d \\int_a^b f(x, y)\\,dx\\,dy$$ Al integrar la integral interior respecto a $y$, la variable $x$ se mantiene constante.",
        "**2. Regiones generales y cambio a coordenadas polares:** Sobre una **región Tipo I** ($a \\le x \\le b$, $g_1(x) \\le y \\le g_2(x)$), se integra primero en $y$ y después en $x$; sobre una **región Tipo II** ($c \\le y \\le d$, $h_1(y) \\le x \\le h_2(y)$), primero en $x$ y luego en $y$. Cuando la región $D$ es un disco, anillo o sector circular, pasar a **coordenadas polares** sustituye $dA$ por el **factor Jacobiano** $r\\,dr\\,d\\theta$.",
        "**3. Integrales triples y sistemas 3D:** Para un sólido $E \\subseteq \\mathbb{R}^3$, $\\iiint_E f(x, y, z)\\,dV$ se evalúa mediante tres integrales iteradas. Si $f(x, y, z) = 1$, la integral entrega el volumen de $E$. En regiones con simetría axial se usan **coordenadas cilíndricas** ($dV = r\\,dz\\,dr\\,d\\theta$) y con simetría central **coordenadas esféricas** ($dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$).",
        "**4. Optimización libre (Hessiano) y restringida (Lagrange):** Los candidatos a extremos locales interiores de $f(x, y)$ son los **puntos críticos** donde $\\nabla f(x_0, y_0) = \\mathbf{0}$ (es decir, $f_x = 0$ y $f_y = 0$). Su naturaleza se clasifica con el **determinante Hessiano** $D = f_{xx}f_{yy} - (f_{xy})^2$. Si además las variables deben cumplir una restricción $g(x, y) = k$, los extremos ocurren donde las curvas de nivel de $f$ y $g$ son tangentes, es decir, donde sus gradientes son paralelos: $\\nabla f(x, y) = \\lambda \\nabla g(x, y)$."
      ],
      "simpleIntro": "Integrar en varias variables significa sumar volumen rebanada por rebanada (como rebanar una barra de pan y sumar el área de cada rebanada). Optimizar en varias variables significa hallar las cimas, los valles y los puertos de montaña (puntos de silla) de una superficie, ya sea con libertad total o caminando sobre un sendero obligado.",
      "simplePrereqs": "Necesitas dominar integrales definidas básicas, derivadas parciales de 1.º y 2.º orden y saber pasar círculos a coordenadas polares $x^2 + y^2 = r^2$.",
      "detailedSimple": [
        "El Teorema de Fubini te permite calcular una integral doble como dos integrales normales una dentro de otra, y elegir el orden ($dy\\,dx$ o $dx\\,dy$) que resulte más fácil.",
        "Cuando la base es redonda, usar coordenadas cartesianas llena todo de raíces $\\sqrt{R^2 - x^2}$; en polares las fronteras se vuelven constantes y solo debes recordar multiplicar siempre por $r$.",
        "En una integral triple simplemente agregas una tercera capa de integración (normalmente primero en $z$, entre el piso y el techo del sólido).",
        "Para optimizar sin restricciones buscas donde el suelo es plano ($f_x = 0, f_y = 0$) y el Hessiano $D$ te dice si estás en un cuenco, una cima o una silla; con restricción, Lagrange exige que las flechas $\\nabla f$ y $\\nabla g$ apunten en la misma línea."
      ],
      "concepts": [
        {
          "title": "1. Integrales Iteradas y Cambio de Orden",
          "body": "En una región no rectangular, los límites de la integral **externa** deben ser siempre **constantes numéricas**, mientras que los límites de la integral **interna** pueden depender de la variable externa.",
          "simple": "Nunca pueden quedar letras en el resultado final de una integral doble: por eso la integral de afuera siempre lleva números fijos."
        },
        {
          "title": "2. Jacobiano en Coordenadas Polares",
          "body": "Un rectángulo polar de lados $\\Delta r$ y $\\Delta \\theta$ tiene área aproximada $r\\,\\Delta r\\,\\Delta\\theta$, por lo que $$\\iint_D f(x, y)\\,dA = \\int_{\\alpha}^{\\beta} \\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta$$",
          "simple": "Al cambiar de $(x, y)$ a $(r, \\theta)$, jamás escribas solo $dr\\,d\\theta$: el arco de circunferencia se estira con el radio $r$, así que el diferencial es $r\\,dr\\,d\\theta$."
        },
        {
          "title": "3. Determinante Hessiano $D(x_0, y_0)$",
          "body": "$$D = \\det \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix} = f_{xx}f_{yy} - (f_{xy})^2$$ En un punto crítico: si $D > 0$ y $f_{xx} > 0$, hay **mínimo local**; si $D > 0$ y $f_{xx} < 0$, hay **máximo local**; si $D < 0$, hay **punto de silla**.",
          "simple": "Si $D > 0$, la superficie curva igual en todas direcciones (mínimo si $f_{xx} > 0$, máximo si $f_{xx} < 0$). Si $D < 0$, sube por un lado y baja por otro (silla de montar)."
        },
        {
          "title": "4. Multiplicadores de Lagrange",
          "body": "Para optimizar $f(x, y)$ sujeto a $g(x, y) = k$ con $\\nabla g \\neq \\mathbf{0}$, se resuelve el sistema $$f_x = \\lambda g_x, \\qquad f_y = \\lambda g_y, \\qquad g(x, y) = k$$",
          "simple": "Cuando caminas por un sendero $g(x,y) = k$, alcanzas el punto más alto justo donde el sendero roza tangencialmente una curva de nivel de altura, lo que alinea ambos gradientes."
        }
      ],
      "formulas": [
        {
          "label": "Teorema de Fubini y Cambio a Polares",
          "expr": "\\iint_R f(x, y)\\,dA = \\int_a^b \\int_c^d f(x, y)\\,dy\\,dx, \\qquad dA = dx\\,dy = r\\,dr\\,d\\theta",
          "note": "Recuerda que x = r cos θ, y = r sin θ y x² + y² = r².",
          "simple": "Integra de adentro hacia afuera; si el dominio es circular, cambia a polares e incluye el factor $r$."
        },
        {
          "label": "Elementos de Volumen en Integrales Triples",
          "expr": "dV = dx\\,dy\\,dz = r\\,dz\\,dr\\,d\\theta = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta",
          "note": "Cartesianas (cajas), cilíndricas (cilindros y paraboloides) y esféricas (esferas y conos).",
          "simple": "Elige el sistema que haga más simple la forma del sólido y recuerda el factor extra ($r$ en cilíndricas, $\\rho^2\\sin\\phi$ en esféricas)."
        },
        {
          "label": "Criterio de la Segunda Derivada (Hessiano)",
          "expr": "D(a, b) = f_{xx}(a, b)\\,f_{yy}(a, b) - \\left[f_{xy}(a, b)\\right]^2",
          "note": "Si D = 0, el criterio no decide y debe analizarse el signo de f(x,y) − f(a,b) directamente.",
          "simple": "Es el determinante de la matriz de segundas derivadas: positivo indica extremo real, negativo indica silla."
        },
        {
          "label": "Sistema de Multiplicadores de Lagrange",
          "expr": "\\nabla f(x, y) = \\lambda \\nabla g(x, y), \\qquad g(x, y) = k",
          "note": "El valor de λ mide la sensibilidad (tasa de cambio) del valor óptimo respecto a variaciones de k.",
          "simple": "Iguala las derivadas parciales de $f$ a $\\lambda$ veces las de $g$, y agrega la ecuación de restricción para resolver el sistema."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Fundamental de Integración Múltiple",
          "title": "Teorema de Fubini para Integrales Dobles",
          "hypothesis": "Sea $f(x, y)$ continua sobre el rectángulo cerrado $R = [a, b] \\times [c, d] \\subseteq \\mathbb{R}^2$.",
          "statement": "La integral doble existe y coincide con cualquiera de las dos integrales iteradas: $$\\iint_R f(x, y)\\,dA = \\int_a^b \\left[\\int_c^d f(x, y)\\,dy\\right] dx = \\int_c^d \\left[\\int_a^b f(x, y)\\,dx\\right] dy$$",
          "proofSteps": [
            "Divide $[a, b]$ en $m$ subintervalos de ancho $\\Delta x$ y $[c, d]$ en $n$ subintervalos de ancho $\\Delta y$, formando la suma doble de Riemann $S_{m,n} = \\sum_{i=1}^m \\sum_{j=1}^n f(x_i^*, y_j^*)\\,\\Delta y\\,\\Delta x$.",
            "Por la continuidad de $f$ en $R$, para cada $x_i^*$ fijo, la suma interior $\\sum_{j=1}^n f(x_i^*, y_j^*)\\,\\Delta y$ converge a la integral $A(x_i^*) = \\int_c^d f(x_i^*, y)\\,dy$ cuando $n \\to \\infty$.",
            "Al tomar luego el límite cuando $m \\to \\infty$, la suma exterior $\\sum_{i=1}^m A(x_i^*)\\,\\Delta x$ converge a $\\int_a^b A(x)\\,dx = \\int_a^b \\int_c^d f(x, y)\\,dy\\,dx$.",
            "Intercambiando el orden de las sumas finitas ($\\sum_j \\sum_i$) y repitiendo el paso al límite se obtiene la segunda integral iterada, probando la igualdad. $\\blacksquare$"
          ],
          "simple": "Como sumar una tabla de números primero por filas y luego por columnas da exactamente lo mismo que sumar primero por columnas y luego por filas, el volumen no depende del orden en que rebanees el sólido."
        },
        {
          "badge": "Teorema de Optimización Restringida",
          "title": "Teorema de los Multiplicadores de Lagrange",
          "hypothesis": "Sean $f$ y $g$ funciones con derivadas parciales continuas en un abierto que contiene a la curva de restricción $g(x, y) = k$. Suponga que $f$ alcanza un extremo local restringido en $P_0(x_0, y_0)$ y que $\\nabla g(x_0, y_0) \\neq \\mathbf{0}$.",
          "statement": "Existe un número real $\\lambda$ (multiplicador de Lagrange) tal que $$\\nabla f(x_0, y_0) = \\lambda \\nabla g(x_0, y_0)$$",
          "proofSteps": [
            "Como $\\nabla g(x_0, y_0) \\neq \\mathbf{0}$, el Teorema de la Función Implícita permite parametrizar localmente la curva $g(x, y) = k$ por una curva suave $\\mathbf{r}(t) = \\langle x(t), y(t) \\rangle$ con $\\mathbf{r}(t_0) = (x_0, y_0)$ y vector tangente $\\mathbf{r}'(t_0) \\neq \\mathbf{0}$.",
            "Diferenciando la identidad $g(\\mathbf{r}(t)) = k$ mediante la regla de la cadena en $t_0$ resulta $\\nabla g(x_0, y_0) \\cdot \\mathbf{r}'(t_0) = 0$, es decir, $\\nabla g(x_0, y_0) \\perp \\mathbf{r}'(t_0)$.",
            "Por otro lado, la función compuesta $h(t) = f(\\mathbf{r}(t))$ alcanza un extremo local en $t_0$, por lo que $h'(t_0) = \\nabla f(x_0, y_0) \\cdot \\mathbf{r}'(t_0) = 0$, luego también $\\nabla f(x_0, y_0) \\perp \\mathbf{r}'(t_0)$.",
            "En el plano $\\mathbb{R}^2$, dos vectores perpendiculares a un mismo vector no nulo $\\mathbf{r}'(t_0)$ deben ser paralelos; al ser $\\nabla g(x_0, y_0) \\neq \\mathbf{0}$, existe un único escalar $\\lambda$ tal que $\\nabla f(x_0, y_0) = \\lambda \\nabla g(x_0, y_0)$. $\\blacksquare$"
          ],
          "simple": "En el punto óptimo sobre el sendero $g(x,y) = k$, ni $\\nabla f$ ni $\\nabla g$ pueden tener componente a lo largo del sendero; ambos son perpendiculares a él y, por tanto, paralelos entre sí."
        }
      ]
    },
    "methods": [
      {
        "id": "fubini-rectangulos",
        "badge": "Forma 1 · Fubini en Rectángulos",
        "title": "Evaluar $\\iint_R f(x, y)\\,dA$ en $[a, b] \\times [c, d]$ (y separar factores)",
        "when": "Cuando los límites de $x$ e $y$ son constantes numéricas; aún más rápido si $f(x, y) = p(x)q(y)$.",
        "idea": "Integra primero la variable interna tratando la externa como constante; si el integrando se factoriza en $p(x)q(y)$, sepáralo en el producto de dos integrales simples.",
        "simple": "Primero integras la integral de adentro (dejando quieta la otra letra), evalúas sus límites, y luego integras lo que queda respecto a la variable de afuera.",
        "steps": [
          "Elige el orden de integración ($dy\\,dx$ o $dx\\,dy$) que simplifique la primera antiderivada.",
          "Si $f(x, y) = p(x)q(y)$ sobre un rectángulo, aplica el atajo $\\left(\\int_a^b p(x)\\,dx\\right)\\left(\\int_c^d q(y)\\,dy\\right)$.",
          "En el caso general, evalúa la integral interior con el Teorema Fundamental del Cálculo y luego integra el resultado respecto a la variable exterior."
        ],
        "miniExample": "$\\int_0^1 \\int_0^2 x e^y\\,dy\\,dx = \\left(\\int_0^1 x\\,dx\\right)\\left(\\int_0^2 e^y\\,dy\\right) = \\frac{1}{2}(e^2 - 1)$.",
        "moreExamples": [
          {
            "title": "Integral separable sobre un rectángulo",
            "problem": "Calcula $\\int_0^{\\pi/2} \\int_0^1 4x\\cos(y)\\,dx\\,dy$.",
            "steps": [
              "Como los límites son constantes y $4x\\cos y = (4x)(\\cos y)$, separa en producto de integrales.",
              "Factor en $x$: $\\int_0^1 4x\\,dx = [2x^2]_0^1 = 2$.",
              "Factor en $y$: $\\int_0^{\\pi/2} \\cos y\\,dy = [\\sin y]_0^{\\pi/2} = 1$; producto final: $2 \\cdot 1 = 2$."
            ],
            "result": "$2$"
          },
          {
            "title": "Integral de suma en un rectángulo",
            "problem": "Calcula $\\int_0^2 \\int_1^3 (3x^2 + 2y)\\,dy\\,dx$.",
            "steps": [
              "Integra en $y$ (con $x$ constante): $[3x^2 y + y^2]_1^3 = (9x^2 + 9) - (3x^2 + 1) = 6x^2 + 8$.",
              "Integra el resultado en $x$: $\\int_0^2 (6x^2 + 8)\\,dx = [2x^3 + 8x]_0^2$.",
              "Evalúa en los extremos: $2(8) + 8(2) = 16 + 16 = 32$."
            ],
            "result": "$32$"
          }
        ],
        "tags": ["calculo", "integrales-multiples", "fubini"]
      },
      {
        "id": "regiones-tipo-i-ii",
        "badge": "Forma 2 · Regiones Tipo I, Tipo II y Cambio de Orden",
        "title": "Plantear límites variables $g_1(x) \\le y \\le g_2(x)$ o invertir el orden",
        "when": "Cuando la región $D$ es un triángulo o está encerrada entre dos curvas, o cuando la integral interior no tiene antiderivada elemental.",
        "idea": "Dibuja siempre la región $D$, halla sus puntos de intersección y decide si barrer verticalmente (Tipo I: de piso a techo) u horizontalmente (Tipo II: de izquierda a derecha).",
        "simple": "Un buen dibujo de la región resuelve el 80 % del problema: para Tipo I miras qué curva está abajo y cuál arriba; si esa integral se traba, cambia a barrido horizontal.",
        "steps": [
          "Grafica las curvas frontera y encuentra sus puntos de intersección resolviendo el sistema.",
          "Describe $D$ como Tipo I ($a \\le x \\le b$, $g_1(x) \\le y \\le g_2(x)$) o Tipo II ($c \\le y \\le d$, $h_1(y) \\le x \\le h_2(y)$).",
          "Evalúa la integral interior sustituyendo las funciones frontera y luego integra la expresión resultante entre los límites numéricos."
        ],
        "miniExample": "Invertir $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$: el triángulo $0 \\le x \\le y \\le 1$ da $\\int_0^1 \\int_0^y e^{y^2}\\,dx\\,dy = \\int_0^1 y e^{y^2}\\,dy = \\frac{e - 1}{2}$.",
        "moreExamples": [
          {
            "title": "Integral doble sobre un triángulo",
            "problem": "Evalúa $\\iint_D (x + 2y)\\,dA$ en el triángulo con vértices $(0,0)$, $(2,0)$ y $(2,2)$.",
            "steps": [
              "La hipotenusa es $y = x$, así que en Tipo I: $0 \\le x \\le 2$ y $0 \\le y \\le x$.",
              "Integral interior en $y$: $\\int_0^x (x + 2y)\\,dy = [xy + y^2]_0^x = x^2 + x^2 = 2x^2$.",
              "Integral exterior en $x$: $\\int_0^2 2x^2\\,dx = \\left[\\frac{2}{3}x^3\\right]_0^2 = \\frac{16}{3}$."
            ],
            "result": "$\\frac{16}{3}$"
          },
          {
            "title": "Cambio de orden para destrabar $\\sin(y^2)$",
            "problem": "Evalúa $\\int_0^{\\sqrt{\\pi}} \\int_x^{\\sqrt{\\pi}} \\sin(y^2)\\,dy\\,dx$.",
            "steps": [
              "Como $\\sin(y^2)$ no tiene antiderivada elemental en $y$, dibuja la región $0 \\le x \\le y \\le \\sqrt{\\pi}$.",
              "Invierte el orden a Tipo II: $\\int_0^{\\sqrt{\\pi}} \\int_0^y \\sin(y^2)\\,dx\\,dy = \\int_0^{\\sqrt{\\pi}} y\\sin(y^2)\\,dy$.",
              "Con $u = y^2$ ($du = 2y\\,dy$): $\\frac{1}{2}[-\\cos(y^2)]_0^{\\sqrt{\\pi}} = \\frac{1}{2}(-(-1) + 1) = 1$."
            ],
            "result": "$1$"
          }
        ],
        "tags": ["calculo", "integrales-multiples", "tipo-i", "cambio-orden"]
      },
      {
        "id": "coordenadas-polares",
        "badge": "Forma 3 · Coordenadas Polares ($r\\,dr\\,d\\theta$)",
        "title": "Transformar dominios circulares usando $x = r\\cos\\theta$, $y = r\\sin\\theta$ y $dA = r\\,dr\\,d\\theta$",
        "when": "Cuando el dominio es un círculo, semicírculo, anillo o sector, o cuando aparece $x^2 + y^2$ en el integrando.",
        "idea": "Reemplaza $x^2 + y^2$ por $r^2$, describe el dominio por radios y ángulos $(\\theta_1 \\le \\theta \\le \\theta_2,\\, r_1 \\le r \\le r_2)$ y multiplica siempre el integrando por el Jacobiano $r$.",
        "simple": "Si ves círculos o $x^2 + y^2$, pásate a polares: el dominio se vuelve un rectángulo en $(r, \\theta)$ y solo tienes que recordar multiplicar por $r$.",
        "steps": [
          "Identifica el rango angular $[\\theta_1, \\theta_2]$ (p. ej. $[0, 2\\pi]$ disco completo, $[0, \\pi]$ semicírculo superior, $[0, \\pi/2]$ primer cuadrante).",
          "Identifica el rango radial $[r_1, r_2]$ y reescribe $f(x, y)$ en función de $r$ y $\\theta$.",
          "Integra $\\int_{\\theta_1}^{\\theta_2} \\int_{r_1}^{r_2} f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta$."
        ],
        "miniExample": "Área del disco de radio $R$: $\\int_0^{2\\pi} \\int_0^R r\\,dr\\,d\\theta = 2\\pi \\cdot \\frac{R^2}{2} = \\pi R^2$.",
        "moreExamples": [
          {
            "title": "Integral gaussiana en un disco",
            "problem": "Evalúa $\\iint_D e^{-(x^2+y^2)}\\,dA$ sobre el disco $x^2 + y^2 \\le 9$.",
            "steps": [
              "En polares: $0 \\le \\theta \\le 2\\pi$, $0 \\le r \\le 3$ y $e^{-(x^2+y^2)} = e^{-r^2}$.",
              "Plantea con el Jacobiano $r$: $\\int_0^{2\\pi} d\\theta \\int_0^3 r e^{-r^2}\\,dr$.",
              "Usa $u = -r^2$ ($du = -2r\\,dr$): $2\\pi \\left[-\\frac{1}{2}e^{-r^2}\\right]_0^3 = \\pi(1 - e^{-9})$."
            ],
            "result": "$\\pi(1 - e^{-9})$"
          },
          {
            "title": "Integral sobre un anillo circular",
            "problem": "Calcula $\\iint_D \\frac{1}{\\sqrt{x^2+y^2}}\\,dA$ donde $1 \\le x^2 + y^2 \\le 4$ en el primer cuadrante.",
            "steps": [
              "En el primer cuadrante $0 \\le \\theta \\le \\frac{\\pi}{2}$ y $1 \\le r \\le 2$.",
              "El factor $r$ cancela exactamente al denominador: $\\frac{1}{r} \\cdot r\\,dr\\,d\\theta = dr\\,d\\theta$.",
              "Integra: $\\int_0^{\\pi/2} d\\theta \\int_1^2 dr = \\frac{\\pi}{2}(2 - 1) = \\frac{\\pi}{2}$."
            ],
            "result": "$\\frac{\\pi}{2}$"
          }
        ],
        "tags": ["calculo", "integrales-multiples", "polares", "jacobiano"]
      },
      {
        "id": "integrales-triples",
        "badge": "Forma 4 · Integrales Triples (Cartesianas, Cilíndricas y Esféricas)",
        "title": "Evaluar $\\iiint_E f(x, y, z)\\,dV$ proyectando el sólido $E$ sobre el plano $xy$",
        "when": "Para calcular volúmenes, masas o centros de masa de sólidos tridimensionales.",
        "idea": "Fija primero el piso $z_1(x, y)$ y el techo $z_2(x, y)$ del sólido, y luego integra sobre la sombra (proyección) $D$ en el plano $xy$ (en cartesianas o polares/cilíndricas).",
        "simple": "Mira el sólido desde arriba: la integral más interna va del piso al techo en $z$, y las dos externas recorren la sombra que proyecta el sólido en el suelo.",
        "steps": [
          "Identifica la superficie inferior $z = z_1(x, y)$ y la superior $z = z_2(x, y)$.",
          "Determina la proyección $D$ en el plano $xy$ (igualando $z_1 = z_2$ si se intersecan).",
          "Evalúa la integral en $z$ y luego calcula la integral doble resultante sobre $D$ (usando cilíndricas si $D$ es circular)."
        ],
        "miniExample": "Volumen de la caja $[0,2]\\times[0,3]\\times[0,4]$: $\\int_0^2 \\int_0^3 \\int_0^4 dz\\,dy\\,dx = 2 \\cdot 3 \\cdot 4 = 24$.",
        "moreExamples": [
          {
            "title": "Integral triple en un tetraedro",
            "problem": "Calcula el volumen del tetraedro acotado por $x + y + z = 1$ y los planos coordenados ($x, y, z \\ge 0$).",
            "steps": [
              "Piso $z = 0$, techo $z = 1 - x - y$; proyección en $xy$: $0 \\le x \\le 1$, $0 \\le y \\le 1 - x$.",
              "Integra en $z$: $\\int_0^1 \\int_0^{1-x} (1 - x - y)\\,dy\\,dx = \\int_0^1 \\frac{(1 - x)^2}{2}\\,dx$.",
              "Evalúa en $x$: $\\left[-\\frac{(1 - x)^3}{6}\\right]_0^1 = \\frac{1}{6}$."
            ],
            "result": "$V = \\frac{1}{6}$"
          },
          {
            "title": "Volumen en coordenadas cilíndricas",
            "problem": "Halla el volumen dentro del cilindro $x^2 + y^2 \\le 4$, encima de $z = 0$ y debajo de $z = 5 - x^2 - y^2$.",
            "steps": [
              "En cilíndricas: $0 \\le \\theta \\le 2\\pi$, $0 \\le r \\le 2$, $0 \\le z \\le 5 - r^2$.",
              "Integra en $z$: $\\int_0^{2\\pi} \\int_0^2 (5 - r^2)\\,r\\,dr\\,d\\theta = 2\\pi \\int_0^2 (5r - r^3)\\,dr$.",
              "Evalúa: $2\\pi\\left[\\frac{5}{2}r^2 - \\frac{1}{4}r^4\\right]_0^2 = 2\\pi(10 - 4) = 12\\pi$."
            ],
            "result": "$12\\pi$"
          }
        ],
        "tags": ["calculo", "integrales-triples", "cilindricas", "esfericas"]
      },
      {
        "id": "criterio-hessiano",
        "badge": "Forma 5 · Extremos Locales y Criterio del Hessiano",
        "title": "Resolver $\\nabla f = \\mathbf{0}$ y clasificar cada punto crítico con $D = f_{xx}f_{yy} - f_{xy}^2$",
        "when": "Para encontrar y clasificar máximos locales, mínimos locales y puntos de silla sin restricciones.",
        "idea": "Primero halla todos los puntos donde el plano tangente es horizontal ($f_x = 0$ y $f_y = 0$), y luego evalúa el signo de $D$ y $f_{xx}$ en cada uno.",
        "simple": "Paso 1: igualas las dos derivadas parciales a cero para encontrar los puntos candidatos. Paso 2: calculas $D = f_{xx}f_{yy} - f_{xy}^2$ para saber si es mínimo, máximo o silla.",
        "steps": [
          "Calcula $f_x$ y $f_y$, y resuelve el sistema simultáneo $f_x(x, y) = 0$ y $f_y(x, y) = 0$.",
          "Calcula las segundas derivadas $f_{xx}, f_{yy}, f_{xy}$ y arma $D(x, y) = f_{xx}f_{yy} - (f_{xy})^2$.",
          "Evalúa $D$ y $f_{xx}$ en cada punto crítico: $D>0, f_{xx}>0$ (mínimo); $D>0, f_{xx}<0$ (máximo); $D<0$ (silla)."
        ],
        "miniExample": "En $f(x,y) = x^2 + y^2 - 2x + 4y$: $f_x = 2x-2=0$, $f_y = 2y+4=0 \\implies (1,-2)$; $D = (2)(2) - 0 = 4 > 0$, $f_{xx}=2>0 \\implies$ mínimo local.",
        "moreExamples": [
          {
            "title": "Clasificación de un punto de silla puro",
            "problem": "Encuentra y clasifica los puntos críticos de $f(x, y) = x^2 - y^2 + 4xy$.",
            "steps": [
              "Sistema crítico: $f_x = 2x + 4y = 0$ y $f_y = -2y + 4x = 0 \\implies (0, 0)$ único punto crítico.",
              "Segundas derivadas: $f_{xx} = 2$, $f_{yy} = -2$, $f_{xy} = 4$.",
              "Hessiano: $D = (2)(-2) - 4^2 = -4 - 16 = -20 < 0 \\implies (0, 0)$ es punto de silla."
            ],
            "result": "Punto de silla en $(0, 0)$"
          },
          {
            "title": "Máximo local de una función cuadrática cóncava",
            "problem": "Clasifica el punto crítico de $f(x, y) = -2x^2 - 3y^2 + 8x + 6y - 1$.",
            "steps": [
              "Iguala a cero: $f_x = -4x + 8 = 0 \\implies x = 2$; $f_y = -6y + 6 = 0 \\implies y = 1$.",
              "Calcula $f_{xx} = -4$, $f_{yy} = -6$, $f_{xy} = 0$, luego $D = (-4)(-6) - 0 = 24 > 0$.",
              "Como $D > 0$ y $f_{xx} = -4 < 0$, hay máximo local en $(2, 1)$ con valor $f(2, 1) = 10$."
            ],
            "result": "Máximo local en $(2, 1)$ con $f(2, 1) = 10$"
          }
        ],
        "tags": ["calculo", "optimizacion", "hessiano", "puntos-criticos"]
      },
      {
        "id": "multiplicadores-lagrange",
        "badge": "Forma 6 · Multiplicadores de Lagrange",
        "title": "Optimizar $f(x, y)$ bajo la restricción $g(x, y) = k$ con $\\nabla f = \\lambda \\nabla g$",
        "when": "En problemas de máximo volumen con área fija, máximo beneficio con presupuesto limitado o distancia mínima a una curva.",
        "idea": "Iguala los gradientes $\\nabla f = \\lambda \\nabla g$ para eliminar $\\lambda$ y obtener una relación entre $x$ e $y$, luego sustitúyela en $g(x, y) = k$.",
        "simple": "Escribes $f_x = \\lambda g_x$ y $f_y = \\lambda g_y$, despejas $\\lambda$ (o divides una ecuación entre otra) para conectar $x$ con $y$, y lo metes en la ecuación de restricción.",
        "steps": [
          "Identifica claramente la función objetivo $f(x, y)$ y la restricción $g(x, y) = k$.",
          "Plantea las tres ecuaciones: $f_x = \\lambda g_x$, $f_y = \\lambda g_y$ y $g(x, y) = k$.",
          "Elimina $\\lambda$ (cuidando casos donde algún denominador sea cero), halla todos los puntos candidatos y evalúa $f$ en cada uno para identificar máximo y mínimo."
        ],
        "miniExample": "Maximizar $x + y$ en $x^2 + y^2 = 2$: $1 = 2\\lambda x$, $1 = 2\\lambda y \\implies x = y \\implies 2x^2 = 2 \\implies (1, 1)$ da máximo $2$ y $(-1, -1)$ da mínimo $-2$.",
        "moreExamples": [
          {
            "title": "Distancia mínima del origen a una recta",
            "problem": "Minimiza $f(x, y) = x^2 + y^2$ sujeto a $3x + 4y = 25$.",
            "steps": [
              "Sistema de Lagrange: $2x = 3\\lambda$ y $2y = 4\\lambda \\implies x = \\frac{3}{2}\\lambda$, $y = 2\\lambda$.",
              "Sustituye en la restricción: $3\\left(\\frac{3}{2}\\lambda\\right) + 4(2\\lambda) = 25 \\implies \\frac{25}{2}\\lambda = 25 \\implies \\lambda = 2$.",
              "Por tanto $(x, y) = (3, 4)$ y la distancia cuadrada mínima es $3^2 + 4^2 = 25$ (distancia $5$)."
            ],
            "result": "Mínimo en $(3, 4)$ con $f_{\\min} = 25$ (distancia $5$)"
          },
          {
            "title": "Máximo de $xy$ en una circunferencia",
            "problem": "Halla los valores máximo y mínimo de $f(x, y) = xy$ en $x^2 + y^2 = 8$.",
            "steps": [
              "Lagrange: $y = 2\\lambda x$ y $x = 2\\lambda y$. Multiplicando la primera por $x$ y la segunda por $y$ resulta $2\\lambda x^2 = 2\\lambda y^2$.",
              "Si $\\lambda = 0$ entonces $x = y = 0$ (no cumple $x^2 + y^2 = 8$); luego $x^2 = y^2 \\implies 2x^2 = 8 \\implies x = \\pm 2, y = \\pm 2$.",
              "Evaluando los cuatro puntos: $f(2, 2) = f(-2, -2) = 4$ (máximo) y $f(2, -2) = f(-2, 2) = -4$ (mínimo)."
            ],
            "result": "Máximo $4$ en $(\\pm 2, \\pm 2)$; mínimo $-4$ en $(\\pm 2, \\mp 2)$"
          }
        ],
        "tags": ["calculo", "optimizacion", "lagrange", "restricciones"]
      }
    ],
    "examples": [
      {
        "methodId": "regiones-tipo-i-ii",
        "title": "Ejemplo 1: Integral doble sobre una región Tipo I entre $y = x^2$ e $y = x$",
        "problem": "Calcula la integral doble $\\iint_D 6xy\\,dA$, donde $D$ es la región acotada por la parábola $y = x^2$ y la recta $y = x$.",
        "steps": [
          {
            "title": "Paso 1: Hallar los puntos de intersección de las fronteras",
            "math": "x^2 = x \\implies x^2 - x = 0 \\implies x(x - 1) = 0 \\implies x = 0 \\text{ y } x = 1",
            "reason": "En el intervalo $[0, 1]$, la recta $y = x$ queda por encima de la parábola $y = x^2$."
          },
          {
            "title": "Paso 2: Plantear la integral iterada como región Tipo I",
            "math": "\\iint_D 6xy\\,dA = \\int_0^1 \\int_{x^2}^{x} 6xy\\,dy\\,dx",
            "reason": "Barrido vertical: para cada $x \\in [0, 1]$, $y$ va desde el piso $x^2$ hasta el techo $x$."
          },
          {
            "title": "Paso 3: Evaluar la integral interior respecto a $y$ (con $x$ constante)",
            "math": "\\int_{x^2}^{x} 6xy\\,dy = \\left[3x y^2\\right]_{x^2}^{x} = 3x(x^2) - 3x(x^4) = 3x^3 - 3x^5",
            "reason": "La primitiva de $6xy$ respecto a $y$ es $3xy^2$."
          },
          {
            "title": "Paso 4: Evaluar la integral exterior respecto a $x$",
            "math": "\\int_0^1 (3x^3 - 3x^5)\\,dx = \\left[\\frac{3}{4}x^4 - \\frac{3}{6}x^6\\right]_0^1 = \\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}",
            "reason": "Restamos las fracciones $\\frac{3}{4} - \\frac{2}{4} = \\frac{1}{4}$ para obtener el resultado exacto."
          }
        ],
        "finalAnswer": "$\\iint_D 6xy\\,dA = \\frac{1}{4} = 0.25$.",
        "simple": "Entre $x = 0$ y $x = 1$, la recta $y = x$ va arriba de $y = x^2$. Integrando primero $6xy$ en $y$ queda $3x^3 - 3x^5$, e integrando eso de $0$ a $1$ resulta $\\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$.",
        "alternativeMethods": [
          {
            "methodId": "fubini-rectangulos",
            "badge": "Método 2 · Invertir el Orden a Región Tipo II ($dx\\,dy$)",
            "title": "Integrar primero en $x$ desde $x = y$ hasta $x = \\sqrt{y}$",
            "when": "Sirve para verificar que el valor de la integral doble es independiente del orden de integración.",
            "simple": "Barrer horizontalmente va desde la recta $x = y$ (izquierda) hasta la parábola $x = \\sqrt{y}$ (derecha), y debe arrojar exactamente $\\frac{1}{4}$.",
            "steps": [
              "Despeja $x$ en las fronteras: izquierda $x = y$, derecha $x = \\sqrt{y}$, con $0 \\le y \\le 1$.",
              "Integra en $x$: $\\int_y^{\\sqrt{y}} 6xy\\,dx = [3x^2 y]_y^{\\sqrt{y}} = 3y(y - y^2) = 3y^2 - 3y^3$.",
              "Integra en $y$: $\\int_0^1 (3y^2 - 3y^3)\\,dy = \\left[y^3 - \\frac{3}{4}y^4\\right]_0^1 = 1 - \\frac{3}{4} = \\frac{1}{4}$."
            ],
            "result": "$\\frac{1}{4}$ (confirmado en ambos órdenes)"
          },
          {
            "methodId": "integrales-triples",
            "badge": "Método 3 · Diferencia de Dos Integrales sobre Regiones Simples",
            "title": "Restar la integral bajo $y = x^2$ de la integral bajo el triángulo $y = x$",
            "when": "Útil cuando prefieres que el límite inferior siempre sea $0$.",
            "simple": "Calculas el volumen bajo todo el triángulo y le restas el volumen bajo la parte parabólica inferior.",
            "steps": [
              "Bajo la recta: $\\int_0^1 \\int_0^x 6xy\\,dy\\,dx = \\int_0^1 3x^3\\,dx = \\frac{3}{4}$.",
              "Bajo la parábola: $\\int_0^1 \\int_0^{x^2} 6xy\\,dy\\,dx = \\int_0^1 3x^5\\,dx = \\frac{3}{6} = \\frac{1}{2}$.",
              "Resta ambos volúmenes: $\\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$."
            ],
            "result": "$\\frac{1}{4}$"
          }
        ]
      },
      {
        "methodId": "coordenadas-polares",
        "title": "Ejemplo 2: Volumen bajo un paraboloide usando coordenadas polares",
        "problem": "Calcula el volumen del sólido acotado por debajo por el plano $z = 0$, por encima por el paraboloide $z = x^2 + y^2$, y lateralmente por el cilindro $x^2 + y^2 = 4$.",
        "steps": [
          {
            "title": "Paso 1: Formular el volumen como integral doble sobre el disco $D$",
            "math": "V = \\iint_D (x^2 + y^2)\\,dA, \\qquad D = \\{(x, y) : x^2 + y^2 \\le 4\\}",
            "reason": "El sólido está encima del disco circular de radio $R = 2$ centrado en el origen."
          },
          {
            "title": "Paso 2: Convertir integrando, dominio y diferencial a coordenadas polares",
            "math": "x^2 + y^2 = r^2, \\quad 0 \\le r \\le 2, \\quad 0 \\le \\theta \\le 2\\pi, \\quad dA = r\\,dr\\,d\\theta",
            "reason": "El dominio circular se transforma en un rectángulo polar y se agrega obligatoriamente el factor Jacobiano $r$."
          },
          {
            "title": "Paso 3: Evaluar la integral iterada polar",
            "math": "V = \\int_0^{2\\pi} \\int_0^2 r^2 \\cdot r\\,dr\\,d\\theta = \\left(\\int_0^{2\\pi} d\\theta\\right)\\left(\\int_0^2 r^3\\,dr\\right)",
            "reason": "El integrando $r^3$ y los límites constantes permiten separar la integral angular y la radial."
          },
          {
            "title": "Paso 4: Completar el cálculo numérico exacto",
            "math": "V = (2\\pi)\\left[\\frac{r^4}{4}\\right]_0^2 = 2\\pi \\cdot \\frac{16}{4} = 2\\pi(4) = 8\\pi",
            "reason": "Obtenemos el volumen exacto $8\\pi$ unidades cúbicas."
          }
        ],
        "finalAnswer": "$V = 8\\pi \\approx 25.13$ unidades cúbicas.",
        "simple": "En polares $x^2 + y^2$ se convierte en $r^2$, y al multiplicar por el factor $r$ integramos $r^3$ de $0$ a $2$ (que da $4$) y multiplicamos por una vuelta completa $2\\pi$: total $8\\pi$.",
        "alternativeMethods": [
          {
            "methodId": "integrales-triples",
            "badge": "Método 2 · Integral Triple en Coordenadas Cilíndricas",
            "title": "Plantear $V = \\int_0^{2\\pi} \\int_0^2 \\int_0^{r^2} r\\,dz\\,dr\\,d\\theta$",
            "when": "Enfoque general que se extiende inmediatamente si el sólido tiene densidad variable $\\rho(r, \\theta, z)$.",
            "simple": "Integras primero $dz$ desde $0$ hasta $r^2$, lo que reproduce directo la integral polar anterior.",
            "steps": [
              "Define el sólido en cilíndricas: $0 \\le \\theta \\le 2\\pi$, $0 \\le r \\le 2$, $0 \\le z \\le r^2$.",
              "Integra en $z$: $\\int_0^{r^2} r\\,dz = r^3$.",
              "Integra en $r$ y $\\theta$: $2\\pi \\int_0^2 r^3\\,dr = 2\\pi(4) = 8\\pi$."
            ],
            "result": "$V = 8\\pi$"
          },
          {
            "methodId": "fubini-rectangulos",
            "badge": "Método 3 · Comprobación por Cascarones Cilíndricos (Cálculo en 1D)",
            "title": "Sumar cortezas cilíndricas de radio $r$, altura $h = r^2$ y grosor $dr$",
            "when": "Súper intuitivo para verificar volúmenes con simetría de revolución alrededor del eje $z$.",
            "simple": "Cada tubo delgado de radio $r$ tiene volumen $2\\pi r \\cdot h \\cdot dr = 2\\pi r^3\\,dr$; al sumar de $0$ a $2$ vuelve a salir $8\\pi$.",
            "steps": [
              "Un cascarón de radio $r$ tiene circunferencia $2\\pi r$ y altura $z = r^2$.",
              "Plantea $V = \\int_0^2 2\\pi r (r^2)\\,dr = 2\\pi \\int_0^2 r^3\\,dr$.",
              "Evalúa: $2\\pi \\cdot \\frac{2^4}{4} = 8\\pi$ (la mitad del cilindro circunscrito de radio $2$ y altura $4$, que mide $16\\pi$)."
            ],
            "result": "$V = 8\\pi$"
          }
        ]
      },
      {
        "methodId": "criterio-hessiano",
        "title": "Ejemplo 3: Puntos críticos y clasificación con el Criterio del Hessiano",
        "problem": "Halla y clasifica todos los puntos críticos de $f(x, y) = x^3 + y^3 - 3xy$.",
        "steps": [
          {
            "title": "Paso 1: Calcular las primeras derivadas parciales e igualarlas a cero",
            "math": "f_x = 3x^2 - 3y = 0 \\implies y = x^2, \\qquad f_y = 3y^2 - 3x = 0 \\implies x = y^2",
            "reason": "Los puntos críticos son exactamente las soluciones simultáneas de $f_x = 0$ y $f_y = 0$."
          },
          {
            "title": "Paso 2: Resolver el sistema no lineal sustituyendo $y = x^2$",
            "math": "x = (x^2)^2 = x^4 \\implies x(x^3 - 1) = 0 \\implies x = 0 \\text{ o } x = 1 \\implies P_1(0, 0),\\; P_2(1, 1)",
            "reason": "En $\\mathbb{R}$ solo existen dos soluciones reales: $(0, 0)$ y $(1, 1)$."
          },
          {
            "title": "Paso 3: Calcular las segundas derivadas y el determinante Hessiano $D(x, y)$",
            "math": "f_{xx} = 6x, \\quad f_{yy} = 6y, \\quad f_{xy} = -3 \\implies D(x, y) = (6x)(6y) - (-3)^2 = 36xy - 9",
            "reason": "Construimos la expresión general de $D$ para evaluarla en cada punto crítico."
          },
          {
            "title": "Paso 4: Clasificar $P_1(0, 0)$ y $P_2(1, 1)$",
            "math": "D(0, 0) = -9 < 0 \\;(\\text{punto de silla}); \\qquad D(1, 1) = 27 > 0 \\text{ y } f_{xx}(1, 1) = 6 > 0 \\;(\\text{mínimo local } f(1,1) = -1)",
            "reason": "En $(0, 0)$ el determinante es negativo (silla), mientras que en $(1, 1)$ es positivo con $f_{xx} > 0$ (mínimo local)."
          }
        ],
        "finalAnswer": "Punto de silla en $(0, 0)$ y mínimo local en $(1, 1)$ con valor $f(1, 1) = -1$.",
        "simple": "Igualando las parciales a cero salen $(0,0)$ y $(1,1)$. El Hessiano $36xy - 9$ da $-9 < 0$ en $(0,0)$ (es una silla) y $+27 > 0$ en $(1,1)$ con $f_{xx} = 6 > 0$ (es un valle o mínimo local).",
        "alternativeMethods": [
          {
            "methodId": "criterio-hessiano",
            "badge": "Método 2 · Verificación por Trayectorias en $(0, 0)$",
            "title": "Confirmar directamente que $(0, 0)$ es punto de silla acercándose por $y = x$ e $y = -x$",
            "when": "Refuerza el significado geométrico de $D < 0$ sin depender solo de la fórmula.",
            "simple": "Si por una recta la función baja respecto a $f(0,0)=0$ y por otra sube, es imposible que sea máximo o mínimo.",
            "steps": [
              "En $(0, 0)$, $f(0, 0) = 0$. Sobre la diagonal $y = x$: $f(x, x) = 2x^3 - 3x^2 < 0$ para $x$ pequeño no nulo.",
              "Sobre la antidiagonal $y = -x$: $f(x, -x) = x^3 - x^3 + 3x^2 = 3x^2 > 0$ para $x \\neq 0$.",
              "Como toma valores tanto positivos como negativos arbitrariamente cerca de $(0, 0)$, se confirma que es punto de silla."
            ],
            "result": "Confirmado: $(0, 0)$ es punto de silla"
          },
          {
            "methodId": "multiplicadores-lagrange",
            "badge": "Método 3 · Análisis de Valores Propios de la Matriz Hessiana en $(1, 1)$",
            "title": "Verificar que la matriz Hessiana $H(1, 1)$ es definida positiva",
            "when": "Puente directo con Álgebra Lineal y optimización en $n$ variables.",
            "simple": "Una matriz Hessiana con dos valores propios positivos indica curvatura positiva en toda dirección (mínimo local).",
            "steps": [
              "Evalúa $H(1, 1) = \\begin{pmatrix} 6 & -3 \\\\ -3 & 6 \\end{pmatrix}$.",
              "Polinomio característico: $(6 - \\lambda)^2 - 9 = 0 \\implies 6 - \\lambda = \\pm 3 \\implies \\lambda_1 = 9,\\; \\lambda_2 = 3$.",
              "Como $\\lambda_1 > 0$ y $\\lambda_2 > 0$, la matriz es definida positiva y $(1, 1)$ es mínimo local estricto."
            ],
            "result": "Eigenvalores $\\lambda = 9, 3 > 0 \\implies$ mínimo local estricto en $(1, 1)$"
          }
        ]
      },
      {
        "methodId": "multiplicadores-lagrange",
        "title": "Ejemplo 4: Optimización con restricción por Multiplicadores de Lagrange",
        "problem": "Usa multiplicadores de Lagrange para hallar el valor máximo de $f(x, y) = xy$ sujeto a la restricción lineal $2x + y = 12$ con $x, y > 0$.",
        "steps": [
          {
            "title": "Paso 1: Calcular los gradientes de $f(x, y) = xy$ y $g(x, y) = 2x + y$",
            "math": "\\nabla f(x, y) = \\langle y, x \\rangle, \\qquad \\nabla g(x, y) = \\langle 2, 1 \\rangle",
            "reason": "Identificamos claramente la función objetivo y la función de restricción."
          },
          {
            "title": "Paso 2: Plantear el sistema de Lagrange $\\nabla f = \\lambda \\nabla g$ junto a $g = 12$",
            "math": "(1)\\; y = 2\\lambda, \\qquad (2)\\; x = \\lambda, \\qquad (3)\\; 2x + y = 12",
            "reason": "Cada componente del gradiente de $f$ debe ser $\\lambda$ veces la componente correspondiente de $\\nabla g$."
          },
          {
            "title": "Paso 3: Eliminar $\\lambda$ y resolver para $(x, y)$",
            "math": "y = 2\\lambda = 2x \\implies 2x + (2x) = 12 \\implies 4x = 12 \\implies x = 3,\\; y = 6",
            "reason": "Al sustituir $y = 2x$ en la restricción obtenemos un único punto crítico en el primer cuadrante."
          },
          {
            "title": "Paso 4: Evaluar el valor máximo de $f(x, y)$",
            "math": "f(3, 6) = (3)(6) = 18 \\qquad (\\text{con } \\lambda = 3)",
            "reason": "Como en los extremos $x \\to 0^+$ o $y \\to 0^+$ el producto tiende a $0$, $(3, 6)$ produce el máximo global $18$."
          }
        ],
        "finalAnswer": "Máximo $f(3, 6) = 18$ alcanzado en $(x, y) = (3, 6)$ con $\\lambda = 3$.",
        "simple": "De Lagrange sale $y = 2x$; metiendo eso en $2x + y = 12$ queda $4x = 12$, así que $x = 3$, $y = 6$ y el producto máximo es $3 \\times 6 = 18$.",
        "alternativeMethods": [
          {
            "methodId": "criterio-hessiano",
            "badge": "Método 2 · Reducción a Una Variable por Sustitución",
            "title": "Despejar $y = 12 - 2x$ y maximizar la parábola $h(x) = x(12 - 2x)$",
            "when": "Muy rápido cuando la restricción permite despejar una variable explícitamente.",
            "simple": "Sustituyes $y$ por $12 - 2x$ y encuentras el vértice de una parábola común de una variable.",
            "steps": [
              "Despeja $y = 12 - 2x$ y sustituye: $h(x) = x(12 - 2x) = 12x - 2x^2$.",
              "Deriva e iguala a cero: $h'(x) = 12 - 4x = 0 \\implies x = 3$, con $h''(3) = -4 < 0$ (máximo).",
              "Recupera $y = 12 - 2(3) = 6$ y calcula $f(3, 6) = 18$."
            ],
            "result": "$x = 3, y = 6, f_{\\max} = 18$"
          },
          {
            "methodId": "multiplicadores-lagrange",
            "badge": "Método 3 · Desigualdad Media Aritmética–Geométrica (AM-GM)",
            "title": "Aplicar $\\sqrt{(2x)(y)} \\le \\frac{2x + y}{2}$ sin derivadas",
            "when": "Atajo algebraico elegante para productos positivos sujetos a sumas lineales fijas.",
            "simple": "El producto de dos números positivos con suma fija siempre es máximo cuando ambos sumandos son iguales.",
            "steps": [
              "Aplica AM-GM a los dos sumandos positivos $2x$ e $y$: $\\sqrt{2xy} \\le \\frac{2x + y}{2} = \\frac{12}{2} = 6$.",
              "Eleva al cuadrado: $2xy \\le 36 \\implies xy \\le 18$.",
              "La igualdad se logra exactamente cuando $2x = y = 6$, es decir $x = 3, y = 6$."
            ],
            "result": "$xy \\le 18$ con igualdad en $(3, 6)$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Olvidar el factor Jacobiano $r$ al cambiar una integral doble a coordenadas polares, escribiendo $\\iint f(r\\cos\\theta, r\\sin\\theta)\\,dr\\,d\\theta$.",
        "right": "Incluye siempre el factor $r$: $dA = r\\,dr\\,d\\theta$.",
        "correct": "Incluye siempre el factor $r$: $dA = r\\,dr\\,d\\theta$.",
        "explanation": "El elemento de área polar no es un rectángulo de lados $dr$ y $d\\theta$, sino un sector de arco $r\\,d\\theta$ y espesor $dr$.",
        "why": "El elemento de área polar no es un rectángulo de lados $dr$ y $d\\theta$, sino un sector de arco $r\\,d\\theta$ y espesor $dr$.",
        "simple": "Anota como regla sagrada: $dx\\,dy$ se transforma en $r\\,dr\\,d\\theta$, nunca en $dr\\,d\\theta$ solo.",
        "methodId": "coordenadas-polares"
      },
      {
        "wrong": "Intercambiar el orden de una integral doble con límites variables simplemente volteando los signos $\\int$ sin redibujar la región: cambiar $\\int_0^1 \\int_x^1 f\\,dy\\,dx$ por $\\int_x^1 \\int_0^1 f\\,dx\\,dy$.",
        "right": "Dibuja siempre la región $D$ y reescribe los límites de modo que la integral externa tenga únicamente constantes numéricas.",
        "correct": "Dibuja siempre la región $D$ y reescribe los límites de modo que la integral externa tenga únicamente constantes numéricas.",
        "explanation": "La integral exterior no puede tener variables en sus extremos; invertir el orden exige describir la misma geometría $D$ despejando la otra variable.",
        "why": "La integral exterior no puede tener variables en sus extremos; invertir el orden exige describir la misma geometría $D$ despejando la otra variable.",
        "simple": "Si ves una letra en la integral de afuera, algo salió mal: dibuja la región y vuelve a leer de izquierda a derecha.",
        "methodId": "regiones-tipo-i-ii"
      },
      {
        "wrong": "Concluir que un punto crítico es mínimo local solo porque $f_{xx} > 0$ y $f_{yy} > 0$, ignorando la derivada mixta $f_{xy}$.",
        "right": "Calcula siempre el determinante Hessiano completo $D = f_{xx}f_{yy} - (f_{xy})^2$ y verifica que $D > 0$.",
        "correct": "Calcula siempre el determinante Hessiano completo $D = f_{xx}f_{yy} - (f_{xy})^2$ y verifica que $D > 0$.",
        "explanation": "Por ejemplo, $f(x, y) = x^2 + 4xy + y^2$ tiene $f_{xx} = 2 > 0$ y $f_{yy} = 2 > 0$, pero $D = 4 - 16 = -12 < 0$ (es un punto de silla a lo largo de $y = -x$).",
        "why": "Por ejemplo, $f(x, y) = x^2 + 4xy + y^2$ tiene $f_{xx} = 2 > 0$ y $f_{yy} = 2 > 0$, pero $D = 4 - 16 = -12 < 0$ (es un punto de silla a lo largo de $y = -x$).",
        "simple": "No basta que la superficie suba a lo largo de los ejes $x$ e $y$; podría caer por la diagonal si $f_{xy}$ es grande. El Hessiano $D$ revisa todas las direcciones a la vez.",
        "methodId": "criterio-hessiano"
      },
      {
        "wrong": "Dividir entre una variable (como $x$ o $\\lambda$) al resolver el sistema de Lagrange sin comprobar si esa variable puede valer $0$.",
        "right": "Factoriza en lugar de dividir (por ejemplo $x(2\\lambda - 1) = 0$) para estudiar ambos casos ($x = 0$ y $2\\lambda = 1$) sin perder candidatos.",
        "correct": "Factoriza en lugar de dividir (por ejemplo $x(2\\lambda - 1) = 0$) para estudiar ambos casos ($x = 0$ y $2\\lambda = 1$) sin perder candidatos.",
        "explanation": "Al cancelar una variable que podría ser cero, se pierden soluciones legítimas que con frecuencia contienen el máximo o mínimo global.",
        "why": "Al cancelar una variable que podría ser cero, se pierden soluciones legítimas que con frecuencia contienen el máximo o mínimo global.",
        "simple": "En los sistemas de Lagrange, factoriza siempre en vez de tachar letras iguales a ambos lados.",
        "methodId": "multiplicadores-lagrange"
      }
    ],
    "exercises": [
      {
        "id": "calc-5-ex1",
        "level": "basico",
        "methodId": "fubini-rectangulos",
        "statement": "Calcula el valor exacto de la integral doble $\\int_0^2 \\int_0^3 (2x + y)\\,dy\\,dx$.",
        "answer": "21",
        "alternatives": ["21", "21.0"],
        "placeholder": "Ej: 21",
        "hints": [
          "Evalúa primero la integral interior en $y$ manteniendo $x$ constante: $\\left[2xy + \\frac{y^2}{2}\\right]_0^3$.",
          "Al evaluar en $y = 3$ y $y = 0$ obtienes $6x + \\frac{9}{2}$.",
          "Integra $\\int_0^2 \\left(6x + \\frac{9}{2}\\right)\\,dx = \\left[3x^2 + \\frac{9}{2}x\\right]_0^2$."
        ],
        "hintsByMethod": {
          "fubini-rectangulos": [
            "Evalúa primero la integral interior en $y$ manteniendo $x$ constante: $\\left[2xy + \\frac{y^2}{2}\\right]_0^3$.",
            "Al evaluar en $y = 3$ y $y = 0$ obtienes $6x + \\frac{9}{2}$.",
            "Integra $\\int_0^2 \\left(6x + \\frac{9}{2}\\right)\\,dx = \\left[3x^2 + \\frac{9}{2}x\\right]_0^2$."
          ],
          "regiones-tipo-i-ii": [
            "También puedes separar por linealidad: $\\iint 2x\\,dA + \\iint y\\,dA = (4)(3) + (2)(9/2)$.",
            "Suma ambos aportes para obtener el total."
          ]
        },
        "solutionSteps": [
          "Integral interior respecto a $y$: $\\int_0^3 (2x + y)\\,dy = \\left[2xy + \\frac{y^2}{2}\\right]_0^3 = 6x + \\frac{9}{2}$.",
          "Integral exterior respecto a $x$: $\\int_0^2 \\left(6x + \\frac{9}{2}\\right)\\,dx = \\left[3x^2 + \\frac{9}{2}x\\right]_0^2$.",
          "Evaluamos en $x = 2$: $3(4) + \\frac{9}{2}(2) = 12 + 9 = 21$."
        ],
        "reviewTip": "Verifica que al integrar $y$ respecto a $y$ aparezca $\\frac{y^2}{2}$ (y no $y^2$).",
        "whyCorrect": "¡Correcto! La primera integral da $6x + 9/2$, y al integrar de $0$ a $2$ resulta $12 + 9 = 21$."
      },
      {
        "id": "calc-5-ex2",
        "level": "intermedio",
        "methodId": "regiones-tipo-i-ii",
        "statement": "Evalúa la integral iterada sobre una región triangular Tipo I: $\\int_0^2 \\int_0^x 3y^2\\,dy\\,dx$.",
        "answer": "4",
        "alternatives": ["4", "4.0"],
        "placeholder": "Ej: 4",
        "hints": [
          "La antiderivada de $3y^2$ respecto a $y$ es $y^3$.",
          "Evalúa $[y^3]_0^x = x^3$.",
          "Calcula la integral exterior $\\int_0^2 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_0^2$."
        ],
        "hintsByMethod": {
          "regiones-tipo-i-ii": [
            "La antiderivada de $3y^2$ respecto a $y$ es $y^3$.",
            "Evalúa $[y^3]_0^x = x^3$.",
            "Calcula la integral exterior $\\int_0^2 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_0^2$."
          ],
          "fubini-rectangulos": [
            "Si inviertes el orden a $0 \\le y \\le 2$ y $y \\le x \\le 2$, obtienes $\\int_0^2 3y^2(2 - y)\\,dy$.",
            "Evalúa $[2y^3 - \\frac{3}{4}y^4]_0^2 = 16 - 12 = 4$."
          ]
        },
        "solutionSteps": [
          "Integramos en $y$: $\\int_0^x 3y^2\\,dy = [y^3]_0^x = x^3$.",
          "Integramos el resultado en $x$: $\\int_0^2 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_0^2$.",
          "Evaluamos: $\\frac{2^4}{4} - 0 = \\frac{16}{4} = 4$."
        ],
        "reviewTip": "Revisa que $\\int 3y^2\\,dy = y^3$ y luego $\\int_0^2 x^3\\,dx = 2^4/4 = 4$.",
        "whyCorrect": "¡Exacto! La integral interior produce $x^3$, cuya integral de $0$ a $2$ vale $16/4 = 4$."
      },
      {
        "id": "calc-5-ex3",
        "level": "intermedio",
        "methodId": "coordenadas-polares",
        "statement": "Usa coordenadas polares para calcular $\\iint_D (x^2 + y^2)\\,dA$, donde $D$ es el semicírculo superior $x^2 + y^2 \\le 4$, $y \\ge 0$. Expresa el resultado exacto en términos de `pi`.",
        "answer": "4*pi",
        "alternatives": ["4*pi", "4pi", "12.57"],
        "placeholder": "Ej: 4*pi",
        "hints": [
          "El semicírculo superior de radio $2$ corresponde a $0 \\le \\theta \\le \\pi$ y $0 \\le r \\le 2$.",
          "Sustituye $x^2 + y^2 = r^2$ y no olvides el Jacobiano $dA = r\\,dr\\,d\\theta$, quedando $r^3\\,dr\\,d\\theta$.",
          "Evalúa $\\left(\\int_0^{\\pi} d\\theta\\right)\\left(\\int_0^2 r^3\\,dr\\right) = \\pi \\cdot \\left[\\frac{r^4}{4}\\right]_0^2$."
        ],
        "hintsByMethod": {
          "coordenadas-polares": [
            "El semicírculo superior de radio $2$ corresponde a $0 \\le \\theta \\le \\pi$ y $0 \\le r \\le 2$.",
            "Sustituye $x^2 + y^2 = r^2$ y no olvides el Jacobiano $dA = r\\,dr\\,d\\theta$, quedando $r^3\\,dr\\,d\\theta$.",
            "Evalúa $\\left(\\int_0^{\\pi} d\\theta\\right)\\left(\\int_0^2 r^3\\,dr\\right) = \\pi \\cdot \\left[\\frac{r^4}{4}\\right]_0^2$."
          ],
          "integrales-triples": [
            "Por simetría, la integral sobre el semicírculo superior es exactamente la mitad de la integral sobre el disco completo ($8\\pi$).",
            "Divide $8\\pi$ entre $2$."
          ]
        },
        "solutionSteps": [
          "Planteamos en coordenadas polares: $0 \\le \\theta \\le \\pi$, $0 \\le r \\le 2$, con $(x^2 + y^2)\\,dA = r^2 \\cdot r\\,dr\\,d\\theta = r^3\\,dr\\,d\\theta$.",
          "Separamos las integrales: $\\left(\\int_0^{\\pi} d\\theta\\right)\\left(\\int_0^2 r^3\\,dr\\right) = \\pi \\cdot \\left[\\frac{r^4}{4}\\right]_0^2$.",
          "Evaluamos: $\\pi \\cdot \\frac{16}{4} = 4\\pi$."
        ],
        "reviewTip": "Verifica que para el semicírculo $y \\ge 0$ el ángulo va solo de $0$ a $\\pi$ (y no a $2\\pi$) y que incluiste el factor $r$.",
        "whyCorrect": "¡Muy bien! Al integrar $r^3$ de $0$ a $2$ se obtiene $4$, y multiplicar por el arco $\\pi$ entrega $4\\pi$."
      },
      {
        "id": "calc-5-ex4",
        "level": "intermedio",
        "methodId": "criterio-hessiano",
        "statement": "Para la función $f(x, y) = x^2 + 3xy + 2y^2$, calcula el valor del determinante Hessiano $D = f_{xx}f_{yy} - (f_{xy})^2$.",
        "answer": "-1",
        "alternatives": ["-1", "-1.0"],
        "placeholder": "Ej: -1",
        "hints": [
          "Calcula las primeras derivadas parciales: $f_x = 2x + 3y$ y $f_y = 3x + 4y$.",
          "Calcula las segundas derivadas: $f_{xx} = 2$, $f_{yy} = 4$ y $f_{xy} = 3$.",
          "Sustituye en $D = f_{xx}f_{yy} - (f_{xy})^2 = (2)(4) - 3^2$."
        ],
        "hintsByMethod": {
          "criterio-hessiano": [
            "Calcula las primeras derivadas parciales: $f_x = 2x + 3y$ y $f_y = 3x + 4y$.",
            "Calcula las segundas derivadas: $f_{xx} = 2$, $f_{yy} = 4$ y $f_{xy} = 3$.",
            "Sustituye en $D = f_{xx}f_{yy} - (f_{xy})^2 = (2)(4) - 3^2$."
          ],
          "multiplicadores-lagrange": [
            "Construye la matriz simétrica $H = \\begin{pmatrix} 2 & 3 \\\\ 3 & 4 \\end{pmatrix}$.",
            "Calcula su determinante $2\\cdot 4 - 3\\cdot 3$."
          ]
        },
        "solutionSteps": [
          "Primeras derivadas: $f_x = 2x + 3y$, $f_y = 3x + 4y$.",
          "Segundas derivadas: $f_{xx} = 2$, $f_{yy} = 4$, $f_{xy} = 3$.",
          "Determinante Hessiano: $D = (2)(4) - 3^2 = 8 - 9 = -1$ (lo que indica que $(0, 0)$ es punto de silla)."
        ],
        "reviewTip": "No olvides elevar al cuadrado la derivada mixta $f_{xy} = 3$ al restar $(f_{xy})^2 = 9$.",
        "whyCorrect": "¡Exacto! Aunque $f_{xx} > 0$ y $f_{yy} > 0$, el Hessiano vale $8 - 9 = -1 < 0$, demostrando que $(0, 0)$ es un punto de silla."
      },
      {
        "id": "calc-5-ex5",
        "level": "avanzado",
        "methodId": "multiplicadores-lagrange",
        "statement": "Usa multiplicadores de Lagrange para hallar el valor máximo de $f(x, y) = xy$ sujeto a la restricción $x + 2y = 16$ (con $x, y > 0$).",
        "answer": "32",
        "alternatives": ["32", "32.0"],
        "placeholder": "Ej: 32",
        "hints": [
          "Plantea $\\nabla f = \\lambda \\nabla g$: $y = \\lambda(1)$ y $x = \\lambda(2)$, de donde $x = 2y$.",
          "Sustituye $x = 2y$ en la restricción $x + 2y = 16$ para hallar $y$ y $x$.",
          "Con $y = 4$ y $x = 8$, calcula el valor máximo $f(8, 4) = x \\cdot y$."
        ],
        "hintsByMethod": {
          "multiplicadores-lagrange": [
            "Plantea $\\nabla f = \\lambda \\nabla g$: $y = \\lambda(1)$ y $x = \\lambda(2)$, de donde $x = 2y$.",
            "Sustituye $x = 2y$ en la restricción $x + 2y = 16$ para hallar $y$ y $x$.",
            "Con $y = 4$ y $x = 8$, calcula el valor máximo $f(8, 4) = x \\cdot y$."
          ],
          "criterio-hessiano": [
            "Despeja $x = 16 - 2y$ y maximiza $h(y) = (16 - 2y)y = 16y - 2y^2$.",
            "Iguala $h'(y) = 16 - 4y = 0 \\implies y = 4$, y evalúa $h(4)$."
          ]
        },
        "solutionSteps": [
          "De $\\nabla f = \\lambda \\nabla g$ con $g(x, y) = x + 2y$: $y = \\lambda$ y $x = 2\\lambda \\implies x = 2y$.",
          "Sustituimos en la restricción: $2y + 2y = 16 \\implies 4y = 16 \\implies y = 4$, luego $x = 8$.",
          "Evaluamos la función objetivo: $f(8, 4) = 8 \\cdot 4 = 32$."
        ],
        "reviewTip": "Asegúrate de responder el valor máximo de $f(x, y) = xy$ ($32$) y no solo una de las coordenadas.",
        "whyCorrect": "¡Impecable! En $(8, 4)$ los gradientes son paralelos y el producto alcanza su máximo exacto $32$."
      },
      {
        "id": "calc-5-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Evalúa la integral iterada $$\\int_{0}^{2} \\int_{1}^{3} 6xy\\,dy\\,dx$$",
        "answer": "48",
        "alternatives": ["48", "48.0"],
        "placeholder": "Ej: 48",
        "whyCorrect": "¡Correcto! Al separar la integral sobre el rectángulo $[0, 2] \\times [1, 3]$ resulta $\\left(\\int_{0}^{2} 6x\\,dx\\right)\\left(\\int_{1}^{3} y\\,dy\\right) = 12 \\cdot 4 = 48$.",
        "reviewTip": "Cuando el integrando factoriza como $p(x)q(y)$ y los límites son constantes, puedes multiplicar las dos integrales simples.",
        "hints": [
          "Integra primero respecto a $y$ manteniendo $x$ constante: $\\int_{1}^{3} 6xy\\,dy = [3xy^2]_{1}^{3}$.",
          "Evalúa la integral interior: $3x(9) - 3x(1) = 24x$.",
          "Integra el resultado en $x$: $\\int_{0}^{2} 24x\\,dx = [12x^2]_{0}^{2}$."
        ],
        "solutionSteps": [
          "Evaluamos la integral interior respecto a $y$ (con $x$ fijo): $\\int_{1}^{3} 6xy\\,dy = [3xy^2]_{1}^{3} = 27x - 3x = 24x$.",
          "Sustituimos en la integral exterior en $x$: $\\int_{0}^{2} 24x\\,dx$.",
          "Aplicamos Barrow: $[12x^2]_{0}^{2} = 12(4) - 0 = 48$."
        ],
        "methodId": "fubini-rectangulos",
        "hintsByMethod": {
          "fubini-rectangulos": [
            "Como los límites son constantes y $6xy = (6x)(y)$, separa en producto: $\\left(\\int_{0}^{2} 6x\\,dx\\right)\\left(\\int_{1}^{3} y\\,dy\\right)$.",
            "Calcula cada factor: $[3x^2]_{0}^{2} = 12$ y $\\left[\\frac{y^2}{2}\\right]_{1}^{3} = \\frac{9 - 1}{2} = 4$.",
            "Multiplica ambos valores: $12 \\cdot 4 = 48$."
          ],
          "regiones-tipo-i-ii": [
            "Trata el rectángulo como región Tipo I con $0 \\le x \\le 2$ y $1 \\le y \\le 3$.",
            "Integra en $y$: $[3xy^2]_{1}^{3} = 24x$.",
            "Integra en $x$: $\\int_{0}^{2} 24x\\,dx = 48$."
          ]
        }
      },
      {
        "id": "calc-5-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Evalúa la integral triple $$\\int_{0}^{2} \\int_{0}^{2} \\int_{0}^{2} (x + y + z)\\,dz\\,dy\\,dx$$",
        "answer": "24",
        "alternatives": ["24", "24.0"],
        "placeholder": "Ej: 24",
        "whyCorrect": "¡Excelente! Integrando de adentro hacia afuera en $z$, $y$ y $x$ sobre la caja $[0, 2]^3$ se obtiene exactamente $24$.",
        "reviewTip": "Al integrar respecto a $z$, recuerda que tanto $x$ como $y$ son constantes, así que la antiderivada es $xz + yz + \\frac{z^2}{2}$.",
        "hints": [
          "Integral más interna en $z$: $\\int_{0}^{2} (x + y + z)\\,dz = \\left[xz + yz + \\frac{z^2}{2}\\right]_{0}^{2} = 2x + 2y + 2$.",
          "Integral intermedia en $y$: $\\int_{0}^{2} (2x + 2y + 2)\\,dy = [2xy + y^2 + 2y]_{0}^{2} = 4x + 8$.",
          "Integral externa en $x$: $\\int_{0}^{2} (4x + 8)\\,dx = [2x^2 + 8x]_{0}^{2}$."
        ],
        "solutionSteps": [
          "Evaluamos la integral en $z$: $\\int_{0}^{2} (x + y + z)\\,dz = \\left[xz + yz + \\frac{z^2}{2}\\right]_{0}^{2} = 2x + 2y + 2$.",
          "Evaluamos la integral en $y$: $\\int_{0}^{2} (2x + 2y + 2)\\,dy = [2xy + y^2 + 2y]_{0}^{2} = 4x + 4 + 4 = 4x + 8$.",
          "Evaluamos la integral en $x$: $\\int_{0}^{2} (4x + 8)\\,dx = [2x^2 + 8x]_{0}^{2} = 8 + 16 = 24$."
        ],
        "methodId": "integrales-triples",
        "hintsByMethod": {
          "integrales-triples": [
            "Integra primero en $z$ para obtener $2x + 2y + 2$.",
            "Integra en $y$ de $0$ a $2$ para obtener $4x + 8$.",
            "Integra en $x$ de $0$ a $2$: $[2x^2 + 8x]_{0}^{2} = 24$."
          ],
          "fubini-rectangulos": [
            "Por linealidad y simetría en la caja $[0, 2]^3$, las integrales de $x$, $y$ y $z$ valen lo mismo.",
            "Calcula una de ellas: $\\left(\\int_{0}^{2} x\\,dx\\right)\\left(\\int_{0}^{2} dy\\right)\\left(\\int_{0}^{2} dz\\right) = 2 \\cdot 2 \\cdot 2 = 8$.",
            "Multiplica por $3$ términos idénticos: $3 \\cdot 8 = 24$."
          ]
        }
      },
      {
        "id": "calc-5-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Evalúa mediante coordenadas polares la integral doble $$\\iint_{D} \\sqrt{x^2 + y^2}\\,dA, \\qquad D = \\{(x, y) : x^2 + y^2 \\le 9\\}$$",
        "answer": "18*pi",
        "alternatives": ["18*pi", "18pi", "18\\pi"],
        "placeholder": "Ej: 18*pi",
        "whyCorrect": "¡Impecable! En polares $\\sqrt{x^2 + y^2}\\,dA = r \\cdot (r\\,dr\\,d\\theta) = r^2\\,dr\\,d\\theta$, e integrando en $[0, 3] \\times [0, 2\\pi]$ resulta $2\\pi \\cdot 9 = 18\\pi$.",
        "reviewTip": "No olvides multiplicar $\\sqrt{x^2 + y^2} = r$ por el Jacobiano polar $r$, de modo que el integrando sea $r^2$.",
        "hints": [
          "Describe el disco de radio $3$ en polares: $0 \\le \\theta \\le 2\\pi$ y $0 \\le r \\le 3$.",
          "Sustituye $\\sqrt{x^2 + y^2} = r$ y $dA = r\\,dr\\,d\\theta$: el integrando es $r^2$.",
          "Evalúa $\\left(\\int_{0}^{2\\pi} d\\theta\\right)\\left(\\int_{0}^{3} r^2\\,dr\\right) = 2\\pi\\left[\\frac{r^3}{3}\\right]_{0}^{3}$."
        ],
        "solutionSteps": [
          "Convertimos el dominio $x^2 + y^2 \\le 9$ a coordenadas polares: $0 \\le r \\le 3$ y $0 \\le \\theta \\le 2\\pi$.",
          "Reemplazamos $\\sqrt{x^2 + y^2} = r$ y el diferencial $dA = r\\,dr\\,d\\theta$: $\\int_{0}^{2\\pi} \\int_{0}^{3} r^2\\,dr\\,d\\theta$.",
          "Evaluamos la integral separable: $(2\\pi)\\left[\\frac{r^3}{3}\\right]_{0}^{3} = 2\\pi \\cdot \\frac{27}{3} = 18\\pi$."
        ],
        "methodId": "coordenadas-polares",
        "hintsByMethod": {
          "coordenadas-polares": [
            "Identifica $0 \\le \\theta \\le 2\\pi$ y $0 \\le r \\le 3$.",
            "Multiplica $\\sqrt{x^2 + y^2} = r$ por el Jacobiano $r$ para integrar $r^2$.",
            "Evalúa $2\\pi\\left[\\frac{r^3}{3}\\right]_{0}^{3} = 2\\pi(9) = 18\\pi$."
          ],
          "integrales-triples": [
            "Interpreta la integral como el volumen en cilíndricas $\\int_{0}^{2\\pi} \\int_{0}^{3} \\int_{0}^{r} r\\,dz\\,dr\\,d\\theta$.",
            "La integral en $z$ entrega $r^2$, reduciendo a $2\\pi \\int_{0}^{3} r^2\\,dr$.",
            "El resultado exacto es $18\\pi$."
          ]
        }
      },
      {
        "id": "calc-5-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "regiones-tipo-i-ii",
        "statement": "Invierte el orden de integración para evaluar exactamente (en términos de $e$): $$\\int_{0}^{1} \\int_{y}^{1} 2e^{x^2}\\,dx\\,dy$$",
        "placeholder": "Ej: e - 1",
        "answer": "e - 1",
        "alternatives": [
          "exp(1) - 1",
          "e-1"
        ],
        "hints": [
          "La función $e^{x^2}$ no tiene antiderivada elemental respecto a $x$; describe la región $D = \\{(x, y) : 0 \\le y \\le 1,\\; y \\le x \\le 1\\}$ como región Tipo I.",
          "Al invertir el orden de integración, $x$ varía de $0$ a $1$ y, para cada $x$, $y$ varía de $0$ a $x$.",
          "Integra primero respecto a $y$ para obtener $\\int_{0}^{1} 2x e^{x^2}\\,dx$, que se resuelve por sustitución $u = x^2$."
        ],
        "hintsByMethod": {
          "regiones-tipo-i-ii": [
            "Las desigualdades $0 \\le y \\le x \\le 1$ describen el triángulo con $0 \\le x \\le 1$ y $0 \\le y \\le x$.",
            "Invierte la integral: $\\int_{0}^{1} \\int_{0}^{x} 2e^{x^2}\\,dy\\,dx = \\int_{0}^{1} 2x e^{x^2}\\,dx$.",
            "Aplica $u = x^2$ ($du = 2x\\,dx$, $u \\in [0, 1]$): $[e^u]_{0}^{1} = e - 1$."
          ],
          "fubini-rectangulos": [
            "Como $2e^{x^2}$ es continua en el triángulo cerrado y acotado $D$, el Teorema de Fubini autoriza intercambiar el orden de integración.",
            "Al integrar primero en $y \\in [0, x]$ aparece el factor $x$ necesario para el diferencial de $x^2$.",
            "Evalúa $[e^{x^2}]_{0}^{1} = e^1 - e^0 = e - 1$."
          ]
        },
        "solutionSteps": [
          "$\\because 2e^{x^2}$ es continua en la región compacta $D = \\{(x, y) : 0 \\le y \\le 1,\\; y \\le x \\le 1\\}$, por el Teorema de Fubini podemos invertir el orden de integración.",
          "Reescribimos la condición $0 \\le y \\le x \\le 1$ como región Tipo I: $0 \\le x \\le 1$ y $0 \\le y \\le x$.",
          "Integramos primero respecto a $y$: $\\int_{0}^{1} \\left(\\int_{0}^{x} 2e^{x^2}\\,dy\\right)dx = \\int_{0}^{1} 2x e^{x^2}\\,dx$.",
          "Con la sustitución $u = x^2$ ($du = 2x\\,dx$, límites $0 \\to 1$): $\\int_{0}^{1} e^u\\,du = e^1 - e^0 = e - 1$. $\\therefore$ El valor exacto es $e - 1$. $\\blacksquare$"
        ],
        "whyCorrect": "Al invertir el orden de integración aparece el factor $2x$ que completa el diferencial de $u = x^2$, dando $[e^{x^2}]_0^1 = e - 1$.",
        "reviewTip": "Cuando encuentres integrandos sin primitiva elemental (como $e^{x^2}$ o $\\frac{\\operatorname{sen} x}{x}$) dentro de una integral doble, dibuja la región e invierte el orden."
      },
      {
        "id": "calc-5-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "multiplicadores-lagrange",
        "statement": "Usa multiplicadores de Lagrange para hallar el valor **mínimo** de $f(x, y) = x^2 + y^2$ sujeto a la restricción lineal $2x + y = 10$.",
        "placeholder": "Ej: 20",
        "answer": "20",
        "alternatives": [
          "20",
          "20.0"
        ],
        "hints": [
          "Define la restricción $g(x, y) = 2x + y - 10 = 0$ (nota que $\\nabla g = \\langle 2, 1 \\rangle \\neq \\mathbf{0}$) y plantea $\\nabla f = \\lambda \\nabla g$.",
          "Obtienes $2x = 2\\lambda$ y $2y = \\lambda$, de donde $x = \\lambda$ y $y = \\frac{\\lambda}{2}$, es decir $x = 2y$.",
          "Sustituye $x = 2y$ en $2x + y = 10$ para hallar $(x, y) = (4, 2)$ y calcula $f(4, 2)$."
        ],
        "hintsByMethod": {
          "multiplicadores-lagrange": [
            "Plantea el sistema: $2x = 2\\lambda$, $2y = \\lambda$ y $2x + y = 10$.",
            "De las dos primeras ecuaciones deduce $x = 2y$; sustituye en $2(2y) + y = 10 \\implies y = 2,\\; x = 4$.",
            "Evalúa el mínimo: $f(4, 2) = 4^2 + 2^2 = 20$."
          ],
          "criterio-hessiano": [
            "Despeja $y = 10 - 2x$ de la restricción y sustituye en $f$: $h(x) = x^2 + (10 - 2x)^2 = 5x^2 - 40x + 100$.",
            "Halla el punto crítico: $h'(x) = 10x - 40 = 0 \\implies x = 4$ (mínimo global porque $h''(x) = 10 > 0$).",
            "Calcula $h(4) = 5(16) - 160 + 100 = 20$."
          ]
        },
        "solutionSteps": [
          "Definimos $g(x, y) = 2x + y - 10$ con la restricción $g(x, y) = 0$. $\\because \\nabla g(x, y) = \\langle 2, 1 \\rangle \\neq \\mathbf{0}$ en todo $\\mathbb{R}^2$, aplica el método de multiplicadores de Lagrange: $\\nabla f(x, y) = \\lambda \\nabla g(x, y)$.",
          "Igualamos componentes: $2x = 2\\lambda \\implies x = \\lambda$, y $2y = \\lambda \\implies y = \\frac{\\lambda}{2}$; por tanto, $x = 2y$.",
          "Sustituimos en la restricción: $2(2y) + y = 10 \\iff 5y = 10 \\iff y = 2$, luego $x = 4$.",
          "Geométricamente $f(x, y) = x^2 + y^2$ es el cuadrado de la distancia al origen, que alcanza su único mínimo absoluto sobre la recta en $(4, 2)$: $f(4, 2) = 4^2 + 2^2 = 20$. $\\therefore$ El valor mínimo es $20$. $\\blacksquare$"
        ],
        "whyCorrect": "El sistema de Lagrange fija $(x, y) = (4, 2)$, produciendo el mínimo absoluto $f(4, 2) = 16 + 4 = 20$.",
        "reviewTip": "Comprueba tu respuesta geométricamente: la distancia del origen a $2x + y = 10$ es $\\frac{10}{\\sqrt{2^2 + 1^2}} = \\frac{10}{\\sqrt{5}}$, cuyo cuadrado es exactamente $20$."
      }
    ],
    "quiz": [
      {
        "methodId": "fubini-rectangulos",
        "question": "Si $f(x, y) = p(x)\\,q(y)$ es continua en el rectángulo $R = [a, b] \\times [c, d]$, ¿a qué equivale $\\iint_R f(x, y)\\,dA$?",
        "options": [
          "$\\int_a^b p(x)\\,dx + \\int_c^d q(y)\\,dy$",
          "$\\left(\\int_a^b p(x)\\,dx\\right)\\left(\\int_c^d q(y)\\,dy\\right)$",
          "$\\int_a^b p(x)\\,q(x)\\,dx$",
          "$\\left(\\int_a^b p(x)\\,dx\\right)^2$"
        ],
        "correctIndex": 1,
        "explanation": "Sobre un rectángulo, una integral doble con integrando separable se factoriza como el producto de las dos integrales simples."
      },
      {
        "methodId": "coordenadas-polares",
        "question": "¿Cuál es el elemento de área $dA$ correcto al transformar una integral doble a coordenadas polares?",
        "options": [
          "$dA = dr\\,d\\theta$",
          "$dA = r^2\\,dr\\,d\\theta$",
          "$dA = r\\,dr\\,d\\theta$",
          "$dA = \\frac{1}{r}\\,dr\\,d\\theta$"
        ],
        "correctIndex": 2,
        "explanation": "El determinante Jacobiano de la transformación $x = r\\cos\\theta, y = r\\sin\\theta$ vale $r$, por lo que $dA = r\\,dr\\,d\\theta$."
      },
      {
        "methodId": "integrales-triples",
        "question": "¿Cuál es el elemento de volumen $dV$ en coordenadas esféricas $(\\rho, \\theta, \\phi)$?",
        "options": [
          "$\\rho\\,d\\rho\\,d\\phi\\,d\\theta$",
          "$\\rho^2 \\cos\\phi\\,d\\rho\\,d\\phi\\,d\\theta$",
          "$\\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$",
          "$\\rho^3 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$"
        ],
        "correctIndex": 2,
        "explanation": "El Jacobiano de la transformación esférica es $\\rho^2 \\sin\\phi$, así que $dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$."
      },
      {
        "methodId": "criterio-hessiano",
        "question": "En un punto crítico $(a, b)$ de $f(x, y)$ se obtiene $f_{xx}(a, b) = -5$, $f_{yy}(a, b) = -4$ y $f_{xy}(a, b) = 2$. ¿Qué tipo de punto es $(a, b)$?",
        "options": [
          "Mínimo local",
          "Máximo local",
          "Punto de silla",
          "El criterio no decide"
        ],
        "correctIndex": 1,
        "explanation": "$D = (-5)(-4) - 2^2 = 20 - 4 = 16 > 0$ y $f_{xx}(a, b) = -5 < 0$, lo que caracteriza a un máximo local."
      },
      {
        "methodId": "multiplicadores-lagrange",
        "question": "¿Qué condición geométrica expresa la ecuación de Lagrange $\\nabla f(x_0, y_0) = \\lambda \\nabla g(x_0, y_0)$?",
        "options": [
          "Los gradientes de $f$ y $g$ son perpendiculares en $(x_0, y_0)$",
          "La función $f$ vale cero sobre toda la curva $g(x, y) = k$",
          "La curva de nivel de $f$ y la curva de restricción $g = k$ son tangentes en $(x_0, y_0)$",
          "El multiplicador $\\lambda$ siempre debe ser igual a $1$"
        ],
        "correctIndex": 2,
        "explanation": "Al ser paralelos los vectores normales $\\nabla f$ y $\\nabla g$, las rectas tangentes a ambas curvas de nivel coinciden en el punto óptimo."
      }
    ]
  });
})(window.MatInteractiva);
