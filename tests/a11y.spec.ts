/**
 * a11y.spec.ts — accessibility tests using axe-core.
 * Phase 1: basic axe scan on the home page.
 * Full coverage added in Phase 5.
 */
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home page passes axe accessibility scan", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

