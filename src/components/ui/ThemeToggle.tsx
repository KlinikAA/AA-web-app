"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="w-9 h-9 rounded-md border border-line bg-surface text-ink-muted hover:text-ink hover:bg-subtle transition-colors flex items-center justify-center"
      aria-label={
        theme === "light" ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"
      }
    >
      {theme === "light" ? (
        <Moon className="w-4 h-4" />
      ) : (
        <Sun className="w-4 h-4 text-ice" />
      )}
    </button>
  );
}
