import type { Metadata } from "next";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact & Project Inquiry",
  description:
    "Start a React, Next.js, TypeScript, or AI-powered frontend project with Nikshad Ali, or reach out for senior frontend engineering roles.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: "Contact & Project Inquiry — Nikshad Ali",
            description:
              "Start a React, Next.js, TypeScript, or AI-powered frontend project with Nikshad Ali.",
            path: "/contact",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <header className="max-w-2xl border-b border-[var(--color-border)] pb-10">
          <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
            Get in Touch
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            Start a Project or Conversation
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Open to SaaS builds, agency partnerships, frontend architecture
            audits, and senior frontend engineering roles worldwide.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-mono text-xs tracking-wider text-[var(--color-accent)] uppercase">
                Direct Contact
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="flex items-center gap-3 text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                      LinkedIn Profile
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    <span className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                      GitHub (@nikshadali)
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    <span className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                      Download Resume (PDF)
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-mono text-xs tracking-wider text-[var(--color-ink)] uppercase">
                Availability & Engagement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {SITE_CONFIG.location}. Experienced working asynchronously with
                distributed engineering and product teams across Australia, the
                UAE, Europe, and North America.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
