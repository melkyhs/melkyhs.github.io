// ===== CONSTANTS =====
const TYPING_SPEED = 95;
const DELETE_SPEED = 45;
const PAUSE_AFTER_WORD = 2200;
const PAUSE_BETWEEN_WORDS = 380;

const TILT_PERSPECTIVE = 800;
const TILT_MAX_DEG = 3;
const TILT_LIFT_PX = -2;
const LANG_STORAGE_KEY = 'preferredLanguage';

const ROLE_SETS = {
  id: [
    'Penata Layanan Operasional',
    'Admin, Konten Kreator & Pemandu',
    'Tata Kelola Data & Pelaporan',
    'Komunikator Publik & S.Kom'
  ],
  en: [
    'Operational Services Officer',
    'Admin, Content Creator & Guide',
    'Data Governance & Reporting',
    'Public Communicator & B.Sc. CS'
  ]
};

const TRANSLATIONS = {
  id: {
    meta: {
      title: 'Melky Hermansyah | Portofolio Administrasi, Data & Konten Kreatif',
      description: 'Melky Hermansyah, S.Kom. | Penata Layanan Operasional, Administrasi & Tata Kelola Data, serta Pembuat Konten Edukasi.',
      ogTitle: 'Melky Hermansyah | Portofolio Administrasi, Data & Konten Kreatif',
      ogDescription: 'Portofolio Melky Hermansyah, S.Kom. di bidang administrasi, pengelolaan data, konten kreatif, dan komunikasi publik.'
    },
    nav: {
      about: 'Tentang',
      skills: 'Keahlian',
      experience: 'Pengalaman',
      videos: 'Video',
      projects: 'Proyek',
      education: 'Pendidikan',
      interests: 'Sertifikasi',
      contact: 'Kontak'
    },
    hero: {
      badge: '<span class="dot"></span>Administrasi &middot; Konten Kreatif &middot; Komunikasi Publik',
      subtext: '<i class="fas fa-map-marker-alt"></i> S.Kom &middot; Universitas Lambung Mangkurat &middot; Banjarmasin, Kalimantan Selatan',
      ctaWork: 'Lihat Karya Video <i class="fas fa-arrow-right"></i>',
      ctaContact: 'Hubungi Saya <i class="fas fa-arrow-right"></i>',
      cvFile: 'assets/CV_Melky_Hermansyah_ID.pdf',
      cvFilename: 'CV_Melky_Hermansyah_ID.pdf',
      cvDownloadText: 'Unduh CV <i class="fas fa-download"></i>',
      idRole: 'Admin &middot; Konten Kreatif &middot; S.Kom',
      factExperience: 'Pengalaman',
      factRole: 'Karya Video',
      factEducation: 'Pendidikan',
      factLocation: 'Sertifikasi',
      factExperienceValue: '5 Pengalaman Kerja',
      factRoleValue: '307K+ Tayangan',
      factEducationValue: 'S1 Ilmu Komputer',
      factLocationValue: 'MS Office Certified',
      scroll: 'gulir'
    },
    about: {
      label: 'Ringkasan',
      title: 'Profil <span class="gradient-text">Profesional</span>',
      p1: 'Saya <strong>Melky Hermansyah, S.Kom.</strong>, lulusan S1 Ilmu Komputer Universitas Lambung Mangkurat. Sehari-hari saya bekerja di bidang administrasi, pengelolaan data, dan pembuatan konten publik.',
      p2: 'Sejak November 2026 saya bertugas sebagai Penata Layanan Operasional di <strong>Pusat Pengembangan Sumber Daya Manusia (PPSDM), Kementerian Kebudayaan</strong> di Jakarta Pusat. Sebelumnya, dari Januari 2024 sampai November 2026, saya bekerja di <strong>Museum Kayuh Baimbai (Disbudporapar Kota Banjarmasin)</strong> sebagai admin, pemandu museum, dan konten kreator. Di sana saya biasa menyusun konsep, tampil di depan kamera, mengedit video pakai CapCut, membuat materi visual dengan Canva, dan mengurus media sosial resmi museum.',
      p3: 'Saya juga pernah terlibat dalam pendataan lapangan Sensus Ekonomi 2026 bersama BPS di Kabupaten Banjar, memegang sertifikasi Microsoft Junior Office Specialist, dan terbiasa berkomunikasi dengan banyak orang. Saya cocok dengan pekerjaan yang rapi, jelas alurnya, dan bisa dikerjakan bersama tim maupun sendiri.',
      eduTitle: 'Sarjana Ilmu Komputer (S.Kom.)',
      eduOrg: 'Universitas Lambung Mangkurat (Lulus Agustus 2026)',
      workTitle: 'Fasih Bahasa Indonesia & Inggris',
      workOrg: 'Juara 2 Public Speaking Bahasa Inggris Nasional',
      locationTitle: 'Banjarmasin, Kalimantan Selatan',
      locationCountry: 'Siap On-site, Hybrid, Remote & Relokasi',
      terminalJson: `<span class="t-brace">{</span>
  <span class="t-key">"nama"</span><span class="t-colon">:</span>      <span class="t-string">"Melky Hermansyah, S.Kom."</span><span class="t-colon">,</span>
  <span class="t-key">"posisi"</span><span class="t-colon">:</span>    <span class="t-string">"Penata Layanan Operasional (PPSDM)"</span><span class="t-colon">,</span>
  <span class="t-key">"instansi"</span><span class="t-colon">:</span>  <span class="t-string">"Kementerian Kebudayaan"</span><span class="t-colon">,</span>
  <span class="t-key">"fokus"</span><span class="t-colon">:</span>     <span class="t-bracket">[</span><span class="t-string">"Administrasi &amp; Data"</span><span class="t-colon">,</span> <span class="t-string">"Konten Kreatif"</span><span class="t-colon">,</span> <span class="t-string">"Public Speaking"</span><span class="t-bracket">]</span><span class="t-colon">,</span>
  <span class="t-key">"tools"</span><span class="t-colon">:</span>     <span class="t-bracket">[</span><span class="t-string">"MS Office"</span><span class="t-colon">,</span> <span class="t-string">"CapCut"</span><span class="t-colon">,</span> <span class="t-string">"Canva"</span><span class="t-colon">,</span> <span class="t-string">"CAPI"</span><span class="t-bracket">]</span><span class="t-colon">,</span>
  <span class="t-key">"bahasa"</span><span class="t-colon">:</span>    <span class="t-bracket">[</span><span class="t-string">"Bahasa Indonesia"</span><span class="t-colon">,</span> <span class="t-string">"English"</span><span class="t-bracket">]</span><span class="t-colon">,</span>
  <span class="t-key">"lokasi"</span><span class="t-colon">:</span>    <span class="t-string">"Banjarmasin, Kalimantan Selatan"</span>
<span class="t-brace">}</span>`,
      terminalStatus: '✓ Profil siap. 307K+ tayangan organik & sertifikasi terverifikasi.'
    },
    skills: {
      label: 'Keahlian',
      title: 'Kompetensi <span class="gradient-text">Inti</span>',
      subtitle: 'Perpaduan keahlian administrasi, tata kelola data, produksi konten kreatif, dan komunikasi publik.',
      cat1: 'Administrasi & Data',
      cat2: 'Produksi Konten & Media Sosial',
      cat3: 'Komunikasi Publik & TI',
      tags1: [
        'Microsoft Word',
        'Microsoft Excel',
        'Microsoft PowerPoint',
        'Administrasi & Korespondensi',
        'Pelaporan Rutin',
        'Rekonsiliasi & Verifikasi Data',
        'Aplikasi CAPI (BPS)',
        'Kepatuhan SOP'
      ],
      tags2: [
        'CapCut (Video Editing)',
        'Canva (Desain Publikasi)',
        'Konsep & Naskah Konten',
        'Pengambilan Foto & Video',
        'Pengelolaan Media Sosial',
        'Talent / Pembicara Kamera'
      ],
      tags3: [
        'Public Speaking',
        'Pemanduan Edukasi',
        'Koordinasi Lintas Unit',
        'Bahasa Indonesia & Inggris',
        'Sistem Basis Data',
        'QA & Pengujian Sistem'
      ]
    },
    experience: {
      label: 'PENGALAMAN KERJA',
      title: 'Pengalaman <span class="gradient-text">Kerja</span>',
      subtitle: 'Kronologi pengalaman di layanan operasional kementerian, museum & konten kreatif, statistik lapangan, QA perangkat lunak, dan inventaris.',
      activeBadge: 'Aktif',
      jobs: [
        {
          company: 'Pusat Pengembangan Sumber Daya Manusia (PPSDM), Kementerian Kebudayaan',
          title: 'Penata Layanan Operasional · Jakarta Pusat',
          date: 'Nov 2026 – Sekarang',
          points: [
            'Mengurus administrasi dan layanan operasional harian PPSDM, mulai dari surat-menyurat, arsip, sampai dokumen kegiatan sesuai SOP.',
            'Membantu pengolahan data SDM, pelaksanaan kegiatan pengembangan kompetensi, dan penyusunan laporan rutin tepat waktu.',
            'Menyiapkan dokumentasi, materi komunikasi, serta koordinasi teknis antar unit dan pihak terkait.'
          ]
        },
        {
          company: 'Disbudporapar Kota Banjarmasin (Museum Kayuh Baimbai)',
          title: 'Admin, Konten Kreator & Pemandu Museum · Banjarmasin',
          date: 'Jan 2024 – Nov 2026',
          points: [
            'Menyusun konsep konten, tampil di depan kamera sebagai pembicara (talent), mengedit video dengan CapCut, membuat desain di Canva, dan mengelola TikTok resmi @museum_kayuhbaimbai (3 video unggulan menembus 307,8 rb+ tayangan organik).',
            'Menangani administrasi harian, buku catatan operasional, surat-menyurat resmi, dan dokumentasi pameran maupun acara budaya.',
            'Memandu kunjungan edukasi masyarakat dan pelajar, menjawab pertanyaan pengunjung, serta membantu persiapan tata ruang dan teknis acara.',
            'Berkoordinasi dengan instansi lain dan komunitas lokal supaya kegiatan berjalan lancar.'
          ]
        },
        {
          company: 'Badan Pusat Statistik (BPS)',
          title: 'Mitra Statistik Lapangan / PPL (Sensus Ekonomi 2026) · Kab. Banjar',
          date: 'Mei 2026 – Agu 2026',
          points: [
            'Mendata dan memetakan unit usaha di lapangan dengan target harian yang cukup ketat.',
            'Menginput, mengecek ulang, dan menyamakan data lewat aplikasi CAPI supaya minim kesalahan.',
            'Mewawancarai pelaku usaha secara langsung dan menyelesaikan selisih data di lokasi.'
          ]
        },
        {
          company: 'LPFK (Loka Pengamanan Fasilitas Kesehatan)',
          title: 'Magang Quality Assurance & Pengujian Perangkat Lunak · Banjarbaru',
          date: 'Jan 2022 – Mar 2022',
          points: [
            'Menguji fungsi dan mencari bug pada sistem pelacakan kalibrasi alat kesehatan.',
            'Mencatat langkah pengujian, laporan bug, dan alur kerja sistem sebagai dokumentasi teknis.'
          ]
        },
        {
          company: 'UD. Borneo Ban',
          title: 'Administrator Sistem Point-of-Sale & Inventaris · Kab. Banjar',
          date: 'Jan 2020 – Des 2020',
          points: [
            'Mencatat pergerakan stok harian, termasuk barang masuk, suku cadang keluar, dan ketersediaan barang.',
            'Melakukan pencocokan stok bulanan agar jumlah fisik sesuai dengan catatan di sistem.',
            'Merapikan alur pencatatan transaksi harian supaya pelacakan barang lebih mudah.'
          ]
        }
      ]
    },
    videos: {
      label: 'Karya Video',
      title: 'Konten Kreatif & <span class="gradient-text">Media Sosial</span>',
      subtitle: 'Contoh produksi video pendek untuk akun resmi @museum_kayuhbaimbai. Klik tombol putar untuk menonton langsung di halaman ini atau buka di TikTok.',
      statViews: 'Tayangan Organik',
      statLikes: 'Suka',
      statShares: 'Dibagikan',
      playBtn: 'Putar Video',
      closeBtn: 'Tutup',
      openTikTok: 'Buka di TikTok',
      roles: {
        concept: 'Konsep',
        talent: 'Pembicara (Talent)',
        edit: 'Editing (CapCut)',
        admin: 'Admin Medsos'
      },
      items: [
        {
          cat: 'Promosi & Informasi',
          date: 'Des 2024',
          title: 'Promosi & Informasi Kunjungan Museum Kayuh Baimbai',
          desc: 'Video ajakan berkunjung berisi jam operasional dan akses gratis museum dengan penyampaian santai langsung dari lokasi.'
        },
        {
          cat: 'Seri Edukasi',
          date: 'Mei 2024',
          title: 'Segmen "KEBAB" Ep. 2: Sejarah Gereja Tertua di Banjarmasin',
          desc: 'Episode edukasi berseri yang mengemas sejarah cagar budaya lokal secara ringkas, mudah dipahami, dan menarik bagi audiens muda.'
        },
        {
          cat: 'Liputan Lapangan',
          date: 'Apr 2024',
          title: 'Liputan Keliling Situs Bersejarah Kota Banjarmasin',
          desc: 'Dokumentasi lapangan menelusuri tempat-tempat bersejarah di Kota Banjarmasin untuk memperkuat edukasi publik dan daya tarik wisata budaya.'
        }
      ],
      note: '<i class="fas fa-circle-info"></i> Statistik tayangan diambil dari publikasi organik akun resmi <strong>@museum_kayuhbaimbai</strong>. Jika jaringan kantor membatasi sematan TikTok, gunakan tautan <strong>Buka di TikTok</strong> pada masing-masing kartu.'
    },
    projects: {
      label: 'Proyek',
      title: 'Proyek & <span class="gradient-text">Riset Unggulan</span>',
      subtitle: 'Sistem operasional nyata, pengelolaan inventaris, dan penelitian skripsi Ilmu Komputer.',
      proj1Label: 'Sistem Operasional',
      proj1Title: 'Aplikasi Point-of-Sale (POS) & Manajemen Inventaris',
      proj1Desc1: 'Mengelola dan menstandarisasi sistem kasir serta pelacakan stok suku cadang otomotif secara terintegrasi.',
      proj1Desc2: 'Menerapkan prosedur entri transaksi harian dan rekonsiliasi bulanan untuk memastikan tidak ada selisih antara stok fisik dan catatan sistem.',
      proj1Tags: ['Point-of-Sale (POS)', 'Manajemen Inventaris', 'Pelacakan Stok', 'Rekonsiliasi Data', 'SOP Transaksi'],
      proj1Json: `<span class="pt-brace">{</span>
  <span class="pt-key">"sistem"</span>: <span class="pt-str">"POS &amp; Inventaris"</span>,
  <span class="pt-key">"akurasi"</span>: <span class="pt-str">"100% (Nol Selisih)"</span>,
  <span class="pt-key">"modul"</span>: <span class="pt-bracket">[</span><span class="pt-str">"Stok Masuk/Keluar"</span>, <span class="pt-str">"Rekonsiliasi"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"status"</span>: <span class="pt-str">"Standar Operasional"</span>
<span class="pt-brace">}</span>`,
      proj2Label: 'Skripsi S1 · Computer Vision',
      proj2Title: 'Perbandingan Arsitektur MobileNet V1, V2, dan V3 pada Klasifikasi Ekspresi Wajah',
      proj2Desc1: 'Penelitian skripsi yang mengevaluasi arsitektur deep learning MobileNet (V1, V2, dan V3) untuk klasifikasi ekspresi wajah manusia.',
      proj2Desc2: 'Membandingkan akurasi model, konvergensi loss, efisiensi parameter, serta latensi antara metode Transfer Learning dan From-Scratch Training.',
      proj2Tags: ['Deep Learning', 'Computer Vision', 'MobileNet V1/V2/V3', 'Transfer Learning', 'Python & TensorFlow'],
      proj2Json: `<span class="pt-brace">{</span>
  <span class="pt-key">"arsitektur"</span>: <span class="pt-bracket">[</span><span class="pt-str">"V1"</span>, <span class="pt-str">"V2"</span>, <span class="pt-str">"V3"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"metode"</span>: <span class="pt-bracket">[</span><span class="pt-str">"Transfer Learning"</span>, <span class="pt-str">"Scratch"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"target"</span>: <span class="pt-str">"Klasifikasi Ekspresi Wajah"</span>,
  <span class="pt-key">"metrik"</span>: <span class="pt-str">"Akurasi, Loss, Latensi"</span>
<span class="pt-brace">}</span>`
    },
    education: {
      label: 'Pendidikan',
      title: 'Latar Belakang <span class="gradient-text">Akademik</span>',
      subtitle: 'Pendidikan formal dan mata kuliah akademik yang relevan.',
      cardLabel: 'Pendidikan',
      cardTitle: 'Universitas Lambung Mangkurat',
      cardDesc1: 'Sarjana Ilmu Komputer (S1 Ilmu Komputer / S.Kom.), Kalimantan Selatan, Indonesia. Lulus: <strong>Agustus 2026</strong>.',
      cardDesc2: 'Mata Kuliah Relevan: Sistem Basis Data, Sistem Informasi, Rekayasa Perangkat Lunak, Struktur Data, dan Logika Terapan.',
      tags: ['Sistem Basis Data', 'Sistem Informasi', 'Rekayasa Perangkat Lunak', 'Struktur Data', 'Logika Terapan'],
      json: `<span class="pt-brace">{</span>
  <span class="pt-key">"gelar"</span>: <span class="pt-str">"S1 Ilmu Komputer (S.Kom.)"</span>,
  <span class="pt-key">"lulus"</span>: <span class="pt-str">"Agustus 2026"</span>,
  <span class="pt-key">"fokus"</span>: <span class="pt-bracket">[</span><span class="pt-str">"Basis Data"</span>, <span class="pt-str">"RPL"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"lokasi"</span>: <span class="pt-str">"Kalimantan Selatan"</span>
<span class="pt-brace">}</span>`
    },
    interests: {
      label: 'Kredensial',
      title: 'Sertifikasi & <span class="gradient-text">Prestasi</span>',
      subtitle: 'Sertifikasi profesional dan pencapaian terverifikasi.',
      card1Title: 'Certified Microsoft Junior Office Specialist',
      card1Desc: 'Sertifikasi kompetensi profesional Microsoft Office (Word, Excel, PowerPoint) untuk administrasi dan pelaporan.',
      card2Title: 'Juara 2 National English Public Speaking',
      card2Desc: 'Kompetisi Online English Public Speaking tingkat nasional yang diadakan oleh Briton English Education.',
      card3Title: 'Kemampuan Bahasa',
      card3Desc: 'Lancar berbahasa Indonesia dan Inggris untuk presentasi, pelayanan publik, maupun koordinasi kerja.'
    },
    contact: {
      label: 'Kontak',
      title: 'Mari <span class="gradient-text">Terhubung</span>',
      subtitle: 'Hubungi saya untuk peluang profesional maupun kolaborasi di bidang administrasi, data, komunikasi publik, dan konten kreatif.',
      pingFlag: '"siap_berkolaborasi"',
      pingResponse: '<span class="t-success">✓</span> Profil terverifikasi aktif. Terbuka untuk kolaborasi dan peluang profesional.',
      emailLabel: 'Email',
      phoneLabel: 'Telepon',
      whatsappCta: 'Chat via WhatsApp',
      copiedEmail: 'Email berhasil disalin!',
      copiedPhone: 'Nomor telepon berhasil disalin!'
    },
    footer: {
      line1: 'Dirancang &amp; Dibangun oleh <span>Melky Hermansyah</span> &middot; S.Kom &middot; <a href="mailto:sayamelkyhermansyah@gmail.com">sayamelkyhermansyah@gmail.com</a>',
      rights: 'Hak cipta dilindungi.'
    },
    labels: {
      mainNav: 'Navigasi utama',
      menuToggle: 'Buka/tutup menu mobile',
      switchTo: 'Ganti ke English'
    }
  },
  en: {
    meta: {
      title: 'Melky Hermansyah | Administration, Data & Creative Content Portfolio',
      description: 'Melky Hermansyah, S.Kom. | Operational Services Officer, Administration & Data Management, and Educational Content Creator.',
      ogTitle: 'Melky Hermansyah | Administration, Data & Creative Content Portfolio',
      ogDescription: 'Portfolio of Melky Hermansyah, S.Kom. in administration, data management, creative content, and public communication.'
    },
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      videos: 'Videos',
      projects: 'Projects',
      education: 'Education',
      interests: 'Certifications',
      contact: 'Contact'
    },
    hero: {
      badge: '<span class="dot"></span>Administration &middot; Creative Content &middot; Public Communication',
      subtext: '<i class="fas fa-map-marker-alt"></i> S.Kom &middot; Universitas Lambung Mangkurat &middot; Banjarmasin, South Kalimantan',
      ctaWork: 'Watch Video Work <i class="fas fa-arrow-right"></i>',
      ctaContact: 'Contact Me <i class="fas fa-arrow-right"></i>',
      cvFile: 'assets/CV_Melky_Hermansyah.pdf',
      cvFilename: 'CV_Melky_Hermansyah.pdf',
      cvDownloadText: 'Download CV <i class="fas fa-download"></i>',
      idRole: 'Admin &middot; Creative Content &middot; S.Kom',
      factExperience: 'Experience',
      factRole: 'Video Reach',
      factEducation: 'Education',
      factLocation: 'Certification',
      factExperienceValue: '5 Work Experiences',
      factRoleValue: '307K+ Views',
      factEducationValue: 'B.Sc. Computer Science',
      factLocationValue: 'MS Office Certified',
      scroll: 'scroll'
    },
    about: {
      label: 'Summary',
      title: 'Professional <span class="gradient-text">Profile</span>',
      p1: 'I am <strong>Melky Hermansyah, S.Kom.</strong>, a Computer Science graduate from Universitas Lambung Mangkurat. My day-to-day work covers administration, data management, and public-facing content.',
      p2: 'Since November 2026 I have worked as an Operational Services Officer at the <strong>Center for Human Resource Development (PPSDM), Ministry of Culture</strong> in Central Jakarta. Before that, from January 2024 to November 2026, I worked at <strong>Museum Kayuh Baimbai (Disbudporapar Kota Banjarmasin)</strong> as an admin, museum guide, and content creator, handling concepts, on-camera hosting, CapCut video editing, Canva visuals, and the museum\'s official social media.',
      p3: 'I also joined field data collection for the 2026 Economic Census with BPS in Banjar Regency, hold a Microsoft Junior Office Specialist certification, and am comfortable talking with people from all backgrounds. I work well both independently and as part of a team.',
      eduTitle: 'Bachelor of Computer Science (S.Kom.)',
      eduOrg: 'Universitas Lambung Mangkurat (Graduated August 2026)',
      workTitle: 'Fluent Indonesian & English',
      workOrg: '2nd Place National English Public Speaking',
      locationTitle: 'Banjarmasin, South Kalimantan',
      locationCountry: 'Open to On-site, Hybrid, Remote & Relocation',
      terminalJson: `<span class="t-brace">{</span>
  <span class="t-key">"name"</span><span class="t-colon">:</span>      <span class="t-string">"Melky Hermansyah, S.Kom."</span><span class="t-colon">,</span>
  <span class="t-key">"role"</span><span class="t-colon">:</span>      <span class="t-string">"Operational Services Officer (PPSDM)"</span><span class="t-colon">,</span>
  <span class="t-key">"agency"</span><span class="t-colon">:</span>    <span class="t-string">"Ministry of Culture of Indonesia"</span><span class="t-colon">,</span>
  <span class="t-key">"focus"</span><span class="t-colon">:</span>     <span class="t-bracket">[</span><span class="t-string">"Admin &amp; Data"</span><span class="t-colon">,</span> <span class="t-string">"Creative Content"</span><span class="t-colon">,</span> <span class="t-string">"Public Speaking"</span><span class="t-bracket">]</span><span class="t-colon">,</span>
  <span class="t-key">"tools"</span><span class="t-colon">:</span>     <span class="t-bracket">[</span><span class="t-string">"MS Office"</span><span class="t-colon">,</span> <span class="t-string">"CapCut"</span><span class="t-colon">,</span> <span class="t-string">"Canva"</span><span class="t-colon">,</span> <span class="t-string">"CAPI"</span><span class="t-bracket">]</span><span class="t-colon">,</span>
  <span class="t-key">"lang"</span><span class="t-colon">:</span>      <span class="t-bracket">[</span><span class="t-string">"Bahasa Indonesia"</span><span class="t-colon">,</span> <span class="t-string">"English"</span><span class="t-bracket">]</span><span class="t-colon">,</span>
  <span class="t-key">"location"</span><span class="t-colon">:</span>  <span class="t-string">"Banjarmasin, South Kalimantan"</span>
<span class="t-brace">}</span>`,
      terminalStatus: '✓ Profile loaded. 307K+ organic views & verified credentials.'
    },
    skills: {
      label: 'Skills',
      title: 'Core <span class="gradient-text">Competencies</span>',
      subtitle: 'Combining administration, data governance, creative content production, and public communication.',
      cat1: 'Administration & Data',
      cat2: 'Content & Social Media',
      cat3: 'Public Communication & IT',
      tags1: [
        'Microsoft Word',
        'Microsoft Excel',
        'Microsoft PowerPoint',
        'Administration & Correspondence',
        'Routine Reporting',
        'Data Reconciliation & Verification',
        'CAPI Application (BPS)',
        'SOP Compliance'
      ],
      tags2: [
        'CapCut (Video Editing)',
        'Canva (Publication Design)',
        'Content Concepts & Scripting',
        'Photo & Video Capture',
        'Social Media Management',
        'On-Camera Host / Talent'
      ],
      tags3: [
        'Public Speaking',
        'Educational Guiding',
        'Cross-Unit Coordination',
        'Indonesian & English',
        'Database Systems',
        'QA & System Testing'
      ]
    },
    experience: {
      label: 'WORK EXPERIENCE',
      title: 'Work <span class="gradient-text">Experience</span>',
      subtitle: 'Chronological experience across ministerial operational services, museum & creative content, field statistics, software QA, and inventory.',
      activeBadge: 'Current',
      jobs: [
        {
          company: 'Center for Human Resource Development (PPSDM), Ministry of Culture',
          title: 'Operational Services Officer · Central Jakarta',
          date: 'Nov 2026 – Present',
          points: [
            'Handle daily admin and operational services at PPSDM, including letters, filing, and activity documents following SOPs.',
            'Support HR data processing, competency development activities, and timely routine reports.',
            'Help with documentation, communication materials, and coordination across units and partners.'
          ]
        },
        {
          company: 'Disbudporapar Kota Banjarmasin (Museum Kayuh Baimbai)',
          title: 'Admin, Content Creator & Museum Guide · Banjarmasin',
          date: 'Jan 2024 – Nov 2026',
          points: [
            'Planned content concepts, hosted videos on camera, edited with CapCut, designed visuals in Canva, and managed @museum_kayuhbaimbai (3 featured videos reached 307.8K+ organic views).',
            'Managed daily admin, operational logs, official correspondence, and documentation for exhibitions and cultural events.',
            'Guided educational visits for the public and students, answered visitor questions, and supported event setup.',
            'Coordinated with external agencies and local communities to keep programs running smoothly.'
          ]
        },
        {
          company: 'Badan Pusat Statistik (BPS)',
          title: 'Field Statistics Partner / Enumerator (2026 Economic Census) · Banjar Regency',
          date: 'May 2026 – Aug 2026',
          points: [
            'Collected field data and mapped businesses under tight daily completion targets.',
            'Entered, double-checked, and reconciled records using the CAPI mobile app to keep errors minimal.',
            'Interviewed business owners directly and sorted out data discrepancies on site.'
          ]
        },
        {
          company: 'LPFK (Health Facilities Safety Center)',
          title: 'Software Quality Assurance & Testing Intern · Banjarbaru',
          date: 'Jan 2022 – Mar 2022',
          points: [
            'Tested features and tracked down bugs in a medical equipment calibration system.',
            'Wrote test steps, bug reports, and workflow notes as technical documentation.'
          ]
        },
        {
          company: 'UD. Borneo Ban',
          title: 'Point-of-Sale & Inventory Systems Administrator · Banjar Regency',
          date: 'Jan 2020 – Dec 2020',
          points: [
            'Recorded daily stock movement, including incoming items, outgoing spare parts, and stock availability.',
            'Ran monthly stock checks so physical counts matched system records.',
            'Tidied up daily transaction logging to make tracking items easier.'
          ]
        }
      ]
    },
    videos: {
      label: 'Video Work',
      title: 'Creative Content & <span class="gradient-text">Social Media</span>',
      subtitle: 'Selected short-form videos produced for the official @museum_kayuhbaimbai account. Click play to watch inline or open directly on TikTok.',
      statViews: 'Organic Views',
      statLikes: 'Likes',
      statShares: 'Shares',
      playBtn: 'Play Video',
      closeBtn: 'Close',
      openTikTok: 'Open on TikTok',
      roles: {
        concept: 'Concept',
        talent: 'On-Camera Host',
        edit: 'Editing (CapCut)',
        admin: 'Social Admin'
      },
      items: [
        {
          cat: 'Promotion & Info',
          date: 'Dec 2024',
          title: 'Museum Kayuh Baimbai Visit Guide & Promotion',
          desc: 'Friendly on-location promotional video sharing museum opening hours and free public admission to drive visitor turnout.'
        },
        {
          cat: 'Education Series',
          date: 'May 2024',
          title: '"KEBAB" Series Ep. 2: History of Banjarmasin\'s Oldest Church',
          desc: 'Serialized educational storytelling presenting local heritage landmarks in a concise, accessible format for younger audiences.'
        },
        {
          cat: 'Field Coverage',
          date: 'Apr 2024',
          title: 'Historic Landmarks Tour of Banjarmasin',
          desc: 'On-site video tour highlighting historical landmarks across Banjarmasin to support public education and cultural tourism.'
        }
      ],
      note: '<i class="fas fa-circle-info"></i> View counts reflect organic reach on the official <strong>@museum_kayuhbaimbai</strong> account. If an office network restricts embedded TikTok players, use the <strong>Open on TikTok</strong> link on each card.'
    },
    projects: {
      label: 'Projects',
      title: 'Featured <span class="gradient-text">Projects & Research</span>',
      subtitle: 'Real-world operational systems, inventory management, and Computer Science thesis research.',
      proj1Label: 'Operational Systems',
      proj1Title: 'Point-of-Sale (POS) & Inventory Management System',
      proj1Desc1: 'Maintained and standardized an integrated point-of-sale and automotive spare parts stock tracking system.',
      proj1Desc2: 'Implemented daily transaction data-entry routines and monthly reconciliation logs maintaining zero discrepancy between physical stock and system records.',
      proj1Tags: ['Point-of-Sale (POS)', 'Inventory Management', 'Stock Tracking', 'Data Reconciliation', 'Transaction SOP'],
      proj1Json: `<span class="pt-brace">{</span>
  <span class="pt-key">"system"</span>: <span class="pt-str">"POS &amp; Inventory"</span>,
  <span class="pt-key">"accuracy"</span>: <span class="pt-str">"100% (Zero Variance)"</span>,
  <span class="pt-key">"modules"</span>: <span class="pt-bracket">[</span><span class="pt-str">"Stock In/Out"</span>, <span class="pt-str">"Reconciliation"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"status"</span>: <span class="pt-str">"Production Standard"</span>
<span class="pt-brace">}</span>`,
      proj2Label: 'Undergraduate Thesis · Computer Vision',
      proj2Title: 'Comparative Analysis of MobileNet V1, V2, and V3 in Facial Expression Classification',
      proj2Desc1: 'Scientific undergraduate thesis evaluating MobileNet deep learning architectures (V1, V2, and V3) for human facial expression classification.',
      proj2Desc2: 'Benchmarked model accuracy, loss convergence, parameter efficiency, and latency comparing Transfer Learning against From-Scratch Training.',
      proj2Tags: ['Deep Learning', 'Computer Vision', 'MobileNet V1/V2/V3', 'Transfer Learning', 'Python & TensorFlow'],
      proj2Json: `<span class="pt-brace">{</span>
  <span class="pt-key">"architectures"</span>: <span class="pt-bracket">[</span><span class="pt-str">"V1"</span>, <span class="pt-str">"V2"</span>, <span class="pt-str">"V3"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"approaches"</span>: <span class="pt-bracket">[</span><span class="pt-str">"Transfer Learning"</span>, <span class="pt-str">"Scratch"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"target"</span>: <span class="pt-str">"Facial Expression Classification"</span>,
  <span class="pt-key">"metrics"</span>: <span class="pt-str">"Accuracy, Loss, Latency"</span>
<span class="pt-brace">}</span>`
    },
    education: {
      label: 'Education',
      title: 'Academic <span class="gradient-text">Background</span>',
      subtitle: 'Formal education and relevant academic coursework.',
      cardLabel: 'Education',
      cardTitle: 'Universitas Lambung Mangkurat',
      cardDesc1: 'Bachelor of Computer Science (S1 Ilmu Komputer / S.Kom.), South Kalimantan, Indonesia. Graduated: <strong>August 2026</strong>.',
      cardDesc2: 'Relevant Coursework: Database Systems, Information Systems, Software Engineering, Data Structures, and Applied Logic.',
      tags: ['Database Systems', 'Information Systems', 'Software Engineering', 'Data Structures', 'Applied Logic'],
      json: `<span class="pt-brace">{</span>
  <span class="pt-key">"degree"</span>: <span class="pt-str">"B.Sc. Computer Science (S.Kom.)"</span>,
  <span class="pt-key">"graduated"</span>: <span class="pt-str">"August 2026"</span>,
  <span class="pt-key">"focus"</span>: <span class="pt-bracket">[</span><span class="pt-str">"Database"</span>, <span class="pt-str">"Software Eng"</span><span class="pt-bracket">]</span>,
  <span class="pt-key">"location"</span>: <span class="pt-str">"South Kalimantan"</span>
<span class="pt-brace">}</span>`
    },
    interests: {
      label: 'Credentials',
      title: 'Certifications & <span class="gradient-text">Achievements</span>',
      subtitle: 'Verified professional certifications and achievements.',
      card1Title: 'Certified Microsoft Junior Office Specialist',
      card1Desc: 'Professional certification in Microsoft Office applications (Word, Excel, PowerPoint) for administration and reporting.',
      card2Title: '2nd Place, National English Public Speaking',
      card2Desc: 'National Online English Public Speaking Competition organized by Briton English Education.',
      card3Title: 'Language Proficiency',
      card3Desc: 'Fluent in Indonesian and English for presentations, public service, and team coordination.'
    },
    contact: {
      label: 'Contact',
      title: 'Let\'s <span class="gradient-text">Connect</span>',
      subtitle: 'Reach me for professional opportunities or collaborations in administration, data, public communication, and creative content.',
      pingFlag: '"available_for_collaboration"',
      pingResponse: '<span class="t-success">✓</span> Verified profile active. Open for collaboration and professional opportunities.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      whatsappCta: 'Chat via WhatsApp',
      copiedEmail: 'Email copied to clipboard!',
      copiedPhone: 'Phone number copied to clipboard!'
    },
    footer: {
      line1: 'Designed &amp; Built by <span>Melky Hermansyah</span> &middot; S.Kom &middot; <a href="mailto:sayamelkyhermansyah@gmail.com">sayamelkyhermansyah@gmail.com</a>',
      rights: 'All rights reserved.'
    },
    labels: {
      mainNav: 'Main navigation',
      menuToggle: 'Toggle mobile menu',
      switchTo: 'Switch to Bahasa Indonesia'
    }
  }
};

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el && value !== undefined) el.textContent = value;
}

