<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]

<br />
<div align="center">
  <a href="https://unilak-mart.vercel.app">
    <img src="public/logo.svg" alt="UnilakMart Logo" width="96" height="96" />
  </a>

  <h1 align="center">UnilakMart</h1>

  <p align="center">
    Campus Marketplace & Student UMKM Storefront for Universitas Lancang Kuning (COD, 0% Admin Fee)
    <br />
    <a href="https://unilak-mart.vercel.app">View Live Demo</a>
    &middot;
    <a href="https://github.com/hilalglitchly/Unilak-Mart/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/hilalglitchly/Unilak-Mart/issues/new?labels=enhancement">Request Feature</a>
    <br />
    <br />
    <strong>English</strong> &middot; <a href="README.id.md">Bahasa Indonesia</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

**UnilakMart** is a campus marketplace and student UMKM showcase built for the Universitas Lancang Kuning (Unilak) academic community in Pekanbaru. Students can buy, sell, or give away textbooks, dorm essentials, and student-run UMKM products with direct cash-on-delivery (COD) meetups at designated campus spots and **0% platform fees**.

Key capabilities implemented in the codebase:
- **Student Identity & Privacy (UU PDP):** Registration enforces one account per Student ID (`NIM`) on `/daftar`, separates login (`/masuk`) and password reset (`/lupa-sandi`), stores Student ID card (`KTM`) uploads in a private Supabase Storage bucket, and auto-deletes verified KTM files once approved by an admin.
- **Protected WhatsApp Handshake:** Seller and buyer WhatsApp numbers stay hidden behind RLS/RPC (`get_order_counterparty_wa`) until a COD order reaches the `Dijadwalkan` status.
- **Safe COD Order Lifecycle & Moderation:** Atomic stock updates, buyer reviews, seller storefront pages (`/penjual/[slug]`), synced bookmarks (`saved_listings`), realtime notifications, a server-guarded `/admin` moderation panel, and scheduled maintenance via `/api/cron/maintenance`.
- **Responsive, Bilingual & Theme-Aware UI:** Supports Indonesian (`ID`) and English (`EN`), Light and pure-black OLED Dark Mode, plus dynamic OpenGraph metadata on listing and seller pages for WhatsApp link previews.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![Next.js][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Tailwind CSS][TailwindCSS]][Tailwind-url]
* [![Supabase][Supabase]][Supabase-url]
* [![Vercel][Vercel]][Vercel-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

Follow the steps below to run a local copy of UnilakMart. Without `.env.local`, the app starts in local preview mode; connect a Supabase project to enable real authentication, database persistence, storage, and realtime updates.

### Prerequisites

* **Node.js `>= 20.9.0`** and **npm**
  ```sh
  node -v
  npm -v
  ```
* A **Supabase** project (for live Postgres, Auth, Storage, and Realtime)

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/hilalglitchly/Unilak-Mart.git
   cd Unilak-Mart
   ```
2. Install npm packages
   ```sh
   npm install
   ```
3. Create `.env.local` from [`.env.example`](.env.example) and fill in your Supabase & site values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   CRON_SECRET=your-random-cron-secret
   ```
4. Apply the SQL migrations in `supabase/migrations/` in chronological order (`20261121000001_initial_schema.sql` through `20261122000002_enable_realtime.sql`) to your Supabase Postgres database.
5. Start the development server
   ```sh
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

Common scripts and routes available during development and deployment:

```sh
# Run unit tests
npm test

# Run ESLint checks
npm run lint

# Build for production
npm run build

# Start production server locally
npm run start
```

Main application routes:
- `/` - Campus catalog, category/faculty filters, UMKM showcase, and COD spot directory
- `/masuk`, `/daftar`, `/lupa-sandi` - NIM/email sign-in, student registration, and password recovery
- `/listing/[id]` - Product details, seller reviews, reporting, and COD request form
- `/penjual/[slug]` - Public seller storefront and buyer reviews
- `/jual` - Create a new listing with client-side image compression
- `/pesanan` - Buyer and seller COD timeline, WhatsApp unlock, and review submission
- `/profil` - Student profile, private KTM verification upload, listing manager, and saved items
- `/admin` - Server-protected moderation panel for KTM approvals, reports, users, categories, and COD spots
- `/api/cron/maintenance` - Scheduled lifecycle cleanup (configured daily in [`vercel.json`](vercel.json), authorized with `Authorization: Bearer <CRON_SECRET>`)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

- [x] Campus catalog, UMKM showcase, bilingual (`ID`/`EN`), and Light/OLED Dark Mode
- [x] NIM/Email authentication, KTM private verification, and UU PDP WhatsApp guard
- [x] Supabase Realtime notifications, atomic COD orders, and daily maintenance cron
- [x] Server-protected `/admin` panel, public seller storefronts, saved listings, and OpenGraph previews
- [ ] Built-in PWA web app manifest (`manifest.ts`) and default OpenGraph fallback image
- [ ] Campus-wide UAT feedback refinements and production rate-limiting

See the [open issues](https://github.com/hilalglitchly/Unilak-Mart/issues) for a full list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Contributions are welcome and help make UnilakMart better for the campus community.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Run checks before committing (`npm test && npm run lint && npm run build`)
4. Commit your Changes (`git commit -m "feat: add AmazingFeature"`)
5. Push to the Branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Muhamad Hilal Akram Asurus - [hilalasurus345@gmail.com](mailto:hilalasurus345@gmail.com)

Project Link: [https://github.com/hilalglitchly/Unilak-Mart](https://github.com/hilalglitchly/Unilak-Mart)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

* [othneildrew/Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Next.js Documentation](https://nextjs.org/docs)
* [Supabase Documentation](https://supabase.com/docs)
* [Img Shields](https://shields.io)
* [Lucide Icons](https://lucide.dev)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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
