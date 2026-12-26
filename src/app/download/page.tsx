"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { downloadItems } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SearchFilter from "@/components/ui/SearchFilter";

export default function DownloadPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "Semua",
    ...Array.from(new Set(downloadItems.map((item) => item.category))),
  ];

  const filtered = downloadItems.filter((item) => {
    const matchCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const grouped = filtered.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof downloadItems>,
  );

  return (
    <>
      <PageHero
        title="Dokumen & Template"
        subtitle="Arsip template LaTeX, panduan tugas akhir, formulir riset, serta modul komputasi matematika untuk civitas akademika."
      />
      <Breadcrumb items={[{ label: "Download" }]} />

      <section className="section-padding bg-canvas">
        <div className="container-custom space-y-10">
          <div className="max-w-2xl">
            <SearchFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              placeholder="Cari panduan, template LaTeX, atau modul..."
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 border-y border-line text-center text-sm text-ink-muted">
              Tidak ada dokumen yang cocok dengan pencarian Anda.
            </div>
          ) : (
            <div className="space-y-10">
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <h2 className="heading-3 mb-4">
                    {category}{" "}
                    <span className="text-sm font-mono font-normal text-ink-muted tabular-nums">
                      ({items.length})
                    </span>
                  </h2>
                  <div className="divide-y divide-line border-y border-line bg-surface">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <FileText className="w-5 h-5 text-indigo-brand dark:text-ice shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <h3 className="font-medium text-ink text-base">
                              {item.title}
                            </h3>
                            <p className="text-sm text-ink-muted mt-0.5 max-w-[65ch]">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-ink-muted font-mono">
                              <span
                                className={`px-2 py-0.5 rounded font-medium ${
                                  item.fileType === "PDF"
                                    ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                                    : "bg-subtle border border-line text-ink-muted"
                                }`}
                              >
                                {item.fileType}
                              </span>
                              <span>{item.fileSize}</span>
                              <span>{item.date}</span>
                            </div>
                          </div>
                        </div>

                        <a
                          href={item.url}
                          className="btn-secondary inline-flex items-center justify-center gap-2 text-xs sm:text-sm shrink-0"
                        >
                          <Download className="w-4 h-4" />
                          Unduh
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="bg-surface border border-line rounded-md p-6">
            <h3 className="font-serif text-base font-semibold text-ink mb-2">
              Ketentuan Penggunaan Dokumen
            </h3>
            <ul className="text-sm text-ink-muted space-y-1.5 list-disc list-inside">
              <li>
                Seluruh dokumen disediakan untuk keperluan akademik di
                lingkungan Departemen Matematika ITS.
              </li>
              <li>
                Template LaTeX disesuaikan dengan pedoman penulisan ilmiah
                terbaru.
              </li>
              <li>
                Apabila berkas tidak tersedia atau membutuhkan versi terbaru,
                hubungi admin melalui halaman{" "}
                <a
                  href="/kontak"
                  className="text-indigo-brand dark:text-ice underline underline-offset-4"
                >
                  Kontak
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