function setHtml(selector, value) {
  const el = document.querySelector(selector);
  if (el && value !== undefined) el.innerHTML = value;
}

function setAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value !== undefined) el.setAttribute(attr, value);
}

function renderTags(containerSelector, items, className = 'tag') {
  const el = document.querySelector(containerSelector);
  if (!el || !Array.isArray(items)) return;
  el.innerHTML = '';
  items.forEach(text => {
    const span = document.createElement('span');
    span.className = className;
    span.textContent = text;
    el.appendChild(span);
  });
}

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + '%';
}

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a[data-section]');
const langToggle = document.getElementById('langToggle');

window.addEventListener('scroll', () => {
  updateScrollProgress();

  if (navbar) {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }

  updateActiveNav();

  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    if (window.scrollY > 400) scrollTopBtn.classList.add('visible');
    else scrollTopBtn.classList.remove('visible');
  }
});

// ===== ACTIVE NAV LINK =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);

    if (link && scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

function setHamburgerState(isOpen) {
  if (!hamburger) return;
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

if (hamburger && navLinksContainer) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    setHamburgerState(isOpen);
  });

  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('open');
      setHamburgerState(false);
    });
  });
}

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.querySelector('.scroll-top');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const fadeElements = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

fadeElements.forEach(el => observer.observe(el));

