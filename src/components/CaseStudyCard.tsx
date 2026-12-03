import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import type { CaseStudy } from "@/data/projects";

interface CaseStudyCardProps {
  project: CaseStudy;
  index: number;
}

export function CaseStudyCard({ project, index }: CaseStudyCardProps) {
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      data-stagger-item
      className="group relative flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-200 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-elevated)] sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-[var(--color-accent)]">
            {indexLabel} · {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.authGated && (
              <span
                title="Authenticated enterprise application"
                className="inline-flex items-center gap-1 border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink-muted)] uppercase"
              >
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                Auth Portal
              </span>
            )}
            <span className="font-mono text-xs text-[var(--color-ink-muted)]">
              {project.year}
            </span>
          </div>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--color-ink)] sm:text-2xl">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors group-hover:text-[var(--color-accent)]"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-[var(--color-ink-muted)]">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          {project.summary}
        </p>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="border border-[rgba(232,157,90,0.28)] bg-[var(--color-accent-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-accent)]"
              >
                {metric}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-[var(--color-border)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-ink-muted)]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="px-1.5 py-0.5 font-mono text-[11px] text-[var(--color-ink-muted)]">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--color-ink)] uppercase transition-colors hover:text-[var(--color-accent)]"
          >
            Read Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              Live
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
