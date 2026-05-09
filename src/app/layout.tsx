import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

export const metadata: Metadata = {
  title:
    "Lab AAP - Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika",
  description:
    "Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika - Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya",
  keywords: [
    "matematika",
    "analisis",
    "aljabar",
    "pembelajaran matematika",
    "ITS",
    "laboratorium",
    "riset",
  ],
  authors: [{ name: "Lab AAP ITS" }],
  openGraph: {
    title:
      "Lab AAP - Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika",
    description:
      "Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika - Departemen Matematika ITS",
    type: "website",
    locale: "id_ID",
  },
  icons: {
    icon: "/images/LogoAAP.svg",
    shortcut: "/images/LogoAAP.svg",
    apple: "/images/LogoAAP.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider>
          {/* Skip to content - accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-its-blue focus:text-white focus:px-6 focus:py-3 focus:rounded-lg focus:shadow-lg focus:outline-none"
          >
            Langsung ke konten utama
          </a>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
