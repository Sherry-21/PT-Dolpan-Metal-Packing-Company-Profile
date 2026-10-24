export const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/product", label: "Produk" },
  { href: "/transactionFlow", label: "Alur Transaksi" },
] as const;

export const portfolioItems = [
  {
    id: 1,
    name: "Kaleng Biskuit Bulat",
    image: "/image/kaleng-bulat.png",
    description:
      "Kaleng biskuit berbentuk bulat dengan tampilan rapi, cocok untuk kemasan kue, hamper, dan kebutuhan brand musiman.",
  },
  {
    id: 2,
    name: "Kaleng Kotak",
    image: "/image/kaleng-pesergi-panjang.png",
    description:
      "Kaleng berbentuk kotak dengan desain modern dan kapasitas lebih besar, ideal untuk kemasan makanan, hadiah, serta produk premium.",
  },
  {
    id: 3,
    name: "Kaleng Tabung",
    image: "/image/kaleng-silinder.png",
    description:
      "Kaleng berbentuk tabung dengan desain elegan, cocok untuk kemasan teh, kopi, biskuit, permen, serta berbagai produk premium.",
  },
  {
    id: 4,
    name: "Ember Bulat",
    image: "/image/kaleng_cat.png",
    description:
      "Ember bulat dengan desain yang premium, terdapat ruang yang luas untuk mempromosikan merek serta informasi tentang produk.",
  },
  {
    id: 5,
    name: "Kaleng Berbentuk Kerbau",
    image: "/image/kaleng_lucu.png",
    description:
      "Kaleng berbentuk kerbau dengan desain yang kokoh dan unik, memberikan ruang yang optimal untuk menampilkan identitas merek serta informasi produk secara menarik.",
  },
  {
    id: 6,
    name: "Kotak Kaleng Kecil",
    image: "/image/kotak_kaleng_kecil.png",
    description:
      "Kotak kaleng berukuran kecil dengan desain yang praktis dan menarik, cocok digunakan sebagai wadah produk sekaligus media untuk menampilkan identitas merek secara elegan.",
  },
  {
    id: 7,
    name: "Kotak Kaleng Berongga",
    image: "/image/kaleng-berongga.png",
    description:
      "Kotak kaleng dengan rongga untuk menyimpan kue, dapat digunakan kembali untuk menyimpan kacang kering, buah kering, sereal, atau berbagai kebutuhan rumah tangga.",
  },
] as const;

export const products_home = [
  {
    id: 1,
    name: "Kaleng biskuit bulat",
    description: "Kaleng biskuit bentuk bulat",
    price: "Dapat Disesuaikan",
    image: "/image/kaleng-bulat.png",
  },
  {
    id: 2,
    name: "Kaleng biskuit kotak",
    description: "Kaleng Biskuit bentuk kotak",
    price: "Dapat Disesuaikan",
    image: "/image/kaleng-pesergi-panjang.png",
  },
  {
    id: 3,
    name: "Kotak Kaleng kue",
    description: "Kaleng kue dengan ukuran silinder",
    price: "Dapat Disesuaikan",
    image: "/image/kaleng-silinder.png",
  },
  {
    id: 7,
    name: "Kotak kaleng Berongga",
    description: "Kotak kaleng dengan cekungan",
    price: "Dapat Disesuaikan",
    image: "/image/kaleng-berongga.png",
  },
] as const;

