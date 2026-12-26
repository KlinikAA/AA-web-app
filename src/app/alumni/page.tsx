"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { alumniData } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function AlumniPage() {
  const [filterDegree, setFilterDegree] = useState("Semua");
  const [filterYear, setFilterYear] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const years = [
    "Semua",
    ...Array.from(
      new Set(
        alumniData
          .map((a) => a.graduationYear.toString())
          .sort((a, b) => Number(b) - Number(a)),
      ),
    ),
  ];

  const degrees = ["Semua", "S2", "S3"];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return alumniData.filter((alumni) => {
      const matchDegree =
        filterDegree === "Semua" || alumni.degree === filterDegree;
      const matchYear =
        filterYear === "Semua" ||
        alumni.graduationYear.toString() === filterYear;
      const matchSearch =
        q === "" ||
        alumni.name.toLowerCase().includes(q) ||
        alumni.thesisTitle.toLowerCase().includes(q) ||
        (alumni.currentInstitution || "").toLowerCase().includes(q);
      return matchDegree && matchYear && matchSearch;
    });
  }, [filterDegree, filterYear, searchQuery]);

  const totalAlumni = alumniData.length;
  const s3Count = alumniData.filter((a) => a.degree === "S3").length;
  const s2Count = alumniData.filter((a) => a.degree === "S2").length;
  const academicCount = alumniData.filter(
    (a) =>
      a.currentPosition?.toLowerCase().includes("dosen") ||
      a.currentPosition?.toLowerCase().includes("research"),
  ).length;

  return (
    <>
      <PageHero
        title="Direktori Alumni"
        subtitle="Lulusan program S2 dan S3 Laboratorium AAP yang berkarya di perguruan tinggi, lembaga penelitian, maupun sektor industri."
      />
      <Breadcrumb items={[{ label: "Alumni" }]} />

      <section className="bg-surface border-b border-line">
        <div className="container-custom py-8">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Total Terdaftar", value: totalAlumni },
              { label: "Lulusan S3", value: s3Count },
              { label: "Lulusan S2", value: s2Count },
              { label: "Di Sektor Akademik", value: academicCount },
            ].map((stat) => (
              <div key={stat.label} className="border-l border-line pl-4">
                <dt className="text-xs text-ink-muted">{stat.label}</dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-indigo-brand dark:text-ice tabular-nums mt-1">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-padding bg-canvas">
        <div className="container-custom space-y-8">
          <div className="grid md:grid-cols-3 gap-3 bg-surface border border-line rounded-md p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, judul tesis, atau institusi..."
                className="w-full pl-9 pr-3 py-2 rounded-md border border-line bg-canvas text-ink placeholder:text-ink-muted text-sm outline-none focus:border-indigo-brand dark:focus:border-ice"
              />
            </div>

            <select
              value={filterDegree}
              onChange={(e) => setFilterDegree(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-line bg-canvas text-ink text-sm outline-none focus:border-indigo-brand dark:focus:border-ice"
            >
              {degrees.map((d) => (
                <option key={d} value={d}>
                  {d === "Semua" ? "Semua Jenjang" : `Program ${d}`}
                </option>
              ))}
            </select>

            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-line bg-canvas text-ink text-sm outline-none focus:border-indigo-brand dark:focus:border-ice"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === "Semua" ? "Semua Tahun Lulus" : `Tahun ${y}`}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs text-ink-muted tabular-nums">
            Menampilkan {filtered.length} dari {totalAlumni} alumni
          </p>

          <div className="bg-surface border border-line rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-subtle border-b border-line text-xs font-semibold text-ink">
                    <th className="py-3.5 px-5">Nama & Pembimbing</th>
                    <th className="py-3.5 px-4">Jenjang</th>
                    <th className="py-3.5 px-4">Tahun</th>
                    <th className="py-3.5 px-5 hidden lg:table-cell">
                      Judul Tesis / Disertasi
                    </th>
                    <th className="py-3.5 px-5 hidden md:table-cell">
                      Afiliasi Saat Ini
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {filtered.map((alumni) => (
                    <tr key={alumni.id} className="hover:bg-subtle/50">
                      <td className="py-4 px-5">
                        <p className="font-medium text-ink">{alumni.name}</p>
                        <p className="text-xs text-ink-muted mt-0.5">
                          Pembimbing: {alumni.supervisor}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                            alumni.degree === "S3"
                              ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                              : "bg-subtle text-ink-muted border border-line"
                          }`}
                        >
                          {alumni.degree}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-ink-muted tabular-nums">
                        {alumni.graduationYear}
                      </td>
                      <td className="py-4 px-5 hidden lg:table-cell text-ink-muted max-w-md">
                        {alumni.thesisTitle}
                      </td>
                      <td className="py-4 px-5 hidden md:table-cell">
                        {alumni.currentPosition && (
                          <div>
                            <p className="text-ink">{alumni.currentPosition}</p>
                            {alumni.currentInstitution && (
                              <p className="text-xs text-ink-muted">
                                {alumni.currentInstitution}
                              </p>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-sm text-ink-muted">
                Tidak ada data alumni yang sesuai dengan filter saat ini.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
