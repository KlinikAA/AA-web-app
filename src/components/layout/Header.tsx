"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { navigation } from "@/lib/data";
import ThemeToggle from "@/components/ui/ThemeToggle";
import SearchModal from "@/components/ui/SearchModal";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors duration-300">
      {/* Top bar */}
      <div className="bg-its-blue text-white py-2">
        <div className="container-custom flex justify-between items-center text-xs sm:text-sm">
          <span className="truncate">
            Departemen Matematika - Institut Teknologi Sepuluh Nopember
          </span>
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="mailto:labaap@its.ac.id"
              className="hover:text-its-gold transition-colors"
            >
              labaap@its.ac.id
            </a>
            <span>|</span>
            <a
              href="tel:+62315943351"
              className="hover:text-its-gold transition-colors"
            >
              +62 31 5943351
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container-custom">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/images/Logo SVG.svg"
              alt="Logo Lab AAP"
              width={44}
              height={44}
              className="w-9 h-9 sm:w-11 sm:h-11"
              priority
            />
            <div className="hidden sm:block">
              <h1 className="font-bold text-its-blue dark:text-blue-300 text-base sm:text-lg leading-tight">
                Lab AAP
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Analisis, Aljabar & Pembelajaran
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-its-blue dark:hover:text-blue-300 font-medium transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm"
                >
                  {item.name}
                  {item.submenu && <ChevronDown className="ml-1 h-4 w-4" />}
                </Link>

                {/* Dropdown menu */}
                {item.submenu && activeDropdown === item.name && (
                  <div className="absolute left-0 mt-0 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 border border-gray-100 dark:border-gray-700">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-its-blue hover:text-white transition-colors"
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="ml-2 flex items-center gap-2">
              <SearchModal />
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <SearchModal />
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isOpen ? (
                <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 dark:border-gray-700">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-its-blue hover:text-white rounded-lg transition-colors font-medium text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <div className="pl-6">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-4 py-2 text-gray-500 dark:text-gray-400 hover:text-its-blue dark:hover:text-blue-300 transition-colors text-xs sm:text-sm"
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
