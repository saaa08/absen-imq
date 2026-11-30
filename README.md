# Absensi Sekolah — Senin, Selasa, Rabu

Aplikasi absensi sederhana untuk sekolah yang masuk setiap **hari Senin, Selasa, dan Rabu**.
Status kehadiran: **Hadir**, **Izin**, dan **Ghoib** — semuanya bisa diubah manual kapan saja.

Sekolah terbagi menjadi dua kelas: **Manajemen** dan **Keguruan**. Keduanya memakai satu web yang sama, tetapi absensi, rekap, bagikan, cetak, dan CSV bisa dipisah per kelas.

Tidak perlu instalasi, tidak perlu internet. Cukup buka `index.html` di browser.

## Cara membuka

1. Buka folder ini.
2. Klik dua kali **`index.html`** (disarankan Google Chrome atau Microsoft Edge).
3. Nama sekolah di bagian atas bisa langsung diklik dan diganti.

> Bisa juga dipasang seperti aplikasi: di Chrome/Edge buka menu ⋮ → **Cast, save, and share** → **Install page as app** (opsional).

## Cara pakai

### Memilih kelas
Di bawah menu utama ada pilihan **Kelas**: **Semua**, **Manajemen**, atau **Keguruan**.
Pilihan ini berlaku untuk seluruh halaman:
- **Absensi** hanya menampilkan siswa kelas tersebut, termasuk jumlah hadir/izin/ghoib dan tombol "Tandai semua hadir".
- **Data siswa** hanya menampilkan siswa kelas tersebut.
- **Rekap**, **Bagikan**, **Cetak**, dan **CSV** juga mengikuti kelas yang dipilih untuk rincian tabelnya.
- Di tab **Rekap**, kartu persentase **Manajemen**, **Keguruan**, dan **Keseluruhan** selalu tampil bersamaan agar perbandingan antar kelas tetap terlihat.
- Pilihan terakhir diingat browser, jadi saat dibuka lagi tetap di kelas yang sama.

Gunakan **Semua** untuk melihat seluruh siswa sekaligus. Angka kecil di tiap tombol menunjukkan jumlah siswa di kelas tersebut.

### Mengisi absensi
1. Pilih tanggal di tab **Absensi**. Gunakan tombol ← / → untuk pindah antar hari sekolah.
2. Klik **Hadir**, **Izin**, atau **Ghoib** pada baris siswa.
3. Klik tombol status yang sama sekali lagi untuk membatalkan (menjadi *Belum*).
4. Semua perubahan **langsung tersimpan otomatis**.

Jika memilih **Izin**, muncul kolom **Alasan izin** di bawah nama siswa. Tulis alasan (misalnya `sakit` atau `acara keluarga`), lalu klik di luar kolom atau tekan Enter. Alasan tersimpan otomatis. Jika status diubah menjadi Hadir/Ghoib atau dibatalkan, alasan izin ikut dihapus.

Hari selain Senin–Rabu tidak bisa diisi. Kalau memilih tanggal tersebut, akan muncul peringatan dan tombol untuk pindah ke hari sekolah terdekat.

### Mengelola siswa
- Tab **Data siswa** → **+ Tambah siswa** untuk menambah satu siswa.
- Setiap siswa wajib punya kelas **Manajemen** atau **Keguruan**.
- Tombol **Impor daftar Excel** membuka pemilih file; pilih file `.xlsx` (misalnya `Daftar_Nama_Keguruan_dan_Management.xlsx`, berisi 35 siswa Keguruan dan 41 siswa Manajemen). Nama diambil dari kolom **Nama** pada tiap sheet, dan nama sheet menentukan kelas (`Keguruan`, `Management`/`Manajemen`). Siswa yang sudah ada tidak diduplikasi. Daftar bawaan otomatis dimuat sekali saat aplikasi pertama dibuka, dan bisa dimuat lagi lewat tautan **Muat daftar bawaan (76 siswa)** di tab Data siswa.
- Tombol pensil untuk mengedit nama/kelas, tombol tempat sampah untuk menghapus.
- Bagian **Tambah banyak siswa sekaligus**: pilih kelas untuk daftar, lalu tempel nama, satu siswa per baris.
  - Format: `Nama` atau `Nama, Manajemen` (kelas di baris akan menimpa pilihan kelas di atas).
  - Contoh:
    ```
    Ahmad Fauzi
    Siti Aisyah
    Muhammad Rizki, Keguruan
    ```
- Kolom pencarian membantu menemukan siswa saat daftar sudah panjang.
- Siswa lama yang kelasnya bukan Manajemen/Keguruan (misalnya `7A`) tetap disimpan dan muncul di **Semua**, dengan tanda `7A`. Edit siswanya untuk memindahkan ke Manajemen atau Keguruan.

