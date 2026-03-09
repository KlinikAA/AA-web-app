import { Calendar, User, ArrowRight, Newspaper } from "lucide-react";
import Link from "next/link";
import { newsItems } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";
import BeritaContent from "@/components/berita/BeritaContent";

export const metadata = {
  title: "Berita - Lab AAP ITS",
  description:
    "Berita dan Kegiatan Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

export default function BeritaPage() {
  return (
    <>
      <PageHero
        title="Berita & Kegiatan"
        subtitle="Berita, kegiatan, dan informasi terkini dari Laboratorium AAP."
        icon={Newspaper}
      />

      <Breadcrumb items={[{ label: "Berita" }]} />

      <BeritaContent />
    </>
  );
}
