/**
 * mobile-menu.ts — toggles the mobile navigation menu.
 *
 * Handles:
 *  - Click on hamburger button to open/close
 *  - Click on in-page anchor links to close drawer
 *  - Escape key to close and return focus to toggle button
 *  - Clicking outside the nav to close
 */

const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const nav = document.querySelector<HTMLElement>("#primary-nav");

if (toggle && nav) {
  function openMenu(): void {
    toggle!.setAttribute("aria-expanded", "true");
    toggle!.setAttribute("aria-label", "Close menu");
    nav!.setAttribute("data-open", "");
  }

  function closeMenu(): void {
    toggle!.setAttribute("aria-expanded", "false");
    toggle!.setAttribute("aria-label", "Open menu");
    nav!.removeAttribute("data-open");
    toggle!.focus();
  }

  function isOpen(): boolean {
    return toggle!.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", () => {
    if (isOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when an in-page anchor link inside the menu is tapped
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isOpen()) {
        closeMenu();
      }
    });
  });

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape" && isOpen()) {
      closeMenu();
    }
  });

  // Close when clicking outside
  document.addEventListener("click", (e: MouseEvent) => {
    if (
      isOpen() &&
      !nav.contains(e.target as Node) &&
      !toggle.contains(e.target as Node)
    ) {
      closeMenu();
    }
  });
}
