"use client";

import { useState, useMemo } from "react";
import {
  ExternalLink,
  Search,
  Copy,
  Check,
  BookMarked,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { publications, formatBibTeX, type Publication } from "@/lib/data";

function CopyActionButton({
  value,
  label,
  copiedLabel,
  icon: Icon,
}: {
  value: string;
  label: string;
  copiedLabel: string;
  icon: React.ElementType;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-indigo-brand dark:hover:text-ice transition-colors"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-crimson dark:text-ice" />
          <span className="text-crimson dark:text-ice">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Icon className="h-3.5 w-3.5" />
          {label}
        </>
      )}
    </button>
  );
}

function PublicationRow({ pub }: { pub: Publication }) {
  const [showAbstract, setShowAbstract] = useState(false);

  return (
    <article className="py-6 grid md:grid-cols-12 gap-4 items-start">
      <div className="md:col-span-2 flex items-center md:flex-col md:items-start gap-2 pt-0.5">
        <span className="font-mono text-sm font-semibold text-ink tabular-nums">
          {pub.year}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <span
            className={`px-2 py-0.5 text-xs rounded font-medium ${
              pub.type === "Q1"
                ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                : "bg-subtle text-ink-muted border border-line"
            }`}
          >
            {pub.type}
          </span>
          <span className="px-2 py-0.5 text-xs rounded bg-subtle text-ink-muted border border-line">
            {pub.category}
          </span>
        </div>
      </div>

      <div className="md:col-span-10 space-y-2">
        <h3 className="font-serif text-lg sm:text-xl font-medium text-ink leading-snug">
          {pub.title}
        </h3>
        <p className="text-sm text-ink-muted">{pub.authors.join(", ")}</p>
        <p className="text-sm text-ink">
          <span className="italic">{pub.journal}</span>
          {pub.volume ? `, Vol. ${pub.volume}` : ""}
          {pub.issue ? `(${pub.issue})` : ""}
          {pub.pages ? `, pp. ${pub.pages}` : ""}
        </p>

        {showAbstract && pub.abstract && (
          <p className="text-sm text-ink-muted leading-relaxed bg-subtle/60 border border-line rounded-md p-4 max-w-[70ch]">
            {pub.abstract}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-indigo-brand dark:text-ice hover:underline underline-offset-4"
          >
            DOI: {pub.doi}
            <ExternalLink className="h-3 w-3" />
          </a>
          <CopyActionButton
            value={`https://doi.org/${pub.doi}`}
            label="Salin tautan DOI"
            copiedLabel="DOI disalin"
            icon={Copy}
          />
          <CopyActionButton
            value={formatBibTeX(pub)}
            label="Salin BibTeX"
            copiedLabel="BibTeX disalin"
            icon={BookMarked}
          />
          {pub.abstract && (
            <button
              onClick={() => setShowAbstract((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
            >
              {showAbstract ? "Tutup abstrak" : "Abstrak"}
              {showAbstract ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function PublikasiContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeType, setActiveType] = useState("Semua");
  const [activeYear, setActiveYear] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCount, setShowCount] = useState(10);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(publications.map((p) => p.category)))],
    [],
  );
  const types = useMemo(
    () => ["Semua", ...Array.from(new Set(publications.map((p) => p.type)))],
    [],
  );
  const years = useMemo(
    () => [
      "Semua",
      ...Array.from(new Set(publications.map((p) => p.year.toString()))).sort(
        (a, b) => Number(b) - Number(a),
      ),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchCategory =
        activeCategory === "Semua" || pub.category === activeCategory;
      const matchType = activeType === "Semua" || pub.type === activeType;
      const matchYear =
        activeYear === "Semua" || pub.year.toString() === activeYear;
      const matchSearch =
        q === "" ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.journal.toLowerCase().includes(q) ||
        pub.doi.toLowerCase().includes(q);
      return matchCategory && matchType && matchYear && matchSearch;
    });
  }, [activeCategory, activeType, activeYear, searchQuery]);

  const visible = filtered.slice(0, showCount);
  const hasMore = showCount < filtered.length;

  const chipClass = (active: boolean) =>
    `px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
      active
        ? "bg-indigo-brand text-white border-indigo-brand dark:bg-ice dark:text-indigo-deep dark:border-ice"
        : "bg-surface text-ink-muted border-line hover:text-ink"
    }`;

  return (
    <>
      <section className="py-6 bg-canvas border-b border-line">
        <div className="container-custom space-y-5">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              placeholder="Cari judul paper, nama penulis, jurnal, atau DOI..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowCount(10);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-line bg-surface text-ink placeholder:text-ink-muted rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 items-center">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-ink-muted mr-1">Bidang:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowCount(10);
                  }}
                  className={chipClass(activeCategory === cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-ink-muted mr-1">Indeks:</span>
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveType(type);
                    setShowCount(10);
                  }}
                  className={chipClass(activeType === type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-ink-muted mr-1">Tahun:</span>
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => {
                    setActiveYear(year);
                    setShowCount(10);
                  }}
                  className={`${chipClass(activeYear === year)} tabular-nums`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-ink-muted tabular-nums">
            Menampilkan {visible.length} dari {filtered.length} publikasi
            {filtered.length !== publications.length &&
              ` (total arsip: ${publications.length})`}
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-custom">
          {filtered.length === 0 ? (
            <div className="py-16 border-y border-line text-center space-y-3">
              <h3 className="heading-3">Publikasi tidak ditemukan</h3>
              <p className="text-sm text-ink-muted">
                Tidak ada entri yang cocok dengan kombinasi filter atau kata
                kunci saat ini.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("Semua");
                  setActiveType("Semua");
                  setActiveYear("Semua");
                  setSearchQuery("");
                }}
                className="btn-secondary mt-2"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="divide-y divide-line border-y border-line">
              {visible.map((pub) => (
                <PublicationRow key={pub.id} pub={pub} />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="mt-8">
              <button
                onClick={() => setShowCount((prev) => prev + 10)}
                className="btn-secondary"
              >
                Tampilkan lebih banyak ({filtered.length - showCount} tersisa)
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
