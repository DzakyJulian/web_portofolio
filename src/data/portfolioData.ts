export type HttpsUrl = `https://${string}`
export type ImagePath = `/images/${string}.${'jpg' | 'jpeg' | 'png' | 'webp' | 'svg'}`
export type AccentColor = 'sky' | 'mint' | 'peach' | 'yellow' | 'pink'
export type SectionId = 'about' | 'expertise' | 'skills' | 'projects' | 'experience' | 'contact'
export type ProjectCategoryId = 'web-full-stack' | 'desktop-data' | 'enterprise-pos'
export type RepositoryVisibility = 'public' | 'private'
export type CertificationType = 'test' | 'award' | 'certification' | 'program'
export type IconId =
  | 'UserRound'
  | 'Layers'
  | 'CodeXml'
  | 'FolderKanban'
  | 'BriefcaseBusiness'
  | 'Mail'
  | 'MessageCircle'
  | 'GitBranch'

export interface AcademicStanding {
  readonly value: number
  readonly max: number
  readonly semester: number
}

export interface SocialLink {
  readonly id: 'whatsapp' | 'github' | 'linkedin'
  readonly label: string
  readonly href: HttpsUrl
  readonly icon: IconId
}

export interface Profile {
  readonly fullName: string
  readonly displayName: string
  readonly shortName: string
  readonly primaryTitle: string
  readonly secondaryTitle: string
  readonly university: string
  readonly studyProgram: string
  readonly location: string
  readonly availability: string
  readonly tagline: string
  readonly about: readonly [string, string]
  readonly email: string
  readonly phone: string
  readonly socialLinks: readonly SocialLink[]
  readonly profileImage: ImagePath
  readonly organizationImage: ImagePath
  readonly cv: `/${string}.pdf`
  readonly gpa: AcademicStanding
}

export interface NavigationItem<Id extends SectionId = SectionId> {
  readonly id: Id
  readonly label: Capitalize<Id>
  readonly href: `#${Id}`
  readonly icon: IconId
}

export interface Competency {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly technologies: readonly string[]
  readonly accent: AccentColor
}

export interface SkillCategory {
  readonly id: string
  readonly title: string
  readonly skills: readonly string[]
}

export interface ProjectCategory {
  readonly id: ProjectCategoryId
  readonly label: 'Web Full-Stack' | 'Desktop & Data' | 'Enterprise & POS'
}

export interface ProjectCaseStudy {
  readonly overview: string
  readonly problem: string
  readonly solution: string
  readonly personalContribution: string
  readonly highlights: readonly string[]
  readonly technologies: readonly string[]
}

export interface Project {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly subtitle: string
  readonly category: ProjectCategoryId
  readonly description: string
  readonly technologies: readonly string[]
  readonly image: ImagePath
  readonly imageAlt: string
  readonly accentColor: AccentColor
  readonly repositoryUrl: HttpsUrl | null
  readonly repositoryVisibility: RepositoryVisibility
  readonly liveUrl: HttpsUrl | null
  readonly featured: boolean
  readonly caseStudy: ProjectCaseStudy
}

type MetricUnit = 'participants' | 'responses' | 'respondents' | 'views' | 'committees' | 'members'

export type AchievementMetric =
  | { readonly kind: 'rating'; readonly label: string; readonly value: number; readonly scaleMax: number }
  | { readonly kind: 'rating-range'; readonly label: string; readonly min: number; readonly max: number; readonly scaleMax: number }
  | { readonly kind: 'count'; readonly label: string; readonly value: number; readonly unit: MetricUnit }
  | { readonly kind: 'count-range'; readonly label: string; readonly min: number; readonly max: number; readonly unit: MetricUnit }

export interface ExperienceAchievement {
  readonly id: string
  readonly description: string
  readonly metrics?: readonly AchievementMetric[]
}

export interface Experience {
  readonly id: string
  readonly position: string
  readonly organization: string
  readonly period: string
  readonly achievements: readonly ExperienceAchievement[]
}

export interface Education {
  readonly id: string
  readonly institution: string
  readonly degree: string | null
  readonly major: string | null
  readonly period: string
  readonly gpa: AcademicStanding | null
  readonly relevantCoursework: readonly string[]
}

