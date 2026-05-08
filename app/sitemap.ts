import type { MetadataRoute } from "next";
import { GYM } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = GYM.siteUrl;
  const now = new Date();

  const routes = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/programs", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/facilities", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/membership", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/gallery", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/testimonials", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
    { url: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${base}${url}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
