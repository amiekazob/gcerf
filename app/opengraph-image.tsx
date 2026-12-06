import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  let logoSrc: string | undefined;

  try {
    const response = await fetch(
      new URL("/images/gcerf-official-logo.jpg", siteConfig.url),
    );
    if (response.ok) {
      const logoBytes = Buffer.from(await response.arrayBuffer());
      const mimeType =
        response.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
      logoSrc = `data:${mimeType};base64,${logoBytes.toString("base64")}`;
    }
  } catch {
    // Keep social previews available even if the logo asset cannot be fetched.
  }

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
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt={siteConfig.name}
              width={680}
              height={680}
              style={{ width: 680, height: 680, objectFit: "cover", transform: "scale(1.5)" }}
            />
          ) : (
            <div
              style={{
                color: "#0d321f",
                fontSize: 44,
                fontWeight: 700,
                textAlign: "center",
                padding: 48,
              }}
            >
              {siteConfig.name}
            </div>
          )}
        </div>
      </div>
    ),
    size,
  );
}
