import syncedCitations from "@/data/citations.json";

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  group: "Pimpinan" | "Peneliti";
  specialization: string;
  education: string;
  email: string;
  scholar?: string;
  scopus?: string;
  orcid?: string;
  sinta?: string;
  aliases?: string[];
  publications?: number;
  hIndex?: number;
  image?: string;
}

export interface StudentMember {
  name: string;
  level: "S2" | "S3";
  topic: string;
  supervisor: string;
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

export interface UpcomingEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "Seminar" | "Workshop" | "Kuliah Tamu" | "Internal";
}

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: 1,
    title: "Seminar Nasional Matematika 2026",
    date: "15-16 Mar 2026",
    time: "08:00 - 17:00 WIB",
    location: "Auditorium ITS",
    type: "Seminar",
  },
  {
    id: 2,
    title: "Workshop: Pembelajaran Matematika Berbasis Komputasi",
    date: "25 Mar 2026",
    time: "09:00 - 15:00 WIB",
    location: "Lab AAP, Gedung F",
    type: "Workshop",
  },
  {
    id: 3,
    title: "Kolokium Aljabar Tropikal & Analisis Stokastik",
    date: "2 Apr 2026",
    time: "10:00 - 12:00 WIB",
    location: "Ruang Seminar Matematika",
    type: "Kuliah Tamu",
  },
  {
    id: 4,
    title: "Progress Report Mahasiswa S2 & S3 Lab AAP",
    date: "10 Apr 2026",
    time: "13:00 - 16:00 WIB",
    location: "Lab AAP, Gedung F",
    type: "Internal",
  },
];

export const leadership: TeamMember[] = [
  {
    slug: "kistosil-fahim",
    name: "Dr. mont. Kistosil Fahim, S.Si., M.Si.",
    role: "Kepala Laboratorium · Associate Professor",
    group: "Pimpinan",
    specialization:
      "Stochastic Partial Differential Equations, Stochastic Analysis, Partial Differential Equations",
    education: "S3 Matematika — Montanuniversität Leoben, Austria",
    email: "fahim@its.ac.id",
    scholar:
      "https://scholar.google.co.id/citations?hl=id&user=W3pvApQAAAAJ&view_op=list_works&sortby=pubdate",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57163634100",
    orcid: "https://orcid.org/0000-0002-0531-4274",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/5975439",
    aliases: ["Kistosil Fahim", "K. Fahim"],
    image: "/images/tim/kistosil-fahim.jpg",
  },
];

