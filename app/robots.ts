import { MetadataRoute } from "next";

const BASE_URL = "https://www.pieterborremans.com";

const AI_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "CCBot",
  "Bytespider",
  "PerplexityBot",
  "Amazonbot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Search is a client-side overlay only; keep any ?q= / ?s= links (and
        // the JSON index under /search-index.json) out of crawls.
        disallow: ["/api/", "/goods/", "/search", "/*?s=", "/*?q="],
      },
      {
        userAgent: AI_CRAWLERS,
        disallow: "/",
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
