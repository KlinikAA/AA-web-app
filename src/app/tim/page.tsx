import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PageHero from "@/components/ui/PageHero";
import TimContent from "@/components/tim/TimContent";

export const metadata = {
  title: "Tim Peneliti — Lab AAP ITS",
  description:
    "Direktori Pimpinan, Dosen Peneliti, dan Mahasiswa Pascasarjana Laboratorium AAP ITS",
};

export default function TimPage() {
  return (
    <>
      <PageHero
        title="Tim Peneliti"
        subtitle="Pimpinan laboratorium, dosen peneliti, dan mahasiswa pascasarjana S2/S3 yang aktif di Laboratorium AAP. Pilih nama peneliti untuk membuka daftar publikasi dan bimbingan terkait."
      />
      <Breadcrumb items={[{ label: "Tim" }]} />

      <TimContent />

      <section className="section-padding bg-canvas border-t border-line">
        <div className="container-custom">
          <div className="max-w-2xl space-y-4">
            <h2 className="heading-2">Penerimaan Mahasiswa Riset & Kolaborasi</h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Mahasiswa S1, S2, dan S3 Departemen Matematika ITS maupun peneliti
              tamu yang berminat melakukan riset di bidang analisis, aljabar,
              atau pembelajaran matematika dapat menghubungi koordinator
              laboratorium.
            </p>
            <div className="pt-2">
              <Link href="/kontak" className="btn-primary inline-block">
                Hubungi Laboratorium
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
