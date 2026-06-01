# WR Soepratman Samarinda — Website Profil & PPDB (Demo)

Website profil sekolah modern untuk **Yayasan Pendidikan WR Soepratman Samarinda**
yang menaungi **SD, SMP, dan SMA Katolik**. Dibuat sebagai **MVP / demo tanpa
backend** — seluruh konten dikelola dari satu file data, dan formulir PPDB
menyimpan data di `localStorage` browser.

Tema desain: **Modern Catholic Heritage** — navy & gold, tipografi serif elegan
(Playfair Display + Inter), animasi scroll halus (Framer Motion).

## ✨ Fitur

- **Beranda** — hero sinematik, motto Unggul·Kasih·Peduli, statistik, 3 jenjang,
  sambutan, berita, dan CTA PPDB.
- **Profil** — sambutan, visi & misi, timeline sejarah (1959 → kini), jenjang.
- **Halaman per jenjang** (`/jenjang/sd`, `/smp`, `/sma`) — keunggulan, fasilitas,
  ekstrakurikuler, peminatan, lokasi.
- **PPDB** — jalur pendaftaran, alur 5 langkah, **formulir online multi-step**
  (4 langkah + validasi + nomor pendaftaran + tombol konfirmasi WhatsApp),
  jadwal, syarat berkas, estimasi biaya, dan FAQ accordion.
- **Berita** dengan filter kategori, **Galeri** dengan lightbox, **Kontak**
  dengan peta Google Maps embed + form pesan.
- Navbar transparan→solid saat scroll, dropdown jenjang, menu mobile, tombol
  WhatsApp mengambang.

## 🚀 Menjalankan

```bash
npm install      # sekali saja
npm run dev      # mode pengembangan (http://localhost:5173)
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build
```

## 🧩 Stack

React 19 · Vite · Tailwind CSS v4 · Framer Motion · React Router · lucide-react.

## 📝 Mengubah konten

Semua teks, data sekolah, berita, galeri, dan konfigurasi PPDB ada di satu file:

```
src/data/site.js
```

Ubah nilai di sana — seluruh halaman ikut terbarui. Foto memakai URL Unsplash
sebagai placeholder; ganti dengan foto asli sekolah saat siap.

## ⚠️ Catatan data

Sebagian angka (jumlah siswa, biaya, jadwal, sambutan) adalah **placeholder
demo** dan ditandai jelas di dalam komentar kode. Data faktual yang dipakai
bersumber dari data publik sekolah:

- Motto & Visi-Misi: "Unggul, Kasih, Peduli".
- SMA Katolik WRS 020 — berdiri 1991, lahan 7.810 m², Akreditasi A,
  peminatan IPA & IPS, Juara 2 OSN Matematika tingkat Kota (2017).
- SMP Katolik 1 WRS — berdiri 1959, Akreditasi A (nilai 95), ±263 siswa, 4 lab.

Harap verifikasi & ganti dengan data resmi sebelum dipublikasikan.

## 🌐 Deploy

Hasil `npm run build` (folder `dist/`) dapat di-host gratis di
**Vercel / Netlify / GitHub Pages**. Karena ini SPA dengan routing, pastikan
semua rute di-_rewrite_ ke `index.html` (default di Vercel/Netlify).
