/**
 * mobile.spec.ts — Mobile-specific responsive tests (viewport 360px & touch devices).
 */
import { test, expect } from "@playwright/test";

test.describe("Mobile viewport tests (360px)", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test("no horizontal overflow on mobile viewport", async ({ page }) => {
    await page.goto("/");
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });

  test("sticky mobile call CTA bar is visible on mobile", async ({ page }) => {
    await page.goto("/");
    const stickyBar = page.locator(".sticky-mobile-bar");
    await expect(stickyBar).toBeVisible();
    const ctaButton = stickyBar.locator("a");
    await expect(ctaButton).toBeVisible();
    await expect(ctaButton).toHaveAttribute("href", /tel:|#contact/);
  });

  test("mobile hamburger menu opens and closes cleanly", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator(".menu-toggle");
    await expect(toggle).toBeVisible();

    const nav = page.locator('nav[aria-label="Main"]');
    await expect(nav).toBeHidden();

    // Tap to open
    await toggle.click();
    await expect(nav).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    // Tap to close
    await toggle.click();
    await expect(nav).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("hero sanctuary cube scales down responsively on 360px screen", async ({ page }) => {
    await page.goto("/");
    const cubeViewport = page.locator(".cube-viewport");
    await expect(cubeViewport).toBeVisible();

    const box = await cubeViewport.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      // Must not exceed screen width with padding
      expect(box.width).toBeLessThanOrEqual(320);
    }
  });

  test("prefers-reduced-motion immediately shows docked header logo on mobile", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const headerLogo = page.locator("#header-logo-dock .brand-logo-img");
    await expect(headerLogo).toHaveCSS("opacity", "1");

    const cubeTrack = page.locator("#hero-cube-track");
    await expect(cubeTrack).toHaveClass(/rotated/);
  });
});
