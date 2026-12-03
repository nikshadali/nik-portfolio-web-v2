export type ProjectCategory =
  | "SaaS & Dashboards"
  | "EdTech & Healthcare"
  | "FinTech & Consulting"
  | "AI & Identity";

export interface CaseStudyMediaItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudyVideo {
  src: string;
  title: string;
  poster?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  role: string;
  clientOrContext: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  authGated?: boolean;
  metrics?: string[];
  tradeOffs?: string[];
  testing?: string;
  results?: string[];
  lessonsLearned?: string[];
  diagram?: CaseStudyMediaItem;
  gallery?: CaseStudyMediaItem[];
  video?: CaseStudyVideo;
  verificationNote?: string;
}

export interface ClientDeliveryItem {
  name: string;
  domain: string;
  stack: string;
  liveUrl?: string;
  repoUrl?: string;
  note: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "subtv-manager",
    title: "SubTV Manager",
    subtitle: "36-Module Enterprise SaaS Administration Platform",
    category: "SaaS & Dashboards",
    featured: true,
    year: "2023 – Present",
    role: "Lead Frontend Architect & Developer",
    clientOrContext: "Spinsrart (Remote · Australia)",
    summary:
      "Architected and developed a 36-module enterprise SaaS administration platform managing venues, media players, campaigns, playlists, overlays, users, audit logs, and operational settings.",
    problem:
      "Operating 36 interconnected modules with data tables exceeding 100,000 records created severe bottlenecks around redundant API calls, unnecessary component re-renders, slow initial page loads, and inconsistent role-based UI patterns.",
    architecture:
      "Designed a modular, feature-based React and TypeScript architecture comprising 120–150+ reusable components, custom hooks, and shared utilities. Built data-heavy administrative views on TanStack Table and Shadcn/UI with server-side pagination, debounced search, dynamic sorting, and role/permission-scoped interfaces.",
    highlights: [
      "Personally designed the frontend application architecture across 36 feature modules and introduced reusable patterns.",
      "Built complex CRUD, multi-parameter search, filtering, and sorting interfaces handling 100,000+ records via server-side pagination.",
      "Implemented role- and permission-based UI workflows integrated with backend REST APIs.",
    ],
    tradeOffs: [
      "Server-side pagination and debounced search were chosen over client-side table virtualization so 100,000+ records could be queried without transferring massive payloads to the browser.",
      "Standardizing on 120–150+ shared Shadcn/UI primitives and custom hooks increased upfront abstraction effort, but prevented duplicated table/form logic across 36 modules.",
    ],
    testing:
      "Validated in production workflows with backend engineering; standalone automated test suite coverage and independent Lighthouse/benchmark logs are not stored in this portfolio repository.",
    results: [
      "Self-reported on CV: ~75% fewer API requests, ~60% fewer component re-renders, and ~45% faster initial load times (awaiting supporting benchmark artifacts for independent verification).",
    ],
    lessonsLearned: [
      "Enforcing separation of concerns between query caching, table state, and presentational primitives is essential before scaling past 10+ admin modules.",
    ],
    diagram: {
      src: "/projects/subtv-architecture.svg",
      alt: "SubTV Manager 36-module frontend architecture diagram showing reusable components, TanStack Table engine, and query caching layer",
      caption:
        "Documented 36-module frontend architecture separating UI primitives, server-paginated TanStack Table state, and REST caching.",
    },
    verificationNote:
      "Authenticated enterprise application. Performance percentages (~75% fewer API requests, ~60% fewer re-renders, ~45% faster load) are reported from your CV and require supporting before/after benchmark logs for independent verification. Separate technical markdown in assets/projects/SUBTV.md is also pending.",
    techStack: ["React", "TypeScript", "Shadcn/UI", "TanStack Table", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://subtv-154100.web.app/manager",
    authGated: true,
    metrics: ["36 Modules", "120–150+ Components", "100K+ Table Rows"],
  },
  {
    slug: "invocile",
    title: "Invocile",
    subtitle: "Full-Stack B2B Invoicing, PDF Generation & Client Portal SaaS",
    category: "SaaS & Dashboards",
    featured: true,
    year: "2025",
    role: "Next.js Engineer (Solo vs. Team Scope Pending Confirmation)",
    clientOrContext: "Direct Client / SaaS Product",
    summary:
      "Full-stack online invoicing and billing platform built with Next.js 15 App Router, TypeScript, and MongoDB, featuring separate Admin and Client portals, server-side PDF generation, and passwordless magic-link client access.",
    problem:
      "Small businesses and agencies needed a multi-company invoicing workflow that computes localized taxes/discounts, generates downloadable PDF attachments automatically, and lets billed clients inspect invoices without mandatory password onboarding.",
    architecture:
      "Next.js 15 App Router with NextAuth.js JWT middleware guarding /dashboard/admin and /dashboard/client. Uses a global cached Mongoose connection (src/lib/db.ts), TanStack Query/Table for state and tables, @react-pdf/renderer for both server-side renderToBuffer() email attachments and client-side PDFViewer, Resend for email delivery, and ImageKit for signed asset uploads.",
    highlights: [
      "Auto-provisions a client User account (if absent) on POST /api/invoices and emails both a publicToken link (/pay/invoice/[token]) and a 15-minute single-use MagicLinkToken.",
      "Drag-and-drop invoice line-item ordering (@dnd-kit), sequential per-company invoice numbering, and 3 switchable HTML invoice templates.",
      "Soft-delete cascades on clients and a CRON_SECRET-protected Vercel Cron route (/api/corn/update-overdue) to flag past-due invoices.",
    ],
    tradeOffs: [
      "Used @react-pdf/renderer on both server (renderToBuffer) and client (PDFViewer) to maintain one React PDF definition instead of maintaining separate HTML-to-PDF headless browser infrastructure.",
      "Cached Mongoose connections on global.mongoose to prevent serverless connection-pool exhaustion in Next.js API routes.",
    ],
    testing:
      "Verified end-to-end flows in source code (Zod schemas in src/schema/*, NextAuth middleware, and Resend dispatch); automated unit/E2E tests and online payment gateway integration are not yet implemented in the repository.",
    lessonsLearned: [
      "Combining tokenized public invoice links with optional magic-link portal provisioning removes friction for billed clients while keeping admin routes isolated.",
    ],
    diagram: {
      src: "/projects/invocile-architecture.svg",
      alt: "Invocile Next.js 15 full-stack invoicing pipeline diagram showing Admin Builder, POST /api/invoices, MongoDB, PDF buffer generation, and Client Portal",
      caption:
        "Verified Next.js 15 App Router pipeline from invoice creation and server-side PDF rendering to magic-link client access.",
    },
    verificationNote:
      "Listed under Direct Client Projects on your CV; INVOCILE.md notes that exact solo vs. collaborator scope requires your confirmation.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "NextAuth.js",
      "Tailwind CSS v4",
      "TanStack Query",
      "@react-pdf/renderer",
      "Resend",
    ],
    liveUrl: "https://invocile.com/",
    repoUrl: "https://github.com/nikshadali/invocile.git",
    metrics: ["Dual Portals", "Server PDF Buffer", "Magic-Link Auth"],
  },
  {
    slug: "cardid-platform",
    title: "CardID Platform (Dashboard & Web)",
    subtitle: "Multi-Tenant Digital Business Card SaaS & Public Card Viewer",
    category: "SaaS & Dashboards",
    featured: true,
    year: "2023 – 2026",
    role: "Frontend Developer (Team Contributor)",
    clientOrContext: "Spinsrart / CardID",
    summary:
      "Dual Next.js 13 Pages Router application suite: a multi-tenant corporate dashboard (cardid-app) for 4-tier organization hierarchies and a public virtual card viewer (cardid-web-react) deployed on AWS Amplify.",
    problem:
      "Organizations needed centralized governance over corporate card branding across entities, branches, and departments, while recipients needed an app-free mobile card with instant vCard (.vcf) downloads, QR sharing, and two-way contact exchange.",
    architecture:
      "Both apps use Next.js 13 Pages Router with SSR styled-components (ServerStyleSheet in _document.js) and React Query. The Dashboard models a 4-tier hierarchy (Organisation → Entity → Branch → Department) across 15 service modules with ApexCharts and Plotly choropleth maps; the public viewer renders /card/[id] with dynamic Google Fonts, SaveForm + html2canvas screenshot capture, and a remote app-status suspension gate.",
    highlights: [
      "Multi-role dashboard views (superadmin, admin, carduser) with cascading organization filters and live card design customization.",
      "Short URL click analytics visualized by device, OS, browser, media, and country via ApexCharts and Plotly.js.",
      "Two-way Save Contact drawer in cardid-web-react capturing a PNG card snapshot via html2canvas before submitting.",
    ],
    tradeOffs: [
      "Used SSR styled-components so dynamic per-company colors, fonts, and layout modes (cardid, detailed, picture) render without unstyled flashes.",
      "Used React Query hooks with conditional enabled flags to coordinate dependent 4-tier hierarchy queries without redundant network calls.",
    ],
    testing:
      "Verified via ESLint (next/core-web-vitals) and production AWS Amplify builds on cardid-web-react; no automated Jest/Playwright test suite is present in either repository.",
    lessonsLearned: [
      "Isolating public card rendering from the heavy admin dashboard keeps recipient load times fast while sharing consistent design tokens from the API.",
    ],
    diagram: {
      src: "/projects/cardid-architecture.svg",
      alt: "CardID Platform dual-app architecture diagram showing CardID Dashboard and CardID Web sharing REST APIs",
      caption:
        "Dual Next.js 13 architecture separating the multi-tenant admin dashboard from the AWS Amplify public card viewer.",
    },
    techStack: [
      "Next.js 13",
      "React 18",
      "React Query",
      "Styled Components",
      "ApexCharts",
      "Plotly.js",
      "html2canvas",
      "AWS Amplify",
    ],
    liveUrl: "https://dashboard.cardid.co/login",
    repoUrl: "https://github.com/Hoarde/Dashboard-CardID.git",
    authGated: true,
    metrics: ["4-Tier Multi-Tenant", "Geo Analytics", "AWS Amplify"],
  },
  {
    slug: "frame-ehr",
    title: "Frame Clinical EHR",
    subtitle: "Multi-Tenant Chiropractic & Allied-Health Assessment SPA",
    category: "EdTech & Healthcare",
    featured: true,
    year: "2022 – 2025",
    role: "Frontend Developer (Exact Module Scope Pending Confirmation)",
    clientOrContext: "KproApps / Healthcare Client",
    summary:
      "Multi-tenant clinical EHR, patient onboarding, and appointment scheduling SPA featuring a schema-driven examination engine, interactive anatomical body map, and sequenced auto-save SOAP note workflows.",
    problem:
      "Chiropractic and allied-health clinics needed a unified digital workflow replacing paper intake forms and fragmented notes across Superusers, Businesses, Clinics, and Practitioners.",
    architecture:
      "React 18 + Vite SPA structured around feature slices (src/features/) with Redux Toolkit (8 slices), React Router v6, drag-and-drop React Big Calendar, and a DynamicExamFactory that renders backend-configured clinical tabs backed by useAutoSave (800ms lodash debounce) and a monotonic SaveController queue.",
    highlights: [
      "SaveController assigns monotonic saveSequence IDs to cancel/supersede stale in-flight exam saves when clinicians switch tabs or edit rapidly.",
      "Interactive MeiAnatomy anterior/posterior SVG body map (56 anatomical regions) and Cliniko patient lookup/invite integration.",
      "Structured SOAP note workspace (Subjective, Objective, Assessment, In Room Care, Home Care, Plan) and conditional patient onboarding.",
    ],
    tradeOffs: [
      "Built a schema-driven DynamicExamFactory + SharedAssessmentContainer instead of hardcoding dozens of separate neurological/orthopedic/chiropractic exam forms.",
      "Added an in-memory tab state cache (useGlobalAssessmentState) paired with debounced SaveController batches to prevent data loss during rapid clinical tab switching.",
    ],
    testing:
      "Configured with ESLint and Vite production builds (Netlify SPA routing); no automated unit or E2E test runner is configured in the repository.",
    lessonsLearned: [
      "In clinical forms with auto-save, debouncing alone is not enough—monotonic request sequencing is required to prevent out-of-order network responses from overwriting newer edits.",
    ],
    diagram: {
      src: "/projects/frame-architecture.svg",
      alt: "Frame Clinical EHR architecture diagram showing DynamicExamFactory, 800ms useAutoSave, monotonic SaveController, and batch API",
      caption:
        "Schema-driven clinical examination engine with 800ms debounced auto-save and monotonic sequence race-condition protection.",
    },
    verificationNote:
      "Authenticated clinical application. Listed under Direct Client Projects on your CV; FRAME.md notes that exact personal feature ownership vs. collaborators requires your confirmation.",
    techStack: [
      "React 18",
      "Vite",
      "Redux Toolkit",
      "React Router v6",
      "Axios",
      "Tailwind CSS",
      "React Big Calendar",
      "Formik & Yup",
    ],
    repoUrl: "https://github.com/KproApps3/FrameApp",
    authGated: true,
    metrics: ["8 Redux Slices", "Dynamic Exam Engine", "Sequenced Auto-Save"],
  },
  {
    slug: "privy-ekyc",
    title: "Privy & Privy Verify",
    subtitle: "White-Label B2B eKYC Dashboard & Browser Face-Detection IDV",
    category: "AI & Identity",
    featured: true,
    year: "2024 – 2025",
    role: "Frontend Developer (Team Contributor)",
    clientOrContext: "Spinsrart / Privy Australia",
    summary:
      "Two-part identity verification suite: a white-label B2B compliance dashboard (privy_fe) with OTP-gated document review and a client-side webcam capture app (privy_verify_fe) using browser-based face detection.",
    problem:
      "Compliance teams needed a multi-company dashboard to trigger single/bulk CSV verifications and securely inspect sensitive IDs, while end users needed a browser capture flow that validates face presence before upload.",
    architecture:
      "Both apps use Next.js 15 App Router with @tanstack/react-query. privy_fe implements cookie-guarded routes, dynamic CSS-variable + Google Font white-labeling per company, and 4-digit OTP modals for viewing ID/selfie assets. privy_verify_fe runs face-api.js (TinyFaceDetectorOptions) on live getUserMedia streams, resizes captures to 512x512 on HTML5 canvas, and enforces a 5 MB payload limit.",
    highlights: [
      "Dynamic per-company CSS custom property theming and multi-company context switching in privy_fe.",
      "4-digit OTP verification gate protecting sensitive customer identity documents and selfies.",
      "Browser-side ML face detection (face-api.js) and canvas resizing prior to FormData submission.",
    ],
    tradeOffs: [
      "Running TinyFaceDetector client-side in the browser avoids round-trip server rejections for missing faces, at the cost of loading pre-trained model shards from /models.",
    ],
    testing:
      "Verified via ESLint (next/core-web-vitals) on privy_fe; privy_verify_fe is documented as an early-stage prototype with no automated test suite.",
    verificationNote:
      "Authenticated eKYC portal. Your CV confirms frontend contributions across Privy and IDV at Spinsrart; exact module split requires your confirmation.",
    techStack: [
      "Next.js 15",
      "React 18/19",
      "TanStack Query",
      "face-api.js",
      "CSS Modules",
      "Tailwind CSS",
    ],
    repoUrl: "https://github.com/Hoarde/Privy_FE.git",
    authGated: true,
    metrics: ["Browser ML (face-api.js)", "White-Label CSS", "OTP-Gated Review"],
  },
  {
    slug: "paygex",
    title: "Paygex",
    subtitle: "UAE/MENA Payment Gateway & Developer Product Platform",
    category: "FinTech & Consulting",
    featured: true,
    year: "2026",
    role: "Frontend Developer (32 of 40 Main Commits)",
    clientOrContext: "Direct Client · UAE",
    summary:
      "Public-facing marketing and product showcase website for a UAE digital payments platform covering Payment Gateway, Payment Links, QR Payments, Apple Pay, Google Pay, Merchant Accounts, and Payment APIs.",
    problem:
      "Present a cohesive MENA payment product suite and developer integration narrative across mobile and desktop while routing prospective merchants to external onboarding and capturing sales inquiries.",
    architecture:
      "Next.js 16 App Router Server-First + Client Island architecture with TypeScript (strict), Tailwind CSS v4, shadcn/ui (@base-ui/react), Framer Motion reveal variants, and a Resend-backed POST /api/contact route handler.",
    highlights: [
      "Built 7 modular product landing routes + /developers portal sharing standardized section templates from components/features/.",
      "Implemented serverless contact inquiry dispatch via Next.js Route Handler and Resend with Sonner toast feedback.",
      "Resolved responsive navigation, mobile Sheet behavior, and React hydration issues.",
    ],
    tradeOffs: [
      "Kept route pages as Server Components importing typed static data modules while isolating Framer Motion and form interactivity into Client Islands.",
    ],
    testing:
      "Verified via TypeScript and Next.js build; paygex.md notes ESLint warnings/errors existed in the repo and no automated test runner is configured.",
    verificationNote:
      "Listed on your CV under Selected Direct Client Projects. Git history shows 32 of 40 commits on main by nikshadali and 8 by Usman .",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Framer Motion", "Resend"],
    liveUrl: "https://paygex.vercel.app/",
    repoUrl: "https://github.com/nikshadali/paygex.git",
    metrics: ["7 Product Routes", "Next.js 16 + TS", "Serverless Contact"],
  },
  {
    slug: "excelar",
    title: "Excelar",
    subtitle: "AI-Assisted Lesson Personalisation & Learning Support Platform",
    category: "EdTech & Healthcare",
    featured: false,
    year: "2025 – 2026",
    role: "Role & Personal Scope Pending Confirmation",
    clientOrContext: "KproApps / EdTech Platform",
    summary:
      "Multi-role educational platform (Next.js 16, React 19, TypeScript) designed to help teachers and Learning Support Specialists translate student learning-insight profiles and Learning Support Plans (LSPs) into differentiated lessons.",
    problem:
      "Teachers needed a workflow to connect psychometric learner profiles and formal Learning Support Plans with curriculum-aligned, differentiated classroom activities.",
    architecture:
      "Next.js 16 App Router with Tailwind CSS v4, 5-role RBAC + 2FA authentication, tokenized student questionnaires, Laravel REST API integration (with partial mock fallbacks in src/mocks/), Recharts visualizations, docx export, and Firebase Storage photo uploads.",
    highlights: [
      "AI lesson and 4-/6-lesson sequence generation interface with 180s AbortController timeout, section regeneration, and .docx export.",
      "4-colour learner grouping and 7-dimension insight charts using Recharts.",
      "Learning Support Specialist (LSS) hub for LSP document uploads, diagnosis flags, and searchable observation notes.",
    ],
    testing:
      "Configured with ESLint v9 and Netlify (@netlify/plugin-nextjs); TypeScript build errors are bypassed in next.config.ts and no test runner is installed.",
    verificationNote:
      "Demoted from Featured status until confirmed: EXCELAR.md marks 'Your Role: Needs confirmation', and Excelar does not appear on Nikshad-Resume-v2.pdf.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Recharts",
      "docx",
      "Firebase Storage",
      "Netlify",
    ],
    repoUrl: "https://github.com/KproApps3/excelarF.git",
    authGated: true,
    metrics: ["5-Role RBAC + 2FA", "AI Lesson Gen", ".docx Export"],
  },
  {
    slug: "future-axis",
    title: "Future Axis",
    subtitle: "UAE Business, Finance & AI Consulting Platform",
    category: "FinTech & Consulting",
    featured: false,
    year: "2026",
    role: "Frontend Developer",
    clientOrContext: "Direct Client · UAE",
    summary:
      "Multi-page consulting platform presenting 10 services across Business Growth, Finance, and Technology (including WhatsApp Automation and AI Chatbot Solutions).",
    problem:
      "Unify advisory and AI/automation service offerings into a data-driven, scroll-choreographed web experience with dark/light theme support.",
    architecture:
      "Next.js 16 App Router with data-driven /services/[slug] section composition, GSAP (ScrollSmoother, ScrollTrigger, SplitText), Motion, next-themes, and React Hook Form + Zod validation.",
    highlights: [
      "12 modular section components composed dynamically from a typed service catalog.",
      "GSAP ScrollSmoother + SplitText scroll-scrubbed typography and interactive 3-column service switcher.",
      "Theme switching with next-themes and validated consultation request flow.",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP", "Motion", "React Hook Form", "Zod"],
    liveUrl: "https://future-axis.vercel.app/",
    repoUrl: "https://github.com/nikshadali/future-access.git",
  },
  {
    slug: "bft-consultants",
    title: "BFT Consultants",
    subtitle: "AI-Driven ERP, CFO & Automation Consulting Website",
    category: "FinTech & Consulting",
    featured: false,
    year: "2026",
    role: "Frontend Developer (19 Commits by nikshadali)",
    clientOrContext: "Direct Client · UAE",
    summary:
      "Corporate marketing and lead-generation web application showcasing AI-powered ERP, accounting/CFO, and automation consulting services.",
    problem:
      "Present complex B2B advisory and AI automation workflows through an interactive, conversion-focused site with structured service pages and JSON-LD.",
    architecture:
      "Next.js 16 App Router with RSC + JSON-LD metadata, GSAP 3D card transitions and expandable hero accordion, Motion number tickers, and Zod-validated contact routes.",
    highlights: [
      "Interactive expandable hero cards and GSAP-animated tabbed service showcase.",
      "Centralized Lucide icon registry and typed service catalog driving /services/[slug].",
      "Client- and server-validated inquiry form with React Hook Form + Zod.",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "GSAP", "Motion", "Zod"],
    liveUrl: "https://bftconsultants.com/",
    repoUrl: "https://github.com/nikshadali/bft.git",
  },
];

