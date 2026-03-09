import { ArrowRight, Calendar, User, DollarSign, Tag } from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Proyek Penelitian - Lab AAP ITS",
  description:
    "Daftar Proyek Penelitian Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const projects = [
  {
    id: 1,
    title: "Analisis Spektral Operator Schrödinger pada Ruang Hilbert",
    pi: "Prof. Dr. Ahmad Wijaya, M.Si.",
    team: ["Dr. Budi Santoso, M.Sc.", "Andi Pratama, M.Si."],
    funding: "Kemenristekdikti",
    amount: "Rp 500.000.000",
    period: "2024 - 2026",
    status: "Ongoing",
    category: "Analisis",
    abstract:
      "Penelitian ini mengkaji sifat spektral operator Schrödinger pada ruang Hilbert dengan potensial singular. Fokus utama adalah pada eksistensi dan struktur spektrum diskrit serta kontinu.",
  },
  {
    id: 2,
    title:
      "Pengembangan Platform E-Learning Matematika Berbasis Artificial Intelligence",
    pi: "Dr. Citra Dewi, M.Si.",
    team: ["Dr. Eko Susanto, M.Pd.", "Dewi Anggraini, M.Si."],
    funding: "ITS",
    amount: "Rp 200.000.000",
    period: "2025 - 2027",
    status: "Ongoing",
    category: "Pembelajaran",
    abstract:
      "Pengembangan platform pembelajaran matematika adaptif yang memanfaatkan teknologi AI untuk personalisasi materi dan asesmen sesuai kemampuan mahasiswa.",
  },
  {
    id: 3,
    title: "Teori Representasi Grup Kuantum dan Aplikasinya",
    pi: "Dr. Budi Santoso, M.Sc.",
    team: ["Dr. Dimas Prasetyo, M.Sc."],
    funding: "LPDP",
    amount: "Rp 350.000.000",
    period: "2023 - 2025",
    status: "Ongoing",
    category: "Aljabar",
    abstract:
      "Studi tentang representasi grup kuantum dan deformasi aljabar Lie dengan aplikasi dalam fisika matematika dan teori informasi kuantum.",
  },
  {
    id: 4,
    title: "Model Matematika Penyebaran Penyakit Endemik di Indonesia",
    pi: "Dr. Eko Susanto, M.Pd.",
    team: ["Prof. Dr. Ahmad Wijaya, M.Si.", "Siti Rahayu, M.Si."],
    funding: "Kemenkes RI",
    amount: "Rp 400.000.000",
    period: "2024 - 2026",
    status: "Ongoing",
    category: "Terapan",
    abstract:
      "Pengembangan model matematika untuk memprediksi dan menganalisis penyebaran penyakit endemik seperti DBD dan malaria di berbagai wilayah Indonesia.",
  },
  {
    id: 5,
    title: "Aljabar Operator pada Ruang Banach",
    pi: "Prof. Dr. Ahmad Wijaya, M.Si.",
    team: ["Dr. Dimas Prasetyo, M.Sc."],
    funding: "DIKTI",
    amount: "Rp 300.000.000",
    period: "2021 - 2023",
    status: "Completed",
    category: "Analisis",
    abstract:
      "Kajian tentang struktur aljabar operator pada ruang Banach dengan fokus pada spektrum dan sifat topologis.",
  },
  {
    id: 6,
    title: "Pengembangan Kurikulum Matematika Berbasis Kompetensi",
    pi: "Dr. Citra Dewi, M.Si.",
    team: ["Dr. Eko Susanto, M.Pd."],
    funding: "Kemendikbud",
    amount: "Rp 150.000.000",
    period: "2022 - 2023",
    status: "Completed",
    category: "Pembelajaran",
    abstract:
      "Pengembangan kurikulum matematika SMA yang berorientasi pada kompetensi dengan pendekatan kontekstual.",
  },
];

const categories = ["Semua", "Analisis", "Aljabar", "Pembelajaran", "Terapan"];
const statuses = ["Semua", "Ongoing", "Completed"];

export default function ProyekPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Riset"
        title="Proyek Penelitian"
        subtitle="Daftar proyek penelitian yang sedang berjalan dan telah selesai di Lab AAP."
      />
      <Breadcrumb
        items={[{ label: "Riset", href: "/riset" }, { label: "Proyek" }]}
      />

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b dark:border-gray-700">
        <div className="container-custom">
          <div className="flex flex-wrap gap-4">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
                Kategori:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="px-4 py-2 text-sm rounded-full mr-2 mb-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-its-blue hover:text-white transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
                Status:
              </span>
              {statuses.map((status) => (
                <button
                  key={status}
                  className="px-4 py-2 text-sm rounded-full mr-2 mb-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-its-blue hover:text-white transition-colors"
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="space-y-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="card p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-medium ${
                          project.status === "Ongoing"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="px-3 py-1 text-xs rounded-full bg-its-blue text-white">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {project.abstract}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center text-gray-600 dark:text-gray-300">
                        <User className="h-4 w-4 mr-2 text-its-blue" />
                        <span>
                          <strong>PI:</strong> {project.pi}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-2 text-its-blue" />
                        <span>
                          <strong>Periode:</strong> {project.period}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Tag className="h-4 w-4 mr-2 text-its-blue" />
                        <span>
                          <strong>Pendanaan:</strong> {project.funding}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <DollarSign className="h-4 w-4 mr-2 text-its-blue" />
                        <span>
                          <strong>Dana:</strong> {project.amount}
                        </span>
                      </div>
                    </div>
                    {project.team.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <span className="text-sm text-gray-500">
                          Tim Peneliti:{" "}
                        </span>
                        <span className="text-sm text-gray-700">
                          {project.team.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <Link
              href="/riset"
              className="btn-secondary inline-flex items-center"
            >
              <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
              Kembali ke Riset
            </Link>
            <Link
              href="/publikasi"
              className="btn-primary inline-flex items-center"
            >
              Lihat Publikasi
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
