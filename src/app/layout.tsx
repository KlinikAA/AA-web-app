import type { Metadata } from "next";
import { Source_Serif_4, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Lab AAP — Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
  description:
    "Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika — Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya",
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
      "Lab AAP — Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS",
    description:
      "Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika — Departemen Matematika ITS",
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
    <html
      lang="id"
      suppressHydrationWarning
      className={`${sourceSerif.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased bg-canvas text-ink transition-colors duration-200">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-indigo-brand focus:text-white focus:px-5 focus:py-2.5 focus:rounded-md focus:outline-none"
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
