import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "UnilakMart - Pasar Kampus & Etalase UMKM Mahasiswa Unilak",
    short_name: "UnilakMart",
    description:
      "Platform jual-beli buku kuliah, barang kos layak pakai, dan produk UMKM mahasiswa Universitas Lancang Kuning dengan COD kampus 0% biaya admin.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#15803D",
    lang: "id",
    icons: [
      {
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
