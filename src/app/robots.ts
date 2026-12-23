import type { MetadataRoute } from "next";
import { STORE_CONFIG } from "@/data/storeConfig";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = STORE_CONFIG.siteUrl;
  const disallowed = ["/api/", "/cart", "/checkout", "/account", "/wishlist", "/success"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: disallowed,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
