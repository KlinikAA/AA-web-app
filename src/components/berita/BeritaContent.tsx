"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { newsItems } from "@/lib/data";

export default function BeritaContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(newsItems.map((n) => n.category)))],
    [],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return newsItems.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchSearch =
        q === "" ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        (item.tags?.some((t) => t.toLowerCase().includes(q)) ?? false);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredNews = filtered.filter((n) => n.featured);
  const regularNews = filtered.filter((n) => !n.featured);

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="space-y-4 mb-10 pb-8 border-b border-line">
          <div className="relative max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              placeholder="Cari berita berdasarkan judul, topik, atau penulis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-line bg-canvas text-ink placeholder:text-ink-muted rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                  activeCategory === cat
                    ? "bg-indigo-brand text-white border-indigo-brand dark:bg-ice dark:text-indigo-deep dark:border-ice"
                    : "bg-surface text-ink-muted border-line hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs text-ink-muted tabular-nums">
            {filtered.length} berita ditemukan
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 border-y border-line text-center space-y-3">
            <h3 className="heading-3">Berita tidak ditemukan</h3>
            <p className="text-sm text-ink-muted">
              Ubah kategori atau kata kunci pencarian untuk melihat arsip lain.
            </p>
            <button
              onClick={() => {
                setActiveCategory("Semua");
                setSearchQuery("");
              }}
              className="btn-secondary"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {featuredNews.length > 0 && (
              <div>
                <h2 className="heading-3 mb-6">Sorotan Utama</h2>
                <div className="grid md:grid-cols-2 border-t border-l border-line">
                  {featuredNews.map((item) => (
                    <article
                      key={item.id}
                      className="p-6 sm:p-8 border-r border-b border-line bg-canvas/50 flex flex-col justify-between gap-4 group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-xs text-ink-muted">
                          <time className="font-mono tabular-nums">
                            {item.date}
                          </time>
                          <span aria-hidden="true">/</span>
                          <span className="font-medium text-crimson dark:text-ice">
                            {item.category}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors leading-snug">
                          <Link href={`/berita/${item.slug}`}>
                            {item.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-ink-muted leading-relaxed">
                          {item.excerpt}
                        </p>
                      </div>
                      <Link
                        href={`/berita/${item.slug}`}
                        className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
                      >
                        Baca selengkapnya
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {regularNews.length > 0 && (
              <div>
                <h2 className="heading-3 mb-6">
                  {featuredNews.length > 0 ? "Arsip Berita" : "Daftar Berita"}
                </h2>
                <div className="divide-y divide-line border-y border-line">
                  {regularNews.map((item) => (
                    <article
                      key={item.id}
                      className="py-5 grid md:grid-cols-12 gap-3 md:gap-6 items-baseline group"
                    >
                      <div className="md:col-span-3 flex items-center md:flex-col md:items-start gap-2 text-xs">
                        <time className="font-mono text-ink-muted tabular-nums">
                          {item.date}
                        </time>
                        <span className="px-2 py-0.5 rounded bg-subtle border border-line text-ink-muted">
                          {item.category}
                        </span>
                      </div>
                      <div className="md:col-span-9 space-y-1.5">
                        <h3 className="font-serif text-lg sm:text-xl font-medium text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors">
                          <Link href={`/berita/${item.slug}`}>
                            {item.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-ink-muted leading-relaxed max-w-[68ch]">
                          {item.excerpt}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
