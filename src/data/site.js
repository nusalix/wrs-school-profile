/**
 * Central content store for the WR Soepratman school profile site.
 * No backend — every page reads from this file. Figures sourced from public
 * data (Dapodik / akupintar / school sites); some are illustrative placeholders
 * for the demo and clearly safe to adjust before going live.
 */

export const yayasan = {
  name: 'Yayasan Pendidikan dan Pengajaran Pembangun Rakyat',
  shortName: 'WR Soepratman Samarinda',
  tagline: 'Komunitas Pendidikan Katolik — Unggul, Kasih, Peduli',
  motto: ['Unggul', 'Kasih', 'Peduli'],
  mot900: 'Sejak 1959',
  city: 'Samarinda, Kalimantan Timur',
  description:
    'Sejak akhir 1950-an, sekolah-sekolah Katolik WR Soepratman hadir di jantung Kota Samarinda — menumbuhkan generasi yang cerdas, berkarakter, dan berbela rasa dari jenjang SD, SMP, hingga SMA.',
  hero: {
    main: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80',
    second: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    third: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
  },
  visi: 'Menjadi komunitas pendidikan yang Unggul, Kasih, dan Peduli.',
  misi: [
    'Mewujudkan komunitas pendidikan yang cerdas, transformatif, dan inovatif.',
    'Membudayakan komunitas pendidikan yang melayani, berbela rasa, dan bersaudara.',
    'Mengembangkan komunitas pendidikan yang peduli terhadap kesetaraan, kemartabatan, dan kemanusiaan.',
  ],
  nilai: [
    {
      title: 'Unggul',
      desc: 'Menumbuhkan keunggulan akademik dan karakter melalui pembelajaran yang transformatif dan inovatif.',
      icon: 'Trophy',
    },
    {
      title: 'Kasih',
      desc: 'Membangun komunitas yang melayani, berbela rasa, dan bersaudara dalam semangat Injili.',
      icon: 'HeartHandshake',
    },
    {
      title: 'Peduli',
      desc: 'Peduli pada kesetaraan, kemartabatan, dan kemanusiaan bagi sesama dan lingkungan.',
      icon: 'Sprout',
    },
  ],
  stats: [
    { value: '65+', label: 'Tahun melayani pendidikan', icon: 'CalendarHeart' },
    { value: '3', label: 'Jenjang: SD · SMP · SMA', icon: 'Layers' },
    { value: 'A', label: 'Akreditasi sekolah', icon: 'BadgeCheck' },
    { value: '1.200+', label: 'Siswa & alumni aktif', icon: 'Users' },
  ],
  contact: {
    address: 'Jl. W.R. Soepratman No. 03, Kel. Bugis, Samarinda Kota, Kota Samarinda, Kalimantan Timur 75121',
    phone: '(0541) 731201',
    whatsapp: '6281150108630',
    whatsappLabel: '0811-5010-8630',
    email: 'humas@wrsoepratman.sch.id',
    mapsQuery: 'SMA Katolik WR Soepratman Samarinda',
    hours: 'Senin – Sabtu, 07.00 – 14.00 WITA',
    instagram: 'https://www.instagram.com/smpkatolik1_smd/',
  },
}

