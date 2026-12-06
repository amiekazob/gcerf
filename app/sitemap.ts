import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import {
  getAllArticles,
  getAllContentPaths,
  getAllPressReleases,
  getPublishedEvents,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";

const excludedPaths = new Set([
  "/search",
  "/our-organisations",
  "/about/advisors",
  "/about/advisory-council",
  "/about/global-board",
  "/about/international-advisory-council",
  "/stay-informed/newsletter",
  "/stay-informed/press-and-media",
  "/stay-informed/articles",
  "/stay-informed/publications",
  "/stay-informed/events",
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [publishedEvents, articles, pressReleases] = await Promise.all([
    getPublishedEvents(),
    getAllArticles(),
    getAllPressReleases(),
  ]);

  const eventPaths = publishedEvents.map((event) => event.href);
  const articlePaths = articles.map((article) => `/news/${article.slug}`);
  const pressReleasePaths = pressReleases.map((pressRelease) => pressRelease.href);

  const paths = new Set([
    "/",
    "/about",
    "/about/governance",
    "/projects",
    "/projects/current-projects",
    "/projects/completed-projects",
    "/projects/initiatives",
    "/stay-informed/press-releases",
    "/get-involved/contact-us",
    ...getAllContentPaths(),
    ...eventPaths,
    ...articlePaths,
    ...pressReleasePaths,
  ]);

  return [...paths]
    .filter((path) => !excludedPaths.has(path))
    .filter((path) => !path.startsWith("/about/advisory-council/"))
    .map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.7,
    }));
}
