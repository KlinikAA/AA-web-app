import {
  Calculator,
  Sigma,
  GraduationCap,
  Lightbulb,
  ArrowRight,
  FileText,
  Users,
  Target,
} from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Riset - Lab AAP ITS",
  description:
    "Bidang Riset Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const researchAreas = [
  {
    id: "analisis",
    icon: Calculator,
    title: "Analisis Matematika",
    description:
      "Kajian mendalam tentang sifat-sifat fungsi, limit, kontinuitas, dan struktur matematika fundamental.",
    color: "from-blue-500 to-blue-600",
    topics: [
      {
        name: "Analisis Real",
        detail:
          "Studi tentang bilangan real, barisan, deret, dan fungsi kontinu dengan fokus pada teoria ukuran dan integrasi Lebesgue.",
      },
      {
        name: "Analisis Kompleks",
        detail:
          "Teori fungsi analitik, pemetaan konformal, dan aplikasinya dalam fisika matematika.",
      },
      {
        name: "Analisis Fungsional",
        detail:
          "Ruang vektor berdimensi tak hingga, ruang Banach, ruang Hilbert, dan teori operator.",
      },
      {
        name: "Teori Operator",
        detail:
          "Studi operator linear terbatas dan tak terbatas dengan aplikasi pada persamaan diferensial.",
      },
      {
        name: "Persamaan Diferensial",
        detail:
          "PDE dan ODE dengan fokus pada eksistensi, keunikan, dan sifat kualitatif solusi.",
      },
    ],
  },
  {
    id: "aljabar",
    icon: Sigma,
    title: "Aljabar",
    description:
      "Penelitian struktur aljabar abstrak dan aplikasinya dalam berbagai bidang matematika.",
    color: "from-purple-500 to-purple-600",
    topics: [
      {
        name: "Teori Grup",
        detail:
          "Studi grup hingga dan tak hingga, representasi grup, dan aplikasinya dalam kriptografi.",
      },
      {
        name: "Teori Ring dan Modul",
        detail: "Struktur ring, ideal, modul, dan aljabar linear lanjut.",
      },
      {
        name: "Aljabar Komutatif",
        detail:
          "Ideal prima, lokalisasi, dan hubungannya dengan geometri aljabar.",
      },
      {
        name: "Aljabar Linear",
        detail:
          "Ruang vektor, transformasi linear, nilai eigen, dan aplikasi dalam data science.",
      },
      {
        name: "Teori Bilangan Aljabar",
        detail: "Ekstensi lapangan, ring integer aljabar, dan teori Galois.",
      },
    ],
  },
  {
    id: "pembelajaran",
    icon: GraduationCap,
    title: "Pembelajaran Matematika",
    description:
      "Pengembangan metode dan strategi inovatif untuk meningkatkan kualitas pendidikan matematika.",
    color: "from-green-500 to-green-600",
    topics: [
      {
        name: "Didaktik Matematika",
        detail:
          "Studi tentang cara mengajar matematika yang efektif dan engaging.",
      },
      {
        name: "Teknologi Pembelajaran",
        detail: "Integrasi teknologi digital dalam pembelajaran matematika.",
      },
      {
        name: "Asesmen Matematika",
        detail:
          "Pengembangan instrumen evaluasi dan penilaian pembelajaran matematika.",
      },
      {
        name: "Kurikulum Matematika",
        detail:
          "Analisis dan pengembangan kurikulum matematika untuk berbagai jenjang.",
      },
      {
        name: "Pemecahan Masalah",
        detail: "Strategi dan metode pemecahan masalah matematika.",
      },
    ],
  },
  {
    id: "terapan",
    icon: Lightbulb,
    title: "Matematika Terapan",
    description:
      "Aplikasi matematika untuk memecahkan masalah praktis di berbagai bidang.",
    color: "from-orange-500 to-orange-600",
    topics: [
      {
        name: "Pemodelan Matematika",
        detail: "Membangun model matematika untuk fenomena alam dan sosial.",
      },
      {
        name: "Optimisasi",
        detail:
          "Teknik optimisasi linear dan nonlinear untuk pengambilan keputusan.",
      },
      {
        name: "Data Science",
        detail: "Aplikasi matematika dalam analisis data dan machine learning.",
      },
      {
        name: "Komputasi Numerik",
        detail: "Metode numerik untuk penyelesaian persamaan dan simulasi.",
      },
      {
        name: "Biomatematika",
        detail: "Aplikasi matematika dalam biologi dan ilmu kesehatan.",
      },
    ],
  },
];

