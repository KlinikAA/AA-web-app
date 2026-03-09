// =============================================
// Centralized Data Store for Lab AAP Website
// =============================================

// --- TYPES ---
export interface TeamMember {
  name: string;
  role: string;
  specialization: string;
  education: string;
  email: string;
  scholar?: string;
  scopus?: string;
  orcid?: string;
  publications?: number;
  hIndex?: number;
  image?: string;
}

export interface Publication {
  id: number;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi: string;
  type: "Q1" | "Q2" | "Q3" | "Q4" | "Konferensi" | "Nasional";
  category: "Analisis" | "Aljabar" | "Pembelajaran" | "Terapan";
  abstract: string;
}

export interface NewsItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  featured: boolean;
  tags?: string[];
}

export interface ResearchProject {
  id: number;
  title: string;
  pi: string;
  team: string[];
  funding: string;
  amount: string;
  period: string;
  status: "Ongoing" | "Completed";
  category: string;
  abstract: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  images: string[];
}

export interface DownloadItem {
  id: number;
  title: string;
  description: string;
  category: string;
  fileType: string;
  fileSize: string;
  date: string;
  url: string;
}

export interface AlumniMember {
  id: number;
  name: string;
  graduationYear: number;
  degree: "S1" | "S2" | "S3";
  thesisTitle: string;
  supervisor: string;
  currentPosition?: string;
  currentInstitution?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  institution: string;
  content: string;
  year: string;
}

// --- TESTIMONIAL DATA ---
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Rina Hartati, M.Si.",
    role: "Alumni S3 Lab AAP",
    institution: "Dosen Universitas Brawijaya",
    content:
      "Pengalaman meneliti di Lab AAP sangat membentuk cara berpikir ilmiah saya. Bimbingan dari para dosen senior dan fasilitas yang lengkap memungkinkan saya menghasilkan riset berkualitas tinggi.",
    year: "2023",
  },
  {
    id: 2,
    name: "Prof. Kenji Tanaka",
    role: "Research Collaborator",
    institution: "Osaka University, Japan",
    content:
      "Lab AAP is a highly productive research group. Our collaborative projects have resulted in several high-impact publications. The team demonstrates great professionalism and mathematical rigor.",
    year: "2024",
  },
  {
    id: 3,
    name: "Hendra Widjaja, M.Si.",
    role: "Alumni S2 Lab AAP",
    institution: "Software Engineer, Tokopedia",
    content:
      "Fondasi matematika yang kuat dari Lab AAP memberikan saya keunggulan kompetitif di industri teknologi. Kemampuan analisis dan pemecahan masalah yang diasah di lab ini sangat berharga.",
    year: "2022",
  },
  {
    id: 4,
    name: "Dr. Sarah Nurhaliza",
    role: "Mitra Penelitian",
    institution: "BRIN (Badan Riset dan Inovasi Nasional)",
    content:
      "Kolaborasi dengan Lab AAP dalam proyek pemodelan matematika terapan menghasilkan solusi inovatif untuk permasalahan nasional. Tim yang solid dan responsif.",
    year: "2024",
  },
];

// --- TEAM DATA ---
export const leadership: TeamMember[] = [
  {
    name: "Prof. Dr. Ahmad Wijaya, M.Si.",
    role: "Kepala Laboratorium",
    specialization: "Analisis Fungsional, Teori Operator",
    education: "S3 Matematika - Osaka University, Japan",
    email: "ahmad.wijaya@its.ac.id",
    scholar: "https://scholar.google.com",
    scopus: "https://scopus.com",
    orcid: "https://orcid.org",
    publications: 45,
    hIndex: 12,
  },
  {
    name: "Dr. Budi Santoso, M.Sc.",
    role: "Sekretaris",
    specialization: "Teori Grup, Aljabar Abstrak",
    education: "S3 Matematika - University of Tokyo, Japan",
    email: "budi.santoso@its.ac.id",
    scholar: "https://scholar.google.com",
    scopus: "https://scopus.com",
    orcid: "https://orcid.org",
    publications: 32,
    hIndex: 9,
  },
];

