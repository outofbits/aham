import { isValidName, isValidEmail, isValidPhone, isValidMessage } from "../lib/validation";

const form = document.querySelector<HTMLFormElement>("#consultation-form");
const statusDiv = document.querySelector<HTMLDivElement>("#form-status");

if (form && statusDiv) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Reset errors
    const errors: Record<string, string> = {};
    const nameInput = form.elements.namedItem("name") as HTMLInputElement;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement;
    const messageInput = form.elements.namedItem("message") as HTMLTextAreaElement;
    const honeyInput = form.elements.namedItem("_gotcha") as HTMLInputElement;

    // Check honeypot
    if (honeyInput && honeyInput.value !== "") {
      // Quietly succeed without sending
      statusDiv.className = "form-status success";
      statusDiv.textContent = "Thank you! Your request has been received.";
      form.reset();
      statusDiv.focus();
      return;
    }

    if (!isValidName(nameInput.value)) {
      errors["name"] = "Please enter your name.";
    }
    if (!isValidEmail(emailInput.value)) {
      errors["email"] = "Please enter a valid email address.";
    }
    if (phoneInput.value && !isValidPhone(phoneInput.value)) {
      errors["phone"] = "Please enter a valid phone number or leave blank.";
    }
    if (!isValidMessage(messageInput.value)) {
      errors["message"] = "Please provide a brief message.";
    }

    // Display inline field errors
    ["name", "email", "phone", "message"].forEach((field) => {
      const errSpan = document.getElementById(`${field}-error`);
      if (errSpan) {
        errSpan.textContent = errors[field] || "";
      }
    });

    if (Object.keys(errors).length > 0) {
      // Focus first error field
      const firstErrorField = Object.keys(errors)[0];
      const el = form.elements.namedItem(firstErrorField) as HTMLElement;
      if (el) el.focus();
      return;
    }

    // Submit via fetch
    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        statusDiv.className = "form-status success";
        statusDiv.textContent = "Thank you! Your message has been sent. Sakthi Sundaram will get back to you within 1-2 business days.";
        form.reset();
      } else {
        statusDiv.className = "form-status error";
        statusDiv.textContent = "Oops! There was a problem submitting your request. Please try emailing directly.";
      }
    } catch {
      statusDiv.className = "form-status error";
      statusDiv.textContent = "Network error. Please try again or reach out via email directly.";
    }

    statusDiv.focus();
  });
}
