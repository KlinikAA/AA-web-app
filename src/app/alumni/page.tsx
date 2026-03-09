"use client";

import { useState, useMemo } from "react";
import {
  GraduationCap,
  Briefcase,
  Building2,
  Search,
  MapPin,
  BookOpen,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";
import { alumniData } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AlumniPage() {
  const [filterDegree, setFilterDegree] = useState("Semua");
  const [filterYear, setFilterYear] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const years = [
    "Semua",
    ...new Set(
      alumniData
        .map((a) => a.graduationYear.toString())
        .sort((a, b) => Number(b) - Number(a)),
    ),
  ];

  const degrees = ["Semua", "S2", "S3"];

  const filtered = useMemo(() => {
    return alumniData.filter((alumni) => {
      const matchDegree =
        filterDegree === "Semua" || alumni.degree === filterDegree;
      const matchYear =
        filterYear === "Semua" ||
        alumni.graduationYear.toString() === filterYear;
      const matchSearch =
        alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.thesisTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (alumni.currentInstitution || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      return matchDegree && matchYear && matchSearch;
    });
  }, [filterDegree, filterYear, searchQuery]);

  // Stats
  const totalAlumni = alumniData.length;
  const s3Count = alumniData.filter((a) => a.degree === "S3").length;
  const s2Count = alumniData.filter((a) => a.degree === "S2").length;
  const institutionTypes = {
    akademik: alumniData.filter(
      (a) =>
        a.currentPosition?.toLowerCase().includes("dosen") ||
        a.currentPosition?.toLowerCase().includes("research"),
    ).length,
    industri: alumniData.filter(
      (a) =>
        a.currentPosition?.toLowerCase().includes("engineer") ||
        a.currentPosition?.toLowerCase().includes("scientist") ||
        a.currentPosition?.toLowerCase().includes("analyst") ||
        a.currentPosition?.toLowerCase().includes("statistician"),
    ).length,
  };

  return (
    <>
      <PageHero
        title="Alumni Lab AAP"
        subtitle="Alumni Lab AAP tersebar di berbagai institusi pendidikan, industri, dan lembaga penelitian di Indonesia dan luar negeri."
        icon={GraduationCap}
      />

      <section className="section-padding">
        <div className="container-custom">
          <Breadcrumb items={[{ label: "Alumni" }]} />

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              {
                icon: Users,
                label: "Total Alumni",
                value: totalAlumni,
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: Award,
                label: "Lulusan S3",
                value: s3Count,
                color: "bg-purple-50 text-purple-600",
              },
              {
                icon: GraduationCap,
                label: "Lulusan S2",
                value: s2Count,
                color: "bg-green-50 text-green-600",
              },
              {
                icon: TrendingUp,
                label: "Di Akademik",
                value: institutionTypes.akademik,
                color: "bg-amber-50 text-amber-600",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 rounded-xl p-5 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-10">
            <div className="grid md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari alumni, judul tesis, atau institusi..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-its-blue focus:ring-2 focus:ring-its-blue/20 outline-none text-sm"
                />
              </div>
              {/* Degree filter */}
              <select
                value={filterDegree}
                onChange={(e) => setFilterDegree(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-its-blue focus:ring-2 focus:ring-its-blue/20 outline-none text-sm bg-white"
              >
                {degrees.map((d) => (
                  <option key={d} value={d}>
                    {d === "Semua" ? "Semua Jenjang" : `Program ${d}`}
                  </option>
                ))}
              </select>
              {/* Year filter */}
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-its-blue focus:ring-2 focus:ring-its-blue/20 outline-none text-sm bg-white"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y === "Semua" ? "Semua Tahun" : `Tahun ${y}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-3 text-sm text-gray-500">
              Menampilkan {filtered.length} dari {totalAlumni} alumni
            </div>
          </div>

          {/* Alumni Table */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-its-blue text-white">
                    <th className="text-left py-4 px-6 font-semibold text-sm">
                      Nama
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-sm">
                      Jenjang
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-sm">
                      Tahun
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-sm hidden lg:table-cell">
                      Judul Tesis/Disertasi
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-sm hidden md:table-cell">
                      Posisi Saat Ini
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((alumni, index) => (
                    <tr
                      key={alumni.id}
                      className={`border-b border-gray-50 hover:bg-blue-50/50 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div>
                          <div className="font-medium text-gray-900">
                            {alumni.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            Pembimbing: {alumni.supervisor}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            alumni.degree === "S3"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {alumni.degree}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center text-gray-700 text-sm">
                        {alumni.graduationYear}
                      </td>
                      <td className="py-4 px-6 hidden lg:table-cell">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {alumni.thesisTitle}
                        </p>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        {alumni.currentPosition && (
                          <div className="text-sm">
                            <div className="flex items-center gap-1 text-gray-700">
                              <Briefcase className="w-3 h-3 flex-shrink-0" />
                              {alumni.currentPosition}
                            </div>
                            {alumni.currentInstitution && (
                              <div className="flex items-center gap-1 text-gray-500 mt-0.5">
                                <Building2 className="w-3 h-3 flex-shrink-0" />
                                {alumni.currentInstitution}
                              </div>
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
              <div className="text-center py-16">
                <GraduationCap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Tidak ada alumni ditemukan
                </h3>
                <p className="text-gray-500">Coba ubah filter pencarian.</p>
              </div>
            )}
          </div>

          {/* Career Distribution */}
          <div className="mt-16">
            <SectionHeader
              badge="Karir Alumni"
              title="Distribusi Karir Alumni"
              subtitle="Alumni Lab AAP berkarir di berbagai sektor"
            />

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: BookOpen,
                  title: "Akademik & Pendidikan",
                  description:
                    "Dosen di berbagai perguruan tinggi negeri dan swasta di Indonesia.",
                  examples: ["UNAIR", "UB", "UNESA", "STKIP PGRI"],
                  color: "border-blue-200 bg-blue-50/50",
                },
                {
                  icon: Briefcase,
                  title: "Industri & Teknologi",
                  description:
                    "Data Scientist, ML Engineer, dan Quantitative Analyst di perusahaan tech.",
                  examples: ["Tokopedia", "Gojek", "Bank Mandiri"],
                  color: "border-green-200 bg-green-50/50",
                },
                {
                  icon: Building2,
                  title: "Lembaga Penelitian",
                  description:
                    "Peneliti di lembaga riset pemerintah dan swasta.",
                  examples: ["BRIN", "BPS", "LIPI"],
                  color: "border-purple-200 bg-purple-50/50",
                },
              ].map((sector, i) => (
                <div
                  key={i}
                  className={`border rounded-2xl p-6 ${sector.color}`}
                >
                  <sector.icon className="w-10 h-10 text-its-blue mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {sector.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sector.examples.map((ex) => (
                      <span
                        key={ex}
                        className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 border border-gray-200"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
