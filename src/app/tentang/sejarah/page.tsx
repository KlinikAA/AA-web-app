import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Sejarah — Lab AAP ITS",
  description:
    "Sejarah Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const history = [
  {
    year: "1998",
    title: "Cikal Bakal Kelompok Riset",
    description:
      "Kelompok riset matematika murni mulai terbentuk di Departemen Matematika ITS dengan fokus awal pada bidang analisis dan aljabar.",
  },
  {
    year: "2000",
    title: "Pendirian Resmi Lab AAP",
    description:
      "Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab AAP) secara resmi ditetapkan dalam struktur Departemen Matematika ITS.",
  },
  {
    year: "2005",
    title: "Pengembangan Bidang Pembelajaran",
    description:
      "Cakupan riset diperluas dengan menambahkan kelompok kajian pembelajaran matematika beserta program penelitian pendidikan.",
  },
  {
    year: "2008",
    title: "Kolaborasi Nasional",
    description:
      "Inisiasi kerja sama penelitian dengan berbagai perguruan tinggi nasional seperti ITB, UGM, dan UI dalam bidang matematika murni dan terapan.",
  },
  {
    year: "2010",
    title: "Kerja Sama Internasional Pertama",
    description:
      "Penjalinan kerja sama penelitian dengan Department of Mathematics, Osaka University, Jepang, termasuk program pertukaran peneliti.",
  },
  {
    year: "2012",
    title: "Peningkatan Publikasi Internasional",
    description:
      "Fokus publikasi diarahkan ke jurnal internasional bereputasi dengan peningkatan konsisten pada jumlah artikel terindeks.",
  },
  {
    year: "2015",
    title: "Publikasi Q1 Pertama",
    description:
      "Terbitnya artikel perdana peneliti Lab AAP pada jurnal peringkat Q1 Scopus sebagai tonggak pengakuan internasional.",
  },
  {
    year: "2018",
    title: "Modernisasi Fasilitas",
    description:
      "Pembaruan perangkat komputasi, ruang diskusi, dan koleksi referensi cetak maupun digital laboratorium.",
  },
  {
    year: "2020",
    title: "Adaptasi Riset Digital",
    description:
      "Penguatan kolaborasi riset jarak jauh, seminar daring lintas universitas, dan digitalisasi perangkat ajar.",
  },
  {
    year: "2023",
    title: "Ekspansi Jejaring Riset",
    description:
      "Perluasan kerja sama joint research dan co-supervision dengan mitra di Asia dan Eropa.",
  },
  {
    year: "2025",
    title: "Integrasi Arsip Publikasi Digital",
    description:
      "Pengembangan direktori publikasi terstruktur dan sinkronisasi sitasi untuk mendukung keterbukaan informasi riset Lab AAP.",
  },
];

export default function SejarahPage() {
  return (
    <>
      <PageHero
        title="Sejarah Laboratorium"
        subtitle="Lintas waktu perkembangan Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS sejak cikal bakal kelompok riset hingga kini."
      />
      <Breadcrumb
        items={[{ label: "Tentang", href: "/tentang" }, { label: "Sejarah" }]}
      />

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom max-w-4xl">
          <ol className="divide-y divide-line border-y border-line">
            {history.map((item) => (
              <li
                key={item.year}
                className="py-6 grid sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-base font-semibold text-crimson dark:text-ice tabular-nums">
                  {item.year}
                </span>
                <div className="sm:col-span-10 space-y-1.5">
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[65ch]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-10 bg-canvas">
        <div className="container-custom flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/tentang/visi-misi"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Visi & Misi
          </Link>
          <Link
            href="/tentang/fasilitas"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
          >
            Fasilitas Laboratorium
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
