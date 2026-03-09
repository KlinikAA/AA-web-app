"use client";

import { useState, useMemo } from "react";
import {
  FileText,
  ExternalLink,
  Search,
  SlidersHorizontal,
  Copy,
  Check,
} from "lucide-react";
import { publications, type Publication } from "@/lib/data";

function CopyDOIButton({ doi }: { doi: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://doi.org/${doi}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-its-blue dark:hover:text-its-lightblue transition-colors"
      title="Salin DOI"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-green-500" />
          <span className="text-green-500">Tersalin!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          Salin DOI
        </>
      )}
    </button>
  );
}

const categories = ["Semua", "Analisis", "Aljabar", "Pembelajaran", "Terapan"];
const types = ["Semua", "Q1", "Q2", "Q3", "Konferensi"];
const years = ["Semua", "2025", "2024", "2023", "2022"];

export default function PublikasiContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeType, setActiveType] = useState("Semua");
  const [activeYear, setActiveYear] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCount, setShowCount] = useState(6);

  const filtered = useMemo(() => {
    return publications.filter((pub) => {
      const matchCategory =
        activeCategory === "Semua" || pub.category === activeCategory;
      const matchType = activeType === "Semua" || pub.type === activeType;
      const matchYear =
        activeYear === "Semua" || pub.year.toString() === activeYear;
      const matchSearch =
        searchQuery === "" ||
        pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.authors.some((a) =>
          a.toLowerCase().includes(searchQuery.toLowerCase()),
        ) ||
        pub.journal.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchType && matchYear && matchSearch;
    });
  }, [activeCategory, activeType, activeYear, searchQuery]);

  const visible = filtered.slice(0, showCount);
  const hasMore = showCount < filtered.length;

  const activeFilterClass = "bg-its-blue text-white shadow-md";
  const inactiveFilterClass =
    "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-its-blue hover:text-white";

  return (
    <>
      {/* Search + Filters */}
      <section className="py-8 bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700">
        <div className="container-custom">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari publikasi berdasarkan judul, penulis, atau jurnal..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowCount(6);
              }}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter:</span>
          </div>

          <div className="flex flex-wrap gap-6">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
                Kategori:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowCount(6);
                  }}
                  className={`px-4 py-2 text-sm rounded-full mr-2 mb-2 transition-all duration-200 ${
                    activeCategory === cat
                      ? activeFilterClass
                      : inactiveFilterClass
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
                Tipe:
              </span>
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveType(type);
                    setShowCount(6);
                  }}
                  className={`px-4 py-2 text-sm rounded-full mr-2 mb-2 transition-all duration-200 ${
                    activeType === type
                      ? activeFilterClass
                      : inactiveFilterClass
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
                Tahun:
              </span>
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => {
                    setActiveYear(year);
                    setShowCount(6);
                  }}
                  className={`px-4 py-2 text-sm rounded-full mr-2 mb-2 transition-all duration-200 ${
                    activeYear === year
                      ? activeFilterClass
                      : inactiveFilterClass
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Result count */}
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Menampilkan {visible.length} dari {filtered.length} publikasi
            {filtered.length !== publications.length &&
              ` (total: ${publications.length})`}
          </p>
        </div>
      </section>

      {/* Publications List */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Tidak Ada Hasil
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Coba ubah filter atau kata kunci pencarian Anda.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("Semua");
                  setActiveType("Semua");
                  setActiveYear("Semua");
                  setSearchQuery("");
                }}
                className="mt-4 btn-primary text-sm"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {visible.map((pub) => (
                <div
                  key={pub.id}
                  className="card p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div
                        className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                          pub.type === "Q1"
                            ? "bg-green-100 dark:bg-green-900/30"
                            : pub.type === "Q2"
                              ? "bg-blue-100 dark:bg-blue-900/30"
                              : "bg-gray-100 dark:bg-gray-700"
                        }`}
                      >
                        <FileText
                          className={`h-8 w-8 ${
                            pub.type === "Q1"
                              ? "text-green-600"
                              : pub.type === "Q2"
                                ? "text-blue-600"
                                : "text-gray-600 dark:text-gray-400"
                          }`}
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span
                          className={`px-3 py-1 text-xs rounded-full font-medium ${
                            pub.type === "Q1"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : pub.type === "Q2"
                                ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {pub.type}
                        </span>
                        <span className="px-3 py-1 text-xs rounded-full bg-its-blue text-white">
                          {pub.category}
                        </span>
                        <span className="px-3 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                          {pub.year}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-its-blue transition-colors">
                        {pub.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        {pub.authors.join(", ")}
                      </p>
                      <p className="text-sm text-its-blue mb-3">
                        <em>{pub.journal}</em>, Vol. {pub.volume}
                        {pub.issue && `(${pub.issue})`}, pp. {pub.pages}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                        {pub.abstract}
                      </p>
                      <div className="flex flex-wrap gap-3 items-center">
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-its-blue hover:text-its-lightblue transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                          DOI: {pub.doi}
                        </a>
                        <span className="text-gray-300 dark:text-gray-600">
                          |
                        </span>
                        <CopyDOIButton doi={pub.doi} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Load More */}
          {hasMore && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowCount((prev) => prev + 6)}
                className="btn-secondary"
              >
                Muat Lebih Banyak ({filtered.length - showCount} lagi)
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