export const jenjang = [
  {
    slug: 'sd',
    code: 'SD',
    name: 'SD Katolik W.R. Soepratman',
    level: 'Sekolah Dasar',
    age: 'Usia 6 – 12 tahun',
    color: 'from-emerald-500 to-teal-700',
    accent: '#0f766e',
    tagline: 'Fondasi karakter & cinta belajar sejak dini',
    founded: '—',
    accreditation: 'A',
    students: '± 420',
    description:
      'Membentuk fondasi iman, budi pekerti, dan kegembiraan belajar. Pembelajaran tematik yang aktif, ramah anak, dan menumbuhkan rasa ingin tahu.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Pembelajaran tematik & literasi numerasi',
      'Pendidikan karakter dan iman Katolik',
      'Kelas ramah anak dengan rasio guru ideal',
      'Pembiasaan ibadah, seni, dan permainan edukatif',
    ],
    facilities: ['Ruang kelas ber-AC', 'Perpustakaan anak', 'Lapangan bermain', 'Ruang seni & musik', 'Kantin sehat', 'UKS'],
    ekskul: ['Pramuka Siaga', 'Paduan Suara Cilik', 'Menari', 'Melukis', 'Futsal Mini', 'Misdinar'],
    address: 'Kompleks WR Soepratman, Samarinda Kota',
  },
  {
    slug: 'smp',
    code: 'SMP',
    name: 'SMP Katolik 1 W.R. Soepratman',
    level: 'Sekolah Menengah Pertama',
    age: 'Usia 12 – 15 tahun',
    color: 'from-sky-500 to-indigo-700',
    accent: '#1d4ed8',
    tagline: 'Menggali potensi, menguatkan karakter',
    founded: '1959',
    accreditation: 'A (nilai 95)',
    students: '± 263',
    description:
      'Sekolah dengan akreditasi A bernilai 95 dan empat laboratorium. Membimbing remaja menemukan minat akademik dan non-akademik dalam lingkungan yang disiplin dan penuh kasih.',
    image:
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Akreditasi A dengan nilai total 95',
      'Empat laboratorium (IPA, Bahasa, Komputer, Multimedia)',
      'Pembinaan OSN dan lomba akademik',
      'Bimbingan konseling & kepemimpinan OSIS',
    ],
    facilities: ['4 Laboratorium', 'Perpustakaan', 'Lab Komputer', 'Lapangan olahraga', 'Aula serbaguna', 'Kapel sekolah'],
    ekskul: ['Pramuka', 'Basket', 'Voli', 'English Club', 'Robotik', 'KIR', 'Band & Vokal', 'Misdinar'],
    address: 'Jl. Gunung Merbabu No. 117, Jawa, Samarinda Ulu',
  },
  {
    slug: 'sma',
    code: 'SMA',
    name: 'SMA Katolik W.R. Soepratman 020',
    level: 'Sekolah Menengah Atas',
    age: 'Usia 15 – 18 tahun',
    color: 'from-amber-500 to-rose-700',
    accent: '#b45309',
    tagline: 'Siap kuliah, siap berkarya, siap memimpin',
    founded: '1991',
    accreditation: 'A',
    students: '± 350',
    description:
      'Berdiri sejak 1991 di atas lahan 7.810 m², terakreditasi A. Menyiapkan lulusan unggul untuk perguruan tinggi terbaik melalui peminatan IPA dan IPS serta pembinaan prestasi.',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Akreditasi A · lahan luas 7.810 m²',
      'Peminatan IPA & IPS',
      'Juara 2 OSN Matematika tingkat Kota',
      'Bimbingan masuk PTN & jalur prestasi',
    ],
    facilities: ['Lab IPA lengkap', 'Lab Komputer', 'Perpustakaan digital', 'Lapangan multifungsi', 'Aula besar', 'Kapel & ruang doa', 'Kantin', 'Hotspot area'],
    ekskul: ['Pramuka', 'Basket', 'Futsal', 'Paskibra', 'English Debate', 'Jurnalistik', 'Paduan Suara', 'Rohani Katolik', 'Fotografi'],
    peminatan: ['IPA (MIPA)', 'IPS'],
    address: 'Jl. W.R. Soepratman No. 03, Bugis, Samarinda Kota',
  },
]

export const sambutan = {
  name: 'Kepala Yayasan WR Soepratman',
  role: 'Pengurus Yayasan Pembangun Rakyat',
  photo:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
  quote:
    'Selamat datang di komunitas pendidikan WR Soepratman. Selama lebih dari enam dekade, kami percaya bahwa pendidikan sejati memadukan keunggulan akademik dengan hati yang penuh kasih dan peduli. Di sinilah putra-putri Anda tumbuh menjadi pribadi yang cerdas, berkarakter, dan siap menjadi terang bagi sesama.',
}

