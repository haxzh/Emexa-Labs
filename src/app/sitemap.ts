import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

const routes = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!siteUrl) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL to generate absolute sitemap URLs.");
  }

  const baseUrl = new URL(siteUrl);
  return routes.map((path) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
  }));
}
