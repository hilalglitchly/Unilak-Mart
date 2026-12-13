import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#15803D",
          border: "14px solid #111827",
          borderRadius: 40,
          color: "#FACC15",
          fontSize: 112,
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        U
      </div>
    ),
    { ...size }
  );
}
