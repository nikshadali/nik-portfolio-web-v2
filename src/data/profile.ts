export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ServiceOffering {
  id: string;
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
}

export interface StackCategory {
  label: string;
  items: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  image?: string;
  year?: string;
}

export const HERO_METRICS = [
  { value: "6+", label: "Years Frontend Engineering" },
  { value: "36", label: "Module Enterprise SaaS Built" },
  { value: "~75%", label: "API Request Reduction" },
  { value: "100K+", label: "Data Table Rows Optimized" },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Spinsrart",
    role: "Frontend Developer",
    period: "Jan 2023 – Present",
    location: "Remote · Australia",
    summary:
      "Frontend engineer delivering scalable React and Next.js SaaS platforms, reusable component architectures, and data-intensive administrative systems.",
    highlights: [
      "Architected SubTV Manager, a 36-module enterprise SaaS platform with 120–150+ reusable components, custom hooks, and utilities.",
      "Optimized TanStack Table views handling 100,000+ records with server-side pagination, debounced search, and dynamic sorting.",
      "Delivered measurable frontend performance gains: ~75% fewer API requests, ~60% fewer component re-renders, and ~45% faster initial load times.",
      "Contributed production frontend engineering across Smee, CardID, Scalare, Privy, and IDV products.",
    ],
  },
  {
    company: "ANDZ Consultant",
    role: "Junior Frontend Developer",
    period: "Aug 2020 – Dec 2022",
    location: "Peshawar, Pakistan",
    summary:
      "Built responsive marketing websites, administrative portals, and WordPress/React client applications for SMEs.",
    highlights: [
      "Translated Figma designs into responsive, accessible, cross-browser React interfaces.",
      "Implemented JWT authentication, CRUD workflows, data tables, and role-based access control integrated with Node.js/Express APIs.",
      "Modernized legacy jQuery interfaces to React and maintained custom WordPress themes and plugins.",
    ],
  },
  {
    company: "ANDZ Consultant",
    role: "Frontend Trainee",
    period: "Feb 2020 – Jul 2020",
    location: "Peshawar, Pakistan",
    summary:
      "Completed structured frontend engineering training covering HTML5, CSS3, JavaScript, responsive design, Git, and React.",
    highlights: [
      "Built component-driven React interfaces and practiced Git collaboration workflows.",
    ],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: "saas-architecture",
    title: "SaaS & Dashboard Architecture",
    audience: "For SaaS Startups & Software Houses",
    description:
      "Scalable React and Next.js frontends engineered for multi-tenant RBAC, complex state, and high-volume data tables without re-render bottlenecks.",
    deliverables: [
      "Modular feature-based TypeScript architecture",
      "TanStack Query & TanStack Table for 100K+ row datasets",
      "Role-based access control & auth workflows",
    ],
  },
  {
    id: "creative-web",
    title: "High-Craft Product & Agency Sites",
    audience: "For Digital Agencies & Growing Businesses",
    description:
      "Distinctive, fast-loading marketing and conversion websites with editorial typography, GSAP ScrollTrigger choreography, and clean SEO/GEO foundations.",
    deliverables: [
      "Next.js App Router SSR/SSG with Core Web Vitals focus",
      "Accessible, reduced-motion-safe GSAP & CSS animations",
      "Structured JSON-LD, sitemaps, and semantic HTML",
    ],
  },
  {
    id: "ai-interfaces",
    title: "AI-Powered Product Interfaces",
    audience: "For AI Startups & Product Teams",
    description:
      "Thoughtful user interfaces for AI workflows, structured generation, and human-in-the-loop editing—backed by expanding Python & FastAPI integration skills.",
    deliverables: [
      "Streaming / async generation UX & error resilience",
      "Document export, rich editing, and review workflows",
      "REST & FastAPI backend integration",
    ],
  },
  {
    id: "ui-modernization",
    title: "Frontend Performance & UI Audits",
    audience: "For Engineering Teams & Founders",
    description:
      "Refactoring legacy React or jQuery codebases into maintainable, accessible Tailwind CSS + shadcn/ui systems with measurable speed improvements.",
    deliverables: [
      "Bundle splitting, lazy loading & re-render reduction",
      "Accessible Radix UI / shadcn/ui component libraries",
      "Responsive layout & hydration bug resolution",
    ],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    label: "Core Frontend",
    items: ["React 19", "Next.js (App & Pages)", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3"],
  },
  {
    label: "UI & Motion",
    items: ["Tailwind CSS", "shadcn/ui", "Radix UI", "GSAP & ScrollTrigger", "Framer Motion", "Styled Components"],
  },
  {
    label: "State & Data",
    items: ["TanStack Query", "TanStack Table", "Redux Toolkit", "Zustand", "React Hook Form", "Zod"],
  },
  {
    label: "Backend, Cloud & AI Focus",
    items: ["Node.js / Express", "MongoDB / Mongoose", "Firebase", "Vercel & AWS Amplify", "Python & FastAPI (Expanding)"],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta (Coursera) — 2024",
    image: "/certificates/01-introduction-to-fronted-development.png",
    year: "2024",
  },
  {
    title: "Mastering MERN Stack",
    issuer: "Full-Stack Web Development",
    image: "/certificates/09-mastering-mern-stack.png",
  },
  {
    title: "React Basics & Advanced React",
    issuer: "Meta Front-End Specialization",
    image: "/certificates/03-react-basics.png",
  },
  {
    title: "Programming with JavaScript",
    issuer: "Meta Front-End Specialization",
    image: "/certificates/02-programming-with-javascript.png",
  },
  {
    title: "HTML and CSS in Depth",
    issuer: "Meta Front-End Specialization",
    image: "/certificates/04-html-css-in-depth.png",
  },
  {
    title: "Version Control",
    issuer: "Meta Front-End Specialization",
    image: "/certificates/05-version-control.png",
  },
  {
    title: "Freelancing",
    issuer: "DigiSkills.pk / Ministry of IT, Pakistan",
    image: "/certificates/10-freelancing.png",
  },
  {
    title: "NDG Linux Essentials",
    issuer: "Cisco Networking Academy",
    image: "/certificates/11-ndg-linux-essentials.png",
    year: "2020",
  },
];
