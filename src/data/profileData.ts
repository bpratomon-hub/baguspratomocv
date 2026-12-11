export interface EducationItem {
  id: string;
  level: string;
  shortLabel: string;
  school: string;
  logo: string;
  logoAlt: string;
  hasWhiteLogoBg?: boolean;
  program: string;
  period: string;
  achievement: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  status: string;
  period: string;
  description: string;
  bullets?: { label: string; detail: string }[];
  accent: 'emerald' | 'amber';
}

export interface OrganizationItem {
  id: string;
  org: string;
  role: string;
  period: string;
  contribution: string;
  badge?: string;
}

export interface CarouselSlide {
  id: string;
  tag: string;
  title: string;
  date: string;
  accountHandle: string;
  url: string;
  gradient: string;
  emoji: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  flipbookUrl?: string;
  copyrightId?: string;
  copyrightDate?: string;
  accent: 'emerald' | 'amber';
}

export interface WebProductItem {
  id: string;
  title: string;
  url: string;
  displayUrl: string;
  target: string;
  description: string;
  features: string[];
}

export interface PublicationItem {
  id: number;
  title: string;
  authors: string;
  journal: string;
  year: number;
  monthLabel: string;
  citations: number;
  isFirstAuthor: boolean;
  sintaTier?: string;
  isI10?: boolean;
  doi?: string;
  summary: string;
  extraNotes?: { problem: string; solution: string };
}

export type BookCategoryFilter =
  | 'Semua'
  | 'Pendidikan & Psikologi Digital'
  | 'Filsafat'
  | 'Sejarah Sains'
  | 'Hukum & Etika';

export interface BookItem {
  id: string;
  title: string;
  subtitle?: string;
  categoryLabel: string;
  filterCategory: Exclude<BookCategoryFilter, 'Semua'>;
  codeType: 'QRCBN' | 'QCBN';
  codeNumber: string;
  publishLabel: string;
  scholarNote?: string;
  price: string;
  citationsCount?: number;
  instagramUrl?: string;
  instagramDate?: string;
  availabilityNote?: string;
  synopsis: string[];
  promoQuote: string;
  coverTheme: {
    from: string;
    to: string;
    accent: string;
  };
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  validity: string;
  credentialId: string;
  kind: string;
  description: string;
}

