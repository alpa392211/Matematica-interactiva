/* ==========================================================================
   MATETIC - Herramienta: Cuaderno Imprimible (A Lápiz + Solucionario + Milimétricas + Procedimiento + Hojas)
   Archivo: js/tools/printable-worksheets.js
   Impresión estrictamente por separado en 5 secciones independientes:
     1) Hojas de Ejercicios para resolver a lápiz (selector manual de 30 ejercicios,
        filtro directos/aplicados, densidad configurable: 1, 2, 4, 6 u 8 por hoja).
     2) Solucionario Paso a Paso completo sin saltarse nada (máximo 1 o 2 por hoja).
     3) Hojas Milimétricas vectoriales exactas (Carta / A4 / Oficio · Hoja completa con
        margen o Área específica configurable · 5 plantillas técnicas).
     4) Hoja de Procedimiento estructurada y ordenada para desarrollar paso a paso
        cualquier ejercicio o problema.
     5) Hojas para Imprimir (Con raya, cuadriculado pequeño y cuadriculado grande en
        múltiples diseños y colores, con Nombre, Fecha y tipo de letra personalizable).
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const wsState = {
    activeTab: 'ejercicios', // 'ejercicios' | 'solucionario' | 'milimetrica' | 'procedimiento' | 'hojas'
    subjectId: 'geometria-analitica',
    topicId: 'todos',
    difficulty: 'progresiva',
    styleFilter: 'todos',    // 'todos' | 'directo' | 'aplicado'
    pageSize: 'letter',      // 'letter' | 'a4' | 'oficio'
    seed: 4821,
    pool: null,
    selectedIds: new Set(),
    selectorSearch: '',
    selectorOpen: false,
    advancedOpen: false,
    perPage: 4,              // 1 | 2 | 4 | 6 | 8
    solutionPerPage: 2,      // 1 | 2 (estrictamente máximo 2 para legibilidad)
    paperStyle: 'grid-plane',// 'blank' | 'grid' | 'lined' | 'grid-plane'
    showStudentHeader: true,
    showAllMethods: true,    // mostrar todos los métodos en cada solución del cuadernillo
    showMethodHints: true,   // sugerir métodos disponibles en la hoja de ejercicios
    customTitle: '',
    expandedSolutions: new Set(), // para vista en pantalla; al imprimir siempre salen todos
    // Pestaña 3: Hojas milimétricas
    milliType: 'cartesian',
    milliColor: 'verde',
    milliCopies: 1,
    milliHeader: true,
    milliCoverage: 'full',   // 'full' | 'region'
    milliRegion: 'half-top', // 'half-top' | 'half-bottom' | 'centered-box' | 'custom'
    milliCustomW: 14,
    milliCustomH: 12,
    // Pestaña 4: Hoja de procedimiento estructurada
    procPerPage: 1,          // 1 | 2
    procSteps: 6,            // 4 | 6 | 8
    procWorkBg: 'grid',      // 'grid' | 'lined' | 'blank'
    procShowJust: true,
    procShowSketch: false,
    procShowCheck: true,
    procCopies: 1,
    procTitle: '',
    // Pestaña 5: Hojas para imprimir (raya / cuadro chico / cuadro grande)
    nbType: 'raya',          // 'raya' | 'cuadro-chico' | 'cuadro-grande'
    nbDesign: 'margen',      // 'clasico' | 'margen' | 'punteado' | 'cornell' | 'marco-doble'
    nbColor: 'azul',         // 'azul' | 'gris' | 'verde' | 'rosa' | 'lila' | 'turquesa' | 'terracota'
    nbFont: 'moderna',       // 'moderna' | 'clasica' | 'cursiva' | 'manuscrita' | 'tecnica' | 'escolar'
    nbName: '',
    nbDate: '',
    nbShowHeader: true,
    nbCopies: 1,
    // Impresión ahorro de tinta / alto contraste B&N
    inkSaver: false
  };

  const delegatedContainers = new WeakSet();
  const debounceTimers = {};

  function scheduleDebounced(key, fn, delayMs) {
    if (debounceTimers[key]) {
      clearTimeout(debounceTimers[key]);
      delete debounceTimers[key];
    }
    debounceTimers[key] = setTimeout(() => {
      delete debounceTimers[key];
      fn();
    }, delayMs);
  }

  function clearDebounceTimers() {
    Object.keys(debounceTimers).forEach((key) => {
      clearTimeout(debounceTimers[key]);
      delete debounceTimers[key];
    });
  }

  function getExerciseSearchText(ex) {
    return `${toPlainOptionLabel(ex.title)} ${toPlainOptionLabel(ex.topicTitle)} ${ex.statement || ''} ${ex.index}`.toLowerCase();
  }

  function filterManualSelectorItemsInPlace(container) {
    const q = wsState.selectorSearch.trim().toLowerCase();
    container.querySelectorAll('.ws-manual-item').forEach((item) => {
      if (!q) {
        item.hidden = false;
        item.style.display = '';
        return;
      }
      const haystack = item.getAttribute('data-ws-search') || '';
      const exIdx = item.getAttribute('data-ws-index') || '';
      const isHidden = !(haystack.includes(q) || exIdx === q);
      item.hidden = isHidden;
      item.style.display = isHidden ? 'none' : '';
    });
  }

  function getAppName() {
    return (ns.Version && ns.Version.APP_NAME) || 'MateTic';
  }

  function renderRich(text) {
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(String(text || ''));
    }
    return String(text || '');
  }

  function renderBlockLatex(latex) {
    if (ns.MathRenderer && typeof ns.MathRenderer.renderDisplayLatex === 'function') {
      return ns.MathRenderer.renderDisplayLatex(String(latex || ''));
    }
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(`$$${latex}$$`);
    }
    return `<code>${latex}</code>`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toPlainOptionLabel(str) {
    return String(str || '')
      .replace(/\$/g, '')
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
      .replace(/\\times\b/g, '×')
      .replace(/\\mathbb\{R\}\^3/g, 'ℝ³')
      .replace(/\\mathbb\{R\}/g, 'ℝ')
      .replace(/\\([a-zA-Z]+)/g, '$1')
      .replace(/[{}]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getLevelLabel(lvl) {
    if (lvl === 'basico') return 'Básico';
    if (lvl === 'intermedio') return 'Intermedio';
    return 'Avanzado';
  }

  function renderNotationLegendStripHtml() {
    const engine = ns.WorksheetEngine;
    const legend = (engine && Array.isArray(engine.FORMAL_NOTATION_LEGEND) && engine.FORMAL_NOTATION_LEGEND.length)
      ? engine.FORMAL_NOTATION_LEGEND
      : [
          { symbol: '⇒', meaning: 'entonces (implica)' },
          { symbol: '⇔', meaning: 'si y solo si (equivale)' },
          { symbol: '∴', meaning: 'por lo tanto (conclusión)' },
          { symbol: '∵', meaning: 'porque / puesto que' },
          { symbol: '→', meaning: 'tiende a / asigna' },
          { symbol: '≈', meaning: 'aproximadamente' },
          { symbol: '■', meaning: 'fin de demostración' }
        ];
    return `
      <div class="ws-notation-strip" aria-label="Guía de expresiones y conectores matemáticos formales">
        <span class="ws-notation-strip-title">Notación formal:</span>
        ${legend.map((item) => `
          <span class="ws-notation-chip"><strong>${item.latex ? renderRich(`$${item.latex}$`) : escapeHtml(item.symbol)}</strong> ${escapeHtml(item.meaning)}</span>
        `).join('')}
      </div>
    `;
  }

  function syncDynamicPageSizeStyle(sizeId) {
    if (typeof document === 'undefined' || !ns.WorksheetEngine) return;
    const spec = ns.WorksheetEngine.getPageSizeSpec(sizeId);
    const oldFsStyle = document.getElementById('fs-dynamic-page-size');
    if (oldFsStyle && oldFsStyle.parentNode) {
      oldFsStyle.parentNode.removeChild(oldFsStyle);
    }
    let styleEl = document.getElementById('ws-dynamic-page-size');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'ws-dynamic-page-size';
    }
    const pageMargin = wsState.activeTab === 'hojas' ? '3.5mm' : '1cm';
    styleEl.textContent = `@page { size: ${spec.cssPageSize}; margin: ${pageMargin}; background: #FFFFFF; }`;
    if (document.head) {
      document.head.appendChild(styleEl);
    }
  }

  function ensurePool(selectCount = 12) {
    if (!ns.WorksheetEngine) return null;
    wsState.pool = ns.WorksheetEngine.generateWorksheetPool({
      subjectId: wsState.subjectId,
      topicId: wsState.topicId,
      difficulty: wsState.difficulty,
      styleFilter: wsState.styleFilter,
      seed: wsState.seed,
      count: 30
    });
    wsState.selectedIds = new Set(
      wsState.pool.exercises.slice(0, Math.min(selectCount, wsState.pool.exercises.length)).map((e) => e.id)
    );
    wsState.expandedSolutions = new Set(wsState.pool.exercises.map((e) => e.id));
    return wsState.pool;
  }

  function getSelectedExercises() {
    if (!wsState.pool) ensurePool(12);
    if (!wsState.pool) return [];
    return wsState.pool.exercises.filter((e) => wsState.selectedIds.has(e.id));
  }

  function getAvailableTopicsForSubject(subjectId) {
    const engine = ns.WorksheetEngine;
    if (!engine) return [];
    const seen = new Map();
    for (const tpl of engine.TEMPLATES) {
      if (subjectId !== 'todos' && tpl.subjectId !== subjectId) continue;
      if (!seen.has(tpl.topicId)) {
        seen.set(tpl.topicId, tpl.topicTitle);
      }
    }
    return Array.from(seen.entries()).map(([id, title]) => ({ id, title }));
  }

  function buildStudentHeaderHtml(docSubtitle, pageNum, totalPages) {
    const engine = ns.WorksheetEngine;
    const sizeSpec = engine.getPageSizeSpec(wsState.pageSize);
    const title = wsState.customTitle.trim() ||
      (engine.SUBJECT_LABELS[wsState.subjectId] || 'Práctica Matemática');
    const code = wsState.pool ? wsState.pool.seriesCode : 'SERIE-0001';
    return `
      <header class="ws-sheet-header">
        <div class="ws-sheet-header-top">
          <div class="ws-sheet-brand">
            <span class="ws-sheet-logo" aria-hidden="true">∫π</span>
            <div>
              <strong class="ws-sheet-org">${escapeHtml(getAppName())} · ${escapeHtml(docSubtitle)}</strong>
              <span class="ws-sheet-title">${escapeHtml(title)}</span>
            </div>
          </div>
          <div class="ws-sheet-meta">
            <span class="ws-meta-tag">${escapeHtml(sizeSpec.label)}</span>
            <span class="ws-meta-tag">${escapeHtml(code)}</span>
            <span class="ws-meta-tag">Hoja ${pageNum} de ${totalPages}</span>
          </div>
        </div>
        ${wsState.showStudentHeader ? `
          <div class="ws-student-fields">
            <div class="ws-field-line"><span>Nombre:</span><span class="ws-blank-line"></span></div>
            <div class="ws-field-line ws-field-sm"><span>Grupo:</span><span class="ws-blank-line"></span></div>
            <div class="ws-field-line ws-field-sm"><span>Fecha:</span><span class="ws-blank-line"></span></div>
            <div class="ws-field-line ws-field-xs"><span>Calif.:</span><span class="ws-blank-line"></span></div>
          </div>
        ` : ''}
      </header>
    `;
  }

  function renderPageSizeSelectHtml() {
    const engine = ns.WorksheetEngine;
    return `
      <select id="ws-page-size-select" class="ws-input-control ws-page-size-select" data-ws-page-size="select" aria-label="Tamaño de hoja para imprimir">
        ${Object.values(engine.PAGE_SIZES).map((sz) => `
          <option value="${sz.id}" ${wsState.pageSize === sz.id ? 'selected' : ''}>
            ${escapeHtml(sz.label.split(' ')[0])} · ${escapeHtml(sz.dimsLabel)}
          </option>
        `).join('')}
      </select>
    `;
  }

  /* ------------------------------------------------------------------------
     Renderizado Pestaña 1: Hojas de Ejercicios a Lápiz (1/2/4/6/8 por hoja)
     ------------------------------------------------------------------------ */
  function renderExercisesPreviewHtml() {
    const engine = ns.WorksheetEngine;
    const selected = getSelectedExercises();
    if (!selected.length) {
      return `
        <div class="ws-empty-state">
          <p>No hay ejercicios seleccionados. Marca al menos uno en <strong>Opciones avanzadas y selección manual</strong>.</p>
        </div>
      `;
    }

    const { perPage, pages } = engine.paginateExercises(selected, wsState.perPage);
    const totalPages = pages.length;
    const styleClass = `ws-workarea-${wsState.paperStyle}`;
    const sizeSpec = engine.getPageSizeSpec(wsState.pageSize);

    return pages.map((pageItems, pIdx) => `
      <section class="ws-paper-sheet ws-paper-exercises ws-size-${sizeSpec.id}" data-ws-page="${pIdx + 1}" data-page-size="${sizeSpec.id}">
        ${buildStudentHeaderHtml('Cuaderno de Ejercicios (A Lápiz)', pIdx + 1, totalPages)}
        ${pIdx === 0 ? renderNotationLegendStripHtml() : ''}
        <div class="ws-exercises-grid ws-grid-${perPage}">
          ${pageItems.map((ex) => {
            const showMiniPlane = wsState.paperStyle === 'grid-plane' && ex.needsPlane && perPage <= 6;
            const styleBadge = ex.style === 'directo'
              ? '<span class="ws-ex-style-tag ws-style-directo">∑ Directo</span>'
              : '';
            const methodNames = [];
            if (ex.primaryMethodName) methodNames.push(ex.primaryMethodName.replace(/^Método\s+\d+\s*:\s*/i, ''));
            if (Array.isArray(ex.alternativeMethods)) {
              ex.alternativeMethods.forEach((am) => {
                if (am && am.methodName) methodNames.push(am.methodName.replace(/^Método\s+\d+\s*:\s*/i, ''));
              });
            }
            const methodsHintHtml = (wsState.showMethodHints && methodNames.length && perPage <= 6)
              ? `<div class="ws-ex-methods-hint"><strong>Métodos:</strong> ${renderRich(methodNames.join(' · '))}</div>`
              : '';
            return `
              <article class="ws-exercise-box">
                <div class="ws-ex-head">
                  <span class="ws-ex-num">Ejercicio ${ex.index}</span>
                  <span class="ws-ex-topic">${renderRich(escapeHtml(ex.topicTitle))}</span>
                  ${styleBadge}
                  <span class="ws-ex-lvl ws-lvl-${ex.level}">${getLevelLabel(ex.level)}</span>
                </div>
                <div class="ws-ex-statement">${renderRich(ex.statement)}</div>
                ${methodsHintHtml}
                <div class="ws-ex-workspace ${styleClass}">
                  ${showMiniPlane ? `<div class="ws-mini-plane-wrap">${engine.buildMiniPlaneSvg()}</div>` : ''}
                </div>
                <div class="ws-ex-answer-line">
                  <span>${renderRich('$\\therefore$')} Respuesta final:</span>
                  <span class="ws-answer-blank"></span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
        <footer class="ws-sheet-footer">
          <span>${escapeHtml(getAppName())} · Hoja para resolver a lápiz (${perPage}/hoja · ${escapeHtml(sizeSpec.label)})</span>
          <span>${escapeHtml(wsState.pool.seriesCode)} · ${renderRich('Redacta tus pasos con $\\implies$, $\\iff$ y concluye con $\\therefore$')}</span>
        </footer>
      </section>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     Renderizado Pestaña 2: Solucionario Paso a Paso Separado (Máx. 1 o 2/hoja)
     ------------------------------------------------------------------------ */
  function renderSolutionsPreviewHtml() {
    const engine = ns.WorksheetEngine;
    const selected = getSelectedExercises();
    if (!selected.length) {
      return `
        <div class="ws-empty-state">
          <p>Selecciona ejercicios en la pestaña <strong>Hojas a Lápiz</strong> para ver e imprimir su solucionario paso a paso.</p>
        </div>
      `;
    }

    const { perPage, pages } = engine.paginateSolutions(selected, wsState.solutionPerPage);
    const totalPages = pages.length;
    const sizeSpec = engine.getPageSizeSpec(wsState.pageSize);

    return pages.map((pageItems, pIdx) => `
      <section class="ws-paper-sheet ws-paper-solutions ws-size-${sizeSpec.id}" data-ws-sol-page="${pIdx + 1}" data-page-size="${sizeSpec.id}">
        ${buildStudentHeaderHtml('Solucionario Paso a Paso (Todos los Métodos)', pIdx + 1, totalPages)}
        ${renderNotationLegendStripHtml()}
        <div class="ws-solutions-stack ws-sol-grid-${perPage}">
          ${pageItems.map((ex) => {
            const isOpen = wsState.expandedSolutions.has(ex.id);
            const altMethods = Array.isArray(ex.alternativeMethods) ? ex.alternativeMethods : [];
            const totalMethods = 1 + altMethods.length;
            return `
              <article class="ws-solution-card ${isOpen ? 'is-expanded' : 'is-collapsed'}" data-sol-id="${ex.id}">
                <div class="ws-sol-head">
                  <div class="ws-sol-head-left">
                    <span class="ws-ex-num">Solución #${ex.index}</span>
                    <strong class="ws-sol-title">${renderRich(escapeHtml(ex.title))}</strong>
                    ${ex.style === 'directo' ? '<span class="ws-ex-style-tag ws-style-directo">∑ Directo</span>' : ''}
                    <span class="ws-ex-style-tag ws-style-methods">🧭 ${totalMethods} ${totalMethods === 1 ? 'método' : 'métodos'}</span>
                    <span class="ws-ex-lvl ws-lvl-${ex.level}">${getLevelLabel(ex.level)}</span>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm no-print ws-sol-toggle-btn" data-ws-toggle-sol="${ex.id}">
                    ${isOpen ? '🙈 Ocultar' : '👁️ Ver paso a paso'}
                  </button>
                </div>

                <div class="ws-sol-problem">
                  <strong>Enunciado:</strong> ${renderRich(ex.statement)}
                </div>

                <div class="ws-sol-body">
                  ${ex.givenData.length ? `
                    <div class="ws-sol-given">
                      <strong>Datos y fórmula base:</strong>
                      <ul>
                        ${ex.givenData.map((d) => `<li>${renderRich(d)}</li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}

                  ${ex.primaryMethodName ? `
                    <div class="ws-sol-primary-method-bar">
                      <strong>🧭 ${renderRich(escapeHtml(ex.primaryMethodName))}</strong>
                      <span>${renderRich('Desarrollo paso a paso con conectores formales ($\\implies$, $\\iff$, $\\because$, $\\therefore$)')}</span>
                    </div>
                  ` : ''}

                  <ol class="ws-atomic-steps">
                    ${ex.detailedSteps.map((st) => `
                      <li class="ws-atomic-step">
                        <div class="ws-step-header">
                          <span class="ws-step-badge">Paso ${st.stepNum}</span>
                          <strong class="ws-step-action">${renderRich(st.action)}</strong>
                        </div>
                        <p class="ws-step-why"><em>¿Qué hacemos y por qué?</em> ${renderRich(st.why)}</p>
                        <div class="ws-step-math">${renderBlockLatex(st.math)}</div>
                      </li>
                    `).join('')}
                  </ol>

                  ${wsState.showAllMethods && altMethods.length ? `
                    <div class="ws-sol-alt-methods">
                      <div class="ws-sol-alt-heading">🔄 Otras formas de resolver este mismo problema (${altMethods.length})</div>
                      <div class="ws-sol-alt-list">
                        ${altMethods.map((am) => `
                          <div class="ws-sol-alt-card">
                            <div class="ws-sol-alt-head">
                              <strong>${renderRich(escapeHtml(am.methodName))}</strong>
                              ${am.whenToUse ? `<span class="ws-sol-alt-when">${renderRich(am.whenToUse)}</span>` : ''}
                            </div>
                            <ol class="ws-sol-alt-steps">
                              ${(am.steps || []).map((stepText) => `<li>${renderRich(stepText)}</li>`).join('')}
                            </ol>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}

                  ${ex.verification ? `
                    <div class="ws-sol-verify">
                      <strong>✓ Comprobación:</strong> ${renderRich(ex.verification)}
                    </div>
                  ` : ''}

                  <div class="ws-sol-final">
                    <strong>Conclusión / Respuesta Final:</strong> ${renderRich(ex.finalAnswer)}
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
        <footer class="ws-sheet-footer">
          <span>${escapeHtml(getAppName())} · Solucionario completo paso a paso (máx. ${perPage}/hoja · ${escapeHtml(sizeSpec.label)})</span>
          <span>${escapeHtml(wsState.pool.seriesCode)} · Página ${pIdx + 1}/${totalPages}</span>
        </footer>
      </section>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     Renderizado Pestaña 3: Hojas Milimétricas Independientes (SVG exacto)
     ------------------------------------------------------------------------ */
  function renderMillimeterPreviewHtml() {
    const engine = ns.WorksheetEngine;
    const copies = Math.max(1, Math.min(8, Number(wsState.milliCopies) || 1));
    const typeObj = engine.MILLIMETER_TYPES.find((t) => t.id === wsState.milliType) || engine.MILLIMETER_TYPES[0];
    const sizeSpec = engine.getPageSizeSpec(wsState.pageSize);
    const regionObj = engine.MILLIMETER_REGIONS.find((r) => r.id === wsState.milliRegion) || engine.MILLIMETER_REGIONS[0];
    const coverageTag = wsState.milliCoverage === 'full'
      ? 'Hoja completa (con margen)'
      : (wsState.milliRegion === 'custom'
        ? `Área específica (${wsState.milliCustomW} × ${wsState.milliCustomH} cm)`
        : `Área específica · ${regionObj.label}`);

    const svgMarkup = engine.buildMillimeterSheetSvg({
      type: wsState.milliType,
      color: wsState.milliColor,
      pageSize: wsState.pageSize,
      hasHeader: wsState.milliHeader,
      coverage: wsState.milliCoverage,
      regionPreset: wsState.milliRegion,
      customWidthCm: wsState.milliCustomW,
      customHeightCm: wsState.milliCustomH
    });

    const pages = [];
    for (let i = 1; i <= copies; i++) {
      pages.push(`
        <section class="ws-paper-sheet ws-milli-page ws-size-${sizeSpec.id}" data-ws-milli-page="${i}" data-page-size="${sizeSpec.id}">
          ${wsState.milliHeader ? `
            <header class="ws-milli-header">
              <div class="ws-milli-header-brand">
                <strong>${escapeHtml(getAppName())} · ${escapeHtml(typeObj.label)}</strong>
                <span>${escapeHtml(sizeSpec.label)} (${escapeHtml(sizeSpec.dimsLabel)}) · ${escapeHtml(coverageTag)} · Hoja ${i}/${copies}</span>
              </div>
              <div class="ws-student-fields ws-student-fields-compact">
                <div class="ws-field-line"><span>Nombre:</span><span class="ws-blank-line"></span></div>
                <div class="ws-field-line ws-field-sm"><span>Tema / Gráfica:</span><span class="ws-blank-line"></span></div>
                <div class="ws-field-line ws-field-xs"><span>Fecha:</span><span class="ws-blank-line"></span></div>
              </div>
            </header>
          ` : ''}
          <div class="ws-milli-svg-wrap">${svgMarkup}</div>
        </section>
      `);
    }
    return pages.join('');
  }

  /* ------------------------------------------------------------------------
     Renderizado Pestaña 4: Hoja de Procedimiento Estructurada
     ------------------------------------------------------------------------ */
  function renderProcedurePreviewHtml() {
    const engine = ns.WorksheetEngine;
    return engine.buildProcedureSheetsHtml({
      pageSize: wsState.pageSize,
      perPage: wsState.procPerPage,
      stepsCount: wsState.procSteps,
      workBg: wsState.procWorkBg,
      showJustification: wsState.procShowJust,
      showSketch: wsState.procShowSketch,
      showCheck: wsState.procShowCheck,
      copies: wsState.procCopies,
      customTitle: wsState.procTitle,
      showStudentHeader: wsState.showStudentHeader,
      appName: getAppName()
    });
  }

  /* ------------------------------------------------------------------------
     Renderizado Pestaña 5: Hojas para Imprimir (Raya / Cuadro chico / grande)
     ------------------------------------------------------------------------ */
  function renderNotebookPreviewHtml() {
    const engine = ns.WorksheetEngine;
    return engine.buildNotebookSheetsHtml({
      type: wsState.nbType,
      design: wsState.nbDesign,
      color: wsState.nbColor,
      font: wsState.nbFont,
      pageSize: wsState.pageSize,
      showHeader: wsState.nbShowHeader,
      studentName: wsState.nbName,
      sheetDate: wsState.nbDate,
      copies: wsState.nbCopies
    });
  }

  /* ------------------------------------------------------------------------
     Selector Manual de los 30 Ejercicios
     ------------------------------------------------------------------------ */
  function renderManualSelectorHtml() {
    if (!wsState.pool) ensurePool(12);
    const q = wsState.selectorSearch.trim().toLowerCase();
    const selCount = getSelectedExercises().length;
    const pagesNeeded = selCount ? Math.ceil(selCount / wsState.perPage) : 0;

    return `
      <details class="ws-selector-panel content-card no-print" ${wsState.selectorOpen ? 'open' : ''}>
        <summary class="ws-selector-summary">
          <div>
            <strong>🎯 Selector Manual de los 30 Ejercicios (${wsState.pool.seriesCode})</strong>
            <span class="ws-selector-meta">Seleccionados: <b>${selCount} / 30</b> · Ocuparán <b>${pagesNeeded} ${pagesNeeded === 1 ? 'hoja' : 'hojas'}</b> a lápiz (${wsState.perPage}/hoja)</span>
          </div>
          <span class="ws-selector-chevron" aria-hidden="true">▾</span>
        </summary>

        <div class="ws-selector-body">
          <div class="ws-selector-toolbar">
            <input
              type="search"
              id="ws-selector-search"
              class="ws-input-control"
              value="${escapeHtml(wsState.selectorSearch)}"
              placeholder="Filtrar dentro de los 30 ejercicios (ej. elipse, tangente, #5)..."
              aria-label="Filtrar en los 30 ejercicios" />
            <div class="ws-quick-select-btns" role="group" aria-label="Selección rápida de cantidad">
              <button type="button" class="btn btn-outline btn-sm" data-ws-pick-n="4">4</button>
              <button type="button" class="btn btn-outline btn-sm" data-ws-pick-n="8">8</button>
              <button type="button" class="btn btn-outline btn-sm" data-ws-pick-n="12">12</button>
              <button type="button" class="btn btn-outline btn-sm" data-ws-pick-n="16">16</button>
              <button type="button" class="btn btn-outline btn-sm" data-ws-pick-n="20">20</button>
              <button type="button" class="btn btn-primary btn-sm" data-ws-pick-n="30">Todos (30)</button>
              <button type="button" class="btn btn-outline btn-sm" data-ws-pick-n="0">Limpiar</button>
            </div>
          </div>

          <div class="ws-manual-grid">
            ${wsState.pool.exercises.map((ex) => {
              const checked = wsState.selectedIds.has(ex.id);
              const searchText = getExerciseSearchText(ex);
              const isHidden = Boolean(q && !(searchText.includes(q) || String(ex.index) === q));
              return `
                <label class="ws-manual-item ${checked ? 'is-checked' : ''}" data-ws-search="${escapeHtml(searchText)}" data-ws-index="${ex.index}" ${isHidden ? 'hidden style="display:none;"' : ''}>
                  <input type="checkbox" class="ws-manual-checkbox" data-ws-check="${ex.id}" ${checked ? 'checked' : ''} />
                  <div class="ws-manual-item-content">
                    <div class="ws-manual-item-head">
                      <span class="ws-ex-num">#${ex.index}</span>
                      <span class="ws-ex-topic">${renderRich(escapeHtml(ex.topicTitle))}</span>
                      ${ex.style === 'directo' ? '<span class="ws-ex-style-tag ws-style-directo">∑ Directo</span>' : ''}
                      <span class="ws-ex-lvl ws-lvl-${ex.level}">${getLevelLabel(ex.level)}</span>
                    </div>
                    <div class="ws-manual-item-title">${renderRich(escapeHtml(ex.title))}</div>
                    <div class="ws-manual-item-preview">${renderRich(ex.statement)}</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      </details>
    `;
  }

  function getActivePrintButtonLabel() {
    const selectedCount = getSelectedExercises().length;
    const exPagesCount = selectedCount ? Math.ceil(selectedCount / wsState.perPage) : 0;
    const solPagesCount = selectedCount ? Math.ceil(selectedCount / wsState.solutionPerPage) : 0;
    const sizeLabel = ns.WorksheetEngine.getPageSizeSpec(wsState.pageSize).label.split(' ')[0];

    if (wsState.activeTab === 'ejercicios') {
      return `🖨️ Imprimir Ejercicios (${exPagesCount} ${exPagesCount === 1 ? 'hoja' : 'hojas'} · ${sizeLabel})`;
    }
    if (wsState.activeTab === 'solucionario') {
      return `🖨️ Imprimir Solucionario (${solPagesCount} ${solPagesCount === 1 ? 'hoja' : 'hojas'} · ${sizeLabel})`;
    }
    if (wsState.activeTab === 'milimetrica') {
      return `🖨️ Imprimir Milimétricas (${wsState.milliCopies} ${wsState.milliCopies === 1 ? 'hoja' : 'hojas'} · ${sizeLabel})`;
    }
    if (wsState.activeTab === 'hojas') {
      return `🖨️ Imprimir Hojas (${wsState.nbCopies} ${wsState.nbCopies === 1 ? 'hoja' : 'hojas'} · ${sizeLabel})`;
    }
    return `🖨️ Imprimir Hoja de Procedimiento (${wsState.procCopies} ${wsState.procCopies === 1 ? 'hoja' : 'hojas'} · ${sizeLabel})`;
  }

  /* ------------------------------------------------------------------------
     Vista Principal de la Herramienta
     ------------------------------------------------------------------------ */
  function renderPrintableWorksheetsView(container, preset = null) {
    if (!container || !ns.WorksheetEngine) return;

    if (preset && typeof preset === 'object') {
      if (preset.tab && ['ejercicios', 'solucionario', 'milimetrica', 'procedimiento', 'hojas'].includes(preset.tab)) {
        wsState.activeTab = preset.tab;
      }
      if (preset.subjectId) {
        wsState.subjectId = preset.subjectId;
        const availableTopics = getAvailableTopicsForSubject(wsState.subjectId);
        wsState.topicId = (preset.topicId && availableTopics.some((t) => t.id === preset.topicId))
          ? preset.topicId
          : 'todos';
        ensurePool(12);
      }
    }
    if (!wsState.pool) {
      ensurePool(12);
    }

    clearDebounceTimers();
    syncDynamicPageSizeStyle(wsState.pageSize);

    const engine = ns.WorksheetEngine;
    const topicsForSubj = getAvailableTopicsForSubject(wsState.subjectId);
    const sizeSpec = engine.getPageSizeSpec(wsState.pageSize);
    const maxCustomH = wsState.milliHeader ? Math.floor(sizeSpec.usableHWithHeader / 10) : Math.floor(sizeSpec.usableH / 10);

    const renderSubjectTopicEssentialHtml = () => `
      <div class="ws-control-group ws-essential-subject-topic">
        <label class="ws-control-label" for="ws-subject-select">Materia / Tema</label>
        <div class="ws-subject-topic-pair">
          <select id="ws-subject-select" class="ws-input-control" aria-label="Materia del cuaderno">
            ${Object.entries(engine.SUBJECT_LABELS).map(([id, label]) => `
              <option value="${id}" ${wsState.subjectId === id ? 'selected' : ''}>${escapeHtml(label)}</option>
            `).join('')}
          </select>
          <select id="ws-topic-select" class="ws-input-control" aria-label="Tema específico">
            <option value="todos" ${wsState.topicId === 'todos' ? 'selected' : ''}>Todos los temas</option>
            ${topicsForSubj.map((t) => `
              <option value="${t.id}" ${wsState.topicId === t.id ? 'selected' : ''}>${escapeHtml(toPlainOptionLabel(t.title))}</option>
            `).join('')}
          </select>
        </div>
      </div>
    `;

    const renderPrintActionEssentialHtml = () => `
      <div class="ws-control-group ws-essential-action">
        <button type="button" class="btn btn-primary" id="btn-ws-print-active">
          ${getActivePrintButtonLabel()}
        </button>
      </div>
    `;

    let controlsPanelHtml = '';

    if (wsState.activeTab === 'ejercicios') {
      controlsPanelHtml = `
        <div class="ws-essentials-grid">
          ${renderSubjectTopicEssentialHtml()}

          <div class="ws-control-group">
            <span class="ws-control-label">Ejercicios por hoja</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Ejercicios por página">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              ${engine.ALLOWED_EXERCISE_PER_PAGE.map((n) => `
                <button type="button" class="ws-pill-btn ${wsState.perPage === n ? 'active' : ''}" data-ws-per-page="${n}">
                  ${n}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Estilo del espacio</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Estilo del espacio de escritura">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              <button type="button" class="ws-pill-btn ${wsState.paperStyle === 'blank' ? 'active' : ''}" data-ws-paper-style="blank">Blanco</button>
              <button type="button" class="ws-pill-btn ${wsState.paperStyle === 'grid' ? 'active' : ''}" data-ws-paper-style="grid">Cuadrícula</button>
              <button type="button" class="ws-pill-btn ${wsState.paperStyle === 'lined' ? 'active' : ''}" data-ws-paper-style="lined">Renglones</button>
              <button type="button" class="ws-pill-btn ${wsState.paperStyle === 'grid-plane' ? 'active' : ''}" data-ws-paper-style="grid-plane">Cuad. + Plano</button>
            </div>
          </div>

          ${renderPrintActionEssentialHtml()}
        </div>

        <details class="ws-advanced-accordion no-print" id="ws-advanced-options" ${wsState.advancedOpen ? 'open' : ''}>
          <summary>Opciones avanzadas y selección manual</summary>
          <div class="ws-advanced-body">
            <div class="ws-controls-grid">
              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-custom-title">Título personalizado del encabezado</label>
                <input
                  type="text"
                  id="ws-custom-title"
                  class="ws-input-control"
                  value="${escapeHtml(wsState.customTitle)}"
                  placeholder="Ej. Tarea 4 — Secciones Cónicas y Derivadas" />
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-page-size-select">Tamaño de hoja (<span class="ws-page-size-dims">${escapeHtml(sizeSpec.dimsLabel)}</span>)</label>
                ${renderPageSizeSelectHtml()}
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-difficulty-select">Dificultad de la serie de 30</label>
                <select id="ws-difficulty-select" class="ws-input-control">
                  <option value="progresiva" ${wsState.difficulty === 'progresiva' ? 'selected' : ''}>Progresiva (Básico → Avanzado)</option>
                  <option value="basico" ${wsState.difficulty === 'basico' ? 'selected' : ''}>Solo Básico</option>
                  <option value="intermedio" ${wsState.difficulty === 'intermedio' ? 'selected' : ''}>Solo Intermedio</option>
                  <option value="avanzado" ${wsState.difficulty === 'avanzado' ? 'selected' : ''}>Solo Avanzado</option>
                </select>
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-style-select">Estilo (directos / aplicados)</label>
                <select id="ws-style-select" class="ws-input-control">
                  <option value="todos" ${wsState.styleFilter === 'todos' ? 'selected' : ''}>Mixto (Directos + Aplicados)</option>
                  <option value="directo" ${wsState.styleFilter === 'directo' ? 'selected' : ''}>∑ Directos</option>
                  <option value="aplicado" ${wsState.styleFilter === 'aplicado' ? 'selected' : ''}>🌍 Aplicados</option>
                </select>
              </div>
            </div>

            <div class="ws-controls-row-secondary">
              <div class="ws-control-actions-right">
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-toggle-method-hints" ${wsState.showMethodHints ? 'checked' : ''} />
                  <span>Sugerir métodos</span>
                </label>
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-toggle-student-header" ${wsState.showStudentHeader ? 'checked' : ''} />
                  <span>Datos del alumno</span>
                </label>
                <button type="button" class="btn btn-outline btn-sm" id="btn-ws-new-series">
                  🔄 Nueva serie de 30
                </button>
              </div>
            </div>

            ${renderManualSelectorHtml()}
          </div>
        </details>
      `;
    } else if (wsState.activeTab === 'solucionario') {
      controlsPanelHtml = `
        <div class="ws-essentials-grid">
          ${renderSubjectTopicEssentialHtml()}

          <div class="ws-control-group">
            <span class="ws-control-label">Soluciones por hoja (máx. 2)</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Soluciones por hoja">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              <button type="button" class="ws-pill-btn ${wsState.solutionPerPage === 1 ? 'active' : ''}" data-ws-sol-per-page="1">1 / hoja</button>
              <button type="button" class="ws-pill-btn ${wsState.solutionPerPage === 2 ? 'active' : ''}" data-ws-sol-per-page="2">2 / hoja</button>
            </div>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Vista en pantalla</span>
            <div class="ws-density-pills">
              <button type="button" class="btn btn-outline btn-sm" id="btn-ws-expand-all-sol">👁️ Expandir todos</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-ws-collapse-all-sol">🙈 Ocultar todos</button>
            </div>
          </div>

          ${renderPrintActionEssentialHtml()}
        </div>

        <details class="ws-advanced-accordion no-print" id="ws-advanced-options" ${wsState.advancedOpen ? 'open' : ''}>
          <summary>Opciones avanzadas y selección manual</summary>
          <div class="ws-advanced-body">
            <div class="ws-controls-grid">
              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-custom-title">Título personalizado del encabezado</label>
                <input
                  type="text"
                  id="ws-custom-title"
                  class="ws-input-control"
                  value="${escapeHtml(wsState.customTitle)}"
                  placeholder="Ej. Tarea 4 — Secciones Cónicas y Derivadas" />
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-page-size-select">Tamaño de hoja (<span class="ws-page-size-dims">${escapeHtml(sizeSpec.dimsLabel)}</span>)</label>
                ${renderPageSizeSelectHtml()}
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-difficulty-select">Dificultad de la serie de 30</label>
                <select id="ws-difficulty-select" class="ws-input-control">
                  <option value="progresiva" ${wsState.difficulty === 'progresiva' ? 'selected' : ''}>Progresiva (Básico → Avanzado)</option>
                  <option value="basico" ${wsState.difficulty === 'basico' ? 'selected' : ''}>Solo Básico</option>
                  <option value="intermedio" ${wsState.difficulty === 'intermedio' ? 'selected' : ''}>Solo Intermedio</option>
                  <option value="avanzado" ${wsState.difficulty === 'avanzado' ? 'selected' : ''}>Solo Avanzado</option>
                </select>
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-style-select">Estilo (directos / aplicados)</label>
                <select id="ws-style-select" class="ws-input-control">
                  <option value="todos" ${wsState.styleFilter === 'todos' ? 'selected' : ''}>Mixto (Directos + Aplicados)</option>
                  <option value="directo" ${wsState.styleFilter === 'directo' ? 'selected' : ''}>∑ Directos</option>
                  <option value="aplicado" ${wsState.styleFilter === 'aplicado' ? 'selected' : ''}>🌍 Aplicados</option>
                </select>
              </div>
            </div>

            <div class="ws-controls-row-secondary">
              <div class="ws-control-actions-right">
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-toggle-all-methods" ${wsState.showAllMethods ? 'checked' : ''} />
                  <span>Incluir todos los métodos</span>
                </label>
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-toggle-student-header" ${wsState.showStudentHeader ? 'checked' : ''} />
                  <span>Datos del alumno</span>
                </label>
                <button type="button" class="btn btn-outline btn-sm" id="btn-ws-new-series">
                  🔄 Nueva serie de 30
                </button>
              </div>
            </div>
          </div>
        </details>
      `;
    } else if (wsState.activeTab === 'milimetrica') {
      controlsPanelHtml = `
        <div class="ws-essentials-grid">
          <div class="ws-control-group">
            <label class="ws-control-label" for="ws-milli-type">Diseño de hoja milimétrica</label>
            <select id="ws-milli-type" class="ws-input-control">
              ${engine.MILLIMETER_TYPES.map((t) => `
                <option value="${t.id}" ${wsState.milliType === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>
              `).join('')}
            </select>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Cobertura</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Cobertura de la cuadrícula milimétrica">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              <button type="button" class="ws-pill-btn ${wsState.milliCoverage === 'full' ? 'active' : ''}" data-ws-milli-coverage="full">
                Hoja completa
              </button>
              <button type="button" class="ws-pill-btn ${wsState.milliCoverage === 'region' ? 'active' : ''}" data-ws-milli-coverage="region">
                Área específica
              </button>
            </div>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Color técnico</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Color de hoja milimétrica">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              ${Object.entries(engine.MILLIMETER_THEMES).map(([k, info]) => `
                <button type="button" class="ws-pill-btn ${wsState.milliColor === k ? 'active' : ''}" data-ws-milli-color="${k}">
                  <span class="ws-color-dot" style="background:${info.mm10};"></span>
                  ${escapeHtml(info.label.split(' ')[0])}
                </button>
              `).join('')}
            </div>
          </div>

          ${renderPrintActionEssentialHtml()}
        </div>

        <details class="ws-advanced-accordion no-print" id="ws-advanced-options" ${wsState.advancedOpen ? 'open' : ''}>
          <summary>Opciones avanzadas y medidas del área</summary>
          <div class="ws-advanced-body">
            <div class="ws-controls-grid">
              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-page-size-select">Tamaño de hoja (<span class="ws-page-size-dims">${escapeHtml(sizeSpec.dimsLabel)}</span>)</label>
                ${renderPageSizeSelectHtml()}
              </div>

              <div class="ws-control-group" id="ws-milli-region-group" ${wsState.milliCoverage === 'region' ? '' : 'hidden'}>
                <label class="ws-control-label" for="ws-milli-region">Distribución del área milimétrica</label>
                <select id="ws-milli-region" class="ws-input-control">
                  ${engine.MILLIMETER_REGIONS.map((r) => `
                    <option value="${r.id}" ${wsState.milliRegion === r.id ? 'selected' : ''}>${escapeHtml(r.label)}</option>
                  `).join('')}
                </select>
              </div>

              <div class="ws-control-group" id="ws-milli-custom-dims-group" ${wsState.milliCoverage === 'region' && wsState.milliRegion === 'custom' ? '' : 'hidden'}>
                <span class="ws-control-label">Dimensiones exactas del área (cm)</span>
                <div class="ws-custom-dims-row">
                  <label class="ws-dim-input-wrap">
                    <span>Ancho</span>
                    <input type="number" id="ws-milli-custom-w" class="ws-input-control" min="6" max="19" step="0.5" value="${wsState.milliCustomW}" />
                    <span>cm</span>
                  </label>
                  <label class="ws-dim-input-wrap">
                    <span>Alto</span>
                    <input type="number" id="ws-milli-custom-h" class="ws-input-control" min="6" max="${maxCustomH}" step="0.5" value="${Math.min(wsState.milliCustomH, maxCustomH)}" />
                    <span>cm</span>
                  </label>
                </div>
              </div>
            </div>

            <div class="ws-controls-row-secondary">
              <div class="ws-control-group">
                <span class="ws-control-label">Cantidad de hojas</span>
                <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Cantidad de hojas milimétricas">
                  <span class="lg-liquid-glider" aria-hidden="true"></span>
                  ${[1, 2, 4, 6].map((n) => `
                    <button type="button" class="ws-pill-btn ${wsState.milliCopies === n ? 'active' : ''}" data-ws-milli-copies="${n}">
                      ${n} ${n === 1 ? 'hoja' : 'hojas'}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="ws-control-actions-right">
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-toggle-milli-header" ${wsState.milliHeader ? 'checked' : ''} />
                  <span>Encabezado (Nombre / Tema / Fecha)</span>
                </label>
              </div>
            </div>
          </div>
        </details>
      `;
    } else if (wsState.activeTab === 'procedimiento') {
      controlsPanelHtml = `
        <div class="ws-essentials-grid">
          <div class="ws-control-group">
            <span class="ws-control-label">Ejercicios por hoja</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Bloques de procedimiento por hoja">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              <button type="button" class="ws-pill-btn ${wsState.procPerPage === 1 ? 'active' : ''}" data-ws-proc-per="1">1 / hoja</button>
              <button type="button" class="ws-pill-btn ${wsState.procPerPage === 2 ? 'active' : ''}" data-ws-proc-per="2">2 / hoja</button>
            </div>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Pasos numerados</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Cantidad de pasos numerados">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              ${[4, 6, 8].map((n) => `
                <button type="button" class="ws-pill-btn ${wsState.procSteps === n ? 'active' : ''}" data-ws-proc-steps="${n}" ${wsState.procPerPage === 2 && n > 4 ? 'disabled title="En modo 2/hoja se usan 4 pasos compactos"' : ''}>
                  ${n} pasos
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Fondo del área</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Fondo del área de procedimiento">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              <button type="button" class="ws-pill-btn ${wsState.procWorkBg === 'grid' ? 'active' : ''}" data-ws-proc-bg="grid">Cuadrícula</button>
              <button type="button" class="ws-pill-btn ${wsState.procWorkBg === 'lined' ? 'active' : ''}" data-ws-proc-bg="lined">Renglones</button>
              <button type="button" class="ws-pill-btn ${wsState.procWorkBg === 'blank' ? 'active' : ''}" data-ws-proc-bg="blank">Blanco</button>
            </div>
          </div>

          ${renderPrintActionEssentialHtml()}
        </div>

        <details class="ws-advanced-accordion no-print" id="ws-advanced-options" ${wsState.advancedOpen ? 'open' : ''}>
          <summary>Opciones avanzadas</summary>
          <div class="ws-advanced-body">
            <div class="ws-controls-grid">
              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-page-size-select">Tamaño de hoja (<span class="ws-page-size-dims">${escapeHtml(sizeSpec.dimsLabel)}</span>)</label>
                ${renderPageSizeSelectHtml()}
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-proc-title">Título de la hoja de procedimiento</label>
                <input
                  type="text"
                  id="ws-proc-title"
                  class="ws-input-control"
                  value="${escapeHtml(wsState.procTitle)}"
                  placeholder="Ej. Práctica de Derivadas e Integrales — Procedimiento" />
              </div>
            </div>

            <div class="ws-controls-row-secondary">
              <div class="ws-control-group">
                <span class="ws-control-label">Copias a imprimir</span>
                <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Cantidad de hojas de procedimiento">
                  <span class="lg-liquid-glider" aria-hidden="true"></span>
                  ${[1, 2, 4, 6].map((n) => `
                    <button type="button" class="ws-pill-btn ${wsState.procCopies === n ? 'active' : ''}" data-ws-proc-copies="${n}">
                      ${n} ${n === 1 ? 'hoja' : 'hojas'}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="ws-control-actions-right">
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-proc-just" ${wsState.procShowJust ? 'checked' : ''} />
                  <span>Columna de justificación</span>
                </label>
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-proc-sketch" ${wsState.procShowSketch ? 'checked' : ''} />
                  <span>Mini plano / boceto</span>
                </label>
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-proc-check" ${wsState.procShowCheck ? 'checked' : ''} />
                  <span>Caja de comprobación</span>
                </label>
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-toggle-student-header" ${wsState.showStudentHeader ? 'checked' : ''} />
                  <span>Datos del alumno</span>
                </label>
              </div>
            </div>
          </div>
        </details>
      `;
    } else {
      controlsPanelHtml = `
        <div class="ws-essentials-grid">
          <div class="ws-control-group">
            <span class="ws-control-label">Tipo de hoja</span>
            <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Tipo de rayado o cuadrícula">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              ${engine.NOTEBOOK_TYPES.map((t) => `
                <button type="button" class="ws-pill-btn ${wsState.nbType === t.id ? 'active' : ''}" data-ws-nb-type="${t.id}" title="${escapeHtml(t.desc)}">
                  ${escapeHtml(t.shortLabel)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="ws-control-group">
            <label class="ws-control-label" for="ws-nb-design">Diseño de la hoja</label>
            <select id="ws-nb-design" class="ws-input-control">
              ${engine.NOTEBOOK_DESIGNS.map((d) => `
                <option value="${d.id}" ${wsState.nbDesign === d.id ? 'selected' : ''}>${escapeHtml(d.label)}</option>
              `).join('')}
            </select>
          </div>

          <div class="ws-control-group">
            <span class="ws-control-label">Color de líneas</span>
            <div class="ws-density-pills ws-color-pills lg-liquid-group" role="group" aria-label="Color de la hoja para imprimir">
              <span class="lg-liquid-glider" aria-hidden="true"></span>
              ${Object.values(engine.NOTEBOOK_COLORS).map((c) => `
                <button type="button" class="ws-pill-btn ${wsState.nbColor === c.id ? 'active' : ''}" data-ws-nb-color="${c.id}">
                  <span class="ws-color-dot" style="background:${c.border};"></span>
                  ${escapeHtml(c.label.split(' ')[0])}
                </button>
              `).join('')}
            </div>
          </div>

          ${renderPrintActionEssentialHtml()}
        </div>

        <details class="ws-advanced-accordion no-print" id="ws-advanced-options" ${wsState.advancedOpen ? 'open' : ''}>
          <summary>Opciones avanzadas y encabezado</summary>
          <div class="ws-advanced-body">
            <div class="ws-controls-grid ws-nb-top-grid">
              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-page-size-select">Tamaño de hoja (<span class="ws-page-size-dims">${escapeHtml(sizeSpec.dimsLabel)}</span>)</label>
                ${renderPageSizeSelectHtml()}
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-nb-font">Tipo de letra (Nombre y Fecha)</label>
                <select id="ws-nb-font" class="ws-input-control">
                  ${Object.values(engine.NOTEBOOK_FONTS).map((f) => `
                    <option value="${f.id}" ${wsState.nbFont === f.id ? 'selected' : ''}>${escapeHtml(f.label)}</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <div class="ws-controls-grid ws-nb-identity-grid">
              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-nb-name">Nombre (opcional)</label>
                <input
                  type="text"
                  id="ws-nb-name"
                  class="ws-input-control"
                  maxlength="80"
                  value="${escapeHtml(wsState.nbName)}"
                  placeholder="Tu nombre completo o deja vacío para escribir a mano" />
              </div>

              <div class="ws-control-group">
                <label class="ws-control-label" for="ws-nb-date">Fecha (opcional)</label>
                <input
                  type="text"
                  id="ws-nb-date"
                  class="ws-input-control"
                  maxlength="40"
                  value="${escapeHtml(wsState.nbDate)}"
                  placeholder="Ej. 07/12/2026 o deja vacío para línea en blanco" />
              </div>
            </div>

            <div class="ws-controls-row-secondary">
              <div class="ws-control-group">
                <span class="ws-control-label">Cantidad de hojas</span>
                <div class="ws-density-pills lg-liquid-group" role="group" aria-label="Cantidad de hojas para imprimir">
                  <span class="lg-liquid-glider" aria-hidden="true"></span>
                  ${[1, 2, 4, 6].map((n) => `
                    <button type="button" class="ws-pill-btn ${wsState.nbCopies === n ? 'active' : ''}" data-ws-nb-copies="${n}">
                      ${n} ${n === 1 ? 'hoja' : 'hojas'}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="ws-control-actions-right">
                <label class="ws-checkbox-inline">
                  <input type="checkbox" id="ws-nb-show-header" ${wsState.nbShowHeader ? 'checked' : ''} />
                  <span>Mostrar Nombre y Fecha</span>
                </label>
              </div>
            </div>
          </div>
        </details>
      `;
    }

    container.innerHTML = `
      <div class="ws-workspace" data-ws-active-tab="${wsState.activeTab}">
        <!-- Cabecera de Herramienta -->
        <section class="subject-header-card no-print">
          <div class="subject-header-top">
            <div class="subject-header-title-wrap">
              <div class="subject-header-symbol has-artwork">${ns.ToolArtwork ? ns.ToolArtwork.getEmblem('cuaderno', 48) : '🖨️'}</div>
              <div>
                <h1 class="subject-header-title">Cuaderno y Hojas Imprimibles</h1>
                <p class="subject-header-desc">
                  Prepara e imprime con ajuste automático al tamaño de hoja que elijas: <strong>ejercicios a lápiz</strong>,
                  <strong>solucionario paso a paso</strong>, <strong>hojas milimétricas</strong>, <strong>procedimiento</strong> y <strong>raya o cuadrícula</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Pestañas Compactas de Impresión Separada (5 módulos) -->
        <div class="ws-tabs-bar ws-tabs-compact no-print" role="tablist" aria-label="Secciones de impresión separada">
          <button type="button" role="tab" aria-selected="${wsState.activeTab === 'ejercicios'}" class="ws-tab-btn ${wsState.activeTab === 'ejercicios' ? 'active' : ''}" data-ws-tab="ejercicios">Ejercicios</button>
          <button type="button" role="tab" aria-selected="${wsState.activeTab === 'solucionario'}" class="ws-tab-btn ${wsState.activeTab === 'solucionario' ? 'active' : ''}" data-ws-tab="solucionario">Solucionario</button>
          <button type="button" role="tab" aria-selected="${wsState.activeTab === 'milimetrica'}" class="ws-tab-btn ${wsState.activeTab === 'milimetrica' ? 'active' : ''}" data-ws-tab="milimetrica">Milimétricas</button>
          <button type="button" role="tab" aria-selected="${wsState.activeTab === 'procedimiento'}" class="ws-tab-btn ${wsState.activeTab === 'procedimiento' ? 'active' : ''}" data-ws-tab="procedimiento">Procedimiento</button>
          <button type="button" role="tab" aria-selected="${wsState.activeTab === 'hojas'}" class="ws-tab-btn ${wsState.activeTab === 'hojas' ? 'active' : ''}" data-ws-tab="hojas">Hojas</button>
        </div>

        <!-- Panel de Controles Específico de la Pestaña -->
        <section class="content-card ws-controls-panel no-print">
          ${controlsPanelHtml}
        </section>

        <!-- Área Imprimible Exclusiva de la Pestaña Activa -->
        <div id="ws-printable-mount" class="ws-printable-mount">
          ${wsState.activeTab === 'ejercicios'
            ? renderExercisesPreviewHtml()
            : wsState.activeTab === 'solucionario'
              ? renderSolutionsPreviewHtml()
              : wsState.activeTab === 'milimetrica'
                ? renderMillimeterPreviewHtml()
                : wsState.activeTab === 'hojas'
                  ? renderNotebookPreviewHtml()
                  : renderProcedurePreviewHtml()}
        </div>
      </div>
    `;

    bindWorksheetEvents(container);
  }

  function syncWorksheetGliders(container, animate, onlyGroupEl = null) {
    const syncFn = ns.Views?.Components?.syncLiquidGlider;
    if (typeof syncFn !== 'function' || !container) return;
    if (onlyGroupEl) {
      syncFn(onlyGroupEl, '.ws-pill-btn.active', '.lg-liquid-glider', animate);
      return;
    }
    container.querySelectorAll('.ws-density-pills.lg-liquid-group').forEach((grp) => {
      syncFn(grp, '.ws-pill-btn.active', '.lg-liquid-glider', animate);
    });
  }

  function restoreScrollY(scrollY) {
    if (typeof window === 'undefined') return;
    window.scrollTo(0, scrollY);
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  }

  function rerenderPreservingScroll(container) {
    const prevScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    renderPrintableWorksheetsView(container);
    restoreScrollY(prevScrollY);
  }

  function syncControlsAndRefreshPreview(container, animateGlider = true, activeGroupEl = null) {
    const prevScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const engine = ns.WorksheetEngine;
    const sizeSpec = engine.getPageSizeSpec(wsState.pageSize);
    const maxCustomH = wsState.milliHeader ? Math.floor(sizeSpec.usableHWithHeader / 10) : Math.floor(sizeSpec.usableH / 10);

    container.querySelectorAll('.ws-page-size-dims').forEach((el) => {
      el.textContent = sizeSpec.dimsLabel;
    });
    container.querySelectorAll('[data-ws-per-page]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-ws-per-page')) === wsState.perPage);
    });
    container.querySelectorAll('[data-ws-sol-per-page]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-ws-sol-per-page')) === wsState.solutionPerPage);
    });
    container.querySelectorAll('[data-ws-paper-style]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ws-paper-style') === wsState.paperStyle);
    });
    container.querySelectorAll('[data-ws-milli-coverage]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ws-milli-coverage') === wsState.milliCoverage);
    });
    container.querySelectorAll('[data-ws-milli-color]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ws-milli-color') === wsState.milliColor);
    });
    container.querySelectorAll('[data-ws-milli-copies]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-ws-milli-copies')) === wsState.milliCopies);
    });
    container.querySelectorAll('[data-ws-proc-per]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-ws-proc-per')) === wsState.procPerPage);
    });
    container.querySelectorAll('[data-ws-proc-steps]').forEach((b) => {
      const n = Number(b.getAttribute('data-ws-proc-steps'));
      b.classList.toggle('active', n === wsState.procSteps);
      const isDisabled = wsState.procPerPage === 2 && n > 4;
      b.disabled = isDisabled;
      if (isDisabled) b.setAttribute('title', 'En modo 2/hoja se usan 4 pasos compactos');
      else b.removeAttribute('title');
    });
    container.querySelectorAll('[data-ws-proc-bg]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ws-proc-bg') === wsState.procWorkBg);
    });
    container.querySelectorAll('[data-ws-proc-copies]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-ws-proc-copies')) === wsState.procCopies);
    });
    container.querySelectorAll('[data-ws-nb-type]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ws-nb-type') === wsState.nbType);
    });
    container.querySelectorAll('[data-ws-nb-color]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ws-nb-color') === wsState.nbColor);
    });
    container.querySelectorAll('[data-ws-nb-copies]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-ws-nb-copies')) === wsState.nbCopies);
    });

    const regGroup = container.querySelector('#ws-milli-region-group');
    if (regGroup) regGroup.hidden = wsState.milliCoverage !== 'region';
    const customDimsGroup = container.querySelector('#ws-milli-custom-dims-group');
    if (customDimsGroup) customDimsGroup.hidden = !(wsState.milliCoverage === 'region' && wsState.milliRegion === 'custom');
    const customHInp = container.querySelector('#ws-milli-custom-h');
    if (customHInp) {
      customHInp.max = String(maxCustomH);
      if (wsState.milliCustomH > maxCustomH) {
        wsState.milliCustomH = maxCustomH;
        customHInp.value = String(maxCustomH);
      }
    }

    if (activeGroupEl) {
      syncWorksheetGliders(container, animateGlider, activeGroupEl);
    } else {
      syncWorksheetGliders(container, animateGlider);
    }
    refreshMountOnly(container);
    restoreScrollY(prevScrollY);
  }

  function refreshMountOnly(container) {
    const mount = container.querySelector('#ws-printable-mount');
    if (!mount) return;
    if (wsState.activeTab === 'ejercicios') {
      mount.innerHTML = renderExercisesPreviewHtml();
    } else if (wsState.activeTab === 'solucionario') {
      mount.innerHTML = renderSolutionsPreviewHtml();
    } else if (wsState.activeTab === 'milimetrica') {
      mount.innerHTML = renderMillimeterPreviewHtml();
    } else if (wsState.activeTab === 'hojas') {
      mount.innerHTML = renderNotebookPreviewHtml();
    } else {
      mount.innerHTML = renderProcedurePreviewHtml();
    }
    bindMountEvents(container);

    const selCount = getSelectedExercises().length;
    const exPages = selCount ? Math.ceil(selCount / wsState.perPage) : 0;
    const printBtn = container.querySelector('#btn-ws-print-active');
    if (printBtn) {
      printBtn.textContent = getActivePrintButtonLabel();
    }
    const metaEl = container.querySelector('.ws-selector-meta');
    if (metaEl) {
      metaEl.innerHTML = `Seleccionados: <b>${selCount} / 30</b> · Ocuparán <b>${exPages} ${exPages === 1 ? 'hoja' : 'hojas'}</b> a lápiz (${wsState.perPage}/hoja)`;
    }
  }

  function bindMountEvents(container) {
    container.querySelectorAll('[data-ws-toggle-sol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ws-toggle-sol');
        if (wsState.expandedSolutions.has(id)) {
          wsState.expandedSolutions.delete(id);
        } else {
          wsState.expandedSolutions.add(id);
        }
        refreshMountOnly(container);
      });
    });
  }

  function showWorksheetPrintNotice(container, message) {
    let notice = container.querySelector('#ws-print-status-notice');
    if (!notice) {
      notice = document.createElement('p');
      notice.id = 'ws-print-status-notice';
      notice.className = 'no-print';
      notice.setAttribute('role', 'status');
      notice.setAttribute('aria-live', 'polite');
      notice.style.cssText = 'margin:0.65rem 0 0;padding:0.55rem 0.85rem;border-radius:10px;border:1px solid var(--warning-500, #f59e0b);background:var(--warning-50, rgba(245,158,11,0.12));color:var(--text-main, inherit);font-size:0.84rem;';
      const headerCard = container.querySelector('.subject-header-card');
      if (headerCard) headerCard.appendChild(notice);
      else container.prepend(notice);
    }
    notice.textContent = message;
  }

  function bindDelegatedWorksheetEvents(container) {
    if (delegatedContainers.has(container)) return;
    delegatedContainers.add(container);

    container.addEventListener('click', (ev) => {
      const target = ev.target && typeof ev.target.closest === 'function' ? ev.target : null;
      if (!target) return;

      const tabBtn = target.closest('[data-ws-tab]');
      if (tabBtn && container.contains(tabBtn)) {
        wsState.activeTab = tabBtn.getAttribute('data-ws-tab');
        rerenderPreservingScroll(container);
        return;
      }

      const pickBtn = target.closest('[data-ws-pick-n]');
      if (pickBtn && container.contains(pickBtn) && wsState.pool) {
        const n = Number(pickBtn.getAttribute('data-ws-pick-n'));
        wsState.selectedIds = new Set(
          wsState.pool.exercises.slice(0, Math.max(0, Math.min(30, n))).map((e) => e.id)
        );
        container.querySelectorAll('[data-ws-check]').forEach((cb) => {
          const id = cb.getAttribute('data-ws-check');
          const checked = wsState.selectedIds.has(id);
          cb.checked = checked;
          cb.closest('.ws-manual-item')?.classList.toggle('is-checked', checked);
        });
        refreshMountOnly(container);
        return;
      }

      const pillBtn = target.closest('.ws-pill-btn');
      if (!pillBtn || !container.contains(pillBtn) || pillBtn.disabled) return;
      const groupEl = pillBtn.closest('.lg-liquid-group');

      if (pillBtn.hasAttribute('data-ws-per-page')) {
        wsState.perPage = ns.WorksheetEngine.normalizeExercisePerPage(pillBtn.getAttribute('data-ws-per-page'));
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-sol-per-page')) {
        wsState.solutionPerPage = ns.WorksheetEngine.normalizeSolutionPerPage(pillBtn.getAttribute('data-ws-sol-per-page'));
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-paper-style')) {
        wsState.paperStyle = pillBtn.getAttribute('data-ws-paper-style');
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-milli-coverage')) {
        wsState.milliCoverage = pillBtn.getAttribute('data-ws-milli-coverage') === 'region' ? 'region' : 'full';
        if (wsState.milliCoverage === 'region') {
          wsState.advancedOpen = true;
          const adv = container.querySelector('#ws-advanced-options');
          if (adv && !adv.open) adv.open = true;
        }
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-milli-color')) {
        wsState.milliColor = pillBtn.getAttribute('data-ws-milli-color');
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-milli-copies')) {
        wsState.milliCopies = Number(pillBtn.getAttribute('data-ws-milli-copies')) || 1;
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-proc-per')) {
        wsState.procPerPage = Number(pillBtn.getAttribute('data-ws-proc-per')) === 2 ? 2 : 1;
        if (wsState.procPerPage === 2 && wsState.procSteps > 4) {
          wsState.procSteps = 4;
        }
        syncControlsAndRefreshPreview(container, true);
      } else if (pillBtn.hasAttribute('data-ws-proc-steps')) {
        wsState.procSteps = Number(pillBtn.getAttribute('data-ws-proc-steps')) || 6;
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-proc-bg')) {
        wsState.procWorkBg = pillBtn.getAttribute('data-ws-proc-bg') || 'grid';
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-proc-copies')) {
        wsState.procCopies = Number(pillBtn.getAttribute('data-ws-proc-copies')) || 1;
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-nb-type')) {
        wsState.nbType = pillBtn.getAttribute('data-ws-nb-type') || 'raya';
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-nb-color')) {
        wsState.nbColor = pillBtn.getAttribute('data-ws-nb-color') || 'azul';
        syncControlsAndRefreshPreview(container, true, groupEl);
      } else if (pillBtn.hasAttribute('data-ws-nb-copies')) {
        wsState.nbCopies = Number(pillBtn.getAttribute('data-ws-nb-copies')) || 1;
        syncControlsAndRefreshPreview(container, true, groupEl);
      }
    });

    container.addEventListener('change', (ev) => {
      const cb = ev.target && typeof ev.target.closest === 'function'
        ? ev.target.closest('[data-ws-check]')
        : null;
      if (!cb || !container.contains(cb)) return;
      const id = cb.getAttribute('data-ws-check');
      if (cb.checked) {
        wsState.selectedIds.add(id);
      } else {
        wsState.selectedIds.delete(id);
      }
      cb.closest('.ws-manual-item')?.classList.toggle('is-checked', cb.checked);
      refreshMountOnly(container);
    });
  }

  function bindWorksheetEvents(container) {
    bindDelegatedWorksheetEvents(container);

    container.querySelector('#btn-ws-print-active')?.addEventListener('click', async () => {
      syncDynamicPageSizeStyle(wsState.pageSize);
      if (ns.Native && typeof ns.Native.print === 'function') {
        const res = await ns.Native.print({ title: 'MateTic · Hoja imprimible', pageSize: wsState.pageSize });
        if (res === 'unsupported') {
          showWorksheetPrintNotice(
            container,
            'ℹ️ La impresión directa no está disponible dentro de esta vista empaquetada. Ábrela en el navegador del dispositivo para imprimir o guardar como PDF.'
          );
        }
      } else {
        window.print();
      }
    });

    const advancedEl = container.querySelector('#ws-advanced-options');
    advancedEl?.addEventListener('toggle', () => {
      wsState.advancedOpen = advancedEl.open;
      if (advancedEl.open) {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => syncWorksheetGliders(container, false));
        } else {
          syncWorksheetGliders(container, false);
        }
      }
    });

    container.querySelector('#ws-page-size-select')?.addEventListener('change', (ev) => {
      wsState.pageSize = ev.target.value || 'letter';
      syncDynamicPageSizeStyle(wsState.pageSize);
      syncControlsAndRefreshPreview(container, false);
    });

    container.querySelector('#ws-subject-select')?.addEventListener('change', (ev) => {
      wsState.subjectId = ev.target.value;
      wsState.topicId = 'todos';
      ensurePool(12);
      rerenderPreservingScroll(container);
    });

    container.querySelector('#ws-topic-select')?.addEventListener('change', (ev) => {
      wsState.topicId = ev.target.value;
      ensurePool(12);
      rerenderPreservingScroll(container);
    });

    container.querySelector('#ws-difficulty-select')?.addEventListener('change', (ev) => {
      wsState.difficulty = ev.target.value;
      ensurePool(12);
      rerenderPreservingScroll(container);
    });

    container.querySelector('#ws-style-select')?.addEventListener('change', (ev) => {
      wsState.styleFilter = ev.target.value || 'todos';
      ensurePool(12);
      rerenderPreservingScroll(container);
    });

    container.querySelector('#ws-custom-title')?.addEventListener('input', (ev) => {
      wsState.customTitle = ev.target.value;
      scheduleDebounced('customTitle', () => refreshMountOnly(container), 180);
    });

    container.querySelector('#ws-toggle-student-header')?.addEventListener('change', (ev) => {
      wsState.showStudentHeader = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    container.querySelector('#ws-toggle-method-hints')?.addEventListener('change', (ev) => {
      wsState.showMethodHints = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    container.querySelector('#ws-toggle-all-methods')?.addEventListener('change', (ev) => {
      wsState.showAllMethods = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    container.querySelector('#btn-ws-new-series')?.addEventListener('click', () => {
      const prevCount = Math.max(4, getSelectedExercises().length || 12);
      wsState.seed = ((wsState.seed * 1664525 + 1013904223) >>> 0) % 9000 + 1000;
      ensurePool(prevCount);
      rerenderPreservingScroll(container);
    });

    container.querySelector('#btn-ws-expand-all-sol')?.addEventListener('click', () => {
      if (wsState.pool) {
        wsState.expandedSolutions = new Set(wsState.pool.exercises.map((e) => e.id));
        refreshMountOnly(container);
      }
    });

    container.querySelector('#btn-ws-collapse-all-sol')?.addEventListener('click', () => {
      wsState.expandedSolutions.clear();
      refreshMountOnly(container);
    });

    // Selector manual de 30 ejercicios
    const detailsEl = container.querySelector('.ws-selector-panel');
    detailsEl?.addEventListener('toggle', () => {
      wsState.selectorOpen = detailsEl.open;
    });

    container.querySelector('#ws-selector-search')?.addEventListener('input', (ev) => {
      wsState.selectorSearch = ev.target.value;
      scheduleDebounced('selectorSearch', () => filterManualSelectorItemsInPlace(container), 150);
    });

    // Controles de hojas milimétricas (Pestaña 3)
    container.querySelector('#ws-milli-type')?.addEventListener('change', (ev) => {
      wsState.milliType = ev.target.value;
      syncControlsAndRefreshPreview(container, false);
    });

    container.querySelector('#ws-milli-region')?.addEventListener('change', (ev) => {
      wsState.milliRegion = ev.target.value;
      syncControlsAndRefreshPreview(container, false);
    });

    container.querySelector('#ws-milli-custom-w')?.addEventListener('input', (ev) => {
      const val = Number(ev.target.value);
      if (Number.isFinite(val) && val >= 6 && val <= 19) {
        wsState.milliCustomW = val;
        scheduleDebounced('milliCustomW', () => refreshMountOnly(container), 180);
      }
    });

    container.querySelector('#ws-milli-custom-h')?.addEventListener('input', (ev) => {
      const val = Number(ev.target.value);
      if (Number.isFinite(val) && val >= 6 && val <= 33) {
        wsState.milliCustomH = val;
        scheduleDebounced('milliCustomH', () => refreshMountOnly(container), 180);
      }
    });

    container.querySelector('#ws-toggle-milli-header')?.addEventListener('change', (ev) => {
      wsState.milliHeader = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    // Controles de Hoja de Procedimiento (Pestaña 4)
    container.querySelector('#ws-proc-title')?.addEventListener('input', (ev) => {
      wsState.procTitle = ev.target.value;
      scheduleDebounced('procTitle', () => refreshMountOnly(container), 180);
    });

    container.querySelector('#ws-proc-just')?.addEventListener('change', (ev) => {
      wsState.procShowJust = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    container.querySelector('#ws-proc-sketch')?.addEventListener('change', (ev) => {
      wsState.procShowSketch = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    container.querySelector('#ws-proc-check')?.addEventListener('change', (ev) => {
      wsState.procShowCheck = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    // Controles de Hojas para Imprimir (Pestaña 5)
    container.querySelector('#ws-nb-design')?.addEventListener('change', (ev) => {
      wsState.nbDesign = ev.target.value || 'margen';
      syncControlsAndRefreshPreview(container, false);
    });

    container.querySelector('#ws-nb-font')?.addEventListener('change', (ev) => {
      wsState.nbFont = ev.target.value || 'moderna';
      syncControlsAndRefreshPreview(container, false);
    });

    container.querySelector('#ws-nb-name')?.addEventListener('input', (ev) => {
      wsState.nbName = ev.target.value;
      scheduleDebounced('nbName', () => refreshMountOnly(container), 180);
    });

    container.querySelector('#ws-nb-date')?.addEventListener('input', (ev) => {
      wsState.nbDate = ev.target.value;
      scheduleDebounced('nbDate', () => refreshMountOnly(container), 180);
    });

    container.querySelector('#ws-nb-show-header')?.addEventListener('change', (ev) => {
      wsState.nbShowHeader = Boolean(ev.target.checked);
      refreshMountOnly(container);
    });

    bindMountEvents(container);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => syncWorksheetGliders(container, false));
    } else {
      syncWorksheetGliders(container, false);
    }
  }

  ns.PrintableWorksheetsTool = {
    state: wsState,
    syncDynamicPageSizeStyle,
    renderPrintableWorksheetsView
  };
})(window.MatInteractiva);
