import type { MetadataRoute } from "next";
import { cats } from "@/data/cats";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dollika.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/cats",
    "/kittens",
    "/about",
    "/faq",
    "/contact",
    "/ai",
    "/ai/colour",
    "/ai/temperament",
    "/ai/match",
    "/ai/lineage",
    "/privacy",
    "/terms",
    "/cookies",
    "/disclaimer",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const catRoutes = cats.map((cat) => ({
    url: `${baseUrl}/cats/${cat.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...catRoutes];
}

