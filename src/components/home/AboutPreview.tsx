import Link from "next/link";
import { ArrowRight, Target, Eye, CheckCircle } from "lucide-react";

export default function AboutPreview() {
  const highlights = [
    "Riset fundamental dan terapan dalam bidang Analisis Matematika",
    "Pengembangan teori Aljabar modern dan aplikasinya",
    "Inovasi metode pembelajaran matematika",
    "Kolaborasi dengan institusi nasional dan internasional",
  ];

  return (
    <section className="bg-white dark:bg-gray-900 py-5">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="text-its-blue dark:text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Tentang Kami
            </span>
            <h2 className="heading-2 mt-3 sm:mt-4 mb-4 sm:mb-6">
              Pusat Riset Matematika{" "}
              <span className="text-its-blue dark:text-blue-400">Terdepan</span> di Indonesia Timur
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
              Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab
              AAP) merupakan salah satu laboratorium di Departemen Matematika
              ITS yang berfokus pada penelitian dan pengembangan ilmu matematika
              murni maupun terapan. Dengan tim peneliti yang berpengalaman, kami
              berkomitmen untuk menghasilkan karya ilmiah berkualitas tinggi dan
              berkontribusi pada kemajuan pendidikan matematika di Indonesia.
            </p>

            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/tentang"
              className="btn-primary inline-flex items-center text-sm sm:text-base"
            >
              Selengkapnya
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4 sm:space-y-6">
              <div className="card p-6 sm:p-8 bg-gradient-to-br from-its-blue to-its-lightblue text-white">
                <Target className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Visi</h3>
                <p className="text-blue-100 text-xs sm:text-sm">
                  Menjadi pusat unggulan riset matematika yang diakui secara
                  nasional dan internasional.
                </p>
              </div>
              <div className="card p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-bold text-its-blue dark:text-blue-400 mb-2">50+</div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Publikasi Internasional
                </p>
              </div>
            </div>
            <div className="space-y-4 sm:space-y-6 mt-8 sm:mt-12">
              <div className="card p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-bold text-its-blue dark:text-blue-400 mb-2">15+</div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Peneliti Aktif
                </p>
              </div>
              <div className="card p-6 sm:p-8 bg-gradient-to-br from-its-gold to-yellow-500 text-white">
                <Eye className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Misi</h3>
                <p className="text-yellow-50 text-xs sm:text-sm">
                  Menghasilkan riset berkualitas dan mencetak lulusan matematika
                  yang kompeten.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
