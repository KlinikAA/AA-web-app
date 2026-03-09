import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri - Lab AAP ITS",
  description:
    "Galeri foto kegiatan Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS.",
  openGraph: {
    title: "Galeri - Lab AAP ITS",
    description: "Galeri foto kegiatan Lab AAP Matematika ITS.",
  },
};

export default function GaleriLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
