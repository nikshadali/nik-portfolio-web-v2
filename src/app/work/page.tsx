import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_CLIENT_WORK } from "@/data/projects";
import { WorkCatalog } from "@/components/WorkCatalog";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Case studies and production deliveries across enterprise SaaS, FinTech, EdTech, clinical EHR, and AI-powered web applications by Nikshad Ali.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: "Work & Case Studies — Nikshad Ali",
            description:
              "Case studies and production deliveries across enterprise SaaS, FinTech, EdTech, clinical EHR, and AI-powered web applications.",
            path: "/work",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <header className="max-w-3xl border-b border-[var(--color-border)] pb-10">
          <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
            Engineering Portfolio
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            Case Studies & Production Deliveries
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Selected architectures and client applications built with React,
            Next.js, TypeScript, Tailwind CSS, and GSAP. Authenticated enterprise
            portals are documented via verified technical architecture without
            exposing private credentials or client data.
          </p>
        </header>

        <section aria-label="Interactive project filter" className="mt-10">
          <WorkCatalog />
        </section>

        <section
          aria-labelledby="additional-deliveries-heading"
          className="mt-20 border-t border-[var(--color-border)] pt-14"
        >
          <h2
            id="additional-deliveries-heading"
            className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl"
          >
            Additional Client Websites & Contributions
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            Live client websites, WordPress themes, and production contributions
            across UAE, Australia, and international businesses.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {ADDITIONAL_CLIENT_WORK.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-ink)]">
                      {item.name}
                    </h3>
                    <span className="font-mono text-xs text-[var(--color-accent)]">
                      {item.domain}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {item.note}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[var(--color-ink-muted)]">
                    {item.stack}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 border-t border-[var(--color-border)] pt-3 font-mono text-xs">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                    >
                      Visit Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                    >
                      Repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
