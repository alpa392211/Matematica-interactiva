/* ==========================================================================
   MATETIC - Herramienta: Modo Práctica Diaria
   Archivo: js/tools/daily-practice.js
   Sesiones enfocadas (5–10 reactivos) con selección de dificultad, materia,
   tema específico (Aritmética, Álgebra, Factorización, Racionalización, etc.),
   teclado matemático visual de 6 categorías (MathInput), barra de progreso,
   combos multiplicadores de XP, vidas opcionales y repaso de errores.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const QUICK_TOPIC_PRESETS = [
    { id: 'mixto', label: '🎲 Todo Mixto', mode: 'mixto', subjectId: 'todos', topicId: 'todos' },
    { id: 'aritmetica', label: '🔢 Aritmética', mode: 'materia', subjectId: 'aritmetica', topicId: 'todos' },
    { id: 'algebra', label: '✖️ Álgebra', mode: 'materia', subjectId: 'algebra', topicId: 'todos' },
    { id: 'alg-1', label: '🧩 Factorización', mode: 'materia', subjectId: 'algebra', topicId: 'alg-1' },
    { id: 'alg-2', label: '√ Racionalización', mode: 'materia', subjectId: 'algebra', topicId: 'alg-2' },
    { id: 'alg-3', label: '⚖️ Ecuaciones', mode: 'materia', subjectId: 'algebra', topicId: 'alg-3' },
    { id: 'arit-2', label: '½ Fracciones', mode: 'materia', subjectId: 'aritmetica', topicId: 'arit-2' },
    { id: 'limites', label: '→ Límites', mode: 'materia', subjectId: 'limites', topicId: 'todos' },
    { id: 'derivadas', label: 'd/dx Derivadas', mode: 'materia', subjectId: 'derivadas', topicId: 'todos' },
    { id: 'integrales', label: '∫ Integrales', mode: 'materia', subjectId: 'integrales', topicId: 'todos' },
    { id: 'probabilidad', label: '📊 Probabilidad', mode: 'materia', subjectId: 'probabilidad', topicId: 'todos' }
  ];

  const QUICK_SYMBOLS = [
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

  const dpState = {
    phase: 'lobby',        // 'lobby' | 'playing' | 'summary'
    mode: 'mixto',         // 'mixto' | 'errores' | 'materia'
    subjectId: 'todos',
    topicId: 'todos',
    difficulty: 'todas',   // 'todas' | 'basico' | 'intermedio' | 'avanzado' | 'progresivo'
    styleFilter: 'todos',  // 'todos' | 'directo' | 'aplicado'
    heartMode: true,       // true = Modo Reto (5 vidas + bono ×1.25), false = Modo Libre
    sessionLength: 5,      // 5 | 8 | 10
    showKeyboard: true,    // Teclado matemático/numérico visible por defecto
    showCorrectSteps: false,
    queue: [],
    currentIndex: 0,
    hearts: 5,
    maxHearts: 5,
    sessionCombo: 0,
    sessionBestCombo: 0,
    correctCount: 0,
    totalXpEarned: 0,
    lastSubmittedRaw: '',
    lastFeedback: null,    // { isCorrect, message, xpEarned, xpBreakdown, solutionSteps, answer, submitted }
    answeredCurrent: false,
    lastLostHeart: false,
    newlyUnlockedBadges: [],
    sessionSubjectIds: [],
    badgesOpen: false
  };

  let activeMathController = null;

  function rich(text) {
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(String(text || ''));
    }
    return String(text || '');
  }

  function renderMathExpr(expr) {
    if (ns.MathRenderer && typeof ns.MathRenderer.renderUserExpression === 'function') {
      return ns.MathRenderer.renderUserExpression(String(expr || ''));
    }
    return escapeHtml(expr);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function haptic(pattern) {
    if (ns.Haptics && typeof ns.Haptics.trigger === 'function') {
      ns.Haptics.trigger(pattern);
    }
  }

  function getDifficultyLabel(lvl) {
    if (lvl === 'basico') return '🌱 Básico';
    if (lvl === 'intermedio') return '⚡ Intermedio';
    if (lvl === 'avanzado') return '🔥 Avanzado';
    if (lvl === 'progresivo') return '📈 Progresivo';
    return 'Todas las dificultades';
  }

  function getTopicsForSelectedSubject(curriculum) {
    if (dpState.subjectId !== 'todos') {
      const subj = curriculum.find((s) => s.id === dpState.subjectId);
      return subj ? [{ subject: subj, topics: subj.topics || [] }] : [];
    }
    return curriculum.map((subj) => ({ subject: subj, topics: subj.topics || [] }));
  }

  function startSession(container, opts = {}) {
    if (opts.mode) dpState.mode = opts.mode;
    if (opts.subjectId) dpState.subjectId = opts.subjectId;
    if (opts.topicId) dpState.topicId = opts.topicId;
    if (opts.difficulty) dpState.difficulty = opts.difficulty;
    if (opts.styleFilter) dpState.styleFilter = opts.styleFilter;
    if (typeof opts.heartMode === 'boolean') dpState.heartMode = opts.heartMode;

    const curriculum = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const st = ns.Storage ? ns.Storage.getState() : {};
    const queue = ns.Gamification
      ? ns.Gamification.buildDailyPracticeQueue(curriculum, st, {
          mode: dpState.mode,
          subjectId: dpState.subjectId,
          topicId: dpState.topicId,
          difficulty: dpState.difficulty,
          styleFilter: dpState.styleFilter,
          count: dpState.sessionLength
        })
      : [];

    dpState.queue = queue;
    dpState.currentIndex = 0;
    dpState.hearts = dpState.maxHearts;
    dpState.sessionCombo = 0;
    dpState.sessionBestCombo = 0;
    dpState.correctCount = 0;
    dpState.totalXpEarned = 0;
    dpState.lastSubmittedRaw = '';
    dpState.lastFeedback = null;
    dpState.answeredCurrent = false;
    dpState.lastLostHeart = false;
    dpState.showCorrectSteps = false;
    dpState.newlyUnlockedBadges = [];
    dpState.sessionSubjectIds = [];
    dpState.phase = queue.length ? 'playing' : 'lobby';
    renderDailyPracticeView(container);
  }

  function renderLobbyHtml() {
    const curriculum = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const st = ns.Storage ? ns.Storage.getState() : {};
    const mistakesCount = Array.isArray(st.mistakeQueue) ? st.mistakeQueue.length : 0;
    const todayKey = ns.Gamification ? ns.Gamification.getTodayKey() : new Date().toISOString().slice(0, 10);
    const xpToday = Number((st.xpByDate && st.xpByDate[todayKey]) || 0);
    const goalXp = Number(st.dailyGoalXp) || 60;
    const goalPct = Math.min(100, Math.round((xpToday / goalXp) * 100));
    const goalLock = (ns.Gamification && typeof ns.Gamification.getDailyGoalLockStatus === 'function')
      ? ns.Gamification.getDailyGoalLockStatus()
      : { locked: false, daysRemaining: 0, unlockDateLabel: '' };
    const levelInfo = ns.Gamification ? ns.Gamification.getLevelInfo(st.xp || 0) : { level: 1, progressPct: 0, xpToNext: 60 };
    const missions = ns.Gamification ? ns.Gamification.getDailyMissions(todayKey, st) : [];
    const badgeEval = (ns.Gamification && typeof ns.Gamification.evaluateUnlockedBadges === 'function')
      ? ns.Gamification.evaluateUnlockedBadges(st)
      : { allBadges: [] };
    const allBadges = Array.isArray(badgeEval.allBadges) ? badgeEval.allBadges : [];
    const unlockedBadgesCount = allBadges.filter((b) => b.unlocked).length;
    const badgesPct = allBadges.length ? Math.round((unlockedBadgesCount / allBadges.length) * 100) : 0;
    const sortedBadges = allBadges.slice().sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      const aDp = a.category === 'practica-diaria' ? 0 : 1;
      const bDp = b.category === 'practica-diaria' ? 0 : 1;
      return aDp - bDp;
    });
    const topicGroups = getTopicsForSelectedSubject(curriculum);

    const matchingCount = ns.Gamification && typeof ns.Gamification.countMatchingPracticeExercises === 'function'
      ? ns.Gamification.countMatchingPracticeExercises(curriculum, {
          subjectId: dpState.mode === 'errores' ? 'todos' : dpState.subjectId,
          topicId: dpState.mode === 'errores' ? 'todos' : dpState.topicId,
          difficulty: dpState.difficulty,
          styleFilter: dpState.styleFilter
        })
      : 0;

    const spacedDue = (ns.Gamification && typeof ns.Gamification.getSpacedRepetitionDue === 'function')
      ? ns.Gamification.getSpacedRepetitionDue(curriculum, st).slice(0, 4)
      : [];
    const ringRadius = 24;
    const ringCirc = +(2 * Math.PI * ringRadius).toFixed(2);
    const ringOffset = +(ringCirc * (1 - goalPct / 100)).toFixed(2);

    return `
      <div class="dp-workspace">
        <section class="subject-header-card dp-hero-card">
          <div class="subject-header-top">
            <div class="subject-header-title-wrap">
              <div class="subject-header-symbol has-artwork">${ns.ToolArtwork ? ns.ToolArtwork.getEmblem('practica-diaria', 48) : '⚡'}</div>
              <div>
                <h1 class="subject-header-title">Práctica Diaria</h1>
                <p class="subject-header-desc">
                  ${xpToday} / ${goalXp} XP (${goalPct}%) · Nivel ${levelInfo.level}${goalLock.locked ? ` · 🔒 Meta (${goalLock.daysRemaining}d)` : ''}
                </p>
              </div>
            </div>
            <div class="dp-hero-stats-pills">
              <span class="dp-stat-chip is-streak">🔥 ${st.streakDays || 1} ${(st.streakDays || 1) === 1 ? 'día' : 'días'}</span>
              <span class="dp-stat-chip is-shield" title="Protectores de racha disponibles">🛡️ ×${st.streakFreezes ?? 1}</span>
              <span class="dp-stat-chip is-level">⭐ Nv.${levelInfo.level}</span>
            </div>
          </div>
        </section>

        <div class="dp-lobby-layout">
          <div class="dp-lobby-main">
            <section class="content-card dp-config-card">
          <div class="dp-start-hero-bar">
            <div class="dp-start-hero-info">
              <strong>${dpState.mode === 'errores' ? 'Repaso de errores' : dpState.mode === 'materia' ? 'Práctica enfocada' : 'Sesión rápida de hoy'}</strong>
              <span>${dpState.sessionLength} reactivos (~${Math.max(2, Math.round(dpState.sessionLength * 0.6))} min) · ${matchingCount} disponibles</span>
            </div>
            <button type="button" class="btn btn-primary dp-start-btn" id="btn-dp-start">
              ▶ Empezar ahora
            </button>
          </div>

          ${spacedDue.length ? `
            <div class="dp-spaced-due-strip">
              <span class="dp-spaced-due-label">🧠 Por refrescar hoy:</span>
              <div class="dp-spaced-due-chips">
                ${spacedDue.map((d) => `
                  <button type="button" class="dp-preset-chip is-spaced-due" data-dp-spaced-subj="${d.subjectId}" data-dp-spaced-topic="${d.topicId}">
                    ${escapeHtml(d.title)} <small>(${d.daysAgo}d)</small>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <h2>2. ¿Cómo quieres practicar?</h2>
          <div class="dp-mode-grid" role="group" aria-label="Modalidad de práctica diaria">
            <button type="button" class="dp-mode-card ${dpState.mode === 'mixto' ? 'active' : ''}" data-dp-mode="mixto" aria-pressed="${dpState.mode === 'mixto'}">
              <div class="dp-mode-card-top">
                <span class="dp-mode-icon" aria-hidden="true">⚡</span>
                <strong>Reto Diario Mixto</strong>
                <span class="dp-mode-badge">${dpState.mode === 'mixto' ? 'Seleccionado ✓' : 'Elegir →'}</span>
              </div>
              <span class="dp-mode-desc">Mezcla inteligente de temas directos y aplicados adaptados a tu avance.</span>
            </button>
            <button type="button" class="dp-mode-card ${dpState.mode === 'materia' ? 'active' : ''}" data-dp-mode="materia" aria-pressed="${dpState.mode === 'materia'}">
              <div class="dp-mode-card-top">
                <span class="dp-mode-icon" aria-hidden="true">🎯</span>
                <strong>Por Materia o Tema</strong>
                <span class="dp-mode-badge">${dpState.mode === 'materia' ? 'Seleccionado ✓' : 'Elegir →'}</span>
              </div>
              <span class="dp-mode-desc">Elige cualquiera de las ${curriculum.length} materias o un tema puntual (ej. Factorización).</span>
            </button>
            <button type="button" class="dp-mode-card ${dpState.mode === 'errores' ? 'active' : ''}" data-dp-mode="errores" aria-pressed="${dpState.mode === 'errores'}">
              <div class="dp-mode-card-top">
                <span class="dp-mode-icon" aria-hidden="true">🧠</span>
                <strong>Repaso de Errores (${mistakesCount})</strong>
                <span class="dp-mode-badge">${dpState.mode === 'errores' ? 'Seleccionado ✓' : 'Elegir →'}</span>
              </div>
              <span class="dp-mode-desc">Refuerza los ejercicios donde fallaste previamente (repetición espaciada).</span>
            </button>
          </div>

          ${dpState.mode === 'materia' ? `
            <div id="dp-filter-slot">${renderMateriaFilterGridHtml(curriculum, topicGroups)}</div>
          ` : '<div id="dp-filter-slot"></div>'}

          <details class="dp-advanced" id="dp-advanced" ${dpState.advOpen ? 'open' : ''}>
            <summary class="dp-advanced-summary">
              <span class="dp-advanced-summary-text">
                <strong>⚙️ Personalizar sesión</strong>
                <small>Atajos de tema, dificultad, estilo y cantidad (${dpState.sessionLength})</small>
              </span>
              <span class="dp-advanced-chevron" aria-hidden="true">▾</span>
            </summary>
          <div class="dp-quick-presets" role="group" aria-label="Atajos rápidos de tema">
            ${QUICK_TOPIC_PRESETS.map((p) => {
              const isActive =
                (p.id === 'mixto' && dpState.mode === 'mixto' && dpState.subjectId === 'todos' && dpState.topicId === 'todos') ||
                (p.id !== 'mixto' && dpState.mode !== 'errores' && dpState.subjectId === p.subjectId && dpState.topicId === p.topicId);
              return `
                <button type="button" class="dp-preset-chip ${isActive ? 'active' : ''}" data-dp-preset="${p.id}">
                  ${p.label}
                </button>
              `;
            }).join('')}
          </div>
          <div class="dp-options-row">
            <div class="ws-control-group">
              <span class="ws-control-label">Nivel de dificultad</span>
              <div class="ws-density-pills" role="group" aria-label="Nivel de dificultad">
                <button type="button" class="ws-pill-btn ${dpState.difficulty === 'todas' ? 'active' : ''}" data-dp-diff="todas">Todas</button>
                <button type="button" class="ws-pill-btn ${dpState.difficulty === 'basico' ? 'active' : ''}" data-dp-diff="basico">🌱 Básico</button>
                <button type="button" class="ws-pill-btn ${dpState.difficulty === 'intermedio' ? 'active' : ''}" data-dp-diff="intermedio">⚡ Intermedio</button>
                <button type="button" class="ws-pill-btn ${dpState.difficulty === 'avanzado' ? 'active' : ''}" data-dp-diff="avanzado">🔥 Avanzado</button>
                <button type="button" class="ws-pill-btn ${dpState.difficulty === 'progresivo' ? 'active' : ''}" data-dp-diff="progresivo">📈 Progresivo</button>
              </div>
            </div>

            <div class="ws-control-group">
              <span class="ws-control-label">Estilo de ejercicio</span>
              <div class="ws-density-pills" role="group" aria-label="Estilo de ejercicio">
                <button type="button" class="ws-pill-btn ${dpState.styleFilter === 'todos' ? 'active' : ''}" data-dp-style="todos">Todos</button>
                <button type="button" class="ws-pill-btn ${dpState.styleFilter === 'directo' ? 'active' : ''}" data-dp-style="directo">∑ Directo</button>
                <button type="button" class="ws-pill-btn ${dpState.styleFilter === 'aplicado' ? 'active' : ''}" data-dp-style="aplicado">🌍 Aplicado</button>
              </div>
            </div>
          </div>

          <div class="dp-options-row">
            <div class="ws-control-group">
              <span class="ws-control-label">Vidas y bonificación</span>
              <div class="ws-density-pills" role="group" aria-label="Modo de vidas">
                <button type="button" class="ws-pill-btn ${dpState.heartMode ? 'active' : ''}" data-dp-hearts="true">
                  ❤️ Modo Reto (5 vidas · Bono ×1.25 XP)
                </button>
                <button type="button" class="ws-pill-btn ${!dpState.heartMode ? 'active' : ''}" data-dp-hearts="false">
                  ∞ Modo Libre (Sin límite de vidas)
                </button>
              </div>
            </div>

            <div class="ws-control-group">
              <span class="ws-control-label">Duración de la ronda</span>
              <div class="ws-density-pills" role="group" aria-label="Cantidad de reactivos">
                <button type="button" class="ws-pill-btn ${dpState.sessionLength === 5 ? 'active' : ''}" data-dp-len="5">5 reactivos</button>
                <button type="button" class="ws-pill-btn ${dpState.sessionLength === 8 ? 'active' : ''}" data-dp-len="8">8 reactivos</button>
                <button type="button" class="ws-pill-btn ${dpState.sessionLength === 10 ? 'active' : ''}" data-dp-len="10">10 reactivos</button>
              </div>
            </div>
          </div>

          </details>
            </section>
          </div>

          <div class="dp-lobby-aside">
        ${missions.length ? `
          <section class="content-card dp-missions-card">
            <h3>🎯 Misiones Diarias de Hoy</h3>
            <div class="dp-missions-grid">
              ${missions.map((m) => `
                <div class="dp-mission-item ${m.completed ? 'is-done' : ''}">
                  <div class="dp-mission-top">
                    <span>${m.icon} <strong>${escapeHtml(m.title)}</strong></span>
                    <span class="dp-mission-reward">${m.completed ? '✓ Completada' : `+${m.rewardXp} XP`}</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${m.pct}%"></div></div>
                  <span class="dp-mission-count">${m.current} / ${m.target}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
          </div>
        </div>

        ${allBadges.length ? `
          <section class="content-card dp-badges-card is-full-width" aria-label="Logros de Práctica Diaria">
            <details class="dp-badges-details" id="dp-badges-details" ${dpState.badgesOpen ? 'open' : ''}>
              <summary class="dp-badges-summary">
                <span class="dp-badges-summary-left">
                  <strong>🏆 Logros de Práctica Diaria</strong>
                  <span class="dp-badges-count-pill">${unlockedBadgesCount} / ${allBadges.length} (${badgesPct}%)</span>
                </span>
                <span class="dp-advanced-chevron" aria-hidden="true">▾</span>
              </summary>
              <div class="dp-badges-progress">
                <div class="progress-track"><div class="progress-fill" style="width:${badgesPct}%"></div></div>
              </div>
              <div class="dp-badges-grid">
                ${sortedBadges.map((b) => `
                  <div class="dp-badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}" title="${escapeHtml(b.desc)}">
                    <span class="dp-badge-icon" aria-hidden="true">${b.icon}</span>
                    <div class="dp-badge-info">
                      <strong>${escapeHtml(b.title)}</strong>
                      <small>${escapeHtml(b.desc)}</small>
                    </div>
                    <span class="dp-badge-status" aria-hidden="true">${b.unlocked ? '✓' : '🔒'}</span>
                  </div>
                `).join('')}
              </div>
            </details>
          </section>
        ` : ''}
      </div>
    `;
  }

  function renderFeedbackHtml() {
    const fb = dpState.lastFeedback;
    if (!fb) return '';
    const steps = Array.isArray(fb.solutionSteps) ? fb.solutionSteps : [];
    const showSteps = !fb.isCorrect || dpState.showCorrectSteps;

    return `
      <div class="dp-feedback-card ${fb.isCorrect ? 'is-correct' : 'is-incorrect'}" role="status" aria-live="polite">
        <div class="dp-feedback-head">
          <div class="dp-feedback-icon">${fb.isCorrect ? '✓' : '✕'}</div>
          <div class="dp-feedback-head-text">
            <strong>${fb.isCorrect ? '¡Excelente! Respuesta correcta' : 'Casi — revisa el procedimiento'}</strong>
            <div class="dp-feedback-msg">${rich(fb.message)}</div>
          </div>
          ${fb.isCorrect && fb.xpEarned ? `
            <div class="dp-xp-pill">
              <span class="dp-xp-pill-val">+${fb.xpEarned} XP</span>
              ${fb.xpBreakdown ? `<span class="dp-xp-pill-sub">${escapeHtml(fb.xpBreakdown)}</span>` : ''}
            </div>
          ` : ''}
        </div>

        <div class="dp-answer-compare">
          <div class="dp-answer-box is-student">
            <span class="dp-answer-box-label">Tu respuesta</span>
            <div class="dp-answer-box-math">${renderMathExpr(fb.submitted || dpState.lastSubmittedRaw)}</div>
          </div>
          <div class="dp-answer-box is-expected">
            <span class="dp-answer-box-label">∴ Respuesta esperada</span>
            <div class="dp-answer-box-math">${renderMathExpr(fb.answer)}</div>
          </div>
        </div>

        ${fb.isCorrect && steps.length ? `
          <div class="dp-feedback-steps-toggle-row">
            <button type="button" class="btn btn-outline btn-sm" id="btn-dp-toggle-steps">
              ${dpState.showCorrectSteps ? '▴ Ocultar procedimiento paso a paso' : '📖 Ver procedimiento formal paso a paso'}
            </button>
          </div>
        ` : ''}

        ${showSteps && steps.length ? `
          <div class="dp-solution-card">
            <div class="dp-solution-card-title">📐 Resolución formal paso a paso</div>
            <div class="dp-solution-steps-list">
              ${steps.map((step, idx) => `
                <div class="dp-solution-step-item">
                  <span class="dp-solution-step-num">${idx + 1}</span>
                  <div class="dp-solution-step-body">${rich(step)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderPlayingHtml() {
    const item = dpState.queue[dpState.currentIndex];
    if (!item) return renderSummaryHtml();
    const ex = item.exercise;
    const total = dpState.queue.length;
    const progressPct = Math.round(((dpState.currentIndex + (dpState.answeredCurrent ? 1 : 0)) / total) * 100);
    const mult = ns.Gamification ? ns.Gamification.getComboMultiplier(dpState.sessionCombo) : 1;

    const heartsHtml = dpState.heartMode
      ? `<span class="dp-hearts-icons">${Array.from({ length: dpState.maxHearts }, (_, i) => {
          const alive = i < dpState.hearts;
          const justLost = dpState.lastLostHeart && i === dpState.hearts;
          return `<span class="dp-heart-icon ${alive ? 'is-alive' : 'is-lost'} ${justLost ? 'is-just-lost' : ''}" aria-hidden="true">${alive ? '❤️' : '🤍'}</span>`;
        }).join('')}</span><span class="dp-hearts-count">${dpState.hearts}/${dpState.maxHearts}</span>`
      : '<span class="dp-hearts-free">∞ Modo Libre</span>';
    const heartsClasses = [
      'dp-hearts-pill',
      !dpState.heartMode ? 'is-free' : '',
      dpState.heartMode && dpState.hearts <= 1 ? 'is-danger-low' : ''
    ].filter(Boolean).join(' ');
    const heartsAria = dpState.heartMode
      ? `Vidas restantes: ${dpState.hearts} de ${dpState.maxHearts}`
      : 'Modo Libre sin límite de vidas';

    const canAdvance = dpState.currentIndex + 1 < total && (!dpState.heartMode || dpState.hearts > 0);
    const showVkb = dpState.showKeyboard && !dpState.answeredCurrent;

    return `
      <div class="dp-session-shell">
        <header class="dp-session-topbar content-card">
          <button type="button" class="btn btn-outline btn-sm" id="btn-dp-exit">✕ Salir</button>
          <div class="dp-session-progress-wrap">
            <div class="dp-segmented-progress" aria-label="Progreso ${dpState.currentIndex + 1} de ${total}">
              ${Array.from({ length: total }, (_, idx) => {
                const cls = idx < dpState.currentIndex
                  ? 'is-done'
                  : idx === dpState.currentIndex
                    ? (dpState.answeredCurrent ? 'is-done' : 'is-current')
                    : '';
                return `<span class="dp-seg-dot ${cls}"></span>`;
              }).join('')}
            </div>
            <span class="dp-step-counter">${dpState.currentIndex + 1} / ${total}</span>
          </div>
          <div class="dp-session-status-badges">
            ${dpState.sessionCombo >= 2 ? `<span class="dp-combo-pill">🔥 Combo ×${dpState.sessionCombo}${mult > 1 ? ` (${mult}x XP)` : ''}</span>` : ''}
            <button type="button" class="btn btn-outline btn-sm" id="btn-dp-scratchpad" title="Abrir pizarrón para hacer cuentas a mano">✏️ Pizarrón</button>
            <span class="${heartsClasses}" aria-label="${heartsAria}">${heartsHtml}</span>
          </div>
        </header>

        <article class="content-card dp-question-card">
          <div class="dp-question-meta">
            <span class="badge-level ${ex.level}">${escapeHtml(getDifficultyLabel(ex.level))}</span>
            <span class="badge-level ${ex.style === 'directo' ? 'directo' : 'aplicado'}">${ex.style === 'directo' ? '∑ Directo' : '🌍 Aplicado'}</span>
            <span class="dp-topic-pill">${escapeHtml(item.subjectSymbol)} ${escapeHtml(item.subjectName)} · ${escapeHtml(item.topicTitle)}</span>
          </div>

          <div class="dp-question-statement">${rich(ex.statement)}</div>

          ${!dpState.answeredCurrent ? `
            <div class="math-quick-keypad-wrap">
              <div class="math-quick-keypad" aria-label="Atajos matemáticos rápidos">
                ${QUICK_SYMBOLS.map((sym, sIdx) => `
                  <button type="button" class="keypad-chip" data-dp-sym-idx="${sIdx}" title="${escapeHtml(sym.title)}">${sym.label}</button>
                `).join('')}
              </div>
              <button
                type="button"
                class="btn btn-outline btn-sm exercise-vkb-toggle-btn ${showVkb ? 'active' : ''}"
                id="btn-dp-toggle-vkb"
                aria-expanded="${showVkb ? 'true' : 'false'}"
                title="Mostrar u ocultar el Teclado Matemático y Numérico de 6 categorías">
                ⌨️ ${showVkb ? 'Ocultar Teclado' : 'Teclado Matemático / Numérico'}
              </button>
            </div>

            <div class="dp-answer-input-area">
              <div
                id="dp-mf-mount"
                class="exercise-math-field-mount dp-mf-mount"
                data-initial-val="${escapeHtml(dpState.lastSubmittedRaw)}"
                data-placeholder="${escapeHtml(ex.placeholder || 'Escribe tu respuesta matemática...')}">
              </div>
              <button type="button" class="btn btn-primary dp-check-btn" id="btn-dp-check">✓ Comprobar Respuesta</button>
            </div>

            <div id="dp-vkb-mount" class="exercise-vkb-drawer ${showVkb ? 'is-open' : 'is-collapsed'}"></div>
            <button
              type="button"
              id="btn-dp-reopen-vkb"
              class="btn btn-outline dp-reopen-vkb-btn"
              ${showVkb ? 'hidden' : ''}
              title="Volver a mostrar el teclado matemático y numérico">
              ⌨️ Mostrar teclado matemático
            </button>

            <div class="dp-live-preview">
              <span class="preview-label">Tu respuesta interpretada:</span>
              <span id="dp-preview-math" class="preview-math">
                ${dpState.lastSubmittedRaw ? renderMathExpr(dpState.lastSubmittedRaw) : '<span class="preview-empty-hint">Usa el teclado o escribe arriba para ver la notación matemática...</span>'}
              </span>
            </div>
          ` : `
            ${renderFeedbackHtml()}
            <div class="dp-next-action-row">
              <button type="button" class="btn btn-primary dp-next-btn" id="btn-dp-next">
                ${canAdvance ? 'Siguiente ejercicio →' : 'Ver Resumen de Sesión 🏆'}
              </button>
            </div>
          `}
        </article>
      </div>
    `;
  }

  function renderSummaryHtml() {
    const total = Math.max(1, dpState.queue.length);
    const acc = Math.round((dpState.correctCount / total) * 100);
    const st = ns.Storage ? ns.Storage.getState() : {};
    const levelInfo = ns.Gamification ? ns.Gamification.getLevelInfo(st.xp || 0) : { level: 1, progressPct: 0 };
    const outOfHearts = dpState.heartMode && dpState.hearts <= 0;

    return `
      <section class="content-card dp-summary-card">
        <div class="dp-summary-badge">${outOfHearts ? '💪' : '🏆'}</div>
        <h1>${outOfHearts ? '¡Buen intento! Sigue practicando' : '¡Sesión Diaria Completada!'}</h1>
        <p class="theory-paragraph">
          ${outOfHearts
            ? 'Te quedaste sin corazones en Modo Reto, pero cada fallo ya se agregó a tu cola de Repaso Inteligente para dominarlo.'
            : 'Excelente constancia: tu XP, tu nivel y tus misiones diarias se han actualizado automáticamente.'}
        </p>

        <div class="dp-summary-metrics">
          <div class="dp-metric-box">
            <strong>+${dpState.totalXpEarned} XP</strong>
            <span>XP ganados</span>
          </div>
          <div class="dp-metric-box">
            <strong>${acc}%</strong>
            <span>Precisión (${dpState.correctCount}/${total})</span>
          </div>
          <div class="dp-metric-box">
            <strong>🔥 ×${dpState.sessionBestCombo}</strong>
            <span>Mejor combo</span>
          </div>
          <div class="dp-metric-box">
            <strong>Nivel ${levelInfo.level}</strong>
            <span>${levelInfo.progressPct}% hacia Nivel ${levelInfo.level + 1}</span>
          </div>
        </div>

        ${dpState.newlyUnlockedBadges.length ? `
          <div class="dp-new-badges-box">
            <strong>🏅 ¡Logros desbloqueados!</strong>
            <div class="dp-badges-chips">
              ${dpState.newlyUnlockedBadges.map((b) => `<span class="dp-badge-pill">${b.icon} ${escapeHtml(b.title)}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        <div class="dp-summary-actions">
          <button type="button" class="btn btn-primary" id="btn-dp-play-again">🔄 Otra ronda rápida</button>
          ${Array.isArray(st.mistakeQueue) && st.mistakeQueue.length ? `
            <button type="button" class="btn btn-outline" id="btn-dp-review-errors">🧠 Repasar errores (${st.mistakeQueue.length})</button>
          ` : ''}
          <button type="button" class="btn btn-outline" id="btn-dp-back-lobby">← Configurar nueva sesión</button>
        </div>
      </section>
    `;
  }

  function renderDailyPracticeView(container, preset = null) {
    if (!container) return;
    activeMathController = null;

    if (preset && typeof preset === 'object') {
      if (preset.mode) dpState.mode = preset.mode;
      if (preset.subjectId) dpState.subjectId = preset.subjectId;
      if (preset.topicId) dpState.topicId = preset.topicId;
      if (preset.difficulty) dpState.difficulty = preset.difficulty;
      if (preset.autoStart) {
        startSession(container, preset);
        return;
      }
    }

    if (dpState.phase === 'playing') {
      container.innerHTML = renderPlayingHtml();
      bindPlayingEvents(container);
    } else if (dpState.phase === 'summary') {
      container.innerHTML = renderSummaryHtml();
      bindSummaryEvents(container);
    } else {
      container.innerHTML = renderLobbyHtml();
      bindLobbyEvents(container);
    }
  }

  function renderMateriaFilterGridHtml(curriculum, topicGroups) {
    return `
      <div class="dp-filter-grid">
        <div class="ws-control-group">
          <label class="ws-control-label" for="dp-subject-select">Materia (${curriculum.length} disponibles)</label>
          <select id="dp-subject-select" class="ws-input-control">
            <option value="todos" ${dpState.subjectId === 'todos' ? 'selected' : ''}>Todas las materias (mixto)</option>
            ${curriculum.map((s) => `
              <option value="${s.id}" ${dpState.subjectId === s.id ? 'selected' : ''}>${escapeHtml(s.symbol)} ${escapeHtml(s.name)}</option>
            `).join('')}
          </select>
        </div>

        <div class="ws-control-group">
          <label class="ws-control-label" for="dp-topic-select">Tema específico</label>
          <select id="dp-topic-select" class="ws-input-control">
            <option value="todos" ${dpState.topicId === 'todos' ? 'selected' : ''}>Todos los temas de la materia</option>
            ${topicGroups.map((g) => (
              dpState.subjectId === 'todos'
                ? `<optgroup label="${escapeHtml(g.subject.name)}">${g.topics.map((t) => `<option value="${t.id}" ${dpState.topicId === t.id ? 'selected' : ''}>${escapeHtml(t.title)}</option>`).join('')}</optgroup>`
                : g.topics.map((t) => `<option value="${t.id}" ${dpState.topicId === t.id ? 'selected' : ''}>${escapeHtml(t.title)}</option>`).join('')
            )).join('')}
          </select>
        </div>
      </div>
    `;
  }

  function syncLobbyControls(container, rebuildFilters = false) {
    const curriculum = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const matchingCount = ns.Gamification && typeof ns.Gamification.countMatchingPracticeExercises === 'function'
      ? ns.Gamification.countMatchingPracticeExercises(curriculum, {
          subjectId: dpState.mode === 'errores' ? 'todos' : dpState.subjectId,
          topicId: dpState.mode === 'errores' ? 'todos' : dpState.topicId,
          difficulty: dpState.difficulty,
          styleFilter: dpState.styleFilter
        })
      : 0;

    const heroInfo = container.querySelector('.dp-start-hero-info');
    if (heroInfo) {
      const strongEl = heroInfo.querySelector('strong');
      const spanEl = heroInfo.querySelector('span');
      if (strongEl) {
        strongEl.textContent = dpState.mode === 'errores' ? 'Repaso de errores' : dpState.mode === 'materia' ? 'Práctica enfocada' : 'Sesión rápida de hoy';
      }
      if (spanEl) {
        spanEl.textContent = `${dpState.sessionLength} reactivos (~${Math.max(2, Math.round(dpState.sessionLength * 0.6))} min) · ${matchingCount} disponibles`;
      }
    }

    container.querySelectorAll('[data-dp-mode]').forEach((btn) => {
      const active = btn.getAttribute('data-dp-mode') === dpState.mode;
      btn.classList.toggle('active', active);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      const badge = btn.querySelector('.dp-mode-badge');
      if (badge) badge.textContent = active ? 'Seleccionado ✓' : 'Elegir →';
    });

    if (rebuildFilters) {
      const slot = container.querySelector('#dp-filter-slot');
      if (slot) {
        slot.innerHTML = dpState.mode === 'materia'
          ? renderMateriaFilterGridHtml(curriculum, getTopicsForSelectedSubject(curriculum))
          : '';
      }
    } else {
      const subjSel = container.querySelector('#dp-subject-select');
      const topicSel = container.querySelector('#dp-topic-select');
      if (subjSel && subjSel.value !== dpState.subjectId) subjSel.value = dpState.subjectId;
      if (topicSel && topicSel.value !== dpState.topicId) topicSel.value = dpState.topicId;
    }

    container.querySelectorAll('[data-dp-preset]').forEach((btn) => {
      const p = QUICK_TOPIC_PRESETS.find((x) => x.id === btn.getAttribute('data-dp-preset'));
      const isActive = p && (
        (p.id === 'mixto' && dpState.mode === 'mixto' && dpState.subjectId === 'todos' && dpState.topicId === 'todos') ||
        (p.id !== 'mixto' && dpState.mode !== 'errores' && dpState.subjectId === p.subjectId && dpState.topicId === p.topicId)
      );
      btn.classList.toggle('active', Boolean(isActive));
      btn.classList.toggle('is-active', Boolean(isActive));
    });

    container.querySelectorAll('[data-dp-diff]').forEach((btn) => {
      const active = btn.getAttribute('data-dp-diff') === dpState.difficulty;
      btn.classList.toggle('active', active);
      btn.classList.toggle('is-active', active);
    });
    container.querySelectorAll('[data-dp-style]').forEach((btn) => {
      const active = btn.getAttribute('data-dp-style') === dpState.styleFilter;
      btn.classList.toggle('active', active);
      btn.classList.toggle('is-active', active);
    });
    container.querySelectorAll('[data-dp-hearts]').forEach((btn) => {
      const active = (btn.getAttribute('data-dp-hearts') === 'true') === dpState.heartMode;
      btn.classList.toggle('active', active);
      btn.classList.toggle('is-active', active);
    });
    container.querySelectorAll('[data-dp-len]').forEach((btn) => {
      const active = (Number(btn.getAttribute('data-dp-len')) || 5) === dpState.sessionLength;
      btn.classList.toggle('active', active);
      btn.classList.toggle('is-active', active);
    });
    const advSub = container.querySelector('.dp-advanced-summary-text small');
    if (advSub) {
      advSub.textContent = `Atajos de tema, dificultad, estilo y cantidad (${dpState.sessionLength})`;
    }
  }

  function bindLobbyEvents(container) {
    const ws = container.querySelector('.dp-workspace');
    if (!ws) return;

    ws.addEventListener('click', (ev) => {
      const spacedBtn = ev.target.closest('[data-dp-spaced-subj]');
      if (spacedBtn) {
        haptic('confirm');
        startSession(container, {
          mode: 'materia',
          subjectId: spacedBtn.getAttribute('data-dp-spaced-subj'),
          topicId: spacedBtn.getAttribute('data-dp-spaced-topic')
        });
        return;
      }

      if (ev.target.closest('#btn-dp-start')) {
        haptic('confirm');
        startSession(container);
        return;
      }

      const presetBtn = ev.target.closest('[data-dp-preset]');
      if (presetBtn) {
        haptic('light');
        const id = presetBtn.getAttribute('data-dp-preset');
        const p = QUICK_TOPIC_PRESETS.find((x) => x.id === id);
        if (!p) return;
        const modeChanged = dpState.mode !== p.mode || dpState.subjectId !== p.subjectId;
        dpState.mode = p.mode;
        dpState.subjectId = p.subjectId;
        dpState.topicId = p.topicId;
        syncLobbyControls(container, modeChanged);
        return;
      }

      const modeBtn = ev.target.closest('[data-dp-mode]');
      if (modeBtn) {
        haptic('light');
        const nextMode = modeBtn.getAttribute('data-dp-mode') || 'mixto';
        const modeChanged = dpState.mode !== nextMode;
        dpState.mode = nextMode;
        if (dpState.mode === 'mixto') {
          dpState.subjectId = 'todos';
          dpState.topicId = 'todos';
        }
        syncLobbyControls(container, modeChanged);
        return;
      }

      const diffBtn = ev.target.closest('[data-dp-diff]');
      if (diffBtn) {
        haptic('light');
        dpState.difficulty = diffBtn.getAttribute('data-dp-diff') || 'todas';
        syncLobbyControls(container, false);
        return;
      }

      const styleBtn = ev.target.closest('[data-dp-style]');
      if (styleBtn) {
        haptic('light');
        dpState.styleFilter = styleBtn.getAttribute('data-dp-style') || 'todos';
        syncLobbyControls(container, false);
        return;
      }

      const heartsBtn = ev.target.closest('[data-dp-hearts]');
      if (heartsBtn) {
        haptic('light');
        dpState.heartMode = heartsBtn.getAttribute('data-dp-hearts') === 'true';
        syncLobbyControls(container, false);
        return;
      }

      const lenBtn = ev.target.closest('[data-dp-len]');
      if (lenBtn) {
        haptic('light');
        dpState.sessionLength = Number(lenBtn.getAttribute('data-dp-len')) || 5;
        syncLobbyControls(container, false);
      }
    });

    ws.addEventListener('change', (ev) => {
      if (ev.target && ev.target.id === 'dp-subject-select') {
        dpState.subjectId = ev.target.value;
        dpState.topicId = 'todos';
        if (dpState.subjectId !== 'todos') dpState.mode = 'materia';
        syncLobbyControls(container, true);
      } else if (ev.target && ev.target.id === 'dp-topic-select') {
        const nextTopicId = ev.target.value;
        dpState.topicId = nextTopicId;
        let subjChanged = false;
        if (nextTopicId !== 'todos') {
          dpState.mode = 'materia';
          const curriculum = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
          const owner = curriculum.find((s) => (s.topics || []).some((t) => t.id === nextTopicId));
          if (owner && dpState.subjectId !== owner.id) {
            dpState.subjectId = owner.id;
            subjChanged = true;
          }
        }
        syncLobbyControls(container, subjChanged);
      }
    });

    container.querySelector('#dp-advanced')?.addEventListener('toggle', (e) => { dpState.advOpen = e.currentTarget.open; });
    container.querySelector('#dp-badges-details')?.addEventListener('toggle', (e) => { dpState.badgesOpen = e.currentTarget.open; });
  }

  function getCurrentStudentAnswer(container) {
    if (activeMathController && typeof activeMathController.getCasValue === 'function') {
      return String(activeMathController.getCasValue() || '').trim();
    }
    const fallback = container.querySelector('#dp-answer-input');
    return fallback ? String(fallback.value || '').trim() : '';
  }

  function bindPlayingEvents(container) {
    container.querySelector('#btn-dp-scratchpad')?.addEventListener('click', () => {
      const item = dpState.queue[dpState.currentIndex];
      haptic('light');
      ns.Scratchpad?.open?.({
        title: item ? `${item.subjectName} · ${item.topicTitle}` : 'Práctica Diaria',
        promptHtml: item && item.exercise ? rich(item.exercise.statement) : ''
      });
    });
    const mountEl = container.querySelector('#dp-mf-mount');
    const prevEl = container.querySelector('#dp-preview-math');
    const vkbDrawer = container.querySelector('#dp-vkb-mount');

    if (mountEl && !dpState.answeredCurrent) {
      if (ns.MathInput && typeof ns.MathInput.createMathFieldController === 'function') {
        const ctrl = ns.MathInput.createMathFieldController(mountEl, {
          id: 'dp-mf-field',
          fallbackInputId: 'dp-answer-input',
          initialCasValue: dpState.lastSubmittedRaw || '',
          placeholder: mountEl.getAttribute('data-placeholder') || 'Escribe tu respuesta matemática...',
          compact: true,
          hideNativeToggle: true,
          disableNativeKeyboard: true,
          ariaLabel: 'Respuesta matemática de Práctica Diaria',
          onSubmit: () => container.querySelector('#btn-dp-check')?.click(),
          onChange: (casVal) => {
            if (!prevEl) return;
            const trimmed = String(casVal || '').trim();
            prevEl.innerHTML = trimmed
              ? renderMathExpr(trimmed)
              : '<span class="preview-empty-hint">Usa el teclado o escribe arriba para ver la notación matemática...</span>';
          }
        });
        activeMathController = ctrl;
        mountEl._mathController = ctrl;

        const setVkbOpen = (open) => {
          if (!vkbDrawer) return;
          dpState.showKeyboard = Boolean(open);
          vkbDrawer.classList.toggle('is-open', dpState.showKeyboard);
          vkbDrawer.classList.toggle('is-collapsed', !dpState.showKeyboard);
          const toggleBtn = container.querySelector('#btn-dp-toggle-vkb');
          if (toggleBtn) {
            toggleBtn.classList.toggle('active', dpState.showKeyboard);
            toggleBtn.setAttribute('aria-expanded', dpState.showKeyboard ? 'true' : 'false');
            toggleBtn.innerHTML = `⌨️ ${dpState.showKeyboard ? 'Ocultar Teclado' : 'Mostrar Teclado Matemático'}`;
          }
          const reopenBtn = container.querySelector('#btn-dp-reopen-vkb');
          if (reopenBtn) {
            reopenBtn.hidden = dpState.showKeyboard;
          }
          if (dpState.showKeyboard && activeMathController) {
            try { activeMathController.focus(); } catch (_) {}
          }
        };

        if (vkbDrawer && typeof ns.MathInput.renderVisualKeyboard === 'function') {
          ns.MathInput.renderVisualKeyboard(vkbDrawer, () => ctrl, {
            collapsible: true,
            initialCategory: 'basicas',
            title: '⌨️ Teclado Matemático y Numérico (6 Categorías)',
            onClose: () => {
              haptic('light');
              setVkbOpen(false);
            }
          });
        }
        mountEl.addEventListener('pointerdown', () => {
          if (!dpState.showKeyboard) setVkbOpen(true);
        });
        container._dpSetVkbOpen = setVkbOpen;
        try { ctrl.focus(); } catch (_) {}
      } else {
        mountEl.innerHTML = `<input type="text" id="dp-answer-input" class="ws-input-control dp-answer-input" placeholder="${escapeHtml(mountEl.getAttribute('data-placeholder') || 'Escribe tu respuesta...')}" autocomplete="off" spellcheck="false" />`;
        const inp = mountEl.querySelector('#dp-answer-input');
        inp?.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            container.querySelector('#btn-dp-check')?.click();
          }
        });
        inp?.focus();
      }
    }

    container.querySelector('#btn-dp-toggle-vkb')?.addEventListener('mousedown', (ev) => ev.preventDefault());
    container.querySelector('#btn-dp-toggle-vkb')?.addEventListener('click', () => {
      haptic('light');
      if (typeof container._dpSetVkbOpen === 'function') {
        container._dpSetVkbOpen(!dpState.showKeyboard);
      }
    });
    container.querySelector('#btn-dp-reopen-vkb')?.addEventListener('mousedown', (ev) => ev.preventDefault());
    container.querySelector('#btn-dp-reopen-vkb')?.addEventListener('click', () => {
      haptic('confirm');
      if (typeof container._dpSetVkbOpen === 'function') {
        container._dpSetVkbOpen(true);
      }
    });

    container.querySelectorAll('[data-dp-sym-idx]').forEach((btn) => {
      btn.addEventListener('mousedown', (ev) => ev.preventDefault());
      btn.addEventListener('click', () => {
        const sIdx = Number(btn.getAttribute('data-dp-sym-idx'));
        const sym = QUICK_SYMBOLS[sIdx];
        if (!sym) return;
        if (activeMathController && typeof activeMathController.insertTemplate === 'function') {
          activeMathController.insertTemplate({
            latexTemplate: sym.latexTemplate,
            fallbackSnippet: sym.val,
            cursorOffset: sym.cursorOffset
          });
          return;
        }
        const inp = container.querySelector('#dp-answer-input');
        if (inp) {
          inp.value += sym.val;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.focus();
        }
      });
    });

    container.querySelector('#btn-dp-check')?.addEventListener('click', () => {
      const item = dpState.queue[dpState.currentIndex];
      if (!item) return;
      const val = getCurrentStudentAnswer(container);
      if (!val) return;
      const ex = item.exercise;
      const check = ns.MathParser.checkStudentAnswer(val, ex.answer, ex.alternatives, ex);

      dpState.lastSubmittedRaw = val;
      dpState.answeredCurrent = true;
      dpState.showCorrectSteps = false;

      if (check.isCorrect) {
        dpState.lastLostHeart = false;
        dpState.sessionCombo += 1;
        dpState.sessionBestCombo = Math.max(dpState.sessionBestCombo, dpState.sessionCombo);
        dpState.correctCount += 1;
        if (item.subjectId && !dpState.sessionSubjectIds.includes(item.subjectId)) {
          dpState.sessionSubjectIds.push(item.subjectId);
        }
        haptic('correct');
        const award = ns.Storage && typeof ns.Storage.recordQuickPracticeAnswer === 'function'
          ? ns.Storage.recordQuickPracticeAnswer({
              exerciseId: ex.id,
              isCorrect: true,
              level: ex.level,
              style: ex.style,
              subjectId: item.subjectId,
              topicId: item.topicId,
              topicTitle: item.topicTitle,
              challengeHeartBonus: dpState.heartMode
            })
          : { xpEarned: 15, breakdownText: 'Acierto rápido', newlyUnlockedBadges: [] };
        dpState.totalXpEarned += award.xpEarned || 0;
        if (Array.isArray(award.newlyUnlockedBadges) && award.newlyUnlockedBadges.length) {
          for (const b of award.newlyUnlockedBadges) {
            if (b && !dpState.newlyUnlockedBadges.some((x) => x.id === b.id)) {
              dpState.newlyUnlockedBadges.push(b);
            }
          }
        }
        dpState.lastFeedback = {
          isCorrect: true,
          message: check.message || 'Respuesta equivalente verificada.',
          xpEarned: award.xpEarned || 0,
          xpBreakdown: award.breakdownText || '',
          solutionSteps: ex.solutionSteps || [],
          answer: ex.answer,
          submitted: val
        };
      } else {
        dpState.sessionCombo = 0;
        if (dpState.heartMode) {
          dpState.hearts = Math.max(0, dpState.hearts - 1);
          dpState.lastLostHeart = true;
        } else {
          dpState.lastLostHeart = false;
        }
        haptic('incorrect');
        if (ns.Storage && typeof ns.Storage.recordQuickPracticeAnswer === 'function') {
          ns.Storage.recordQuickPracticeAnswer({ exerciseId: ex.id, isCorrect: false });
        }
        dpState.lastFeedback = {
          isCorrect: false,
          message: check.message || 'No coincide con el resultado exacto. Revisa el procedimiento formal.',
          solutionSteps: ex.solutionSteps || [],
          answer: ex.answer,
          submitted: val
        };
      }

      if (typeof ns.refreshGlobalHeaderStats === 'function') ns.refreshGlobalHeaderStats();
      renderDailyPracticeView(container);
    });

    container.querySelector('#btn-dp-toggle-steps')?.addEventListener('click', () => {
      haptic('light');
      dpState.showCorrectSteps = !dpState.showCorrectSteps;
      renderDailyPracticeView(container);
    });

    container.querySelector('#btn-dp-next')?.addEventListener('click', () => {
      haptic('light');
      const finishedByHearts = dpState.heartMode && dpState.hearts <= 0;
      if (finishedByHearts || dpState.currentIndex + 1 >= dpState.queue.length) {
        if (ns.Storage && typeof ns.Storage.recordQuickSessionCompleted === 'function') {
          const res = ns.Storage.recordQuickSessionCompleted({
            correct: dpState.correctCount,
            total: dpState.queue.length,
            bestCombo: dpState.sessionBestCombo,
            heartMode: dpState.heartMode,
            survived: !finishedByHearts
          });
          dpState.totalXpEarned += res.bonusXp || 0;
          if (Array.isArray(res.newlyUnlockedBadges) && res.newlyUnlockedBadges.length) {
            for (const b of res.newlyUnlockedBadges) {
              if (b && !dpState.newlyUnlockedBadges.some((x) => x.id === b.id)) {
                dpState.newlyUnlockedBadges.push(b);
              }
            }
          }
        }
        if (ns.Gamification && typeof ns.Gamification.recordDailyPracticeSessionMeta === 'function') {
          const metaRes = ns.Gamification.recordDailyPracticeSessionMeta({
            mode: dpState.mode,
            correct: dpState.correctCount,
            total: dpState.queue.length,
            survived: !finishedByHearts,
            subjectIds: dpState.sessionSubjectIds
          });
          if (Array.isArray(metaRes.newlyUnlockedBadges) && metaRes.newlyUnlockedBadges.length) {
            for (const b of metaRes.newlyUnlockedBadges) {
              if (b && !dpState.newlyUnlockedBadges.some((x) => x.id === b.id)) {
                dpState.newlyUnlockedBadges.push(b);
              }
            }
          }
        }
        if (typeof ns.refreshGlobalHeaderStats === 'function') ns.refreshGlobalHeaderStats();
        haptic('achievement');
        dpState.phase = 'summary';
      } else {
        dpState.currentIndex += 1;
        dpState.answeredCurrent = false;
        dpState.lastLostHeart = false;
        dpState.lastSubmittedRaw = '';
        dpState.lastFeedback = null;
        dpState.showCorrectSteps = false;
      }
      renderDailyPracticeView(container);
    });

    container.querySelector('#btn-dp-exit')?.addEventListener('click', () => {
      dpState.phase = 'lobby';
      renderDailyPracticeView(container);
    });
  }

  function bindSummaryEvents(container) {
    container.querySelector('#btn-dp-play-again')?.addEventListener('click', () => {
      haptic('confirm');
      startSession(container);
    });
    container.querySelector('#btn-dp-review-errors')?.addEventListener('click', () => {
      haptic('confirm');
      startSession(container, { mode: 'errores' });
    });
    container.querySelector('#btn-dp-back-lobby')?.addEventListener('click', () => {
      haptic('light');
      dpState.phase = 'lobby';
      renderDailyPracticeView(container);
    });
  }

  ns.DailyPracticeTool = {
    state: dpState,
    QUICK_TOPIC_PRESETS,
    renderDailyPracticeView,
    startSession
  };
})(window.MatInteractiva);
