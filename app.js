// =========================================================
// JEOPARDY — Motor del Juego, Editor y Ronda Final
// =========================================================

const STORAGE_KEY = "jeopardy_data_v15";
const SEEN_STORAGE_KEY = "jeopardy_seen_questions_v1";

const SVG_ICONS = {
  film: `<svg class="ico" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>`,
  globe: `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  book: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
  atom: `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.5"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/></svg>`,
  zap: `<svg class="ico" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  users: `<svg class="ico" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  star: `<svg class="ico" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  shield: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  crown: `<svg class="ico" viewBox="0 0 24 24"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
  flame: `<svg class="ico" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  trophy: `<svg class="ico" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  compass: `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  check: `<svg class="ico" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg class="ico" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  volumeOn: `<svg class="ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  volumeOff: `<svg class="ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
  play: `<svg class="ico" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg class="ico" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  music: `<svg class="ico" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  stop: `<svg class="ico" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
  eye: `<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`
};

function renderIcon(key, fallback = "star") {
  if (key && SVG_ICONS[key]) return SVG_ICONS[key];
  return key && key.length <= 4 ? escapeHtml(key) : SVG_ICONS[fallback];
}

const TEAM_ICONS = ["star", "shield", "crown", "flame", "trophy", "compass"];
const DEFAULT_TEAM_NAMES = ["Equipo 1", "Equipo 2"];

// Estado global
const state = {
  gameData: loadGameData(),
  teams: [],
  activeTeamIndex: 0,
  usedTiles: new Set(), // "catIndex-qIndex"
  defaultTimerSeconds: 25,
  currentQuestion: null, // { catIdx, qIdx, value, isChallenge, attemptedWrong: Set }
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
    activeTab: 0
  },
  paused: false,
  mc: {
    peer: null,
    roomCode: null,
    connections: []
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

function loadSeenQuestions() {
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch {
    // ignorar error de lectura
  }
  return new Set();
}

function markQuestionSeen(bankId) {
  if (!bankId) return;
  const seen = loadSeenQuestions();
  seen.add(bankId);
  try {
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify([...seen]));
  } catch {
    // ignorar error de escritura
  }
  updateBankStatusUI();
}

function rotateGameFromBank(showFeedback = false) {
  if (typeof buildRotatedGameData !== "function") return;
  let seen = loadSeenQuestions();
  const stats = typeof getBankStats === "function" ? getBankStats() : { total: 165 };
  if (seen.size >= stats.total - 5) {
    seen = new Set();
    try {
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify([]));
    } catch {
      // ignorar
    }
  }
  const { gameData } = buildRotatedGameData(seen, 6);
  saveGameData(gameData);
  state.usedTiles.clear();
  updateBankStatusUI();
  if (document.getElementById("game-screen").classList.contains("active")) {
    renderBoard();
  }
  if (showFeedback) {
    soundFX.init();
    soundFX.playSelect();
  }
}

function updateBankStatusUI() {
  const el = document.getElementById("bank-status-pill");
  if (!el || typeof getBankStats !== "function") return;
  const stats = getBankStats();
  const seenCount = loadSeenQuestions().size;
  const remaining = Math.max(0, stats.total - seenCount);
  el.textContent = `Banco: ${stats.total} preguntas · ${remaining} sin jugar`;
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
  updateBankStatusUI();
  bindSetupEvents();
  bindBoardEvents();
  bindQuestionModalEvents();
  bindFinalModalEvents();
  bindEditorEvents();
  bindMcEvents();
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
      icon: TEAM_ICONS[i % TEAM_ICONS.length],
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

    const iconBtn = document.createElement("button");
    iconBtn.type = "button";
    iconBtn.className = "team-avatar-btn";
    iconBtn.title = "Cambiar ícono";
    iconBtn.innerHTML = renderIcon(team.icon, "star");
    iconBtn.addEventListener("click", () => {
      const nextIdx = (TEAM_ICONS.indexOf(team.icon) + 1) % TEAM_ICONS.length;
      team.icon = TEAM_ICONS[nextIdx];
      iconBtn.innerHTML = renderIcon(team.icon, "star");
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

    item.appendChild(iconBtn);
    item.appendChild(input);
    list.appendChild(item);
  });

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
  document.getElementById("btn-rotate-setup")?.addEventListener("click", () => {
    rotateGameFromBank(true);
  });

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
    syncMc();
  });
}

// ==================== TABLERO PRINCIPAL ====================
function renderBoard() {
  const board = document.getElementById("jeopardy-board");
  const categories = state.gameData.categories;
  board.style.gridTemplateColumns = `repeat(${categories.length}, 1fr)`;
  board.innerHTML = "";

  const maxRows = Math.max(...categories.map((c) => c.questions.length));
  board.style.gridTemplateRows = `1fr repeat(${maxRows}, 1fr)`;

  // Fila de categorías
  categories.forEach((cat, catIdx) => {
    const header = document.createElement("div");
    header.className = `board-category${cat.isChallenge ? " is-challenge" : ""}`;
    header.dataset.col = String(catIdx % 6);
    header.innerHTML = `
      <span class="cat-icon">${renderIcon(cat.icon, "star")}</span>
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
      if (isUsed) {
        tile.innerHTML = SVG_ICONS.check;
      } else {
        tile.textContent = `$${q.value}`;
      }
      tile.disabled = isUsed;

      if (!isUsed) {
        tile.addEventListener("click", () => openQuestion(catIdx, qIdx));
      }
      board.appendChild(tile);
    }
  }

  document.getElementById("progress-pill").textContent = `${state.usedTiles.size} / ${totalQuestions}`;
  syncMc();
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
        <span class="team-emoji">${renderIcon(team.icon, "star")}</span>
        <div class="team-name-block">
          <div class="team-name">${escapeHtml(team.name)}</div>
          ${idx === state.activeTeamIndex ? '<div class="turn-tag">Turno activo</div>' : ""}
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
  syncMc();
}

