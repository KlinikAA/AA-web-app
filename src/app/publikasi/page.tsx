import { ExternalLink } from "lucide-react";
import { citationsSyncedAt, getPublicationStats } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";
import PublikasiContent from "@/components/publikasi/PublikasiContent";

export const metadata = {
  title: "Publikasi — Lab AAP ITS",
  description:
    "Arsip Publikasi Ilmiah Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

export default function PublikasiPage() {
  const stats = getPublicationStats();

  const summary = [
    { label: "Total Terarsip", value: stats.total },
    { label: "Jurnal Q1", value: stats.q1 },
    { label: "Jurnal Q2", value: stats.q2 },
    { label: "Tahun Terbaru", value: stats.latestYear },
  ];

  const externalProfiles = [
    {
      name: "Google Scholar",
      description: "Indeks sitasi dan profil peneliti Lab AAP",
      href: "https://scholar.google.com",
    },
    {
      name: "Scopus",
      description: "Daftar artikel terindeks jurnal internasional bereputasi",
      href: "https://www.scopus.com",
    },
    {
      name: "ORCID",
      description: "Identitas permanen peneliti dan sinkronisasi DOI otomatis",
      href: "https://orcid.org",
    },
  ];

  return (
    <>
      <PageHero
        title="Publikasi Ilmiah"
        subtitle="Arsip artikel jurnal dan prosiding konferensi tim peneliti Laboratorium AAP. Setiap entri dilengkapi tautan DOI dan ekspor sitasi BibTeX."
      />
      <Breadcrumb items={[{ label: "Publikasi" }]} />

      <section className="bg-surface border-b border-line">
        <div className="container-custom py-8">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {summary.map((item) => (
              <div key={item.label} className="border-l border-line pl-4">
                <dt className="text-xs text-ink-muted">{item.label}</dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-indigo-brand dark:text-ice tabular-nums mt-1">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          {citationsSyncedAt && (
            <p className="text-xs text-ink-muted mt-5 font-mono">
              Sinkronisasi DOI/ORCID terakhir:{" "}
              {new Date(citationsSyncedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
        </div>
      </section>

      <PublikasiContent />

      <section className="section-padding bg-canvas border-t border-line">
        <div className="container-custom">
          <h2 className="heading-2 mb-3">Indeks & Basis Data Akademik</h2>
          <p className="text-ink-muted text-sm sm:text-base mb-8 max-w-[65ch]">
            Telusuri rekam jejak publikasi lengkap peneliti Lab AAP melalui
            platform indeksasi ilmiah internasional.
          </p>
          <div className="grid md:grid-cols-3 border-t border-l border-line bg-surface">
            {externalProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 border-r border-b border-line hover:bg-subtle/60 transition-colors flex flex-col justify-between gap-4 group"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors mb-1.5">
                    {profile.name}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {profile.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson dark:text-ice">
                  Buka basis data
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
