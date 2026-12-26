import Link from "next/link";

const researchAreas = [
  {
    title: "Analisis Matematika",
    description:
      "Kajian analisis real dan kompleks, analisis fungsional, ruang Hilbert dan Banach, teori operator, serta persamaan diferensial parsial.",
    topics: [
      "Analisis Real & Kompleks",
      "Analisis Fungsional",
      "Teori Operator",
      "PDE",
    ],
    href: "/riset#analisis",
  },
  {
    title: "Aljabar",
    description:
      "Penelitian struktur aljabar abstrak meliputi teori grup dan representasinya, teori ring dan modul, aljabar komutatif, serta aljabar linear lanjut.",
    topics: [
      "Teori Grup",
      "Teori Ring & Modul",
      "Aljabar Komutatif",
      "Aljabar Linear",
    ],
    href: "/riset#aljabar",
  },
  {
    title: "Pembelajaran Matematika",
    description:
      "Pengembangan didaktik matematika, instrumen asesmen, desain kurikulum, serta pemanfaatan teknologi komputasi dalam pengajaran.",
    topics: [
      "Didaktik Matematika",
      "Teknologi Pembelajaran",
      "Asesmen",
      "Kurikulum",
    ],
    href: "/riset#pembelajaran",
  },
  {
    title: "Matematika Terapan",
    description:
      "Pemodelan matematika untuk fenomena alam dan kesehatan masyarakat, optimisasi, metode numerik, serta analisis data ilmiah.",
    topics: ["Pemodelan Matematika", "Optimisasi", "Data Science", "Komputasi"],
    href: "/riset#terapan",
  },
];

export default function ResearchAreas() {
  return (
    <section className="section-padding bg-canvas border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="heading-2 mb-3">Bidang Penelitian</h2>
            <p className="text-ink-muted text-base leading-relaxed">
              Empat kelompok kajian utama yang menjadi fondasi riset fundamental
              maupun terapan di Laboratorium AAP.
            </p>
          </div>
          <Link
            href="/riset"
            className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4 shrink-0"
          >
            Lihat rincian bidang riset
          </Link>
        </div>

        <div className="grid md:grid-cols-2 border-t border-l border-line bg-surface">
          {researchAreas.map((area) => (
            <div
              key={area.title}
              className="p-6 sm:p-8 border-r border-b border-line flex flex-col justify-between gap-6"
            >
              <div>
                <h3 className="heading-3 mb-3">{area.title}</h3>
                <p className="text-ink-muted text-sm sm:text-base leading-relaxed mb-5 max-w-[60ch]">
                  {area.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {area.topics.map((topic) => (
                    <li
                      key={topic}
                      className="text-xs bg-subtle text-ink-muted border border-line px-2.5 py-1 rounded"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link
                  href={area.href}
                  className="text-sm font-medium text-crimson dark:text-ice hover:underline underline-offset-4"
                >
                  Topik dan kajian terkait
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
