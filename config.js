/**
 * ============================================================================
 * KONFIGURASI TERPUSAT - MONITORING PELAYANAN 707
 * ============================================================================
 * Petunjuk untuk Pengelola:
 * 1. Semua tautan Microsoft 365 (Excel Online, Forms, Lists, SharePoint/Teams),
 *    daftar menu, Bank Solusi (FAQ), dan pengaturan PIN ada di file ini.
 * 2. JANGAN PERNAH menaruh data sensitif di file ini:
 *    - Jangan tulis NPWP, nama/identitas Wajib Pajak, atau angka realisasi.
 *    - Jangan tulis nomor HP AR atau detail jadwal piket asli.
 *    - Cukup taruh TAUTAN (URL) menuju file/halaman di Microsoft 365 kantor.
 * ============================================================================
 */

window.PORTAL_CONFIG = {
  // Identitas Portal
  appName: "Monitoring KPP 707",
  appSubtitle: "Pintu Masuk Cepat Layanan & Monitoring • Ekosistem Microsoft 365",
  officeLabel: "KPP Pratama 707",

  // Pengaturan Kunci PIN Sederhana (Gerbang Akses Cepat)
  // Catatan: PIN ini hanya gerbang awal agar tidak terbuka sembarangan di layar publik.
  // Keamanan data utama tetap dilindungi oleh login akun dinas Microsoft 365.
  pinGate: {
    enabled: false,        // Dinonaktifkan agar langsung terbuka tanpa PIN
    pin: "0707",
    hint: ""
  },

  // ==========================================================================
  // SINKRONISASI CLOUD SUPABASE (AGAR JADWAL SINKRON KE SEMUA HP & PC)
  // Ambil dari Supabase Dashboard -> Project Settings -> API Keys.
  // PENTING: Hanya pakai Publishable Key (sb_publishable_...) atau Anon Key.
  // JANGAN PERNAH menaruh Secret Key / service_role key di sini!
  // ==========================================================================
  supabase: {
    url: "https://mvepdioqneaustzvhpta.supabase.co",
    publishableKey: "sb_publishable_wrcWLJlfx8GVQEp_aG6quQ_QPjDYLMm",
    table: "piket_schedules",
    penerimaanTable: "penerimaan_kpp"
  },

  // ==========================================================================
  // DASHBOARD PENERIMAAN KPP PONTIANAK TIMUR (DEFAULT)
  // ==========================================================================
  penerimaan: {
    title: "Penerimaan KPP Pontianak Timur",
    dateTitle: "30 Desember 2026",
    target: 4105790900000,
    realisasi: 3834947185608,
    realisasiLabel: "Realisasi s.d. 30 Desember 2026",
    prognosaPct: 95.03,
    nasionalPct: 97.30,
    kanwilPct: 91.78,
    rankingKanwil: "3",
    rankingNasional: "145",
    growthBrutoKpp: 12.45,
    growthNetoKpp: 8.62,
    growthBrutoKanwil: 9.18,
    growthNetoKanwil: 6.34,
    growthBrutoNasional: 7.85,
    growthNetoNasional: -1.42,
    sourceText: "Coretax, 30 Desember 2026 Pukul 17.00",
    slogan: "PPM Terjaga, PKM Tergali, PBP Berkembang, Penerimaan Gemilang"
  },

  // ==========================================================================
  // PETUGAS TPT & HELPDESK HARI INI (DITAMPILKAN PALING ATAS)
  // Ubah nama petugas sesuai jadwal harian, atau hubungkan ke link M365.
  // ==========================================================================
  piketHariIni: {
    title: "Petugas TPT & Helpdesk Hari Ini",
    subtitle: "Pembagian tugas loket TPT dan layanan Helpdesk (Sesi Pagi & Sesi Siang).",
    // Opsional: Isi dengan URL HTTP Power Automate / endpoint JSON jika sudah dibuat.
    // Jika kosong (""), portal akan menampilkan daftar petugas di bawah ini.
    apiUrl: "",
    jadwalUrl: "https://kemenkeu.sharepoint.com/:x:/r/sites/PontimEnsiklopedia/Shared%20Documents/Share%20Doc%202024/Seksi%20Pelayanan/MARTA/HELPDESK/Jadwal%20Helpdesk.xlsx?d=wb240d599d84b4bf48a2136033abb282d&csf=1&web=1&e=acZYSw",
    sesiPagi: {
      label: "Sesi Pagi",
      jam: "08.00 – 12.00 WIB",
      startHour: 7,
      endHour: 12,
      tpt: [
        "SINDIA FIRANTI"
      ],
      helpdesk: [
        "SLAMET RIYANTO"
      ]
    },
    sesiSiang: {
      label: "Sesi Siang",
      jam: "12.00 – 16.00 WIB",
      startHour: 12,
      endHour: 17,
      tpt: [
        "NEO MILLENNISA RAHMATULBASITH"
      ],
      helpdesk: [
        "IMAS DIAN PURWANDANI"
      ]
    }
  },

  // ==========================================================================
  // DAFTAR 11 MENU TERKELOMPOK (TAUTAN SHAREPOINT / EXCEL ONLINE RESMI)
  // ==========================================================================
  categories: [
    {
      id: "monitoring",
      title: "Monitoring & Pengawasan Layanan",
      description: "Pemantauan berkas, restitusi, SPMKP, PKP/NPWP, dan jatuh tempo layanan (terkunci login M365)."
    },
    {
      id: "internal",
      title: "Jadwal, Edukasi & Direktori",
      description: "Jadwal TPT & SPT Tahunan, kegiatan edukasi/WRA, dan direktori kontak AR."
    }
  ],

  menus: [
    // --- KATEGORI 1: MONITORING & PENGAWASAN LAYANAN (6 Menu) ---
    {
      id: "pengawasan-layanan",
      category: "monitoring",
      title: "Pengawasan Layanan",
      description: "Pemantauan surat masuk dan jatuh tempo penyelesaian layanan.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/r/sites/PontimEnsiklopedia/Shared%20Documents/Share%20Doc%202024/Seksi%20Pelayanan/Surat%20Masuk%20Jatuh%20Tempo%202025.xlsx?d=w617b379c6340457280178a76a1d55bbd&csf=1&web=1&e=kKvdOw",
      keywords: ["pengawasan", "layanan", "surat masuk", "jatuh tempo"]
    },
    {
      id: "pkp-npwp",
      category: "monitoring",
      title: "Monitoring PKP dan NPWP Baru",
      description: "Rekap pendaftaran NPWP baru, aktivasi, dan pengukuhan PKP.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/s/PontimEnsiklopedia/EWninosoZX5MmpFfhV4Z1oIB4yzYwmQt-EMA_5GEuInucw?e=aQ2MJV",
      keywords: ["pkp", "npwp", "pendaftaran", "aktivasi", "pengukuhan"]
    },
    {
      id: "monitoring-lb-2024",
      category: "monitoring",
      title: "Monitoring LB (2024 Ke Bawah)",
      description: "Daftar monitoring SPT Lebih Bayar tahun pajak 2024 ke bawah.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/r/sites/PontimEnsiklopedia/_layouts/15/Doc.aspx?sourcedoc=%7B83ABEC1D-EE91-451A-8592-3B2C0C485F92%7D&file=LIST%20LB%20RES%20SEJAK%202025.xlsx&action=default&mobileredirect=true",
      keywords: ["lb", "lebih bayar", "2024", "monitoring"]
    },
    {
      id: "restitusi-coretax",
      category: "monitoring",
      title: "Monitoring Restitusi Coretax",
      description: "Pemantauan status permohonan pengembalian pendahuluan & restitusi di Coretax.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/s/PontimEnsiklopedia/ESKjX_5QskhAp6lGnQySk1oBF0zcbjqDZwc7hoLIEzJibw?e=HHaHWb",
      keywords: ["restitusi", "coretax", "pengembalian", "lebih bayar"]
    },
    {
      id: "sp2-spt-lb",
      category: "monitoring",
      title: "Monitoring SP2 SPT LB",
      description: "Tracking penerbitan Surat Perintah Pemeriksaan (SP2) atas SPT Lebih Bayar.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/s/PontimEnsiklopedia/IQCVOIrLiWTzSI7rUxEf7T-AAYwzWY_poCbw6NJpMriagVw?e=CZ32y9",
      keywords: ["sp2", "spt", "lb", "lebih bayar", "pemeriksaan"]
    },
    {
      id: "rekapan-spmkp",
      category: "monitoring",
      title: "Rekapan Pencairan SPMKP",
      description: "Pemantauan Surat Perintah Membayar Kelebihan Pajak hingga pencairan.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/r/sites/PontimEnsiklopedia/_layouts/15/Doc.aspx?sourcedoc=%7B34FD562C-92B8-427A-96BA-4C71B003D7B3%7D&file=REKAPAN%20PENCAIRAN%20SPMKP%20TA%20202026.xlsx&action=default&mobileredirect=true",
      keywords: ["spmkp", "pencairan", "kelebihan pajak", "rekapan"]
    },

    // --- KATEGORI 2: JADWAL, EDUKASI & DIREKTORI (5 Menu) ---
    {
      id: "jadwal-spt-2026",
      category: "internal",
      title: "Database Jadwal SPT Tahunan 2026",
      description: "Database jadwal layanan dan piket SPT Tahunan 2026.",
      actionLabel: "Buka Jadwal",
      platform: "Excel Online",
      url: "https://kemenkeu-my.sharepoint.com/:x:/g/personal/erina_utami_kemenkeu_go_id/IQCCE2md6Pw9QZ1RcEqmGaAbAcQqgzZjps0TyeRlvAjab5E?e=8zKu2T",
      keywords: ["spt", "tahunan", "2026", "database", "jadwal"]
    },
    {
      id: "jadwal-tpt",
      category: "internal",
      title: "Jadwal TPT",
      description: "Jadwal petugas TPT dan Helpdesk harian/mingguan.",
      actionLabel: "Buka Jadwal",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/r/sites/PontimEnsiklopedia/Shared%20Documents/Share%20Doc%202024/Seksi%20Pelayanan/MARTA/HELPDESK/Jadwal%20Helpdesk.xlsx?d=wb240d599d84b4bf48a2136033abb282d&csf=1&web=1&e=acZYSw",
      keywords: ["jadwal", "tpt", "helpdesk", "piket", "shift"]
    },
    {
      id: "wra-edukasi",
      category: "internal",
      title: "WRA Edukasi",
      description: "Rekap dan monitoring WRA kegiatan edukasi perpajakan.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/s/PontimEnsiklopedia/EUXv1F8_tLdNrFPpPzQo9E4BKhX2y3wn8BIrgTQBUgngkw?e=hcGCBt",
      keywords: ["wra", "edukasi", "penyuluhan"]
    },
    {
      id: "kegiatan-edukasi",
      category: "internal",
      title: "Kegiatan Edukasi",
      description: "Daftar dan laporan pelaksanaan kegiatan edukasi perpajakan.",
      actionLabel: "Buka Rekap",
      platform: "Excel Online",
      url: "https://kemenkeu.sharepoint.com/:x:/s/PontimEnsiklopedia/EfBWni5_smhDiLHquTDO8VkBiFhJUA2EPCNsjyl_Geas3g?e=zI4krD",
      keywords: ["kegiatan", "edukasi", "sosialisasi", "penyuluhan"]
    },
    {
      id: "nomor-hp-ar",
      category: "internal",
      title: "Nomor HP AR",
      description: "Daftar kontak resmi Account Representative (terkunci login M365).",
      actionLabel: "Buka Direktori",
      platform: "Excel Online",
      url: "https://kemenkeu-my.sharepoint.com/:x:/g/personal/ahmad_zulfahmi_kemenkeu_go_id/IQAirK5kcpoNQKmNbnj911gkAasUB5h2UqJhEY-aPcDKyYk?e=UvB5Rn",
      keywords: ["ar", "nomor hp", "kontak", "telepon", "whatsapp"]
    }
  ],

  // ==========================================================================
  // DIREKTORI NOMOR HP AR UNTUK WP (BISA DICARI LANGSUNG)
  // ==========================================================================
  arDirectory: [
    { name: "FAJAR FIRDAUS", unit: "Seksi Pengawasan I", phone: "087722111275" },
    { name: "PRADITYO LAKSONO", unit: "Seksi Pengawasan I", phone: "081546573999" },
    { name: "HERIYOK SISWOYO", unit: "Seksi Pengawasan I", phone: "082219335678" },
    { name: "WULAN SARI", unit: "Seksi Pengawasan I", phone: "081347119514" },
    { name: "EMMA HARYA SAFITRI", unit: "Seksi Pengawasan I", phone: "08125030936" },
    { name: "DIMAS ARIF SETIAWAN", unit: "Seksi Pengawasan I", phone: "082158459769" },
    { name: "AHMAD FAUZI RAHMAN", unit: "Seksi Pengawasan I", phone: "082320864448" },
    { name: "DADAN RAMADHANIAL", unit: "Seksi Pengawasan I", phone: "081804009035" },
    { name: "TRI PURWANI", unit: "Seksi Pengawasan II", phone: "089519671047" },
    { name: "LINA MASITHA", unit: "Seksi Pengawasan II", phone: "085860251583" },
    { name: "ARI ASTRADA PUTRA", unit: "Seksi Pengawasan II", phone: "081906606349" },
    { name: "PRIYO TRIATMOJO", unit: "Seksi Pengawasan II", phone: "081314417378" },
    { name: "DWI HERIYANTO", unit: "Seksi Pengawasan II", phone: "082141416921" },
    { name: "MOHAMAD RIDHO RANDY ALDIANO", unit: "Seksi Pengawasan III", phone: "082250526676" },
    { name: "BENNY HERMAWAN", unit: "Seksi Pengawasan III", phone: "089601072845" },
    { name: "EGY PRADITA", unit: "Seksi Pengawasan III", phone: "085210532905" },
    { name: "AMALIA ULFA", unit: "Seksi Pengawasan III", phone: "083197327196" },
    { name: "KHARISMA CITRA AYUNING TYAS", unit: "Seksi Pengawasan III", phone: "0816281138" },
    { name: "WAHIDAH", unit: "Seksi Pengawasan IV", phone: "085285008282" },
    { name: "YUSENDRAYANI", unit: "Seksi Pengawasan IV", phone: "081210224320" },
    { name: "LILY CAHYANI", unit: "Seksi Pengawasan IV", phone: "0895606253399" },
    { name: "SURIADI", unit: "Seksi Pengawasan IV", phone: "085787260937" },
    { name: "ZULKARNAIN", unit: "Seksi Pengawasan IV", phone: "081250311456" },
    { name: "AMALIYA SALAMAH", unit: "Seksi Pengawasan V", phone: "085179722862" },
    { name: "HENDRA GUNAWAN", unit: "Seksi Pengawasan V", phone: "08115717188" },
    { name: "ESYA KUSUMANING TYAS", unit: "Seksi Pengawasan V", phone: "08161442225" },
    { name: "INGGRIDA WISNU SUHARIATI", unit: "Seksi Pengawasan V", phone: "08986061633" },
    { name: "DHIASPUTRA BRILIANDRI", unit: "Seksi Pengawasan VI", phone: "081280022002" },
    { name: "NOR RAUDAH", unit: "Seksi Pengawasan VI", phone: "082158144167" },
    { name: "BRYAN RIZQY JULIAN ATDY", unit: "Seksi Pengawasan VI", phone: "082123747303" },
    { name: "NAURA HANIFATUNNISA", unit: "Seksi Pengawasan VI", phone: "082122367675" },
    { name: "MUHAMMAD FAKHRUR RIZKY", unit: "Seksi Pengawasan VI", phone: "08214829646" }
  ],

  // ==========================================================================
  // BANK SOLUSI / FAQ UMUM (AMAN UNTUK HALAMAN DEPAN)
  // Catatan: Hanya berisi syarat layanan umum dan langkah teknis Coretax
  // tanpa mencantumkan data/identitas Wajib Pajak.
  // ==========================================================================
  faqs: [
    {
      id: "faq-coretax-login",
      category: "Error Coretax",
      question: "Coretax gagal login / OTP tidak masuk ke email atau HP Wajib Pajak",
      steps: [
        "1. Pastikan NIK/NPWP 16 digit sudah sesuai dan tidak ada spasi di awal/akhir.",
        "2. Cek folder Spam/Promosi pada email terdaftar, atau tunggu 2–3 menit sebelum klik Kirim Ulang OTP.",
        "3. Jika email/nomor HP sudah tidak aktif, arahkan WP melakukan pemutakhiran data kontak melalui menu Profil / loket TPT dengan membawa KTP asli.",
        "4. Bersihkan cache browser atau coba buka menggunakan mode Incognito/Private."
      ],
      keywords: ["coretax", "login", "otp", "email", "gagal masuk"]
    },
    {
      id: "faq-coretax-passphrase",
      category: "Error Coretax",
      question: "Lupa Passphrase atau gagal tanda tangan elektronik (Kode Otorisasi DJP)",
      steps: [
        "1. Masuk ke menu Portal Saya > Profil Saya > Penerbitan Kode Otorisasi / Sertifikat Elektronik.",
        "2. Pilih Buat Ulang / Reset Passphrase apabila lupa passphrase sebelumnya.",
        "3. Gunakan kombinasi minimal 8 karakter (huruf besar, huruf kecil, angka, simbol) dan hindari karakter spasi.",
        "4. Tunggu status berubah menjadi Aktif sebelum menandatangani SPT atau faktur."
      ],
      keywords: ["passphrase", "sertifikat", "elektronik", "kode otorisasi", "ttd", "coretax"]
    },
    {
      id: "faq-syarat-pkp",
      category: "Syarat Layanan",
      question: "Syarat umum pengukuhan Pengusaha Kena Pajak (PKP) Badan / Orang Pribadi",
      steps: [
        "1. Formulir permohonan pengukuhan PKP yang telah ditandatangani (atau diajukan elektronik).",
        "2. Fotokopi KTP & NPWP pengurus/penanggung jawab (untuk Badan) atau pemilik (untuk OP).",
        "3. Dokumen pendirian usaha (Akta Pendirian & SK Kemenkumham untuk Badan) serta NIB/surat keterangan domisili usaha.",
        "4. Bukti kepemilikan atau sewa tempat usaha dan denah/foto lokasi kegiatan usaha.",
        "5. Pastikan seluruh pengurus tidak memiliki tunggakan/kendala status NPWP."
      ],
      keywords: ["pkp", "syarat", "pengukuhan", "badan", "akta", "nib"]
    },
    {
      id: "faq-syarat-pbk",
      category: "Syarat Layanan",
      question: "Syarat umum permohonan Pemindahbukuan (Pbk)",
      steps: [
        "1. Surat permohonan Pemindahbukuan yang ditandatangani Wajib Pajak/Pengurus (sesuai format PMK).",
        "2. Bukti Penerimaan Negara (BPN) / NTPN asli atau salinan cetakan kode billing yang telah dibayar.",
        "3. Surat pernyataan/persetujuan dari WP penyetor apabila Pbk dilakukan ke NPWP lain.",
        "4. Pastikan nilai yang dimohonkan Pbk belum diperhitungkan pada SPT atau ketetapan pajak."
      ],
      keywords: ["pbk", "pemindahbukuan", "ntpn", "bpn", "syarat"]
    },
    {
      id: "faq-coretax-timeout",
      category: "Error Coretax",
      question: "Layar Coretax loading terus / error 500 saat simpan draf SPT atau Faktur",
      steps: [
        "1. Jangan langsung refresh berulang kali; tunggu ±30 detik lalu cek daftar Draf terlebih dahulu (sering kali data sudah tersimpan).",
        "2. Pastikan ukuran lampiran PDF tidak melebihi batas sistem dan nama file tidak memakai karakter khusus (#, %, &, /).",
        "3. Jika masih gagal setelah 2 kali percobaan, catat waktu kejadian & tangkapan layar pesan error (tanpa data sensitif WP di chat publik), lalu input ke menu Tiket Eskalasi Coretax."
      ],
      keywords: ["loading", "error 500", "timeout", "faktur", "spt", "draf", "coretax"]
    }
  ]
};
