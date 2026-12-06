const siteUrl = "https://gcerf-int.org";

export const siteConfig = {
  name: "Global Climate and Environmental Resilience Foundation",
  shortName: "GCERF",
  url: siteUrl,
  description:
    "GCERF advances climate and environmental resilience through research, innovation, education, collaboration and sustainable solutions.",
  tagline: "Building Resilience, Sustaining Our Planet.",
  contact: {
    email: "info@gcerf-int.org",
  },
  links: {} as Record<string, string>,
} as const;

export type SiteConfig = typeof siteConfig;