export const researchers: TeamMember[] = [
  {
    name: "Dr. Citra Dewi, M.Si.",
    role: "Peneliti Senior",
    specialization: "Pendidikan Matematika, Didaktik",
    education: "S3 Pendidikan Matematika - UNY",
    email: "citra.dewi@its.ac.id",
    scholar: "https://scholar.google.com",
  },
  {
    name: "Dr. Dimas Prasetyo, M.Sc.",
    role: "Peneliti",
    specialization: "Aljabar Linear, Teori Matriks",
    education: "S3 Matematika - ITB",
    email: "dimas.prasetyo@its.ac.id",
    scholar: "https://scholar.google.com",
  },
  {
    name: "Dr. Eko Susanto, M.Pd.",
    role: "Peneliti",
    specialization: "Pemodelan Matematika, Biomatematika",
    education: "S3 Matematika - UGM",
    email: "eko.susanto@its.ac.id",
    scholar: "https://scholar.google.com",
  },
  {
    name: "Siti Rahayu, M.Si.",
    role: "Peneliti Muda",
    specialization: "Analisis Real, Teori Ukuran",
    education: "S2 Matematika - ITS",
    email: "siti.rahayu@its.ac.id",
    scholar: "https://scholar.google.com",
  },
  {
    name: "Andi Pratama, M.Si.",
    role: "Peneliti Muda",
    specialization: "Persamaan Diferensial",
    education: "S2 Matematika - ITS",
    email: "andi.pratama@its.ac.id",
    scholar: "https://scholar.google.com",
  },
  {
    name: "Dewi Anggraini, M.Si.",
    role: "Peneliti Muda",
    specialization: "Teknologi Pembelajaran",
    education: "S2 Pendidikan Matematika - ITS",
    email: "dewi.anggraini@its.ac.id",
    scholar: "https://scholar.google.com",
  },
];

export const students = [
  {
    name: "Rendi Saputra",
    level: "S3" as const,
    topic: "Analisis Operator Taklinear",
    supervisor: "Prof. Dr. Ahmad Wijaya",
  },
  {
    name: "Maya Kusuma",
    level: "S3" as const,
    topic: "Representasi Grup Lie",
    supervisor: "Dr. Budi Santoso",
  },
  {
    name: "Fajar Hidayat",
    level: "S2" as const,
    topic: "Metode Numerik PDE",
    supervisor: "Dr. Eko Susanto",
  },
  {
    name: "Lina Permata",
    level: "S2" as const,
    topic: "E-Learning Matematika",
    supervisor: "Dr. Citra Dewi",
  },
  {
    name: "Bayu Nugroho",
    level: "S2" as const,
    topic: "Teori Ring Komutatif",
    supervisor: "Dr. Dimas Prasetyo",
  },
  {
    name: "Indah Sari",
    level: "S2" as const,
    topic: "Analisis Kompleks",
    supervisor: "Prof. Dr. Ahmad Wijaya",
  },
];

// --- PUBLICATIONS DATA ---
export const publications: Publication[] = [
  {
    id: 1,
    title:
      "Spectral Analysis of Self-Adjoint Operators in Hilbert Spaces with Singular Potentials",
    authors: ["Ahmad Wijaya", "Tanaka Hiroshi"],
    journal: "Journal of Functional Analysis",
    year: 2025,
    volume: "289",
    issue: "4",
    pages: "112-145",
    doi: "10.1016/j.jfa.2025.112145",
    type: "Q1",
    category: "Analisis",
    abstract:
      "We study the spectral properties of self-adjoint Schrödinger operators with singular potentials in Hilbert spaces, establishing new results on essential spectrum and eigenvalue distribution.",
  },
  {
    id: 2,
    title: "Representation Theory of Quantum Groups and Its Applications",
    authors: ["Budi Santoso", "Dimas Prasetyo"],
    journal: "Communications in Algebra",
    year: 2025,
    volume: "53",
    issue: "2",
    pages: "78-99",
    doi: "10.1080/comm.2025.78",
    type: "Q2",
    category: "Aljabar",
    abstract:
      "This paper investigates the representation theory of quantum groups with applications to quantum information theory and mathematical physics.",
  },
  {
    id: 3,
    title: "AI-Based Adaptive Learning System for Mathematics Education",
    authors: ["Citra Dewi", "Dewi Anggraini", "Eko Susanto"],
    journal: "International Journal of Mathematical Education",
    year: 2024,
    volume: "55",
    issue: "8",
    pages: "234-256",
    doi: "10.1080/ijme.2024.234",
    type: "Q2",
    category: "Pembelajaran",
    abstract:
      "We present a novel AI-based adaptive learning system that personalizes mathematics instruction based on student performance analytics.",
  },
  {
    id: 4,
    title:
      "Mathematical Modeling of Endemic Disease Spread in Tropical Regions",
    authors: ["Eko Susanto", "Ahmad Wijaya", "Siti Rahayu"],
    journal: "Mathematical Biosciences",
    year: 2024,
    volume: "367",
    pages: "109123",
    doi: "10.1016/j.mbs.2024.109123",
    type: "Q1",
    category: "Terapan",
    abstract:
      "A comprehensive mathematical model for predicting and analyzing the spread of endemic diseases in tropical regions using SIR-type compartmental models.",
  },
  {
    id: 5,
    title: "On the Structure of Commutative Rings with Zero Divisors",
    authors: ["Dimas Prasetyo", "Budi Santoso"],
    journal: "Journal of Algebra",
    year: 2024,
    volume: "645",
    pages: "45-67",
    doi: "10.1016/j.jalgebra.2024.45",
    type: "Q1",
    category: "Aljabar",
    abstract:
      "We investigate the structural properties of commutative rings containing zero divisors, providing new characterization theorems.",
  },
  {
    id: 6,
    title: "Nonlinear Operator Equations in Banach Spaces",
    authors: ["Ahmad Wijaya"],
    journal: "Nonlinear Analysis: Theory, Methods & Applications",
    year: 2023,
    volume: "235",
    pages: "113345",
    doi: "10.1016/j.na.2023.113345",
    type: "Q1",
    category: "Analisis",
    abstract:
      "This paper deals with the solvability of nonlinear operator equations in Banach spaces using fixed point theory and topological methods.",
  },
  {
    id: 7,
    title: "Problem-Based Learning in Mathematics: A Meta-Analysis",
    authors: ["Citra Dewi", "Eko Susanto"],
    journal: "Educational Studies in Mathematics",
    year: 2023,
    volume: "114",
    pages: "89-112",
    doi: "10.1007/esm.2023.89",
    type: "Q1",
    category: "Pembelajaran",
    abstract:
      "A comprehensive meta-analysis of problem-based learning approaches in mathematics education across multiple countries.",
  },
  {
    id: 8,
    title: "Measure Theory and Integration on Abstract Spaces",
    authors: ["Siti Rahayu", "Ahmad Wijaya"],
    journal: "Journal of Mathematical Analysis and Applications",
    year: 2023,
    volume: "527",
    issue: "2",
    pages: "127456",
    doi: "10.1016/j.jmaa.2023.127456",
    type: "Q2",
    category: "Analisis",
    abstract:
      "We develop new results in measure theory with applications to Lebesgue integration on abstract topological spaces.",
  },
];

