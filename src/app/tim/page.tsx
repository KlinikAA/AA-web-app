import { Mail, ExternalLink, BookOpen, GraduationCap } from "lucide-react";
import Link from "next/link";
import { leadership, researchers, students } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";
import TimContent from "@/components/tim/TimContent";

export const metadata = {
  title: "Tim - Lab AAP ITS",
  description:
    "Tim Peneliti Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
};

export default function TimPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Tim Kami"
        title="Tim Peneliti Lab AAP"
        subtitle="Tim profesional dengan keahlian di berbagai bidang matematika yang berdedikasi untuk kemajuan ilmu pengetahuan."
      />
      <Breadcrumb items={[{ label: "Tim" }]} />

      {/* Interactive Tab Content */}
      <TimContent />

      {/* Join Us */}
      <section className="section-padding bg-its-blue">
        <div className="container-custom text-center">
          <GraduationCap className="h-16 w-16 mx-auto text-its-gold mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Bergabung dengan Kami
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-8">
            Kami selalu mencari mahasiswa berbakat dan berdedikasi untuk
            bergabung dalam tim penelitian kami. Hubungi kami untuk informasi
            lebih lanjut.
          </p>
          <Link
            href="/kontak"
            className="inline-flex items-center bg-white text-its-blue px-8 py-4 rounded-lg font-semibold hover:bg-its-gold hover:text-white transition-all"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </>
  );
}