export const PROFILE_DATA = {
  name: 'Bagus Pratomo Nusantoro, S.Pd.',
  shortName: 'Bagus Pratomo Nusantoro',
  headline: 'Mahasiswa Magister Pendidikan Biologi UNY',
  taglineId:
    'Mahasiswa Magister Pendidikan Biologi UNY yang memiliki ketertarikan dan minat di dunia pendidikan, khususnya biologi dan keberlanjutan.',
  taglineEn:
    "Master's Student in Biology Education at UNY with a strong interest in education, particularly biology and sustainability.",
  photo: '/assets/aistudio/1783004629062_fdc50bb0.png',
  photoAlt: 'Foto Bagus Pratomo Nusantoro berjas almamater biru',
  emails: ['baguspratomonusantoro@gmail.com', 'baguspratomo.2025@student.uny.ac.id'],
  phone: '+6281258451647',
  whatsappUrl:
    'https://wa.me/6281258451647?text=Halo%20Bagus%2C%20saya%20ingin%20berdiskusi%20mengenai%20kolaborasi%20pendidikan%20biologi%2C%20riset%2C%20atau%20karya%20buku.',
  links: {
    instagram: 'https://www.instagram.com/baguspratomo_n?hvrq=MXRxanNybDcxNXM5aQ==',
    youtube: 'https://youtube.com/@baguspratomonusantoro-n2m?si=2DMLx0WGrGMBRrVh',
    linkedin: 'https://www.linkedin.com/in/bagus-pratomo-nusantoro-36622422a/',
    scholar: 'https://scholar.google.com/citations?user=5zFE9NQAAAAJ&hl=en',
    researchgate: 'https://www.researchgate.net/profile/Bagus-Pratomo-Nusantoro',
  },
  socialLogos: {
    youtube: '/assets/aistudio/image_8124d57c.png',
    instagram: '/assets/aistudio/image_6c59a087.png',
    linkedin: '/assets/aistudio/image_96367cb1.png',
    scholar: '/assets/aistudio/image_5c441891.png',
    researchgate: '/assets/aistudio/image_06613648.png',
    whatsapp: '/assets/aistudio/image_6016fcca.png',
    gmail: '/assets/aistudio/image_e65769d8.png',
    sdgs: '/assets/aistudio/image_86bdc255.png',
  },
  metrics: {
    gpaS2: '3,98',
    citations: 29,
    hIndex: 3,
    i10Index: 1,
    verifiedWorks: 12,
    books: 5,
    patents: 1,
  },
  highlightStrip: [
    { label: '7 Artikel Jurnal', target: '#riset', detail: 'Google Scholar · 29 Sitasi' },
    { label: '4 Produk Inovasi', target: '#proyek', detail: '4 Flipbook Heyzine · 1 Hak Cipta' },
    { label: '2 Website Edu', target: '#proyek-web', detail: 'BagusEdu & Tomo Edu' },
  ],
  about: {
    paragraphs: [
      'Mahasiswa Magister Pendidikan Biologi di Universitas Negeri Yogyakarta dengan dedikasi tinggi terhadap inovasi pendidikan sains. Berbekal pengalaman praktis mengajar di tingkat sekolah menengah, saya berkomitmen menciptakan ekosistem belajar yang interaktif dan bermakna bagi peserta didik, dengan fokus riset pada pengembangan perangkat pembelajaran berbasis deep learning yang berorientasi pada SDGs dan selaras dengan kurikulum Education for Sustainable Development (ESD).',
      'Selain itu, saya aktif mengkaji pembelajaran multidisiplin STEM beserta dampaknya terhadap capaian belajar, serta melakukan meta-analisis penelitian dengan pendekatan biomatematika dalam cakupan global untuk dikembangkan ke dalam kerangka implementasi Kurikulum Merdeka. Saat ini saya juga tengah mendalami potensi kearifan lokal masyarakat adat Melayu dan Dayak di Kalimantan Barat sebagai sumber belajar kontekstual, dan terbuka untuk berkolaborasi dalam riset pendidikan sains maupun pengembangan kurikulum yang menjembatani sains modern dengan kearifan lokal.',
    ],
    pillars: [
      {
        number: '01',
        title: 'Inovasi Pembelajaran & ESD',
        description:
          'Mengembangkan perangkat ajar berbasis deep learning, Project-Based Learning, media Augmented Reality, dan simulasi genetika yang selaras dengan target SDGs dan Kurikulum Merdeka.',
      },
      {
        number: '02',
        title: 'STEM & Biomatematika',
        description:
          'Mengkaji integrasi biologi-matematika, tren publikasi STEM global melalui analisis bibliometrik Scopus, serta meta-analisis dampaknya terhadap kompetensi abad ke-21.',
      },
    ],
    positioningTiles: [
      {
        title: 'Pendidikan Biologi Modern',
        detail: 'STEM, deep learning, flipped classroom, augmented reality, dan biomatematika.',
      },
      {
        title: 'Keberlanjutan (SDGs & ESD)',
        detail: 'Perangkat pembelajaran isu sosio-saintifik dan konservasi lingkungan tropis.',
      },
      {
        title: 'Kearifan Lokal Kalbar',
        detail: 'Integrasi tradisi adat Melayu dan Dayak sebagai sumber belajar sains kontekstual.',
      },
      {
        title: 'Media & Literasi Publik',
        detail: 'Divisi MEDFO KMMD FMIPA UNY dan penulis 5 buku non-fiksi terbitan Guepedia.',
      },
    ],
  },
  // Urutan kronologis untuk Hero chip (SMA -> S1 -> S2) dibangun dari array terbalik
  education: [
    {
      id: 's2-uny',
      level: 'S2 (Magister)',
      shortLabel: 'UNY',
      school: 'Universitas Negeri Yogyakarta',
      logo: '/assets/aistudio/Logo-UNY-Corel-terbaru__3__34216e96.png',
      logoAlt: 'Logo Universitas Negeri Yogyakarta',
      program: 'Magister Pendidikan Biologi (FMIPA)',
      period: 'Agt 2025 – Sekarang',
      achievement: 'IPK 3,98',
      highlights: [
        'Fokus pada inovasi pembelajaran berbasis deep learning, ESD/SDGs, dan Case-Based Learning.',
        'Mengembangkan aplikasi web edukasi (BagusEdu & Tomo Edu) serta bahan ajar genetika GeneRush.',
        'Aktif di Divisi MEDFO KMMD FMIPA UNY 2026 & Pengkaji SPEKTRUM.',
      ],
    },
    {
      id: 's1-untan',
      level: 'S1 (Sarjana)',
      shortLabel: 'UNTAN',
      school: 'Universitas Tanjungpura',
      logo: '/assets/aistudio/Lambang_Universitas_Tanjungpura_cea25e90.png',
      logoAlt: 'Logo Universitas Tanjungpura',
      program: 'Pendidikan Biologi (FKIP), S.Pd.',
      period: 'Sep 2020 – Jul 2024',
      achievement: 'IPK 3,30',
      highlights: [
        'Menuntaskan S1 Pendidikan Biologi FKIP UNTAN dengan kontribusi aktif di Kampus Mengajar.',
        'Berperan sebagai Liaison Officer KKN Kebangsaan XI dengan capaian predikat nilai A.',
        'Menjabat Kepala Dinas Advokasi & Kesejahteraan Mahasiswa (Adkesma) BEM FKIP UNTAN.',
      ],
    },
    {
      id: 'sma-tayan',
      level: 'SMA',
      shortLabel: 'SMAN 1 Tayan Hulu',
      school: 'SMA Negeri 1 Tayan Hulu',
      logo: '/assets/aistudio/images__1__4fbfb308.jpeg',
      logoAlt: 'Logo SMA Negeri 1 Tayan Hulu',
      hasWhiteLogoBg: true,
      program: 'Jurusan Ilmu Pengetahuan Alam (IPA)',
      period: '2017 – 2020',
      achievement: 'Lulus',
      highlights: [
        'Menyelesaikan pendidikan menengah atas jurusan IPA di SMA Negeri 1 Tayan Hulu (2017–2020).',
      ],
    },
  ] as EducationItem[],
  experience: [
    {
      id: 'rms',
      role: 'Biology Teacher',
      organization: 'Lembaga Pendidikan Percontohan Rumah Matematika dan Sains',
      status: 'Kontrak',
      period: 'Februari 2025 – Juni 2025 (5 bulan)',
      description:
        'Mengajar mata pelajaran Biologi dengan pendekatan kontekstual dan penguatan pemahaman konsep sains di lingkungan lembaga pendidikan percontohan.',
      accent: 'emerald',
    },
    {
      id: 'ruangguru',
      role: 'Master Teacher',
      organization: 'Akademia by Ruangguru',
      status: 'Purnawaktu (Full-time)',
      period: 'Oktober 2024 – Februari 2025 (5 bulan)',
      description:
        'Berperan sebagai Master Teacher penuh waktu yang membimbing peserta didik secara intensif, menyusun strategi penyampaian materi yang mudah dipahami, dan mendampingi kesiapan akademik siswa.',
      accent: 'amber',
    },
    {
      id: 'dinsos',
      role: 'Magang Kemanusiaan',
      organization: 'Dinas Sosial Kota Pontianak — Kampus Merdeka',
      status: 'Magang',
      period: 'September 2023 – Desember 2023 (4 bulan)',
      description:
        'Terlibat langsung dalam program kemanusiaan dan layanan sosial masyarakat di bawah koordinasi Dinas Sosial Kota Pontianak melalui skema Kampus Merdeka.',
      accent: 'emerald',
    },
    {
      id: 'kampus-mengajar',
      role: 'Teacher',
      organization: 'Program Kampus Mengajar',
      status: 'Magang',
      period: 'Juli 2022 – Desember 2022 (6 bulan)',
      description:
        'Program Merdeka Belajar Kampus Merdeka (MBKM) untuk penguatan literasi, numerasi, serta pembelajaran sains kontekstual di sekolah menengah.',
      bullets: [
        {
          label: 'Akselerasi Literasi & Numerasi',
          detail:
            'Mengajar siswa kelas 7, 8, dan 9 SMP pada materi IPA dan Matematika untuk meningkatkan indeks literasi dan numerasi sekolah.',
        },
        {
          label: 'Perbaikan Miskonsepsi Sains',
          detail:
            'Melakukan intervensi pembelajaran pada topik Adaptasi Makhluk Hidup, meluruskan miskonsepsi "hidup di dua alam" menjadi konsep ilmiah "hidup di dua habitat".',
        },
        {
          label: 'Peningkatan Analisis Data',
          detail:
            'Membimbing siswa slow learners membaca tabel dan grafik sederhana guna memperkuat penalaran numerasi.',
        },
        {
          label: 'Pelestarian Budaya Lokal',
          detail:
            'Bertugas sebagai juri kompetisi tari tradisional Jepin pada perayaan HUT Kota Pontianak tahun 2022.',
        },
      ],
      accent: 'amber',
    },
  ] as ExperienceItem[],
  careerValueAdd: [
    {
      title: 'Kompetensi Pedagogik Teruji',
      detail:
        'Menggabungkan pengajaran tatap muka terstruktur dengan pengalaman ekosistem bimbingan belajar modern berskala nasional (Ruangguru).',
    },
    {
      title: 'Kesiapan Mengajar Lintas Jenjang',
      detail:
        'Berpengalaman menangani siswa SMP, SMA, hingga pelatihan guru MGMP Biologi Kota Pontianak.',
    },
  ],
  organizations: [
    {
      id: 'kmmd-uny',
      org: 'KMMD FMIPA UNY',
      role: 'Anggota / Staff Divisi MEDFO (Media dan Informasi) & Pengkaji SPEKTRUM',
      period: '2026',
      contribution:
        'Produksi desain komunikasi visual, publikasi kajian ilmiah SPEKTRUM (Biomatematika & Karhutla Kalbar), merchandise resmi, serta meraih Apresiasi Prestasi First Author Sinta 2 & Sinta 3.',
      badge: 'Terverifikasi @kmmd_fmipauny',
    },
    {
      id: 'bem-adkesma',
      org: 'BEM FKIP UNTAN',
      role: 'Kepala Dinas Advokasi & Kesejahteraan Mahasiswa',
      period: 'Jul 2023 – Nov 2024',
      contribution:
        'Mengadvokasi hak mahasiswa, menggagas layanan Adkesma Call Center, audiensi keringanan UKT, serta menyebarkan informasi beasiswa LPDP, BPI, dan Pemprov Kalbar.',
    },
    {
      id: 'kkn-kebangsaan',
      org: 'KKN Kebangsaan XI',
      role: 'Liaison Officer Desa Sungai Jaga A, Kab. Bengkayang',
      period: 'Jul – Agt 2023',
      contribution:
        'Pengabdian bidang pendidikan tingkat nasional dengan capaian predikat nilai A.',
      badge: 'Predikat Nilai A',
    },
    {
      id: 'bem-dept',
      org: 'BEM FKIP UNTAN',
      role: 'Wakil Kepala Departemen',
      period: 'Agt 2021 – Sep 2022',
      contribution: 'Koordinasi program kerja departemen di tingkat fakultas FKIP UNTAN.',
    },
    {
      id: 'ldsi',
      org: 'LDSI At Tarbawi',
      role: 'Staff Litbang',
      period: 'Jul 2021 – Mar 2022',
      contribution: 'Kajian dan pengembangan program keorganisasian mahasiswa FKIP UNTAN.',
    },
  ] as OrganizationItem[],
  carousels: {
    adkesma: [
      {
        id: 'adk-1',
        tag: 'Slot IG #1',
        title: 'Fungsionaris Adkesma',
        date: '7 Nov 2023',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-emerald-50 via-teal-50 to-white',
        emoji: '😎',
      },
      {
        id: 'adk-2',
        tag: 'Slot IG #2',
        title: 'Penggagas Call Center',
        date: '23 Nov 2023',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-amber-50 via-orange-50 to-white',
        emoji: '📞',
      },
      {
        id: 'adk-3',
        tag: 'Slot IG #3',
        title: 'Jembatan Info Wisuda',
        date: '10 Des 2023',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-sky-50 via-cyan-50 to-white',
        emoji: '🎓',
      },
      {
        id: 'adk-4',
        tag: 'Slot IG #4',
        title: 'Audiensi Keringanan UKT',
        date: '8 Mar 2024',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-teal-50 via-emerald-50 to-white',
        emoji: '🤝',
      },
      {
        id: 'adk-5',
        tag: 'Slot IG #5',
        title: 'Talkshow Beasiswa LPDP & BPI',
        date: '17 Mar 2024',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-indigo-50 via-sky-50 to-white',
        emoji: '🎙️',
      },
      {
        id: 'adk-6',
        tag: 'Slot IG #6',
        title: 'Juknis Penurunan UKT Smt Akhir',
        date: '21 Mar 2024',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-amber-50 via-yellow-50 to-white',
        emoji: '📄',
      },
      {
        id: 'adk-7',
        tag: 'Slot IG #7',
        title: 'Info Beasiswa Pemprov Kalbar',
        date: '18 Jul 2024',
        accountHandle: '@bemfkipuntan',
        url: 'https://www.instagram.com/bemfkipuntan/',
        gradient: 'from-emerald-50 via-cyan-50 to-white',
        emoji: '🌟',
      },
    ] as CarouselSlide[],
    medfo: [
      {
        id: 'med-1',
        tag: 'MEDFO Slide #7',
        title: 'Staff Divisi MEDFO KMMD',
        date: '12 Jul 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/p/DauK_7FkxTI/',
        gradient: 'from-emerald-50 via-teal-50 to-white',
        emoji: '😁',
      },
      {
        id: 'med-2',
        tag: 'Apresiasi Slide #7',
        title: 'First Author Sinta 2 & 3',
        date: '6 Jul 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-amber-50 via-orange-50 to-white',
        emoji: '🏅',
      },
      {
        id: 'med-3',
        tag: 'Spektrum #1 (S6)',
        title: 'Kajian Biomatematika',
        date: '27 Sep 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-teal-50 via-sky-50 to-white',
        emoji: '🧮',
      },
      {
        id: 'med-4',
        tag: 'Spektrum #3 (S10)',
        title: 'Karhutla Kalbar 2026',
        date: '23 Nov 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-orange-50 via-amber-50 to-white',
        emoji: '🔥',
      },
      {
        id: 'med-5',
        tag: 'PKKMB Slide #2',
        title: '1. Coming Soon PKKMB Feb',
        date: '22 Jan 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-sky-50 via-indigo-50 to-white',
        emoji: '🎉',
      },
      {
        id: 'med-6',
        tag: 'PKKMB Slide #2',
        title: '2. Poster Jadwal PKKMB',
        date: '26 Jan 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-indigo-50 via-sky-50 to-white',
        emoji: '🗓️',
      },
      {
        id: 'med-7',
        tag: 'PKKMB Slide #2',
        title: '3. Twibbon PKKMB Feb',
        date: '27 Jan 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-cyan-50 via-teal-50 to-white',
        emoji: '🖼️',
      },
      {
        id: 'med-8',
        tag: 'Poster Tunggal',
        title: 'Desain: Hardiknas 2026',
        date: '1 Mei 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-amber-50 via-yellow-50 to-white',
        emoji: '📚',
      },
      {
        id: 'med-9',
        tag: 'ProTEFL Slide #2',
        title: 'Desain: Mastering ProTEFL',
        date: '20 Jun 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-emerald-50 via-green-50 to-white',
        emoji: '🎯',
      },
      {
        id: 'med-10',
        tag: 'Poster Tunggal',
        title: 'Desain: Maulid Nabi 1448 H',
        date: '24 Agt 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-teal-50 via-emerald-50 to-white',
        emoji: '🌙',
      },
      {
        id: 'med-11',
        tag: 'Merch Slide #2',
        title: 'Merch PKKMB Reguler 2026',
        date: '13 Agt 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-orange-50 via-rose-50 to-white',
        emoji: '👕',
      },
      {
        id: 'med-12',
        tag: 'Porseni Slide #1',
        title: 'Merch: Jersey Porseni 2026',
        date: '27 Sep 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-sky-50 via-blue-50 to-white',
        emoji: '🏆',
      },
      {
        id: 'med-13',
        tag: 'Porseni Slide #1',
        title: 'Merch: PDH, Mug & Ganci',
        date: '2 Okt 2026',
        accountHandle: '@kmmd_fmipauny',
        url: 'https://www.instagram.com/kmmd_fmipauny/',
        gradient: 'from-indigo-50 via-purple-50 to-white',
        emoji: '🎁',
      },
    ] as CarouselSlide[],
  },
  projects: [
    {
      id: 'antroposen',
      title: 'Antroposen Khatulistiwa',
      period: 'Jun–Jul 2026',
      subtitle: 'Flipbook Interaktif Socio-Scientific Issues (SSI) & SDGs',
      description:
        'Flipbook interaktif berbasis Socio-Scientific Issues (SSI) dan SDGs yang mengupas empat isu sumber daya alam Kalimantan Barat: kelapa sawit, bauksit, pertambangan emas rakyat, dan wacana PLTN, lengkap dengan diagram, glosarium, dan daftar pustaka.',
      flipbookUrl: 'https://heyzine.com/flip-book/dbabb41123.html',
      copyrightId: 'EC002026109437',
      copyrightDate: '8 Juli 2026',
      accent: 'emerald',
    },
    {
      id: 'generush',
      title: 'Media Ajar "GeneRush: Kromosom Kombat"',
      period: 'Sep–Nov 2025',
      subtitle: 'Kurikulum Merdeka Fase F',
      description:
        'Media ajar genetika interaktif yang memadukan simulasi dadu genetika dengan desain alat peraga ramah daerah 3T.',
      highlights: [
        'Simulasi "Dadu Genetika": Siswa membandingkan data Observasi (O) vs Ekspektasi (E) menggunakan Uji Chi-Kuadrat.',
        'Desain Inklusif Daerah 3T: Alat peraga DIY ramah cetak grayscale serta dukungan QR Code untuk modul digital dan kalkulator distribusi instan.',
      ],
      flipbookUrl: 'https://heyzine.com/flip-book/214da727cd.html',
      accent: 'amber',
    },
    {
      id: 'tuba-chapter',
      title: 'Book Chapter: "Biopestisida Nabati Berbasis Tumbuhan Tropis Tuba (Derris elliptica)"',
      period: 'Desember 2025',
      subtitle: 'Kajian Biologi Tumbuhan (Magister UNY)',
      description:
        'Menganalisis Derris elliptica sebagai sumber senyawa rotenone, jalur biosintesis metabolit sekunder, mekanisme inhibitor respirasi mitokondria pada hama, serta strategi teknologi ekstraksi hijau dan nanoenkapsulasi untuk solusi Integrated Pest Management (IPM).',
      flipbookUrl: 'https://heyzine.com/flip-book/9334df06c4.html',
      accent: 'amber',
    },
    {
      id: 'pjbl-ulin',
      title:
        'Desain PjBL: "Integrasi Ekologi, Legalitas, dan Kearifan Lokal Konservasi Eusideroxylon zwageri"',
      period: 'Okt–Des 2025',
      subtitle: 'Model Project-Based Learning (PjBL) Biologi Interdisipliner',
      description:
        'Rancangan pembelajaran berbasis proyek interdisipliner yang memadukan bioteknologi konservasi, regulasi daerah, dan tradisi masyarakat Dayak.',
      highlights: [
        'Ekologi & Bioteknologi: Kendala benih rekalsitran pohon ulin serta perbanyakan melalui teknik kultur jaringan.',
        'Legalitas & Ekonomi: Analisis Perda Kalbar No. 8/2006 dan valuasi ekonomi karbon hutan ulin.',
        'Kearifan Lokal Dayak: Integrasi ritual adat Ngabahu Tiak dan sistem pengelolaan hutan tradisional Tembawang.',
      ],
      flipbookUrl: 'https://heyzine.com/flip-book/b4a66be5e0.html',
      accent: 'emerald',
    },
  ] as ProjectItem[],
  webProducts: [
    {
      id: 'bagusedu',
      title: 'Portal Asesmen Biologi X',
      url: 'https://bagusedu.ai.studio/#/',
      displayUrl: 'bagusedu.ai.studio',
      target: 'Pretest & Posttest Biologi Kelas X · Materi Perubahan Iklim (Kasus Karhutla Kalbar 2026)',
      description:
        'Platform asesmen digital terstruktur untuk mengukur pemahaman konsep perubahan iklim pada tingkat SMA.',
      features: [
        'Format soal Pilihan Ganda dan Esai.',
        'Pemisahan modul Pretest dan Posttest.',
        'Kontrol akses berbasis peran (Guru & Murid) sehingga soal hanya terbuka setelah diaktifkan oleh guru.',
      ],
    },
    {
      id: 'tomoedu',
      title: 'Tomo Edu — Video Penguatan CBL',
      url: 'https://tomoedu.ai.studio/#/penguatan/1',
      displayUrl: 'tomoedu.ai.studio',
      target: 'Pendukung Modul Case-Based Learning (CBL) · 9 Video Penguatan Tanpa Login',
      description:
        'Website pendamping modul pembelajaran kasus Karhutla Kalbar 2026 dengan fitur putar ulang otomatis dan navigasi antar-video.',
      features: [
        'KP 1 — Penyebab Perubahan Iklim (Video 1–4): Karhutla Kalbar 2026, Peladang Dayak, Deforestasi & Sawit, serta Sistem Tembawang.',
        'KP 2 — Dampak Perubahan Iklim (Video 5–7): Dampak Asap Lokal–Global, Kemarau & El Niño 2026, serta Makna Ekosistem Suku Dayak.',
        'KP 3 — Solusi Perubahan Iklim (Video 8–9): Adaptasi & Mitigasi Karhutla serta Etika Lingkungan.',
      ],
    },
  ] as WebProductItem[],
  research: {
    scholarId: '5zFE9NQAAAAJ',
    scholarUrl: 'https://scholar.google.com/citations?user=5zFE9NQAAAAJ&hl=en',
    yearlyCitations: [
      { year: 2023, annual: 4, cumulative: 4 },
      { year: 2024, annual: 3, cumulative: 7 },
      { year: 2025, annual: 11, cumulative: 18 },
      { year: 2026, annual: 11, cumulative: 29 },
    ],
    workDistribution: [
      { label: 'Artikel Jurnal & Pengabdian', count: 7, color: '#134E4A' },
      { label: 'Buku Non-Fiksi Guepedia', count: 5, color: '#B45309' },
    ],
    publications: [
      {
        id: 1,
        title:
          'Studi literatur: Penggunaan model PBL terhadap kemampuan berpikir kritis peserta didik pada materi pencemaran lingkungan',
        authors:
          'Mas Akhbar Faturrahman, N. R. Putri, Bagus Pratomo Nusantoro, Putri Novahisa, Nambisas Arum Kusuma Ayu, dkk.',
        journal: 'Jurnal Biogenerasi, Vol. 8, No. 1, hlm. 310–322',
        year: 2023,
        monthLabel: '2023',
        citations: 14,
        isFirstAuthor: false,
        isI10: true,
        summary:
          'Kajian literatur sistematis mengenai efektivitas model pembelajaran berbasis masalah (Problem-Based Learning) dalam melatih keterampilan berpikir kritis siswa pada topik ekologi dan pencemaran lingkungan.',
      },
      {
        id: 2,
        title:
          'Pemanfaatan aplikasi mendeley sebagai sistem manajemen referensi untuk mengoptimalisasi penulisan karya ilmiah mahasiswa',
        authors:
          'Mas Akhbar Faturrahman, Titin, Bagus Pratomo Nusantoro, Reny Radita Putri, Putri Novahisa, Nambisas Arum Kusuma Ayu, Klaudia Mareta Sandra',
        journal: 'Abditeknika Jurnal Pengabdian Masyarakat, Vol. 3, No. 2, hlm. 60–68',
        year: 2023,
        monthLabel: 'Oktober 2023',
        citations: 9,
        isFirstAuthor: false,
        doi: '10.31294/abditeknika.v3i2.2411',
        summary:
          'Artikel pengabdian kepada masyarakat yang mendampingi mahasiswa dalam menguasai manajemen sitasi digital menggunakan aplikasi Mendeley guna meningkatkan mutu penulisan karya ilmiah.',
      },
      {
        id: 3,
        title:
          'Mapping Publication Trends dalam Pendidikan STEM dari Database Scopus: Analisis Bibliometrik',
        authors: 'Bagus Pratomo Nusantoro, Paidi Hw, Kintan Limiansi (Universitas Negeri Yogyakarta)',
        journal: 'SAP (Susunan Artikel Pendidikan), Vol. 10, No. 3, hlm. 410–417',
        year: 2026,
        monthLabel: 'April 2026',
        citations: 2,
        isFirstAuthor: true,
        summary:
          'Pemetaan tren publikasi global dalam Pendidikan STEM dari basis data Scopus menggunakan metode analisis bibliometrik untuk mengidentifikasi kesenjangan dan arah riset terkini.',
      },
      {
        id: 4,
        title:
          'Literature Review: Variant of Kratom (Mitragyna speciosa (Korth.) Havil) in West Kalimantan',
        authors: 'Rahmad Rahmad (UNTAN), Bagus Pratomo Nusantoro (UNY), R. Reza, Z. H. Al Awwali',
        journal: 'Jurnal Biologi Tropis, Vol. 26, No. 2, hlm. 228–234',
        year: 2026,
        monthLabel: 'Mei 2026',
        citations: 0,
        isFirstAuthor: false,
        summary:
          'Tinjauan pustaka ilmiah mengenai variasi jenis tanaman kratom (Mitragyna speciosa) yang tumbuh di wilayah Kalimantan Barat sebagai kajian sumber daya hayati tropis lokal.',
      },
      {
        id: 5,
        title:
          'Perbandingan Pemahaman Konsep Sebelum dan Setelah Penerapan Model Pembelajaran Flipped Classroom dalam Pembelajaran Biologi di SMA Negeri 1 Tayan Hulu',
        authors: 'Bagus Pratomo Nusantoro, Afandi, Anisyah Yuniarti',
        journal: 'BIOEDUKASI (Jurnal Pendidikan Biologi), Vol. 16, No. 2, hlm. 163–173',
        year: 2025,
        monthLabel: 'November 2025',
        citations: 0,
        isFirstAuthor: true,
        summary:
          'Penelitian kuantitatif dengan desain kuasi-eksperimen di SMA Negeri 1 Tayan Hulu untuk membandingkan peningkatan pemahaman konsep biologi siswa melalui model flipped classroom.',
      },
      {
        id: 6,
        title:
          'Pelatihan Pembuatan Media Pembelajaran Biologi Berbasis Augmented Reality dengan Menggunakan Assemblr EDU untuk Guru di MGMP Biologi Kota Pontianak',
        authors:
          'Anisyah Yuniarti, Eko Sri Wahyuni, Afandi, R. G. P. Panjaitan, K. Ningsih, E. Ariyati, Bagus Pratomo Nusantoro, dkk.',
        journal: 'Jurnal Pengabdian Pada Masyarakat, Vol. 10, No. 1, hlm. 240–248',
        year: 2025,
        monthLabel: 'Maret 2025',
        citations: 0,
        isFirstAuthor: false,
        summary:
          'Pelatihan praktis pembuatan media 3D/AR menggunakan platform Assemblr EDU bagi guru-guru Musyawarah Guru Mata Pelajaran (MGMP) Biologi Kota Pontianak.',
        extraNotes: {
          problem:
            'Guru biologi di Kota Pontianak telah menggunakan media pembelajaran konvensional, namun belum pernah memanfaatkan media berbasis Augmented Reality (AR) di kelas.',
          solution:
            'Pendampingan langsung perancangan objek 3D/AR interaktif melalui Assemblr EDU agar siap dipakai di kelas biologi.',
        },
      },
      {
        id: 7,
        title:
          'Biology-Mathematics Integration and 21st-Century Competencies: A Global Systematic Review for Indonesian Merdeka Curriculum Contexts',
        authors:
          'Bagus Pratomo Nusantoro, Aulia Senawati, Prasasti Bumi Syahadat, Muhammad Amirul Haq Burhany, Tegar Satya Prahara, Anggi Tias Pratama',
        journal: 'Scientiae Educatia: Jurnal Pendidikan Sains, Vol. 14, No. 2, hlm. 193–215',
        year: 2025,
        monthLabel: 'Desember 2025',
        citations: 0,
        isFirstAuthor: true,
        sintaTier: 'Sinta 2',
        summary:
          'Tinjauan sistematis berskala global mengenai integrasi Biologi dan Matematika (biomatematika) untuk membangun kompetensi abad ke-21 yang diadaptasikan ke dalam konteks Kurikulum Merdeka di Indonesia.',
      },
    ] as PublicationItem[],
  },
  books: [
    {
      id: 'fomo-sehari-hari',
      title: 'FOMO: Fear of Missing Out dalam Kehidupan Sehari-hari',
      subtitle: 'Mengapa Kita Takut Ketinggalan? Memahami dan Mengatasi FOMO di Era Digital',
      categoryLabel: 'Pengembangan Diri · Non-Fiksi',
      filterCategory: 'Pendidikan & Psikologi Digital',
      codeType: 'QRCBN',
      codeNumber: '62-39-8308-771',
      publishLabel: 'Feb 2025',
      scholarNote: 'Tercatat tahun 2023 di Google Scholar (3 sitasi); rilis IG @penerbit_guepedia 13 Feb 2025',
      price: 'Rp 84.000',
      citationsCount: 3,
      instagramUrl: 'https://www.instagram.com/p/DGAkPNfMPrW/',
      instagramDate: '13 Februari 2025',
      synopsis: [
        'Buku ini mengupas fenomena Fear of Missing Out (FOMO) dalam kehidupan digital modern, ketika pengguna media sosial sering dilanda kecemasan karena merasa tertinggal dari peristiwa sosial maupun informasi penting.',
        'Dengan mengacu pada data lebih dari 4,7 miliar pengguna media sosial pada tahun 2023, buku ini membedah bagaimana platform seperti Instagram, TikTok, dan Facebook memicu perbandingan diri (social comparison) yang berdampak pada ketidakpuasan hidup pribadi serta rasa terisolasi.',
      ],
      promoQuote:
        'Mengapa kita kerap merasa cemas saat melihat unggahan orang lain? Buku ini mengajak Anda memahami akar psikologis FOMO di era media sosial dan menemukan langkah sadar untuk mengambil kendali atas ketenangan hidup sehari-hari.',
      coverTheme: { from: '#134E4A', to: '#0F766E', accent: '#FCD34D' },
    },
    {
      id: 'stoikisme',
      title: 'Stoikisme: Menyulam Kebahagiaan dari Benang Kesederhanaan',
      categoryLabel: 'Pendidikan & Filsafat · Non-Fiksi',
      filterCategory: 'Filsafat',
      codeType: 'QCBN',
      codeNumber: '62-39-0631-742',
      publishLabel: 'Jan 2025',
      price: 'Rp 114.000',
      availabilityNote: 'Tersedia edisi cetak Guepedia & e-book di Google Play Books',
      instagramUrl: 'https://www.instagram.com/p/DE6rLKNvLfp/',
      instagramDate: '16 Januari 2025',
      synopsis: [
        'Ditulis dengan pendekatan yang sederhana namun mendalam, buku ini mengajak pembaca menyelami filsafat kuno Stoikisme sebagai panduan praktis untuk hidup selaras dengan kebajikan di tengah distraksi modern.',
        'Pembahasan menelusuri pemikiran para filsuf besar seperti Marcus Aurelius, Seneca, dan Epictetus, lalu menerjemahkannya ke dalam latihan harian untuk mengelola emosi, menghadapi ketidakpastian, mempraktikkan seni melepaskan, serta menemukan kedamaian dalam kesederhanaan.',
      ],
      promoQuote:
        'Di dunia yang serba bising dan penuh tuntutan, Stoikisme menawarkan ketenangan yang membumi. Pelajari kebijaksanaan Marcus Aurelius, Seneca, dan Epictetus lengkap dengan latihan praktis untuk kehidupan modern Anda.',
      coverTheme: { from: '#92400E', to: '#B45309', accent: '#FEF3C7' },
    },
    {
      id: 'fomo-pendidikan',
      title:
        'FOMO dan Pendidikan Indonesia: Membina Pemikiran Kritis di Tengah Tantangan Teknologi',
      categoryLabel: 'Pembelajaran · Non-Fiksi',
      filterCategory: 'Pendidikan & Psikologi Digital',
      codeType: 'QRCBN',
      codeNumber: '62-39-5214-128',
      publishLabel: 'Okt 2025',
      price: 'Rp 77.000',
      instagramUrl: 'https://www.instagram.com/p/DPTWcj_gcd6/',
      instagramDate: '2 Oktober 2025',
      synopsis: [
        'Karya ini menjembatani kajian psikologi digital dengan dunia pendidikan nasional. Buku ini menyoroti bagaimana fenomena FOMO memengaruhi konsentrasi belajar, pola pikir, dan kemampuan berpikir kritis pelajar serta mahasiswa di Indonesia.',
        'Selain memetakan definisi dan pemicu FOMO pada generasi muda, penulis merumuskan rekomendasi kebijakan dan langkah praktis bagi pendidik, orang tua, dan komunitas agar teknologi digital benar-benar mendukung pembelajaran mendalam (deep learning).',
      ],
      promoQuote:
        'Bagaimana menjaga nalar kritis siswa di tengah arus distraksi digital? Buku ini menyajikan analisis tajam sekaligus panduan konkret bagi guru, dosen, dan orang tua untuk membangun ekosistem belajar yang fokus dan bermakna.',
      coverTheme: { from: '#0F766E', to: '#115E59', accent: '#99F6E4' },
    },
    {
      id: 'baitul-hikmah',
      title: 'Baitul Hikmah Cahaya Dari Baghdad, Kisah Agung Pusat Pengetahuan',
      subtitle: 'Perjalanan Menuju Kejayaan Ilmu Pengetahuan',
      categoryLabel: 'Sejarah Sains · Non-Fiksi',
      filterCategory: 'Sejarah Sains',
      codeType: 'QCBN',
      codeNumber: '62-39-2110-716',
      publishLabel: 'Jan 2025',
      price: 'Rp 121.000',
      instagramUrl: 'https://www.instagram.com/p/DEo3nbcvGff/',
      instagramDate: '10 Januari 2025',
      synopsis: [
        'Buku sejarah ini membawa pembaca menelusuri masa keemasan peradaban Islam dan peran sentral Baitul Hikmah di Baghdad sebagai pusat ilmu pengetahuan dunia, lengkap dengan dinamika politik, sosial, dan budaya yang membentuknya.',
        "Narasi kronologisnya menyoroti dukungan khalifah Abbasiyah (Harun al-Rasyid dan Al-Ma'mun), kontribusi ilmuwan besar seperti Al-Khawarizmi, Ibnu Sina, dan Al-Razi, penerjemahan karya Aristoteles, Galen, dan Ptolemaeus ke bahasa Arab, hingga pengaruhnya terhadap kebangkitan Renaisans Eropa dan pelajaran dari kehancurannya pada tahun 1258.",
      ],
      promoQuote:
        'Saksikan bagaimana perpaduan tradisi intelektual Yunani, Persia, India, dan dunia Islam di Baitul Hikmah melahirkan fondasi sains modern—sebuah pengingat bahwa ilmu pengetahuan adalah warisan universal.',
      coverTheme: { from: '#1E3A5F', to: '#134E4A', accent: '#FDBA74' },
    },
    {
      id: 'etika-politik',
      title: 'Etika Politik Tanpa Korupsi',
      categoryLabel: 'Pendidikan & Hukum · Non-Fiksi',
      filterCategory: 'Hukum & Etika',
      codeType: 'QRCBN',
      codeNumber: '62-39-2117-992',
      publishLabel: 'Jan 2025',
      price: 'Cek di penerbit',
      citationsCount: 1,
      availabilityNote: 'Tercatat 1 sitasi di Google Scholar & tersedia versi digital di Google Play Books',
      synopsis: [
        'Mengulas prinsip-prinsip etika politik, integritas publik, dan pendidikan antikorupsi sebagai fondasi tata kelola pemerintahan dan kehidupan berbangsa yang bersih.',
        'Disusun sebagai bacaan reflektif di bidang pendidikan dan hukum untuk menumbuhkan kesadaran moral generasi muda dalam menolak praktik korupsi di ruang publik maupun institusi.',
      ],
      promoQuote:
        'Membedah nilai integritas dan etika tata kelola publik untuk membangun budaya politik yang berkeadaban dan bebas korupsi.',
      coverTheme: { from: '#334155', to: '#0F172A', accent: '#F59E0B' },
    },
  ] as BookItem[],
  credentials: [
    {
      id: 'sdgs-101',
      title: 'SDGs 101',
      issuer: 'SDG Academy Indonesia',
      validity: 'Diterbitkan Juli 2026',
      credentialId: '34c2fbd2cfe14b39bf71bbbe1a3c9de6',
      kind: 'Sertifikasi Profesional',
      description:
        'Kompetensi kerangka Tujuan Pembangunan Berkelanjutan (Sustainable Development Goals) dan penerapannya dalam pendidikan serta kebijakan publik.',
    },
    {
      id: 'haki-antroposen',
      title: 'Hak Cipta Terdaftar: Antroposen Khatulistiwa',
      issuer: 'Kementerian Hukum / Kekayaan Intelektual',
      validity: 'Terbit 8 Juli 2026',
      credentialId: 'EC002026109437',
      kind: 'Paten / Hak Cipta',
      description:
        'Karya inovasi perangkat ajar dan kajian sosio-saintifik sumber daya alam serta SDGs di Kalimantan Barat yang tercatat resmi sebagai kekayaan intelektual.',
    },
  ] as CredentialItem[],
  contactCta:
    'Terbuka untuk kolaborasi riset pendidikan sains, pengembangan perangkat ajar berbasis ESD/SDGs dan Kurikulum Merdeka, pelatihan media pembelajaran interaktif, desain komunikasi visual, serta diskusi kepenulisan buku. Silakan hubungi saya melalui email atau jejaring profesional berikut.',
};

