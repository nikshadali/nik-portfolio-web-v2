"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio route error:", error.message);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[65vh] max-w-4xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-mono text-xs tracking-widest text-[var(--color-accent)] uppercase">
        Unexpected Error
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
        Something went wrong rendering this page.
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--color-ink-muted)]">
        You can retry loading the view or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#090a0c] uppercase"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-[var(--color-border-strong)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--color-ink)] uppercase"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
