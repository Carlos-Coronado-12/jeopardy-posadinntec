// Motor de audio sintetizado (Web Audio API) — funciona 100% offline sin archivos MP3 externos

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.suspenseInterval = null;
    this.suspenseStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopSuspenseMusic();
    }
    return this.muted;
  }

  playTone(freq, duration, type = "sine", volume = 0.2, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Al seleccionar una casilla del tablero
  playSelect() {
    this.playTone(523.25, 0.12, "triangle", 0.22, 0);
    this.playTone(659.25, 0.14, "triangle", 0.22, 0.07);
    this.playTone(783.99, 0.22, "triangle", 0.25, 0.14);
  }

  // Al abrir un Reto Exprés
  playChallenge() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.14, "sawtooth", 0.14, i * 0.08);
    });
  }

  // Respuesta correcta (fanfarria alegre)
  playCorrect() {
    this.playTone(523.25, 0.14, "triangle", 0.25, 0);
    this.playTone(659.25, 0.14, "triangle", 0.25, 0.1);
    this.playTone(783.99, 0.14, "triangle", 0.25, 0.2);
    this.playTone(1046.5, 0.4, "triangle", 0.3, 0.3);
  }

  // Respuesta incorrecta (buzzer clásico)
  playWrong() {
    this.playTone(220, 0.25, "sawtooth", 0.2, 0);
    this.playTone(155, 0.45, "sawtooth", 0.22, 0.18);
  }

  // Tic-tac de últimos segundos
  playTick(urgent = false) {
    this.playTone(urgent ? 980 : 660, 0.06, "square", urgent ? 0.14 : 0.08, 0);
  }

  // Se acabó el tiempo
  playTimesUp() {
    this.playTone(300, 0.18, "sawtooth", 0.22, 0);
    this.playTone(250, 0.18, "sawtooth", 0.22, 0.18);
    this.playTone(180, 0.55, "sawtooth", 0.26, 0.36);
  }

  // Revelar respuesta
  playReveal() {
    this.playTone(440, 0.12, "sine", 0.18, 0);
    this.playTone(554.37, 0.22, "sine", 0.2, 0.1);
  }

  // Música de suspenso estilo concurso para Final Jeopardy (loop suave)
  startSuspenseMusic() {
    if (this.muted) return;
    this.stopSuspenseMusic();
    this.init();

    // Melodía rítmica de pensamiento (inspirada en concursos clásicos)
    const melody = [
      392.0, 523.25, 392.0, 329.63,
      392.0, 523.25, 392.0, 0,
      392.0, 523.25, 392.0, 523.25,
      659.25, 587.33, 523.25, 493.88
    ];
    this.suspenseStep = 0;

    const playStep = () => {
      if (this.muted) return;
      const note = melody[this.suspenseStep % melody.length];
      if (note > 0) {
        this.playTone(note, 0.26, "triangle", 0.14, 0);
      }
      // Bajo suave en tiempos pares
      if (this.suspenseStep % 2 === 0) {
        this.playTone(130.81, 0.15, "sine", 0.1, 0);
      }
      this.suspenseStep++;
    };

    playStep();
    this.suspenseInterval = setInterval(playStep, 360);
  }

  stopSuspenseMusic() {
    if (this.suspenseInterval) {
      clearInterval(this.suspenseInterval);
      this.suspenseInterval = null;
    }
  }

  // Fanfarria de victoria final
  playVictory() {
    const fanfare = [
      { f: 523.25, d: 0.14, t: 0 },
      { f: 523.25, d: 0.14, t: 0.15 },
      { f: 523.25, d: 0.14, t: 0.30 },
      { f: 659.25, d: 0.32, t: 0.45 },
      { f: 587.33, d: 0.16, t: 0.78 },
      { f: 659.25, d: 0.16, t: 0.96 },
      { f: 783.99, d: 0.55, t: 1.14 },
      { f: 1046.5, d: 0.7, t: 1.35 }
    ];
    fanfare.forEach((n) => this.playTone(n.f, n.d, "triangle", 0.26, n.t));
  }

  // Redoble de tambores (Soundboard MC)
  playDrumroll() {
    if (this.muted) return;
    this.init();
    for (let i = 0; i < 18; i++) {
      const freq = 140 + (i % 3) * 28 + i * 3;
      const vol = 0.08 + (i / 18) * 0.14;
      this.playTone(freq, 0.055, "triangle", vol, i * 0.085);
    }
    this.playTone(523.25, 0.38, "triangle", 0.26, 18 * 0.085);
  }

  // Ding / tiempo extra (Soundboard MC)
  playDing() {
    this.playTone(1046.5, 0.16, "sine", 0.24, 0);
    this.playTone(1318.5, 0.32, "sine", 0.22, 0.09);
  }

  // Fanfarria rápida / aplauso (Soundboard MC)
  playApplause() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, 0.18, "triangle", 0.22, i * 0.065);
    });
  }
}

const soundFX = new SoundEngine();
