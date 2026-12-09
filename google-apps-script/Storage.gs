/**
 * Studio Task Hub — Penyimpanan File per Market (Storage.gs v2)
 *
 * Satu salinan skrip ini dipasang di AKUN GOOGLE TIAP MARKET, sehingga file masuk ke
 * Google Drive milik market itu sendiri (ruang penyimpanan terpisah-pisah).
 *
 * Cara pasang (di akun Google market):
 * 1. Buka script.google.com → Proyek baru → hapus isi editor, tempel SELURUH file ini.
 * 2. Ganti SECRET di bawah dengan kata sandi bebas (mis. "kopi-susu-123"). Simpan.
 * 3. Pilih fungsi `izinkan` di bar atas editor → klik Jalankan → Tinjau izin → pilih akun →
 *    Lanjutan → "Buka … (tidak aman)" → Izinkan. (Ini wajib dilakukan SEBELUM deploy.)
 * 4. Deploy → Deployment baru → jenis "Aplikasi web"
 *      Jalankan sebagai: Saya (akun market)
 *      Yang memiliki akses: Siapa saja
 * 5. Salin URL Aplikasi Web (…/exec).
 * 6. Di Studio Task Hub: Pengaturan → Market → isi "URL Penyimpanan" dan "Kata sandi penyimpanan".
 *
 * Kalau file ini diperbarui: Deploy → Kelola deployment → ✏️ → Versi: Versi baru → Deploy.
 *
 * Catatan: file diatur "siapa saja dengan link bisa melihat" supaya tombol link dan pratinjau
 * gambar bisa dibuka anggota tim tanpa akun khusus. Batas unggah ± 18 MB per file.
 */

const SECRET = 'GANTI-DENGAN-KATA-SANDI-KAMU';
const ROOT_FOLDER_NAME = 'Studio Task Hub Files';
const MAX_BYTES = 18 * 1024 * 1024;

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function safeName_(s) {
  return String(s || 'file').replace(/[\\/:*?"<>|#%]/g, '-').trim().slice(0, 120) || 'file';
}

function getFolder_(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function rootFolder_() {
  const it = DriveApp.getFoldersByName(ROOT_FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(ROOT_FOLDER_NAME);
}

/** Jalankan SEKALI dari editor untuk memberi izin akses Drive (tanpa popup deploy). */
function izinkan() {
  const root = rootFolder_();
  Logger.log('Izin Drive OK. Folder: ' + root.getUrl());
}

function doGet() {
  return json_({ ok: true, service: 'studio-task-hub-storage', version: 1 });
}

function doPost(e) {
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!req.token || req.token !== SECRET) return json_({ ok: false, error: 'Kata sandi penyimpanan salah.' });
    if (req.action === 'ping') {
      const root = rootFolder_();
      return json_({ ok: true, folder: root.getUrl() });
    }
    if (req.action === 'folder') {
      const f = getFolder_(rootFolder_(), safeName_(req.folder || 'Umum'));
      return json_({ ok: true, folderUrl: f.getUrl() });
    }
    if (req.action === 'upload') {
      const bytes = Utilities.base64Decode(String(req.data || ''));
      if (!bytes.length) return json_({ ok: false, error: 'File kosong.' });
      if (bytes.length > MAX_BYTES) return json_({ ok: false, error: 'File terlalu besar (maks 18 MB). Unggah lewat Drive lalu tempel linknya.' });
      const folder = getFolder_(rootFolder_(), safeName_(req.folder || 'Umum'));
      const mime = String(req.mime || 'application/octet-stream');
      const name = safeName_(req.name);
      const file = folder.createFile(Utilities.newBlob(bytes, mime, name));
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      const id = file.getId();
      return json_({
        ok: true, id: id, name: file.getName(), size: bytes.length,
        url: 'https://drive.google.com/file/d/' + id + '/view',
        thumb: 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1200',
        folderUrl: folder.getUrl(),
      });
    }
    return json_({ ok: false, error: 'Aksi tidak dikenal.' });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
