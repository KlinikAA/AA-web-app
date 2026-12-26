import { type LucideIcon } from "lucide-react";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  icon?: LucideIcon;
  pattern?: boolean;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-surface border-b border-line py-12 sm:py-16">
      <div className="container-custom">
        <div className="max-w-3xl">
          <h1 className="heading-1 mb-4">{title}</h1>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-[68ch]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
