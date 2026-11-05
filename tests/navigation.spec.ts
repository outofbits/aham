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
  await expect(nav.getByRole("link", { name: "Mission" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Vision" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Consultation" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "FAQ" })).toBeVisible();
});

test("header menu items and CTA button text size match footer menu items text size", async ({
  page,
  isMobile,
}) => {
  test.skip(!!isMobile, "Desktop-only test");
  await page.goto("/");

  const firstNavLink = page.locator(".nav-link").first();
  const ctaBtn = page.locator(".header-cta-btn");
  const footerNavLink = page.locator(".footer-nav-link").first();

  const navSize = await firstNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);
  const ctaSize = await ctaBtn.evaluate((el) => window.getComputedStyle(el).fontSize);
  const footerSize = await footerNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);

  // Both header nav links and CTA button match the footer nav links (0.9rem = 14.4px)
  expect(navSize).toBe(footerSize);
  expect(ctaSize).toBe(footerSize);
  expect(parseFloat(navSize)).toBeCloseTo(14.4, 0);

  // Verify size remains constant regardless of scroll
  await page.evaluate(() => window.scrollTo(0, 800));
  await page.waitForTimeout(100);

  const scrolledNavSize = await firstNavLink.evaluate((el) => window.getComputedStyle(el).fontSize);
  const scrolledCtaSize = await ctaBtn.evaluate((el) => window.getComputedStyle(el).fontSize);
  expect(scrolledNavSize).toBe(footerSize);
  expect(scrolledCtaSize).toBe(footerSize);
});

test("brand name and tagline capitalization style is switched on header and footer", async ({
  page,
}) => {
  await page.goto("/");

  const headerName = page.locator("header .brand-name");
  const headerTagline = page.locator("header .brand-tagline");
  const footerName = page.locator("footer .brand-name");
  const footerTagline = page.locator("footer .brand-tagline");

  const headerNameTransform = await headerName.evaluate(
    (el) => window.getComputedStyle(el).textTransform
  );
  const headerTaglineTransform = await headerTagline.evaluate(
    (el) => window.getComputedStyle(el).textTransform
  );
  const footerNameTransform = await footerName.evaluate(
    (el) => window.getComputedStyle(el).textTransform
  );
  const footerTaglineTransform = await footerTagline.evaluate(
    (el) => window.getComputedStyle(el).textTransform
  );

  expect(headerNameTransform).toBe("uppercase");
  expect(headerTaglineTransform).toBe("capitalize");
  expect(footerNameTransform).toBe("uppercase");
  expect(footerTaglineTransform).toBe("capitalize");
});

test("CTA buttons maintain pure white text color on hover", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "Desktop-only test");
  await page.goto("/");

  const heroBtn = page.locator(".hero-actions a.btn-primary");
  const headerBtn = page.locator(".header-cta-btn");

  // Initial color
  await expect(heroBtn).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(headerBtn).toHaveCSS("color", "rgb(255, 255, 255)");

  // Hover states
  await heroBtn.hover();
  await expect(heroBtn).toHaveCSS("color", "rgb(255, 255, 255)");

  await headerBtn.hover();
  await expect(headerBtn).toHaveCSS("color", "rgb(255, 255, 255)");
});

test("desktop header behaves like dynamic island contracting from >1120px to 1120px on scroll", async ({
  page,
  isMobile,
}) => {
  test.skip(!!isMobile, "Desktop-only test");
  // Set wide desktop viewport > 1120px
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const headerContainer = page.locator(".header-container");
  const headerOuter = page.locator(".header-outer");

  // Initial state: expansive width > 1120px (78rem = 1248px)
  await expect(headerOuter).not.toHaveClass(/header-compact/);
  const initialMaxWidth = await headerContainer.evaluate((el) => window.getComputedStyle(el).maxWidth);
  const initialWidth = await headerContainer.evaluate((el) => el.getBoundingClientRect().width);
  expect(parseFloat(initialMaxWidth)).toBeGreaterThan(1120);
  expect(initialWidth).toBeGreaterThan(1120);

  // Scroll past hero section (> 800px)
  await page.evaluate(() => window.scrollTo(0, 1000));
  await page.waitForTimeout(200);

  // Scrolled state: contracted Dynamic Island (70rem = 1120px)
  await expect(headerOuter).toHaveClass(/header-compact/);
  const contractedMaxWidth = await headerContainer.evaluate((el) => window.getComputedStyle(el).maxWidth);
  const contractedWidth = await headerContainer.evaluate((el) => el.getBoundingClientRect().width);
  expect(parseFloat(contractedMaxWidth)).toBeCloseTo(1120, 0);
  expect(contractedWidth).toBeLessThanOrEqual(1120);

  // Scroll back to top: returns to expansive width
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await expect(headerOuter).not.toHaveClass(/header-compact/);
  const restoredMaxWidth = await headerContainer.evaluate((el) => window.getComputedStyle(el).maxWidth);
  expect(parseFloat(restoredMaxWidth)).toBeGreaterThan(1120);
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

test("footer has crisis help link and crisis notice strip", async ({ page }) => {
  await page.goto("/");
  const crisisLink = page.locator('footer a[href="#crisis"]');
  await expect(crisisLink).toBeVisible();
  const crisisStrip = page.locator("footer #crisis");
  await expect(crisisStrip).toBeVisible();
  await expect(crisisStrip).toContainText("This website is not a crisis service");
});

test("footer has privacy policy and terms links", async ({ page }) => {
  await page.goto("/");
  const privacyLink = page.locator('footer a[href="/privacy"]');
  const termsLink = page.locator('footer a[href="/terms"]');
  await expect(privacyLink).toBeVisible();
  await expect(termsLink).toBeVisible();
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

test("butterfly rests atop hero therapy art and takes flight into header logo dock", async ({ page }) => {
  test.setTimeout(30000);
  await page.goto("/");
  // Initial state: original butterfly rests organically atop hero illustration
  const heroBf = page.locator("#hero-butterfly-static");
  await expect(heroBf).toBeVisible();

  const headerLogo = page.locator("#header-logo-dock .brand-logo-img");
  // Starts empty before butterfly arrives
  await expect(headerLogo).toHaveCSS("opacity", "0");

  const heroArtImg = page.locator(".hero-art-img");
  await expect(heroArtImg).toBeVisible();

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

  // 2. Line-art psychotherapy artwork remains continuously visible
  await expect(heroArtImg).toBeVisible();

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

test("header logo is immediately visible on non-landing pages", async ({ page }) => {
  await page.goto("/privacy");
  const headerLogo = page.locator("#header-logo-dock .brand-logo-img");
  await expect(headerLogo).toBeVisible();
  await expect(headerLogo).toHaveCSS("opacity", "1");
});

test("in-page smooth scrolling does not append #id to the browser URL", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "Desktop link click verification");
  await page.goto("/");
  const aboutLink = page.locator('nav[aria-label="Main"]').getByRole("link", { name: "About" });
  await aboutLink.click();
  await page.waitForTimeout(400);
  expect(page.url()).not.toContain("#");
  expect(page.url()).toMatch(/\/$/);
});
