"use client";

import { useState } from "react";
import {
  Download,
  FileText,
  File,
  Calendar,
  Search,
  ExternalLink,
  FolderOpen,
  HardDrive,
} from "lucide-react";
import { downloadItems } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SearchFilter from "@/components/ui/SearchFilter";

const fileTypeIcons: Record<string, string> = {
  PDF: "📄",
  ZIP: "📦",
  DOCX: "📝",
};

const fileTypeColors: Record<string, string> = {
  PDF: "bg-red-100 text-red-700",
  ZIP: "bg-purple-100 text-purple-700",
  DOCX: "bg-blue-100 text-blue-700",
};

export default function DownloadPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "Semua",
    ...new Set(downloadItems.map((item) => item.category)),
  ];

  const filtered = downloadItems.filter((item) => {
    const matchCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Group by category
  const grouped = filtered.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, typeof downloadItems>,
  );

  return (
    <>
      <PageHero
        title="Pusat Download"
        subtitle="Download template, formulir, panduan, modul, dan dokumen penting lainnya."
        icon={FolderOpen}
      />

      <section className="section-padding">
        <div className="container-custom">
          <Breadcrumb items={[{ label: "Download" }]} />

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              {
                icon: FileText,
                label: "Total Dokumen",
                value: downloadItems.length,
              },
              {
                icon: FolderOpen,
                label: "Kategori",
                value: new Set(downloadItems.map((d) => d.category)).size,
              },
              {
                icon: HardDrive,
                label: "Format",
                value: new Set(downloadItems.map((d) => d.fileType)).size,
              },
              {
                icon: Download,
                label: "Terbaru",
                value: downloadItems.filter((d) => d.date.includes("2026"))
                  .length,
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 rounded-xl p-4 text-center"
              >
                <stat.icon className="w-6 h-6 text-its-blue mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Search & Filter */}
          <SearchFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            placeholder="Cari dokumen..."
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Results */}
          <div className="mt-10 space-y-10">
            {activeCategory === "Semua" ? (
              Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-its-blue" />
                    {category}
                    <span className="text-sm font-normal text-gray-400">
                      ({items.length})
                    </span>
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {items.map((item) => (
                      <DownloadCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {filtered.map((item) => (
                  <DownloadCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <File className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Tidak ada dokumen ditemukan
              </h3>
              <p className="text-gray-500">
                Coba ubah filter atau kata kunci pencarian.
              </p>
            </div>
          )}

          {/* Notice */}
          <div className="mt-12 bg-blue-50 border border-blue-100 rounded-xl p-6">
            <h4 className="font-semibold text-blue-800 mb-2">
              📋 Catatan Penting
            </h4>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>
                • Semua dokumen hanya untuk keperluan akademik di lingkungan
                ITS.
              </li>
              <li>
                • Template sesuai standar terbaru Departemen Matematika ITS.
              </li>
              <li>
                • Untuk pertanyaan, hubungi admin Lab AAP melalui halaman{" "}
                <a href="/kontak" className="underline font-medium">
                  Kontak
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function DownloadCard({ item }: { item: (typeof downloadItems)[number] }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow group">
      <div className="flex gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center text-2xl">
          {fileTypeIcons[item.fileType] || "📄"}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 group-hover:text-its-blue transition-colors mb-1">
            {item.title}
          </h4>
          <p className="text-gray-500 text-sm line-clamp-2 mb-3">
            {item.description}
          </p>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span
              className={`px-2 py-0.5 rounded font-medium ${
                fileTypeColors[item.fileType] || "bg-gray-100 text-gray-600"
              }`}
            >
              {item.fileType}
            </span>
            <span>{item.fileSize}</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {item.date}
            </span>
          </div>
        </div>
        <a
          href={item.url}
          className="flex-shrink-0 self-center w-10 h-10 rounded-lg bg-its-blue/10 text-its-blue flex items-center justify-center hover:bg-its-blue hover:text-white transition-colors"
          title="Download"
        >
          <Download className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
