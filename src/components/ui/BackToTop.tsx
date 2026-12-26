"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 360);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-md bg-surface border border-line text-ink hover:bg-indigo-brand hover:text-white hover:border-indigo-brand dark:hover:bg-ice dark:hover:text-indigo-deep dark:hover:border-ice transition-colors flex items-center justify-center shadow-sm"
      aria-label="Kembali ke atas"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
