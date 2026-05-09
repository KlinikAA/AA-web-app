import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="bg-gradient-to-br from-its-blue via-its-lightblue to-its-blue rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="text-white">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Tertarik Berkolaborasi dengan Kami?
              </h2>
              <p className="text-blue-100 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
                Kami terbuka untuk kolaborasi riset, konsultasi, atau kerjasama
                dalam berbagai bentuk. Hubungi kami untuk diskusi lebih lanjut.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="/kontak"
                  className="inline-flex items-center justify-center bg-white text-its-blue px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-its-gold hover:text-white transition-all duration-300 text-sm sm:text-base"
                >
                  Hubungi Kami
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                <Link
                  href="/riset"
                  className="inline-flex items-center justify-center bg-transparent border-2 border-white/80 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-its-blue transition-all duration-300 text-sm sm:text-base"
                >
                  Lihat Riset Kami
                </Link>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
              <h3 className="text-white text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Informasi Kontak
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-its-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-xs sm:text-sm mb-1">Email</p>
                    <a
                      href="mailto:labaap@its.ac.id"
                      className="text-white font-medium hover:text-its-gold transition-colors text-sm sm:text-base"
                    >
                      labaap@its.ac.id
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-its-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-xs sm:text-sm mb-1">Telepon</p>
                    <a
                      href="tel:+62315943351"
                      className="text-white font-medium hover:text-its-gold transition-colors text-sm sm:text-base"
                    >
                      +62 31 5943351
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/20">
                <p className="text-blue-200 text-xs sm:text-sm">
                  <strong className="text-white">Jam Operasional:</strong>
                  <br />
                  Senin - Jumat: 08:00 - 16:00 WIB
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
