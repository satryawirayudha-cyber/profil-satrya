# Web Profil Pribadi - Satria Wira Yudha (Tema Biru Santai & Estetik)

Website profil diri personal milik **Satria Wira Yudha** dengan konsep visual **biru santai, bersih, dan bertema terang (light theme)**. Didesain secara responsif dan siap langsung di-deploy ke **Vercel**.

---

## 🌟 Fitur Utama & Kepatuhan Kebutuhan

1. **Halaman Utama (Beranda)**
   - Salam sambutan dinamis menyesuaikan waktu (Pagi/Siang/Sore/Malam) dengan gaya semi-formal.
   - Tagline kreatif, ringkasan nilai diri, serta tombol aksi cepat.
   - Menampilkan foto profil/avatar representatif dengan efek pencahayaan (*soft blue glow*).
   - Ilustrasi digital workspace berbasis vektor SVG yang estetik.

2. **Halaman Profil Diri**
   - Rangkuman identitas pribadi dan narasi perjalanan belajar.
   - Indikator keahlian teknis (HTML5, Tailwind CSS, JavaScript, UI/UX).
   - Linimasa jejak belajar & tonggak pencapaian (*milestones*).
   - Kartu hobi & minat santai (membaca buku, mendengar musik, fotografi, dll).

3. **Halaman Kontak & Pesan**
   - **Bebas Kontak Privat**: Tidak memerlukan maupun mencantumkan nomor telepon, alamat, ataupun kontak pribadi.
   - Formulir kirim pesan cepat interaktif dengan notifikasi *toast popup* (cukup nama & pesan).
   - Papan pesan pengunjung (*Guestbook*) berbasis penyimpanan lokal browser (`localStorage`).
   - Tautan jejaring sosial (GitHub, LinkedIn, Instagram, X/Twitter).

4. **Konsep Warna & Tipografi**
   - Dominasi warna *Sky Blue*, *Baby Blue*, *Pure White*, dan aksen *Slate* yang sejuk di mata.
   - Font modern: **Outfit** untuk judul dan **Plus Jakarta Sans** untuk teks konten.

---

## 📁 Struktur Direktori

```text
web-profil-pribadi/
│
├── index.html          # Halaman utama (mencakup Beranda, Profil, & Kontak)
├── vercel.json         # Konfigurasi deployment & security headers untuk Vercel
├── README.md           # Petunjuk penggunaan dan deploy
├── css/
│   └── style.css       # Efek glassmorphism, animasi lembut, dan styling tema biru
└── js/
    └── app.js          # Navigasi tab responsif, salam dinamis, dan form interaktif
```

---

## 🚀 Cara Menjalankan di Komputer Lokal

Anda dapat langsung membuka file `index.html` dengan cara:
1. Masuk ke folder:
   `C:\Users\satry\.gemini\antigravity\scratch\web-profil-pribadi`
2. Klik dua kali pada file **`index.html`** untuk membukanya di browser favorit Anda (Google Chrome, Microsoft Edge, dll).

Atau melalui terminal (PowerShell / Command Prompt):
```powershell
# Menggunakan live server ringan python bawaan:
cd C:\Users\satry\.gemini\antigravity\scratch\web-profil-pribadi
python -m http.server 3000
```
Lalu buka di browser: `http://localhost:3000`

---

## ☁️ Cara Upload / Deploy ke Vercel

### Metode 1: Melalui Dashboard Vercel (Paling Mudah)
1. Buat repositori baru di akun [GitHub](https://github.com) Anda (misalnya diberi nama `web-profil-pribadi`).
2. Unggah seluruh isi folder `web-profil-pribadi` ke repositori tersebut.
3. Buka dashboard [vercel.com](https://vercel.com) dan login.
4. Klik tombol **"Add New..."** -> **"Project"**.
5. Pilih repositori GitHub Anda dan klik **"Import"**.
6. Biarkan pengaturan default (Framework Preset: *Other*), lalu klik **"Deploy"**.
7. Dalam beberapa detik, website Anda telah online dengan domain gratis seperti: `https://web-profil-pribadi.vercel.app`!

### Metode 2: Menggunakan Vercel CLI
Jika Anda sudah memiliki NodeJS dan Vercel CLI terpasang di komputer:
```powershell
cd C:\Users\satry\.gemini\antigravity\scratch\web-profil-pribadi
npx vercel
```
Ikuti instruksi singkat di layar untuk langsung mempublikasikannya.
