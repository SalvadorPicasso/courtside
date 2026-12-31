# COURTSIDE: Website Toko Basket

Website toko online statis (HTML + CSS + JavaScript murni) dengan layout yang terinspirasi dari hoopsindonesia.co.id.
Tidak perlu install apa pun: cukup buka `index.html` di browser.

## Fitur
- Banner slider otomatis (bisa digeser di HP)
- Kartu kategori, 3 banner promo
- Flash sale dengan hitung mundur + tombol "Muat produk lainnya"
- New Arrival dengan filter kategori
- Pencarian produk
- Popup detail produk + pilih ukuran
- Keranjang belanja (tersimpan di browser) + promo "Beli 2 diskon ekstra 20%"
- **Checkout via WhatsApp** (pesanan otomatis jadi pesan WA)
- Wishlist, tombol WhatsApp melayang, responsif untuk HP

## Cara mengganti isi
Semua isi ada di **`js/data.js`**:
| Bagian | Yang diubah |
|---|---|
| `STORE` | Nama toko, **nomor WhatsApp** (format `628xxx`), email, alamat, sosmed |
| `SLIDES` | Banner besar di bagian atas |
| `CATEGORIES` | Kategori produk |
| `PROMOS` | 3 banner promo |
| `PRODUCTS` | Daftar produk (nama, harga, harga coret, kategori, dll.) |

### Memakai foto produk asli
1. Simpan foto di folder `images/` (misal `images/sepatu-1.jpg`), sebaiknya dengan background putih/transparan.
2. Tambahkan `image: "images/sepatu-1.jpg"` pada produk di `data.js`.
   Jika `image` kosong, ilustrasi otomatis yang ditampilkan.

## Online-kan gratis
Upload seluruh folder ini ke **Netlify Drop** (app.netlify.com/drop), **Vercel**, atau **GitHub Pages**.

> Catatan: gunakan logo, foto, dan teks milik Anda sendiri. Jangan memakai aset milik Hoops Indonesia
> (logo, foto produk, banner) tanpa izin.
