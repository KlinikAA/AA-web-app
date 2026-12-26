"use client";

import { Search, X } from "lucide-react";

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  placeholder?: string;
  categories?: string[];
  activeCategory?: string;
  onCategoryChange?: (cat: string) => void;
}

export default function SearchFilter({
  searchQuery,
  onSearchChange,
  placeholder = "Cari...",
  categories,
  activeCategory,
  onCategoryChange,
}: SearchFilterProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 rounded-md border border-line bg-surface text-ink placeholder:text-ink-muted text-sm focus:border-indigo-brand dark:focus:border-ice outline-none transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            aria-label="Hapus kata kunci"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {categories && onCategoryChange && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium border transition-colors ${
                activeCategory === cat
                  ? "bg-indigo-brand text-white border-indigo-brand dark:bg-ice dark:text-indigo-deep dark:border-ice"
                  : "bg-surface text-ink-muted border-line hover:text-ink hover:border-indigo-brand/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
