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

## 3. Menghubungkan ke Google Sheets (Gratis)
Cukup **satu spreadsheet & satu URL untuk seluruh tim**.

1. Buka Google Drive, buat **1 Google Spreadsheet baru** (misal: `Studio Task Database`).
2. Di Spreadsheet, klik **Extensions → Apps Script**.
3. Hapus isi editor, copy-paste seluruh isi `google-apps-script/Code.gs`, lalu klik **Save**.
4. Klik **Deploy → New deployment** → tipe **Web app**, *Execute as:* **Me**, *Who has access:* **Anyone** → **Deploy**, beri izin Google.
5. Copy **Web App URL** (`https://script.google.com/macros/s/.../exec`) dan isi ke `config.js` (`sheetsUrl`). Setelah di-upload ke GitHub, semua anggota & perangkat otomatis tersambung.
6. Login pertama kali sebagai Koordinator: data di perangkat itu menjadi isi awal spreadsheet.

**Cara kerja sinkron (v12):**
- Yang dikirim hanya perubahan per task/KPI/catatan, jadi edit anggota lain tidak saling menimpa.
- Data terbaru diambil saat login, saat aplikasi dibuka lagi, setiap 1 menit, dan setiap ada perubahan.
- Server memeriksa ID + password di setiap permintaan. Item Koordinator tidak pernah dikirim ke Admin/Ilustrator.
- Catatan & Challenge harian tersimpan per orang.
- Tab `Daily_Tasks_View` dan `KPI_View` di spreadsheet hanya **untuk dibaca** (dibuat ulang otomatis). Ubah data lewat aplikasi, bukan di tab tersebut.
- Jangan ubah tab `Studio_State_JSON` secara manual.

**Kalau `Code.gs` diperbarui:** Apps Script → **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. URL tetap sama.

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

### C. Data HP & laptop
Setelah URL Google Sheets diisi di `config.js` (bagian 3), semua perangkat otomatis memakai data yang sama.

---

## 5. Riwayat Versi

### v44
- **Shop per market**: aktifkan di Pengaturan Market untuk mencatat penjualan asset digital siap pakai (non-custom): jumlah terjual & pendapatan (hari ini / bulan ini). Earn bulan ini terisi otomatis, ikut total Panorama, sidebar, dan Laporan Discord. Tidak perlu update Code.gs.

### v43
- **Daftar Freelance:** menekan Enter (atau Simpan) dengan nama terisi menambahkan freelance dan **form tetap terbuka**, kolom dikosongkan dan fokus kembali ke kolom nama, jadi banyak freelance bisa ditambah beruntun. Tombol Hapus juga tidak menutup form. Simpan dengan kolom kosong menutup form.

### v42
- **Komentar multi-baris:** Enter = kirim, **Shift+Enter = baris baru** tanpa mengirim. Kolom komentar membesar mengikuti isi (maks. beberapa baris). Di layar sentuh, Enter = baris baru dan pengiriman lewat tombol Kirim. Daftar `* poin` tetap lanjut otomatis.
- **Scrollbar baru** untuk seluruh aplikasi: tipis, membulat, tanpa tombol panah, dan menyatu dengan tema (terang/gelap).

### v41
- **Sebut orang (@) di komentar kartu workflow.** Ketik `@` lalu pilih nama (panah/Enter/klik), misalnya `@irgi tolong outfit dan hair VTuber ini dipasin ke badan lama`. Nama yang disebut disorot.
- **Notifikasi untuk yang disebut:** ikon lonceng 🔔 di pojok atas dengan angka belum dibaca, toast saat ada sebutan baru, dan notifikasi perangkat/getar kalau izin notifikasi sudah diaktifkan (Pengaturan). Klik sebutan di lonceng untuk langsung membuka kartunya. Tidak perlu update Code.gs.

### v40
- **Pemindahan server data.** Alamat database bawaan di `config.js` diganti ke server baru (akun Pro). Perangkat yang terakhir memakai server lama otomatis membuang data lokal lamanya saat pertama kali membuka versi ini, lalu meminta masuk lagi dan menarik data dari server baru, sehingga data lama di perangkat tidak menimpa server baru. Tidak ada yang perlu memasukkan URL.

