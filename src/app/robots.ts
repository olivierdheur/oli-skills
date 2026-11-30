import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-seo";

const allowedAgents = [
  "*",
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "ClaudeBot",
  "GPTBot",
  "PerplexityBot",
  "Applebot",
  "Applebot-Extended",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowedAgents.map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
