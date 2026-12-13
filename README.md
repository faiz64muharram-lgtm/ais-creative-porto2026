# Aiz Creative — Gerobak 3D Portfolio

    npm install
    npm run dev        # build produksi: npm run build

Satu gerobak 3D yang bisa diputar 360° (lihat juga bagian belakangnya).
- Tiang papan di kiri = menu, sama dengan tombol navigasi bawah. Klik menu -> kamera terbang ke objeknya:
  - Identitas = papan foto (kanan depan) · Skill = toples biji kopi di rak gerobak (isi toples = level)
  - Pengalaman = polaroid di tali jemuran (foto dari `experience[].images`) · Project = papan menu kopi (tiap baris = project, klik baris langsung buka detail)
  - Kontak = kotak surat
- Semua objek itu juga bisa diklik langsung
- TV di atas gerobak = video loop (klik untuk zoom)
- Tombol "Putar otomatis" dan "Lihat belakang" di kanan atas

## Semua konten = src/data/portfolio.js
- Tambah project: tambah satu objek di `projects` (tanpa batas jumlah; panel otomatis jadi grid + halaman detail)
- Tambah skill: tambah item di `skills[].items` (atau grup baru)
- Pengalaman: tambah objek di array-nya (isi bawaan = CONTOH, ganti dengan data aslimu)
- Testimoni sudah dihapus. Mau mengaktifkan lagi: tambah `{ id:"testimonials", label:"Testimoni", type:"testimonials" }` di `sections` dan array `testimonials: [{ name, role, text }]` — papan gabus otomatis muncul
- Menu baru: tambah di `sections` (type "text" dengan `content: [...]` untuk halaman bebas). Papan di tiang otomatis bertambah.
- Link "#" = tombol redup; email otomatis jadi mailto:

## Font
Bungee Inline (logo/papan), Syne (judul), Space Grotesk (teks), JetBrains Mono (label). Ganti di index.html + src/style.css + konstanta DF/HF/MF di src/scene/cart.js.

## Aset (public/assets/) — lihat README.txt di folder itu
profile.png (foto), tv.mp4 (video TV), projects/*.png (thumbnail), experience/*.jpg (foto pengalaman)

## Warna
Ubah di src/style.css (:root) dan konstanta GREEN di src/scene/cart.js