function bindBoardEvents() {
  document.getElementById("btn-sound-toggle").addEventListener("click", toggleMuteUI);
  document.getElementById("btn-rotate-board")?.addEventListener("click", () => {
    if (state.usedTiles.size === 0 || confirm("¿Rotar a un nuevo tablero con preguntas frescas del banco?")) {
      rotateGameFromBank(true);
    }
  });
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
  btn.innerHTML = muted
    ? `${SVG_ICONS.volumeOff} Silencio`
    : `${SVG_ICONS.volumeOn} Sonido`;
  if (muted && state.timer.suspensePlaying) {
    state.timer.suspensePlaying = false;
    updateTimerUI();
  }
  syncMc();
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

  document.getElementById("q-category-badge").innerHTML = `${renderIcon(cat.icon, "star")} ${escapeHtml(cat.name)}`;
  document.getElementById("q-challenge-badge").classList.toggle("hidden", !cat.isChallenge);
  document.getElementById("q-value-badge").textContent = `$${q.value}`;
  document.getElementById("q-text").textContent = q.question;
  document.getElementById("a-text").textContent = q.answer;
  document.getElementById("answer-box").classList.add("hidden");
  document.getElementById("btn-reveal-answer").classList.remove("hidden");

  const duration = cat.isChallenge ? Math.max(state.defaultTimerSeconds, 30) : state.defaultTimerSeconds;
  resetQuestionTimer(duration);
  renderModalScoringButtons();

  document.getElementById("question-modal").classList.remove("hidden");
  syncMc();
}

