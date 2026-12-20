/* ==========================================================================
   MATETIC - Vista Modular de Ejemplos y Ejercicios Conectados a Métodos
   Archivo: js/views/topic-practice.js
   Conecta ejemplos (alternativeMethods), errores y ejercicios (hintsByMethod)
   con el método elegido por el estudiante.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function getMethodLabel(topic, methodId) {
    if (!methodId || methodId === 'todos') return '';
    const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
    const m = methods.find((item) => item.id === methodId);
    if (!m) return '';
    return String(m.badge || m.title || '').replace(/^Forma\s+\d+\s*·\s*/i, '').trim();
  }

  function getHintsForExercise(ex, activeMethodId) {
    if (
      activeMethodId &&
      activeMethodId !== 'todos' &&
      ex.hintsByMethod &&
      Array.isArray(ex.hintsByMethod[activeMethodId]) &&
      ex.hintsByMethod[activeMethodId].length
    ) {
      return ex.hintsByMethod[activeMethodId];
    }
    return Array.isArray(ex.hints) ? ex.hints : [];
  }

  /* ------------------------------------------------------------------------
     Pestaña Ejemplos (Etapa 6) + Errores Comunes (Etapa 7)
     ------------------------------------------------------------------------ */
  function renderExamplesTab(box, ctx, subj, topic) {
    const {
      appState,
      activeMethodId,
      haptic,
      guardNavigation,
      openTool,
      onSelectMethod,
      onSwitchTab
    } = ctx;

    const Comp = ns.Views.Components;
    const isCompactPhone = typeof window !== 'undefined' && window.innerWidth < 768;
    const allExamples = topic.examples || [];
    const allMistakes = topic.commonMistakes || [];
    const activeLabel = getMethodLabel(topic, activeMethodId);

    const exampleMatchesMethod = (ex) => {
      if (!activeMethodId || activeMethodId === 'todos') return true;
      if (ex.methodId === activeMethodId) return true;
      return Array.isArray(ex.alternativeMethods) && ex.alternativeMethods.some((am) => am.methodId === activeMethodId);
    };

    const matchingExamples = activeMethodId && activeMethodId !== 'todos'
      ? allExamples.filter(exampleMatchesMethod)
      : allExamples;

    const onlyMethodMode = Boolean(activeMethodId && activeMethodId !== 'todos' && !appState.examplesShowAllOverride);
    const displayExamples = (onlyMethodMode && matchingExamples.length) ? matchingExamples : allExamples;

    const mistakesToShow = (activeMethodId && activeMethodId !== 'todos')
      ? (() => {
          const m = allMistakes.filter((item) => item.methodId === activeMethodId || item.methodId === 'todos');
          return m.length ? m : allMistakes;
        })()
      : allMistakes;

    const exampleGraphPayloads = {};
    allExamples.forEach((ex, exIdx) => {
      if (ex && ex.graphPayload) exampleGraphPayloads[exIdx] = ex.graphPayload;
    });

    box.innerHTML = `
      <div>
        <div class="content-card">
          <div class="didactic-step-badge"><span>🔍</span> Ejemplos Resueltos Paso a Paso</div>
          <h2 class="dash-formulas-title">Procedimientos Justificados por Método</h2>
          <p class="theory-paragraph">
            Filtra por un método para enfocar los ejemplos y las rutas alternativas que lo aplican, o explora todos paso a paso.
          </p>
          ${Comp.MethodChipsBar({
            topic,
            activeMethodId: activeMethodId || 'todos',
            attrName: 'data-examples-method',
            includeAll: true,
            label: 'Filtrar ejemplos por método'
          })}
          ${activeLabel ? `
            <div class="method-filter-notice">
              <span>
                Método activo: <strong>${activeLabel}</strong>
                ${matchingExamples.length
                  ? `(${matchingExamples.length} de ${allExamples.length} ejemplos aplican este enfoque)`
                  : `(ningún ejemplo principal usa solo este método; mostrando los ${allExamples.length} ejemplos del tema)`}
              </span>
              ${matchingExamples.length && matchingExamples.length < allExamples.length ? `
                <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-all-examples">
                  ${onlyMethodMode ? `Ver todos (${allExamples.length})` : `Solo ${activeLabel} (${matchingExamples.length})`}
                </button>
              ` : ''}
            </div>
          ` : ''}
        </div>

        ${displayExamples.map((ex) => {
          const origIdx = allExamples.indexOf(ex);
          const key = `${topic.id}-exmp-${origIdx}`;
          const total = ex.steps.length;
          if (!appState.exampleStepProgress[key]) {
            appState.exampleStepProgress[key] = (isCompactPhone && total > 2) ? 1 : total;
          }
          const currentStep = appState.exampleStepProgress[key];
          const primaryMethodName = getMethodLabel(topic, ex.methodId);

          const rawAlts = Array.isArray(ex.alternativeMethods) ? ex.alternativeMethods : [];
          const matchingAlts = (activeMethodId && activeMethodId !== 'todos')
            ? rawAlts.filter((am) => am.methodId === activeMethodId)
            : [];
          const orderedAlts = matchingAlts.length
            ? [...matchingAlts, ...rawAlts.filter((am) => am.methodId !== activeMethodId)]
            : rawAlts;
          const autoOpenAlts = matchingAlts.length > 0 || (origIdx === 0 && !isCompactPhone);

          return `
            <div class="step-procedure-card">
              <div class="step-procedure-header">
                <div>
                  <div class="step-procedure-badges-row">
                    <span class="badge-level basico step-procedure-badge">Ejemplo #${origIdx + 1}</span>
                    ${primaryMethodName ? `<span class="method-inline-tag">🧭 ${primaryMethodName}</span>` : ''}
                  </div>
                  <div class="step-procedure-title">${Comp.rich(ex.title)}</div>
                </div>
                <div class="step-procedure-actions">
                  ${ex.graphPayload ? `
                    <button type="button" class="btn btn-outline btn-sm" data-example-graph="${origIdx}">
                      📈 Ver en graficador
                    </button>
                  ` : ''}
                  ${currentStep < total ? `
                    <button class="btn btn-primary btn-sm" data-next-ex-step="${key}" data-max="${total}">
                      ▶ Siguiente Paso (${currentStep}/${total})
                    </button>
                    <button class="btn btn-outline btn-sm" data-all-ex-step="${key}" data-max="${total}">
                      Mostrar Todos
                    </button>
                  ` : `
                    <button class="btn btn-outline btn-sm" data-reset-ex-step="${key}">
                      ↺ Paso a Paso (1/${total})
                    </button>
                  `}
                </div>
              </div>

              <div class="steps-container">
                <div class="step-problem-statement">
                  ${Comp.rich(ex.problem)}
                </div>

                ${ex.steps.map((st, sIdx) => Comp.StepCard({
                  stepNumber: sIdx + 1,
                  title: st.title,
                  math: st.math,
                  reason: `📌 Justificación: ${st.reason}`,
                  unlocked: sIdx < currentStep
                })).join('')}

                ${Comp.SimpleExplainBlock(ex.simple, `simple-${topic.id}-ex-${origIdx}`, 'is-compact')}

                ${orderedAlts.length ? `
                  <details class="alt-methods-details" ${autoOpenAlts ? 'open' : ''}>
                    <summary class="alt-methods-summary">
                      <span>🔄 ${matchingAlts.length ? `Solución con método activo + ${orderedAlts.length - matchingAlts.length} otras rutas` : `Otras ${orderedAlts.length} ${orderedAlts.length === 1 ? 'forma' : 'formas'} de resolver este mismo problema`}</span>
                      <span class="alt-methods-chevron" aria-hidden="true">▾</span>
                    </summary>
                    <div class="alt-methods-list">
                      ${orderedAlts.map((am, amIdx) => {
                        const isMatched = activeMethodId && activeMethodId !== 'todos' && am.methodId === activeMethodId;
                        return `
                          <article class="alt-method-card ${isMatched ? 'is-method-highlighted' : ''}">
                            <div class="alt-method-head">
                              <span class="alt-method-badge">${Comp.rich(am.badge || `Método ${amIdx + 2}`)}</span>
                              ${isMatched ? '<span class="method-match-pill">✓ Método activo</span>' : ''}
                              <strong class="alt-method-title">${Comp.rich(am.title)}</strong>
                            </div>
                            ${am.when ? `<div class="alt-method-when"><strong>💡 Idea clave:</strong> ${Comp.rich(am.when)}</div>` : ''}
                            ${Array.isArray(am.steps) && am.steps.length ? `
                              <ol class="alt-method-steps">
                                ${am.steps.map((st) => `<li>${Comp.rich(st)}</li>`).join('')}
                              </ol>
                            ` : ''}
                            ${am.result ? `<div class="alt-method-result"><strong>✓ Resultado:</strong> ${Comp.rich(am.result)}</div>` : ''}
                            ${Comp.SimpleExplainBlock(am.simple, `simple-${topic.id}-ex-${origIdx}-am-${amIdx}`, 'is-compact')}
                          </article>
                        `;
                      }).join('')}
                    </div>
                  </details>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}

        ${mistakesToShow.length ? Comp.Accordion({
          id: 'examples-mistakes-acc',
          lazyKey: 'ex-mistakes',
          icon: '⚠️',
          badge: activeLabel ? `Filtrado: ${activeLabel}` : 'Errores comunes',
          title: `Errores Frecuentes en este Tema (${mistakesToShow.length})`,
          subtitle: 'Despliega para revisar qué evitar al resolver estos problemas',
          open: false,
          extraClass: 'content-card-accordion'
        }) : ''}

        <div class="lesson-nav-footer">
          <button class="btn btn-outline" id="btn-back-theory">← Volver a Teoría y Métodos</button>
          <button class="btn btn-primary" id="btn-go-exercises">Ir a Ejercicios de Práctica →</button>
        </div>
      </div>
    `;

    Comp.bindLazyAccordions(box, {
      'ex-mistakes': () => `
        <div class="mistakes-grid">
          ${mistakesToShow.map((m, mIdx) => `
            <div class="mistake-card">
              ${m.title ? `<div class="mistake-card-title">${Comp.rich(m.title)}</div>` : ''}
              <div class="mistake-wrong"><strong>❌ Error frecuente:</strong><div>${Comp.rich(m.wrong)}</div></div>
              <div class="mistake-correct"><strong>✅ Cómo hacerlo correctamente:</strong><div>${Comp.rich(m.correct || m.right)}</div></div>
              <div class="mistake-why">💡 <strong>Explicación:</strong> ${Comp.rich(m.why || m.advice)}</div>
              ${Comp.SimpleExplainBlock(m.simple, `simple-${topic.id}-ex-err-${mIdx}`, 'is-compact')}
            </div>
          `).join('')}
        </div>
      `
    }, { haptic });

    Comp.bindSimpleExplainEvents(box, haptic);

    box.querySelectorAll('[data-examples-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        appState.examplesShowAllOverride = false;
        if (typeof onSelectMethod === 'function') onSelectMethod(btn.getAttribute('data-examples-method') || 'todos');
      });
    });

    box.querySelector('#btn-toggle-all-examples')?.addEventListener('click', () => {
      haptic('light');
      appState.examplesShowAllOverride = !appState.examplesShowAllOverride;
      renderExamplesTab(box, ctx, subj, topic);
    });

    box.querySelectorAll('[data-example-graph]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        const idx = Number(btn.getAttribute('data-example-graph'));
        const payload = exampleGraphPayloads[idx];
        if (payload) {
          guardNavigation({ view: 'tool', toolId: 'graficador' }, () => openTool('graficador', payload), ev.currentTarget);
        }
      });
    });

    box.querySelectorAll('[data-next-ex-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('confirm');
        const k = btn.getAttribute('data-next-ex-step');
        const max = Number(btn.getAttribute('data-max'));
        appState.exampleStepProgress[k] = Math.min(max, (appState.exampleStepProgress[k] || 1) + 1);
        renderExamplesTab(box, ctx, subj, topic);
      });
    });

    box.querySelectorAll('[data-all-ex-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('confirm');
        const k = btn.getAttribute('data-all-ex-step');
        const max = Number(btn.getAttribute('data-max'));
        appState.exampleStepProgress[k] = max;
        renderExamplesTab(box, ctx, subj, topic);
      });
    });

    box.querySelectorAll('[data-reset-ex-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const k = btn.getAttribute('data-reset-ex-step');
        appState.exampleStepProgress[k] = 1;
        renderExamplesTab(box, ctx, subj, topic);
      });
    });

    box.querySelector('#btn-back-theory')?.addEventListener('click', (ev) => onSwitchTab('teoria', ev.currentTarget));
    box.querySelector('#btn-go-exercises')?.addEventListener('click', (ev) => onSwitchTab('ejercicios', ev.currentTarget));
  }

  /* ------------------------------------------------------------------------
     Pestaña Ejercicios Interactivos (Etapa 8) conectados a método + pistas
     ------------------------------------------------------------------------ */
  function renderExercisesTab(box, ctx, subj, topic) {
    const {
      appState,
      activeMethodId,
      haptic,
      guardNavigation,
      openTool,
      renderSidebar,
      updateHeaderStats,
      syncFloatingMenuButton,
      onSelectMethod,
      onSwitchTab
    } = ctx;

    const Comp = ns.Views.Components;
    const storageState = ns.Storage.getState();
    const activeLabel = getMethodLabel(topic, activeMethodId);

    const activeStyle = appState.exerciseStyleFilter || 'todos';
    const directCount = topic.exercises.filter((ex) => ex.style === 'directo').length;
    const appliedCount = topic.exercises.length - directCount;

    const byLevel = topic.exercises.filter((ex) =>
      appState.difficultyFilter === 'todos' ? true : ex.level === appState.difficultyFilter
    );

    const byStyleAndLevel = byLevel.filter((ex) => {
      if (activeStyle === 'directo') return ex.style === 'directo';
      if (activeStyle === 'aplicado') return ex.style !== 'directo';
      return true;
    });

    const byMethodAndLevel = (activeMethodId && activeMethodId !== 'todos')
      ? byStyleAndLevel.filter((ex) => ex.methodId === activeMethodId || (ex.hintsByMethod && ex.hintsByMethod[activeMethodId]))
      : byStyleAndLevel;

    const filterByMethodActive = Boolean(activeMethodId && activeMethodId !== 'todos' && !appState.exercisesShowAllMethods);
    const filtered = (filterByMethodActive && byMethodAndLevel.length) ? byMethodAndLevel : byStyleAndLevel;

    const levelLabels = {
      basico: 'Nivel Básico',
      intermedio: 'Nivel Intermedio',
      avanzado: 'Nivel Avanzado'
    };

    const quickSymbols = [
      { label: 'a/b', val: '()/()', latexTemplate: '\\frac{#?}{#?}', cursorOffset: 1, title: 'Fracción (numerador)/(denominador)' },
      { label: '√x', val: 'sqrt()', latexTemplate: '\\sqrt{#?}', cursorOffset: 5, title: 'Raíz cuadrada' },
      { label: 'ⁿ√x', val: 'raiz(3, )', latexTemplate: '\\sqrt[#?]{#?}', cursorOffset: 8, title: 'Raíz n-ésima' },
      { label: 'x²', val: '^2', latexTemplate: '{#?}^{2}', cursorOffset: 2, title: 'Al cuadrado' },
      { label: 'x³', val: '^3', latexTemplate: '{#?}^{3}', cursorOffset: 2, title: 'Al cubo' },
      { label: 'xⁿ', val: '^()', latexTemplate: '{#?}^{#?}', cursorOffset: 2, title: 'Exponente' },
      { label: '( )', val: '()', latexTemplate: '\\left(#?\\right)', cursorOffset: 1, title: 'Paréntesis' },
      { label: 'x', val: 'x', latexTemplate: 'x', cursorOffset: 1, title: 'Variable x' },
      { label: 'y', val: 'y', latexTemplate: 'y', cursorOffset: 1, title: 'Variable y' },
      { label: 'eˣ', val: 'e^()', latexTemplate: 'e^{#?}', cursorOffset: 3, title: 'Exponencial' },
      { label: 'ln', val: 'ln()', latexTemplate: '\\ln\\left(#?\\right)', cursorOffset: 3, title: 'Logaritmo natural' },
      { label: 'sen', val: 'sin()', latexTemplate: '\\sin\\left(#?\\right)', cursorOffset: 4, title: 'Seno' },
      { label: 'cos', val: 'cos()', latexTemplate: '\\cos\\left(#?\\right)', cursorOffset: 4, title: 'Coseno' },
      { label: 'π', val: 'pi', latexTemplate: '\\pi', cursorOffset: 2, title: 'Pi' },
      { label: '∞', val: 'inf', latexTemplate: '\\infty', cursorOffset: 3, title: 'Infinito' },
      { label: '+', val: ' + ', latexTemplate: '+', cursorOffset: 3, title: 'Suma' },
      { label: '−', val: ' - ', latexTemplate: '-', cursorOffset: 3, title: 'Resta' },
      { label: '·', val: '*', latexTemplate: '\\cdot', cursorOffset: 1, title: 'Multiplicación' }
    ];

    box.innerHTML = `
      <div class="difficulty-filter-bar">
        <div>
          <div class="didactic-step-badge"><span>✏️</span> Práctica Interactiva por Método y Nivel</div>
          <h3 class="difficulty-title">Introduce tu Respuesta Algebraica o Numérica</h3>
          <p class="difficulty-subtitle">
            Alterna entre <strong>ejercicios puramente matemáticos</strong> (cálculo directo) y <strong>problemas aplicados</strong>. Las pistas progresivas se adaptan al método elegido.
          </p>
        </div>

        <div class="exercise-filters-stack">
          <div class="difficulty-pills" role="group" aria-label="Filtrar ejercicios por nivel">
            <button class="diff-pill ${appState.difficultyFilter === 'todos' ? 'active' : ''}" data-diff="todos">Todos (${topic.exercises.length})</button>
            <button class="diff-pill ${appState.difficultyFilter === 'basico' ? 'active' : ''}" data-diff="basico">Básico</button>
            <button class="diff-pill ${appState.difficultyFilter === 'intermedio' ? 'active' : ''}" data-diff="intermedio">Intermedio</button>
            <button class="diff-pill ${appState.difficultyFilter === 'avanzado' ? 'active' : ''}" data-diff="avanzado">Avanzado</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-topic-print-worksheet">🖨️ Imprimir 30 ejercicios a lápiz</button>
          </div>

          <div class="exercise-style-pills" role="group" aria-label="Filtrar ejercicios por tipo">
            <span class="exercise-style-label">Tipo de ejercicio:</span>
            <button type="button" class="diff-pill style-pill ${activeStyle === 'todos' ? 'active' : ''}" data-ex-style="todos">Todos (${topic.exercises.length})</button>
            <button type="button" class="diff-pill style-pill ${activeStyle === 'directo' ? 'active' : ''}" data-ex-style="directo">∑ Puramente matemáticos (${directCount})</button>
            <button type="button" class="diff-pill style-pill ${activeStyle === 'aplicado' ? 'active' : ''}" data-ex-style="aplicado">🌍 Aplicados / contextuales (${appliedCount})</button>
          </div>
        </div>
      </div>

      ${(ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || [])).length > 1 ? `
        <div class="content-card exercise-method-filter-card">
          ${Comp.MethodChipsBar({
            topic,
            activeMethodId: activeMethodId || 'todos',
            attrName: 'data-exercise-method',
            includeAll: true,
            label: 'Filtrar ejercicios y adaptar pistas por método'
          })}
          <div id="ex-method-notice-host"></div>
        </div>
      ` : '<div id="ex-method-notice-host"></div>'}

      <div id="ex-cards-host"></div>

      <div class="lesson-nav-footer">
        <button class="btn btn-outline" id="btn-back-examples">← Volver a Ejemplos y Errores</button>
        <button class="btn btn-primary" id="btn-go-quiz">Ir a Evaluación Final del Tema →</button>
      </div>
    `;

    updateExercisesInPlace(box, ctx, subj, topic);

    box.querySelectorAll('[data-exercise-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const nextM = btn.getAttribute('data-exercise-method') || 'todos';
        appState.exercisesShowAllMethods = false;
        if (typeof onSelectMethod === 'function') onSelectMethod(nextM, { inPlace: true });
        const nextCtx = Object.assign({}, ctx, { activeMethodId: nextM });
        updateExercisesInPlace(box, nextCtx, subj, topic);
      });
    });

    box.querySelectorAll('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        appState.difficultyFilter = btn.getAttribute('data-diff');
        if (ns.Preferences && typeof ns.Preferences.setTopicLevel === 'function') {
          ns.Preferences.setTopicLevel(topic.id, appState.difficultyFilter);
        }
        updateExercisesInPlace(box, Object.assign({}, ctx, { activeLevel: appState.difficultyFilter }), subj, topic);
      });
    });

    box.querySelectorAll('[data-ex-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        appState.exerciseStyleFilter = btn.getAttribute('data-ex-style') || 'todos';
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    });

    box.querySelector('#btn-topic-print-worksheet')?.addEventListener('click', (ev) => {
      haptic('confirm');
      guardNavigation(
        { view: 'tool', toolId: 'cuaderno' },
        () => openTool('cuaderno', { subjectId: subj.id, topicId: topic.id, tab: 'ejercicios' }),
        ev.currentTarget
      );
    });
    box.querySelector('#btn-back-examples')?.addEventListener('click', (ev) => onSwitchTab('ejemplos', ev.currentTarget));
    box.querySelector('#btn-go-quiz')?.addEventListener('click', (ev) => onSwitchTab('evaluacion', ev.currentTarget));
  }

  function updateExercisesInPlace(box, ctx, subj, topic) {
    if (!box) return;
    const savedScrollY = typeof window !== 'undefined' ? (window.scrollY || window.pageYOffset || 0) : 0;
    const {
      appState,
      haptic,
      renderSidebar,
      updateHeaderStats,
      syncFloatingMenuButton
    } = ctx;
    const activeMethodId = (typeof ctx.getActiveMethodId === 'function' ? ctx.getActiveMethodId() : ctx.activeMethodId) || 'todos';
    const Comp = ns.Views.Components;
    const storageState = ns.Storage.getState();
    const activeLabel = getMethodLabel(topic, activeMethodId);

    const activeStyle = appState.exerciseStyleFilter || 'todos';
    const byLevel = topic.exercises.filter((ex) =>
      appState.difficultyFilter === 'todos' ? true : ex.level === appState.difficultyFilter
    );
    const byStyleAndLevel = byLevel.filter((ex) => {
      if (activeStyle === 'directo') return ex.style === 'directo';
      if (activeStyle === 'aplicado') return ex.style !== 'directo';
      return true;
    });
    const byMethodAndLevel = (activeMethodId && activeMethodId !== 'todos')
      ? byStyleAndLevel.filter((ex) => ex.methodId === activeMethodId || (ex.hintsByMethod && ex.hintsByMethod[activeMethodId]))
      : byStyleAndLevel;
    const filterByMethodActive = Boolean(activeMethodId && activeMethodId !== 'todos' && !appState.exercisesShowAllMethods);
    const filtered = (filterByMethodActive && byMethodAndLevel.length) ? byMethodAndLevel : byStyleAndLevel;

    const levelLabels = {
      basico: 'Nivel Básico',
      intermedio: 'Nivel Intermedio',
      avanzado: 'Nivel Avanzado'
    };

    const quickSymbols = [
      { label: 'a/b', val: '()/()', latexTemplate: '\\frac{#?}{#?}', cursorOffset: 1, title: 'Fracción (numerador)/(denominador)' },
      { label: '√x', val: 'sqrt()', latexTemplate: '\\sqrt{#?}', cursorOffset: 5, title: 'Raíz cuadrada' },
      { label: 'ⁿ√x', val: 'raiz(3, )', latexTemplate: '\\sqrt[#?]{#?}', cursorOffset: 8, title: 'Raíz n-ésima' },
      { label: 'x²', val: '^2', latexTemplate: '{#?}^{2}', cursorOffset: 2, title: 'Al cuadrado' },
      { label: 'x³', val: '^3', latexTemplate: '{#?}^{3}', cursorOffset: 2, title: 'Al cubo' },
      { label: 'xⁿ', val: '^()', latexTemplate: '{#?}^{#?}', cursorOffset: 2, title: 'Exponente' },
      { label: '( )', val: '()', latexTemplate: '\\left(#?\\right)', cursorOffset: 1, title: 'Paréntesis' },
      { label: 'x', val: 'x', latexTemplate: 'x', cursorOffset: 1, title: 'Variable x' },
      { label: 'y', val: 'y', latexTemplate: 'y', cursorOffset: 1, title: 'Variable y' },
      { label: 'eˣ', val: 'e^()', latexTemplate: 'e^{#?}', cursorOffset: 3, title: 'Exponencial' },
      { label: 'ln', val: 'ln()', latexTemplate: '\\ln\\left(#?\\right)', cursorOffset: 3, title: 'Logaritmo natural' },
      { label: 'sen', val: 'sin()', latexTemplate: '\\sin\\left(#?\\right)', cursorOffset: 4, title: 'Seno' },
      { label: 'cos', val: 'cos()', latexTemplate: '\\cos\\left(#?\\right)', cursorOffset: 4, title: 'Coseno' },
      { label: 'π', val: 'pi', latexTemplate: '\\pi', cursorOffset: 2, title: 'Pi' },
      { label: '∞', val: 'inf', latexTemplate: '\\infty', cursorOffset: 3, title: 'Infinito' },
      { label: '+', val: ' + ', latexTemplate: '+', cursorOffset: 3, title: 'Suma' },
      { label: '−', val: ' - ', latexTemplate: '-', cursorOffset: 3, title: 'Resta' },
      { label: '·', val: '*', latexTemplate: '\\cdot', cursorOffset: 1, title: 'Multiplicación' }
    ];

    // Actualizar estado activo de filtros sin remontar la barra superior
    box.querySelectorAll('[data-diff]').forEach((b) => {
      const isAct = b.getAttribute('data-diff') === appState.difficultyFilter;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    box.querySelectorAll('[data-ex-style]').forEach((b) => {
      const isAct = (b.getAttribute('data-ex-style') || 'todos') === activeStyle;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    box.querySelectorAll('[data-exercise-method]').forEach((b) => {
      const isAct = (b.getAttribute('data-exercise-method') || 'todos') === (activeMethodId || 'todos');
      b.classList.toggle('active', isAct);
      b.classList.toggle('is-active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    const noticeHost = box.querySelector('#ex-method-notice-host');
    if (noticeHost) {
      noticeHost.innerHTML = activeLabel ? `
        <div class="method-filter-notice">
          <span>Pistas adaptadas a: <strong>${activeLabel}</strong> (${filtered.length} de ${byStyleAndLevel.length} ejercicios mostrados)</span>
          ${byMethodAndLevel.length && byMethodAndLevel.length < byStyleAndLevel.length ? `
            <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-all-ex-methods">
              ${filterByMethodActive ? `Mostrar todos los métodos (${byStyleAndLevel.length})` : `Solo ${activeLabel} (${byMethodAndLevel.length})`}
            </button>
          ` : ''}
        </div>
      ` : '';
      noticeHost.querySelector('#btn-toggle-all-ex-methods')?.addEventListener('click', () => {
        haptic('light');
        appState.exercisesShowAllMethods = !appState.exercisesShowAllMethods;
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    }

    const cardsHost = box.querySelector('#ex-cards-host');
    if (!cardsHost) return;
    cardsHost.innerHTML = filtered.map((ex) => {
        const isSolved = Boolean(storageState.solvedExercises[ex.id]);
        const attState = ns.Storage.getExerciseAttemptState(ex.id);
        const activeHints = getHintsForExercise(ex, activeMethodId);
        const totalHints = activeHints.length;
        const revealedHints = activeHints.slice(0, attState.hintsRevealed);
        const fb = appState.exerciseFeedback[ex.id];
        const currentInputVal = fb?.lastInput !== undefined ? fb.lastInput : (isSolved ? ex.answer : '');
        const canUnlockSolution = isSolved || (attState.attempts >= 2 && attState.hintsRevealed >= Math.min(2, totalHints));
        const showExGraph = Boolean(appState.exerciseShowGraph[ex.id]);
        const showExKeyboard = Boolean(appState.exerciseShowKeyboard[ex.id]);
        const exMethodName = getMethodLabel(topic, ex.methodId);
        const hasMethodSpecificHints = Boolean(activeMethodId && activeMethodId !== 'todos' && ex.hintsByMethod && ex.hintsByMethod[activeMethodId]);
        const isDirect = ex.style === 'directo';

        return `
          <div class="exercise-card ${isSolved ? 'solved' : ''} ${showExKeyboard ? 'has-vkb-open' : ''}" id="card-${ex.id}">
            <div class="exercise-header">
              <div class="ex-header-meta">
                <span class="badge-level ${ex.level}">${levelLabels[ex.level] || ex.level}</span>
                <span class="badge-level ${isDirect ? 'directo' : 'aplicado'}">${isDirect ? '∑ Directo' : '🌍 Aplicado'}</span>
                ${exMethodName ? `<span class="method-inline-tag">🧭 ${exMethodName}</span>` : ''}
                ${ex.requireFactored ? `<span class="badge-level intermedio">Requiere forma factorizada</span>` : ''}
              </div>
              <span class="ex-status-text ${isSolved ? 'solved' : ''}">
                ${isSolved ? '✓ Ejercicio Completado' : `Intentos: ${attState.attempts} · Pistas usadas: ${attState.hintsRevealed}/${totalHints}`}
              </span>
            </div>

            <div class="exercise-statement">
              ${Comp.rich(ex.statement)}
            </div>

            <div class="math-quick-keypad-wrap">
              <div class="math-quick-keypad">
                ${quickSymbols.map((sym, sIdx) => `
                  <button type="button" class="keypad-chip" data-keypad-ex="${ex.id}" data-keypad-idx="${sIdx}" data-keypad-target="inp-${ex.id}" data-keypad-val="${sym.val}" title="${sym.title}">
                    ${sym.label}
                  </button>
                `).join('')}
              </div>
              <button
                type="button"
                class="btn btn-outline btn-sm exercise-vkb-toggle-btn ${showExKeyboard ? 'active' : ''}"
                data-toggle-vkb="${ex.id}"
                aria-expanded="${showExKeyboard ? 'true' : 'false'}"
                title="Abrir o cerrar el Teclado Matemático Visual completo de 6 categorías">
                ⌨️ ${showExKeyboard ? 'Ocultar Teclado (6 Categorías)' : 'Teclado Matemático (6 Categorías)'}
              </button>
            </div>

            <div class="exercise-input-row">
              <div
                id="mf-mount-${ex.id}"
                class="exercise-math-field-mount"
                data-ex-id="${ex.id}"
                data-initial-val="${currentInputVal.replace(/"/g, '&quot;')}"
                data-placeholder="${(ex.placeholder || 'Escribe tu expresión o resultado...').replace(/"/g, '&quot;')}">
              </div>

              <button class="btn btn-primary" data-check-ex="${ex.id}">
                ✓ Comprobar Respuesta
              </button>

              <button class="btn btn-warning" data-hint-ex="${ex.id}" ${attState.hintsRevealed >= totalHints ? 'disabled' : ''}>
                💡 ${attState.hintsRevealed < totalHints ? `Pedir Pista (${attState.hintsRevealed + 1}/${totalHints})` : 'Pistas completas'}
              </button>

              <button class="btn btn-outline btn-sm" data-retry-ex="${ex.id}" title="Limpiar y volver a intentar">
                ↺ Volver a intentar
              </button>

              ${topic.interactiveGraph ? `
                <button class="btn btn-outline btn-sm" data-graph-ex="${ex.id}">
                  📈 ${showExGraph ? 'Ocultar Gráfica' : 'Apoyo Gráfico'}
                </button>
              ` : ''}

              ${canUnlockSolution ? `
                <button class="btn btn-outline btn-sm" data-toggle-sol="${ex.id}">
                  📖 ${fb?.showSolution ? 'Ocultar Procedimiento' : 'Ver Procedimiento Paso a Paso'}
                </button>
              ` : ''}

              <button type="button" class="btn btn-outline btn-sm" data-open-scratchpad="${ex.id}" title="Abrir pizarrón de apoyo para rayar cuentas">
                ✏️ Pizarrón
              </button>
            </div>

            <div id="ex-vkb-mount-${ex.id}" class="exercise-vkb-drawer ${showExKeyboard ? 'is-open' : 'is-collapsed'}"></div>

            <div class="exercise-live-preview">
              <span class="preview-label">Tu respuesta interpretada:</span>
              <span class="preview-math" id="preview-${ex.id}">
                ${currentInputVal.trim() ? ns.MathRenderer.renderUserExpression(currentInputVal) : '<span class="preview-empty-hint">Escribe arriba para previsualizar tu fórmula...</span>'}
              </span>
            </div>

            ${showExGraph && topic.interactiveGraph ? `
              <div id="ex-graph-mount-${ex.id}" class="ex-graph-mount"></div>
            ` : ''}

            ${revealedHints.length ? `
              <div class="hints-box">
                ${hasMethodSpecificHints ? `<div class="hints-method-caption">🧭 Pistas guiadas según: <strong>${activeLabel}</strong></div>` : ''}
                ${revealedHints.map((h, hIdx) => `
                  <div class="hint-item">
                    <strong>💡 Pista ${hIdx + 1}:</strong> ${Comp.rich(h)}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${fb ? `
              <div class="feedback-banner ${fb.type}">
                <div class="feedback-stack">
                  <div>${Comp.rich(fb.message)}</div>
                  ${fb.type === 'error' && fb.reviewTip ? `
                    <div class="feedback-subnote">
                      🔍 <strong>Procedimiento a revisar:</strong> ${Comp.rich(fb.reviewTip)}
                    </div>
                  ` : ''}
                  ${fb.type === 'success' && fb.whyCorrect ? `
                    <div class="feedback-subnote">
                      📌 <strong>Justificación matemática:</strong> ${Comp.rich(fb.whyCorrect)}
                    </div>
                  ` : ''}
                </div>
              </div>
            ` : ''}

            ${fb?.showSolution ? `
              <div class="steps-container ex-solution-box">
                <div class="ex-solution-title">Resolución Matemática Paso a Paso:</div>
                ${ex.solutionSteps.map((stepText, idx) => `
                  <div class="math-step-item active-step">
                    <div class="step-number-badge">${idx + 1}</div>
                    <div class="step-body">
                      <div class="step-explanation">${Comp.rich(stepText)}</div>
                    </div>
                  </div>
                `).join('')}
                <div class="ex-solution-answer">
                  Respuesta correcta: <span class="math-inline">${ns.MathRenderer.renderUserExpression(ex.answer)}</span>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

    const exerciseControllers = {};

    function getExerciseStudentValue(exId) {
      if (exerciseControllers[exId]) return exerciseControllers[exId].getCasValue();
      const inp = cardsHost.querySelector('#inp-' + exId);
      return inp ? inp.value : '';
    }

    filtered.forEach((ex) => {
      const mountEl = cardsHost.querySelector(`#mf-mount-${ex.id}`);
      const prevEl = cardsHost.querySelector(`#preview-${ex.id}`);
      const vkbDrawer = cardsHost.querySelector(`#ex-vkb-mount-${ex.id}`);

      if (mountEl && ns.MathInput && typeof ns.MathInput.createMathFieldController === 'function') {
        const initialVal = mountEl.getAttribute('data-initial-val') || '';
        const placeholder = mountEl.getAttribute('data-placeholder') || 'Escribe tu expresión o resultado...';

        const ctrl = ns.MathInput.createMathFieldController(mountEl, {
          id: `mf-${ex.id}`,
          fallbackInputId: `inp-${ex.id}`,
          initialCasValue: initialVal,
          placeholder,
          compact: true,
          hideNativeToggle: true,
          disableNativeKeyboard: true,
          ariaLabel: `Respuesta matemática para el ejercicio ${ex.id}`,
          onSubmit: () => cardsHost.querySelector(`[data-check-ex="${ex.id}"]`)?.click(),
          onChange: (casVal) => {
            if (!prevEl) return;
            const trimmed = String(casVal || '').trim();
            prevEl.innerHTML = trimmed
              ? ns.MathRenderer.renderUserExpression(trimmed)
              : '<span class="preview-empty-hint">Escribe arriba para previsualizar tu fórmula...</span>';
          }
        });

        exerciseControllers[ex.id] = ctrl;
        mountEl._mathController = ctrl;

        if (vkbDrawer && typeof ns.MathInput.renderVisualKeyboard === 'function') {
          ns.MathInput.renderVisualKeyboard(vkbDrawer, () => ctrl, {
            collapsible: true,
            initialCategory: 'basicas',
            title: '⌨️ Teclado Matemático Visual (6 Categorías)',
            onClose: () => {
              appState.exerciseShowKeyboard[ex.id] = false;
              vkbDrawer.classList.remove('is-open');
              vkbDrawer.classList.add('is-collapsed');
              cardsHost.querySelector(`#card-${ex.id}`)?.classList.remove('has-vkb-open');
              const toggleBtn = cardsHost.querySelector(`[data-toggle-vkb="${ex.id}"]`);
              if (toggleBtn) {
                toggleBtn.classList.remove('active');
                toggleBtn.setAttribute('aria-expanded', 'false');
                toggleBtn.innerHTML = '⌨️ Teclado Matemático (6 Categorías)';
              }
              vkbDrawer._uxHandledAt = Date.now();
              Comp.restoreOnClose?.(vkbDrawer, { anchorEl: toggleBtn });
              syncFloatingMenuButton();
            }
          });
        }
      }

      if (appState.exerciseShowGraph[ex.id] && topic.interactiveGraph && ns.LessonGraphs) {
        const m = cardsHost.querySelector(`#ex-graph-mount-${ex.id}`);
        if (m) ns.LessonGraphs.renderInteractiveWidget(m, topic.interactiveGraph);
      }
    });

    cardsHost.querySelectorAll('[data-toggle-vkb]').forEach((btn) => {
      btn.addEventListener('mousedown', (ev) => ev.preventDefault());
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-toggle-vkb');
        const vkbDrawer = cardsHost.querySelector(`#ex-vkb-mount-${exId}`);
        if (!vkbDrawer) return;
        const nextOpen = !appState.exerciseShowKeyboard[exId];
        if (nextOpen && typeof vkbDrawer._uxPrevScrollY !== 'number') {
          Comp.captureScrollBeforeOpen?.(vkbDrawer);
        }
        appState.exerciseShowKeyboard[exId] = nextOpen;
        vkbDrawer.classList.toggle('is-open', nextOpen);
        vkbDrawer.classList.toggle('is-collapsed', !nextOpen);
        cardsHost.querySelector(`#card-${exId}`)?.classList.toggle('has-vkb-open', nextOpen);
        btn.classList.toggle('active', nextOpen);
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        btn.innerHTML = `⌨️ ${nextOpen ? 'Ocultar Teclado (6 Categorías)' : 'Teclado Matemático (6 Categorías)'}`;
        if (nextOpen && exerciseControllers[exId]) exerciseControllers[exId].focus();
        vkbDrawer._uxHandledAt = Date.now();
        if (nextOpen) {
          Comp.centerOnOpen?.(vkbDrawer, { frames: 2 });
        } else {
          Comp.restoreOnClose?.(vkbDrawer, { anchorEl: btn });
        }
        syncFloatingMenuButton();
      });
    });

    cardsHost.querySelectorAll('[data-keypad-target]').forEach((btn) => {
      btn.addEventListener('mousedown', (ev) => ev.preventDefault());
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-keypad-ex');
        const sIdx = Number(btn.getAttribute('data-keypad-idx'));
        const sym = quickSymbols[sIdx];
        const ctrl = exId ? exerciseControllers[exId] : null;
        if (ctrl && sym) {
          ctrl.insertTemplate({
            latexTemplate: sym.latexTemplate,
            fallbackSnippet: sym.val,
            cursorOffset: sym.cursorOffset
          });
          return;
        }
        const targetId = btn.getAttribute('data-keypad-target');
        const val = btn.getAttribute('data-keypad-val');
        const inp = cardsHost.querySelector('#' + targetId);
        if (inp && ns.ExpressionEditorTool) {
          ns.ExpressionEditorTool.insertSnippetIntoExerciseInput(inp, val);
        } else if (inp) {
          inp.value += val;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.focus();
        }
      });
    });

    cardsHost.querySelectorAll('[data-retry-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-retry-ex');
        appState.exerciseFeedback[exId] = {
          type: 'info',
          message: 'Campo limpio. Ingresa tu nuevo intento algebraico o numérico y presiona **Comprobar Respuesta**.',
          lastInput: '',
          showSolution: false
        };
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    });

    cardsHost.querySelectorAll('[data-open-scratchpad]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-open-scratchpad');
        const ex = topic.exercises.find((e) => e.id === exId);
        haptic('light');
        ns.Scratchpad?.open?.({
          title: ex ? `${topic.title} · Ejercicio` : topic.title,
          promptHtml: ex ? Comp.rich(ex.prompt) : ''
        });
      });
    });

    cardsHost.querySelectorAll('[data-graph-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-graph-ex');
        appState.exerciseFeedback[exId] = Object.assign(appState.exerciseFeedback[exId] || {}, {
          lastInput: getExerciseStudentValue(exId)
        });
        appState.exerciseShowGraph[exId] = !appState.exerciseShowGraph[exId];
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    });

    cardsHost.querySelectorAll('[data-hint-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-hint-ex');
        const ex = topic.exercises.find((e) => e.id === exId);
        if (!ex) return;
        const activeHints = getHintsForExercise(ex, activeMethodId);
        appState.exerciseFeedback[exId] = Object.assign(appState.exerciseFeedback[exId] || {}, {
          lastInput: getExerciseStudentValue(exId)
        });
        ns.Storage.recordHintUsed(exId, activeHints.length);
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    });

    cardsHost.querySelectorAll('[data-check-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-check-ex');
        const ex = topic.exercises.find((e) => e.id === exId);
        if (!ex) return;

        const studentVal = getExerciseStudentValue(exId);
        const check = ns.MathParser.checkStudentAnswer(studentVal, ex.answer, ex.alternatives, ex);
        const activeHints = getHintsForExercise(ex, activeMethodId);

        if (check.isCorrect) {
          const res = ns.Storage.recordExerciseSolved(exId, {
            level: ex.level,
            style: ex.style,
            subjectId: subj.id,
            topicId: topic.id,
            topicTitle: topic.title
          });
          const solvedMap = ns.Storage.getState().solvedExercises || {};
          const allTopicExercisesDone = topic.exercises.every((item) => Boolean(solvedMap[item.id]));
          haptic(!res.alreadySolved && allTopicExercisesDone ? 'achievement' : 'correct');
          const comboPart = res.combo >= 2 ? ` · 🔥 Combo ×${res.combo}` : '';
          const breakdownPart = res.breakdownText ? ` (${res.breakdownText})` : '';
          const xpMsg = res.alreadySolved ? '' : ` ¡Has ganado **+${res.xpEarned} XP**${breakdownPart}${comboPart}!`;
          const badgeMsg = (Array.isArray(res.newlyUnlockedBadges) && res.newlyUnlockedBadges.length)
            ? ` 🏅 Logro desbloqueado: ${res.newlyUnlockedBadges.map((b) => `${b.icon} ${b.title}`).join(', ')}.`
            : '';
          appState.exerciseFeedback[exId] = {
            type: 'success',
            message: `🎉 ${check.message}${xpMsg}${badgeMsg}`,
            whyCorrect: check.whyCorrect || ex.whyCorrect || (ex.solutionSteps && ex.solutionSteps[0]) || '',
            lastInput: studentVal,
            showSolution: true
          };
          renderSidebar();
          updateHeaderStats();
        } else {
          const attempts = ns.Storage.recordFailedAttempt(exId);
          const attState = ns.Storage.getExerciseAttemptState(exId);
          let extraHintMsg = '';
          if (attState.hintsRevealed < activeHints.length) {
            const newHintNum = ns.Storage.recordHintUsed(exId, activeHints.length);
            extraHintMsg = ` Hemos desbloqueado la **Pista ${newHintNum}** arriba para guiarte.`;
          } else if (attempts >= 2) {
            extraHintMsg = ` Ya puedes hacer clic en **"Ver Procedimiento Paso a Paso"** o en **"↺ Volver a intentar"**.`;
          }
          appState.exerciseFeedback[exId] = {
            type: 'error',
            message: `${check.message}${extraHintMsg}`,
            reviewTip: check.reviewTip || ex.reviewTip || (activeHints && activeHints[0]) || '',
            lastInput: studentVal,
            showSolution: false
          };
          haptic('incorrect');
        }
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    });

    cardsHost.querySelectorAll('[data-toggle-sol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-toggle-sol');
        const current = appState.exerciseFeedback[exId] || {
          type: 'info',
          message: 'Revisa cada paso del desarrollo matemático:',
          lastInput: getExerciseStudentValue(exId)
        };
        current.showSolution = !current.showSolution;
        appState.exerciseFeedback[exId] = current;
        updateExercisesInPlace(box, ctx, subj, topic);
      });
    });

    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, savedScrollY);
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => window.scrollTo(0, savedScrollY));
      }
    }
  }

  ns.Views.TopicPractice = {
    renderExamplesTab,
    renderExercisesTab,
    updateExercisesInPlace,
    getHintsForExercise
  };
})(window.MatInteractiva);
