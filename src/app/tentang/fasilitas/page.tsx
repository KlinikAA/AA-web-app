import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Fasilitas — Lab AAP ITS",
  description:
    "Fasilitas Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const facilities = [
  {
    title: "Ruang Komputasi",
    description:
      "Workstation untuk komputasi matematika, simulasi numerik, dan penyusunan dokumen ilmiah menggunakan MATLAB, Mathematica, Python, dan LaTeX.",
    features: ["20 Workstation", "Perangkat lunak matematika", "Akses peneliti"],
  },
  {
    title: "Pustaka Referensi",
    description:
      "Koleksi buku teks, monograf matematika, jurnal cetak, serta akses ke basis data jurnal internasional kampus.",
    features: ["500+ buku referensi", "Akses jurnal daring", "Ruang baca"],
  },
  {
    title: "Ruang Seminar",
    description:
      "Ruang seminar berkapasitas 50 peserta dengan proyektor dan fasilitas konferensi video untuk kolokium dan kuliah tamu.",
    features: ["Kapasitas 50 orang", "Proyektor HD", "Konferensi video"],
  },
  {
    title: "Studio Pembelajaran",
    description:
      "Fasilitas perekaman dan penyuntingan untuk pengembangan materi ajar matematika digital.",
    features: ["Perangkat rekam", "Layar hijau", "Perangkat sunting"],
  },
  {
    title: "Server Komputasi",
    description:
      "Server lokal untuk menjalankan eksperimen numerik berskala besar dan pencadangan data riset.",
    features: ["Komputasi paralel", "Penyimpanan bersama", "Cadangan berkala"],
  },
  {
    title: "Ruang Diskusi",
    description:
      "Area kerja dan diskusi dengan papan tulis besar untuk bimbingan tesis, disertasi, dan diskusi pembuktian.",
    features: ["Papan tulis lebar", "Meja diskusi", "Akses jaringan ITS"],
  },
];

const software = [
  { name: "MATLAB", category: "Komputasi Numerik" },
  { name: "Mathematica", category: "Komputasi Simbolik" },
  { name: "LaTeX / TeX Live", category: "Penulisan Ilmiah" },
  { name: "Python (NumPy, SciPy, SymPy)", category: "Pemrograman Ilmiah" },
  { name: "R Studio", category: "Analisis Statistik" },
  { name: "GeoGebra", category: "Visualisasi & Pembelajaran" },
  { name: "Maple", category: "Aljabar Komputer" },
  { name: "SPSS", category: "Pengolahan Data" },
];

export default function FasilitasPage() {
  return (
    <>
      <PageHero
        title="Fasilitas Laboratorium"
        subtitle="Sarana fisik, perangkat komputasi, dan ruang kolaborasi yang mendukung penelitian serta bimbingan akademik di Lab AAP."
      />
      <Breadcrumb
        items={[{ label: "Tentang", href: "/tentang" }, { label: "Fasilitas" }]}
      />

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <h2 className="heading-2 mb-2">Sarana Fisik</h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Fasilitas utama di Gedung F Lantai 2, Departemen Matematika ITS.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
            {facilities.map((facility) => (
              <div
                key={facility.title}
                className="p-6 border-r border-b border-line bg-canvas/40 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {facility.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {facility.description}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {facility.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-xs px-2 py-0.5 rounded bg-surface border border-line text-ink-muted"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-canvas border-b border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-6">Perangkat Lunak & Lingkungan Riset</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line bg-surface">
            {software.map((item) => (
              <div
                key={item.name}
                className="p-5 border-r border-b border-line space-y-1"
              >
                <h3 className="font-medium text-sm text-ink">{item.name}</h3>
                <p className="text-xs text-ink-muted">{item.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom max-w-3xl space-y-4">
          <h2 className="heading-2">Lokasi & Jam Layanan</h2>
          <dl className="divide-y divide-line border-y border-line text-sm">
            <div className="py-3.5 grid sm:grid-cols-3 gap-2">
              <dt className="text-ink-muted">Gedung</dt>
              <dd className="sm:col-span-2 text-ink">
                Gedung F Lantai 2 (Ruang F.201 – F.205), Departemen Matematika
                ITS
              </dd>
            </div>
            <div className="py-3.5 grid sm:grid-cols-3 gap-2">
              <dt className="text-ink-muted">Jam Operasional</dt>
              <dd className="sm:col-span-2 text-ink">
                Senin – Jumat, 08:00 – 16:00 WIB
              </dd>
            </div>
            <div className="py-3.5 grid sm:grid-cols-3 gap-2">
              <dt className="text-ink-muted">Reservasi Ruang</dt>
              <dd className="sm:col-span-2 text-ink">
                Hubungi sekretariat melalui email{" "}
                <a
                  href="mailto:labaap@its.ac.id"
                  className="text-indigo-brand dark:text-ice underline underline-offset-4"
                >
                  labaap@its.ac.id
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="py-10 bg-canvas">
        <div className="container-custom flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/tentang/sejarah"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Sejarah
          </Link>
          <Link
            href="/tentang"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
          >
            Kembali ke Profil Lab
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
