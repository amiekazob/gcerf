import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

function getCanonicalPath(metadata: Metadata): string | undefined {
  const canonical = metadata.alternates?.canonical;
  if (typeof canonical === "string") return canonical;
  if (canonical instanceof URL) return canonical.toString();
  return undefined;
}

function getPageTitle(metadata: Metadata): string {
  if (typeof metadata.title === "string") return metadata.title;
  if (
    metadata.title &&
    typeof metadata.title === "object" &&
    "absolute" in metadata.title &&
    typeof metadata.title.absolute === "string"
  ) {
    return metadata.title.absolute;
  }
  return `${siteConfig.name} | ${siteConfig.tagline}`;
}

function compactDescription(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  const maximumLength = 160;
  if (normalized.length <= maximumLength) return normalized;

  const excerpt = normalized.slice(0, maximumLength);
  const sentenceEnd = Math.max(
    excerpt.lastIndexOf("."),
    excerpt.lastIndexOf("?"),
    excerpt.lastIndexOf("!"),
  );
  if (sentenceEnd >= 120) return excerpt.slice(0, sentenceEnd + 1).trimEnd();

  const wordEnd = excerpt.lastIndexOf(" ");
  const cutoff = wordEnd >= 120 ? wordEnd : maximumLength - 1;
  return `${normalized.slice(0, cutoff).trimEnd()}…`;
}

function getSeoTitle(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  const institutionalTitle = `${siteConfig.name} | ${siteConfig.shortName}`;
  if (normalized === institutionalTitle) return institutionalTitle;

  const shortBrand = ` | ${siteConfig.shortName}`;
  const longBrandSuffix = ` | ${siteConfig.name}`;
  const base = normalized.startsWith(`${siteConfig.name} |`)
    ? normalized.slice(siteConfig.name.length + 3).trim()
    : normalized.endsWith(longBrandSuffix)
      ? normalized.slice(0, -longBrandSuffix.length).trimEnd()
      : normalized;
  if (base.length + shortBrand.length <= 70) return `${base}${shortBrand}`;

  const maximumBase = 70 - shortBrand.length - 1;
  const excerpt = base.slice(0, maximumBase);
  const wordEnd = excerpt.lastIndexOf(" ");
  const cutoff = wordEnd >= Math.floor(maximumBase * 0.75) ? wordEnd : maximumBase;
  return `${base.slice(0, cutoff).trimEnd()}…${shortBrand}`;
}

/** Adds page-specific social previews while preserving metadata already set by a route. */
export function withSeoMetadata(metadata: Metadata): Metadata {
  const title = getPageTitle(metadata);
  const description = compactDescription(
    typeof metadata.description === "string"
      ? metadata.description
      : siteConfig.description,
  );
  const canonicalPath = getCanonicalPath(metadata);
  const seoTitle = getSeoTitle(title);
  const openGraphMetadata =
    metadata.openGraph && !Array.isArray(metadata.openGraph)
      ? metadata.openGraph
      : undefined;
  const openGraphIsArticle =
    openGraphMetadata !== undefined &&
    "type" in openGraphMetadata &&
    openGraphMetadata.type === "article";
  const defaultImage = {
    url: "/opengraph-image",
    alt: `${siteConfig.name} — ${siteConfig.tagline}`,
  };

  return {
    ...metadata,
    title: { absolute: seoTitle },
    description,
    openGraph: {
      ...openGraphMetadata,
      type: openGraphIsArticle ? "article" : "website",
      title: openGraphMetadata?.title ?? seoTitle,
      description,
      url: openGraphMetadata?.url ?? canonicalPath ?? siteConfig.url,
      siteName: siteConfig.name,
      images: openGraphMetadata?.images ?? [defaultImage],
    },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      title: metadata.twitter?.title ?? seoTitle,
      description,
      images: metadata.twitter?.images ?? [defaultImage],
    },
  };
}
