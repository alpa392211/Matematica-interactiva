/* ==========================================================================
   MATETIC - Vista de Aviso y Responsabilidades Legales
   Archivo: js/views/legal.js
   Presenta de forma clara el descargo académico y técnico, la propiedad
   intelectual, las licencias de software libre locales (KaTeX y MathLive),
   la política de privacidad 100 % local y el uso de notificaciones.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function getAppName() {
    return (ns.Version && ns.Version.APP_NAME) || 'MateTic';
  }

  function getStudioName() {
    return (ns.Version && ns.Version.STUDIO_NAME) || 'ALPA Studio';
  }

  function getVersionLabel() {
    return (ns.Version && ns.Version.APP_VERSION) ? `v${ns.Version.APP_VERSION}` : '';
  }

  function renderLegalView(container) {
    if (!container) return;
    const appName = getAppName();
    const studioName = getStudioName();
    const versionLabel = getVersionLabel();

    container.innerHTML = `
      <div class="legal-view-wrap">
        <section class="subject-header-card">
          <div class="subject-header-top">
            <div class="subject-header-title-wrap">
              <div class="subject-header-symbol ${ns.ToolArtwork ? 'has-artwork' : ''}">${ns.ToolArtwork ? ns.ToolArtwork.getEmblem('legal', 52) : '⚖️'}</div>
              <div>
                <h1 class="subject-header-title">Aviso y Responsabilidades Legales</h1>
                <p class="subject-header-desc">
                  Condiciones de uso educativo, limitación de responsabilidad en cálculos, propiedad intelectual,
                  licencias de terceros locales y privacidad de datos de <strong>${appName}</strong> (${studioName} ${versionLabel}).
                </p>
              </div>
            </div>
          </div>
        </section>

        <div class="legal-sections-grid">
          <article class="content-card legal-card">
            <h2>1. Naturaleza Educativa y Alcance</h2>
            <p class="theory-paragraph">
              <strong>${appName}</strong> es una aplicación web educativa interactiva desarrollada por <strong>${studioName}</strong>
              con fines estrictamente formativos, personales y de apoyo docente en matemáticas. Su contenido, ejercicios,
              simuladores, formularios y cuadernos imprimibles complementan el estudio, pero <strong>no sustituyen</strong>
              la enseñanza formal, la evaluación institucional ni certificaciones académicas oficiales, ni crean relación contractual docente alguna.
            </p>
          </article>

          <article class="content-card legal-card">
            <h2>2. Exención de Responsabilidad en Cálculos Críticos</h2>
            <p class="theory-paragraph">
              Aunque las fórmulas, ejercicios, solucionarios paso a paso y motores simbólicos/numéricos de ${appName} se someten
              a pruebas automatizadas, el software se proporciona estrictamente <strong>«TAL CUAL» (<em>AS IS</em>) y «SEGÚN DISPONIBILIDAD»</strong>,
              con renuncia expresa a toda garantía implícita de exactitud absoluta, comerciabilidad o idoneidad para un fin particular.
            </p>
            <p class="theory-paragraph">
              El usuario asume la responsabilidad exclusiva de verificar de forma independiente cualquier resultado antes de aplicarlo
              en ingeniería, arquitectura, medicina, finanzas, aviación, seguridad industrial o decisiones legales y profesionales críticas.
              En ningún caso ${studioName} será responsable por daños directos, indirectos, incidentales, punitivos o lucro cesante derivados del uso o imposibilidad de uso de la aplicación.
            </p>
          </article>

          <article class="content-card legal-card">
            <h2>3. Privacidad y Almacenamiento 100 % Local</h2>
            <p class="theory-paragraph">
              <strong>${appName} respeta íntegramente tu privacidad:</strong> funciona de forma estática y sin conexión,
              <strong>no recopila datos personales</strong>, no utiliza cookies de rastreo, no incluye publicidad ni envía telemetría
              a servidores externos.
            </p>
            <p class="theory-paragraph">
              Todo tu progreso académico (XP, niveles, racha, temas estudiados, evaluaciones, favoritos de formularios y preferencias visuales)
              se guarda únicamente en el almacenamiento local de tu propio navegador (<code>localStorage</code>). Puedes borrar todos tus datos
              de manera definitiva en cualquier momento desde <strong>⚙️ Ajustes → Borrar todos los datos</strong>.
            </p>
          </article>

          <article class="content-card legal-card">
            <h2>4. Notificaciones Locales de Motivación</h2>
            <p class="theory-paragraph">
              Los recordatorios matutinos de motivación matemática se gestionan localmente en tu navegador y son
              <strong>100 % voluntarios y desactivables</strong> en cualquier momento desde <strong>⚙️ Ajustes</strong>
              o desde la configuración de permisos de tu sistema operativo. No utilizan servicios push de terceros ni suscripciones en la nube.
            </p>
          </article>

          <article class="content-card legal-card">
            <h2>5. Propiedad Intelectual y Licencias de Terceros (Open Source)</h2>
            <p class="theory-paragraph">
              Los textos didácticos, ejercicios, plantillas de impresión, motores propios e interfaz de ${appName} son obra original
              de <strong>${studioName}</strong>. El uso personal y educativo en aula (incluyendo la impresión de formularios,
              cuadernos de ejercicios, hojas milimétricas y hojas de procedimiento) está permitido conservando la atribución de la aplicación.
              Queda estrictamente prohibida la redistribución comercial, el reempaquetado con fines de lucro o la supresión de avisos de autoría.
            </p>
            <div class="legal-licenses-box">
              <strong>Bibliotecas de código abierto integradas localmente en <code>vendor/</code>:</strong>
              <ul>
                <li><strong>KaTeX</strong> — Motor tipográfico matemático de alta velocidad · <em>Licencia MIT</em> (archivo local: <code>vendor/katex/LICENSE</code>).</li>
                <li><strong>MathLive</strong> — Editor visual interactivo de fórmulas matemáticas · <em>Licencia MIT</em> (archivo local: <code>vendor/mathlive/LICENSE</code>).</li>
              </ul>
            </div>
          </article>

          <article class="content-card legal-card">
            <h2>6. Enlaces Externos y Apoyo Voluntario</h2>
            <p class="theory-paragraph">
              ${appName} no integra recursos de terceros en tiempo de ejecución ni rastreadores. Los únicos accesos externos
              disponibles de forma estrictamente voluntaria son la página de apoyo al creador en Ko-fi (al pulsar el botón)
              y el formulario <strong>Reportar un problema</strong> en el menú lateral. Al enviar un reporte se remiten únicamente
              la categoría, tu mensaje y datos técnicos básicos (versión de la app, vista actual, tamaño de pantalla y navegador),
              sin datos personales ni progreso de estudio.
            </p>
            <p class="theory-paragraph legal-meta-footnote">
              Responsable del proyecto educativo: <strong>${studioName}</strong> · Aplicación: <strong>${appName} ${versionLabel}</strong>.
            </p>
          </article>

          <article class="content-card legal-card">
            <h2>7. Uso de MateTic AI y Sistemas Automatizados (Solo Matemáticas)</h2>
            <p class="theory-paragraph">
              Las respuestas generadas por <strong>MateTic AI</strong> —tanto mediante el motor tutor determinista integrado como mediante
              eventuales modelos neuronales locales descargados opcionalmente por el usuario en su dispositivo— tienen carácter
              exclusivamente auxiliar y orientativo dentro del dominio matemático.
            </p>
            <p class="theory-paragraph">
              Todo resultado automatizado puede contener omisiones o errores de interpretación y exige verificación humana independiente.
              En caso de optar por descargas opcionales de modelos locales en futuras compilaciones móviles, el usuario asume el consumo
              de almacenamiento, memoria y batería de su propio equipo.
            </p>
          </article>

          <article class="content-card legal-card">
            <h2>8. Integridad Académica, Uso Prohibido y Aceptación Vinculante</h2>
            <p class="theory-paragraph">
              Queda terminantemente prohibido utilizar ${appName} o MateTic AI para cometer fraude académico, plagio o suplantación en
              exámenes supervisados o evaluaciones donde las herramientas auxiliares no estén autorizadas por la institución correspondiente.
            </p>
            <p class="theory-paragraph">
              El acceso y uso continuo de la aplicación implica la lectura, comprensión y aceptación plena y vinculante de todas las
              disposiciones y limitaciones de responsabilidad aquí establecidas.
            </p>
          </article>
        </div>
      </div>
    `;
  }

  ns.Views.Legal = {
    renderLegalView
  };
})(window.MatInteractiva);
