"use client";

import { useState, useMemo } from "react";
import { Calendar, User, ArrowRight, Search, Tag } from "lucide-react";
import Link from "next/link";
import { newsItems } from "@/lib/data";

export default function BeritaContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => ["Semua", ...new Set(newsItems.map((n) => n.category))],
    [],
  );

  const filtered = useMemo(() => {
    return newsItems.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchSearch =
        searchQuery === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.tags?.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase()),
        ) ??
          false);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredNews = filtered.filter((n) => n.featured);
  const regularNews = filtered.filter((n) => !n.featured);

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        {/* Search & Filter Bar */}
        <div className="mb-10">
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari berita berdasarkan judul, isi, atau penulis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="h-4 w-4 text-gray-400" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-its-blue text-white shadow-md"
                    : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-its-blue hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            {filtered.length} berita ditemukan
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Search className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Tidak Ada Berita
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Coba ubah filter atau kata kunci pencarian Anda.
            </p>
            <button
              onClick={() => {
                setActiveCategory("Semua");
                setSearchQuery("");
              }}
              className="btn-primary text-sm"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            {/* Featured News */}
            {featuredNews.length > 0 && (
              <>
                <h2 className="heading-3 mb-8">Berita Utama</h2>
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                  {featuredNews.map((item) => (
                    <article key={item.id} className="card group">
                      <div className="aspect-video bg-gradient-to-br from-its-blue to-its-lightblue relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-9xl font-bold text-white/20">
                            {item.id}
                          </span>
                        </div>
                        <div className="absolute top-4 left-4">
                          <span className="bg-its-gold text-white text-xs font-medium px-3 py-1 rounded-full">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-8">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {item.date}
                          </span>
                          <span className="flex items-center">
                            <User className="h-4 w-4 mr-1" />
                            {item.author}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-its-blue transition-colors">
                          <Link href={`/berita/${item.slug}`}>
                            {item.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {item.excerpt}
                        </p>
                        <Link
                          href={`/berita/${item.slug}`}
                          className="inline-flex items-center text-its-blue font-medium hover:text-its-lightblue transition-colors"
                        >
                          Baca Selengkapnya
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {/* All News */}
            {regularNews.length > 0 && (
              <>
                <h2 className="heading-3 mb-8">
                  {featuredNews.length > 0 ? "Semua Berita" : "Berita"}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {regularNews.map((item) => (
                    <article key={item.id} className="card group">
                      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-6xl font-bold text-gray-300 dark:text-gray-500">
                            {item.id}
                          </span>
                        </div>
                        <div className="absolute top-3 left-3">
                          <span className="bg-its-blue text-white text-xs font-medium px-2 py-1 rounded-full">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {item.date}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-its-blue transition-colors line-clamp-2">
                          <Link href={`/berita/${item.slug}`}>
                            {item.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-4">
                          {item.excerpt}
                        </p>
                        <Link
                          href={`/berita/${item.slug}`}
                          className="inline-flex items-center text-its-blue font-medium text-sm hover:text-its-lightblue transition-colors"
                        >
                          Baca Selengkapnya
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
