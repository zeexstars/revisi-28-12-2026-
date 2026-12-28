/**
 * PANGSIT SODAAP - DATA KONFIGURASI DRAFT REVISI
 * ------------------------------------------------------------
 * File draft terpisah dari data.js agar versi lama tetap aman.
 * Memuat seluruh revisi poin A - F:
 * - Revisi Keunggulan & Historical Product ("DARI TIGARAKSA UNTUK SEMUA")
 * - Penyesuaian rincian fasilitas & catatan wajib chiller/freezer mandiri
 * - KITCHEN EQUIPMENT DAN PRODUK (BOX PENYIMPANAN PANGSIT – KAPASITAS 6 PCS.)
 * - SERAGAM DAN PERALATAN KEBERSIHAN
 * - BREAK-EVEN POINT (BEP) & Target Awal Penjualan dan Simulasi Keuntungan
 * - SISTEM KEMITRAAN TRANSPARAN SEJAK AWAL
 * - Struktur siap tambah Menu Baru
 */

window.PANGSIT_SODAAP_DATA = {
  brand: {
    name: "Pangsit Sodaap",
    tagline: "Fresh • Pedas • Nagih",
    founded: "Februari 2024",
    whatsappNumber: "6285178228439",
    whatsappDisplay: "0851-7822-8439",
    email: "pangsitsodaap@gmail.com",
    instagram: "https://www.instagram.com/pangsitsodaap?lqvp=c3Z1bGltY29nZ3kx&utm_source=qr",
    tiktok: "https://www.tiktok.com/@pangsitsodaap?_r=1&_t=ZS-9BsJZIf2drM",
    operationalHoursRef: "12.00 – 21.30 WIB",
    baseArea: "Tigaraksa, Kabupaten Tangerang, Banten"
  },

  whatsappMessages: {
    hero: "Halo Tim Pangsit Sodaap, saya tertarik dengan Kemitraan Self Management Pangsit Sodaap. Mohon info detail paket dan format data calon mitra untuk konsultasi.",
    bottomCta: "Halo Tim Pangsit Sodaap, saya ingin berkonsultasi mengenai peluang Kemitraan Self Management Pangsit Sodaap dan siap mengisi format data calon mitra.",
    floating: "Halo Pangsit Sodaap, saya tertarik berkonsultasi mengenai Kemitraan Self Management (atau info menu)."
  },

  partnershipSystem: {
    model: "Self Management (Kemitraan Mandiri)",
    contractYears: "2 Tahun (Masa Kontrak Awal)",
    renewalTerms: "Perpanjangan 2 tahun berikutnya berdasarkan evaluasi & persetujuan kedua belah pihak (tidak bersifat wajib)",
    renewalAdminFee: "Rp1.000.000 (dibayar 1 kali untuk masa perpanjangan 2 tahun)",
    royaltyFee: "Rp0 (Tanpa Royalty Fee)",
    profitSharing: "100% Keuntungan Milik Mitra (Tanpa Profit Sharing)",
    initialTargetPortions: 15,
    operatingDaysPerMonth: 26,
    estimatedCostMonthly: 3850000,
    estimatedCostDaily: 148077,
    serviceFees: [
      { year: "Tahun Pertama", fee: "Rp300.000/bulan", numeric: 300000 },
      { year: "Tahun Kedua", fee: "Rp400.000/bulan", numeric: 400000 }
    ],
    monthlyCostBreakdown: [
      { label: "Gaji 1 karyawan", amount: "Rp2.000.000" },
      { label: "Sewa tempat", amount: "Rp1.500.000" },
      { label: "Listrik", amount: "Rp200.000" },
      { label: "Air", amount: "Rp50.000" },
      { label: "Sampah", amount: "Rp50.000" },
      { label: "Iuran lain-lain", amount: "Rp50.000" }
    ],
    centralSupportList: [
      "Pelatihan produk dan operasional.",
      "Pendampingan persiapan pembukaan outlet.",
      "Panduan SOP dan standar kualitas produk.",
      "Konsultasi kendala operasional.",
      "Dukungan pasokan bahan baku dan kemasan.",
      "Evaluasi penjualan dan operasional secara berkala.",
      "Pembaruan SOP, menu, dan standar brand.",
      "Panduan serta materi pemasaran sesuai program pusat."
    ],
    scenarios: [
      {
        portionsPerDay: 15,
        badge: "Target Awal Penjualan",
        featured: true,
        monthlyPortions: "390 porsi (26 hari)",
        monthlyRevenue: "Rp7.800.000",
        highlightLabel: "Estimasi Omzet Bulanan (26 Hari)",
        highlightValue: "Rp7.800.000",
        note: "Target awal (omzet harian Rp300.000), bukan jaminan keuntungan atau titik impas (BEP)."
      },
      {
        portionsPerDay: 30,
        badge: "Lokasi Keramaian Sedang",
        monthlyPortions: "780 porsi (26 hari)",
        monthlyRevenue: "Rp15.600.000",
        highlightLabel: "Simulasi Keuntungan / Bulan (Th. 1)",
        highlightValue: "Rp4.029.080",
        note: "Setelah dikurangi HPP acuan, biaya operasional Rp3,85 jt & layanan Th. 1."
      },
      {
        portionsPerDay: 50,
        badge: "Simulasi Lokasi Ramai",
        monthlyPortions: "1.300 porsi (26 hari)",
        monthlyRevenue: "Rp26.000.000",
        highlightLabel: "Simulasi Keuntungan / Bulan (Th. 1)",
        highlightValue: "Rp9.481.800",
        note: "Potensi di titik keramaian & promosi aktif."
      },
      {
        portionsPerDay: 100,
        badge: "Lokasi Keramaian Tinggi",
        monthlyPortions: "2.600 porsi (26 hari)",
        monthlyRevenue: "Rp52.000.000",
        highlightLabel: "Simulasi Keuntungan / Bulan (Th. 1)",
        highlightValue: "Rp23.113.600",
        note: "Kombinasi dine-in, takeaway & platform pesan antar."
      }
    ]
  },

  packages: [
    {
      id: "bronze",
      name: "Paket Bronze",
      booths: "1 Booth",
      price: "Rp49.000.000",
      featured: false,
      term: "Kontrak Awal 2 Tahun • Self Management",
      summary: "Paket siap jualan 1 outlet booth lengkap dengan peralatan dapur, sistem POS, stok awal, SOP, dan pendampingan pusat.",
      features: [
        "1 unit Booth Kontainer Pangsit Sodaap (250 × 150 × 200 cm)",
        "Kitchen equipment dan produk siap operasional",
        "Paket Cashier & POS (Tablet Android, laci kasir, printer & aplikasi POS)",
        "Seragam karyawan, peralatan kebersihan, serta perangkat safety (APAR & 2 CCTV)",
        "Bahan baku & kemasan awal senilai Rp2.000.000/booth",
        "Training karyawan, SOP lengkap, materi promosi & dukungan pembukaan outlet"
      ],
      waMessage:
        "Halo Tim Pangsit Sodaap, saya tertarik dengan PAKET BRONZE (1 Booth - Rp49.000.000) Kemitraan Self Management. Mohon kirimkan format data calon mitra untuk konsultasi lebih lanjut."
    },
    {
      id: "silver",
      name: "Paket Silver",
      booths: "2 Booth",
      price: "Rp89.000.000",
      featured: true,
      badge: "Paling Hemat & Diminati",
      term: "Kontrak Awal 2 Tahun • Self Management",
      summary: "Buka 2 titik lokasi sekaligus dengan biaya investasi per booth lebih hemat dan standar kelengkapan penuh di kedua outlet.",
      features: [
        "2 unit Booth Kontainer Pangsit Sodaap lengkap (standar Bronze × 2)",
        "2 set kitchen equipment dan produk siap operasional",
        "2 set Cashier & POS terintegrasi untuk pantau performa multi-outlet",
        "2 set seragam, peralatan kebersihan & perangkat safety (APAR + CCTV)",
        "Bahan baku & kemasan awal senilai Rp2.000.000 per booth (total Rp4.000.000)",
        "Training tim, SOP terstandar, dukungan marketing & monitoring pusat"
      ],
      waMessage:
        "Halo Tim Pangsit Sodaap, saya tertarik dengan PAKET SILVER (2 Booth - Rp89.000.000) Kemitraan Self Management. Mohon kirimkan format data calon mitra untuk konsultasi lebih lanjut."
    },
    {
      id: "gold",
      name: "Paket Gold",
      booths: "3 Booth",
      price: "Rp129.000.000",
      featured: false,
      term: "Kontrak Awal 2 Tahun • Self Management",
      summary: "Skala ekspansi 3 outlet sekaligus dengan nilai investasi per booth paling efisien dan dukungan operasional penuh.",
      features: [
        "3 unit Booth Kontainer Pangsit Sodaap lengkap (standar Bronze × 3)",
        "3 set kitchen equipment dan produk siap operasional",
        "3 set Cashier & POS untuk kontrol omzet dan stok 3 outlet sekaligus",
        "3 set seragam, peralatan kebersihan & perangkat safety lengkap",
        "Bahan baku & kemasan awal senilai Rp2.000.000 per booth (total Rp6.000.000)",
        "Prioritas pendampingan ekspansi, evaluasi berkala & dukungan promosi"
      ],
      waMessage:
        "Halo Tim Pangsit Sodaap, saya tertarik dengan PAKET GOLD (3 Booth - Rp129.000.000) Kemitraan Self Management. Mohon kirimkan format data calon mitra untuk konsultasi lebih lanjut."
    }
  ],

  facilityCategories: [
    {
      id: "A",
      code: "A",
      title: "Booth, Branding & Fasilitas Outlet",
      count: "5 Item",
      note: "MITRA WAJIB MENYEDIAKAN CHILLER/FREEZER SECARA MANDIRI.",
      items: [
        "Booth Pangsit Sodaap (uk. 250 × 150 × 200 cm) — 1 unit",
        "Papan akrilik promo — 1 unit",
        "Perlengkapan branding (logo, sticker, dll) — 1 paket",
        "Balon custom Pangsit Sodaap (termasuk stik & pompa) — 1 paket",
        "Perlengkapan grand opening — 1 paket"
      ]
    },
    {
      id: "C",
      code: "B",
      title: "Cashier & Sistem POS",
      count: "6 Item",
      items: [
        "Tablet Android kasir — 1 unit",
        "Cash drawer / laci kasir — 1 unit",
        "Printer struk — 1 unit",
        "Aplikasi POS (lisensi selamanya) — 1 lisensi",
        "Kertas struk — Stok awal",
        "Roll struk (tambahan) — 1 pak"
      ]
    },
    {
      id: "D",
      code: "C",
      title: "KITCHEN EQUIPMENT DAN PRODUK",
      count: "12 Item",
      items: [
        "Kompor gas 2 tungku — 1 set",
        "Tabung gas LPG 3 kg — 2 pcs",
        "Dandang rebus 4 lubang — 1 set",
        "BOX PENYIMPANAN PANGSIT – KAPASITAS 6 PCS. (12 unit)",
        "Rak penyimpanan 5 susun — 1 unit",
        "Rak mangkok — 1 set",
        "Timbangan digital — 1 unit",
        "Capitan pangsit — 3 pcs",
        "Pengaduk pangsit — 3 pcs",
        "Sendok chili oil — 1 pcs",
        "Corong — 1 pcs",
        "Termos air panas — 1 unit"
      ]
    },
    {
      id: "E",
      code: "D",
      title: "SERAGAM DAN PERALATAN KEBERSIHAN",
      count: "27 Item",
      items: [
        "Lap kanebo (3 pcs)",
        "Lap kering (3 pcs)",
        "Sapu lantai (1 pcs)",
        "Sapu ijuk (1 pcs)",
        "Pel lantai (1 set)",
        "Serokan sampah (1 pcs)",
        "Ember pel (1 pcs)",
        "Tempat sampah (2 pcs)",
        "Plastik sampah (3 pack)",
        "Spons cuci piring (2 pcs)",
        "Sikat cuci (1 pcs)",
        "Botol sabun cuci piring (2 pcs)",
        "Sunlight 5 liter (1 jerigen)",
        "Wipol 5 liter (1 jerigen)",
        "Keset / kain lap lantai (2 pcs)",
        "Tisu Paseo (5 pcs)",
        "Apron Pangsit Sodaap (2 pcs)",
        "Topi Pangsit Sodaap (2 pcs)",
        "Sarung tangan plastik (1 pack)",
        "Gantungan baju (2 pcs)",
        "APAR alat pemadam api ringan (1 unit)",
        "CCTV termasuk memori & kabel 5 m (2 unit)",
        "Timer digital (1 unit)",
        "Gunting kecil & besar (2 pcs)",
        "Pisau (1 pcs)",
        "Gelas ukur (1 pcs)",
        "Sendok takar set (1 set)"
      ]
    },
    {
      id: "F",
      code: "BONUS",
      title: "Bahan Baku Awal & Kemasan (Senilai Rp2.000.000/Booth)",
      count: "12 Item",
      items: [
        "Pangsit Original 400 pcs • Pangsit Nori 100 pcs • Pangsit Rawit 100 pcs",
        "Cheese Crunchy Balls 75 pcs • Chicken Crunchy Balls 75 pcs • Cheese Bomb 10 pcs",
        "Chili Oil 5 kg • Saus Bangkok 5 kg • Bubuk Kuah Keju 500 gram",
        "Mangkok + tutup 250 pcs • Kemasan Signature + tutup 50 pcs • Stiker premium"
      ]
    }
  ],

  halal: {
    number: "ID36110068124290526",
    issuedDate: "13 Mei 2026",
    businessHolder: "BAIKOMARULLAH SUPRIATNA",
    productType: "Penyediaan makanan dan minuman dengan pengolahan",
    listedProducts: [
      "PANGSIT SODAAP | SODAAP.IND",
      "PANGSIT SODAAP NORI | SODAAP.IND"
    ],
    note: "Informasi ditampilkan sesuai dokumen resmi BPJPH dan lampiran yang diterbitkan."
  },

  /**
   * STRUKTUR MENU PRODUK (SIAP PENAMBAHAN MENU BARU)
   * Untuk menambahkan menu baru tanpa mengubah layout:
   * Tambahkan item baru ke array `menus` di bawah dengan format yang sama,
   * atau isi category: "Menu Baru" dan isNew: true.
   */
  menus: [
    {
      id: "pangsit-original",
      name: "Pangsit Original",
      category: "Pangsit",
      badge: "Favorit",
      description: "Pangsit ayam gurih dengan rasa khas yang juicy dan nikmat.",
      sizeLabel: "4 pcs / 6 pcs",
      priceDisplay: "4 pcs Rp15.000 / 6 pcs Rp20.000",
      image: "assets/images/09f8a2dd-1310-474e-b960-8b4e9382d6c6.JPG",
      imageAlt: "Pangsit Original Pangsit Sodaap"
    },
    {
      id: "pangsit-nori",
      name: "Pangsit Nori",
      category: "Pangsit",
      badge: "Halal Terlampir",
      description: "Pangsit ayam gurih dengan sentuhan taburan nori yang aromatik.",
      sizeLabel: "4 pcs / 6 pcs",
      priceDisplay: "4 pcs Rp17.000 / 6 pcs Rp22.000",
      image: "assets/images/1a9091ec-0334-46da-9582-73143a46234c.JPG",
      imageAlt: "Pangsit Nori Pangsit Sodaap"
    },
    {
      id: "pangsit-rawit",
      name: "Pangsit Rawit",
      category: "Pangsit",
      badge: "Pedas Nagih",
      description: "Pangsit ayam dengan sensasi pedas rawit yang segar.",
      sizeLabel: "4 pcs / 6 pcs",
      priceDisplay: "4 pcs Rp17.000 / 6 pcs Rp22.000",
      image: "assets/images/85af38bd-b66a-4320-a71b-4485fddcadcf.JPG",
      imageAlt: "Pangsit Rawit Pangsit Sodaap"
    },
    {
      id: "pangsit-jamur",
      name: "Pangsit Jamur",
      category: "Pangsit",
      isNew: true,
      badge: "NEW!",
      description: "Pangsit daging ayam pilihan dengan isian jamur enoki yang gurih dan nagih.",
      sizeLabel: "4 pcs / 6 pcs",
      priceDisplay: "4 pcs Rp17.000 / 6 pcs Rp22.000",
      image: "assets/images/pangsit-jamur.jpg",
      imageAlt: "Pangsit Jamur Gurih Ayam Jamur Enoki Pangsit Sodaap"
    },
    {
      id: "pangsit-keju",
      name: "Pangsit Keju",
      category: "Pangsit",
      isNew: true,
      badge: "NEW!",
      description: "Pangsit daging ayam pilihan dengan isian keju lumer yang creamy dan gurih.",
      sizeLabel: "4 pcs / 6 pcs",
      priceDisplay: "4 pcs Rp17.000 / 6 pcs Rp22.000",
      image: "assets/images/pangsit-keju.jpg",
      imageAlt: "Pangsit Keju Gurih Ayam Keju Lumer Pangsit Sodaap"
    },
    {
      id: "cheese-bomb",
      name: "Cheese Bomb",
      category: "Signature",
      badge: "Signature",
      description: "Pangsit dengan isian keju lumer dan saus Bangkok khas.",
      sizeLabel: "2 pcs",
      priceDisplay: "2 pcs Rp20.000",
      image: "assets/images/edd03291-7a02-4860-b157-2640efa4781f.JPG",
      imageAlt: "Cheese Bomb Pangsit Sodaap"
    },
    {
      id: "cheese-crunchy-balls",
      name: "Cheese Crunchy Balls",
      category: "Signature",
      badge: "Best Snack",
      description: "Bola-bola renyah dengan isian keju lumer dan saus Bangkok.",
      sizeLabel: "5 pcs",
      priceDisplay: "5 pcs Rp15.000",
      image: "assets/images/6990e439-a6e3-467b-93f5-1f203fc14747.JPG",
      imageAlt: "Cheese Crunchy Balls Pangsit Sodaap"
    },
    {
      id: "chicken-crunchy-balls",
      name: "Chicken Crunchy Balls",
      category: "Signature",
      badge: "Crunchy",
      description: "Bola-bola ayam suwir crunchy disajikan bersama saus Bangkok.",
      sizeLabel: "5 pcs",
      priceDisplay: "5 pcs Rp15.000",
      image: "assets/images/73d53e79-435f-4db0-91ba-5e0fc82f779d.JPG",
      imageAlt: "Chicken Crunchy Balls Pangsit Sodaap"
    },
    {
      id: "kuah-kaldu-ayam",
      name: "Kuah Kaldu Ayam",
      category: "Pendamping",
      isNew: true,
      badge: "NEW!",
      description: "Kuah kaldu ayam hangat, gurih, dan sedap untuk teman santap pangsit.",
      sizeLabel: "1 porsi",
      priceDisplay: "Rp3.000",
      image: "assets/images/kuah-kaldu-ayam.jpg",
      imageAlt: "Kuah Kaldu Ayam Hangat Gurih dan Sedap Pangsit Sodaap"
    },
    {
      id: "kuah-keju",
      name: "Kuah Keju",
      category: "Pendamping",
      badge: "Pendamping",
      description: "Kuah creamy gurih pedas yang pas dipadukan dengan pangsit.",
      sizeLabel: "1 porsi",
      priceDisplay: "1 porsi Rp5.000",
      image: "assets/images/05b2ac70-79f5-4607-b250-621c3063ebdc.JPG",
      imageAlt: "Kuah Keju Pangsit Sodaap"
    },
    {
      id: "extra-topping",
      name: "Extra Topping",
      category: "Topping",
      badge: "Add-On",
      description: "Extra Chili Oil, Bawang Goreng, Nori Tabur (+Rp2rb) & Kuah Keju (+Rp5rb).",
      sizeLabel: "Sesuai pilihan",
      priceDisplay: "Mulai Rp2.000",
      image: "assets/images/menu-utama-terbaru.jpg",
      imageAlt: "Extra Topping dan Daftar Menu Utama Terbaru Pangsit Sodaap"
    }
  ],

  outlets: [
    {
      id: "cabang-1",
      name: "Pangsit Sodaap — Cabang 1",
      status: "Outlet Aktif",
      area: "Tigaraksa / Tangerang Raya",
      hours: "Acuan operasional: 12.00 – 21.30 WIB",
      mapsUrl: "https://maps.app.goo.gl/ACxZvjLeSeUJD6s77?g_st=ic"
    },
    {
      id: "cabang-2",
      name: "Pangsit Sodaap — Cabang 2",
      status: "Outlet Aktif",
      area: "Tigaraksa / Tangerang Raya",
      hours: "Acuan operasional: 12.00 – 21.30 WIB",
      mapsUrl: "https://maps.app.goo.gl/mujUboABdBbR38tk6?g_st=ic"
    }
  ],

  gallery: [
    {
      id: "gal-1",
      category: "Outlet & Booth",
      title: "Booth Kontainer Pink Pangsit Sodaap",
      caption: "Desain booth ikonik pink-putih siap jualan dengan menu board dan area operasional lengkap.",
      image: "assets/images/ILUSTRASI BOOTH SODAAP.PNG"
    },
    {
      id: "gal-2",
      category: "Produk",
      title: "Pangsit Original — Gurih Ayam Asli",
      caption: "Menu favorit pelanggan dengan chili oil dan daun bawang segar.",
      image: "assets/images/09f8a2dd-1310-474e-b960-8b4e9382d6c6.JPG"
    },
    {
      id: "gal-3",
      category: "Produk",
      title: "Pangsit Nori & Pangsit Rawit",
      caption: "Pilihan rasa gurih nori atau pedas cabai rawit yang nagih.",
      image: "assets/images/1a9091ec-0334-46da-9582-73143a46234c.JPG"
    },
    {
      id: "gal-4",
      category: "Produk",
      title: "Pangsit Cheese Bomb & Saus Bangkok",
      caption: "Menu signature kulit garing isi daging ayam dan keju lumer.",
      image: "assets/images/edd03291-7a02-4860-b157-2640efa4781f.JPG"
    },
    {
      id: "gal-5",
      category: "Produk",
      title: "Chicken & Cheese Crunchy Balls",
      caption: "Camilan renyah isi ayam suwir dan keju lumer dengan saus Bangkok.",
      image: "assets/images/73d53e79-435f-4db0-91ba-5e0fc82f779d.JPG"
    },
    {
      id: "gal-6",
      category: "Produk",
      title: "Poster Menu Utama Terbaru Pangsit Sodaap",
      caption: "Daftar lengkap Signature Menu, Menu Pangsit (termasuk Pangsit Jamur, Pangsit Keju & Kuah Kaldu Ayam), Pilihan Rebus/Goreng & Extra Topping.",
      image: "assets/images/menu-utama-terbaru.jpg"
    },
    {
      id: "gal-7",
      category: "Produk",
      title: "NEW! Pangsit Jamur — Gurih Ayam, Jamur Enoki",
      caption: "Varian baru pangsit daging ayam isi jamur enoki segar (4 pcs Rp17.000 / 6 pcs Rp22.000).",
      image: "assets/images/pangsit-jamur.jpg"
    },
    {
      id: "gal-8",
      category: "Produk",
      title: "NEW! Pangsit Keju — Gurih Ayam, Keju Lumer",
      caption: "Varian baru pangsit daging ayam isi keju lumer gurih (4 pcs Rp17.000 / 6 pcs Rp22.000).",
      image: "assets/images/pangsit-keju.jpg"
    },
    {
      id: "gal-9",
      category: "Produk",
      title: "Kuah Kaldu Ayam — Hangat, Gurih, dan Sedap",
      caption: "Pendamping kuah kaldu ayam gurih hangat (Rp3.000/porsi).",
      image: "assets/images/kuah-kaldu-ayam.jpg"
    }
  ],

  faqs: [
    {
      question: "Apa itu Kemitraan Self Management Pangsit Sodaap?",
      answer:
        "Sistem kemitraan mandiri di mana mitra memiliki dan mengelola operasional outlet sendiri (rekrutmen, jadwal, pelayanan harian), menerima 100% keuntungan bersih tanpa royalty fee maupun profit sharing, serta didukung booth, perlengkapan dapur, resep, SOP, training, sistem POS, dan supply pusat."
    },
    {
      question: "Berapa harga paket kemitraannya dan apa saja fasilitasnya?",
      answer:
        "Tersedia 3 paket: Bronze Rp49.000.000 (1 booth), Silver Rp89.000.000 (2 booth), dan Gold Rp129.000.000 (3 booth). Sudah mencakup booth kontainer, Cashier & POS, Kitchen Equipment dan Produk, Seragam dan Peralatan Kebersihan (termasuk APAR & CCTV), bahan baku awal Rp2.000.000/booth, training, serta SOP. Catatan penting: mitra wajib menyediakan chiller/freezer secara mandiri."
    },
    {
      question: "Apakah chiller/freezer termasuk di dalam paket kemitraan?",
      answer:
        "Tidak. Chiller/freezer tidak termasuk dalam fasilitas paket Bronze, Silver, maupun Gold. Mitra wajib menyediakan chiller/freezer secara mandiri."
    },
    {
      question: "Bagaimana ketentuan masa kontrak, perpanjangan, royalty, dan biaya layanan pusat?",
      answer:
        "Masa kontrak awal adalah 2 tahun. Tidak ada royalty fee dan tidak ada profit sharing (100% keuntungan milik mitra). Biaya layanan pusat Tahun Pertama Rp300.000/bulan dan Tahun Kedua Rp400.000/bulan. Perpanjangan kontrak berlaku untuk 2 tahun berikutnya berdasarkan evaluasi dan persetujuan kedua belah pihak (tidak bersifat wajib), dengan biaya administrasi perpanjangan Rp1.000.000 dibayarkan satu kali."
    },
    {
      question: "Berapa target awal penjualan dan contoh estimasi biaya operasional bulanan?",
      answer:
        "Target awal penjualan adalah 15 porsi/hari (asumsi harga rata-rata Rp20.000/porsi, estimasi omzet Rp300.000/hari atau Rp7.800.000/bulan untuk 26 hari operasional). Target 15 porsi ini merupakan target awal, bukan jaminan keuntungan atau titik impas (BEP). Contoh estimasi biaya operasional bulanan adalah Rp3.850.000/bulan atau sekitar Rp148.077/hari (belum termasuk biaya layanan pusat dan HPP produk)."
    },
    {
      question: "Bagaimana cara mendaftar atau berkonsultasi?",
      answer:
        "Cukup pilih paket yang diminati (Bronze, Silver, atau Gold) lalu klik tombol Konsultasi WhatsApp. Kamu langsung terhubung ke tim kami, dan tim akan mengirimkan format singkat data calon mitra untuk diproses."
    },
    {
      question: "Apakah Pangsit Sodaap sudah memiliki Sertifikat Halal?",
      answer:
        "Ya. Pangsit Sodaap memiliki Sertifikat Halal BPJPH Nomor ID36110068124290526 (terbit 13 Mei 2026) atas nama pelaku usaha BAIKOMARULLAH SUPRIATNA dengan produk terlampir PANGSIT SODAAP | SODAAP.IND dan PANGSIT SODAAP NORI | SODAAP.IND."
    }
  ]
};
