import { test, expect } from "@playwright/test";

test.describe("Discreet Quick Safety Exit", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders quick exit button with clear accessibility label", async ({ page }) => {
    const quickExitBtn = page.locator(".quick-exit-btn");
    await expect(quickExitBtn).toBeVisible();
    await expect(quickExitBtn).toHaveText(/Quick Exit/i);
  });

  test("clicking quick exit button redirects away to neutral search engine", async ({ page }) => {
    const quickExitBtn = page.locator(".quick-exit-btn");

    // Intercept navigation to verify destination
    const navigationPromise = page.waitForURL(/google\.com/i);
    await quickExitBtn.click();
    await navigationPromise;
    expect(page.url()).toContain("google.com");
  });
});
