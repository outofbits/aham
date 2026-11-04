import { test, expect } from "@playwright/test";

test.describe("Out-of-Network Insurance Calculator", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/services");
  });

  test("renders calculator with initial values", async ({ page }) => {
    const card = page.locator("#insurance-calculator-card");
    await expect(card).toBeVisible();

    const feeInput = page.locator("#calc-session-fee");
    await expect(feeInput).toHaveValue("100");

    const netCostVal = page.locator("#net-cost-val");
    await expect(netCostVal).toHaveText("40"); // 100 - (100 * 0.6) = 40
  });

  test("updates net cost when session fee is changed", async ({ page }) => {
    const feeInput = page.locator("#calc-session-fee");
    await feeInput.fill("150");

    const netCostVal = page.locator("#net-cost-val");
    // With 60% coverage, net cost is 150 - (150 * 0.6) = 60
    await expect(netCostVal).toHaveText("60");
    await expect(page.locator("#monthly-net-val")).toHaveText("$240");
  });

  test("expands the insurance verification checklist questions", async ({ page }) => {
    const checklistDetails = page.locator(".insurance-checklist-details");
    const summary = checklistDetails.locator("summary");

    await expect(checklistDetails).not.toHaveAttribute("open", "");
    await summary.click();
    await expect(checklistDetails).toHaveAttribute("open", "");
    await expect(checklistDetails).toContainText("Do I have out-of-network benefits");

    const printBtn = page.locator("#calc-print-checklist-btn");
    await expect(printBtn).toBeVisible();
    await expect(printBtn).toHaveText(/Print Checklist & Estimates/i);
  });
});
