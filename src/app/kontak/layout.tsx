import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak - Lab AAP ITS",
  description:
    "Hubungi Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS. Alamat, telepon, email, dan formulir kontak.",
  openGraph: {
    title: "Kontak - Lab AAP ITS",
    description:
      "Hubungi Lab AAP Matematika ITS. Alamat, telepon, email, dan formulir kontak.",
  },
};

export default function KontakLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
