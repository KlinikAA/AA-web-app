import { notFound } from "next/navigation";
import Link from "next/link";
import { Mail, ExternalLink, ArrowLeft } from "lucide-react";
import {
  allMembers,
  getMemberBySlug,
  getMemberPublications,
  getMemberProjects,
  getMemberStudents,
} from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MemberAvatar from "@/components/ui/MemberAvatar";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) return { title: "Peneliti Tidak Ditemukan — Lab AAP ITS" };
  return {
    title: `${member.name} — Lab AAP ITS`,
    description: `${member.role} di Laboratorium AAP ITS. Bidang keahlian: ${member.specialization}.`,
  };
}

export default async function MemberDetailPage({ params }: Props) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);

  if (!member) notFound();

  const memberPublications = getMemberPublications(member);
  const memberProjects = getMemberProjects(member);
  const memberStudents = getMemberStudents(member);

  return (
    <>
      <section className="bg-surface border-b border-line py-12 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
            <MemberAvatar member={member} size="lg" />

            <div className="space-y-3 max-w-3xl">
              <p className="text-sm font-medium text-crimson dark:text-ice">
                {member.role}
              </p>
              <h1 className="heading-1">{member.name}</h1>
              <p className="text-base text-ink-muted">{member.education}</p>
              <p className="text-sm text-ink">
                <span className="text-ink-muted">Bidang keahlian:</span>{" "}
                {member.specialization}
              </p>

              <div className="flex flex-wrap gap-3 pt-2 text-sm">
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-canvas text-ink hover:border-indigo-brand dark:hover:border-ice transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {member.email}
                </a>
                {member.scholar && (
                  <a
                    href={member.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-canvas text-ink hover:border-indigo-brand dark:hover:border-ice transition-colors"
                  >
                    Google Scholar
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.scopus && (
                  <a
                    href={member.scopus}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-canvas text-ink hover:border-indigo-brand dark:hover:border-ice transition-colors"
                  >
                    Scopus
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.sinta && (
                  <a
                    href={member.sinta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-canvas text-ink hover:border-indigo-brand dark:hover:border-ice transition-colors"
                  >
                    SINTA
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.orcid && (
                  <a
                    href={member.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-canvas text-ink hover:border-indigo-brand dark:hover:border-ice transition-colors"
                  >
                    ORCID
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Breadcrumb
        items={[{ label: "Tim", href: "/tim" }, { label: member.name }]}
      />

      <section className="section-padding bg-canvas">
        <div className="container-custom space-y-14">
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="heading-2">
                Publikasi Terkait ({memberPublications.length})
              </h2>
              <Link
                href="/publikasi"
                className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
              >
                Arsip publikasi lengkap
              </Link>
            </div>

            {memberPublications.length === 0 ? (
              <p className="text-sm text-ink-muted py-6 border-y border-line">
                Belum ada entri publikasi terarsip pada sistem untuk peneliti
                ini.
              </p>
            ) : (
              <ol className="divide-y divide-line border-y border-line bg-surface px-5">
                {memberPublications.map((pub) => (
                  <li key={pub.id} className="py-5 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-medium text-ink tabular-nums">
                        {pub.year}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-medium ${
                          pub.type === "Q1"
                            ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                            : "bg-subtle text-ink-muted border border-line"
                        }`}
                      >
                        {pub.type}
                      </span>
                      <span className="text-ink-muted">{pub.category}</span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-ink-muted">
                      {pub.authors.join(", ")}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span className="italic text-ink">{pub.journal}</span>
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-indigo-brand dark:text-ice hover:underline underline-offset-4"
                      >
                        DOI: {pub.doi}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {memberProjects.length > 0 && (
            <div>
              <h2 className="heading-2 mb-6">
                Proyek Penelitian ({memberProjects.length})
              </h2>
              <div className="divide-y divide-line border-y border-line bg-surface px-5">
                {memberProjects.map((project) => (
                  <div key={project.id} className="py-5 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono text-ink-muted tabular-nums">
                        {project.period}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-medium ${
                          project.status === "Ongoing"
                            ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                            : "bg-subtle text-ink-muted border border-line"
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-ink-muted">
                        Pendanaan: {project.funding}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed max-w-[70ch]">
                      {project.abstract}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {memberStudents.length > 0 && (
            <div>
              <h2 className="heading-2 mb-6">
                Mahasiswa Bimbingan ({memberStudents.length})
              </h2>
              <div className="overflow-x-auto border border-line rounded-md bg-surface">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-subtle border-b border-line text-xs font-semibold text-ink">
                      <th className="px-5 py-3">Nama</th>
                      <th className="px-5 py-3">Jenjang</th>
                      <th className="px-5 py-3">Topik Penelitian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line text-sm">
                    {memberStudents.map((student) => (
                      <tr key={student.name}>
                        <td className="px-5 py-3 font-medium text-ink">
                          {student.name}
                        </td>
                        <td className="px-5 py-3 text-ink-muted">
                          {student.level}
                        </td>
                        <td className="px-5 py-3 text-ink-muted">
                          {student.topic}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="pt-4">
            <Link
              href="/tim"
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke direktori tim
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
