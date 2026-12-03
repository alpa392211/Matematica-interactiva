/* ==========================================================================
   MATETIC - Componentes Reutilizables de Interfaz (Vistas Modulares)
   Archivo: js/views/components.js
   Centraliza plantillas de componentes (MethodChip, MethodChipsBar, Accordion,
   StepCard, SimpleExplainBlock) y el motor de carga perezosa por acordeón.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function rich(str) {
    return ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function'
      ? ns.MathRenderer.formatRichText(str)
      : String(str || '');
  }

  function renderTex(latex, displayMode = true) {
    return ns.MathRenderer && typeof ns.MathRenderer.renderMath === 'function'
      ? ns.MathRenderer.renderMath(latex, displayMode)
      : String(latex || '');
  }

  function escapeAttr(str) {
    return String(str ?? '').replace(/"/g, '&quot;');
  }

  /**
   * Chip seleccionable para métodos de resolución.
   */
  function MethodChip({ id, label, badge = '', active = false, attrName = 'data-select-method', count = null, solverAvailable = false }) {
    const countHtml = count !== null && count !== undefined ? `<span class="method-chip-count">${count}</span>` : '';
    const solverDot = solverAvailable ? '<span class="method-chip-solver-dot" title="Disponible en Solucionador interactivo" aria-hidden="true">⚡</span>' : '';
    return `
      <button
        type="button"
        class="method-chip ${active ? 'is-active' : ''}"
        ${attrName}="${escapeAttr(id)}"
        aria-pressed="${active ? 'true' : 'false'}">
        ${badge ? `<span class="method-chip-badge">${badge}</span>` : ''}
        <span class="method-chip-label">${label}</span>
        ${solverDot}
        ${countHtml}
      </button>
    `;
  }

  /**
   * Barra horizontal de chips de métodos de un tema (+ opción "Todos").
   */
  function MethodChipsBar({ topic, activeMethodId = 'todos', attrName = 'data-select-method', includeAll = true, label = 'Método de estudio:' }) {
    const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
    if (!methods.length) return '';

    const shortLabel = (m, idx) => {
      const b = String(m.badge || '').replace(/^Forma\s+\d+\s*·\s*/i, '').trim();
      return b || `Método ${idx + 1}`;
    };

    return `
      <div class="method-chips-bar" role="group" aria-label="${escapeAttr(label)}">
        ${includeAll ? MethodChip({
          id: 'todos',
          label: `Todos los métodos`,
          count: methods.length,
          active: !activeMethodId || activeMethodId === 'todos',
          attrName
        }) : ''}
        ${methods.map((m, idx) => MethodChip({
          id: m.id,
          label: shortLabel(m, idx),
          active: activeMethodId === m.id,
          attrName,
          solverAvailable: Boolean(m.solverMethodId)
        })).join('')}
      </div>
    `;
  }

  /**
   * Acordeón con soporte de carga perezosa (solo construye el DOM al abrirse).
   */
  function Accordion({ id = '', lazyKey = '', icon = '', badge = '', title = '', subtitle = '', open = false, bodyHtml = '', extraClass = '' }) {
    const idAttr = id ? `id="${escapeAttr(id)}"` : '';
    const lazyAttr = lazyKey ? `data-lazy-section="${escapeAttr(lazyKey)}"` : '';
    return `
      <details class="study-accordion ${extraClass}" ${idAttr} ${lazyAttr} ${open ? 'open' : ''}>
        <summary class="study-accordion-summary">
          <div class="study-accordion-head">
            ${icon ? `<span class="study-accordion-icon" aria-hidden="true">${icon}</span>` : ''}
            <div class="study-accordion-titles">
              <div class="study-accordion-title-line">
                ${badge ? `<span class="study-accordion-badge">${badge}</span>` : ''}
                <span class="study-accordion-title">${title}</span>
              </div>
              ${subtitle ? `<span class="study-accordion-subtitle">${subtitle}</span>` : ''}
            </div>
          </div>
          <span class="study-accordion-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="study-accordion-body" data-lazy-body="${escapeAttr(lazyKey)}">
          ${open ? bodyHtml : ''}
        </div>
      </details>
    `;
  }

  /**
   * Tarjeta paso a paso reutilizable (Ejemplos, Resolución guiada, Soluciones).
   */
  function StepCard({ stepNumber, title, math = '', reason = '', unlocked = true, justUnlocked = false }) {
    return `
      <div class="math-step-item ${unlocked ? 'active-step' : 'locked-step'} ${justUnlocked ? 'just-unlocked' : ''}" ${!unlocked ? 'aria-hidden="true"' : ''}>
        <div class="step-number-badge">${stepNumber}</div>
        <div class="step-body">
          <div class="step-explanation">${rich(title)}</div>
          ${math ? `<div class="step-math-work">${renderTex(math, true)}</div>` : ''}
          ${reason ? `<div class="step-reason">${rich(reason)}</div>` : ''}
        </div>
      </div>
    `;
  }

  /**
   * Bloque desplegable "Explicar en palabras más sencillas".
   */
  function SimpleExplainBlock(simpleText, domId, extraClass = '') {
    if (!simpleText) return '';
    const safeId = String(domId || 'simple').replace(/[^a-zA-Z0-9_-]/g, '-');
    return `
      <div class="simple-explain-wrap ${extraClass}">
        <button type="button" class="simple-explain-btn" aria-expanded="false" aria-controls="${safeId}">
          <span class="simple-explain-icon" aria-hidden="true">💬</span>
          <span class="simple-explain-label">Explicar en palabras más sencillas</span>
        </button>
        <div class="simple-explain-panel" id="${safeId}" hidden>
          <div class="simple-explain-panel-head">💡 En palabras más sencillas</div>
          <div class="simple-explain-panel-body">${rich(simpleText)}</div>
        </div>
      </div>
    `;
  }

  function bindSimpleExplainEvents(container, hapticFn) {
    if (!container) return;
    const triggerHaptic = typeof hapticFn === 'function' ? hapticFn : () => {};

    container.querySelectorAll('.simple-explain-btn').forEach((btn) => {
      if (btn.dataset.simpleBound === '1') return;
      btn.dataset.simpleBound = '1';
      btn.addEventListener('click', () => {
        triggerHaptic('light');
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? container.querySelector('#' + panelId) : btn.nextElementSibling;
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        btn.classList.toggle('is-open', willOpen);
        const lbl = btn.querySelector('.simple-explain-label');
        if (lbl) {
          lbl.textContent = willOpen ? 'Ocultar explicación sencilla' : 'Explicar en palabras más sencillas';
        }
      });
    });

    container.querySelectorAll('.alt-methods-summary').forEach((sum) => {
      if (sum.dataset.altBound === '1') return;
      sum.dataset.altBound = '1';
      sum.addEventListener('click', () => triggerHaptic('light'));
    });
  }

  /**
   * Conecta carga perezosa real a todos los acordeones <details data-lazy-section="...">.
   * Cada sección solo construye su HTML y monta eventos/gráficas la primera vez que se abre.
   */
  function bindLazyAccordions(container, buildersMap, options = {}) {
    if (!container || !buildersMap) return;
    const hapticFn = typeof options.haptic === 'function' ? options.haptic : () => {};
    const onAfterRender = typeof options.onAfterRender === 'function' ? options.onAfterRender : () => {};

    function hydrate(detailsEl) {
      const key = detailsEl.getAttribute('data-lazy-section');
      if (!key || detailsEl.dataset.lazyRendered === '1') return;
      const builder = buildersMap[key];
      if (!builder) return;
      const body = detailsEl.querySelector(`[data-lazy-body="${key}"]`);
      if (!body) return;

      const html = typeof builder === 'function' ? builder() : (typeof builder.html === 'function' ? builder.html() : '');
      if (typeof html === 'string') {
        body.innerHTML = html;
      }
      detailsEl.dataset.lazyRendered = '1';
      bindSimpleExplainEvents(body, hapticFn);
      if (builder && typeof builder.afterMount === 'function') {
        builder.afterMount(body, detailsEl);
      }
      onAfterRender(body, detailsEl, key);
    }

    container.querySelectorAll('details[data-lazy-section]').forEach((detailsEl) => {
      if (detailsEl.open) {
        hydrate(detailsEl);
      }
      detailsEl.addEventListener('toggle', () => {
        if (detailsEl.open) {
          hapticFn('light');
          hydrate(detailsEl);
        }
      });
    });

    return {
      openAndHydrate(idOrKey) {
        const el = container.querySelector(`#${idOrKey}`) || container.querySelector(`details[data-lazy-section="${idOrKey}"]`);
        if (!el) return null;
        if (!el.open) el.open = true;
        hydrate(el);
        return el;
      }
    };
  }

  ns.Views.Components = {
    rich,
    renderTex,
    MethodChip,
    MethodChipsBar,
    Accordion,
    StepCard,
    SimpleExplainBlock,
    bindSimpleExplainEvents,
    bindLazyAccordions
  };
})(window.MatInteractiva);
