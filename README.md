# Studio Task Hub

Web app manajemen **KPI Bulanan → Task Mingguan → Task Harian** dengan warna pastel, Light/Dark mode, privasi role Koordinator, laporan market (VGen, Etsy, dan market lain yang bisa ditambah sendiri), tombol **Copy Discord**, dan sinkronisasi ke **Google Sheets (Google Drive)**.

Di laptop dibuka sebagai web biasa. Di HP bisa **dipasang seperti aplikasi** (ada ikon di layar utama). Lihat bagian 4.

---

## 1. Akun Login
Ada 3 akun: Koordinator, Admin, dan Ilustrator. ID dan password awal disimpan di catatan lokal studio (tidak dicantumkan di sini).
**Segera ganti password** lewat menu nama → ⚙️ Pengaturan → Manajemen Password Tim setelah login pertama sebagai Koordinator.

> **Privasi Role:** task, KPI, dan task rutin milik Koordinator tidak ditampilkan di akun Admin dan Ilustrator.

---

## 2. Cara Membuka Aplikasi Secara Lokal
Kamu bisa langsung membuka file `index.html` di browser, atau jalankan server lokal ringan lewat terminal:

```powershell
python -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

---

## 3. Cara Menghubungkan ke Google Drive / Google Sheets (Gratis)
1. Buka Google Drive kamu, buat **1 Google Spreadsheet baru** (misal: `Studio Task Database`).
2. Di menu atas Spreadsheet, klik **Extensions → Apps Script**.
3. Hapus isi editor, lalu copy-paste seluruh isi file `google-apps-script/Code.gs` ke dalamnya dan klik **Save**.
4. Klik **Deploy → New deployment**:
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Klik **Deploy**, berikan izin akses Google, lalu **Copy Web App URL** (`https://script.google.com/macros/s/.../exec`).
6. Login ke **Studio Task Hub** sebagai Hadi, buka tab **Task Rutin & Pengaturan**, tempel URL tersebut ke kolom **Google Apps Script Web App URL**, lalu klik **Simpan & Sinkronkan**.

Spreadsheet kamu di Google Drive otomatis akan memiliki tab `Daily_Tasks_View` dan `KPI_View` yang rapi dan bisa dipantau langsung dari Drive!

---

## 4. Memasang di HP (Seperti Aplikasi)
Supaya bisa dipasang di HP, aplikasi ini harus **online** dulu (alamat `https://`). File `Mulai_Aplikasi.bat` hanya untuk dipakai di laptop sendiri.

### A. Online-kan gratis (sekali saja)
Pilih salah satu:
- **Netlify** (paling mudah): buat akun gratis di netlify.com → *Add new site* → *Deploy manually* → seret folder `studio-task-hub` ke sana. Kamu akan dapat alamat seperti `https://nama-studio.netlify.app`.
- **GitHub Pages** (dipakai saat ini): repo `kusimi-lgtm/studio-task-hub`, alamat `https://kusimi-lgtm.github.io/studio-task-hub/`.

> Jangan ikut mengunggah folder `_cadangan_v1` (itu salinan versi lama).

Setiap kali ada perubahan file, unggah ulang folder yang sama. Aplikasi di HP otomatis memakai versi terbaru saat dibuka dalam keadaan online.

### B. Pasang di HP
- **Android (Chrome):** buka alamat web tadi → menu titik tiga → **Tambahkan ke layar utama / Instal aplikasi**.
- **iPhone (Safari):** buka alamat web tadi → tombol **Bagikan** → **Tambahkan ke Layar Utama**.

### C. Penting: supaya data HP dan laptop sama
Data tersimpan di masing-masing perangkat. Agar HP, laptop, dan anggota tim melihat data yang sama, **sambungkan Google Sheets** (bagian 3) dan tempel URL yang sama di setiap perangkat lewat ⚙️ Pengaturan.

---

## 5. Yang Baru di Versi Ini (v11)
- Menu (☰), mode terang/gelap, dan keluar akun ada di **tombol nama kanan atas**.
- Tombol **📋 Copy Discord** di kartu peach: isi Catatan (dan Challenge untuk role yang memakainya), lalu **Simpan & Copy**. Ilustrator juga bisa langsung pakai.
- **Laporan Market**: kartu lebih jelas dengan warna tiap market, tombol **← Kembali ke Task** di atas (ikut menempel saat di-scroll) dan di bawah.
- **⚙️ Pengaturan → Pengaturan Market**: ubah nama, link, ikon, jenis isian (Komisi/Toko), dan warna kartu; bisa **+ Tambah Market** (Ko-fi, Fiverr, dll.). Semua market otomatis masuk laporan Discord lewat `{{market_blocks}}`.
- Setelah login, aplikasi selalu mulai dari Task Harian.
