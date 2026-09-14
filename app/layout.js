import { Inter } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ashraful Momin — Web Designer & Developer",
    template: "%s | Ashraful Momin",
  },
  description:
    "Fast websites and custom software that help ambitious businesses win trust and more customers. Work directly with Ashraful on every step, from strategy to launch.",
  keywords: [
    "web designer",
    "web developer",
    "conversion-focused websites",
    "UI/UX designer",
    "custom software developer",
    "Ashraful Momin",
  ],
  authors: [{ name: "Ashraful Momin" }],
  creator: "Ashraful Momin",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Ashraful Momin",
    title: "Ashraful Momin — Web Designer & Developer",
    description:
      "Fast websites and custom software that help ambitious businesses win trust and more customers. Work directly with Ashraful on every step, from strategy to launch.",
    images: [{ url: "/ashraful-hero.png", width: 1200, height: 630, alt: "Ashraful Momin, web designer and developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashraful Momin — Web Designer & Developer",
    description:
      "Fast websites and custom software that help ambitious businesses win trust and more customers. Work directly with Ashraful on every step, from strategy to launch.",
    images: ["/ashraful-hero.png"],
  },
  robots: { index: true, follow: true },
};

/**
 * Renders the shared document shell.
 *
 * @param {{ children: React.ReactNode }} props The root layout properties.
 * @returns {React.ReactNode} The application document.
 */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: "Ashraful Momin",
                  jobTitle: "Web Designer & Developer",
                  url: siteUrl,
                  image: `${siteUrl}/ashraful-hero.png`,
                  email: "mailto:ashrafulmomin2@gmail.com",
                },
                {
                  "@type": "ProfessionalService",
                  name: "Ashraful Momin — Web Designer & Developer",
                  url: siteUrl,
                  description: metadata.description,
                  founder: { "@type": "Person", name: "Ashraful Momin" },
                  serviceType: ["Web design", "Web development", "Custom software development"],
                },
                {
                  "@type": "WebSite",
                  name: "Ashraful Momin",
                  url: siteUrl,
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
