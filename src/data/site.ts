/**
 * Practice facts — single source of truth.
 *
 * Every component reads from this file. When the real practice details
 * are ready, replace the placeholder values below. You can find them
 * all by searching for "Placeholder", "example.com", and "000".
 */

export const site = {
  /** Practice name */
  name: "Aaham",

  /** Site tagline / meta description fallback */
  tagline:
    "Mind and wellness",

  /** Practitioner */
  practitioner: {
    name: "Sakthi Sundaram S",
    credentials:
      "Psychologist | MSc Clinical Psychology (Amity University)",
    title: "Psychologist",
    quote: "You don't have to carry it all alone. Come as you are, I'll listen.",
    bio: "Sakthi Sundaram S is a psychologist with an MSc in Clinical Psychology and over 2 years of experience at Nandhavanam Hospital, Ottapalam. From one-on-one counselling and group CBT to teen support, she uses CBT, REBT and Motivational Interviewing techniques. Her approach is warm, practical and personal.",
  },

  /** Location */
  location: {
    address: "Vishnu Clinical Lab, near Children's Park, Manalmantha, Ambikapuram",
    city: "Palakkad",
    state: "Kerala",
    postalCode: "678011",
    country: "India",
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
    whatsappNumber: "910000000000", // International WhatsApp format without symbols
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