export interface Certification {
  readonly id: string
  readonly title: string
  readonly issuer: string | null
  readonly year: number | null
  readonly type: CertificationType
  readonly score: number | null
  readonly credentialUrl: HttpsUrl | null
  readonly certificateImage: ImagePath | null
}

export const socialLinks: readonly SocialLink[] = [
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/6282125697616', icon: 'MessageCircle' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/DzakyJulian', icon: 'GitBranch' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/dzakyjulian', icon: 'BriefcaseBusiness' },
]

export const profile: Profile = {
  fullName: 'Dzaky Julian Putranto',
  displayName: 'DZAKY JULIAN PUTRANTO',
  shortName: 'Dzaky Julian',
  primaryTitle: 'Software Engineering Student',
  secondaryTitle: 'Full-Stack Developer',
  university: 'Universitas Pendidikan Indonesia',
  studyProgram: 'S1 Rekayasa Perangkat Lunak',
  location: 'Bandung, Indonesia',
  availability: 'AVAILABLE FOR INTERNSHIP',
  tagline: 'I build integrated full-stack systems, desktop apps, and digital solutions.',
  about: [
    'Mahasiswa S1 Rekayasa Perangkat Lunak di Universitas Pendidikan Indonesia dengan minat pada pengembangan web full-stack, aplikasi desktop, arsitektur sistem, dan analisis bisnis.',
    'Berpengalaman mengembangkan sistem informasi terintegrasi melalui proyek akademik, kolaborasi dengan mitra industri, dan program pengabdian masyarakat. Aktif dalam kepemimpinan organisasi serta pengembangan solusi digital berbasis kebutuhan pengguna.',
  ],
  email: 'dzakyjulian.dj@gmail.com',
  phone: '+62 821-2569-7616',
  socialLinks,
  profileImage: '/images/profil.jpg',
  organizationImage: '/images/organisasi.jpg',
  cv: '/CV_Dzaky_Julian_Putranto.pdf',
  gpa: { value: 3.89, max: 4, semester: 5 },
}

type SectionNavigationItem = { [Id in SectionId]: NavigationItem<Id> }[SectionId]

export const navigationItems: readonly SectionNavigationItem[] = [
  { id: 'about', label: 'About', href: '#about', icon: 'UserRound' },
  { id: 'expertise', label: 'Expertise', href: '#expertise', icon: 'Layers' },
  { id: 'skills', label: 'Skills', href: '#skills', icon: 'CodeXml' },
  { id: 'projects', label: 'Projects', href: '#projects', icon: 'FolderKanban' },
  { id: 'experience', label: 'Experience', href: '#experience', icon: 'BriefcaseBusiness' },
  { id: 'contact', label: 'Contact', href: '#contact', icon: 'Mail' },
]

export const competencies: readonly Competency[] = [
  {
    id: 'full-stack-web-development',
    title: 'Full-Stack Web Development',
    description: 'Mengembangkan aplikasi web dari antarmuka pengguna, logika bisnis, integrasi API, hingga pengelolaan basis data relasional.',
    technologies: ['Laravel', 'React', 'TypeScript', 'Inertia.js', 'Tailwind CSS'],
    accent: 'sky',
  },
  {
    id: 'desktop-application-development',
    title: 'Desktop Application Development',
    description: 'Membangun aplikasi desktop interaktif dengan integrasi pengolahan data, visualisasi, dan penyimpanan data lokal.',
    technologies: ['Python', 'PySide6', 'SQLite'],
    accent: 'mint',
  },
  {
    id: 'system-architecture',
    title: 'System Architecture',
    description: 'Merancang struktur aplikasi modular, hubungan antarentitas basis data, serta integrasi alur kerja antarmodul dalam sistem informasi.',
    technologies: ['System Design', 'Relational Database Modeling', 'Integrated Systems'],
    accent: 'peach',
  },
  {
    id: 'business-process-analysis',
    title: 'Business Process Analysis',
    description: 'Menganalisis kebutuhan pengguna dan menerjemahkan proses bisnis menjadi fitur perangkat lunak yang terstruktur.',
    technologies: ['Business Workflow', 'Quotation', 'Invoice', 'POS Systems'],
    accent: 'yellow',
  },
  {
    id: 'data-geospatial-analytics',
    title: 'Data & Geospatial Analytics',
    description: 'Mengolah dan mengintegrasikan data spasial, melakukan visualisasi geografis, serta mengevaluasi model analisis berbasis data.',
    technologies: ['Python', 'GeoPandas', 'Scikit-learn', 'Leaflet'],
    accent: 'pink',
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    description: 'Menerapkan pengembangan perangkat lunak modular, pengujian aplikasi, pengelolaan versi kode, dan kolaborasi dalam tim pengembang.',
    technologies: ['Git', 'GitHub', 'Software Testing', 'Code Review'],
    accent: 'sky',
  },
]

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    skills: ['Python', 'PHP', 'JavaScript', 'TypeScript', 'SQL', 'C++'],
  },
  {
    id: 'frameworks-libraries',
    title: 'Frameworks & Libraries',
    skills: ['Laravel', 'React', 'Inertia.js', 'Blade', 'Tailwind CSS', 'PySide6', 'Scikit-learn', 'GeoPandas', 'Leaflet'],
  },
  {
    id: 'database-data-processing',
    title: 'Database & Data Processing',
    skills: ['MySQL', 'SQLite', 'Relational Database Modeling', 'Data Preprocessing', 'Feature Engineering', 'Data Visualization'],
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Composer', 'Vite', 'Midtrans'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    skills: ['Leadership', 'Project Management', 'Problem Solving', 'Analytical Thinking', 'Team Collaboration', 'Decision Making', 'Public Speaking', 'Strategic Planning'],
  },
]

