/**
 * contact-form.ts — Accessible consultation form controller with instant
 * formatted WhatsApp redirection.
 */
import { isValidName, isValidEmail, isValidPhone, isValidMessage } from "../lib/validation";

function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#consultation-form");
  const statusDiv = document.querySelector<HTMLDivElement>("#form-status");
  const harmYesRadio = document.querySelector<HTMLInputElement>('input[name="harmThoughts"][value="Yes"]');
  const harmNoRadio = document.querySelector<HTMLInputElement>('input[name="harmThoughts"][value="No"]');
  const harmAlert = document.getElementById("harm-crisis-alert");
  const ageInput = document.querySelector<HTMLInputElement>("#age");
  const guardianGroup = document.getElementById("parent-guardian-group");

  if (!form) return;

  // Toggle crisis notice if user selects "Yes" to thoughts of self-harm
  function updateHarmAlert() {
    if (harmAlert) {
      if (harmYesRadio?.checked) {
        harmAlert.style.display = "block";
        harmAlert.setAttribute("aria-hidden", "false");
      } else {
        harmAlert.style.display = "none";
        harmAlert.setAttribute("aria-hidden", "true");
      }
    }
  }

  harmYesRadio?.addEventListener("change", updateHarmAlert);
  harmNoRadio?.addEventListener("change", updateHarmAlert);

  // Toggle guardian emphasis if under 18
  ageInput?.addEventListener("input", () => {
    const ageVal = parseInt(ageInput.value, 10);
    if (guardianGroup) {
      if (!isNaN(ageVal) && ageVal < 18) {
        guardianGroup.classList.add("highlight-guardian");
      } else {
        guardianGroup.classList.remove("highlight-guardian");
      }
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const errors: Record<string, string> = {};

    // Helper to get element value safely
    const getVal = (name: string): string => {
      const el = form.elements.namedItem(name);
      if (!el) return "";
      if (el instanceof RadioNodeList) return el.value;
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
        return el.value.trim();
      }
      return "";
    };

    // Honeypot check
    const honey = getVal("_gotcha");
    if (honey !== "") {
      if (statusDiv) {
        statusDiv.className = "form-status success";
        statusDiv.textContent = "Thank you! Your inquiry has been processed.";
      }
      form.reset();
      return;
    }

    const name = getVal("name");
    const age = getVal("age");
    const gender = getVal("gender");
    const phone = getVal("phone");
    const email = getVal("email");
    const city = getVal("city");

    const concern = getVal("concern");
    const duration = getVal("duration");
    const dailyImpact = getVal("dailyImpact");
    const priorTherapy = getVal("priorTherapy");

    const counsellingType = getVal("counsellingType");
    const mode = getVal("mode");
    const preferredSchedule = getVal("preferredSchedule");
    const preferredLanguage = getVal("preferredLanguage");

    const harmThoughts = getVal("harmThoughts");
    const parentGuardian = getVal("parentGuardian");
    const consentInput = form.querySelector<HTMLInputElement>("#consent");
    const consentChecked = consentInput?.checked ?? false;

    // Validation
    if (!isValidName(name)) {
      errors["name"] = "Please enter your name.";
    }
    if (!phone || !isValidPhone(phone)) {
      errors["phone"] = "Please enter a valid phone number / WhatsApp.";
    }
    if (email && !isValidEmail(email)) {
      errors["email"] = "Please enter a valid email address or leave it blank.";
    }
    if (!city) {
      errors["city"] = "Please enter your city / location.";
    }
    if (!isValidMessage(concern)) {
      errors["concern"] = "Please share a brief note about what brings you to counselling.";
    }
    if (!consentChecked) {
      errors["consent"] = "Please confirm consent regarding confidentiality to proceed.";
    }

    // Display inline field errors
    ["name", "phone", "email", "city", "concern", "consent"].forEach((fId) => {
      const errEl = document.getElementById(`${fId}-error`);
      if (errEl) {
        errEl.textContent = errors[fId] || "";
      }
    });

    if (Object.keys(errors).length > 0) {
      const firstKey = Object.keys(errors)[0];
      const target = form.elements.namedItem(firstKey) as HTMLElement | null;
      if (target) {
        target.focus();
      } else {
        const consentEl = document.getElementById("consent");
        consentEl?.focus();
      }
      return;
    }

    // Compose formatted WhatsApp Markdown message
    const lines = [
      "*New Counselling Inquiry — Aaham Mind & Wellness*",
      "────────────────────────────",
      "",
      "*1. Basic Details*",
      `• *Name:* ${name}`,
      age ? `• *Age:* ${age}` : null,
      `• *Gender:* ${gender || "Not specified"}`,
      `• *Phone / WhatsApp:* ${phone}`,
      email ? `• *Email:* ${email}` : "• *Email:* Not provided",
      `• *City / Location:* ${city}`,
      "",
      "*2. Concern*",
      `• *What brings you in:*`,
      `  "${concern}"`,
      `• *How long:* ${duration || "Not specified"}`,
      `• *Daily Life Impact:* ${dailyImpact || "Not specified"}`,
      `• *Previous Therapy:* ${priorTherapy || "Not specified"}`,
      "",
      "*3. Session Preferences*",
      `• *Type:* ${counsellingType || "Not specified"}`,
      `• *Mode:* ${mode || "Not specified"}`,
      preferredSchedule ? `• *Preferred Days/Time:* ${preferredSchedule}` : null,
      `• *Preferred Language:* ${preferredLanguage || "Not specified"}`,
      "",
      "*4. Safety & Consent*",
      `• *Thoughts of Self-Harm / Harm:* ${harmThoughts || "No"}`,
      parentGuardian ? `• *Parent/Guardian Details:* ${parentGuardian}` : null,
      "• *Confidentiality Consent:* Confirmed",
      "────────────────────────────",
    ].filter((line): line is string => line !== null);

    const fullMessage = lines.join("\n");
    const whatsappNumber = form.dataset.whatsapp || "910000000000";
    const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(fullMessage)}`;

    // Show rich success message with direct click fallback
    if (statusDiv) {
      statusDiv.className = "form-status success";
      statusDiv.innerHTML = `
        <div class="wa-redirect-card">
          <div class="wa-card-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#075e54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </div>
          <h3>Ready to send via WhatsApp!</h3>
          <p>Your details have been neatly formatted. Click the button below if WhatsApp does not open automatically:</p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-direct" id="wa-manual-btn">
            <span>Continue to WhatsApp</span> →
          </a>
        </div>
      `;
      statusDiv.focus();
    }

    // Trigger WhatsApp redirect / new tab
    try {
      window.open(waUrl, "_blank");
    } catch (err) {
      // Fallback handled by manual button
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initContactForm);
} else {
  initContactForm();
}

document.addEventListener("astro:page-load", initContactForm);
