/**
 * Practice facts — single source of truth.
 *
 * Every component reads from this file. When the real practice details
 * are ready, replace the placeholder values below. You can find them
 * all by searching for "Placeholder", "example.com", and "000".
 */

export const site = {
  /** Practice name */
  name: "Serenity Path Counseling",

  /** Site tagline / meta description fallback */
  tagline:
    "Compassionate support for adults dealing with anxiety, stress and burnout.",

  /** Practitioner */
  practitioner: {
    name: "Dr. Alex Morgan",
    credentials:
      "Licensed Clinical Psychologist, LIC-000000, Placeholder State Board of Psychology",
    title: "Licensed Clinical Psychologist",
  },

  /** Location */
  location: {
    address: "12 Placeholder Street",
    city: "Sample City",
    postalCode: "000000",
    country: "Placeholder Country",
  },

  /** Specialties */
  specialties: "Adults dealing with anxiety, stress and burnout",

  /** Session info */
  sessions: {
    formats: "Both in-person and online",
    fee: "100.00",
    currency: "Placeholder Currency",
    duration: "50-minute session",
    freeConsultation: "15-minute",
  },

  /** Hours */
  hours: "Mon–Fri, 10:00–18:00",

  /** Primary call to action */
  cta: {
    label: "Book a free consultation",
    href: "#contact",
  },

  /** Contact */
  contact: {
    email: "hello@example.com",
    phone: "+00 000 000 0000",
  },

  /** Crisis resources */
  crisis: {
    helpline: "Placeholder Helpline 000-000-0000",
    emergency: "Emergency services 000",
    pageHref: "#crisis",
  },

  /** Domain */
  domain: "example.com",
  url: "https://example.com",

  /** Booking method */
  bookingMethod: "Email contact form (no scheduler yet)",
} as const;