// ===== TYPING EFFECT FOR HERO =====
const typingText = document.getElementById('typing-text');
let currentRoles = ROLE_SETS.id;
let typingTimeoutId = null;

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = TYPING_SPEED;

function queueTyping(delay) {
  typingTimeoutId = window.setTimeout(type, delay);
}

function resetTypingEffect() {
  if (!typingText) return;
  if (typingTimeoutId) clearTimeout(typingTimeoutId);
  roleIndex = 0;
  isDeleting = true;
  typingText.textContent = currentRoles[0];
  charIndex = currentRoles[0].length;
  queueTyping(PAUSE_AFTER_WORD);
}

function type() {
  if (!typingText || currentRoles.length === 0) return;
  const currentRole = currentRoles[roleIndex % currentRoles.length];

  if (isDeleting) {
    typingText.textContent = currentRole.substring(0, Math.max(0, charIndex - 1));
    charIndex--;
    typingDelay = DELETE_SPEED;
  } else {
    typingText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typingDelay = TYPING_SPEED;
  }

  if (!isDeleting && charIndex >= currentRole.length) {
    typingDelay = PAUSE_AFTER_WORD;
    isDeleting = true;
  } else if (isDeleting && charIndex <= 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % currentRoles.length;
    typingDelay = PAUSE_BETWEEN_WORDS;
  }

  queueTyping(typingDelay);
}