// --- NEWS DATA ---
export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Publikasi Paper di Journal of Functional Analysis",
    slug: "publikasi-jfa-2026",
    excerpt:
      "Tim peneliti Lab AAP berhasil mempublikasikan paper terbaru tentang analisis operator di jurnal internasional bereputasi tinggi Q1.",
    content: `Tim peneliti Lab AAP yang dipimpin oleh Prof. Dr. Ahmad Wijaya berhasil mempublikasikan hasil penelitian mereka di Journal of Functional Analysis, salah satu jurnal matematika terkemuka dunia dengan peringkat Q1 di Scopus.

Paper berjudul "Spectral Analysis of Self-Adjoint Operators in Hilbert Spaces with Singular Potentials" ini merupakan hasil kolaborasi dengan Prof. Tanaka Hiroshi dari Osaka University, Jepang. Penelitian ini mengkaji sifat spektral operator Schrödinger dengan potensial singular yang memiliki aplikasi penting dalam fisika kuantum.

"Kami sangat bersyukur hasil riset kami diterima di jurnal bergengsi ini. Ini merupakan buah dari kerja keras tim selama hampir dua tahun," ujar Prof. Ahmad Wijaya.

Publikasi ini menjadi pencapaian penting bagi Lab AAP dan Departemen Matematika ITS secara keseluruhan, serta memperkuat posisi ITS sebagai salah satu universitas riset terkemuka di Indonesia.`,
    date: "28 Feb 2026",
    author: "Admin",
    category: "Publikasi",
    featured: true,
    tags: ["publikasi", "jurnal internasional", "analisis", "Q1"],
  },
  {
    id: 2,
    title: "Workshop Pembelajaran Matematika Berbasis Teknologi",
    slug: "workshop-pembelajaran-teknologi",
    excerpt:
      "Lab AAP menyelenggarakan workshop untuk guru-guru matematika se-Jawa Timur tentang pemanfaatan teknologi dalam pembelajaran.",
    content: `Dalam rangka meningkatkan kualitas pembelajaran matematika di Jawa Timur, Lab AAP menyelenggarakan workshop dua hari yang diikuti oleh 100 guru matematika dari berbagai SMA dan SMK di Jawa Timur.

Workshop ini bertema "Inovasi Pembelajaran Matematika di Era Digital" dan menghadirkan pembicara dari Tim Lab AAP serta praktisi pendidikan teknologi. Materi yang disampaikan meliputi penggunaan GeoGebra, Desmos, dan platform AI untuk pembelajaran matematika.

"Teknologi bukan pengganti guru, melainkan alat bantu yang memperkuat proses pembelajaran. Kami ingin guru-guru memiliki keterampilan untuk memanfaatkan teknologi secara efektif," jelas Dr. Citra Dewi selaku ketua panitia.

Peserta juga mendapatkan kesempatan untuk praktik langsung membuat konten pembelajaran digital yang dapat digunakan di kelas mereka masing-masing.`,
    date: "20 Feb 2026",
    author: "Admin",
    category: "Kegiatan",
    featured: true,
    tags: ["workshop", "pembelajaran", "teknologi", "guru"],
  },
  {
    id: 3,
    title: "Kolaborasi Riset dengan Universitas Tokyo",
    slug: "kolaborasi-univ-tokyo",
    excerpt:
      "Penandatanganan MoU kerjasama riset antara Lab AAP ITS dengan Department of Mathematics, University of Tokyo.",
    content: `Sebagai langkah strategis dalam meningkatkan kolaborasi internasional, Lab AAP ITS resmi menjalin kerjasama riset dengan University of Tokyo melalui penandatanganan Memorandum of Understanding (MoU).

MoU ini mencakup beberapa area kerjasama utama: pertukaran peneliti, joint research dalam bidang analisis matematika, co-supervision mahasiswa S3, serta penyelenggaraan seminar bersama.

Rektor ITS menyampaikan apresiasinya atas pencapaian ini, "Kerjasama dengan universitas sekelas Tokyo University akan meningkatkan exposure dan kualitas riset kita di kancah internasional."

Program pertukaran peneliti direncanakan dimulai pada semester genap 2026, dengan dua dosen dari Lab AAP dijadwalkan melakukan research visit ke Tokyo selama tiga bulan.`,
    date: "15 Feb 2026",
    author: "Admin",
    category: "Kerjasama",
    featured: false,
    tags: ["kerjasama", "internasional", "universitas tokyo", "MoU"],
  },
  {
    id: 4,
    title: "Seminar Nasional Matematika 2026",
    slug: "semnas-matematika-2026",
    excerpt:
      "Lab AAP akan menyelenggarakan Seminar Nasional Matematika dengan tema 'Inovasi Matematika untuk Indonesia Maju'.",
    content: `Seminar Nasional Matematika 2026 akan diselenggarakan pada tanggal 15-16 Maret 2026 di Kampus ITS. Dengan tema "Inovasi Matematika untuk Indonesia Maju", seminar ini menghadirkan 5 keynote speaker dari universitas terkemuka di Indonesia dan 2 invited speaker internasional.

Topik yang diangkat meliputi Analisis Matematika, Aljabar, Pembelajaran Matematika, Matematika Terapan, serta Data Science. Diharapkan lebih dari 200 peserta dari berbagai universitas di Indonesia akan berpartisipasi.

Pendaftaran masih dibuka hingga 10 Maret 2026. Informasi lebih lanjut dapat dilihat di website seminar atau menghubungi panitia melalui email semnas@matematika.its.ac.id.`,
    date: "10 Feb 2026",
    author: "Admin",
    category: "Kegiatan",
    featured: false,
    tags: ["seminar", "nasional", "konferensi"],
  },
  {
    id: 5,
    title: "Mahasiswa Lab AAP Raih Best Paper Award",
    slug: "best-paper-award-2026",
    excerpt:
      "Rendi Saputra, mahasiswa S3 Lab AAP, meraih penghargaan Best Paper Award di konferensi internasional ICMA 2026.",
    content: `Rendi Saputra, mahasiswa S3 Lab AAP di bawah bimbingan Prof. Dr. Ahmad Wijaya, berhasil meraih penghargaan Best Paper Award untuk paper berjudul "Nonlinear Operator Theory in Banach Spaces" di International Conference on Mathematical Analysis (ICMA) 2026 yang diselenggarakan di Seoul, Korea Selatan.

"Saya sangat berterima kasih kepada Prof. Ahmad Wijaya yang telah membimbing saya. Penghargaan ini menjadi motivasi untuk terus berkarya di bidang analisis matematika," ungkap Rendi.

ICMA 2026 diikuti oleh lebih dari 300 peneliti dari 25 negara, menjadikan penghargaan ini sangat prestisius di kalangan matematikawan.`,
    date: "5 Feb 2026",
    author: "Admin",
    category: "Prestasi",
    featured: false,
    tags: ["prestasi", "mahasiswa", "best paper", "konferensi"],
  },
  {
    id: 6,
    title: "Hibah Penelitian dari Kemenristekdikti",
    slug: "hibah-kemenristekdikti-2026",
    excerpt:
      "Lab AAP mendapatkan hibah penelitian senilai Rp 500 juta dari Kemenristekdikti untuk proyek riset analisis spektral.",
    content: `Kemenristekdikti memberikan hibah penelitian kepada Lab AAP untuk mendukung proyek riset "Analisis Spektral Operator Schrödinger" yang akan berlangsung selama 3 tahun (2024-2026) dengan total pendanaan Rp 500.000.000.

Proyek ini dipimpin oleh Prof. Dr. Ahmad Wijaya dengan anggota tim dari Lab AAP dan kolaborator dari Osaka University. Penelitian ini diharapkan menghasilkan minimal 3 publikasi di jurnal internasional bereputasi.

"Hibah ini merupakan kepercayaan besar dari pemerintah terhadap kualitas riset di Lab AAP. Kami akan memanfaatkannya sebaik mungkin untuk menghasilkan riset berdam pak," tegas Prof. Ahmad Wijaya.`,
    date: "1 Feb 2026",
    author: "Admin",
    category: "Pendanaan",
    featured: false,
    tags: ["hibah", "pendanaan", "kemenristekdikti"],
  },
  {
    id: 7,
    title: "Kunjungan Delegasi dari Universitas Kyoto",
    slug: "kunjungan-univ-kyoto",
    excerpt:
      "Delegasi dari Graduate School of Mathematics, Kyoto University berkunjung ke Lab AAP untuk diskusi kerjasama.",
    content: `Delegasi dari Universitas Kyoto yang dipimpin oleh Prof. Yamamoto berkunjung ke Lab AAP untuk menjajaki kemungkinan kerjasama dalam bidang analisis matematika dan teori operator.

Kunjungan ini mencakup presentasi riset dari kedua pihak, tour fasilitas laboratorium, serta diskusi mengenai program joint supervision untuk mahasiswa S3.

"Kami terkesan dengan perkembangan riset di Lab AAP. Kualitas penelitian yang dihasilkan menunjukkan potensi besar untuk kolaborasi," ujar Prof. Yamamoto.

Sebagai tindak lanjut, kedua pihak sepakat untuk menyusun draft proposal kerjasama yang akan diselesaikan dalam waktu tiga bulan ke depan.`,
    date: "25 Jan 2026",
    author: "Admin",
    category: "Kerjasama",
    featured: false,
    tags: ["kunjungan", "universitas kyoto", "kerjasama"],
  },
  {
    id: 8,
    title: "Pelatihan LaTeX untuk Mahasiswa Baru",
    slug: "pelatihan-latex-2026",
    excerpt:
      "Lab AAP mengadakan pelatihan penulisan dokumen ilmiah menggunakan LaTeX untuk mahasiswa baru S1 Matematika.",
    content: `Sebagai bagian dari program pembinaan mahasiswa, Lab AAP mengadakan pelatihan LaTeX selama 3 hari untuk membekali mahasiswa dengan keterampilan penulisan dokumen akademik profesional.

Pelatihan ini diikuti oleh 60 mahasiswa baru S1 Matematika ITS dan mencakup materi dasar LaTeX, penulisan formula matematika, pembuatan tabel dan grafik, serta manajemen referensi dengan BibTeX.

Para instruktur dari Lab AAP juga membagikan template tugas akhir dan paper yang dapat langsung digunakan oleh mahasiswa. "LaTeX adalah skill esensial bagi setiap matematikawan. Semakin dini mereka belajar, semakin baik," kata Andi Pratama selaku koordinator pelatihan.`,
    date: "20 Jan 2026",
    author: "Admin",
    category: "Kegiatan",
    featured: false,
    tags: ["pelatihan", "LaTeX", "mahasiswa"],
  },
];

