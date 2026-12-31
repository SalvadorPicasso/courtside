/* =========================================================
   DATA TOKO — EDIT FILE INI UNTUK MENGGANTI ISI WEBSITE
   ---------------------------------------------------------
   - STORE      : nama toko, nomor WhatsApp, kontak, dll.
   - SLIDES     : banner besar di bagian atas
   - CATEGORIES : kartu kategori
   - PROMOS     : 3 banner promo
   - PRODUCTS   : daftar produk
   Gambar produk: isi properti `image` dengan path foto,
   misal "images/sepatu-1.jpg". Jika kosong, ilustrasi
   otomatis akan ditampilkan.
   ========================================================= */

const STORE = {
  name: "COURTSIDE",
  tagline: "Official Basketball Store",
  whatsapp: "6281234567890", // format internasional tanpa + (62...)
  email: "halo@courtside.id",
  address: "Jl. Contoh No. 123, Jakarta",
  hours: "Setiap hari, 10.00 – 21.00 WIB",
  description:
    "Toko sepatu dan perlengkapan basket terlengkap. Produk 100% original, gratis ongkir se-Indonesia, dan bisa dicicil.",
  announcement: [
    "GRATIS ONGKIR SE-INDONESIA",
    "100% PRODUK ORIGINAL",
    "BELI 2 DISKON EKSTRA 20%",
  ],
  saleEndsInHours: 100, // durasi hitung mundur flash sale
  socials: { instagram: "#", tiktok: "#", youtube: "#", facebook: "#" },
};

const SLIDES = [
  {
    eyebrow: "UKURAN PRIA & ANAK TERSEDIA",
    title: "Velocity Pro 1\nHigh OG",
    cta: "SHOP NOW",
    bg: "linear-gradient(135deg,#1e3a8a 0%,#2563eb 55%,#93c5fd 100%)",
    shoe: { upper: "#1d4ed8", accent: "#111827", sole: "#f8fafc" },
    image: "",
  },
  {
    eyebrow: "KOLEKSI TERBARU 2027",
    title: "Run The\nCourt",
    cta: "LIHAT KOLEKSI",
    bg: "linear-gradient(135deg,#7c2d12 0%,#ea580c 55%,#fdba74 100%)",
    shoe: { upper: "#f97316", accent: "#fff7ed", sole: "#1f2937" },
    image: "",
  },
  {
    eyebrow: "END OF SEASON SALE",
    title: "Diskon\nHingga 50%",
    cta: "BELANJA SEKARANG",
    bg: "linear-gradient(135deg,#111827 0%,#374151 60%,#9ca3af 100%)",
    shoe: { upper: "#f9fafb", accent: "#dc2626", sole: "#111827" },
    image: "",
  },
];

const CATEGORIES = [
  { id: "sepatu", name: "Sepatu", icon: "👟", bg: "#111827" },
  { id: "jersey", name: "Jersey", icon: "🎽", bg: "#1e3a8a" },
  { id: "bola", name: "Bola", icon: "🏀", bg: "#c2410c" },
  { id: "aksesoris", name: "Aksesoris", icon: "🧢", bg: "#065f46" },
  { id: "kaoskaki", name: "Kaos Kaki", icon: "🧦", bg: "#6b21a8" },
  { id: "tas", name: "Tas", icon: "🎒", bg: "#9f1239" },
];

const PROMOS = [
  {
    title: "Koleksi Holiday",
    subtitle: "Edisi terbatas akhir tahun",
    bg: "linear-gradient(160deg,#4c1d95,#1e1b4b)",
    shoe: { upper: "#facc15", accent: "#4c1d95", sole: "#111827" },
    image: "",
  },
  {
    title: "Women's Collection",
    subtitle: "Dirancang untuk performa",
    bg: "linear-gradient(160deg,#fbcfe8,#be185d)",
    shoe: { upper: "#fdf2f8", accent: "#be185d", sole: "#831843" },
    image: "",
  },
  {
    title: "Signature Series",
    subtitle: "Pilihan para pemain pro",
    bg: "linear-gradient(160deg,#0f172a,#000)",
    shoe: { upper: "#e5e7eb", accent: "#111827", sole: "#ef4444" },
    image: "",
  },
];

