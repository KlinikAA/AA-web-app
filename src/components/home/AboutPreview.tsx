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
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-its-blue font-semibold text-sm uppercase tracking-wider">
              Tentang Kami
            </span>
            <h2 className="heading-2 mt-4 mb-6">
              Pusat Riset Matematika{" "}
              <span className="text-its-blue">Terdepan</span> di Indonesia Timur
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab
              AAP) merupakan salah satu laboratorium di Departemen Matematika
              ITS yang berfokus pada penelitian dan pengembangan ilmu matematika
              murni maupun terapan. Dengan tim peneliti yang berpengalaman, kami
              berkomitmen untuk menghasilkan karya ilmiah berkualitas tinggi dan
              berkontribusi pada kemajuan pendidikan matematika di Indonesia.
            </p>

            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/tentang"
              className="btn-primary inline-flex items-center"
            >
              Selengkapnya
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="card p-8 bg-gradient-to-br from-its-blue to-its-lightblue text-white">
                <Target className="h-12 w-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Visi</h3>
                <p className="text-gray-200 text-sm">
                  Menjadi pusat unggulan riset matematika yang diakui secara
                  nasional dan internasional.
                </p>
              </div>
              <div className="card p-8">
                <div className="text-4xl font-bold text-its-blue mb-2">50+</div>
                <p className="text-gray-600 dark:text-gray-300">
                  Publikasi Internasional
                </p>
              </div>
            </div>
            <div className="space-y-6 mt-12">
              <div className="card p-8">
                <div className="text-4xl font-bold text-its-blue mb-2">15+</div>
                <p className="text-gray-600 dark:text-gray-300">
                  Peneliti Aktif
                </p>
              </div>
              <div className="card p-8 bg-gradient-to-br from-its-gold to-yellow-500 text-white">
                <Eye className="h-12 w-12 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Misi</h3>
                <p className="text-gray-100 text-sm">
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
