import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alumni - Lab AAP ITS",
  description:
    "Data alumni Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS dari berbagai angkatan.",
  openGraph: {
    title: "Alumni - Lab AAP ITS",
    description: "Data alumni Lab AAP Matematika ITS dari berbagai angkatan.",
  },
};

export default function AlumniLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
