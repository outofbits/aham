# Aaham — Mind & Wellness

A calm, restorative website for **Aaham** (അഹം), a psychology and counselling practice founded by **Sakthi Sundaram S** in Palakkad, Kerala. Built with Astro and modern TypeScript, focused on soothing aesthetics, client privacy, accessibility, and high performance.

---

## 🌿 Highlights

- **Sanctuary Aesthetic:** Light-mode-only palette (`#F3F6F4` porcelain, `#165823` botanical green, `#cb9353` warm ochre) with a subtle psychology ($\Psi$) watermark background.
- **Bilingual Brand Identity:** 3D falling card animation alternating between English **AAHAM** and Malayalam **അഹം** in header and footer.
- **Interactive Butterfly Flight:** Smooth single-flight transition from the hero therapy perch directly into the sticky header logo dock.
- **WhatsApp Direct Booking:** Validated, sanitized intake form preparing pre-formatted WhatsApp consultations without tracking cookies or third-party bloat.
- **Accessible & Resilient:** WCAG 2.2 AA compliant, zero layout shift (CLS), reduced-motion friendly, and offline safety caching via Service Worker.

---

## 🛠️ Tech Stack

- **Framework:** [Astro](https://astro.build) (Static SSG)
- **Language:** TypeScript (Strict mode)
- **Styling:** Modern Vanilla CSS & CSS Custom Properties (`src/styles/`)
- **Typography:** Plus Jakarta Sans & Cabinet Grotesk
- **Testing:** [Playwright](https://playwright.dev) & [axe-core](https://www.deque.com/axe/)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start local dev server in background (http://localhost:4321)
astro dev --background

# Run strict Astro diagnostics and production build
npm run build

# Run automated Playwright and accessibility test suite
npm test
```

---

## ✏️ Content Management

All practice details, practitioner bio, contact info, session fees, and FAQs are centralized in a single configuration file:

👉 **[`src/content/site.ts`](src/content/site.ts)**

Editing this file automatically updates the Header, Footer, Hero, Meta tags, and Schema.org JSON-LD across the entire site.

---

## 📁 Project Structure

```text
aaham/
├── public/                 # Static assets, favicon, manifest, service worker
├── src/
│   ├── assets/             # Brand logos, therapist artwork, hero illustration
│   ├── components/         # Modular Astro components (Header, Footer, Form, etc.)
│   ├── content/
│   │   └── site.ts         # Single source of truth for practice content
│   ├── layouts/
│   │   └── BaseLayout.astro # Base HTML shell, metadata, and JSON-LD schema
│   ├── lib/
│   │   └── validation.ts   # Form input validation and sanitization utilities
│   ├── pages/              # Astro routes (/, /privacy, /terms, /404, sitemap, robots)
│   ├── scripts/            # Lightweight vanilla TS modules (flight, scroll, form)
│   └── styles/             # Global tokens, resets, and component styles
└── tests/                  # Playwright end-to-end and WCAG accessibility tests
```
