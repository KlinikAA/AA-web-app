import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download - Lab AAP ITS",
  description:
    "Download dokumen, formulir, dan materi terkait Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS.",
  openGraph: {
    title: "Download - Lab AAP ITS",
    description:
      "Download dokumen, formulir, dan materi terkait Lab AAP Matematika ITS.",
  },
};

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
