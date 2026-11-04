/**
 * validation.ts — small, pure validation functions for the contact form.
 * Unit-testable. Built in Phase 4.
 */

/** Check that a name is non-empty after trimming. */
export function isValidName(name: string): boolean {
  return name.trim().length > 0;
}

/** Basic email format check (not exhaustive — server validates too). */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Phone is optional, but if provided, must look like a phone number. */
export function isValidPhone(phone: string): boolean {
  if (phone.trim() === "") return true; // optional
  return /^[+\d\s\-().]{7,20}$/.test(phone.trim());
}

/** Message must be non-empty. */
export function isValidMessage(message: string): boolean {
  return message.trim().length > 0;
}