export const DOCK_SECTIONS = [
  {
    id: 'beranda',
    label: 'Beranda',
    emoji: '🏠',
    gradient: 'linear-gradient(135deg, #6EE7B7, #0D9488)',
  },
  {
    id: 'tentang',
    label: 'Tentang',
    emoji: '👤',
    gradient: 'linear-gradient(135deg, #60A5FA, #3B82F6)',
  },
  {
    id: 'karier',
    label: 'Karier',
    emoji: '💼',
    gradient: 'linear-gradient(135deg, #FBBF24, #F59E0B)',
  },
  {
    id: 'proyek',
    label: 'Proyek',
    emoji: '🧬',
    gradient: 'linear-gradient(135deg, #A78BFA, #7C3AED)',
  },
  {
    id: 'riset',
    label: 'Riset',
    emoji: '🔬',
    gradient: 'linear-gradient(135deg, #2DD4BF, #0F766E)',
  },
  {
    id: 'buku',
    label: 'Buku',
    emoji: '📚',
    gradient: 'linear-gradient(135deg, #FB923C, #EA580C)',
  },
  {
    id: 'kredensial',
    label: 'Kredensial',
    emoji: '🏅',
    gradient: 'linear-gradient(135deg, #F472B6, #DB2777)',
  },
  {
    id: 'kontak',
    label: 'Kontak',
    emoji: '✉️',
    gradient: 'linear-gradient(135deg, #38BDF8, #0284C7)',
  },
] as const;

export type SectionId = (typeof DOCK_SECTIONS)[number]['id'];
