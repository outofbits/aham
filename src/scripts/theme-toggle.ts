/**
 * theme-toggle.ts — Accessible Sanctuary Night Theme toggle controller.
 * Persists user preference to localStorage and updates aria attributes.
 */

export function initThemeToggle(): void {
  const toggleBtns = document.querySelectorAll<HTMLButtonElement>(".theme-toggle-btn");
  if (toggleBtns.length === 0) return;

  const getEffectiveTheme = (): "light" | "dark" => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const updateUI = (theme: "light" | "dark") => {
    const isDark = theme === "dark";
    toggleBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        isDark ? "Switch to warm daylight mode" : "Switch to restorative night sanctuary mode"
      );
      const icon = btn.querySelector(".theme-icon");
      if (icon) {
        icon.textContent = isDark ? "☀️" : "🌙";
      }
      const label = btn.querySelector(".theme-label");
      if (label) {
        label.textContent = isDark ? "Daylight Mode" : "Night Sanctuary";
      }
    });
  };

  let transitionTimer: number | null = null;

  const triggerThemeTransition = () => {
    // Respect user's motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("theme-transitioning");
    if (transitionTimer !== null) {
      window.clearTimeout(transitionTimer);
    }
    // 550ms matches the 0.5s CSS transition curve with a comfortable buffer
    transitionTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
      transitionTimer = null;
    }, 550);
  };

  const setTheme = (theme: "light" | "dark") => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("aaham-theme", theme);
    } catch {}
    updateUI(theme);
  };

  // Initial sync
  updateUI(getEffectiveTheme());

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = getEffectiveTheme();
      const next = current === "dark" ? "light" : "dark";
      triggerThemeTransition();
      setTheme(next);
    });
  });
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle);
  } else {
    initThemeToggle();
  }
}
