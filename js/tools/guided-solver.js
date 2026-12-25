/* ==========================================================================
   MATETIC - Herramienta de Resolución Guiada Paso a Paso (Basada en Métodos)
   Archivo: js/tools/guided-solver.js
   Lee dinámicamente los problemas y métodos desde MatInteractiva.MethodRegistry
   (derivación simbólica, tangente y normal, implícita, factorización, Ruffini,
   racionalización, cuadrática multi-método, sistemas 2x2, fracciones, etc.).
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const solverState = {
    category: 'todos',
    mode: 'symbolic-diff',
    subMethod: 'directa',
    currentSolution: null,
    revealedSteps: 1,
    lastUnlockedIdx: -1,
    studentAttempt: '',
    attemptFeedback: null,
    fnKbOpen: false,
    attemptKbOpen: false
  };

  const configControllers = new Map();
  let attemptController = null;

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

  function casToTex(casStr) {
    const raw = String(casStr || '').trim();
    if (!raw) return '\\square';
    if (ns.MathInput && typeof ns.MathInput.casStringToLatex === 'function') {
      const ltx = ns.MathInput.casStringToLatex(raw);
      if (ltx) return ltx;
    }
    if (ns.MathRenderer && typeof ns.MathRenderer.algebraicToLatex === 'function') {
      return ns.MathRenderer.algebraicToLatex(raw);
    }
    return raw;
  }

  function getRegistry() {
    return ns.MethodRegistry;
  }

  function getActiveEntry() {
    const reg = getRegistry();
    if (!reg) return null;
    const entry = reg.get(solverState.mode);
    if (entry && entry.subMethods && entry.subMethods.length) {
      const valid = entry.subMethods.some((s) => s.id === solverState.subMethod);
      if (!valid) solverState.subMethod = entry.subMethods[0].id;
    } else {
      solverState.subMethod = '';
    }
    return entry;
  }

  function isFieldVisible(field, subMethod) {
    if (field.onlyForSub) {
      const allowed = Array.isArray(field.onlyForSub) ? field.onlyForSub : [field.onlyForSub];
      if (!allowed.includes(subMethod)) return false;
    }
    if (field.hideForSub) {
      const hidden = Array.isArray(field.hideForSub) ? field.hideForSub : [field.hideForSub];
      if (hidden.includes(subMethod)) return false;
    }
    return true;
  }

  function mountSolverMathField(container, mountId, inputId, initialValue, ariaLabel, options = {}) {
    const mountEl = container.querySelector('#' + mountId);
    if (!mountEl) return null;

    if (ns.MathInput && typeof ns.MathInput.createMathFieldController === 'function') {
      const ctrl = ns.MathInput.createMathFieldController(mountEl, {
        id: 'mf-' + inputId,
        fallbackInputId: inputId,
        initialCasValue: String(initialValue ?? ''),
        compact: options.compact !== false,
        hideNativeToggle: true,
        disableNativeKeyboard: true,
        placeholder: options.placeholder || '',
        ariaLabel: ariaLabel || 'Campo matemático',
        onChange: () => {
          if (typeof options.onChange === 'function') {
            options.onChange(ctrl.getCasValue());
          }
        },
        onSubmit: options.onSubmit
      });
      configControllers.set(inputId, ctrl);
      return ctrl;
    }

    mountEl.innerHTML = `<input type="text" id="${inputId}" class="exercise-input" value="${String(initialValue ?? '')}" aria-label="${String(ariaLabel || '')}" />`;
    const inp = mountEl.querySelector('#' + inputId);
    inp?.addEventListener('input', () => {
      if (typeof options.onChange === 'function') options.onChange(inp.value);
    });
    return null;
  }

  function getFieldValue(container, inputId, fallback = '') {
    const ctrl = configControllers.get(inputId);
    if (ctrl && typeof ctrl.getCasValue === 'function') {
      const val = ctrl.getCasValue().trim();
      if (val !== '') return val;
    }
    const el = container.querySelector('#' + inputId);
    if (el) return String(el.value ?? '').trim();
    return fallback;
  }

  function setFieldValue(container, inputId, value) {
    const strVal = String(value ?? '');
    const ctrl = configControllers.get(inputId);
    if (ctrl && typeof ctrl.setCasValue === 'function') {
      ctrl.setCasValue(strVal, { silent: true });
    }
    const el = container.querySelector('#' + inputId);
    if (el) el.value = strVal;
  }

  function collectFormValues(container, entry) {
    const values = {};
    for (const f of entry.fields) {
      values[f.id] = getFieldValue(container, f.id, f.defaultValue ?? '');
    }
    return values;
  }

  function updateConfigPreview(container) {
    const box = container.querySelector('#solver-live-config-preview');
    const entry = getActiveEntry();
    if (!box || !entry) return;
    const values = collectFormValues(container, entry);
    const latex = entry.previewLatex(values, solverState.subMethod);
    box.innerHTML = renderTex(latex, true);
  }

  function applyPreset(preset) {
    const reg = getRegistry();
    if (!preset || !reg) return;
    const resolved = reg.resolveRef(preset);
    if (resolved && resolved.entry) {
      solverState.mode = resolved.entry.id;
      solverState.category = resolved.entry.category || 'todos';
      solverState.subMethod = resolved.subMethod || (resolved.entry.subMethods?.[0]?.id || '');
      solverState.studentAttempt = '';
      solverState.attemptFeedback = null;
    }
  }

  function renderGuidedSolverView(container, preset = null) {
    if (preset) applyPreset(preset);
    configControllers.clear();
    attemptController = null;
    solverState.fnKbOpen = false;
    solverState.attemptKbOpen = false;
    solverState.lastUnlockedIdx = -1;

    const reg = getRegistry();
    const categories = reg ? reg.CATEGORIES : [];
    const allEntries = reg ? reg.list() : [];
    const visibleEntries = solverState.category === 'todos'
      ? allEntries
      : allEntries.filter((e) => e.category === solverState.category);

    if (visibleEntries.length && !visibleEntries.some((e) => e.id === solverState.mode)) {
      solverState.mode = visibleEntries[0].id;
    }
    const activeEntry = getActiveEntry();

    container.innerHTML = `
      <div class="subject-header-card">
        <div class="subject-header-top">
          <div class="subject-title-group">
            <div class="subject-big-icon has-artwork">${ns.ToolArtwork ? ns.ToolArtwork.getEmblem('solucionador', 48) : '🧭'}</div>
            <div class="subject-title-text">
              <h1>Resolución Guiada por Métodos Paso a Paso</h1>
              <p>Elige el tipo de problema y el método simbólico o algebraico. Intenta tu respuesta y desbloquea cada paso con justificación en KaTeX.</p>
            </div>
          </div>
        </div>

        <div class="solver-category-pills" role="group" aria-label="Filtrar problemas por área">
          <button type="button" class="method-chip ${solverState.category === 'todos' ? 'is-active' : ''}" data-solver-cat="todos">
            Todos (${allEntries.length})
          </button>
          ${categories.map((cat) => `
            <button type="button" class="method-chip ${solverState.category === cat.id ? 'is-active' : ''}" data-solver-cat="${cat.id}">
              ${cat.label}
            </button>
          `).join('')}
        </div>

        <div class="topics-bar" id="solver-type-bar">
          ${allEntries.map((entry) => `
            <button type="button" class="topic-selector-btn ${solverState.mode === entry.id ? 'active' : ''}" data-solver-mode="${entry.id}" data-solver-entry-cat="${entry.category}" ${solverState.category !== 'todos' && entry.category !== solverState.category ? 'hidden' : ''}>
              <span>${entry.label}</span>
              ${entry.badge ? `<span class="solver-mode-pill-tag">${entry.badge}</span>` : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="two-col-grid solver-main-grid">
        <!-- Configuración del Problema y Selección de Método -->
        <div class="content-card solver-config-card">
          <h2>1. Problema y Método de Resolución</h2>
          <div id="solver-method-selector-area"></div>
          <div id="solver-form-area"></div>
          <div class="solver-actions-row">
            <button type="button" class="btn btn-primary" id="btn-start-guided">🚀 Resolver Paso a Paso</button>
            <button type="button" class="btn btn-outline" id="btn-random-problem">🎲 Otro Ejemplo Aleatorio</button>
          </div>
        </div>

        <!-- Panel de Intento del Estudiante y Pasos Guiados -->
        <div class="content-card solver-workspace-card" id="solver-workspace-card">
          <h2>2. Tutor Guiado Progresivo</h2>
          <div id="solver-steps-output"></div>
        </div>
      </div>
    `;

    if (activeEntry) {
      renderSubMethodSelector(container, activeEntry);
      renderFormForEntry(container, activeEntry);
      computeCurrentSolution(container);
    }
    bindSolverEvents(container);
  }

  function renderSubMethodSelector(container, entry) {
    const area = container.querySelector('#solver-method-selector-area');
    if (!area) return;
    if (!entry.subMethods || !entry.subMethods.length) {
      area.innerHTML = '';
      return;
    }
    const activeSub = entry.subMethods.find((s) => s.id === solverState.subMethod) || entry.subMethods[0];
    solverState.subMethod = activeSub.id;

    area.innerHTML = `
      <div class="solver-submethod-box">
        <div class="solver-submethod-label">⚙️ Elige la forma de resolver:</div>
        <div class="method-chips-row" role="group" aria-label="Métodos de resolución disponibles">
          ${entry.subMethods.map((sm) => `
            <button type="button" class="method-chip ${sm.id === activeSub.id ? 'is-active' : ''}" data-solver-sub="${sm.id}" aria-pressed="${sm.id === activeSub.id ? 'true' : 'false'}">
              ${sm.label}
            </button>
          `).join('')}
        </div>
        ${activeSub.hint ? `<div class="solver-submethod-hint">${rich(activeSub.hint)}</div>` : ''}
      </div>
    `;

    area.querySelectorAll('[data-solver-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ns.Haptics) ns.Haptics.light();
        solverState.subMethod = btn.getAttribute('data-solver-sub') || '';
        solverState.studentAttempt = '';
        renderSubMethodSelector(container, entry);
        renderFormForEntry(container, entry);
        computeCurrentSolution(container);
      });
    });
  }

  function renderFormForEntry(container, entry) {
    const formArea = container.querySelector('#solver-form-area');
    if (!formArea) return;
    configControllers.clear();
    solverState.fnKbOpen = false;

    const refreshPreview = () => updateConfigPreview(container);
    const submitAndCompute = () => {
      solverState.studentAttempt = '';
      computeCurrentSolution(container);
    };

    const visibleFields = entry.fields.filter((f) => isFieldVisible(f, solverState.subMethod));

    if (entry.layout === 'fraction') {
      formArea.innerHTML = `
        <div class="solver-model-banner">${rich(entry.bannerRich)}</div>
        <div class="solver-fraction-builder">
          <div class="solver-fraction-col">
            <span class="solver-field-label">${rich('Numerador $a$')}</span>
            <div id="mount-sf-a" class="solver-math-mount"></div>
            <div class="solver-fraction-bar" aria-hidden="true"></div>
            <span class="solver-field-label">${rich('Denominador $b$')}</span>
            <div id="mount-sf-b" class="solver-math-mount"></div>
          </div>

          <div class="solver-op-selector" role="group" aria-label="Operación entre fracciones">
            <input type="hidden" id="sf-op" value="+" />
            <button type="button" class="solver-op-btn active" data-sf-op="+" aria-pressed="true">${rich('$+$')}</button>
            <button type="button" class="solver-op-btn" data-sf-op="-" aria-pressed="false">${rich('$-$')}</button>
            <button type="button" class="solver-op-btn" data-sf-op="*" aria-pressed="false">${rich('$\\times$')}</button>
            <button type="button" class="solver-op-btn" data-sf-op="/" aria-pressed="false">${rich('$\\div$')}</button>
          </div>

          <div class="solver-fraction-col">
            <span class="solver-field-label">${rich('Numerador $c$')}</span>
            <div id="mount-sf-c" class="solver-math-mount"></div>
            <div class="solver-fraction-bar" aria-hidden="true"></div>
            <span class="solver-field-label">${rich('Denominador $d$')}</span>
            <div id="mount-sf-d" class="solver-math-mount"></div>
          </div>
        </div>
        <div class="solver-live-preview-box">
          <span class="solver-preview-tag">Vista previa en KaTeX</span>
          <div class="solver-live-preview-math" id="solver-live-config-preview"></div>
        </div>
      `;

      for (const f of visibleFields) {
        if (f.type === 'op') continue;
        mountSolverMathField(container, `mount-${f.id}`, f.id, f.defaultValue, f.ariaLabel, {
          onChange: refreshPreview,
          onSubmit: submitAndCompute
        });
      }

      formArea.querySelectorAll('[data-sf-op]').forEach((opBtn) => {
        opBtn.addEventListener('click', () => {
          if (ns.Haptics) ns.Haptics.light();
          const val = opBtn.getAttribute('data-sf-op') || '+';
          const hiddenOp = formArea.querySelector('#sf-op');
          if (hiddenOp) hiddenOp.value = val;
          formArea.querySelectorAll('[data-sf-op]').forEach((b) => {
            const active = b === opBtn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          refreshPreview();
        });
      });

      refreshPreview();
      return;
    }

    const exprFields = visibleFields.filter((f) => f.type === 'expr');
    const otherFields = visibleFields.filter((f) => f.type !== 'expr');
    const gridClass = entry.layout === 'grid-3' || otherFields.length === 3
      ? 'solver-cols-3'
      : otherFields.length === 1
        ? 'solver-cols-1'
        : 'solver-cols-2';

    formArea.innerHTML = `
      <div class="solver-model-banner">${rich(entry.bannerRich)}</div>
      <div class="solver-calculus-stack">
        ${exprFields.map((f) => `
          <div class="solver-field-item">
            <div class="solver-label-row">
              <label class="solver-field-label" for="${f.id}">${rich(f.labelRich)}</label>
              ${f.keyboard ? `<button type="button" class="btn btn-outline btn-sm solver-vkb-btn" id="btn-solver-fn-vkb-${f.id}" aria-expanded="false">⌨️ Teclado</button>` : ''}
            </div>
            <div id="mount-${f.id}" class="solver-math-mount"></div>
            ${f.keyboard ? `<div id="solver-fn-vkb-drawer-${f.id}" class="exercise-vkb-drawer is-collapsed"></div>` : ''}
          </div>
        `).join('')}

        ${otherFields.length ? `
          <div class="solver-fields-grid ${gridClass}">
            ${otherFields.map((f) => {
              if (f.type === 'select') {
                return `
                  <div class="solver-field-item">
                    <label class="solver-field-label" for="${f.id}">${rich(f.labelRich)}</label>
                    <select id="${f.id}" class="exercise-input solver-select-input" aria-label="${f.ariaLabel}">
                      ${(f.options || []).map((opt) => `<option value="${opt.value}" ${opt.value === f.defaultValue ? 'selected' : ''}>${opt.label}</option>`).join('')}
                    </select>
                  </div>
                `;
              }
              return `
                <div class="solver-field-item">
                  <label class="solver-field-label" for="${f.id}">${rich(f.labelRich)}</label>
                  <div id="mount-${f.id}" class="solver-math-mount"></div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
      <div class="solver-live-preview-box">
        <span class="solver-preview-tag">Vista previa en KaTeX</span>
        <div class="solver-live-preview-math" id="solver-live-config-preview"></div>
      </div>
    `;

    for (const f of visibleFields) {
      if (f.type === 'select') {
        const sel = formArea.querySelector('#' + f.id);
        sel?.addEventListener('change', () => {
          if (ns.Haptics) ns.Haptics.light();
          refreshPreview();
        });
        continue;
      }

      const ctrl = mountSolverMathField(container, `mount-${f.id}`, f.id, f.defaultValue, f.ariaLabel, {
        compact: f.type !== 'expr',
        onChange: refreshPreview,
        onSubmit: submitAndCompute
      });

      if (f.keyboard && ctrl && ns.MathInput && typeof ns.MathInput.renderVisualKeyboard === 'function') {
        const vkbBtn = formArea.querySelector(`#btn-solver-fn-vkb-${f.id}`);
        const drawer = formArea.querySelector(`#solver-fn-vkb-drawer-${f.id}`);
        if (vkbBtn && drawer) {
          let open = false;
          ns.MathInput.renderVisualKeyboard(drawer, ctrl, {
            initialCategory: 'potencias',
            onClose: () => {
              open = false;
              drawer.className = 'exercise-vkb-drawer is-collapsed';
              vkbBtn.setAttribute('aria-expanded', 'false');
            }
          });
          vkbBtn.addEventListener('click', () => {
            if (ns.Haptics) ns.Haptics.light();
            open = !open;
            drawer.className = open ? 'exercise-vkb-drawer is-open' : 'exercise-vkb-drawer is-collapsed';
            vkbBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          });
        }
      }
    }

    refreshPreview();
  }

  function computeCurrentSolution(container) {
    const entry = getActiveEntry();
    if (!entry) return;
    try {
      const values = collectFormValues(container, entry);
      const sol = entry.solve(values, solverState.subMethod);
      solverState.currentSolution = sol;
      solverState.revealedSteps = 1;
      solverState.lastUnlockedIdx = -1;
      solverState.attemptFeedback = null;
      renderGuidedSteps(container);
    } catch (err) {
      const out = container.querySelector('#solver-steps-output');
      if (out) {
        out.innerHTML = `<div class="feedback-banner error">${err.message || 'Verifica los datos ingresados.'}</div>`;
      }
    }
  }

  function renderGuidedSteps(container) {
    const out = container.querySelector('#solver-steps-output');
    const sol = solverState.currentSolution;
    if (!out || !sol) return;

    const totalSteps = sol.steps.length;
    const allRevealed = solverState.revealedSteps >= totalSteps;

    out.innerHTML = `
      <div class="solver-active-problem-card">
        <div class="solver-active-label">Problema Activo</div>
        <div class="solver-active-title">${rich(sol.problemTitle)}</div>
        ${sol.problemMath ? `<div class="solver-active-problem-math">${renderTex(sol.problemMath, true)}</div>` : ''}
      </div>

      <!-- Intento del Estudiante antes de desbloquear todos los pasos -->
      <div class="solver-attempt-card">
        <div class="solver-attempt-header">
          <div class="solver-attempt-heading">✍️ Pon a prueba tu cálculo antes de desbloquear los pasos:</div>
          <button type="button" class="btn btn-outline btn-sm solver-vkb-btn" id="btn-attempt-vkb" aria-expanded="false">⌨️ Teclado</button>
        </div>
        <div class="exercise-input-row solver-attempt-row">
          <div id="solver-attempt-mount" class="exercise-math-field-mount"></div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-check-guided">Comprobar Mi Respuesta</button>
        </div>
        <div id="solver-attempt-vkb-drawer" class="exercise-vkb-drawer is-collapsed"></div>
        <div class="solver-attempt-live" id="solver-attempt-live-preview">
          ${solverState.studentAttempt
            ? renderTex(casToTex(solverState.studentAttempt), false)
            : '<span class="preview-empty-hint">Tu respuesta se previsualizará en notación matemática aquí</span>'}
        </div>
        ${solverState.attemptFeedback ? `
          <div class="feedback-banner ${solverState.attemptFeedback.isCorrect ? 'success' : 'error'}">
            <span>${rich(solverState.attemptFeedback.message)}</span>
          </div>
        ` : ''}
      </div>

      <!-- Barra de Progreso y Desbloqueo -->
      <div class="solver-progress-header">
        <span class="solver-progress-label">
          Progreso Guiado: Paso ${solverState.revealedSteps} de ${totalSteps}
        </span>
        <div class="solver-progress-actions">
          ${!allRevealed ? `
            <button type="button" class="btn btn-warning btn-sm" id="btn-next-step">
              💡 Siguiente Paso (${solverState.revealedSteps + 1}/${totalSteps})
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-reveal-all-steps">
              Ver Todos
            </button>
          ` : `
            <span class="badge-level basico">✓ Procedimiento Completo Desbloqueado</span>
          `}
        </div>
      </div>

      <div class="steps-container solver-steps-list">
        ${sol.steps.map((st, idx) => {
          const isUnlocked = idx < solverState.revealedSteps;
          const justUnlocked = idx === solverState.lastUnlockedIdx;
          return `
            <div class="math-step-item ${isUnlocked ? 'active-step' : 'locked-step'} ${justUnlocked ? 'just-unlocked' : ''}" ${!isUnlocked ? 'aria-hidden="true"' : ''}>
              <div class="step-number-badge">${idx + 1}</div>
              <div class="step-body">
                <div class="step-explanation">${rich(st.title)}</div>
                <div class="step-math-work">${renderTex(st.math, true)}</div>
                <div class="step-reason">${rich(st.reason)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${allRevealed ? `
        <div class="formula-showcase solver-final-answer-card">
          <span class="formula-label solver-final-label">Conclusión y Resultado Final</span>
          <div class="formula-expression solver-final-math">${renderTex(sol.finalMath, true)}</div>
        </div>
      ` : ''}
    `;

    const liveAttemptBox = out.querySelector('#solver-attempt-live-preview');
    const attemptMount = out.querySelector('#solver-attempt-mount');
    let attemptPreviewTimer = null;
    const syncAttemptPreview = (casVal) => {
      solverState.studentAttempt = casVal;
      if (!liveAttemptBox) return;
      clearTimeout(attemptPreviewTimer);
      attemptPreviewTimer = setTimeout(() => {
        if (!liveAttemptBox.isConnected) return;
        liveAttemptBox.innerHTML = casVal.trim()
          ? renderTex(casToTex(casVal), false)
          : '<span class="preview-empty-hint">Tu respuesta se previsualizará en notación matemática aquí</span>';
      }, 150);
    };

    const runAttemptCheck = () => {
      const latestVal = attemptController ? attemptController.getCasValue() : (out.querySelector('#inp-guided-attempt')?.value || '');
      solverState.studentAttempt = latestVal;
      const check = ns.MathParser.checkStudentAnswer(solverState.studentAttempt, sol.finalAnswer);
      solverState.attemptFeedback = check;
      if (check.isCorrect) {
        if (ns.Haptics) ns.Haptics.confirm();
        solverState.lastUnlockedIdx = -1;
        solverState.revealedSteps = totalSteps;
      } else {
        if (ns.Haptics) ns.Haptics.light();
        if (solverState.revealedSteps < totalSteps) {
          solverState.lastUnlockedIdx = solverState.revealedSteps;
          solverState.revealedSteps++;
          solverState.attemptFeedback.message += ' Se ha desbloqueado el siguiente paso como pista para ayudarte.';
        }
      }
      renderGuidedSteps(container);
    };

    if (attemptMount && ns.MathInput && typeof ns.MathInput.createMathFieldController === 'function') {
      attemptController = ns.MathInput.createMathFieldController(attemptMount, {
        id: 'mf-guided-attempt',
        fallbackInputId: 'inp-guided-attempt',
        initialCasValue: solverState.studentAttempt,
        compact: true,
        hideNativeToggle: true,
        disableNativeKeyboard: true,
        placeholder: 'Escribe tu resultado matemático...',
        ariaLabel: 'Campo para intentar resolver el problema',
        onChange: syncAttemptPreview,
        onSubmit: runAttemptCheck
      });

      const attemptKbBtn = out.querySelector('#btn-attempt-vkb');
      const attemptDrawer = out.querySelector('#solver-attempt-vkb-drawer');
      if (attemptKbBtn && attemptDrawer && typeof ns.MathInput.renderVisualKeyboard === 'function') {
        ns.MathInput.renderVisualKeyboard(attemptDrawer, attemptController, {
          initialCategory: 'basicas',
          onClose: () => {
            solverState.attemptKbOpen = false;
            attemptDrawer.className = 'exercise-vkb-drawer is-collapsed';
            attemptKbBtn.setAttribute('aria-expanded', 'false');
          }
        });
        attemptKbBtn.addEventListener('click', () => {
          if (ns.Haptics) ns.Haptics.light();
          solverState.attemptKbOpen = !solverState.attemptKbOpen;
          attemptDrawer.className = solverState.attemptKbOpen ? 'exercise-vkb-drawer is-open' : 'exercise-vkb-drawer is-collapsed';
          attemptKbBtn.setAttribute('aria-expanded', solverState.attemptKbOpen ? 'true' : 'false');
        });
      }
    } else if (attemptMount) {
      attemptMount.innerHTML = `<input type="text" id="inp-guided-attempt" class="exercise-input" value="${solverState.studentAttempt}" placeholder="Escribe tu resultado..." />`;
    }

    out.querySelector('#btn-next-step')?.addEventListener('click', () => {
      if (solverState.revealedSteps < totalSteps) {
        if (ns.Haptics) ns.Haptics.light();
        solverState.lastUnlockedIdx = solverState.revealedSteps;
        solverState.revealedSteps++;
        renderGuidedSteps(container);
      }
    });

    out.querySelector('#btn-reveal-all-steps')?.addEventListener('click', () => {
      if (ns.Haptics) ns.Haptics.confirm();
      solverState.lastUnlockedIdx = -1;
      solverState.revealedSteps = totalSteps;
      renderGuidedSteps(container);
    });

    out.querySelector('#btn-check-guided')?.addEventListener('click', runAttemptCheck);
  }

  function bindSolverEvents(container) {
    container.querySelectorAll('[data-solver-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ns.Haptics) ns.Haptics.light();
        const nextCat = btn.getAttribute('data-solver-cat') || 'todos';
        solverState.category = nextCat;
        container.querySelectorAll('[data-solver-cat]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        const typeBar = container.querySelector('#solver-type-bar');
        let currentVisible = false;
        let firstVisibleBtn = null;
        if (typeBar) {
          typeBar.querySelectorAll('[data-solver-mode]').forEach((mBtn) => {
            const matches = nextCat === 'todos' || mBtn.getAttribute('data-solver-entry-cat') === nextCat;
            mBtn.hidden = !matches;
            if (matches) {
              if (!firstVisibleBtn) firstVisibleBtn = mBtn;
              if (mBtn.getAttribute('data-solver-mode') === solverState.mode) currentVisible = true;
            }
          });
        }
        if (!currentVisible && firstVisibleBtn) {
          solverState.mode = firstVisibleBtn.getAttribute('data-solver-mode');
          solverState.studentAttempt = '';
          container.querySelectorAll('[data-solver-mode]').forEach((b) => b.classList.toggle('active', b === firstVisibleBtn));
          const entry = getActiveEntry();
          if (entry) {
            solverState.subMethod = entry.subMethods?.[0]?.id || '';
            renderSubMethodSelector(container, entry);
            renderFormForEntry(container, entry);
            computeCurrentSolution(container);
          }
        }
      });
    });

    container.querySelectorAll('[data-solver-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ns.Haptics) ns.Haptics.light();
        solverState.mode = btn.getAttribute('data-solver-mode');
        solverState.studentAttempt = '';
        const entry = getActiveEntry();
        if (entry) {
          solverState.subMethod = entry.subMethods?.[0]?.id || '';
          container.querySelectorAll('[data-solver-mode]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderSubMethodSelector(container, entry);
          renderFormForEntry(container, entry);
          computeCurrentSolution(container);
        }
      });
    });

    container.querySelector('#btn-start-guided')?.addEventListener('click', () => {
      if (ns.Haptics) ns.Haptics.confirm();
      solverState.studentAttempt = '';
      computeCurrentSolution(container);
    });

    container.querySelector('#btn-random-problem')?.addEventListener('click', () => {
      if (ns.Haptics) ns.Haptics.light();
      const entry = getActiveEntry();
      if (entry && typeof entry.randomize === 'function') {
        const nextVals = entry.randomize(solverState.subMethod) || {};
        for (const [k, v] of Object.entries(nextVals)) {
          setFieldValue(container, k, v);
        }
      }
      solverState.studentAttempt = '';
      updateConfigPreview(container);
      computeCurrentSolution(container);
    });
  }

  ns.GuidedSolverTool = {
    renderGuidedSolverView
  };
})(window.MatInteractiva);
