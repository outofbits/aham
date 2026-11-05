/**
 * header-scroll.ts — Smooth scroll-reactive navbar controller.
 *
 * Requirements:
 * - Desktop only (>= 960px): On mobile, the header is already small and remains fixed.
 * - Initial state (over hero section): Header takes ~70% width with relaxed enlarged items (1.05rem),
 *   spaced with justify-between across:
 *     1. Logo (brand lockup)
 *     2. Menu items
 *     3. Darkmode toggle + CTA button
 * - Scrolled state (scrolled past hero section): Smoothly shrinks in width back to compact size,
 *   with menu items and CTA text shrinking down to the exact footer text size (0.9rem).
 * - Scrolling back into hero section: Smoothly returns to the 70% width expanded state.
 */

export function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>(".header-outer");
  const container = document.querySelector<HTMLElement>(".header-container");
  const navbarPill = document.querySelector<HTMLElement>(".navbar-pill");
  if (!header || !container || !navbarPill) return;

  const DESKTOP_BREAKPOINT = 960;
  let ticking = false;

  const getHeroElement = (): HTMLElement | null => {
    return document.querySelector<HTMLElement>(
      ".hero-section, .about-hero, .services-hero, .faq-hero, .contact-hero, .crisis-hero"
    );
  };

  const isPastHero = (): boolean => {
    // Only apply on desktop
    if (window.innerWidth < DESKTOP_BREAKPOINT) return false;

    const hero = getHeroElement();
    if (hero) {
      const heroRect = hero.getBoundingClientRect();
      // Scrolled past hero section when its bottom edge reaches near the top of the viewport
      return heroRect.bottom <= 120;
    }

    // Fallback for pages without a dedicated hero element: 300px
    return window.scrollY > 300;
  };

  const updateHeaderScroll = () => {
    const isDesktop = window.innerWidth >= DESKTOP_BREAKPOINT;

    if (!isDesktop) {
      header.classList.remove("scrolled");
      container.classList.remove("scrolled");
      navbarPill.classList.remove("scrolled");
      ticking = false;
      return;
    }

    const pastHero = isPastHero();
    header.classList.toggle("scrolled", pastHero);
    container.classList.toggle("scrolled", pastHero);
    navbarPill.classList.toggle("scrolled", pastHero);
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

  window.addEventListener(
    "resize",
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
