import styles from "./hero-section.module.css";

/**
 * Renders the right-aligned navigation and project contact CTA over the hero.
 *
 * @returns {React.ReactNode} The site header.
 */
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerEnd}>
        <nav className={styles.primaryNav} aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a className={styles.contactButton} href="#contact">
          Start a project
          <span className={styles.contactArrow} aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