// --- RESEARCH PROJECTS DATA ---
export const researchProjects: ResearchProject[] = [
  {
    id: 1,
    title: "Analisis Spektral Operator Schrödinger pada Ruang Hilbert",
    pi: "Prof. Dr. Ahmad Wijaya, M.Si.",
    team: ["Dr. Budi Santoso, M.Sc.", "Andi Pratama, M.Si."],
    funding: "Kemenristekdikti",
    amount: "Rp 500.000.000",
    period: "2024 - 2026",
    status: "Ongoing",
    category: "Analisis",
    abstract:
      "Penelitian ini mengkaji sifat spektral operator Schrödinger pada ruang Hilbert dengan potensial singular.",
  },
  {
    id: 2,
    title: "Pengembangan Platform E-Learning Matematika Berbasis AI",
    pi: "Dr. Citra Dewi, M.Si.",
    team: ["Dr. Eko Susanto, M.Pd.", "Dewi Anggraini, M.Si."],
    funding: "ITS",
    amount: "Rp 200.000.000",
    period: "2025 - 2027",
    status: "Ongoing",
    category: "Pembelajaran",
    abstract:
      "Pengembangan platform pembelajaran matematika adaptif berbasis AI untuk personalisasi materi dan asesmen.",
  },
  {
    id: 3,
    title: "Teori Representasi Grup Kuantum dan Aplikasinya",
    pi: "Dr. Budi Santoso, M.Sc.",
    team: ["Dr. Dimas Prasetyo, M.Sc."],
    funding: "LPDP",
    amount: "Rp 350.000.000",
    period: "2023 - 2025",
    status: "Ongoing",
    category: "Aljabar",
    abstract:
      "Studi tentang representasi grup kuantum dan deformasi aljabar Lie dengan aplikasi dalam fisika matematika.",
  },
  {
    id: 4,
    title: "Model Matematika Penyebaran Penyakit Endemik di Indonesia",
    pi: "Dr. Eko Susanto, M.Pd.",
    team: ["Prof. Dr. Ahmad Wijaya, M.Si.", "Siti Rahayu, M.Si."],
    funding: "Kemenkes RI",
    amount: "Rp 400.000.000",
    period: "2024 - 2026",
    status: "Ongoing",
    category: "Terapan",
    abstract:
      "Pengembangan model matematika untuk memprediksi dan menganalisis penyebaran penyakit endemik di Indonesia.",
  },
  {
    id: 5,
    title: "Aljabar Operator pada Ruang Banach",
    pi: "Prof. Dr. Ahmad Wijaya, M.Si.",
    team: ["Dr. Dimas Prasetyo, M.Sc."],
    funding: "DIKTI",
    amount: "Rp 300.000.000",
    period: "2021 - 2023",
    status: "Completed",
    category: "Analisis",
    abstract:
      "Kajian tentang struktur aljabar operator pada ruang Banach dengan fokus pada spektrum dan sifat topologis.",
  },
  {
    id: 6,
    title: "Pengembangan Kurikulum Matematika Berbasis Kompetensi",
    pi: "Dr. Citra Dewi, M.Si.",
    team: ["Dr. Eko Susanto, M.Pd."],
    funding: "Kemendikbud",
    amount: "Rp 150.000.000",
    period: "2022 - 2023",
    status: "Completed",
    category: "Pembelajaran",
    abstract:
      "Pengembangan kurikulum matematika SMA yang berorientasi pada kompetensi dengan pendekatan kontekstual.",
  },
];

