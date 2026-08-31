import styles from "./footer-section.module.css";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "GitHub", href: "https://github.com/" },
];

/**
 * Renders the compact portfolio footer.
 *
 * @returns {React.ReactNode} The footer section.
 */
export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footerSection} aria-labelledby="footer-title">
      <div className={styles.footerMain}>
        <div>
          <p className={styles.eyebrow}>Ashraful Momin / Digital studio</p>
          <h2 id="footer-title">Considered websites, built to move business forward.</h2>
        </div>

        <a className={styles.backToTop} href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>

      <div className={styles.footerBottom}>
        <p>© {currentYear} Ashraful Momin</p>
        <nav className={styles.socialList} aria-label="Social links">
          {socialLinks.map((socialLink) => (
            <a key={socialLink.label} href={socialLink.href} target="_blank" rel="noreferrer">
              {socialLink.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
