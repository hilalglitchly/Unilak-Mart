# UnilakMart Design Direction

> Reading this as: Pasar kampus dan etalase UMKM mahasiswa Universitas Lancang Kuning Pekanbaru, bergaya neo-brutalist kartun kampus yang hangat dan lugas, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Brand Identity & Personality

- **Product:** UnilakMart (`unilakmart.id`), pasar kampus khusus mahasiswa aktif Universitas Lancang Kuning dengan transaksi tatap muka COD tunai (0% biaya admin) dan verifikasi KTM.
- **Voice:** Ramah, lugas, jujur, bebas jargon pemasaran AI, dan membumi dengan istilah kampus Unilak (KTM, NIM, titik COD, fakultas Unilak).
- **Identity Motif:** Garis tepi tegas (`2px` solid) dipadu bayangan offset datar pada elemen elevasi utama, serta palet hijau-kuning Lancang Kuning yang berulang di logo perahu-keranjang 4A, ilustrasi mahasiswa almamater kuning, dan tombol aksi primer.

## Color System (R-01, R-25, R-29)

Palet dibatasi pada **2 warna inti kampus + 1 warna status bahaya + netral**, tanpa gradien hiasan atau glow.

| Token | Light Mode | Dark Mode (AMOLED) | Role & Reason (R-31) |
|---|---|---|---|
| Base Surface | `#FFFFFF` / `#F8FAFC` | `#000000` / `#0A0A0A` | Kanvas bersih agar foto produk mahasiswa menjadi pusat perhatian utama. |
| Brand Mint Surface | `#F0FDF4` / `#DCFCE7` | `#0B1F13` | Memberi identitas hijau kampus pada Hero dan strip COD tanpa menurunkan kontras teks. |
| Primary Brand (Hijau Unilak) | `#15803D` (`#14532D` teks di mint) | `#15803D` (tombol) / `#4ADE80` (teks) | Warna aksi utama (Masuk, Pesan COD, Jelajahi Katalog) yang selaras identitas Unilak (`5.02:1` teks putih). |
| Deliberate Accent (Kuning Lancang Kuning) | `#FACC15` (teks `#111827`) | `#FACC15` (teks `#111827`) | Aksen tunggal untuk momen kunci: CTA jualan (`+ Jual`), status UMKM, dan fokus keyboard di Dark Mode (`11.58:1`). |
| Destructive / Alert | `#991B1B` di `#FEF2F2` | `#FCA5A5` di `#260B0B` | Khusus kesalahan, stok habis, dan tombol keluar/hapus (`7.60:1`). |
| Borders & Dividers | `#111827` (kontrol primer), `#475569` / `#111827/60` (sekunder, >=3:1) | `#737373` (`4.18:1` di `#0A0A0A`), `#525252` hanya untuk dekoratif | Menjamin batas seluruh kontrol interaktif lolos WCAG 1.4.11 (>=3:1) di kedua tema. |

## Typography (R-06)

- **Primary Font:** `Plus Jakarta Sans` (Google Fonts, `next/font/google`).
- **Reason (R-31):** Dirancang di Indonesia dengan proporsi geometris-humanis yang terbuka, tajam saat merender nominal Rupiah dan judul produk rapat di kartu mobile, serta menghindari font default template Next.js (`Geist` / `Inter`).
- **Heading & Label Rules:** Gunakan sentence case natural untuk heading dan label navigasi; hindari `uppercase` berjarak lebar (`tracking-wider`) pada judul seksi atau label dekoratif.

## Border Radius Hierarchy (R-11)

Variasi radius digunakan sebagai penanda hierarki visual, bukan `rounded-full` untuk semua komponen:

- `rounded-3xl` / `rounded-2xl`: Kontainer besar (Hero, kartu produk, panel formulir, modal).
- `rounded-xl`: Input, select, chip filter kategori, tombol sekunder, dan tombol ikon utilitas (`44px x 44px`).
- `rounded-full`: Dikhususkan untuk **CTA aksi primer** (`Jelajahi Katalog`, `+ Pasang Listing`, `+ Jual`, `Pesan COD`) dan **lencana angka/status ringkas** (counter notifikasi & pesanan aktif).

## Elevation & Shadow Cap (R-12)

Bayangan offset datar (`shadow-[3px_3px_0px_#111827]` / `shadow-[4px_4px_0px_#111827]`) dipakai selektif sebagai penanda elevasi utama:
- **Selalu elevasi:** Hero utama, dialog/modal aktif, toast notifikasi, dan CTA utama Hero/Auth.
- **Elevasi saat interaksi:** Kartu produk katalog saat hover (`hover:shadow-[4px_4px_0px_#111827]`).
- **Tetap datar:** Header, filter bar, kartu footer, kotak info sekunder, dan tombol utilitas.

## Icons & Illustrations (R-04, R-22)

- **Logo & Hero Artwork:** Menggunakan aset orisinal UnilakMart (`UnilakMartLogo` konsep perahu Lancang Kuning + keranjang 4A, dan `HeroCodIllustration` dua mahasiswa almamater kuning bertransaksi COD di gedung kampus Unilak).
- **UI Icons:** Ikon hanya dipakai bila memperjelas fungsi kontrol (cari, simpan, WhatsApp, tema, tutup, kembali ke atas), bukan panah dekoratif di setiap tautan teks atau ikon identik berulang di setiap baris daftar.

## Motion & Transitions (R-19, RHYTHM 2 / MOTION 2)

- **Route Transitions:** Native React `<ViewTransition>` + `.page-transition-stage` (`180ms` masuk) dengan header dan bottom nav tetap terjangkar.
- **Micro-interactions:** Zoom foto kartu halus saat hover (`.card-zoom-img`), masuk 1 kali pada ilustrasi hero (`.hero-reveal`), pop-in toast/dialog via `@starting-style`. Tidak ada animasi loop tanpa henti.
- **Accessibility:** Semua gerak non-esensial dibungkus `@media (prefers-reduced-motion: no-preference)`.

## Layout & Mobile Reflow (R-03, R-05)

- **Desktop/Tablet/Mobile:** Grid katalog berubah mulus `2 -> 3 -> 5` kolom; strip UMKM horizontal snap di mobile menjadi `2 -> 3` kolom di tablet/desktop. Hero mobile menggunakan skala rapat dan 2 CTA sejajar agar etalase segera terlihat di layar pertama HP.
- **Mobile Header & Bottom Nav:** Header mobile fokus pada brand `unilakmart.id`, lonceng notifikasi, dan tombol `Menu` (toggle Bahasa & Tema berada rapi di dalam drawer `Menu` agar baris atas tidak sesak). Bottom nav menampilkan 5 tujuan utama (`Beranda`, `Cari`, `Jual`, `Pesanan`, `Masuk`/`Profil`) dengan ikon + label singkat terlihat (`10px`) dan tap target `>= 44px`.
- **Footer Web vs Mobile PWA:** Footer asimetris 3 bagian (Identitas & Alamat Kampus + Grup Tautan Kampus & Akun + Ringkasan Privasi UU PDP) hanya tampil di layar desktop/tablet web (`md+` non-standalone). Di tampilan mobile dan mobile PWA (`< 768px` serta `display-mode: standalone` di bawah `1024px`), footer web dihapus sepenuhnya agar rasa aplikasi mobile bersih, dengan padding bawah aman (`safe-area-inset-bottom`) agar konten tidak tertutup bottom nav. Banner CTA footer disembunyikan di halaman formulir `/jual`, `/masuk`, `/daftar`, `/lupa-sandi`, atau `/admin`.