const ongoingProjects = [
  {
    title: "Analisis Spektral Operator Schrödinger",
    pi: "Prof. Dr. Ahmad Wijaya",
    funding: "Kemenristekdikti",
    year: "2024-2026",
    status: "Ongoing",
  },
  {
    title: "Pengembangan E-Learning Matematika Berbasis AI",
    pi: "Dr. Citra Dewi",
    funding: "ITS",
    year: "2025-2027",
    status: "Ongoing",
  },
  {
    title: "Teori Representasi Grup Kuantum",
    pi: "Dr. Budi Santoso",
    funding: "LPDP",
    year: "2023-2025",
    status: "Ongoing",
  },
];

export default function RisetPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Riset"
        title="Bidang Penelitian Kami"
        subtitle="Lab AAP berfokus pada empat bidang utama penelitian matematika yang terintegrasi untuk kemajuan ilmu pengetahuan."
      />
      <Breadcrumb items={[{ label: "Riset" }]} />

      {/* Research Areas */}
      {researchAreas.map((area, index) => (
        <section
          key={area.id}
          id={area.id}
          className={`section-padding ${index % 2 === 0 ? "bg-white dark:bg-gray-900" : "bg-gray-50 dark:bg-gray-800"}`}
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${area.color} flex items-center justify-center mb-6`}
                >
                  <area.icon className="h-10 w-10 text-white" />
                </div>
                <h2 className="heading-2 mb-4">{area.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {area.description}
                </p>
              </div>
              <div className="lg:col-span-2">
                <div className="grid md:grid-cols-2 gap-6">
                  {area.topics.map((topic, i) => (
                    <div
                      key={i}
                      className="card p-6 hover:-translate-y-1 transition-transform duration-300"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {topic.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {topic.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Ongoing Projects */}
      <section className="section-padding bg-its-blue">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Proyek Penelitian Aktif
            </h2>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto">
              Beberapa proyek penelitian yang sedang berjalan di Lab AAP.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ongoingProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-colors"
              >
                <span className="inline-block px-3 py-1 bg-its-gold text-white text-xs rounded-full mb-4">
                  {project.status}
                </span>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {project.title}
                </h3>
                <div className="space-y-2 text-gray-200 text-sm">
                  <p>
                    <span className="text-gray-400">Peneliti Utama:</span>{" "}
                    {project.pi}
                  </p>
                  <p>
                    <span className="text-gray-400">Pendanaan:</span>{" "}
                    {project.funding}
                  </p>
                  <p>
                    <span className="text-gray-400">Periode:</span>{" "}
                    {project.year}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/riset/proyek"
              className="inline-flex items-center bg-white text-its-blue px-8 py-4 rounded-lg font-semibold hover:bg-its-gold hover:text-white transition-all"
            >
              Lihat Semua Proyek
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-its-blue flex items-center justify-center">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-its-blue mb-2">50+</div>
              <p className="text-gray-600 dark:text-gray-300">Publikasi</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-its-blue flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-its-blue mb-2">15+</div>
              <p className="text-gray-600 dark:text-gray-300">Peneliti</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-its-blue flex items-center justify-center">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-its-blue mb-2">20+</div>
              <p className="text-gray-600 dark:text-gray-300">Proyek</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-its-blue flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-its-blue mb-2">100+</div>
              <p className="text-gray-600 dark:text-gray-300">Lulusan</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Tertarik Berkolaborasi?</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Kami terbuka untuk kolaborasi riset dengan peneliti, institusi, atau
            industri. Hubungi kami untuk diskusi lebih lanjut.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontak"
              className="btn-primary inline-flex items-center justify-center"
            >
              Hubungi Kami
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/tim"
              className="btn-secondary inline-flex items-center justify-center"
            >
              Lihat Tim Peneliti
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
