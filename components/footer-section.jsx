import Image from "next/image";
import portrait from "@/public/ashraful-footer-portrait-v2.png";
import background from "@/public/ashraful-footer-background.png";
import styles from "./footer-section.module.css";

const siteLinks = [
  { label: "Story", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Message", href: "#contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "GitHub", href: "https://github.com/" },
];

/**
 * Renders the editorial portfolio footer with a scrolling name and portrait.
 * @param {object} [props] - Optional footer HTML attributes.
 * @returns {React.ReactNode} The footer section.
 */
export function FooterSection(props = {}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer {...props} className={styles.footerSection} aria-labelledby="footer-title">
      <div className={styles.background} aria-hidden="true">
        <Image src={background} alt="" fill sizes="100vw" />
      </div>
      <div className={styles.footerHeader}>
        <a className={styles.brand} href="#top">Ashraful<span aria-hidden="true">.</span></a>
        <span className={styles.year}>{currentYear}</span>
        <nav className={styles.linkColumn} aria-label="Footer navigation">
          <span className={styles.columnLabel}>Site index</span>
          {siteLinks.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>
        <nav className={styles.linkColumn} aria-label="Social links">
          <span className={styles.columnLabel}>Find me</span>
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
          ))}
        </nav>
      </div>

      <h2 id="footer-title" className={styles.srOnly}>Ashraful Momin — Digital studio</h2>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          <span>Ashraful &mdash; Momin&nbsp;</span>
          <span>Ashraful &mdash; Momin&nbsp;</span>
        </div>
      </div>

      <div className={styles.portrait}>
        <Image src={portrait} alt="Ashraful Momin" fill sizes="(max-width: 640px) 100vw, 60vw" />
      </div>
      <div className={styles.foreground} aria-hidden="true" />

      <div className={styles.footerBottom}>
        <p className={styles.description}><br />Digital crafter<br /><span>Built with care. Made to matter.</span></p>
        <div className={styles.signOff}>
          <a className={styles.backToTop} href="#top">Back to top <span aria-hidden="true">↗</span></a>
          <p>© {currentYear} Ashraful Momin</p>
        </div>
      </div>
    </footer>
  );
}
