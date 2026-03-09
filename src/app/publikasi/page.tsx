import {
  FileText,
  ExternalLink,
  Download,
  Calendar,
  User,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { publications } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";
import PublikasiContent from "@/components/publikasi/PublikasiContent";

export const metadata = {
  title: "Publikasi - Lab AAP ITS",
  description:
    "Publikasi Ilmiah Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

const stats = [
  { label: "Total Publikasi", value: 50 },
  { label: "Jurnal Q1", value: 25 },
  { label: "Jurnal Q2", value: 20 },
  { label: "Konferensi", value: 30 },
];

export default function PublikasiPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Publikasi"
        title="Publikasi Ilmiah"
        subtitle="Karya ilmiah tim peneliti Lab AAP yang dipublikasikan di jurnal nasional dan internasional bereputasi."
      />
      <Breadcrumb items={[{ label: "Publikasi" }]} />

      {/* Stats */}
      <section className="py-12 bg-white dark:bg-gray-900 border-b dark:border-gray-700">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-3xl font-bold text-its-blue mb-1">
                  {stat.value}+
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client-side interactive filters + publication list */}
      <PublikasiContent />

      {/* External Links */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Profil Publikasi</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Kunjungi profil publikasi tim kami di platform akademik.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <a
              href="https://scholar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card p-8 text-center hover:-translate-y-2 transition-transform duration-300 group"
            >
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-its-blue group-hover:text-its-lightblue transition-colors" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Google Scholar
              </h3>
            </a>
            <a
              href="https://scopus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card p-8 text-center hover:-translate-y-2 transition-transform duration-300 group"
            >
              <ExternalLink className="h-12 w-12 mx-auto mb-4 text-its-blue group-hover:text-its-lightblue transition-colors" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Scopus
              </h3>
            </a>
            <a
              href="https://orcid.org"
              target="_blank"
              rel="noopener noreferrer"
              className="card p-8 text-center hover:-translate-y-2 transition-transform duration-300 group"
            >
              <User className="h-12 w-12 mx-auto mb-4 text-its-blue group-hover:text-its-lightblue transition-colors" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                ORCID
              </h3>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
