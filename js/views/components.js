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

  function richOnce(str) {
    const s = String(str ?? '');
    if (!s) return '';
    if (s.includes('class="katex') || s.includes('class="m-rendered')) return s;
    return rich(s);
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
        ${badge ? `<span class="method-chip-badge">${richOnce(badge)}</span>` : ''}
        <span class="method-chip-label">${richOnce(label)}</span>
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
                ${badge ? `<span class="study-accordion-badge">${richOnce(badge)}</span>` : ''}
                <span class="study-accordion-title">${richOnce(title)}</span>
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
          ${math
            ? (unlocked
                ? `<div class="step-math-work">${renderTex(math, true)}</div>`
                : `<div class="step-math-work" data-lazy-step-math="${escapeAttr(math)}"></div>`)
            : ''}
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
        <button type="button" class="simple-explain-btn" aria-expanded="false" aria-controls="${safeId}" data-compact-label="💡 Más sencillo" data-compact-open-label="🔼 Ocultar">
          <span class="simple-explain-icon" aria-hidden="true">💬</span>
          <span class="simple-explain-label"><span class="btn-label-verbose">Explicar en palabras más sencillas</span><span class="btn-label-compact" aria-hidden="true">Más sencillo</span></span>
        </button>
        <div class="simple-explain-panel" id="${safeId}" hidden>
          <div class="simple-explain-panel-head">💡 En palabras más sencillas</div>
          <div class="simple-explain-panel-body">${rich(simpleText)}</div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     UX de Contenedores Desplegables: Auto-centrado Suave y Restauración
     ------------------------------------------------------------------------ */
  const MOBILE_ONLY_DETAILS_SEL = '.topic-actions-collapsible, .lesson-toc-details, .grapher-mobile-details, .fs-subject-details';
  let collapsibleUxInitialized = false;

  function prefersReducedMotion() {
    return typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getScrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
  }

  function isWelcomeTourActive() {
    if (ns.WelcomeTour && typeof ns.WelcomeTour.isActive === 'function' && ns.WelcomeTour.isActive()) {
      return true;
    }
    if (typeof document === 'undefined') return false;
    return Boolean(
      document.documentElement?.classList?.contains('has-welcome-tour') ||
      document.body?.classList?.contains('has-welcome-tour')
    );
  }

  function getHeaderOffset() {
    if (typeof document === 'undefined') return 80;
    const header = document.querySelector('.top-header');
    const h = header && typeof header.getBoundingClientRect === 'function'
      ? header.getBoundingClientRect().height
      : 64;
    return Math.round(h || 64) + 16;
  }

  function getModalScrollContainer(el) {
    return el && typeof el.closest === 'function' ? el.closest('.sheet-modal-body') : null;
  }

  function getCurrentScrollY() {
    if (typeof window === 'undefined') return 0;
    return window.scrollY || (typeof document !== 'undefined' ? (document.documentElement?.scrollTop || 0) : 0);
  }

  function afterLayoutFrames(cb, frames = 2) {
    if (typeof requestAnimationFrame !== 'function') {
      if (typeof setTimeout === 'function') setTimeout(cb, 32);
      else cb();
      return;
    }
    if (frames <= 1) {
      requestAnimationFrame(cb);
    } else {
      requestAnimationFrame(() => afterLayoutFrames(cb, frames - 1));
    }
  }

  function captureScrollBeforeOpen(el) {
    if (!el || typeof window === 'undefined') return;
    const modalBody = getModalScrollContainer(el);
    el._uxPrevScrollContainer = modalBody || null;
    el._uxPrevScrollY = modalBody ? modalBody.scrollTop : getCurrentScrollY();
  }

  function centerOnOpen(el, options = {}) {
    if (!el || typeof window === 'undefined' || typeof document === 'undefined') return;
    if (typeof el.getBoundingClientRect !== 'function') return;
    if (isWelcomeTourActive()) return;

    const modalBody = getModalScrollContainer(el);
    if (!modalBody && document.documentElement?.classList?.contains('has-open-overlay')) {
      return;
    }

    const frames = typeof options.frames === 'number' ? options.frames : 2;
    afterLayoutFrames(() => {
      if (el.isConnected === false || isWelcomeTourActive()) return;
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0 && rect.width <= 0) return;

      const behavior = getScrollBehavior();

      if (modalBody) {
        const cRect = modalBody.getBoundingClientRect();
        const relTop = rect.top - cRect.top + modalBody.scrollTop;
        const availH = modalBody.clientHeight || 400;
        const pad = 16;
        let targetTop;
        if (rect.height <= availH - pad * 2) {
          targetTop = relTop - (availH - rect.height) / 2;
        } else {
          targetTop = relTop - pad;
        }
        const maxModalScroll = Math.max(0, (modalBody.scrollHeight || 0) - availH);
        targetTop = Math.max(0, Math.min(targetTop, maxModalScroll));
        if (Math.abs(modalBody.scrollTop - targetTop) > 8 && typeof modalBody.scrollTo === 'function') {
          modalBody.scrollTo({ top: Math.round(targetTop), behavior });
        }
        return;
      }

      const headerOffset = getHeaderOffset();
      const vh = window.innerHeight || document.documentElement?.clientHeight || 800;
      const curY = getCurrentScrollY();
      const absTop = curY + rect.top;
      const availH = vh - headerOffset - 24;

      let targetY;
      if (rect.height <= availH) {
        const centeredY = absTop - (vh - rect.height) / 2;
        const headerSafeMaxY = absTop - headerOffset;
        targetY = Math.min(centeredY, headerSafeMaxY);
      } else {
        targetY = absTop - headerOffset;
      }

      targetY = Math.max(0, targetY);
      if (Math.abs(curY - targetY) > 10 && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: Math.round(targetY), behavior });
      }
    }, frames);
  }

  function restoreOnClose(el, options = {}) {
    if (!el || typeof window === 'undefined' || typeof document === 'undefined') return;
    const savedY = el._uxPrevScrollY;
    const modalBody = el._uxPrevScrollContainer || getModalScrollContainer(el);
    el._uxPrevScrollY = undefined;
    el._uxPrevScrollContainer = undefined;

    if (typeof savedY !== 'number' || isWelcomeTourActive()) return;
    if (!modalBody && document.documentElement?.classList?.contains('has-open-overlay')) return;

    afterLayoutFrames(() => {
      if (el.isConnected === false || isWelcomeTourActive()) return;
      const behavior = getScrollBehavior();
      const anchorEl = options.anchorEl || (el.tagName === 'DETAILS' ? el.querySelector(':scope > summary') || el : el);

      if (modalBody) {
        const availH = modalBody.clientHeight || 400;
        const maxModalScroll = Math.max(0, (modalBody.scrollHeight || 0) - availH);
        let targetTop = Math.max(0, Math.min(savedY, maxModalScroll));
        if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
          const cRect = modalBody.getBoundingClientRect();
          const aRect = anchorEl.getBoundingClientRect();
          const relTop = aRect.top - cRect.top + modalBody.scrollTop;
          const projected = relTop - targetTop;
          if (projected < 12) targetTop = Math.max(0, relTop - 16);
          else if (projected > availH - 64) targetTop = Math.max(0, relTop - (availH - 84));
        }
        if (Math.abs(modalBody.scrollTop - targetTop) > 8 && typeof modalBody.scrollTo === 'function') {
          modalBody.scrollTo({ top: Math.round(targetTop), behavior });
        }
        return;
      }

      const headerOffset = getHeaderOffset();
      const vh = window.innerHeight || document.documentElement?.clientHeight || 800;
      const curY = getCurrentScrollY();
      const maxDocScroll = Math.max(0, (document.documentElement?.scrollHeight || 0) - vh);
      let targetY = Math.max(0, Math.min(savedY, maxDocScroll));

      if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
        const aRect = anchorEl.getBoundingClientRect();
        const aAbsTop = curY + aRect.top;
        const projectedTop = aAbsTop - targetY;
        if (projectedTop < headerOffset) {
          targetY = Math.max(0, aAbsTop - headerOffset);
        } else if (projectedTop > vh - 80) {
          targetY = Math.max(0, aAbsTop - (vh - 100));
        }
      }

      if (Math.abs(curY - targetY) > 10 && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: Math.round(targetY), behavior });
      }
    }, 1);
  }

  function findDrawerForVkbToggle(btn) {
    if (!btn) return null;
    const exId = btn.getAttribute('data-toggle-vkb');
    if (exId && typeof document !== 'undefined') {
      const byId = document.getElementById(`ex-vkb-mount-${exId}`);
      if (byId) return byId;
    }
    const ctrlId = btn.getAttribute('aria-controls');
    if (ctrlId && typeof document !== 'undefined') {
      const byCtrl = document.getElementById(ctrlId);
      if (byCtrl && byCtrl.classList?.contains('exercise-vkb-drawer')) return byCtrl;
    }
    const card = btn.closest?.('.exercise-card, .dp-question-card, .solver-input-card, .content-card, .lg-widget-card, .grapher-controls-card');
    return card ? card.querySelector('.exercise-vkb-drawer') : null;
  }

  function initCollapsibleViewportUX() {
    if (collapsibleUxInitialized || typeof document === 'undefined') return;
    collapsibleUxInitialized = true;

    const markSummaryInteraction = (ev) => {
      if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return;
      const target = ev.target;
      if (!target || typeof target.closest !== 'function') return;

      const summary = target.closest('details > summary');
      if (summary && summary.parentElement && summary.parentElement.tagName === 'DETAILS') {
        const details = summary.parentElement;
        if (typeof window !== 'undefined' && window.innerWidth >= 768 && details.matches?.(MOBILE_ONLY_DETAILS_SEL)) {
          return;
        }
        details._uxUserInteracted = true;
        details._uxInteractedAt = Date.now();
        if (!details.open) {
          captureScrollBeforeOpen(details);
        }
        return;
      }

      const vkbBtn = target.closest('[data-toggle-vkb], .exercise-vkb-toggle-btn');
      if (vkbBtn) {
        const drawer = findDrawerForVkbToggle(vkbBtn);
        if (drawer && !drawer.classList.contains('is-open')) {
          captureScrollBeforeOpen(drawer);
        }
      }
    };

    document.addEventListener('pointerdown', markSummaryInteraction, true);
    document.addEventListener('keydown', markSummaryInteraction, true);

    // Captura de 'toggle' (no burbujea) para todos los <details>
    document.addEventListener('toggle', (ev) => {
      const el = ev.target;
      if (!el || el.tagName !== 'DETAILS') return;
      const isFreshUserToggle = Boolean(el._uxUserInteracted) && (Date.now() - (el._uxInteractedAt || 0) < 1800);
      el._uxUserInteracted = false;
      if (!isFreshUserToggle || isWelcomeTourActive()) return;

      if (el.open) {
        centerOnOpen(el, { frames: 2 });
      } else {
        restoreOnClose(el);
      }
    }, true);

    // Respaldo delegado para drawers .exercise-vkb-drawer en cualquier herramienta
    document.addEventListener('click', (ev) => {
      const target = ev.target;
      if (!target || typeof target.closest !== 'function') return;
      const vkbBtn = target.closest('[data-toggle-vkb], .exercise-vkb-toggle-btn');
      if (!vkbBtn) return;
      const drawer = findDrawerForVkbToggle(vkbBtn);
      if (!drawer) return;
      afterLayoutFrames(() => {
        if (Date.now() - (drawer._uxHandledAt || 0) < 250) return;
        if (drawer.classList.contains('is-open')) {
          centerOnOpen(drawer, { frames: 1 });
        } else {
          restoreOnClose(drawer, { anchorEl: vkbBtn });
        }
      }, 1);
    }, false);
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
        if (willOpen) {
          captureScrollBeforeOpen(panel);
        }
        panel.hidden = !willOpen;
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        btn.classList.toggle('is-open', willOpen);
        const lbl = btn.querySelector('.simple-explain-label');
        if (lbl) {
          lbl.innerHTML = willOpen
            ? '<span class="btn-label-verbose">Ocultar explicación sencilla</span><span class="btn-label-compact" aria-hidden="true">Ocultar</span>'
            : '<span class="btn-label-verbose">Explicar en palabras más sencillas</span><span class="btn-label-compact" aria-hidden="true">Más sencillo</span>';
        }
        const ico = btn.querySelector('.simple-explain-icon');
        if (ico) {
          ico.textContent = willOpen ? '🔼' : '💬';
        }
        if (willOpen) {
          centerOnOpen(panel, { frames: 2 });
        } else {
          restoreOnClose(panel, { anchorEl: btn });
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

  let _lastMbnAppState = null;
  let _lastMbnActiveKey = null;

  function syncLiquidGlider(groupEl, activeSelector = '.active, .is-active', gliderSelector = '.lg-liquid-glider, .mbn-glider', animate = false) {
    if (!groupEl) return;
    const glider = groupEl.querySelector(`:scope > ${gliderSelector}`) || groupEl.querySelector(gliderSelector);
    if (!glider) return;
    const activeBtn = groupEl.querySelector(activeSelector);
    if (!activeBtn || activeBtn.offsetWidth <= 0 || activeBtn.offsetHeight <= 0) {
      glider.classList.remove('is-ready', 'is-liquid-moving');
      groupEl.classList.remove('has-glider');
      delete glider.dataset.lgPos;
      return;
    }
    const x = activeBtn.offsetLeft;
    const y = activeBtn.offsetTop;
    const w = activeBtn.offsetWidth;
    const h = activeBtn.offsetHeight;
    const nextPos = `${x},${y},${w},${h}`;
    const prevPos = glider.dataset.lgPos || '';
    const isAlreadyReady = glider.classList.contains('is-ready');

    if (isAlreadyReady && prevPos === nextPos) {
      // No cambió de posición ni tamaño: no disparar animación ni estiramiento en este grupo
      return;
    }

    glider.dataset.lgPos = nextPos;
    const shouldAnimate = Boolean(animate && isAlreadyReady && prevPos && prevPos !== nextPos);

    if (!shouldAnimate) {
      glider.classList.add('is-no-anim');
    } else {
      glider.classList.remove('is-no-anim');
    }
    glider.style.width = `${w}px`;
    glider.style.height = `${h}px`;
    glider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    glider.classList.add('is-ready');
    groupEl.classList.add('has-glider');
    if (!shouldAnimate) {
      void glider.offsetWidth;
      glider.classList.remove('is-no-anim');
    } else {
      if (glider._lgMoveTimer) clearTimeout(glider._lgMoveTimer);
      glider.classList.remove('is-liquid-moving');
      void glider.offsetWidth;
      glider.classList.add('is-liquid-moving');
      glider._lgMoveTimer = setTimeout(() => {
        glider.classList.remove('is-liquid-moving');
        glider._lgMoveTimer = null;
      }, 450);
    }
  }

  function syncMobileBottomNavGlider(nav, animate = false) {
    syncLiquidGlider(nav, '.mbn-item.is-active', '.mbn-glider', animate);
  }

  function syncMobileBottomNav(appState) {
    if (typeof document === 'undefined' || !document.body) return;
    _lastMbnAppState = appState || _lastMbnAppState || {};
    const nav = document.getElementById('mobile-bottom-nav');
    const prefEnabled = ns.Preferences?.getPreferences?.().mobileBottomNavEnabled !== false;
    const toggleBtn = document.getElementById('btn-toggle-mobile-bottom-nav');
    if (toggleBtn) {
      toggleBtn.classList.toggle('is-on', prefEnabled);
      toggleBtn.setAttribute('aria-checked', prefEnabled ? 'true' : 'false');
    }
    if (!nav) return;

    const st = _lastMbnAppState;
    const isExamLock = document.body.classList.contains('exam-lockdown-active');
    const isAiStudio = st.currentView === 'tool' && st.activeToolId === 'matetic-ai';
    if (!prefEnabled || isExamLock || isAiStudio) {
      nav.hidden = true;
      document.body.classList.remove('has-mobile-bottom-nav');
      return;
    }

    const wasHidden = nav.hidden;
    nav.hidden = false;
    document.body.classList.add('has-mobile-bottom-nav');

    const activeKey = st.currentView === 'dashboard'
      ? 'dashboard'
      : st.currentView === 'subject'
        ? 'study'
        : (st.activeToolId === 'prepmat' ? 'prepmat' : '');

    const shouldAnimate = Boolean(!wasHidden && _lastMbnActiveKey && activeKey && _lastMbnActiveKey !== activeKey);
    _lastMbnActiveKey = activeKey;

    nav.querySelectorAll('[data-mbn-action]').forEach((btn) => {
      const k = btn.getAttribute('data-mbn-action');
      const on = Boolean(activeKey && k === activeKey);
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-current', on ? 'page' : 'false');
    });

    if (shouldAnimate) {
      syncMobileBottomNavGlider(nav, true);
    } else {
      syncMobileBottomNavGlider(nav, false);
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => syncMobileBottomNavGlider(nav, false));
      }
    }
  }

  function bindTouchDrawerGestures({ closeSidebar, closeDialog }) {
    if (typeof document === 'undefined') return;
    const sidebarEl = document.getElementById('app-sidebar');
    if (sidebarEl && typeof closeSidebar === 'function') {
      let sx = 0, sy = 0, tracking = false;
      sidebarEl.addEventListener('touchstart', (ev) => {
        if (!sidebarEl.classList.contains('open') || ev.touches.length !== 1) return;
        sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; tracking = true;
      }, { passive: true });
      sidebarEl.addEventListener('touchend', (ev) => {
        if (!tracking || !ev.changedTouches.length) return;
        tracking = false;
        const dx = ev.changedTouches[0].clientX - sx, dy = Math.abs(ev.changedTouches[0].clientY - sy);
        if (dx < -56 && dy < 45) closeSidebar();
      }, { passive: true });
    }
    if (typeof closeDialog === 'function') {
      document.querySelectorAll('.sheet-modal-head').forEach((headEl) => {
        let sy = 0, sx = 0, tracking = false;
        headEl.addEventListener('touchstart', (ev) => {
          if (ev.touches.length !== 1) return;
          sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; tracking = true;
        }, { passive: true });
        headEl.addEventListener('touchend', (ev) => {
          if (!tracking || !ev.changedTouches.length) return;
          tracking = false;
          const dy = ev.changedTouches[0].clientY - sy, dx = Math.abs(ev.changedTouches[0].clientX - sx);
          if (dy > 58 && dx < 45) {
            const dlg = headEl.closest('[role="dialog"]');
            if (dlg) closeDialog(dlg);
          }
        }, { passive: true });
      });
    }
  }

  function bindMobileNavAndSearch({ haptic, guardNavigation, navigateToDashboard, openSubject, openTool, closeSearchDropdown, searchInp, getLastVisited }) {
    if (typeof document === 'undefined') return;
    const mbn = document.getElementById('mobile-bottom-nav');
    mbn?.addEventListener('click', (ev) => {
      const btn = ev.target?.closest?.('[data-mbn-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-mbn-action');
      haptic('light');
      if (action === 'dashboard') guardNavigation({ view: 'dashboard' }, () => navigateToDashboard(), btn);
      else if (action === 'study') {
        const last = getLastVisited() || { subjectId: 'limites', topicId: 'lim-1', tab: 'teoria' };
        guardNavigation({ view: 'subject', subjectId: last.subjectId, topicId: last.topicId, tab: last.tab || 'teoria' }, () => openSubject(last.subjectId, last.topicId, last.tab || 'teoria'), btn);
      } else if (action === 'prepmat') guardNavigation({ view: 'tool', toolId: 'prepmat' }, () => openTool('prepmat'), btn);
    });
    document.getElementById('btn-toggle-mobile-bottom-nav')?.addEventListener('click', () => {
      const cur = ns.Preferences?.getPreferences?.().mobileBottomNavEnabled !== false;
      const next = !cur;
      ns.Preferences?.setPreference?.('mobileBottomNavEnabled', next);
      haptic('confirm');
      syncMobileBottomNav(_lastMbnAppState);
    });
    if (typeof window !== 'undefined') {
      let mbnResizeTimer = null;
      window.addEventListener('resize', () => {
        if (mbnResizeTimer) clearTimeout(mbnResizeTimer);
        mbnResizeTimer = setTimeout(() => {
          mbnResizeTimer = null;
          syncMobileBottomNavGlider(document.getElementById('mobile-bottom-nav'), false);
        }, 100);
      }, { passive: true });
    }
    const headerSearchEl = document.querySelector('.header-search');
    const searchToggleBtn = document.getElementById('btn-header-search-toggle');
    if (searchToggleBtn && headerSearchEl && searchInp) {
      searchToggleBtn.addEventListener('click', () => {
        haptic('light');
        const nextOpen = !headerSearchEl.classList.contains('is-expanded');
        headerSearchEl.classList.toggle('is-expanded', nextOpen);
        if (nextOpen) setTimeout(() => searchInp.focus(), 30); else closeSearchDropdown();
      });
      document.addEventListener('click', (ev) => {
        if (headerSearchEl.classList.contains('is-expanded') && !headerSearchEl.contains(ev.target) && !searchToggleBtn.contains(ev.target)) headerSearchEl.classList.remove('is-expanded');
      });
    }
  }

  function createNavHistory(maxSize = 15) {
    const stack = [];
    return {
      size: () => stack.length,
      push(cur, nextTarget) {
        if (cur.view === nextTarget.view && cur.subjectId === (nextTarget.subjectId || null) && cur.topicId === (nextTarget.topicId || null) && cur.toolId === (nextTarget.toolId || null)) return;
        stack.push(cur);
        if (stack.length > maxSize) stack.shift();
      },
      pop: () => stack.pop() || null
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
    bindLazyAccordions,
    captureScrollBeforeOpen,
    centerOnOpen,
    restoreOnClose,
    initCollapsibleViewportUX,
    syncLiquidGlider,
    syncMobileBottomNav,
    bindTouchDrawerGestures,
    bindMobileNavAndSearch,
    createNavHistory
  };
})(window.MatInteractiva);
