# id：Google Play の文（案、2026-12-26、D-193、QCalc実装2）

| 欄 | 文 | 文字数 |
|---|---|---|
| アプリ名（今のまま） | QCalc - Kalkulator Ilmiah | 25 / 30 |
| 短い説明 A | Kalkulator ilmiah dengan langkah: pecahan, persamaan, grafik, satuan. Offline | 77 / 80 |
| 短い説明 B | Kalkulator ilmiah untuk sekolah, kerja, dan rumah: pecahan eksak, grafik, satuan | 80 / 80 |
| 説明 | 下 | 3993 / 4000 |

## 説明

```
QCalc adalah kalkulator ilmiah untuk belajar, bekerja, dan hitungan sehari-hari. QCalc menyelesaikan pecahan, persamaan, turunan, dan integral lengkap dengan langkahnya, menggambar grafik, serta mengonversi satuan dan mata uang. Perhitungan berjalan tanpa internet, dan tidak ada iklan.

■ Untuk sekolah dan kuliah
• Pecahan eksak: 1/3 + 1/4 = 7/12, dengan langkah pengerjaannya
• Akar dan trigonometri tanpa pembulatan: √8 + √18 = 5√2, sin 30° = 1/2
• Persamaan: x² − 5x + 6 = 0 menghasilkan x = 2 dan x = 3
• Turunan dan integral: turunan x³ adalah 3x²; integral x² dari 0 sampai 3 adalah 9
• 46 rumus fisika dan latihan soal dalam tiga tingkat, dengan petunjuk
Cocok untuk siswa SMP, SMA, SMK, dan mahasiswa yang ingin memeriksa PR matematika atau fisika dan memahami setiap langkah.

■ Untuk pekerjaan
• Tambah margin atau pajak: 85000 + 10% = 93500. Setiap hasil mendapat nomor: ketik #1 × 12 untuk melanjutkan dari hasil pertama
• Isi tangki berdiameter 1,2 m dan tinggi 1,5 m: ≈ 1696,46 L
• Jam kerja, pinjaman dengan tabel angsuran, titik impas, dan statistik dengan regresi
• Jika satu baris riwayat diperbaiki, baris yang memakainya dihitung ulang

■ Untuk sehari-hari
• Diskon: 80000 − 25% = 60000
• Bagi tagihan, bandingkan harga satuan, hitung tanggal, umur, dan tabungan
• Konversi satuan: 27 inci adalah 68,58 cm; 60 mph adalah 96,56064 km/jam
• Konversi mata uang: rupiah, dolar, ringgit, euro, dan banyak lagi
• Mode Sederhana dengan dua puluh tombol besar saja

■ Yang bisa dilakukan
• Pangkat, akar, logaritma, trigonometri dalam derajat atau radian, faktorial, dan bilangan kompleks
• Aljabar dan kalkulus: sistem persamaan, limit, jumlah deret, persamaan diferensial, matriks hingga 30 × 30, determinan, dan vektor
• Grafik fungsi 2D: titik nol, garis singgung, maksimum dan minimum, serta luas di bawah kurva
• Geometri: luas, volume, dan berat bangun, dengan gambar dan rumus
• Riwayat seperti spreadsheet: cari, sematkan, beri catatan, dan jumlahkan baris
• Informatika dengan langkah: biner dan heksadesimal, tabel kebenaran, peta Karnaugh, subnet IPv4 dan IPv6, ekspresi reguler, dan lainnya, dalam 27 alat
• Ukur jarak dan tinggi dengan kamera (AR, di ponsel dengan ARCore)
• Presisi hingga 1000 digit, tema terang atau gelap, dan widget
• Aplikasi dan panduan dalam 10 bahasa

■ QCalc Pro
Satu kali pembelian menambah: grafik 3D, gambar dan model CAD (DXF, SVG, STL, OBJ, PLY, STEP, dan IGES), lebih dari 1000 digit, RPN, tema warna, ekspor riwayat, tabel CSV, catatan perhitungan tambahan dan mode tabelnya, kurva regresi, margin dan ukuran posisi saham, rumus fisika Anda sendiri, lembar latihan untuk dicetak, tutup tangki, benda dari profil, file STL, GIF animasi, pengukuran AR lantai dan kotak, lebih dari 10 baris sekaligus dalam perhitungan TI praktis, dan fitur Pro versi berikutnya. Grafik 3D dan alat CAD bisa dicoba sekali. Tidak ada langganan; semua yang lain gratis.

■ Privasi
QCalc tidak mengumpulkan data dan tidak mengirim apa pun ke pengembang. Internet hanya dipakai untuk memperbarui kurs; pembelian QCalc Pro ditangani Google Play. Hanya saat Anda memakai pengukuran AR, Layanan Google Play untuk AR memproses data menurut Kebijakan Privasi Google.

■ Sumber terbuka
QCalc adalah perangkat lunak bebas di bawah GNU GPL versi 2 atau yang lebih baru. Kode sumber: https://github.com/HiroshiTsu/qcalc
QCalc menghitung dengan libqalculate, mesin Qalculate! buatan Hanna Knutsson dan lainnya (https://qalculate.github.io/); sebagian perhitungan simbolik memakai Giac (GNU GPL 3 atau yang lebih baru). QCalc bukan aplikasi resmi Qalculate!, dan pembuatnya tidak terkait dengan para pengembangnya. File STEP dan IGES dibaca dengan occt-import-js dan Open CASCADE Technology (GNU LGPL 2.1). Lihat “Lisensi sumber terbuka” di aplikasi.

■ Persyaratan
Android 7.0 atau yang lebih baru, ARM 64-bit (arm64).

Hasil hanya untuk acuan: jangan dipakai untuk perdagangan, sertifikasi, desain, konstruksi, atau pajak. Periksa hasil penting dengan metode resmi.
```

