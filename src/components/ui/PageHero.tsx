import { type LucideIcon } from "lucide-react";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  icon?: LucideIcon;
  pattern?: boolean;
}

export default function PageHero({
  badge,
  title,
  subtitle,
  icon: Icon,
  pattern = true,
}: PageHeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-its-blue via-its-blue to-its-lightblue text-white py-20 overflow-hidden">
      {/* Background pattern */}
      {pattern && (
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="hero-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>
      )}

      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          {badge && (
            <span className="text-its-gold font-semibold text-sm uppercase tracking-wider">
              {badge}
            </span>
          )}
          {Icon && (
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-6">
              <Icon className="w-8 h-8" />
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,40 1440,30 L1440,60 L0,60 Z"
            fill="white"
            className="dark:fill-gray-900"
          />
        </svg>
      </div>
    </section>
  );
}
