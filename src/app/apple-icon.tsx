import { ImageResponse } from "next/og";
import { UnilakMartLogo } from "@/components/UnilakMartLogo";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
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
        }}
      >
        <UnilakMartLogo width={152} height={152} borderless />
      </div>
    ),
    { ...size }
  );
}
