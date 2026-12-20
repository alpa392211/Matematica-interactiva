/* ==========================================================================
   MATETIC - Vista de Materia y Pantalla de Preparación por Método
   Archivo: js/views/subject.js
   Implementa el flujo: Materia -> Tema -> Preparación (Objetivo · Método · Nivel)
   -> Estudio por secciones (Teoría perezosa, Ejemplos, Práctica, Evaluación).
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function getActiveTopicMethod(appState, topic) {
    const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
    const validIds = new Set(methods.map((m) => m.id));

    let chosen = appState.activeMethodByTopic && appState.activeMethodByTopic[topic.id];
    if (!chosen && ns.Preferences && typeof ns.Preferences.getTopicMethod === 'function') {
      chosen = ns.Preferences.getTopicMethod(topic.id);
    }
    if (chosen && chosen !== 'todos' && !validIds.has(chosen)) {
      chosen = 'todos';
    }
    return chosen || 'todos';
  }

  function setActiveTopicMethod(appState, topicId, methodId) {
    const val = methodId || 'todos';
    appState.activeMethodByTopic = appState.activeMethodByTopic || {};
    appState.activeMethodByTopic[topicId] = val;
    if (ns.Preferences && typeof ns.Preferences.setTopicMethod === 'function') {
      ns.Preferences.setTopicMethod(topicId, val);
    }
  }

  function getActiveTopicLevel(appState, topic) {
    let lvl = appState.difficultyFilter;
    if (!lvl && ns.Preferences && typeof ns.Preferences.getTopicLevel === 'function') {
      lvl = ns.Preferences.getTopicLevel(topic.id);
    }
    return lvl || 'todos';
  }

  function setActiveTopicLevel(appState, topicId, level) {
    const val = level || 'todos';
    appState.difficultyFilter = val;
    if (ns.Preferences && typeof ns.Preferences.setTopicLevel === 'function') {
      ns.Preferences.setTopicLevel(topicId, val);
    }
  }

  function renderSubjectWorkspace(ctx, subj, topic) {
    const {
      appState,
      haptic,
      guardNavigation,
      openSubject,
      openTool,
      enhanceHorizontalScrollStrips,
      clearExpandedGraphState,
      syncModalScrollLock
    } = ctx;

    const main = document.getElementById('main-view-container');
    if (!main) return;

    const Comp = ns.Views.Components;
    const isCompactPhone = typeof window !== 'undefined' && window.innerWidth < 768;
    const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
    const activeMethodId = getActiveTopicMethod(appState, topic);
    const activeMethodObj = methods.find((m) => m.id === activeMethodId) || null;
    const activeLevel = getActiveTopicLevel(appState, topic);
    appState.difficultyFilter = activeLevel;

    const prepOpen = Boolean(appState.prepOpenedTopics && appState.prepOpenedTopics[topic.id]) &&
      !(appState.prepDismissedTopics && appState.prepDismissedTopics[topic.id]);
    const solverMatches = ns.MethodRegistry ? ns.MethodRegistry.getForTopic(topic.id) : [];

    const levelLabels = {
      todos: 'Todos',
      basico: 'Básico',
      intermedio: 'Intermedio',
      avanzado: 'Avanzado'
    };

    const activeMethodShortLabel = activeMethodObj
      ? activeMethodObj.badge.replace(/^Forma\s+\d+\s*·\s*/i, '')
      : `Todos (${methods.length})`;

    const studyPlansApi = ns.StudyPlans || null;
    const allSubjTopics = Array.isArray(subj.topics) ? subj.topics : [];
    const showExtraTopics = Boolean(appState.showExtraTopicsBySubject && appState.showExtraTopicsBySubject[subj.id]);
    const inPlanTopics = [];
    const extraPlanTopics = [];
    allSubjTopics.forEach((t, idx) => {
      const entry = { topic: t, num: idx + 1 };
      const inPlan = !studyPlansApi || typeof studyPlansApi.isTopicInPlan !== 'function'
        ? true
        : studyPlansApi.isTopicInPlan(subj.id, t.id);
      if (inPlan || t.id === topic.id) {
        inPlanTopics.push(Object.assign(entry, { isExtra: !inPlan }));
      } else {
        extraPlanTopics.push(Object.assign(entry, { isExtra: true }));
      }
    });
    const visibleTopicEntries = showExtraTopics
      ? allSubjTopics.map((t, idx) => {
          const inPlan = !studyPlansApi || typeof studyPlansApi.isTopicInPlan !== 'function'
            ? true
            : studyPlansApi.isTopicInPlan(subj.id, t.id);
          return { topic: t, num: idx + 1, isExtra: !inPlan };
        })
      : inPlanTopics;

    const isTopicSaved = Boolean(ns.Storage?.isBookmarked?.(`topic:${topic.id}`));
    const topicIdxInVisible = visibleTopicEntries.findIndex((e) => e.topic.id === topic.id);
    const prevTopicEntry = topicIdxInVisible > 0 ? visibleTopicEntries[topicIdxInVisible - 1] : null;
    const nextTopicEntry = topicIdxInVisible >= 0 && topicIdxInVisible < visibleTopicEntries.length - 1 ? visibleTopicEntries[topicIdxInVisible + 1] : null;

    main.innerHTML = `
      <!-- Cabecera de la Materia y Selector de Temas -->
      <div class="subject-header-card">
        <div class="subject-header-top">
          <div class="subject-title-group">
            <div class="subject-big-icon ${ns.ToolArtwork?.getSubjectEmblem ? 'has-artwork' : ''}" ${ns.ToolArtwork?.getSubjectEmblem ? '' : `style="background:${subj.color}"`}>${ns.ToolArtwork?.getSubjectEmblem ? ns.ToolArtwork.getSubjectEmblem(subj.id, 44) : subj.symbol}</div>
            <div class="subject-title-text">
              <div class="subject-kicker-row">
                <span class="subject-kicker-label">${subj.name}</span>
                <button type="button" class="topic-bookmark-btn ${isTopicSaved ? 'is-saved' : ''}" id="btn-topic-bookmark" aria-pressed="${isTopicSaved ? 'true' : 'false'}" title="${isTopicSaved ? 'Quitar de favoritos' : 'Guardar tema en favoritos'}">
                  <span aria-hidden="true">${isTopicSaved ? '★' : '☆'}</span>
                  <span class="topic-bookmark-label">${isTopicSaved ? 'Guardado' : 'Guardar'}</span>
                </button>
              </div>
              <h1>${Comp.rich(topic.title)}</h1>
              <p class="subject-summary-text">${Comp.rich(topic.summary)}</p>
            </div>
          </div>
          <details class="topic-actions-collapsible" ${isCompactPhone ? '' : 'open'}>
            <summary class="topic-actions-summary">
              <span>🛠️ Herramientas del tema (Formulario, Graficador, Solucionador)</span>
              <span class="topic-actions-chevron" aria-hidden="true">▾</span>
            </summary>
            <div class="topic-actions-row">
              <button class="btn btn-outline btn-sm" id="btn-topic-formula-sheet">
                📄 Formulario de ${subj.name}
              </button>
              ${topic.graphPreset ? `
                <button class="btn btn-outline btn-sm" id="btn-topic-graph">
                  ${Comp.rich(`📈 Graficar: $f(x) = ${ns.MathRenderer.algebraicToLatex(topic.graphPreset)}$`)}
                </button>
              ` : ''}
              ${solverMatches.length ? `
                <button class="btn btn-outline btn-sm" id="btn-topic-solver">
                  🧭 Solucionador: ${solverMatches[0].label}
                </button>
              ` : ''}
              <button class="btn btn-outline btn-sm" id="btn-topic-editor">
                ∑ Editor Matemático
              </button>
            </div>
          </details>
        </div>

        <div class="topics-bar">
          ${visibleTopicEntries.map(({ topic: t, num, isExtra }) => `
            <button class="topic-selector-btn ${t.id === topic.id ? 'active' : ''} ${isExtra ? 'is-extra-plan-topic' : ''}" data-select-topic="${t.id}">
              <span class="topic-num">${num}</span>
              <span>${Comp.rich(t.title)}</span>
              ${isExtra ? '<span class="topic-extra-badge" title="Tema de un plan más avanzado">Avanz.</span>' : ''}
            </button>
          `).join('')}
          ${extraPlanTopics.length > 0 && !showExtraTopics ? `
            <button type="button" class="topic-selector-btn topic-selector-extra-toggle" id="btn-toggle-extra-plan-topics">
              + Ver ${extraPlanTopics.length} ${extraPlanTopics.length === 1 ? 'tema avanzado' : 'temas avanzados'} de esta materia
            </button>
          ` : ''}
          ${extraPlanTopics.length > 0 && showExtraTopics ? `
            <button type="button" class="topic-selector-btn topic-selector-extra-toggle" id="btn-toggle-extra-plan-topics">
              − Ocultar temas fuera de mi plan
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Pantalla / Panel de Preparación (colapsado por defecto con transición suave) -->
      <section class="study-prep-card ${prepOpen ? 'is-open' : ''}" id="study-prep-panel" data-open="${prepOpen ? 'true' : 'false'}">
        <button type="button" class="study-prep-summary" id="btn-study-prep-toggle" aria-expanded="${prepOpen ? 'true' : 'false'}" aria-controls="study-prep-collapse">
          <div class="study-prep-summary-left">
            <span class="study-prep-badge">🎯 Filtros</span>
            <span class="study-prep-status">
              <span class="map-meta-pill" id="prep-status-method">🧭 ${activeMethodShortLabel}</span>
              <span class="map-meta-pill" id="prep-status-level">🎚️ ${levelLabels[activeLevel] || 'Todos'}</span>
            </span>
          </div>
          <span class="study-prep-toggle-label">Ajustar <span class="study-prep-chevron" aria-hidden="true">▾</span></span>
        </button>

        <div class="study-prep-collapse" id="study-prep-collapse">
          <div class="study-prep-collapse-inner">
            <div class="study-prep-body">
              <div class="study-prep-row">
                <div class="study-prep-q">1. ¿Con qué método quieres resolver? <span class="study-prep-hint">(tu elección se recuerda en este tema)</span></div>
                ${Comp.MethodChipsBar({
                  topic,
                  activeMethodId,
                  attrName: 'data-prep-method',
                  includeAll: true,
                  label: 'Elegir método de resolución del tema'
                })}
              </div>

              <div class="study-prep-row study-prep-footer-row">
                <div class="study-prep-level-group">
                  <div class="study-prep-q">2. ¿Con qué nivel practicar?</div>
                  <div class="difficulty-pills" role="group" aria-label="Elegir nivel de dificultad">
                    <button type="button" class="diff-pill ${activeLevel === 'todos' ? 'active' : ''}" data-prep-level="todos">Todos</button>
                    <button type="button" class="diff-pill ${activeLevel === 'basico' ? 'active' : ''}" data-prep-level="basico">Básico</button>
                    <button type="button" class="diff-pill ${activeLevel === 'intermedio' ? 'active' : ''}" data-prep-level="intermedio">Intermedio</button>
                    <button type="button" class="diff-pill ${activeLevel === 'avanzado' ? 'active' : ''}" data-prep-level="avanzado">Avanzado</button>
                  </div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="btn-prep-start">
                  ✓ Aplicar filtros
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pestañas Pedagógicas del Tema (Comprimibles suavemente al desplazarse) -->
      <div class="learning-tabs-sentinel" id="learning-tabs-sentinel" aria-hidden="true"></div>
      <div class="learning-tabs-dock" id="learning-tabs-dock">
        <button type="button" class="learning-tabs-pull-tab" id="btn-learning-tabs-toggle" aria-expanded="true" aria-controls="learning-tabs-list" data-active-tab="${appState.activeTab}">
          <span class="learning-tabs-pull-current" id="learning-tabs-pull-current"></span>
          <span class="learning-tabs-pull-action" id="learning-tabs-pull-action">Cambiar ▾</span>
        </button>
        <div class="learning-tabs-collapse">
          <div class="learning-tabs-collapse-inner">
            <div class="learning-tabs" id="learning-tabs-list" role="tablist" aria-label="Secciones de la lección">
              <button type="button" class="learning-tab-btn is-tab-teoria ${appState.activeTab === 'teoria' ? 'active' : ''}" data-tab="teoria" role="tab" aria-selected="${appState.activeTab === 'teoria' ? 'true' : 'false'}">
                <span class="tab-icon" aria-hidden="true">📖</span>
                <span class="tab-label">Teoría</span>
                <span class="tab-count">${methods.length}</span>
              </button>
              <button type="button" class="learning-tab-btn is-tab-ejemplos ${appState.activeTab === 'ejemplos' ? 'active' : ''}" data-tab="ejemplos" role="tab" aria-selected="${appState.activeTab === 'ejemplos' ? 'true' : 'false'}">
                <span class="tab-icon" aria-hidden="true">🔍</span>
                <span class="tab-label">Ejemplos</span>
                <span class="tab-count">${topic.examples.length}</span>
              </button>
              <button type="button" class="learning-tab-btn is-tab-ejercicios ${appState.activeTab === 'ejercicios' ? 'active' : ''}" data-tab="ejercicios" role="tab" aria-selected="${appState.activeTab === 'ejercicios' ? 'true' : 'false'}">
                <span class="tab-icon" aria-hidden="true">✏️</span>
                <span class="tab-label">Problemas</span>
                <span class="tab-count">${topic.exercises.length}</span>
              </button>
              <button type="button" class="learning-tab-btn is-tab-evaluacion ${appState.activeTab === 'evaluacion' ? 'active' : ''}" data-tab="evaluacion" role="tab" aria-selected="${appState.activeTab === 'evaluacion' ? 'true' : 'false'}">
                <span class="tab-icon" aria-hidden="true">🏆</span>
                <span class="tab-label">Exámenes</span>
                <span class="tab-count">${topic.quiz.length}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Contenedor Dinámico de la Pestaña Activa -->
      <div id="topic-tab-content"></div>

      ${(prevTopicEntry || nextTopicEntry) ? `
        <nav class="topic-prev-next-footer no-print" id="topic-prev-next-footer" aria-label="Navegación entre temas">
          ${prevTopicEntry ? `
            <button type="button" class="btn btn-outline topic-pn-btn is-prev" data-jump-topic="${prevTopicEntry.topic.id}">
              <span>← Anterior</span>
              <strong>${Comp.rich(prevTopicEntry.topic.title)}</strong>
            </button>
          ` : '<span></span>'}
          ${nextTopicEntry ? `
            <button type="button" class="btn btn-primary topic-pn-btn is-next" data-jump-topic="${nextTopicEntry.topic.id}">
              <span>Siguiente tema →</span>
              <strong>${Comp.rich(nextTopicEntry.topic.title)}</strong>
            </button>
          ` : '<span></span>'}
        </nav>
      ` : ''}
    `;

    function syncPrepFiltersDom() {
      const curMethod = getActiveTopicMethod(appState, topic);
      const curLevel = getActiveTopicLevel(appState, topic);
      const curMethodObj = methods.find((m) => m.id === curMethod) || null;
      const curMethodShort = curMethod === 'todos'
        ? 'Todos los métodos'
        : (curMethodObj ? (curMethodObj.shortLabel || curMethodObj.name || curMethodObj.title) : 'Todos los métodos');
      const mStatusEl = main.querySelector('#prep-status-method');
      const lStatusEl = main.querySelector('#prep-status-level');
      if (mStatusEl) mStatusEl.textContent = `🧭 ${curMethodShort}`;
      if (lStatusEl) lStatusEl.textContent = `🎚️ ${levelLabels[curLevel] || 'Todos'}`;
      main.querySelectorAll('[data-prep-method]').forEach((b) => {
        const isAct = (b.getAttribute('data-prep-method') || 'todos') === curMethod;
        b.classList.toggle('active', isAct);
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
      main.querySelectorAll('[data-prep-level]').forEach((b) => {
        const isAct = (b.getAttribute('data-prep-level') || 'todos') === curLevel;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
    }

    function buildTabCtx() {
      return Object.assign({}, ctx, {
        activeMethodId: getActiveTopicMethod(appState, topic),
        activeLevel: getActiveTopicLevel(appState, topic),
        getActiveMethodId: () => getActiveTopicMethod(appState, topic),
        onSelectMethod: (nextMethodId, opts = {}) => {
          handleMethodOrLevelChange({
            nextMethodId,
            skipExercisesReRender: Boolean(opts && opts.inPlace)
          });
        },
        onSwitchTab: (nextTab, triggerEl) => {
          guardNavigation(
            { view: 'subject', subjectId: subj.id, topicId: topic.id, tab: nextTab },
            () => {
              haptic('light');
              appState.activeTab = nextTab;
              renderSubjectWorkspace(ctx, subj, topic);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            triggerEl
          );
        }
      });
    }

    function handleMethodOrLevelChange({ nextMethodId, nextLevel, skipExercisesReRender = false } = {}) {
      const savedScrollY = typeof window !== 'undefined' ? (window.scrollY || window.pageYOffset || 0) : 0;
      if (nextMethodId !== undefined) setActiveTopicMethod(appState, topic.id, nextMethodId);
      if (nextLevel !== undefined) setActiveTopicLevel(appState, topic.id, nextLevel);
      syncPrepFiltersDom();

      if (!skipExercisesReRender) {
        const box = document.getElementById('topic-tab-content');
        if (appState.activeTab === 'ejercicios' && box && ns.Views.TopicPractice?.updateExercisesInPlace) {
          ns.Views.TopicPractice.updateExercisesInPlace(box, buildTabCtx(), subj, topic);
        } else {
          renderActiveTab();
        }
      }

      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, savedScrollY);
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => window.scrollTo(0, savedScrollY));
        }
      }
    }

    function renderActiveTab() {
      clearExpandedGraphState();
      syncModalScrollLock();
      const box = document.getElementById('topic-tab-content');
      if (!box) return;

      const tabCtx = buildTabCtx();

      if (appState.activeTab === 'teoria' && ns.Views.TopicTheory) {
        ns.Views.TopicTheory.renderTheoryTab(box, tabCtx, subj, topic);
      } else if (appState.activeTab === 'ejemplos' && ns.Views.TopicPractice) {
        ns.Views.TopicPractice.renderExamplesTab(box, tabCtx, subj, topic);
      } else if (appState.activeTab === 'ejercicios' && ns.Views.TopicPractice) {
        ns.Views.TopicPractice.renderExercisesTab(box, tabCtx, subj, topic);
      } else if (appState.activeTab === 'evaluacion' && ns.Views.Quiz) {
        ns.Views.Quiz.renderQuizTab(box, tabCtx, subj, topic);
      }
    }

    // Herramientas del tema
    main.querySelector('#btn-topic-formula-sheet')?.addEventListener('click', (ev) => {
      guardNavigation({ view: 'tool', toolId: 'formularios' }, () => openTool('formularios', subj.id), ev.currentTarget);
    });
    main.querySelector('#btn-topic-graph')?.addEventListener('click', (ev) => {
      guardNavigation({ view: 'tool', toolId: 'graficador' }, () => openTool('graficador', topic.graphPreset), ev.currentTarget);
    });
    main.querySelector('#btn-topic-solver')?.addEventListener('click', (ev) => {
      const targetSolver = activeMethodObj?.solverMethodId || solverMatches[0]?.id;
      guardNavigation({ view: 'tool', toolId: 'solucionador' }, () => openTool('solucionador', targetSolver), ev.currentTarget);
    });
    main.querySelector('#btn-topic-editor')?.addEventListener('click', (ev) => {
      guardNavigation({ view: 'tool', toolId: 'editor' }, () => openTool('editor'), ev.currentTarget);
    });

    // Selector de temas de la materia
    main.querySelectorAll('[data-select-topic]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        const newTopicId = btn.getAttribute('data-select-topic');
        guardNavigation(
          { view: 'subject', subjectId: subj.id, topicId: newTopicId, tab: appState.activeTab },
          () => openSubject(subj.id, newTopicId, appState.activeTab),
          ev.currentTarget
        );
      });
    });

    main.querySelector('#btn-toggle-extra-plan-topics')?.addEventListener('click', () => {
      haptic('light');
      appState.showExtraTopicsBySubject = appState.showExtraTopicsBySubject || {};
      appState.showExtraTopicsBySubject[subj.id] = !appState.showExtraTopicsBySubject[subj.id];
      renderSubjectWorkspace(ctx, subj, topic);
    });

    // Eventos del Panel de Preparación (animación fluida sin reinicio de scroll)
    const prepPanel = main.querySelector('#study-prep-panel');
    const prepToggleBtn = main.querySelector('#btn-study-prep-toggle');
    function setPrepOpen(nextOpen) {
      const openFlag = Boolean(nextOpen);
      appState.prepOpenedTopics = appState.prepOpenedTopics || {};
      appState.prepDismissedTopics = appState.prepDismissedTopics || {};
      appState.prepOpenedTopics[topic.id] = openFlag;
      appState.prepDismissedTopics[topic.id] = !openFlag;
      if (prepPanel) {
        prepPanel.classList.toggle('is-open', openFlag);
        prepPanel.setAttribute('data-open', openFlag ? 'true' : 'false');
      }
      if (prepToggleBtn) {
        prepToggleBtn.setAttribute('aria-expanded', openFlag ? 'true' : 'false');
      }
    }

    prepToggleBtn?.addEventListener('click', () => {
      haptic('light');
      const curOpen = Boolean(prepPanel && prepPanel.classList.contains('is-open'));
      setPrepOpen(!curOpen);
    });

    main.querySelectorAll('[data-prep-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const mId = btn.getAttribute('data-prep-method') || 'todos';
        handleMethodOrLevelChange({ nextMethodId: mId });
      });
    });

    main.querySelectorAll('[data-prep-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const lvl = btn.getAttribute('data-prep-level') || 'todos';
        handleMethodOrLevelChange({ nextLevel: lvl });
      });
    });

    main.querySelector('#btn-prep-start')?.addEventListener('click', () => {
      haptic('confirm');
      setPrepOpen(false);
    });

    // Pestañas principales y comportamiento comprimible/extraíble al desplazarse
    const tabsDock = main.querySelector('#learning-tabs-dock');
    const tabsSentinel = main.querySelector('#learning-tabs-sentinel');
    const pullBtn = main.querySelector('#btn-learning-tabs-toggle');
    const pullCurrentEl = main.querySelector('#learning-tabs-pull-current');
    const pullActionEl = main.querySelector('#learning-tabs-pull-action');

    const tabMetaMap = {
      teoria: { icon: '📖', label: 'Teoría', count: methods.length },
      ejemplos: { icon: '🔍', label: 'Ejemplos', count: topic.examples.length },
      ejercicios: { icon: '✏️', label: 'Problemas', count: topic.exercises.length },
      evaluacion: { icon: '🏆', label: 'Exámenes', count: topic.quiz.length }
    };

    function syncTabsPullSummary() {
      const info = tabMetaMap[appState.activeTab] || tabMetaMap.teoria;
      if (pullCurrentEl) {
        pullCurrentEl.textContent = `${info.icon} ${info.label} · ${info.count}`;
      }
      if (pullBtn) {
        pullBtn.setAttribute('data-active-tab', appState.activeTab || 'teoria');
      }
    }

    function setDockExpanded(expanded) {
      if (!tabsDock) return;
      tabsDock.classList.toggle('is-dock-expanded', Boolean(expanded));
      if (pullBtn) {
        pullBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      }
      if (pullActionEl) {
        pullActionEl.textContent = expanded ? '▴ Cerrar' : 'Cambiar ▾';
      }
    }

    syncTabsPullSummary();

    if (tabsDock) {
      tabsDock.style.removeProperty('--lt-h');
    }
    if (main._learningTabsResizeCleanup) {
      try { main._learningTabsResizeCleanup(); } catch (_) {}
      main._learningTabsResizeCleanup = null;
    }

    if (main._learningTabsObserver) {
      try { main._learningTabsObserver.disconnect(); } catch (_) {}
      main._learningTabsObserver = null;
    }
    if (main._learningTabsScrollCleanup) {
      try { main._learningTabsScrollCleanup(); } catch (_) {}
      main._learningTabsScrollCleanup = null;
    }

    if (tabsDock && tabsSentinel) {
      if (typeof IntersectionObserver === 'function') {
        const obs = new IntersectionObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          const passedTop = !entry.isIntersecting && entry.boundingClientRect.top < 95;
          if (passedTop) {
            if (!tabsDock.classList.contains('is-dock-collapsed')) {
              tabsDock.classList.add('is-dock-collapsed');
              setDockExpanded(false);
            }
          } else {
            const wasCollapsed = tabsDock.classList.contains('is-dock-collapsed');
            tabsDock.classList.remove('is-dock-collapsed');
            setDockExpanded(false);
            if (wasCollapsed) {
              tabsDock.classList.add('is-dock-returning');
              if (tabsDock._returnTimer) clearTimeout(tabsDock._returnTimer);
              tabsDock._returnTimer = setTimeout(() => { tabsDock.classList.remove('is-dock-returning'); }, 360);
            }
            if (pullBtn) pullBtn.setAttribute('aria-expanded', 'true');
          }
        }, { threshold: 0, rootMargin: '-88px 0px 0px 0px' });
        obs.observe(tabsSentinel);
        main._learningTabsObserver = obs;
      } else {
        const onScroll = () => {
          const rect = tabsSentinel.getBoundingClientRect();
          const passedTop = rect.top < 88;
          tabsDock.classList.toggle('is-dock-collapsed', passedTop);
          if (!passedTop) setDockExpanded(false);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        main._learningTabsScrollCleanup = () => window.removeEventListener('scroll', onScroll);
      }
    }

    pullBtn?.addEventListener('click', () => {
      haptic('light');
      const isExpanded = Boolean(tabsDock && tabsDock.classList.contains('is-dock-expanded'));
      setDockExpanded(!isExpanded);
    });

    main.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        const nextTab = btn.getAttribute('data-tab');
        guardNavigation(
          { view: 'subject', subjectId: subj.id, topicId: topic.id, tab: nextTab },
          () => {
            haptic('light');
            appState.activeTab = nextTab;
            main.querySelectorAll('[data-tab]').forEach((b) => {
              b.classList.remove('active');
              b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            syncTabsPullSummary();
            if (tabsDock && tabsDock.classList.contains('is-dock-collapsed')) {
              setDockExpanded(false);
            }
            renderActiveTab();
            const scrollTarget = tabsSentinel || document.getElementById('topic-tab-content');
            if (scrollTarget && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
              const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              const topY = Math.max(0, Math.round(scrollTarget.getBoundingClientRect().top + (window.scrollY || 0) - 82));
              window.scrollTo({ top: topY, behavior: reduced ? 'auto' : 'smooth' });
            }
          },
          ev.currentTarget
        );
      });
    });

    main.querySelector('#btn-topic-bookmark')?.addEventListener('click', (ev) => {
      const btn = ev.currentTarget;
      haptic('light');
      const res = ns.Storage?.toggleBookmark?.({
        id: `topic:${topic.id}`,
        kind: 'topic',
        subjectId: subj.id,
        topicId: topic.id,
        title: topic.title,
        subtitle: subj.name
      });
      if (btn && res) {
        btn.classList.toggle('is-saved', res.saved);
        btn.setAttribute('aria-pressed', res.saved ? 'true' : 'false');
        btn.title = res.saved ? 'Quitar de favoritos' : 'Guardar tema en favoritos';
        const ic = btn.querySelector('span');
        if (ic) ic.textContent = res.saved ? '★' : '☆';
        const lbl = btn.querySelector('.topic-bookmark-label');
        if (lbl) lbl.textContent = res.saved ? 'Guardado' : 'Guardar';
      }
    });

    main.querySelectorAll('[data-jump-topic]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        const nextId = btn.getAttribute('data-jump-topic');
        guardNavigation(
          { view: 'subject', subjectId: subj.id, topicId: nextId, tab: appState.activeTab || 'teoria' },
          () => {
            haptic('confirm');
            openSubject(subj.id, nextId, appState.activeTab || 'teoria');
          },
          ev.currentTarget
        );
      });
    });

    enhanceHorizontalScrollStrips(main);
    renderActiveTab();
  }

  ns.Views.Subject = {
    renderSubjectWorkspace,
    getActiveTopicMethod,
    setActiveTopicMethod,
    getActiveTopicLevel,
    setActiveTopicLevel
  };
})(window.MatInteractiva);
