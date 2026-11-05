/**
 * navigation.spec.ts — verifies in-page header/footer navigation and accessibility landmarks.
 */
import { test, expect } from "@playwright/test";

test("home page loads with correct title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/.*Aaham/);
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

test("desktop header takes 70% width initially with justify-between layout and shrinks past hero section", async ({
  page,
  isMobile,
}) => {
  test.skip(!!isMobile, "Desktop-only test");
  await page.goto("/");

  const container = page.locator(".header-container");
  const navbarPill = page.locator(".navbar-pill");
  const firstNavLink = page.locator(".nav-link").first();
  const ctaBtn = page.locator(".header-cta-btn");
  const footerNavLink = page.locator(".footer-nav-link").first();

  // Initial state (at top of page / over hero):
  // 1. Not scrolled
  await expect(navbarPill).not.toHaveClass(/scrolled/);
  await expect(container).not.toHaveClass(/scrolled/);

  // 2. Initial expanded text size (~1.05rem = 16.8px)
  const initialNavSize = await firstNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);
  const initialCtaSize = await ctaBtn.evaluate((el) => window.getComputedStyle(el).fontSize);
  expect(parseFloat(initialNavSize)).toBeGreaterThan(16);
  expect(parseFloat(initialCtaSize)).toBeGreaterThan(16);

  // 3. Initial width: header container takes 70% width on desktop
  const initialContainerWidth = await container.evaluate((el) => el.getBoundingClientRect().width);
  const viewportWidth = await page.evaluate(() => window.innerWidth);
  const widthRatio = initialContainerWidth / viewportWidth;
  expect(widthRatio).toBeGreaterThanOrEqual(0.65);
  expect(widthRatio).toBeLessThanOrEqual(0.75);

  // 4. Still unscrolled while reading inside the hero section (e.g. 250px)
  await page.evaluate(() => window.scrollTo(0, 250));
  await page.waitForTimeout(200);
  await expect(navbarPill).not.toHaveClass(/scrolled/);

  // 5. Scroll past the hero section (e.g. 1100px)
  await page.evaluate(() => window.scrollTo(0, 1100));
  await page.waitForTimeout(400);

  // Scrolled state: navbar-pill and container have scrolled class
  await expect(navbarPill).toHaveClass(/scrolled/);
  await expect(container).toHaveClass(/scrolled/);

  // Container width contracts back to compact island size
  const scrolledContainerWidth = await container.evaluate((el) => el.getBoundingClientRect().width);
  expect(scrolledContainerWidth).toBeLessThan(initialContainerWidth);

  // Font size matches footer nav link (0.9rem = 14.4px)
  const scrolledNavSize = await firstNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);
  const scrolledCtaSize = await ctaBtn.evaluate((el) => window.getComputedStyle(el).fontSize);
  const footerSize = await footerNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);

  expect(scrolledNavSize).toBe(footerSize);
  expect(scrolledCtaSize).toBe(footerSize);

  // Scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);

  // Returns back to initial enlarged size and width
  await expect(navbarPill).not.toHaveClass(/scrolled/);
  await expect(container).not.toHaveClass(/scrolled/);
  const returnedNavSize = await firstNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);
  expect(returnedNavSize).toBe(initialNavSize);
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

test("butterfly takes flight into header and cube rotates to therapy scene", async ({ page }) => {
  test.setTimeout(30000);
  await page.goto("/");
  // Initial state: original butterfly rests in hero cube
  const heroBf = page.locator("#hero-butterfly-static");
  await expect(heroBf).toBeVisible();

  const headerLogo = page.locator("#header-logo-dock .brand-logo-img");
  // Starts empty before butterfly arrives
  await expect(headerLogo).toHaveCSS("opacity", "0");

  const cubeTrack = page.locator("#hero-cube-track");
  await expect(cubeTrack).toBeVisible();

  // At 5.5s (mid-flight: 3.0s delay + 2.5s into 5.6s flight): verify flight stage is active and wings are flapping
  await page.waitForTimeout(5500);
  const flightStage = page.locator("#butterfly-flight-stage");
  await expect(flightStage).toBeVisible();
  const flightBfStage = page.locator("#flight-butterfly .butterfly-stage");
  await expect(flightBfStage).toHaveClass(/flapping/);
  const leftWing = page.locator("#flight-butterfly .wing-left");
  const animationName = await leftWing.evaluate((el) => window.getComputedStyle(el).animationName);
  expect(animationName).toContain("flapLeftSmooth");

  // Wait for the flight to complete (4.2s more = 9.7s total > 3.0s delay + 5.6s flight duration = 8.6s)
  await page.waitForTimeout(4200);

  // After flight finishes:
  // 1. Header logo is revealed and docked
  await expect(headerLogo).toHaveCSS("opacity", "1", { timeout: 10000 });
  const headerDock = page.locator("#header-logo-dock");
  await expect(headerDock).toHaveClass(/merged/, { timeout: 10000 });

  // 2. Cube has rotated to reveal the therapy session scene
  await expect(cubeTrack).toHaveClass(/rotated/);

  // 3. Flight butterfly is cleanly hidden (preventing duplicate logos on viewport resize)
  const flightButterfly = page.locator("#flight-butterfly");
  await expect(flightButterfly).toBeHidden();

  // 4. Verify resizing between mobile and desktop leaves no duplicate logos
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(200);
  await expect(flightButterfly).toBeHidden();
  await expect(headerLogo).toBeVisible();

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(200);
  await expect(flightButterfly).toBeHidden();
  await expect(headerLogo).toBeVisible();
});
