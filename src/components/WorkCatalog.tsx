"use client";

import { useState } from "react";
import { CASE_STUDIES, type ProjectCategory } from "@/data/projects";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "SaaS & Dashboards",
  "EdTech & Healthcare",
  "FinTech & Consulting",
  "AI & Identity",
];

export function WorkCatalog() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === selected);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter case studies by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(category)}
              className={cn(
                "cursor-pointer border px-3.5 py-2 font-mono text-xs transition-colors",
                active
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] font-semibold text-[#090a0c]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => (
          <CaseStudyCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
