export const PROFILE = {
  brand: 'MY JOURNEY',
  avatarUrl: './images/Poto ku.jpeg',
  name: 'RAFLY RIZKY PRATAMA',
  shortName: 'Rafly R. Pratama',
  role: 'Mahasiswa Informatika',
  location: 'Surabaya, Jawa Timur',
  campus: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
  semester: 'Semester 5 · Teknik Informatika',
  birthInfo: 'Surabaya, 18 Agustus 2005',
  email: 'raflyrizkypratama2005@gmail.com',
  phoneDisplay: '+62 813-3418-0506',
  availability: 'Terbuka untuk kolaborasi proyek & magang',
  heroHeadline: 'Membangun antarmuka web yang terstruktur, cepat, dan mudah digunakan.',
  heroSummary:
    'Mahasiswa Teknik Informatika di ITATS Surabaya yang berfokus merancang antarmuka web modern dan responsif dengan React & JavaScript, serta membangun sistem backend terstruktur menggunakan PHP dan MySQL.',
  aboutParagraphs: [
    'Saya memulai ketertarikan di bidang pengembangan web dari fondasi HTML, CSS, dan JavaScript hingga merancang aplikasi produktivitas dan sistem manajemen berbasis web.',
    'Di perkuliahan Semester 5 Teknik Informatika ITATS, saya mendalami Optimasi Basis Data, Pemrograman Jaringan, Pemrograman Perangkat Mobile, serta Pengolahan Citra Digital yang memperkaya cara saya menyusun struktur data dan logika aplikasi.',
  ],
  principles: [
    {
      index: '01',
      title: 'Arsitektur Terstruktur',
      description:
        'Memisahkan logika data, autentikasi, dan tampilan antarmuka agar kode mudah dirawat maupun dikembangkan.',
    },
    {
      index: '02',
      title: 'Antarmuka Responsif',
      description:
        'Menjaga keterbacaan tipografi, ruang napas layout, dan kenyamanan interaksi di desktop maupun ponsel.',
    },
    {
      index: '03',
      title: 'Berbasis Kebutuhan Nyata',
      description:
        'Membangun solusi konkret seperti manajemen tugas mahasiswa, e-piket sekolah, dan katalog web UMKM.',
    },
  ],
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Rafly2005',
    url: 'https://github.com/Rafly2005',
    external: true,
    description: 'Lihat repositori & eksplorasi kode',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'raflyrizkypratama2005@gmail.com',
    url: 'mailto:raflyrizkypratama2005@gmail.com',
    external: false,
    description: 'Kirim pesan langsung melalui email',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+62 813-3418-0506',
    url: 'https://wa.me/6281334180506',
    external: true,
    description: 'Diskusi cepat proyek atau kolaborasi',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    code: 'STACK // 01',
    title: 'Frontend & UI Engineering',
    summary: 'Merancang antarmuka web modern yang bersih, semantik, dan responsif di berbagai ukuran layar.',
    items: ['HTML5 Semantik', 'CSS3 & Design Tokens', 'JavaScript', 'React 19', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    code: 'STACK // 02',
    title: 'Backend & Basis Data',
    summary: 'Mengelola alur autentikasi, query relasional, dan pemisahan tanggung jawab MVC di sisi server.',
    items: ['PHP', 'MySQL', 'JSON Endpoint', 'Export PDF'],
  },
  {
    id: 'tools',
    code: 'STACK // 03',
    title: 'Tools & Alur Kerja',
    summary: 'Perkakas pendukung untuk version control, perancangan sistem, dan dokumentasi kerja.',
    items: ['Git & GitHub', 'Visual Studio Code', 'Draw.io (Diagram Sistem)', 'Laragon Local Stack', 'Microsoft Office'],
  },
];

