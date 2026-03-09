import { Eye, Target, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Visi & Misi - Lab AAP ITS",
  description:
    "Visi dan Misi Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const misiItems = [
  {
    title: "Penelitian Berkualitas",
    description:
      "Melaksanakan penelitian berkualitas tinggi di bidang Analisis, Aljabar, dan Pembelajaran Matematika yang berkontribusi pada pengembangan ilmu pengetahuan.",
  },
  {
    title: "Pembinaan Mahasiswa",
    description:
      "Membina dan menghasilkan lulusan yang kompeten, berkarakter, dan mampu bersaing di tingkat nasional maupun internasional.",
  },
  {
    title: "Kerjasama",
    description:
      "Menjalin dan mengembangkan kerjasama dengan institusi pendidikan dan penelitian dalam dan luar negeri.",
  },
  {
    title: "Pengembangan Kurikulum",
    description:
      "Memberikan kontribusi aktif pada pengembangan kurikulum dan metode pembelajaran matematika yang inovatif.",
  },
  {
    title: "Pengabdian Masyarakat",
    description:
      "Mengabdi kepada masyarakat melalui penerapan ilmu matematika untuk memecahkan permasalahan nyata.",
  },
];

const tujuan = [
  "Menghasilkan publikasi ilmiah berkualitas di jurnal nasional dan internasional bereputasi",
  "Memperoleh hibah penelitian dari berbagai sumber pendanaan",
  "Mencetak lulusan yang berkompeten dan siap berkarya di berbagai bidang",
  "Membangun jaringan kerjasama dengan universitas dan lembaga penelitian terkemuka",
  "Menyelenggarakan kegiatan ilmiah seperti seminar, workshop, dan konferensi",
  "Mengembangkan metode dan media pembelajaran matematika yang inovatif",
];

export default function VisiMisiPage() {
  return (
    <>
      <PageHero
        badge="Tentang Kami"
        title="Visi & Misi"
        subtitle="Panduan dan arah pengembangan Laboratorium AAP dalam mencapai keunggulan di bidang matematika."
      />
      <Breadcrumb
        items={[
          { label: "Tentang", href: "/tentang" },
          { label: "Visi & Misi" },
        ]}
      />

      {/* Visi Section */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="card p-12 bg-gradient-to-br from-its-blue to-its-lightblue text-white text-center">
              <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-white/20 flex items-center justify-center">
                <Eye className="h-10 w-10" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Visi</h2>
              <p className="text-xl leading-relaxed text-gray-100">
                "Menjadi pusat unggulan dalam penelitian matematika terutama di
                bidang
                <span className="text-its-gold font-semibold">
                  {" "}
                  Analisis, Aljabar, dan Pembelajaran Matematika{" "}
                </span>
                yang diakui secara nasional dan internasional, serta
                berkontribusi pada kemajuan ilmu pengetahuan dan pendidikan
                matematika di Indonesia."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Misi Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-its-gold flex items-center justify-center">
              <Target className="h-10 w-10 text-white" />
            </div>
            <h2 className="heading-2 mb-4">Misi</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Langkah-langkah strategis yang kami lakukan untuk mencapai visi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {misiItems.map((item, index) => (
              <div
                key={index}
                className="card p-8 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-its-blue text-white flex items-center justify-center font-bold text-lg mb-6">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tujuan Section */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Tujuan</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Tujuan spesifik yang ingin dicapai oleh Lab AAP.
              </p>
            </div>

            <div className="space-y-4">
              {tujuan.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-its-blue hover:text-white group transition-colors duration-300"
                >
                  <CheckCircle className="h-6 w-6 text-green-500 group-hover:text-its-gold flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-200 group-hover:text-white">
                    {item}
                  </span>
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
              href="/tentang"
              className="btn-secondary inline-flex items-center"
            >
              <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
              Kembali ke Tentang
            </Link>
            <Link
              href="/tentang/sejarah"
              className="btn-primary inline-flex items-center"
            >
              Sejarah
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
