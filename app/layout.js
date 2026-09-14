import { Inter } from "next/font/google";
import {
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
} from "./site-config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "web designer",
    "web developer",
    "conversion-focused websites",
    "UI/UX designer",
    "custom software developer",
    "Ashraful Momin",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ashraful Momin — web designer and full stack developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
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
      </body>
    </html>
  );
}
