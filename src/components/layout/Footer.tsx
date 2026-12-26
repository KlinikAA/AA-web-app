import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const primaryLinks = [
  { name: "Profil Laboratorium", href: "/tentang" },
  { name: "Bidang Riset", href: "/riset" },
  { name: "Proyek Penelitian", href: "/riset/proyek" },
  { name: "Tim Peneliti", href: "/tim" },
  { name: "Publikasi Ilmiah", href: "/publikasi" },
];

const academicLinks = [
  { name: "Berita & Kegiatan", href: "/berita" },
  { name: "Galeri Kegiatan", href: "/galeri" },
  { name: "Dokumen & Template", href: "/download" },
  { name: "Direktori Alumni", href: "/alumni" },
  { name: "Kontak & Lokasi", href: "/kontak" },
];

export default function Footer() {
  return (
    <footer className="bg-indigo-deep text-white border-t-2 border-crimson">
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white rounded-md flex items-center justify-center p-1.5 shrink-0">
                <Image
                  src="/images/LogoAAP.svg"
                  alt="Logo Lab AAP"
                  width={36}
                  height={36}
                  className="w-full h-full"
                />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-lg leading-tight">
                  Laboratorium AAP
                </h3>
                <p className="text-xs text-ice">
                  Departemen Matematika — ITS Surabaya
                </p>
              </div>
            </div>
            <p className="text-white/75 text-sm leading-relaxed max-w-md">
              Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika
              bernaung di bawah Departemen Matematika, Fakultas Sains dan
              Analitika Data / FMKSD, Institut Teknologi Sepuluh Nopember.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif font-semibold text-sm text-white mb-4">
              Laboratorium
            </h4>
            <ul className="space-y-2.5">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-ice transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif font-semibold text-sm text-white mb-4">
              Akademik
            </h4>
            <ul className="space-y-2.5">
              {academicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-ice transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif font-semibold text-sm text-white mb-4">
              Alamat & Kontak
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-ice shrink-0 mt-1" />
                <span>
                  Gedung F Lt. 2, Departemen Matematika
                  <br />
                  Kampus ITS Sukolilo, Surabaya 60111
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-ice shrink-0" />
                <a
                  href="tel:+62315943351"
                  className="hover:text-ice transition-colors tabular-nums"
                >
                  +62 31 5943351
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-ice shrink-0" />
                <a
                  href="mailto:labaap@its.ac.id"
                  className="hover:text-ice transition-colors"
                >
                  labaap@its.ac.id
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} Laboratorium Analisis, Aljabar, dan
            Pembelajaran Matematika — ITS Surabaya.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/tentang"
              className="hover:text-ice transition-colors"
            >
              Profil Lab
            </Link>
            <Link
              href="/publikasi"
              className="hover:text-ice transition-colors"
            >
              Arsip Publikasi
            </Link>
            <Link
              href="/kontak"
              className="hover:text-ice transition-colors"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
