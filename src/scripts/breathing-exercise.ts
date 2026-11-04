/**
 * breathing-exercise.ts — 4-4-4-4 Box Breathing interactive controller.
 * Accessible with live status updates and respects prefers-reduced-motion.
 */

type BreathPhase = "idle" | "inhale" | "hold-in" | "exhale" | "hold-out";

interface PhaseConfig {
  name: BreathPhase;
  label: string;
  durationSec: number;
}

const PHASES: PhaseConfig[] = [
  { name: "inhale", label: "Inhale slowly...", durationSec: 4 },
  { name: "hold-in", label: "Gently hold...", durationSec: 4 },
  { name: "exhale", label: "Slowly exhale...", durationSec: 4 },
  { name: "hold-out", label: "Rest & hold...", durationSec: 4 },
];

export function initBreathingExercise(): void {
  const container = document.getElementById("breathing-orb-container");
  const toggleBtn = document.getElementById("breathing-toggle-btn");
  const resetBtn = document.getElementById("breathing-reset-btn");
  const btnLabel = document.getElementById("breathing-btn-label");
  const btnIcon = document.getElementById("breathing-btn-icon");
  const phaseText = document.getElementById("breathing-phase-text");
  const timerCount = document.getElementById("breathing-timer-count");

  if (!container || !toggleBtn || !phaseText || !timerCount || !btnLabel || !btnIcon) {
    return;
  }

  let isRunning = false;
  let phaseIndex = 0;
  let secondsRemaining = 4;
  let timerId: number | null = null;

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
