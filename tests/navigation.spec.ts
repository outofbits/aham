/**
 * navigation.spec.ts — verifies in-page header/footer navigation and accessibility landmarks.
 */
import { test, expect } from "@playwright/test";

test("home page loads with correct title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Individual Therapy.*Serenity Path Counseling/);
});

test("skip link is the first focusable element", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.locator(".skip-link");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveAttribute("href", "#main");
});

test("header navigation links exist on desktop", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "Desktop-only test");
  await page.goto("/");
  const nav = page.locator('nav[aria-label="Main"]');
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("link", { name: "About" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Services & Fees" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Approach" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "FAQ" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
});

test("mobile menu toggle opens navigation", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-only test");
  await page.goto("/");
  const nav = page.locator('nav[aria-label="Main"]');
  // Nav should be hidden initially on mobile
  await expect(nav).toBeHidden();
  // Click the hamburger to open
  const toggle = page.locator(".menu-toggle");
  await toggle.click();
  await expect(nav).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
});

test("footer has crisis help link", async ({ page }) => {
  await page.goto("/");
  const crisisLink = page.locator('footer a[href="#crisis"]');
  await expect(crisisLink).toBeVisible();
});

test("sticky mobile CTA bar is visible on mobile only", async ({ page, isMobile }) => {
  await page.goto("/");
  const stickyBar = page.locator(".sticky-mobile-bar");
  if (isMobile) {
    await expect(stickyBar).toBeVisible();
  } else {
    await expect(stickyBar).toBeHidden();
  }
});
