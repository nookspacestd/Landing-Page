# Panduan Aset & Konfigurasi Portfolio

Dokumen ini mencatat struktur folder, nama file aktual (beserta huruf besar-kecil), format (`.jpg`, `.png`, `.mp4`), dan dimensi aset yang aktif dipakai oleh `index.html` dan `script.js` di `e:\LANDING PAGE\assets\`. Jangan me-rename file aset di disk agar referensi di kode tetap cocok.

---

## 1. Profile & Hero

| Slot | Lokasi File | Dimensi / Rasio | Keterangan |
|---|---|---|---|
| Foto Profil Desainer | `assets/about/PP.jpg` | `3560 x 4501 px` | Foto profil pada section `#tentang` |
| Karya Unggulan Hero | `assets/hero/hero-featured.jpg` | `4000 x 2800 px` | Cover visual utama di Hero (`object-fit: contain`) |

---

## 2. Chapter 01: Brand Identity (`assets/brand/`)

Setiap studi kasus menampilkan kartu cover di halaman utama dan galeri vertikal tanpa celah (`.modal-gallery-seamless`) di dalam modal studi kasus.

### Athena (Perfume Brand - 15 file)
- Cover utama: `assets/brand/athena/cover.jpg` (`8001 x 4501 px`, 16:9)
- Galeri modal (`script.js`): `cover.jpg`, lalu `Artboard 1.jpg`, `Artboard 2.jpg`, `Artboard 3.jpg`, `Artboard 5.jpg` s/d `Artboard 15.jpg` (`Artboard 4` tidak ada di folder).

### VECTR (Tech & Wearable - 13 file)
- Cover utama: `assets/brand/vectr/Cover.jpg` (`8000 x 4500 px`, 16:9)
- Galeri modal (`script.js`): `Artboard 1.jpg` s/d `Artboard 12.jpg` (`8000 x 4500 px`).

### Coralis (Streetwear Clothing - 16 file)
- Cover utama: `assets/brand/coralis/Cover.jpg` (`4000 x 5000 px`, 4:5)
- Galeri modal (`script.js`): `Artboard 1.jpg` s/d `Artboard 15.jpg`.

### Trackr (Running & Fitness - 15 file)
- Cover utama: `assets/brand/trackr/cover.jpg` (`1400 x 1338 px`)
- Galeri modal (`script.js`): `Artboard 1.jpg` s/d `Artboard 14.jpg`.

---

## 3. Chapter 02: Social Media Design (`assets/social/`)

Seluruh aset social media memakai rasio **3:4 (`1080 x 1440` ratio)** tanpa crop (`object-fit: contain`). Video MP4 diputar sebagai preview tanpa suara (`muted`) dengan tombol `Pause motion / Play motion` serta kontrol pemutaran lengkap di Lightbox.

### Moodcha (`assets/social/moodcha/` - 10 file)
- Phone Preview: `cover.mp4` (`1440 x 1920 px`, 3:4 MP4)
- Feed Grid 1-9: `Artboard 1.jpg`, `Artboard 2.mp4`, `Artboard 3.jpg` s/d `Artboard 7.jpg`, `Artboard 8.mp4`, `Artboard 9.jpg`

### Maki-Maki (`assets/social/maki-maki/` - 10 file)
- Phone Preview: `COVER.mp4` (`1440 x 1920 px`, 3:4 MP4)
- Feed Grid 1-9: `Artboard 1.png`, `Artboard 2.mp4`, `Artboard 3.png` s/d `Artboard 7.png`, `Artboard 8.mp4`, `Artboard 9.png`

### Amber (`assets/social/amber/` - 10 file)
- Phone Preview: `Cover.mp4` (`1440 x 1920 px`, 3:4 MP4)
- Feed Grid 1-9: `FEED 1.png`, `FEED 2.mp4`, `FEED 3.png` s/d `FEED 7.png`, `feed 8.mp4`, `FEED 9.png`

### Roast & Rune (`assets/social/roast-and-rune/` - 10 file)
- Phone Preview: `COVER.png` (`4500 x 6001 px`, 3:4 PNG)
- Feed Grid 1-9: `FEED 1.png` s/d `FEED 9.png`

---

## 4. Chapter 03: Poster Design (`assets/posters/` - 12 file)

Diurutkan secara numerik natural (`Asset 1.jpg` s/d `Asset 12.jpg`) dengan rasio asli tiap gambar:
- **Promo & F&B (2):** `Asset 1.jpg` (`2618 x 3489 px`), `Asset 2.jpg` (`2618 x 3489 px`)
- **Cinematic & Event (10):** `Asset 3.jpg`, `Asset 4.jpg`, `Asset 6.jpg`, `Asset 7.jpg`, `Asset 11.jpg`, `Asset 12.jpg` (`1463 x 1802 px`); `Asset 5.jpg` (`1462 x 1802 px`); `Asset 8.jpg` (`1275 x 1802 px`); `Asset 9.jpg` (`1274 x 1802 px`); `Asset 10.jpg` (`1352 x 1802 px`)

---

## 5. Konfigurasi Kontak & Konten yang Belum Tersedia

- **Kontak aktif (`index.html` & `script.js`):**
  - WhatsApp owner (`WHATSAPP_NUMBER`): `6285111602001` (draft dibuka lewat `https://wa.me/6285111602001?text=...` tanpa kirim otomatis)
  - Email: `nookspacestd@gmail.com`
  - Instagram: `@mustofa_affani`
  - Behance: `behance.net/nookspacestudio`
- **Konten yang masih menunggu materi final dari pemilik portfolio:**
  1. Ringkasan kampanye (campaign summary) untuk 4 brand Social Media (`Moodcha`, `Maki-Maki`, `Amber`, `Roast & Rune`) di `SOCIAL_BRANDS` (`script.js`). Saat ini sengaja dikosongkan (`summary: ''`) dan elemen teksnya disembunyikan (`hidden`) agar pengunjung tidak melihat teks placeholder.
  2. Jika nanti ingin menambahkan studi kasus **Packaging Design**, siapkan aset dan ringkasannya sebagai chapter atau kartu proyek baru.
