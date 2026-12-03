# Nikshad Ali — Senior Frontend Engineer Portfolio

Personal portfolio and engineering case-study platform for **Nikshad Ali** (Senior Frontend Engineer with 6+ years of experience building React, Next.js, TypeScript, and AI-powered web applications).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static / SSG / Route Handlers)
- **UI & Language:** React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4, CSS Custom Properties, `next/font/google` (`Syne`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Motion:** GSAP + ScrollTrigger (`prefers-reduced-motion` compliant, `gsap.context()` cleanup)
- **Validation & Icons:** Zod, Lucide React
- **Testing & Quality:** Node built-in test runner (`node:test`), ESLint 9 (`eslint-config-next`), TypeScript compiler

---

## Key Features

- **Editorial Case Studies (`/work`, `/work/[slug]`):** Statically generated (`generateStaticParams`) technical case studies covering architecture, engineering trade-offs, testing status, and custom SVG architecture diagrams (`public/projects/`).
- **Interactive Work Filtering:** Client-side category filtering across *SaaS & Dashboards*, *EdTech & Healthcare*, *FinTech & Consulting*, and *AI & Identity*, plus an archive of client deliveries.
- **Technical SEO & GEO:**
  - Dynamic `sitemap.xml` ([src/app/sitemap.ts](src/app/sitemap.ts)) and `robots.txt` ([src/app/robots.ts](src/app/robots.ts))
  - Generated favicon ([src/app/icon.tsx](src/app/icon.tsx)) and Open Graph image ([src/app/opengraph-image.tsx](src/app/opengraph-image.tsx))
  - Canonical URLs, Open Graph/Twitter metadata, and JSON-LD structured data (`Person`, `WebSite`, `WebPage`, `BreadcrumbList`, `SoftwareApplication`) in [src/lib/schema.ts](src/lib/schema.ts)
- **Accessible Contact Flow (`/contact`, `/api/contact`):** Client- and server-side Zod validation, honeypot spam protection, `aria-live` status feedback, and optional Resend email delivery.
- **Performance & Accessibility:** Semantic landmarks, skip-to-content link, keyboard-accessible mobile drawer (`Escape` key dismissal & focus return), and reduced-motion fallbacks.

---

## Project Structure

```text
├── public/
│   ├── certificates/      # Verified certificate images
│   ├── cv/                # Resume PDF
│   └── projects/          # SVG architecture diagrams for case studies
├── src/
│   ├── app/
│   │   ├── about/         # Experience timeline, stack, and certificates
│   │   ├── api/contact/   # Zod-validated contact POST handler
│   │   ├── contact/       # Inquiry form and direct channels
│   │   ├── work/          # Filterable work archive & [slug] case studies
│   │   ├── error.tsx      # Error boundary
│   │   ├── not-found.tsx  # 404 page
│   │   ├── icon.tsx       # Dynamic PNG favicon
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/        # Navbar, Footer, CaseStudyCard, ContactForm, MotionPrimitives, JsonLd
│   ├── data/              # Typed profile, experience, services, and case study data
│   └── lib/               # Site config, JSON-LD builders, className utility
└── tests/
    └── portfolio.test.mjs # Asset, route-file, and data integrity tests
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Run Verification Checks

```bash
npm test            # Node test suite
npx tsc --noEmit    # TypeScript type check
npm run lint        # ESLint
npm run build       # Production build
```

---

## Environment Variables (Production)

Configure these in your hosting environment (e.g., Vercel or Netlify). **Never commit `.env` files or API keys.**

| Variable | Required | Description |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL (defaults to `https://nikshadali.com`) |
| `RESEND_API_KEY` | Optional | Enables live email forwarding from `POST /api/contact` via Resend |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address for Resend (defaults to `Portfolio <onboarding@resend.dev>`) |

---

## Contact

- **Email:** [nikali92100@gmail.com](mailto:nikali92100@gmail.com)
- **LinkedIn:** [linkedin.com/in/nikshadali](https://www.linkedin.com/in/nikshadali/)
- **GitHub:** [github.com/nikshadali](https://github.com/nikshadali)