function getInitialLanguage() {
  const savedLanguage = localStorage.getItem(LANG_STORAGE_KEY);
  return savedLanguage === 'en' ? 'en' : 'id';
}

function applyLanguage(language, savePreference = true) {
  const lang = language === 'en' ? 'en' : 'id';
  const t = TRANSLATIONS[lang];

  document.documentElement.lang = lang;
  document.title = t.meta.title;
  setAttr('meta[name="description"]', 'content', t.meta.description);
  setAttr('meta[property="og:title"]', 'content', t.meta.ogTitle);
  setAttr('meta[property="og:description"]', 'content', t.meta.ogDescription);
  setAttr('meta[name="twitter:title"]', 'content', t.meta.ogTitle);
  setAttr('meta[name="twitter:description"]', 'content', t.meta.ogDescription);

  setText('.nav-links li:nth-child(1) a', t.nav.about);
  setText('.nav-links li:nth-child(2) a', t.nav.skills);
  setText('.nav-links li:nth-child(3) a', t.nav.experience);
  setText('.nav-links li:nth-child(4) a', t.nav.videos);
  setText('.nav-links li:nth-child(5) a', t.nav.projects);
  setText('.nav-links li:nth-child(6) a', t.nav.education);
  setText('.nav-links li:nth-child(7) a', t.nav.interests);
  setText('.nav-links li:nth-child(8) a', t.nav.contact);

  setHtml('.hero-badge', t.hero.badge);
  setHtml('.hero-subtext', t.hero.subtext);
  setHtml('#heroVideosBtn', t.hero.ctaWork);
  const contactBtn = document.querySelector('.hero-actions a[href="#contact"]');
  if (contactBtn) contactBtn.innerHTML = t.hero.ctaContact;
  const cvBtn = document.getElementById('cvDownloadBtn');
  if (cvBtn) {
    cvBtn.setAttribute('href', t.hero.cvFile);
    cvBtn.setAttribute('download', t.hero.cvFilename);
    cvBtn.innerHTML = t.hero.cvDownloadText;
  }
  setHtml('.hero-id-role', t.hero.idRole);
  setText('.hero-fact-card:nth-child(1) .fact-label', t.hero.factExperience);
  setText('.hero-fact-card:nth-child(2) .fact-label', t.hero.factRole);
  setText('.hero-fact-card:nth-child(3) .fact-label', t.hero.factEducation);
  setText('.hero-fact-card:nth-child(4) .fact-label', t.hero.factLocation);
  setText('.hero-fact-card:nth-child(1) .fact-value', t.hero.factExperienceValue);
  setText('.hero-fact-card:nth-child(2) .fact-value', t.hero.factRoleValue);
  setText('.hero-fact-card:nth-child(3) .fact-value', t.hero.factEducationValue);
  setText('.hero-fact-card:nth-child(4) .fact-value', t.hero.factLocationValue);
  setText('.hero-scroll-text', t.hero.scroll);

  // About
  setText('#about .section-label', t.about.label);
  setHtml('#about .section-title', t.about.title);
  setHtml('#about .about-text p:nth-of-type(1)', t.about.p1);
  setHtml('#about .about-text p:nth-of-type(2)', t.about.p2);
  setHtml('#about .about-text p:nth-of-type(3)', t.about.p3);
  setText('#about .highlight-item:nth-child(1) strong', t.about.eduTitle);
  setText('#about .highlight-item:nth-child(1) span', t.about.eduOrg);
  setText('#about .highlight-item:nth-child(2) strong', t.about.workTitle);
  setText('#about .highlight-item:nth-child(2) span', t.about.workOrg);
  setText('#about .highlight-item:nth-child(3) strong', t.about.locationTitle);
  setText('#about .highlight-item:nth-child(3) span', t.about.locationCountry);
  setHtml('#aboutTerminalJson', t.about.terminalJson);
  setText('#aboutTerminalStatus', t.about.terminalStatus);

  // Skills
  setText('#skills .section-label', t.skills.label);
  setHtml('#skills .section-title', t.skills.title);
  setText('#skills .section-subtitle', t.skills.subtitle);
  setText('#skills .skill-category:nth-child(1) h3', t.skills.cat1);
  setText('#skills .skill-category:nth-child(2) h3', t.skills.cat2);
  setText('#skills .skill-category:nth-child(3) h3', t.skills.cat3);
  renderTags('#skillTags1', t.skills.tags1, 'skill-tag');
  renderTags('#skillTags2', t.skills.tags2, 'skill-tag');
  renderTags('#skillTags3', t.skills.tags3, 'skill-tag');

  // Experience
  setText('#experience .section-label', t.experience.label);
  setHtml('#experience .section-title', t.experience.title);
  setText('#experience .section-subtitle', t.experience.subtitle);
  setText('#expActiveBadge', t.experience.activeBadge);
  document.querySelectorAll('#experience .timeline-item').forEach((item, idx) => {
    const job = t.experience.jobs[idx];
    if (!job) return;
    const comp = item.querySelector('.timeline-company');
    const title = item.querySelector('.timeline-title');
    const date = item.querySelector('.timeline-date');
    const ul = item.querySelector('.timeline-points');
    if (comp) comp.textContent = job.company;
    if (title) title.textContent = job.title;
    if (date) date.textContent = job.date;
    if (ul) {
      ul.innerHTML = '';
      job.points.forEach(pt => {
        const li = document.createElement('li');
        li.textContent = pt;
        ul.appendChild(li);
      });
    }
  });

  // Videos
  setText('#vid-section-label', t.videos.label);
  setHtml('#vid-section-title', t.videos.title);
  setText('#vid-section-subtitle', t.videos.subtitle);
  setText('#vid-stat-views', t.videos.statViews);
  setText('#vid-stat-likes', t.videos.statLikes);
  setText('#vid-stat-shares', t.videos.statShares);
  setHtml('#vid-note', t.videos.note);
  document.querySelectorAll('.play-label').forEach(el => { el.textContent = t.videos.playBtn; });
  document.querySelectorAll('.close-label').forEach(el => { el.textContent = t.videos.closeBtn; });
  document.querySelectorAll('.open-tiktok-label').forEach(el => { el.textContent = t.videos.openTikTok; });
  document.querySelectorAll('.video-role-pill[data-role-key]').forEach(el => {
    const key = el.dataset.roleKey;
    if (t.videos.roles[key]) el.textContent = t.videos.roles[key];
  });
  t.videos.items.forEach((vid, idx) => {
    const n = idx + 1;
    setText(`#v${n}-cat`, vid.cat);
    setText(`#v${n}-date`, vid.date);
    setText(`#v${n}-title`, vid.title);
    setText(`#v${n}-desc`, vid.desc);
  });

  // Projects
  setText('#projects .section-label', t.projects.label);
  setHtml('#projects .section-title', t.projects.title);
  setText('#projects .section-subtitle', t.projects.subtitle);
  setText('#proj1-label', t.projects.proj1Label);
  setText('#proj1-title', t.projects.proj1Title);
  setText('#proj1-desc1', t.projects.proj1Desc1);
  setText('#proj1-desc2', t.projects.proj1Desc2);
  renderTags('#proj1-tags', t.projects.proj1Tags, 'tag');
  setHtml('#proj1-json', t.projects.proj1Json);
  setText('#proj2-label', t.projects.proj2Label);
  setText('#proj2-title', t.projects.proj2Title);
  setText('#proj2-desc1', t.projects.proj2Desc1);
  setText('#proj2-desc2', t.projects.proj2Desc2);
  renderTags('#proj2-tags', t.projects.proj2Tags, 'tag');
  setHtml('#proj2-json', t.projects.proj2Json);

  // Education
  setText('#edu-section-label', t.education.label);
  setHtml('#edu-section-title', t.education.title);
  setText('#edu-section-subtitle', t.education.subtitle);
  setText('#edu-card-label', t.education.cardLabel);
  setText('#edu-card-title', t.education.cardTitle);
  setHtml('#edu-card-desc1', t.education.cardDesc1);
  setText('#edu-card-desc2', t.education.cardDesc2);
  renderTags('#edu-tags', t.education.tags, 'tag');
  setHtml('#edu-json', t.education.json);

  // Certifications
  setText('#interests .section-label', t.interests.label);
  setHtml('#interests .section-title', t.interests.title);
  setText('#interests .section-subtitle', t.interests.subtitle);
  setText('#interests .interest-card:nth-child(1) h3', t.interests.card1Title);
  setText('#interests .interest-card:nth-child(1) p', t.interests.card1Desc);
  setText('#interests .interest-card:nth-child(2) h3', t.interests.card2Title);
  setText('#interests .interest-card:nth-child(2) p', t.interests.card2Desc);
  setText('#interests .interest-card:nth-child(3) h3', t.interests.card3Title);
  setText('#interests .interest-card:nth-child(3) p', t.interests.card3Desc);

  // Contact
  setText('#contact .section-label', t.contact.label);
  setHtml('#contact .section-title', t.contact.title);
  setText('#contact .section-subtitle', t.contact.subtitle);
  setText('#contact .contact-ping-line .t-string', t.contact.pingFlag);
  setHtml('#contact .contact-ping-response', t.contact.pingResponse);
  setText('#contactEmailLabel', t.contact.emailLabel);
  setText('#contactPhoneLabel', t.contact.phoneLabel);
  setText('#whatsappBtnText', t.contact.whatsappCta);

  setHtml('footer p:nth-of-type(1)', t.footer.line1);
  setHtml('footer p:nth-of-type(2)', '&copy; <span id="year"></span> ' + t.footer.rights);

  setAttr('.navbar', 'aria-label', t.labels.mainNav);
  setAttr('.hamburger', 'aria-label', t.labels.menuToggle);

  if (langToggle) {
    langToggle.textContent = lang.toUpperCase();
    langToggle.setAttribute('aria-label', t.labels.switchTo);
    langToggle.setAttribute('title', t.labels.switchTo);
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  currentRoles = ROLE_SETS[lang] || ROLE_SETS.id;
  resetTypingEffect();

  if (savePreference) localStorage.setItem(LANG_STORAGE_KEY, lang);
}

function initializeLanguageSwitcher() {
  applyLanguage(getInitialLanguage(), false);
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLanguage = document.documentElement.lang === 'id' ? 'en' : 'id';
      applyLanguage(nextLanguage);
    });
  }
}

