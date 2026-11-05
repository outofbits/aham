/**
 * smooth-scroll.ts — Best-practice in-page section navigation.
 *
 * Provides buttery-smooth scrolling to [data-section] targets without
 * polluting the browser address bar with #id-name hash fragments.
 * Also guarantees immediate logo visibility when navigating directly
 * to non-landing pages.
 */

function scrollToSection(sectionName: string, smooth = true) {
  if (!sectionName) return;

  // Support data-section first, then id fallback
  const targetEl =
    document.querySelector<HTMLElement>(`[data-section="${sectionName}"]`) ||
    document.getElementById(sectionName);

  if (targetEl) {
    const header = document.querySelector<HTMLElement>(".header-outer");
    const headerHeight = header ? header.getBoundingClientRect().height : 80;
    const topPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;

    window.scrollTo({
      top: Math.max(0, topPos),
      behavior: smooth ? "smooth" : "auto",
    });

    // Strip hash so URL stays clean without #id-name
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }
}

function initLogoVisibility() {
  const isHome = window.location.pathname === "/" || window.location.pathname === "";
  if (!isHome) {
    const dock = document.getElementById("header-logo-dock");
    if (dock) {
      dock.classList.add("always-visible");
      const img = dock.querySelector<HTMLImageElement>(".brand-logo-img");
      if (img) {
        img.classList.add("always-visible");
        img.style.opacity = "1";
      }
    }
  }
}

function initSmoothScroll() {
  initLogoVisibility();

  // If page loaded with a hash (e.g. from /#contact), clean URL and scroll smoothly
  if (window.location.hash) {
    const section = window.location.hash.replace(/^#/, "");
    history.replaceState(null, "", window.location.pathname + window.location.search);
    window.addEventListener(
      "load",
      () => {
        setTimeout(() => scrollToSection(section, true), 120);
      },
      { once: true }
    );
  }

  // Intercept click on in-page section links
  document.addEventListener("click", (e) => {
    const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>("a");
    if (!anchor) return;

    const scrollTo = anchor.getAttribute("data-scroll-to");
    const href = anchor.getAttribute("href") || "";

    const isCurrentPageHome = window.location.pathname === "/" || window.location.pathname === "";
    const isSectionLink =
      scrollTo ||
      href.startsWith("#") ||
      (href.startsWith("/#") && isCurrentPageHome);

    if (!isSectionLink) return;

    const sectionName = scrollTo || href.replace(/^\/?#/, "");
    // Skip link to #main should retain natural keyboard focus handling
    if (!sectionName || sectionName === "main") return;

    const targetEl =
      document.querySelector<HTMLElement>(`[data-section="${sectionName}"]`) ||
      document.getElementById(sectionName);

    if (targetEl) {
      e.preventDefault();
      scrollToSection(sectionName, true);

      // Close mobile drawer if open
      const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
      const primaryNav = document.getElementById("primary-nav");
      if (menuToggle && primaryNav && primaryNav.classList.contains("is-open")) {
        menuToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
        document.body.classList.remove("menu-locked");
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSmoothScroll);
} else {
  initSmoothScroll();
}