export const projectCategories: readonly ProjectCategory[] = [
  { id: 'web-full-stack', label: 'Web Full-Stack' },
  { id: 'desktop-data', label: 'Desktop & Data' },
  { id: 'enterprise-pos', label: 'Enterprise & POS' },
]

const projectTechnologies = {
  meditech: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL', 'JavaScript'],
  zawjan: ['Laravel', 'React', 'TypeScript', 'Inertia.js', 'Tailwind CSS'],
  caist: ['Python', 'PySide6', 'Scikit-learn', 'GeoPandas', 'Leaflet', 'SQLite', 'Pandas', 'NumPy'],
  tskuy: ['Laravel', 'Blade', 'Tailwind CSS', 'JavaScript', 'MySQL', 'Midtrans'],
  sirkula: ['Laravel', 'Blade', 'JavaScript', 'MySQL'],
} as const

export const projects: readonly Project[] = [
  {
    id: 'meditech',
    slug: 'meditech',
    title: 'MediTech',
    subtitle: 'Business Management System',
    category: 'enterprise-pos',
    description: 'Sistem informasi berbasis web untuk mendukung pengelolaan operasional PT Meditech Cipta Inovasi, meliputi penawaran harga, penjualan, administrasi keuangan, laporan keuangan, dan company profile.',
    technologies: projectTechnologies.meditech,
    image: '/images/meditech.png',
    imageAlt: 'Tampilan sistem pengelolaan bisnis MediTech',
    accentColor: 'sky',
    repositoryUrl: null,
    repositoryVisibility: 'private',
    liveUrl: null,
    featured: true,
    caseStudy: {
      overview: 'MediTech mendukung operasional PT Meditech Cipta Inovasi melalui modul penawaran, penjualan, dan keuangan, serta menyediakan company profile.',
      problem: 'Penawaran harga perlu mendukung perhitungan diskon dan pajak, persetujuan, serta keterkaitan dengan proses penjualan.',
      solution: 'Modul Quotation mengelola item dan perhitungan penawaran, mendukung approval workflow, dan terintegrasi dengan Sales Order.',
      personalContribution: 'Bertanggung jawab mengembangkan modul Quotation, termasuk pengelolaan item, perhitungan harga, diskon dan pajak, mekanisme persetujuan, serta integrasi dengan Sales Order.',
      highlights: ['Quotation management', 'Approval workflow', 'Discount and tax calculation', 'Sales Order integration', 'Role-based authorization', 'Document printing'],
      technologies: projectTechnologies.meditech,
    },
  },
  {
    id: 'zawjan',
    slug: 'zawjan',
    title: 'Zawjan',
    subtitle: 'Islamic Matchmaking Platform',
    category: 'web-full-stack',
    description: "Platform ta'aruf berbasis web yang mendukung proses pencarian pasangan dengan memperhatikan privasi pengguna dan prinsip syariat Islam.",
    technologies: projectTechnologies.zawjan,
    image: '/images/zawjan.png',
    imageAlt: "Tampilan platform ta'aruf Zawjan",
    accentColor: 'mint',
    repositoryUrl: 'https://github.com/halal-in/halalin',
    repositoryVisibility: 'public',
    liveUrl: null,
    featured: true,
    caseStudy: {
      overview: "Zawjan menyediakan sarana pencarian pasangan untuk proses ta'aruf dengan mempertimbangkan privasi pengguna.",
      problem: "Pengguna perlu mencari kandidat tanpa membuka informasi profil di luar hak akses sesuai status ta'aruf.",
      solution: "Direktori kandidat menyediakan pencarian, filter, dan halaman detail, dengan pembatasan akses di backend berdasarkan status proses ta'aruf.",
      personalContribution: "Mengembangkan direktori kandidat, pencarian dan filter profil, halaman detail kandidat, serta pengaturan hak akses berdasarkan status proses ta'aruf.",
      highlights: ['Candidate directory', 'Search and filtering', 'Candidate profile details', 'Privacy controls', 'Backend access restrictions', 'Automated feature testing'],
      technologies: projectTechnologies.zawjan,
    },
  },
  {
    id: 'caist',
    slug: 'caist',
    title: 'CAIST',
    subtitle: 'Flood Monitoring & Prediction System',
    category: 'desktop-data',
    description: 'Aplikasi desktop untuk pemantauan hidrometeorologi dan pemeringkatan indeks banjir H+1 pada 611 desa dan kelurahan di Bandung Raya melalui integrasi data cuaca, informasi geografis, dan data historis.',
    technologies: projectTechnologies.caist,
    image: '/images/caist.png',
    imageAlt: 'Tampilan aplikasi pemantauan hidrometeorologi CAIST',
    accentColor: 'sky',
    repositoryUrl: 'https://github.com/Nugihtl/caist',
    repositoryVisibility: 'public',
    liveUrl: null,
    featured: true,
    caseStudy: {
      overview: 'CAIST menggabungkan data cuaca, geografis, dan historis untuk pemantauan hidrometeorologi di Bandung Raya.',
      problem: 'Data cuaca dan data historis perlu dihubungkan dengan wilayah administratif agar kondisi tiap wilayah dapat dipantau dan indeks H+1 dapat dibandingkan.',
      solution: 'Aplikasi menyediakan visualisasi geospasial interaktif dan peringkat indeks banjir H+1. Indeks digunakan untuk pemeringkatan, bukan sebagai probabilitas banjir terkalibrasi.',
      personalContribution: 'Berkontribusi dalam pengolahan dataset, pembentukan target H+1, ekstraksi data curah hujan CHIRPS, pembagian data berdasarkan waktu, dan evaluasi model pembanding.',
      highlights: ['611 desa dan kelurahan', '80 kecamatan dalam panel historis', '345.760 baris data historis', 'Interactive geospatial visualization', 'Hydrometeorological monitoring', 'H+1 flood index ranking', 'Historical model evaluation'],
      technologies: projectTechnologies.caist,
    },
  },
  {
    id: 'tskuy',
    slug: 'tskuy',
    title: 'TSKUY Smart Kasir',
    subtitle: 'Point of Sale System',
    category: 'enterprise-pos',
    description: 'Sistem kasir digital yang mengintegrasikan pemesanan mandiri pelanggan, pengelolaan transaksi, proses pelayanan dapur, dan pembayaran digital.',
    technologies: projectTechnologies.tskuy,
    image: '/images/tskuy.png',
    imageAlt: 'Tampilan sistem kasir digital TSKUY Smart Kasir',
    accentColor: 'peach',
    repositoryUrl: 'https://github.com/Rheelz17/tskuy-smart-kasir',
    repositoryVisibility: 'public',
    liveUrl: null,
    featured: true,
    caseStudy: {
      overview: 'TSKUY Smart Kasir menghubungkan proses pemesanan, pelayanan dapur, transaksi, dan pembayaran dalam sistem POS.',
      problem: 'Pesanan mandiri pelanggan perlu diteruskan ke dapur dan dicatat dalam transaksi yang dapat tetap terbuka hingga siap dibayar.',
      solution: 'Sistem mendukung pemesanan mandiri melalui QR, riwayat pesanan, dan open bill, dengan integrasi pembayaran pada Midtrans sandbox.',
      personalContribution: 'Mengembangkan alur pemesanan pelanggan, riwayat transaksi, mekanisme open bill, serta integrasi proses pemesanan dan pembayaran Midtrans dalam lingkungan pengembangan.',
      highlights: ['QR-based self ordering', 'Open bill management', 'Order history', 'Customer and kitchen workflow', 'Midtrans sandbox integration'],
      technologies: projectTechnologies.tskuy,
    },
  },
  {
    id: 'sirkula',
    slug: 'sirkula',
    title: 'SIRKULA',
    subtitle: 'Waste Bank Management System',
    category: 'web-full-stack',
    description: 'Sistem informasi digital untuk mendukung operasional bank sampah dan kegiatan masyarakat RW 13 Babakan Sari, Kiaracondong, Bandung.',
    technologies: projectTechnologies.sirkula,
    image: '/images/sirkula.png',
    imageAlt: 'Tampilan sistem pengelolaan bank sampah SIRKULA',
    accentColor: 'mint',
    repositoryUrl: 'https://github.com/mirachelcindejona/sirkula13',
    repositoryVisibility: 'public',
    liveUrl: null,
    featured: true,
    caseStudy: {
      overview: 'SIRKULA merupakan proyek pengabdian masyarakat untuk mendukung pengelolaan bank sampah dan kegiatan warga RW 13 Babakan Sari.',
      problem: 'Pengurus membutuhkan pencatatan material dan setoran sampah, serta sarana untuk mengelola kegiatan masyarakat.',
      solution: 'Sistem mencatat material dan setoran sampah serta mendukung pengelolaan kegiatan masyarakat dengan validasi masukan dan penyimpanan relasional.',
      personalContribution: 'Berkontribusi dalam pengembangan fondasi modul pengelolaan material bank sampah, validasi data, dan integrasi basis data relasional.',
      highlights: ['Waste material management', 'Input validation', 'Relational database integration', 'Waste deposit tracking', 'Community activity management', 'Community service project'],
      technologies: projectTechnologies.sirkula,
    },
  },
]

