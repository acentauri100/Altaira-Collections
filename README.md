# Altaira Collection · Studio Batik

Fase I, versi 1.0.0. Editor vektor berbahasa Indonesia untuk merancang motif di PC. Aplikasi dan katalog bawaan berjalan sepenuhnya di peramban.

## Cara membuka

Ekstrak ZIP, lalu klik dua kali **index.html** dengan Google Chrome atau Microsoft Edge versi desktop. Tidak perlu memasang paket, membuat akun, menyambung ke internet, atau menjalankan server. Salinan HTML tunggal berisi seluruh fungsi yang sama. Gunakan satu lokasi dan profil peramban tetap untuk pekerjaan sehari-hari.

## Mencoba desain pertama

1. Saat pertama dibuka, editor menampilkan Cakra Saturnus. Tekan **T** untuk melihat tumpuan dan **G** untuk kisi. Tekan **R** untuk melihat sambungan 3 × 3, lalu tekan lagi untuk kembali.
2. Buka **Berkas → Lembar baru**. Misalnya, pilih 20 × 20 cm dan latar putih. Gunakan **Tumpuan pola** di sisi kanan. Untuk menambahkan tumpuan sendiri, gunakan **A**. Geser titik untuk memindahkannya atau klik dua kali untuk menghapusnya. Magnet mengikuti kisi atau tumpuan yang terlihat. Tahan Alt untuk melepas lekatan sementara.
3. Pilih **Pena Bézier (P)**. Buat sebuah kelopak dengan empat titik. Klik sisi kiri, tarik titik atas ke kanan, klik sisi kanan, lalu tarik titik bawah ke kiri. Klik titik awal untuk menutup bentuk. Untuk kurva terbuka, tekan Enter.
4. Tekan **N**, pilih jalur dan geser salah satu titik. Tarik tuas untuk memperbaiki lengkungan, atau tahan Alt untuk menggerakkan satu tuas saja. Klik dua kali pada garis untuk menambah titik. Pilih tombol **Haluskan titik** untuk memberi tuas pada titik sudut.
5. Tekan **V** dan pilih kelopak. Klik warna pada palet untuk isian atau Shift+klik untuk garis. Di **Properti objek**, atur posisi pusat X dan Y serta lebar dan tinggi dalam cm. Ketebalan garis menggunakan mm. Putar dengan menarik titik di atas kotak seleksi atau melalui tombol Putar.
6. Klik **Simpan ke katalog**, beri nama, lalu buka **Milik saya**. Seret motif itu ke titik tumpu lembar berikutnya. Setiap penempatan berupa salinan mandiri. Pilih beberapa objek dengan Shift+klik untuk menyimpan satu komposisi sebagai motif baru.
7. Klik **Simpan** atau **Ctrl+S** untuk mengunduh proyek beserta katalog pribadi. Gunakan **Berkas → Buka proyek** untuk memulihkannya. Gunakan **Ekspor SVG** untuk gambar cetak.

## Alat dan pintasan

| Tombol | Fungsi |
| --- | --- |
| V, N | Pemilihan objek dan pengubahan titik |
| P, B, L | Pena Bézier, pensil bebas, garis |
| F, E, S, C | Persegi panjang, elips, bintang, cecek |
| Shift sambil menggambar | Buat persegi, lingkaran atau garis dengan sudut terbatas |
| A, T, G, M | Titik bebas, tumpuan, kisi, magnet |
| H atau tahan Spasi | Geser kanvas |
| Gulir, 0 | Perbesar di lokasi penunjuk, atau paskan halaman |
| Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+D | Pilih semua yang terbuka, salin, tempel, duplikasi |
| Ctrl+G, Ctrl+Shift+G | Kelompokkan pilihan, pisahkan menjadi jalur individual |
| Panah, Shift+panah | Geser 0,5 mm atau 5 mm |
| Ctrl+Z, Ctrl+Y | Urungkan atau ulangi perubahan pada lembar |
| Ctrl+S, Ctrl+O | Unduh dan buka proyek |
| Esc, ? | Akhiri alat aktif atau buka panduan |

Pada layar sempit, gunakan ikon panel kiri dan kanan. Gulir panel Properti untuk melihat seluruh kontrol. Sentuhkan penunjuk ke ikon untuk membaca nama perintah.

