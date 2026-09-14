const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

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
  ];
}
