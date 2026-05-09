import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

const quickLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/tentang" },
  { name: "Bidang Riset", href: "/riset" },
  { name: "Tim Peneliti", href: "/tim" },
  { name: "Publikasi", href: "/publikasi" },
  { name: "Berita & Kegiatan", href: "/berita" },
  { name: "Galeri", href: "/galeri" },
  { name: "Download", href: "/download" },
  { name: "Alumni", href: "/alumni" },
  { name: "Kontak", href: "/kontak" },
];

const researchAreas = [
  { name: "Analisis Matematika", href: "/riset#analisis" },
  { name: "Aljabar", href: "/riset#aljabar" },
  { name: "Pembelajaran Matematika", href: "/riset#pembelajaran" },
  { name: "Matematika Terapan", href: "/riset#terapan" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-its-blue text-white">
      {/* Main footer */}
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1.5">
                <Image
                  src="/images/Logo SVG.svg"
                  alt="Logo Lab AAP"
                  width={36}
                  height={36}
                  className="w-full h-full"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg">Lab AAP</h3>
                <p className="text-sm text-blue-200">Matematika ITS</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika adalah
              pusat riset dan pengembangan ilmu matematika di Departemen
              Matematika ITS yang berfokus pada penelitian fundamental dan
              terapan.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-its-gold transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-its-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Research Areas */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Bidang Riset</h4>
            <ul className="space-y-3">
              {researchAreas.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="text-blue-200 hover:text-its-gold transition-colors text-sm"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-its-gold flex-shrink-0 mt-0.5" />
                <span className="text-blue-200 text-sm">
                  Departemen Matematika, FMKSD
                  <br />
                  Institut Teknologi Sepuluh Nopember
                  <br />
                  Kampus ITS Sukolilo, Surabaya 60111
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-its-gold flex-shrink-0" />
                <a
                  href="tel:+62315943351"
                  className="text-blue-200 hover:text-its-gold transition-colors text-sm"
                >
                  +62 31 5943351
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-its-gold flex-shrink-0" />
                <a
                  href="mailto:labaap@its.ac.id"
                  className="text-blue-200 hover:text-its-gold transition-colors text-sm"
                >
                  labaap@its.ac.id
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-blue-300 text-sm">
              © {new Date().getFullYear()} Laboratorium AAP - Departemen
              Matematika ITS. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link
                href="/privacy"
                className="text-blue-300 hover:text-its-gold transition-colors"
              >
                Kebijakan Privasi
              </Link>
              <Link
                href="/terms"
                className="text-blue-300 hover:text-its-gold transition-colors"
              >
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