// --- GALLERY DATA ---
export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Seminar Nasional Matematika 2025",
    description:
      "Seminar Nasional Matematika dengan tema 'Matematika untuk Indonesia Maju' yang dihadiri oleh 200+ peserta dari seluruh Indonesia.",
    date: "15 Nov 2025",
    category: "Seminar",
    images: [
      "/images/gallery/semnas-1.jpg",
      "/images/gallery/semnas-2.jpg",
      "/images/gallery/semnas-3.jpg",
    ],
  },
  {
    id: 2,
    title: "Workshop LaTeX 2026",
    description:
      "Pelatihan LaTeX untuk mahasiswa baru S1 Matematika ITS, diikuti oleh 60 peserta.",
    date: "20 Jan 2026",
    category: "Workshop",
    images: ["/images/gallery/latex-1.jpg", "/images/gallery/latex-2.jpg"],
  },
  {
    id: 3,
    title: "Kunjungan Universitas Kyoto",
    description:
      "Kunjungan delegasi dari Graduate School of Mathematics, Kyoto University.",
    date: "25 Jan 2026",
    category: "Kunjungan",
    images: [
      "/images/gallery/kyoto-1.jpg",
      "/images/gallery/kyoto-2.jpg",
      "/images/gallery/kyoto-3.jpg",
    ],
  },
  {
    id: 4,
    title: "Penandatanganan MoU dengan University of Tokyo",
    description:
      "Penandatanganan MoU kerjasama riset antara Lab AAP ITS dengan University of Tokyo.",
    date: "15 Feb 2026",
    category: "Kerjasama",
    images: [
      "/images/gallery/mou-tokyo-1.jpg",
      "/images/gallery/mou-tokyo-2.jpg",
    ],
  },
  {
    id: 5,
    title: "Workshop Pembelajaran Matematika Berbasis Teknologi",
    description:
      "Workshop untuk guru-guru matematika se-Jawa Timur tentang pemanfaatan teknologi dalam pembelajaran.",
    date: "20 Feb 2026",
    category: "Workshop",
    images: [
      "/images/gallery/workshop-tech-1.jpg",
      "/images/gallery/workshop-tech-2.jpg",
    ],
  },
  {
    id: 6,
    title: "Wisuda Mahasiswa Lab AAP",
    description: "Perayaan kelulusan mahasiswa S2 dan S3 Lab AAP periode 2025.",
    date: "10 Oct 2025",
    category: "Akademik",
    images: ["/images/gallery/wisuda-1.jpg", "/images/gallery/wisuda-2.jpg"],
  },
];