export const timeline = [
  { year: '1959', title: 'Awal mula', desc: 'SMP Katolik 1 WR Soepratman berdiri di Samarinda Ulu — tonggak pertama pelayanan pendidikan Katolik di kota ini.' },
  { year: '1960-an', title: 'Tumbuh bersama kota', desc: 'Jenjang SD melengkapi pelayanan, menjawab kebutuhan pendidikan dasar warga Samarinda.' },
  { year: '1991', title: 'SMA hadir', desc: 'SMA Katolik WR Soepratman 020 resmi berdiri (SK 1468/I26.2a/Ie/1991) di atas lahan 7.810 m².' },
  { year: '2017', title: 'Akreditasi A', desc: 'Sekolah meraih akreditasi A; SMP mencatat nilai 95. Juara 2 OSN Matematika tingkat Kota diraih di tahun yang sama.' },
  { year: 'Kini', title: 'Generasi baru', desc: 'Terus berinovasi dalam pembelajaran transformatif sambil menjaga nilai Unggul, Kasih, dan Peduli.' },
]

export const prestasi = [
  'Juara 2 OSN Matematika Tingkat Kota',
  'Akreditasi A — SD · SMP · SMA',
  'SMP nilai akreditasi 95',
  'Lolos PTN favorit setiap tahun',
  'Juara Lomba Paduan Suara Gerejani',
  'Finalis Debat Bahasa Inggris',
  'Juara Basket Antar-Sekolah',
  'Pembinaan KIR & Robotik',
]

export const news = [
  {
    id: 'ppdb-2026',
    category: 'Pengumuman',
    date: '2026-05-12',
    title: 'PPDB Tahun Ajaran 2026/2027 Resmi Dibuka',
    excerpt:
      'Pendaftaran peserta didik baru untuk jenjang SD, SMP, dan SMA telah dibuka. Tersedia jalur reguler dan jalur prestasi dengan beasiswa.',
    image:
      'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'osn-mtk',
    category: 'Prestasi',
    date: '2026-04-28',
    title: 'Tim Olimpiade Raih Juara di Tingkat Kota',
    excerpt:
      'Kerja keras dan pembinaan intensif membuahkan hasil membanggakan di ajang Olimpiade Sains Nasional tingkat kota.',
    image:
      'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'retret',
    category: 'Rohani',
    date: '2026-03-15',
    title: 'Retret & Live-in Membangun Karakter Siswa',
    excerpt:
      'Kegiatan rohani tahunan mengajak siswa merefleksikan nilai kasih dan kepedulian dalam kehidupan nyata.',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pentas-seni',
    category: 'Kegiatan',
    date: '2026-02-20',
    title: 'Pentas Seni & Bakti Sosial Akhir Tahun',
    excerpt:
      'Panggung kreativitas siswa berpadu dengan aksi peduli sesama — wujud nyata semangat Unggul, Kasih, Peduli.',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
  },
]

