/* =========================================================
   COURTSIDE — Store Data & Content Configuration
   ---------------------------------------------------------
   Edit file ini untuk mengganti informasi toko, nomor WA,
   banner, daftar produk, harga, dan halaman bantuan.
   ========================================================= */

const STORE = {
  name: "COURTSIDE",
  tagline: "Basketball & Sneaker Store",
  whatsapp: "6281234567890", // format internasional tanpa + (62...)
  whatsappDisplay: "0812-3456-7890",
  email: "halo@courtside.id",
  address: "Jl. Senopati No. 48, Jakarta Selatan",
  hours: "Setiap hari, 10.00 - 21.00 WIB",
  description:
    "Destinasi sepatu dan perlengkapan basket pilihan. Koleksi kurasi dengan jaminan original, gratis ongkir seluruh Indonesia, dan layanan pemesanan langsung.",
  announcement: [
    "Gratis ongkir ke seluruh Indonesia tanpa minimum",
    "Promo akhir musim: beli 2 produk sale ekstra diskon 20%",
    "Jaminan 100% produk original dan garansi tukar ukuran 7 hari",
  ],
  saleEndsInHours: 96,
  socials: {
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
  },
};

const SLIDES = [
  {
    eyebrow: "Drop Terbaru 2027",
    title: "Built For\nThe Hardwood",
    subtitle: "Siluet low-top kulit premium dengan traksi lapangan indoor dan gaya streetwear yang bersih.",
    cta: "Belanja Sale",
    href: "#sale",
    secondaryCta: "Lihat Katalog",
    secondaryHref: "#new",
    image: "images/hero-1.jpg",
  },
  {
    eyebrow: "Equipment & Match Gear",
    title: "Control\nEvery Possession",
    subtitle: "Bola basket kulit komposit dengan grip dalam, tas harian, dan perlengkapan latihan pilihan.",
    cta: "Koleksi Bola",
    href: "#new",
    filter: { category: "bola", gender: "all", sort: "newest" },
    image: "images/hero-2.jpg",
  },
  {
    eyebrow: "End of Season Sale",
    title: "Up To 50%\nOff Selected Gear",
    subtitle: "Diskon akhir musim hingga setengah harga. Ambil 2 item sale dan dapatkan ekstra potongan 20%.",
    cta: "Cek Semua Diskon",
    href: "#sale",
    image: "images/hero-3.jpg",
  },
];

const CATEGORIES = [
  { id: "sepatu", name: "Sepatu", image: "images/products/shoe-04.jpg" },
  { id: "bola", name: "Bola", image: "images/products/ball-02.jpg" },
  { id: "apparel", name: "Apparel", image: "images/products/jersey-01.jpg", imgPos: "center 12%" },
  { id: "tas", name: "Tas", image: "images/products/bag-01.jpg" },
  { id: "aksesoris", name: "Aksesoris", image: "images/products/bottle-01.jpg" },
];

const PROMOS = [
  {
    eyebrow: "Editorial",
    title: "Retro High Series",
    subtitle: "Siluet ikonik dengan material kulit premium.",
    cta: "Lihat Sepatu",
    href: "#new",
    filter: { category: "sepatu", gender: "MEN", sort: "newest" },
    image: "images/promo-1.jpg",
  },
  {
    eyebrow: "Lookbook",
    title: "Women's Court",
    subtitle: "Dirancang untuk performa dan gaya di lapangan terbuka.",
    cta: "Koleksi Wanita",
    href: "#new",
    filter: { category: "all", gender: "WOMEN", sort: "newest" },
    image: "images/promo-2.jpg",
  },
  {
    eyebrow: "Seasonal Event",
    title: "Best Value Picks",
    subtitle: "Produk dengan potongan harga terbesar musim ini.",
    cta: "Urutkan Diskon",
    href: "#new",
    filter: { category: "all", gender: "all", sort: "discount" },
    image: "images/promo-3.jpg",
  },
];

/* type   : shoe | ball | apparel | bag | bottle
   gender : MEN | WOMEN | KIDS | UNISEX
   sale   : true jika masuk promo End of Season Sale (ekstra 20% jika beli >= 2) */
