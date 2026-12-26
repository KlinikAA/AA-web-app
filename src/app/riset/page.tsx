import Link from "next/link";
import { researchProjects } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Riset — Lab AAP ITS",
  description:
    "Bidang Riset Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const researchAreas = [
  {
    id: "analisis",
    title: "Analisis Matematika",
    description:
      "Kajian mendalam mengenai sifat fungsi, limit, ruang vektor berdimensi tak hingga, teori ukuran, dan operator diferensial.",
    topics: [
      {
        name: "Analisis Real",
        detail:
          "Bilangan real, barisan, deret, fungsi kontinu, teori ukuran, dan integrasi Lebesgue.",
      },
      {
        name: "Analisis Kompleks",
        detail:
          "Teori fungsi analitik, pemetaan konformal, dan aplikasinya dalam fisika matematika.",
      },
      {
        name: "Analisis Fungsional",
        detail:
          "Ruang vektor bernorma, ruang Banach, ruang Hilbert, serta struktur dualitas.",
      },
      {
        name: "Teori Operator",
        detail:
          "Operator linear terbatas dan tak terbatas beserta analisis spektral pada ruang Hilbert.",
      },
      {
        name: "Persamaan Diferensial",
        detail:
          "Eksistensi, ketunggalan, dan sifat kualitatif solusi ODE serta PDE.",
      },
    ],
  },
  {
    id: "aljabar",
    title: "Aljabar",
    description:
      "Penelitian struktur aljabar abstrak, representasi, dan interaksinya dengan geometri maupun kriptografi.",
    topics: [
      {
        name: "Teori Grup",
        detail:
          "Grup hingga dan tak hingga, teori representasi grup, serta aplikasinya pada kriptografi.",
      },
      {
        name: "Teori Ring dan Modul",
        detail:
          "Struktur ring, ideal, modul atas ring komutatif dan non-komutatif.",
      },
      {
        name: "Aljabar Komutatif",
        detail:
          "Ideal prima, lokalisasi, serta kaitannya dengan geometri aljabar.",
      },
      {
        name: "Aljabar Linear",
        detail:
          "Transformasi linear, teori matriks, nilai eigen, dan dekomposisi untuk ilmu data.",
      },
      {
        name: "Teori Bilangan Aljabar",
        detail:
          "Ekstensi lapangan, ring bilangan bulat aljabar, dan teori Galois.",
      },
    ],
  },
  {
    id: "pembelajaran",
    title: "Pembelajaran Matematika",
    description:
      "Pengembangan metodologi pengajaran, desain asesmen, dan integrasi perangkat komputasi dalam pendidikan matematika.",
    topics: [
      {
        name: "Didaktik Matematika",
        detail:
          "Kajian desain pembelajaran matematika konseptual untuk jenjang sekolah dan perguruan tinggi.",
      },
      {
        name: "Teknologi Pembelajaran",
        detail:
          "Pemanfaatan perangkat komputasi dan media interaktif dalam pengajaran matematika.",
      },
      {
        name: "Asesmen Matematika",
        detail:
          "Penyusunan instrumen evaluasi penalaran matematis dan pemecahan masalah.",
      },
      {
        name: "Kurikulum Matematika",
        detail:
          "Analisis dan pengembangan kurikulum matematika berbasis kompetensi.",
      },
      {
        name: "Pemecahan Masalah",
        detail:
          "Strategi heuristik dan pengembangan berpikir deduktif pada mahasiswa.",
      },
    ],
  },
  {
    id: "terapan",
    title: "Matematika Terapan",
    description:
      "Pemodelan fenomena nyata menggunakan persamaan diferensial, optimisasi, dan komputasi numerik.",
    topics: [
      {
        name: "Pemodelan Matematika",
        detail:
          "Formulasi model matematika untuk fenomena alam, epidemiologi, dan sosial.",
      },
      {
        name: "Optimisasi",
        detail:
          "Metode optimisasi linear dan nonlinear untuk pengambilan keputusan terukur.",
      },
      {
        name: "Data Science",
        detail:
          "Fondasi matematis untuk pemodelan statistik dan pembelajaran mesin.",
      },
      {
        name: "Komputasi Numerik",
        detail:
          "Algoritma aproksimasi numerik dan simulasi persamaan diferensial.",
      },
      {
        name: "Biomatematika",
        detail:
          "Analisis kestabilan sistem dinamik pada permasalahan biologi dan kesehatan.",
      },
    ],
  },
];

export default function RisetPage() {
  const featuredProjects = researchProjects.slice(0, 6);

  return (
    <>
      <PageHero
        title="Bidang Penelitian"
        subtitle="Empat pilar penelitian Laboratorium AAP ITS yang mencakup matematika murni, terapan, serta metodologi pembelajaran matematika."
      />
      <Breadcrumb items={[{ label: "Riset" }]} />

      <div className="bg-surface border-b border-line">
        <div className="container-custom py-4 flex flex-wrap gap-3 text-sm">
          {researchAreas.map((area) => (
            <a
              key={area.id}
              href={`#${area.id}`}
              className="px-3 py-1.5 rounded-md border border-line bg-canvas text-ink-muted hover:text-indigo-brand dark:hover:text-ice transition-colors"
            >
              {area.title}
            </a>
          ))}
        </div>
      </div>

      {researchAreas.map((area, index) => (
        <section
          key={area.id}
          id={area.id}
          className={`section-padding border-b border-line scroll-mt-24 ${
            index % 2 === 0 ? "bg-surface" : "bg-canvas"
          }`}
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="heading-2">{area.title}</h2>
                <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                  {area.description}
                </p>
              </div>
              <div className="lg:col-span-8">
                <div className="divide-y divide-line border-y border-line">
                  {area.topics.map((topic) => (
                    <div
                      key={topic.name}
                      className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <h3 className="sm:col-span-4 font-serif font-semibold text-base text-ink">
                        {topic.name}
                      </h3>
                      <p className="sm:col-span-8 text-sm text-ink-muted leading-relaxed">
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

      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="heading-2 mb-2">Proyek Penelitian Pilihan</h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Rekam jejak hibah penelitian unggulan yang dilaksanakan tim
                peneliti Lab AAP ITS.
              </p>
            </div>
            <Link
              href="/riset/proyek"
              className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
            >
              Semua proyek ({researchProjects.length})
            </Link>
          </div>

          <div className="grid md:grid-cols-2 border-t border-l border-line">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="p-6 border-r border-b border-line bg-canvas/50 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300 font-medium">
                    {project.category}
                  </span>
                  <span className="font-mono text-ink-muted tabular-nums">
                    {project.period}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {project.abstract}
                </p>
                <p className="text-xs text-ink-muted pt-1">
                  Ketua peneliti: <span className="text-ink">{project.pi}</span>{" "}
                  — Pendanaan: {project.funding}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-canvas">
        <div className="container-custom flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="heading-2">Kolaborasi Penelitian</h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Terbuka untuk joint research, pertukaran peneliti, dan
              co-supervision lintas universitas maupun industri.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/kontak" className="btn-primary">
              Hubungi Kami
            </Link>
            <Link href="/tim" className="btn-secondary">
              Direktori Tim
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
