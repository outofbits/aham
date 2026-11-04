/**
 * links.spec.ts — verifies that all internal navigation links across pages resolve to valid routes.
 */
import { test, expect } from "@playwright/test";

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/contact",
  "/faq",
  "/assessment",
  "/crisis-help",
  "/privacy",
  "/accessibility",
  "/404",
];

test.describe("Internal links integrity", () => {
  for (const route of ROUTES) {
    test(`all internal links on ${route} are valid`, async ({ page }) => {
      await page.goto(route);
      const links = await page.locator("a[href^='/']").all();

      for (const link of links) {
        const href = await link.getAttribute("href");
        if (!href || href.startsWith("/#") || href.includes("mailto:") || href.includes("tel:")) {
          continue;
        }

        // Strip hash fragment if any
        const urlPath = href.split("#")[0];
        if (!urlPath) continue;

        const response = await page.request.get(urlPath);
        expect(response.status(), `Broken link found: ${href} on ${route}`).toBeLessThan(400);
      }
    });
  }
});