### v39
- Tombol **📁 Buka folder Drive** kini selalu terlihat: di bagian Media & file kartu (📁 Folder Drive) dan di form Unggah media, tidak hanya setelah memilih file besar.

### v38
- **Workflow lebih bersih:** tombol link file tidak lagi memenuhi papan. Di kartu hanya ada penanda kecil `📎 3`; semua file ada di dalam kartu (klik judul kartu).
- **Form "Unggah media"** (di dalam kartu): nama file (kosong = nama asli; ekstensi otomatis ditambahkan), area seret-lepas atau klik untuk memilih file. Untuk file > 18 MB muncul tombol **Buka folder Drive** (folder kartu) lalu link Drive ditempel di form yang sama.
- Setiap file mencatat **apa, siapa, dan kapan**. Daftar diurutkan terbaru di atas, 3 teratas tampil dan sisanya lewat "Lihat N lainnya". Nama panjang dipotong (...) dan nama lengkap muncul saat di-hover. Semua anggota boleh mengunggah; hanya pengunggah (atau Koordinator) yang bisa menghapus filenya.
- Link lama di kartu tetap tampil di daftar yang sama.
- **Wajib update Code.gs (v23)** agar daftar file tersimpan di server. **Storage.gs v2** (opsional tetapi disarankan) menambah aksi `folder` supaya tombol "Buka folder Drive" langsung membuka folder kartu; tanpa itu tombol membuka folder utama market.

### v37
- Tampilan desktop lebar: di layar ≥1600px aplikasi memakai hampir seluruh lebar jendela (sebelumnya dibatasi 1440px), kolom tim lebih banyak berdampingan, panel catatan lebih lebar.
- Perbaikan: kolom Catatan/Challenge yang diperbesar tidak lagi menyusut saat mengetik; tinggi hanya bertambah mengikuti isi, dan tinggi hasil tarikan tetap dipertahankan.

### v36
- **Task belum selesai otomatis dilanjutkan.** Task Harian dari kemarin (maks. 3 hari ke belakang) yang belum dicentang — baik ⏳ on progress maupun ❌ belum dikerjakan — muncul lagi di hari ini dengan label ↪ *lanjutan dari …*. Persentase progres ikut terbawa. Task selesai, rutin, dan yang sudah dihapus tidak dibawa.
- Riwayat hari lalu tetap utuh (laporan kemarin tetap mencatat ❌/⏳). Menghapus salinan lanjutan tidak membuatnya muncul lagi. Aman dibuka dari banyak perangkat (tidak dobel). Tidak perlu update Code.gs.

### v35
- Kolom **Catatan Hari Ini** dan **Challenge / Pembelajaran** punya tombol ⤢ di pojok kanan atas untuk diperbesar (menyesuaikan isi, maks 70% layar) dan ⤡ untuk dikecilkan.

### v34
- **Penyimpanan per market:** skrip `Storage.gs` dipasang di akun Google tiap market (file masuk ke Drive market itu). Isi "URL Penyimpanan" dan "Kata sandi" di Pengaturan → Market (ada tombol Tes). Di kartu ada tombol "📎 Unggah file" yang mengunggah ke market kartu itu dan menaruh tautannya di kartu (maks ± 18 MB; lebih besar → link Drive).
- **Brief kanvas ala Milanote** di tiap kartu (tombol 🎨 Brief): kanvas bebas dengan geser/zoom (roda mouse, pinch di HP), catatan berwarna, gambar (unggah, tempel Ctrl+V, seret), dan panah antar objek yang ikut bergerak. Gambar masuk ke penyimpanan market kartu; tanpa penyimpanan, gambar diperkecil & disimpan langsung (maks 8 per brief). Tersinkron per objek; yang tidak terlibat di kartu hanya bisa melihat.
- Code.gs v22 (koleksi `wfBriefItems`). **Perlu deploy ulang Apps Script utama; Storage.gs dipasang terpisah per market.**

### v33
- **Komentar di kartu Workflow** untuk komunikasi PIC dan tim produksi (tiap komentar bisa dihapus penulisnya; Koordinator semua). Jumlah 💬 tampil di kartu.
- **Opsi Layanan** (PNGTuber, VTuber, Ilustrasi, Emote, Lainnya + teks sendiri) dengan filter layanan di papan.
- Link file di kartu berupa tombol berwarna; versi aset dinaikkan agar CSS lama tidak tertahan cache.
- Code.gs v21 (koleksi `wfComments`). **Perlu deploy ulang Apps Script.**

