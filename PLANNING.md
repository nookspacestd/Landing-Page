# Redesign Blueprint & Architecture Plan: Nookspace Portfolio (`www.nookspace.my.id`)

Dokumen ini merupakan panduan lengkap perancangan ulang (*redesign*) website portofolio **Nookspace** dengan mengadaptasi gaya **Editorial Swiss-Minimalism** (terinspirasi dari referensi portofolio kreatif kontemporer) yang dikombinasikan dengan identitas warna **Hitam Pekat (Obsidian), Biru Royal (Royal Blue), dan Putih Bersih (Crisp White)**.

---

## 1. Visi Desain & Arah Estetika

* **Nama Konsep:** *Royal Editorial Minimalism*
* **Karakter Visual:** Tegas, berwibawa, *artsy*, modern, dan berfokus pada penceritaan visual (*visual storytelling*) serta kejelasan tipografi.
* **Pergeseran Pengalaman Pengguna:** Mengubah tampilan portofolio konvensional menjadi pengalaman *editorial* yang terstruktur rapi menggunakan *grid* Swiss, garis pembatas tipis (*hairline dividers*), kontras tinggi antar-bagian (gelap ke terang), serta interaksi kartu bertumpuk (*stacked card carousel*).

---

## 2. Sistem Warna (Color Tokens)

Pemilihan warna dirancang untuk menjaga keterbacaan tinggi (*WCAG AA/AAA compliant*) sekaligus menonjolkan kedalaman **Royal Blue** di atas latar hitam maupun putih.

| Token Name | Hex Code | Peran & Penggunaan Utama |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#07080B` | Latar belakang utama untuk *Hero*, *Services*, *About*, dan *Footer*. Memiliki *cool undertone* agar menyatu dengan biru. |
| `--bg-surface-dark` | `#0F1219` | Warna permukaan kartu gelap, *input field* formulir kontak, dan *hover state* baris layanan. |
| `--bg-crisp-white` | `#F8FAFC` | Latar belakang kontras tinggi untuk *Navbar*, *Marquee Ticker*, dan bagian *Selected Projects* (atau mode terang). |
| `--royal-primary` | `#1D4ED8` | Warna aksen utama: tombol CTA *pill*, lingkaran ikon panah, indikator aktif, dan garis sorotan. |
| `--royal-deep` | `#1E3A8A` | Warna kedalaman untuk gradasi bayangan dan efek pendaran luar (*outer radial glow*). |
| `--royal-luminous` | `#3B82F6` | Aksen biru royal terang khusus untuk teks penomoran indeks (`#01`, `01`) di atas latar hitam agar kontras tetap tajam. |
| `--text-on-dark` | `#F8FAFC` | Warna judul utama dan teks paragraf pada bagian berlatar gelap. |
| `--text-muted-dark` | `#94A3B8` | Teks sekunder, deskripsi singkat, dan label metadata pada latar gelap. |
| `--text-on-light` | `#090B10` | Warna judul dan teks utama pada bagian berlatar putih bersih. |
| `--border-hairline` | `rgba(255,255,255,0.12)` | Garis pembatas horizontal tipis khas gaya *editorial* (pada latar terang menggunakan `rgba(9,11,16,0.12)`). |

---

## 3. Tipografi & Hierarki Teks

Menggunakan perpaduan huruf *Geometric Sans-Serif* yang bersih, tebal pada judul (*tight tracking*), dan sangat nyaman dibaca pada ukuran kecil.

* **Primary Display Font:** `Plus Jakarta Sans` atau `Space Grotesk` (Weight: `700 Bold` / `800 ExtraBold`)
  * *Hero Headline:* `clamp(2.75rem, 6vw, 5.25rem)`, `line-height: 1.05`, `letter-spacing: -0.03em`.
  * *Section Headline:* `clamp(2.25rem, 4.5vw, 4rem)`, `line-height: 1.08`, `letter-spacing: -0.025em`.
* **Body & UI Font:** `Plus Jakarta Sans` atau `Inter` (Weight: `400 Regular`, `500 Medium`, `600 SemiBold`)
  * *Body Copy:* `1rem` (`16px`), `line-height: 1.6`, maksimal lebar baca `60ch`.
  * *Index & Micro Labels:* `0.75rem` – `0.875rem` (`12px–14px`), menggunakan warna `--royal-luminous` atau `--royal-primary`.

---

## 4. Arsitektur Halaman & Struktur Section

### A. Navigation Bar (Header)
* **Tata Letak:** *Sticky top bar* dengan latar putih bersih (`#F8FAFC`) dan garis bawah tipis (atau transparan adaptif saat *scroll*).
* **Elemen Kiri:** Monogram / Logo **Nookspace** berwarna Biru Royal (`#1D4ED8`).
* **Elemen Tengah:** Tautan navigasi minimalis: `Home`, `Work`, `Services`, `About`, `Contact` (halaman aktif ditandai dengan teks biru royal atau *pill border* tipis).
* **Elemen Kanan:**
  * Tombol *Theme Toggle* (ikon bulan/matahari bulat untuk beralih antara *Obsidian Dark* dan *Crisp Light Mode*).
  * Tombol menu bulat (*hamburger*) untuk tampilan *mobile* atau *quick drawer*.

