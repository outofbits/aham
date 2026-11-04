import { test, expect } from "@playwright/test";

test.describe("Sanctuary Night Mode Theme Switcher", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders theme toggle button with accessible label", async ({ page }) => {
    const themeBtn = page.locator(".desktop-theme-btn");
    await expect(themeBtn).toBeVisible();
    await expect(themeBtn).toHaveAttribute("aria-label", /Switch to/i);
  });

  test("toggles theme to dark and sets html attribute and localStorage", async ({ page }) => {
    const themeBtn = page.locator(".desktop-theme-btn");

    await themeBtn.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(themeBtn).toHaveAttribute("aria-pressed", "true");

    const storedTheme = await page.evaluate(() => localStorage.getItem("aaham-theme"));
    expect(storedTheme).toBe("dark");

    // Toggle back to light
    await themeBtn.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(themeBtn).toHaveAttribute("aria-pressed", "false");

    const updatedTheme = await page.evaluate(() => localStorage.getItem("aaham-theme"));
    expect(updatedTheme).toBe("light");
  });

  test("applies smooth theme-transitioning class during theme toggle", async ({ page }) => {
    const themeBtn = page.locator(".desktop-theme-btn");
    await themeBtn.click();
    
    // Immediately after click, html should have theme-transitioning class
    const hasTransitionClass = await page.evaluate(() =>
      document.documentElement.classList.contains("theme-transitioning")
    );
    expect(hasTransitionClass).toBe(true);

    // After the transition period, class should be cleanly removed
    await page.waitForTimeout(650);
    const hasTransitionClassAfter = await page.evaluate(() =>
      document.documentElement.classList.contains("theme-transitioning")
    );
    expect(hasTransitionClassAfter).toBe(false);
  });
});