### v32
- **Workflow Studio (papan ala Trello)** tepat di bawah Task Harian: tahap/kolom bisa ditambah, diubah nama, dihapus sendiri; kartu punya market (opsional), PIC (memastikan update), pengerja (tim + daftar freelance), deadline, dan link file. Geser kartu (urutan & antar kolom) serta kolom lewat titik ⋮⋮, bisa dengan sentuhan.
- **Daftar Freelance** (tombol 👥) yang bisa diisi Koordinator/Admin dan dipilih sebagai pengerja.
- **Perbaikan bug centang hilang antar perangkat:** perangkat yang belum menarik data (HP lama dibuka) membuat ulang task rutin kosong lalu menimpa versi yang sudah dicentang. Kini task otomatis dikirim dengan penanda "hanya jika belum ada" dan server menolak menimpa.
- **Refresh lebih cepat:** Code.gs (v20) menyimpan salinan data di cache, jadi sinkron tidak perlu membaca sheet setiap kali.
- Code.gs v20: koleksi `wfStages`, `wfCards`, `freelancers` + hak akses (Ilustrator hanya kartu yang melibatkannya). **Perlu deploy ulang Apps Script.**

### v31
- **Target bisa diciutkan** (tombol ▾/▸ atau klik judul Target) + "Ciutkan semua / Buka semua"; pilihan diingat per perangkat.
- **Timeline jadi kalender bulanan:** tiap hari menampilkan jumlah task, kepadatan warna, dan deadline KPI 🎯. Hari kerja yang masih kosong ditandai garis putus-putus "kosong" beserta jumlahnya. Klik tanggal untuk melihat/menjadwalkan task hari itu. Task rutin otomatis tidak dihitung agar slot kosong yang sebenarnya terlihat.

### v30 — Target → KPI → Task
- **Alur baru:** Koordinator membuat **Target** (kategori Produksi / Marketing / Finansial / SDM, per market, atau target Pemasukan $) → **KPI** (PIC + deadline, bisa dibuat dari dalam Target atau langsung lalu dihubungkan) → **Task** (dibuat dari KPI, boleh dilempar ke Admin/Ilustrator, boleh diberi tanggal → muncul di Task Harian).
- **Progres otomatis**, tidak diketik: KPI selesai bila semua task tercentang; KPI selesai menambah progres Target; target Pemasukan terisi dari Laporan Market.
- **Status KPI:** ✅ selesai tepat waktu / lebih cepat, ⏳ selesai terlambat, ❌ lewat deadline & belum selesai (atau ada task dijadwalkan setelah deadline), 🔄 berjalan.
- **Halaman Weekly** kini rangkuman KPI per minggu (navigasi minggu, ringkasan angka, filter market). Task lama tanpa KPI tetap ada dan bisa dihubungkan lewat Edit.
- **Market:** filter per market di Target & KPI, tombol "+ Market" untuk market baru.
- **Hak akses:** Koordinator melihat semua; Admin melihat KPI miliknya + KPI Produksi; Ilustrator hanya KPI miliknya / yang berisi task untuknya. Target, KPI, dan market hanya diatur Koordinator; PIC mengatur task di KPI-nya.
- KPI lama (angka manual) dihapus. **Wajib deploy ulang Apps Script (`Code.gs` v19)** agar koleksi `targets` dan izin baru aktif.

### v29
- Urutan task kini digeser lewat handle titik ⋮⋮ (tahan lalu seret, sentuh & mouse), kartu lain bergeser halus; panah ↑↓ dihapus. Keyboard: fokus handle + ↑/↓.
- HP: tampilan tetap di kartu orang yang sedang dilihat setelah mengubah urutan, centang, atau sinkron (tidak lompat ke task sendiri).
- Semua kolom teks: `* ` / `- ` dan `1. ` lanjut otomatis saat Enter, Enter di poin kosong keluar dari daftar (seperti Discord).
- Animasi lebih halus: pindah halaman, kartu, modal, toast, drawer, denyut saat task dicentang; mengikuti `prefers-reduced-motion`.