## Menyusun motif

- Pilih objek melalui panel Lapisan bila bentuknya kecil atau tertutupi. Buka kunci lapisan Sulur dan isen untuk menyunting contoh. Kunci kembali bila sudah selesai.
- Tekan Esc untuk kembali ke lembar. Ubah **Simetri gambar** menjadi cermin atau radial 4, 6, 8, atau 12 arah sebelum menggambar. Salinan mengitari pusat lembar dan dapat diedit terpisah setelah gambar selesai.
- Pilih dua bentuk tertutup, masing-masing satu jalur, untuk **Satukan**, **Potong**, atau **Irisan**. Pada operasi potong, bentuk atas melubangi bentuk di bawahnya. Hasil memakai warna bentuk bawah. Kurva yang menjalani operasi ini diubah menjadi rangkaian garis vektor dengan toleransi sekitar 0,025 mm. Bentuk yang bertumpuk rumit atau memotong dirinya sendiri perlu disederhanakan. Simpan salinan sebelum mengoperasikannya.
- Untuk mengubah warna pada seluruh kelompok, klik kotak warna dalam **Warna motif**. Untuk mengubah satu detail, klik ganda pada jalurnya dan gunakan **Isian** atau **Garis**.
- **Ulang 3×3** menampilkan sembilan salinan dari isi halaman yang sama. Saat motif melintasi tepi, gandakan dan geser salinannya sejauh satu lebar atau tinggi halaman agar potongannya tersambung. Periksa hasil dari dua arah.

## Data, ekspor, dan batas versi ini

- Editor menyimpan satu lembar aktif dan katalog pribadi di penyimpanan peramban bila tersedia. Pindah lokasi HTML, berpindah profil, membersihkan data situs atau memakai mode privat dapat membuat data lokal tidak tersedia. Jika kapasitas peramban terlampaui, gunakan Ctrl+S. Simpan salinan proyek terpisah untuk setiap revisi penting. Riwayat undo berlaku selama sesi.
- Berkas **.altaira.json** menyimpan proyek dan katalog. Membuka berkas tersebut menggabungkan motif pribadi dengan katalog setempat. Simetri aktif, pembesaran dan visibilitas panduan adalah pengaturan tampilan sesi.
- Berkas **.svg** hasil ekspor memakai ukuran halaman dalam mm. Hanya lapisan yang tampak dan latar yang disertakan. Kisi, tumpuan dan penanda pilihan tidak ikut dicetak. Gunakan area halaman pada skala 100% untuk uji cetak. Periksa sampel fisik pada bahan yang dipilih sebelum produksi. Warna digital sRGB belum dikalibrasi terhadap tinta atau bahan.
- Impor mendukung SVG geometris sederhana berupa jalur M, L, H, V, C, S, Q, Z, lingkaran, elips, garis, persegi, poligon, grup dan transformasi dasar dengan warna datar. Untuk akurasi, ubah teks, busur, gaya eksternal, efek, mask dan simbol menjadi jalur polos dahulu. Gunakan file proyek untuk membuka ulang lapisan, posisi dan skala. Impor motif menyesuaikan bentuk yang melebihi lembar.
- Aplikasi belum memuat pemetaan pola pakaian atau simulasi busana 3D. Versi ini berfokus pada pembuatan dan penyimpanan motif.

## Kode sumber

- **index.html** adalah hasil rakitan yang dapat dijalankan langsung.
- **src/** memuat logika editor, tata letak, dan ikon. **motif/** memuat delapan SVG dan satu berkas sulur untuk contoh.
- Untuk merakit ulang, jalankan `python build.py` dengan Python 3.9 atau lebih baru di direktori proyek. Proses perakitan hanya memakai pustaka standar.
- Untuk uji pengembang, sediakan Node.js, Playwright dan Chrome. Jalankan `node tests/offline.cjs`. Variabel lingkungan `CHROME_PATH` dapat diarahkan ke Chrome atau Edge. Profil sementara dipakai untuk pengujian. Aplikasi sehari-hari tidak memerlukan alat pengembang ini.
- Ikon menggunakan Lucide. Teks lisensi disertakan di **LICENSE-Lucide.txt** dan di dalam HTML.