### B. Hero Section (High-Contrast Dark + Royal Glow)
* **Container:** Kotak besar dengan sudut bawah membulat (`border-radius: 0 0 32px 32px`) berlatar `#07080B`.
* **Visual Focal Point (Sisi Kanan):**
  * Potret / visual utama *founder* atau karya ikonik Nookspace dengan filter *monochrome* (hitam-putih kontras tinggi).
  * Di belakang objek ditempatkan efek **Radial Royal Blue Glow** (`radial-gradient(circle, #2563EB 0%, #1E3A8A 42%, #07080B 75%)`).
* **Konten Teks (Sisi Kiri):**
  * *Intro Kecil:* `Hey, welcome to Nookspace —`
  * *Headline Utama:* **Digital & Brand Designer.** (atau disesuaikan dengan spesialisasi utama Anda).
  * *Sub-headline:* Kalimat pernyataan nilai yang singkat dan tegas (*"Designing digital spaces & brands with intention."*).
  * *Dual CTA Buttons:*
    1. **Primary Pill Button:** Latar putih (`#FFFFFF`), teks hitam (`#090B10`) `"See the work"`, dilengkapi ikon lingkaran Biru Royal (`#1D4ED8`) dengan panah putih di sisi kanan.
    2. **Secondary Pill Button:** Latar transparan dengan *border* putih tipis `"Start a project"`.
* **Bottom Hero Pillar Grid (3 Kolom):**
  * Dipisahkan oleh garis horizontal tipis di atasnya:
    * `#01` *(Royal Blue)* — **Brand & Visual Identity**
    * `#02` *(Royal Blue)* — **UI/UX & Web Design**
    * `#03` *(Royal Blue)* — **Interactive Digital Experience**

### C. Marquee Ticker (Pita Teks Berjalan)
* **Latar Belakang:** Putih bersih (`#F8FAFC`), tinggi `56px`–`64px`.
* **Konten:** Teks berjalan mulus (*infinite horizontal scroll*) berisi keahlian Nookspace:
  `Brand Design ✦ UI/UX Design ✦ Web Development ✦ Visual Storytelling ✦ Design Systems ✦`
  *(Simbol bintang `✦` menggunakan warna Biru Royal `#1D4ED8`)*.

### D. Selected Projects (Interactive Stacked Card Carousel)
* **Latar Belakang:** Putih bersih (`#F8FAFC`) untuk menciptakan kontras visual yang dramatis setelah *hero section* yang gelap.
* **Header Section:**
  * Label kecil Biru Royal: `Behind the designs`
  * Judul besar hitam: **Selected projects**
* **Komponen Utama (Coverflow / Fanned Card Slider):**
  * Menampilkan 5–6 proyek unggulan Nookspace dalam bentuk kartu vertikal membulat (`border-radius: 24px`) yang disusun bertumpuk dan sedikit menyebar ke kiri-kanan (*3D perspective stack*).
  * Kartu tengah berada di posisi paling depan dengan skala penuh dan bayangan halus; kartu di sampingnya sedikit mengecil dan meredup.
  * Di sudut kiri bawah tiap kartu tercantum **Judul Proyek** dan **Status** (`Completed` / `Case Study`).
* **Navigasi & Kontrol Bawah Kartu:**
  * Tombol panah kiri bulat + Indikator angka dinamis (`01 / 06 • Nama Proyek`) + Tombol panah kanan bulat berbingkai Biru Royal.
  * Di bawahnya terdapat tombol kapsul besar: **`[ Open Project Name (→) ]`** dengan lingkaran panah berwarna Biru Royal.

### E. Halaman / Section Work (Katalog Proyek Lengkap)
* **Latar Belakang:** Obsidian Black (`#07080B`).
* **Header:** Judul besar **Work** di kiri, deskripsi singkat & total jumlah proyek (`06 projects` berwarna Biru Royal) di kanan.
* **Search & Category Filter:**
  * *Search bar* panjang berbingkai tipis untuk mencari proyek berdasarkan nama/kata kunci.
  * *Filter Pills:* `All` (aktif dengan latar Biru Royal `#1D4ED8`), `UI/UX`, `Branding`, `Web Design`.
* **Project Grid (3 atau 4 Kolom):**
  * Kartu *thumbnail* membulat dengan tombol `Share` melayang di pojok kanan atas gambar.
  * Metadata di bawah gambar: Judul proyek, nomor urut (`01`, `02`), *badge* status berbingkai Biru Royal, dan ringkasan 2–3 baris.