export const researchers: TeamMember[] = [
  {
    slug: "subiono",
    name: "Prof. Dr. Subiono, M.Sc.",
    role: "Professor",
    group: "Peneliti",
    specialization: "Max-Plus Algebra, Min-Max-Plus Algebra",
    education: "S3 Matematika — Delft University of Technology, Belanda",
    email: "subiono@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=jwUXuZEAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=7409676136",
    orcid: "https://orcid.org/0000-0003-3258-8921",
    sinta: "https://sinta.kemdikbud.go.id/authors/profile/6101680",
    aliases: ["Subiono", "Subiono Subiono", "S. Subiono"],
    image: "/images/tim/subiono.jpg",
  },
  {
    slug: "mahmud-yunus",
    name: "Prof. Dr. Drs. Mahmud Yunus, M.Si.",
    role: "Professor",
    group: "Peneliti",
    specialization: "Real Analysis, Applied Mathematics",
    education: "S3 Matematika Terapan — Institut Teknologi Bandung",
    email: "mahmud.yunus@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=J9klPHAAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57193109435",
    orcid: "https://orcid.org/0000-0001-8115-1676",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/5988054",
    aliases: ["Mahmud Yunus", "M. Yunus"],
    image: "/images/tim/mahmud-yunus.jpg",
  },
  {
    slug: "rinurwati",
    name: "Prof. Dr. Dra. Rinurwati, M.Si.",
    role: "Professor",
    group: "Peneliti",
    specialization: "Graph Theory, Analysis",
    education: "S3 Kombinatorika — Universitas Airlangga",
    email: "rinur@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=auP_qVYAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57194853969",
    orcid: "https://orcid.org/0000-0002-2452-2765",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/5993178",
    aliases: ["Rinurwati", "Rinurwati Rinurwati"],
    image: "/images/tim/rinurwati.jpg",
  },
  {
    slug: "dian-winda-setyawati",
    name: "Dr. Dian Winda Setyawati, S.Si., M.Si.",
    role: "Associate Professor",
    group: "Peneliti",
    specialization: "Algebra, Approximation Spaces",
    education: "S2 Matematika — Universitas Gadjah Mada",
    email: "dian.ws@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=-fQVMuIAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57209460440",
    orcid: "https://orcid.org/0000-0001-6146-0455",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/5998506",
    aliases: ["Dian Winda Setyawati", "D. W. Setyawati", "Dian Winda S."],
    image: "/images/tim/dian-winda-setyawati.jpg",
  },
  {
    slug: "dieky-adzkiya",
    name: "Dr. Dieky Adzkiya, S.Si., M.Si.",
    role: "Assistant Professor",
    group: "Peneliti",
    specialization: "Formal Verification, Max-Plus-Linear Systems",
    education:
      "S3 Systems and Control — Delft University of Technology, Belanda",
    email: "dieky@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=jxd84eQAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=55488612100",
    orcid: "https://orcid.org/0000-0002-4718-2871",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/5986317",
    aliases: ["Dieky Adzkiya", "D. Adzkiya"],
    image: "/images/tim/dieky-adzkiya.jpg",
  },
  {
    slug: "muhammad-syifaul-mufid",
    name: "Muhammad Syifa'ul Mufid, S.Si., M.Si., D.Phil.",
    role: "Assistant Professor",
    group: "Peneliti",
    specialization:
      "Tropical Algebra, Max-Plus Linear Systems, Formal Verification, SMT, Latin Square",
    education: "D.Phil. — University of Oxford, Inggris",
    email: "syifaul.mufid@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=E8_BanAAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=56431051900",
    orcid: "https://orcid.org/0000-0003-0817-1106",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/6113411",
    aliases: [
      "Muhammad Syifa'ul Mufid",
      "Muhammad Syifaul Mufid",
      "M. S. Mufid",
      "Syifa'ul Mufid",
    ],
    image: "/images/tim/muhammad-syifaul-mufid.jpg",
  },
  {
    slug: "sunarsini",
    name: "Dr. Sunarsini, S.Si., M.Si.",
    role: "Assistant Professor",
    group: "Peneliti",
    specialization: "Functional Analysis, Fixed Point Theorem",
    education: "S2 Matematika — Universitas Gadjah Mada",
    email: "sunarsini@its.ac.id",
    scholar:
      "https://scholar.google.co.id/citations?user=Dm9aYCAAAAAJ&hl=id&oi=ao",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57209460978",
    orcid: "https://orcid.org/0000-0002-5352-3820",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/5998517",
    aliases: ["Sunarsini", "Sunarsini Sunarsini"],
    image: "/images/tim/sunarsini.jpg",
  },
  {
    slug: "soleha",
    name: "Soleha, S.Si., M.Si.",
    role: "Assistant Professor",
    group: "Peneliti",
    specialization: "Graph Algebra, Fuzzy Logic, Near Approximation",
    education: "S2 Matematika — Institut Teknologi Bandung",
    email: "soleha@its.ac.id",
    scholar: "https://scholar.google.co.id/citations?user=L_ayIOYAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57201685909",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/6062203",
    aliases: ["Soleha", "Soleha Soleha", "S. Soleha"],
    image: "/images/tim/soleha.jpg",
  },
  {
    slug: "wahyu-fistia-doctorina",
    name: "Dra. Wahyu Fistia Doctorina, M.Si.",
    role: "Assistant Professor",
    group: "Peneliti",
    specialization: "Environmental Spatial Data Science",
    education: "S2 Matematika — Institut Teknologi Sepuluh Nopember",
    email: "wahyu_fistia@its.ac.id",
    sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/6198717",
    aliases: ["Wahyu Fistia Doctorina", "W. F. Doctorina"],
    image: "/images/tim/wahyu-fistia-doctorina.jpg",
  },
  {
    slug: "mohamad-ilham-dwi-firmansyah",
    name: "Dr. Mohamad Ilham Dwi Firmansyah, S.Mat., M.Mat.",
    role: "Peneliti",
    group: "Peneliti",
    specialization:
      "Quantum Mathematics, Quantum Computing, Wavelet Analysis, Algebra, Max-Plus Algebra",
    education: "S3 Matematika — Institut Teknologi Sepuluh Nopember",
    email: "ilhamdf@its.ac.id",
    scholar: "https://scholar.google.com/citations?user=ZoOZYFUAAAAJ&hl=id",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=59497061100",
    orcid: "https://orcid.org/0009-0005-1368-9788",
    aliases: [
      "Mohamad Ilham Dwi Firmansyah",
      "M. I. D. Firmansyah",
      "Ilham Dwi Firmansyah",
    ],
    image: "/images/tim/mohamad-ilham-dwi-firmansyah.jpeg",
  },
];

