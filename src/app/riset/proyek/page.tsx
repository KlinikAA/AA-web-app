import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";
import ProyekContent from "@/components/riset/ProyekContent";

export const metadata = {
  title: "Proyek Penelitian — Lab AAP ITS",
  description:
    "Daftar Proyek Penelitian Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

export default function ProyekPage() {
  return (
    <>
      <PageHero
        title="Proyek Penelitian"
        subtitle="Daftar hibah dan proyek penelitian yang sedang berlangsung maupun telah diselesaikan oleh tim Laboratorium AAP."
      />
      <Breadcrumb
        items={[{ label: "Riset", href: "/riset" }, { label: "Proyek" }]}
      />

      <ProyekContent />

      <section className="py-10 bg-canvas border-t border-line">
        <div className="container-custom flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/riset"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Bidang Riset
          </Link>
          <Link
            href="/publikasi"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
          >
            Lihat Arsip Publikasi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