### Memperbaiki nama/kelas atau menghapus siswa
- **Dari tab Absensi:** klik ikon pensil di samping nama siswa. Di dialog yang muncul, ubah nama/kelas lalu **Simpan**, atau klik **Hapus siswa ini**.
- **Dari tab Data siswa:** klik ikon pensil untuk mengubah, atau ikon tempat sampah untuk menghapus satu siswa.
- **Mode hapus (banyak sekaligus):**
  1. Buka tab **Data siswa**, lalu klik **Mode hapus**.
  2. Centang siswa yang salah (bisa juga klik barisnya), atau klik **Pilih semua**.
  3. Klik **Hapus terpilih** dan konfirmasi.
  4. Klik **Batal** untuk keluar dari mode hapus tanpa menghapus apa pun.
- Menghapus siswa juga menghapus seluruh catatan absensinya di semua tanggal.
- Kalau kelas siswa dipindah saat filter kelas lama sedang aktif, siswa tersebut akan pindah ke daftar kelas barunya. Akan muncul pemberitahuan setelah disimpan.

### Melihat rekap
- Tab **Rekap** menampilkan semua hari sekolah dalam satu bulan.
- Bagian **Persentase per kelas** menampilkan kartu **Manajemen**, **Keguruan**, dan **Keseluruhan**. Setiap kartu berisi persentase **Hadir**, **Izin**, dan **Ghoib**, serta jumlah catatan yang sudah terisi.
- Persentase dihitung dari absensi yang sudah diisi. Baris `X dari Y catatan terisi` menunjukkan kelengkapan data bulan itu.
- Klik kartu kelas untuk memfilter tabel rincian di bawahnya; kartu yang aktif diberi garis ungu. Kartu **Keseluruhan** tetap menampilkan rekap gabungan kedua kelas.
- Tabel rincian punya kolom **% Hadir**, **% Izin**, dan **% Ghoib** per siswa, dihitung dari absensi yang sudah diisi untuk siswa tersebut. Arahkan kursor ke angka untuk melihat jumlahnya, misalnya `2 izin dari 8 absensi terisi`. Anak dengan alasan izin diberi titik kecil pada sel tanggal terkait; arahkan kursor ke sel untuk membaca alasannya.
- Klik salah satu sel untuk langsung membuka tanggal tersebut.
- **Unduh CSV** untuk diolah di Excel / Google Sheets. CSV rekap memuat kolom **Hadir %**, **Izin %**, dan **Ghoib %**.
- Tombol **Cetak** pada tab Absensi menghasilkan daftar absensi siap print (dengan kolom **Keterangan** untuk alasan izin dan kolom tanda tangan).

### Membagikan hasil absensi
Tombol **Bagikan** menampilkan pratinjau kartu absensi hari itu untuk kelas yang sedang dipilih. Penerima **hanya melihat kartu/ringkasan tersebut**, bukan tampilan aplikasi asli.

Pilih salah satu:
- **Bagikan…** — membuka menu berbagi bawaan HP/laptop (WhatsApp, Telegram, email, dll.). Bila perangkat mendukung, gambar ikut terlampir.
- **Salin gambar** — gambar disalin ke clipboard, lalu tempel (Ctrl+V) di WhatsApp Web/chat.
- **Unduh gambar** — menyimpan kartu absensi sebagai file PNG.
- **Salin teks** — ringkasan siap tempel, berisi jumlah hadir/izin/ghoib dan daftar nama per status.

Kartu hanya memuat tanggal yang sedang dibuka. Data tanggal lain, tombol pengaturan, dan daftar siswa lengkap tidak ikut terkirim.

### Sinkronisasi PC dan HP (Google Sheets)
Secara bawaan data hanya tersimpan di browser masing-masing perangkat. Supaya absensi di PC langsung terlihat di HP (dan sebaliknya), hubungkan aplikasi ke satu Google Sheet lewat Google Apps Script:

1. Buka [script.google.com](https://script.google.com) → **New project**.
2. Buat Google Sheet baru, lalu dari Sheet pilih **Extensions → Apps Script** (agar script terikat ke Sheet tersebut).
3. Ganti isi `Code.gs` dengan file **`google-apps-script/Code.gs`** yang ada di folder ini.
4. Ubah `SECRET = 'ganti-token-ini'` menjadi kata sandi acak milik Anda. Token ini juga diisi di aplikasi.
5. Jalankan fungsi **`setup`** sekali dari editor Apps Script, lalu izinkan akses.
6. Klik **Deploy → New deployment → Web app**.
   - **Execute as:** Me
   - **Who has access:** **Anyone** — bukan "Anyone with Google account". Aplikasi memanggil Web App tanpa login Google, jadi pilihan lain akan dialihkan ke halaman login dan sinkronisasi gagal.
7. URL `/exec` sudah tertanam sebagai `DEFAULT_SYNC_URL` di `app.js`, jadi kolom URL di aplikasi terisi otomatis. Kalau memakai deployment lain, ganti konstanta tersebut atau tempel URL/ID deployment-nya di dialog.
8. Di aplikasi, klik **Sinkron cloud** di bagian bawah, lalu isi **token** yang sama dengan `SECRET`.
9. Pilih salah satu:
   - **Kirim data perangkat ini ke cloud** — untuk perangkat pertama yang sudah berisi daftar siswa/absensi.
   - **Ambil data dari cloud** — untuk perangkat kedua/HP agar datanya sama dengan cloud (data lokal perangkat itu akan diganti).
10. Klik **Simpan & sinkronkan**.
11. Di HP/perangkat lain, buka aplikasi, klik **Sinkron cloud**, isi token yang **sama**, pilih **Ambil data dari cloud**, lalu simpan.

Jika membuka URL `/exec` di browser malah muncul halaman login Google, akses deployment belum benar: buka **Deploy → Manage deployments**, klik ikon pensil, ubah **Who has access** menjadi **Anyone**, lalu **Deploy**.

Setelah aktif, setiap perubahan (status absensi, alasan izin, tambah/edit/hapus siswa, nama sekolah) dikirim otomatis ke Google Sheet. Di perangkat lain, buka aplikasinya saat online agar data terbaru ditarik. Tombol **Sinkron cloud** bisa dipakai untuk memaksa sinkron; status di footer menunjukkan **Cloud: aktif**, **menunggu**, atau **gagal**.

Catatan sinkronisasi:
- Buka aplikasi lewat alamat yang sama di semua perangkat (misalnya link GitHub Pages). Jika dibuka langsung sebagai file `index.html`, sebagian browser memblokir permintaan ke Google Sheets.
- Konflik pada siswa/tanggal yang sama diselesaikan dengan perubahan terakhir yang berhasil dikirim.
- Jika dua perangkat mengubah data yang sama saat sama-sama offline, perubahan yang dikirim belakangan akan menang.
- **Hapus semua data** juga mengosongkan Google Sheet jika sinkronisasi sedang aktif.
- URL dan token disimpan di browser masing-masing perangkat. Token bukan pengamanan tingkat tinggi (bisa dilihat dari kode halaman), tetapi mencegah orang lain menulis tanpa mengetahui token.
- Jangan mengubah nama sheet `Siswa`, `Absensi`, atau `Meta`; script memakai nama tersebut.

#### Jika muncul "Tidak bisa menghubungi Google Sheets"
Biasanya deployment masih meminta login Google. Cek dengan cepat:
1. Di dialog **Sinkron cloud**, klik **Tes koneksi**. Tab baru akan membuka `.../exec?action=ping&token=...`.
   - Muncul JSON seperti `{"ok":true,...}` → akses publik sudah benar; periksa lagi token dan URL di perangkat itu.
   - Muncul halaman login Google → deployment belum publik.
2. Buka Apps Script → **Deploy → Manage deployments → ikon pensil** pada deployment tersebut.
3. Pastikan **Execute as: Me** dan **Who has access: Anyone**, lalu klik **Deploy**.
4. Pilihan **Anyone with Google account** tetap meminta login, jadi tidak bisa dipakai.
5. Jika **Anyone** sudah dipilih tetapi masih diarahkan ke login, kemungkinan akun Google-nya akun Workspace/kantor/sekolah yang memblokir akses anonim. Deploy ulang dari akun Gmail pribadi.

### Tanggal dan data
- Setiap tanggal punya catatan sendiri. Anda bisa membuka tanggal lampau dan mengeditnya manual.
- Data disimpan di **localStorage browser** pada perangkat ini. Data tidak otomatis pindah ke komputer lain, kecuali sinkronisasi Google Sheets di atas sudah diaktifkan.
- Gunakan **Cadangkan data** (kanan bawah) untuk mengunduh file JSON, dan **Pulihkan** untuk memuatnya kembali. Alasan izin ikut tersimpan di cadangan.
- Jangan gunakan mode Incognito/Private untuk menyimpan data jangka panjang.
- Menghapus data browser / situs akan menghapus data absensi dan pengaturan sinkronisasi di perangkat itu.

## Isi file

| File | Fungsi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `styles.css` | Tampilan |
| `app.js` | Logika absensi, penyimpanan, rekap, cetak, dan CSV |
| `Daftar_Nama_Keguruan_dan_Management.xlsx` | Sumber daftar nama siswa yang diimpor ke aplikasi |
| `google-apps-script/Code.gs` | Kode Google Apps Script untuk sinkronisasi ke Google Sheets |

## Catatan

- Hari sekolah ditentukan di `app.js` pada fungsi `isSchoolDay` (Senin = 1, Selasa = 2, Rabu = 3). Ubah di sana jika jadwal sekolah berubah.
- Daftar kelas ada di `app.js` pada variabel `CLASSES`. Tambah atau ubah nama kelas di sana bila perlu.
- Warna tampilan dapat diubah di bagian `:root` pada `styles.css`.
- Backup JSON dapat dipindahkan ke perangkat lain lewat tombol **Cadangkan data** dan **Pulihkan**. Kelas siswa ikut tersimpan di backup.
- Pembaca file `.xlsx` memakai fitur browser modern (`DecompressionStream`), jadi tetap offline tanpa library internet. Pakai Chrome/Edge terbaru. Sheet dengan nama selain Manajemen/Keguruan akan mengikuti urutan sheet.