**v28** — Menu geser (Timeline, Pengaturan, dll.) sekarang muncul dari sisi kanan, searah dengan tombol menu di pojok kanan atas.

**v27** — Tombol aksi kartu task tidak lagi meluber di kolom tim; tombol Hapus dipindah ke dalam jendela Edit. Kolom Catatan/Challenge di panel kanan tumbuh otomatis, scrollbar mengikuti tema gelap.

**v26** — Tampilan layar lebar (laptop & iPad): menu samping tetap terlihat, seluruh anggota tim tampil berdampingan sebagai kolom, panel kanan berisi Catatan/Challenge (tersimpan otomatis), Akan Datang, dan ringkasan Market hari ini. Deskripsi task panjang dipotong 2 baris (ketuk untuk buka). Tampilan HP tidak berubah.

**v25** — Earn Bulan Ini terisi otomatis saat Earn Today diisi (Earn Bulan Ini s/d kemarin + Earn Today), tetap bisa diubah manual. Earn Bulan Ini kembali ke 0 saat ganti bulan.

**v24** — Tanda ❌ di laporan task hanya berlaku untuk laporan sore & malam (dan tanggal yang sudah lewat). Laporan pagi/siang tidak memakai ❌; task yang belum dikerjakan ditulis tanpa tanda.

**v23** — Status task: klik centang = ✅ selesai; tombol ⏳ Progres untuk isi persentase (on progress); task tanpa centang & tanpa progres sampai jam 16.45 (atau tanggal yang sudah lewat) ditandai ❌ tidak dikerjakan. Laporan task otomatis memakai ✅ / ⏳ xx% / ❌. Catatan: kendala task yang belum selesai dijelaskan di kolom Challenge. Panel Opsi & Filter tidak lagi terpotong di HP.

**v22** — Logo baru: kotak centang (ganti logo bintang), termasuk ikon aplikasi di HP. Task Harian punya kotak "📅 Akan Datang (7 hari)" yang terhubung ke Timeline; memilih tanggal mendatang di Task Harian menampilkan task yang dijadwalkan untuk tanggal itu.

**v21** — Tampilan bahasa Inggris (bawaan) dengan tombol 🌐 untuk ganti ke Bahasa Indonesia per perangkat; isi task & template laporan tetap Bahasa Indonesia. Halaman 📅 Timeline (lihat task hari lalu & yang akan datang, pilih tanggal). Task untuk tanggal mendatang masuk Task Mingguan dan otomatis pindah ke Task Harian saat harinya tiba. Buka Discord/WhatsApp otomatis dimatikan (kembali ke copy biasa).

### v20
- Laporan untuk mentor dikirim lewat **WhatsApp**: tombol "📲 Kirim ke WhatsApp Mentor" membuka WhatsApp dengan laporan sudah terisi (pilih grup), atau langsung ke nomor mentor jika diisi di Pengaturan.
- Format laporan market diseragamkan untuk semua market: CHAT & EARN memakai "•", detail ORDER memakai ">".
- Pembuka bawaan laporan market: "Selamat malam semua ✨ Aku izin update laporan market Panorama Studio untuk hari …".

### v19
- **Copy & Buka Discord**: setelah laporan di-copy, Discord langsung terbuka di channel tujuannya (tinggal tempel & kirim, dari akun sendiri).
- Koordinator mengatur link channel di ⚙️ Pengaturan → 🔗 Channel Discord: update studio (task & timeline), laporan market, order masuk, dan grup mentor (privat).
- Opsi per perangkat: buka lewat aplikasi Discord desktop.

### v18
- Tombol **🗑 Hapus** di jendela Edit (task harian, task mingguan, KPI, template rutin); klik 2x untuk yakin.
- Perbaikan: task rutin yang dihapus tidak muncul lagi saat aplikasi dibuka ulang.

### v17
- Template task rutin bisa diedit (task rutin hari ini yang belum dicentang ikut berubah).
- Tombol ↑ ↓ untuk mengatur urutan prioritas task harian & mingguan; laporan mengikuti urutan.
- Kartu Ringkas punya tombol ◀ ▶ dan penanda kartu ke berapa.
- Mode gelap 10% lebih gelap.
- Koordinator: tab **🌅 Timeline Tim** (salam pagi, task tiap anggota terpilih), otomatis terbuka sebelum jam 11.00.
- Koordinator: centang market yang dimasukkan ke Laporan Market (misalnya untuk grup mentor).
- Jam berjalan di atas & pengingat 12.00 (istirahat + update siang) dan 16.45 (pulang + update sore); notifikasi browser opsional.

