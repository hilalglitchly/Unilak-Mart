import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "UnilakMart - Pasar Kampus & Etalase UMKM Mahasiswa Unilak",
    short_name: "UnilakMart",
    description:
      "Platform jual-beli buku kuliah, barang kos layak pakai, dan produk UMKM mahasiswa Universitas Lancang Kuning dengan COD kampus 0% biaya admin.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#F0FDF4",
    theme_color: "#15803D",
    lang: "id",
    dir: "ltr",
    categories: ["shopping", "lifestyle"],
    icons: [
      {
        src: "/icon/192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon/512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon/maskable-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Pasang Listing",
        short_name: "+ Jual",
        description: "Jual buku kuliah, barang kos, atau produk UMKM gratis.",
        url: "/jual",
        icons: [{ src: "/icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Pesanan COD",
        short_name: "Pesanan",
        description: "Lihat jadwal pertemuan COD dan status pesanan aktif.",
        url: "/pesanan",
        icons: [{ src: "/icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Etalase UMKM",
        short_name: "UMKM",
        description: "Jelajahi karya dan jajanan UMKM mahasiswa Unilak.",
        url: "/?kat=umkm#katalog",
        icons: [{ src: "/icon/192", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
