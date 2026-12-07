# Naskah Materi Basis Data

## 00:00 – 01:30 | Pembukaan: Benang Merah Materi

"Setiap aplikasi yang kita gunakan sehari-hari—mulai dari media sosial, e-commerce, hingga sistem akademik sekolah—membutuhkan tempat penyimpanan data yang terstruktur agar tidak berantakan. Tempat inilah yang disebut Basis Data (Database).

Dalam 15 menit ke depan, kita akan membedah fondasi utama rekayasa basis data yang terbagi menjadi empat tahapan logis:
- **Bab I**: Memahami wujud fisik dan hierarki data dari bagian terkecil hingga menjadi satu sistem utuh.
- **Bab II**: Merancang cetak biru (blueprint) hubungan antardata menggunakan ERD.
- **Bab III**: Merapikan struktur tabel agar efisien dan bebas duplikasi melalui Normalisasi.
- **Bab IV**: Mengeksekusi rancangan tersebut ke dalam sistem menggunakan perintah bahasa SQL (DDL, DML, dan DCL)."

---

## 01:30 – 05:00 | Bab I: Mengenal Struktur dan Hierarki Basis Data

### A. Konsep Basis Data
Basis data bukan sekadar kumpulan file yang disimpan di dalam satu folder, melainkan kumpulan data yang saling berhubungan secara logis, tersimpan secara terpusat, dan dikelola oleh perangkat lunak bernama DBMS (Database Management System) seperti MySQL, PostgreSQL, atau Oracle. Tanpa DBMS, data hanyalah arsip pasif yang sulit dicari dan rentan rusak.

### B. Hierarki Basis Data (Dari Terkecil ke Terbesar)
Agar komputer dapat membaca data dengan rapi, struktur data disusun dalam enam tingkatan hierarki:
1. **Bit**: Unit data terkecil dalam sistem biner (bernilai 0 atau 1).
2. **Byte (Karakter)**: Kumpulan 8 bit yang membentuk satu karakter huruf, angka, atau simbol (misalnya huruf 'A').
3. **Field (Atribut/Kolom)**: Kumpulan karakter yang memiliki makna tertentu, seperti kolom `NIS`, `Nama_Siswa`, atau `Alamat`.
4. **Record (Tuple/Baris)**: Kumpulan beberapa field yang saling berkaitan dan merepresentasikan satu objek utuh (misalnya satu baris data lengkap milik siswa bernama Budi).
5. **Table (File)**: Kumpulan record sejenis yang disimpan dalam satu kesatuan struktur, misalnya `Tabel_Siswa`.
6. **Database**: Kumpulan berbagai tabel yang saling berelasi untuk membentuk satu sistem informasi utuh, misalnya `Database_Sekolah` (berisi tabel siswa, guru, mata pelajaran, dan nilai).

### C. Tujuan Pengembangan dan Keuntungan Basis Data
Mengapa sistem modern meninggalkan pencatatan manual atau file spreadsheet terpisah?
- **Mengurangi Redundansi Data**: Mencegah penyimpanan data yang sama secara berulang-ulang di banyak tempat.
- **Menjaga Konsistensi & Integritas**: Jika alamat siswa diubah di satu tempat, seluruh bagian sistem otomatis membaca data terbaru.
- **Keamanan (Security) & Isolasi Data**: Hak akses dapat dibatasi; tidak semua pengguna bisa melihat atau mengubah data sensitif.
- **Akses Cepat & Multi-User**: Ribuan pengguna dapat mencari dan memperbarui data secara bersamaan tanpa saling bertabrakan.

---

## 05:00 – 09:00 | Bab II: Mengenal Diagram Hubungan Antarentitas (ERD)

Sebelum membuat tabel di komputer, seorang developer wajib menggambar rancangan visualnya terlebih dahulu menggunakan ERD (Entity Relationship Diagram).

### A. Tiga Komponen Utama ERD
- **Entitas (Entity)**: Objek nyata maupun abstrak yang datanya ingin disimpan. Digambarkan dengan persegi panjang (contoh: `Siswa`, `Mata_Pelajaran`, `Guru`).
- **Atribut (Attribute)**: Karakteristik atau properti yang melekat pada entitas. Digambarkan dengan oval/elips. Atribut unik yang membedakan satu data dengan data lainnya disebut **Primary Key** (digarisbawahi, contoh: `ID_Siswa`).
- **Relasi (Relationship)**: Hubungan logis yang menghubungkan dua entitas atau lebih. Digambarkan dengan belah ketupat (contoh: Siswa mengambil Mata Pelajaran).

### B. Memahami Kardinalitas Relasi
Kardinalitas menentukan jumlah maksimal entitas yang dapat berelasi dengan entitas lainnya. Ada tiga jenis utama:
1. **One-to-One (1:1)**: Satu data di entitas A hanya boleh terhubung dengan maksimal satu data di entitas B.
   - Contoh: Satu `Kepala_Sekolah` hanya memimpin satu `Sekolah`, dan satu `Sekolah` hanya dipimpin oleh satu `Kepala_Sekolah`.
