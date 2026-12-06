import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return new ImageResponse(
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          color: "#0d321f",
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        {siteConfig.name}
      </div>,
      size,
    );
  }

  const imageUrl = new URL(article.image, siteConfig.url);
  const imagePath = imageUrl.pathname.replace(/^\/+/, "");
  let imageBytes: Buffer | undefined;
  let responseMimeType: string | undefined;
  try {
    const imageResponse = await fetch(imageUrl);
    if (imageResponse.ok) {
      imageBytes = Buffer.from(await imageResponse.arrayBuffer());
      responseMimeType =
        imageResponse.headers.get("content-type")?.split(";")[0];
    }
  } catch {
    // Use a text preview if an article image is temporarily unavailable.
  }

  if (!imageBytes) {
    return new ImageResponse(
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0d321f",
          color: "#ffffff",
          fontSize: 48,
          fontWeight: 700,
          padding: 64,
          textAlign: "center",
        }}
      >
        {article.title}
      </div>,
      size,
    );
  }
  const extension = imagePath.split(".").at(-1)?.toLowerCase();
  const mimeType = responseMimeType ?? (
    extension === "svg"
      ? "image/svg+xml"
      : extension === "png"
        ? "image/png"
        : extension === "webp"
          ? "image/webp"
          : "image/jpeg"
  );
  const source = `data:${mimeType};base64,${imageBytes.toString("base64")}`;
  const fit: "contain" | "cover" = extension === "svg" ? "contain" : "cover";

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "#0d321f",
      }}
    >
      {/* ImageResponse requires a native img element to embed local cover assets. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={source}
        alt={article.imageAlt}
        width={1200}
        height={630}
        style={{ width: "100%", height: "100%", objectFit: fit }}
      />
    </div>,
    size,
  );
}
