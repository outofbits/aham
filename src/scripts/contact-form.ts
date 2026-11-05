/**
 * contact-form.ts — Accessible consultation form controller with instant
 * formatted WhatsApp redirection, rich validation, sanitization, and limits.
 */
import {
  sanitizeInput,
  isValidName,
  isValidAge,
  isValidEmail,
  isValidPhone,
  isValidCity,
  isValidMessage,
  ALLOWED_GENDERS,
  ALLOWED_DURATIONS,
  ALLOWED_IMPACTS,
  ALLOWED_COUNSELLING_TYPES,
  ALLOWED_MODES,
  ALLOWED_LANGUAGES,
} from "../lib/validation";

function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#consultation-form");
  const statusDiv = document.querySelector<HTMLDivElement>("#form-status");
  const harmYesRadio = document.querySelector<HTMLInputElement>('input[name="harmThoughts"][value="Yes"]');
  const harmNoRadio = document.querySelector<HTMLInputElement>('input[name="harmThoughts"][value="No"]');
  const harmAlert = document.getElementById("harm-crisis-alert");
  const ageInput = document.querySelector<HTMLInputElement>("#age");
  const guardianGroup = document.getElementById("parent-guardian-group");
  const concernTextarea = document.querySelector<HTMLTextAreaElement>("#concern");
  const charCountSpan = document.getElementById("concern-char-count");

  if (!form) return;

  // Real-time character counter for Concern textarea
  if (concernTextarea && charCountSpan) {
    const updateCharCount = () => {
      charCountSpan.textContent = String(concernTextarea.value.length);
    };
    concernTextarea.addEventListener("input", updateCharCount);
    updateCharCount();
  }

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

  // Clear field error on direct input
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      const errEl = document.getElementById(`${field.id}-error`);
      if (errEl) errEl.textContent = "";
    });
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

    // Honeypot check for bots
    const honey = getVal("_gotcha");
    if (honey !== "") {
      if (statusDiv) {
        statusDiv.className = "form-status success";
        statusDiv.textContent = "Thank you! Your inquiry has been processed.";
      }
      form.reset();
      return;
    }

    // Sanitize and read text fields
    const rawName = getVal("name");
    const name = sanitizeInput(rawName);
    const age = getVal("age");
    const rawGender = getVal("gender");
    const gender = ALLOWED_GENDERS.includes(rawGender as any) ? rawGender : "Prefer not to say";

    const phone = getVal("phone");
    const email = getVal("email");
    const rawCity = getVal("city");
    const city = sanitizeInput(rawCity);

    const rawConcern = getVal("concern");
    const concern = sanitizeInput(rawConcern);

    const rawDuration = getVal("duration");
    const duration = ALLOWED_DURATIONS.includes(rawDuration as any) ? rawDuration : "1–6 months";

    const rawDailyImpact = getVal("dailyImpact");
    const dailyImpact = ALLOWED_IMPACTS.includes(rawDailyImpact as any) ? rawDailyImpact : "Moderately";

    const rawPriorTherapy = getVal("priorTherapy");
    const priorTherapy = rawPriorTherapy === "Yes" ? "Yes" : "No";

    const rawCounsellingType = getVal("counsellingType");
    const counsellingType = ALLOWED_COUNSELLING_TYPES.includes(rawCounsellingType as any) ? rawCounsellingType : "Individual";

    const rawMode = getVal("mode");
    const mode = ALLOWED_MODES.includes(rawMode as any) ? rawMode : "Online";

    const rawPreferredSchedule = getVal("preferredSchedule");
    const preferredSchedule = sanitizeInput(rawPreferredSchedule);

    const rawPreferredLanguage = getVal("preferredLanguage");
    const preferredLanguage = ALLOWED_LANGUAGES.includes(rawPreferredLanguage as any) ? rawPreferredLanguage : "English";

    const rawHarmThoughts = getVal("harmThoughts");
    const harmThoughts = rawHarmThoughts === "Yes" ? "Yes" : "No";

    const rawParentGuardian = getVal("parentGuardian");
    const parentGuardian = sanitizeInput(rawParentGuardian);

    const consentInput = form.querySelector<HTMLInputElement>("#consent");
    const consentChecked = consentInput?.checked ?? false;

    // Field-by-Field Validation
    if (!isValidName(name)) {
      errors["name"] = "Please enter your name (2–70 characters, letters only).";
    }

    if (age && !isValidAge(age)) {
      errors["age"] = "Please enter a valid age between 10 and 115.";
    }

    if (!phone || !isValidPhone(phone)) {
      errors["phone"] = "Please enter a valid phone number / WhatsApp (7–15 digits).";
    }

    if (email && !isValidEmail(email)) {
      errors["email"] = "Please enter a valid email address (max 100 characters) or leave it blank.";
    }

    if (!city || !isValidCity(city)) {
      errors["city"] = "Please enter your city / location (2–60 characters).";
    }

    if (!isValidMessage(concern, 10, 600)) {
      if (!concern || concern.length < 10) {
        errors["concern"] = "Please share a brief note about what brings you to counselling (min 10 characters).";
      } else {
        errors["concern"] = "Your note exceeds the 600 character limit. Please be more concise.";
      }
    }

    if (!consentChecked) {
      errors["consent"] = "Please confirm consent regarding confidentiality to proceed.";
    }

    // Display inline field errors
    ["name", "age", "phone", "email", "city", "concern", "consent"].forEach((fId) => {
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
      `• *Gender:* ${gender}`,
      `• *Phone / WhatsApp:* ${phone}`,
      email ? `• *Email:* ${email}` : "• *Email:* Not provided",
      `• *City / Location:* ${city}`,
      "",
      "*2. Concern*",
      `• *What brings you in:*`,
      `  "${concern}"`,
      `• *How long:* ${duration}`,
      `• *Daily Life Impact:* ${dailyImpact}`,
      `• *Previous Therapy:* ${priorTherapy}`,
      "",
      "*3. Session Preferences*",
      `• *Type:* ${counsellingType}`,
      `• *Mode:* ${mode}`,
      preferredSchedule ? `• *Preferred Days/Time:* ${preferredSchedule}` : null,
      `• *Preferred Language:* ${preferredLanguage}`,
      "",
      "*4. Safety & Consent*",
      `• *Thoughts of Self-Harm / Harm:* ${harmThoughts}`,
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
            <svg width="36" height="36" viewBox="0 0 24 24" fill="#165823">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.25M8.53 7.33c-.14 0-.36.05-.54.25-.19.2-.72.7-.72 1.71 0 1.01.74 1.99.84 2.13.1.14 1.43 2.26 3.52 3.12.85.35 1.43.51 1.93.65.6.17 1.15.15 1.58.09.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29-.25-.12-1.48-.73-1.71-.81-.23-.08-.39-.12-.56.12-.17.25-.65.81-.8 1-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.36-.78-1.87c-.2-.5-.42-.42-.58-.43h-.49z"/>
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
