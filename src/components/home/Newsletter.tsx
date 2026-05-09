"use client";

import { useState } from "react";
import { Mail, CheckCircle, Send } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 bg-its-blue/10 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center">
            <Mail className="h-6 w-6 sm:h-8 sm:w-8 text-its-blue dark:text-blue-400" />
          </div>
          <h2 className="heading-2 mb-3 sm:mb-4">Tetap Terinformasi</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
            Dapatkan update terbaru tentang riset, publikasi, dan kegiatan Lab
            AAP langsung di inbox Anda.
          </p>

          {isSubscribed ? (
            <div className="inline-flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-6 sm:px-8 py-3 sm:py-4 rounded-xl animate-fade-in">
              <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="font-medium text-sm sm:text-base">
                Terima kasih! Anda berhasil berlangganan.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan alamat email Anda"
                className="flex-1 px-4 sm:px-5 py-3 sm:py-4 border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 rounded-xl focus:ring-2 focus:ring-its-blue dark:focus:ring-blue-400 focus:border-transparent outline-none transition-all text-sm sm:text-base"
              />
              <button
                type="submit"
                className="btn-primary inline-flex items-center justify-center gap-2 shrink-0 text-sm sm:text-base"
              >
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                Berlangganan
              </button>
            </form>
          )}

          <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 sm:mt-4">
            Kami menghargai privasi Anda. Tidak ada spam, berhenti kapan saja.
          </p>
        </div>
      </div>
    </section>
  );
}