## 短い説明

案 A（D-195 で決定）：「途中の式つきの関数電卓：分数、方程式、グラフ、単位。オフライン」。

## 検索の言葉

kalkulator ilmiah、langkah、pecahan、persamaan、turunan、integral、grafik、konversi satuan / mata uang、PR matematika、SMP / SMA / SMK。

## 日本語訳（元の文と違う所）

構成と意味は es-419 と同じ。税率は品物で実質の率が違うので「利幅や税を足す：85000 + 10% = 93500」。割引 80000 − 25% = 60000、通貨はルピアから。
Pro・プライバシー・オープンソース・必要な端末・注意の文は、どの言語も同じ意味。

## 例の答え（2.3.0、730dbd4f に打った）

| 打った式 | 画面の答え |
|---|---|
| `1/3 + 1/4` | ✓ #1 dicatat = 12 7  sama dengan 7 per 12 ≈ 0,583 333 333 333 333 |
| `sqrt(8) + sqrt(18)` | #2 =5× 2  sama dengan 5 kali akar kuadrat dari 2 ≈ 7,071 067 811 865 48 |
| `sin(30°)` | #3 = 2 1  =0,5 sama dengan 1 per 2 sama dengan 0,5 |
| `solve(x^2 - 5x + 6 = 0)` | #4 = [3 2] |
| `diff(x^3)` | #5 =3x 2 sama dengan 3 x kuadrat |
| `integrate(x^2; 0; 3)` | #6 = 9 |
| `85000 + 10%` | #7 = 93.500 |
| `80000 - 25%` | #8 = 60.000 |
| `27 in to cm` | #9 = 68,58 cm panjang · SI: 0,6858 m |
| `pi × (0,6 m)^2 × 1,5 m to L` | #10 ≈ 1696,460 032 938 49 L volume · SI: ≈ 1,696 460 033 m³ |
| `60 mph to km/h` | #11 = 96,560 64 km/h kecepatan · SI: 26,8224 m/s |
| `#1 × 12` | #12 = 7 |
