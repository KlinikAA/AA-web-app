import {
  Target,
  Eye,
  Users,
  Award,
  BookOpen,
  Building,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Tentang Kami - Lab AAP ITS",
  description:
    "Profil Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika - Departemen Matematika ITS",
};

const values = [
  {
    icon: Target,
    title: "Integritas",
    description:
      "Menjunjung tinggi kejujuran dan etika dalam setiap kegiatan penelitian dan akademik.",
  },
  {
    icon: Users,
    title: "Kolaborasi",
    description:
      "Membangun kerjasama yang produktif dengan berbagai pihak untuk kemajuan bersama.",
  },
  {
    icon: Award,
    title: "Keunggulan",
    description:
      "Berkomitmen untuk menghasilkan karya ilmiah berkualitas tinggi yang berdampak.",
  },
  {
    icon: BookOpen,
    title: "Inovasi",
    description:
      "Terus berinovasi dalam penelitian dan pengembangan metode pembelajaran.",
  },
];

const milestones = [
  {
    year: "2000",
    event:
      "Pendirian Laboratorium AAP sebagai bagian dari Departemen Matematika ITS",
  },
  {
    year: "2005",
    event:
      "Akreditasi pertama dan penambahan program riset pembelajaran matematika",
  },
  {
    year: "2010",
    event: "Kerjasama internasional pertama dengan universitas di Jepang",
  },
  { year: "2015", event: "Publikasi pertama di jurnal Q1 Scopus" },
  {
    year: "2020",
    event: "Modernisasi fasilitas dan peningkatan kapasitas riset",
  },
  { year: "2025", event: "Pencapaian 50+ publikasi internasional" },
];

export default function TentangPage() {
  return (
    <>
      <PageHero
        badge="Tentang Kami"
        title="Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika"
        subtitle="Pusat riset dan pengembangan matematika terdepan di Indonesia Timur, berdedikasi untuk kemajuan ilmu pengetahuan dan pendidikan matematika."
      />
      <Breadcrumb items={[{ label: "Tentang" }]} />

      {/* Main Content */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="heading-2 mb-6">Profil Laboratorium</h2>
              <div className="prose prose-lg text-gray-600 dark:text-gray-300 space-y-4">
                <p>
                  Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika
                  (Lab AAP) merupakan salah satu laboratorium di bawah naungan
                  Departemen Matematika, Fakultas Matematika dan Ilmu
                  Pengetahuan Alam (FMIPA), Institut Teknologi Sepuluh Nopember
                  (ITS) Surabaya.
                </p>
                <p>
                  Laboratorium ini didirikan dengan tujuan untuk menjadi pusat
                  penelitian dan pengembangan ilmu matematika, khususnya dalam
                  bidang analisis matematika, aljabar, dan pembelajaran
                  matematika. Dengan dukungan tim peneliti yang kompeten dan
                  fasilitas yang memadai, Lab AAP terus berkomitmen untuk
                  menghasilkan riset berkualitas yang berkontribusi pada
                  kemajuan ilmu pengetahuan nasional dan internasional.
                </p>
                <p>
                  Selain kegiatan riset, Lab AAP juga aktif dalam pembinaan
                  mahasiswa baik pada jenjang S1, S2, maupun S3, serta
                  menyelenggarakan berbagai kegiatan akademik seperti seminar,
                  workshop, dan pelatihan untuk meningkatkan kapasitas sumber
                  daya manusia di bidang matematika.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card p-8 bg-gradient-to-br from-its-blue to-its-lightblue text-white">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Eye className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Visi</h3>
                    <p className="text-gray-200">
                      Menjadi pusat unggulan dalam penelitian matematika
                      terutama di bidang Analisis, Aljabar, dan Pembelajaran
                      Matematika yang diakui secara nasional dan internasional.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-its-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Misi
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Melaksanakan penelitian berkualitas tinggi di bidang matematika",
                        "Membina dan menghasilkan lulusan yang kompeten",
                        "Menjalin kerjasama dengan institusi dalam dan luar negeri",
                        "Memberikan kontribusi pada pengembangan kurikulum matematika",
                        "Mengabdi kepada masyarakat melalui penerapan ilmu matematika",
                      ].map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-2 text-gray-600 dark:text-gray-300"
                        >
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Nilai-Nilai Kami</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Nilai-nilai yang menjadi landasan dalam setiap kegiatan
              laboratorium.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="card p-8 text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-its-blue flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Perjalanan Kami</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Tonggak sejarah penting dalam perkembangan Lab AAP.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-its-blue text-white flex items-center justify-center font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-gray-200 dark:bg-gray-700 mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <p className="text-gray-700 dark:text-gray-200">
                    {milestone.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links to Sub-pages */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <Link
              href="/tentang/visi-misi"
              className="card p-8 group hover:-translate-y-2 transition-all duration-300"
            >
              <Eye className="h-12 w-12 text-its-blue mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-its-blue transition-colors">
                Visi & Misi
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Pelajari visi dan misi laboratorium kami secara lengkap.
              </p>
            </Link>

            <Link
              href="/tentang/sejarah"
              className="card p-8 group hover:-translate-y-2 transition-all duration-300"
            >
              <BookOpen className="h-12 w-12 text-its-blue mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-its-blue transition-colors">
                Sejarah
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Kenali perjalanan panjang Lab AAP dari awal hingga sekarang.
              </p>
            </Link>

            <Link
              href="/tentang/fasilitas"
              className="card p-8 group hover:-translate-y-2 transition-all duration-300"
            >
              <Building className="h-12 w-12 text-its-blue mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-its-blue transition-colors">
                Fasilitas
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Lihat fasilitas penelitian dan pembelajaran yang kami miliki.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
