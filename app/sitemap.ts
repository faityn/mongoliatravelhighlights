import type { MetadataRoute } from "next";
import { allTours, tourSlug } from "./lib/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/tours",
    "/about",
    "/experiences",
  ].map((path) => ({
    url: `https://mongoliatravelhighlights.com${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const tourRoutes = allTours.map((tour) => ({
    url: `https://mongoliatravelhighlights.com/tours/${tour.slug ?? tourSlug(tour.title)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...tourRoutes];
}
