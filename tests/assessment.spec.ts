import { test, expect } from "@playwright/test";

test.describe("Self-Reflection Assessment Tool", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/assessment");
  });

  test("renders reflection tool with 4 questions and submit button", async ({ page }) => {
    const fieldsets = page.locator(".question-fieldset");
    await expect(fieldsets).toHaveCount(4);

    const submitBtn = page.getByRole("button", { name: /View Gentle Reflection/i });
    await expect(submitBtn).toBeVisible();
  });

  test("evaluates responses and displays compassionate summary", async ({ page }) => {
    // Select answers for all 4 questions
    await page.locator("input[name='q1'][value='2']").check();
    await page.locator("input[name='q2'][value='2']").check();
    await page.locator("input[name='q3'][value='1']").check();
    await page.locator("input[name='q4'][value='2']").check();

    const submitBtn = page.getByRole("button", { name: /View Gentle Reflection/i });
    await submitBtn.click();

    const resultBox = page.locator("#assessment-result");
    await expect(resultBox).toBeVisible();

    // Verify recommendations are rendered
    const actionItems = page.locator("#result-action-list li");
    expect(await actionItems.count()).toBeGreaterThanOrEqual(1);

    const printBtn = page.locator("#assessment-print-btn");
    await expect(printBtn).toBeVisible();
    await expect(printBtn).toHaveText(/Print \/ Save Summary/i);
  });

  test("resets assessment when retake button is clicked", async ({ page }) => {
    await page.locator("input[name='q1'][value='1']").check();
    await page.locator("input[name='q2'][value='1']").check();
    await page.locator("input[name='q3'][value='1']").check();
    await page.locator("input[name='q4'][value='1']").check();

    await page.getByRole("button", { name: /View Gentle Reflection/i }).click();

    const resultBox = page.locator("#assessment-result");
    await expect(resultBox).toBeVisible();

    const resetBtn = page.locator("#assessment-reset-btn");
    await resetBtn.click();

    await expect(resultBox).toBeHidden();
  });
});
