import type { MetadataRoute } from "next";

const SITE_URL = "https://speakup-platform.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/impact",
    "/learn",
    "/learn/my-learning",
    "/learn/modules/01",
    "/learn/modules/02",
    "/learn/modules/03",
    "/learn/modules/04",
    "/learn/modules/05",
    "/learn/modules/06",
    "/educators",
    "/toolkit",
    "/community",
    "/community/pacts",
    "/resources",
    "/research",
    "/help-centre",
    "/news",
    "/policy",
    "/p/digital-respect-guide",
    "/contact",
    "/accessibility",
    "/legal/privacy",
    "/legal/gdpr",
    "/legal/cookies",
    "/legal/ai-transparency",
    "/legal/terms",
    "/legal/licensing",
    "/legal/safeguarding",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-11-28"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
