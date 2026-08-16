import Image from "next/image";
import brandMark from "@/public/brand-mark.png";
import styles from "./hero-section.module.css";

/**
 * Renders the transparent navigation over the hero.
 *
 * @returns {React.ReactNode} The site header.
 */
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Ashraful Momin home">
        <Image className={styles.brandMark} src={brandMark} alt="" sizes="32px" />
        <span className={styles.brandName}>AM</span>
      </a>

      <nav className={styles.primaryNav} aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#work">Work</a>
        <a href="#pricing">Pricing</a>
      </nav>

      <div className={styles.headerEnd}>
        <a className={styles.insightLink} href="#insights">
          Notes &amp; insights
        </a>
        <a className={styles.contactButton} href="#contact">
          Start a project
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
