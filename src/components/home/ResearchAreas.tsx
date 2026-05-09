import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Sigma,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const researchAreas = [
  {
    icon: Calculator,
    title: "Analisis Matematika",
    description:
      "Penelitian dalam bidang analisis real, analisis kompleks, analisis fungsional, teori ukuran, dan persamaan diferensial.",
    topics: [
      "Analisis Real & Kompleks",
      "Analisis Fungsional",
      "Teori Operator",
      "PDE",
    ],
    color: "from-blue-500 to-blue-600",
    href: "/riset#analisis",
  },
  {
    icon: Sigma,
    title: "Aljabar",
    description:
      "Kajian teori grup, teori ring, aljabar linear, aljabar abstrak, dan struktur aljabar modern.",
    topics: [
      "Teori Grup",
      "Teori Ring & Modul",
      "Aljabar Linear",
      "Aljabar Komutatif",
    ],
    color: "from-purple-500 to-purple-600",
    href: "/riset#aljabar",
  },
  {
    icon: GraduationCap,
    title: "Pembelajaran Matematika",
    description:
      "Pengembangan metode dan strategi pembelajaran matematika inovatif untuk meningkatkan kualitas pendidikan.",
    topics: [
      "Didaktik Matematika",
      "Teknologi Pembelajaran",
      "Asesmen",
      "Kurikulum",
    ],
    color: "from-emerald-500 to-emerald-600",
    href: "/riset#pembelajaran",
  },
  {
    icon: Lightbulb,
    title: "Matematika Terapan",
    description:
      "Aplikasi matematika dalam pemodelan, optimisasi, data science, dan pemecahan masalah praktis.",
    topics: ["Pemodelan Matematika", "Optimisasi", "Data Science", "Komputasi"],
    color: "from-amber-500 to-amber-600",
    href: "/riset#terapan",
  },
];

export default function ResearchAreas() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <div className="text-center mb-10 sm:mb-16">
          <span className="text-its-blue dark:text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            Bidang Riset
          </span>
          <h2 className="heading-2 mt-3 sm:mt-4 mb-4 sm:mb-6">
            Area <span className="text-its-blue dark:text-blue-400">Penelitian</span> Kami
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Laboratorium AAP fokus pada empat bidang utama penelitian matematika
            yang saling terintegrasi untuk kemajuan ilmu pengetahuan.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {researchAreas.map((area, index) => (
            <div
              key={index}
              className="card group hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${area.color}`} />
              <div className="p-5 sm:p-6 lg:p-8">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <area.icon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3 sm:mb-4">
                  {area.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  {area.topics.map((topic, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 sm:px-3 py-1 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <Link
                  href={area.href}
                  className="inline-flex items-center text-its-blue dark:text-blue-400 font-medium text-xs sm:text-sm group-hover:text-its-lightblue dark:group-hover:text-blue-300 transition-colors"
                >
                  Pelajari lebih lanjut
                  <ArrowRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Link
            href="/riset"
            className="btn-secondary inline-flex items-center text-sm sm:text-base"
          >
            Lihat Semua Riset
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
