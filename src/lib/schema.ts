import { SITE_CONFIG } from "@/lib/site";
import type { CaseStudy } from "@/data/projects";

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: SITE_CONFIG.role,
    description: SITE_CONFIG.tagline,
    url: SITE_CONFIG.url,
    email: `mailto:${SITE_CONFIG.email}`,
    sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Peshawar",
      addressCountry: "PK",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "GSAP",
      "Frontend Architecture",
      "Web Performance Optimization",
      "SaaS User Interfaces",
      "AI-Powered Web Applications",
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
    },
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: `${SITE_CONFIG.url}${path}`,
    isPartOf: {
      "@type": "WebSite",
      url: SITE_CONFIG.url,
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function buildSoftwareApplicationSchema(project: CaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    ...(project.liveUrl ? { url: project.liveUrl } : {}),
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
