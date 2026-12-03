/* ==========================================================================
   MATETIC - Herramienta: Práctica Diaria Rápida (Dinámica tipo Duolingo)
   Archivo: js/tools/daily-practice.js
   Sesiones breves (5–8 reactivos) con barra de progreso superior, combos,
   vidas opcionales (Modo Reto 5 corazones vs Modo Libre ∞), repaso inteligente
   de errores y pantalla de celebración con desglose avanzado de XP.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const dpState = {
    phase: 'lobby',        // 'lobby' | 'playing' | 'summary'
    mode: 'mixto',         // 'mixto' | 'errores' | 'materia'
    subjectId: 'todos',
    heartMode: true,       // true = Modo Reto (5 corazones + bono x1.25), false = Modo Libre
    sessionLength: 5,      // 5 | 8
    queue: [],
    currentIndex: 0,
    hearts: 5,
    maxHearts: 5,
    sessionCombo: 0,
    sessionBestCombo: 0,
    correctCount: 0,
    totalXpEarned: 0,
    lastFeedback: null,    // { isCorrect, message, xpBreakdown, solutionSteps, answer }
    answeredCurrent: false,
    newlyUnlockedBadges: []
  };

  function rich(text) {
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(String(text || ''));
    }
    return String(text || '');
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

  function startSession(container, opts = {}) {
    if (opts.mode) dpState.mode = opts.mode;
    if (opts.subjectId) dpState.subjectId = opts.subjectId;
    if (typeof opts.heartMode === 'boolean') dpState.heartMode = opts.heartMode;

    const curriculum = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const st = ns.Storage ? ns.Storage.getState() : {};
    const queue = ns.Gamification
      ? ns.Gamification.buildDailyPracticeQueue(curriculum, st, {
          mode: dpState.mode,
          subjectId: dpState.subjectId,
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
    dpState.lastFeedback = null;
    dpState.answeredCurrent = false;
    dpState.newlyUnlockedBadges = [];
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
    const levelInfo = ns.Gamification ? ns.Gamification.getLevelInfo(st.xp || 0) : { level: 1, progressPct: 0, xpToNext: 60 };
    const missions = ns.Gamification ? ns.Gamification.getDailyMissions(todayKey, st) : [];

    return `
      <div class="dp-workspace">
        <section class="subject-header-card dp-hero-card">
          <div class="subject-header-top">
            <div class="subject-header-title-wrap">
              <div class="subject-header-symbol" style="background: linear-gradient(135deg, #059669, #10B981);">🔥</div>
              <div>
                <h1 class="subject-header-title">Práctica Diaria Rápida (Modo Duolingo)</h1>
                <p class="subject-header-desc">
                  Sesiones enfocadas de 3 a 5 minutos con barra de progreso, combos multiplicadores de XP,
                  repaso inteligente de errores y misiones diarias.
                </p>
              </div>
            </div>
            <div class="dp-hero-stats-pills">
              <span class="dp-stat-chip is-streak">🔥 ${st.streakDays || 1} ${(st.streakDays || 1) === 1 ? 'día' : 'días'}</span>
              <span class="dp-stat-chip is-shield" title="Protectores de racha disponibles">🛡️ ×${st.streakFreezes ?? 1}</span>
              <span class="dp-stat-chip is-level">⭐ Nivel ${levelInfo.level}</span>
            </div>
          </div>

          <div class="dp-goal-strip">
            <div class="dp-goal-strip-head">
              <span>🎯 Meta diaria: <strong>${xpToday} / ${goalXp} XP</strong> (${goalPct}%)</span>
              <span>Nivel ${levelInfo.level} · Faltan ${levelInfo.xpToNext} XP para Nivel ${levelInfo.level + 1}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${goalPct}%"></div>
            </div>
          </div>
        </section>

        <section class="content-card dp-config-card">
          <h2>1. Elige tu modalidad de entrenamiento</h2>
          <div class="dp-mode-grid" role="group" aria-label="Modalidad de práctica diaria">
            <button type="button" class="dp-mode-card ${dpState.mode === 'mixto' ? 'active' : ''}" data-dp-mode="mixto">
              <span class="dp-mode-icon">⚡</span>
              <strong>Reto Diario Mixto</strong>
              <span>Mezcla inteligente de temas directos y aplicados adaptados a tu avance.</span>
            </button>
            <button type="button" class="dp-mode-card ${dpState.mode === 'errores' ? 'active' : ''}" data-dp-mode="errores">
              <span class="dp-mode-icon">🧠</span>
              <strong>Repaso de Errores (${mistakesCount})</strong>
              <span>Refuerza los ejercicios donde fallaste previamente (repetición espaciada).</span>
            </button>
            <button type="button" class="dp-mode-card ${dpState.mode === 'materia' ? 'active' : ''}" data-dp-mode="materia">
              <span class="dp-mode-icon">📚</span>
              <strong>Entrenamiento por Materia</strong>
              <span>Enfoca tu ronda rápida en una sola de las ${curriculum.length} materias.</span>
            </button>
          </div>

          ${dpState.mode === 'materia' ? `
            <div class="dp-subject-picker">
              <label class="ws-control-label" for="dp-subject-select">Materia a entrenar:</label>
              <select id="dp-subject-select" class="ws-input-control">
                <option value="todos" ${dpState.subjectId === 'todos' ? 'selected' : ''}>Todas las materias</option>
                ${curriculum.map((s) => `
                  <option value="${s.id}" ${dpState.subjectId === s.id ? 'selected' : ''}>${escapeHtml(s.symbol)} ${escapeHtml(s.name)}</option>
                `).join('')}
              </select>
            </div>
          ` : ''}

          <div class="dp-options-row">
            <div class="ws-control-group">
              <span class="ws-control-label">2. Presión y bonificación</span>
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
              <span class="ws-control-label">3. Duración de la ronda</span>
              <div class="ws-density-pills" role="group" aria-label="Cantidad de reactivos">
                <button type="button" class="ws-pill-btn ${dpState.sessionLength === 5 ? 'active' : ''}" data-dp-len="5">5 reactivos (~3 min)</button>
                <button type="button" class="ws-pill-btn ${dpState.sessionLength === 8 ? 'active' : ''}" data-dp-len="8">8 reactivos (~5 min)</button>
              </div>
            </div>
          </div>

          <div class="dp-start-row">
            <button type="button" class="btn btn-primary dp-start-btn" id="btn-dp-start">
              🚀 Comenzar Sesión Ahora →
            </button>
          </div>
        </section>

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
    `;
  }

  function renderPlayingHtml() {
    const item = dpState.queue[dpState.currentIndex];
    if (!item) return renderSummaryHtml();
    const ex = item.exercise;
    const total = dpState.queue.length;
    const progressPct = Math.round(((dpState.currentIndex + (dpState.answeredCurrent ? 1 : 0)) / total) * 100);
    const mult = ns.Gamification ? ns.Gamification.getComboMultiplier(dpState.sessionCombo) : 1;

    const quickKeys = [
      { label: 'a/b', val: '()/()' },
      { label: '√', val: 'sqrt()' },
      { label: 'x²', val: '^2' },
      { label: 'x³', val: '^3' },
      { label: 'x', val: 'x' },
      { label: 'π', val: 'pi' },
      { label: 'eˣ', val: 'exp()' },
      { label: 'ln', val: 'ln()' },
      { label: '−', val: '-' },
      { label: '+', val: '+' }
    ];

    const heartsStr = dpState.heartMode
      ? Array.from({ length: dpState.maxHearts }, (_, i) => (i < dpState.hearts ? '❤️' : '🤍')).join('')
      : '∞ Modo Libre';

    return `
      <div class="dp-session-shell">
        <header class="dp-session-topbar content-card">
          <button type="button" class="btn btn-outline btn-sm" id="btn-dp-exit">✕ Salir</button>
          <div class="dp-session-progress-wrap">
            <div class="progress-track dp-progress-track">
              <div class="progress-fill dp-progress-fill" style="width:${progressPct}%"></div>
            </div>
            <span class="dp-step-counter">${dpState.currentIndex + 1} / ${total}</span>
          </div>
          <div class="dp-session-status-badges">
            ${dpState.sessionCombo >= 2 ? `<span class="dp-combo-pill">🔥 Combo ×${dpState.sessionCombo}${mult > 1 ? ` (${mult}x XP)` : ''}</span>` : ''}
            <span class="dp-hearts-pill" aria-label="Vidas restantes">${heartsStr}</span>
          </div>
        </header>

        <article class="content-card dp-question-card">
          <div class="dp-question-meta">
            <span class="badge-level ${ex.level}">${escapeHtml(ex.level)}</span>
            <span class="badge-level ${ex.style === 'directo' ? 'directo' : 'aplicado'}">${ex.style === 'directo' ? '∑ Directo' : '🌍 Aplicado'}</span>
            <span class="dp-topic-pill">${escapeHtml(item.subjectSymbol)} ${escapeHtml(item.subjectName)} · ${escapeHtml(item.topicTitle)}</span>
          </div>

          <div class="dp-question-statement">${rich(ex.statement)}</div>

          <div class="dp-quick-keys" aria-label="Atajos matemáticos rápidos">
            ${quickKeys.map((k) => `
              <button type="button" class="keypad-chip" data-dp-key="${escapeHtml(k.val)}" ${dpState.answeredCurrent ? 'disabled' : ''}>${k.label}</button>
            `).join('')}
          </div>

          <div class="dp-input-row">
            <input
              type="text"
              id="dp-answer-input"
              class="ws-input-control dp-answer-input"
              placeholder="${escapeHtml(ex.placeholder || 'Escribe tu respuesta matemática...')}"
              autocomplete="off"
              spellcheck="false"
              ${dpState.answeredCurrent ? 'disabled' : ''} />
            ${!dpState.answeredCurrent ? `
              <button type="button" class="btn btn-primary" id="btn-dp-check">✓ Comprobar</button>
            ` : `
              <button type="button" class="btn btn-primary" id="btn-dp-next">
                ${dpState.currentIndex + 1 < total && (!dpState.heartMode || dpState.hearts > 0) ? 'Siguiente →' : 'Ver Resumen 🏆'}
              </button>
            `}
          </div>

          <div class="dp-live-preview">
            <span class="preview-label">Vista previa:</span>
            <span id="dp-preview-math" class="preview-math"><span class="preview-empty-hint">Escribe tu respuesta para ver la notación matemática...</span></span>
          </div>

          ${dpState.lastFeedback ? `
            <div class="feedback-banner ${dpState.lastFeedback.isCorrect ? 'success' : 'error'} dp-feedback-box">
              <div class="feedback-stack">
                <strong>${dpState.lastFeedback.isCorrect ? '🎉 ¡Correcto!' : '💡 Revisa este paso'}</strong>
                <div>${rich(dpState.lastFeedback.message)}</div>
                ${dpState.lastFeedback.xpBreakdown ? `<div class="dp-xp-breakdown">✨ +${dpState.lastFeedback.xpEarned} XP · ${escapeHtml(dpState.lastFeedback.xpBreakdown)}</div>` : ''}
                ${!dpState.lastFeedback.isCorrect ? `
                  <div class="dp-solution-reveal">
                    <strong>Resolución formal:</strong>
                    <ol>
                      ${(dpState.lastFeedback.solutionSteps || []).map((s) => `<li>${rich(s)}</li>`).join('')}
                    </ol>
                    <div><strong>∴ Respuesta esperada:</strong> ${ns.MathRenderer ? ns.MathRenderer.renderUserExpression(dpState.lastFeedback.answer) : escapeHtml(dpState.lastFeedback.answer)}</div>
                  </div>
                ` : ''}
              </div>
            </div>
          ` : ''}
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
          <button type="button" class="btn btn-outline" id="btn-dp-back-lobby">← Configurar nueva sesión</button>
        </div>
      </section>
    `;
  }

  function renderDailyPracticeView(container, preset = null) {
    if (!container) return;
    if (preset && typeof preset === 'object') {
      if (preset.mode) dpState.mode = preset.mode;
      if (preset.subjectId) dpState.subjectId = preset.subjectId;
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

  function bindLobbyEvents(container) {
    container.querySelectorAll('[data-dp-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        dpState.mode = btn.getAttribute('data-dp-mode') || 'mixto';
        renderDailyPracticeView(container);
      });
    });

    container.querySelector('#dp-subject-select')?.addEventListener('change', (ev) => {
      dpState.subjectId = ev.target.value;
    });

    container.querySelectorAll('[data-dp-hearts]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        dpState.heartMode = btn.getAttribute('data-dp-hearts') === 'true';
        renderDailyPracticeView(container);
      });
    });

    container.querySelectorAll('[data-dp-len]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        dpState.sessionLength = Number(btn.getAttribute('data-dp-len')) || 5;
        renderDailyPracticeView(container);
      });
    });

    container.querySelector('#btn-dp-start')?.addEventListener('click', () => {
      haptic('confirm');
      startSession(container);
    });
  }

  function bindPlayingEvents(container) {
    const inp = container.querySelector('#dp-answer-input');
    const prevEl = container.querySelector('#dp-preview-math');
    if (inp && !dpState.answeredCurrent) {
      inp.focus();
      inp.addEventListener('input', () => {
        if (!prevEl || !ns.MathRenderer) return;
        const v = inp.value.trim();
        prevEl.innerHTML = v
          ? ns.MathRenderer.renderUserExpression(v)
          : '<span class="preview-empty-hint">Escribe tu respuesta para ver la notación matemática...</span>';
      });
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          container.querySelector('#btn-dp-check')?.click();
        }
      });
    }

    container.querySelectorAll('[data-dp-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!inp || inp.disabled) return;
        const snippet = btn.getAttribute('data-dp-key') || '';
        const start = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, start) + snippet + inp.value.slice(end);
        const nextPos = snippet.endsWith('()') ? start + snippet.length - 1 : start + snippet.length;
        inp.focus();
        try { inp.setSelectionRange(nextPos, nextPos); } catch (_) {}
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });

    container.querySelector('#btn-dp-check')?.addEventListener('click', () => {
      const item = dpState.queue[dpState.currentIndex];
      if (!item || !inp) return;
      const val = inp.value.trim();
      if (!val) return;
      const ex = item.exercise;
      const check = ns.MathParser.checkStudentAnswer(val, ex.answer, ex.alternatives, ex);

      dpState.answeredCurrent = true;
      if (check.isCorrect) {
        dpState.sessionCombo += 1;
        dpState.sessionBestCombo = Math.max(dpState.sessionBestCombo, dpState.sessionCombo);
        dpState.correctCount += 1;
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
          dpState.newlyUnlockedBadges.push(...award.newlyUnlockedBadges);
        }
        dpState.lastFeedback = {
          isCorrect: true,
          message: check.message || 'Respuesta equivalente verificada.',
          xpEarned: award.xpEarned || 0,
          xpBreakdown: award.breakdownText || ''
        };
      } else {
        dpState.sessionCombo = 0;
        if (dpState.heartMode) dpState.hearts = Math.max(0, dpState.hearts - 1);
        haptic('incorrect');
        if (ns.Storage && typeof ns.Storage.recordQuickPracticeAnswer === 'function') {
          ns.Storage.recordQuickPracticeAnswer({ exerciseId: ex.id, isCorrect: false });
        }
        dpState.lastFeedback = {
          isCorrect: false,
          message: check.message || 'No coincide con el resultado exacto. Revisa el procedimiento formal.',
          solutionSteps: ex.solutionSteps || [],
          answer: ex.answer
        };
      }

      if (typeof ns.refreshGlobalHeaderStats === 'function') ns.refreshGlobalHeaderStats();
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
            dpState.newlyUnlockedBadges.push(...res.newlyUnlockedBadges);
          }
        }
        if (typeof ns.refreshGlobalHeaderStats === 'function') ns.refreshGlobalHeaderStats();
        haptic('achievement');
        dpState.phase = 'summary';
      } else {
        dpState.currentIndex += 1;
        dpState.answeredCurrent = false;
        dpState.lastFeedback = null;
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
    container.querySelector('#btn-dp-back-lobby')?.addEventListener('click', () => {
      haptic('light');
      dpState.phase = 'lobby';
      renderDailyPracticeView(container);
    });
  }

  ns.DailyPracticeTool = {
    state: dpState,
    renderDailyPracticeView,
    startSession
  };
})(window.MatInteractiva);
