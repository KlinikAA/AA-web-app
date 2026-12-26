# Design System — Lab AAP ITS

## Surface Identity

Website resmi Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab AAP), Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya.

Mode permukaan: **Read + Institutional Directory**. Pengunjung utamanya adalah dosen, peneliti kolaborator, calon mahasiswa S2/S3, dan mahasiswa Matematika ITS yang mencari bidang riset, daftar publikasi terverifikasi, profil anggota, dan agenda seminar.

## Palette (Derived from `public/images/LogoAAP.svg`)

Seluruh palet ditarik langsung dari warna resmi logo Lab AAP dan permukaan kertas arsip akademik—menggantikan biru SaaS generik, kuning-emas, dan gradien ungu.

| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8F9FB` | `#0F131E` | Latar utama bergaya kertas arsip matematika |
| `--bg-surface` | `#FFFFFF` | `#161B2B` | Permukaan panel, baris daftar, dan input |
| `--bg-subtle` | `#EEF2F7` | `#1D2438` | Permukaan sekunder, header tabel, dan tag netral |
| `--ink-primary` | `#141829` | `#EEF2F8` | Teks utama dan judul (kontras > 14:1) |
| `--ink-secondary` | `#4A5268` | `#A4AEC4` | Teks deskripsi, abstrak, dan metadata sekunder |
| `--brand-indigo` | `#2E2966` | `#A5B4FC` | Warna institusional utama (berakar dari `#383277` pada logo) |
| `--brand-indigo-strong` | `#231F52` | `#C7D2FE` | Hover state & blok permukaan gelap formal |
| `--brand-crimson` | `#B81D2B` | `#F06472` | Aksen tunggal untuk fokus aktif, lencana Q1, dan garis penanda (berakar dari `#AB1F23` / `#E21E34` pada logo) |
| `--brand-ice` | `#96D2F3` | `#96D2F3` | Sorotan halus pada permukaan gelap indigo (berakar dari orbit logo) |
| `--border-subtle` | `#DCE1EC` | `#28314A` | Garis pemisah struktural 1px |

## Typography

Memakai `next/font/google` (self-hosted oleh Next.js, bebas dari `Inter`, `Roboto`, `Geist`, `Plus Jakarta Sans`, `Space Grotesk`, dan `Fraunces`):

- **Display & Headings (`--font-serif`):** `Source Serif 4` — bobot 500–700, tracking `-0.02em` sampai `-0.03em`, memberi wibawa monograf matematika.
- **Body & Interface (`--font-sans`):** `IBM Plex Sans` — bobot 400–600, panjang baris bacaan `65ch–75ch`, menggunakan `tabular-nums` untuk tahun, metrik, dan indeks.
- **Data & Citations (`--font-mono`):** `IBM Plex Mono` — khusus DOI, kode BibTeX, dan penanda teknis; tidak dipakai sebagai dekorasi label.

## Layout & Anti-Slop Rules

1. **Tanpa eyebrow ALL-CAPS di atas judul.** Judul berdiri langsung dengan hierarki tipografi yang jelas.
2. **Tanpa sorotan satu kata berwarna berbeda di dalam judul.** Hindari pola `Area <span class="accent">Penelitian</span> Kami`.
3. **Tanpa kartu SaaS melayang berulang.** Gunakan daftar bergaris tipis (`border-y` / `divide-y`) dan grid arsitektural berbatas `1px` tanpa bayangan tebal maupun animasi lompat `hover:-translate-y-2`.
4. **Tanpa dekorasi gelombang SVG, gradien ungu, atau ikon kotak warna-warni.**
5. **Tanpa seksi pemasaran SaaS di beranda.** Beranda terdiri dari: Hero institusional, Bidang Penelitian, Publikasi Pilihan, Agenda & Berita, Tim Peneliti, dan Mitra Kerjasama.
6. **Angka statistik harus berasal dari data aktual.** Dilarang menampilkan angka hardcoded yang tidak sinkron dengan dataset.
7. **Gerak minimal dan bermakna.** Hanya transisi interaksi pengguna (buka abstrak, salin BibTeX, ganti tab, navigasi fokus).
