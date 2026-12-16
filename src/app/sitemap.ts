import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/env";
import { MINERAL_GRADES } from "@/data/grades";
import { INDUSTRIES } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/industries",
    "/quality-lab",
    "/gallery",
    "/contact",
    "/quote",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const productRoutes = MINERAL_GRADES.map((grade) => ({
    url: `${siteUrl}/products/${grade.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const industryRoutes = INDUSTRIES.map((industry) => ({
    url: `${siteUrl}/industries/${industry.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes, ...industryRoutes];
}