### F. Services Section ("What Nookspace does.")
* **Latar Belakang:** Obsidian Black (`#07080B`).
* **Struktur Editorial List:**
  * Header besar **What Nookspace does.** sejajar dengan sub-teks filosofi kerja di sisi kanan.
  * Daftar layanan berbentuk baris penuh (*full-width rows*) yang dipisahkan garis horizontal tipis:
    * `01` **Brand Identity** + deskripsi singkat + tombol lingkaran panah di kanan.
    * `02` **UI/UX & Product Design** + deskripsi singkat + tombol lingkaran panah di kanan.
    * `03` **Web Design & Interactive Build** + deskripsi singkat + tombol lingkaran panah di kanan.
  * *Interaksi Hover:* Saat kursor diarahkan ke baris layanan, baris bergeser sedikit ke kanan, nomor indeks menyala Biru Royal, dan lingkaran panah terisi warna Biru Royal (`#1D4ED8`).

### G. About Section ("Design with intention.")
* **Latar Belakang:** Obsidian Black (`#07080B`).
* **Tata Letak Asimetris 2 Kolom:**
  * *Atas:* Headline besar 2–3 baris tentang identitas Nookspace + paragraf pengantar di kanan.
  * *Bawah Kiri:* Foto potret atau *workspace* hitam-putih dengan pendaran cahaya **Royal Blue Glow** di sudut kanan atas bingkai foto.
  * *Bawah Kanan:* Narasi pendekatan kerja Nookspace + tombol kapsul `Work with Nookspace (→)` dan tautan sosial media (Dribbble / Behance / Instagram).

### H. Contact Section ("Let's talk.") & Footer
* **Quick Action Pills:** Tombol `Message on WhatsApp (→)` dan `Email me` tepat di bawah judul besar **Let's talk.**
* **Formulir Kontak Minimalis (2 Kolom):**
  * Input `Name`, `Email`, `Organisation (optional)`, `Service` (*dropdown*), `Project description` (*textarea*), dan `Budget (optional)`.
  * Tombol kirim utama: **`Send enquiry`** berbentuk kapsul solid berwarna **Biru Royal (`#1D4ED8`)** dengan teks putih.
* **Footer:**
  * Kiri: Hak cipta `© Nookspace. Designed with intention.` + tombol interaktif `Sound on/off` (opsional untuk efek audio klik halus).
  * Kanan: Ikon lingkaran sosial media (LinkedIn, X, Instagram, WhatsApp, Email) dengan efek *hover* border Biru Royal.

---

## 5. Spesifikasi Teknis & Performa

1. **Tech Stack yang Direkomendasikan:**
   * **Opsi 1 (Modern Static / Single Page):** HTML5, Tailwind CSS, Vanilla JavaScript (ringan, cepat dimuat, dan mudah di-deploy di Vercel/Netlify/GitHub Pages untuk domain `www.nookspace.my.id`).
   * **Opsi 2 (Component-Based):** Next.js / React + Tailwind CSS + Framer Motion (untuk transisi halaman dan animasi *stacked card* yang lebih kompleks).
2. **Standar Animasi & Interaksi:**
   * Durasi transisi standar: `300ms – 500ms` dengan kurva `cubic-bezier(0.22, 1, 0.36, 1)` agar terasa halus dan premium.
   * Mendukung gestur *swipe/drag* pada perangkat layar sentuh (*mobile/tablet*) maupun navigasi *keyboard* (`ArrowLeft` / `ArrowRight`) pada karosel proyek.
3. **SEO & Metadata (`www.nookspace.my.id`):**
   * Pengaturan *Open Graph tags* dengan *thumbnail* kartu portofolio beraksen Biru Royal.
   * *Semantic HTML* (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) dan atribut `alt` deskriptif pada seluruh gambar studi kasus.

---

## 6. Tahapan Eksekusi (Implementation Roadmap)

* **Fase 1 — Persiapan Konten & Aset:** Mengumpulkan data proyek dari situs `nookspace.my.id` saat ini (judul, deskripsi studi kasus, kategori, *thumbnail* resolusi tinggi, dan foto profil *monochrome*).
* **Fase 2 — Setup Design System:** Membangun variabel warna (`Obsidian`, `Royal Blue`, `Crisp White`), skala tipografi, dan komponen dasar (*Pill Buttons*, *Hairline Dividers*, *Theme Switcher*).
* **Fase 3 — Pembangunan Halaman Utama (Home):** Mengimplementasikan *Hero Section* dengan *Royal Blue Glow*, *Marquee Ticker*, dan *Interactive Stacked Card Carousel*.
* **Fase 4 — Pembangunan Halaman Pendukung & Interaksi:** Membangun katalog *Work* (dengan fitur *search* & *filter*), daftar *Services*, *About*, dan formulir *Contact* yang terhubung ke email/WhatsApp.
* **Fase 5 — Optimasi & Deployment:** Pengujian responsivitas (*mobile, tablet, desktop*), optimasi ukuran gambar (`WebP`), dan publikasi ke domain `www.nookspace.my.id`.