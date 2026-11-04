import { test, expect } from "@playwright/test";

test.describe("FAQ Live Search Filter", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/faq");
  });

  test("renders search input with clear accessibility label", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/Search topics/i);
    await expect(searchInput).toBeVisible();
    await expect(page.locator("#faq-search-count")).toContainText("Showing all");
  });

  test("filters questions in real-time as user types", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/Search topics/i);
    await searchInput.fill("payment");

    // Live count updates
    const countText = await page.locator("#faq-search-count").textContent();
    expect(countText).toMatch(/Showing \d+ of \d+ questions\./);

    // Matching question should be visible and opened
    const matchingItem = page.locator(".faq-item").filter({ hasText: /payment/i }).first();
    await expect(matchingItem).toBeVisible();
    await expect(matchingItem).toHaveAttribute("open", "");
  });

  test("shows clear button when text is entered and clears input when clicked", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/Search topics/i);
    const clearBtn = page.locator("#faq-search-clear");

    await expect(clearBtn).toBeHidden();
    await searchInput.fill("counselling");
    await expect(clearBtn).toBeVisible();

    await clearBtn.click();
    await expect(searchInput).toHaveValue("");
    await expect(page.locator("#faq-search-count")).toContainText("Showing all");
  });

  test("shows friendly fallback message when no questions match", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/Search topics/i);
    await searchInput.fill("xyznonexistentterm12345");

    await expect(page.locator("#faq-search-count")).toContainText("No questions found matching");
  });
});