// ===== CLICK-TO-PLAY TIKTOK VIDEO SHOWCASE (SINGLE ACTIVE PLAYER) =====
function stopVideoCard(card) {
  if (!card) return;
  const slot = card.querySelector('.video-embed-slot');
  const closeBtn = card.querySelector('.video-close-btn');
  if (slot) slot.innerHTML = '';
  if (closeBtn) closeBtn.hidden = true;
  card.classList.remove('is-playing');
}

function stopAllVideos(exceptCard = null) {
  document.querySelectorAll('.video-card.is-playing').forEach(card => {
    if (card !== exceptCard) stopVideoCard(card);
  });
}

document.querySelectorAll('.video-play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.video-card');
    if (!card) return;
    const videoId = btn.dataset.videoId;
    const slot = card.querySelector('.video-embed-slot');
    const closeBtn = card.querySelector('.video-close-btn');
    const titleEl = card.querySelector('.video-title');
    if (!videoId || !slot) return;

    stopAllVideos(card);

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.tiktok.com/player/v1/${encodeURIComponent(videoId)}?description=0&music_info=0&autoplay=1&rel=0`;
    iframe.title = titleEl ? titleEl.textContent.trim() : 'TikTok Video Player';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('loading', 'lazy');

    slot.innerHTML = '';
    slot.appendChild(iframe);
    card.classList.add('is-playing');
    if (closeBtn) closeBtn.hidden = false;
  });
});

document.querySelectorAll('.video-close-btn').forEach(btn => {
  btn.addEventListener('click', () => stopVideoCard(btn.closest('.video-card')));
});

// ===== DESKTOP POINTER GUARD =====
const isDesktopPointer = () =>
  window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)').matches;

// ===== SMOOTH HOVER TILT FOR CARDS =====
const tiltCards = document.querySelectorAll('.timeline-card, .skill-category');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    if (!isDesktopPointer()) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(${TILT_PERSPECTIVE}px) rotateY(${x * TILT_MAX_DEG}deg) rotateX(${-y * TILT_MAX_DEG}deg) translateY(${TILT_LIFT_PX}px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== PROFILE PHOTO FALLBACK =====
const heroPhoto = document.querySelector('.hero-photo');
if (heroPhoto) {
  heroPhoto.addEventListener('error', () => {
    const avatar = heroPhoto.closest('.hero-avatar');
    heroPhoto.remove();
    if (avatar) {
      avatar.classList.remove('photo');
      avatar.textContent = 'MH';
    }
  });
}

// ===== INTEREST CARD ACCENT COLORS =====
document.querySelectorAll('.interest-card[data-accent]').forEach(card => {
  const color = card.dataset.accent;
  card.style.setProperty('--card-color', color);
  const icon = card.querySelector('.interest-icon');
  if (icon) icon.style.color = color;
});

// ===== HERO MOUSE PARALLAX =====
const heroSection = document.querySelector('.hero');
const parallaxEls = heroSection ? heroSection.querySelectorAll('[data-parallax]') : [];

if (heroSection && parallaxEls.length > 0) {
  let rafId = null;
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  heroSection.addEventListener('mousemove', (e) => {
    if (!isDesktopPointer()) return;
    const rect = heroSection.getBoundingClientRect();
    targetX = (e.clientX - rect.left) / rect.width - 0.5;
    targetY = (e.clientY - rect.top) / rect.height - 0.5;
    if (!rafId) rafId = requestAnimationFrame(animateParallax);
  });

  window.addEventListener('resize', () => {
    if (!isDesktopPointer()) {
      targetX = 0;
      targetY = 0;
      currentX = 0;
      currentY = 0;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      parallaxEls.forEach(el => { el.style.transform = ''; });
      tiltCards.forEach(card => { card.style.transform = ''; });
    }
  });

  heroSection.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    if (!rafId) rafId = requestAnimationFrame(animateParallax);
  });

  function animateParallax() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    parallaxEls.forEach(el => {
      const depth = parseFloat(el.dataset.parallax) || 0.02;
      el.style.transform = `translate(${currentX * depth * 120}px, ${currentY * depth * 120}px)`;
    });
    if (Math.abs(targetX - currentX) > 0.0005 || Math.abs(targetY - currentY) > 0.0005) {
      rafId = requestAnimationFrame(animateParallax);
    } else {
      rafId = null;
    }
  }
}

// ===== ABOUT TERMINAL LINE REVEAL =====
const aboutTerminal = document.querySelector('.about-terminal');
if (aboutTerminal) {
  const termLines = aboutTerminal.querySelectorAll(
    '.terminal-line, .terminal-output, .terminal-output-plain, .terminal-cursor-line'
  );
  termLines.forEach(line => { line.style.opacity = '0'; });

  const termObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.revealed) {
        entry.target.dataset.revealed = '1';
        termLines.forEach((line, i) => {
          setTimeout(() => {
            line.style.transition = 'opacity 0.3s ease';
            line.style.opacity = '1';
          }, i * 220 + 150);
        });
      }
    });
  }, { threshold: 0.35 });

  termObserver.observe(aboutTerminal);
}

// ===== TOAST NOTIFICATION HELPER =====
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 320);
  }, 2200);
}

// ===== COPY TO CLIPBOARD BUTTONS =====
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const text = btn.dataset.copy;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      btn.classList.add('copied');
      const icon = btn.querySelector('i');
      if (icon) icon.className = 'fas fa-check';
      const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
      const t = TRANSLATIONS[lang].contact;
      showToast(text.includes('@') ? t.copiedEmail : t.copiedPhone);
      setTimeout(() => {
        btn.classList.remove('copied');
        if (icon) icon.className = 'far fa-copy';
      }, 2000);
    } catch (err) {
      console.error('Clipboard copy failed:', err);
    }
  });
});

initializeLanguageSwitcher();
