import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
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
      className={`${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
