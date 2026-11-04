/**
 * a11y.spec.ts — accessibility tests using axe-core across all pages.
 */
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
  { name: "FAQ", path: "/faq" },
  { name: "Assessment", path: "/assessment" },
  { name: "Crisis Help", path: "/crisis-help" },
  { name: "Privacy", path: "/privacy" },
  { name: "Accessibility", path: "/accessibility" },
  { name: "404", path: "/404" },
];

test.describe("WCAG 2.2 AA Accessibility Audits", () => {
  for (const p of PAGES) {
    test(`${p.name} page passes axe accessibility scan`, async ({ page }) => {
      await page.goto(p.path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations, `A11y violations found on ${p.path}`).toEqual([]);
    });
  }
});