export const PROJECTS = [
  {
    id: 'studyflow-react',
    featured: true,
    category: 'React & UI',
    year: '2026',
    title: 'StudyFlow — Ruang Belajar',
    subtitle: 'Workspace produktivitas belajar modern berbasis React & Vite',
    summary:
      'Aplikasi ruang belajar interaktif dengan halaman Dasbor, Perencanaan, Mode Fokus, dan Progres. Dilengkapi custom hooks untuk penyimpanan lokal dan kutipan motivasi harian.',
    stack: ['React 19', 'Vite', 'Lucide Icons', 'CSS Variables', 'LocalStorage'],
    architectureNotes: [
      'Struktur modular memisahkan halaman (Dasbor, Fokus, Perencanaan, Progres) dan komponen UI.',
      'Custom hooks usePenyimpananLokal dan useMotivasiHarian untuk persistensi state tanpa backend.',
      'Editor dan pembaca catatan terintegrasi dengan navigasi desktop sidebar & bottom bar mobile.',
    ],
    previewType: 'studyflow-react',
    repoUrl: 'https://github.com/Rafly2005',
  },
  {
    id: 'studyflow-php',
    featured: false,
    category: 'Fullstack PHP',
    year: '2025',
    title: 'StudyFlow — Fullstack PHP & MySQL',
    subtitle: 'Sistem manajemen tugas & deadline mahasiswa dengan arsitektur MVC',
    summary:
      'Aplikasi web fullstack untuk mencatat tugas kuliah, autentikasi sesi pengguna, filter status tugas, pencarian real-time, pemantauan tenggat waktu, dan ekspor laporan PDF.',
    stack: ['PHP Native', 'MySQLi', 'HTML5 / CSS3', 'Vanilla JS', 'Export PDF'],
    architectureNotes: [
      'Pemisahan layer auth.php, api.php, koneksi.php, dan dashboard.php mengikuti pola MVC.',
      'Autentikasi Register, Login, dan Session Management dengan validasi server-side.',
      'Statistik ringkas tugas selesai, belum selesai, dan deadline terdekat langsung dari database.',
    ],
    previewType: 'studyflow-php',
    repoUrl: 'https://github.com/Rafly2005',
  },
  {
    id: 'epiket-sdn',
    featured: false,
    category: 'Web Bisnis & Sekolah',
    year: '2026',
    title: 'e-Piket SDN Klampis Ngasem 1',
    subtitle: 'Sistem informasi jadwal & monitoring piket sekolah berbasis web',
    summary:
      'Platform digital untuk membantu pengelolaan jadwal piket di SDN Klampis Ngasem 1 Surabaya dengan tampilan antarmuka yang ringan, jelas, dan mudah diakses oleh staf maupun guru.',
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'FontAwesome'],
    architectureNotes: [
      'App-shell responsif dengan header identitas sekolah dan tata letak jadwal yang mudah dipindai.',
      'Interaktivitas JavaScript modular untuk pengelolaan status piket harian.',
      'Dirancang kontras tinggi agar nyaman dibaca pada perangkat desktop maupun tablet sekolah.',
    ],
    previewType: 'epiket',
    repoUrl: 'https://github.com/Rafly2005',
  },
  {
    id: 'umkm-storefronts',
    featured: false,
    category: 'Web Bisnis & Sekolah',
    year: '2025',
    title: 'Kira Collectibles & RotiKita Web',
    subtitle: 'Eksplorasi web katalog UMKM & storefront responsif',
    summary:
      'Serangkaian landing page dan katalog produk untuk usaha kreatif (Kira Collectibles) dan toko roti (RotiKita), lengkap dengan perancangan alur sistem di Draw.io.',
    stack: ['HTML5', 'CSS3 Grid', 'JavaScript', 'Draw.io'],
    architectureNotes: [
      'Fokus pada hierarki visual katalog produk, navigasi sederhana, dan CTA pemesanan yang jelas.',
      'Dokumentasi rancangan sistem menggunakan diagram alur (TokoRoti.drawio).',
      'Tanpa ketergantungan framework berat sehingga waktu muat halaman sangat cepat.',
    ],
    previewType: 'storefront',
    repoUrl: 'https://github.com/Rafly2005',
  },
];

export const EDUCATION = [
  {
    period: 'Sekarang · Semester 5',
    institution: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
    program: 'S1 Teknik Informatika',
    status: 'Aktif',
    details:
      'Fokus perkuliahan saat ini mencakup Optimasi & Teknologi Basis Data, Pemrograman Jaringan, Pemrograman Perangkat Mobile, Data Mining, Pengolahan Citra Digital, serta Komputasi Numerik.',
  },
  {
    period: '2020 – 2023',
    institution: 'SMA Negeri 14 Surabaya',
    program: 'Pendidikan Menengah Atas',
    status: 'Lulus',
    details: 'Menyelesaikan pendidikan menengah atas di Surabaya sebelum melanjutkan studi ke bidang Teknik Informatika.',
  },
  {
    period: '2017 – 2020',
    institution: 'SMPN 52 Surabaya',
    program: 'Pendidikan Menengah Pertama',
    status: 'Lulus',
    details: 'Menempuh pendidikan menengah pertama di Surabaya.',
  },
  {
    period: '2010 – 2017',
    institution: 'SDN Klampis Ngasem 1 Surabaya',
    program: 'Pendidikan Dasar',
    status: 'Lulus',
    details: 'Sekolah dasar tempat saya menempuh pendidikan awal sekaligus inspirasi proyek web e-Piket sekolah.',
  },
];

export const NAV_ITEMS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Proyek', href: '#proyek' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Kontak', href: '#kontak' },
];
