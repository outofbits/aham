import { test, expect } from "@playwright/test";

test.describe("Calming Box Breathing Exercise", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/crisis-help");
  });

  test("renders breathing card with play button and instructions", async ({ page }) => {
    const card = page.locator(".breathing-card");
    await expect(card).toBeVisible();

    const toggleBtn = page.locator("#breathing-toggle-btn");
    await expect(toggleBtn).toBeVisible();
    await expect(toggleBtn).toHaveAttribute("aria-pressed", "false");
  });

  test("toggles breathing exercise on and updates status labels", async ({ page }) => {
    const toggleBtn = page.locator("#breathing-toggle-btn");
    const container = page.locator("#breathing-orb-container");
    const resetBtn = page.locator("#breathing-reset-btn");

    await toggleBtn.click();
    await expect(toggleBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#breathing-btn-label")).toHaveText("Pause Breathing");
    await expect(resetBtn).toBeVisible();

    // Verify phase has been set
    await expect(container).toHaveAttribute("data-phase", "inhale");
  });

  test("resets breathing exercise back to idle state", async ({ page }) => {
    const toggleBtn = page.locator("#breathing-toggle-btn");
    const resetBtn = page.locator("#breathing-reset-btn");
    const container = page.locator("#breathing-orb-container");

    await toggleBtn.click();
    await expect(resetBtn).toBeVisible();

    await resetBtn.click();
    await expect(toggleBtn).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#breathing-btn-label")).toHaveText("Begin 4-4-4-4 Breathing");
    await expect(container).not.toHaveAttribute("data-phase");
  });

  test("toggles sound chime on and off", async ({ page }) => {
    const soundBtn = page.locator("#breathing-sound-btn");
    await expect(soundBtn).toBeVisible();
    await expect(soundBtn).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#breathing-sound-label")).toHaveText("Sound Off");

    await soundBtn.click();
    await expect(soundBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#breathing-sound-label")).toHaveText("Sound On");

    await soundBtn.click();
    await expect(soundBtn).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#breathing-sound-label")).toHaveText("Sound Off");
  });
});
