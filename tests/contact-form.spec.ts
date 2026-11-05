/**
 * contact-form.spec.ts — comprehensive tests for consultation contact form.
 */
import { test, expect } from "@playwright/test";

test.describe("Contact Form Tests", () => {
  test("form renders required fields and accessibility landmarks", async ({ page }) => {
    await page.goto("/#contact");

    const form = page.locator("#consultation-form");
    await expect(form).toBeVisible();

    const nameInput = page.locator("#name");
    await expect(nameInput).toBeVisible();
    await expect(nameInput).toHaveAttribute("required", "");
    await expect(nameInput).toHaveAttribute("aria-required", "true");

    const emailInput = page.locator("#email");
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toHaveAttribute("type", "email");
    await expect(emailInput).toHaveAttribute("required", "");

    const messageInput = page.locator("#message");
    await expect(messageInput).toBeVisible();
    await expect(messageInput).toHaveAttribute("required", "");

    const submitBtn = form.locator("button[type='submit']");
    await expect(submitBtn).toBeVisible();

    // Scheduling preferences
    const formatSelect = page.locator("#preferred-format");
    await expect(formatSelect).toBeVisible();

    const timeSelect = page.locator("#preferred-time");
    await expect(timeSelect).toBeVisible();
  });

  test("honeypot anti-spam field is hidden from assistive tech", async ({ page }) => {
    await page.goto("/#contact");

    const honeypot = page.locator(".honey-field");
    await expect(honeypot).toHaveAttribute("aria-hidden", "true");

    const honeypotInput = page.locator("#honeypot");
    await expect(honeypotInput).toHaveAttribute("tabindex", "-1");
  });

  test("form has privacy notice warning against sensitive medical info", async ({ page }) => {
    await page.goto("/#contact");

    const privacyNote = page.locator(".privacy-note");
    await expect(privacyNote).toBeVisible();
    await expect(privacyNote).toContainText("Please do not include sensitive health");
  });

  test("shows validation errors on empty submission", async ({ page }) => {
    await page.goto("/#contact");

    const submitBtn = page.locator("#consultation-form button[type='submit']");
    await submitBtn.click();

    // Browser or JS field validation displays error
    const nameInput = page.locator("#name");
    const isInvalid = await nameInput.evaluate((el: HTMLInputElement) => !el.checkValidity());
    expect(isInvalid).toBe(true);
  });
});
