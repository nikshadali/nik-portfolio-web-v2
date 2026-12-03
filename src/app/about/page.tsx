import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Briefcase, Cpu } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import {
  CERTIFICATES,
  EXPERIENCES,
  STACK_CATEGORIES,
} from "@/data/profile";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildPersonSchema,
  buildWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "About, Experience & Certificates",
  description:
    "Background, 6+ years of frontend engineering experience, verified Meta & MERN certificates, and AI engineering focus of Nikshad Ali.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: "About, Experience & Certificates — Nikshad Ali",
            description:
              "Background, 6+ years of frontend engineering experience, and verified certificates of Nikshad Ali.",
            path: "/about",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          buildPersonSchema(),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Intro */}
        <header className="grid gap-8 border-b border-[var(--color-border)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
              Engineering Profile
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
              {SITE_CONFIG.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Senior Frontend Engineer with 6+ years of experience building
              production web applications, multi-tenant SaaS platforms, and
              data-intensive administrative systems using React, TypeScript, and
              Next.js.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              Based in Peshawar, Pakistan and working remotely with teams in
              Australia, the UAE, and globally. Currently expanding into
              AI-powered application development, Machine Learning, Python, and
              FastAPI while keeping frontend architecture as my core craft.
            </p>
          </div>

          <aside className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-4">
            <h2 className="font-mono text-xs tracking-wider text-[var(--color-accent)] uppercase">
              Quick Credentials
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                  Experience
                </dt>
                <dd className="font-medium text-[var(--color-ink)]">
                  6+ Years (Feb 2020 – Present)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                  Education
                </dt>
                <dd className="font-medium text-[var(--color-ink)]">
                  MBA — HRM & Finance (Virtual University of Pakistan)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                  Location
                </dt>
                <dd className="font-medium text-[var(--color-ink)]">
                  {SITE_CONFIG.location}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-2 border-t border-[var(--color-border)] pt-4">
              <a
                href={SITE_CONFIG.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold tracking-wide text-[#090a0c] uppercase"
              >
                Download Resume (PDF)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-[var(--color-border-strong)] px-4 py-2 font-mono text-xs text-[var(--color-ink)] hover:border-[var(--color-accent)]"
              >
                Contact Me
              </Link>
            </div>
          </aside>
        </header>

        {/* Experience Timeline */}
        <section
          aria-labelledby="experience-heading"
          className="border-b border-[var(--color-border)] py-14"
        >
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
            <h2
              id="experience-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)] sm:text-3xl"
            >
              Professional Experience
            </h2>
          </div>

          <div className="mt-8 space-y-6">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.role}`}
                className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)]">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-[var(--color-accent)]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[var(--color-ink-muted)]">
                  {exp.location}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {exp.summary}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--color-ink-muted)]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Stack & AI Focus */}
        <section
          aria-labelledby="skills-matrix-heading"
          className="border-b border-[var(--color-border)] py-14"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
                <h2
                  id="skills-matrix-heading"
                  className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)] sm:text-3xl"
                >
                  Technical Capabilities
                </h2>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {STACK_CATEGORIES.map((cat) => (
                  <div
                    key={cat.label}
                    className="border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                  >
                    <h3 className="font-mono text-xs tracking-wider text-[var(--color-accent)] uppercase">
                      {cat.label}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="bg-[var(--color-bg)] px-2.5 py-1 font-mono text-xs text-[var(--color-ink-muted)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 lg:col-span-4">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)]">
                  Current Focus
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Expanding practical engineering capabilities in{" "}
                <strong className="text-[var(--color-ink)]">
                  AI-Powered Application Development, Machine Learning, Python,
                  and FastAPI
                </strong>{" "}
                — combining production frontend architecture with intelligent
                product experiences.
              </p>
            </div>
          </div>
        </section>

        {/* Certificates */}
        <section aria-labelledby="certificates-heading" className="pt-14">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
            <h2
              id="certificates-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)] sm:text-3xl"
            >
              Verified Certificates
            </h2>
          </div>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            Completed certifications in frontend engineering, React, MERN stack,
            freelancing, and Linux fundamentals.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATES.map((cert) => (
              <figure
                key={cert.title}
                className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                {cert.image && (
                  <div className="relative aspect-[4/3] w-full bg-[var(--color-bg)]">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <figcaption className="p-4">
                  <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--color-ink-muted)]">
                    {cert.issuer}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