// --- DOWNLOAD DATA ---
export const downloadItems: DownloadItem[] = [
  {
    id: 1,
    title: "Panduan Penulisan Tugas Akhir",
    description:
      "Panduan lengkap penulisan tugas akhir untuk mahasiswa S1 Departemen Matematika ITS.",
    category: "Panduan Akademik",
    fileType: "PDF",
    fileSize: "2.5 MB",
    date: "Jan 2026",
    url: "#",
  },
  {
    id: 2,
    title: "Template LaTeX Tugas Akhir",
    description:
      "Template LaTeX resmi untuk penulisan tugas akhir sesuai pedoman ITS.",
    category: "Template",
    fileType: "ZIP",
    fileSize: "1.2 MB",
    date: "Jan 2026",
    url: "#",
  },
  {
    id: 3,
    title: "Template LaTeX Paper/Jurnal",
    description:
      "Template LaTeX untuk penulisan paper yang dapat disubmit ke jurnal ilmiah.",
    category: "Template",
    fileType: "ZIP",
    fileSize: "850 KB",
    date: "Des 2025",
    url: "#",
  },
  {
    id: 4,
    title: "Panduan Penggunaan Lab AAP",
    description: "Peraturan dan panduan penggunaan fasilitas Laboratorium AAP.",
    category: "Panduan Akademik",
    fileType: "PDF",
    fileSize: "500 KB",
    date: "Nov 2025",
    url: "#",
  },
  {
    id: 5,
    title: "Formulir Pendaftaran Riset",
    description:
      "Formulir pendaftaran untuk bergabung dalam proyek riset Lab AAP.",
    category: "Formulir",
    fileType: "DOCX",
    fileSize: "120 KB",
    date: "Oct 2025",
    url: "#",
  },
  {
    id: 6,
    title: "Formulir Permohonan Magang",
    description:
      "Formulir permohonan magang di Lab AAP bagi mahasiswa luar ITS.",
    category: "Formulir",
    fileType: "PDF",
    fileSize: "200 KB",
    date: "Oct 2025",
    url: "#",
  },
  {
    id: 7,
    title: "Prosiding Seminar Nasional 2025",
    description:
      "Kumpulan paper yang dipresentasikan pada Seminar Nasional Matematika 2025.",
    category: "Publikasi",
    fileType: "PDF",
    fileSize: "15 MB",
    date: "Dec 2025",
    url: "#",
  },
  {
    id: 8,
    title: "Kurikulum S2 Matematika 2025",
    description: "Dokumen kurikulum program studi S2 Matematika ITS terbaru.",
    category: "Panduan Akademik",
    fileType: "PDF",
    fileSize: "1.8 MB",
    date: "Aug 2025",
    url: "#",
  },
  {
    id: 9,
    title: "Modul Pelatihan MATLAB",
    description:
      "Modul pelatihan MATLAB untuk komputasi matematika dasar dan lanjut.",
    category: "Modul",
    fileType: "PDF",
    fileSize: "5 MB",
    date: "Sep 2025",
    url: "#",
  },
  {
    id: 10,
    title: "Modul Pelatihan Python untuk Matematika",
    description:
      "Modul pelatihan Python (NumPy, SciPy, SymPy) untuk aplikasi matematika.",
    category: "Modul",
    fileType: "PDF",
    fileSize: "4.2 MB",
    date: "Sep 2025",
    url: "#",
  },
];

