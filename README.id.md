<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]

<br />
<div align="center">
  <a href="https://unilak-mart.vercel.app">
    <img src="public/logo.svg" alt="Logo UnilakMart" width="96" height="96" />
  </a>

  <h1 align="center">UnilakMart</h1>

  <p align="center">
    Pasar Kampus & Etalase UMKM Mahasiswa Universitas Lancang Kuning (COD, 0% Biaya Admin)
    <br />
    <a href="https://unilak-mart.vercel.app">Lihat Demo Live</a>
    &middot;
    <a href="https://github.com/hilalglitchly/Unilak-Mart/issues/new?labels=bug">Laporkan Bug</a>
    &middot;
    <a href="https://github.com/hilalglitchly/Unilak-Mart/issues/new?labels=enhancement">Ajukan Fitur</a>
    <br />
    <br />
    <a href="README.md">English</a> &middot; <strong>Bahasa Indonesia</strong>
  </p>
</div>

<details>
  <summary>Daftar Isi</summary>
  <ol>
    <li>
      <a href="#tentang-proyek">Tentang Proyek</a>
      <ul>
        <li><a href="#dibangun-dengan">Dibangun Dengan</a></li>
      </ul>
    </li>
    <li>
      <a href="#memulai">Memulai</a>
      <ul>
        <li><a href="#prasyarat">Prasyarat</a></li>
        <li><a href="#instalasi">Instalasi</a></li>
      </ul>
    </li>
    <li><a href="#penggunaan">Penggunaan</a></li>
    <li><a href="#peta-jalan">Peta Jalan</a></li>
    <li><a href="#berkontribusi">Berkontribusi</a></li>
    <li><a href="#lisensi">Lisensi</a></li>
    <li><a href="#kontak">Kontak</a></li>
    <li><a href="#ucapan-terima-kasih">Ucapan Terima Kasih</a></li>
  </ol>
</details>

## Tentang Proyek

**UnilakMart** adalah platform pasar kampus dan etalase UMKM mahasiswa untuk sivitas Universitas Lancang Kuning (Unilak) Pekanbaru. Mahasiswa dapat menjual, membeli, atau membagikan buku kuliah, perlengkapan kos layak pakai, serta produk UMKM mahasiswa dengan transaksi tunai tatap muka (COD) di titik kampus dan **0% biaya admin**.

Fitur utama yang sudah tersedia di kode sumber:
- **Identitas Mahasiswa & Privasi (UU PDP):** Pendaftaran membatasi satu akun per Nomor Induk Mahasiswa (`NIM`) di `/daftar`, memisahkan halaman masuk (`/masuk`) dan atur ulang kata sandi (`/lupa-sandi`), menyimpan unggahan foto KTM pada bucket privat Supabase Storage, serta menghapus otomatis berkas KTM setelah disetujui admin.
- **Perlindungan Nomor WhatsApp:** Nomor WhatsApp penjual dan pembeli disembunyikan di balik RLS/RPC (`get_order_counterparty_wa`) dan baru terbuka setelah status pesanan COD mencapai `Dijadwalkan`.
- **Siklus Pesanan COD & Moderasi:** Pembaruan stok atomik, ulasan pembeli, halaman etalase penjual (`/penjual/[slug]`), sinkronisasi bookmark (`saved_listings`), notifikasi realtime, panel moderasi `/admin` yang dilindungi di sisi server, serta pembersihan terjadwal lewat `/api/cron/maintenance`.
- **Antarmuka Responsif, Bilingual & Ramah Tema:** Mendukung bahasa Indonesia (`ID`) dan Inggris (`EN`), Mode Terang dan Mode Gelap OLED (`#000000`), serta metadata OpenGraph dinamis pada halaman produk dan etalase penjual untuk preview tautan WhatsApp.

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

### Dibangun Dengan

* [![Next.js][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Tailwind CSS][TailwindCSS]][Tailwind-url]
* [![Supabase][Supabase]][Supabase-url]
* [![Vercel][Vercel]][Vercel-url]

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Memulai

Ikuti langkah berikut untuk menjalankan UnilakMart secara lokal. Tanpa `.env.local`, aplikasi berjalan dalam mode pratinjau lokal; hubungkan proyek Supabase untuk mengaktifkan autentikasi, database, penyimpanan privat, dan notifikasi realtime secara penuh.

### Prasyarat

* **Node.js `>= 20.9.0`** dan **npm**
  ```sh
  node -v
  npm -v
  ```
* Proyek **Supabase** aktif (Postgres, Auth, Storage, dan Realtime)

### Instalasi

1. Clone repositori ini
   ```sh
   git clone https://github.com/hilalglitchly/Unilak-Mart.git
   cd Unilak-Mart
   ```
2. Pasang dependensi npm
   ```sh
   npm install
   ```
