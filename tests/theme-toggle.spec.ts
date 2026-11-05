import { test, expect } from "@playwright/test";

test.describe("Website Light Mode Only Enforcement", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("dark mode buttons are completely removed from desktop and mobile views", async ({ page }) => {
    const desktopThemeBtn = page.locator(".desktop-theme-btn");
    const mobileThemeBtn = page.locator(".mobile-theme-btn");
    const anyThemeBtn = page.locator(".theme-toggle-btn");

    await expect(desktopThemeBtn).toHaveCount(0);
    await expect(mobileThemeBtn).toHaveCount(0);
    await expect(anyThemeBtn).toHaveCount(0);
  });

  test("website renders strictly in signature light mode sanctuary palette", async ({ page }) => {
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "light");

    // Verify background remains warm organic sanctuary canvas (#EAEFEB)
    const bodyBg = await page.evaluate(() => window.getComputedStyle(document.body).backgroundColor);
    // #EAEFEB translates to rgb(234, 239, 235)
    expect(bodyBg).toBe("rgb(234, 239, 235)");
  });
});