// --- ALUMNI DATA ---
export const alumniData: AlumniMember[] = [
  {
    id: 1,
    name: "Dr. Rahmat Hidayat",
    graduationYear: 2024,
    degree: "S3",
    thesisTitle: "Analisis Operator Fredholm pada Ruang Sobolev",
    supervisor: "Prof. Dr. Ahmad Wijaya",
    currentPosition: "Dosen",
    currentInstitution: "Universitas Airlangga",
  },
  {
    id: 2,
    name: "Dr. Novi Puspita",
    graduationYear: 2023,
    degree: "S3",
    thesisTitle: "Teori Homologi pada Aljabar Komutatif",
    supervisor: "Dr. Budi Santoso",
    currentPosition: "Dosen",
    currentInstitution: "Universitas Brawijaya",
  },
  {
    id: 3,
    name: "Yusuf Maulana, M.Si.",
    graduationYear: 2024,
    degree: "S2",
    thesisTitle:
      "Metode Galerkin untuk Persamaan Diferensial Parsial Nonlinear",
    supervisor: "Dr. Eko Susanto",
    currentPosition: "Data Scientist",
    currentInstitution: "Tokopedia",
  },
  {
    id: 4,
    name: "Anisa Fitri, M.Si.",
    graduationYear: 2024,
    degree: "S2",
    thesisTitle: "Pengembangan Media Pembelajaran Matematika Berbasis AR",
    supervisor: "Dr. Citra Dewi",
    currentPosition: "Guru Matematika",
    currentInstitution: "SMA Negeri 1 Surabaya",
  },
  {
    id: 5,
    name: "Adi Nugroho, M.Si.",
    graduationYear: 2023,
    degree: "S2",
    thesisTitle: "Optimisasi Portofolio dengan Pendekatan Mean-Variance",
    supervisor: "Dr. Dimas Prasetyo",
    currentPosition: "Quantitative Analyst",
    currentInstitution: "Bank Mandiri",
  },
  {
    id: 6,
    name: "Putri Ramadhani, M.Si.",
    graduationYear: 2023,
    degree: "S2",
    thesisTitle: "Analisis Kestabilan Model SIR dengan Vaksinasi",
    supervisor: "Dr. Eko Susanto",
    currentPosition: "Research Assistant",
    currentInstitution: "BRIN",
  },
  {
    id: 7,
    name: "Dr. Hendra Saputra",
    graduationYear: 2022,
    degree: "S3",
    thesisTitle: "Teori Fixed Point pada Ruang Metrik Generaliasi",
    supervisor: "Prof. Dr. Ahmad Wijaya",
    currentPosition: "Dosen",
    currentInstitution: "Universitas Negeri Surabaya",
  },
  {
    id: 8,
    name: "Rina Wulandari, M.Si.",
    graduationYear: 2022,
    degree: "S2",
    thesisTitle: "Efektivitas Pendekatan Realistic Mathematics Education",
    supervisor: "Dr. Citra Dewi",
    currentPosition: "Dosen",
    currentInstitution: "STKIP PGRI Sidoarjo",
  },
  {
    id: 9,
    name: "Bima Aditya, M.Si.",
    graduationYear: 2022,
    degree: "S2",
    thesisTitle: "Dekomposisi Matriks untuk Sistem Rekomendasi",
    supervisor: "Dr. Dimas Prasetyo",
    currentPosition: "ML Engineer",
    currentInstitution: "Gojek",
  },
  {
    id: 10,
    name: "Sari Indah, M.Si.",
    graduationYear: 2021,
    degree: "S2",
    thesisTitle: "Pemodelan Matematika Penyebaran COVID-19 di Jawa Timur",
    supervisor: "Dr. Eko Susanto",
    currentPosition: "Statistician",
    currentInstitution: "BPS Jawa Timur",
  },
];

