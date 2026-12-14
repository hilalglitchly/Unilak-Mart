import { ImageResponse } from "next/og";
import { UnilakMartLogo } from "@/components/UnilakMartLogo";

export function generateImageMetadata() {
  return [
    {
      id: "192",
      size: { width: 192, height: 192 },
      contentType: "image/png",
      alt: "Ikon UnilakMart 192x192",
    },
    {
      id: "512",
      size: { width: 512, height: 512 },
      contentType: "image/png",
      alt: "Ikon UnilakMart 512x512",
    },
    {
      id: "maskable-512",
      size: { width: 512, height: 512 },
      contentType: "image/png",
      alt: "Ikon Adaptif UnilakMart 512x512",
    },
  ];
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const iconId = String(await id);
  const isMaskable = iconId === "maskable-512";
  const dimension = iconId === "192" ? 192 : 512;
  const logoSize = isMaskable ? 372 : dimension;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isMaskable ? "#15803D" : "transparent",
        }}
      >
        <UnilakMartLogo
          width={logoSize}
          height={logoSize}
          borderless={isMaskable}
        />
      </div>
    ),
    { width: dimension, height: dimension }
  );
}