2. **One-to-Many (1:N)**: Satu data di entitas A bisa terhubung dengan banyak data di entitas B, tetapi tidak sebaliknya.
   - Contoh: Satu `Kelas` memiliki banyak `Siswa`, sedangkan setiap `Siswa` hanya terdaftar di satu `Kelas` induk.
3. **Many-to-Many (M:N)**: Banyak data di entitas A dapat terhubung dengan banyak data di entitas B.
   - Contoh: Satu `Siswa` dapat mengambil banyak `Ekstrakurikuler`, dan satu `Ekstrakurikuler` dapat diikuti oleh banyak `Siswa`. *(Catatan: Dalam implementasi database fisik, relasi M:N wajib dipecah menggunakan tabel perantara/junction table).*

### C. Langkah Menggambar ERD
Mulai dengan mengidentifikasi seluruh entitas dari studi kasus → tentukan atribut dan Primary Key tiap entitas → hubungkan entitas dengan kata kerja relasi → tentukan derajat kardinalitasnya.

---

## 09:00 – 12:30 | Bab III: Mengkaji Normalisasi dalam Basis Data

### A. Pengenalan Normalisasi
Setelah ERD terbentuk, struktur tabel perlu diuji menggunakan Normalisasi—yaitu teknik memecah tabel besar yang kompleks menjadi tabel-tabel kecil yang lebih sederhana dan terstruktur.

Tujuannya adalah menghindari tiga jenis **Anomali Data** (kesalahan saat manipulasi data):
- **Insertion Anomaly**: Kesulitan menambahkan data baru karena bergantung pada data lain yang belum ada (misalnya tidak bisa menginput data mata pelajaran baru sebelum ada siswa yang mengambilnya).
- **Update Anomaly**: Ketidakkonsistenan data saat dilakukan perubahan karena data tercatat ganda di beberapa baris.
- **Deletion Anomaly**: Hilangnya informasi penting secara tidak sengaja ketika menghapus satu baris data tertentu.

### B. Bentuk-Bentuk Normalisasi (1NF, 2NF, 3NF)
Dalam praktik pengembangan aplikasi, proses normalisasi umumnya dilakukan hingga tahap ketiga:
1. **1NF (First Normal Form)**: Memastikan tidak ada atribut bernilai ganda (multi-valued) dalam satu sel kolom. Setiap sel harus bersifat atomik (hanya berisi satu nilai tunggal), dan tidak ada grup kolom yang berulang (seperti `Hobi_1`, `Hobi_2`).
2. **2NF (Second Normal Form)**: Tabel sudah memenuhi 1NF, dan seluruh atribut non-kunci harus bergantung sepenuhnya pada Primary Key (tidak ada ketergantungan parsial). Jika ada kolom yang hanya bergantung pada sebagian kunci, kolom tersebut harus dipisah ke tabel baru.
3. **3NF (Third Normal Form)**: Tabel sudah memenuhi 2NF, dan tidak boleh ada ketergantungan transitif—artinya kolom bukan kunci tidak boleh bergantung pada kolom bukan kunci lainnya.
   - Contoh kasus 3NF: Pada tabel transaksi, `Kode_Pos` bergantung pada `Nama_Kota`, bukan langsung pada `ID_Transaksi`. Maka, data wilayah harus dipisah ke tabel tersendiri.

---

## 12:30 – 14:30 | Bab IV: Mengenal Perintah DDL, DML, dan DCL dalam Basis Data

Rancangan ERD dan tabel hasil normalisasi kemudian diimplementasikan ke dalam DBMS menggunakan bahasa standar SQL (Structured Query Language), yang dibagi menjadi tiga kelompok perintah utama:

| Kategori | Kepanjangan | Fungsi Utama | Contoh Perintah SQL |
|---|---|---|---|
| **DDL** | Data Definition Language | Membangun, mengubah, dan menghapus struktur/kerangka database & tabel. | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
| **DML** | Data Manipulation Language | Mengelola isi data di dalam tabel (menambah, membaca, mengubah, menghapus). | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| **DCL** | Data Control Language | Mengatur hak akses dan keamanan pengguna terhadap database. | `GRANT` (memberi izin), `REVOKE` (mencabut izin) |

Analogi sederhana untuk membedakan ketiganya: **DDL** adalah proses membangun gedung dan ruangan (tabel), **DML** adalah aktivitas mengisi, memindahkan, atau mengeluarkan barang di dalam ruangan (data), sedangkan **DCL** adalah satpam yang menentukan siapa saja yang boleh memegang kunci ruangan tersebut.

---

## 14:30 – 15:00 | Penutup

"Sebagai kesimpulan, merancang basis data yang andal tidak bisa langsung melompat ke penulisan kode SQL. Kita harus memulainya dari pemahaman hierarki data (Bab I), memetakan hubungan antardata lewat ERD (Bab II), memastikan struktur tabel bebas duplikasi dan anomali melalui Normalisasi (Bab III), barulah mengeksekusi serta mengamankannya menggunakan DDL, DML, dan DCL (Bab IV). Dengan urutan ini, sistem informasi yang dibangun akan jauh lebih cepat, aman, dan mudah dikembangkan di masa depan."