export const products = [
  {
    id: 1,
    name: "Kaleng Biskuit Bulat",
    category: "Kaleng Biskuit Bulat",
    image: "/image/kaleng-bulat.png",
    custom_image: "/image/kaleng_bulat_custom.png",
    pdfUrl: "/document/produk-kaleng-bulat.pdf",
    description:
      "Kaleng biskuit berbentuk bulat dengan tampilan rapi, cocok untuk kemasan kue, hamper, dan kebutuhan brand musiman.",
    overview:
      "Bentuk bulat memberi kesan klasik dan premium, dengan ruang permukaan yang luas untuk desain label, ilustrasi, logo, dan finishing khusus sesuai karakter produk.",
    model: "Kaleng Bulat",
    material: "Bahan Pelat Timah Food-Grade",
    application: "Kemasan biskuit, cookies, dan hampers",
    no_custom_text: [
      "Kotak hadiah untuk produk premium (kue, teh, permen, selai, sarang burung, dll.)",
      "Untuk perhiasan, gelang, gantungan, dan aksesoris kecil",
      "Kotak kosmetik mini (lipstik, krim, parfum)",
      "Tempat penyimpanan barang pribadi atau alat tulis",
      "Ideal sebagai hadiah untuk Imlek, Festival Pertengahan Musim Gugur, atau acara khusus lainnya",
    ],
    customized: true,
  },
  {
    id: 2,
    name: "Kaleng Biskuit Kotak",
    category: "Kaleng Biskuit Kotak",
    image: "/image/kaleng-pesergi-panjang.png",
    custom_image: "/image/kaleng_pp_custom.png",
    pdfUrl: "/document/produk-kaleng-kotak.pdf",
    description:
      "Kaleng biskuit bentuk kotak panjang untuk kemasan yang praktis, mudah disusun, dan nyaman ditampilkan di rak.",
    overview:
      "Area atas yang lebar membuat produk ini ideal untuk desain visual yang informatif, mulai dari logo besar, foto produk, pattern, hingga detail promosi.",
    model: "Kaleng Kotak",
    material: "Bahan Pelat Timah Food-Grade",
    application: "Kemasan biskuit, cookies, dan hampers",
    no_custom_text: [
      "Kotak hadiah untuk produk premium (kue, teh, permen, selai, sarang burung, dll.)",
      "Untuk perhiasan, gelang, liontin, dan aksesori kecil",
      "Kotak kosmetik mini (lipstik, krim, parfum)",
      "Penyimpanan untuk barang pribadi atau alat tulis",
      "Cocok untuk hadiah Hari Raya, Festival Pertengahan Musim Gugur, atau acara khusus",
    ],
    customized: true,
  },
  {
    id: 3,
    name: "Kaleng Biskuit Tabung",
    category: "Kaleng Biskuit Tabung",
    image: "/image/kaleng-silinder.png",
    custom_image: "",
    pdfUrl: "",
    description:
      "Kaleng berbentuk tabung yang praktis dan kokoh, ideal untuk menyimpan makanan kering, hadiah, serta kebutuhan kemasan premium. Tinggi, ketebalan, warna, dan teknik cetak dapat disesuaikan sepenuhnya untuk memenuhi kebutuhan pelanggan",
    overview:
      "Area atas yang lebar membuat produk ini ideal untuk desain visual yang informatif, mulai dari logo besar, foto produk, pattern, hingga detail promosi.",
    model: "Kaleng Tabung",
    material: "Bahan Pelat Timah Food-Grade",
    application: "Kemasan biskuit, cookies, dan hampers",
    no_custom_text: [
      "Untuk penyimpanan teh, kopi, permen, gula, rempah-rempah, dan produk sejenis",
      "Menyimpan peralatan kecil seperti paku, sekrup, serta aksesori kayu atau plastik",
      "Tempat perlengkapan kerajinan seperti manik-manik, benang, dan tali kecil",
      "Penyimpanan produk kosmetik kering seperti garam mandi, tablet effervescent beraroma, dan sabun buatan tangan",
    ],
    customized: false,
  },
  {
    id: 4,
    name: "Ember Bulat",
    category: "Ember Bulat",
    image: "/image/kaleng_cat.png",
    custom_image: "/image/kaleng_cat_custom.png",
    pdfUrl: "/document/produk-round-barrel.pdf",
    description:
      "Ember berbentuk tabung yang praktis dan kokoh, ideal untuk menyimpan makanan kering, hadiah, serta kebutuhan kemasan premium. Tinggi, ketebalan, warna, dan teknik cetak dapat disesuaikan sepenuhnya untuk memenuhi kebutuhan pelanggan",
    overview:
      "Area atas yang lebar membuat produk ini ideal untuk desain visual yang informatif, mulai dari logo besar, foto produk, pattern, hingga detail promosi.",
    model: "Ember Bulat",
    material: "Bahan Pelat Timah",
    application: "Kemasan cat, biji-bijian, selai kering, dan lain sebagainya",
    no_custom_text: [
      "Menampung berbagai produk cair seperti sirup, selai, cat, minyak, bahan kimia, dan produk sejenis",
      "Menyimpan berbagai produk padat seperti beras, biji-bijian, tepung, buah-buahan, selai kering, dan produk sejenis",
    ],
    customized: true,
  },
  {
    id: 5,
    name: "Kaleng Berbentuk Kerbau",
    category: "Kaleng Karakter",
    image: "/image/kaleng_lucu.png",
    custom_image: "",
    pdfUrl: "",
    description:
      "Kaleng karakter berbentuk kerbau dengan desain yang unik dan menarik, cocok digunakan sebagai celengan, wadah mainan anak, maupun kemasan hadiah yang memberikan nilai tambah pada tampilan produk.",
    overview:
      "Mengusung desain karakter yang menggemaskan dan mudah dikenali, kaleng ini memberikan daya tarik visual yang tinggi sehingga cocok untuk kebutuhan promosi, souvenir, maupun produk anak-anak.",
    model: "Kaleng Karakter",
    material: "Bahan Pelat Timah",
    application:
      "Celengan, wadah mainan anak, souvenir, kemasan hadiah, dan produk promosi",
    no_custom_text: ["digunakan untuk celengan dan wadah mainan anak-anak"],
    customized: false,
  },
  {
    id: 6,
    name: "Kaleng Kotak Kecil",
    category: "Kaleng Kotak Kecil",
    image: "/image/kotak_kaleng_kecil.png",
    custom_image: "/image/kotak_kaleng_kecil_custom.png",
    pdfUrl: "",
    description:
      "Kaleng berbentuk kotak dengan ukuran yang ringkas dan desain yang elegan, cocok digunakan sebagai wadah penyimpanan, kemasan produk, maupun souvenir yang memberikan kesan menarik dan berkelas.",
    overview:
      "Memiliki bentuk yang praktis dengan tampilan yang dapat disesuaikan sesuai kebutuhan, kaleng ini menjadi pilihan tepat untuk berbagai jenis produk. Permukaannya juga dapat digunakan sebagai media untuk menampilkan logo, desain, maupun identitas merek secara menarik.",
    model: "Kaleng Kotak Kecil",
    material: "Bahan Pelat Timah",
    application:
      "Celengan, wadah mainan anak, souvenir, kemasan hadiah, dan produk promosi",
    no_custom_text: [
      "Produk konsumen: pil, permen, suplemen makanan, dll.",
      "Penyimpanan barang pribadi/perhiasan: cincin, gelang, kalung, pesona, aksesoris, dll.",
    ],
    customized: true,
  },
  {
    id: 7,
    name: "Kaleng Kotak Berongga",
    category: "Kaleng Kotak Berongga",
    image: "/image/kaleng-berongga.png",
    custom_image: "",
    pdfUrl: "",
    description:
      "Kaleng berbentuk bulat dengan rongga memiliki desain sederhana dan fungsional, cocok digunakan sebagai wadah penyimpanan berbagai kebutuhan kecil, produk konsumsi, maupun perlengkapan pribadi.",
    overview:
      "Memiliki bentuk yang ringkas dan praktis, kaleng ini dapat digunakan untuk menyimpan berbagai jenis barang seperti teh, kopi, permen, rempah-rempah, perhiasan, hingga perlengkapan kerajinan. Desainnya yang fleksibel juga menjadikannya pilihan yang tepat untuk kebutuhan rumah tangga maupun kemasan produk.",
    model: "Kaleng Kotak Berongga",
    material: "Bahan Pelat Timah",
    application: "Celengan, Biskuit, Tempat penyimpanan teh",
    no_custom_text: [
      "Penyimpanan barang pribadi/perhiasan: cincin, gelang, kalung, pesona, aksesoris, dll.",
      "Untuk penyimpanan teh, kopi, permen, gula, rempah-rempah, dan produk sejenis",
      "Menyimpan peralatan kecil seperti paku, sekrup, serta aksesori kayu atau plastik",
      "Tempat perlengkapan kerajinan seperti manik-manik, benang, dan tali kecil",
    ],
    customized: false,
  },
] as const;