export const experiences: readonly Experience[] = [
  {
    id: 'himarpl-ketua-badan-eksekutif',
    position: 'Ketua Badan Eksekutif',
    organization: 'HIMARPL UPI',
    period: '2026–2027',
    achievements: [
      {
        id: 'kepuasan-program-kerja',
        description: 'Memimpin arah kebijakan program kerja HIMARPL UPI Kampus Cibiru.',
        metrics: [{ kind: 'rating-range', label: 'Kepuasan program', min: 4.08, max: 4.92, scaleMax: 5 }],
      },
      {
        id: 'marutalks-2026',
        description: 'Mengawal pelaksanaan MaruTalks 2026.',
        metrics: [{ kind: 'rating', label: 'Kepuasan', value: 4.92, scaleMax: 5 }],
      },
      {
        id: 'one-day-with-himarpl',
        description: 'Mengawal pelaksanaan One Day With HIMARPL.',
        metrics: [{ kind: 'rating', label: 'Kepuasan', value: 4.49, scaleMax: 5 }],
      },
      {
        id: 'mabim-rpl-2026',
        description: 'Mereformasi pelaksanaan MABIM RPL 2026.',
        metrics: [
          { kind: 'rating', label: 'Kepuasan', value: 4.31, scaleMax: 5 },
          { kind: 'count', label: 'Jumlah tanggapan', value: 44, unit: 'responses' },
          { kind: 'rating', label: 'Relevansi materi', value: 4.79, scaleMax: 5 },
        ],
      },
      {
        id: 'workshop-rpl-2026',
        description: 'Mendorong pengembangan kompetensi praktis melalui Workshop RPL 2026 bersama praktisi.',
        metrics: [{ kind: 'count', label: 'Jumlah peserta', value: 25, unit: 'participants' }],
      },
      {
        id: 'rpl-goes-to-school-2026',
        description: 'Menggerakkan RPL Goes to School 2026 di SMAN 24 Bandung dan SMKN 2 Bandung.',
        metrics: [{ kind: 'count', label: 'Jumlah responden siswa', value: 80, unit: 'respondents' }],
      },
      {
        id: 'dies-natalis-rpl-7',
        description: 'Mengawal Dies Natalis RPL ke-7 melalui pameran karya dan edukasi game development.',
      },
    ],
  },
  {
    id: 'himarpl-wakil-kepala-kominfo',
    position: 'Wakil Kepala Departemen KOMINFO',
    organization: 'HIMARPL UPI',
    period: '2025–2026',
    achievements: [
      {
        id: 'koordinasi-kominfo',
        description: 'Mengoordinasikan staf departemen KOMINFO dalam pelaksanaan program dan publikasi digital.',
      },
      {
        id: 'tayangan-instagram',
        description: 'Berkontribusi dalam pengelolaan konten Instagram organisasi.',
        metrics: [{ kind: 'count', label: 'Tayangan tertinggi', value: 11_000_000, unit: 'views' }],
      },
      {
        id: 'kepanitiaan-publikasi-dokumentasi',
        description: 'Memimpin Divisi Publikasi dan Dokumentasi dalam kepanitiaan tingkat program studi hingga fakultas.',
        metrics: [{ kind: 'count', label: 'Jumlah kepanitiaan', value: 4, unit: 'committees' }],
      },
      {
        id: 'kepemimpinan-anggota',
        description: 'Memimpin anggota pada setiap kepanitiaan.',
        metrics: [{ kind: 'count-range', label: 'Jumlah anggota per kepanitiaan', min: 5, max: 7, unit: 'members' }],
      },
      {
        id: 'penghargaan-best-executive',
        description: 'Meraih Best Executive Triwulan Pertama dan Best Executive Setengah Periode.',
      },
    ],
  },
]

