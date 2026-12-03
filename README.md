# Portfolio 2026 — Rifki Rangga Saputra

Web portofolio pribadi **Rifki Rangga Saputra** — Mahasiswa D-III Manajemen Informatika Politeknik Negeri Lampung yang berfokus pada **Frontend Development** dan **Graphic Design**.

Proyek ini sudah dikonfigurasi sebagai **frontend-only standalone** (React + Vite + Tailwind CSS) sehingga siap langsung di-deploy ke **Vercel**, **Netlify**, atau **Cloudflare Pages** tanpa memerlukan backend maupun database.

## Fitur Utama
- **Hero Cobalt Y2K + Liquid Glass**: Logo Portfolio 2026, 4 tombol aksi Liquid Glass, 4 TV CRT retro interaktif, serta animasi pembuka (*IntroSplash*).
- **Meja Cutting-Mat Blueprint (Designer Desk)**: ID Card berayun, mockup smartphone, folder `PORTOFOLIO.` dengan bio lengkap, tag `RESUME 2024–2026`, QR Code Instagram `@77.rfky`, kluster software, buku `Contact*`, dan keyboard mekanikal interaktif.
- **Arsip Pengalaman & Kegiatan**: `FrostedFolderLookbook` dengan 5 ikon pengalaman horizontal + `CardFan` kipas kartu kegiatan & kepanitiaan.
- **Karya & Sertifikasi**: Carousel 3D untuk **Proyek Web** & **Karya Desain** (dengan lightbox) serta tab **Certificates**.
- **Kontak Langsung ke WhatsApp**: Studio Dispatch Pass + Kartu Pos Kolaborasi yang meneruskan pesan langsung ke WhatsApp.
- **Dark / Light Mode (Hitam–Biru–Putih vs. Biru Cobalt)** + **Kontrol ON/OFF Animasi Laba-laba** di navbar.

## Menjalankan Lokal
```bash
cd frontend
npm install
npm run dev
```

## Build & Deploy
```bash
cd frontend
npm run build
```
- **Vercel**: Import repository ini langsung (konfigurasi di `vercel.json` otomatis mengarah ke `frontend/dist`), atau set Root Directory ke `frontend`.
- **Netlify**: Set Base Directory `frontend`, Build Command `npm run build`, Publish Directory `dist`.
