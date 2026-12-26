import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="bg-canvas border-b border-line">
      <nav
        aria-label="Breadcrumb"
        className="container-custom py-3"
      >
        <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm">
          <li>
            <Link
              href="/"
              className="text-ink-muted hover:text-indigo-brand dark:hover:text-ice transition-colors"
            >
              Beranda
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-ink-muted hover:text-indigo-brand dark:hover:text-ice transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-ink font-medium">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
