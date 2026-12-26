"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { navigation } from "@/lib/data";
import ThemeToggle from "@/components/ui/ThemeToggle";
import SearchModal from "@/components/ui/SearchModal";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-surface/95 backdrop-blur-sm border-b border-line sticky top-0 z-50 transition-colors duration-200">
      <div className="bg-indigo-deep text-white py-1.5 border-b border-white/10">
        <div className="container-custom flex justify-between items-center text-xs">
          <span className="truncate text-white/85">
            Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS)
          </span>
          <div className="hidden md:flex items-center gap-4 text-white/80">
            <a
              href="mailto:labaap@its.ac.id"
              className="hover:text-ice transition-colors"
            >
              labaap@its.ac.id
            </a>
            <span className="text-white/30" aria-hidden="true">
              /
            </span>
            <a
              href="tel:+62315943351"
              className="hover:text-ice transition-colors tabular-nums"
            >
              +62 31 5943351
            </a>
          </div>
        </div>
      </div>

      <nav className="container-custom" aria-label="Navigasi utama">
        <div className="flex justify-between items-center h-16 sm:h-[4.5rem]">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/images/LogoAAP.svg"
              alt="Logo Lab AAP"
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0"
              priority
            />
            <div className="hidden sm:block">
              <p className="font-serif font-semibold text-ink text-base leading-tight group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors">
                Laboratorium AAP
              </p>
              <p className="text-xs text-ink-muted">
                Analisis, Aljabar, dan Pembelajaran
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                      active
                        ? "text-crimson dark:text-ice"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.name}
                    {item.submenu && (
                      <ChevronDown className="ml-1 h-3.5 w-3.5 opacity-70" />
                    )}
                  </Link>

                  {item.submenu && activeDropdown === item.name && (
                    <div className="absolute left-0 top-full pt-1 w-56">
                      <div className="bg-surface rounded-md border border-line py-1.5 shadow-sm">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.name}
                            href={subitem.href}
                            className={`block px-4 py-2 text-sm transition-colors ${
                              pathname === subitem.href
                                ? "text-crimson dark:text-ice bg-subtle font-medium"
                                : "text-ink-muted hover:text-ink hover:bg-subtle"
                            }`}
                          >
                            {subitem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="ml-3 pl-3 border-l border-line flex items-center gap-2">
              <SearchModal />
              <ThemeToggle />
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <SearchModal />
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md border border-line text-ink hover:bg-subtle transition-colors"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-line space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-crimson dark:text-ice bg-subtle"
                      : "text-ink hover:bg-subtle"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <div className="pl-5 mt-1 space-y-0.5 border-l border-line ml-3">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-3 py-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
