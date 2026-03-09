import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-4">
        {/* 404 Number */}
        <div className="relative mb-8">
          <h1 className="text-[150px] md:text-[200px] font-black text-gray-100 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-its-blue/10 rounded-full flex items-center justify-center">
              <Search className="w-12 h-12 text-its-blue" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Halaman Tidak Ditemukan
        </h2>
        <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan. Silakan
          kembali ke beranda atau gunakan navigasi.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <Home className="w-5 h-5" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/kontak"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Laporkan Masalah
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">
            Mungkin Anda mencari halaman-halaman ini:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: "Tentang", href: "/tentang" },
              { name: "Riset", href: "/riset" },
              { name: "Tim", href: "/tim" },
              { name: "Publikasi", href: "/publikasi" },
              { name: "Berita", href: "/berita" },
              { name: "Kontak", href: "/kontak" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-2 bg-gray-100 hover:bg-its-blue hover:text-white text-gray-700 rounded-lg text-sm font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
