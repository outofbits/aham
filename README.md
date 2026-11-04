# Aaham — Mind & Wellness Sanctuary

> A calm, restorative online sanctuary for **Aaham**, an outpatient psychology practice founded by **Dr. Alex Morgan** specializing in adult anxiety, burnout, and emotional restoration.

---

## 🌿 Overview & Key Experiences

- **Interactive Butterfly Flight:** A single persistent live element ([`#flight-butterfly`](src/pages/index.astro)) resting on the hero sanctuary perch that takes flight along an analytical horizontal S-curve, banks into 3D curves, keeps its body aligned with the trajectory tangent, settles its wings, and smoothly docks into the header logo frame.
- **Sanctuary Medallion Cube:** The 3D hero cube rotates 90° upon liftoff to reveal the authentic minimalist psychotherapy line art ([`src/assets/hero-untangle-art.jpg`](src/assets/hero-untangle-art.jpg)), symbolizing the unwinding of chaotic thoughts into a calm ball of yarn.
- **Box Breathing Sanctuary:** Concentric visual orb paired with native zero-bandwidth Web Audio harmonic singing bowl synthesis (432Hz/528Hz/384Hz/320Hz) for eyes-closed breathwork.
- **Superbill & Reimbursement Calculator:** Interactive tool estimating out-of-pocket costs with a collapsible 4-question insurer verification checklist and 1-click printable patient handout.
- **Private Nervous System Check-In:** 100% client-side 4-question stress screener with tailored coping feedback and printable reflection summary.
- **Trauma-Informed Quick Safety Exit:** Discreet floating trigger + triple-`ESC` shortcut that replaces browser history and redirects to Google immediately; suppressed in clean print stylesheets.
- **Restorative Night Sanctuary Theme:** Zero-FOUC theme toggle with deep pine nighttime palette and `localStorage` persistence.
- **Accessible & High-Performance:** Built with Astro 7, strict TypeScript, and pure CSS custom properties—zero bulky JavaScript runtime libraries or layout shift.
- **Mobile First & Responsive:** Tested down to 360px mobile viewports with zero horizontal overflow, touch-optimized navigation, and a sticky mobile call CTA bar.
- **WCAG 2.2 AA Compliant:** 100% passes axe-core accessibility audits with zero violations across all routes.
- **Privacy First:** Free of third-party advertising pixels, tracking cookies, or data brokers.
- **Offline Crisis Resiliency:** Service worker caching emergency lifelines (988 Lifeline, Crisis Text Line 741741, 911) and sensory tools for offline accessibility.

---

## 🧭 Site Pages & Routes

| Route | Page | Purpose |
|---|---|---|
| `/` | **Home** | Interactive Hero, Butterfly Flight, Sanctuary Medallion with Authentic Art, Caricature Therapy Scene, Stories of Restoration, Services preview, Approach steps, Consultation CTA |
| `/about` | **About** | Dr. Alex Morgan credentials, collaborative philosophy, approach pillars, and 4-step journey roadmap |
| `/services` | **Services & Fees** | Focus areas (`services` content collection), transparent session pricing, Out-of-Network Superbill Calculator |
| `/contact` | **Contact** | Consultation booking form with format/time window selectors, honeypot protection, privacy warnings, and consultation expectations walkthrough |
| `/assessment` | **Self-Reflection Check-In** | Private 4-question nervous system screener with coping strategies and printable summary |
| `/faq` | **FAQ** | Real-time live search filter across questions and answers pulling from markdown content collection |
| `/crisis-help` | **Crisis Resources** | 24/7 helplines (988 Lifeline, Crisis Text Line 741741, 911), embedded Box Breathing tool, and practice disclaimer |
| `/accessibility` | **Accessibility Statement** | Formal WCAG 2.2 Level AA compliance statement, assistive tech features, and feedback contacts |
| `/privacy` | **Privacy Policy** | GDPR/HIPAA-aligned zero-tracker commitment and consultation inquiry retention details |
| `/404` | **Error Fallback** | Branded restorative 404 page guiding visitors back home |
| `/sitemap.xml` | **XML Sitemap** | Dynamic XML sitemap indexing all routes with priority and update frequencies |
| `/robots.txt` | **Robots Directive** | Dynamically generated robots.txt pointing to the canonical sitemap |

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Astro](https://astro.build) (Static output mode)
- **Language:** TypeScript (Strict mode enabled)
- **Styling:** Vanilla CSS with custom property tokens (`src/styles/tokens.css`, `base.css`, `components.css`)
- **Typography:** Plus Jakarta Sans & Cabinet Grotesk
- **Testing:** [Playwright](https://playwright.dev) (Desktop Chrome, Mobile Chrome, axe-core a11y, link integrity, component behavior)
- **Structured Data:** Schema.org `MedicalBusiness` / `Psychologist` and `BreadcrumbList` JSON-LD
- **CI/CD:** GitHub Actions (`.github/workflows/ci.yml`)

---

## ✏️ Customizing Practice Details

All practice information (practitioner name, license number, clinic address, email, phone, session fees, and booking links) is centralized in a single source of truth:

👉 **[`src/data/site.ts`](src/data/site.ts)**

Editing this file automatically updates the Header, Footer, Hero, Contact card, Meta tags, and Schema.org JSON-LD across every page on the site.

To edit services or FAQs, update the markdown files in:
- `src/content/services/`
- `src/content/faq/`

---

## 🚀 Development & Commands

```bash
# Install dependencies
npm install

# Start local dev server in background (default: http://localhost:4321)
astro dev --background

# Run strict Astro & TypeScript typechecks and build static files
npm run build

# Run full Playwright test suite (120+ tests across Desktop, Mobile, A11y, Forms, Links)
npm test

# Preview production build locally
npm run preview
```

---

## 🧪 Quality & Verification Checklist

- [x] **Astro Check:** 0 errors, 0 warnings, 0 hints across all 44 source files.
- [x] **Static Compilation:** All 10 HTML pages + dynamic XML sitemap + dynamic robots.txt generated in < 2.0s.
- [x] **Playwright Test Suite:** 120 passed, 2 skipped (reduced-motion variants) across Desktop and Mobile viewports.
- [x] **Accessibility:** 0 WCAG 2.2 AA violations detected by axe-core.
- [x] **Reduced Motion:** Fully honors `prefers-reduced-motion: reduce`.
- [x] **Mobile Responsiveness:** Verified on 360px viewports with zero horizontal overflow.
- [x] **Offline Resilience:** Service worker caches crisis lifelines and grounding tools.