const PRODUCTS = [
  {
    id: 1,
    sku: "CS-1001",
    name: "Air Retro 1 Mid 'Light Smoke Grey'",
    category: "sepatu",
    type: "shoe",
    gender: "MEN",
    price: 1589000,
    oldPrice: 2299000,
    sale: true,
    isNew: true,
    image: "images/products/shoe-04.jpg",
    description: "Upper kulit abu-abu bersih dengan detail swoosh hitam kontras dan kerah empuk untuk dukungan pergelangan kaki.",
  },
  {
    id: 2,
    sku: "CS-1002",
    name: "Air Retro 1 High 'Fearless Pack'",
    category: "sepatu",
    type: "shoe",
    gender: "MEN",
    price: 2149000,
    oldPrice: 3199000,
    sale: true,
    isNew: true,
    image: "images/products/shoe-08.jpg",
    description: "Perpaduan warna merah klasik dan biru muda dalam konstruksi kulit mengkilap edisi kolektor lengkap dengan box original.",
  },
  {
    id: 3,
    sku: "CS-1003",
    name: "Free RN Motion Knit 'Crimson'",
    category: "sepatu",
    type: "shoe",
    gender: "MEN",
    price: 949000,
    oldPrice: 1899000,
    sale: true,
    isNew: false,
    image: "images/products/shoe-01.jpg",
    description: "Upper rajut ringan bernapas dengan bantalan responsif untuk sesi latihan kecepatan, agility, maupun lari harian.",
  },
  {
    id: 4,
    sku: "CS-1004",
    name: "Court Classic Low 'Triple White'",
    category: "sepatu",
    type: "shoe",
    gender: "WOMEN",
    price: 799000,
    oldPrice: 1399000,
    sale: true,
    isNew: false,
    image: "images/products/shoe-03.jpg",
    description: "Sepatu court serbaguna berbahan kulit sintetis halus dengan perforasi samping yang mudah dipadukan dengan outfit apa pun.",
  },
  {
    id: 5,
    sku: "CS-1005",
    name: "Air Runner 90 'Cobalt Blue'",
    category: "sepatu",
    type: "shoe",
    gender: "UNISEX",
    price: 1129000,
    oldPrice: 1999000,
    sale: true,
    isNew: false,
    image: "images/products/shoe-02.jpg",
    description: "Unit bantalan udara terlihat pada tumit dipadukan warna biru kobalt mencolok untuk kenyamanan sepanjang hari.",
  },
  {
    id: 6,
    sku: "CS-1006",
    name: "Dunk Low Retro 'Black White'",
    category: "sepatu",
    type: "shoe",
    gender: "MEN",
    price: 1549000,
    oldPrice: 1799000,
    sale: false,
    isNew: true,
    image: "images/products/shoe-05.jpg",
    description: "Siluet low-top monokrom hitam-putih paling ikonik dengan outsole karet solid dan kenyamanan harian yang awet.",
  },
  {
    id: 7,
    sku: "CS-1007",
    name: "Air Retro 1 Low 'Varsity Red'",
    category: "sepatu",
    type: "shoe",
    gender: "MEN",
    price: 1299000,
    oldPrice: 2199000,
    sale: true,
    isNew: false,
    image: "images/products/shoe-06.jpg",
    description: "Detail kulit bertekstur merah-hitam dengan jahitan rapi dan traksi klasik yang terinspirasi lapangan basket era 80-an.",
  },
  {
    id: 8,
    sku: "CS-1008",
    name: "Tempo Trainer Knit 'Ice Silver'",
    category: "sepatu",
    type: "shoe",
    gender: "WOMEN",
    price: 899000,
    oldPrice: 1499000,
    sale: true,
    isNew: false,
    image: "images/products/shoe-07.jpg",
    description: "Sepatu latihan berprofil ringan dengan dukungan lengkung stabil untuk pemanasan, conditioning, dan mobilitas tinggi.",
  },
  {
    id: 9,
    sku: "CS-2001",
    name: "Indoor Game Ball Pebble Size 7",
    category: "bola",
    type: "ball",
    gender: "UNISEX",
    price: 649000,
    oldPrice: 799000,
    sale: true,
    isNew: true,
    image: "images/products/ball-01.jpg",
    description: "Bola pertandingan ukuran resmi 7 berbahan kulit komposit bertekstur dalam untuk kontrol dribble dan akurasi tembakan optimal.",
  },
  {
    id: 10,
    sku: "CS-2002",
    name: "Classic Street Basketball Size 7",
    category: "bola",
    type: "ball",
    gender: "UNISEX",
    price: 429000,
    oldPrice: 0,
    sale: false,
    isNew: true,
    image: "images/products/ball-02.jpg",
    description: "Daya tahan ekstra untuk lapangan aspal maupun semen outdoor dengan alur grip tegas dan pantulan konsisten.",
  },
  {
    id: 11,
    sku: "CS-3001",
    name: "Junior Court Tracksuit Set 'Black'",
    category: "apparel",
    type: "apparel",
    gender: "KIDS",
    price: 699000,
    oldPrice: 0,
    sale: false,
    isNew: true,
    image: "images/products/jersey-01.jpg",
    imgPos: "center 12%",
    description: "Setelan jaket dan celana olahraga anak berbahan fleece ringan yang hangat namun tetap bebas bergerak.",
  },
  {
    id: 12,
    sku: "CS-4001",
    name: "Minimalist Court Backpack 28L",
    category: "tas",
    type: "bag",
    gender: "UNISEX",
    price: 789000,
    oldPrice: 0,
    sale: false,
    isNew: true,
    image: "images/products/bag-01.jpg",
    description: "Tas punggung harian dengan kompartemen laptop 16 inci, saku sepatu terpisah, dan bahan kanvas tahan percikan air.",
  },
  {
    id: 13,
    sku: "CS-5001",
    name: "Insulated Steel Bottle 750ml 'Sage'",
    category: "aksesoris",
    type: "bottle",
    gender: "UNISEX",
    price: 279000,
    oldPrice: 399000,
    sale: true,
    isNew: false,
    image: "images/products/bottle-01.jpg",
    description: "Botol minum stainless dinding ganda bebas BPA yang menjaga air tetap dingin hingga 24 jam selama sesi latihan.",
  },
];

