"use client";

import { useState } from "react";
import { X, Megaphone } from "lucide-react";
import Link from "next/link";

interface AnnouncementProps {
  message?: string;
  link?: string;
  linkText?: string;
}

export default function AnnouncementBanner({
  message = "Pendaftaran mahasiswa baru Lab AAP tahun akademik 2026/2027 telah dibuka!",
  link = "/kontak",
  linkText = "Daftar Sekarang",
}: AnnouncementProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-its-gold to-yellow-500 text-white relative">
      <div className="container-custom py-2.5 flex items-center justify-center gap-3 text-sm pr-10">
        <Megaphone className="h-4 w-4 shrink-0 hidden sm:block" />
        <p className="text-center">
          <span className="font-medium">{message}</span>
          {link && (
            <Link
              href={link}
              className="ml-2 underline underline-offset-2 font-semibold hover:text-white/80 transition-colors"
            >
              {linkText} →
            </Link>
          )}
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Tutup pengumuman"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
