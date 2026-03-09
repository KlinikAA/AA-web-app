"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  Search,
  X,
  FileText,
  Users,
  BookOpen,
  Newspaper,
  ArrowRight,
  Command,
} from "lucide-react";
import Link from "next/link";
import {
  newsItems,
  publications,
  leadership,
  researchers,
  navigation,
} from "@/lib/data";

interface SearchResult {
  title: string;
  description: string;
  href: string;
  category: string;
  icon: React.ElementType;
}

function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  // Pages from navigation
  navigation.forEach((item) => {
    results.push({
      title: item.name,
      description: `Halaman ${item.name}`,
      href: item.href,
      category: "Halaman",
      icon: ArrowRight,
    });
    item.submenu?.forEach((sub) => {
      results.push({
        title: sub.name,
        description: `Halaman ${item.name} > ${sub.name}`,
        href: sub.href,
        category: "Halaman",
        icon: ArrowRight,
      });
    });
  });

  // News
  newsItems.forEach((item) => {
    results.push({
      title: item.title,
      description: item.excerpt,
      href: `/berita/${item.slug}`,
      category: "Berita",
      icon: Newspaper,
    });
  });

  // Publications
  publications.forEach((pub) => {
    results.push({
      title: pub.title,
      description: `${pub.authors.join(", ")} — ${pub.journal} (${pub.year})`,
      href: `/publikasi`,
      category: "Publikasi",
      icon: FileText,
    });
  });

  // Team
  [...leadership, ...researchers].forEach((person) => {
    results.push({
      title: person.name,
      description: `${person.role} — ${person.specialization}`,
      href: `/tim`,
      category: "Tim",
      icon: Users,
    });
  });

  return results;
}

export default function SearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query, searchIndex]);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        close();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Arrow key navigation
  useEffect(() => {
    const handleNav = (e: KeyboardEvent) => {
      if (!isOpen || results.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + results.length) % results.length,
        );
      } else if (e.key === "Enter" && results[selectedIndex]) {
        close();
        window.location.href = results[selectedIndex].href;
      }
    };
    window.addEventListener("keydown", handleNav);
    return () => window.removeEventListener("keydown", handleNav);
  }, [isOpen, results, selectedIndex, close]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [results]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const categoryColors: Record<string, string> = {
    Halaman: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Berita:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    Publikasi:
      "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    Tim: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  };

  return (
    <>
      {/* Search trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        aria-label="Cari"
      >
        <Search className="h-4 w-4" />
        <span className="hidden md:inline">Cari...</span>
        <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs bg-white dark:bg-gray-600 rounded border border-gray-200 dark:border-gray-500 font-mono">
          <Command className="h-3 w-3" />K
        </kbd>
      </button>

      {/* Modal overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="w-full max-w-xl mx-4 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
            {/* Search input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 dark:border-gray-700">
              <Search className="h-5 w-5 text-gray-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari halaman, berita, publikasi, anggota tim..."
                className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <kbd
                onClick={close}
                className="cursor-pointer px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div ref={resultsRef} className="max-h-[50vh] overflow-y-auto">
              {query.trim() === "" ? (
                <div className="px-5 py-10 text-center">
                  <Search className="h-10 w-10 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Ketik untuk mulai mencari...
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">
                    Gunakan panah ↑↓ untuk navigasi, Enter untuk memilih
                  </p>
                </div>
              ) : results.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Tidak ada hasil untuk &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
                    Coba kata kunci lain
                  </p>
                </div>
              ) : (
                <div className="py-2">
                  {results.map((result, index) => (
                    <Link
                      key={`${result.href}-${index}`}
                      href={result.href}
                      onClick={close}
                      className={`flex items-start gap-3 px-5 py-3 transition-colors ${
                        index === selectedIndex
                          ? "bg-its-blue/10 dark:bg-its-blue/20"
                          : "hover:bg-gray-50 dark:hover:bg-gray-700/50"
                      }`}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <div className="mt-0.5 w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center shrink-0">
                        <result.icon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {result.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                          {result.description}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-xs px-2 py-0.5 rounded-full ${categoryColors[result.category] || "bg-gray-100 text-gray-600"}`}
                      >
                        {result.category}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Footer hints */}
            {results.length > 0 && (
              <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-700 flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px]">
                    ↑↓
                  </kbd>
                  navigasi
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px]">
                    ↵
                  </kbd>
                  pilih
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px]">
                    esc
                  </kbd>
                  tutup
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
