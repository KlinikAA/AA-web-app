# Lab AAP - Website Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika

Website resmi Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab AAP) - Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya.

## 🚀 Teknologi

- **Framework**: [Next.js 15](https://nextjs.org/) dengan App Router
- **Bahasa**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📁 Struktur Folder

```
src/
├── app/                    # App Router pages
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── tentang/           # Halaman Tentang
│   │   ├── page.tsx
│   │   ├── visi-misi/
│   │   ├── sejarah/
│   │   └── fasilitas/
│   ├── riset/             # Halaman Riset
│   │   ├── page.tsx
│   │   └── proyek/
│   ├── tim/               # Halaman Tim
│   ├── publikasi/         # Halaman Publikasi
│   ├── berita/            # Halaman Berita
│   └── kontak/            # Halaman Kontak
├── components/
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── home/              # Homepage components
│       ├── HeroSection.tsx
│       ├── AboutPreview.tsx
│       ├── ResearchAreas.tsx
│       ├── Statistics.tsx
│       ├── TeamPreview.tsx
│       ├── NewsPreview.tsx
│       └── CTASection.tsx
```

## 🎯 Fitur

### Halaman Utama

- Hero section dengan informasi lab
- Preview tentang laboratorium
- Area riset dengan 4 bidang utama
- Statistik pencapaian (animasi counter)
- Preview tim peneliti
- Berita terbaru
- Call-to-action untuk kolaborasi

### Tentang

- Profil laboratorium
- Visi & Misi
- Sejarah dengan timeline
- Fasilitas lengkap

### Riset

- 4 bidang riset utama:
  - Analisis Matematika
  - Aljabar
  - Pembelajaran Matematika
  - Matematika Terapan
- Daftar proyek penelitian aktif

### Tim

- Pimpinan laboratorium
- Peneliti senior dan junior
- Mahasiswa bimbingan (S2/S3)

### Publikasi

- Daftar publikasi dengan filter
- Kategorisasi Q1, Q2, dll
- Link ke DOI dan profil akademik

### Berita

- Berita dan kegiatan terbaru
- Kategori: Publikasi, Kegiatan, Kerjasama, Prestasi
- Pencarian dan filter

### Kontak

- Informasi kontak lengkap
- Form kontak interaktif
- Peta lokasi (Google Maps)
- FAQ

## 🛠️ Instalasi & Development

### Prerequisites

- Node.js 18+
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone <repository-url>

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk Production

```bash
# Build
npm run build

# Jalankan production server
npm start
```

## 🎨 Kustomisasi

### Warna

Warna tema dapat dikustomisasi di `tailwind.config.ts`:

```typescript
colors: {
  its: {
    blue: "#003d7c",      // Biru ITS utama
    lightblue: "#0066cc", // Biru terang
    gold: "#c9a227",      // Emas/kuning ITS
  },
}
```

### Konten

- Edit data tim di `src/app/tim/page.tsx`
- Edit publikasi di `src/app/publikasi/page.tsx`
- Edit berita di `src/app/berita/page.tsx`
- Edit informasi kontak di `src/app/kontak/page.tsx`

## 📱 Responsive Design

Website didesain responsive untuk:

- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 📄 Lisensi

© 2026 Laboratorium AAP - Departemen Matematika ITS. All rights reserved.

## 📞 Kontak

- **Email**: labaap@its.ac.id
- **Telepon**: +62 31 5943351
- **Alamat**: Departemen Matematika, FMKSD, ITS Sukolilo, Surabaya 60111