/* type: shoe | ball | jersey | bottle | socks | bag | cap
   gender: MEN | WOMEN | KIDS | UNISEX
   price = harga jual, oldPrice = harga coret (isi untuk produk sale) */
const PRODUCTS = [
  // ---------- SALE ----------
  { id: 1, sku: "CS-1001", name: "Velocity 1 Retro Low OG 'Bred'", category: "sepatu", type: "shoe", gender: "MEN", price: 1244500, oldPrice: 2489000, sale: true, colors: { upper: "#dc2626", accent: "#111827", sole: "#f8fafc" } },
  { id: 2, sku: "CS-1002", name: "Velocity 1 Retro Low OG Kids", category: "sepatu", type: "shoe", gender: "KIDS", price: 599500, oldPrice: 1199000, sale: true, colors: { upper: "#111827", accent: "#dc2626", sole: "#f8fafc" } },
  { id: 3, sku: "CS-1003", name: "Velocity 1 Low OG Toddler", category: "sepatu", type: "shoe", gender: "KIDS", price: 494500, oldPrice: 989000, sale: true, colors: { upper: "#f8fafc", accent: "#dc2626", sole: "#111827" } },
  { id: 4, sku: "CS-1004", name: "Apex Tatum 4 PF 'Pink Fuel'", category: "sepatu", type: "shoe", gender: "MEN", price: 969500, oldPrice: 1939000, sale: true, colors: { upper: "#ec4899", accent: "#a855f7", sole: "#fdf2f8" } },
  { id: 5, sku: "CS-1005", name: "Velocity 1 Retro Low 'Gym Red'", category: "sepatu", type: "shoe", gender: "KIDS", price: 899500, oldPrice: 1799000, sale: true, colors: { upper: "#b91c1c", accent: "#f8fafc", sole: "#111827" } },
  { id: 6, sku: "CS-1006", name: "Women's Velocity 5 Retro 'Sail'", category: "sepatu", type: "shoe", gender: "WOMEN", price: 1584500, oldPrice: 3169000, sale: true, colors: { upper: "#fef3c7", accent: "#7c2d12", sole: "#fef3c7" } },
  { id: 7, sku: "CS-1007", name: "Velocity 11 Retro Low 'Blue'", category: "sepatu", type: "shoe", gender: "KIDS", price: 614500, oldPrice: 1229000, sale: true, colors: { upper: "#f8fafc", accent: "#3b82f6", sole: "#bfdbfe" } },
  { id: 8, sku: "CS-1008", name: "Luka Glide 4 PF 'Mint'", category: "sepatu", type: "shoe", gender: "MEN", price: 1049500, oldPrice: 2099000, sale: true, colors: { upper: "#86efac", accent: "#14532d", sole: "#f0fdf4" } },
  { id: 9, sku: "CS-1009", name: "Apex 40 PF 'Wolf Grey'", category: "sepatu", type: "shoe", gender: "MEN", price: 1584500, oldPrice: 3169000, sale: true, colors: { upper: "#d1d5db", accent: "#1e3a8a", sole: "#f8fafc" } },
  { id: 10, sku: "CS-1010", name: "Jersey City Edition Home", category: "jersey", type: "jersey", gender: "MEN", price: 449500, oldPrice: 899000, sale: true, colors: { upper: "#1d4ed8", accent: "#facc15", sole: "#fff" } },
  { id: 11, sku: "CS-1011", name: "Elite Crew Socks 3-Pack", category: "kaoskaki", type: "socks", gender: "UNISEX", price: 124500, oldPrice: 249000, sale: true, colors: { upper: "#f8fafc", accent: "#111827", sole: "#ef4444" } },
  { id: 12, sku: "CS-1012", name: "Game Ball Official Size 7", category: "bola", type: "ball", gender: "UNISEX", price: 399500, oldPrice: 799000, sale: true, colors: { upper: "#ea580c", accent: "#1f2937", sole: "#fff" } },

  // ---------- NEW ARRIVAL ----------
  { id: 21, sku: "CS-2001", name: "G.T. Cut 4 EP 'Sunrise'", category: "sepatu", type: "shoe", gender: "MEN", price: 3049000, isNew: true, colors: { upper: "#f59e0b", accent: "#111827", sole: "#fde68a" } },
  { id: 22, sku: "CS-2002", name: "Book 2 EP 'Chromaflair'", category: "sepatu", type: "shoe", gender: "MEN", price: 2199000, isNew: true, colors: { upper: "#111827", accent: "#3b82f6", sole: "#1f2937" } },
  { id: 23, sku: "CS-2003", name: "Book 2 x Chevy EP", category: "sepatu", type: "shoe", gender: "MEN", price: 2379000, isNew: true, colors: { upper: "#c08457", accent: "#fef3c7", sole: "#f5f5f4" } },
  { id: 24, sku: "CS-2004", name: "Triangle PF 'Grey'", category: "sepatu", type: "shoe", gender: "MEN", price: 2249000, isNew: true, colors: { upper: "#9ca3af", accent: "#22c55e", sole: "#e5e7eb" } },
  { id: 25, sku: "CS-2005", name: "Air Court 1 Low Kids 'Mamba'", category: "sepatu", type: "shoe", gender: "KIDS", price: 1599000, isNew: true, colors: { upper: "#f8fafc", accent: "#7c3aed", sole: "#f59e0b" } },
  { id: 26, sku: "CS-2006", name: "Big Mouth Bottle 32 oz", category: "aksesoris", type: "bottle", gender: "UNISEX", price: 199000, isNew: true, colors: { upper: "#0ea5e9", accent: "#0c4a6e", sole: "#082f49" } },
  { id: 27, sku: "CS-2007", name: "Recharge Chug Bottle 24 oz", category: "aksesoris", type: "bottle", gender: "UNISEX", price: 949000, isNew: true, colors: { upper: "#111827", accent: "#f8fafc", sole: "#374151" } },
  { id: 28, sku: "CS-2008", name: "Edwards 3 'Polarized'", category: "sepatu", type: "shoe", gender: "MEN", price: 2300000, isNew: true, colors: { upper: "#f8fafc", accent: "#111827", sole: "#e5e7eb" } },
  { id: 29, sku: "CS-2009", name: "LeGacy 23 EP 'Chosen 1s'", category: "sepatu", type: "shoe", gender: "MEN", price: 2849000, isNew: true, colors: { upper: "#facc15", accent: "#1e3a8a", sole: "#fef08a" } },
  { id: 30, sku: "CS-2010", name: "Elite Backpack 32L", category: "tas", type: "bag", gender: "UNISEX", price: 899000, isNew: true, colors: { upper: "#1f2937", accent: "#ef4444", sole: "#111827" } },
  { id: 31, sku: "CS-2011", name: "Pro Shooting Jersey 'Black'", category: "jersey", type: "jersey", gender: "MEN", price: 649000, isNew: true, colors: { upper: "#111827", accent: "#f97316", sole: "#fff" } },
  { id: 32, sku: "CS-2012", name: "Courtside Snapback Cap", category: "aksesoris", type: "cap", gender: "UNISEX", price: 349000, isNew: true, colors: { upper: "#7f1d1d", accent: "#f8fafc", sole: "#111827" } },
  { id: 33, sku: "CS-2013", name: "Women's Sabrina 3 'Ice'", category: "sepatu", type: "shoe", gender: "WOMEN", price: 2099000, isNew: true, colors: { upper: "#e0f2fe", accent: "#0284c7", sole: "#f8fafc" } },
  { id: 34, sku: "CS-2014", name: "Outdoor Ball 'Street'", category: "bola", type: "ball", gender: "UNISEX", price: 499000, isNew: true, colors: { upper: "#b45309", accent: "#111827", sole: "#fff" } },
  { id: 35, sku: "CS-2015", name: "Giannis Immortality 4 'Volt'", category: "sepatu", type: "shoe", gender: "MEN", price: 1299000, isNew: true, colors: { upper: "#111827", accent: "#a3e635", sole: "#365314" } },
];

const SIZES = {
  shoe: ["39", "40", "41", "42", "43", "44", "45"],
  jersey: ["S", "M", "L", "XL", "XXL"],
  socks: ["M", "L"],
  ball: ["Size 7"],
  default: ["All Size"],
};