function renderModalScoringButtons() {
  const container = document.getElementById("modal-teams-scoring");
  const val = state.currentQuestion.value;
  const penalty = Math.floor(val / 2);
  container.innerHTML = "";

  state.teams.forEach((team, idx) => {
    const alreadyFailed = state.currentQuestion.attemptedWrong.has(idx);
    const card = document.createElement("div");
    card.className = "score-action-card";
    card.innerHTML = `
      <div class="score-action-title">${renderIcon(team.icon, "star")} ${escapeHtml(team.name)}</div>
      <div class="score-action-buttons">
        <button type="button" class="btn btn-correct" ${alreadyFailed ? "disabled" : ""}>${SVG_ICONS.check} +$${val}</button>
        <button type="button" class="btn btn-wrong" ${alreadyFailed ? "disabled" : ""}>${SVG_ICONS.x} -$${penalty}</button>
      </div>
    `;

    card.querySelector(".btn-correct").addEventListener("click", () => {
      team.score += val;
      state.activeTeamIndex = idx;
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

  toggleBtn.innerHTML = state.timer.running
    ? `${SVG_ICONS.pause} Pausar`
    : `${SVG_ICONS.play} Iniciar`;
  suspenseBtn.innerHTML = state.timer.suspensePlaying
    ? `${SVG_ICONS.stop} Detener música`
    : `${SVG_ICONS.music} Suspenso`;
  syncMc();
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
    syncMc();
  }
}

function closeQuestionModal(markUsed = true) {
  stopQuestionTimer();
  soundFX.stopSuspenseMusic();
  state.timer.suspensePlaying = false;

  if (markUsed && state.currentQuestion) {
    state.usedTiles.add(`${state.currentQuestion.catIdx}-${state.currentQuestion.qIdx}`);
    const qObj = state.gameData.categories[state.currentQuestion.catIdx]?.questions[state.currentQuestion.qIdx];
    if (qObj?._bankId) markQuestionSeen(qObj._bankId);
  }
  state.currentQuestion = null;

  document.getElementById("question-modal").classList.add("hidden");
  renderBoard();
  renderScoreboard();
}

function bindQuestionModalEvents() {
  document.getElementById("btn-timer-toggle").addEventListener("click", toggleQuestionTimer);
  document.getElementById("btn-timer-plus10")?.addEventListener("click", () => addQuestionTime(10));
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

  document.getElementById("final-step-wagers").classList.remove("hidden");
  document.getElementById("final-step-question").classList.add("hidden");
  document.getElementById("final-step-podium").classList.add("hidden");
  document.getElementById("final-answer-box").classList.add("hidden");
  document.getElementById("final-judging-area").classList.add("hidden");
  document.getElementById("btn-final-reveal-answer").classList.remove("hidden");

  renderFinalWagers();
  document.getElementById("final-modal").classList.remove("hidden");
  syncMc();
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
        <span class="score-action-title">${renderIcon(team.icon, "star")} ${escapeHtml(team.name)}</span>
        <span class="wager-max">Máx: $${maxWager}</span>
      </div>
      <div class="wager-input-row">
        <input type="password" inputmode="numeric" class="wager-input" placeholder="Apuesta ($0 - $${maxWager})" />
        <button type="button" class="btn btn-small btn-secondary btn-toggle-eye" title="Mostrar/Ocultar apuesta">${SVG_ICONS.eye}</button>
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
  syncMc();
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
  syncMc();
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
        <span class="score-action-title">${renderIcon(team.icon, "star")} ${escapeHtml(team.name)}</span>
        <span class="wager-max">Apostó: $${wager}</span>
      </div>
      <div class="score-action-buttons">
        <button type="button" class="btn btn-correct" style="opacity:${res === "wrong" ? 0.35 : 1}">${SVG_ICONS.check} Acertó (+$${wager})</button>
        <button type="button" class="btn btn-wrong" style="opacity:${res === "correct" ? 0.35 : 1}">${SVG_ICONS.x} Falló (-$${wager})</button>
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
  syncMc();
}

function showFinalPodium() {
  const allJudged = state.teams.every((_, idx) => state.final.results[idx] !== null);
  if (!allJudged) {
    alert("Marca si cada equipo acertó o falló antes de revelar al campeón.");
    return;
  }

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
  const topScore = sorted[0]?.score ?? 0;
  const winnersCount = sorted.filter((t) => t.score === topScore).length;

  const podiumTitle = document.querySelector(".podium-title");
  if (podiumTitle) {
    podiumTitle.textContent =
      winnersCount > 1 ? "¡EMPATE EN PRIMER LUGAR!" : "¡CAMPEONES DE JEOPARDY!";
  }

  podium.innerHTML = "";
  sorted.forEach((team, rank) => {
    const isWinner = team.score === topScore;
    const medalContent = isWinner ? SVG_ICONS.trophy : `#${rank + 1}`;
    const row = document.createElement("div");
    row.className = `podium-row${isWinner ? " winner" : ""}`;
    row.innerHTML = `
      <span class="podium-team">
        <span class="podium-medal">${medalContent}</span>
        ${renderIcon(team.icon, "star")}
        ${escapeHtml(team.name)}
      </span>
      <span>${formatMoney(team.score)}</span>
    `;
    podium.appendChild(row);
  });

  document.getElementById("final-step-question").classList.add("hidden");
  document.getElementById("final-step-podium").classList.remove("hidden");

  soundFX.playVictory();
  launchConfetti();
  syncMc();
}

function bindFinalModalEvents() {
  document.getElementById("btn-close-final").addEventListener("click", () => {
    stopFinalTimer();
    soundFX.stopSuspenseMusic();
    stopConfetti();
    document.getElementById("final-modal").classList.add("hidden");
    syncMc();
  });

  document.getElementById("btn-final-reveal-question").addEventListener("click", () => {
    document.getElementById("final-step-wagers").classList.add("hidden");
    document.getElementById("final-step-question").classList.remove("hidden");
    state.final.remaining = 30;
    updateFinalTimerUI();
    soundFX.playSelect();
    syncMc();
  });

  document.getElementById("btn-final-timer-start").addEventListener("click", startFinalTimer);

  document.getElementById("btn-final-reveal-answer").addEventListener("click", () => {
    stopFinalTimer();
    soundFX.stopSuspenseMusic();
    soundFX.playReveal();
    if (state.gameData.finalJeopardy?._bankId) {
      markQuestionSeen(state.gameData.finalJeopardy._bankId);
    }
    document.getElementById("final-answer-box").classList.remove("hidden");
    document.getElementById("btn-final-reveal-answer").classList.add("hidden");
    document.getElementById("final-judging-area").classList.remove("hidden");
    renderFinalJudging();
  });

  document.getElementById("btn-final-show-winner").addEventListener("click", showFinalPodium);

  document.getElementById("btn-new-game-from-podium").addEventListener("click", () => {
    stopFinalTimer();
    soundFX.stopSuspenseMusic();
    stopConfetti();
    rotateGameFromBank(false);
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
    btn.innerHTML = `${renderIcon(cat.icon, "star")} ${escapeHtml(cat.name)}`;
    btn.addEventListener("click", () => {
      state.editor.activeTab = idx;
      renderEditor();
    });
    tabsEl.appendChild(btn);
  });

  const finalTab = document.createElement("button");
  finalTab.type = "button";
  finalTab.className = `editor-tab${state.editor.activeTab === "final" ? " active" : ""}`;
  finalTab.innerHTML = `${SVG_ICONS.trophy} Ronda Final`;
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

  const metaBlock = document.createElement("div");
  metaBlock.className = "editor-q-block";
  metaBlock.innerHTML = `
    <div class="editor-field-row">
      <div style="width:130px">
        <label>Ícono (film, globe, book, zap, users)</label>
        <input type="text" class="editor-input" id="ed-cat-icon" value="${escapeHtml(cat.icon)}" maxlength="12" />
      </div>
      <div style="flex:1; min-width:200px">
        <label>Nombre de la Categoría</label>
        <input type="text" class="editor-input" id="ed-cat-name" value="${escapeHtml(cat.name)}" />
      </div>
      <label style="display:flex; align-items:center; gap:6px; cursor:pointer; padding-bottom:10px">
        <input type="checkbox" id="ed-cat-challenge" ${cat.isChallenge ? "checked" : ""} />
        Es categoría de Retos Exprés
      </label>
    </div>
  `;
  metaBlock.querySelector("#ed-cat-icon").addEventListener("input", (e) => (cat.icon = e.target.value));
  metaBlock.querySelector("#ed-cat-name").addEventListener("input", (e) => (cat.name = e.target.value));
  metaBlock.querySelector("#ed-cat-challenge").addEventListener("change", (e) => (cat.isChallenge = e.target.checked));
  bodyEl.appendChild(metaBlock);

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
    a.download = "preguntas-jeopardy.json";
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

  const colors = ["#58cc02", "#ffc800", "#1cb0f6", "#ff9600", "#ce82ff", "#ff4b4b"];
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

// ==================== HERRAMIENTAS DE MC & PUENTE PEERJS ====================
function addQuestionTime(seconds = 10) {
  state.timer.remaining += seconds;
  if (state.timer.remaining > state.timer.total) {
    state.timer.total = state.timer.remaining;
  }
  soundFX.playDing?.();
  updateTimerUI();
}

function swapCurrentQuestion() {
  if (!state.currentQuestion || typeof QUESTION_BANK === "undefined") return false;
  const { catIdx, qIdx, value } = state.currentQuestion;
  const cat = state.gameData.categories[catIdx];
  if (!cat) return false;
  const bankCat = QUESTION_BANK.categories.find((c) => c.id === cat.id);
  if (!bankCat || !bankCat.tiers?.[value]) return false;

  const currentQ = cat.questions[qIdx];
  if (currentQ?._bankId) markQuestionSeen(currentQ._bankId);

  const seen = loadSeenQuestions();
  const pool = bankCat.tiers[value].map((q, idx) => ({
    ...q,
    value,
    _bankId: `${bankCat.id}-${value}-${idx}`
  }));

  const others = pool.filter((q) => q.question !== currentQ?.question);
  const unseen = others.filter((q) => !seen.has(q._bankId));
  const candidates = unseen.length > 0 ? unseen : others.length > 0 ? others : pool;
  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  if (!picked) return false;

  cat.questions[qIdx] = {
    value,
    question: picked.question,
    answer: picked.answer,
    _bankId: picked._bankId
  };
  saveGameData(state.gameData);

  state.currentQuestion.attemptedWrong.clear();
  document.getElementById("q-text").textContent = picked.question;
  document.getElementById("a-text").textContent = picked.answer;
  document.getElementById("answer-box").classList.add("hidden");
  document.getElementById("btn-reveal-answer").classList.remove("hidden");
  const duration = cat.isChallenge ? Math.max(state.defaultTimerSeconds, 30) : state.defaultTimerSeconds;
  resetQuestionTimer(duration);
  renderModalScoringButtons();
  soundFX.playSelect();
  syncMc();
  return true;
}

function setPauseState(paused) {
  state.paused = Boolean(paused);
  const overlay = document.getElementById("pause-overlay");
  if (overlay) overlay.classList.toggle("hidden", !state.paused);
  syncMc();
}

function buildMcSnapshot() {
  const screen = document.getElementById("game-screen")?.classList.contains("active") ? "game" : "setup";
  const qModalOpen = !document.getElementById("question-modal")?.classList.contains("hidden");
  const finalOpen = !document.getElementById("final-modal")?.classList.contains("hidden");

  let currentQuestion = null;
  if (qModalOpen && state.currentQuestion) {
    const { catIdx, qIdx, value, isChallenge, attemptedWrong } = state.currentQuestion;
    const cat = state.gameData.categories[catIdx];
    const q = cat?.questions[qIdx];
    currentQuestion = {
      catIdx,
      qIdx,
      catName: cat?.name || "",
      value,
      isChallenge,
      question: q?.question || "",
      answer: q?.answer || "",
      answerRevealed: !document.getElementById("answer-box")?.classList.contains("hidden"),
      attemptedWrong: [...attemptedWrong],
      timer: {
        remaining: state.timer.remaining,
        total: state.timer.total,
        running: state.timer.running,
        suspensePlaying: state.timer.suspensePlaying
      }
    };
  }

  let finalStep = "wagers";
  if (!document.getElementById("final-step-podium")?.classList.contains("hidden")) finalStep = "podium";
  else if (!document.getElementById("final-step-question")?.classList.contains("hidden")) finalStep = "question";

  return {
    type: "SYNC",
    screen,
    paused: state.paused,
    muted: soundFX.muted,
    teams: state.teams.map((t) => ({ name: t.name, icon: t.icon, score: t.score })),
    activeTeamIndex: state.activeTeamIndex,
    categories: state.gameData.categories.map((cat, ci) => ({
      id: cat.id,
      name: cat.name,
      isChallenge: Boolean(cat.isChallenge),
      questions: cat.questions.map((q, qi) => ({
        value: q.value,
        used: state.usedTiles.has(`${ci}-${qi}`)
      }))
    })),
    currentQuestion,
    final: {
      open: finalOpen,
      step: finalStep,
      category: state.gameData.finalJeopardy.category,
      question: state.gameData.finalJeopardy.question,
      answer: state.gameData.finalJeopardy.answer,
      answerRevealed: !document.getElementById("final-answer-box")?.classList.contains("hidden"),
      wagers: state.final.wagers,
      results: state.final.results,
      remaining: state.final.remaining
    }
  };
}

function syncMc() {
  if (!state.mc.connections.length) return;
  const payload = buildMcSnapshot();
  state.mc.connections = state.mc.connections.filter((conn) => conn && conn.open);
  state.mc.connections.forEach((conn) => {
    try {
      conn.send(payload);
    } catch {
      // ignorar conexión cerrada
    }
  });
  updateMcIndicators();
}

function updateMcIndicators() {
  const connected = state.mc.connections.some((c) => c && c.open);
  document.querySelectorAll("[data-mc-dot]").forEach((dot) => {
    dot.classList.toggle("hidden", !connected);
  });
  const statusEl = document.getElementById("mc-status-badge");
  if (statusEl && state.mc.roomCode) {
    statusEl.textContent = connected
      ? `MC conectado (${state.mc.connections.filter((c) => c.open).length})`
      : "Esperando conexión del celular...";
    statusEl.classList.toggle("connected", connected);
    statusEl.classList.remove("error");
  }
}

function handleMcCommand(msg) {
  if (!msg || msg.type !== "CMD") return;
  soundFX.init();

  switch (msg.action) {
    case "startGame":
      if (document.getElementById("setup-screen").classList.contains("active")) {
        document.getElementById("btn-start-game").click();
      }
      break;
    case "openTile": {
      const key = `${msg.catIdx}-${msg.qIdx}`;
      if (!state.usedTiles.has(key) && state.gameData.categories[msg.catIdx]?.questions[msg.qIdx]) {
        openQuestion(msg.catIdx, msg.qIdx);
      }
      break;
    }
    case "swapQuestion":
      swapCurrentQuestion();
      break;
    case "toggleTimer":
      if (state.currentQuestion) toggleQuestionTimer();
      break;
    case "resetTimer":
      if (state.currentQuestion) resetQuestionTimer(state.timer.total);
      break;
    case "addTime":
      if (state.currentQuestion) addQuestionTime(Number(msg.seconds) || 10);
      break;
    case "toggleSuspense":
      document.getElementById("btn-suspense-toggle")?.click();
      break;
    case "toggleMute":
      toggleMuteUI();
      break;
    case "revealAnswer":
      if (state.currentQuestion) revealQuestionAnswer();
      break;
    case "scoreCorrect": {
      const team = state.teams[msg.teamIdx];
      if (state.currentQuestion && team && !state.currentQuestion.attemptedWrong.has(msg.teamIdx)) {
        team.score += state.currentQuestion.value;
        state.activeTeamIndex = msg.teamIdx;
        soundFX.playCorrect();
        closeQuestionModal(true);
      }
      break;
    }
    case "scoreWrong": {
      const team = state.teams[msg.teamIdx];
      if (state.currentQuestion && team && !state.currentQuestion.attemptedWrong.has(msg.teamIdx)) {
        team.score -= Math.floor(state.currentQuestion.value / 2);
        state.currentQuestion.attemptedWrong.add(msg.teamIdx);
        soundFX.playWrong();
        renderScoreboard();
        renderModalScoringButtons();
      }
      break;
    }
    case "closeNoPoints":
      if (state.currentQuestion) {
        state.activeTeamIndex = (state.activeTeamIndex + 1) % state.teams.length;
        closeQuestionModal(true);
      }
      break;
    case "adjustScore": {
      const team = state.teams[msg.teamIdx];
      if (team) {
        team.score += Number(msg.delta) || 0;
        renderScoreboard();
      }
      break;
    }
    case "setActiveTeam":
      if (state.teams[msg.teamIdx]) {
        state.activeTeamIndex = msg.teamIdx;
        renderScoreboard();
      }
      break;
    case "togglePause":
      setPauseState(!state.paused);
      break;
    case "rotateBoard":
      rotateGameFromBank(true);
      break;
    case "playSfx":
      if (msg.sfx === "drumroll") soundFX.playDrumroll?.();
      else if (msg.sfx === "applause") soundFX.playApplause?.();
      else if (msg.sfx === "buzzer") soundFX.playWrong();
      else if (msg.sfx === "ding") soundFX.playDing?.();
      break;
    case "openFinal":
      openFinalJeopardy();
      break;
    case "closeFinal":
      document.getElementById("btn-close-final")?.click();
      break;
    case "finalRevealQuestion":
      document.getElementById("btn-final-reveal-question")?.click();
      break;
    case "finalStartTimer":
      startFinalTimer();
      break;
    case "finalRevealAnswer":
      document.getElementById("btn-final-reveal-answer")?.click();
      break;
    case "finalJudge":
      if (state.teams[msg.teamIdx] && (msg.result === "correct" || msg.result === "wrong")) {
        state.final.results[msg.teamIdx] = msg.result;
        if (msg.result === "correct") soundFX.playCorrect();
        else soundFX.playWrong();
        renderFinalJudging();
      }
      break;
    case "finalShowWinner":
      showFinalPodium();
      break;
    case "finalNewGame":
      document.getElementById("btn-new-game-from-podium")?.click();
      break;
  }
}

function initMcHost() {
  const statusEl = document.getElementById("mc-status-badge");
  if (typeof Peer === "undefined") {
    if (statusEl) {
      statusEl.textContent = "Sin conexión a internet (PeerJS no cargó)";
      statusEl.classList.add("error");
    }
    return;
  }

  if (state.mc.peer && !state.mc.peer.destroyed && state.mc.roomCode) {
    renderMcConnectModal();
    return;
  }

  const code = String(Math.floor(1000 + Math.random() * 9000));
  state.mc.roomCode = code;
  const peerId = `jeopardy-mc-${code}`;
  const peer = new Peer(peerId);
  state.mc.peer = peer;

  renderMcConnectModal();

  peer.on("open", () => {
    updateMcIndicators();
  });

  peer.on("connection", (conn) => {
    state.mc.connections.push(conn);
    conn.on("open", () => {
      updateMcIndicators();
      syncMc();
      setTimeout(() => {
        document.getElementById("mc-modal")?.classList.add("hidden");
      }, 900);
    });
    conn.on("data", (data) => handleMcCommand(data));
    conn.on("close", () => {
      state.mc.connections = state.mc.connections.filter((c) => c !== conn);
      updateMcIndicators();
    });
  });

  peer.on("error", (err) => {
    if (statusEl) {
      statusEl.textContent = `Error de conexión: ${err.type || "reintenta"}`;
      statusEl.classList.add("error");
    }
  });
}

function renderMcConnectModal() {
  const code = state.mc.roomCode || "----";
  const baseUrl = window.location.href.split("?")[0].replace(/[^/]*$/, "");
  const mcUrl = `${baseUrl}mc.html?room=${code}`;

  document.getElementById("mc-room-code").textContent = code;
  document.getElementById("mc-url-input").value = mcUrl;
  document.getElementById("mc-qr-img").src =
    `https://api.qrserver.com/v1/create-qr-code/?size=210x210&margin=8&data=${encodeURIComponent(mcUrl)}`;
  updateMcIndicators();
}

function bindMcEvents() {
  const openModal = () => {
    document.getElementById("mc-modal")?.classList.remove("hidden");
    initMcHost();
  };
  document.getElementById("btn-open-mc-setup")?.addEventListener("click", openModal);
  document.getElementById("btn-open-mc-board")?.addEventListener("click", openModal);
  document.getElementById("btn-close-mc")?.addEventListener("click", () => {
    document.getElementById("mc-modal")?.classList.add("hidden");
  });
  document.getElementById("btn-copy-mc-url")?.addEventListener("click", () => {
    const val = document.getElementById("mc-url-input")?.value;
    if (val) navigator.clipboard?.writeText(val).catch(() => {});
  });
  document.getElementById("btn-resume-pause")?.addEventListener("click", () => setPauseState(false));
}
