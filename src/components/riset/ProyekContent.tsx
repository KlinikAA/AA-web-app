"use client";

import { useState, useMemo } from "react";
import { researchProjects } from "@/lib/data";

export default function ProyekContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeStatus, setActiveStatus] = useState("Semua");

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(new Set(researchProjects.map((p) => p.category))),
    ],
    [],
  );
  const statuses = ["Semua", "Ongoing", "Completed"];

  const filtered = useMemo(() => {
    return researchProjects.filter((project) => {
      const matchCat =
        activeCategory === "Semua" || project.category === activeCategory;
      const matchStatus =
        activeStatus === "Semua" || project.status === activeStatus;
      return matchCat && matchStatus;
    });
  }, [activeCategory, activeStatus]);

  const chipClass = (active: boolean) =>
    `px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
      active
        ? "bg-indigo-brand text-white border-indigo-brand dark:bg-ice dark:text-indigo-deep dark:border-ice"
        : "bg-surface text-ink-muted border-line hover:text-ink"
    }`;

  return (
    <>
      <section className="py-6 bg-canvas border-b border-line">
        <div className="container-custom flex flex-wrap gap-x-8 gap-y-3 items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-ink-muted mr-1">Bidang:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={chipClass(activeCategory === cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-ink-muted mr-1">Status:</span>
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={chipClass(activeStatus === status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-custom">
          {filtered.length === 0 ? (
            <p className="text-sm text-ink-muted py-12 text-center border-y border-line">
              Tidak ada proyek yang cocok dengan filter tersebut.
            </p>
          ) : (
            <div className="divide-y divide-line border-y border-line">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="py-6 grid lg:grid-cols-12 gap-4 items-start"
                >
                  <div className="lg:col-span-3 space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`px-2 py-0.5 text-xs rounded font-medium ${
                          project.status === "Ongoing"
                            ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                            : "bg-subtle text-ink-muted border border-line"
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="px-2 py-0.5 text-xs rounded bg-subtle text-ink-muted border border-line">
                        {project.category}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-ink-muted tabular-nums">
                      {project.period}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {project.funding} — {project.amount}
                    </p>
                  </div>

                  <div className="lg:col-span-9 space-y-2">
                    <h3 className="font-serif text-xl font-medium text-ink leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed max-w-[70ch]">
                      {project.abstract}
                    </p>
                    <p className="text-xs text-ink-muted pt-1">
                      <span className="font-medium text-ink">PI:</span>{" "}
                      {project.pi}
                      {project.team.length > 0 && (
                        <>
                          {" "}
                          — <span className="font-medium text-ink">Tim:</span>{" "}
                          {project.team.join(", ")}
                        </>
                      )}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
