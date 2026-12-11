# Jelajah Lampung – Portal Wisata dan Kuliner Daerah

Jelajah Lampung merupakan website informasi yang menyajikan berbagai destinasi wisata dan kuliner khas Provinsi Lampung. Proyek ini dikembangkan sebagai tugas akhir mata kuliah Desain Web (Studi Kasus 3) menggunakan HTML5, CSS3, dan JavaScript tanpa framework.

Website ini bertujuan memudahkan pengguna mengenal potensi wisata dan kuliner Lampung melalui informasi yang terstruktur, fitur pencarian, serta tampilan yang responsif.

## 1. Tujuan Pengembangan

- Memperkenalkan destinasi wisata unggulan di Lampung.
- Menyajikan informasi makanan dan minuman khas Lampung.
- Memudahkan pencarian informasi berdasarkan kategori dan daerah.
- Menggabungkan informasi wisata dan kuliner dalam satu platform digital.

## 2. Fitur Website

### Beranda
- Menampilkan informasi utama wisata dan kuliner.
- Menyajikan cerita dan informasi pilihan.
- Menyediakan navigasi ke halaman lainnya.

### Wisata
- Menampilkan daftar destinasi wisata Lampung.
- Menyediakan deskripsi dan foto destinasi.
- Memiliki fitur pencarian dan filter kategori serta daerah.

### Kuliner
- Menampilkan makanan dan minuman khas Lampung.
- Menyediakan informasi dan deskripsi kuliner.
- Memiliki fitur pencarian dan filter kategori.

### Peta
- Menampilkan peta skematis wilayah Lampung.
- Menyediakan tiga rekomendasi rute perjalanan.
- Memiliki fitur penyimpanan rencana perjalanan menggunakan LocalStorage.

### Detail Artikel
- Menampilkan informasi lengkap wisata dan kuliner.
- Menyediakan fakta singkat, tips, dan kutipan.
- Memiliki galeri foto dengan fitur Lightbox.

### Formulir Usulan
- Menyediakan formulir pengiriman usulan informasi.
- Memiliki validasi formulir.
- Mendukung navigasi menggunakan keyboard.

## 3. Teknologi yang Digunakan

| Teknologi | Fungsi |
|---|---|
| HTML5 | Membuat struktur halaman website. |
| CSS3 | Mengatur desain, warna, dan tata letak. |
| JavaScript | Mengatur interaksi dan fungsi website. |
| LocalStorage | Menyimpan rencana perjalanan pengguna. |
| Google Fonts | Mendukung tampilan tipografi. |

## 4. Struktur Proyek

```text
jelajah-lampung/
├── index.html
├── wisata.html
├── kuliner.html
├── peta.html
├── tentang.html
├── detail.html
├── css/
│   └── style.css
└── js/
    ├── app.js
    └── data.js
```

## 5. Cara Menjalankan Website

1. Unduh atau clone repository proyek.
2. Buka folder `jelajah-lampung`.
3. Jalankan file `index.html` menggunakan browser.
4. Website dapat digunakan untuk mengakses informasi wisata dan kuliner Lampung.

Catatan: Koneksi internet diperlukan untuk memuat Google Fonts dan foto dari sumber eksternal.

## 6. Pengelolaan Konten

Seluruh data wisata dan kuliner dikelola melalui file `js/data.js`.

Untuk menambahkan foto pada suatu item, gunakan properti berikut:

```javascript
foto: 'img/nama.jpg'
```

Pastikan alamat gambar sesuai dengan lokasi file atau URL gambar yang digunakan.

## 7. Keunggulan Website

- Informasi wisata dan kuliner tersedia dalam satu website.
- Tampilan responsif dan mudah digunakan.
- Fitur pencarian dan filter informasi.
- Peta skematis dan rekomendasi perjalanan.
- Penyimpanan rencana perjalanan menggunakan LocalStorage.
- Dibangun tanpa framework tambahan.

## 8. Anggota Kelompok

1. Khoiria Ulfa – 2025606601009
2. Pipin Suryana – 2025606601019
3. Daffa Saputra – 2025606601027
4. Silmi Mutiara – 2025606601007
5. Yura Prabowo – 2025606601041

## 9. Penutup

Jelajah Lampung merupakan media informasi digital yang dikembangkan untuk memperkenalkan potensi wisata dan kuliner daerah Lampung. Proyek ini juga menjadi penerapan pembelajaran HTML5, CSS3, dan JavaScript dalam membangun website yang informatif, interaktif, dan responsif.