export const education: readonly Education[] = [
  {
    id: 'universitas-pendidikan-indonesia',
    institution: profile.university,
    degree: profile.studyProgram,
    major: null,
    period: 'November 2024 – Sekarang',
    gpa: profile.gpa,
    relevantCoursework: [
      'Pengembangan Aplikasi Terdistribusi',
      'Pemrograman Mobile',
      'Kapita Selekta',
      'Etika Profesi dan Kemampuan Berkomunikasi',
      'Kecerdasan Buatan',
    ],
  },
  {
    id: 'smk-negeri-6-kota-bekasi',
    institution: 'SMK Negeri 6 Kota Bekasi',
    degree: null,
    major: 'Rekayasa Perangkat Lunak',
    period: '2021–2024',
    gpa: null,
    relevantCoursework: [],
  },
]

export const certifications: readonly Certification[] = [
  {
    id: 'english-proficiency-test',
    title: 'English Proficiency Test',
    issuer: 'UPI Language Center',
    year: 2026,
    type: 'test',
    score: 540,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'best-executive-triwulan-pertama',
    title: 'Best Executive Triwulan Pertama',
    issuer: 'HIMARPL UPI',
    year: 2025,
    type: 'award',
    score: null,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'best-executive-setengah-periode',
    title: 'Best Executive Setengah Periode',
    issuer: 'HIMARPL UPI',
    year: 2025,
    type: 'award',
    score: null,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'sertifikasi-kompetensi-keahlian-rpl',
    title: 'Sertifikasi Kompetensi Keahlian Rekayasa Perangkat Lunak',
    issuer: 'SMKN 6 Kota Bekasi',
    year: 2024,
    type: 'certification',
    score: null,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'technician-certification',
    title: 'Technician Certification',
    issuer: 'Samsung Tech Institute',
    year: 2024,
    type: 'certification',
    score: null,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'samsung-innovation-campus-batch-4',
    title: 'Samsung Innovation Campus Batch 4',
    issuer: 'Skilvul',
    year: 2023,
    type: 'program',
    score: null,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'uji-kemahiran-berbahasa-indonesia',
    title: 'Uji Kemahiran Berbahasa Indonesia',
    issuer: 'TUKBI Pusat Jakarta',
    year: null,
    type: 'test',
    score: null,
    credentialUrl: null,
    certificateImage: null,
  },
  {
    id: 'toeic',
    title: 'TOEIC',
    issuer: null,
    year: 2023,
    type: 'test',
    score: 760,
    credentialUrl: null,
    certificateImage: null,
  },
]
