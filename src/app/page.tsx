import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Code2, Cpu, Layers, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import {
  HERO_METRICS,
  SERVICES,
  STACK_CATEGORIES,
  EXPERIENCES,
} from "@/data/profile";
import { CASE_STUDIES } from "@/data/projects";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { RevealSection, StaggerGrid } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { buildWebPageSchema } from "@/lib/schema";

const SERVICE_ICONS = [Layers, Sparkles, Cpu, Code2];

export default function HomePage() {
  const featuredProjects = CASE_STUDIES.filter((p) => p.featured);

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
          description: SITE_CONFIG.tagline,
          path: "/",
        })}
      />

      {/* Hero Section */}
      <section className="architectural-grid relative border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1 font-mono text-xs text-[var(--color-ink)]">
              <span
                className="h-2 w-2 rounded-full bg-[var(--color-emerald)]"
                aria-hidden="true"
              />
              Available for Senior Frontend & SaaS Projects
            </span>
            <span className="font-mono text-xs text-[var(--color-ink-muted)]">
              {SITE_CONFIG.location}
            </span>
          </div>

          <h1 className="mt-7 max-w-4xl font-[family-name:var(--font-display)] text-4xl leading-[1.05] font-bold tracking-tight text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
            Frontend architecture built for{" "}
            <span className="text-[var(--color-accent)]">scale</span>, speed,
            and clarity.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            I&apos;m <strong className="font-semibold text-[var(--color-ink)]">Nikshad Ali</strong>, a{" "}
            <strong className="font-semibold text-[var(--color-ink)]">Senior Frontend Engineer</strong> with{" "}
            <strong className="font-semibold text-[var(--color-ink)]">6+ years of experience</strong>{" "}
            delivering multi-tenant SaaS platforms, high-craft Next.js websites, and
            AI-powered product interfaces in React, TypeScript, and Tailwind CSS.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold tracking-wide text-[#090a0c] uppercase transition-colors hover:bg-[#f0ad70]"
            >
              Explore Case Studies
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)] uppercase transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              Start a Project Inquiry
            </Link>
            <a
              href={SITE_CONFIG.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs text-[var(--color-ink-muted)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors hover:text-[var(--color-ink)]"
            >
              Download Resume (PDF)
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Verified Metrics Strip */}
          <dl className="mt-14 grid grid-cols-2 gap-px border border-[var(--color-border)] bg-[var(--color-border)] lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-[var(--color-bg)] px-5 py-6 sm:px-6"
              >
                <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section
        aria-labelledby="featured-work-heading"
        className="border-b border-[var(--color-border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
                Selected Case Studies
              </p>
              <h2
                id="featured-work-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl"
              >
                Production SaaS, AI & Enterprise Systems
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[var(--color-ink)] uppercase transition-colors hover:text-[var(--color-accent)]"
            >
              View All Projects ({CASE_STUDIES.length}+)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <CaseStudyCard key={project.slug} project={project} index={index} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Services & Engagement */}
      <section
        aria-labelledby="services-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
              How I Help Teams & Founders
            </p>
            <h2
              id="services-heading"
              className="mt-2 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl"
            >
              Built for software houses, SaaS startups, agencies & businesses.
            </h2>
          </RevealSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={service.id}
                  data-stagger-item
                  className="border border-[var(--color-border)] bg-[var(--color-bg)] p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[var(--color-accent)]">
                      {service.audience}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[var(--color-ink-muted)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-[var(--color-ink-muted)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Stack & Experience Snapshot */}
      <section
        aria-labelledby="stack-heading"
        className="border-b border-[var(--color-border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <RevealSection className="lg:col-span-6">
              <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
                Technical Stack
              </p>
              <h2
                id="stack-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-ink)]"
              >
                Production-Proven Tooling
              </h2>
              <div className="mt-8 space-y-6">
                {STACK_CATEGORIES.map((group) => (
                  <div
                    key={group.label}
                    className="border-b border-[var(--color-border)] pb-5 last:border-b-0"
                  >
                    <h3 className="font-mono text-xs tracking-wider text-[var(--color-ink)] uppercase">
                      {group.label}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-xs text-[var(--color-ink-muted)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-6" delay={0.1}>
              <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
                Experience & Credentials
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                6+ Years in Production
              </h2>
              <div className="mt-8 space-y-6">
                {EXPERIENCES.slice(0, 2).map((exp) => (
                  <div
                    key={`${exp.company}-${exp.role}`}
                    className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-ink)]">
                        {exp.role} · {exp.company}
                      </h3>
                      <span className="font-mono text-xs text-[var(--color-accent)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[var(--color-ink-muted)]">
                      {exp.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[var(--color-accent)] uppercase hover:underline"
                >
                  View Full Timeline & Certificates
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Conversion CTA */}
      <section aria-labelledby="cta-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-8 sm:p-12 lg:p-16">
            <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
              Let&apos;s Build Together
            </p>
            <h2
              id="cta-heading"
              className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl"
            >
              Need a senior frontend engineer for your SaaS, agency delivery, or
              product launch?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              Share your project scope, timeline, or engineering role. I respond
              directly with clear technical feedback and availability.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold tracking-wide text-[#090a0c] uppercase transition-colors hover:bg-[#f0ad70]"
              >
                Send a Project Inquiry
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] px-6 py-3 font-mono text-xs text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