3. Salin [`.env.example`](.env.example) menjadi `.env.local` lalu isi kunci Supabase dan URL situs Anda:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   CRON_SECRET=your-random-cron-secret
   ```
4. Jalankan migrasi SQL di folder `supabase/migrations/` secara berurutan (`20261121000001_initial_schema.sql` sampai `20261122000002_enable_realtime.sql`) ke database Postgres Supabase Anda.
5. Jalankan server pengembangan
   ```sh
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Penggunaan

Perintah npm dan rute utama yang tersedia selama pengembangan maupun produksi:

```sh
# Menjalankan unit test
npm test

# Menjalankan pemeriksaan ESLint
npm run lint

# Membuat build produksi
npm run build

# Menjalankan server produksi secara lokal
npm run start
```

Daftar rute utama aplikasi:
- `/` - Katalog kampus, filter kategori/fakultas, etalase UMKM, dan daftar titik COD
- `/masuk`, `/daftar`, `/lupa-sandi` - Halaman masuk NIM/email, pendaftaran mahasiswa, dan pemulihan kata sandi
- `/listing/[id]` - Detail produk, ulasan penjual, laporan barang, dan form pengajuan COD
- `/penjual/[slug]` - Halaman etalase publik penjual dan kumpulan ulasan pembeli
- `/jual` - Pasang listing baru dengan kompresi gambar otomatis di browser
- `/pesanan` - Lini masa COD pembeli/penjual, buka nomor WhatsApp, dan kirim ulasan
- `/profil` - Profil mahasiswa, unggah verifikasi KTM privat, kelola listing, dan daftar simpanan
- `/admin` - Panel moderasi admin (verifikasi KTM, laporan, pengguna, kategori, dan titik COD)
- `/api/cron/maintenance` - Endpoint pemeliharaan harian (terjadwal di [`vercel.json`](vercel.json) dengan otorisasi `Authorization: Bearer <CRON_SECRET>`)

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Peta Jalan

- [x] Katalog kampus, etalase UMKM, dukungan bilingual (`ID`/`EN`), dan Mode Gelap OLED
- [x] Autentikasi NIM/Email, verifikasi KTM privat, dan penjaga privasi WhatsApp UU PDP
- [x] Notifikasi realtime Supabase, pesanan COD atomik, dan cron pemeliharaan harian
- [x] Panel `/admin` terlindungi server-side, etalase penjual publik, simpanan, dan preview OpenGraph
- [ ] Manifest PWA bawaan (`manifest.ts`) dan gambar fallback OpenGraph default
- [ ] Penyempurnaan hasil uji coba kampus (UAT) dan pembatasan laju permintaan produksi

Lihat [daftar issue terbuka](https://github.com/hilalglitchly/Unilak-Mart/issues) untuk daftar lengkap usulan fitur dan kendala yang diketahui.

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Berkontribusi

Kontribusi sangat terbuka untuk membuat UnilakMart semakin bermanfaat bagi mahasiswa Unilak.

1. Fork repositori ini
2. Buat branch fitur baru (`git checkout -b feature/FiturBaru`)
3. Jalankan pemeriksaan sebelum commit (`npm test && npm run lint && npm run build`)
4. Commit perubahan Anda (`git commit -m "feat: add FiturBaru"`)
5. Push ke branch tersebut (`git push origin feature/FiturBaru`)
6. Ajukan Pull Request

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Lisensi

Didistribusikan di bawah Lisensi MIT. Lihat [`LICENSE`](LICENSE) untuk informasi lebih lanjut.

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Kontak

Muhamad Hilal Akram Asurus - [hilalasurus345@gmail.com](mailto:hilalasurus345@gmail.com)

Tautan Proyek: [https://github.com/hilalglitchly/Unilak-Mart](https://github.com/hilalglitchly/Unilak-Mart)

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

## Ucapan Terima Kasih

* [othneildrew/Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Next.js Documentation](https://nextjs.org/docs)
* [Supabase Documentation](https://supabase.com/docs)
* [Img Shields](https://shields.io)
* [Lucide Icons](https://lucide.dev)

<p align="right">(<a href="#readme-top">kembali ke atas</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/hilalglitchly/Unilak-Mart.svg?style=for-the-badge
[contributors-url]: https://github.com/hilalglitchly/Unilak-Mart/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/hilalglitchly/Unilak-Mart.svg?style=for-the-badge
[forks-url]: https://github.com/hilalglitchly/Unilak-Mart/network/members
[stars-shield]: https://img.shields.io/github/stars/hilalglitchly/Unilak-Mart.svg?style=for-the-badge
[stars-url]: https://github.com/hilalglitchly/Unilak-Mart/stargazers
[issues-shield]: https://img.shields.io/github/issues/hilalglitchly/Unilak-Mart.svg?style=for-the-badge
[issues-url]: https://github.com/hilalglitchly/Unilak-Mart/issues
[license-shield]: https://img.shields.io/github/license/hilalglitchly/Unilak-Mart.svg?style=for-the-badge
[license-url]: https://github.com/hilalglitchly/Unilak-Mart/blob/main/LICENSE

[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[TailwindCSS]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Supabase]: https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white
[Supabase-url]: https://supabase.com/
[Vercel]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[Vercel-url]: https://vercel.com/