### v16
- Laporan Discord dipisah: **📝 Laporan Task** (semua anggota) dan **📊 Laporan Market** (Admin & Koordinator), masing-masing bisa di-copy.
- **📣 Order Masuk**: pilih market, layanan, dan nominal → pengumuman siap copy. Pilihan layanan bisa diatur sendiri.
- Salam bisa dipilih: pagi (Koordinator), siang & sore (semua), malam (Koordinator & Admin).
- Catatan & Challenge untuk semua anggota.
- Template laporan **per orang** (masing-masing bisa mengubah miliknya sendiri). Template Koordinator tetap privat.

### v15
- Task harian, task mingguan, KPI, dan task rutin ditugaskan **per orang** (bukan per role). Data lama otomatis dipindah ke pemegang role-nya.
- "Task Saya" = task milikmu. "Semua Tim" dikelompokkan per orang (kamu paling atas).
- Izin: semua orang mengubah task miliknya; Admin juga mengatur task Ilustrator; Koordinator semuanya. Task Koordinator tetap privat.
- Koordinator bisa mengubah role anggota dan menugaskan market ke siapa pun yang Admin/Koordinator, termasuk dirinya sendiri.
- Laporan Discord berisi task & market milikmu sendiri.

### v14
- Market punya penanggung jawab (Admin). Admin hanya bisa mengisi market miliknya (tampil paling atas); market lain hanya dilihat. Laporan Discord Admin berisi market miliknya.
- Tambah/ubah market, koneksi Google Sheets, dan kelola anggota khusus Koordinator. Koordinator bisa menambah & menghapus anggota.
- Mode Tamu: coba aplikasi dengan data contoh, tanpa menyimpan & tanpa database.
- Tim lain: masukkan URL database sendiri di halaman login (atau buka link undangan `?db=`). Database kosong → buat akun Koordinator pertama.

### v13
- Ikon 👁 untuk melihat ketikan password (login, ganti password).
- Semua anggota bisa ganti password sendiri; Koordinator melihat riwayatnya (bukan isi password).
- Perbaikan: ganti password oleh Koordinator & centang task setelah sinkron kini selalu tersimpan.
- Spasi di ujung password saat login diabaikan.

### v12
- Sinkron Google Sheets per item (tidak saling menimpa), tarik data otomatis, status sinkron di menu.
- Login dicek server; password lama otomatis ditolak; data besar dipecah per baris.
- Catatan harian per orang; task rutin tidak dobel antar perangkat.

### v11
- Menu (☰), mode terang/gelap, dan keluar akun ada di **tombol nama kanan atas**.
- Tombol **📋 Copy Discord** di kartu peach: isi Catatan (dan Challenge untuk role yang memakainya), lalu **Simpan & Copy**. Ilustrator juga bisa langsung pakai.
- **Laporan Market**: kartu lebih jelas dengan warna tiap market, tombol **← Kembali ke Task** di atas (ikut menempel saat di-scroll) dan di bawah.
- **⚙️ Pengaturan → Pengaturan Market**: ubah nama, link, ikon, jenis isian (Komisi/Toko), dan warna kartu; bisa **+ Tambah Market** (Ko-fi, Fiverr, dll.). Semua market otomatis masuk laporan Discord lewat `{{market_blocks}}`.
- Setelah login, aplikasi selalu mulai dari Task Harian.

---

## 6. Dipakai Tim Lain (Database Sendiri)
1. Tim baru membuat Spreadsheet + Apps Script sendiri (bagian 3, langkah 1–4) di akun Google mereka.
2. Buka aplikasi → halaman login → **🏢 Database · Ganti** → tempel URL Apps Script mereka → **Pakai Database Ini**.
3. Login dengan ID/password apa saja → muncul form **Buat akun Koordinator pertama** → isi.
4. Koordinator menambah anggota di ⚙️ Pengaturan, lalu membagikan **Link untuk anggota tim** (berisi `?db=`) lewat pesan pribadi.

Data setiap tim hanya ada di spreadsheet milik tim itu sendiri.
