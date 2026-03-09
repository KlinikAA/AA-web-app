import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Sejarah - Lab AAP ITS",
  description:
    "Sejarah Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const history = [
  {
    year: "1998",
    title: "Cikal Bakal Lab AAP",
    description:
      "Kelompok riset matematika murni mulai terbentuk di Departemen Matematika ITS dengan fokus pada analisis dan aljabar. Para dosen senior mulai mengembangkan kegiatan riset bersama.",
  },
  {
    year: "2000",
    title: "Pendirian Resmi",
    description:
      "Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab AAP) secara resmi didirikan sebagai bagian dari struktur organisasi Departemen Matematika ITS.",
  },
  {
    year: "2005",
    title: "Pengembangan Bidang Pembelajaran",
    description:
      "Lab AAP memperluas cakupan riset dengan menambahkan bidang pembelajaran matematika. Akreditasi pertama diperoleh dan berbagai program riset mulai dikembangkan.",
  },
  {
    year: "2008",
    title: "Kerjasama Nasional",
    description:
      "Memulai kerjasama riset dengan berbagai universitas terkemuka di Indonesia seperti ITB, UGM, dan UI dalam bidang matematika murni dan terapan.",
  },
  {
    year: "2010",
    title: "Kerjasama Internasional Pertama",
    description:
      "Menjalin kerjasama penelitian dengan Department of Mathematics, Osaka University, Jepang. Dimulainya program pertukaran peneliti dan student exchange.",
  },
  {
    year: "2012",
    title: "Peningkatan Publikasi",
    description:
      "Lab AAP mulai meningkatkan kualitas publikasi dengan menargetkan jurnal-jurnal internasional bereputasi. Jumlah publikasi meningkat signifikan.",
  },
  {
    year: "2015",
    title: "Publikasi Q1 Pertama",
    description:
      "Pencapaian bersejarah dengan terbitnya publikasi pertama di jurnal Q1 Scopus. Hal ini menandai pengakuan internasional terhadap kualitas riset Lab AAP.",
  },
  {
    year: "2018",
    title: "Modernisasi Fasilitas",
    description:
      "Renovasi dan modernisasi fasilitas laboratorium dengan penambahan peralatan komputasi canggih dan ruang diskusi yang lebih nyaman.",
  },
  {
    year: "2020",
    title: "Adaptasi Era Digital",
    description:
      "Menghadapi pandemi dengan adaptasi ke pembelajaran dan riset online. Pengembangan platform digital untuk kolaborasi riset jarak jauh.",
  },
  {
    year: "2023",
    title: "Ekspansi Kerjasama",
    description:
      "Memperluas jaringan kerjasama internasional dengan universitas di Eropa, Amerika, dan Asia. Program joint research semakin berkembang.",
  },
  {
    year: "2025",
    title: "50+ Publikasi Internasional",
    description:
      "Mencapai tonggak 50 publikasi di jurnal internasional bereputasi. Lab AAP semakin diakui sebagai pusat riset matematika terkemuka di Indonesia.",
  },
];

export default function SejarahPage() {
  return (
    <>
      <PageHero
        badge="Tentang Kami"
        title="Sejarah Lab AAP"
        subtitle="Perjalanan panjang Lab AAP dari awal pendirian hingga menjadi pusat riset matematika terkemuka."
      />
      <Breadcrumb
        items={[{ label: "Tentang", href: "/tentang" }, { label: "Sejarah" }]}
      />

      {/* Timeline */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="heading-2 mb-4">Lintas Waktu</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Tonggak-tonggak penting dalam perjalanan Lab AAP selama lebih
                dari dua dekade.
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-its-blue via-its-lightblue to-its-gold"></div>

              {history.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-start mb-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-its-blue border-4 border-white shadow-lg z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}
                  >
                    <div className="card p-6 hover:-translate-y-1 transition-transform duration-300">
                      <span className="inline-block px-4 py-1 rounded-full bg-its-blue text-white text-sm font-bold mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <Link
              href="/tentang/visi-misi"
              className="btn-secondary inline-flex items-center"
            >
              <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
              Visi & Misi
            </Link>
            <Link
              href="/tentang/fasilitas"
              className="btn-primary inline-flex items-center"
            >
              Fasilitas
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
