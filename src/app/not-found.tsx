import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-4xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--color-ink-muted)]">
        The case study or page you requested may have moved. You can browse all
        engineering case studies or return to the portfolio overview.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#090a0c] uppercase"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Overview
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--color-ink)] uppercase hover:border-[var(--color-accent)]"
        >
          Explore Case Studies
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
