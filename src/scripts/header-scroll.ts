/**
 * header-scroll.ts — Smooth scroll-reactive navbar controller.
 *
 * Behavior:
 * - At rest (top of page): Menu items and CTA button are comfortably enlarged (1.05rem).
 * - On scroll (scrollY > 24px): Smoothly transitions down to the exact footer text size (0.9rem).
 * - Scrolling back to top: Smoothly returns to the relaxed, enlarged size.
 */

export function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>(".header-outer");
  const navbarPill = document.querySelector<HTMLElement>(".navbar-pill");
  if (!header || !navbarPill) return;

  const SCROLL_THRESHOLD = 24;
  let ticking = false;

  const updateHeaderScroll = () => {
    const isScrolled = window.scrollY > SCROLL_THRESHOLD;
    header.classList.toggle("scrolled", isScrolled);
    navbarPill.classList.toggle("scrolled", isScrolled);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Initial evaluation on load
  updateHeaderScroll();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeaderScroll);
  } else {
    initHeaderScroll();
  }
}

document.addEventListener("astro:page-load", initHeaderScroll);
