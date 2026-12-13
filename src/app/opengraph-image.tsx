import { ImageResponse } from "next/og";

export const alt =
  "UnilakMart | Pasar Kampus & Etalase UMKM Mahasiswa Unilak";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F0FDF4",
          padding: 48,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#FFFFFF",
            border: "6px solid #111827",
            borderRadius: 36,
            padding: 52,
            boxShadow: "12px 12px 0px #111827",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#15803D",
                  border: "4px solid #111827",
                  borderRadius: 18,
                  color: "#FACC15",
                  fontSize: 40,
                  fontWeight: 900,
                }}
              >
                U
              </div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#111827",
                }}
              >
                unilakmart.id
              </div>
            </div>

            <div
              style={{
                display: "flex",
                background: "#FACC15",
                border: "3px solid #111827",
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 22,
                fontWeight: 800,
                color: "#111827",
              }}
            >
              0% Biaya Admin • COD Kampus
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                fontSize: 56,
                fontWeight: 900,
                lineHeight: 1.12,
                color: "#111827",
              }}
            >
              Pasar Kampus & Etalase UMKM Mahasiswa Unilak
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: "#334155",
              }}
            >
              Jual-beli buku kuliah, barang kos layak pakai, dan karya mahasiswa Universitas Lancang Kuning.
            </div>
          </div>

          <div style={{ display: "flex", gap: 16 }}>
            <div
              style={{
                display: "flex",
                background: "#DCFCE7",
                border: "3px solid #111827",
                borderRadius: 16,
                padding: "12px 20px",
                fontSize: 20,
                fontWeight: 800,
                color: "#14532D",
              }}
            >
              Verifikasi KTM (1 NIM, 1 Akun)
            </div>
            <div
              style={{
                display: "flex",
                background: "#FEF9C3",
                border: "3px solid #111827",
                borderRadius: 16,
                padding: "12px 20px",
                fontSize: 20,
                fontWeight: 800,
                color: "#111827",
              }}
            >
              Privasi WhatsApp UU PDP
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