export const galeri = [
  { src: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=800&q=80', label: 'Suasana belajar' },
  { src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80', label: 'Diskusi kelas' },
  { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80', label: 'Aktivitas anak' },
  { src: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=800&q=80', label: 'Praktik laboratorium' },
  { src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80', label: 'Olahraga & sport' },
  { src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80', label: 'Kebersamaan' },
  { src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80', label: 'Prestasi & lomba' },
  { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80', label: 'Wisuda & kelulusan' },
]

/* ------------------------- Guru & Staf ------------------------- */
/* Catatan: nama-nama di bawah adalah CONTOH untuk demo. Ganti dengan
   data guru & tenaga kependidikan resmi sebelum dipublikasikan. */
export const struktur = {
  note: 'Nama personel di bawah ini adalah contoh untuk keperluan demo. Silakan ganti dengan data resmi sekolah.',
  badan: {
    title: 'Yayasan Pembangun Rakyat',
    subtitle: 'Badan Penyelenggara Pendidikan',
  },
  pimpinan: [
    {
      name: 'Antonius Budi Santoso, S.Pd.',
      role: 'Kepala SD Katolik WRS',
      jenjang: 'SD',
      since: 'Sejak 2019',
    },
    {
      name: 'Yohana Maria Sari, M.Pd.',
      role: 'Kepala SMP Katolik 1 WRS',
      jenjang: 'SMP',
      since: 'Sejak 2017',
    },
    {
      name: 'Fransiskus Xaverius Hadi, M.Pd.',
      role: 'Kepala SMA Katolik WRS 020',
      jenjang: 'SMA',
      since: 'Sejak 2020',
    },
  ],
  // Ringkasan jumlah personel per jenjang (kombinasi data publik + estimasi demo)
  ringkasan: [
    { jenjang: 'SD', guru: 18, tendik: 6 },
    { jenjang: 'SMP', guru: 22, tendik: 8 },
    { jenjang: 'SMA', guru: 21, tendik: 10 },
  ],
  guru: [
    { name: 'Theresia Wulandari, S.Pd.', subject: 'Guru Kelas / Wali Kelas', jenjang: 'SD' },
    { name: 'Markus Aditya, S.Pd.', subject: 'Pendidikan Jasmani', jenjang: 'SD' },
    { name: 'Klara Dewanti, S.Pd.', subject: 'Bahasa Indonesia', jenjang: 'SD' },
    { name: 'Petrus Hidayat, S.Ag.', subject: 'Pendidikan Agama Katolik', jenjang: 'SD' },
    { name: 'Agnes Putri Lestari, S.Pd.', subject: 'Matematika', jenjang: 'SMP' },
    { name: 'Bernardus Surya, S.Pd.', subject: 'IPA Terpadu', jenjang: 'SMP' },
    { name: 'Veronika Anggraini, S.Pd.', subject: 'Bahasa Inggris', jenjang: 'SMP' },
    { name: 'Stefanus Wibowo, S.Kom.', subject: 'Informatika', jenjang: 'SMP' },
    { name: 'Lucia Maharani, S.Pd.', subject: 'IPS Terpadu', jenjang: 'SMP' },
    { name: 'Gregorius Pratama, M.Pd.', subject: 'Fisika', jenjang: 'SMA' },
    { name: 'Katarina Indah, S.Pd.', subject: 'Biologi', jenjang: 'SMA' },
    { name: 'Dominikus Arya, S.Pd.', subject: 'Matematika Peminatan', jenjang: 'SMA' },
    { name: 'Elisabeth Rosa, S.Pd.', subject: 'Ekonomi', jenjang: 'SMA' },
    { name: 'Yosef Kurniawan, S.Pd.', subject: 'Bahasa Inggris', jenjang: 'SMA' },
    { name: 'Margaretha Sinta, S.Pd.', subject: 'Bimbingan Konseling', jenjang: 'SMA' },
  ],
  tendik: [
    { name: 'Albertus Nugroho', role: 'Kepala Tata Usaha', jenjang: 'Yayasan' },
    { name: 'Caecilia Ratna', role: 'Administrasi & Keuangan', jenjang: 'Yayasan' },
    { name: 'Ignatius Bayu', role: 'Pustakawan', jenjang: 'SMP' },
    { name: 'Monika Sari', role: 'Laboran', jenjang: 'SMA' },
    { name: 'Paulus Eko', role: 'Operator Dapodik', jenjang: 'SMA' },
    { name: 'Yustina Ayu', role: 'Petugas UKS', jenjang: 'SD' },
  ],
}

/* ---------------------------- PPDB config ---------------------------- */
export const ppdb = {
  tahunAjaran: '2026/2027',
  status: 'Dibuka',
  jalur: [
    {
      name: 'Jalur Reguler',
      desc: 'Pendaftaran umum untuk semua calon siswa. Seleksi administrasi & wawancara orang tua.',
      icon: 'ClipboardList',
      tag: 'Paling umum',
    },
    {
      name: 'Jalur Prestasi',
      desc: 'Bagi siswa berprestasi akademik / non-akademik. Berkesempatan memperoleh keringanan biaya.',
      icon: 'Medal',
      tag: 'Beasiswa',
    },
    {
      name: 'Jalur Keluarga Alumni',
      desc: 'Prioritas bagi putra-putri alumni dan keluarga besar WR Soepratman.',
      icon: 'Users',
      tag: 'Prioritas',
    },
  ],
  alur: [
    { step: 1, title: 'Isi Formulir Online', desc: 'Lengkapi formulir pendaftaran di website ini.' },
    { step: 2, title: 'Verifikasi Berkas', desc: 'Serahkan dokumen ke panitia (KK, akta, rapor, pas foto).' },
    { step: 3, title: 'Tes & Wawancara', desc: 'Tes sederhana dan wawancara calon siswa + orang tua.' },
    { step: 4, title: 'Pengumuman', desc: 'Hasil seleksi diumumkan melalui WhatsApp & website.' },
    { step: 5, title: 'Daftar Ulang', desc: 'Pelunasan dan pengisian data untuk menjadi siswa resmi.' },
  ],
  jadwal: [
    { phase: 'Gelombang 1', date: '1 Mei – 30 Jun 2026', note: 'Kuota terbanyak & keringanan biaya' },
    { phase: 'Gelombang 2', date: '1 Jul – 15 Agu 2026', note: 'Sesuai sisa kuota' },
    { phase: 'Tahun Ajaran Baru', date: 'Juli 2026', note: 'Masa Pengenalan Lingkungan Sekolah' },
  ],
  syarat: [
    'Fotokopi Kartu Keluarga (KK)',
    'Fotokopi Akta Kelahiran',
    'Fotokopi rapor / nilai terakhir',
    'Pas foto terbaru ukuran 3×4 (2 lembar)',
    'Fotokopi ijazah / SKL (untuk SMP & SMA)',
    'Surat baptis (bila beragama Katolik, opsional)',
  ],
  biaya: [
    { jenjang: 'SD', formulir: 'Rp 150.000', spp: 'mulai Rp 350.000 / bln', note: 'Termasuk kegiatan & pengembangan' },
    { jenjang: 'SMP', formulir: 'Rp 200.000', spp: 'mulai Rp 450.000 / bln', note: 'Termasuk lab & ekstrakurikuler' },
    { jenjang: 'SMA', formulir: 'Rp 250.000', spp: 'mulai Rp 550.000 / bln', note: 'Termasuk peminatan & pembinaan PTN' },
  ],
  faq: [
    { q: 'Apakah sekolah hanya untuk siswa Katolik?', a: 'Tidak. WR Soepratman terbuka bagi semua siswa dari berbagai latar belakang agama dengan menjunjung nilai toleransi dan kebersamaan.' },
    { q: 'Apakah formulir online ini sudah resmi?', a: 'Formulir ini adalah pra-pendaftaran untuk mempermudah panitia. Pendaftaran dianggap final setelah verifikasi berkas di sekolah.' },
    { q: 'Apakah tersedia beasiswa?', a: 'Ya, melalui Jalur Prestasi tersedia keringanan biaya bagi siswa berprestasi. Hubungi panitia untuk detail.' },
    { q: 'Bagaimana jika kuota gelombang 1 penuh?', a: 'Pendaftaran tetap dibuka pada gelombang 2 sesuai sisa kuota. Disarankan mendaftar lebih awal.' },
  ],
}
