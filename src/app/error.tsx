"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-4 max-w-lg">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Terjadi Kesalahan
        </h2>
        <p className="text-gray-600 mb-8">
          Maaf, terjadi kesalahan saat memuat halaman ini. Silakan coba lagi
          atau kembali ke halaman utama.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="btn-primary inline-flex items-center gap-2 justify-center"
          >
            <RefreshCw className="w-5 h-5" />
            Coba Lagi
          </button>
          <Link
            href="/"
            className="btn-secondary inline-flex items-center gap-2 justify-center"
          >
            <Home className="w-5 h-5" />
            Ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
