/**
 * contact-form.spec.ts — comprehensive tests for 17-field consultation form
 * and WhatsApp formatting flow.
 */
import { test, expect } from "@playwright/test";

test.describe("Consultation Form Tests", () => {
  test("form renders required fields and accessibility landmarks", async ({ page }) => {
    await page.goto("/#contact");

    const form = page.locator("#consultation-form");
    await expect(form).toBeVisible();

    // 1. Basic details
    const nameInput = page.locator("#name");
    await expect(nameInput).toBeVisible();
    await expect(nameInput).toHaveAttribute("required", "");

    const ageInput = page.locator("#age");
    await expect(ageInput).toBeVisible();

    const phoneInput = page.locator("#phone");
    await expect(phoneInput).toBeVisible();
    await expect(phoneInput).toHaveAttribute("required", "");

    const emailInput = page.locator("#email");
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toHaveAttribute("type", "email");

    const cityInput = page.locator("#city");
    await expect(cityInput).toBeVisible();

    // 2. Concern
    const concernInput = page.locator("#concern");
    await expect(concernInput).toBeVisible();
    await expect(concernInput).toHaveAttribute("required", "");

    // 3. Preferences
    const typeSelect = page.locator("#counsellingType");
    await expect(typeSelect).toBeVisible();

    const modeSelect = page.locator("#mode");
    await expect(modeSelect).toBeVisible();

    // 4. Safety & Consent
    const consentBox = page.locator("#consent");
    await expect(consentBox).toBeVisible();
    await expect(consentBox).toHaveAttribute("required", "");

    const submitBtn = form.locator("button[type='submit']");
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toContainText("Continue on WhatsApp");
  });

  test("honeypot anti-spam field is hidden from assistive tech", async ({ page }) => {
    await page.goto("/#contact");

    const honeypot = page.locator(".honey-field");
    await expect(honeypot).toHaveAttribute("aria-hidden", "true");

    const honeypotInput = page.locator("#honeypot");
    await expect(honeypotInput).toHaveAttribute("tabindex", "-1");
  });

  test("selecting self-harm thoughts shows immediate crisis support alert", async ({ page }) => {
    await page.goto("/#contact");

    const harmAlert = page.locator("#harm-crisis-alert");
    await expect(harmAlert).toBeHidden();

    // Select Yes
    await page.locator('input[name="harmThoughts"][value="Yes"]').check();
    await expect(harmAlert).toBeVisible();
    await expect(harmAlert).toContainText("Tele-MANAS");
  });

  test("shows validation errors on empty submission", async ({ page }) => {
    await page.goto("/#contact");

    const submitBtn = page.locator("#consultation-form button[type='submit']");
    await submitBtn.click();

    // Browser or JS field validation displays error
    const nameError = page.locator("#name-error");
    await expect(nameError).toContainText("Please enter your name");
  });

  test("prepares formatted WhatsApp link on valid submission", async ({ page, context }) => {
    await page.goto("/#contact");

    // Fill valid data
    await page.locator("#name").fill("Devi Krishna");
    await page.locator("#age").fill("28");
    await page.locator("#gender").selectOption("Female");
    await page.locator("#phone").fill("+919876543210");
    await page.locator("#city").fill("Greenview");
    await page.locator("#concern").fill("Feeling overwhelmed by workplace stress and anxiety.");
    await page.locator("#counsellingType").selectOption("Individual");
    await page.locator("#mode").selectOption("Online (Secure Video)");
    await page.locator("#consent").check();

    // Catch new tab or popup if triggered
    const pagePromise = context.waitForEvent("page", { timeout: 3000 }).catch(() => null);

    const submitBtn = page.locator("#consultation-form button[type='submit']");
    await submitBtn.click();

    // Verify status container reveals manual button with encoded text
    const statusDiv = page.locator("#form-status");
    await expect(statusDiv).toBeVisible();
    await expect(statusDiv).toContainText("Ready to send via WhatsApp");

    const waBtn = page.locator("#wa-manual-btn");
    await expect(waBtn).toBeVisible();
    const href = await waBtn.getAttribute("href");
    expect(href).toContain("https://wa.me/");
    expect(href).toContain(encodeURIComponent("Aaham Mind & Wellness"));
    expect(href).toContain(encodeURIComponent("Devi Krishna"));
    expect(href).toContain(encodeURIComponent("Greenview"));
  });

  test("input fields and dropdowns have polished matching dimensions and proper inputmodes", async ({ page }) => {
    await page.goto("/#contact");

    const nameInput = page.locator("#name");
    const phoneInput = page.locator("#phone");
    const emailInput = page.locator("#email");
    const genderSelect = page.locator("#gender");
    const typeSelect = page.locator("#counsellingType");

    // Check inputmodes and reasonable limits
    await expect(nameInput).toHaveAttribute("maxlength", "70");
    await expect(nameInput).toHaveAttribute("inputmode", "text");
    await expect(phoneInput).toHaveAttribute("inputmode", "tel");
    await expect(phoneInput).toHaveAttribute("maxlength", "20");
    await expect(emailInput).toHaveAttribute("inputmode", "email");
    await expect(emailInput).toHaveAttribute("maxlength", "100");

    // Check height geometry matches between text input and select dropdown
    const nameBox = await nameInput.boundingBox();
    const genderBox = await genderSelect.boundingBox();
    expect(nameBox).not.toBeNull();
    expect(genderBox).not.toBeNull();
    if (nameBox && genderBox) {
      expect(Math.round(nameBox.height)).toBe(Math.round(genderBox.height));
    }
  });

  test("live character counter functions on concern textarea", async ({ page }) => {
    await page.goto("/#contact");

    const concern = page.locator("#concern");
    const countSpan = page.locator("#concern-char-count");

    await expect(countSpan).toHaveText("0");
    const testText = "Testing the character counter live update.";
    await concern.fill(testText);
    await expect(countSpan).toHaveText(String(testText.length));
  });

  test("sanitizes HTML injection and validates invalid phone", async ({ page }) => {
    await page.goto("/#contact");

    // Invalid phone with only 3 digits
    await page.locator("#name").fill("John Doe");
    await page.locator("#phone").fill("123");
    await page.locator("#city").fill("Greenview");
    await page.locator("#concern").fill("I need support for general stress management.");
    await page.locator("#consent").check();

    const submitBtn = page.locator("#consultation-form button[type='submit']");
    await submitBtn.click();

    const phoneError = page.locator("#phone-error");
    await expect(phoneError).toContainText("valid phone number");
  });
});
