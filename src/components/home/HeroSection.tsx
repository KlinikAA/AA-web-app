import Link from "next/link";
import Image from "next/image";
import {
  allMembers,
  publications,
  researchProjects,
  students,
} from "@/lib/data";

export default function HeroSection() {
  const ongoingProjectsCount = researchProjects.filter(
    (project) => project.status === "Ongoing",
  ).length;

  const summaryItems = [
    { label: "Peneliti & Dosen", value: allMembers.length },
    { label: "Publikasi Terarsip", value: publications.length },
    { label: "Proyek Aktif", value: ongoingProjectsCount },
    { label: "Mahasiswa S2 & S3", value: students.length },
  ];

  return (
    <section className="bg-surface border-b border-line">
      <div className="container-custom py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/LogoAAP.svg"
                alt="Logo Laboratorium AAP ITS"
                width={44}
                height={44}
                className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
                priority
              />
              <div className="h-7 w-px bg-line" aria-hidden="true" />
              <p className="text-sm text-ink-muted">
                Departemen Matematika, ITS Surabaya
              </p>
            </div>

            <h1 className="heading-1 max-w-3xl">
              Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-[65ch]">
              Kelompok riset di Departemen Matematika Institut Teknologi Sepuluh
              Nopember yang mengkaji teori operator, struktur aljabar modern,
              pemodelan matematika terapan, serta metodologi pembelajaran
              matematika.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/publikasi" className="btn-primary">
                Telusuri Publikasi
              </Link>
              <Link href="/riset" className="btn-secondary">
                Bidang Riset
              </Link>
              <Link
                href="/tim"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
              >
                Direktori Peneliti
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-line pt-8 lg:pt-0 lg:pl-8">
            <h2 className="font-serif text-base font-semibold text-ink mb-5">
              Ringkasan Direktori Lab
            </h2>
            <dl className="divide-y divide-line border-y border-line">
              {summaryItems.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-sm text-ink-muted">{item.label}</dt>
                  <dd className="font-serif text-2xl font-semibold text-indigo-brand dark:text-ice tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-ink-muted mt-4 leading-relaxed">
              Gedung F Lt. 2, Kampus ITS Sukolilo, Surabaya. Terbuka untuk
              kolaborasi riset, bimbingan pascasarjana, dan kuliah tamu.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
