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
  tagline: "Mind and wellness",

  /** Practitioner */
  practitioner: {
    name: "Dr. Maya Raman",
    credentials:
      "Licensed Clinical Psychologist | M.Phil in Clinical Psychology",
    title: "Lead Clinical Psychologist",
    quote: "You don't have to carry it all alone. Come as you are, I'll listen.",
    bio: "Dr. Maya Raman is a licensed clinical psychologist with over 8 years of clinical experience specializing in adult anxiety, relational stress, and nervous system regulation. She integrates compassionate cognitive-behavioral therapies, mindfulness-based stress reduction, and client-centered dialogue to help individuals rediscover emotional clarity and resilience.",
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
    label: "Get Help",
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

  /** Frequently asked questions */
  faqs: [
    {
      question: "How does online counselling work?",
      answer:
        "Easy! Fill in a quick form, pick a time that suits you, and join a secure video call from your favourite cozy corner.",
    },
    {
      question: "What are the payment options?",
      answer:
        "Simple and transparent. Pay per session, with pricing shared upfront and zero surprises. Just ask us when you book.",
    },
    {
      question: "Individual, Couples or Teen counselling: which one is for me?",
      answer:
        "Individual counselling is all about you and your growth. Couples counselling is for partners who want to understand each other better. Teen counselling is a supportive space just for young people, with parents involved when it helps.",
    },
    {
      question: "Is what I share kept private?",
      answer:
        "Absolutely. Your story stays between us, except when safety is at risk or the law requires otherwise. Nothing is shared without your consent.",
    },
  ],
} as const;