const SIZES = {
  shoe: ["38", "39", "40", "41", "42", "43", "44", "45"],
  apparel: ["4T", "6T", "8T", "10T", "12T"],
  ball: ["Size 7"],
  bag: ["28L"],
  bottle: ["750ml"],
  default: ["All Size"],
};

const FEATURES = [
  {
    icon: "shield",
    title: "100% Original",
    desc: "Seluruh koleksi terkurasi dengan garansi uang kembali penuh.",
  },
  {
    icon: "truck",
    title: "Gratis Ongkir",
    desc: "Pengiriman berasuransi gratis ke seluruh kota di Indonesia.",
  },
  {
    icon: "refresh",
    title: "Tukar Ukuran 7 Hari",
    desc: "Salah pilih ukuran? Ajukan penukaran mudah tanpa biaya tambahan.",
  },
  {
    icon: "creditCard",
    title: "Pembayaran Fleksibel",
    desc: "Mendukung transfer bank, QRIS, GoPay, dan OVO.",
  },
];

const HELP_PAGES = {
  "cara-pesan": {
    title: "Cara Pemesanan",
    subtitle: "Proses belanja cepat dan langsung terhubung ke admin.",
    html: `
      <ol>
        <li>Pilih produk yang diinginkan dari halaman Sale atau Katalog.</li>
        <li>Klik produk untuk membuka detail, tentukan ukuran, lalu tekan <strong>Tambah ke Keranjang</strong>.</li>
        <li>Buka ikon keranjang di kanan atas untuk mengecek item dan promo diskon otomatis.</li>
        <li>Tekan <strong>Lanjut ke Checkout</strong> dan lengkapi nama, nomor WhatsApp, serta alamat pengiriman.</li>
        <li>Pesan akan disusun otomatis ke WhatsApp admin untuk konfirmasi stok dan pembayaran.</li>
      </ol>
      <h4>Promo Bundling Sale</h4>
      <p>Pembelian minimal 2 item berlabel Sale otomatis mendapatkan ekstra diskon 20% khusus untuk item Sale tersebut.</p>
    `,
  },
  "panduan-ukuran": {
    title: "Panduan Ukuran",
    subtitle: "Ukur panjang telapak kaki dari tumit hingga ujung jari terpanjang.",
    html: `
      <p>Jika Anda berada di antara dua ukuran atau memiliki kaki cenderung lebar, kami sarankan naik 0.5 hingga 1 ukuran untuk kenyamanan saat bermain.</p>
      <div class="size-table-wrap">
        <table class="size-table">
          <thead>
            <tr><th>EU</th><th>US Men</th><th>UK</th><th>CM</th></tr>
          </thead>
          <tbody>
            <tr><td>38</td><td>5.5</td><td>5</td><td>24.0</td></tr>
            <tr><td>39</td><td>6.5</td><td>6</td><td>24.5</td></tr>
            <tr><td>40</td><td>7</td><td>6</td><td>25.0</td></tr>
            <tr><td>41</td><td>8</td><td>7</td><td>26.0</td></tr>
            <tr><td>42</td><td>8.5</td><td>7.5</td><td>26.5</td></tr>
            <tr><td>43</td><td>9.5</td><td>8.5</td><td>27.5</td></tr>
            <tr><td>44</td><td>10</td><td>9</td><td>28.0</td></tr>
            <tr><td>45</td><td>11</td><td>10</td><td>29.0</td></tr>
          </tbody>
        </table>
      </div>
    `,
  },
  pengiriman: {
    title: "Pengiriman",
    subtitle: "Gratis ongkir ke seluruh wilayah Indonesia.",
    html: `
      <h4>Jadwal Proses</h4>
      <p>Pesanan yang dikonfirmasi sebelum pukul 15.00 WIB akan diproses dan dikirim di hari yang sama (kecuali hari libur nasional).</p>
      <h4>Estimasi Tiba</h4>
      <ul>
        <li>Jabodetabek: 1 - 2 hari kerja</li>
        <li>Pulau Jawa &amp; Bali: 2 - 4 hari kerja</li>
        <li>Luar Pulau Jawa: 3 - 6 hari kerja</li>
      </ul>
      <p>Setiap paket dilengkapi bubble wrap dan double box khusus sepatu agar kondisi kemasan tetap aman.</p>
    `,
  },
  pengembalian: {
    title: "Pengembalian & Tukar Ukuran",
    subtitle: "Tenang berbelanja dengan garansi tukar ukuran 7 hari.",
    html: `
      <h4>Syarat Penukaran</h4>
      <ul>
        <li>Pengajuan dilakukan maksimal 7 hari sejak paket diterima.</li>
        <li>Produk belum pernah dipakai di luar ruangan dan masih lengkap dengan tag serta box asli.</li>
        <li>Sertakan video unboxing apabila terdapat kendala produk atau kesalahan pengiriman.</li>
      </ul>
      <p>Hubungi admin melalui WhatsApp dengan mencantumkan kode SKU dan foto produk untuk memulai proses penukaran.</p>
    `,
  },
  faq: {
    title: "Pertanyaan Umum",
    subtitle: "Jawaban cepat untuk hal yang paling sering ditanyakan.",
    html: `
      <h4>Apakah semua produk dijamin original?</h4>
      <p>Ya, seluruh produk melewati tahap pengecekan kualitas sebelum dikirim dan dilindungi garansi uang kembali penuh.</p>
      <h4>Apakah promo Beli 2 Ekstra 20% berlaku otomatis?</h4>
      <p>Ya, sistem keranjang akan langsung memotong 20% dari subtotal item Sale begitu terdapat minimal 2 item Sale di keranjang.</p>
      <h4>Bisakah memesan ukuran yang tidak tercantum?</h4>
      <p>Silakan hubungi admin via WhatsApp untuk mengecek ketersediaan pre-order atau restock terdekat.</p>
    `,
  },
};

/* ---------- Data Helpers ---------- */
window.CS = window.CS || {};
window.CS.findProduct = function (id) {
  return PRODUCTS.find((p) => p.id === id) || null;
};
window.CS.discountPct = function (p) {
  if (!p || !p.oldPrice || p.oldPrice <= p.price) return 0;
  return Math.round((1 - p.price / p.oldPrice) * 100);
};
window.CS.catName = function (id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
};
