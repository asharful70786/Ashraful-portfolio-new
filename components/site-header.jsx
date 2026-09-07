import Image from "next/image";
import brandMark from "@/public/logo/blue-logo-transparent.png";
import styles from "./hero-section.module.css";

/**
 * Renders the transparent navigation and monochrome brand mark over the hero.
 *
 * @returns {React.ReactNode} The site header.
 */
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Ashraful Momin home">
        <Image className={styles.brandMark} src={brandMark} alt="" sizes="72px" />
      </a>

      <nav className={styles.primaryNav} aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#work">Work</a>
        <a href="#pricing">Pricing</a>
      </nav>
    </header>
  );
}
