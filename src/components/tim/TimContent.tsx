"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ExternalLink, Search } from "lucide-react";
import {
  allMembers,
  leadership,
  researchers,
  students,
  getMemberPublications,
  type TeamMember,
} from "@/lib/data";
import MemberAvatar from "@/components/ui/MemberAvatar";

const tabs = [
  { id: "all", label: "Semua Dosen", count: allMembers.length },
  { id: "leadership", label: "Pimpinan", count: leadership.length },
  { id: "researchers", label: "Peneliti", count: researchers.length },
  { id: "students", label: "Mahasiswa S2 & S3", count: students.length },
];

function MemberCell({ person }: { person: TeamMember }) {
  const pubCount = getMemberPublications(person).length;

  return (
    <div className="p-6 border-r border-b border-line bg-surface flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <MemberAvatar member={person} size="md" />
          <div className="min-w-0">
            <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
              <Link
                href={`/tim/${person.slug}`}
                className="hover:text-indigo-brand dark:hover:text-ice transition-colors"
              >
                {person.name}
              </Link>
            </h3>
            <p className="text-xs font-medium text-crimson dark:text-ice mt-0.5">
              {person.role}
            </p>
          </div>
        </div>

        <dl className="space-y-1.5 text-sm">
          <div>
            <dt className="text-xs text-ink-muted">Bidang Keahlian</dt>
            <dd className="text-ink">{person.specialization}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Pendidikan</dt>
            <dd className="text-ink-muted text-xs">{person.education}</dd>
          </div>
        </dl>
      </div>

      <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          href={`/tim/${person.slug}`}
          className="font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
        >
          Profil & publikasi ({pubCount})
        </Link>
        <div className="flex items-center gap-3 text-ink-muted">
          <a
            href={`mailto:${person.email}`}
            className="hover:text-ink transition-colors inline-flex items-center gap-1"
            aria-label={`Email ${person.name}`}
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
          {person.scholar && (
            <a
              href={person.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors inline-flex items-center gap-1"
              aria-label={`Scholar ${person.name}`}
            >
              Scholar
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TimContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filterList = (list: TeamMember[]) =>
    list.filter(
      (p) =>
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.specialization.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  const filteredAll = filterList(allMembers);
  const filteredResearchers = filterList(researchers);

  return (
    <>
      <section className="bg-surface border-b border-line sticky top-16 sm:top-[4.5rem] z-30">
        <div className="container-custom">
          <div className="flex overflow-x-auto gap-6">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-2 ${
                    active
                      ? "border-crimson text-ink dark:border-ice"
                      : "border-transparent text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-xs font-mono text-ink-muted tabular-nums">
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {activeTab === "all" && (
        <section className="section-padding bg-surface">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <h2 className="heading-2 mb-2">Dosen & Peneliti Lab AAP</h2>
                <p className="text-sm sm:text-base text-ink-muted">
                  Seluruh dosen aktif Laboratorium Analisis, Aljabar, dan
                  Pembelajaran Matematika Departemen Matematika ITS.
                </p>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                <input
                  type="text"
                  placeholder="Cari nama atau keahlian..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-line bg-canvas text-ink placeholder:text-ink-muted rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
                />
              </div>
            </div>

            {filteredAll.length === 0 ? (
              <div className="py-12 border-y border-line text-center text-sm text-ink-muted">
                Tidak ada dosen yang cocok dengan pencarian tersebut.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
                {filteredAll.map((person) => (
                  <MemberCell key={person.slug} person={person} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === "leadership" && (
        <section className="section-padding bg-surface">
          <div className="container-custom">
            <div className="max-w-2xl mb-10">
              <h2 className="heading-2 mb-2">Pimpinan Laboratorium</h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Penanggung jawab kegiatan riset, pengelolaan fasilitas, dan
                kerja sama akademik Laboratorium AAP.
              </p>
            </div>

            <div className="grid md:grid-cols-2 border-t border-l border-line">
              {leadership.map((person) => (
                <MemberCell key={person.slug} person={person} />
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === "researchers" && (
        <section className="section-padding bg-surface">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <h2 className="heading-2 mb-2">Dosen & Peneliti</h2>
                <p className="text-sm sm:text-base text-ink-muted">
                  Anggota peneliti aktif pada bidang analisis, aljabar,
                  pembelajaran matematika, dan matematika terapan.
                </p>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                <input
                  type="text"
                  placeholder="Cari nama atau keahlian..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-line bg-canvas text-ink placeholder:text-ink-muted rounded-md focus:border-indigo-brand dark:focus:border-ice outline-none"
                />
              </div>
            </div>

            {filteredResearchers.length === 0 ? (
              <div className="py-12 border-y border-line text-center text-sm text-ink-muted">
                Tidak ada peneliti yang cocok dengan pencarian tersebut.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
                {filteredResearchers.map((person) => (
                  <MemberCell key={person.slug} person={person} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === "students" && (
        <section className="section-padding bg-surface">
          <div className="container-custom">
            <div className="max-w-2xl mb-10">
              <h2 className="heading-2 mb-2">Mahasiswa Bimbingan S2 & S3</h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Mahasiswa program magister dan doktor yang sedang menyusun tesis
                atau disertasi di Laboratorium AAP.
              </p>
            </div>

            <div className="overflow-x-auto border border-line rounded-md">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-subtle border-b border-line text-xs font-semibold text-ink">
                    <th className="px-5 py-3.5">Nama</th>
                    <th className="px-5 py-3.5">Jenjang</th>
                    <th className="px-5 py-3.5">Topik Penelitian</th>
                    <th className="px-5 py-3.5">Pembimbing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {students.map((student) => (
                    <tr key={student.name} className="hover:bg-subtle/50">
                      <td className="px-5 py-3.5 font-medium text-ink">
                        {student.name}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2 py-0.5 text-xs rounded font-medium ${
                            student.level === "S3"
                              ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                              : "bg-subtle text-ink-muted border border-line"
                          }`}
                        >
                          {student.level}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-ink-muted">
                        {student.topic}
                      </td>
                      <td className="px-5 py-3.5 text-ink-muted">
                        {student.supervisor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
