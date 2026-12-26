import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Tentang Kami — Lab AAP ITS",
  description:
    "Profil Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika — Departemen Matematika ITS",
};

const missions = [
  "Melaksanakan penelitian fundamental dan terapan bermutu tinggi di bidang analisis, aljabar, dan pembelajaran matematika.",
  "Membina mahasiswa S1, S2, dan S3 dalam penyusunan karya ilmiah dan penguasaan metodologi riset matematika.",
  "Menjalin kolaborasi penelitian dan pertukaran akademisi dengan perguruan tinggi serta lembaga riset nasional maupun internasional.",
  "Berkontribusi pada pengembangan kurikulum dan inovasi pengajaran matematika di berbagai jenjang pendidikan.",
  "Menyelenggarakan pengabdian masyarakat berbasis penerapan ilmu dan literasi matematika.",
];

const milestones = [
  {
    year: "2000",
    event:
      "Pendirian Laboratorium AAP sebagai bagian dari Departemen Matematika ITS.",
  },
  {
    year: "2005",
    event:
      "Perluasan mandat riset dengan penambahan kelompok kajian pembelajaran matematika.",
  },
  {
    year: "2010",
    event:
      "Inisiasi kerja sama riset internasional pertama dengan perguruan tinggi di Jepang.",
  },
  {
    year: "2015",
    event: "Publikasi internasional perdana pada jurnal bereputasi Q1 Scopus.",
  },
  {
    year: "2020",
    event:
      "Modernisasi ruang komputasi, pustaka referensi, dan peningkatan kapasitas bimbingan pascasarjana.",
  },
  {
    year: "2025",
    event:
      "Penguatan kolaborasi lintas negara dan integrasi arsip publikasi digital laboratorium.",
  },
];

const subpages = [
  {
    title: "Visi & Misi",
    description: "Arah strategis dan mandat pengembangan riset Lab AAP.",
    href: "/tentang/visi-misi",
  },
  {
    title: "Sejarah",
    description: "Perkembangan Laboratorium AAP sejak berdiri hingga kini.",
    href: "/tentang/sejarah",
  },
  {
    title: "Fasilitas",
    description: "Ruang kerja peneliti, perangkat komputasi, dan pustaka.",
    href: "/tentang/fasilitas",
  },
];

export default function TentangPage() {
  return (
    <>
      <PageHero
        title="Tentang Laboratorium AAP"
        subtitle="Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika bernaung di bawah Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya."
      />
      <Breadcrumb items={[{ label: "Tentang" }]} />

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="heading-2 mb-4">Profil Laboratorium</h2>
            <p className="text-ink-muted leading-relaxed max-w-[68ch]">
              Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab
              AAP) merupakan salah satu laboratorium riset di Departemen
              Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya.
            </p>
            <p className="text-ink-muted leading-relaxed max-w-[68ch]">
              Laboratorium ini berperan sebagai wadah penelitian dan
              pengembangan ilmu matematika murni, terapan, serta metodologi
              pembelajaran matematika. Melalui kolaborasi lintas institusi dan
              publikasi berkala, Lab AAP berkontribusi pada pengembangan teori
              matematika dan kualitas pendidikan matematika di Indonesia.
            </p>
            <p className="text-ink-muted leading-relaxed max-w-[68ch]">
              Selain penelitian, Lab AAP membina mahasiswa program sarjana,
              magister, dan doktor, serta rutin menyelenggarakan seminar,
              kuliah tamu, dan lokakarya penulisan ilmiah.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-indigo-deep text-white rounded-md space-y-2">
              <h3 className="font-serif text-lg font-semibold">Visi</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Menjadi pusat unggulan penelitian matematika di bidang Analisis,
                Aljabar, dan Pembelajaran Matematika yang diakui secara nasional
                dan internasional.
              </p>
            </div>

            <div className="p-6 bg-canvas border border-line rounded-md space-y-3">
              <h3 className="font-serif text-lg font-semibold text-ink">Misi</h3>
              <ol className="space-y-2.5 text-sm text-ink-muted list-decimal list-inside leading-relaxed">
                {missions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-canvas border-b border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-8">Tonggak Perkembangan</h2>
          <ol className="divide-y divide-line border-y border-line bg-surface px-6 max-w-3xl">
            {milestones.map((milestone) => (
              <li
                key={milestone.year}
                className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-sm font-semibold text-crimson dark:text-ice tabular-nums">
                  {milestone.year}
                </span>
                <p className="sm:col-span-10 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {milestone.event}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-custom">
          <h2 className="heading-2 mb-6">Halaman Terkait</h2>
          <div className="grid md:grid-cols-3 border-t border-l border-line">
            {subpages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="p-6 border-r border-b border-line hover:bg-subtle/60 transition-colors space-y-2 group"
              >
                <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors">
                  {page.title}
                </h3>
                <p className="text-sm text-ink-muted">{page.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
