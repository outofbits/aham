/**
 * validation.ts — Robust validation and sanitization utilities for the
 * consultation form.
 */

/**
 * Strips HTML tags, control codes, zero-width characters, and normalizes whitespace.
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== "string") return "";
  return input
    // Strip HTML markup
    .replace(/<[^>]*>/g, "")
    // Strip control characters & zero-width unicode
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F\u200B-\u200D\uFEFF]/g, "")
    // Collapse 3+ consecutive newlines into 2
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Check that a name is 2-70 characters and contains valid naming characters. */
export function isValidName(name: string): boolean {
  const cleaned = sanitizeInput(name);
  if (cleaned.length < 2 || cleaned.length > 70) return false;
  // Allow letters (including international/Malayalam), spaces, dots, hyphens, apostrophes
  return /^[\p{L}\s.'\-]{2,70}$/u.test(cleaned);
}

/** Check optional age is an integer between 10 and 115. */
export function isValidAge(age: string): boolean {
  const cleaned = age.trim();
  if (cleaned === "") return true; // Optional
  const num = Number(cleaned);
  return Number.isInteger(num) && num >= 10 && num <= 115;
}

/** Check email format with reasonable length limit (optional field). */
export function isValidEmail(email: string): boolean {
  const cleaned = email.trim();
  if (cleaned === "") return true; // Optional
  if (cleaned.length > 100) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(cleaned);
}

/**
 * Phone number validation:
 * Allows international formatting (+, spaces, hyphens, brackets),
 * but requires 7 to 15 actual digits (ITU-T E.164 compliant).
 */
export function isValidPhone(phone: string): boolean {
  const cleaned = phone.trim();
  if (cleaned === "") return false;
  // Must only contain valid phone characters
  if (!/^[+\d\s\-().]{7,25}$/.test(cleaned)) return false;
  // Count raw digits
  const digits = cleaned.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

/** Check city/location is 2-60 characters and non-numeric junk. */
export function isValidCity(city: string): boolean {
  const cleaned = sanitizeInput(city);
  if (cleaned.length < 2 || cleaned.length > 60) return false;
  // Shouldn't be purely numbers or punctuation
  return /[\p{L}]/u.test(cleaned);
}

/**
 * Message / Concern must be between 10 and 600 characters to prevent spam
 * and URL length overflow on WhatsApp redirection.
 */
export function isValidMessage(message: string, minLength = 10, maxLength = 600): boolean {
  const cleaned = sanitizeInput(message);
  return cleaned.length >= minLength && cleaned.length <= maxLength;
}

/** Safe dropdown option verification helpers */
export const ALLOWED_GENDERS = ["Prefer not to say", "Female", "Male", "Non-binary"] as const;
export const ALLOWED_DURATIONS = ["Less than 1 month", "1-6 months", "6-12 months", "More than 1 year"] as const;
export const ALLOWED_IMPACTS = ["Not at all", "Mildly", "Moderately", "Severely"] as const;
export const ALLOWED_COUNSELLING_TYPES = ["Individual", "Adolescent", "Couple or Family", "Group", "Not sure"] as const;
export const ALLOWED_MODES = ["Online", "Offline (in clinic)", "No preference"] as const;
export const ALLOWED_LANGUAGES = ["English", "Malayalam", "Hindi", "Other"] as const;
