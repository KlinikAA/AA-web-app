"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  Search,
  X,
  FileText,
  Users,
  Newspaper,
  ArrowRight,
  Command,
} from "lucide-react";
import Link from "next/link";
import {
  newsItems,
  publications,
  allMembers,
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
        description: `${item.name} / ${sub.name}`,
        href: sub.href,
        category: "Halaman",
        icon: ArrowRight,
      });
    });
  });

  newsItems.forEach((item) => {
    results.push({
      title: item.title,
      description: item.excerpt,
      href: `/berita/${item.slug}`,
      category: "Berita",
      icon: Newspaper,
    });
  });

  publications.forEach((pub) => {
    results.push({
      title: pub.title,
      description: `${pub.authors.join(", ")} — ${pub.journal} (${pub.year})`,
      href: `/publikasi`,
      category: "Publikasi",
      icon: FileText,
    });
  });

  allMembers.forEach((person) => {
    results.push({
      title: person.name,
      description: `${person.role} — ${person.specialization}`,
      href: `/tim/${person.slug}`,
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

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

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

  useEffect(() => {
    setSelectedIndex(0);
  }, [results]);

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

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-ink-muted bg-subtle border border-line rounded-md hover:text-ink transition-colors"
        aria-label="Cari di situs Lab AAP"
      >
        <Search className="h-4 w-4" />
        <span className="hidden md:inline text-xs">Cari</span>
        <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[11px] bg-surface rounded border border-line font-mono">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-indigo-deep/50 flex items-start justify-center pt-[14vh]"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="w-full max-w-xl mx-4 bg-surface border border-line rounded-lg shadow-xl overflow-hidden animate-fade-in">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
              <Search className="h-4 w-4 text-ink-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari publikasi, peneliti, berita, atau halaman..."
                className="flex-1 bg-transparent outline-none text-sm text-ink placeholder:text-ink-muted"
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="text-ink-muted hover:text-ink"
                  aria-label="Hapus pencarian"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={close}
                className="px-2 py-0.5 text-xs bg-subtle rounded border border-line text-ink-muted hover:text-ink font-mono"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto">
              {query.trim() === "" ? (
                <div className="px-5 py-10 text-center">
                  <p className="text-ink-muted text-sm">
                    Ketik judul paper, nama dosen, atau topik riset.
                  </p>
                </div>
              ) : results.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <p className="text-ink text-sm font-medium">
                    Tidak ada hasil untuk &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-ink-muted text-xs mt-1">
                    Periksa ejaan atau gunakan kata kunci yang lebih singkat.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-line">
                  {results.map((result, index) => (
                    <Link
                      key={`${result.href}-${index}`}
                      href={result.href}
                      onClick={close}
                      className={`flex items-start gap-3 px-4 py-3 transition-colors ${
                        index === selectedIndex ? "bg-subtle" : "hover:bg-subtle/60"
                      }`}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <result.icon className="h-4 w-4 text-indigo-brand dark:text-ice mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink truncate">
                          {result.title}
                        </p>
                        <p className="text-xs text-ink-muted truncate mt-0.5">
                          {result.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs px-2 py-0.5 rounded bg-subtle border border-line text-ink-muted">
                        {result.category}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
