"use client";

import { useEffect, useState, useRef } from "react";
import { Users, BookOpen, Award, GraduationCap } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: 15,
    suffix: "+",
    label: "Peneliti Aktif",
    description: "Dosen dan peneliti berpengalaman",
  },
  {
    icon: BookOpen,
    value: 50,
    suffix: "+",
    label: "Publikasi",
    description: "Jurnal nasional & internasional",
  },
  {
    icon: Award,
    value: 20,
    suffix: "+",
    label: "Proyek Riset",
    description: "Penelitian aktif & selesai",
  },
  {
    icon: GraduationCap,
    value: 100,
    suffix: "+",
    label: "Lulusan",
    description: "Mahasiswa S1, S2 & S3",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={countRef} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
      {count}
      {suffix}
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-its-blue via-its-lightblue to-its-blue relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
            Pencapaian Kami dalam Angka
          </h2>
          <p className="text-blue-100 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Dedikasi kami dalam riset dan pendidikan matematika tercermin dari
            berbagai pencapaian berikut.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 sm:p-6 lg:p-8 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors duration-300"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto mb-4 sm:mb-6 rounded-full bg-its-gold flex items-center justify-center">
                <stat.icon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <h3 className="text-sm sm:text-base lg:text-xl font-semibold text-white mb-1 sm:mb-2">
                {stat.label}
              </h3>
              <p className="text-blue-100 text-xs sm:text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
