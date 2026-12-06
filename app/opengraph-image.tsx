import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoBytes = await readFile(
  join(process.cwd(), "public/images/gcerf-official-logo.jpg"),
);
const logoSrc = `data:image/jpeg;base64,${logoBytes.toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            width: 680,
            height: 540,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* ImageResponse requires a native img element for embedded local assets. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt={siteConfig.name}
            width={680}
            height={680}
            style={{ width: 680, height: 680, objectFit: "cover", transform: "scale(1.5)" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
