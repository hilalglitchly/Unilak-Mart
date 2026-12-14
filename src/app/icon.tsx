import { ImageResponse } from "next/og";
import { UnilakMartLogo } from "@/components/UnilakMartLogo";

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
        }}
      >
        <UnilakMartLogo width={192} height={192} />
      </div>
    ),
    { ...size }
  );
}
