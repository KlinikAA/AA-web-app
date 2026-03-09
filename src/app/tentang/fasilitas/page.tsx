import {
  Monitor,
  Wifi,
  BookOpen,
  Users,
  Coffee,
  Printer,
  Database,
  Video,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Fasilitas - Lab AAP ITS",
  description:
    "Fasilitas Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const facilities = [
  {
    icon: Monitor,
    title: "Ruang Komputer",
    description:
      "Dilengkapi dengan workstation high-performance untuk komputasi matematika dan simulasi numerik menggunakan software seperti MATLAB, Mathematica, dan LaTeX.",
    features: ["20 Workstation", "Software Matematika Lengkap", "Akses 24/7"],
  },
  {
    icon: BookOpen,
    title: "Perpustakaan Mini",
    description:
      "Koleksi buku referensi, jurnal cetak, dan akses ke database jurnal internasional untuk mendukung kegiatan riset dan pembelajaran.",
    features: [
      "500+ Buku Referensi",
      "Akses Jurnal Online",
      "Ruang Baca Nyaman",
    ],
  },
  {
    icon: Users,
    title: "Ruang Seminar",
    description:
      "Ruang seminar dengan kapasitas 50 orang yang dilengkapi proyektor, sound system, dan fasilitas video conference untuk kegiatan akademik.",
    features: ["Kapasitas 50 Orang", "Proyektor HD", "Video Conference"],
  },
  {
    icon: Video,
    title: "Studio Pembelajaran",
    description:
      "Studio khusus untuk pengembangan konten pembelajaran matematika digital, dilengkapi peralatan recording dan editing.",
    features: ["Recording Equipment", "Green Screen", "Editing Software"],
  },
  {
    icon: Database,
    title: "Server Komputasi",
    description:
      "Server dengan kapasitas tinggi untuk menjalankan simulasi kompleks dan penyimpanan data riset.",
    features: [
      "High Performance Computing",
      "Cloud Storage",
      "Backup Otomatis",
    ],
  },
  {
    icon: Coffee,
    title: "Ruang Diskusi",
    description:
      "Area diskusi informal yang nyaman untuk brainstorming dan kolaborasi antar peneliti.",
    features: ["Whiteboard", "Ruang Santai", "Pantry"],
  },
  {
    icon: Wifi,
    title: "Konektivitas",
    description:
      "Jaringan internet dedicated dengan bandwidth tinggi untuk mendukung akses riset dan pembelajaran online.",
    features: ["Fiber Optic", "WiFi 6", "VPN Access"],
  },
  {
    icon: Printer,
    title: "Fasilitas Cetak",
    description:
      "Printer dan scanner berkualitas tinggi untuk keperluan dokumentasi dan publikasi.",
    features: ["Printer Laser", "Scanner A3", "Mesin Fotokopi"],
  },
];

const software = [
  { name: "MATLAB", category: "Komputasi" },
  { name: "Mathematica", category: "Simbolik" },
  { name: "LaTeX", category: "Dokumentasi" },
  { name: "Python (NumPy, SciPy)", category: "Programming" },
  { name: "R Studio", category: "Statistik" },
  { name: "GeoGebra", category: "Pembelajaran" },
  { name: "Maple", category: "Simbolik" },
  { name: "SPSS", category: "Statistik" },
];

export default function FasilitasPage() {
  return (
    <>
      <PageHero
        badge="Tentang Kami"
        title="Fasilitas Lab AAP"
        subtitle="Fasilitas modern untuk mendukung kegiatan penelitian dan pembelajaran berkualitas tinggi."
      />
      <Breadcrumb
        items={[{ label: "Tentang", href: "/tentang" }, { label: "Fasilitas" }]}
      />

      {/* Facilities Grid */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Fasilitas Fisik</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Berbagai fasilitas yang tersedia untuk mendukung kegiatan riset
              dan pembelajaran.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="card p-6 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-its-blue flex items-center justify-center mb-4">
                  <facility.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {facility.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {facility.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {facility.features.map((feature, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Software & Tools</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Berbagai software matematika dan tools yang tersedia untuk
              penelitian.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {software.map((item, index) => (
              <div
                key={index}
                className="card p-6 text-center hover:border-its-blue border-2 border-transparent transition-colors"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {item.name}
                </h4>
                <span className="text-xs text-its-blue">{item.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Lokasi</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                Lab AAP berlokasi di Gedung Departemen Matematika, Fakultas
                Matematika dan Sains serta Analitik Data (FMKSD), Institut
                Teknologi Sepuluh Nopember.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-its-blue rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-200">
                    Gedung F, Lantai 2
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-its-blue rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-200">
                    Ruang F.201 - F.205
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-its-blue rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-200">
                    Jam Operasional: Senin - Jumat, 08:00 - 16:00 WIB
                  </p>
                </div>
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <p className="text-gray-500">Peta Lokasi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <Link
              href="/tentang/sejarah"
              className="btn-secondary inline-flex items-center"
            >
              <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
              Sejarah
            </Link>
            <Link
              href="/tentang"
              className="btn-primary inline-flex items-center"
            >
              Kembali ke Tentang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