export const allMembers: TeamMember[] = [...leadership, ...researchers];

export const students: StudentMember[] = [
  {
    name: "Ahmad Hisbu Zakiyudin",
    level: "S3",
    topic: "Teorema Titik Tetap pada Ruang Metrik Quasi dan Persamaan Panas",
    supervisor: "Dr. mont. Kistosil Fahim, S.Si., M.Si.",
  },
  {
    name: "Dzaky Muhammad",
    level: "S2",
    topic: "Transformasi Wavelet Haar-q dan Sistem Ruang Keadaan Linear",
    supervisor: "Dr. mont. Kistosil Fahim, S.Si., M.Si.",
  },
  {
    name: "Acep Taryana",
    level: "S3",
    topic: "Verifikasi Formal Sistem Rekam Medis Elektronis Berwaktu",
    supervisor: "Dr. Dieky Adzkiya, S.Si., M.Si.",
  },
  {
    name: "Falda Isna Andini",
    level: "S2",
    topic: "Dimensi Metrik Ketetanggaan Nonlokal pada Graf",
    supervisor: "Prof. Dr. Dra. Rinurwati, M.Si.",
  },
  {
    name: "Qonita Qurratu Aini",
    level: "S2",
    topic: "Operator Komposisi Aljabar pada Himpunan Fuzzy Soft Intuisionistik",
    supervisor: "Dr. Dian Winda Setyawati, S.Si., M.Si.",
  },
];

function mergePublications(): Publication[] {
  const syncedItems = Array.isArray(syncedCitations.items)
    ? (syncedCitations.items as Publication[])
    : [];
  const byDoi = new Map<string, Publication>();
  for (const pub of syncedItems) {
    if (pub.doi) {
      byDoi.set(pub.doi.toLowerCase(), pub);
    }
  }
  return Array.from(byDoi.values()).sort(
    (a, b) => b.year - a.year || a.title.localeCompare(b.title),
  );
}

export const citationsSyncedAt: string | null =
  syncedCitations.syncedAt ?? null;
export const publications: Publication[] = mergePublications();

