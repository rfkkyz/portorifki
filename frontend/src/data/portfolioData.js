// Data statis portofolio Rifki Rangga Saputra untuk deploy frontend-only (tanpa perlu backend/MySQL)
// Seluruh data di sini bersumber langsung dari database/seed.sql & foto asli di public/images/

export const STATIC_PORTFOLIO_DATA = {
  profile: {
    id: 1,
    fullName: 'Rifki Rangga Saputra',
    roleLabel: 'Frontend Dev · Graphic Design',
    location:
      'Bandar Lampung · Politeknik Negeri Lampung (D-III Manajemen Informatika)',
    headline:
      'Mahasiswa D-III Manajemen Informatika yang berfokus pada pengembangan frontend dan desain grafis.',
    bioParagraphs: [
      'Saya memiliki minat pada Frontend Development, pengembangan aplikasi, dan desain grafis, dengan pengalaman merancang desain visual, mengikuti kompetisi desain poster dan infografis, serta mengembangkan aplikasi web.',
      'Dalam berkarya, saya terampil memakai Canva untuk perancangan visual, serta React.js, Tailwind CSS, Node.js, dan MySQL untuk pengembangan aplikasi web. Saya juga memiliki kemampuan analisis, kreativitas, pemecahan masalah, dan terbiasa bekerja dalam tim.',
    ],
    avatarUrl: '/avatar-placeholder.svg',
    cvUrl: '/cv.pdf',
    stats: [
      { value: '3,78', label: 'IPS semester 4' },
      { value: '7', label: 'Program kerja dijalankan' },
      { value: '7', label: 'Divisi dikoordinasikan' },
      { value: '4', label: 'Peran organisasi' },
    ],
    contacts: {
      email: 'rifkiranggasaputraa@gmail.com',
      githubUrl: 'https://github.com/rfkkyz',
      whatsappDisplay: '0858-3230-3702',
      whatsappUrl: 'https://wa.me/6285832303702',
      linkedinUrl: '#',
    },
  },

  projects: [
    {
      id: 1,
      title: 'Web Reservasi dan Pengelolaan Lapangan Mini Soccer Polinela',
      period: 'Sep 2026 – Nov 2026',
      description:
        'Sistem web reservasi dan pengelolaan lapangan dengan fitur pemesanan online.',
      image: '/projects/minisoccer-polinela.jpg',
      coverGradient:
        'linear-gradient(135deg, #2b1f5c 0%, #5b3df5 48%, #ff7ab8 100%)',
      demoUrl: '#',
      repoUrl: '#',
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js'],
    },
    {
      id: 2,
      title: 'Web Portofolio Pribadi',
      period: 'Okt 2026 – Nov 2026',
      description:
        'Web portofolio responsif untuk menampilkan profil, pengalaman organisasi, dan proyek.',
      image: '/projects/portfolio-web.jpg',
      coverGradient:
        'linear-gradient(135deg, #1b2d4f 0%, #8b7cff 52%, #f472b6 100%)',
      demoUrl: '#',
      repoUrl: '#',
      technologies: [
        'React.js',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MySQL',
      ],
    },
  ],

  designs: [
    {
      id: 1,
      title: 'Branding Media Sosial HIMA',
      category: 'Branding Media Sosial',
      description:
        'Rancangan identitas visual dan tata letak konten media sosial himpunan mahasiswa.',
      imageUrl: '/designs/branding-hima.svg',
      tools: 'Figma · Canva',
      isEmptySlot: false,
    },
    {
      id: 2,
      title: 'Poster Kompetisi',
      category: 'Desain Poster',
      description:
        'Eksplorasi tipografi dan komposisi visual untuk karya poster kompetisi.',
      imageUrl: '/designs/poster-kompetisi.svg',
      tools: 'Figma · Canva',
      isEmptySlot: false,
    },
    {
      id: 3,
      title: 'Infografis',
      category: 'Desain Infografis',
      description:
        'Visualisasi informasi terstruktur agar mudah dipahami pembaca secara ringkas.',
      imageUrl: '/designs/infografis.svg',
      tools: 'Figma · Canva',
      isEmptySlot: false,
    },
  ],

  skills: {
    categories: [
      {
        category: 'Desain',
        items: [
          { id: 1, name: 'Figma', category: 'Desain', note: null },
          {
            id: 2,
            name: 'Canva',
            category: 'Desain',
            note: 'poster, infografis, branding media sosial',
          },
        ],
      },
      {
        category: 'Frontend',
        items: [
          { id: 3, name: 'JavaScript', category: 'Frontend', note: null },
          { id: 4, name: 'React.js', category: 'Frontend', note: null },
          { id: 5, name: 'Tailwind CSS', category: 'Frontend', note: null },
        ],
      },
      {
        category: 'Backend & Database',
        items: [
          {
            id: 6,
            name: 'Node.js',
            category: 'Backend & Database',
            note: null,
          },
          {
            id: 7,
            name: 'Express.js',
            category: 'Backend & Database',
            note: null,
          },
          { id: 8, name: 'MySQL', category: 'Backend & Database', note: null },
        ],
      },
      {
        category: 'Soft skill',
        items: [
          { id: 9, name: 'Kepemimpinan', category: 'Soft skill', note: null },
          {
            id: 10,
            name: 'Koordinasi dan kerja sama tim',
            category: 'Soft skill',
            note: null,
          },
          {
            id: 11,
            name: 'Manajemen acara',
            category: 'Soft skill',
            note: null,
          },
          { id: 12, name: 'Kreativitas', category: 'Soft skill', note: null },
        ],
      },
      {
        category: 'Bahasa',
        items: [
          { id: 13, name: 'Indonesia', category: 'Bahasa', note: 'Native' },
          { id: 14, name: 'Inggris', category: 'Bahasa', note: 'Dasar' },
        ],
      },
    ],
  },

  timeline: [
    {
      id: 1,
      period: '2026 – Sekarang',
      role: 'Wakil Ketua',
      organization: 'HIMA POINTER',
      description:
        'Merencanakan dan melaksanakan 7 program kerja serta mengoordinasikan 7 divisi; Steering Committee Halal Bihalal, Dies Natalis MI Polinela, dan MI Explore.',
      imageUrl: '/images/pengalaman-1.jpg',
      entryType: 'organization',
    },
    {
      id: 2,
      period: '2026 – Sekarang',
      role: 'Staf Media dan Informasi',
      organization: 'Himpunan Mahasiswa Jurusan Teknologi Informasi Polinela',
      description:
        'Membantu merancang desain branding media sosial; Steering Committee event internasional Innovation 4 Force 2026.',
      imageUrl: '/images/pengalaman-2.jpg',
      entryType: 'organization',
    },
    {
      id: 3,
      period: '2025 – 2026',
      role: 'Staf Media dan Informasi',
      organization: 'HIMA POINTER',
      description:
        'Membantu merancang desain branding media sosial; Ketua Pelaksana Family Gathering 2025; mengoordinasikan publikasi dan dokumentasi acara Buka Bersama Prodi MI 2025.',
      imageUrl: '/images/pengalaman-3.jpg',
      entryType: 'organization',
    },
    {
      id: 4,
      period: '2024 – 2025',
      role: 'Anggota Muda Divisi Teater',
      organization: 'UKM Bidang Seni Polinela',
      description:
        'Panitia National Art Competition Vol. 2 dan Illogical Vol. 2; moderator lomba solo song dan solo dance.',
      imageUrl: '/images/pengalaman-4.jpg',
      entryType: 'organization',
    },
    {
      id: 5,
      period: '2024 – Sekarang',
      role: 'D-III Manajemen Informatika',
      organization: 'Politeknik Negeri Lampung',
      description: 'Semester 5, IPS semester 4: 3,78.',
      imageUrl: null,
      entryType: 'education',
    },
  ],

  activities: [
    {
      id: 1,
      role: '3rd User Experience / Display',
      event: 'TI EXPO 2026',
      organization: 'International Innovation 4 Force · Polinela',
      period: '2026',
      badge: 'Juara 3 Expo',
      note: '3rd UX/Display · TI EXPO 2026',
      imageUrl: '/images/kegiatan/ti-expo-2026.jpg',
      description:
        'Meraih penghargaan 3rd User Experience/Display pada ajang TI EXPO 2026 dalam rangkaian International Innovation 4 Force di Politeknik Negeri Lampung.',
    },
    {
      id: 2,
      role: 'Steering Committee',
      event: 'Innovation 4 Force 2026',
      organization: 'HMJ Teknologi Informasi Polinela',
      period: '2026',
      badge: 'Event Internasional',
      note: 'SC · Innovation 4 Force 2026',
      imageUrl: '/images/kegiatan/sc-4force.jpg',
      description:
        'Berperan sebagai Steering Committee pada penyelenggaraan event internasional Innovation 4 Force 2026 di HMJ Teknologi Informasi Politeknik Negeri Lampung.',
    },
    {
      id: 3,
      role: 'PJ Lomba Esai',
      event: 'Innovation Tech Fest 2026',
      organization: 'HIMA POINTER Polinela',
      period: '2026',
      badge: 'PJ Lomba Esai',
      note: 'PJ Esai · Tech Fest 2026',
      imageUrl: '/images/kegiatan/pj-essay-itf-2026.jpg',
      description:
        'Bertugas sebagai Penanggung Jawab (PJ) Lomba Esai pada kegiatan Innovation Tech Fest 2026 yang diselenggarakan oleh HIMA POINTER Polinela.',
    },
    {
      id: 4,
      role: 'Steering Committee',
      event: 'MI Connect',
      organization: 'HIMA POINTER Polinela',
      period: '2026',
      badge: 'Steering Committee',
      note: 'SC · MI Connect',
      imageUrl: '/images/kegiatan/sc-mi-connect.jpg',
      description:
        'Berperan sebagai Steering Committee pada kegiatan MI Connect Program Studi D-III Manajemen Informatika Politeknik Negeri Lampung.',
    },
    {
      id: 5,
      role: 'Vocalist',
      event: 'Dies Natalis MI ke-20',
      organization: 'Prodi D-III MI Polinela',
      period: '2026',
      badge: 'Penampil Musik',
      note: 'Vocal · Dies Natalis MI ke-20',
      imageUrl: '/images/kegiatan/vocal-diesnatalis-mi-20.jpg',
      description:
        'Tampil sebagai vokalis dalam perayaan Dies Natalis Program Studi D-III Manajemen Informatika Politeknik Negeri Lampung ke-20.',
    },
    {
      id: 6,
      role: 'Ketua Pelaksana',
      event: 'Family Gathering 2025',
      organization: 'HIMA POINTER Polinela',
      period: '2025',
      badge: 'Ketua Pelaksana',
      note: 'Ketuplak · Family Gathering 2025',
      imageUrl: '/images/kegiatan/ketuplak-famgath.jpg',
      description:
        'Memimpin perencanaan, koordinasi kepanitiaan, dan pelaksanaan kegiatan Family Gathering 2025 HIMA POINTER Polinela.',
    },
    {
      id: 7,
      role: 'Moderator Lomba',
      event: 'National Art Competition Vol. 2',
      organization: 'UKM Bidang Seni Polinela',
      period: '2025',
      badge: 'Kompetisi Nasional',
      note: 'Moderator · NAC Polinela',
      imageUrl: '/images/kegiatan/moderator-nac.jpg',
      description:
        'Bertugas sebagai moderator lomba pada kompetisi tingkat nasional National Art Competition (NAC) Vol. 2 UKM Bidang Seni Polinela.',
    },
    {
      id: 8,
      role: 'Divisi Teater',
      event: 'Illogical Vol. 2',
      organization: 'UKM Bidang Seni Polinela',
      period: '2024 – 2025',
      badge: 'Seni & Teater',
      note: 'Teater · Illogical Vol. 2',
      imageUrl: '/images/kegiatan/teater-illogical.jpg',
      description:
        'Berpartisipasi dalam pementasan seni teater pada acara Illogical Vol. 2 bersama Divisi Teater UKM Bidang Seni Politeknik Negeri Lampung.',
    },
  ],

  certifications: [
    {
      id: 1,
      title: 'Juara 1 Lomba Desain Poster Infografis (Kategori Talenta Istimewa)',
      issuer: 'Student Competency Competition (SCC) 2026 Tingkat Nasional · Polinela',
      year: '2026',
      date: '17 September 2026',
      imageUrl: '/images/sertifikasi/juara-1-infografis.jpg',
      tags: ['Juara 1 Nasional', 'Desain Poster', 'Infografis', 'Talenta Istimewa'],
    },
    {
      id: 2,
      title: 'Participant — Scientific Paper (KTI) International',
      issuer: 'International Innovation 4 Force 2026 · Politeknik Negeri Lampung',
      year: '2026',
      date: '14–15 Oktober 2026',
      imageUrl: '/images/sertifikasi/peserta-kti-international.jpg',
      tags: ['International Competition', 'Scientific Paper (KTI)', '5 Negara ASEAN'],
    },
    {
      id: 3,
      title: 'Belajar Back-End Pemula dengan JavaScript',
      issuer: 'Dicoding Indonesia',
      year: '2025',
      date: '08 Desember 2025',
      imageUrl: '/images/sertifikasi/dicoding-backend-js.png',
      tags: ['Node.js', 'REST API', 'JavaScript Back-End', 'ID: 1OP8JEQRLPQK'],
    },
    {
      id: 4,
      title: 'Belajar Dasar Pemrograman JavaScript',
      issuer: 'Dicoding Indonesia',
      year: '2025',
      date: '24 November 2025',
      imageUrl: '/images/sertifikasi/dicoding-dasar-js.png',
      tags: ['JavaScript ES6+', 'DOM & Logika', 'Asynchronous JS', 'ID: 81P25JEONPOY'],
    },
    {
      id: 5,
      title: 'Foundational English (Level 1)',
      issuer: 'Golden English',
      year: '2026',
      date: '21 Agustus 2026',
      imageUrl: '/images/sertifikasi/golden-english-level-1.jpg',
      tags: ['Foundational English', 'Level 1', 'Communication', 'No: 083026-PRT811'],
    },
  ],
};
