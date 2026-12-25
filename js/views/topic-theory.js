/* ==========================================================================
   MATETIC - Vista Modular de Teoría Perezosa por Secciones y Métodos
   Archivo: js/views/topic-theory.js
   Implementa "solo abrir lo necesario": Idea corta siempre visible, Método
   elegido interactivo al frente, y Teoría profunda / Gráfica / Errores como
   acordeones con carga perezosa real al abrirse.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function renderSingleMethodCard(Comp, topic, ap, aIdx, openExamples = false) {
    const hasSolver = Boolean(ap.solverMethodId);
    const moreExamples = Array.isArray(ap.moreExamples) ? ap.moreExamples : [];

    return `
      <article class="approach-card is-focused-method" data-method-id="${ap.id}">
        <div class="approach-card-head">
          <div class="approach-head-meta">
            <span class="approach-badge">${Comp.rich(ap.badge || `Método ${aIdx + 1}`)}</span>
            ${hasSolver ? `
              <button type="button" class="btn btn-outline btn-sm method-open-solver-btn" data-open-solver-method="${ap.solverMethodId}">
                🧭 Practicar en Solucionador
              </button>
            ` : ''}
          </div>
          <h3 class="approach-title">${Comp.rich(ap.title)}</h3>
        </div>
        ${ap.when ? `<div class="approach-when"><strong>🎯 Cuándo conviene:</strong> ${Comp.rich(ap.when)}</div>` : ''}
        ${ap.idea ? `<p class="approach-idea">${Comp.rich(ap.idea)}</p>` : ''}
        ${Array.isArray(ap.steps) && ap.steps.length ? `
          <ol class="approach-steps-list">
            ${ap.steps.map((st) => `<li>${Comp.rich(st)}</li>`).join('')}
          </ol>
        ` : ''}
        ${ap.miniExample ? `
          <div class="approach-mini-example">
            <span class="approach-mini-tag">⚡ Ejemplo 1 · Rápido con este método</span>
            <div>${Comp.rich(ap.miniExample)}</div>
          </div>
        ` : ''}
        ${moreExamples.length ? `
          <details class="approach-more-examples" ${openExamples ? 'open' : ''}>
            <summary class="approach-more-summary">
              <span>📚 Más ejemplos resueltos con este método (+${moreExamples.length})</span>
              <span class="approach-more-chevron" aria-hidden="true">▾</span>
            </summary>
            <div class="approach-more-list">
              ${moreExamples.map((mEx, mIdx) => `
                <div class="approach-extra-example-card">
                  <div class="approach-extra-head">
                    <span class="approach-extra-num">Ejemplo ${mIdx + 2}</span>
                    ${mEx.title ? `<strong class="approach-extra-title">${Comp.rich(mEx.title)}</strong>` : ''}
                  </div>
                  ${mEx.problem ? `<div class="approach-extra-problem">${Comp.rich(mEx.problem)}</div>` : ''}
                  ${Array.isArray(mEx.steps) && mEx.steps.length ? `
                    <ol class="approach-extra-steps">
                      ${mEx.steps.map((st) => `<li>${Comp.rich(st)}</li>`).join('')}
                    </ol>
                  ` : ''}
                  ${mEx.result ? `
                    <div class="approach-extra-result">
                      <strong>Resultado:</strong> ${Comp.rich(mEx.result)}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}
        ${Comp.SimpleExplainBlock(ap.simple, `simple-${topic.id}-ap-${aIdx}`, 'is-compact')}
      </article>
    `;
  }

  function renderTheoryTab(box, ctx, subj, topic) {
    const {
      activeMethodId,
      haptic,
      guardNavigation,
      openTool,
      enhanceHorizontalScrollStrips,
      onSelectMethod,
      onSwitchTab
    } = ctx;

    const Comp = ns.Views.Components;
    const th = topic.theory || {};
    const prereqs = th.prerequisites || [];
    const detailed = th.detailedExplanation || [];
    const detailedSimple = th.detailedSimple || [];
    const concepts = th.concepts || [];
    const formulas = th.formulas || [];
    const theorems = th.theorems || [];
    const approaches = topic.methods || topic.solvingApproaches || [];
    const mistakes = topic.commonMistakes || [];

    const activeMethodObj = activeMethodId && activeMethodId !== 'todos'
      ? approaches.find((m) => m.id === activeMethodId) || null
      : null;

    const filteredMistakes = activeMethodObj
      ? mistakes.filter((m) => m.methodId === activeMethodObj.id || m.methodId === 'todos')
      : mistakes;
    const mistakesToShow = filteredMistakes.length ? filteredMistakes : mistakes;

    const theoryGraphPayloads = {};
    concepts.forEach((c, idx) => {
      if (c && c.graphPayload) theoryGraphPayloads[`c-${idx}`] = c.graphPayload;
    });
    formulas.forEach((f, idx) => {
      if (f && f.graphPayload) theoryGraphPayloads[`f-${idx}`] = f.graphPayload;
    });
    if (topic.graphPreset) {
      theoryGraphPayloads['topic-main'] = topic.graphPreset;
    }

    const isCompactPhone = typeof window !== 'undefined' && window.innerWidth < 768;

    box.innerHTML = `
      <!-- Índice compacto de secciones desplegables -->
      <details class="lesson-toc-card lesson-toc-details" ${isCompactPhone ? '' : 'open'}>
        <summary class="lesson-toc-title">
          <span>📑 Secciones de esta lección (solo se abre lo que eliges)</span>
          <span class="lesson-toc-chevron" aria-hidden="true">▾</span>
        </summary>
        <nav class="lesson-toc-links" aria-label="Índice de secciones de la lección">
          <button type="button" class="lesson-toc-btn" data-jump-sec="sec-etapa-1">💡 Idea principal</button>
          ${prereqs.length ? `<button type="button" class="lesson-toc-btn" data-jump-sec="sec-etapa-2">📋 Prerrequisitos</button>` : ''}
          ${approaches.length ? `<button type="button" class="lesson-toc-btn" data-jump-sec="sec-metodos">🧭 Método elegido (${approaches.length})</button>` : ''}
          <button type="button" class="lesson-toc-btn" data-jump-sec="sec-teoria-profunda">📘 Teoría profunda y fórmulas</button>
          <button type="button" class="lesson-toc-btn" data-jump-sec="sec-etapa-5">📈 Gráfica interactiva</button>
          ${mistakes.length ? `<button type="button" class="lesson-toc-btn" data-jump-sec="sec-etapa-7">⚠️ Errores comunes (${mistakesToShow.length})</button>` : ''}
        </nav>
      </details>

      <!-- SECCIÓN 1: IDEA PRINCIPAL (siempre visible y concisa) -->
      <div class="content-card study-idea-card" id="sec-etapa-1">
        <div class="didactic-step-badge"><span>💡</span> Idea Principal</div>
        <h2>¿Qué es este concepto y para qué sirve?</h2>
        ${(th.intro || []).map((p) => `<p class="theory-paragraph">${Comp.rich(p)}</p>`).join('')}
        ${ns.TheoryVisuals && typeof ns.TheoryVisuals.renderHeroVisual === 'function'
          ? ns.TheoryVisuals.renderHeroVisual(topic, subj, { showLabButton: Boolean(topic.interactiveGraph || topic.graphPreset) })
          : ''}
        ${Comp.SimpleExplainBlock(th.simpleIntro, `simple-${topic.id}-intro`, 'is-compact')}

        ${prereqs.length ? Comp.Accordion({
          id: 'sec-etapa-2',
          lazyKey: 'prereqs',
          icon: '📋',
          title: `Conocimientos previos necesarios (${prereqs.length})`,
          subtitle: 'Abre solo si necesitas repasar bases antes de resolver',
          open: false,
          extraClass: 'is-nested-accordion'
        }) : ''}
      </div>

      <!-- SECCIÓN 2: MÉTODO ELEGIDO / FORMAS DE RESOLVER -->
      ${approaches.length ? `
        <div class="content-card study-methods-hub" id="sec-metodos">
          <div class="didactic-step-badge"><span>🧭</span> Eje de Estudio · Formas de Resolver (${approaches.length})</div>
          <h2>${activeMethodObj ? `Método activo: ${Comp.rich(activeMethodObj.title)}` : `Elige una de las ${approaches.length} formas de resolver`}</h2>
          <p class="theory-paragraph">
            ${activeMethodObj
              ? 'Estás estudiando este método enfocado. Cambia de chip en cualquier momento para comparar otra ruta o ver todos los métodos.'
              : 'Toca un chip para enfocar solo ese método (con sus ejemplos, pistas de ejercicios y errores), o despliega cualquiera de las tarjetas compactas abajo:'}
          </p>

          ${ns.TheoryVisuals && typeof ns.TheoryVisuals.renderMethodsVisual === 'function'
            ? ns.TheoryVisuals.renderMethodsVisual(topic, subj)
            : ''}

          ${Comp.MethodChipsBar({
            topic,
            activeMethodId: activeMethodId || 'todos',
            attrName: 'data-theory-method',
            includeAll: true,
            label: 'Cambiar método de resolución'
          })}

          <div class="methods-stage" id="theory-methods-stage">
            ${activeMethodObj
              ? renderSingleMethodCard(Comp, topic, activeMethodObj, approaches.indexOf(activeMethodObj), false)
              : `
                <div class="methods-compact-accordion-list">
                  ${approaches.map((ap, aIdx) => Comp.Accordion({
                    id: `method-acc-${ap.id}`,
                    lazyKey: `method-${ap.id}`,
                    icon: '🧭',
                    badge: ap.badge || `Forma ${aIdx + 1}`,
                    title: ap.title,
                    subtitle: ap.when ? Comp.rich(ap.when) : '',
                    open: aIdx === 0 && !isCompactPhone,
                    extraClass: 'method-item-accordion'
                  })).join('')}
                </div>
              `
            }
          </div>
        </div>
      ` : ''}

      <!-- SECCIÓN 3: TEORÍA PROFUNDA (Colapsada con carga perezosa real) -->
      ${Comp.Accordion({
        id: 'sec-teoria-profunda',
        lazyKey: 'deep-theory',
        icon: '📘',
        badge: 'Teoría profunda',
        title: `Desarrollo completo, conceptos (${concepts.length}), fórmulas (${formulas.length}) y teoremas (${theorems.length})`,
        subtitle: 'Se renderiza únicamente al abrirla para mantener la lección ágil',
        open: false,
        extraClass: 'content-card-accordion'
      })}

      <!-- SECCIÓN 4: VISUALIZACIÓN GRÁFICA Y ANIMACIONES (Carga perezosa de Canvas) -->
      ${Comp.Accordion({
        id: 'sec-etapa-5',
        lazyKey: 'visual-graph',
        icon: '📈',
        badge: 'Laboratorio Visual',
        title: `Visualización gráfica interactiva${Array.isArray(topic.demoAnimations) && topic.demoAnimations.length ? ` y ${topic.demoAnimations.length} animaciones` : ''}`,
        subtitle: 'Abre para experimentar con la curva, tangentes, límites y animaciones',
        open: false,
        extraClass: 'content-card-accordion'
      })}

      <!-- SECCIÓN 5: ERRORES COMUNES (Colapsada, filtrada por método) -->
      ${mistakes.length ? Comp.Accordion({
        id: 'sec-etapa-7',
        lazyKey: 'common-mistakes',
        icon: '⚠️',
        badge: activeMethodObj ? 'Filtrado por método' : 'Prevención',
        title: `Errores frecuentes y cómo evitarlos (${mistakesToShow.length}${activeMethodObj && mistakesToShow.length < mistakes.length ? ` de ${mistakes.length}` : ''})`,
        subtitle: 'Evita las trampas algebraicas y de cálculo más comunes',
        open: false,
        extraClass: 'content-card-accordion'
      }) : ''}

      <div class="lesson-nav-footer">
        <span class="lesson-nav-hint">
          ${activeMethodObj
            ? `Continúa viendo ejemplos y practicando ejercicios enfocados en <strong>${Comp.rich(activeMethodObj.badge.replace(/^Forma\s+\d+\s*·\s*/i, ''))}</strong>.`
            : 'Continúa con Ejemplos resueltos paso a paso o practica con los Ejercicios interactivos.'}
        </span>
        <div class="lesson-nav-actions">
          <button class="btn btn-primary" id="btn-go-examples">
            Ver Ejemplos Resueltos →
          </button>
          <button class="btn btn-outline" id="btn-go-exercises-direct">
            Practicar Ejercicios →
          </button>
        </div>
      </div>
    `;

    // Constructores perezosos: nada de esto genera DOM ni KaTeX hasta abrir el acordeón
    const lazyBuilders = {
      prereqs: () => `
        <div class="prereq-box">
          <ul class="prereq-list">
            ${prereqs.map((pr) => `<li>${Comp.rich(pr)}</li>`).join('')}
          </ul>
          ${Comp.SimpleExplainBlock(th.simplePrereqs, `simple-${topic.id}-prereqs`, 'is-compact')}
        </div>
      `,

      'deep-theory': {
        html: () => `
          <div class="theory-section-block" id="sec-etapa-3">
            <h3>Desarrollo Teórico Progresivo desde Cero</h3>
            ${detailed.map((p, idx) => `
              <div class="theory-detailed-item">
                <p class="theory-paragraph">${Comp.rich(p)}</p>
                ${Comp.SimpleExplainBlock(detailedSimple[idx], `simple-${topic.id}-det-${idx}`, 'is-compact')}
              </div>
            `).join('')}

            ${ns.TheoryVisuals && typeof ns.TheoryVisuals.renderDeepVisuals === 'function'
              ? ns.TheoryVisuals.renderDeepVisuals(topic, subj, { excludeMethodsMap: true })
              : ''}

            ${concepts.length ? `
              <div class="concept-grid">
                ${concepts.map((c, idx) => `
                  <div class="concept-box">
                    <div class="concept-box-title">${Comp.rich(c.title)}</div>
                    <div class="concept-box-body">${Comp.rich(c.body)}</div>
                    ${c.graphPayload ? `
                      <button type="button" class="btn btn-outline btn-sm theory-graph-inline-btn" data-theory-graph="c-${idx}">
                        📈 ${c.graphLabel || 'Ver en graficador'}
                      </button>
                    ` : ''}
                    ${Comp.SimpleExplainBlock(c.simple, `simple-${topic.id}-con-${idx}`, 'is-compact')}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${theorems.length ? `
              <div class="theorems-section" id="sec-teoremas">
                <h3 class="theorems-heading">📐 Definiciones Formales, Teoremas y Demostraciones</h3>
                <div class="theorems-grid">
                  ${theorems.map((thm, tIdx) => `
                    <article class="theorem-card">
                      <div class="theorem-header">
                        <span class="theorem-badge">${Comp.rich(thm.badge || 'Teorema')}</span>
                        <strong class="theorem-title">${Comp.rich(thm.title)}</strong>
                      </div>
                      ${thm.hypothesis ? `<div class="theorem-hypothesis"><strong>Hipótesis:</strong> ${Comp.rich(thm.hypothesis)}</div>` : ''}
                      <div class="theorem-statement">${Comp.rich(thm.statement)}</div>
                      ${Array.isArray(thm.proofSteps) && thm.proofSteps.length ? `
                        <details class="proof-collapsible">
                          <summary class="proof-summary">Ver demostración paso a paso (${thm.proofSteps.length} pasos)</summary>
                          <div class="proof-body">
                            <ol class="proof-steps-list">
                              ${thm.proofSteps.map((step) => `<li>${Comp.rich(step)}</li>`).join('')}
                            </ol>
                            ${thm.note ? `<div class="theorem-note"><strong>Observación:</strong> ${Comp.rich(thm.note)}</div>` : ''}
                          </div>
                        </details>
                      ` : (thm.note ? `<div class="theorem-note"><strong>Observación:</strong> ${Comp.rich(thm.note)}</div>` : '')}
                      ${Comp.SimpleExplainBlock(thm.simple, `simple-${topic.id}-thm-${tIdx}`, 'is-compact')}
                    </article>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          ${formulas.length ? `
            <div class="theory-section-block" id="sec-etapa-4">
              <h3>Formulario Esencial y Restricciones de Dominio</h3>
              ${formulas.map((f, idx) => `
                <div class="formula-showcase">
                  <div class="formula-showcase-top">
                    <span class="formula-label">${Comp.rich(f.label)}</span>
                    ${f.graphPayload ? `
                      <button type="button" class="btn btn-outline btn-sm" data-theory-graph="f-${idx}">
                        📈 ${f.graphLabel || 'Ver en graficador'}
                      </button>
                    ` : ''}
                  </div>
                  <div class="formula-expression">${Comp.renderTex(f.expr, true)}</div>
                  <span class="formula-note">${Comp.rich(f.note)}</span>
                  ${Comp.SimpleExplainBlock(f.simple, `simple-${topic.id}-form-${idx}`, 'is-compact')}
                </div>
              `).join('')}
              ${topic.graphPreset ? `
                <button type="button" class="btn btn-outline btn-sm theory-graph-inline-btn" data-theory-graph="topic-main" title="Abrir ${topic.title} en el Graficador">
                  📈 Abrir en Graficador
                </button>
              ` : ''}
            </div>
          ` : ''}
        `,
        afterMount: (bodyEl) => {
          bodyEl.querySelectorAll('[data-theory-graph]').forEach((btn) => {
            btn.addEventListener('click', (ev) => {
              const key = btn.getAttribute('data-theory-graph');
              const payload = theoryGraphPayloads[key];
              if (payload !== undefined) {
                guardNavigation({ view: 'tool', toolId: 'graficador' }, () => openTool('graficador', payload), ev.currentTarget);
              }
            });
          });
          bodyEl.querySelectorAll('summary.proof-summary').forEach((sum) => {
            sum.addEventListener('click', () => haptic('light'));
          });
        }
      },

      'visual-graph': {
        html: () => `
          ${Array.isArray(topic.demoAnimations) && topic.demoAnimations.length ? `<div id="lesson-demo-animations-mount"></div>` : ''}
          <div id="lesson-interactive-graph-mount"></div>
          <details class="precision-notice precision-notice-compact no-print">
            <summary class="precision-notice-summary">ⓘ Resultados aproximados</summary>
            <div class="precision-notice-body">
              <p>Las curvas se trazan por muestreo cada <code>1.5 px</code> en doble precisión (~15–16 dígitos); límites laterales (<code>±10⁻⁴</code>), derivadas (<code>h = 10⁻⁵</code>), integrales (Simpson <code>n = 200</code>), raíces y huecos son estimaciones numéricas de apoyo didáctico.</p>
            </div>
          </details>
        `,
        afterMount: (bodyEl) => {
          const demoMount = bodyEl.querySelector('#lesson-demo-animations-mount');
          if (demoMount && ns.DemoAnimations && Array.isArray(topic.demoAnimations) && topic.demoAnimations.length) {
            ns.DemoAnimations.renderDemoSuite(demoMount, topic.demoAnimations);
          }
          const graphMount = bodyEl.querySelector('#lesson-interactive-graph-mount');
          if (graphMount && ns.LessonGraphs) {
            const graphConfig = topic.interactiveGraph || {
              mode: subj.id === 'limites' ? 'limits' : subj.id === 'derivadas' ? 'derivatives' : subj.id === 'integrales' ? 'integrals' : 'general',
              title: `Explorador Gráfico: ${topic.title}`,
              fn: topic.graphPreset || 'x^2'
            };
            ns.LessonGraphs.renderInteractiveWidget(graphMount, graphConfig);
          }
        }
      },

      'common-mistakes': {
        html: () => `
          ${activeMethodObj && mistakesToShow.length < mistakes.length ? `
            <div class="method-filter-notice">
              <span>Mostrando errores relacionados con el método activo (${mistakesToShow.length} de ${mistakes.length}).</span>
              <button type="button" class="btn btn-outline btn-sm" data-show-all-mistakes="1">Ver todos los errores</button>
            </div>
          ` : ''}
          <div class="mistakes-grid" id="theory-mistakes-grid">
            ${mistakesToShow.map((m, mIdx) => `
              <div class="mistake-card">
                ${m.title ? `<div class="mistake-card-title">${Comp.rich(m.title)}</div>` : ''}
                <div class="mistake-wrong">
                  <strong>❌ Procedimiento Incorrecto:</strong>
                  <div>${Comp.rich(m.wrong)}</div>
                </div>
                <div class="mistake-correct">
                  <strong>✅ Procedimiento Correcto:</strong>
                  <div>${Comp.rich(m.correct || m.right)}</div>
                </div>
                <div class="mistake-why">
                  💡 <strong>Por qué ocurre:</strong> ${Comp.rich(m.why || m.advice)}
                </div>
                ${Comp.SimpleExplainBlock(m.simple, `simple-${topic.id}-th-err-${mIdx}`, 'is-compact')}
              </div>
            `).join('')}
          </div>
        `,
        afterMount: (bodyEl) => {
          bodyEl.querySelector('[data-show-all-mistakes]')?.addEventListener('click', () => {
            const grid = bodyEl.querySelector('#theory-mistakes-grid');
            if (!grid) return;
            grid.innerHTML = mistakes.map((m, mIdx) => `
              <div class="mistake-card">
                ${m.title ? `<div class="mistake-card-title">${Comp.rich(m.title)}</div>` : ''}
                <div class="mistake-wrong"><strong>❌ Procedimiento Incorrecto:</strong><div>${Comp.rich(m.wrong)}</div></div>
                <div class="mistake-correct"><strong>✅ Procedimiento Correcto:</strong><div>${Comp.rich(m.correct || m.right)}</div></div>
                <div class="mistake-why">💡 <strong>Por qué ocurre:</strong> ${Comp.rich(m.why || m.advice)}</div>
                ${Comp.SimpleExplainBlock(m.simple, `simple-${topic.id}-th-err-all-${mIdx}`, 'is-compact')}
              </div>
            `).join('');
            Comp.bindSimpleExplainEvents(grid, haptic);
            bodyEl.querySelector('.method-filter-notice')?.remove();
          });
        }
      }
    };

    // Agregar constructores perezosos para cada acordeón de método en modo "Todos"
    approaches.forEach((ap, aIdx) => {
      lazyBuilders[`method-${ap.id}`] = {
        html: () => renderSingleMethodCard(Comp, topic, ap, aIdx, false),
        afterMount: (bodyEl) => {
          bodyEl.querySelectorAll('[data-open-solver-method]').forEach((btn) => {
            btn.addEventListener('click', (ev) => {
              const sid = btn.getAttribute('data-open-solver-method');
              guardNavigation({ view: 'tool', toolId: 'solucionador' }, () => openTool('solucionador', sid), ev.currentTarget);
            });
          });
        }
      };
    });

    const lazyMgr = Comp.bindLazyAccordions(box, lazyBuilders, {
      haptic,
      onAfterRender: (bodyEl) => {
        enhanceHorizontalScrollStrips(bodyEl);
        ns.MathRenderer?.markScrollableMath?.(bodyEl);
      }
    });

    Comp.bindSimpleExplainEvents(box, haptic);

    // Enlaces al Solucionador cuando hay un método activo enfocado
    box.querySelectorAll('[data-open-solver-method]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        const sid = btn.getAttribute('data-open-solver-method');
        guardNavigation({ view: 'tool', toolId: 'solucionador' }, () => openTool('solucionador', sid), ev.currentTarget);
      });
    });

    // Cambio de método desde la barra de chips dentro de Teoría
    box.querySelectorAll('[data-theory-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const mId = btn.getAttribute('data-theory-method') || 'todos';
        if (typeof onSelectMethod === 'function') onSelectMethod(mId);
      });
    });

    // Índice rápido: abre el acordeón si está cerrado y hace scroll
    box.querySelectorAll('[data-jump-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const targetId = btn.getAttribute('data-jump-sec');
        if (!targetId) return;
        const opened = lazyMgr ? lazyMgr.openAndHydrate(targetId) : null;
        const target = opened || document.getElementById(targetId);
        if (target) {
          const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });

    // Botón "Abrir laboratorio" y zoom Lightbox dentro de figuras visuales explicativas
    if (box._visualLabClickHandler) {
      box.removeEventListener('click', box._visualLabClickHandler);
    }
    if (box._visualZoomKeyHandler) {
      box.removeEventListener('keydown', box._visualZoomKeyHandler);
    }
    box._visualLabClickHandler = (ev) => {
      const targetEl = ev.target && typeof ev.target.closest === 'function' ? ev.target : null;
      if (!targetEl) return;

      const labBtn = targetEl.closest('[data-open-visual-lab="true"]');
      if (labBtn) {
        haptic('light');
        const opened = lazyMgr ? lazyMgr.openAndHydrate('sec-etapa-5') : null;
        const target = opened || document.getElementById('sec-etapa-5');
        if (target) {
          if (target.tagName === 'DETAILS' && !target.open) target.open = true;
          if (Comp && typeof Comp.centerOnOpen === 'function') {
            Comp.centerOnOpen(target, { frames: 2 });
          } else if (typeof target.scrollIntoView === 'function') {
            const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
          }
        }
        return;
      }

      const zoomTrigger = targetEl.closest('[data-zoom-visual="true"]');
      if (zoomTrigger) {
        const figureEl = zoomTrigger.closest('.theory-visual-figure');
        if (figureEl) {
          haptic('light');
          openVisualLightbox(figureEl, zoomTrigger, haptic);
        }
      }
    };
    box._visualZoomKeyHandler = (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const targetEl = ev.target && typeof ev.target.closest === 'function' ? ev.target : null;
      if (!targetEl || targetEl.tagName === 'BUTTON') return;
      const zoomWrap = targetEl.closest('.theory-visual-svg-wrap[data-zoom-visual="true"]');
      if (!zoomWrap) return;
      ev.preventDefault();
      const figureEl = zoomWrap.closest('.theory-visual-figure');
      if (figureEl) {
        haptic('light');
        openVisualLightbox(figureEl, zoomWrap, haptic);
      }
    };
    box.addEventListener('click', box._visualLabClickHandler);
    box.addEventListener('keydown', box._visualZoomKeyHandler);

    box.querySelector('#btn-go-examples')?.addEventListener('click', (ev) => onSwitchTab('ejemplos', ev.currentTarget));
    box.querySelector('#btn-go-exercises-direct')?.addEventListener('click', (ev) => onSwitchTab('ejercicios', ev.currentTarget));

    box.querySelector('.lesson-toc-details')?.addEventListener('toggle', () => {
      enhanceHorizontalScrollStrips(box);
    });

    enhanceHorizontalScrollStrips(box);
  }

  let activeLightboxTrigger = null;
  let activeLightboxPrevOverflow = '';
  let activeLightboxSavedScrollY = 0;
  let activeLightboxGuardsBound = false;

  function handleLightboxTouchMove(ev) {
    // Solo bloquear el gesto sobre el fondo oscuro exterior; dentro del diálogo
    // y de .tv-lightbox-stage dejamos 100% nativo el desplazamiento táctil X/Y y pinch-zoom.
    if (ev.target === ev.currentTarget && ev.cancelable) {
      ev.preventDefault();
    }
  }

  function handleLightboxWheel(ev) {
    // Bloquear wheel solo sobre el fondo oscuro exterior para evitar scroll-chaining.
    if (ev.target === ev.currentTarget && ev.cancelable) {
      ev.preventDefault();
    }
  }

  function attachLightboxScrollGuards(modal) {
    if (!modal || activeLightboxGuardsBound) return;
    modal.addEventListener('touchmove', handleLightboxTouchMove, { passive: false });
    modal.addEventListener('wheel', handleLightboxWheel, { passive: false });
    activeLightboxGuardsBound = true;
  }

  function detachLightboxScrollGuards(modal) {
    if (!modal || !activeLightboxGuardsBound) return;
    modal.removeEventListener('touchmove', handleLightboxTouchMove, { passive: false });
    modal.removeEventListener('wheel', handleLightboxWheel, { passive: false });
    activeLightboxGuardsBound = false;
  }

  function closeVisualLightbox() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('theory-visual-lightbox');
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    modal.classList.remove('is-open');
    detachLightboxScrollGuards(modal);

    const savedScrollY = activeLightboxSavedScrollY;
    const htmlEl = document.documentElement;
    const prevScrollBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';
    htmlEl.classList.remove('tv-lightbox-locked', 'has-open-overlay');
    document.body.classList.remove('tv-lightbox-open');
    document.body.style.top = '';
    document.body.style.overflow = activeLightboxPrevOverflow;

    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      void document.body.offsetHeight;
      window.scrollTo({ top: savedScrollY, behavior: 'auto' });
    }
    if (prevScrollBehavior) {
      htmlEl.style.scrollBehavior = prevScrollBehavior;
    } else {
      htmlEl.style.removeProperty('scroll-behavior');
    }

    if (activeLightboxTrigger && typeof activeLightboxTrigger.focus === 'function') {
      try {
        activeLightboxTrigger.focus({ preventScroll: true });
      } catch (_) {
        activeLightboxTrigger.focus();
      }
    }
    activeLightboxTrigger = null;
  }

  function ensureVisualLightbox() {
    let modal = document.getElementById('theory-visual-lightbox');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'theory-visual-lightbox';
    modal.className = 'theory-visual-lightbox';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'tv-lightbox-title');
    modal.hidden = true;
    modal.innerHTML = `
      <div class="tv-lightbox-dialog" role="document">
        <div class="tv-lightbox-header">
          <div class="tv-lightbox-meta">
            <span class="theory-visual-badge" id="tv-lightbox-badge">Esquema visual</span>
            <h3 class="tv-lightbox-title" id="tv-lightbox-title">Visualización ampliada</h3>
          </div>
          <div class="tv-lightbox-controls">
            <button type="button" class="btn btn-outline btn-sm tv-lightbox-zoom-btn" id="tv-lightbox-zoom-out" aria-label="Alejar diagrama">−</button>
            <button type="button" class="btn btn-outline btn-sm tv-lightbox-zoom-level" id="tv-lightbox-zoom-reset" title="Restablecer zoom">100%</button>
            <button type="button" class="btn btn-outline btn-sm tv-lightbox-zoom-btn" id="tv-lightbox-zoom-in" aria-label="Acercar diagrama">＋</button>
            <button type="button" class="btn btn-outline btn-sm tv-lightbox-close-btn" id="tv-lightbox-close" aria-label="Cerrar vista ampliada">✕ Cerrar</button>
          </div>
        </div>
        <div class="tv-lightbox-stage" id="tv-lightbox-stage">
          <div class="tv-lightbox-canvas" id="tv-lightbox-canvas"></div>
        </div>
        <div class="tv-lightbox-footer" id="tv-lightbox-footer">
          <div class="tv-lightbox-legend" id="tv-lightbox-legend" hidden></div>
          <p class="tv-lightbox-caption" id="tv-lightbox-caption" hidden></p>
          <span class="tv-lightbox-pan-hint">Desliza con un dedo o pellizca con dos dedos para hacer zoom · + / − también disponibles</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    let zoomScale = 100;
    const stage = modal.querySelector('#tv-lightbox-stage');
    const applyZoom = (nextScale, opts) => {
      zoomScale = Math.max(100, Math.min(300, Math.round(nextScale)));
      const canvas = modal.querySelector('#tv-lightbox-canvas');
      const resetBtn = modal.querySelector('#tv-lightbox-zoom-reset');
      if (canvas) {
        canvas.style.width = `${zoomScale}%`;
      }
      if (resetBtn) {
        resetBtn.textContent = `${zoomScale}%`;
      }
      if (stage && !(opts && opts.preserveScroll)) {
        if (zoomScale <= 100) {
          stage.scrollLeft = 0;
        } else {
          const maxLeft = Math.max(0, stage.scrollWidth - stage.clientWidth);
          stage.scrollLeft = Math.max(0, Math.min(stage.scrollLeft, maxLeft));
        }
      }
    };

    if (stage) {
      let isMouseDragging = false;
      let dragPointerId = null;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragStartScrollLeft = 0;
      let dragStartScrollTop = 0;

      const endMouseDrag = (ev) => {
        if (!isMouseDragging) return;
        isMouseDragging = false;
        stage.classList.remove('is-dragging');
        if (dragPointerId !== null && typeof stage.releasePointerCapture === 'function') {
          try {
            stage.releasePointerCapture(ev && ev.pointerId != null ? ev.pointerId : dragPointerId);
          } catch (_) {}
        }
        dragPointerId = null;
      };

      // Solo arrastre con ratón en escritorio; en táctil el navegador usa scroll nativo X/Y con inercia
      stage.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
        isMouseDragging = true;
        dragPointerId = ev.pointerId;
        dragStartX = ev.clientX;
        dragStartY = ev.clientY;
        dragStartScrollLeft = stage.scrollLeft;
        dragStartScrollTop = stage.scrollTop;
        stage.classList.add('is-dragging');
        if (typeof stage.setPointerCapture === 'function') {
          try {
            stage.setPointerCapture(ev.pointerId);
          } catch (_) {}
        }
      });

      stage.addEventListener('pointermove', (ev) => {
        if (!isMouseDragging || ev.pointerType !== 'mouse') return;
        stage.scrollLeft = dragStartScrollLeft - (ev.clientX - dragStartX);
        stage.scrollTop = dragStartScrollTop - (ev.clientY - dragStartY);
      });

      stage.addEventListener('pointerup', endMouseDrag);
      stage.addEventListener('pointercancel', endMouseDrag);

      // Pellizco nativo con 2 dedos (pinch-to-zoom); 1 dedo permanece 100% nativo sin preventDefault
      let pinchStartDist = 0;
      let pinchStartZoom = 100;
      let pinchMidXRatio = 0.5;
      let pinchMidYRatio = 0.5;

      stage.addEventListener('touchstart', (ev) => {
        if (!ev.touches || ev.touches.length !== 2) return;
        const t0 = ev.touches[0];
        const t1 = ev.touches[1];
        const dx = t1.clientX - t0.clientX;
        const dy = t1.clientY - t0.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 4) return;
        pinchStartDist = dist;
        pinchStartZoom = zoomScale;
        const rect = stage.getBoundingClientRect();
        const midX = ((t0.clientX + t1.clientX) / 2) - rect.left;
        const midY = ((t0.clientY + t1.clientY) / 2) - rect.top;
        pinchMidXRatio = (stage.scrollLeft + midX) / Math.max(1, stage.scrollWidth);
        pinchMidYRatio = (stage.scrollTop + midY) / Math.max(1, stage.scrollHeight);
        stage.classList.add('is-pinching');
      }, { passive: true });

      stage.addEventListener('touchmove', (ev) => {
        if (!ev.touches || ev.touches.length !== 2 || pinchStartDist <= 0) return;
        if (ev.cancelable) ev.preventDefault();
        const t0 = ev.touches[0];
        const t1 = ev.touches[1];
        const dx = t1.clientX - t0.clientX;
        const dy = t1.clientY - t0.clientY;
        const dist = Math.hypot(dx, dy);
        const nextZoom = Math.max(100, Math.min(300, Math.round(pinchStartZoom * (dist / pinchStartDist))));
        applyZoom(nextZoom, { preserveScroll: true });
        const rect = stage.getBoundingClientRect();
        const midX = ((t0.clientX + t1.clientX) / 2) - rect.left;
        const midY = ((t0.clientY + t1.clientY) / 2) - rect.top;
        const maxLeft = Math.max(0, stage.scrollWidth - stage.clientWidth);
        const maxTop = Math.max(0, stage.scrollHeight - stage.clientHeight);
        stage.scrollLeft = Math.max(0, Math.min(maxLeft, Math.round(pinchMidXRatio * stage.scrollWidth - midX)));
        stage.scrollTop = Math.max(0, Math.min(maxTop, Math.round(pinchMidYRatio * stage.scrollHeight - midY)));
      }, { passive: false });

      const endPinch = (ev) => {
        if (ev.touches && ev.touches.length >= 2) return;
        pinchStartDist = 0;
        stage.classList.remove('is-pinching');
      };
      stage.addEventListener('touchend', endPinch, { passive: true });
      stage.addEventListener('touchcancel', endPinch, { passive: true });
    }

    modal._setZoom = applyZoom;
    modal._close = closeVisualLightbox;

    modal.querySelector('#tv-lightbox-close')?.addEventListener('click', closeVisualLightbox);
    modal.querySelector('#tv-lightbox-zoom-in')?.addEventListener('click', () => applyZoom(zoomScale + 25));
    modal.querySelector('#tv-lightbox-zoom-out')?.addEventListener('click', () => applyZoom(zoomScale - 25));
    modal.querySelector('#tv-lightbox-zoom-reset')?.addEventListener('click', () => {
      const defaultScale = typeof window !== 'undefined' && window.innerWidth <= 640 ? 150 : 100;
      applyZoom(zoomScale === defaultScale ? 100 : defaultScale);
    });

    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) closeVisualLightbox();
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && !modal.hidden) {
        ev.preventDefault();
        closeVisualLightbox();
      }
    });

    return modal;
  }

  function openVisualLightbox(figureEl, triggerEl) {
    if (typeof document === 'undefined' || !figureEl) return;
    const svgEl = figureEl.querySelector('.theory-visual-svg-wrap svg');
    if (!svgEl) return;

    const modal = ensureVisualLightbox();
    const badgeEl = figureEl.querySelector('.theory-visual-badge');
    const titleEl = figureEl.querySelector('.theory-visual-title');
    const legendEl = figureEl.querySelector('.theory-visual-legend');
    const captionEl = figureEl.querySelector('.theory-visual-caption');

    const mBadge = modal.querySelector('#tv-lightbox-badge');
    const mTitle = modal.querySelector('#tv-lightbox-title');
    const mCanvas = modal.querySelector('#tv-lightbox-canvas');
    const mLegend = modal.querySelector('#tv-lightbox-legend');
    const mCaption = modal.querySelector('#tv-lightbox-caption');
    const mStage = modal.querySelector('#tv-lightbox-stage');

    if (mBadge) mBadge.innerHTML = badgeEl ? badgeEl.innerHTML.trim() : 'Esquema visual';
    if (mTitle) mTitle.innerHTML = titleEl ? titleEl.innerHTML.trim() : 'Visualización ampliada';

    if (mCanvas) {
      const clone = svgEl.cloneNode(true);
      clone.classList.add('tv-lightbox-svg');
      mCanvas.innerHTML = '';
      mCanvas.appendChild(clone);
    }

    if (mLegend) {
      if (legendEl && legendEl.innerHTML.trim()) {
        mLegend.innerHTML = legendEl.innerHTML;
        mLegend.hidden = false;
      } else {
        mLegend.innerHTML = '';
        mLegend.hidden = true;
      }
    }

    if (mCaption) {
      if (captionEl && captionEl.textContent.trim()) {
        mCaption.innerHTML = captionEl.innerHTML.trim();
        mCaption.hidden = false;
      } else {
        mCaption.innerHTML = '';
        mCaption.hidden = true;
      }
    }

    activeLightboxTrigger = triggerEl || null;
    if (modal.hidden) {
      activeLightboxSavedScrollY = typeof window !== 'undefined'
        ? (window.scrollY || document.documentElement?.scrollTop || document.body?.scrollTop || 0)
        : 0;
      activeLightboxPrevOverflow = document.body.style.overflow || '';
      document.documentElement.classList.add('has-open-overlay', 'tv-lightbox-locked');
      document.body.classList.add('tv-lightbox-open');
      document.body.style.top = `-${activeLightboxSavedScrollY}px`;
      document.body.style.overflow = 'hidden';
      attachLightboxScrollGuards(modal);
    }

    const initialZoom = typeof window !== 'undefined' && window.innerWidth <= 640 ? 150 : 100;
    if (typeof modal._setZoom === 'function') modal._setZoom(initialZoom);

    modal.hidden = false;
    modal.classList.add('is-open');
    if (mStage) {
      mStage.scrollLeft = 0;
      mStage.scrollTop = 0;
    }
    modal.querySelector('#tv-lightbox-close')?.focus();
  }

  ns.Views.TopicTheory = {
    renderTheoryTab,
    openVisualLightbox,
    closeVisualLightbox
  };
})(window.MatInteractiva);
