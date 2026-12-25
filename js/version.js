/* ==========================================================================
   MATETIC (Matemáticas Interactivas) - Fuente Única de Versión y Metadatos
   Archivo: js/version.js
   Compatible con ventana de navegador (window) y Service Worker (self)
   mediante globalThis. No editar versiones a mano en otros archivos.
   ========================================================================== */

(function (root) {
  'use strict';

  const APP_NAME = 'MateTic';
  const APP_TAGLINE = 'Matemáticas Interactivas';
  const APP_VERSION = '4.2.4';
  const APP_RELEASE_DATE = '2026-12-25';
  const STUDIO_NAME = 'ALPA Studio';
  const STUDIO_MEANING = '';

  const RELEASE_NOTES = [
    {
      version: '4.2.4',
      date: '2026-12-25',
      items: [
        'Rendimiento optimizado a 60 fps: eliminados re-renders globales, blur costoso y lag al cambiar a modo oscuro',
        'Eliminado el acceso promocional de Numerus CAS conservando la Calculadora Científica',
        'Corregidos errores de KaTeX: chips sin LaTeX crudo, vista previa sin doble sen, ecuaciones largas y discontinuidades en integrales definidas',
        'Corregida gráfica de Área Entre Dos Curvas, marcos de logotipos sin recorte y espacios en Inicio, Problemas, PrepMat y Calculadora rápida',
        'Cuaderno Imprimible simplificado con barra de pestañas horizontal, 3 controles esenciales y acordeón de opciones avanzadas',
        'Nuevo logotipo oficial aplicado a la APK y a los íconos de la app, con animación de apertura vectorial (∫π✦) fiel al diseño y optimizada para tablets y pantallas grandes',
        'MateTic AI mejorada con botón directo Estudiar tema para los 54 temas y filtro inteligente en 2 etapas'
      ]
    },
    {
      version: '4.2.3',
      date: '2026-12-20',
      items: [
        'Corregido el marco del emblema en los temas de estudio: ahora mantiene su forma de cuadrado redondeado para que no se recorten los bordes del logotipo',
        'Eliminado el botón redundante Guardar en los encabezados de temas de estudio, manteniendo favoritos exclusivamente en Formularios',
        'MateTic AI: eliminado el botón Detener duplicado dentro de la burbuja de pensamiento (ahora se detiene únicamente desde el botón inferior)',
        'Corregidos todos los controles deslizables Liquid Glider (IA, Cuadernos Imprimibles y Formularios): al pulsar un grupo, los demás permanecen completamente quietos',
        'Restaurado el teclado virtual matemático de MathLive y el botón de tres barras (☰) en todos los campos matemáticos (incluyendo PrepMat y MateTic AI)',
        'Eliminado el tercer botón duplicado de teclado táctil en los campos MathLive para dejar únicamente el botón del teclado y las tres barritas',
        'Verificación completa de precache offline, consistencia de versión y suite matemática'
      ]
    },
    {
      version: '4.2.2',
      date: '2026-12-20',
      items: [
        'Corregida la barra inferior móvil: si cancelas la salida desde un tema de estudio, el botón activo permanece en Estudiar sin cambiar a Inicio',
        'Animación deslizante Liquid Glider estilo PrepMat añadida a la barra inferior móvil, selectores de MateTic AI, Cuadernos Imprimibles y Formularios',
        'PrepMat mejorado: fórmulas y ejemplos en KaTeX/MathLive en los nuevos modos, campo de Respuesta Abierta ampliado y expandible, teclado debajo y sin menú emergente duplicado de cortar/copiar/pegar',
        'Incisos de examen y constructor multi-rama rediseñados con tarjetas interactivas más claras y táctiles',
        'Cuadernos imprimibles, hojas milimétricas y formularios ahora actualizan únicamente la vista previa al cambiar diseños u opciones, sin reiniciar la página ni el scroll',
        'MateTic AI más limpio: eliminado el aviso superior intrusivo de chat en segundo plano (ahora el indicador aparece solo en la lista de conversaciones) y simplificados los emojis de la interfaz',
        'Verificación completa de precache offline, consistencia de versión y suite matemática'
      ]
    },
    {
      version: '4.2.1',
      date: '2026-12-20',
      items: [
        'Eliminado el botón redundante Menú de la barra inferior móvil (ahora 3 accesos limpios: Inicio, Estudiar y PrepMat)',
        'Animación deslizante Liquid Glider estilo PrepMat añadida a los botones de la barra inferior móvil',
        'Nuevo interruptor en Ajustes → Experiencia para activar o desactivar la barra inferior móvil',
        'Corregido el diseño y espaciado del botón y panel 🎯 Filtros para evitar desbordamiento de botones en pantalla',
        'Preferencia mobileBottomNavEnabled persistida de forma retrocompatible en preferencias locales',
        'Actualización incremental consecutiva sobre v4.2.0 sin alterar progreso ni datos guardados',
        'Verificación completa de precache offline, consistencia de versión y suite matemática'
      ]
    },
    {
      version: '4.2.0',
      date: '2026-12-20',
      items: [
        'PrepMat Pro renovado: bandera para marcar reactivos, navegador de preguntas, Matriz Tiempo vs. Precisión, Respuesta Abierta (MathLive), Detecta el Error, Ordena los Pasos, Constructor Multi-Rama y reto Ghost Run',
        'Barra superior con buscador expandido en escritorio, tablet y celular, menú lateral contextual, cabeceras de temas compactas con favorito (★) y transición fluida de filtros/índice sin reinicio de scroll',
        'Notificaciones diarias en Android corregidas: ya no se vuelven a disparar al abrir o usar la aplicación',
        'Cancelación inmediata en MateTic AI al estar pensando o escribiendo, con aviso en vivo si otro chat sigue generando en segundo plano',
        'Práctica Diaria simplificada y Evaluación Diagnóstica ampliada a 12, 20 o 30 reactivos con adaptatividad en vivo y Plan de Estudio por Fases',
        'Pizarrón minimalista Liquid Glass con papel punteado y borrador por bloques/trazos completos optimizado para celular y tablet',
        'Panel de Estadísticas con calendario de actividad (30/90 días), Repaso Espaciado Inteligente y Ajustes con secciones siempre colapsadas al abrir y cerrar'
      ]
    },
    {
      version: '4.1.8',
      date: '2026-12-18',
      items: [
        'Píldora del índice de lección corregida: ahora siempre queda exactamente centrada al bajar (inmune a :hover o toque en móvil)',
        'Se corrigió el desplazamiento hacia la derecha que ocurría al anular translateX(-50%) en pantallas táctiles',
        'Al volver a subir, la pastilla se expande suavemente desde el centro hasta el bloque completo de las 4 pestañas',
        'Los 4 apartados (Teoría, Ejemplos, Problemas y Exámenes) aparecen juntos y legibles sin cortes de palabra',
        'El menú desplegable al tocar la píldora también se abre perfectamente centrado sobre el contenido',
        'Actualización incremental consecutiva respecto a la versión anterior sin saltos adicionales de numeración',
        'Verificación completa de consistencia de versión, recursos offline y pruebas matemáticas'
      ]
    },
    {
      version: '4.1.7',
      date: '2026-12-18',
      items: [
        'Splash inline en el primer fotograma: CSS crítico completo de #app-splash dentro de <head> para pintarse al instante',
        'Nuevo fondo nativo bg_splash_gradient.xml (#0B1C4F, #124CA3, #0097FB, #5C2AAB) aplicado a windowBackground y MainActivity para eliminar el parpadeo negro y azul sólido',
        'WebView transparente en el arranque y splash nativo reducido al mínimo (duración 0 + ocultación en doble rAF)',
        'Se conservaron intactas las curvas, tiempos y separación lateral originales de los símbolos ∫ y π',
        'Restaurado el color de fondo del modo claro/oscuro al quitar el color fijo en html/body del CSS crítico',
        'Índice de lección totalmente fluido (cero reflujo): la barra grande se desplaza con la página y la píldora superior aparece con transición suave',
        'El menú desplegable de apartados se abre flotando sin empujar ni reacomodar el contenido de la lección'
      ]
    },
    {
      version: '4.1.6',
      date: '2026-12-18',
      items: [
        'Animación de apertura nativa (∫π) en Android mediante AnimatedVectorDrawable para verse desde el primer instante',
        'CSS crítico inlineado y degradado unificado en el arranque para evitar saltos entre splash nativo y la app',
        'Índice de lección (Teoría, Ejemplos, Problemas, Exámenes) corregido: ya no corta palabras a la mitad en pantallas pequeñas',
        'Eliminado el bloque vacío del índice al desplazarse: ahora se encoge suavemente en una píldora arriba y se expande al volver',
        'Aviso de reinicio anti-repetición de PrepMat rediseñado como píldora compacta y con mensajes cortos',
        'Historial de exámenes en PrepMat: ahora puedes eliminar exámenes uno por uno o limpiar todo el historial manualmente',
        'Limpieza automática mensual en PrepMat: los registros de exámenes con más de 30 días se eliminan solos'
      ]
    },
    {
      version: '4.1.5',
      date: '2026-12-18',
      items: [
        'Índice de la lección (Teoría, Ejemplos, Problemas, Exámenes) rediseñado: al subir o bajar ya no se expande de golpe ni empuja el contenido',
        'El índice reserva su espacio y aparece/desaparece con un desvanecido suave, sin saltos de pantalla',
        'El menú «Cambiar apartado» ahora se despliega como un panel flotante sobre el contenido',
        'El botón «Reiniciar historial anti-repetición» de PrepMat ahora muestra un aviso con cuántas preguntas se liberaron',
        'Si el banco se agota para un filtro, PrepMat reinicia solo el motor anti-repetición, limpia el historial de vistas y te lo avisa',
        'El aviso de PrepMat es accesible (lector de pantalla) y respeta la opción de reducir animaciones',
        'Se mantienen las correcciones de arranque, notificaciones, Ko-fi y Simulacro Oficial de la versión anterior'
      ]
    },
    {
      version: '4.1.4',
      date: '2026-12-18',
      items: [
        'Arranque más limpio en Android: se eliminó el bloque negro entre el splash y la app, con el mismo azul en tema claro y oscuro',
        'Notificaciones diarias fiables en la APK: se reprograman solas al abrir la app y quedan programadas 14 días con frases variadas',
        'Se añadieron los permisos de alarma exacta y de reinicio para que el aviso llegue aunque la app esté cerrada',
        'Los avisos del sistema ya no muestran código LaTeX crudo y usan un ícono monocromático propio',
        'Aviso de apoyo Ko-fi corregido: entra con animación suave, no gasta el aviso del día si estaba oculto y no aparece sobre el splash, menús ni exámenes',
        'Simulacro Oficial más limpio: se oculta el cambio de tema y el botón Salir pasa a la cabecera superior',
        'En pantallas táctiles se oculta la pista de teclas de PrepMat para dar más espacio al reactivo'
      ]
    },
    {
      version: '4.1.0',
      date: '2026-12-15',
      items: [
        'Nuevo Splash Screen animado (∫π) en 5 fases sin salto ni pantalla gris inicial en Android',
        'Todos los 162 esquemas visuales integrados (54 temas + mapas de métodos) ahora renderizan fórmulas con KaTeX real dentro del diagrama y en el visor ampliado',
        'Eliminados todos los recortes y desbordamientos en títulos, etiquetas y tarjetas de los esquemas visuales en pantallas móviles',
        'Resolución Guiada ampliada de 12 a 21 temas organizados en 5 categorías: Límites, Integrales y Área entre Curvas, Inecuaciones, Exponenciales/Logaritmos, Cónicas, Ley de Senos/Cosenos, Sucesiones, Normal/Binomial y Matrices 2×2',
        'Actualizado el visor Lightbox para conservar tipografía matemática KaTeX en títulos y descripciones al ampliar cualquier diagrama',
        'Verificación automatizada completa de los 54 temas, la suite simbólica y las pruebas de consistencia PWA/offline',
        'Compilación y publicación del paquete Android actualizado (MateTic 4.1.0 APK)'
      ]
    },
    {
      version: '4.0.1',
      date: '2026-12-15',
      items: [
        'Editor matemático ampliable en MateTic AI posicionado limpiamente debajo de la barra superior para poder reducirlo siempre sin quedar cubierto',
        'Teclado matemático visual más compacto y cómodo en pantallas pequeñas',
        'Interfaz de Ajustes más amplia con desplegables cómodos y menos abrumadores',
        'Botones cuadrados de Plan de Estudio ajustados sin desbordes incluso con tipografía Serif',
        'Controles segmentados adaptables en Ajustes (incluyendo Estilo de sonido IA y Tema visual) sin columnas vacías ni recortes',
        'Etiqueta Avanz. en Plan Básico/Medio y títulos de materias alineados en una sola línea sin desbordamientos',
        'Aviso de confirmación antes de salir en la app Android (APK) al presionar retroceder en la pantalla principal',
        'Cuaderno imprimible 100 % en KaTeX, sin desbordamientos y con impresión limpia en blanco',
        'Renderizado matemático KaTeX automático en todos los temas, resúmenes y esquemas visuales (incluyendo Cálculo y los 54 temas)',
        'Aviso permanente semitransparente tras cada respuesta de MateTic AI y aviso dinámico de profundidad y precisión según pensamiento y longitud',
        'Compilación y optimización completa del paquete Android (MateTic 4.0.1 APK)'
      ]
    },
    {
      version: '4.0.0',
      date: '2026-12-15',
      items: [
        'Rediseño visual completo v4: barra superior simplificada sin botón Volver ni índice redundante y menú lateral como navegación principal',
        'Ajustes renovados con acordeón exclusivo (una sección abierta a la vez), tarjetas cuadradas de Plan de Estudio y selector de tema sin desbordes',
        'Modales inferiores (Novedades y Plan de Estudio) ajustados al borde inferior sin espacios vacíos',
        'MateTic AI mejorada: editor matemático ampliable a pantalla casi completa en móvil y selector de modelos más limpio con IA Instantánea predeterminada',
        'Sugerencias iniciales de MateTic AI debajo de la frase célebre, con notación KaTeX legible y cobertura 100 % instantánea',
        'Bienvenida desplegable con animación matemática continua, calculadora rápida sin scroll y cajón lateral deslizante para chats',
        'Compilación y optimización completa de la app para Android (MateTic 4.0.0 APK)'
      ]
    },
    {
      version: '3.4.6',
      date: '2026-12-15',
      items: [
        'Corregidos los desbordamientos en selectores largos de temas (como Sucesiones en Aritmética) y contenido matemático en móvil',
        'Al cambiar entre Teoría, Ejemplos, Problemas y Exámenes desde el índice del tema, la vista regresa automáticamente al inicio del apartado elegido',
        'Corregido el recorte superior en la pantalla completa de MateTic AI, eliminado el breadcrumb superior y reparado el encuadre en escritorio al cerrar los chats',
        'Cajón lateral deslizante para conversaciones anteriores con nuevo ícono minimalista y diálogo de confirmación al reiniciar un chat',
        'Botones de mensajes simplificados a íconos SVG limpios (copiar, repetir y editar) e íconos renovados para el editor de expresiones y la cámara',
        'Sugerencias iniciales de MateTic AI formateadas con KaTeX, respuestas 100 % cubiertas por la IA instantánea sin depender de Qwen y gráficas selectivas',
        'Bienvenida del Panel Principal ahora desplegable con animación matemática continua y fluida, y recorrido guiado corregido en el paso de pestañas'
      ]
    },
    {
      version: '3.4.0',
      date: '2026-12-15',
      items: [
        'Corregido el desplazamiento y la visibilidad completa de todas las categorías dentro de Ajustes en móvil, tablet y escritorio',
        'Corregidos desbordamientos en títulos largos de materias, pestañas de temas, botones de salto de MateTic AI, cabecera del editor matemático y secciones del Panel Principal',
        'Menú lateral simplificado sin logo repetido arriba y con acceso compacto de MateTic AI debajo de Mi Ruta y Diagnóstico; eliminados los botones redundantes de IA en herramientas',
        'Bienvenida de Inicio compactada con símbolos matemáticos animados flotantes y animación suave de la barra superior al desplazarse sin reacomodar el contenido',
        'MateTic AI simplificada: icono estético de conversaciones, selector compacto del modelo activo sin desborde, botón fijo de Ajustes y catálogo de modelos separado por secciones',
        'Calculadora rápida renovada con icono SVG en cabecera y barra desplegable para Historial, Funciones y Científicas sin desplazamiento vertical',
        'IA Instantánea ahora responde fórmulas oficiales de cualquier tema de las 13 materias directamente desde el currículo de MateTic'
      ]
    },
    {
      version: '3.3.0',
      date: '2026-12-15',
      items: [
        'Eliminado el logo duplicado de la cabecera móvil y retirada la barra inferior fija para restaurar el acceso rápido superior original al desplazarse',
        'Restaurado el cuadro morado principal en Inicio integrando el acceso destacado a MateTic AI y conservando el diseño Bento de dos columnas',
        'MateTic AI simplificada sin botones repetidos: selector único de modelos en la barra superior y selector único de estilo, pensamiento y longitud en el compositor',
        'Bordes completamente redondeados y experiencia móvil limpia y compacta en MateTic AI conservando el estudio de dos columnas en horizontal y escritorio',
        'Mapa Mental de Ruta y Diagnóstico adaptado automáticamente a diseño vertical de arriba hacia abajo en pantallas pequeñas para apreciarse completo sin recortes',
        'Corregida la posición de la tarjeta de Ko-fi en móvil para evitar recortes laterales y mantener cero colisiones con el botón flotante de IA',
        'Verificada la integridad completa de la zona congelada, contratos de datos y pruebas automatizadas'
      ]
    },
    {
      version: '3.2.0',
      date: '2026-12-15',
      items: [
        'Rediseño estructural completo de MateTic AI: estudio de 2 columnas en escritorio con barra de chats persistente, catálogo de modelos en 1 toque con tarjetas amplias y barra rápida de preferencias',
        'Botón flotante de MateTic AI restaurado a la esquina inferior derecha con apariencia intacta y sin solapamientos con Ko-fi ni descarga APK',
        'Pantalla principal renovada con hero Bento de 2 columnas (acción principal del día + acceso destacado a MateTic AI) y nueva barra de navegación inferior táctil en móvil',
        'Sistema unificado de botones y controles con área táctil mínima de 44×44 px, jerarquía clara y modo oscuro diseñado con contraste WCAG AA',
        'Calculadora científica optimizada en móvil con cabecera compacta de 1 línea y estudio de 2 columnas en escritorio con historial lateral',
        'Práctica Diaria reorganizada con inicio enfocado de acción única, métricas secundarias serenas y sesión centrada paso a paso',
        'Mapa Conceptual mejorado con barra superior dedicada fuera del lienzo, botón Centrar y panel de detalle sincronizado lateralmente en escritorio'
      ]
    },
    {
      version: '3.1.0',
      date: '2026-12-15',
      items: [
        'Nuevos logotipos oficiales de MateTic y MateTic AI (logo completo exclusivo en menú lateral; estrella aislada y botón flotante redondo inferior izquierdo sin solapamiento con Ko-fi)',
        'Logos minimalistas rediseñados para todas las herramientas y las 13 materias conservando el color distintivo de cada apartado sin desbordamientos',
        'MateTic AI renovado con estrella aislada animada a la izquierda de cada respuesta, bienvenida en cuadrícula 2×2, catálogo con buscador y filtros, historial «Tus conversaciones» con renombrado y streaming fluido',
        'Calculadora rediseñada para móvil con teclado esencial 4×5 ergonómico y cajón desplegable para funciones científicas y memoria',
        'Práctica Diaria y Mapa Conceptual mejorados con barra de inicio inmediato, controles de zoom y vista por niveles sincronizada en móvil',
        'MateTic IA Instantánea ampliada a más de 2,000 entradas únicas verificadas en las 13 materias con sinónimos y tolerancia tipográfica',
        'Ajustes organizados en grupos colapsables y sistema visual unificado en tonos menta e índigo'
      ]
    },
    {
      version: '3.0.6',
      date: '2026-12-13',
      items: [
        'Corregido el borde negro en la vista previa e impresión de todos los imprimibles (formularios, ejercicios a lápiz, solucionario, hojas milimétricas, procedimiento y hojas) cuando está activado el modo oscuro',
        'Forzado el esquema de impresión claro y fondo blanco puro en @page y @media print para que los márgenes de la hoja salgan siempre limpios',
        'Adaptador nativo de impresión en Android actualizado para establecer fondo blanco temporal durante la generación del documento PDF/impresión',
        'Conservados intactos los colores de contraste oscuro en fórmulas KaTeX sobre hojas blancas en cualquier tema',
        'Sincronizadas las reglas dinámicas de tamaño de hoja (Carta, A4 y Oficio) con márgenes blancos limpios',
        'Actualizado el precaché de la aplicación web y las pruebas automáticas de impresión',
        'Disponible como actualización directa desde Ajustes en Android y descarga web'
      ]
    },
    {
      version: '3.0.5',
      date: '2026-12-13',
      items: [
        'Nuevos modelos de IA verdaderamente sin censura para el Modo Libre (Dolphin 3.0 Llama 3.2 3B y Josiefied Qwen2.5 3B Abliterated en español) y eliminación total de contexto matemático al activar el código de desarrollador',
        'Teclado matemático de MateTic AI y MathLive corregido para abrirse siempre por encima de todas las ventanas de estudio',
        'Impresión nativa directa dentro del APK de Android (PrintManager) para cuadernos, ejercicios a lápiz, hojas milimétricas y formularios',
        'Corregido el contraste del texto matemático en Ejercicios a Lápiz al usar modo oscuro, y simplificada la barra dejando únicamente el botón de Imprimir',
        'Descarga directa de MateTic.apk desde la web mediante botón interno sin cambiar de página ni abrir pestañas externas',
        'Nuevo diseño visual en Ajustes para el buscador e instalador de actualizaciones del APK',
        'Borde y estilo unificado en el selector de Longitud de respuesta de MateTic AI (Corta / Media / Larga)'
      ]
    },
    {
      version: '3.0.4',
      date: '2026-12-13',
      items: [
        'APK optimizado y mucho más ligero para Android (solo ARM64 con librerías comprimidas), reduciendo drásticamente el tiempo de descarga y evitando bloqueos al 100 %',
        'Actualizador interno de Android mejorado: seguimiento seguro de redirecciones, archivo temporal .part, verificación de integridad ZIP/APK y apertura confiable del instalador',
        'Indicador claro "Verificando paquete y abriendo instalador..." al llegar al 100 % en Ajustes para evitar pausas silenciosas',
        'Descarga de modelos de MateTic AI blindada ante descargas parciales previas (HTTP 416) o archivos incompletos',
        'Aviso claro "Descarga completa. Cargando modelo en memoria..." mientras el motor local prepara el modelo tras llegar al 100 %',
        'Indicación útil dentro del modal web de descarga sobre el análisis de seguridad del navegador al llegar al 100 %',
        'Mayor estabilidad general al descargar e instalar tanto la app como los modelos sin conexión'
      ]
    },
    {
      version: '3.0.3',
      date: '2026-12-13',
      items: [
        'Descarga directa del archivo MateTic.apk directamente desde la página web sin redirigir ni abrir GitHub',
        'Corregido el aviso de confirmación al borrar chats desde cualquier materia para que siempre aparezca al frente, y corregido el bloqueo de scroll al cerrar el menú lateral en celular',
        'Reparado el sonido "⌨️ Máquina real" en Ajustes y durante las respuestas de la IA con recorte automático y precarga inmediata',
        'Nuevo modelo sin restricciones desde Hugging Face ("MateTic IA Libre") habilitado exclusivamente con el código de desarrollador',
        'MateTic AI conoce el catálogo de materias y herramientas de la app e incluye botones directos "📖 Ir a: <Tema>" para saltar al contenido relacionado',
        'Nuevo buscador e instalador de actualizaciones directo en Ajustes para Android (conectado a GitHub Releases)',
        'Aviso claro sobre compatibilidad en iPhone/iOS y apoyo voluntario en Ko-fi dentro del modal de descarga web'
      ]
    },
    {
      version: '3.0.2',
      date: '2026-12-13',
      items: [
        'Corregido el aviso de confirmación al borrar chats desde cualquier materia para que siempre aparezca al frente, y corregido el bloqueo de scroll al cerrar el menú lateral en celular',
        'Reparado el sonido "⌨️ Máquina real" en Ajustes y durante las respuestas de la IA con recorte automático y precarga inmediata',
        'Nuevo modelo sin restricciones desde Hugging Face ("MateTic IA Libre") habilitado exclusivamente con el código de desarrollador',
        'MateTic AI conoce el catálogo de materias y herramientas de la app e incluye botones directos "📖 Ir a: <Tema>" para saltar al contenido relacionado',
        'Nuevo buscador e instalador de actualizaciones directo en Ajustes para Android (conectado a GitHub Releases)',
        'Soporte nativo en Android para descargar, solicitar permiso de instalación y abrir el instalador del APK actualizado sin salir de la app',
        'En la versión web: botón para descargar el APK oficial arriba del botón de MateTic AI (ocultable) y al fondo del menú lateral, con aviso claro sobre iPhone/iOS y donaciones'
      ]
    },
    {
      version: '3.0.1',
      date: '2026-12-13',
      items: [
        'Menú lateral y Ajustes mucho más fluidos en celular: se eliminaron bloqueos pesados de desplazamiento, difuminados costosos en la barra móvil y animaciones en cascada al abrir',
        'Chats en vivo persistentes en MateTic AI: si cierras el chat mientras responde, la conversación se guarda y puedes volver a abrirla para ver la respuesta en curso',
        'Historial completo con fotos en alta calidad: tus chats conservan mensajes y fotografías adjuntas, puedes tocar cualquier imagen para inspeccionarla con zoom y hay aviso de confirmación antes de borrar chats',
        'Cámara directa o galería al pulsar 📷 en MateTic AI, además de selector de Longitud de respuesta (Corta, Media o Larga) y corrección real del Modo IA Libre de desarrollador',
        'Sonido de máquina de escribir más suave y nueva opción en Ajustes para elegir entre clic suave o tecla real de máquina de escribir mecánica',
        'Teclado matemático de la IA optimizado en pantallas anchas y largas con cuadrícula equilibrada y cabecera fija',
        'Notificaciones de prueba inmediatas sin salir de Ajustes y más de 200 frases célebres/ingeniosas junto con más de 160 citas históricas en la bienvenida de MateTic AI'
      ]
    },
    {
      version: '3.0.0',
      date: '2026-12-13',
      items: [
        'Optimización general de rendimiento: aceleración por hardware en Android, más hilos CPU para los modelos de IA y apertura fluida de Ajustes y Novedades sin difuminado pesado ni huecos inferiores',
        'MateTic IA Instantánea ampliada a los 54 temas de las 13 materias (cálculo, álgebra, factorizaciones, matrices y más) y corrección de filtros para no rechazar operaciones básicas como porcentajes o aritmética sencilla',
        'Teclado matemático visual del chat mucho más amplio y cómodo para escribir, además de texto de bienvenida, citas célebres y chips de sugerencias más grandes y legibles',
        'Vibración mínima táctil y sonido suave tipo máquina de escribir mientras responde MateTic AI (ambos desactivables desde Ajustes)',
        'Notificaciones en Android reparadas con permiso oficial POST_NOTIFICATIONS y envío nativo real, simplificando Ajustes a activar/desactivar y elegir hora sin desbordes',
        'Nuevo código de desarrollador para activar el Modo IA Libre (consultas fuera de matemáticas) con botón en Ajustes para volver a bloquearlo cuando quieras',
        'Publicación de versión mayor 3.0.0 lista para GitHub Releases y descarga oficial del APK'
      ]
    },
    {
      version: '2.30.0',
      date: '2026-12-13',
      items: [
        'Menú de Chats guardados en MateTic AI: cada conversación se guarda localmente en tu dispositivo con su tamaño y opción para borrar uno o todos los chats cuando necesites espacio',
        'Botón Detener real (■) mientras la IA está escribiendo para interrumpir la respuesta al instante conservando lo ya generado',
        'Nombres sencillos para los modelos (MateTic IA Ligera, Media, Cálculo y Álgebra, Razonamiento, Avanzada y Visión de Imágenes Activada) con botón ! para ver en qué modelo base se apoyan',
        'El modelo activo ya no se desactiva al abrir el selector de fotos ni al cambiar brevemente de aplicación (permanece listo hasta 10 min en segundo plano)',
        'Bienvenida de MateTic AI renovada con logo animado más grande, citas célebres de matemáticos y físicos (Descartes, Fermat, Gauss, Euler, Noether, Einstein…) y +1,000 preguntas aleatorias que no se repiten durante 7 días',
        'Primer aviso de privacidad mostrado una sola vez (con explicación clara sobre almacenamiento local), guía de MateTic AI movida a Ajustes y recorrido guiado actualizado con las nuevas funciones',
        'Botones circulares del chat sin estiramientos en móvil, teclado matemático fijo sin saltos de scroll al escribir y ajuste del aviso de novedades en pantalla completa'
      ]
    },
    {
      version: '2.29.0',
      date: '2026-12-13',
      items: [
        'Análisis offline de imágenes y fotos en MateTic AI mediante ML Kit OCR (botón 📷) para extraer ecuaciones de cuadernos, libros o capturas y resolverlas sin internet',
        'Renderizado visual KaTeX corregido en respuestas de IA: colapsa bloques $$...$$ multilínea y limpia código crudo de LaTeX/MATLAB o etiquetas <think>',
        'Interfaz minimalista estilo ChatGPT/Gemini/Claude: barra superior limpia, tarjeta única de escritura abajo con ∑, 📷 y un solo botón compacto de opciones',
        'Pestañas emergentes (popovers) para modelos, ayuda, opciones y teclado matemático: se cierran automáticamente al tocar fuera y nunca se superponen entre sí',
        'Nuevo catálogo de 5 modelos locales especializados (Qwen2.5 0.5B/1.5B/3B, Qwen2.5-Math 1.5B y DeepSeek-R1-Distill 1.5B) + aviso rápido para activar un modelo ya descargado',
        'Acciones en las preguntas del usuario dentro del chat: copiar, repetir o editar cualquier consulta enviada (incluyendo imágenes)',
        'Teclado matemático desplazable sin desbordes ni botones estirados, y menú lateral optimizado sin lag de difuminado'
      ]
    },
    {
      version: '2.28.0',
      date: '2026-12-13',
      items: [
        'Rediseño de MateTic AI estilo Google Gemini: barra superior fija con selector de modelo, hilo central limpio e inferior fijo con barra de escritura y botón ∑',
        'Chat limpio al abrir MateTic AI: ya no arrastra contexto residual de temas anteriores como Números Reales',
        'Corrección del bloque negro en Android al abrir el teclado virtual mediante adjustResize y cálculo exacto de insets',
        'Grounding híbrido CAS + Enciclopedia + Qwen: el motor matemático entrega referencias verificadas al modelo local para evitar invenciones',
        'Ampliación de la enciclopedia matemática con 14 nuevas teorías y teoremas célebres (Gödel, Fermat, Goldbach, Collatz, Fourier, Laplace, Grafos, Cantor, Caos/Fractales, P vs NP, Función Cuadrática y más)',
        'Selector de modelos mejorado con opción directa de Motor Matemático Local (0 MB) y opciones avanzadas .gguf separadas de la vista principal',
        'Física suave de apertura de burbujas, control de esfuerzo (Rápido / Equilibrado / Profundo) y apertura sin salto automático de teclado'
      ]
    },
    {
      version: '2.27.0',
      date: '2026-12-13',
      items: [
        'Corrección de pantalla en Android: la app respeta la barra de notificaciones y cámara para evitar traslapes, y el botón flotante de la IA queda fijo abajo a la derecha',
        'Interfaz de MateTic AI rediseñada estilo ChatGPT/Gemini: selector de modelo arriba, guía automática de primera vez, indicador «Pensando…», streaming en vivo y botones Copiar y Profundizar',
        'Respuestas de Qwen limpias en español con fórmulas KaTeX nítidas (sin JSON crudo ni mensajes duplicados) y soporte para importar modelos .gguf locales en Android',
        'Enciclopedia matemática local y seguimientos conversacionales: ahora entiende preguntas como «Hipótesis de Riemann», «Recta tangente», «5^2\\sqrt9» (75) y «Resuelve el mensaje anterior»',
        'Mini-gráficas interactivas dentro de las burbujas del chat al resolver derivadas, funciones, tangentes o integrales definidas',
        'Nuevo diseño del panel de inicio morado, botón lateral de MateTic AI sin desfase, compositor limpio sin huecos vacíos y botón «Ocultar» del teclado matemático fijo dentro de la pantalla',
        'Opciones matemáticas de diagnóstico y exámenes ajustadas en celulares para evitar desbordamientos laterales'
      ]
    },
    {
      version: '2.26.0',
      date: '2026-12-13',
      items: [
        'Motor nativo llama.cpp integrado en el APK de Android: ya puedes descargar, instalar y activar modelos Qwen2.5 (0.5B, 1.5B o 3B) sin internet desde «🧠 Modelos»',
        'Nuevo selector de esfuerzo en MateTic AI (⚡ Rápido, ⚖️ Equilibrado, 🧠 Profundo) para elegir entre respuestas veloces o máximo detalle según tu equipo',
        'Motor matemático local ampliado: derivadas de 1.º a 3.º orden y recta tangente, integrales indefinidas y definidas, y límites con indeterminaciones 0/0',
        'Resolución paso a paso de sistemas de ecuaciones 2×2, inecuaciones lineales con intervalo y ecuaciones cuadráticas con raíces reales y complejas',
        'Soporte para simplificación de radicales, MCD, MCM, factores primos, porcentajes, factoriales, combinatoria y determinantes 2×2',
        'Cálculos de geometría y estadística en el chat: Teorema de Pitágoras, distancia, punto medio, pendiente, media, mediana, moda y desviación estándar',
        'Compatibilidad ampliada con lenguaje natural en español (números cardinales, exponentes negativos y fracciones verbales)'
      ]
    },
    {
      version: '2.25.0',
      date: '2026-12-13',
      items: [
        'Primera versión empaquetada como aplicación Android (APK) que funciona sin conexión y sin referencias a páginas web instalables',
        'MateTic AI ahora entiende texto natural: “derivada de x a la 5”, “x al cuadrado más 3x” o “seno de x” se interpretan correctamente',
        'La derivada de x a la n (exponente simbólico) se resuelve con la regla de la potencia y una explicación clara',
        'Si MateTic AI no logra leer una función, lo dice con claridad y te enseña cómo escribirla en lugar de responder con temas sin relación',
        'Aviso en la versión web: la IA completa funciona instalando la app en el dispositivo, ya que una página web no puede ejecutar el modelo',
        'Aviso específico para iPhone y iPad: todavía no existe versión de MateTic para iOS, por lo que solo está disponible el tutor básico',
        'Textos de privacidad y ajustes más claros, sin menciones a instalación de páginas web dentro de la aplicación nativa'
      ]
    },
    {
      version: '2.24.0',
      date: '2026-12-13',
      items: [
        'MateTic AI rediseñado: eliminados botones repetitivos, más espacio para leer mensajes y respuestas, y nuevo menú dedicado al abrirlo desde la barra lateral',
        'Botón circular flotante de MateTic AI disponible abajo a la derecha en todos los tamaños de pantalla (y desactivable en Ajustes)',
        'Eliminado el botón de IA de la barra superior para mantener una cabecera más limpia en celular y escritorio',
        'Modo Examen Oficial en PrepMat: bloquea barra lateral, buscador y MateTic AI durante simulacros oficiales, dejando solo Salir y la Calculadora adaptada',
        'Mapa Mental interactivo en Mi Ruta y Diagnóstico: toca cualquier bloque para ver la información completa y acceder directo a Teoría, Fórmulas o Práctica',
        'Corrección de pestañas encimadas (Teoría, Ejemplos, Problemas, Exámenes) y del modal de selección de reactivos en pantallas pequeñas',
        'Bloques más compactos en Práctica Diaria en celular y ajuste integral sin desbordamientos para iPhone 16 y teléfonos convencionales'
      ]
    },
    {
      version: '2.23.0',
      date: '2026-12-13',
      items: [
        'Flechas y deslizable del teclado matemático centrados sin traslape sobre las pestañas activas',
        'Animación suave de retorno al volver a subir hasta la barra de apartados de cada tema',
        'MateTic AI con alcance y capacidades explícitas: responde honestamente cuando no puede resolver algo directamente y sugiere la herramienta ideal',
        'Mi Ruta y Diagnóstico renovado como evaluación general con Mapa Mental visual de prerrequisitos y recomendaciones específicas',
        'Logros de Práctica Diaria reubicados a ancho completo debajo del panel principal para equilibrar pantallas largas',
        'PrepMat con evaluaciones de 10, 15, 30 y hasta 45 reactivos',
        'Simulacros temáticos de PrepMat con selector interactivo de 25, 30 o 40 reactivos al iniciar'
      ]
    },
    {
      version: '2.22.0',
      date: '2026-12-13',
      items: [
        'Evaluación diagnóstica inicial opcional al abrir MateTic y nueva sección Mi Ruta y Diagnóstico en el menú lateral y Panel Principal',
        'PrepMat renovado con 7 simulacros temáticos (Ingeniería, Pensamiento Matemático, Enunciado, Cálculo, Geometría, Desafío Universitario y Relámpago) sin nombres de instituciones',
        'Buscador global reparado y mejorado: respuesta inmediata al escribir, navegación con flechas y Enter, soporte para símbolos matemáticos y vista móvil estable',
        'Chat de MateTic AI más limpio y claro, con teclado matemático simplificado (botón único Usar en chat y vista previa del texto convertido)',
        'Animación fluida del deslizable de categorías en el teclado matemático visual al cambiar entre pestañas',
        'Corrección de botones desbordados y títulos de logros en Práctica Diaria',
        'Ícono limpio en el menú lateral reservando el emblema ilustrado para la vista de Práctica Diaria'
      ]
    },
    {
      version: '2.21.0',
      date: '2026-12-13',
      items: [
        'PrepMat Pro: simulacros por examen (UNAM, IPN, EXANI-II, PAA/SAT y Olimpiada) con tiempo oficial',
        'Modo contrarreloj por reactivo o por examen completo con indicador de ritmo promedio',
        'Diagnóstico adaptativo inicial de 12 reactivos con ajuste dinámico de dificultad y ruta de estudio personalizada',
        'Banco de errores de examen con repaso espaciado y acceso directo a Hojas de Fórmulas, Solucionador y MateTic AI',
        'Notificaciones matutinas ampliadas a 90 frases célebres de científicos y humor matemático (sin micro-retos)',
        'Chat de MateTic AI rediseñado con teclado matemático visual integrado, vista previa en vivo y conversión a texto',
        'Botón flotante circular de MateTic AI en la parte inferior disponible al instalar la app y desactivable en Ajustes'
      ]
    },
    {
      version: '2.20.0',
      date: '2026-12-13',
      items: [
        'Pestaña comprimible y extraíble al desplazarse en los 4 apartados de cada tema para mantener libre la lectura',
        'Botón global y contextual de MateTic AI en toda la aplicación con panel interactivo y aviso claro de funcionamiento',
        'Buscador inteligente capaz de inferir temas y herramientas desde frases naturales, fragmentos y errores tipográficos',
        'Emblemas SVG ilustrados en Práctica Diaria (sin fuego), PrepMat, Editor, Graficador, Calculadora, Solucionador, Formularios y Cuaderno',
        'Más diagramas visuales explicativos en la teoría de los 54 temas incluyendo mapa de métodos visible al estudiar',
        'Aviso legal más estricto (secciones 7 y 8 para IA e integridad académica) y notificaciones matutinas con frases célebres de matemáticos y físicos',
        'Corrección de botones desbordados en Práctica Diaria y optimización integral para empaquetado fluido en móvil y PWA'
      ]
    },
    {
      version: '2.19.0',
      date: '2026-12-13',
      items: [
        'Nuevo sistema de micro-fondos de lectura ("Zero Floating Text") en el índice de materias, filtros de práctica, pie de lección, títulos del menú lateral, ajustes y encabezados de PrepMat',
        'Separación visual clara de los 4 apartados de cada tema (Teoría, Ejemplos, Problemas y Exámenes) con barra fija al desplazarse, color propio por sección, 2×2 en celular y 4 columnas en tablet',
        'Práctica Diaria renovada con corazones grandes y protagonistas, contador de vidas, tarjeta de problema destacada con borde de acento y vista en 2 columnas para tablet',
        'Experiencia diferenciada entre celular y tablet: botones táctiles más grandes (50–52 px) en celular, y mayor información simultánea en tablet (2 columnas, Racha y XP visibles en cabecera y menú lateral deslizable hasta 1024 px)',
        'Corrección de detalles de interfaz: el selector de Planes de Estudio siempre abre mostrando su cabecera arriba, aviso de Ko-fi más compacto en celular, pluralización exacta ("1 tema") y conteo dinámico en el recorrido de bienvenida',
        'Arquitectura base de MateTic AI (100 % local y solo matemáticas) con filtro anti-jailbreak y fuera de dominio, constructor de contexto curricular, orquestador híbrido con motor determinista sin conexión y puente nativo opcional',
        'Suite de pruebas automatizadas y verificación visual en claro y oscuro desde celular (360 px) hasta tablet y escritorio (1280 px) con 0 desbordes horizontales'
      ]
    },
    {
      version: '2.18.0',
      date: '2026-12-10',
      items: [
        'Menú ☰ de los campos matemáticos corregido: ahora abre con un solo toque suave (sin mantener presionado ni trabarse), en español (Cortar, Copiar, Pegar, Seleccionar todo y Limpiar) y sin ocultar la barra superior',
        'Botón «Imprimir 30 ejercicios a lápiz» restaurado en Práctica para las 13 materias y 54 temas, con selector de temas normalizado en el Cuaderno imprimible y aviso claro cuando la impresión nativa no está disponible',
        'Verificación y corrección de botones en herramientas: «Copiar» con respaldo robusto y «∑ Editor» precargando la fórmula seleccionada desde Formularios, además de cierre limpio de Ajustes al reportar un problema',
        'Rediseño de vitrina de logros en tablets en horizontal (1024px–1366px): ahora abarca todo el ancho en cuadrícula exacta de 3 columnas (33 insignias en 11 filas sin huecos ni tarjetas huérfanas)',
        'Acomodo equilibrado para tablets grandes en horizontal en Práctica Diaria, Graficador, Calculadora, Evaluación, Cuaderno, cabecera superior y modal de Ajustes, manteniendo intacto el diseño en celular',
        'Mensaje de MateTic AI actualizado en español: Inteligencia Artificial ejecutada 100 % de manera local en el dispositivo de cada usuario, sin depender de servidores externos',
        'Optimizaciones internas de rendimiento GPU y CPU sin cambios visuales: desplazamiento fluido en hilo compositor GPU, canvases más eficientes, caché LRU en el motor matemático y eliminación de reflows innecesarios'
      ]
    },
    {
      version: '2.17.0',
      date: '2026-12-10',
      items: [
        'Desplazamiento con el dedo totalmente desbloqueado en los diagramas ampliados, en el selector de Planes de Estudio y en el modal de MateTic AI (corregido el bloqueo táctil global en Android y móvil)',
        'Zoom táctil con dos dedos (pellizco de 100 % a 300 %) directo sobre los diagramas ampliados, conservando el paneo libre y fluido con un dedo',
        'Menú lateral comprimido y más ordenado: el pie lateral agrupa «Ajustes» y «Apoyar» en una fila compacta para dar mayor espacio a las materias',
        '«Reportar un problema» trasladado dentro de Configuración (sección Aplicación) junto a Legal y privacidad, manteniendo el envío y respaldo sin conexión',
        'Nuevo diseño llamativo para MateTic AI (Artificial Intelligence) con emblema azul de estrella luminosa e invitación voluntaria a impulsar el proyecto en Ko-fi',
        'Corrección de contraste en el botón «✕ Cerrar» del selector de Planes de Estudio para máxima legibilidad en modo claro y modo oscuro',
        'Ajuste de tamaños, saltos de línea y separación en el modo «Botones compactos» para evitar cualquier solapamiento entre botones en móvil'
      ]
    },
    {
      version: '2.16.0',
      date: '2026-12-10',
      items: [
        'Navegación táctil directa en diagramas ampliados: ahora puedes deslizar con el dedo en cualquier dirección sin usar la barra inferior',
        'Visor ampliado de diagramas sin recorte en el borde izquierdo al abrir o hacer zoom, con arrastre suave con ratón en escritorio',
        'Restauración exacta de tu posición de lectura al cerrar diagramas ampliados y modales sin saltos inesperados',
        'Desplazamiento fluido corregido en el modal de Plan de Estudio para acceder a todas las opciones en pantallas pequeñas',
        'Desplazamiento táctil mejorado hasta la parte inferior del menú lateral móvil respetando el área segura de pantalla',
        'Alineación limpia en móvil para los filtros de dificultad (cuadrícula 2×2), tipo de ejercicio y barra de filtros en Práctica',
        'Nuevo botón ✨ MateTic IA (Próximamente) en el menú lateral izquierdo con información del futuro tutor con IA para todas las materias e invitación voluntaria a apoyar en Ko-fi'
      ]
    },
    {
      version: '2.15.0',
      date: '2026-12-10',
      items: [
        'Bloqueo completo del scroll de fondo al ampliar imágenes y diagramas en el visor de teoría, restaurando automáticamente tu posición exacta al cerrar',
        'Nueva opción «Botones compactos» en Configuración (desactivada por defecto) para acortar botones como «Más sencillo» y reducir controles de estudio cuando prefieras una vista más condensada',
        'Tres Planes de Estudio elegibles al iniciar por primera vez o en cualquier momento desde el Panel Principal y Configuración sin perder tu progreso',
        'Plan Básico (Cálculo Esencial: 8 materias, 23 temas), Plan Medio (Cálculo Completo: 11 materias, 41 temas) y Plan Avanzado (Ruta Integral Completa: 13 materias, 54 temas con Multivariable, Series, EDO, Álgebra Lineal y Probabilidad)',
        'Cuatro Sistemas de Índice seleccionables para navegar tu plan de estudio: Ruta guiada, Por módulos, Temario numerado y Lista compacta',
        'Barra lateral y selector de temas sincronizados con tu Plan de Estudio activo, con acceso opcional a temas avanzados adicionales en cada materia',
        'Preferencias de plan de estudio, modo de índice y botones compactos guardadas localmente y compatibles con uso 100 % sin conexión (PWA)'
      ]
    },
    {
      version: '2.14.0',
      date: '2026-12-10',
      items: [
        'Botones unificados y más táctiles en toda la app: bordes nítidos, elevación sutil y respuesta visual consistente al pulsar',
        'Tarjetas de modalidad y «Opciones avanzadas» en Práctica Diaria rediseñadas con indicador explícito (Seleccionado ✓ / Elegir →) y flecha desplegable clara',
        'Meta diaria con compromiso semanal (7 días): aviso previo de confirmación antes de fijarla y bloqueo automático durante una semana ocultando los botones hasta cumplirse los 7 días',
        'Cuadrícula simétrica de 4 botones para elegir la meta diaria (2×2 en móvil y 4 columnas en escritorio) sin desbordes',
        'Catálogo ampliado a 33 logros (+17 nuevos) que premian sesiones perfectas, repaso de errores, rachas, hitos de XP, combos y cobertura de las 13 materias',
        'Nuevo panel colapsable «🏆 Logros de Práctica Diaria» integrado directamente en Práctica Diaria con contador y barra de progreso',
        'Diagramas y gráficas explicativas más grandes y legibles en móvil, con botones compactos y visor ampliable interactivo (🔍 Ampliar) al tocar cualquier figura de teoría'
      ]
    },
    {
      version: '2.13.0',
      date: '2026-12-10',
      items: [
        'Rediseño visual y navegación más limpia: menos botones repetidos en el panel principal y lecciones, encabezado optimizado y paneles de preparación compactos por defecto',
        'Menús desplegables y acordeones con centrado suave automático al abrir y restauración limpia de la vista al cerrar',
        'Fórmulas matemáticas optimizadas en celular y escritorio: ecuaciones cortas intactas, fórmulas largas con saltos limpios en operadores sin cortes y texto en español sin guiones automáticos incómodos',
        'Diagramas y gráficas vectoriales explicativas integradas directamente en la teoría de los 54 temas (adaptadas a modo claro, modo oscuro e impresión)',
        'PrepMat completado al 100 % con las 13 ramas matemáticas de la app (Notación Matemática, Límites, Cálculo Avanzado y Probabilidad), +52 ejercicios curados nuevos (26 problemas aplicados y 26 ejercicios matemáticos) y +52 generadores paramétricos',
        'Corregido el botón «No volver a mostrar avisos» en las novedades de actualización: ahora guarda correctamente tu preferencia entre recargas y se puede activar o desactivar libremente desde Ajustes',
        'Nuevo recordatorio diario opcional de apoyo voluntario en Ko-fi con un mensaje distinto para cada día de la semana (máximo una vez al día) y control para activarlo o desactivarlo desde Ajustes'
      ]
    },
    {
      version: '2.12.2',
      date: '2026-12-08',
      items: [
        'Nuevo diseño «Sin marco (solo líneas)» en Hojas para Imprimir para obtener puras líneas o cuadrícula de borde a borde sin recuadro exterior',
        'Cobertura al ras de la hoja en Carta, A4 y Oficio con margen mínimo de 3.5 mm y altura adaptable automática (99.5vh) al papel físico seleccionado en la impresora',
        'Corrección del espacio blanco sobrante en la vista preliminar de impresión en Android cuando el sistema cambia entre Carta y A4',
        'SVG vectorial ajustado para llenar el 100 % del área imprimible sin recortes ni páginas en blanco al imprimir una o varias copias',
        'Encabezado compacto de Nombre y Fecha alineado con el ancho completo de las líneas',
        'Compatible con los 3 tipos de hoja (con raya, cuadro pequeño y cuadro grande) y los 8 colores incluyendo Negro Clásico',
        'Pruebas unitarias y verificación PDF en Carta, A4 y Oficio actualizadas'
      ]
    },
    {
      version: '2.12.1',
      date: '2026-12-08',
      items: [
        'Cobertura completa en la impresión de Hojas para Imprimir: margen mínimo de 4 mm para eliminar el marco blanco excesivo en Carta, A4 y Oficio',
        'Cuadrícula y rayado vectorial extendidos de borde a borde dentro de toda el área útil de la hoja seleccionada',
        'Encabezado de Nombre y Fecha más pequeño, discreto y proporcional tanto en pantalla como al imprimir',
        'Nuevo color Negro Clásico añadido a la paleta de Hojas para Imprimir y Hojas Milimétricas',
        'Ajuste automático de altura y ancho imprimible al alternar entre tamaño Carta (207×260/270 mm), A4 (201×278/288 mm) y Oficio (207×336/346 mm)',
        'Proporciones vectoriales conservadas sin deformación ni páginas en blanco adicionales al imprimir una o varias copias',
        'Verificación actualizada en escritorio, tablet, móvil y PDFs reales en los tres tamaños de hoja'
      ]
    },
    {
      version: '2.12.0',
      date: '2026-12-08',
      items: [
        'Nuevo apartado «Hojas para Imprimir» con hojas con raya (8 mm), cuadriculado pequeño (5 mm) y cuadriculado grande (7 mm)',
        '5 diseños imprimibles (Clásico limpio, Escolar con margen, Punteado suave, Apuntes Cornell y Marco editorial doble) en 7 colores de líneas y diseño',
        'Encabezado limpio solo con Nombre y Fecha, con campos opcionales para escribir tu nombre y fecha o dejar líneas en blanco para llenar a mano',
        'Selector de 6 tipos de letra locales para el texto de Nombre y Fecha (Moderna, Clásica Serif, Elegante Cursiva, Manuscrita, Técnica y Escolar Redondeada)',
        'Selector de tamaño de hoja (Carta, A4 y Oficio) simplificado a un menú desplegable compacto tanto en Cuaderno Imprimible como en Formularios Matemáticos',
        'Impresión vectorial adaptada con precisión a Carta, A4 y Oficio en todas las hojas (ejercicios, solucionario, milimétricas, procedimiento, hojas de libreta y formularios) sin páginas en blanco ni recortes',
        'Diseño responsivo verificado en escritorio, tablet y celular (desde 360 px) con modo Ahorro de Tinta B/N compatible con las nuevas hojas'
      ]
    },
    {
      version: '2.11.0',
      date: '2026-12-05',
      items: [
        'Corregido el sonido doble al pulsar botones en el recorrido guiado y al abrir/cerrar ventanas',
        'El recorrido guiado ahora tiene sonidos propios y limpios para avanzar y retroceder, sin superponerse al toque final',
        'Cada botón del menú lateral ahora suena distinto: engranaje preciso en Ajustes, radar suave en Reportar un problema y destello brillante en Ko-fi',
        'La barra superior estrena sonidos propios: soplo de panel al abrir el menú, pitido retro suave en Calculadora rápida y dos pasos suaves en Volver',
        'Nuevos timbres únicos para pestañas (chasquido de papel), impresión (obturador suave), acciones de borrado (tono grave) y botones secundarios',
        'En Ajustes, elegir tipografía suena como máquina de escribir y elegir fondo ambiental suena como un acorde etéreo suave',
        'Todos los 29 sonidos siguen siendo 100 % locales sin archivos de audio externos y se pueden silenciar desde Ajustes'
      ]
    },
    {
      version: '2.10.0',
      date: '2026-12-05',
      items: [
        'El botón «Reportar un problema» del menú lateral ahora tiene el mismo diseño de pastilla, altura y animaciones que Ko-fi y Ajustes',
        'Nuevo botón «No volver a mostrar avisos» en la ventana de novedades para silenciar los anuncios automáticos de actualización cuando quieras',
        'Nuevo interruptor «Avisos de actualización» en Ajustes para volver a activar o desactivar los anuncios en cualquier momento',
        'Diseño renovado de la ventana de actualización con encabezado degradado, insignia de versión y tarjetas con acentos de color dinámicos',
        'Iconos variados y dinámicos según el tipo de mejora en lugar de repetir siempre el mismo emoji',
        'Si silencias los avisos automáticos, siempre puedes consultar las novedades manualmente desde Ajustes → Novedades de esta versión',
        'Preferencia guardada de forma 100 % local en tu dispositivo sin afectar tu progreso ni tu tema'
      ]
    },
    {
      version: '2.9.0',
      date: '2026-12-05',
      items: [
        'Nuevo botón discreto «Reportar un problema» en el pie del menú lateral, justo debajo de Ajustes',
        'El tamaño de los botones de Ko-fi y Ajustes en el menú lateral se mantiene intacto',
        'Formulario rápido con 4 categorías: Error en la aplicación, Contenido matemático incorrecto, Sugerencia y Otro',
        'Contador de caracteres en vivo y protección antispam sin necesidad de dejar ningún dato de contacto',
        'Soporte sin conexión: si escribes un reporte sin internet, se guarda en tu dispositivo y se reenvía automáticamente al reconectar',
        'Privacidad transparente: solo se adjuntan versión de la app, vista actual, tamaño de pantalla y navegador, sin datos personales ni progreso',
        'Sección de Aviso Legal y Privacidad actualizada con el detalle del envío voluntario de reportes'
      ]
    },
    {
      version: '2.8.0',
      date: '2026-12-04',
      items: [
        'Sonido específico para cada tipo de control: deslizables, interruptores (encender/apagar), teclas matemáticas, navegación, tema, cerrar y botones principales',
        'El botón de Ajustes en el menú lateral ahora tiene el mismo tamaño exacto que el de donación (Ko-fi)',
        'Al bajar por la página y abrir el menú lateral, la barra superior tipo pastilla ya no desaparece de golpe',
        'Deslizables y selectores emiten un tic táctil delicado y orgánico al moverse',
        'Interruptores con tono ascendente al activar y descendente suave al desactivar',
        'Teclas de calculadora y teclado matemático con pulsación suave y distinta al resto',
        'Todos los sonidos siguen siendo 100% locales y se pueden silenciar desde Ajustes'
      ]
    },
    {
      version: '2.7.1',
      date: '2026-12-04',
      items: [
        'Corregidos los botones estirados de nivel (Todos, Básico, Intermedio, Avanzado) en la práctica por tema',
        'Corregido el desborde de los botones de tipo de ejercicio (Puramente matemáticos / Aplicados) en celular',
        'Corregida la página 1 en blanco al imprimir el Compendio General de Fórmulas (el índice ahora inicia en la página 1)',
        'Botón Imprimir 30 ejercicios a lápiz ahora se acomoda a ancho completo sin deformar los filtros',
        'Ocultados los botones flotantes duplicados en móvil para que no tapen las pestañas al bajar',
        'Barra superior tipo pastilla siempre visible y con botones cómodos de 44 px',
        'Todos los filtros y botones de práctica verificados sin desborde en pantallas de 360 px'
      ]
    },
    {
      version: '2.7.0',
      date: '2026-12-04',
      items: [
        'Barra superior más grande en forma de pastilla flotante con botones más cómodos de tocar',
        'Sonidos mucho más cálidos y naturales (estilo madera/campana, sin tono robótico) al hacer clic, acertar o fallar',
        'En Práctica Diaria ahora puedes volver a sacar el teclado matemático fácilmente tras ocultarlo',
        'Corregidos los desbordes de botones en pantallas pequeñas (Práctica Diaria y filtros de bloques)',
        'Al tocar el campo de respuesta también vuelve a abrirse el teclado matemático si estaba oculto',
        'Botones de menú, tema y calculadora en la barra superior ahora tienen tamaño cómodo de 44 px',
        'Motor de sonido 100% local sin archivos externos, controlable desde Ajustes'
      ]
    },
    {
      version: '2.6.1',
      date: '2026-12-04',
      items: [
        'Corregido el deslizamiento (scroll) en pantallas táctiles y celulares',
        'Aviso de actualización más sencillo y fácil de leer para cualquier usuario',
        'El aviso muestra las mejoras principales de un vistazo y deja el resto en un menú desplegable',
        'Deslizamiento táctil más fluido también dentro de ventanas como Ajustes y Novedades',
        'Botón principal del aviso de actualización más grande y fácil de tocar',
        'Textos del aviso de novedades en lenguaje más claro y directo',
        'Sin bloqueo de desplazamiento horizontal que interfiera con el scroll vertical'
      ]
    },
    {
      version: '2.6.0',
      date: '2026-12-04',
      items: [
        'Corregido el ícono de los encabezados (Práctica Diaria, Hojas, Legal) que se estiraba en celular',
        'El texto del encabezado ahora aprovecha todo el ancho disponible',
        'Revisión en pantallas de 360 y 414 px sin desbordes horizontales',
        'Ajustes, Práctica Diaria, Hojas y Legal verificados en móvil',
        'Sin errores de consola en la revisión',
        'Íconos de encabezado con tamaño fijo y centrado',
        'Mejor lectura del título y descripción en móvil'
      ]
    },
    {
      version: '2.5.0',
      date: '2026-12-04',
      items: [
        'Nuevos sonidos: clic suave al tocar opciones y botones en exámenes y práctica',
        'Sonido agradable al acertar y sonido grave al fallar una respuesta',
        'Fanfarria breve al completar un examen con buen resultado',
        'Nuevo interruptor Sonidos en Ajustes para activarlos o silenciarlos',
        'Logo y nombre de la barra lateral mejor acomodados, sin cortarse',
        'Rejillas de tarjetas más fluidas y adaptables a cualquier ancho de pantalla',
        'Botones más fáciles de tocar y tarjetas con mejor espaciado en celular'
      ]
    },
    {
      version: '2.4.0',
      date: '2026-12-04',
      items: [
        'Aviso legal y privacidad ahora vive dentro de Ajustes (se quitó el botón Legal de la barra lateral)',
        'Modo Práctica Diaria más claro: dificultad, estilo, vidas y duración ahora están en un panel plegable de opciones avanzadas',
        'Botón Comenzar práctica de ancho completo y más fácil de tocar',
        'Correcciones de desbordes de texto y botones en pantallas de celular',
        'Botones y filas de controles se acomodan en varias líneas en móvil',
        'Tablas y fórmulas largas ahora se desplazan dentro de su caja sin romper la página',
        'Acceso a Legal y privacidad más claro desde Ajustes'
      ]
    },
    {
      version: '2.3.0',
      date: '2026-12-04',
      items: [
        'Impresión exacta en 1 hoja tamaño Carta: corregido el desbordamiento y las páginas casi en blanco al imprimir hojas de procedimiento paso a paso, hojas milimétricas (con o sin encabezado) y ejercicios a lápiz; las hojas múltiples solo se generan cuando seleccionas varias copias o más ejercicios.',
        'Cabecera adaptable de Cuaderno y Hojas Imprimibles: el título y la descripción ahora se ajustan limpiamente dentro de la tarjeta en celular, tableta y escritorio sin salirse del recuadro.',
        'Renombrado oficial a Modo Práctica Diaria: eliminadas todas las menciones a marcas registradas de terceros en la interfaz.',
        'Selectores completos en Modo Práctica Diaria: ahora puedes filtrar por cualquiera de las 13 materias (Aritmética, Álgebra, Cálculo, Probabilidad…), por cualquiera de los 54 temas específicos (incluyendo Factorización, Racionalización, Ecuaciones y Fracciones) y elegir dificultad (Básico, Intermedio, Avanzado o Progresivo) y estilo (Directo o Aplicado).',
        'Atajos rápidos de 1 clic en Modo Práctica Diaria con contador en vivo de reactivos disponibles para cada filtro.',
        'Teclado Matemático y Numérico de 6 categorías integrado en Modo Práctica Diaria (el mismo campo visual MathLive y barra rápida que en los ejercicios por tema).',
        'Diseño renovado de respuestas y retroalimentación en Modo Práctica Diaria: comparación lado a lado en notación KaTeX entre tu respuesta y la esperada, desglose visual de XP y resolución formal numerada paso a paso.'
      ]
    },
    {
      version: '2.2.0',
      date: '2026-12-03',
      items: [
        'Listo para APK Android: nuevo puente nativo opcional que detecta Capacitor/Cordova y usa impresión nativa, navegador del sistema, notificaciones locales y vibración del teléfono cuando los plugins están instalados (en navegador todo funciona igual que antes).',
        'Imprimir y guardar PDF de hojas y formularios ahora funciona también dentro del APK mediante el plugin de impresión nativo.',
        'Las notificaciones matutinas se programan de forma nativa en el APK y llegan aunque la app esté cerrada; se cancelan o reprograman al cambiar la preferencia o la hora.',
        'El enlace de apoyo (Ko-fi) se abre en el navegador del sistema dentro del APK, sin atrapar al usuario en la app; el botón Atrás de Android queda conectado automáticamente.',
        'Menos consumo de memoria: corregidas fugas de eventos en el graficador, las gráficas de lección y las tiras deslizables al navegar entre vistas.',
        'Tu progreso se guarda al instante cuando la app pasa a segundo plano, evitando pérdidas si Android la cierra; alturas de pantalla estables con el teclado (100dvh) y aviso del cuestionario integrado sin ventanas nativas.',
        'Nuevo script scripts/build-mobile-www.mjs que genera una carpeta www/ limpia (y minificada opcionalmente) para el APK, más el informe docs/AUDITORIA_APK.md con el análisis de las mejoras pendientes.'
      ]
    },
    {
      version: '2.1.0',
      date: '2026-12-03',
      items: [
        'Renderizado matemático mucho más veloz en móviles: nuevo caché LRU en el motor KaTeX y modo HTML optimizado que reduce aproximadamente a la mitad los nodos DOM generados en Formularios, Solucionarios y Lecciones sin cambiar ni un píxel visual.',
        'Scroll y listas largas más fluidos en celulares y tabletas: añadida virtualización CSS (content-visibility: auto) en formularios, cuadernos, índice y tarjetas de ejercicios (manteniendo impresión completa al 100 %) y delegación de eventos en el Compendio General de 216 fichas.',
        'Arranque más rápido y sin bloqueo: todos los scripts cargan con defer conservando su orden exacto, y el Service Worker sirve los archivos JS/CSS versionados directamente desde caché local para aperturas casi instantáneas sin conexión.',
        'Ahorro de batería y GPU: el fondo matemático animado limita su refresco a 24 FPS, cachea su paleta de color y se pausa automáticamente mientras hay ventanas emergentes o gráficas ampliadas.',
        'Búsquedas más suaves al escribir en móvil: añadido debounce de 140 ms en el buscador global, el índice curricular y el filtro de formularios.',
        'Preparación integral para empaquetado móvil (Android/iOS con Capacitor o TWA): soporte viewport-fit=cover y zonas seguras (notch/gestos), overscroll-behavior-y: contain, touch-action: manipulation, detección automática de WebView local, hook nativo para el botón Atrás e íconos PNG comprimidos un 95 % (de 747 KB a 32 KB) manteniendo máxima nitidez.',
        'Suite de pruebas de rendimiento y guía de empaquetado móvil actualizadas: 95 pruebas automatizadas aprobadas verificando caché KaTeX, virtualización CSS, ahorro de batería y compatibilidad sin conexión.'
      ]
    },
    {
      version: '2.0.0',
      date: '2026-12-03',
      items: [
        'Dinámica de estudio diario tipo Duolingo: nueva herramienta 🔥 Práctica Diaria (3 min) con barra de progreso, rachas de combos, Modo Reto de 5 corazones o Modo Libre sin límite, repaso espaciado de errores, meta diaria configurable (30/60/100/150 XP), 3 misiones diarias, Escudos de Racha (🛡️) y nueva perspectiva 🛤️ Camino con coronas (0 a 3) en el Índice Principal.',
        'Notificaciones matutinas de motivación matemática (100 % desactivables y locales): activa desde Ajustes un recordatorio cada mañana a tu hora favorita (05:00 a 11:30) con más de 60 mensajes y micro-retos matemáticos rotativos, notificación del sistema o tarjeta matutina dentro de la app y botón de prueba inmediata.',
        'Sistema avanzado de XP, niveles y logros: progresión de Niveles 1 a 60+, 8 rangos académicos (de Aprendiz a Maestro de la Demostración), multiplicadores de combo (×1.25, ×1.5 y ×2.0), bonificaciones por responder sin pistas o al primer intento, 16 insignias desbloqueables y gráfica semanal de XP de los últimos 7 días.',
        'Todos los 13 formularios mejorados: ampliados a fondo Geometría Analítica y Cónicas, Álgebra Lineal y Vectores, Probabilidad y Estadística, y Notación Formal con más fichas de fórmulas y métodos paso a paso; añadidos filtros (Todo, Fórmulas, Métodos, Favoritas), guardado local de favoritas, modo Flashcards interactivo e impresión en Carta, A4 y Oficio.',
        'Más ejercicios y más plantillas de cuadernillo: +108 ejercicios interactivos nuevos en los 54 temas (ahora 540 ejercicios, 10 por tema incluyendo 4 directos) y 10 plantillas nuevas en el Cuaderno Imprimible (57 plantillas en total, con complejos, Taylor, derivación implícita, impropias, sustitución trigonométrica, Gauss-Jordan, eigenvalores y distribución normal).',
        'Centrado geométrico exacto (0.00 mm de error) en hojas milimétricas con gráfica y rediseño editorial de impresión: corregido el desplazamiento de ejes en plano cartesiano y 4 planos 2×2 en Carta, A4 y Oficio (hoja completa y área específica), y añadido Modo Ahorro de Tinta / Alto Contraste B&N en todo el Cuaderno Imprimible.',
        'Mayor rigor matemático: auditoría de valores absolutos en antiderivadas logarítmicas (ln|x| + C), dominios explícitos (x ≠ a, a ≥ 0), hipótesis de teoremas (L’Hôpital, Rolle/TVM, TFC) y consistencia formal entre ⇒ y ⇔ en lecciones, formularios y solucionarios.',
        'Nuevo apartado ⚖️ Aviso y Responsabilidades Legales accesible desde el menú lateral y Ajustes, detallando alcance educativo, exención en cálculos críticos, privacidad 100 % local, notificaciones voluntarias y licencias MIT locales (KaTeX y MathLive).'
      ]
    },
    {
      version: '1.14.0',
      date: '2026-12-01',
      items: [
        'Nuevo tema individual dedicado: ∴ Expresiones y Notación Matemática (13 materias · 54 temas) accesible directamente desde el menú lateral y el índice, enfocado en cómo escribir respuestas y procedimientos matemáticos correctamente.',
        'Guía completa de conectores lógicos y simbología formal: uso correcto de ⇒ (entonces / implicación) frente a → (límite / función), ⇔ (si y solo si / equivalencia), ∴ (por lo tanto / conclusión), ∵ (porque / justificación), ≈ (aproximación), ≡ (identidad), cuantificadores (∀, ∃, ∈) y cierre formal ■, con 5 métodos, ejemplos Antes vs. Después, 8 ejercicios (incluidos 3 directos) y 5 preguntas de evaluación.',
        'Todos los métodos de solución en el Cuaderno Imprimible: cada ejercicio del solucionario paso a paso muestra su método principal detallado más todas las formas alternativas completas de resolver ese mismo problema (p. ej. Fórmula General + Factorización + TCP; Reducción + Sustitución + Cramer; Factorización/Racionalización + L’Hôpital; Sustitución + Partes/Tabular DI; TCP + Fórmulas directas en cónicas).',
        'Soluciones del cuadernillo redactadas con notación matemática formal: todas las plantillas y sus métodos alternativos emplean correctamente ⇒, ⇔, ∵, ∴ y ■ sin encadenamientos falsos de signos =.',
        'Guía de referencia rápida de notación formal integrada en las hojas del Cuaderno Imprimible (Ejercicios, Solucionario y Hoja de Procedimiento), junto con controles para activar o desactivar sugerencias de métodos y métodos alternativos.',
        'Nuevo 13.º módulo en Formularios Matemáticos (Notación y Redacción Matemática Formal) listo para consultar o imprimir en Carta/PDF.',
        'Suite completa de pruebas automatizadas, validación estricta KaTeX, equivalencia simbólica del parser y precaché sin conexión (PWA) actualizados.'
      ]
    },
    {
      version: '1.13.0',
      date: '2026-12-01',
      items: [
        'Ejercicios puramente matemáticos en los 53 temas (+159 reactivos nuevos, 424 en total): conservamos íntegros todos los problemas aplicados y sumamos 3 ejercicios directos sin planteamiento verbal (Básico, Intermedio y Avanzado) en cada tema de Aritmética, Álgebra, Geometría, Trigonometría, Geometría Analítica, Funciones, Límites, Derivadas, Integrales, Cálculo Aplicado, Álgebra Lineal y Probabilidad.',
        'Filtro rápido de enfoque en la práctica y en el Cuaderno Imprimible: alterna con un clic entre Todos, ∑ Puramente matemáticos (cálculo directo) y 🌍 Aplicados/contextuales, con insignias claras en cada tarjeta.',
        'Tamaños de hoja configurables (Carta, A4 y Oficio) en todo el Cuaderno Imprimible: inyección dinámica de @page al imprimir para que las hojas salgan a escala exacta según el papel seleccionado.',
        'Hojas milimétricas con cobertura adaptable: conserva los 5 diseños técnicos (clásica, plano cartesiano, 4 planos 2×2, polar e isométrica 3D) y permite elegir entre cuadrícula en hoja completa (respetando márgenes y bordes) o en un área específica (mitad superior, mitad inferior, recuadro central 12×12 cm o dimensiones personalizadas en cm con zona de notas).',
        'Nueva pestaña 📋 Hoja de Procedimiento Paso a Paso: plantilla estructurada y ordenada lista para imprimir y resolver cualquier ejercicio a mano (enunciado, datos/incógnita, fórmulas/teoremas, 4/6/8 pasos numerados con fondo en cuadrícula, renglones o blanco, columna opcional de justificación, mini plano/boceto, comprobación y caja de respuesta final).',
        'Acceso directo desde el Panel Principal a la nueva Hoja de Procedimiento junto al Cuaderno a Lápiz y las Hojas Milimétricas.',
        'Validación completa con KaTeX estricto, equivalencia simbólica del parser matemático en los 424 ejercicios y caché sin conexión (PWA) actualizado.'
      ]
    },
    {
      version: '1.12.0',
      date: '2026-12-01',
      items: [
        '12 Materias en el menú lateral organizadas en 4 bloques claros: incorporamos Geometría Analítica y Cónicas, Álgebra Lineal y Vectores, y Probabilidad y Estadística con acceso directo en un clic.',
        'Currículo ampliado de 24 a 53 temas (+29 temas nuevos): profunda cobertura en Secciones Cónicas (circunferencia, parábola, elipse, hipérbola, ecuación general y rotación de ejes), Coordenadas Polares y Paramétricas, Geometría Analítica con Cálculo Diferencial e Integral (tangentes implícitas, curvatura, longitud de arco, volúmenes y áreas polares), L\'Hôpital, Series, Multivariable, EDO de 2.º orden, Vectores en ℝ³, Matrices y Probabilidad.',
        'Nuevo apartado Cuaderno Imprimible (a lápiz): genera series reproducibles de 30 ejercicios con selector manual individual y elige exactamente cuántos ejercicios caben por hoja tamaño Carta (1, 2, 4, 6 u 8 por hoja) con espacios en blanco, cuadrícula, renglones o mini plano cartesiano.',
        'Solucionario Paso a Paso impreso por separado: procedimiento exhaustivo sin saltarse ni un paso algebraico, explicando qué se hace y por qué en cada paso con comprobación final, y límite estricto de máximo 1 o 2 ejercicios por hoja Carta para lectura impecable.',
        'Impresión independiente de Hojas Milimétricas vectoriales: 5 plantillas exactas en milímetros reales (milimétrica clásica 1 mm/5 mm/1 cm, plano cartesiano centrado, 4 planos cartesianos 2×2, hoja polar milimétrica e isométrica 3D) en 4 colores técnicos.',
        'Índice principal multiperspectiva: conserva íntegro el índice clásico actual y añade un selector para cambiar entre Vista Clásica, Mapa por Niveles/Bloques y Catálogo Rápido con salto directo a teoría, práctica o impresión a lápiz.',
        'Gráficas interactivas de cónicas, polares y paramétricas en las lecciones, 3 nuevos módulos de Formularios Matemáticos (12 módulos completos) y caché sin conexión (PWA) actualizado.'
      ]
    },
    {
      version: '1.11.0',
      date: '2026-11-27',
      items: [
        'Pantalla de Preparación por método: Cada tema permite elegir tu objetivo (Aprender, Ejemplos, Practicar o Evaluarte), el método de resolución preferido y el nivel, recordando tu elección automáticamente.',
        'Teoría ligera («solo abrir lo necesario»): La Idea Principal y el método elegido aparecen al frente; Prerrequisitos, Teoría profunda, Gráfica interactiva y Errores comunes cargan solo al abrirse.',
        'Motor simbólico de Cálculo: Derivadas simbólicas paso a paso (potencia, producto, cociente, cadena, trigonométricas, logarítmicas), derivación implícita (-Fx/Fy), orden superior y Rectas Tangente y Normal (incluyendo casos horizontal y vertical).',
        'Motores simbólicos de Álgebra y Radicales: Factorización automática (factor común, diferencia de cuadrados, TCP, cubos, método ac y Ruffini con tabla de división sintética y Teorema del Residuo), completar el cuadrado y racionalización completa (monomio, binomio, cúbica y límites 0/0).',
        'Solucionador Guiado por Problema → Método: Selecciona área, problema y método específico (cuadráticas por fórmula, TCP o factorización; sistemas 2×2 por Cramer, sustitución o reducción; fracciones por MCM o método cruzado) con acceso directo desde cada lección.',
        '144 formas de resolver en las 9 materias: Ampliadas de 96 a 144 (5 a 7 métodos completos con ejemplos extra en cada uno de los 24 temas), conectando ejemplos, rutas alternativas, errores frecuentes y pistas con el método activo.',
        'Evaluaciones ampliadas a 107 preguntas: De 40 a 107 reactivos (4 a 5 preguntas por tema con etiqueta de método y justificación) y pistas progresivas adaptadas al método elegido en los 120 ejercicios interactivos.',
        'Arquitectura modular y auditoría completa: 24 archivos de temas autónomos, 6 vistas independientes, limpieza de 23 duplicados obsoletos, corrección de funciones en español (sen, tg) con MathLive y 79 pruebas automatizadas aprobadas.'
      ]
    },
    {
      version: '1.10.1',
      date: '2026-11-20',
      items: [
        'Botón flotante de barra lateral (☰) reubicado en la esquina superior izquierda al desplazarse en teléfono.',
        'Botón flotante de calculadora rápida (🧮) reubicado en la esquina superior derecha al desplazarse en teléfono.',
        'Acceso permanente a ambos botones sin estorbar al teclado matemático ni a los controles inferiores.',
        'Conservado el comportamiento de ocultar los botones flotantes cuando se expande una gráfica a pantalla completa.',
        'Respetado el margen seguro superior (safe-area-inset-top) en teléfonos con muesca o isla dinámica.',
        'Diseño de tableta y escritorio sin cambios.',
        'Verificación visual en celular (360×800) y suite completa de 65 pruebas automatizadas aprobadas.'
      ]
    },
    {
      version: '1.10.0',
      date: '2026-11-20',
      items: [
        'Formularios actualizados con todos los métodos de resolución de las 9 ramas matemáticas: ahora el compendio reúne 154 fichas (104 fórmulas y 50 métodos paso a paso) listas para estudiar o imprimir en tamaño Carta.',
        'Aritmética y Álgebra ampliadas: incorporados PEMDAS, atajo «raíz primero», Algoritmo de Euclides y limpieza de fracciones complejas por MCM, proporcionalidad directa/inversa, congruencias y combinatoria, método ac, Ruffini, completar cuadrados (TCP), racionalización cúbica, sistemas 2×2 (reducción, sustitución, igualación y Cramer) e inecuaciones por tabla de signos.',
        'Geometría, Trigonometría y Funciones completas: añadidas ternas pitagóricas, descomposición por altura, Tales y potencia de un punto, vector normal y excentricidad, triángulo auxiliar y ángulo de referencia por cuadrantes, demostración de identidades, ecuaciones trigonométricas, filtro de 3 semáforos para dominios, cálculo de inversas, división polinomial para asíntotas oblicuas y ecuaciones exponenciales/logarítmicas.',
        'Límites y Derivadas con todos sus métodos: incluidos ε-δ (Cauchy-Weierstrass), cambio de variable racionalizador, traslación al origen, límites al infinito (términos dominantes, t = -x e inversión 1/x), test de asíntotas verticales, Teorema del Sándwich, protocolo de continuidad por partes, derivadas laterales, diferenciación numérica centrada, linealización, extremos absolutos en [a, b], optimización con MA-MG y polinomios de Taylor/Maclaurin.',
        'Integrales, Cálculo Aplicado, EDO y Álgebra Lineal: agregados sustitución radical completa, método tabular (DI) de partes, coeficientes indeterminados, cambio de límites y simetría par/impar, área neta vs. total, Regla del Trapecio y de Simpson, integrales impropias, atajo de Arquímedes, cinemática, EDO separables (indefinida y definida), factor integrante de 1.º orden, EDO homogénea de 2.º orden, inversa 2×2, ortogonalidad y eigenvalores.',
        'Nueva presentación de fichas de método con insignia ⚙️ Método, guía numerada paso a paso, renderizado KaTeX también en los títulos y búsqueda instantánea por pasos o palabra «método».',
        'Validación estricta de las 1,448 expresiones KaTeX del formulario sin errores de sintaxis y compatibilidad total con impresión PDF en formato Carta.'
      ]
    },
    {
      version: '1.9.4',
      date: '2026-11-20',
      items: [
        'Teclado matemático integrado en todas las gráficas interactivas: tanto el Graficador completo como las gráficas dentro de cada lección ahora usan el campo matemático y el teclado visual de 6 categorías en lugar de campos de texto simples.',
        'Entrada matemática unificada en celular: bloqueado el despliegue del teclado convencional del teléfono en campos de ecuaciones y funciones para escribir siempre con los símbolos matemáticos de la app.',
        'Botón ✕ Ocultar ajustado en la barra del teclado oscuro de MathLive: ahora cabe completo y sin recortes incluso en pantallas de 360 px.',
        'Diálogo contextual de confirmación restaurado en celular: al cambiar de sección de estudio se muestra como tarjeta flotante compacta y centrada sobre el fondo difuminado, sin cubrir toda la pantalla.',
        'Ocultación automática de los botones flotantes también al abrir el teclado matemático desde el Graficador o las gráficas de lección.',
        'Conservado intacto el comportamiento de tableta y escritorio y el funcionamiento de todos los presets y controles de cálculo.',
        'Verificación visual y funcional completa en celular y escritorio con las 65 pruebas automatizadas aprobadas.'
      ]
    },
    {
      version: '1.9.3',
      date: '2026-11-20',
      items: [
        'Experiencia de estudio en celular más limpia y cómoda: reorganizado el CSS adaptable eliminando reglas contradictorias y mejorando la jerarquía visual sin alterar tableta ni computadora.',
        'Pestañas de lección 2×2 en teléfonos: las 4 etapas (Teoría, Ejemplos, Ejercicios y Evaluación) permanecen siempre visibles para cambiar con un toque sin deslizamientos a ciegas.',
        'Paneles secundarios contraíbles en celular: las herramientas del tema, el índice de la lección, las opciones avanzadas del graficador y el selector de módulos en formularios se contraen para priorizar el estudio y se despliegan en un toque.',
        'Ejercicios y teclado matemático más cómodos: evita mostrar dos teclados simbólicos al mismo tiempo, agrupa acciones secundarias en dos columnas y presenta las categorías del teclado en una sola fila deslizable.',
        'Graficador y Calculadora optimizados para pantallas pequeñas: los ejemplos rápidos del graficador van en una fila horizontal y la calculadora completa (incluido el botón =) cabe sin desplazarse, tanto en página como en el modal rápido.',
        'Panel principal y Formularios más ordenados en celular: estadísticas en cuadrícula 2×2, botones de acceso lado a lado y selector de módulos contraíble mostrando la materia activa.',
        'Botones flotantes de menú y calculadora reubicados en la parte inferior en celular para no tapar títulos ni insignias al desplazarse.'
      ]
    },
    {
      version: '1.9.2',
      date: '2026-11-20',
      items: [
        'Alineación milimétrica de los cuadros luminosos (Spotlight) en todos los 12 pasos del recorrido en celular, tableta (vertical y horizontal) y escritorio.',
        'Corregido el desplazamiento desfasado en Lecciones, PrepMat, Graficador, Formularios, Editor Visual y Resolución Guiada mediante encuadre estrictamente instantáneo (sin retraso de scroll suave).',
        'Desactivada la animación de entrada vertical de vistas durante el recorrido para eliminar el corrimiento de 10 px al medir cada tarjeta.',
        'Selectores corregidos para iluminar exclusivamente la cabecera de cada herramienta y el campo matemático visual, evitando marcos gigantes o recortados.',
        'Radios de esquina adaptados automáticamente a cada elemento y margen seguro en bordes para no cortar el título del menú lateral en tableta.',
        'Monitor continuo de ajuste con ResizeObserver para mantener la alineación exacta durante transiciones de menús laterales, Ajustes y carga de MathLive.',
        'Verificación visual con capturas en los 12 pasos en celular (390×844) y tableta (768×1024 y 1024×768) con bloqueo de scroll comprobado.'
      ]
    },
    {
      version: '1.9.1',
      date: '2026-11-20',
      items: [
        'Bloqueo estricto de scroll durante la animación de bienvenida: impide desplazar la página de fondo con rueda, gestos táctiles o teclas mientras el recorrido está activo.',
        'Encuadre exacto del foco Spotlight en escritorio y celular: corrige el desfase en el panel principal, el recorte de tarjetas en pantallas cortas y el desplazamiento automático hacia el editor visual.',
        'Recorrido de bienvenida rediseñado para celular: hoja inferior compacta, barra de progreso lineal limpia, textos más breves y botones táctiles amplios sin saturación visual.',
        'Ajuste de tiempos al abrir el menú lateral y Ajustes durante el recorrido para que el foco enmarque el panel completo sin recortes.',
        'Mejor contraste global en modo claro con paleta de tonos grises neutros: bordes más definidos, superficies secundarias diferenciadas y textos más legibles en celular.',
        'Ocultación limpia del botón Anterior en la pantalla inicial del recorrido para mostrar un botón principal Comenzar a ancho completo.',
        'Verificación visual en escritorio y celular (modo claro y oscuro) y suite completa de pruebas actualizada.'
      ]
    },
    {
      version: '1.9.0',
      date: '2026-11-20',
      items: [
        'Animación de bienvenida y recorrido guiado menú por menú: presenta de forma dinámica con foco luminoso y diálogos progresivos la barra superior, el panel principal, el menú lateral, las lecciones, PrepMat, Graficador, Formularios, Editor, Resolución Guiada, Calculadora y Ajustes.',
        'Modo automático e interactivo en el recorrido: avanza paso a paso o activa ▶ Auto para ver la explicación automática de cada menú, y repítelo en cualquier momento desde Ajustes o el menú rápido de inicio.',
        'Botón ✕ Ocultar en el teclado matemático virtual oscuro: añadido un control visible y táctil en la barra superior de todas las pestañas (123, ∞≠∈, abc, αβγ) para cerrar el teclado de MathLive cuando quieras.',
        'Tres tipos de letra adicionales en Ajustes: elige entre Moderna (predeterminada), Académica (Serif), Técnica (Monoespaciada) y Lectura Clara (abierta) con vista previa instantánea y guardado local.',
        'Más ejemplos por cada forma de resolver: cada uno de los 96 métodos alternativos distribuidos en los 24 temas suma 2 nuevos ejemplos resueltos paso a paso (192 ejemplos adicionales en total, 3 por método).',
        'Integración limpia sin alterar tu progreso: la vista previa de lecciones durante el recorrido de bienvenida no modifica tus XP ni marca temas como estudiados.',
        'Pruebas matemáticas con compilación estricta KaTeX y caché sin conexión (PWA) actualizados.'
      ]
    },
    {
      version: '1.8.0',
      date: '2026-11-18',
      items: [
        'Múltiples formas de resolver problemas en los 24 temas: cada lección incorpora estrategias alternativas y métodos distintos en ejemplos resueltos (con enfoque profundo en Límites, Derivadas e Integrales, incluyendo t - x cuando t → x).',
        'Botón Explicar en palabras más sencillas en cada apunte: disponible en introducciones, conocimientos previos, conceptos, teoremas, fórmulas, errores frecuentes, estrategias y ejemplos.',
        'Animaciones matemáticas reparadas: corregida la alineación exacta de la recta tangente sobre la curva en Velocidad Instantánea, la construcción de f\'(x), límites con asíntotas y el espaciado entre textos y marcadores.',
        'Cabecera móvil más minimalista: barra superior compactada en una sola fila sin recuadro pesado y acceso cómodo con los botones laterales flotantes (☰ a la izquierda y 🧮 a la derecha) al desplazarse.',
        'Flechas de desplazamiento lateral más amplias y nítidas: los controles ‹ y › en selectores de temas, pestañas e índices crecieron conservando proporción circular dentro de su contenedor.',
        'Estilo de PrepMat equilibrado: suavizado en menú lateral, accesos rápidos y tarjeta principal para mantener un aspecto discreto similar al de NUMERUS CAS.',
        'Validación visual, contraste claro/oscuro, fórmulas matemáticas y caché sin conexión actualizados.'
      ]
    },
    {
      version: '1.7.0',
      date: '2026-11-18',
      items: [
        'Navegación fluida dentro de una misma sección de estudio: cambiar entre Teoría, Ejemplos, Práctica o usar los botones internos ya no muestra avisos de confirmación; el aviso aparece únicamente al cambiar de tema, materia, examen en curso o herramienta.',
        'PrepMat con nuevo encabezado insignia: logotipo destacado con emblema, distintivo Simulador PRO, nivel académico y cápsulas informativas de sus 9 ramas matemáticas.',
        'Panel principal con tarjeta estelar para PrepMat: bloque superior destacado con llamada directa al simulador de exámenes.',
        'Herramientas interactivas mejor organizadas en el panel principal: divididas claramente en Gráficas, Fórmulas y Notación y en Cálculo y Resolución Guiada.',
        'Menú lateral renovado: PrepMat resaltado arriba con insignia PRO dorada y herramientas separadas por categoría para ubicar cada utilidad de un vistazo.',
        'Menú rápido de inicio mejorado: acceso destacado a PrepMat con borde dorado sobre los demás accesos rápidos.',
        'Verificación completa de navegación, contraste en modo claro/oscuro y diseño adaptable en teléfonos y tabletas.'
      ]
    },
    {
      version: '1.6.1',
      date: '2026-11-18',
      items: [
        'Eliminado todo el flujo redundante de salida de la app: quitado el botón Salir de Ajustes, la pantalla intermedia de despedida y la intercepción del gesto atrás o cierre de pestaña para evitar duplicaciones visuales al deslizar desde el borde en celular.',
        'Botones de barras deslizables (‹ y ›) limpios y sin sombras encimadas: eliminadas las sombras y recuadros laterales que tapaban tarjetas y pastillas, usando ahora un desvanecido suave en el borde.',
        'Pestañas de lección y selectores centrados: alineadas verticalmente las flechas laterales respecto a los temas y pestañas en modo claro y oscuro.',
        'Derivadas: corregida la presentación de fórmulas y costos marginales para mostrar unidades monetarias limpias y expresiones matemáticas sin signos $ sueltos.',
        'Fórmulas con paréntesis: evitado el recorte del último dígito en expresiones cortas dentro de botones y tarjetas (como a = 2 y a = 0).',
        'Móvil horizontal: compactada la cabecera de gráficas expandidas para mostrar el plano cartesiano completo de inmediato sin necesidad de desplazarse.',
        'Verificación visual e integral en teléfonos (vertical y horizontal) y tabletas sobre las 9 materias, 24 temas y 6 herramientas sin textos cortados ni desbordamientos.'
      ]
    },
    {
      version: '1.6.0',
      date: '2026-11-18',
      items: [
        'Flechas indicadoras en barras deslizables: los selectores de temas, pestañas de lección, índices y teclados muestran una flecha hacia la derecha (›) cuando hay más opciones por deslizar.',
        'Menú inicial más limpio: la pantalla de inicio destaca únicamente el botón Continuar y agrupa los demás accesos en un menú desplegable compacto.',
        'Texto y fórmulas congruentes: los paréntesis y signos de puntuación junto a expresiones matemáticas permanecen unidos sin cortarse al saltar de renglón.',
        'Gráficas ampliadas nítidas y sin recortes: reducida la transparencia en tarjetas, cabeceras, menús y gráficas expandidas (modo claro y oscuro) manteniendo todos los controles y etiquetas visibles.',
        'Diseño adaptado a celular y tableta: ajustada la cabecera, barra lateral, botones flotantes y pestañas para pantallas medianas y móviles sin superposiciones ni desbordamientos.',
        'Respuesta háptica universal: todos los botones, pestañas, interruptores y controles interactivos activan vibración táctil breve y uniforme cuando está disponible.',
        'Avisos de confirmación al cambiar o salir: la aplicación solicita confirmación antes de cambiar durante un examen o sección de estudio activa y al intentar salir de MateTic.'
      ]
    },
    {
      version: '1.5.2',
      date: '2026-11-18',
      items: [
        'Botón flotante de calculadora (🧮) en celular: al bajar por la página sale desde el lado derecho para tener acceso rápido en todo momento y se vuelve a ocultar al subir.',
        'Acceso simétrico y cómodo en recorridos largos en móvil: menú lateral (☰) a la izquierda y calculadora rápida (🧮) a la derecha.',
        'Al abrir un diálogo o el menú lateral, ambos botones flotantes se ocultan temporalmente para no estorbar.',
        'Al volver al inicio de la página, ambos botones se repliegan suavemente hacia los bordes laterales.',
        'Notas de actualización limpias y enfocadas únicamente en las mejoras visibles de la aplicación.',
        'Mantiene el mismo estilo visual y respuesta táctil del botón principal de calculadora.',
        'Sin cambios en el almacenamiento local ni en los motores matemáticos.'
      ]
    },
    {
      version: '1.5.1',
      date: '2026-11-18',
      items: [
        'Menú lateral móvil sin desplazamiento brusco: al abrir y cerrar el menú desde abajo en la página, la pantalla permanece exactamente en el mismo lugar sin volver a bajar desde arriba.',
        'Aviso de actualización más limpio: eliminado el botón \'Ver más en Ajustes\' del pie de las novedades.',
        'Sincronización inmediata de XP, racha y Dominio Global en la barra lateral y el panel principal.',
        'El botón flotante de las 3 líneas (☰) mantiene su posición exacta al cerrar el menú lateral.',
        'Mejor respuesta táctil y visual al volver de la barra lateral en recorridos largos.',
        'Estabilidad visual mejorada en desplazamientos largos en dispositivos móviles.',
        'Sin cambios en los datos guardados ni en el funcionamiento de las herramientas matemáticas.'
      ]
    },
    {
      version: '1.5.0',
      date: '2026-11-18',
      items: [
        'Botón flotante de menú (☰) en celular: al bajar por la página sale desde la izquierda para mantener el menú siempre accesible y vuelve a ocultarse al subir.',
        'Cabeceras uniformes en menús y ventanas emergentes (Ajustes, Novedades, NUMERUS CAS y calculadora rápida): la barra superior ahora comparte el mismo color del panel.',
        'Aviso de actualización simplificado y vertical: muestra únicamente la última versión en una sola columna vertical sin desplazamiento lateral en celular.',
        'Nueva sección Datos y sesión en Ajustes con opción para borrar todos los datos guardados (incluyendo XP, rachas, progreso en materias, PrepMat y preferencias).',
        'Nuevo botón Salir de la app en Ajustes con aviso de confirmación previo antes de cerrar la sesión.',
        'Diálogo accesible de confirmación antes de ejecutar acciones críticas en Ajustes.',
        'Pantalla de despedida segura al salir de la aplicación.'
      ]
    },
    {
      version: '1.4.3',
      date: '2026-11-18',
      items: [
        'PrepMat: corregidos los enunciados, opciones y explicaciones que mostraban símbolos $ sueltos y texto matemático pegado (por ejemplo, edades, mezclas, engranajes y fuerzas).',
        'Las cantidades con unidades ahora se muestran limpias y legibles dentro de cada enunciado.',
        'Las ecuaciones ya no se cortan entre renglones: pasan completas al siguiente renglón y las largas se pueden deslizar horizontalmente.',
        'Las fórmulas en bloque aparecen centradas en su propio renglón.',
        'Los saltos de línea de los enunciados se respetan y las palabras fluyen con naturalidad alrededor de las fórmulas.',
        'Corregidas funciones como sen, cos y tan que aparecían sin formato matemático en preguntas de ángulo doble.',
        'Sin cambios en el almacenamiento local ni en las demás herramientas.'
      ]
    },
    {
      version: '1.4.2',
      date: '2026-11-17',
      items: [
        'Eliminación total del recuadro azul táctil (-webkit-tap-highlight-color) al presionar botones, píldoras y controles en dispositivos móviles.',
        'Limpieza global de resalte táctil en el menú lateral, selectores de PrepMat, botones del graficador y pestañas de estudio.',
        'Supresión de contornos residuales de foco táctil en pantallas móviles (@media pointer: coarse) conservando intacta la navegación por teclado en escritorio.',
        'Prevención de selección accidental de texto y menús emergentes táctiles (-webkit-touch-callout) al mantener pulsados botones interactivos.',
        'Conservación íntegra de las animaciones Liquid Glass de presión (:active) y deslizadores líquidos sin interferencia del navegador móvil.',
        'Compatibilidad reforzada con navegadores móviles basados en Chromium, WebKit y vistas web instaladas (PWA).',
        'Sin cambios en la lógica ni en las funciones matemáticas, herramientas, simulador PrepMat ni almacenamiento local.'
      ]
    },
    {
      version: '1.4.1',
      date: '2026-11-17',
      items: [
        'NUMERUS CAS adaptado a modo claro: ventana armoniosa Liquid Glass, vitrina contrastada para sus 8 iconos levitando y botón único de cierre en cabecera.',
        'Mensaje directo en NUMERUS CAS: descripción concisa enfocada en nuestra futura calculadora de álgebra simbólica de alta precisión numérica con opciones avanzadas.',
        'Selector líquido en PrepMat: deslizador fluido en tiempo real hacia la opción adyacente en Nivel, Modalidad, Longitud y Estilo sin recargar el panel.',
        'Opciones animadas en examen PrepMat: transición tipo cristal líquido al seleccionar respuestas A, B, C o D desde clic o teclado.',
        'Bloqueo inteligente de fondos: Ajustes deshabilita los fondos oscuros en modo Claro fijo (y viceversa) evitando selecciones inactivas.',
        'Aviso claro en modo Automático: permite elegir fondos claros u oscuros indicando que el fondo opuesto se aplicará al cambiar de tema.',
        'Limpieza y documentación técnica: eliminados elementos redundantes y creado docs/DISENO_Y_ARQUITECTURA_ACTUALIZACIONES.md con el inventario completo de diseños.'
      ]
    },
    {
      version: '1.4.0',
      date: '2026-11-17',
      items: [
        'Menú lateral en píldoras: bordes discretos tipo cápsula constante en cada sección lateral para mejorar la lectura y jerarquía visual.',
        'Transparencia sutil global: superficies, tarjetas y paneles dejan entrever suavemente el fondo Liquid Glass sin sacrificar contraste.',
        'Seis fondos personalizables: elige en Ajustes entre 3 ambientes claros (Índigo Cristal, Brisa Esmeralda, Aurora Cálida) y 3 oscuros (Cosmos, Boreal Cian, Nebulosa).',
        'Fondo matemático mejorado: constelaciones sutiles conectando símbolos flotantes con rotación suave, pulso armónico y color acorde al fondo elegido.',
        'PrepMat con más enunciados: más de 50 problemas de enunciado contextualizados nuevos repartidos en las 9 ramas y filtro Mixto, Enunciado o Directo.',
        'Más práctica en secciones de estudio: todos los temas del currículo alcanzan al menos 5 ejercicios aplicados con retroalimentación paso a paso.',
        'Vista previa de NUMERUS CAS: acceso lateral a nuestra futura app de Álgebra Computacional con 8 módulos levitando y apoyo directo vía Ko-fi.'
      ]
    },
    {
      version: '1.3.0',
      date: '2026-11-17',
      items: [
        'Nuevo módulo PrepMat integrado: simulador analítico de exámenes para Bachillerato y Licenciatura en 9 ramas (desde Aritmética hasta Cálculo Integral y Álgebra Lineal / EDO).',
        'Rigor universitario en PrepMat: generación paramétrica anti-repetición, modos Entrenamiento Guiado y Simulacro Oficial, cronómetro dual y diagnóstico analítico paso a paso.',
        'Físicas Liquid Glass en botones: rebote elástico al presionar cada botón y corrección de sombras recortadas en pestañas horizontales, tarjetas y paneles de Ajustes.',
        'Bloqueo de scroll en menús móviles: al abrir Ajustes, Novedades o la barra lateral solo se desplaza la hoja activa, sin mover la pantalla de fondo.',
        'Acceso "Ver más en Ajustes": redirige desde Novedades directo a la sección Aplicación de Ajustes e incluye despliegue completo del historial de versiones.',
        'Ampliación analítica del currículum: 3.er ejemplo resuelto riguroso en Aritmética 2, Geometría 1–2, Trigonometría 1–2 y Funciones 1–2 con desarrollo detallado.',
        'Gráficas y animaciones ampliadas: enlaces directos al Graficador en ejemplos de Álgebra y Cálculo y animaciones demostrativas en Derivadas, Integración y EDO.'
      ]
    },
    {
      version: '1.2.4',
      date: '2026-11-17',
      items: [
        'Animación Liquid Glass en móvil: apertura y cierre fluidos tipo hoja inferior en Ajustes, Novedades, menú lateral y buscador.',
        'Resolución Guiada en KaTeX y MathLive: configuración de datos e intentos mediante campos matemáticos interactivos y vista previa en vivo.',
        'Difuminado total de pasos bloqueados: los pasos siguientes de Resolución Guiada y ejemplos permanecen completamente ocultos tras un sello de bloqueo hasta desbloquearlos.',
        'Aviso de Novedades rediseñado: cada actualización se presenta organizada en tarjetas temáticas con iconos, versión destacada e interlineado legible.',
        'Calculadora científica dinámica: respuesta táctil y visual fluida al pulsar cada tecla, animación al actualizar resultados y despliegue suave del catálogo de funciones.',
        'Mayor claridad de lectura: incremento en el interlineado de párrafos, separación entre temas y aire entre tarjetas de teoría, teoremas y ejercicios.',
        'Transiciones fluidas estilo cristal líquido entre pantallas, pestañas de estudio y botones segmentados, respetando el modo de movimiento reducido.'
      ]
    },
    {
      version: '1.2.3',
      date: '2026-11-17',
      items: [
        'Nuevo nombre oficial: MateTic (Matemáticas Interactivas) desarrollado por ALPA Studio.',
        'Rediseño visual Liquid Glass con modos Claro, Oscuro y Automático, además de fondo matemático animado opcional.',
        'Funcionamiento completo sin conexión a internet con tipografía matemática local (KaTeX y MathLive) y aplicación instalable (PWA).',
        'Nuevo panel de Ajustes accesible con control de vibración háptica, fondo animado, selector de tema y visibilidad del botón superior.',
        'Nuevo índice de inicio con "Continuar donde lo dejaste", rutas de aprendizaje sugeridas y mapa curricular filtrable.',
        'Teoremas formales con hipótesis y demostraciones desplegables, junto con animaciones demostrativas paso a paso en Cálculo.',
        'Calculadora científica mejorada (cursor preciso, borrado inteligente de tokens, grados ° y catálogo por categorías).',
        'Gráficas interactivas optimizadas para móvil con gestos de dos dedos, vista expandida a pantalla completa y avisos discretos de precisión numérica.'
      ]
    },
    {
      version: '1.2.0',
      date: '2026-11-10',
      items: [
        'Incorporación de teoremas formales, demostraciones paso a paso y nuevos ejemplos verificados en las 9 materias.',
        'Componente de animaciones demostrativas no interactivas para límites, derivadas y sumas de Riemann.',
        'Sistema háptico opcional, mejoras de cabecera móvil y nuevo mapa curricular interactivo.'
      ]
    },
    {
      version: '1.1.0',
      date: '2026-11-03',
      items: [
        'Sistema visual Liquid Glass en claro y oscuro con mejoras de contraste WCAG AA y navegación por teclado.',
        'Detección automática de discontinuidades removibles (huecos) en el graficador y en las lecciones.',
        'Calculadora científica con soporte de símbolo de grados (°), autocierre de paréntesis y mensajes de error claros.'
      ]
    },
    {
      version: '1.0.0',
      date: '2026-10-20',
      items: [
        'Lanzamiento inicial de la plataforma educativa con 9 módulos desde Aritmética hasta Cálculo.',
        'Graficador interactivo, editor visual de expresiones, resolución guiada y formularios imprimibles.'
      ]
    }
  ];

  function parseSemver(versionStr) {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(versionStr || '').trim());
    if (!match) return null;
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }

  function isValidSemver(versionStr) {
    return parseSemver(versionStr) !== null;
  }

  /**
   * Compara dos versiones SemVer estrictas:
   * retorna > 0 si a > b, < 0 si a < b, 0 si son iguales.
   */
  function compareSemver(a, b) {
    const pa = parseSemver(a);
    const pb = parseSemver(b);
    if (!pa || !pb) {
      throw new Error(`Versión SemVer inválida al comparar "${a}" con "${b}"`);
    }
    for (let i = 0; i < 3; i++) {
      if (pa[i] !== pb[i]) return pa[i] - pb[i];
    }
    return 0;
  }

  /**
   * Calcula el nombre canónico de caché del Service Worker a partir de APP_NAME y APP_VERSION.
   */
  function getCacheName() {
    const slug = APP_NAME.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `${slug}-v${APP_VERSION}`;
  }

  /**
   * Resuelve de forma pura si debe mostrarse el aviso emergente de actualización
   * y qué entradas de novedades incluir (máximo `maxNotes` versiones recientes).
   */
  function resolveUpdateNoticeState(opts = {}) {
    const currentVersion = opts.currentVersion || APP_VERSION;
    const lastSeenVersion = String(opts.lastSeenVersion || '').trim();
    const releaseNotes = Array.isArray(opts.releaseNotes) ? opts.releaseNotes : RELEASE_NOTES;
    const maxNotes = typeof opts.maxNotes === 'number' && opts.maxNotes > 0 ? opts.maxNotes : 3;
    const alreadyShownInSession = Boolean(opts.alreadyShownInSession);
    const muteUpdateNotices = Boolean(opts.muteUpdateNotices);

    if (muteUpdateNotices) {
      return { shouldShow: false, reason: 'muted', isFirstInstall: false, notes: [], hasMore: false };
    }

    if (alreadyShownInSession) {
      return { shouldShow: false, reason: 'already-shown-in-session', isFirstInstall: false, notes: [], hasMore: false };
    }

    if (lastSeenVersion && lastSeenVersion === currentVersion) {
      return { shouldShow: false, reason: 'up-to-date', isFirstInstall: false, notes: [], hasMore: false };
    }

    // Si existe última versión vista y no es menor que la actual, tampoco mostrar
    if (lastSeenVersion && isValidSemver(lastSeenVersion) && isValidSemver(currentVersion)) {
      if (compareSemver(currentVersion, lastSeenVersion) <= 0) {
        return { shouldShow: false, reason: 'not-newer', isFirstInstall: false, notes: [], hasMore: false };
      }
    }

    // Primera instalación o preferencia antigua sin lastSeenVersion
    if (!lastSeenVersion) {
      const topEntry = releaseNotes.slice(0, 1);
      return {
        shouldShow: topEntry.length > 0,
        reason: 'first-install',
        isFirstInstall: true,
        notes: topEntry,
        hasMore: releaseNotes.length > 1
      };
    }

    // Hay una versión previa registrada: recopilar notas entre (lastSeenVersion, currentVersion]
    const pending = releaseNotes.filter(entry => {
      if (!entry || !isValidSemver(entry.version)) return false;
      if (!isValidSemver(lastSeenVersion)) return entry.version === currentVersion;
      return compareSemver(entry.version, lastSeenVersion) > 0 &&
        compareSemver(entry.version, currentVersion) <= 0;
    });

    const selected = pending.length ? pending : releaseNotes.slice(0, 1);
    return {
      shouldShow: selected.length > 0,
      reason: 'updated',
      isFirstInstall: false,
      notes: selected.slice(0, maxNotes),
      hasMore: selected.length > maxNotes || releaseNotes.length > selected.length
    };
  }

  const versionApi = {
    APP_NAME,
    APP_TAGLINE,
    APP_VERSION,
    APP_RELEASE_DATE,
    STUDIO_NAME,
    STUDIO_MEANING,
    RELEASE_NOTES,
    parseSemver,
    isValidSemver,
    compareSemver,
    getCacheName,
    resolveUpdateNoticeState
  };

  root.MatInteractivaVersion = versionApi;
  root.MatInteractiva = root.MatInteractiva || {};
  root.MatInteractiva.Version = versionApi;
})(typeof globalThis !== 'undefined' ? globalThis : self);
