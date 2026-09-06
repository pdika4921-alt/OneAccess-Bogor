# Aplikasi Peminjaman Alker & Salker - Telkom Akses

Sistem manajemen peminjaman dan pengembalian Alat Kerja (Alker) dan Sarung Alat Kerja (Salker) dengan sistem approval berbasis role.

## 🎯 Fitur Utama

### 👤 Multi-Level User Management
- **OSA (Admin)**: Full access, CRUD user & alat, approval
- **Korlap**: Approval peminjaman & pengembalian
- **Teknisi**: Ajukan peminjaman & pengembalian

### 📦 Inventory Management
- Dashboard real-time stock alat
- OSA dapat tambah/edit/hapus alat
- Kategori: Alker & Salker
- Status: Tersedia, Terbatas, Habis

### 📋 Peminjaman & Pengembalian
- Multi-alat checklist system
- Upload foto bukti
- Workflow approval 2 tahap
- Input kondisi alat saat pengembalian
- Pengembalian bertahap (sebagian/semua)

### 📊 History & Reporting
- Riwayat lengkap semua transaksi
- Filter by status & search
- Approval trail tracking
- Role-based data access

## 🔐 Login Credentials

| Role | Username | Password |
|------|----------|----------|
| OSA (Admin) | osa1 | pass123 |
| Korlap | korlap1 | pass123 |
| Teknisi | teknisi1 | pass123 |

## 📁 Daftar Alat

### Alat Kerja (Alker):
- Body Harness
- Helm
- Sarung Tangan
- Jas Hujan

### Sarung Alat Kerja (Salker):
- Tas
- Powerbank
- Kabel Valins
- Phonetest
- Splicer
- Toolkit Set
- Fiber Stripper
- Cleaver
- One Click
- Crimping Tool
- Tone Checker
- VFL (Senter)
- Fiber Ranger (OTDR Mini)

## 🔄 Workflow

### Peminjaman:
1. Teknisi login → Ajukan peminjaman (pilih alat + foto) → Submit
2. Korlap/OSA login → Review di "Approval Peminjaman" → Approve/Reject
3. Jika approved → Stock berkurang otomatis

### Pengembalian:
1. Teknisi login → Ajukan pengembalian (pilih alat + kondisi + foto) → Submit
2. Korlap/OSA login → Review di "Approval Pengembalian" → Approve/Reject
3. Jika approved → Stock bertambah otomatis

## 💾 Teknologi

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: LocalStorage (Browser)
- **Framework**: None (Pure JS)
- **Server**: Static hosting (No backend required)

## 🌐 Browser Support

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
✅ Mobile browsers (responsive)

## ⚠️ Catatan Penting

### Data Storage:
- Data tersimpan di **LocalStorage browser**
- Setiap browser/device memiliki data terpisah
- Data akan hilang jika clear browser data
- Tidak ada sinkronisasi antar device

### Keamanan:
- Password dalam plain text (untuk demo)
- Cocok untuk internal/intranet use
- Untuk production, gunakan backend + database

### Limitasi:
- Single browser/device storage
- No real-time sync
- No data export/import (bisa ditambahkan)
- No email notification

## 🚀 Deployment ke Hostinger

### Files yang diupload:
```
public_html/
├── index.html
├── styles.css
└── script.js
```

### Cara Upload:
1. Login ke Hostinger hPanel
2. Buka File Manager
3. Masuk ke folder `public_html`
4. Upload ketiga file di atas
5. Akses: `https://yourdomain.com`

Detail lengkap ada di `README_DEPLOY.md`

## 📱 Responsive Design

- Desktop: Optimal experience
- Tablet: Auto-adjust layout
- Mobile: Fully responsive

## 🎨 Design Features

- Logo Telkom Akses branding
- Clean & modern interface
- Smooth transitions & animations
- Intuitive navigation
- Visual feedback (alerts, modals)

## 📊 Status Tracking

- **Pending**: Menunggu approval peminjaman
- **Approved**: Peminjaman disetujui (dipinjam)
- **Rejected**: Peminjaman/pengembalian ditolak
- **Pending Kembali**: Menunggu approval pengembalian
- **Dikembalikan**: Sudah dikembalikan & approved
- **Sebagian Dikembalikan**: Sebagian alat sudah dikembalikan

## 🔧 Maintenance

### Reset Data:
- Buka Browser Console (F12)
- Ketik: `localStorage.clear()`
- Refresh page

### Backup Manual:
- Buka Console (F12)
- Ketik: `console.log(localStorage)`
- Copy data untuk backup

## 📞 Support

Untuk bantuan teknis atau request fitur baru, hubungi administrator sistem.

---

**Version**: 1.0.0  
**Release Date**: 2 September 2026  
**Status**: Production Ready ✅  
**License**: Internal Use - Telkom Akses  

**© 2026 Telkom Akses. All rights reserved.**
