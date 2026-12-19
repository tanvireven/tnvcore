<div align="center">

<img src="public/images/tnvcore-icon.png" alt="TNVCore Icon" width="72" height="72" />

# TNVCore

**Bilingual (English & Bangla) enterprise marketing website for TNVCore's AI workflow automation, healthcare software, and business intelligence services.**

[![Live Demo](https://img.shields.io/badge/Live-tnvcore.vercel.app-0E7490?style=flat-square&logo=vercel&logoColor=white)](https://tnvcore.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Light%20Enterprise%20UI-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Languages](https://img.shields.io/badge/i18n-English%20%7C%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-172033?style=flat-square)](#features)
[![Lighthouse Desktop](https://img.shields.io/badge/Lighthouse%20Desktop-100%20%7C%20100%20%7C%20100%20%7C%20100-16A34A?style=flat-square&logo=lighthouse&logoColor=white)](#performance--lighthouse)

[Live Site](https://tnvcore.vercel.app) · [Features](#features) · [Screenshots](#screenshots) · [Local Development](#local-development) · [Deployment & Security](#deployment-and-security)

</div>

---

## Overview

This repository contains the production web frontend and server routes for **TNVCore** — showcasing three core engineering offerings:

1. **AI Workflow Automation & KPI Dashboards** — Automated data pipelines, financial P&L and cash-flow dashboards, B2B lead scoring, and multilingual AI agents (English, Bangla, and Banglish).
2. **Healthcare Web Suite** — Cloud clinic and diagnostic center management workflows covering online patient serials, digital prescriptions, billing, and automated lab report delivery.
3. **Custom Enterprise Web & SaaS** — Tailored portals and internal operations systems designed with Role-Based Access Control (RBAC), audit logging, and third-party API integrations.

The interface follows a clean **Light Enterprise** visual system with alternating subtle light surfaces, high-contrast typography, and a dark institutional footer.

---

## Features

- **Bilingual Support (EN / BN):** Client-side language switcher powered by `LanguageProvider`, centralized translations (`src/config/translations.ts`), and geo-hinted language detection via `/api/geo`.
- **Modular Landing Architecture:** Separate sections for Hero, Promo Slider, Problem Statement, Services, Interactive Workflow Demo, Product Showcase, Use Cases, 4-Phase Process Roadmap, Governance & Security, Pricing (`BDT` / `USD`), FAQ, and Contact Form.
- **Technical SEO & Structured Data:** Configured `metadataBase`, canonical URL, OpenGraph/Twitter tags, `hreflang`, Organization JSON-LD schema, plus dynamic `robots.ts` and `sitemap.ts`.
- **Accessible & Semantic Markup:** Proper landmark regions, ordered/unordered list semantics, accessible labels, and WCAG-compliant color contrast verified through Lighthouse.
- **Legal Documentation Routes:** Dedicated Privacy Policy and Terms of Service pages (`/privacy-policy` and `/terms-of-service`, with `/privacy` and `/terms` alias routes) driven by `src/config/legal.ts`.
- **Multi-Provider Contact API:** Server-validated `/api/contact` route supporting Web3Forms, custom HTTPS webhooks, or FormSubmit fallback when no provider key is set.
- **Optimized Media & Local Bangla Font:** Uses `next/image` with responsive `sizes` and locally hosted SolaimanLipi font files (no external Bangla font network round-trip).

---

## Screenshots


### Desktop & Bilingual Views

| Hero Section (Bangla) | Hero Section (English) |
| :---: | :---: |
| <img width="1357" height="836" alt="Screenshot 2026-12-19 223637" src="https://github.com/user-attachments/assets/a45a3725-7750-4faa-bbfb-4c3225eeb38c" /> | <img width="1394" height="879" alt="Screenshot 2026-12-19 223713" src="https://github.com/user-attachments/assets/4e97a773-ce21-46c9-a0f1-2fdc71c0ee5c" /> |

| Services & Solutions | Workflow Demo & Product Showcase |
| :---: | :---: |
| <img width="1216" height="983" alt="Screenshot 2026-12-19 223804" src="https://github.com/user-attachments/assets/08887fa1-81d8-4faa-89be-797f66ed9ec3" /> | ![TNVCore Workflow Demo and Showcase] <img width="1238" height="978" alt="Screenshot 2026-12-19 223838" src="https://github.com/user-attachments/assets/9a0da7d8-cb1c-4265-ae0c-21141f64e9cd" /> |

### Lighthouse Audits

| Desktop (100 / 100 / 100 / 100) | |
| :---: | :---: |
| <img width="1920" height="1080" alt="Screenshot (275)" src="https://github.com/user-attachments/assets/f2a79a57-69f7-4119-8349-946ed99688c3" /> |

| Mobile (93 / 100 / 100 / 100) | |
| :---: | :---: |
| <img width="1920" height="1080" alt="Screenshot (276)" src="https://github.com/user-attachments/assets/64c110cb-d76d-478b-adc0-47495c380a52" /> |

---

## Performance & Lighthouse

Measured in **Chrome Guest Mode** (no extensions active) against the live Vercel deployment in November 2026. Actual scores typically vary slightly by network conditions, region, and device.

| Metric / Category | Desktop | Mobile |
| :--- | :---: | :---: |
| **Performance** | **100** | **93** |
| **Accessibility** | **100** | **100** |
| **Best Practices** | **100** | **100** |
| **SEO** | **100** | **100** |
| **Agentic Browsing** | **2 / 2** | **2 / 2** |
| First Contentful Paint (FCP) | `0.3 s` | `1.1 s` |
| Largest Contentful Paint (LCP) | `0.7 s` | `3.4 s` |
| Total Blocking Time (TBT) | `0 ms` | `70 ms` |
| Cumulative Layout Shift (CLS) | `0` | `0` |
| Speed Index | `0.5 s` | `1.3 s` |

---

## Tech Stack

- **Framework:** Next.js (App Router) & React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Validation:** Server-side contact schema validation (`src/lib/validations/contact.ts`)
- **Typography:** Locally hosted SolaimanLipi (Bangla) under SIL OFL 1.1
- **Deployment:** Vercel (with optional Netlify local dev proxy compatibility)

---

## Project Structure

```text
├── public/
│   ├── fonts/                       # Local SolaimanLipi font files + OFL.txt
│   └── images/                      # Brand icon and section photography
├── docs/
│   └── screenshots/                 # README screenshots
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── contact/route.ts     # Contact form delivery API
    │   │   └── geo/route.ts         # Region/language detection endpoint
    │   ├── privacy-policy/page.tsx  # Privacy Policy (+ /privacy alias)
    │   ├── terms-of-service/page.tsx# Terms of Service (+ /terms alias)
    │   ├── globals.css
    │   ├── layout.tsx               # Root layout, SEO metadata & JSON-LD
    │   ├── page.tsx
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── ui/AnimatedBackgrounds.tsx
    │   ├── Navbar.tsx
    │   ├── HeroSection.tsx
    │   ├── PromoBannerSlider.tsx
    │   ├── ProblemSection.tsx
    │   ├── ServicesSection.tsx
    │   ├── WorkflowDemo.tsx
    │   ├── ProductShowcaseSection.tsx
    │   ├── UseCasesSection.tsx
    │   ├── ProcessSection.tsx
    │   ├── WhyTNVCoreSection.tsx
    │   ├── GovernanceSection.tsx
    │   ├── PricingSection.tsx
    │   ├── FAQSection.tsx
    │   ├── ContactSection.tsx
    │   ├── Footer.tsx
    │   ├── LanguageProvider.tsx
    │   ├── LegalDocumentLayout.tsx
    │   ├── LegalPageClient.tsx
    │   ├── LandingPageClient.tsx
    │   └── WorkloadEstimator.tsx
    ├── config/
    │   ├── contact.ts
    │   ├── legal.ts                 # Legal defaults & env overrides
    │   ├── site.ts
    │   └── translations.ts
    └── lib/
        └── validations/
            └── contact.ts
```

---

## Local Development

```bash
npm install
npm run dev
```

The development server is available at [http://localhost:3000](http://localhost:3000).

To test through Netlify's local proxy, run `netlify dev` instead of `npm run dev`. It starts Next.js on port `3001` and serves the site at [http://localhost:8888](http://localhost:8888), including the `/api/contact` route.

---

## Configuration

Set these environment variables in `.env.local` or your deployment platform:

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical HTTPS site URL; keep it aligned with the deployed domain. |
| `NEXT_PUBLIC_BOOKING_URL` | No | Optional external booking URL. Leave unset to route booking actions to the contact form. |
| `WEB3FORMS_ACCESS_KEY` | No | Optional server-side contact-delivery provider key. |
| `CONTACT_WEBHOOK_URL` | No | Optional HTTPS contact webhook, used when `WEB3FORMS_ACCESS_KEY` is not configured. |

**Contact delivery behavior:** If neither `WEB3FORMS_ACCESS_KEY` nor `CONTACT_WEBHOOK_URL` is configured, `/api/contact` uses FormSubmit. If a configured provider fails to deliver, the error is returned to the visitor rather than silently falling back to another provider.

Legal page defaults and optional public environment overrides live in `src/config/legal.ts`. Review those business and legal terms before publishing under your own domain.

---

## Verification & Checks

```bash
npm run lint
npm run build
npm run start
```

> Note: There is no automated test script configured in `package.json` yet.

---

## Deployment and Security

- Use HTTPS in production and set `NEXT_PUBLIC_SITE_URL` to the exact public origin. Production responses include HSTS.
- Contact submissions are size-limited, validated on the server, checked against the configured site origin when an `Origin` header is supplied, and protected by a honeypot field.
- The application has no shared rate-limit store. Configure rate limiting or a bot challenge (such as Cloudflare Turnstile) at the hosting, edge, or WAF layer before production traffic scales.
- `CONTACT_WEBHOOK_URL` must use HTTPS and redirects are rejected. Keep provider credentials in server-side environment variables; do not expose them with `NEXT_PUBLIC_*`.
- Verify all public claims about healthcare data controls, encryption, backups, consent, and clinical oversight against the actual deployed service, hosting agreements, and client contracts.

---

## Fonts & Attribution

Bangla text uses locally hosted **SolaimanLipi** font files in `public/fonts/`, licensed under the **SIL Open Font License 1.1** (`public/fonts/OFL.txt`).

- Source: [qnabangla/font-solaimanlipi](https://github.com/qnabangla/font-solaimanlipi/tree/3368b41a447294bd8b5b64ca546ec10f639d78fd)

---

## Author & Ownership

**TNVCore** — Founded by **Md Tanvir Hossain** ([@tanvireven](https://github.com/tanvireven))  
Rajshahi, Bangladesh · [tnvcore.vercel.app](https://tnvcore.vercel.app)

---

## License

© TNVCore. All rights reserved for TNVCore branding, copy, and custom visual assets unless otherwise stated. Third-party fonts and open-source packages remain governed by their respective licenses (including SIL OFL 1.1 for SolaimanLipi).