export const transactionFlowSteps = [
  {
    id: "step-1",
    step: "01",
    title: "Konsultasi Awal",
    description:
      "Customer menghubungi tim kami untuk membahas kebutuhan produk, ukuran, jumlah, dan arah desain yang diinginkan.",
  },
  {
    id: "step-2",
    step: "02",
    title: "Customer Kirim Desain",
    description:
      "Customer mengirim file desain atau referensi visual agar tim kami dapat menyesuaikan kebutuhan produksi dengan lebih akurat.",
  },
  {
    id: "step-3",
    step: "03",
    title: "Review Desain",
    description:
      "Tim kami memeriksa desain, warna, layout, dan detail teknis supaya hasil cetak tetap rapi dan sesuai standar produksi.",
  },
  {
    id: "step-4",
    step: "04",
    title: "Cetak Sesuai Desain",
    description:
      "Proses produksi awal dilakukan berdasarkan desain yang sudah disepakati agar bentuk visualnya sesuai dengan permintaan customer.",
  },
  {
    id: "step-5",
    step: "05",
    title: "Kirim Sample",
    description:
      "Sample dikirim sesuai desain untuk memastikan tampilan, warna, dan hasil akhir sudah sesuai harapan sebelum masuk tahap lanjut.",
  },
  {
    id: "step-6",
    step: "06",
    title: "Penentuan Harga",
    description:
      "Setelah sample disetujui, tim kami menentukan harga final berdasarkan spesifikasi produk, jumlah pesanan, dan detail produksi.",
  },
  {
    id: "step-7",
    step: "07",
    title: "Kesepakatan",
    description:
      "Customer dan tim kami menyepakati harga, spesifikasi, serta jadwal pengerjaan sebagai dasar untuk lanjut ke tahap kerja sama.",
  },
  {
    id: "step-8",
    step: "08",
    title: "Kontrak Kerja Sama",
    description:
      "Kami menyiapkan kontrak kerja sama agar seluruh detail order, tanggung jawab, dan alur pengerjaan tercatat dengan jelas.",
  },
  {
    id: "step-9",
    step: "09",
    title: "Pembayaran & Pengiriman",
    description:
      "Setelah pembayaran diterima, order diproses dan dikirim ke customer sesuai jadwal yang sudah disepakati bersama.",
  },
] as const;
