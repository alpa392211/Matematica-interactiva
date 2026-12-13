/* ==========================================================================
   MATETIC - Planes de Estudio, Modos de Índice y Botones Compactos
   Archivo: js/engine/study-plans.js
   Gestiona los 3 planes curriculares (Básico, Medio, Avanzado), los 4 modos
   de índice, el selector modal accesible y los controles en Ajustes.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const PLAN_DEFS = [
    {
      id: 'basico',
      name: 'Plan Básico · Cálculo Esencial',
      shortName: 'Plan Básico',
      badge: 'Esencial',
      icon: '🌱',
      tagline: 'Fundamentos clave + introducción a límites y derivadas',
      description: 'Ideal para construir bases sólidas de bachillerato o inicio universitario: abarca notación, aritmética, álgebra, geometría, trigonometría esencial, funciones y los fundamentos de límites y derivadas.',
      highlights: [
        'Notación, Aritmética, Álgebra y Geometría completas',
        'Trigonometría y Funciones esenciales',
        'Introducción a Límites y Derivadas (reglas y aplicaciones clave)'
      ],
      subjects: {
        'notacion-matematica': ['not-1'],
        aritmetica: ['arit-1', 'arit-2', 'arit-3'],
        algebra: ['alg-1', 'alg-2', 'alg-3', 'alg-4', 'alg-5'],
        geometria: ['geo-1', 'geo-2', 'geo-3'],
        trigonometria: ['trig-1', 'trig-2'],
        funciones: ['func-1', 'func-2', 'func-3'],
        limites: ['lim-1', 'lim-2', 'lim-3'],
        derivadas: ['der-1', 'der-2', 'der-3']
      }
    },
    {
      id: 'medio',
      name: 'Plan Medio · Cálculo Completo',
      shortName: 'Plan Medio',
      badge: 'Recomendado',
      icon: '🎯',
      tagline: 'Todo el Plan Básico + Geometría Analítica, Integrales y Cálculo aplicado',
      description: 'Ruta completa para Cálculo Diferencial e Integral universitario: suma geometría analítica y cónicas, trigonometría, límites y derivadas completas, técnicas de integración y cálculo aplicado.',
      highlights: [
        'Todo el Plan Básico + Trigonometría completa',
        'Geometría Analítica y Cónicas (recta a hipérbola)',
        'Límites y Derivadas completas + Integrales y Cálculo aplicado'
      ],
      subjects: {
        'notacion-matematica': ['not-1'],
        aritmetica: ['arit-1', 'arit-2', 'arit-3'],
        algebra: ['alg-1', 'alg-2', 'alg-3', 'alg-4', 'alg-5'],
        geometria: ['geo-1', 'geo-2', 'geo-3'],
        'geometria-analitica': ['ga-1', 'ga-2', 'ga-3', 'ga-4', 'ga-5'],
        trigonometria: 'all',
        funciones: ['func-1', 'func-2', 'func-3'],
        limites: 'all',
        derivadas: 'all',
        integrales: ['int-1', 'int-2', 'int-3', 'int-4', 'int-5'],
        calculo: ['calc-1', 'calc-2']
      }
    },
    {
      id: 'avanzado',
      name: 'Plan Avanzado · Ruta Integral Completa',
      shortName: 'Plan Avanzado',
      badge: 'Completo',
      icon: '🚀',
      tagline: 'Todos los temas completos: Multivariable, Series, EDO, Álgebra Lineal y Probabilidad',
      description: 'Cobertura total de las 13 materias y los 54 temas de MateTic: incluye polares y paramétricas, integrales impropias, series, cálculo multivariable, EDO, álgebra lineal y probabilidad.',
      highlights: [
        'Las 13 materias y los 54 temas sin restricciones',
        'Cálculo Multivariable, Series y Ecuaciones Diferenciales',
        'Álgebra Lineal, Vectores, Probabilidad y Estadística'
      ],
      allSubjects: true,
      subjects: {
        'notacion-matematica': 'all',
        aritmetica: 'all',
        algebra: 'all',
        geometria: 'all',
        'geometria-analitica': 'all',
        trigonometria: 'all',
        funciones: 'all',
        limites: 'all',
        derivadas: 'all',
        integrales: 'all',
        calculo: 'all',
        'algebra-lineal': 'all',
        probabilidad: 'all'
      }
    }
  ];

  const INDEX_MODE_DEFS = [
    {
      id: 'path',
      label: 'Ruta guiada',
      icon: '🗺️',
      description: 'Camino visual progresivo con nodos interactivos.'
    },
    {
      id: 'modules',
      label: 'Por módulos',
      icon: '🗂️',
      description: 'Materias agrupadas por bloques temáticos con progreso.'
    },
    {
      id: 'tree',
      label: 'Temario numerado',
      icon: '📑',
      description: 'Índice académico numerado estilo libro para salto directo.'
    },
    {
      id: 'compact',
      label: 'Lista compacta',
      icon: '⚡',
      description: 'Cuadrícula rápida y densa para explorar todo el plan.'
    }
  ];

  const PLANS = PLAN_DEFS.slice();
  const PLAN_BY_ID = new Map();
  PLAN_DEFS.forEach((p) => {
    PLAN_BY_ID.set(p.id, p);
    Object.defineProperty(PLANS, p.id, { value: p, enumerable: false, configurable: false });
  });

  const INDEX_MODES = INDEX_MODE_DEFS.slice();
  const INDEX_MODE_BY_ID = new Map();
  INDEX_MODE_DEFS.forEach((m) => {
    INDEX_MODE_BY_ID.set(m.id, m);
    Object.defineProperty(INDEX_MODES, m.id, { value: m, enumerable: false, configurable: false });
  });

  let settingsBound = false;
  let globalChangeHandler = null;
  let activeModalCleanup = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPrefs() {
    if (ns.Preferences && typeof ns.Preferences.getPreferences === 'function') {
      return ns.Preferences.getPreferences();
    }
    return {
      compactButtons: false,
      studyPlan: 'avanzado',
      studyPlanChosen: false,
      indexMode: 'path'
    };
  }

  function getPlanById(id) {
    if (typeof id !== 'string') return null;
    return PLAN_BY_ID.get(id.trim()) || null;
  }

  function getActivePlanId() {
    const raw = getPrefs().studyPlan;
    return PLAN_BY_ID.has(raw) ? raw : 'avanzado';
  }

  function getActivePlan() {
    return PLAN_BY_ID.get(getActivePlanId()) || PLAN_BY_ID.get('avanzado');
  }

  function hasChosenPlan() {
    return Boolean(getPrefs().studyPlanChosen);
  }

  function setActivePlan(id, opts = {}) {
    const plan = getPlanById(id);
    if (!plan) return getActivePlan();
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('studyPlan', plan.id);
      if (opts.markChosen !== false) {
        ns.Preferences.setPreference('studyPlanChosen', true);
      }
    }
    syncSettingsUI();
    return plan;
  }

  function getIndexMode() {
    const raw = getPrefs().indexMode;
    return INDEX_MODE_BY_ID.has(raw) ? raw : 'path';
  }

  function setIndexMode(mode) {
    if (!INDEX_MODE_BY_ID.has(mode)) return getIndexMode();
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('indexMode', mode);
    }
    return mode;
  }

  function isSubjectInPlan(subjectId, planId) {
    if (!subjectId) return false;
    const plan = (planId ? getPlanById(planId) : null) || getActivePlan();
    if (!plan) return true;
    if (plan.allSubjects) return true;
    return Object.prototype.hasOwnProperty.call(plan.subjects, subjectId);
  }

  function isTopicInPlan(subjectId, topicId, planId) {
    if (!subjectId || !topicId) return false;
    const plan = (planId ? getPlanById(planId) : null) || getActivePlan();
    if (!plan) return true;
    if (plan.allSubjects) return true;
    const spec = plan.subjects[subjectId];
    if (!spec) return false;
    if (spec === 'all') return true;
    return Array.isArray(spec) ? spec.includes(topicId) : false;
  }

  function filterSubjects(subjects, planId) {
    const list = Array.isArray(subjects) ? subjects : (Array.isArray(ns.Curriculum) ? ns.Curriculum : []);
    const plan = (planId ? getPlanById(planId) : null) || getActivePlan();
    if (!plan || plan.allSubjects) {
      return list.map((subj) => ({
        ...subj,
        topics: Array.isArray(subj.topics) ? subj.topics.slice() : [],
        totalTopicsInCurriculum: Array.isArray(subj.topics) ? subj.topics.length : 0
      }));
    }

    const result = [];
    for (const subj of list) {
      if (!subj || !isSubjectInPlan(subj.id, plan.id)) continue;
      const allTopics = Array.isArray(subj.topics) ? subj.topics : [];
      const filteredTopics = allTopics.filter((t) => t && isTopicInPlan(subj.id, t.id, plan.id));
      if (!filteredTopics.length && allTopics.length > 0) continue;
      result.push({
        ...subj,
        topics: filteredTopics,
        totalTopicsInCurriculum: allTopics.length
      });
    }
    return result;
  }

  function getPlanStats(planId, curriculum) {
    const plan = (planId ? getPlanById(planId) : null) || getActivePlan();
    const allSubjects = Array.isArray(curriculum) ? curriculum : (Array.isArray(ns.Curriculum) ? ns.Curriculum : []);
    const filtered = filterSubjects(allSubjects, plan.id);
    const topicCount = filtered.reduce((acc, s) => acc + (Array.isArray(s.topics) ? s.topics.length : 0), 0);
    const totalCurriculumTopics = allSubjects.reduce((acc, s) => acc + (Array.isArray(s.topics) ? s.topics.length : 0), 0);

    let completedTopics = 0;
    let percentage = 0;
    if (ns.Storage && typeof ns.Storage.computeProgressStats === 'function' && filtered.length) {
      try {
        const progress = ns.Storage.computeProgressStats(filtered);
        completedTopics = Number(progress.completedTopics) || 0;
        percentage = Number(progress.globalPercentage) || 0;
      } catch (_) {}
    }

    return {
      planId: plan.id,
      planName: plan.name,
      shortName: plan.shortName,
      subjectCount: filtered.length,
      topicCount,
      totalCurriculumSubjects: allSubjects.length,
      totalCurriculumTopics,
      completedTopics,
      percentage
    };
  }

  function closePlanSelectorModal(markChosen = false) {
    if (typeof activeModalCleanup === 'function') {
      const cleanup = activeModalCleanup;
      activeModalCleanup = null;
      cleanup(markChosen);
    }
  }

  function openPlanSelectorModal(opts = {}) {
    if (typeof document === 'undefined' || !document.body) return false;
    closePlanSelectorModal(false);

    const activeId = getActivePlanId();
    const curriculum = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const previouslyFocused = document.activeElement;
    const savedScrollY = typeof window !== 'undefined' ? (window.scrollY || window.pageYOffset || 0) : 0;

    let modal = document.getElementById('study-plan-modal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.id = 'study-plan-modal';
    modal.className = 'study-plan-modal no-print';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'study-plan-modal-title');

    const cardsHtml = PLAN_DEFS.map((plan) => {
      const stats = getPlanStats(plan.id, curriculum);
      const isSelected = plan.id === activeId;
      const metaText = stats.subjectCount > 0
        ? `${stats.subjectCount} materias · ${stats.topicCount} temas`
        : plan.tagline;
      return `
        <article class="study-plan-card ${isSelected ? 'is-selected' : ''}" data-plan-card="${plan.id}">
          <div class="study-plan-card-top">
            <span class="study-plan-card-icon" aria-hidden="true">${plan.icon}</span>
            <span class="study-plan-card-badge">${escapeHtml(plan.badge)}</span>
          </div>
          <h3 class="study-plan-card-title">${escapeHtml(plan.name)}</h3>
          <p class="study-plan-card-meta">${escapeHtml(metaText)}</p>
          <p class="study-plan-card-desc">${escapeHtml(plan.description)}</p>
          <ul class="study-plan-card-list">
            ${plan.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
          <button
            type="button"
            class="btn ${isSelected ? 'btn-primary' : 'btn-outline'} study-plan-select-btn"
            data-select-plan="${plan.id}"
            aria-pressed="${isSelected ? 'true' : 'false'}">
            ${isSelected ? '✓ Plan activo · Continuar con este' : `Elegir ${escapeHtml(plan.shortName)}`}
          </button>
        </article>
      `;
    }).join('');

    modal.innerHTML = `
      <div class="study-plan-window">
        <div class="study-plan-header">
          <div class="study-plan-header-copy">
            <h2 class="study-plan-title" id="study-plan-modal-title">🎯 Elige tu Plan de Estudio</h2>
            <p class="study-plan-subtitle">
              Adapta el índice y la ruta de materias a tu nivel actual. Tu progreso siempre se conserva y puedes cambiar de plan cuando quieras.
            </p>
          </div>
          <button type="button" class="btn btn-glass btn-sm study-plan-close-btn" id="btn-close-study-plan-modal" aria-label="Cerrar selector de plan">✕ Cerrar</button>
        </div>
        <div class="study-plan-cards" role="group" aria-label="Planes de estudio disponibles">
          ${cardsHtml}
        </div>
        <div class="study-plan-footer">
          <span class="study-plan-footer-note">Puedes alternar entre Básico, Medio y Avanzado en cualquier momento desde el Panel Principal o Ajustes.</span>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Bloqueo robusto de scroll de fondo sin interferir con el scroll táctil interno
    const prevBodyTop = document.body.style.top;
    const htmlEl = document.documentElement;
    htmlEl.classList.add('has-open-overlay', 'tv-lightbox-locked');
    document.body.classList.add('tv-lightbox-open');
    document.body.style.top = `-${savedScrollY}px`;

    const onKeyDown = (ev) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closePlanSelectorModal(true);
      }
    };

    const cleanup = (markChosen) => {
      document.removeEventListener('keydown', onKeyDown);
      if (markChosen && !hasChosenPlan() && ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
        ns.Preferences.setPreference('studyPlanChosen', true);
      }
      modal.remove();
      const prevScrollBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = 'auto';
      htmlEl.classList.remove('has-open-overlay', 'tv-lightbox-locked');
      document.body.classList.remove('tv-lightbox-open');
      document.body.style.top = prevBodyTop || '';
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        void document.body.offsetHeight;
        try {
          window.scrollTo({ top: savedScrollY, behavior: 'auto' });
        } catch (_) {
          window.scrollTo(0, savedScrollY);
        }
      }
      if (prevScrollBehavior) {
        htmlEl.style.scrollBehavior = prevScrollBehavior;
      } else {
        htmlEl.style.removeProperty('scroll-behavior');
      }
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        try { previouslyFocused.focus(); } catch (_) {}
      }
      if (typeof opts.onClose === 'function') opts.onClose();
    };

    activeModalCleanup = cleanup;
    document.addEventListener('keydown', onKeyDown);

    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) {
        ns.Haptics?.light?.();
        closePlanSelectorModal(true);
        return;
      }
      const closeBtn = ev.target.closest('#btn-close-study-plan-modal');
      if (closeBtn) {
        ns.Haptics?.light?.();
        closePlanSelectorModal(true);
        return;
      }
      const selectBtn = ev.target.closest('[data-select-plan]');
      if (selectBtn) {
        const chosenId = selectBtn.getAttribute('data-select-plan');
        setActivePlan(chosenId, { markChosen: true });
        ns.Haptics?.confirm?.();
        closePlanSelectorModal(false);
        if (typeof opts.onSelect === 'function') {
          opts.onSelect(chosenId);
        } else if (typeof globalChangeHandler === 'function') {
          globalChangeHandler({ type: 'plan', planId: chosenId });
        }
      }
    });

    const winEl = modal.querySelector('.study-plan-window');
    const cardsEl = modal.querySelector('.study-plan-cards');
    if (winEl) winEl.scrollTop = 0;
    if (cardsEl) cardsEl.scrollTop = 0;
    const closeTopBtn = modal.querySelector('#btn-close-study-plan-modal');
    if (closeTopBtn && typeof closeTopBtn.focus === 'function') {
      try { closeTopBtn.focus({ preventScroll: true }); } catch (_) { try { closeTopBtn.focus(); } catch (__) {} }
    }
    return true;
  }

  function maybeShowFirstLaunchModal(opts = {}) {
    if (hasChosenPlan()) return false;
    if (ns.WelcomeTour && typeof ns.WelcomeTour.isActive === 'function' && ns.WelcomeTour.isActive()) {
      return false;
    }
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.classList.contains('has-open-overlay')) {
      return false;
    }
    if (typeof opts.canShow === 'function' && !opts.canShow()) {
      return false;
    }
    return openPlanSelectorModal(Object.assign({}, opts, { isFirstLaunch: true }));
  }

  function syncSettingsUI() {
    const prefs = getPrefs();
    const compactOn = Boolean(prefs.compactButtons);
    if (ns.Preferences && typeof ns.Preferences.applyCompactButtons === 'function') {
      ns.Preferences.applyCompactButtons(compactOn);
    }

    if (typeof document === 'undefined') return;

    const btnCompact = document.getElementById('btn-toggle-compact-buttons');
    if (btnCompact) {
      btnCompact.setAttribute('aria-checked', compactOn ? 'true' : 'false');
      btnCompact.classList.toggle('is-on', compactOn);
    }
    const compactNote = document.getElementById('settings-compact-buttons-note');
    if (compactNote) {
      compactNote.textContent = compactOn
        ? 'Activo · Botones más pequeños y etiquetas breves en lecciones y herramientas'
        : 'Desactivado · Tamaño normal y etiquetas completas (predeterminado)';
    }

    const activeId = getActivePlanId();
    const pillsWrap = document.getElementById('settings-study-plan-pills');
    if (pillsWrap) {
      pillsWrap.querySelectorAll('[data-settings-plan]').forEach((btn) => {
        const isCurrent = btn.getAttribute('data-settings-plan') === activeId;
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        btn.classList.toggle('is-active', isCurrent);
      });
    }

    const planNote = document.getElementById('settings-study-plan-note');
    if (planNote) {
      const stats = getPlanStats(activeId);
      const countText = stats.subjectCount > 0 ? ` (${stats.subjectCount} materias · ${stats.topicCount} temas)` : '';
      planNote.textContent = `Activo: ${stats.planName}${countText}`;
    }
  }

  function bindSettingsControls(onChanged) {
    if (typeof onChanged === 'function') {
      globalChangeHandler = onChanged;
    }
    if (settingsBound || typeof document === 'undefined') {
      syncSettingsUI();
      return;
    }
    settingsBound = true;

    const btnCompact = document.getElementById('btn-toggle-compact-buttons');
    if (btnCompact) {
      btnCompact.addEventListener('click', () => {
        const next = !getPrefs().compactButtons;
        ns.Preferences?.setPreference?.('compactButtons', next);
        syncSettingsUI();
        ns.Haptics?.light?.();
        if (typeof globalChangeHandler === 'function') {
          globalChangeHandler({ type: 'compactButtons', enabled: next });
        }
      });
    }

    const pillsWrap = document.getElementById('settings-study-plan-pills');
    if (pillsWrap) {
      pillsWrap.addEventListener('click', (ev) => {
        const btn = ev.target.closest('[data-settings-plan]');
        if (!btn) return;
        const planId = btn.getAttribute('data-settings-plan');
        if (!getPlanById(planId)) return;
        setActivePlan(planId, { markChosen: true });
        ns.Haptics?.confirm?.();
        if (typeof globalChangeHandler === 'function') {
          globalChangeHandler({ type: 'plan', planId });
        }
      });
    }

    const btnCompare = document.getElementById('btn-open-study-plan-modal-settings');
    if (btnCompare) {
      btnCompare.addEventListener('click', () => {
        ns.Haptics?.confirm?.();
        openPlanSelectorModal({
          onSelect: (planId) => {
            if (typeof globalChangeHandler === 'function') {
              globalChangeHandler({ type: 'plan', planId });
            }
          }
        });
      });
    }

    syncSettingsUI();
  }

  ns.StudyPlans = {
    PLANS,
    INDEX_MODES,
    getPlanById,
    getActivePlanId,
    getActivePlan,
    hasChosenPlan,
    setActivePlan,
    getIndexMode,
    setIndexMode,
    isSubjectInPlan,
    isTopicInPlan,
    filterSubjects,
    getPlanStats,
    openPlanSelectorModal,
    closePlanSelectorModal,
    maybeShowFirstLaunchModal,
    syncSettingsUI,
    bindSettingsControls
  };
})(window.MatInteractiva);
