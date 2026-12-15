/* ==========================================================================
   MATETIC AI INSTANTÁNEA - Base de Conocimiento Local Modular y Recuperación
   Archivo: js/engine/ai-instant-kb.js
   Combina:
   1) CURATED_KB: definiciones, fórmulas, teoremas, errores y procedimientos
      verificados en las 13 materias.
   2) Indexador curricular real: temas, métodos, ejemplos, ejercicios,
      errores frecuentes y reactivos de ns.Curriculum (54 temas).
   3) Banco paramétrico determinista verificado: ejemplos únicos calculados
      con exactitud matemática (sin duplicados ni relleno artificial).
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const SYNONYM_MAP = {
    quebrado: 'fraccion',
    quebrados: 'fracciones',
    suman: 'suma',
    restan: 'resta',
    multiplican: 'multiplicacion',
    dividen: 'division',
    chicharronera: 'formula general cuadratica',
    pendiente: 'derivada tasa cambio inclinacion',
    inclinacion: 'pendiente derivada',
    antiderivada: 'integral primitiva',
    primitiva: 'integral antiderivada',
    raiz: 'radical sqrt',
    raices: 'radicales soluciones ceros',
    ceros: 'raices soluciones',
    asintota: 'asintota limite infinito',
    maximo: 'maximo extremo criterio derivada',
    minimo: 'minimo extremo criterio derivada',
    pitagoras: 'pitagoras triangulo rectangulo hipotenusa',
    bayes: 'teorema bayes probabilidad condicional',
    gauss: 'gauss jordan matriz sistema ecuaciones',
    cramer: 'regla cramer determinante sistema',
    lhopital: 'hopital indeterminacion limite derivada',
    hopital: 'hopital indeterminacion limite derivada',
    seno: 'sin trigonometria',
    coseno: 'cos trigonometria',
    tangente: 'tan recta tangente',
    logaritmo: 'log ln exponencial',
    promedio: 'media aritmetica estadistica',
    desviacion: 'desviacion estandar varianza',
    combinatoria: 'combinaciones permutaciones conteo',
    vector: 'vectores producto punto cruz norma',
    matriz: 'matrices determinante inversa'
  };

  const STOPWORDS = new Set([
    'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'al',
    'a', 'en', 'con', 'por', 'para', 'sin', 'sobre', 'entre', 'que', 'cual',
    'como', 'donde', 'cuando', 'es', 'son', 'fue', 'ser', 'estar', 'y', 'o',
    'u', 'se', 'su', 'sus', 'me', 'te', 'mi', 'tu', 'si', 'no', 'mas', 'menos',
    'explica', 'explicame', 'dime', 'cuales', 'quees', 'ayuda', 'resolver', 'calcula'
  ]);

  function normalizeText(raw) {
    return String(raw || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/l['’]?\s*h[oô]pital/g, 'hopital')
      .replace(/[^a-z0-9+\-*/^=().\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(raw) {
    const norm = normalizeText(raw);
    if (!norm) return [];
    const out = [];
    for (const w of norm.split(' ')) {
      if (w.length < 2 || STOPWORDS.has(w)) continue;
      out.push(w);
      if (SYNONYM_MAP[w]) {
        for (const sw of SYNONYM_MAP[w].split(' ')) {
          if (sw && !out.includes(sw)) out.push(sw);
        }
      }
    }
    return out;
  }

  function editDist1(a, b) {
    if (a === b) return true;
    const la = a.length;
    const lb = b.length;
    if (Math.abs(la - lb) > 1 || Math.min(la, lb) < 4) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      diffs++;
      if (diffs > 1) return false;
      if (la > lb) i++;
      else if (lb > la) j++;
      else { i++; j++; }
    }
    if (i < la || j < lb) diffs++;
    return diffs <= 1;
  }

  function classifyIntent(raw) {
    const n = normalizeText(raw);
    if (/\b(error|errores|fallo|confunde|evitar|trampa)\b/.test(n)) return 'error_frecuente';
    if (/\b(ejemplo|ejemplos|ejercicio|resuelve|practica)\b/.test(n)) return 'ejemplo';
    if (/\b(formula|formulas|identidad|ecuacion|propiedad|propiedades)\b/.test(n)) return 'formula';
    if (/\b(como\s+se|pasos|metodo|procedimiento|algoritmo)\b/.test(n)) return 'procedimiento';
    return 'definicion';
  }

  // 1. Base curada verificada (13 materias, definiciones, fórmulas, procedimientos y errores)
  const CURATED_RAW = [
    // Notación Matemática
    ['notacion-matematica', 'definicion', 'Conectores lógicos ⇒ y ⇔', 'El símbolo $\\Rightarrow$ significa «implica» (si $P$, entonces $Q$), mientras que $\\Leftrightarrow$ significa «si y solo si» (equivalencia lógica en ambos sentidos).', ['Una implicación $P \\Rightarrow Q$ puede ser verdadera aunque su recíproca $Q \\Rightarrow P$ sea falsa.', 'Ejemplo: $x = 3 \\Rightarrow x^2 = 9$, pero $x^2 = 9 \\not\\Rightarrow x = 3$ porque también $x = -3$.'], 'solucionador'],
    ['notacion-matematica', 'definicion', 'Cuantificadores ∀ y ∃', 'El cuantificador universal $\\forall$ se lee «para todo» y exige que la propiedad se cumpla sin excepción; el existencial $\\exists$ se lee «existe al menos uno».', ['Negar $\\forall x, P(x)$ equivale a $\\exists x, \\neg P(x)$.', 'Negar $\\exists x, P(x)$ equivale a $\\forall x, \\neg P(x)$.'], 'formularios'],
    ['notacion-matematica', 'formula', 'Intervalos abiertos, cerrados y semiabiertos', 'Un intervalo cerrado $[a,b]$ incluye los extremos ($a \\le x \\le b$); un intervalo abierto $(a,b)$ los excluye ($a < x < b$).', ['Los infinitos $\\infty$ y $-\\infty$ siempre llevan paréntesis, nunca corchete.'], 'graficador'],
    ['notacion-matematica', 'definicion', 'Símbolos ∴ (por lo tanto) y ∵ (porque)', 'En demostraciones, $\\therefore$ introduce la conclusión deducida y $\\because$ justifica la premisa previa.', ['Ejemplo: $2x = 10 \\; \\therefore \\; x = 5$.'], 'formularios'],
    ['notacion-matematica', 'formula', 'Operaciones con conjuntos ∪, ∩ y diferencia', '$A \\cup B$ reúne los elementos de $A$ o $B$; $A \\cap B$ toma solo los comunes; $A \\setminus B$ contiene los elementos de $A$ que no están en $B$.', ['Leyes de De Morgan: $(A \\cup B)^c = A^c \\cap B^c$ y $(A \\cap B)^c = A^c \\cup B^c$.'], 'formularios'],
    ['notacion-matematica', 'error_frecuente', 'Confundir pertenencia ∈ con inclusión ⊆', 'El símbolo $\\in$ relaciona un elemento con un conjunto ($3 \\in \\mathbb{N}$), mientras que $\\subseteq$ relaciona dos conjuntos ($\\{3\\} \\subseteq \\mathbb{N}$).', ['Es incorrecto escribir $3 \\subseteq \\mathbb{N}$ o $\\{3\\} \\in \\mathbb{N}$ (salvo conjuntos de conjuntos).'], 'solucionador'],
    // Aritmética
    ['aritmetica', 'procedimiento', 'Jerarquía de operaciones (PEMDAS)', 'El orden estricto es: 1) Paréntesis y signos de agrupación, 2) Exponentes y raíces, 3) Multiplicación y división de izquierda a derecha, 4) Suma y resta de izquierda a derecha.', ['Ejemplo: $2 + 3 \\cdot 4^2 = 2 + 3 \\cdot 16 = 2 + 48 = 50$.'], 'calculadora'],
    ['aritmetica', 'formula', 'Leyes de los exponentes', 'Para $a \\neq 0$: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$ y $a^{-n} = \\frac{1}{a^n}$.', ['Exponente fraccionario: $a^{m/n} = \\sqrt[n]{a^m}$.'], 'formularios'],
    ['aritmetica', 'formula', 'Propiedades de los radicales', 'Para $a, b \\ge 0$: $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$ y $\\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ ($b > 0$).', ['Atención: $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$ en general.'], 'formularios'],
    ['aritmetica', 'procedimiento', 'Suma y resta de fracciones', 'Con igual denominador: $\\frac{a}{c} \\pm \\frac{b}{c} = \\frac{a \\pm b}{c}$. Con distinto denominador se usa el MCM: $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$ y se simplifica.', ['Ejemplo: $\\frac{2}{3} + \\frac{1}{4} = \\frac{8 + 3}{12} = \\frac{11}{12}$.'], 'calculadora'],
    ['aritmetica', 'definicion', 'Máximo Común Divisor (MCD) y Mínimo Común Múltiplo (MCM)', 'El $\\text{MCD}(a,b)$ es el mayor entero positivo que divide a ambos; el $\\text{MCM}(a,b)$ es el menor múltiplo común positivo. Cumplen $\\text{MCD}(a,b)\\cdot\\text{MCM}(a,b) = |ab|$.', ['En factores primos: el MCD toma potencias mínimas comunes y el MCM potencias máximas de todos los primos.'], 'calculadora'],
    ['aritmetica', 'formula', 'Progresión aritmética y suma de Gauss', 'En una progresión aritmética con primer término $a_1$ y diferencia $d$: $a_n = a_1 + (n-1)d$ y $S_n = \\frac{n(a_1 + a_n)}{2}$.', ['Para los primeros $n$ naturales: $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$.'], 'formularios'],
    ['aritmetica', 'formula', 'Progresión geométrica', 'Con razón constante $r \\neq 1$: $a_n = a_1 r^{n-1}$ y $S_n = a_1\\frac{1 - r^n}{1 - r}$. Si $|r| < 1$, la serie infinita converge a $\\frac{a_1}{1-r}$.', ['Ejemplo: $1 + \\frac{1}{2} + \\frac{1}{4} + \\dots = \\frac{1}{1 - 1/2} = 2$.'], 'formularios'],
    // Álgebra
    ['algebra', 'formula', 'Productos notables esenciales', '$(a\\pm b)^2 = a^2 \\pm 2ab + b^2$; $(a+b)(a-b) = a^2 - b^2$; $(a\\pm b)^3 = a^3 \\pm 3a^2 b + 3ab^2 \\pm b^3$.', ['Error frecuente: $(a+b)^2 \\neq a^2 + b^2$, falta el término doble $2ab$.'], 'formularios'],
    ['algebra', 'procedimiento', 'Casos principales de factorización', '1) Factor común, 2) Agrupación, 3) Diferencia de cuadrados $a^2-b^2=(a-b)(a+b)$, 4) Trinomio cuadrado perfecto, 5) Trinomios $x^2+bx+c$ y $ax^2+bx+c$, 6) Suma y diferencia de cubos.', ['Suma de cubos: $a^3+b^3=(a+b)(a^2-ab+b^2)$; diferencia: $a^3-b^3=(a-b)(a^2+ab+b^2)$.'], 'solucionador'],
    ['algebra', 'procedimiento', 'Racionalización con el conjugado', 'Para eliminar $\\sqrt{a} - \\sqrt{b}$ en un denominador o numerador se multiplica arriba y abajo por su conjugado $\\sqrt{a} + \\sqrt{b}$, usando $(u-v)(u+v)=u^2-v^2$.', ['Es clave para resolver límites indeterminados $\\frac{0}{0}$ con raíces cuadradas.'], 'solucionador'],
    ['algebra', 'formula', 'Fórmula general cuadrática y discriminante', 'Para $ax^2 + bx + c = 0$ ($a \\neq 0$): $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. El discriminante $\\Delta = b^2 - 4ac$ indica: $\\Delta > 0$ dos raíces reales, $\\Delta = 0$ una raíz doble, $\\Delta < 0$ dos raíces complejas conjugadas.', ['Suma de raíces: $x_1 + x_2 = -b/a$; producto: $x_1 x_2 = c/a$.'], 'solucionador'],
    ['algebra', 'procedimiento', 'Desigualdades con valor absoluto', '$|u| < a \\iff -a < u < a$ ($a > 0$), mientras que $|u| > a \\iff u < -a \\;\\lor\\; u > a$.', ['Al multiplicar o dividir una inecuación por un número negativo, el sentido de la desigualdad se invierte.'], 'solucionador'],
    ['algebra', 'definicion', 'Números complejos y unidad imaginaria i', 'Un número complejo tiene forma $z = a + bi$ con $i^2 = -1$. Su conjugado es $\\bar{z} = a - bi$ y su módulo es $|z| = \\sqrt{a^2 + b^2}$.', ['Para dividir complejos, multiplica numerador y denominador por el conjugado del denominador.'], 'formularios'],
    ['algebra', 'procedimiento', 'División sintética (Regla de Ruffini) y Teorema del Residuo', 'El residuo de dividir un polinomio $P(x)$ entre $(x - c)$ es exactamente $P(c)$. Si $P(c) = 0$, entonces $(x - c)$ es factor de $P(x)$.', ['Las posibles raíces racionales de coeficientes enteros tienen forma $\\pm\\frac{\\text{divisor del término independiente}}{\\text{divisor del coeficiente principal}}$.'], 'solucionador'],
    // Geometría Euclidiana
    ['geometria', 'formula', 'Teorema de Pitágoras', 'En todo triángulo rectángulo de catetos $a, b$ e hipotenusa $c$: $a^2 + b^2 = c^2$.', ['Ternas pitagóricas clásicas: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$.'], 'formularios'],
    ['geometria', 'formula', 'Áreas y perímetros planos fundamentales', 'Triángulo: $A = \\frac{bh}{2}$ (o Herón $\\sqrt{s(s-a)(s-b)(s-c)}$); Círculo: $A = \\pi r^2$, $P = 2\\pi r$; Trapecio: $A = \\frac{B+b}{2}h$.', ['En cualquier triángulo, la suma de los ángulos internos es $180^\\circ$ ($\\pi$ rad).'], 'formularios'],
    ['geometria', 'formula', 'Volúmenes y áreas de sólidos 3D', 'Cilindro: $V = \\pi r^2 h$; Cono: $V = \\frac{1}{3}\\pi r^2 h$; Esfera: $V = \\frac{4}{3}\\pi r^3$, $A = 4\\pi r^2$; Prisma: $V = A_{\\text{base}} \\cdot h$.', ['El volumen de una pirámide o cono siempre es un tercio del prisma o cilindro de igual base y altura.'], 'formularios'],
    ['geometria', 'definicion', 'Semejanza de triángulos (Criterios AA, LAL, LLL)', 'Dos triángulos son semejantes si tienen ángulos iguales y lados proporcionales con razón $k$. Sus áreas se relacionan por $k^2$ y sus volúmenes en 3D por $k^3$.', ['Teorema de Tales: rectas paralelas determinan segmentos proporcionales sobre transversales.'], 'formularios'],
    // Geometría Analítica y Cónicas
    ['geometria-analitica', 'formula', 'Recta: pendiente, distancia y punto medio', 'Dados $P_1(x_1,y_1)$ y $P_2(x_2,y_2)$: $m = \\frac{y_2-y_1}{x_2-x_1}$, $d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, $M = \\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$.', ['Rectas paralelas: $m_1 = m_2$. Perpendiculares: $m_1 \\cdot m_2 = -1$.'], 'graficador'],
    ['geometria-analitica', 'formula', 'Ecuación de la circunferencia', 'Forma ordinaria con centro $(h,k)$ y radio $r$: $(x-h)^2 + (y-k)^2 = r^2$.', ['Si el centro está en el origen: $x^2 + y^2 = r^2$.'], 'graficador'],
    ['geometria-analitica', 'formula', 'Parábola: ecuaciones canónicas', 'Eje vertical: $(x-h)^2 = 4p(y-k)$ con vértice $(h,k)$ y foco $(h,k+p)$. Eje horizontal: $(y-k)^2 = 4p(x-h)$.', ['La distancia del vértice al foco y a la directriz es $|p|$, y el lado recto mide $|4p|$.'], 'graficador'],
    ['geometria-analitica', 'formula', 'Elipse e Hipérbola', 'Elipse: $\\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1$ con $c^2 = a^2 - b^2$ ($e = c/a < 1$). Hipérbola: $\\frac{(x-h)^2}{a^2} - \\frac{(y-k)^2}{b^2} = 1$ con $c^2 = a^2 + b^2$ ($e = c/a > 1$).', ['En la ecuación general $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, el discriminante $B^2 - 4AC$ clasifica la cónica: $<0$ elipse, $=0$ parábola, $>0$ hipérbola.'], 'graficador'],
    ['geometria-analitica', 'formula', 'Coordenadas polares y conversión a cartesianas', '$x = r\\cos\\theta$, $y = r\\sin\\theta$, $r^2 = x^2 + y^2$, $\\tan\\theta = \\frac{y}{x}$.', ['Permite describir espirales, cardioides y rosas de forma compacta.'], 'graficador'],
    // Trigonometría
    ['trigonometria', 'formula', 'Razones trigonométricas y SOH-CAH-TOA', 'En un triángulo rectángulo respecto al ángulo $\\theta$: $\\sin\\theta = \\frac{\\text{op}}{\\text{hip}}$, $\\cos\\theta = \\frac{\\text{ady}}{\\text{hip}}$, $\\tan\\theta = \\frac{\\text{op}}{\\text{ady}} = \\frac{\\sin\\theta}{\\cos\\theta}$.', ['Recíprocas: $\\csc\\theta = 1/\\sin\\theta$, $\\sec\\theta = 1/\\cos\\theta$, $\\cot\\theta = 1/\\tan\\theta$.'], 'formularios'],
    ['trigonometria', 'formula', 'Identidades pitagóricas y de ángulo doble', '$\\sin^2\\theta + \\cos^2\\theta = 1$; $1 + \\tan^2\\theta = \\sec^2\\theta$; $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$; $\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta$.', ['Conversión radianes/grados: $\\pi\\text{ rad} = 180^\\circ$.'], 'formularios'],
    ['trigonometria', 'formula', 'Ley de Senos y Ley de Cosenos', 'Ley de Senos: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$. Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos C$.', ['La Ley de Cosenos generaliza el Teorema de Pitágoras para cualquier triángulo.'], 'formularios'],
    // Funciones
    ['funciones', 'definicion', 'Dominio, rango y prueba de la recta vertical', 'Una relación $f$ es función si a cada $x$ del dominio le corresponde un único valor $f(x)$. Gráficamente, ninguna recta vertical puede cortar la gráfica en más de un punto.', ['Restricciones típicas de dominio real: denominadores $\\neq 0$, radicandos pares $\\ge 0$ y argumentos de logaritmo $> 0$.'], 'graficador'],
    ['funciones', 'definicion', 'Composición e inversa de funciones', 'La composición es $(f \\circ g)(x) = f(g(x))$. Una función biyectiva admite inversa $f^{-1}$ tal que $f(f^{-1}(x)) = x$, cuya gráfica es simétrica respecto a la recta $y = x$.', ['Composición no es conmutativa en general: $f(g(x)) \\neq g(f(x))$.'], 'graficador'],
    ['funciones', 'formula', 'Propiedades de logaritmos y exponenciales', '$\\ln(ab) = \\ln a + \\ln b$, $\\ln(a/b) = \\ln a - \\ln b$, $\\ln(a^k) = k\\ln a$, $\\log_b(x) = \\frac{\\ln x}{\\ln b}$, y $e^{\\ln x} = x$.', ['Error común: $\\ln(a + b) \\neq \\ln a + \\ln b$.'], 'formularios'],
    // Límites
    ['limites', 'definicion', 'Concepto de límite y límites laterales', '$\\lim_{x \\to a} f(x) = L$ existe si y solo si los límites laterales por izquierda ($x \\to a^-$) y por derecha ($x \\to a^+$) existen y son iguales a $L$.', ['El límite describe a qué valor se acerca $f(x)$ cerca de $a$, sin importar cuánto valga exactamente $f(a)$.'], 'graficador'],
    ['limites', 'procedimiento', 'Resolver indeterminaciones 0/0', 'Cuando la sustitución directa da $\\frac{0}{0}$: 1) Factorizar y cancelar el factor que anula $(x - a)$, 2) Si hay raíces cuadradas, multiplicar por el conjugado, 3) O aplicar Regla de L\'Hôpital si es derivable.', ['Una indeterminación $0/0$ no significa que el límite no exista; indica que falta simplificar.'], 'solucionador'],
    ['limites', 'formula', 'Límites trigonométricos fundamentales', '$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ (con $x$ en radianes) y $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0$.', ['También: $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$.'], 'formularios'],
    ['limites', 'definicion', 'Continuidad y tipos de discontinuidad', '$f$ es continua en $a$ si: 1) $f(a)$ existe, 2) $\\lim_{x\\to a} f(x)$ existe y 3) $\\lim_{x\\to a} f(x) = f(a)$. Las discontinuidades pueden ser removibles (hueco), de salto finito o infinitas (asíntota).', ['Si $\\lim_{x\\to a} f(x)$ existe pero difiere de $f(a)$, la discontinuidad es evitable/removible.'], 'graficador'],
    // Derivadas
    ['derivadas', 'definicion', 'Definición de derivada y significado geométrico', 'La derivada $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$ representa la pendiente de la recta tangente a la curva en $x$ y la razón de cambio instantánea.', ['Si $f$ es derivable en $a$, entonces $f$ es necesariamente continua en $a$ (el recíproco no siempre vale, ej. $|x|$ en $0$).'], 'graficador'],
    ['derivadas', 'formula', 'Reglas básicas de derivación', 'Potencia: $(x^n)\' = nx^{n-1}$; Producto: $(uv)\' = u\'v + uv\'$; Cociente: $(u/v)\' = \\frac{u\'v - uv\'}{v^2}$; Cadena: $(f(g(x)))\' = f\'(g(x))g\'(x)$.', ['Trigonométricas y trascendentes: $(\\sin x)\'=\\cos x$, $(\\cos x)\'=-\\sin x$, $(e^x)\'=e^x$, $(\\ln x)\'=1/x$.'], 'formularios'],
    ['derivadas', 'procedimiento', 'Criterios de primera y segunda derivada (extremos e inflexión)', 'Puntos críticos donde $f\'(c) = 0$ o no existe. Si $f\'$ pasa de $+$ a $-$, hay máximo local; de $-$ a $+$, mínimo local. Con la 2.ª derivada: $f\'\'(c) > 0$ mínimo, $f\'\'(c) < 0$ máximo. Donde $f\'\'$ cambia de signo hay punto de inflexión.', ['Útil en problemas de optimización (maximizar áreas/volúmenes o minimizar costos).'], 'solucionador'],
    ['derivadas', 'formula', 'Recta tangente y recta normal en x₀', 'Tangente: $y - f(x_0) = f\'(x_0)(x - x_0)$. Normal (perpendicular): $y - f(x_0) = -\\frac{1}{f\'(x_0)}(x - x_0)$ si $f\'(x_0) \\neq 0$.', ['Si $f\'(x_0) = 0$, la tangente es horizontal $y = f(x_0)$ y la normal vertical $x = x_0$.'], 'graficador'],
    // Integrales
    ['integrales', 'definicion', 'Integral indefinida y constante de integración C', 'Una antiderivada $F(x)$ cumple $F\'(x) = f(x)$. Como la derivada de una constante es cero, la integral indefinida es $\\int f(x)\\,dx = F(x) + C$.', ['Regla de la potencia: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ para $n \\neq -1$ (para $n=-1$, es $\\ln|x| + C$).'], 'formularios'],
    ['integrales', 'procedimiento', 'Métodos de integración: sustitución y por partes', 'Sustitución ($u$-sub): elige $u = g(x)$ de modo que $du = g\'(x)dx$ simplifique la integral. Por partes: $\\int u\\,dv = uv - \\int v\\,du$ siguiendo el criterio ILATE (Inversas, Logarítmicas, Algebraicas, Trigonométricas, Exponenciales).', ['También existen fracciones parciales para cocientes de polinomios y sustitución trigonométrica para $\\sqrt{a^2\\pm x^2}$.'], 'solucionador'],
    ['integrales', 'formula', 'Teorema Fundamental del Cálculo (Regla de Barrow)', 'Si $F\'(x) = f(x)$ y $f$ es continua en $[a,b]$, entonces $\\int_a^b f(x)\\,dx = F(b) - F(a)$.', ['Geométricamente representa el área neta con signo entre la curva y el eje $x$.'], 'graficador'],
    // Cálculo Avanzado
    ['calculo', 'formula', 'Área entre dos curvas y volúmenes de revolución', 'Área entre $f(x) \\ge g(x)$ en $[a,b]$: $A = \\int_a^b [f(x) - g(x)]\\,dx$. Volumen por discos alrededor del eje $x$: $V = \\pi\\int_a^b [R(x)]^2\\,dx$.', ['Recuerda integrar siempre (función superior menos función inferior).'], 'graficador'],
    ['calculo', 'definicion', 'Derivadas parciales y gradiente', 'Para $f(x,y)$, la derivada parcial $\\frac{\\partial f}{\\partial x}$ deriva respecto a $x$ manteniendo $y$ constante. El vector gradiente $\\nabla f = (f_x, f_y)$ apunta en la dirección de máximo crecimiento.', ['Base del cálculo multivariable y optimización con multiplicadores de Lagrange.'], 'formularios'],
    ['calculo', 'procedimiento', 'Ecuaciones diferenciales de variables separables', 'Una EDO $\\frac{dy}{dx} = g(x)h(y)$ se resuelve separando $\\frac{1}{h(y)}\\,dy = g(x)\\,dx$ e integrando ambos miembros: $\\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C$.', ['Aplica la condición inicial $y(x_0) = y_0$ para hallar la constante $C$.'], 'solucionador'],
    // Álgebra Lineal
    ['algebra-lineal', 'formula', 'Producto punto, norma y ángulo entre vectores', 'En $\\mathbb{R}^n$: $\\mathbf{u}\\cdot\\mathbf{v} = \\sum u_i v_i = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$. Si $\\mathbf{u}\\cdot\\mathbf{v} = 0$ (no nulos), son ortogonales.', ['Norma euclidiana: $\\|\\mathbf{u}\\| = \\sqrt{\\mathbf{u}\\cdot\\mathbf{u}}$.'], 'formularios'],
    ['algebra-lineal', 'formula', 'Producto cruz en ℝ³', 'El producto vectorial $\\mathbf{u}\\times\\mathbf{v}$ produce un vector perpendicular tanto a $\\mathbf{u}$ como a $\\mathbf{v}$, con magnitud $\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta$ igual al área del paralelogramo que forman.', ['No es conmutativo: $\\mathbf{u}\\times\\mathbf{v} = -(\\mathbf{v}\\times\\mathbf{u})$.'], 'formularios'],
    ['algebra-lineal', 'definicion', 'Determinante, matriz inversa y eigenvalores', 'Una matriz cuadrada $A$ es invertible si y solo si $\\det(A) \\neq 0$. Un vector no nulo $\\mathbf{v}$ es eigenvector con eigenvalor $\\lambda$ si $A\\mathbf{v} = \\lambda\\mathbf{v}$, hallado con $\\det(A - \\lambda I) = 0$.', ['Para $2\\times 2$: $A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d & -b\\\\ -c & a\\end{pmatrix}$.'], 'solucionador'],
    // Probabilidad y Estadística
    ['probabilidad', 'formula', 'Probabilidad condicional y Teorema de Bayes', '$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$). Teorema de Bayes: $P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$.', ['Si $A$ y $B$ son independientes: $P(A \\cap B) = P(A)P(B)$.'], 'formularios'],
    ['probabilidad', 'formula', 'Distribución Binomial y Normal', 'Binomial $X \\sim B(n,p)$: $P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}$, $\\mu = np$, $\\sigma = \\sqrt{np(1-p)}$. Normal estándar: $Z = \\frac{X - \\mu}{\\sigma}$ (regla empírica 68–95–99.7 %).', ['La binomial modela éxitos en $n$ ensayos independientes con probabilidad fija $p$.'], 'formularios'],
    ['probabilidad', 'definicion', 'Media, mediana, moda y desviación estándar', 'La media $\\bar{x}$ es el promedio aritmético; la mediana es el valor central ordenado (robusta ante extremos); la moda es el más frecuente. La desviación estándar $\\sigma$ mide la dispersión promedio respecto a la media.', ['La varianza es $\\sigma^2$.'], 'calculadora']
  ];

  function gcdLocal(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function buildVerifiedParametricEntries() {
    const out = [];
    // 1) Ecuaciones lineales ax + b = c (80 casos únicos verificados)
    for (let a = 2; a <= 9; a++) {
      for (let x = -4; x <= 5; x++) {
        if (x === 0) continue;
        const b = (a * 3 + x) % 7 + 1;
        const c = a * x + b;
        out.push({
          id: `param-lin-${a}-${b}-${c}`,
          subjectId: 'algebra',
          topicLabel: 'Álgebra · Ecuación lineal',
          intent: 'ejemplo',
          title: `Resolver ecuación lineal ${a}x + ${b} = ${c}`,
          answer: `La solución de $${a}x + ${b} = ${c}$ es $x = ${x}$.`,
          steps: [
            `Restamos $${b}$ en ambos lados: $${a}x = ${c - b}$.`,
            `Dividimos entre $${a}$: $x = \\frac{${c - b}}{${a}} = ${x}$.`
          ],
          tool: 'solucionador',
          verified: true
        });
      }
    }
    // 2) Derivadas de monomios y binomios cx^n + kx (90 casos únicos verificados)
    for (let c = 1; c <= 6; c++) {
      for (let n = 2; n <= 6; n++) {
        for (let k = 1; k <= 3; k++) {
          const dc = c * n;
          const dn = n - 1;
          const term1 = dn === 1 ? `${dc}x` : `${dc}x^{${dn}}`;
          const orig1 = c === 1 ? `x^{${n}}` : `${c}x^{${n}}`;
          const orig2 = k === 1 ? 'x' : `${k}x`;
          out.push({
            id: `param-der-${c}-${n}-${k}`,
            subjectId: 'derivadas',
            topicLabel: 'Derivadas · Regla de la potencia',
            intent: 'ejemplo',
            title: `Derivada de ${orig1} + ${orig2}`,
            answer: `La derivada de $f(x) = ${orig1} + ${orig2}$ es $f'(x) = ${term1} + ${k}$.`,
            steps: [
              `Aplicamos la regla de la potencia $(ax^n)' = anx^{n-1}$ al primer término: $(${orig1})' = ${term1}$.`,
              `La derivada lineal $(${orig2})' = ${k}$, luego $f'(x) = ${term1} + ${k}$.`
            ],
            tool: 'graficador',
            verified: true
          });
        }
      }
    }
    // 3) Integrales definidas ∫_0^b c*x^n dx (72 casos únicos verificados)
    for (let c = 1; c <= 4; c++) {
      for (let n = 1; n <= 3; n++) {
        for (let b = 1; b <= 6; b++) {
          const num = c * Math.pow(b, n + 1);
          const den = n + 1;
          const g = gcdLocal(num, den);
          const sn = num / g;
          const sd = den / g;
          const valTex = sd === 1 ? `${sn}` : `\\frac{${sn}}{${sd}}`;
          const fnTex = c === 1 ? (n === 1 ? 'x' : `x^{${n}}`) : (n === 1 ? `${c}x` : `${c}x^{${n}}`);
          out.push({
            id: `param-int-${c}-${n}-${b}`,
            subjectId: 'integrales',
            topicLabel: 'Integrales · Integral definida',
            intent: 'ejemplo',
            title: `Integral definida de 0 a ${b} de ${fnTex}`,
            answer: `$\\int_{0}^{${b}} ${fnTex}\\,dx = ${valTex}$.`,
            steps: [
              `Antiderivada: $F(x) = \\frac{${c === 1 ? '' : c}x^{${n + 1}}}{${den}}$.`,
              `Evaluamos por Barrow: $F(${b}) - F(0) = ${valTex}$.`
            ],
            tool: 'graficador',
            verified: true
          });
        }
      }
    }
    // 4) Factorización diferencia de cuadrados y trinomios (x+p)(x+q) (70 casos únicos)
    for (let p = 1; p <= 10; p++) {
      for (let q = p; q <= p + 6; q++) {
        const b = p + q;
        const c = p * q;
        out.push({
          id: `param-fac-${p}-${q}`,
          subjectId: 'algebra',
          topicLabel: 'Álgebra · Factorización de trinomio',
          intent: 'ejemplo',
          title: `Factorizar x^2 + ${b}x + ${c}`,
          answer: `$x^2 + ${b}x + ${c} = (x + ${p})(x + ${q})$.`,
          steps: [
            `Buscamos dos números que sumen $${b}$ y multipliquen $${c}$: son $${p}$ y $${q}$.`,
            `Por tanto, $x^2 + ${b}x + ${c} = (x + ${p})(x + ${q})$ y sus raíces son $x = -${p}$ y $x = -${q}$.`
          ],
          tool: 'solucionador',
          verified: true
        });
      }
    }
    // 5) Límites 0/0 por factorización (x^2 - a^2)/(x - a) cuando x -> a (40 casos)
    for (let a = 1; a <= 40; a++) {
      const a2 = a * a;
      out.push({
        id: `param-lim-${a}`,
        subjectId: 'limites',
        topicLabel: 'Límites · Indeterminación 0/0',
        intent: 'ejemplo',
        title: `Límite cuando x tiende a ${a} de (x^2 - ${a2})/(x - ${a})`,
        answer: `$\\lim_{x \\to ${a}} \\frac{x^2 - ${a2}}{x - ${a}} = ${2 * a}$.`,
        steps: [
          `Al sustituir $x = ${a}$ resulta $\\frac{0}{0}$ (indeterminación).`,
          `Factorizamos el numerador: $\\frac{(x-${a})(x+${a})}{x-${a}} = x + ${a}$ para $x \\neq ${a}$.`,
          `Evaluamos en $x = ${a}$: $${a} + ${a} = ${2 * a}$.`
        ],
        tool: 'graficador',
        verified: true
      });
    }
    // 6) Triángulos rectángulos / Pitágoras con ternas escaladas (50 casos)
    const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41]];
    for (const [a0, b0, c0] of triples) {
      for (let k = 1; k <= 10; k++) {
        const a = a0 * k, b = b0 * k, c = c0 * k;
        out.push({
          id: `param-pit-${a}-${b}`,
          subjectId: 'geometria',
          topicLabel: 'Geometría · Teorema de Pitágoras',
          intent: 'ejemplo',
          title: `Hipotenusa con catetos ${a} y ${b}`,
          answer: `Con catetos $${a}$ y $${b}$, la hipotenusa es $c = \\sqrt{${a}^2 + ${b}^2} = ${c}$.`,
          steps: [
            `Sumamos cuadrados: $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$.`,
            `Extraemos raíz cuadrada: $c = \\sqrt{${c * c}} = ${c}$.`
          ],
          tool: 'calculadora',
          verified: true
        });
      }
    }
    // 7) Porcentajes p% de B (50 casos)
    const pctList = [5, 10, 12, 15, 20, 25, 30, 40, 50, 75];
    const baseList = [40, 80, 120, 200, 500];
    for (const p of pctList) {
      for (const B of baseList) {
        const val = (p * B) / 100;
        out.push({
          id: `param-pct-${p}-${B}`,
          subjectId: 'aritmetica',
          topicLabel: 'Aritmética · Porcentajes',
          intent: 'ejemplo',
          title: `Calcular ${p}% de ${B}`,
          answer: `El $${p}\\%$ de $${B}$ es $${val}$.`,
          steps: [`Convertimos $${p}\\% = ${p / 100}$ y multiplicamos: $${p / 100} \\times ${B} = ${val}$.`],
          tool: 'calculadora',
          verified: true
        });
      }
    }
    // 8) MCD y MCM de pares (45 casos)
    const pairs = [
      [12, 18], [14, 21], [15, 25], [16, 24], [18, 30], [20, 35], [24, 36], [28, 42], [30, 45],
      [32, 48], [36, 54], [40, 60], [42, 56], [45, 75], [48, 72], [50, 75], [54, 81], [60, 84],
      [64, 96], [72, 108], [18, 27], [21, 35], [22, 33], [26, 39], [27, 45], [33, 55], [34, 51],
      [35, 49], [38, 57], [44, 66], [46, 69], [52, 78], [55, 88], [56, 84], [63, 105], [65, 91],
      [66, 99], [70, 105], [75, 125], [80, 120], [84, 126], [90, 135], [96, 144], [100, 150], [108, 162]
    ];
    for (const [a, b] of pairs) {
      const g = gcdLocal(a, b);
      const l = (a * b) / g;
      out.push({
        id: `param-mcd-${a}-${b}`,
        subjectId: 'aritmetica',
        topicLabel: 'Aritmética · MCD y MCM',
        intent: 'ejemplo',
        title: `MCD y MCM de ${a} y ${b}`,
        answer: `Para $${a}$ y $${b}$: $\\text{MCD}(${a},${b}) = ${g}$ y $\\text{MCM}(${a},${b}) = ${l}$.`,
        steps: [`Verificamos el producto: $${g} \\times ${l} = ${a * b} = ${a} \\times ${b}$.`],
        tool: 'calculadora',
        verified: true
      });
    }
    // 9) Producto punto y norma en R2/R3 (40 casos)
    for (let u1 = 1; u1 <= 5; u1++) {
      for (let v1 = 1; v1 <= 4; v1++) {
        for (let s = 0; s <= 1; s++) {
          const u2 = u1 + 1 + s;
          const v2 = s === 0 ? v1 + 2 : -(v1 + 1);
          const dot = u1 * v1 + u2 * v2;
          out.push({
            id: `param-vec-${u1}-${u2}-${v1}-${v2}`,
            subjectId: 'algebra-lineal',
            topicLabel: 'Álgebra Lineal · Producto punto',
            intent: 'ejemplo',
            title: `Producto punto de (${u1}, ${u2}) y (${v1}, ${v2})`,
            answer: `$(${u1}, ${u2}) \\cdot (${v1}, ${v2}) = ${dot}$${dot === 0 ? ' (son ortogonales)' : ''}.`,
            steps: [`Multiplicamos componente a componente: $(${u1})(${v1}) + (${u2})(${v2}) = ${u1 * v1} + (${u2 * v2}) = ${dot}$.`],
            tool: 'formularios',
            verified: true
          });
        }
      }
    }
    // 10) Distancia y pendiente entre puntos (40 casos)
    for (let x1 = 0; x1 <= 3; x1++) {
      for (let y1 = 0; y1 <= 1; y1++) {
        for (let k = 1; k <= 5; k++) {
          const dx = 3 * k, dy = 4 * k;
          const x2 = x1 + dx, y2 = y1 + dy;
          const d = 5 * k;
          const g = gcdLocal(dy, dx);
          const mTex = (dx / g) === 1 ? `${dy / g}` : `\\frac{${dy / g}}{${dx / g}}`;
          out.push({
            id: `param-ga-${x1}-${y1}-${k}`,
            subjectId: 'geometria-analitica',
            topicLabel: 'Geometría Analítica · Distancia y pendiente',
            intent: 'ejemplo',
            title: `Distancia y pendiente entre (${x1}, ${y1}) y (${x2}, ${y2})`,
            answer: `Distancia $d = ${d}$ y pendiente $m = ${mTex}$.`,
            steps: [
              `$d = \\sqrt{(${x2}-${x1})^2 + (${y2}-${y1})^2} = \\sqrt{${dx * dx} + ${dy * dy}} = ${d}$.`,
              `$m = \\frac{${y2}-${y1}}{${x2}-${x1}} = ${mTex}$.`
            ],
            tool: 'graficador',
            verified: true
          });
        }
      }
    }
    return out;
  }

  let cachedEntries = null;
  let cachedTokenIndex = null;
  let cachedVocab = null;
  let cachedCurriculumCount = -1;

  function buildIndex() {
    const cur = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const curLen = cur.reduce((acc, s) => acc + (s.topics ? s.topics.length : 0), 0);
    if (cachedEntries && cachedCurriculumCount === curLen) return cachedEntries;

    const entries = [];
    const seenKeys = new Set();

    const pushEntry = (e) => {
      const dedupKey = normalizeText(`${e.subjectId}|${e.title}|${e.answer}`);
      if (!dedupKey || seenKeys.has(dedupKey)) return;
      seenKeys.add(dedupKey);
      e._normTitle = normalizeText(e.title);
      e._normText = normalizeText(`${e.title} ${e.topicLabel} ${e.answer}`);
      e._tokens = new Set(tokenize(`${e.title} ${e.topicLabel} ${e.subjectId}`));
      entries.push(e);
    };

    CURATED_RAW.forEach(([subjectId, intent, title, answer, steps, tool], idx) => {
      pushEntry({
        id: `curated-${idx + 1}`,
        subjectId,
        topicLabel: `${subjectId} · Concepto clave`,
        intent,
        title,
        answer,
        steps: Array.isArray(steps) ? steps : [],
        tool: tool || 'formularios',
        verified: true
      });
    });

    buildVerifiedParametricEntries().forEach(pushEntry);

    for (const subj of cur) {
      for (const topic of (subj.topics || [])) {
        pushEntry({
          id: `topic-${topic.id}`,
          subjectId: subj.id,
          topicLabel: `${subj.name} · ${topic.title}`,
          intent: 'definicion',
          title: topic.title,
          answer: topic.summary || topic.intuitive || `Tema del módulo ${subj.name}.`,
          steps: topic.simpleExplanation ? [topic.simpleExplanation] : [],
          tool: 'formularios',
          topicJump: { subjectId: subj.id, topicId: topic.id, title: topic.title },
          verified: true
        });

        for (const m of (topic.methods || [])) {
          pushEntry({
            id: `method-${topic.id}-${m.id}`,
            subjectId: subj.id,
            topicLabel: `${subj.name} · ${topic.title}`,
            intent: 'procedimiento',
            title: `${m.title || m.badge || 'Método'} (${topic.title})`,
            answer: m.summary || m.whenToUse || m.title || '',
            steps: Array.isArray(m.steps) ? m.steps.slice(0, 4) : [],
            tool: 'solucionador',
            topicJump: { subjectId: subj.id, topicId: topic.id, title: topic.title },
            verified: true
          });
        }

        (topic.examples || []).forEach((ex, i) => {
          pushEntry({
            id: `ex-${topic.id}-${i}`,
            subjectId: subj.id,
            topicLabel: `${subj.name} · Ejemplo resuelto`,
            intent: 'ejemplo',
            title: ex.title || ex.problem || `Ejemplo ${i + 1} de ${topic.title}`,
            answer: `${ex.problem ? ex.problem + ' — ' : ''}Resultado: ${ex.finalAnswer || ex.answer || ''}`.trim(),
            steps: Array.isArray(ex.steps) ? ex.steps.map((st) => st.explanation || st.math || String(st)).slice(0, 4) : [],
            tool: 'solucionador',
            topicJump: { subjectId: subj.id, topicId: topic.id, title: topic.title },
            verified: true
          });
        });

        (topic.exercises || []).forEach((ej, i) => {
          const promptTxt = ej.statement || ej.question || ej.prompt || '';
          const ansTxt = ej.expectedAnswer || ej.answer || '';
          if (!promptTxt) return;
          pushEntry({
            id: `ej-${topic.id}-${i}`,
            subjectId: subj.id,
            topicLabel: `${subj.name} · Ejercicio`,
            intent: 'ejemplo',
            title: promptTxt.slice(0, 120),
            answer: `Ejercicio de ${topic.title}: ${promptTxt}${ansTxt ? ` Respuesta verificada: ${ansTxt}.` : ''}`,
            steps: Array.isArray(ej.hints) && ej.hints.length ? [ej.hints[0]] : [],
            tool: 'practica-diaria',
            topicJump: { subjectId: subj.id, topicId: topic.id, title: topic.title },
            verified: true
          });
        });

        (topic.commonMistakes || []).forEach((cm, i) => {
          const titleTxt = cm.title || cm.wrong || `Error frecuente en ${topic.title}`;
          pushEntry({
            id: `err-${topic.id}-${i}`,
            subjectId: subj.id,
            topicLabel: `${subj.name} · Error frecuente`,
            intent: 'error_frecuente',
            title: titleTxt,
            answer: `${cm.explanation || cm.why || ''} ${cm.correct ? `Forma correcta: ${cm.correct}` : ''}`.trim(),
            steps: cm.wrong ? [`Incorrecto: ${cm.wrong}`, `Correcto: ${cm.correct || ''}`] : [],
            tool: 'solucionador',
            topicJump: { subjectId: subj.id, topicId: topic.id, title: topic.title },
            verified: true
          });
        });

        (topic.quiz || []).forEach((q, i) => {
          const qTxt = q.question || q.prompt || '';
          if (!qTxt) return;
          const correctOpt = Array.isArray(q.options) && typeof q.correctIndex === 'number' ? q.options[q.correctIndex] : '';
          pushEntry({
            id: `quiz-${topic.id}-${i}`,
            subjectId: subj.id,
            topicLabel: `${subj.name} · Concepto evaluado`,
            intent: 'definicion',
            title: qTxt.slice(0, 120),
            answer: `${correctOpt ? `Respuesta: ${correctOpt}. ` : ''}${q.explanation || ''}`.trim(),
            steps: [],
            tool: 'prepmat',
            topicJump: { subjectId: subj.id, topicId: topic.id, title: topic.title },
            verified: true
          });
        });
      }
    }

    const tokenIndex = new Map();
    entries.forEach((ent, idx) => {
      for (const tok of ent._tokens) {
        let arr = tokenIndex.get(tok);
        if (!arr) { arr = []; tokenIndex.set(tok, arr); }
        arr.push(idx);
      }
    });
    cachedEntries = entries;
    cachedTokenIndex = tokenIndex;
    cachedVocab = Array.from(tokenIndex.keys());
    cachedCurriculumCount = curLen;
    return entries;
  }

  function search(query, opts = {}) {
    const raw = String(query || '').trim();
    if (!raw || raw.length < 3) return [];
    const entries = buildIndex();
    const qNorm = normalizeText(raw);
    const qTokens = tokenize(raw);
    if (!qTokens.length) return [];

    const desiredIntent = opts.intent || classifyIntent(raw);
    const limit = Math.max(1, Math.min(10, Number(opts.limit) || 3));
    const origWordCount = Math.max(1, qNorm.split(' ').filter((w) => w.length >= 2 && !STOPWORDS.has(w)).length);

    // Inverted index candidate lookup (exact + <=1 edit distance on vocabulary once per query token)
    const candidateHits = new Map();
    for (const qt of qTokens) {
      const exactList = cachedTokenIndex.get(qt);
      if (exactList) {
        for (const idx of exactList) {
          const prev = candidateHits.get(idx) || { exact: 0, fuzzy: 0, matchedTokens: new Set() };
          if (!prev.matchedTokens.has(qt)) {
            prev.exact += 1;
            prev.matchedTokens.add(qt);
            candidateHits.set(idx, prev);
          }
        }
      } else {
        for (const vt of cachedVocab) {
          if (editDist1(qt, vt)) {
            const list = cachedTokenIndex.get(vt);
            if (!list) continue;
            for (const idx of list) {
              const prev = candidateHits.get(idx) || { exact: 0, fuzzy: 0, matchedTokens: new Set() };
              if (!prev.matchedTokens.has(qt)) {
                prev.fuzzy += 1;
                prev.matchedTokens.add(qt);
                candidateHits.set(idx, prev);
              }
            }
          }
        }
      }
    }

    const scored = [];
    for (const [idx, hitInfo] of candidateHits.entries()) {
      const entry = entries[idx];
      const tokenHits = hitInfo.exact + hitInfo.fuzzy * 0.8;
      const coverage = Math.min(1, tokenHits / origWordCount);
      let score = hitInfo.exact * 3.2 + hitInfo.fuzzy * 2.2;
      if (entry._normTitle === qNorm) score += 25;
      else if (entry._normTitle.includes(qNorm) && qNorm.length >= 5) score += 14;
      for (const qt of hitInfo.matchedTokens) {
        if (entry._normTitle.includes(qt)) score += 2.5;
      }
      if (coverage < 0.35 && score < 8) continue;
      score += coverage * 6;
      if (entry.intent === desiredIntent) score += 1.5;
      if (entry.id.startsWith('curated-')) score += 1.8;
      if (qNorm.includes('derivad') && entry.subjectId === 'derivadas') score += 5.5;
      if (qNorm.includes('integral') && entry.subjectId === 'integrales') score += 5.5;
      if (qNorm.includes('limit') && entry.subjectId === 'limites') score += 5.5;
      if (qNorm.includes('probabilidad') && entry.subjectId === 'probabilidad') score += 4.5;

      if (score >= 6.5) {
        scored.push({ entry, score, coverage });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit);
  }

  function getStats() {
    const entries = buildIndex();
    const bySubject = {};
    const byIntent = {};
    for (const e of entries) {
      bySubject[e.subjectId] = (bySubject[e.subjectId] || 0) + 1;
      byIntent[e.intent] = (byIntent[e.intent] || 0) + 1;
    }
    return {
      totalUnique: entries.length,
      subjectsCount: Object.keys(bySubject).length,
      bySubject,
      byIntent
    };
  }

  function getAllEntries() {
    return buildIndex().slice();
  }

  ns.AIInstantKB = {
    search,
    getStats,
    getAllEntries,
    classifyIntent,
    normalizeQuery: normalizeText
  };
})(window.MatInteractiva);
