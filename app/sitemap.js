import { analyticsPostPath, tagManagerPostPath, siteUrl } from "./site-config";

/**
 * Defines the public URLs available for search engines.
 *
 * @returns {{ url: string, lastModified: Date, changeFrequency: string, priority: number }[]} Sitemap entries.
 */
export default function sitemap() {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-09-14"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}${analyticsPostPath}`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}${tagManagerPostPath}`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
