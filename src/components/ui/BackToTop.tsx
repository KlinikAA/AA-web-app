"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setIsVisible(scrollTop > 300);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 group"
      aria-label="Kembali ke atas"
    >
      <div className="relative w-12 h-12">
        {/* Progress ring */}
        <svg className="w-12 h-12 -rotate-90 absolute inset-0">
          <circle
            cx="24"
            cy="24"
            r="20"
            strokeWidth="3"
            fill="none"
            className="stroke-gray-200"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            strokeWidth="3"
            fill="none"
            className="stroke-its-blue transition-all duration-150"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Button */}
        <div className="absolute inset-1 bg-its-blue text-white rounded-full flex items-center justify-center shadow-lg group-hover:bg-its-lightblue transition-colors">
          <ArrowUp className="w-5 h-5" />
        </div>
      </div>
    </button>
  );
}
