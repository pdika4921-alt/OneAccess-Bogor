# 📦 PANDUAN UPLOAD KE HOSTINGER

## 📁 File yang Harus Diupload

Folder: `C:\Users\Hp\AppData\Local\Temp\opencode\hostinger-deploy\`

File yang ada:
```
hostinger-deploy/
├── index.html       (File utama aplikasi)
├── styles.css       (File styling)
├── script.js        (File JavaScript)
└── README_DEPLOY.md (File ini)
```

---

## 🚀 LANGKAH-LANGKAH UPLOAD KE HOSTINGER

### 1. Login ke Hostinger
- Buka: https://www.hostinger.com/
- Login dengan akun Anda
- Masuk ke **hPanel** (Hosting Control Panel)

### 2. Buka File Manager
- Di hPanel, klik **File Manager**
- Navigasi ke folder **public_html**
- Ini adalah folder root website Anda

### 3. Upload File

**Opsi A: Upload via File Manager (Recommended)**
1. Klik tombol **Upload Files**
2. Pilih ketiga file:
   - `index.html`
   - `styles.css`
   - `script.js`
3. Klik **Upload**
4. Tunggu sampai selesai

**Opsi B: Upload via FTP (Advanced)**
1. Gunakan FileZilla atau FTP client lain
2. Koneksi ke FTP Hostinger Anda:
   - Host: ftp.namadomain.com
   - Username: (dari Hostinger)
   - Password: (dari Hostinger)
   - Port: 21
3. Upload ketiga file ke folder `public_html`

### 4. Struktur Folder di Hostinger

```
public_html/
├── index.html       ← Upload file ini
├── styles.css       ← Upload file ini
└── script.js        ← Upload file ini
```

**PENTING:** Jangan upload file lain seperti:
- ❌ server.js (tidak diperlukan)
- ❌ package.json (tidak diperlukan)
- ❌ start-server.bat (tidak diperlukan)

Karena aplikasi ini **pure client-side** (HTML + CSS + JavaScript), tidak butuh Node.js server!

---

## 🌐 Akses Website

Setelah upload selesai, akses website Anda:
```
https://namadomain.com
```

atau

```
https://namadomain.com/index.html
```

---

## ✅ CHECKLIST SEBELUM UPLOAD

- [ ] File `index.html` ada
- [ ] File `styles.css` ada
- [ ] File `script.js` ada
- [ ] Sudah login ke Hostinger
- [ ] File Manager sudah dibuka
- [ ] Folder public_html sudah dipilih

---

## 🔧 TROUBLESHOOTING

### ❌ Website tidak muncul
- Cek apakah file sudah ada di `public_html`
- Pastikan nama file: `index.html` (lowercase)
- Clear cache browser (Ctrl + Shift + Delete)

### ❌ CSS tidak load
- Cek apakah `styles.css` ada di folder yang sama dengan `index.html`
- Buka browser console (F12) untuk cek error

### ❌ JavaScript error
- Cek apakah `script.js` ada di folder yang sama dengan `index.html`
- Buka browser console (F12) untuk lihat error

### ❌ Data tidak tersimpan
- Data tersimpan di **LocalStorage browser**
- Setiap browser/device punya data sendiri
- Jika clear browser data, data akan hilang

---

## 📱 FITUR APLIKASI

### Login Credentials:
- **OSA (Admin):** osa1 / pass123
- **Korlap:** korlap1 / pass123
- **Teknisi:** teknisi1 / pass123

### Role & Permission:
- **OSA:** Full access (CRUD user, alat, approval)
- **Korlap:** Approval peminjaman & pengembalian
- **Teknisi:** Ajukan peminjaman & pengembalian

---

## 🔒 KEAMANAN & DATA

### Penyimpanan Data:
- Menggunakan **LocalStorage** browser
- Data tersimpan di sisi client (browser user)
- Tidak ada database server

### Backup Data:
- Data bisa hilang jika:
  - Clear browser cache/data
  - Ganti browser/device
  - Private/Incognito mode
- **Solusi:** Export/Import data manual (fitur bisa ditambahkan)

### Keamanan:
- Password **TIDAK** di-encrypt (simpel login)
- Untuk production, sebaiknya gunakan:
  - Backend server (PHP, Node.js, Python)
  - Database (MySQL, PostgreSQL)
  - Enkripsi password (bcrypt, hash)

---

## 🚀 UPGRADE KE VERSI DATABASE (Opsional)

Jika ingin data persistent dan multi-user:

1. **Backend:** Tambah PHP atau Node.js
2. **Database:** MySQL (tersedia di Hostinger)
3. **API:** REST API untuk CRUD
4. **Authentication:** JWT atau Session

**Catatan:** Versi current cukup untuk 1 device/browser.

---

## 📞 SUPPORT

Jika ada masalah upload:
1. Hubungi Hostinger Support (Live Chat 24/7)
2. Cek dokumentasi: https://support.hostinger.com/
3. Video tutorial: YouTube "Upload website to Hostinger"

---

## 📊 PERFORMA

Aplikasi ini:
- ✅ Lightweight (HTML + CSS + JS only)
- ✅ Fast loading
- ✅ No server required
- ✅ Works offline (setelah load pertama)
- ✅ Mobile responsive

---

## 🎯 NEXT STEPS

Setelah upload berhasil:
1. ✅ Test login dengan 3 role berbeda
2. ✅ Test peminjaman workflow
3. ✅ Test approval workflow
4. ✅ Test tambah/edit/hapus alat (OSA)
5. ✅ Test manajemen user (OSA)

---

**Status:** Ready to Deploy ✅  
**Platform:** Hostinger Compatible ✅  
**Tech Stack:** HTML5 + CSS3 + Vanilla JavaScript  
**Database:** LocalStorage (Client-side)  

**Happy Deploying! 🚀**