export const ADDITIONAL_CLIENT_WORK: ClientDeliveryItem[] = [
  {
    name: "Scalare / Business Support Plan",
    domain: "Advisory & Dynamic Forms",
    stack: "React 18, Vite, TanStack Query, Tailwind CSS v4",
    repoUrl: "https://github.com/Hoarde/BSP_FE.git",
    note: "Schema-driven slug questionnaire engine and 12-month Business Support Plan report viewer.",
  },
  {
    name: "Idara Al-Furqan",
    domain: "Online Education (WordPress)",
    stack: "WordPress Classic Theme, PHP, HTML5/CSS3, Vanilla JS, GTM",
    liveUrl: "https://idaraalfurqan.com/",
    repoUrl: "https://github.com/nikshadali/idara-alfurqan.git",
    note: "Custom WordPress theme with 12 course templates, multi-currency switcher, dark mode, and dual-channel lead capture.",
  },
  {
    name: "iTranspo",
    domain: "UAE Transportation & Logistics",
    stack: "Frontend Delivery, Hosting & DNS Configuration",
    liveUrl: "https://www.itranspo.ae/",
    note: "Production web presence and domain/DNS delivery for a UAE logistics business.",
  },
  {
    name: "Smart Place Office",
    domain: "Commercial & Workspace Solutions",
    stack: "Web Application & Responsive Frontend",
    liveUrl: "https://www.smartplaceoffice.com/",
    note: "Production client website delivered for workspace and office solutions.",
  },
  {
    name: "Lightbox Comms",
    domain: "Communications & Digital Agency",
    stack: "Web Application & Responsive Frontend",
    liveUrl: "https://lightboxcomms.com/",
    note: "Client website delivery for Lightbox Communications.",
  },
  {
    name: "Softly Skilled Families",
    domain: "Family & Coaching Services",
    stack: "Web Application & Responsive Frontend",
    liveUrl: "https://softlyskilledfamilies.com/",
    note: "Production website for Softly Skilled Families.",
  },
  {
    name: "Smee",
    domain: "SaaS Product",
    stack: "React / Production Frontend",
    liveUrl: "https://smee.app/",
    note: "Production frontend contribution at Spinsrart.",
  },
];