// --- FAQ DATA ---
export const faqData: FAQ[] = [
  {
    question: "Bagaimana cara mendaftar sebagai mahasiswa S2/S3 di Lab AAP?",
    answer:
      "Silakan mendaftar melalui sistem penerimaan mahasiswa baru ITS dan pilih program studi Matematika. Setelah diterima, Anda dapat memilih Lab AAP sebagai laboratorium penelitian. Untuk informasi lebih lanjut, hubungi Departemen Matematika.",
  },
  {
    question: "Apakah Lab AAP menerima mahasiswa magang?",
    answer:
      "Ya, kami menerima mahasiswa magang dari berbagai universitas. Silakan kirim proposal magang ke email labaap@its.ac.id minimal 2 bulan sebelum periode magang yang diinginkan.",
  },
  {
    question: "Bagaimana cara berkolaborasi riset dengan Lab AAP?",
    answer:
      "Kirimkan proposal kerjasama atau hubungi kami melalui form kontak. Tim kami akan mengevaluasi dan merespons dalam 1-2 minggu. Kerjasama dapat berupa joint research, visiting researcher, atau co-supervision.",
  },
  {
    question: "Apakah tersedia kesempatan untuk visiting researcher?",
    answer:
      "Ya, kami welcome visiting researcher. Silakan hubungi kami untuk informasi lebih lanjut mengenai fasilitas, akomodasi, dan persyaratan administratif.",
  },
  {
    question: "Apa saja bidang riset yang menjadi fokus Lab AAP?",
    answer:
      "Lab AAP fokus pada empat bidang: Analisis Matematika (analisis fungsional, teori operator, PDE), Aljabar (teori grup, ring, modul), Pembelajaran Matematika (didaktik, teknologi pembelajaran), dan Matematika Terapan (pemodelan, optimisasi).",
  },
  {
    question: "Bagaimana cara mengakses fasilitas laboratorium?",
    answer:
      "Fasilitas laboratorium tersedia untuk dosen, peneliti, dan mahasiswa yang terdaftar di Lab AAP. Kunjungi kami pada jam operasional (Senin-Jumat, 08:00-16:00 WIB) atau hubungi admin untuk reservasi ruangan.",
  },
];

// --- CONTACT INFO ---
export const contactInfo = [
  {
    icon: "MapPin" as const,
    title: "Alamat",
    details: [
      "Laboratorium AAP, Gedung F Lt. 2",
      "Departemen Matematika, FMKSD",
      "Institut Teknologi Sepuluh Nopember",
      "Kampus ITS Sukolilo, Surabaya 60111",
    ],
  },
  {
    icon: "Phone" as const,
    title: "Telepon",
    details: ["+62 31 5943351", "+62 31 5936399 ext. 1234"],
  },
  {
    icon: "Mail" as const,
    title: "Email",
    details: ["labaap@its.ac.id", "matematika@its.ac.id"],
  },
  {
    icon: "Clock" as const,
    title: "Jam Operasional",
    details: ["Senin - Jumat: 08:00 - 16:00 WIB", "Sabtu - Minggu: Tutup"],
  },
];

// --- NAVIGATION ---
export const navigation = [
  { name: "Beranda", href: "/" },
  {
    name: "Tentang",
    href: "/tentang",
    submenu: [
      { name: "Profil Laboratorium", href: "/tentang" },
      { name: "Visi & Misi", href: "/tentang/visi-misi" },
      { name: "Sejarah", href: "/tentang/sejarah" },
      { name: "Fasilitas", href: "/tentang/fasilitas" },
    ],
  },
  {
    name: "Riset",
    href: "/riset",
    submenu: [
      { name: "Bidang Riset", href: "/riset" },
      { name: "Proyek Penelitian", href: "/riset/proyek" },
    ],
  },
  { name: "Tim", href: "/tim" },
  { name: "Publikasi", href: "/publikasi" },
  {
    name: "Akademik",
    href: "/berita",
    submenu: [
      { name: "Berita & Kegiatan", href: "/berita" },
      { name: "Galeri", href: "/galeri" },
      { name: "Download", href: "/download" },
      { name: "Alumni", href: "/alumni" },
    ],
  },
  { name: "Kontak", href: "/kontak" },
];
