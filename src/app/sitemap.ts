import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/storeConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = STORE_CONFIG.siteUrl;
  const now = new Date();

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/shop", changeFrequency: "daily", priority: 0.9 },
    { path: "/sarees", changeFrequency: "weekly", priority: 0.9 },
    { path: "/dresses", changeFrequency: "weekly", priority: 0.85 },
    { path: "/kurtis", changeFrequency: "weekly", priority: 0.85 },
    { path: "/ethnic", changeFrequency: "weekly", priority: 0.85 },
    { path: "/western", changeFrequency: "weekly", priority: 0.85 },
    { path: "/new", changeFrequency: "daily", priority: 0.8 },
    { path: "/bestsellers", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/shipping", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticEntries, ...productEntries];
}
