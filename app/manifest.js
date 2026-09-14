import { siteDescription, siteName } from "./site-config";

/**
 * Defines installable web app metadata.
 *
 * @returns {object} The web app manifest.
 */
export default function manifest() {
  return {
    name: `${siteName} — Web Designer & Full Stack Developer`,
    short_name: siteName,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f2eee7",
    theme_color: "#101114",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
