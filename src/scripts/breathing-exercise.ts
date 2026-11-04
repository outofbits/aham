/**
 * breathing-exercise.ts — 4-4-4-4 Box Breathing interactive controller.
 * Accessible with live status updates, Web Audio chime synthesis,
 * and strict prefers-reduced-motion compliance.
 */

type BreathPhase = "idle" | "inhale" | "hold-in" | "exhale" | "hold-out";

interface PhaseConfig {
  name: BreathPhase;
  label: string;
  durationSec: number;
  freq: number;
}

const PHASES: PhaseConfig[] = [
  { name: "inhale", label: "Inhale slowly...", durationSec: 4, freq: 432 },
  { name: "hold-in", label: "Gently hold...", durationSec: 4, freq: 528 },
  { name: "exhale", label: "Slowly exhale...", durationSec: 4, freq: 384 },
  { name: "hold-out", label: "Rest & hold...", durationSec: 4, freq: 320 },
];

export function initBreathingExercise(): void {
  const container = document.getElementById("breathing-orb-container");
  const toggleBtn = document.getElementById("breathing-toggle-btn");
  const resetBtn = document.getElementById("breathing-reset-btn");
  const soundBtn = document.getElementById("breathing-sound-btn");
  const soundIcon = document.getElementById("breathing-sound-icon");
  const soundLabel = document.getElementById("breathing-sound-label");
  const btnLabel = document.getElementById("breathing-btn-label");
  const btnIcon = document.getElementById("breathing-btn-icon");
  const phaseText = document.getElementById("breathing-phase-text");
  const timerCount = document.getElementById("breathing-timer-count");

  if (!container || !toggleBtn || !phaseText || !timerCount || !btnLabel || !btnIcon) {
    return;
  }

  let isRunning = false;
  let soundEnabled = false;
  let audioCtx: AudioContext | null = null;
  let phaseIndex = 0;
  let secondsRemaining = 4;
  let timerId: number | null = null;

  const playChime = (freq: number) => {
    if (!soundEnabled) return;
    try {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return;
      if (!audioCtx) audioCtx = new AudioCtxClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.1);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 1.15);
    } catch {}
  };

  const updateDisplay = () => {
    const currentPhase = PHASES[phaseIndex];
    container.setAttribute("data-phase", currentPhase.name);
    phaseText.textContent = currentPhase.label;
    timerCount.textContent = `${secondsRemaining}s`;
  };

  const tick = () => {
    secondsRemaining--;

    if (secondsRemaining <= 0) {
      phaseIndex = (phaseIndex + 1) % PHASES.length;
      secondsRemaining = PHASES[phaseIndex].durationSec;
      playChime(PHASES[phaseIndex].freq);
    }

    updateDisplay();
  };

  const startExercise = () => {
    isRunning = true;
    toggleBtn.setAttribute("aria-pressed", "true");
    btnLabel.textContent = "Pause Breathing";
    btnIcon.textContent = "⏸";
    if (resetBtn) resetBtn.style.display = "inline-block";

    updateDisplay();
    playChime(PHASES[phaseIndex].freq);
    timerId = window.setInterval(tick, 1000);
  };

  const pauseExercise = () => {
    isRunning = false;
    toggleBtn.setAttribute("aria-pressed", "false");
    btnLabel.textContent = "Resume Breathing";
    btnIcon.textContent = "▶";

    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const resetExercise = () => {
    pauseExercise();
    phaseIndex = 0;
    secondsRemaining = 4;
    container.removeAttribute("data-phase");
    phaseText.textContent = "Inhale";
    timerCount.textContent = "4s";
    btnLabel.textContent = "Begin 4-4-4-4 Breathing";
    if (resetBtn) resetBtn.style.display = "none";
  };

  toggleBtn.addEventListener("click", () => {
    if (isRunning) {
      pauseExercise();
    } else {
      startExercise();
    }
  });

  if (soundBtn && soundIcon && soundLabel) {
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
      soundIcon.textContent = soundEnabled ? "🔔" : "🔇";
      soundLabel.textContent = soundEnabled ? "Sound On" : "Sound Off";
      if (soundEnabled && isRunning) {
        playChime(PHASES[phaseIndex].freq);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetExercise);
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBreathingExercise);
  } else {
    initBreathingExercise();
  }
}
