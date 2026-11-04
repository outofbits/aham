/**
 * breadcrumbs.spec.ts — verifies breadcrumb navigation landmarks and Schema.org BreadcrumbList metadata.
 */
import { test, expect } from "@playwright/test";

const SUBPAGES = [
  { path: "/about", name: "About" },
  { path: "/services", name: "Services & Fees" },
  { path: "/faq", name: "FAQ" },
  { path: "/contact", name: "Contact & Booking" },
  { path: "/assessment", name: "Self-Reflection Check-In" },
  { path: "/crisis-help", name: "Immediate Crisis Support" },
  { path: "/privacy", name: "Privacy Commitment" },
  { path: "/accessibility", name: "Accessibility Statement" },
];

test.describe("Breadcrumb Navigation & Schema", () => {
  for (const { path, name } of SUBPAGES) {
    test(`breadcrumb renders properly on ${path}`, async ({ page }) => {
      await page.goto(path);
      const nav = page.locator('nav[aria-label="Breadcrumb"]');
      await expect(nav).toBeVisible();

      // Home link
      const homeLink = nav.getByRole("link", { name: "Home" });
      await expect(homeLink).toBeVisible();
      await expect(homeLink).toHaveAttribute("href", "/");

      // Current page indicator
      const current = nav.locator('[aria-current="page"]');
      await expect(current).toBeVisible();
      await expect(current).toHaveText(name);

      // Verify Schema.org JSON-LD BreadcrumbList
      const jsonLdScripts = await page.locator('script[type="application/ld+json"]').all();
      let hasBreadcrumbSchema = false;
      for (const script of jsonLdScripts) {
        const text = await script.textContent();
        if (text && text.includes('"BreadcrumbList"')) {
          const parsed = JSON.parse(text);
          if (parsed["@type"] === "BreadcrumbList" && Array.isArray(parsed.itemListElement)) {
            hasBreadcrumbSchema = true;
            expect(parsed.itemListElement.length).toBeGreaterThanOrEqual(2);
            expect(parsed.itemListElement[0].name).toBe("Home");
            expect(parsed.itemListElement[1].name).toBe(name);
          }
        }
      }
      expect(hasBreadcrumbSchema).toBe(true);
    });
  }

  test("clicking Home breadcrumb navigates to homepage", async ({ page }) => {
    await page.goto("/about");
    const homeLink = page.locator('nav[aria-label="Breadcrumb"]').getByRole("link", { name: "Home" });
    await homeLink.click();
    await expect(page).toHaveURL(/\/$/);
  });
});
