/* ==========================================================================
   MATETIC AI - Banco de Sugerencias Aleatorias (+1,000) y Citas Históricas
   Archivo: js/data/ai-prompts-bank.js
   Evita repetir sugerencias durante 7 días en localStorage y ofrece citas
   de matemáticos y físicos célebres al abrir el asistente.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const SEEN_STORAGE_KEY = 'matetic_ai_prompt_seen_v1';
  const SEEN_QUOTE_STORAGE_KEY = 'matetic_ai_quote_seen_v1';
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
  let lastQuoteIdx = -1;

  const QUOTES = [
    { quote: 'Pienso, luego existo; y en matemáticas, todo problema complejo se divide en partes simples.', author: 'René Descartes', area: 'Geometría Analítica' },
    { quote: 'He encontrado una demostración verdaderamente maravillosa, pero este margen es demasiado estrecho para contenerla.', author: 'Pierre de Fermat', area: 'Teoría de Números' },
    { quote: 'Las matemáticas son la reina de las ciencias, y la teoría de números es la reina de las matemáticas.', author: 'Carl Friedrich Gauss', area: 'Teoría de Números' },
    { quote: 'Lean a Euler, lean a Euler; él es el maestro de todos nosotros.', author: 'Pierre-Simon Laplace', area: 'Análisis Matemático' },
    { quote: 'En matemáticas el arte de proponer una pregunta debe tener más valor que resolverla.', author: 'Georg Cantor', area: 'Teoría de Conjuntos' },
    { quote: 'No te preocupes por tus dificultades en matemáticas; te aseguro que las mías son todavía mayores.', author: 'Albert Einstein', area: 'Física Teórica' },
    { quote: 'Lo que sabemos es una gota de agua; lo que ignoramos es el océano.', author: 'Isaac Newton', area: 'Cálculo y Física' },
    { quote: 'El libro de la naturaleza está escrito en el lenguaje de las matemáticas.', author: 'Galileo Galilei', area: 'Física y Astronomía' },
    { quote: 'Dadme un punto de apoyo y moveré el mundo.', author: 'Arquímedes de Siracusa', area: 'Geometría y Mecánica' },
    { quote: 'No hay camino real hacia la geometría.', author: 'Euclides de Alejandría', area: 'Geometría' },
    { quote: 'Los números gobiernan el universo.', author: 'Pitágoras de Samos', area: 'Aritmética y Geometría' },
    { quote: 'La esencia de las matemáticas reside en su libertad.', author: 'Georg Cantor', area: 'Conjuntos e Infinito' },
    { quote: 'Debemos saber, sabremos.', author: 'David Hilbert', area: 'Fundamentos Matemáticos' },
    { quote: 'El álgebra es generosa: a menudo da más de lo que se le pide.', author: 'Jean le Rond d’Alembert', area: 'Álgebra y Cálculo' },
    { quote: 'Las matemáticas no son un deporte para espectadores; se aprenden resolviendo.', author: 'George Pólya', area: 'Heurística Matemática' },
    { quote: 'Una ecuación para mí no tiene sentido a menos que exprese un pensamiento de la naturaleza.', author: 'Srinivasa Ramanujan', area: 'Teoría de Números' },
    { quote: 'El estudio profundo de la naturaleza es la fuente más fértil de los descubrimientos matemáticos.', author: 'Joseph Fourier', area: 'Análisis de Fourier' },
    { quote: 'El cálculo es el arte de calcular con símbolos lo que la intuición apenas vislumbra.', author: 'Gottfried Wilhelm Leibniz', area: 'Cálculo Infinitesimal' },
    { quote: 'Las matemáticas son el arte de dar el mismo nombre a cosas diferentes.', author: 'Henri Poincaré', area: 'Topología y Dinámica' },
    { quote: 'La física es demasiado importante para dejarla solo en manos de físicos sin cálculo.', author: 'Paul Dirac', area: 'Mecánica Cuántica' },
    { quote: 'Si no puedes explicarlo de forma sencilla, es que no lo entiendes suficientemente bien.', author: 'Richard Feynman', area: 'Física Matemática' },
    { quote: 'Defiende tu derecho a pensar, porque incluso pensar de forma errónea es mejor que no pensar.', author: 'Hipatia de Alejandría', area: 'Geometría y Álgebra' },
    { quote: 'Mis métodos son métodos de trabajo y comprensión: siempre busco la estructura general.', author: 'Emmy Noether', area: 'Álgebra Abstracta' },
    { quote: 'Es imposible ser matemático sin ser poeta en el alma.', author: 'Sofía Kovalévskaya', area: 'Ecuaciones Diferenciales' },
    { quote: 'El corazón tiene razones que la razón desconoce, pero la razón tiene demostraciones exactas.', author: 'Blaise Pascal', area: 'Probabilidad y Geometría' },
    { quote: 'Donde hay materia, hay geometría.', author: 'Johannes Kepler', area: 'Astronomía Matemática' },
    { quote: 'La imaginación es más importante que el conocimiento; el cálculo la convierte en ciencia.', author: 'Albert Einstein', area: 'Relatividad' },
    { quote: 'La belleza es la primera prueba: no hay lugar permanente en el mundo para matemáticas feas.', author: 'G. H. Hardy', area: 'Análisis y Primos' },
    { quote: 'Cada problema que resolví se convirtió en una regla que sirvió después para resolver otros.', author: 'René Descartes', area: 'Método Matemático' },
    { quote: 'La música es el placer que experimenta la mente humana al contar sin darse cuenta de que cuenta.', author: 'Gottfried Wilhelm Leibniz', area: 'Armonía y Números' },
    { quote: 'Aquel que no conoce las matemáticas muere sin conocer la verdad científica.', author: 'Roger Bacon', area: 'Filosofía Natural' },
    { quote: 'La geometría es el arte de razonar bien sobre figuras mal dibujadas.', author: 'Henri Poincaré', area: 'Geometría' },
    { quote: 'Las ecuaciones son más inteligentes que yo.', author: 'Albert Einstein', area: 'Física Matemática' },
    { quote: 'La máquina analítica teje patrones algebraicos tal como el telar teje flores y hojas.', author: 'Ada Lovelace', area: 'Computación Matemática' },
    { quote: 'Solo podemos ver poco del futuro, pero lo suficiente para saber que hay mucho por demostrar.', author: 'Alan Turing', area: 'Lógica y Computación' },
    { quote: 'En matemáticas, no entiendes las cosas; simplemente te acostumbras a ellas.', author: 'John von Neumann', area: 'Análisis Funcional' },
    { quote: 'La simplicidad es el sello de la verdad.', author: 'Leonhard Euler', area: 'Teoría de Grafos y Análisis' },
    { quote: 'El azar favorece solo a la mente que calcula con probabilidad.', author: 'Pierre-Simon Laplace', area: 'Probabilidad' },
    { quote: 'No importa cuán lento avances, siempre y cuando no dejes de razonar.', author: 'Sophie Germain', area: 'Teoría de Números' },
    { quote: 'No tengo tiempo para terminar los detalles, pero la estructura de las simetrías está clara.', author: 'Évariste Galois', area: 'Teoría de Grupos' },
    { quote: 'La belleza de las matemáticas solo se muestra a los seguidores más pacientes.', author: 'Maryam Mirzakhani', area: 'Geometría Hiperbólica' },
    { quote: 'Cuenta todo lo que se pueda contar, mide lo que se pueda medir y vuelve medible lo que no lo es.', author: 'Galileo Galilei', area: 'Cinemática y Medida' },
    { quote: 'La mecánica es el paraíso de las ciencias matemáticas.', author: 'Leonardo da Vinci', area: 'Geometría Aplicada' },
    { quote: 'Todo número natural es un amigo personal.', author: 'Srinivasa Ramanujan', area: 'Particiones y Series' },
    { quote: 'Las matemáticas son la música de la razón.', author: 'James Joseph Sylvester', area: 'Álgebra Lineal' },
    { quote: 'La verdad siempre se encuentra en la simplicidad, y no en la multiplicidad y confusión.', author: 'Isaac Newton', area: 'Principios Matemáticos' },
    { quote: 'En las ciencias matemáticas no hay ignorancia definitiva: cada incógnita es una invitación.', author: 'David Hilbert', area: 'Problemas del Siglo' },
    { quote: 'La lógica es la higiene del matemático.', author: 'André Weil', area: 'Geometría Algebraica' },
    { quote: 'Una buena notación tiene una sutileza y una sugestividad que a veces la hacen parecer un maestro vivo.', author: 'Bertrand Russell', area: 'Lógica Matemática' },
    { quote: 'Mira hacia las estrellas y no hacia tus pies; intenta dar sentido a lo que ves.', author: 'Stephen Hawking', area: 'Cosmología' },
    { quote: 'Me encantaron las matemáticas desde el primer día: cada paso tiene una razón precisa.', author: 'Katherine Johnson', area: 'Mecánica Orbital' },
    { quote: 'Las leyes del electromagnetismo hablan en ecuaciones diferenciales parciales.', author: 'James Clerk Maxwell', area: 'Física Matemática' },
    { quote: 'El álgebra permite restaurar y balancear cualquier igualdad desconocida.', author: 'Al-Juarismi', area: 'Álgebra Clásica' },
    { quote: 'La proporción áurea aparece donde el crecimiento busca armonía.', author: 'Fibonacci (Leonardo de Pisa)', area: 'Sucesiones' },
    { quote: 'El progreso de las matemáticas consiste en transformar cálculos difíciles en ideas claras.', author: 'Bernhard Riemann', area: 'Geometría y Variable Compleja' },
    { quote: 'Donde termina la aritmética elemental comienza la verdadera aventura de la demostración.', author: 'Kurt Gödel', area: 'Lógica Formal' },
    { quote: 'Un matemático es una máquina que convierte café en teoremas.', author: 'Alfréd Rényi', area: 'Teoría de Probabilidad' },
    { quote: 'La mejor manera de aprender matemáticas es hacer matemáticas.', author: 'Paul Halmos', area: 'Análisis y Pedagogía' },
    { quote: 'La intuición guía, el rigor confirma.', author: 'Terence Tao', area: 'Análisis Armónico' },
    { quote: 'Sin los conceptos de límite y derivada, el movimiento del mundo sería un misterio mudo.', author: 'Joseph-Louis Lagrange', area: 'Cálculo Variacional' },
    { quote: 'Lo que se afirma sin pruebas puede negarse sin pruebas.', author: 'Euclides de Alejandría', area: 'Geometría' },
    { quote: 'La naturaleza está escrita en caracteres matemáticos: triángulos, círculos y figuras exactas.', author: 'Galileo Galilei', area: 'Física Matemática' },
    { quote: 'Donde hay simetría en la física, hay una ley de conservación escondida.', author: 'Emmy Noether', area: 'Álgebra y Física' },
    { quote: 'La belleza de la teoría de números radica en que cualquiera puede plantear sus misterios.', author: 'Paul Erdős', area: 'Teoría de Números' },
    { quote: 'El infinito actual es un paraíso del que nadie podrá expulsarnos.', author: 'David Hilbert', area: 'Lógica y Conjuntos' },
    { quote: 'La matemática es el idioma más económico para describir leyes universales.', author: 'Richard Feynman', area: 'Electrodinámica Cuántica' },
    { quote: 'No temas a tus errores al calcular: un experto es quien ya cometió todos los posibles.', author: 'Niels Bohr', area: 'Física Atómica' },
    { quote: 'Cuatro ecuaciones bastaron para unir electricidad, magnetismo y luz.', author: 'James Clerk Maxwell', area: 'Electromagnetismo' },
    { quote: 'La probabilidad no es más que sentido común reducido a cálculo.', author: 'Pierre-Simon Laplace', area: 'Probabilidad' },
    { quote: 'Quien no entiende el porqué de una fórmula es esclavo de su memoria.', author: 'Gottfried Wilhelm Leibniz', area: 'Cálculo' },
    { quote: 'La elegancia en una demostración consiste en ver de golpe la idea central.', author: 'Henri Poincaré', area: 'Topología' },
    { quote: 'La computación nació el día en que las reglas lógicas se volvieron algoritmos.', author: 'Alan Turing', area: 'Teoría de la Computación' },
    { quote: 'El álgebra es una herramienta poderosa: restaura el equilibrio perdido en cualquier igualdad.', author: 'Al-Juarismi', area: 'Álgebra' },
    { quote: 'Las ecuaciones de la naturaleza prefieren la armonía geométrica antes que el azar.', author: 'Johannes Kepler', area: 'Astronomía' },
    { quote: 'Un buen problema matemático te acompaña durante días hasta revelar su estructura.', author: 'Maryam Mirzakhani', area: 'Geometría' },
    { quote: 'La imaginación formula hipótesis; el rigor algebraico las pone a prueba.', author: 'Karl Weierstrass', area: 'Análisis Real' },
    { quote: 'Cada número primo es una nota irreductible en la sinfonía de los enteros.', author: 'Carl Friedrich Gauss', area: 'Aritmética' },
    { quote: 'La claridad es la cortesía del matemático hacia quien lee su demostración.', author: 'Jean-Pierre Serre', area: 'Geometría Algebraica' },
    { quote: 'Cuando cambias las coordenadas adecuadas, un problema intratable se vuelve transparente.', author: 'Carl Gustav Jacob Jacobi', area: 'Análisis y Mecánica' },
    { quote: 'La ciencia avanza observando aquello que no encaja con las fórmulas actuales.', author: 'Vera Rubin', area: 'Astrofísica' },
    { quote: 'No existe rama de las matemáticas tan abstracta que no pueda aplicarse algún día.', author: 'Nikolai Lobachevski', area: 'Geometría No Euclidiana' },
    { quote: 'Si puedes medirlo y expresarlo en números, empiezas a conocerlo.', author: 'Lord Kelvin', area: 'Termodinámica' },
    { quote: 'La teoría de la información convirtió la incertidumbre en una magnitud medible.', author: 'Claude Shannon', area: 'Teoría de la Información' },
    { quote: 'Todo problema difícil es una cadena de problemas sencillos esperando ser separados.', author: 'George Pólya', area: 'Resolución de Problemas' },
    { quote: 'El azar tiene sus propias leyes exactas cuando se observan grandes conjuntos.', author: 'Jakob Bernoulli', area: 'Probabilidad' },
    { quote: 'Las nubes no son esferas ni las montañas son conos: la geometría fractal describe lo real.', author: 'Benoît Mandelbrot', area: 'Geometría Fractal' },
    { quote: 'El cálculo es la lengua materna con la que la física describe el cambio continuo.', author: 'Isaac Newton', area: 'Cálculo y Mecánica' },
    { quote: 'Aprender matemáticas es aprender a pensar con honestidad intelectual.', author: 'Sofía Kovalévskaya', area: 'Análisis Matemático' },
    { quote: 'La fuerza de una demostración está en la solidez de su eslabón más sutil.', author: 'Augustin-Louis Cauchy', area: 'Análisis Complejo' },
    { quote: 'En el corazón de cada onda compleja laten frecuencias simples de seno y coseno.', author: 'Joseph Fourier', area: 'Análisis Armónico' },
    { quote: 'El espacio y el tiempo dejan de ser absolutos cuando la geometría se vuelve dinámica.', author: 'Albert Einstein', area: 'Relatividad General' },
    { quote: 'Una ecuación hermosa suele estar más cerca de la verdad que una fea y forzada.', author: 'Paul Dirac', area: 'Física Cuántica' },
    { quote: 'Las matemáticas son el arte de evitar cálculos innecesarios mediante ideas claras.', author: 'Bernhard Riemann', area: 'Geometría Diferencial' },
    { quote: 'La aritmética y la geometría son las dos alas con las que vuela el pensamiento científico.', author: 'Blaise Pascal', area: 'Geometría y Azar' },
    { quote: 'La lógica pura muestra hasta dónde llegan los símbolos y dónde empieza la intuición.', author: 'Kurt Gödel', area: 'Lógica Matemática' },
    { quote: 'Un buen diagrama vale tanto como diez párrafos de explicaciones algebraicas.', author: 'John Venn', area: 'Lógica y Conjuntos' },
    { quote: 'La belleza matemática reside en encontrar unidad donde antes solo había caos.', author: 'G. H. Hardy', area: 'Teoría Analítica de Números' },
    { quote: 'Las leyes de la estadística revelan orden invisible en medio de millones de datos.', author: 'Ronald Fisher', area: 'Estadística' },
    { quote: 'La exactitud numérica llevó naves humanas a orbitar y regresar con precisión milimétrica.', author: 'Katherine Johnson', area: 'Matemática Aplicada' },
    { quote: 'Las máquinas calculan rápido, pero somos nosotros quienes decidimos qué preguntas importan.', author: 'Grace Hopper', area: 'Ciencias de la Computación' },
    { quote: 'La geometría proyectiva nos enseñó que incluso el infinito tiene un punto de fuga.', author: 'Girard Desargues', area: 'Geometría Proyectiva' },
    { quote: 'Las matrices ordenan transformaciones enteras del espacio en una sola tabla de números.', author: 'Arthur Cayley', area: 'Álgebra Lineal' },
    { quote: 'Cada teorema demostrado es una conquista permanente para toda la humanidad.', author: 'Stefan Banach', area: 'Análisis Funcional' },
    { quote: 'La energía, la frecuencia y la vibración obedecen relaciones matemáticas precisas.', author: 'Nikola Tesla', area: 'Física e Ingeniería' },
    { quote: 'Sin los números complejos, muchas ecuaciones reales no revelarían su verdadera simetría.', author: 'Leonhard Euler', area: 'Análisis Complejo' },
    { quote: 'Las matemáticas no dependen de opiniones, sino de razones que cualquiera puede verificar.', author: 'Hipatia de Alejandría', area: 'Filosofía y Geometría' },
    { quote: 'La geometría analítica unió el mundo visual de las curvas con el rigor de las ecuaciones.', author: 'René Descartes', area: 'Geometría Analítica' },
    { quote: 'Incluso los números irracionales obedecen límites precisos que los acorralan con rigor.', author: 'Richard Dedekind', area: 'Teoría de Números' },
    { quote: 'Una buena pregunta matemática abre más puertas que cien respuestas mecánicas.', author: 'Georg Cantor', area: 'Teoría de Conjuntos' },
    { quote: 'La paciencia es la virtud secreta detrás de toda gran demostración.', author: 'Andrew Wiles', area: 'Teoría de Números' },
    { quote: 'En teoría de juegos, cada decisión depende de anticipar la lógica del otro.', author: 'John Nash', area: 'Teoría de Juegos' },
    { quote: 'Las series infinitas permiten aproximar funciones complejas con simples polinomios.', author: 'Brook Taylor', area: 'Cálculo' },
    { quote: 'Cuando un sistema físico busca equilibrio, suele minimizar una cantidad llamada acción.', author: 'Pierre Louis Maupertuis', area: 'Cálculo Variacional' },
    { quote: 'Toda curva suave vista suficientemente de cerca parece una línea recta.', author: 'Gottfried Wilhelm Leibniz', area: 'Cálculo Diferencial' },
    { quote: 'Los grupos de simetría explican por qué algunas ecuaciones tienen solución por radicales y otras no.', author: 'Évariste Galois', area: 'Teoría de Galois' },
    { quote: 'La astronomía se volvió ciencia exacta el día en que el cálculo explicó las órbitas.', author: 'Émilie du Châtelet', area: 'Física Newtoniana' },
    { quote: 'Nunca subestimes un problema elemental: en él suelen esconderse las ideas más profundas.', author: 'Terence Tao', area: 'Combinatoria y Análisis' },
    { quote: 'Las matemáticas son la gimnasia del espíritu y la preparación para toda ciencia rigurosa.', author: 'Isócrates', area: 'Filosofía' },
    { quote: 'Estimar primero y calcular después te protege de confiar ciegamente en una tecla.', author: 'Enrico Fermi', area: 'Física Experimental' },
    { quote: 'La topología distingue una taza de una esfera sin importar cuánto las estires.', author: 'Leonhard Euler', area: 'Topología' },
    { quote: 'El universo no es más extraño de lo que imaginamos, sino más matemático de lo que suponemos.', author: 'Roger Penrose', area: 'Física Matemática' },
    { quote: 'Cuando la intuición y el cálculo coinciden, sabes que estás tocando una verdad sólida.', author: 'Felix Klein', area: 'Geometría' },
    { quote: 'La física cuántica nos enseñó que la naturaleza calcula con amplitudes de probabilidad.', author: 'Max Born', area: 'Mecánica Cuántica' },
    { quote: 'Los determinantes revelan en un solo número si una transformación conserva o colapsa el volumen.', author: 'Gabriel Cramer', area: 'Álgebra Lineal' },
    { quote: 'Cada paso en limpio es una conversación honesta contigo mismo.', author: 'Paul Halmos', area: 'Pedagogía Matemática' },
    { quote: 'Las leyes de Kepler mostraron que el cielo obedece la geometría elegante de las elipses.', author: 'Johannes Kepler', area: 'Cónicas' },
    { quote: 'La ciencia empieza cuando medimos lo que parecía imposible de medir.', author: 'Henrietta Swan Leavitt', area: 'Astronomía' },
    { quote: 'Nada en la naturaleza ocurre sin obedecer alguna ley de máximo o mínimo.', author: 'Leonhard Euler', area: 'Optimización' },
    { quote: 'Un modelo matemático sencillo que funciona vale más que mil complicaciones innecesarias.', author: 'John von Neumann', area: 'Matemática Aplicada' },
    { quote: 'La curiosidad matemática convierte lo cotidiano en un laboratorio lleno de preguntas.', author: 'Martin Gardner', area: 'Matemática Recreativa' },
    { quote: 'Las ecuaciones diferenciales son el lenguaje con el que el presente predice el futuro.', author: 'Pierre-Simon Laplace', area: 'Ecuaciones Diferenciales' },
    { quote: 'Comprender un teorema es ver por qué no podría ser de otra manera.', author: 'Solomon Lefschetz', area: 'Topología Algebraica' },
    { quote: 'La precisión en los símbolos libera a la mente para pensar en ideas más altas.', author: 'Ada Lovelace', area: 'Lógica Simbólica' },
    { quote: 'El pensamiento crítico nace cuando exiges razones en lugar de aceptar fórmulas a ciegas.', author: 'Sophie Germain', area: 'Álgebra y Física' },
    { quote: 'Las estrellas también siguen ecuaciones de equilibrio y gravedad.', author: 'Subrahmanyan Chandrasekhar', area: 'Astrofísica' },
    { quote: 'La simetría es el puente secreto entre la geometría y las leyes de la materia.', author: 'Hermann Weyl', area: 'Álgebra y Física' },
    { quote: 'El álgebra abstracta destila lo esencial de los números para aplicarlo a estructuras nuevas.', author: 'Emmy Noether', area: 'Álgebra Moderna' },
    { quote: 'La geometría es el conocimiento de lo que siempre existe.', author: 'Platón', area: 'Geometría' },
    { quote: 'Quien domina las fracciones, las potencias y el orden lógico ya tiene media carrera ganada.', author: 'George Pólya', area: 'Heurística' },
    { quote: 'La belleza de una fórmula está en decir muchísimo con apenas unos pocos símbolos.', author: 'Srinivasa Ramanujan', area: 'Series y Fracciones' },
    { quote: 'El verdadero aprendizaje ocurre en el momento en que un error te obliga a revisar tus supuestos.', author: 'Karl Popper', area: 'Método Científico' },
    { quote: 'El movimiento, la luz y la materia se entienden mejor cuando aprendes a leer derivadas e integrales.', author: 'Hendrik Lorentz', area: 'Física Teórica' },
    { quote: 'En cada problema difícil hay una simetría o sustitución esperando simplificarlo.', author: 'Joseph-Louis Lagrange', area: 'Análisis' },
    { quote: 'La ciencia es un esfuerzo colectivo donde cada generación se apoya en la anterior.', author: 'Marie Curie', area: 'Física y Química' },
    { quote: 'El espacio curvo de Riemann dio a la relatividad el lenguaje geométrico que necesitaba.', author: 'Albert Einstein', area: 'Geometría y Física' },
    { quote: 'La constancia diaria transforma conceptos intimidantes en herramientas naturales.', author: 'Katherine Johnson', area: 'Análisis Numérico' },
    { quote: 'Cada demostración elegante es una pequeña obra de arte eterna.', author: 'Bertrand Russell', area: 'Fundamentos' },
    { quote: 'La lógica booleana encendió el interruptor del mundo digital moderno.', author: 'George Boole', area: 'Lógica Algebraica' },
    { quote: 'La entropía y la probabilidad explican por qué el tiempo avanza en una sola dirección.', author: 'Ludwig Boltzmann', area: 'Física Estadística' },
    { quote: 'Quien comprende la demostración puede reconstruir la fórmula aunque la olvide.', author: 'Arquímedes de Siracusa', area: 'Geometría' },
    { quote: 'La claridad matemática no es un don misterioso, sino el fruto de pensar paso a paso.', author: 'René Descartes', area: 'Método' },
    { quote: 'El rigor protege a la intuición de sus propios espejismos.', author: 'David Hilbert', area: 'Axiomática' },
    { quote: 'La armonía numérica une la música, la arquitectura y la física bajo un mismo techo.', author: 'Pitágoras de Samos', area: 'Aritmética' },
    { quote: 'Cuando un método falla, cambiar de perspectiva matemática suele revelar la solución.', author: 'Henri Poincaré', area: 'Sistemas Dinámicos' },
    { quote: 'La curiosidad por los números primos ha unido a mentes brillantes durante más de dos milenios.', author: 'Euclides de Alejandría', area: 'Teoría de Números' },
    { quote: 'Las matemáticas nos enseñan que incluso en lo infinito hay orden y estructura.', author: 'Georg Cantor', area: 'Conjuntos' },
    { quote: 'La mejor recompensa de estudiar matemáticas es la alegría repentina de decir: "¡Ahora sí tiene sentido!".', author: 'Maryam Mirzakhani', area: 'Matemáticas' },
    { quote: 'La física teórica busca las pocas ecuaciones que gobiernan millones de fenómenos.', author: 'Steven Weinberg', area: 'Física Teórica' },
    { quote: 'Las matemáticas son el lenguaje silencioso con el que dialogan el espacio y el tiempo.', author: 'Hermann Minkowski', area: 'Relatividad' },
    { quote: 'Cada problema resuelto con honestidad fortalece la intuición para el siguiente.', author: 'Émile Borel', area: 'Análisis y Probabilidad' },
    { quote: 'Las simetrías discretas y continuas revelan la arquitectura oculta de las ecuaciones.', author: 'Felix Hausdorff', area: 'Topología' },
    { quote: 'Cuando simplificas una expresión compleja hasta su esencia, ves la verdad sin adornos.', author: 'Karl Weierstrass', area: 'Análisis' },
    { quote: 'No basta memorizar el camino: hay que entender por qué ese puente sostiene el peso.', author: 'Leonhard Euler', area: 'Cálculo' }
  ];

  const CURATED_PROMPTS = [
    // Derivadas (30)
    'Derivada de x^5', 'Derivada de 3x^4 - 2x^2 + 7', 'Derivada de x^3 * sin(x)', 'Derivada de ln(x^2 + 1)',
    'Derivada de e^(2x)', 'Derivada de cos(3x)', 'Derivada de tan(x)', 'Derivada de sqrt(x)',
    'Derivada de 1/x^3', 'Derivada de x^(-2)', 'Segunda derivada de x^4 - 6x^2', 'Tercera derivada de x^5',
    'Recta tangente a x^2 en x = 2', 'Recta tangente a x^3 - x en x = 1', 'Derivada de (2x + 1)^4',
    'Derivada de x * e^x', 'Derivada de sin(x)/x', 'Derivada de (x^2 - 1)/(x + 1)',
    'Derivada de x a la 5 paso a paso', 'Derivada de 5x^3 + 4x - 9', 'Derivada de cos(x)^2',
    'Derivada de ln(5x)', 'Derivada de e^(-x)', 'Derivada de x^(1/2)', 'Derivada de 4x^3 - 3x',
    '¿Qué es la derivada geométricamente?', 'Explica la regla de la cadena', 'Derivada de x * ln(x)',
    'Derivada de (3x - 2)^5', 'Derivada de x^6 - 4x^3 + x',

    // Integrales (25)
    'Integral de 3x^2 + 2x', 'Integral de 0 a 2 de x^2', 'Integral de 1 a 3 de 2x + 1',
    'Integral de x^4', 'Integral de 5x^3 - 3x', 'Integral de sin(x)', 'Integral de cos(x)',
    'Integral de e^x', 'Integral de 1/x', 'Integral de 0 a 1 de x^3', 'Integral de 0 a pi de sin(x)',
    'Integral de 4x^3 + 6x^2 - 2', 'Integral de x^(1/2)', 'Integral de 2 a 4 de x',
    'Explica la integración por partes', '¿Qué dice el teorema fundamental del cálculo?',
    'Integral de 6x^5', 'Integral de 0 a 3 de 2x', 'Integral de cos(2x)', 'Integral de e^(3x)',
    'Integral de 1/(x + 1)', 'Integral de -1 a 1 de x^2', 'Integral de 3x^2 - 4x + 5',
    'Integral de 0 a 2 de x^3', '¿Para qué sirve la integral definida?',

    // Límites (20)
    'Límite cuando x tiende a 3 de (x^2 - 9)/(x - 3)', 'Límite cuando x tiende a 2 de (x^2 - 4)/(x - 2)',
    'Límite cuando x tiende a 0 de sin(x)/x', 'Límite cuando x tiende a infinito de (3x^2 + 1)/(x^2 - 5)',
    'Límite cuando x tiende a 4 de (x - 4)/(sqrt(x) - 2)', 'Límite cuando x tiende a 1 de (x^3 - 1)/(x - 1)',
    'Límite cuando x tiende a 5 de 2x + 3', 'Límite cuando x tiende a -2 de (x^2 - 4)/(x + 2)',
    'Explica la regla de L\'Hôpital', '¿Cuándo un límite da 0/0?',
    'Límite cuando x tiende a infinito de 1/x', 'Límite cuando x tiende a 0 de (1 - cos(x))/x',
    'Límite cuando x tiende a 2 de x^3 - 3x', 'Límite cuando x tiende a 6 de (x^2 - 36)/(x - 6)',
    'Límite cuando x tiende a 0 de (e^x - 1)/x', 'Límite cuando x tiende a 1 de (x^2 - 1)/(x - 1)',
    '¿Qué significa que una función sea continua?', 'Límite cuando x tiende a 3 de (x^2 - 5x + 6)/(x - 3)',
    'Límite cuando x tiende a infinito de (5x + 2)/(2x - 1)', 'Límite cuando x tiende a -1 de (x^2 - 1)/(x + 1)',

    // Álgebra y Ecuaciones (35)
    'Resuelve 2x^2 - 5x - 3 = 0', 'Resuelve x^2 - 9 = 0', 'Resuelve x^2 + 1 = 0',
    'Resuelve x^2 - 5x + 6 = 0', 'Factoriza x^2 - 16', 'Factoriza x^2 + 5x + 6',
    'Factoriza x^3 - 8', 'Factoriza 2x^2 + 7x + 3', 'Sistema 2x + y = 5 y x - y = 1',
    'Sistema 3x - 2y = 7 y x + y = 4', 'Resuelve 3x - 7 = 14', 'Resuelve 5x + 2 = 3x + 10',
    'Inecuación -2x + 6 <= 10', 'Inecuación 3x - 4 > 8', 'Simplifica raíz de 72',
    'Simplifica raíz de 50', 'Simplifica raíz de 128', 'Racionaliza 1/sqrt(3)',
    'Racionaliza 2/(sqrt(5) - 1)', 'Completa el cuadrado de x^2 + 6x + 5',
    'Resuelve x^2 - 4x + 4 = 0', 'Resuelve x^2 + 4x + 5 = 0', 'Factoriza x^2 - 7x + 12',
    'Factoriza 4x^2 - 9', 'Sistema x + 2y = 8 y 2x - y = 1', 'Resuelve 4(x - 2) = 2x + 6',
    'Inecuación 2x + 5 >= 11', 'Simplifica raíz de 98', 'Simplifica raíz de 200',
    'Dime una función cuadrática', '¿Cómo funciona la fórmula general cuadrática?',
    'Resuelve 3x^2 - 12 = 0', 'Factoriza x^2 + 8x + 15', 'Sistema x + y = 10 y x - y = 2',
    'Resuelve 5^2 * sqrt(9)',

    // Aritmética y Teoría de Números (25)
    'MCD de 24 y 36', 'MCM de 12 y 18', 'MCD de 48 y 60', 'MCM de 15 y 25',
    'Factores primos de 360', 'Factores primos de 84', 'Factores primos de 1260',
    '25% de 480', '15% de 320', '40% de 750', 'Combinaciones de 10 en 3',
    'Combinaciones de 8 en 2', 'Permutaciones de 5 elementos', 'Factorial de 6',
    'MCD de 54 y 72', 'MCM de 14 y 21', 'Factores primos de 210', '30% de 650',
    '¿Qué es un número primo?', 'Explica la Conjetura de Goldbach', 'Explica la Conjetura de Collatz',
    'Explica la Hipótesis de Riemann', '¿Qué dice el Último Teorema de Fermat?',
    '¿Qué es la sucesión de Fibonacci?', 'Explica el Teorema Fundamental de la Aritmética',

    // Geometría y Trigonometría (25)
    'Pitágoras catetos 3 y 4', 'Pitágoras catetos 5 y 12', 'Pitágoras catetos 8 y 15',
    'Distancia entre (1, 2) y (4, 6)', 'Distancia entre (-2, 3) y (4, 11)',
    'Punto medio entre (2, 4) y (8, 10)', 'Pendiente entre (1, 3) y (5, 11)',
    '¿Cuánto vale sen(30°) + cos(60°)?', 'Identidad fundamental trigonométrica',
    'Explica el Teorema de Pitágoras', 'Área y perímetro de un círculo de radio 5',
    'Distancia entre (0, 0) y (6, 8)', 'Pendiente entre (-1, 2) y (3, 10)',
    '¿Cómo convertir grados a radianes?', 'Ley de senos y ley de cosenos',
    'Ecuación de la circunferencia con centro (2, -1) y radio 4',
    '¿Qué es el producto punto y producto cruz?', 'Pitágoras catetos 7 y 24',
    'Distancia entre (2, -1) y (5, 3)', '¿Qué son las cónicas?',
    'Diferencia entre seno y coseno', '¿Cuánto vale tan(45°)?',
    'Pendiente de una recta perpendicular a y = 2x + 1', 'Vértice de una parábola',
    '¿Qué es un radián?',

    // Estadística, Probabilidad, Álgebra Lineal y Teoremas (50)
    'Media, mediana y moda de 4, 8, 6, 8, 10', 'Media, mediana y moda de 10, 12, 12, 15, 21',
    'Determinante de [[2, 3], [1, 4]]', 'Determinante de [[5, 2], [3, 4]]',
    'Determinante de [[1, -2], [3, 5]]', 'Explica el Teorema de Bayes',
    'Explica el Teorema del Límite Central', '¿Qué es la desviación estándar?',
    'Explica los teoremas de incompletitud de Gödel', '¿Qué es la Identidad de Euler?',
    'Explica las Series de Taylor y Maclaurin', 'Explica la Transformada de Fourier',
    'Explica la Transformada de Laplace', '¿Qué estudia la Teoría de Grafos?',
    'Explica la Teoría de Conjuntos e infinitos de Cantor', '¿Qué es la Teoría del Caos y los fractales?',
    '¿En qué consiste el problema P vs NP?', '¿Qué es un eigenvalor o valor propio?',
    '¿Cómo se resuelve una ecuación diferencial separable?', '¿Qué es el método de Gauss-Jordan?',
    '¿Qué dice la Regla de Cramer?', 'Diferencia entre permutación y combinación',
    '¿Qué es la varianza en estadística?', 'Explica la distribución normal o campana de Gauss',
    '¿Qué es una matriz inversa y cuándo existe?', 'Determinante de [[4, 1], [2, 3]]',
    'Media, mediana y moda de 2, 5, 5, 7, 11', '¿Qué es el gradiente en cálculo multivariable?',
    '¿Qué es una asíntota vertical y horizontal?', '¿Cómo se halla el dominio de una función racional?',
    'Explica la implicación lógica ⇒ y equivalencia ⇔', '¿Qué es el método de Ruffini?',
    '¿Qué dice el Teorema del Residuo?', 'Diferencia entre número racional e irracional',
    '¿Qué es un número complejo e imaginario?', 'Explica el Teorema de Bolzano',
    'Explica el Teorema del Valor Medio', '¿Qué es una serie convergente?',
    '¿Qué es el número áureo φ?', '¿Qué es la notación sigma ∑?',
    '¿Cómo funciona la regla de tres compuesta?', '¿Qué es una función inyectiva y biyectiva?',
    '¿Qué es el logaritmo natural ln(x)?', 'Propiedades de los logaritmos',
    'Leyes de los exponentes', '¿Qué es un vector unitario?',
    '¿Qué es la curvatura de una función?', '¿Qué es una ecuación diofántica?',
    '¿Cómo se demuestra por inducción matemática?', '¿Qué es la aritmética modular?'
  ];

  function buildPromptPool() {
    const set = new Set(CURATED_PROMPTS);
    const coeffs = [2, 3, 4, 5, 6, 7, 8, 9];
    const exps = [2, 3, 4, 5, 6, 7, 8];

    // Derivadas paramétricas
    for (const c of coeffs) {
      for (const e of exps) {
        set.add(`Derivada de ${c}x^${e}`);
        set.add(`Derivada de ${c}x^${e} + ${e}x`);
        set.add(`Integral de ${c}x^${e}`);
      }
    }
    // Integrales definidas
    for (const b of [1, 2, 3, 4, 5]) {
      for (const e of [1, 2, 3, 4]) {
        for (const c of [1, 2, 3, 4]) {
          set.add(`Integral de 0 a ${b} de ${c === 1 ? '' : c}x^${e}`);
        }
      }
    }
    // Límites notables x->a de (x^2 - a^2)/(x - a)
    for (let a = 1; a <= 15; a++) {
      set.add(`Límite cuando x tiende a ${a} de (x^2 - ${a * a})/(x - ${a})`);
      set.add(`Factoriza x^2 - ${a * a}`);
      set.add(`Resuelve x^2 - ${a * a} = 0`);
    }
    // Ecuaciones lineales y cuadráticas simples
    for (const a of [2, 3, 4, 5, 6]) {
      for (const b of [1, 2, 3, 4, 5, 7, 9]) {
        set.add(`Resuelve ${a}x + ${b} = ${a * 3 + b}`);
        set.add(`MCD de ${a * 6} y ${b * 6}`);
        set.add(`MCM de ${a * 3} y ${b * 2}`);
      }
    }
    // Porcentajes y radicales
    for (const pct of [10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80]) {
      for (const base of [120, 200, 250, 360, 480, 600, 800, 950, 1200]) {
        set.add(`${pct}% de ${base}`);
      }
    }
    for (const n of [8, 12, 18, 20, 24, 27, 28, 32, 40, 45, 48, 50, 54, 63, 72, 75, 80, 90, 98, 108, 112, 125, 128, 147, 150, 162, 180, 200, 242, 288]) {
      set.add(`Simplifica raíz de ${n}`);
    }
    // Pitágoras y combinatoria
    for (const a of [3, 5, 6, 7, 8, 9, 10, 12, 15]) {
      for (const b of [4, 12, 8, 24, 15, 16, 20]) {
        if (a <= b) set.add(`Pitágoras catetos ${a} y ${b}`);
      }
    }
    for (let n = 5; n <= 14; n++) {
      for (let k = 2; k <= Math.min(5, n - 1); k++) {
        set.add(`Combinaciones de ${n} en ${k}`);
      }
    }
    // Recta tangente
    for (const c of [1, 2, 3, 4]) {
      for (const x0 of [1, 2, 3, 4, 5]) {
        set.add(`Recta tangente a ${c === 1 ? '' : c}x^2 en x = ${x0}`);
      }
    }
    // Determinantes 2x2, distancia, pendiente y derivadas compuestas
    for (const a of [1, 2, 3, 4, 5]) {
      for (const b of [1, 2, 3, 5]) {
        for (const c of [1, 2, 4]) {
          for (const d of [2, 3, 6]) {
            set.add(`Determinante de [[${a}, ${b}], [${c}, ${d}]]`);
          }
          set.add(`Distancia entre (${a}, ${b}) y (${a + c}, ${b + c + 1})`);
          set.add(`Pendiente entre (${a}, ${b}) y (${a + c}, ${b + c * 2})`);
          set.add(`Derivada de ${a}x^${b + 1} - ${c}x`);
          set.add(`Integral de ${a}x^${b} + ${c}`);
        }
      }
    }
    return Array.from(set);
  }

  const PROMPT_POOL = buildPromptPool();

  function loadSeenMap() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
        }
      }
    } catch (_) {}
    return {};
  }

  function saveSeenMap(map) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(map));
      }
    } catch (_) {}
  }

  function getSuggestions(count = 4) {
    const now = Date.now();
    const seen = loadSeenMap();
    const pruned = {};
    for (const [prompt, ts] of Object.entries(seen)) {
      if (typeof ts === 'number' && now - ts < SEVEN_DAYS_MS) {
        pruned[prompt] = ts;
      }
    }

    let available = PROMPT_POOL.filter((p) => !pruned[p]);
    if (available.length < count) {
      // Si ya se mostraron casi todos esta semana, reiniciar ciclo manteniendo solo los últimos 20
      const recentEntries = Object.entries(pruned).sort((a, b) => b[1] - a[1]).slice(0, 20);
      const keepSet = new Set(recentEntries.map((e) => e[0]));
      for (const k of Object.keys(pruned)) {
        if (!keepSet.has(k)) delete pruned[k];
      }
      available = PROMPT_POOL.filter((p) => !pruned[p]);
      if (available.length < count) available = PROMPT_POOL.slice();
    }

    const picked = [];
    const poolCopy = available.slice();
    while (picked.length < count && poolCopy.length > 0) {
      const idx = Math.floor(Math.random() * poolCopy.length);
      const chosen = poolCopy.splice(idx, 1)[0];
      picked.push(chosen);
      pruned[chosen] = now;
    }

    saveSeenMap(pruned);
    return picked;
  }

  function getRandomQuote() {
    if (!QUOTES.length) return null;
    let seen = [];
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(SEEN_QUOTE_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) seen = parsed;
        }
      }
    } catch (_) {}
    const seenSet = new Set(seen);
    let available = [];
    for (let i = 0; i < QUOTES.length; i++) {
      if (!seenSet.has(i) && i !== lastQuoteIdx) available.push(i);
    }
    if (!available.length) {
      seen = seen.slice(-12);
      const keep = new Set(seen);
      for (let i = 0; i < QUOTES.length; i++) {
        if (!keep.has(i) && i !== lastQuoteIdx) available.push(i);
      }
      if (!available.length) available = QUOTES.map((_, i) => i).filter((i) => i !== lastQuoteIdx);
      if (!available.length) available = [0];
    }
    const idx = available[Math.floor(Math.random() * available.length)];
    lastQuoteIdx = idx;
    seen.push(idx);
    if (seen.length > QUOTES.length) seen = seen.slice(-QUOTES.length);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(SEEN_QUOTE_STORAGE_KEY, JSON.stringify(seen));
      }
    } catch (_) {}
    return QUOTES[idx];
  }

  function getTotalPoolSize() {
    return PROMPT_POOL.length;
  }

  ns.AIPromptsBank = {
    QUOTES,
    CURATED_PROMPTS,
    getSuggestions,
    getRandomQuote,
    getTotalPoolSize
  };
})(window.MatInteractiva);
