"use client";

import { useState, useEffect, useCallback } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating],
  );

  const next = useCallback(() => {
    goTo((current + 1) % testimonials.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + testimonials.length) % testimonials.length);
  }, [current, goTo]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-its-blue/10 dark:bg-its-blue/20 text-its-blue dark:text-blue-300 rounded-full text-sm font-medium mb-4">
            Testimoni
          </span>
          <h2 className="heading-2 mb-4">Apa Kata Mereka</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Pendapat alumni, kolaborator, dan mitra tentang Lab AAP.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 md:p-12 overflow-hidden">
            {/* Decorative quote */}
            <Quote className="absolute top-6 left-6 h-16 w-16 text-its-blue/10 dark:text-its-blue/20" />

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-its-gold fill-its-gold" />
              ))}
            </div>

            {/* Quote text */}
            <div
              className={`transition-all duration-500 ${isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
            >
              <blockquote className="text-center text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8 relative z-10">
                &ldquo;{t.content}&rdquo;
              </blockquote>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-its-blue to-its-lightblue rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                  {t.name}
                </h4>
                <p className="text-its-blue dark:text-blue-400 text-sm font-medium">
                  {t.role}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {t.institution}
                </p>
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-its-blue hover:text-white text-gray-600 dark:text-gray-300 flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-its-blue hover:text-white text-gray-600 dark:text-gray-300 flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === current
                    ? "bg-its-blue w-8"
                    : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
