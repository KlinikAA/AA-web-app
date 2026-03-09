import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-its-blue via-its-lightblue to-its-blue min-h-[90vh] flex items-center">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <span className="w-2 h-2 bg-its-gold rounded-full mr-2 animate-pulse"></span>
              Departemen Matematika - ITS Surabaya
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Laboratorium{" "}
              <span className="text-its-gold">Analisis, Aljabar</span> dan
              Pembelajaran Matematika
            </h1>

            <p className="text-lg md:text-xl text-gray-200 max-w-xl">
              Pusat riset dan pengembangan ilmu matematika yang berfokus pada
              penelitian fundamental, terapan, dan inovasi pembelajaran
              matematika untuk masa depan Indonesia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/tentang"
                className="inline-flex items-center justify-center bg-white text-its-blue px-8 py-4 rounded-lg font-semibold hover:bg-its-gold hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Pelajari Lebih Lanjut
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/riset"
                className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-its-blue transition-all duration-300"
              >
                Lihat Riset Kami
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300">
                  <BookOpen className="h-12 w-12 text-its-gold mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Riset Berkualitas
                  </h3>
                  <p className="text-gray-300 text-sm">
                    Publikasi di jurnal internasional bereputasi
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300 mt-12">
                  <Users className="h-12 w-12 text-its-gold mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Tim Ahli
                  </h3>
                  <p className="text-gray-300 text-sm">
                    Dosen dan peneliti berpengalaman
                  </p>
                </div>
              </div>
              <div className="space-y-6 mt-12">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300">
                  <Award className="h-12 w-12 text-its-gold mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Prestasi
                  </h3>
                  <p className="text-gray-300 text-sm">
                    Berbagai penghargaan nasional & internasional
                  </p>
                </div>
                <div className="bg-gradient-to-br from-its-gold to-yellow-600 rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300">
                  <div className="text-white">
                    <p className="text-4xl font-bold">25+</p>
                    <p className="text-sm mt-2">Tahun Pengalaman</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-white dark:fill-gray-900"
          />
        </svg>
      </div>
    </section>
  );
}
