PAKET NAVBAR & FOOTER GLOBAL — BOOTSTRAP
========================================

ISI FOLDER
- components/navbar.html : satu sumber navbar untuk semua halaman
- components/footer.html : satu sumber footer untuk semua halaman
- css/global.css         : warna, font, ukuran dan responsif navbar/footer
- js/global.js           : memuat navbar/footer menggunakan fetch()
- index.html             : contoh halaman utama di root proyek
- pages/profil.html      : contoh halaman di dalam folder pages

CARA MEMASANG KE PROYEK KELOMPOK
1. Salin folder components, css, dan js ke folder utama proyek.
2. Salin isi contoh index.html ke index.html milik Arya (sesuaikan kontennya).
3. Untuk setiap halaman di folder pages/, gunakan pola contoh pages/profil.html.
4. Jalankan proyek menggunakan VS Code Live Server. Jangan buka HTML melalui file://,
   karena fetch() tidak dapat memuat file komponen dengan benar dari file://.

PENTING UNTUK PATH
- Halaman di root: <html lang="id" data-root="./">
  CSS: css/global.css
  JS : js/global.js
- Halaman di folder pages/: <html lang="id" data-root="../">
  CSS: ../css/global.css
  JS : ../js/global.js

  Masing-masing halaman wajib memiliki:
  <div id="global-navbar"></div> di awal body
  <div id="global-footer"></div> di akhir konten body
  atribut data-page pada body: index/profil/berita/galeri/kelulusan/kontak

PENGATURAN IDENTITAS SEKOLAH
- Cari dan ganti teks NAMA SEKOLAH pada components/navbar.html dan footer.html.
- Ganti alamat, email, telepon, dan tautan media sosial pada components/footer.html.
- Ganti tautan eksternal yang tidak relevan dengan sekolah kalian.
- Simpan logo sekolah pada aset proyek bila ingin mengganti ikon topi wisuda.

WARNA DAN FONT
- Biru utama: #041e42
- Putih: #ffffff
- Teks utama: #17212f
- Font: Poppins (dimuat dari Google Fonts), dengan fallback Segoe UI/Arial.

CATATAN KEMIRIPAN REFERENSI
Struktur footer mengikuti pola empat kolom (deskripsi sekolah, Pintasan, Tautan, Kontak)
dan gaya visual putih/navy yang diminta. Nama font asli situs referensi tidak dapat diverifikasi
dari teks halaman yang tersedia; Poppins digunakan sebagai pendekatan visual, bukan klaim
bahwa font tersebut identik dengan situs referensi.

BOOTSTRAP
Paket memakai Bootstrap 5.3.9 CDN. CDN dan Google Fonts memerlukan internet. Jika harus
berjalan offline, unduh file Bootstrap CSS, JS bundle, Bootstrap Icons, dan font lalu simpan
secara lokal; setelah itu ubah alamat CDN menjadi path lokal.
