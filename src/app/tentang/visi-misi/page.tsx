import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Visi & Misi — Lab AAP ITS",
  description:
    "Visi dan Misi Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const misiItems = [
  {
    title: "Penelitian Berkualitas",
    description:
      "Melaksanakan penelitian bermutu tinggi di bidang Analisis, Aljabar, dan Pembelajaran Matematika yang berkontribusi pada pengembangan ilmu pengetahuan.",
  },
  {
    title: "Pembinaan Mahasiswa",
    description:
      "Membina mahasiswa S1, S2, dan S3 agar menguasai metodologi riset matematika serta mampu berkarya di tingkat nasional maupun internasional.",
  },
  {
    title: "Kerja Sama Akademik",
    description:
      "Menjalin dan mengembangkan kolaborasi riset serta pertukaran akademisi dengan institusi pendidikan dan penelitian dalam dan luar negeri.",
  },
  {
    title: "Pengembangan Kurikulum",
    description:
      "Berkontribusi aktif pada pengembangan kurikulum dan pendekatan pembelajaran matematika yang berbasis penalaran.",
  },
  {
    title: "Pengabdian Masyarakat",
    description:
      "Mengabdi kepada masyarakat melalui penerapan ilmu matematika dan peningkatan literasi matematis untuk memecahkan persoalan nyata.",
  },
];

const tujuan = [
  "Menghasilkan publikasi ilmiah bermutu di jurnal nasional dan internasional bereputasi.",
  "Memperoleh hibah penelitian kompetitif dari berbagai sumber pendanaan.",
  "Mencetak lulusan yang kompeten dan siap berkarya di lingkungan akademik maupun industri.",
  "Membangun jejaring kerja sama dengan universitas dan lembaga penelitian terkemuka.",
  "Menyelenggarakan kegiatan ilmiah berkala seperti seminar, lokakarya, dan kuliah tamu.",
  "Mengembangkan metode dan media pembelajaran matematika yang terukur efektivitasnya.",
];

export default function VisiMisiPage() {
  return (
    <>
      <PageHero
        title="Visi & Misi"
        subtitle="Arah strategis dan mandat pengembangan riset Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS."
      />
      <Breadcrumb
        items={[
          { label: "Tentang", href: "/tentang" },
          { label: "Visi & Misi" },
        ]}
      />

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom max-w-4xl">
          <div className="p-8 sm:p-10 bg-indigo-deep text-white rounded-md space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white">
              Visi
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-white/90">
              Menjadi pusat unggulan dalam penelitian matematika di bidang
              Analisis, Aljabar, dan Pembelajaran Matematika yang diakui secara
              nasional dan internasional, serta berkontribusi pada kemajuan ilmu
              pengetahuan dan pendidikan matematika di Indonesia.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-canvas border-b border-line">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <h2 className="heading-2 mb-2">Misi</h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Langkah strategis yang dijalankan laboratorium untuk mewujudkan
              visi jangka panjang.
            </p>
          </div>

          <ol className="divide-y divide-line border-y border-line bg-surface">
            {misiItems.map((item, index) => (
              <li
                key={item.title}
                className="p-6 grid md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <span className="md:col-span-1 font-mono text-sm font-semibold text-crimson dark:text-ice tabular-nums">
                  {index + 1}.
                </span>
                <h3 className="md:col-span-4 font-serif text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="md:col-span-7 text-sm text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom max-w-4xl">
          <h2 className="heading-2 mb-6">Tujuan</h2>
          <ul className="divide-y divide-line border-y border-line">
            {tujuan.map((item) => (
              <li
                key={item}
                className="py-4 text-sm sm:text-base text-ink-muted leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-10 bg-canvas">
        <div className="container-custom flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/tentang"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Tentang
          </Link>
          <Link
            href="/tentang/sejarah"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
          >
            Sejarah Laboratorium
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
