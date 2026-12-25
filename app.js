// =========================================================
// JEOPARDY POSADINNTEC — Motor del Juego, Editor y Final
// =========================================================

const STORAGE_KEY = "jeopardy_posadinntec_data_v9";

const TEAM_EMOJIS = ["☀️", "⚡", "🎅", "🦌", "🎄", "🌮", "🔥", "🦊", "🦁", "🚀", "🍺", "🎉"];
const DEFAULT_TEAM_NAMES = [
  "Daravisitantes",
  "Inttecompas"
];

// Estado global
const state = {
  gameData: loadGameData(),
  teams: [],
  activeTeamIndex: 0,
  usedTiles: new Set(), // "catIndex-qIndex"
  defaultTimerSeconds: 25,
  currentQuestion: null, // { catIndex, qIndex, value, isChallenge, attemptedWrong: Set }
  timer: {
    remaining: 25,
    total: 25,
    interval: null,
    running: false,
    suspensePlaying: false
  },
  final: {
    wagers: [], // number[]
    results: [], // ('correct' | 'wrong' | null)[]
    timerInterval: null,
    remaining: 30
  },
  editor: {
    draft: null,
    activeTab: 0 // 0..4 categories, 'final' for Final Jeopardy
  }
};

// -------------------- UTILIDADES --------------------
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadGameData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.categories) && parsed.finalJeopardy) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("No se pudo leer localStorage, usando datos por defecto.", e);
  }
  return deepClone(DEFAULT_GAME_DATA);
}

function saveGameData(data) {
  state.gameData = deepClone(data);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.gameData));
  } catch (e) {
    console.warn("No se pudo guardar en localStorage.", e);
  }
}

