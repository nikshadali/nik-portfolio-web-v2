import Link from "next/link";
import { ArrowUpRight, Mail, Github, Linkedin, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
              Available for Remote & Contract Work
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-ink)]">
              {SITE_CONFIG.name}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {SITE_CONFIG.role} specializing in React, Next.js, TypeScript,
              scalable SaaS architectures, and AI-powered product interfaces.
            </p>
            <p className="mt-4 font-mono text-xs text-[var(--color-ink-muted)]">
              {SITE_CONFIG.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-wider text-[var(--color-ink)] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-ink-muted)]">
              <li>
                <Link href="/" className="transition-colors hover:text-[var(--color-ink)]">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/work" className="transition-colors hover:text-[var(--color-ink)]">
                  Case Studies & Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[var(--color-ink)]">
                  Experience & Certificates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[var(--color-ink)]">
                  Project Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-wider text-[var(--color-ink)] uppercase">
              Direct Channels
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-ink-muted)]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  github.com/nikshadali
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  linkedin.com/in/nikshadali
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-accent)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume (PDF)
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-8 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Built with Next.js, TypeScript, Tailwind CSS & GSAP.</p>
          <p className="font-mono">Semantic HTML · Accessible · Reduced-Motion Safe</p>
        </div>
      </div>
    </footer>
  );
}
