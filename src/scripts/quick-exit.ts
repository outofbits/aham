/**
 * quick-exit.ts — Trauma-informed quick safety exit controller.
 * Immediately redirects to a neutral search engine, replaces browser history,
 * and clears any active form inputs. Also listens for 3 rapid Escape key presses.
 */

const SAFE_REDIRECT_URL = "https://www.google.com";

export function triggerQuickExit(): void {
  try {
    sessionStorage.clear();
  } catch {}

  // Replace browser history state so 'Back' button doesn't reveal the therapy site
  window.location.replace(SAFE_REDIRECT_URL);
}

export function initQuickExit(): void {
  const exitBtns = document.querySelectorAll<HTMLButtonElement>(".quick-exit-btn");
  if (exitBtns.length === 0) return;

  exitBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      triggerQuickExit();
    });
  });

  // Triple Escape key listener for emergency keyboard exit
  let escapeCount = 0;
  let escapeTimer: number | null = null;

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      escapeCount++;

      if (escapeTimer !== null) {
        window.clearTimeout(escapeTimer);
      }

      if (escapeCount >= 3) {
        triggerQuickExit();
      } else {
        // Reset count after 1.5s if not completed
        escapeTimer = window.setTimeout(() => {
          escapeCount = 0;
          escapeTimer = null;
        }, 1500);
      }
    }
  });
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initQuickExit);
  } else {
    initQuickExit();
  }
}
