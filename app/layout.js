import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ashraful Momin — Web Designer & Developer",
  description:
    "Conversion-focused websites for ambitious businesses, designed and built by Ashraful Momin.",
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
