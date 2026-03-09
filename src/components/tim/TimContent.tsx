"use client";

import { useState } from "react";
import {
  Mail,
  ExternalLink,
  BookOpen,
  Search,
  Users,
  GraduationCap,
  Award,
} from "lucide-react";
import { leadership, researchers, students, type TeamMember } from "@/lib/data";

const tabs = [
  {
    id: "leadership",
    label: "Pimpinan",
    icon: Award,
    count: leadership.length,
  },
  {
    id: "researchers",
    label: "Peneliti",
    icon: Users,
    count: researchers.length,
  },
  {
    id: "students",
    label: "Mahasiswa",
    icon: GraduationCap,
    count: students.length,
  },
];

function ResearcherCard({ person }: { person: TeamMember }) {
  return (
    <div className="card p-6 text-center hover:-translate-y-2 transition-transform duration-300">
      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-its-blue to-its-lightblue flex items-center justify-center">
        <span className="text-3xl font-bold text-white">
          {person.name.charAt(0)}
        </span>
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
        {person.name}
      </h3>
      <p className="text-its-blue text-sm font-medium mb-2">{person.role}</p>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        {person.specialization}
      </p>
      <p className="text-gray-500 dark:text-gray-400 text-xs mb-4">
        {person.education}
      </p>
      <div className="flex justify-center gap-3">
        <a
          href={`mailto:${person.email}`}
          className="w-10 h-10 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-its-blue hover:text-white transition-colors"
          aria-label={`Email ${person.name}`}
        >
          <Mail className="h-5 w-5" />
        </a>
        {person.scholar && (
          <a
            href={person.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-its-blue hover:text-white transition-colors"
            aria-label={`Google Scholar ${person.name}`}
          >
            <BookOpen className="h-5 w-5" />
          </a>
        )}
      </div>
    </div>
  );
}

export default function TimContent() {
  const [activeTab, setActiveTab] = useState("leadership");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResearchers = researchers.filter(
    (p) =>
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.specialization.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      {/* Tab Navigation */}
      <section className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 sticky top-16 z-30">
        <div className="container-custom">
          <div className="flex overflow-x-auto gap-1 py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-its-blue text-white shadow-md"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    activeTab === tab.id
                      ? "bg-white/20"
                      : "bg-gray-200 dark:bg-gray-700"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Tab */}
      {activeTab === "leadership" && (
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="heading-2 mb-4">Pimpinan Laboratorium</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                Kepemimpinan yang berpengalaman dalam riset dan akademik.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {leadership.map((person, index) => (
                <div key={index} className="card overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-its-blue to-its-lightblue flex items-center justify-center">
                    <span className="text-8xl font-bold text-white/30">
                      {person.name.charAt(0)}
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {person.name}
                    </h3>
                    <p className="text-its-blue font-medium mb-4">
                      {person.role}
                    </p>

                    <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 mb-6">
                      <p>
                        <strong>Bidang:</strong> {person.specialization}
                      </p>
                      <p>
                        <strong>Pendidikan:</strong> {person.education}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-its-blue">
                          {person.publications}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Publikasi
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-its-blue">
                          {person.hIndex}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          h-Index
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={`mailto:${person.email}`}
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2 rounded-lg hover:bg-its-blue hover:text-white transition-colors text-sm"
                      >
                        <Mail className="h-4 w-4" />
                        Email
                      </a>
                      <a
                        href={person.scholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2 rounded-lg hover:bg-its-blue hover:text-white transition-colors text-sm"
                      >
                        <BookOpen className="h-4 w-4" />
                        Scholar
                      </a>
                      <a
                        href={person.scopus}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2 rounded-lg hover:bg-its-blue hover:text-white transition-colors text-sm"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Scopus
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Researchers Tab */}
      {activeTab === "researchers" && (
        <section className="section-padding bg-gray-50 dark:bg-gray-800">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Peneliti</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                Tim peneliti dengan berbagai keahlian di bidang matematika.
              </p>
              {/* Search */}
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari peneliti..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-its-blue focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {filteredResearchers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  Tidak ada peneliti yang cocok dengan pencarian.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResearchers.map((person, index) => (
                  <ResearcherCard key={index} person={person} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Students Tab */}
      {activeTab === "students" && (
        <section className="section-padding bg-white dark:bg-gray-900">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="heading-2 mb-4">Mahasiswa Bimbingan</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                Mahasiswa S2 dan S3 yang sedang menempuh studi di Lab AAP.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Card view for mobile, table for desktop */}
              <div className="hidden md:block card overflow-hidden">
                <table className="w-full">
                  <thead className="bg-its-blue text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Nama
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Jenjang
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Topik Penelitian
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Pembimbing
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {students.map((student, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-medium">
                          {student.name}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 text-xs rounded-full ${
                              student.level === "S3"
                                ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                                : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                            }`}
                          >
                            {student.level}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                          {student.topic}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                          {student.supervisor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile card view */}
              <div className="md:hidden space-y-4">
                {students.map((student, index) => (
                  <div key={index} className="card p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {student.name}
                      </h3>
                      <span
                        className={`px-3 py-1 text-xs rounded-full ${
                          student.level === "S3"
                            ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                        }`}
                      >
                        {student.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      <span className="font-medium">Topik:</span>{" "}
                      {student.topic}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium">Pembimbing:</span>{" "}
                      {student.supervisor}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
