import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { CASE_STUDIES } from "@/data/projects";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildSoftwareApplicationSchema,
  buildWebPageSchema,
} from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = CASE_STUDIES.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = CASE_STUDIES[index];
  const nextProject = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: `${project.title} — Case Study`,
            description: project.summary,
            path: `/work/${project.slug}`,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
          buildSoftwareApplicationSchema(project),
        ]}
      />

      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to All Case Studies
        </Link>

        <header className="mt-8 border-b border-[var(--color-border)] pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="text-[var(--color-accent)]">{project.category}</span>
            <span className="text-[var(--color-ink-muted)]">·</span>
            <span className="text-[var(--color-ink-muted)]">{project.year}</span>
            {project.authGated && (
              <span className="inline-flex items-center gap-1 border border-[var(--color-border)] px-2 py-0.5 text-[11px] text-[var(--color-ink-muted)]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Authenticated Application
              </span>
            )}
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-[var(--color-ink-muted)]">
            {project.subtitle}
          </p>

          <dl className="mt-8 grid gap-6 border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] text-[var(--color-ink-muted)] uppercase">
                Role
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[var(--color-ink-muted)] uppercase">
                Context
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {project.clientOrContext}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[var(--color-ink-muted)] uppercase">
                Links
              </dt>
              <dd className="mt-1 flex flex-wrap gap-3 text-sm">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                  >
                    Live App
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--color-ink-muted)]">
                    Private / Internal
                  </span>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </dd>
            </div>
          </dl>

        </header>

        <div className="mt-10 space-y-10">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
            >
              Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
              {project.summary}
            </p>
          </section>

          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
            >
              Engineering Problem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="architecture-heading">
            <h2
              id="architecture-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
            >
              Architecture & Implementation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
              {project.architecture}
            </p>

            {project.diagram && (
              <figure className="mt-6 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                <div className="relative aspect-[16/7] w-full bg-[#090a0c]">
                  <Image
                    src={project.diagram.src}
                    alt={project.diagram.alt}
                    fill
                    sizes="(max-width: 896px) 100vw, 896px"
                    className="object-contain p-2"
                  />
                </div>
                {project.diagram.caption && (
                  <figcaption className="border-t border-[var(--color-border)] px-4 py-3 font-mono text-xs text-[var(--color-ink-muted)]">
                    {project.diagram.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>

          {project.gallery && project.gallery.length > 0 && (
            <section aria-labelledby="gallery-heading">
              <h2
                id="gallery-heading"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
              >
                Interface Visuals
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]"
                  >
                    <div className="relative aspect-video w-full bg-[var(--color-bg)]">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 440px"
                        className="object-cover"
                      />
                    </div>
                    {item.caption && (
                      <figcaption className="px-4 py-2.5 font-mono text-xs text-[var(--color-ink-muted)]">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.video && (
            <section aria-labelledby="video-heading">
              <h2
                id="video-heading"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
              >
                Walkthrough Video
              </h2>
              <div className="mt-4 border border-[var(--color-border)] bg-[var(--color-surface)] p-2">
                <video
                  controls
                  preload="metadata"
                  poster={project.video.poster}
                  aria-label={project.video.title}
                  className="aspect-video w-full bg-black"
                >
                  <source src={project.video.src} />
                </video>
              </div>
            </section>
          )}

          <section aria-labelledby="highlights-heading">
            <h2
              id="highlights-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
            >
              Key Implementation Details
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm leading-relaxed text-[var(--color-ink-muted)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.tradeOffs && project.tradeOffs.length > 0 && (
            <section aria-labelledby="tradeoffs-heading">
              <h2
                id="tradeoffs-heading"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
              >
                Engineering Trade-Offs
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {project.tradeOffs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.testing && (
            <section aria-labelledby="testing-heading">
              <h2
                id="testing-heading"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
              >
                Testing & Validation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {project.testing}
              </p>
            </section>
          )}

          {project.results && project.results.length > 0 && (
            <section aria-labelledby="results-heading">
              <h2
                id="results-heading"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
              >
                Reported & Verified Outcomes
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {project.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.lessonsLearned && project.lessonsLearned.length > 0 && (
            <section aria-labelledby="lessons-heading">
              <h2
                id="lessons-heading"
                className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
              >
                Lessons Learned
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {project.lessonsLearned.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="stack-detail-heading">
            <h2
              id="stack-detail-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]"
            >
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <nav
          aria-label="Next case study"
          className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--color-border)] pt-8 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-mono text-xs text-[var(--color-ink-muted)] uppercase">
              Next Case Study
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="mt-1 inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)]"
            >
              {nextProject.title}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#090a0c] uppercase"
          >
            Discuss a Similar Project
          </Link>
        </nav>
      </article>
    </>
  );
}
