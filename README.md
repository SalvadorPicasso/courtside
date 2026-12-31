# COURTSIDE — Basketball & Sneaker Storefront

Website toko sepatu dan perlengkapan basket modern berbasis HTML, CSS, dan JavaScript modular (tanpa build step). Siap dibuka langsung lewat `index.html` atau di-deploy gratis ke GitHub Pages.

## Fitur Utama
- Desain editorial modern dengan fotografi studio produk (tanpa ilustrasi kartun & tanpa emoji)
- Ikon monokrom SVG yang seragam (`js/icons.js`)
- Hero banner slider otomatis dengan dukungan swipe mobile
- Grid kategori dinamis dengan jumlah produk otomatis
- Flash sale dengan hitung mundur tabular dan promo **Beli 2 Produk Sale Ekstra Diskon 20%**
- Katalog lengkap dengan filter **Kategori**, **Gender**, dan **Urutkan** (Terbaru, Harga, Diskon)
- Pencarian produk real-time
- Popup detail produk dengan pilihan ukuran & **Panduan Ukuran (EU / US / CM)**
- **Wishlist Drawer** & **Cart Drawer** dengan progress bar promo (tersimpan di `localStorage`)
- **Form Checkout** (nama, no. WhatsApp, alamat, metode pembayaran, catatan) yang otomatis menyusun pesan WhatsApp
- Halaman bantuan dalam modal (Cara Pemesanan, Panduan Ukuran, Pengiriman, Pengembalian, FAQ)

## Struktur Folder
```text
├── index.html          # Shell halaman utama
├── favicon.svg         # Ikon tab browser
├── images/             # Foto hero, promo, dan studio produk (.jpg)
│   └── products/
├── css/
│   ├── tokens.css      # Design tokens (warna, font, spacing, radius)
│   ├── base.css        # Reset, tipografi dasar, sistem tombol
│   ├── components.css  # Header, drawer, kartu produk, modal, footer
│   └── sections.css    # Layout section & aturan responsif
└── js/
    ├── data.js         # Data toko, produk, banner, dan halaman bantuan
    ├── icons.js        # Sistem ikon SVG monokrom
    ├── state.js        # State keranjang, wishlist, filter & storage aman
    ├── render.js       # Fungsi render seluruh komponen UI
    └── app.js          # Inisialisasi, event handler, timer & checkout WA
```

## Cara Mengganti Isi Toko
Cukup edit file **`js/data.js`**:
- **`STORE`**: nama toko, tagline, **nomor WhatsApp** (format `628xxx`), email, alamat, jam buka, dan tautan sosial media.
- **`SLIDES`**: foto, judul, dan link banner utama.
- **`CATEGORIES`**: daftar kategori produk.
- **`PROMOS`**: 3 kartu lookbook editorial beserta filter tujuannya.
- **`PRODUCTS`**: daftar produk, harga, harga coret, ukuran/gender, deskripsi, dan path foto di `images/products/`.
- **`HELP_PAGES`**: isi panduan belanja, pengiriman, pengembalian, FAQ, dan tabel ukuran.

## Deploy ke GitHub Pages
Setelah melakukan perubahan, jalankan di folder proyek:
```bash
git add -A
git commit -m "Update katalog"
git push
```
GitHub Pages akan memperbarui website secara otomatis dalam 1–2 menit.
