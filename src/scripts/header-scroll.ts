/**
 * header-scroll.ts — Dynamic Island width contraction effect for desktop header (> 1120px).
 *
 * When the user is within the hero section, the header sits in an expansive,
 * relaxed state (> 1120px, 78rem / 1248px).
 * When scrolled past the hero section, it smoothly contracts like an Apple Dynamic Island
 * back to 1120px (70rem).
 *
 * Active only on screens > 1120px; smaller screens maintain standard responsive layout.
 */

function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>(".header-outer");
  if (!header) return;

  const heroSection = document.getElementById("top") || document.querySelector<HTMLElement>(".hero-section");

  if (heroSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If hero is intersecting (visible near the top), header is in expansive mode
          if (entry.isIntersecting) {
            header.classList.remove("header-compact");
          } else {
            // Once scrolled past hero section, contract to 1120px Dynamic Island
            header.classList.add("header-compact");
          }
        });
      },
      {
        rootMargin: "-80px 0px 0px 0px",
        threshold: 0,
      }
    );

    observer.observe(heroSection);
  } else {
    // Fallback or subpages without hero: toggle based on scroll position
    const onScroll = () => {
      if (window.scrollY > 120) {
        header.classList.add("header-compact");
      } else {
        header.classList.remove("header-compact");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeaderScroll);
} else {
  initHeaderScroll();
}

document.addEventListener("astro:page-load", initHeaderScroll);