export function normalizeAcademicName(name: string): string {
  return name
    .replace(/[’'`]/g, "")
    .replace(
      /\b(Prof|Dr\.?\s*mont|Dr|Dra|Drs|Ir|H|Hj)\.\s*/gi,
      "",
    )
    .replace(
      /,?\s*\b(S\.Mat|S\.Si|M\.Mat|M\.Si|M\.Sc|M\.Pd|M\.S|Ph\.D|D\.Phil)\.?/gi,
      "",
    )
    .replace(/[.,]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function getMemberMatchKeys(member: TeamMember): string[] {
  const keys = new Set<string>();
  const primary = normalizeAcademicName(member.name);
  if (primary) keys.add(primary);
  for (const alias of member.aliases ?? []) {
    const normalized = normalizeAcademicName(alias);
    if (normalized) keys.add(normalized);
  }
  return Array.from(keys);
}

function authorMatchesMember(author: string, member: TeamMember): boolean {
  const normalizedAuthor = normalizeAcademicName(author);
  if (!normalizedAuthor) return false;
  const keys = getMemberMatchKeys(member);
  if (keys.includes(normalizedAuthor)) return true;
  const authorTokens = normalizedAuthor.split(" ");
  if (authorTokens.length === 1 && keys.includes(authorTokens[0])) return true;
  const firstOnly = authorTokens[0];
  const lastOnly = authorTokens[authorTokens.length - 1];
  if (firstOnly === lastOnly && keys.includes(firstOnly)) return true;
  return keys.some((key) => {
    const keyTokens = key.split(" ");
    if (keyTokens.length < 2) return false;
    return (
      keyTokens[keyTokens.length - 1] === lastOnly &&
      keyTokens[0][0] === authorTokens[0][0] &&
      (authorTokens[0].length === 1 || keyTokens[0] === authorTokens[0])
    );
  });
}

export function getMemberBySlug(slug: string): TeamMember | undefined {
  return allMembers.find((member) => member.slug === slug);
}

export function getMemberInitials(name: string): string {
  const clean = normalizeAcademicName(name);
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getMemberPublications(member: TeamMember): Publication[] {
  return publications.filter((pub) =>
    pub.authors.some((author) => authorMatchesMember(author, member)),
  );
}

export function getMemberProjects(member: TeamMember): ResearchProject[] {
  return researchProjects.filter(
    (project) =>
      authorMatchesMember(project.pi, member) ||
      project.team.some((t) => authorMatchesMember(t, member)),
  );
}

export function getMemberStudents(member: TeamMember): StudentMember[] {
  return students.filter((student) =>
    authorMatchesMember(student.supervisor, member),
  );
}

export function formatBibTeX(pub: Publication): string {
  const firstAuthor = (pub.authors[0] || "labaap")
    .split(/\s+/)
    .slice(-1)[0]
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const firstWord = pub.title
    .split(/\s+/)[0]
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const citeKey = `${firstAuthor}${pub.year}${firstWord}`;
  const entryType = pub.type === "Konferensi" ? "inproceedings" : "article";
  const lines = [
    `@${entryType}{${citeKey},`,
    `  author = {${pub.authors.join(" and ")}},`,
    `  title = {${pub.title}},`,
    `  ${pub.type === "Konferensi" ? "booktitle" : "journal"} = {${pub.journal}},`,
    `  year = {${pub.year}},`,
  ];
  if (pub.volume) lines.push(`  volume = {${pub.volume}},`);
  if (pub.issue) lines.push(`  number = {${pub.issue}},`);
  if (pub.pages) lines.push(`  pages = {${pub.pages}},`);
  if (pub.doi) lines.push(`  doi = {${pub.doi}},`);
  lines.push("}");
  return lines.join("\n");
}

export function getPublicationStats() {
  const total = publications.length;
  const q1 = publications.filter((p) => p.type === "Q1").length;
  const q2 = publications.filter((p) => p.type === "Q2").length;
  const years = Array.from(new Set(publications.map((p) => p.year))).sort(
    (a, b) => b - a,
  );
  return {
    total,
    q1,
    q2,
    latestYear: years[0] ?? new Date().getFullYear(),
    years,
  };
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Publikasi Aljabar Tropikal di Linear Algebra and its Applications",
    slug: "publikasi-laa-2026",
    excerpt:
      "Penelitian mengenai ruang eigen maxmin-omega dan over-aproksimasi berbasis zona oleh peneliti Lab AAP terbit di Linear Algebra and its Applications.",
    content: `Peneliti Laboratorium AAP ITS, Muhammad Syifa'ul Mufid, D.Phil., bersama kolaborator internasional mempublikasikan artikel berjudul "On the maxmin-ω eigenspaces and their over-approximation by zones" pada jurnal Linear Algebra and its Applications (2026).

Kajian ini memperdalam struktur spektral sistem linear max-min dan teknik aproksimasi poliedral menggunakan zona yang relevan untuk analisis sistem diskrit berwaktu dan verifikasi formal.

Publikasi ini melengkapi rangkaian riset aljabar max-plus dan aljabar tropikal yang secara konsisten dikembangkan di Departemen Matematika ITS.`,
    date: "28 Feb 2026",
    author: "Lab AAP ITS",
    category: "Publikasi",
    featured: true,
    tags: ["publikasi", "aljabar tropikal", "max-plus", "Q1"],
  },
  {
    id: 2,
    title:
      "Pengabdian Teknologi Informasi & AI untuk Pengajaran Matematika MGMP Sidoarjo",
    slug: "pengabdian-mgmp-sidoarjo",
    excerpt:
      "Tim dosen Lab AAP menyelenggarakan pelatihan pemanfaatan teknologi informasi dan kecerdasan buatan bagi guru matematika MGMP SMA/MA Kabupaten Sidoarjo.",
    content: `Tim peneliti Laboratorium AAP ITS melaksanakan kegiatan pengabdian masyarakat berupa pelatihan pemanfaatan teknologi informasi dan kecerdasan buatan dalam pengajaran matematika bagi anggota MGMP SMA/MA Kabupaten Sidoarjo.

Kegiatan ini dipublikasikan pada jurnal Sewagati ITS dan melibatkan kolaborasi lintas dosen Lab AAP dalam menyusun modul pengajaran matematika yang interaktif serta berbasis penalaran.

Melalui pendampingan langsung, para guru diajak merancang media visualisasi dan evaluasi soal yang mendukung pemahaman konseptual siswa di kelas.`,
    date: "20 Feb 2026",
    author: "Lab AAP ITS",
    category: "Kegiatan",
    featured: true,
    tags: ["pengabdian", "pembelajaran", "MGMP", "teknologi"],
  },
  {
    id: 3,
    title:
      "Verifikasi Deadlock Sistem Rekam Medis Elektronis Menggunakan UPPAAL",
    slug: "verifikasi-ehr-uppaal-2026",
    excerpt:
      "Tim Lab AAP menerbitkan kajian verifikasi formal alur alokasi ruang pada sistem rekam medis elektronis menggunakan UPPAAL.",
    content: `Dr. Dieky Adzkiya dan Muhammad Syifa'ul Mufid, D.Phil., bersama tim peneliti menerbitkan hasil riset "Deadlock Verification of the Room Allocation Workflow in an EHR System Using UPPAAL" di Computers, Materials and Continua (2026).

Riset ini menerapkan metode model checking berbasis timed automata untuk mendeteksi potensi deadlock pada alur kerja perangkat lunak layanan kesehatan sebelum tahap implementasi produksi.`,
    date: "15 Feb 2026",
    author: "Lab AAP ITS",
    category: "Publikasi",
    featured: false,
    tags: ["verifikasi formal", "UPPAAL", "sistem berwaktu"],
  },
  {
    id: 4,
    title: "Seminar Nasional Matematika 2026 di Departemen Matematika ITS",
    slug: "semnas-matematika-2026",
    excerpt:
      "Departemen Matematika ITS bersama kelompok riset Lab AAP menyelenggarakan forum ilmiah tahunan bidang analisis, aljabar, dan pembelajaran matematika.",
    content: `Seminar Nasional Matematika 2026 menghadirkan peneliti dan akademisi dari berbagai perguruan tinggi di Indonesia untuk mendiskusikan perkembangan terkini pada analisis fungsional, aljabar tropikal, teori graf, serta pembelajaran matematika.

Forum ini juga menjadi ajang diseminasi hasil tesis dan disertasi mahasiswa pascasarjana di lingkungan Departemen Matematika ITS.`,
    date: "10 Feb 2026",
    author: "Lab AAP ITS",
    category: "Kegiatan",
    featured: false,
    tags: ["seminar", "nasional", "konferensi"],
  },
];

export const researchProjects: ResearchProject[] = [
  {
    id: 1,
    title: "Aplikasi Fixed Point di Ruang Metrik Quasi",
    pi: "Dr. mont. Kistosil Fahim, S.Si., M.Si.",
    team: ["Prof. Dr. Drs. Mahmud Yunus, M.Si.", "Dr. Sunarsini, S.Si., M.Si."],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2023",
    status: "Completed",
    category: "Analisis",
    abstract:
      "Kajian eksistensi dan ketunggalan titik tetap pada ruang metrik quasi beserta aplikasinya pada masalah nilai awal dan persamaan diferensial.",
  },
  {
    id: 2,
    title:
      "Machine Learning and FBA in Predicting the Complexity of The Metabolic Network of Type 2 Diabetes Mellitus",
    pi: "Dr. mont. Kistosil Fahim, S.Si., M.Si.",
    team: [],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2023",
    status: "Completed",
    category: "Terapan",
    abstract:
      "Integrasi analisis keseimbangan fluks (Flux Balance Analysis) dan pemelajaran mesin untuk memprediksi kompleksitas jaringan metabolik diabetes melitus tipe 2.",
  },
  {
    id: 3,
    title: "Dimensi Metrik Nonlokal Graf Korona Lingkungan",
    pi: "Prof. Dr. Dra. Rinurwati, M.Si.",
    team: ["Dr. Dian Winda Setyawati, S.Si., M.Si.", "Soleha, S.Si., M.Si."],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2023",
    status: "Completed",
    category: "Aljabar",
    abstract:
      "Penentuan dimensi metrik nonlokal dan karakterisasi himpunan pembeda pada keluarga graf hasil operasi korona lingkungan.",
  },
  {
    id: 4,
    title:
      "Desain Kendali Mobil Tanpa Awak Menggunakan Satisfiability Modulo Theory untuk Mendukung Kemandirian Bangsa",
    pi: "Dr. Dieky Adzkiya, S.Si., M.Si.",
    team: ["Muhammad Syifa'ul Mufid, S.Si., M.Si., D.Phil."],
    funding: "Lembaga Dalam Negeri",
    amount: "Hibah Nasional",
    period: "2022 - 2023",
    status: "Completed",
    category: "Terapan",
    abstract:
      "Sintesis dan verifikasi pengontrol kendaraan otonom berbasis Satisfiability Modulo Theories (SMT) untuk menjamin kepatuhan spesifikasi keselamatan.",
  },
  {
    id: 5,
    title:
      "Verifikasi Formal Model Software Rekam Medis Elektronis Berwaktu (RME+)",
    pi: "Dr. Dieky Adzkiya, S.Si., M.Si.",
    team: ["Muhammad Syifa'ul Mufid, S.Si., M.Si., D.Phil."],
    funding: "Lembaga Dalam Negeri",
    amount: "Hibah Nasional",
    period: "2023",
    status: "Completed",
    category: "Terapan",
    abstract:
      "Pemodelan dan verifikasi formal properti kebebasan deadlock pada perangkat lunak rekam medis elektronis berwaktu.",
  },
  {
    id: 6,
    title:
      "Analisis Kendali Optimal Linear Quadratic Regulator Model Matematika Penyakit Mulut dan Kuku pada Sapi Ternak",
    pi: "Prof. Dr. Drs. Mahmud Yunus, M.Si.",
    team: [],
    funding: "Lembaga Dalam Negeri",
    amount: "Hibah Nasional",
    period: "2023",
    status: "Completed",
    category: "Terapan",
    abstract:
      "Formulasi model epidemiologi dan perancangan strategi kendali optimal untuk menekan penyebaran penyakit mulut dan kuku pada populasi ternak.",
  },
  {
    id: 7,
    title: "Dimensi Bi-Metrik dan Dimensi Metrik Sisi Komplemen Graf Korona",
    pi: "Prof. Dr. Dra. Rinurwati, M.Si.",
    team: [],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2022",
    status: "Completed",
    category: "Aljabar",
    abstract:
      "Analisis dimensi bi-metrik serta dimensi metrik sisi pada komplemen graf hasil perumuman operasi k-korona.",
  },
  {
    id: 8,
    title: "Pemetaan Aproksimasi pada Grup",
    pi: "Dr. Dian Winda Setyawati, S.Si., M.Si.",
    team: ["Soleha, S.Si., M.Si."],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2021",
    status: "Completed",
    category: "Aljabar",
    abstract:
      "Studi sifat aljabar pemetaan aproksimasi bawah dan atas yang diinduksi oleh relasi ekuivalensi pada struktur grup.",
  },
  {
    id: 9,
    title: "Konstruksi Graf Cayley atas Grup Permutasi",
    pi: "Soleha, S.Si., M.Si.",
    team: ["Dr. Dian Winda Setyawati, S.Si., M.Si."],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2021",
    status: "Completed",
    category: "Aljabar",
    abstract:
      "Konstruksi dan analisis sifat simetri serta konektivitas graf Cayley yang dibangkitkan oleh subhimpunan grup permutasi.",
  },
  {
    id: 10,
    title:
      "Teorema Titik Tetap Bersama untuk Dua Pemetaan pada Ruang Metrik Cone Lengkap",
    pi: "Dr. Sunarsini, S.Si., M.Si.",
    team: [],
    funding: "Dana Lokal ITS",
    amount: "Hibah Internal ITS",
    period: "2021",
    status: "Completed",
    category: "Analisis",
    abstract:
      "Pembuktian syarat cukup eksistensi titik tetap bersama dua pemetaan diri kontraktif pada ruang metrik cone lengkap.",
  },
  {
    id: 11,
    title:
      "Konvergensi Barisan dan Teorema Kontraktif Banach pada Ruang b-Metrik Rectangular",
    pi: "Dr. Sunarsini, S.Si., M.Si.",
    team: [],
    funding: "Dana Departemen",
    amount: "Hibah Departemen",
    period: "2018",
    status: "Completed",
    category: "Analisis",
    abstract:
      "Kajian konvergensi barisan Cauchy dan perumuman prinsip kontraksi Banach dalam struktur ruang b-metrik rectangular.",
  },
  {
    id: 12,
    title:
      "Abstraksi Berhingga pada Petri Net dan Aplikasinya pada Sistem Antrian",
    pi: "Dr. Dieky Adzkiya, S.Si., M.Si.",
    team: ["Prof. Dr. Subiono, M.Sc."],
    funding: "Dana Lokal ITS",
    amount: "Hibah Lokal",
    period: "2017",
    status: "Completed",
    category: "Aljabar",
    abstract:
      "Penyusunan abstraksi berhingga sistem kejadian diskrit berbasis Petri net dan aljabar max-plus untuk analisis sistem antrian.",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Seminar Nasional Matematika 2025",
    description:
      "Seminar Nasional Matematika di Departemen Matematika ITS yang dihadiri akademisi dan peneliti dari berbagai perguruan tinggi.",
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
    title: "Pelatihan Pengajaran Matematika MGMP Sidoarjo",
    description:
      "Pengabdian masyarakat pemanfaatan teknologi informasi dan AI dalam pengajaran matematika untuk guru SMA/MA.",
    date: "20 Feb 2026",
    category: "Workshop",
    images: [
      "/images/gallery/workshop-tech-1.jpg",
      "/images/gallery/workshop-tech-2.jpg",
    ],
  },
  {
    id: 3,
    title: "Pelatihan LaTeX Mahasiswa Matematika ITS",
    description:
      "Pelatihan penulisan ilmiah menggunakan LaTeX dan manajemen bibliografi BibTeX untuk mahasiswa.",
    date: "20 Jan 2026",
    category: "Workshop",
    images: ["/images/gallery/latex-1.jpg", "/images/gallery/latex-2.jpg"],
  },
  {
    id: 4,
    title: "Kolokium Riset Pascasarjana Lab AAP",
    description:
      "Presentasi perkembangan riset tesis dan disertasi bidang analisis, aljabar, dan pembelajaran matematika.",
    date: "10 Oct 2025",
    category: "Akademik",
    images: ["/images/gallery/wisuda-1.jpg", "/images/gallery/wisuda-2.jpg"],
  },
];

export const downloadItems: DownloadItem[] = [
  {
    id: 1,
    title: "Roadmap Penelitian Analisis & Aljabar",
    description:
      "Dokumen peta jalan penelitian Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS.",
    category: "Dokumen Resmi",
    fileType: "PDF",
    fileSize: "PDF ITS",
    date: "Resmi ITS",
    url: "https://www.its.ac.id/matematika/wp-content/uploads/sites/42/2018/08/Roadmap-Analisis-Aljabar.pdf",
  },
  {
    id: 2,
    title: "Roadmap Pengabdian Lab AAP",
    description:
      "Peta jalan pengabdian masyarakat Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika ITS.",
    category: "Dokumen Resmi",
    fileType: "PDF",
    fileSize: "PDF ITS",
    date: "Resmi ITS",
    url: "https://www.its.ac.id/matematika/wp-content/uploads/sites/42/2018/08/Road-Map-Laboratorium-Analisi-Aljabar-dan-Pembelajaran-Matematika.pdf",
  },
  {
    id: 3,
    title: "Staff Handbook Departemen Matematika ITS",
    description:
      "Buku panduan profil dosen, kepakaran, dan struktur laboratorium Departemen Matematika ITS.",
    category: "Panduan Akademik",
    fileType: "PDF",
    fileSize: "PDF ITS",
    date: "Des 2026",
    url: "https://www.its.ac.id/matematika/wp-content/uploads/sites/42/2026/12/Staff-Handbook-Mathematics-ITS.pdf",
  },
  {
    id: 4,
    title: "Template LaTeX Tugas Akhir & Paper",
    description:
      "Template LaTeX penulisan karya ilmiah sesuai pedoman Departemen Matematika ITS.",
    category: "Template",
    fileType: "ZIP",
    fileSize: "1.2 MB",
    date: "Jan 2026",
    url: "#",
  },
];

export const alumniData: AlumniMember[] = [
  {
    id: 1,
    name: "Dr. Mohamad Ilham Dwi Firmansyah, S.Mat., M.Mat.",
    graduationYear: 2025,
    degree: "S3",
    thesisTitle:
      "Transformasi Wavelet Kuantum dan Jalan Acak Kuantum atas Aljabar Max-Plus",
    supervisor: "Prof. Dr. Subiono, M.Sc.",
    currentPosition: "Dosen",
    currentInstitution: "Departemen Matematika ITS",
  },
  {
    id: 2,
    name: "Nirmala Mega Rosyidah, M.Mat.",
    graduationYear: 2024,
    degree: "S2",
    thesisTitle: "The Complement-Edge Dimension of Corona Graphs",
    supervisor: "Prof. Dr. Dra. Rinurwati, M.Si.",
    currentPosition: "Peneliti / Akademisi",
    currentInstitution: "Alumni Pascasarjana ITS",
  },
  {
    id: 3,
    name: "Imam Fauzi, M.Mat.",
    graduationYear: 2025,
    degree: "S2",
    thesisTitle:
      "Model Kendali Prediktif Sistem Lini Produksi Berbasis Aljabar Max-Plus",
    supervisor: "Dr. Dieky Adzkiya, S.Si., M.Si.",
    currentPosition: "Analis Sistem",
    currentInstitution: "Alumni Pascasarjana ITS",
  },
];

export const faqData: FAQ[] = [
  {
    question: "Bagaimana cara mendaftar sebagai mahasiswa S2/S3 di Lab AAP?",
    answer:
      "Silakan mendaftar melalui sistem penerimaan mahasiswa baru ITS dan pilih program studi Matematika. Setelah diterima, Anda dapat memilih topik dan pembimbing dari Laboratorium AAP.",
  },
  {
    question: "Apakah Lab AAP menerima mahasiswa magang atau riset bersama?",
    answer:
      "Ya, Laboratorium AAP menerima kolaborasi riset, kunjungan peneliti, dan bimbingan magang akademik. Hubungi sekretariat Departemen Matematika ITS atau dosen terkait melalui email resmi @its.ac.id.",
  },
  {
    question: "Apa saja fokus penelitian utama Lab AAP ITS?",
    answer:
      "Riset Lab AAP meliputi Analisis Matematika (analisis real, analisis fungsional, SPDE, teorema titik tetap), Aljabar (aljabar max-plus dan tropikal, teori graf, aproksimasi, logika fuzzy), Verifikasi Formal, serta Pembelajaran Matematika.",
  },
  {
    question: "Di mana lokasi Laboratorium AAP ITS?",
    answer:
      "Laboratorium AAP berlokasi di Gedung F dan Gedung T Lantai 2, Departemen Matematika, Fakultas Sains dan Analitika Data (FSAD), Kampus ITS Sukolilo, Surabaya.",
  },
];

export const contactInfo = [
  {
    icon: "MapPin" as const,
    title: "Alamat",
    details: [
      "Laboratorium AAP, Gedung F Lt. 2",
      "Departemen Matematika, FSAD ITS",
      "Institut Teknologi Sepuluh Nopember",
      "Kampus ITS Sukolilo, Surabaya 60111",
    ],
  },
  {
    icon: "Phone" as const,
    title: "Telepon",
    details: ["+62 31 5943351", "+62 31 5936399"],
  },
  {
    icon: "Mail" as const,
    title: "Email",
    details: ["fahim@its.ac.id", "matematika@its.ac.id"],
  },
  {
    icon: "Clock" as const,
    title: "Jam Operasional",
    details: ["Senin - Jumat: 08:00 - 16:00 WIB", "Sabtu - Minggu: Tutup"],
  },
];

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