function formatMoney(val) {
  return val < 0 ? `-$${Math.abs(val)}` : `$${val}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// -------------------- INICIALIZACIÓN --------------------
function init() {
  setTeamCount(2);
  bindSetupEvents();
  bindBoardEvents();
  bindQuestionModalEvents();
  bindFinalModalEvents();
  bindEditorEvents();
  bindKeyboardShortcuts();
}

// ==================== PANTALLA DE SETUP ====================
function setTeamCount(count) {
  const clamped = Math.max(2, Math.min(6, count));
  while (state.teams.length < clamped) {
    const i = state.teams.length;
    state.teams.push({
      id: `team-${Date.now()}-${i}`,
      name: DEFAULT_TEAM_NAMES[i] || `Equipo ${i + 1}`,
      emoji: TEAM_EMOJIS[i % TEAM_EMOJIS.length],
      score: 0
    });
  }
  if (state.teams.length > clamped) {
    state.teams = state.teams.slice(0, clamped);
  }
  renderSetupTeams();
}

function renderSetupTeams() {
  const list = document.getElementById("setup-teams-list");
  const countLabel = document.getElementById("team-count-label");
  if (countLabel) {
    countLabel.textContent = `${state.teams.length} equipos`;
  }

  list.innerHTML = "";
  state.teams.forEach((team, idx) => {
    const item = document.createElement("div");
    item.className = "setup-team-item";

    const emojiBtn = document.createElement("button");
    emojiBtn.type = "button";
    emojiBtn.className = "team-avatar-btn";
    emojiBtn.title = "Cambiar ícono";
    emojiBtn.textContent = team.emoji;
    emojiBtn.addEventListener("click", () => {
      const nextIdx = (TEAM_EMOJIS.indexOf(team.emoji) + 1) % TEAM_EMOJIS.length;
      team.emoji = TEAM_EMOJIS[nextIdx];
      emojiBtn.textContent = team.emoji;
    });

    const input = document.createElement("input");
    input.type = "text";
    input.className = "team-name-input";
    input.value = team.name;
    input.maxLength = 24;
    input.placeholder = `Equipo ${idx + 1}`;
    input.addEventListener("input", (e) => {
      team.name = e.target.value.trim() || `Equipo ${idx + 1}`;
    });

    item.appendChild(emojiBtn);
    item.appendChild(input);
    list.appendChild(item);
  });

  // Actualizar chips activos
  document.querySelectorAll(".btn-chip[data-preset]").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.preset) === state.teams.length);
  });
}

function bindSetupEvents() {
  document.querySelectorAll(".btn-chip[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTeamCount(Number(btn.dataset.preset));
    });
  });

  document.getElementById("btn-add-team")?.addEventListener("click", () => {
    setTeamCount(state.teams.length + 1);
  });

  document.getElementById("btn-remove-team")?.addEventListener("click", () => {
    setTeamCount(state.teams.length - 1);
  });

  document.getElementById("btn-open-editor-setup").addEventListener("click", openEditor);

  document.getElementById("btn-start-game").addEventListener("click", () => {
    const timerVal = parseInt(document.getElementById("timer-seconds-input").value, 10);
    state.defaultTimerSeconds = isNaN(timerVal) ? 25 : Math.max(10, Math.min(90, timerVal));
    state.teams.forEach((t) => (t.score = 0));
    state.usedTiles.clear();
    state.activeTeamIndex = 0;

    soundFX.init();
    soundFX.playSelect();

    document.getElementById("setup-screen").classList.remove("active");
    document.getElementById("game-screen").classList.add("active");
    renderBoard();
    renderScoreboard();
  });
}

// ==================== TABLERO PRINCIPAL ====================
function renderBoard() {
  const board = document.getElementById("jeopardy-board");
  const categories = state.gameData.categories;
  board.style.gridTemplateColumns = `repeat(${categories.length}, 1fr)`;
  board.innerHTML = "";

  // Filas dinámicas según cantidad de preguntas por categoría (ej. 8 filas)
  const maxRows = Math.max(...categories.map((c) => c.questions.length));
  board.style.gridTemplateRows = `0.95fr repeat(${maxRows}, 1fr)`;

  // Fila de categorías
  categories.forEach((cat) => {
    const header = document.createElement("div");
    header.className = `board-category${cat.isChallenge ? " is-challenge" : ""}`;
    header.innerHTML = `
      <span class="cat-icon">${escapeHtml(cat.icon || "🎯")}</span>
      <span class="cat-name">${escapeHtml(cat.name)}</span>
    `;
    board.appendChild(header);
  });

  // Filas de preguntas
  let totalQuestions = 0;
  for (let qIdx = 0; qIdx < maxRows; qIdx++) {
    for (let catIdx = 0; catIdx < categories.length; catIdx++) {
      const cat = categories[catIdx];
      const q = cat.questions[qIdx];
      if (!q) {
        const empty = document.createElement("div");
        empty.className = "board-tile used";
        board.appendChild(empty);
        continue;
      }
      totalQuestions++;
      const key = `${catIdx}-${qIdx}`;
      const isUsed = state.usedTiles.has(key);

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `board-tile${cat.isChallenge ? " is-challenge-tile" : ""}${isUsed ? " used" : ""}`;
      tile.textContent = isUsed ? "✓" : `$${q.value}`;
      tile.disabled = isUsed;

      if (!isUsed) {
        tile.addEventListener("click", () => openQuestion(catIdx, qIdx));
      }
      board.appendChild(tile);
    }
  }

  document.getElementById("progress-pill").textContent = `${state.usedTiles.size} / ${totalQuestions}`;
}

function renderScoreboard() {
  const sb = document.getElementById("scoreboard");
  sb.innerHTML = "";

  state.teams.forEach((team, idx) => {
    const card = document.createElement("div");
    card.className = `team-score-card${idx === state.activeTeamIndex ? " active-turn" : ""}`;
    card.title = "Clic para asignar el turno a este equipo";

    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-micro")) return;
      state.activeTeamIndex = idx;
      renderScoreboard();
    });

    card.innerHTML = `
      <div class="team-info">
        <span class="team-emoji">${escapeHtml(team.emoji)}</span>
        <div class="team-name-block">
          <div class="team-name">${escapeHtml(team.name)}</div>
          ${idx === state.activeTeamIndex ? '<div class="turn-tag">★ Su turno</div>' : ""}
        </div>
      </div>
      <div class="team-points-block">
        <div class="team-points${team.score < 0 ? " negative" : ""}">${formatMoney(team.score)}</div>
        <div class="manual-adjust">
          <button type="button" class="btn-micro" data-delta="100" title="Sumar $100 manual">+</button>
          <button type="button" class="btn-micro" data-delta="-100" title="Restar $100 manual">−</button>
        </div>
      </div>
    `;

    card.querySelectorAll(".btn-micro").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        team.score += Number(btn.dataset.delta);
        renderScoreboard();
      });
    });

    sb.appendChild(card);
  });
}

function bindBoardEvents() {
  document.getElementById("btn-sound-toggle").addEventListener("click", toggleMuteUI);
  document.getElementById("btn-open-editor-board").addEventListener("click", openEditor);
  document.getElementById("btn-final-jeopardy").addEventListener("click", openFinalJeopardy);
  document.getElementById("btn-fullscreen").addEventListener("click", toggleFullscreen);

  document.getElementById("btn-reset-game").addEventListener("click", () => {
    if (confirm("¿Volver a la pantalla de configuración? Se reiniciará el marcador actual.")) {
      soundFX.stopSuspenseMusic();
      stopConfetti();
      document.getElementById("game-screen").classList.remove("active");
      document.getElementById("setup-screen").classList.add("active");
    }
  });
}

function toggleMuteUI() {
  const muted = soundFX.toggleMute();
  const btn = document.getElementById("btn-sound-toggle");
  btn.textContent = muted ? "🔇 Silencio" : "🔊 Sonido";
  if (muted && state.timer.suspensePlaying) {
    state.timer.suspensePlaying = false;
    updateTimerUI();
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

// ==================== MODAL DE PREGUNTA ====================
function openQuestion(catIdx, qIdx) {
  const cat = state.gameData.categories[catIdx];
  const q = cat.questions[qIdx];

  state.currentQuestion = {
    catIdx,
    qIdx,
    value: q.value,
    isChallenge: Boolean(cat.isChallenge),
    attemptedWrong: new Set()
  };

  if (cat.isChallenge) {
    soundFX.playChallenge();
  } else {
    soundFX.playSelect();
  }

  document.getElementById("q-category-badge").textContent = `${cat.icon || "🎯"} ${cat.name}`;
  document.getElementById("q-challenge-badge").classList.toggle("hidden", !cat.isChallenge);
  document.getElementById("q-value-badge").textContent = `$${q.value}`;
  document.getElementById("q-text").textContent = q.question;
  document.getElementById("a-text").textContent = q.answer;
  document.getElementById("answer-box").classList.add("hidden");
  document.getElementById("btn-reveal-answer").classList.remove("hidden");

  // Configurar temporizador (un poco más de tiempo si es Reto Exprés)
  const duration = cat.isChallenge ? Math.max(state.defaultTimerSeconds, 30) : state.defaultTimerSeconds;
  resetQuestionTimer(duration);
  renderModalScoringButtons();

  document.getElementById("question-modal").classList.remove("hidden");
}

function renderModalScoringButtons() {
  const container = document.getElementById("modal-teams-scoring");
  const val = state.currentQuestion.value;
  const penalty = Math.floor(val / 2); // Al fallar se resta la mitad para mantener el marcador balanceado
  container.innerHTML = "";

  state.teams.forEach((team, idx) => {
    const alreadyFailed = state.currentQuestion.attemptedWrong.has(idx);
    const card = document.createElement("div");
    card.className = "score-action-card";
    card.innerHTML = `
      <div class="score-action-title">${escapeHtml(team.emoji)} ${escapeHtml(team.name)}</div>
      <div class="score-action-buttons">
        <button type="button" class="btn btn-correct" ${alreadyFailed ? "disabled" : ""}>✅ +$${val}</button>
        <button type="button" class="btn btn-wrong" ${alreadyFailed ? "disabled" : ""}>❌ -$${penalty}</button>
      </div>
    `;

    card.querySelector(".btn-correct").addEventListener("click", () => {
      team.score += val;
      state.activeTeamIndex = idx; // El equipo que acierta elige la siguiente
      soundFX.playCorrect();
      closeQuestionModal(true);
    });

    card.querySelector(".btn-wrong").addEventListener("click", () => {
      team.score -= penalty;
      state.currentQuestion.attemptedWrong.add(idx);
      soundFX.playWrong();
      renderScoreboard();
      renderModalScoringButtons();
    });

    container.appendChild(card);
  });
}

function resetQuestionTimer(seconds) {
  stopQuestionTimer();
  state.timer.total = seconds;
  state.timer.remaining = seconds;
  state.timer.running = false;
  state.timer.suspensePlaying = false;
  soundFX.stopSuspenseMusic();
  updateTimerUI();
}

function updateTimerUI() {
  const display = document.getElementById("timer-display");
  const bar = document.getElementById("timer-bar-fill");
  const toggleBtn = document.getElementById("btn-timer-toggle");
  const suspenseBtn = document.getElementById("btn-suspense-toggle");

  display.textContent = `${state.timer.remaining}s`;
  const pct = state.timer.total > 0 ? (state.timer.remaining / state.timer.total) * 100 : 0;
  bar.style.width = `${pct}%`;

  const isDanger = state.timer.remaining <= 5 && state.timer.remaining > 0;
  display.classList.toggle("danger", isDanger);
  bar.classList.toggle("danger", isDanger);

  toggleBtn.textContent = state.timer.running ? "⏸ Pausar" : "▶ Iniciar";
  suspenseBtn.textContent = state.timer.suspensePlaying ? "⏹ Detener música" : "🎵 Suspenso";
}

function toggleQuestionTimer() {
  if (state.timer.running) {
    stopQuestionTimer();
  } else {
    if (state.timer.remaining <= 0) {
      state.timer.remaining = state.timer.total;
    }
    state.timer.running = true;
    updateTimerUI();
    state.timer.interval = setInterval(() => {
      state.timer.remaining--;
      if (state.timer.remaining > 0 && state.timer.remaining <= 5) {
        soundFX.playTick(state.timer.remaining <= 3);
      }
      if (state.timer.remaining <= 0) {
        state.timer.remaining = 0;
        stopQuestionTimer();
        soundFX.stopSuspenseMusic();
        state.timer.suspensePlaying = false;
        soundFX.playTimesUp();
      }
      updateTimerUI();
    }, 1000);
  }
}

function stopQuestionTimer() {
  if (state.timer.interval) {
    clearInterval(state.timer.interval);
    state.timer.interval = null;
  }
  state.timer.running = false;
  updateTimerUI();
}

function revealQuestionAnswer() {
  stopQuestionTimer();
  soundFX.stopSuspenseMusic();
  state.timer.suspensePlaying = false;
  updateTimerUI();

  const answerBox = document.getElementById("answer-box");
  if (answerBox.classList.contains("hidden")) {
    answerBox.classList.remove("hidden");
    document.getElementById("btn-reveal-answer").classList.add("hidden");
    soundFX.playReveal();
  }
}

function closeQuestionModal(markUsed = true) {
  stopQuestionTimer();
  soundFX.stopSuspenseMusic();
  state.timer.suspensePlaying = false;

  if (markUsed && state.currentQuestion) {
    state.usedTiles.add(`${state.currentQuestion.catIdx}-${state.currentQuestion.qIdx}`);
  }
  state.currentQuestion = null;

  document.getElementById("question-modal").classList.add("hidden");
  renderBoard();
  renderScoreboard();
}

function bindQuestionModalEvents() {
  document.getElementById("btn-timer-toggle").addEventListener("click", toggleQuestionTimer);
  document.getElementById("btn-timer-reset").addEventListener("click", () => {
    resetQuestionTimer(state.timer.total);
  });

  document.getElementById("btn-suspense-toggle").addEventListener("click", () => {
    if (state.timer.suspensePlaying) {
      soundFX.stopSuspenseMusic();
      state.timer.suspensePlaying = false;
    } else if (!soundFX.muted) {
      soundFX.startSuspenseMusic();
      state.timer.suspensePlaying = true;
    }
    updateTimerUI();
  });

  document.getElementById("btn-reveal-answer").addEventListener("click", revealQuestionAnswer);

  document.getElementById("btn-close-no-points").addEventListener("click", () => {
    // Pasar turno al siguiente equipo si nadie acertó
    state.activeTeamIndex = (state.activeTeamIndex + 1) % state.teams.length;
    closeQuestionModal(true);
  });
}

// ==================== RONDA FINAL (FINAL JEOPARDY) ====================
function openFinalJeopardy() {
  soundFX.stopSuspenseMusic();
  stopFinalTimer();

  const fj = state.gameData.finalJeopardy;
  document.getElementById("final-category-display").textContent = fj.category;
  document.getElementById("final-question-text").textContent = fj.question;
  document.getElementById("final-answer-text").textContent = fj.answer;

  state.final.wagers = state.teams.map(() => 0);
  state.final.results = state.teams.map(() => null);

  // Mostrar Paso 1
  document.getElementById("final-step-wagers").classList.remove("hidden");
  document.getElementById("final-step-question").classList.add("hidden");
  document.getElementById("final-step-podium").classList.add("hidden");
  document.getElementById("final-answer-box").classList.add("hidden");
  document.getElementById("final-judging-area").classList.add("hidden");
  document.getElementById("btn-final-reveal-answer").classList.remove("hidden");

  renderFinalWagers();
  document.getElementById("final-modal").classList.remove("hidden");
}

function renderFinalWagers() {
  const grid = document.getElementById("final-wagers-grid");
  grid.innerHTML = "";

  state.teams.forEach((team, idx) => {
    const maxWager = Math.max(team.score, 500);
    const card = document.createElement("div");
    card.className = "wager-card";
    card.innerHTML = `
      <div class="wager-card-top">
        <span>${escapeHtml(team.emoji)} ${escapeHtml(team.name)}</span>
        <span class="wager-max">Máx: $${maxWager}</span>
      </div>
      <div class="wager-input-row">
        <input type="password" inputmode="numeric" class="wager-input" placeholder="Apuesta ($0 - $${maxWager})" />
        <button type="button" class="btn btn-small btn-secondary btn-toggle-eye" title="Mostrar/Ocultar apuesta">👁️</button>
      </div>
    `;

    const input = card.querySelector(".wager-input");
    const eyeBtn = card.querySelector(".btn-toggle-eye");

    input.addEventListener("input", () => {
      const cleaned = input.value.replace(/[^0-9]/g, "");
      if (cleaned === "") {
        input.value = "";
        state.final.wagers[idx] = 0;
        return;
      }
      let num = parseInt(cleaned, 10);
      if (isNaN(num)) num = 0;
      if (num > maxWager) num = maxWager;
      input.value = String(num);
      state.final.wagers[idx] = num;
    });

    eyeBtn.addEventListener("click", () => {
      input.type = input.type === "password" ? "text" : "password";
    });

    grid.appendChild(card);
  });
}

function startFinalTimer() {
  stopFinalTimer();
  state.final.remaining = 30;
  updateFinalTimerUI();
  soundFX.startSuspenseMusic();

  state.final.timerInterval = setInterval(() => {
    state.final.remaining--;
    updateFinalTimerUI();
    if (state.final.remaining <= 0) {
      stopFinalTimer();
      soundFX.stopSuspenseMusic();
      soundFX.playTimesUp();
    }
  }, 1000);
}

function stopFinalTimer() {
  if (state.final.timerInterval) {
    clearInterval(state.final.timerInterval);
    state.final.timerInterval = null;
  }
}

function updateFinalTimerUI() {
  const display = document.getElementById("final-timer-display");
  const bar = document.getElementById("final-timer-bar");
  display.textContent = `${state.final.remaining}s`;
  bar.style.width = `${(state.final.remaining / 30) * 100}%`;
  const danger = state.final.remaining <= 5 && state.final.remaining > 0;
  display.classList.toggle("danger", danger);
  bar.classList.toggle("danger", danger);
}

function renderFinalJudging() {
  const grid = document.getElementById("final-judging-grid");
  grid.innerHTML = "";

  state.teams.forEach((team, idx) => {
    const wager = state.final.wagers[idx] || 0;
    const res = state.final.results[idx];

    const card = document.createElement("div");
    card.className = "wager-card";
    card.innerHTML = `
      <div class="wager-card-top">
        <span>${escapeHtml(team.emoji)} ${escapeHtml(team.name)}</span>
        <span class="wager-max">Apostó: $${wager}</span>
      </div>
      <div class="score-action-buttons">
        <button type="button" class="btn btn-correct" style="opacity:${res === "wrong" ? 0.35 : 1}">✅ Acertó (+$${wager})</button>
        <button type="button" class="btn btn-wrong" style="opacity:${res === "correct" ? 0.35 : 1}">❌ Falló (-$${wager})</button>
      </div>
    `;

    card.querySelector(".btn-correct").addEventListener("click", () => {
      state.final.results[idx] = "correct";
      soundFX.playCorrect();
      renderFinalJudging();
    });

    card.querySelector(".btn-wrong").addEventListener("click", () => {
      state.final.results[idx] = "wrong";
      soundFX.playWrong();
      renderFinalJudging();
    });

    grid.appendChild(card);
  });
}

function showFinalPodium() {
  const allJudged = state.teams.every((_, idx) => state.final.results[idx] !== null);
  if (!allJudged) {
    alert("Marca si cada equipo acertó o falló antes de revelar al campeón.");
    return;
  }

  // Aplicar apuestas
  state.teams.forEach((team, idx) => {
    const wager = state.final.wagers[idx] || 0;
    if (state.final.results[idx] === "correct") {
      team.score += wager;
    } else if (state.final.results[idx] === "wrong") {
      team.score -= wager;
    }
  });

  renderScoreboard();

  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  const podium = document.getElementById("podium-list");
  const medals = ["🥇", "🥈", "🥉", "🏅", "🏅", "🏅"];
  const topScore = sorted[0]?.score ?? 0;
  const winnersCount = sorted.filter((t) => t.score === topScore).length;

  const podiumTitle = document.querySelector(".podium-title");
  if (podiumTitle) {
    podiumTitle.textContent =
      winnersCount > 1 ? "🤝 ¡EMPATE EN PRIMER LUGAR! 🏆" : "🏆 ¡CAMPEONES DE POSADINNTEC! 🏆";
  }

  podium.innerHTML = "";
  sorted.forEach((team, rank) => {
    const isWinner = team.score === topScore;
    const medal = isWinner ? "🥇" : medals[rank] || "🎉";
    const row = document.createElement("div");
    row.className = `podium-row${isWinner ? " winner" : ""}`;
    row.innerHTML = `
      <span>${medal} ${escapeHtml(team.emoji)} ${escapeHtml(team.name)}</span>
      <span>${formatMoney(team.score)}</span>
    `;
    podium.appendChild(row);
  });

  document.getElementById("final-step-question").classList.add("hidden");
  document.getElementById("final-step-podium").classList.remove("hidden");

  soundFX.playVictory();
  launchConfetti();
}

function bindFinalModalEvents() {
  document.getElementById("btn-close-final").addEventListener("click", () => {
    stopFinalTimer();
    soundFX.stopSuspenseMusic();
    stopConfetti();
    document.getElementById("final-modal").classList.add("hidden");
  });

  document.getElementById("btn-final-reveal-question").addEventListener("click", () => {
    document.getElementById("final-step-wagers").classList.add("hidden");
    document.getElementById("final-step-question").classList.remove("hidden");
    state.final.remaining = 30;
    updateFinalTimerUI();
    soundFX.playSelect();
  });

  document.getElementById("btn-final-timer-start").addEventListener("click", startFinalTimer);

  document.getElementById("btn-final-reveal-answer").addEventListener("click", () => {
    stopFinalTimer();
    soundFX.stopSuspenseMusic();
    soundFX.playReveal();
    document.getElementById("final-answer-box").classList.remove("hidden");
    document.getElementById("btn-final-reveal-answer").classList.add("hidden");
    document.getElementById("final-judging-area").classList.remove("hidden");
    renderFinalJudging();
  });

  document.getElementById("btn-final-show-winner").addEventListener("click", showFinalPodium);

  document.getElementById("btn-new-game-from-podium").addEventListener("click", () => {
    stopConfetti();
    document.getElementById("final-modal").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("active");
    document.getElementById("setup-screen").classList.add("active");
  });
}

// ==================== EDITOR DE PREGUNTAS ====================
function openEditor() {
  state.editor.draft = deepClone(state.gameData);
  state.editor.activeTab = 0;
  renderEditor();
  document.getElementById("editor-modal").classList.remove("hidden");
}

function renderEditor() {
  const tabsEl = document.getElementById("editor-tabs");
  const bodyEl = document.getElementById("editor-body");
  const draft = state.editor.draft;

  tabsEl.innerHTML = "";
  draft.categories.forEach((cat, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `editor-tab${state.editor.activeTab === idx ? " active" : ""}`;
    btn.textContent = `${cat.icon || "🎯"} ${cat.name}`;
    btn.addEventListener("click", () => {
      state.editor.activeTab = idx;
      renderEditor();
    });
    tabsEl.appendChild(btn);
  });

  const finalTab = document.createElement("button");
  finalTab.type = "button";
  finalTab.className = `editor-tab${state.editor.activeTab === "final" ? " active" : ""}`;
  finalTab.textContent = "🏆 Ronda Final";
  finalTab.addEventListener("click", () => {
    state.editor.activeTab = "final";
    renderEditor();
  });
  tabsEl.appendChild(finalTab);

  bodyEl.innerHTML = "";

  if (state.editor.activeTab === "final") {
    const fj = draft.finalJeopardy;
    const block = document.createElement("div");
    block.className = "editor-q-block";
    block.innerHTML = `
      <label>Categoría de la Ronda Final</label>
      <input type="text" class="editor-input" id="ed-fj-cat" value="${escapeHtml(fj.category)}" />
      <label>Pregunta Final</label>
      <textarea class="editor-textarea" id="ed-fj-q">${escapeHtml(fj.question)}</textarea>
      <label>Respuesta Final</label>
      <textarea class="editor-textarea" id="ed-fj-a">${escapeHtml(fj.answer)}</textarea>
    `;
    block.querySelector("#ed-fj-cat").addEventListener("input", (e) => (fj.category = e.target.value));
    block.querySelector("#ed-fj-q").addEventListener("input", (e) => (fj.question = e.target.value));
    block.querySelector("#ed-fj-a").addEventListener("input", (e) => (fj.answer = e.target.value));
    bodyEl.appendChild(block);
    return;
  }

  const cat = draft.categories[state.editor.activeTab];

  // Metadatos de categoría
  const metaBlock = document.createElement("div");
  metaBlock.className = "editor-q-block";
  metaBlock.innerHTML = `
    <div class="editor-field-row">
      <div style="width:90px">
        <label>Ícono</label>
        <input type="text" class="editor-input" id="ed-cat-icon" value="${escapeHtml(cat.icon)}" maxlength="4" />
      </div>
      <div style="flex:1; min-width:200px">
        <label>Nombre de la Categoría</label>
        <input type="text" class="editor-input" id="ed-cat-name" value="${escapeHtml(cat.name)}" />
      </div>
      <label style="display:flex; align-items:center; gap:6px; cursor:pointer; margin-top:18px">
        <input type="checkbox" id="ed-cat-challenge" ${cat.isChallenge ? "checked" : ""} />
        Es categoría de Retos Exprés 🎭
      </label>
    </div>
  `;
  metaBlock.querySelector("#ed-cat-icon").addEventListener("input", (e) => (cat.icon = e.target.value));
  metaBlock.querySelector("#ed-cat-name").addEventListener("input", (e) => (cat.name = e.target.value));
  metaBlock.querySelector("#ed-cat-challenge").addEventListener("change", (e) => (cat.isChallenge = e.target.checked));
  bodyEl.appendChild(metaBlock);

  // 5 preguntas
  cat.questions.forEach((q, qIdx) => {
    const qBlock = document.createElement("div");
    qBlock.className = "editor-q-block";
    qBlock.innerHTML = `
      <label>Casilla $${q.value} — Pregunta / Reto</label>
      <textarea class="editor-textarea ed-q-text">${escapeHtml(q.question)}</textarea>
      <label>Respuesta / Criterio</label>
      <input type="text" class="editor-input ed-a-text" value="${escapeHtml(q.answer)}" />
    `;
    qBlock.querySelector(".ed-q-text").addEventListener("input", (e) => (cat.questions[qIdx].question = e.target.value));
    qBlock.querySelector(".ed-a-text").addEventListener("input", (e) => (cat.questions[qIdx].answer = e.target.value));
    bodyEl.appendChild(qBlock);
  });
}

function bindEditorEvents() {
  document.getElementById("btn-close-editor").addEventListener("click", () => {
    document.getElementById("editor-modal").classList.add("hidden");
  });

  document.getElementById("btn-save-editor").addEventListener("click", () => {
    saveGameData(state.editor.draft);
    document.getElementById("editor-modal").classList.add("hidden");
    if (document.getElementById("game-screen").classList.contains("active")) {
      renderBoard();
    }
    soundFX.playCorrect();
  });

  document.getElementById("btn-restore-defaults").addEventListener("click", () => {
    if (confirm("¿Restaurar todas las preguntas originales? Se perderán tus cambios guardados.")) {
      state.editor.draft = deepClone(DEFAULT_GAME_DATA);
      saveGameData(state.editor.draft);
      renderEditor();
    }
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.editor.draft, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "preguntas-posadinntec.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("input-import-json").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && Array.isArray(parsed.categories) && parsed.categories.length > 0 && parsed.finalJeopardy) {
          state.editor.draft = parsed;
          state.editor.activeTab = 0;
          renderEditor();
          alert("¡Preguntas importadas! Dale clic a 'Guardar cambios' para aplicarlas.");
        } else {
          alert("El archivo JSON no tiene el formato correcto de Jeopardy.");
        }
      } catch {
        alert("No se pudo leer el archivo JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
}

// ==================== ATAJOS DE TECLADO ====================
function bindKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const qModalOpen = !document.getElementById("question-modal").classList.contains("hidden");
    const editorOpen = !document.getElementById("editor-modal").classList.contains("hidden");

    if (e.code === "Space" && qModalOpen) {
      e.preventDefault();
      const answerHidden = document.getElementById("answer-box").classList.contains("hidden");
      if (answerHidden) {
        revealQuestionAnswer();
      }
    } else if (e.key.toLowerCase() === "t" && qModalOpen) {
      e.preventDefault();
      toggleQuestionTimer();
    } else if (e.key === "Escape") {
      if (editorOpen) {
        document.getElementById("editor-modal").classList.add("hidden");
      }
    } else if (e.key.toLowerCase() === "f" && !editorOpen) {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === "m" && !editorOpen) {
      toggleMuteUI();
    }
  });
}

// ==================== CONFETI CELEBRACIÓN ====================
let confettiAnimId = null;
function launchConfetti() {
  stopConfetti();
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ffcc33", "#e63946", "#2ec4b6", "#60a5fa", "#ffffff", "#ff6b35"];
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: 8 + Math.random() * 8,
    h: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 2.5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.15
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vrot;
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    confettiAnimId = requestAnimationFrame(frame);
  }
  frame();
}

function stopConfetti() {
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  const canvas = document.getElementById("confetti-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  }
}

document.addEventListener("DOMContentLoaded", init);
