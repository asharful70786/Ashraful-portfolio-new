import styles from "./footer-section.module.css";

/**
 * Renders the portfolio footer with copyright, location, and stack credit.
 *
 * @returns {React.ReactNode} The footer section.
 */
export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footerSection} aria-labelledby="footer-title">
      <div className={styles.footerShell}>
        <div className={styles.footerTopRow}>
          <p className={styles.eyebrow}>Ashraful Momin</p>
          <div className={styles.socialList} aria-label="Social links">
            <a className={styles.socialLink} href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.94 19.5H3.68V8.98h3.26V19.5ZM5.31 7.57c-1.04 0-1.88-.84-1.88-1.88 0-1.03.84-1.87 1.88-1.87s1.88.84 1.88 1.87c0 1.04-.84 1.88-1.88 1.88ZM20.32 19.5h-3.25v-5.11c0-1.22-.02-2.79-1.7-2.79-1.71 0-1.97 1.33-1.97 2.7v5.2h-3.25V8.98h3.12v1.44h.04c.43-.82 1.49-1.68 3.06-1.68 3.28 0 3.89 2.16 3.89 4.97v5.79Z" />
              </svg>
            </a>
            <a className={styles.socialLink} href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 7.1A4.9 4.9 0 1 0 12 16.9 4.9 4.9 0 0 0 12 7.1Zm0 8.07A3.17 3.17 0 1 1 12 8.8a3.17 3.17 0 0 1 0 6.37Zm6.24-8.27a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0ZM20 7.5a5.8 5.8 0 0 0-1.57-4.1A5.8 5.8 0 0 0 14.33 1.83C13.2 1.78 10.8 1.78 9.67 1.83A5.8 5.8 0 0 0 5.57 3.4 5.8 5.8 0 0 0 4 7.5c-.05 1.13-.05 3.53 0 4.66A5.8 5.8 0 0 0 5.57 16.26 5.8 5.8 0 0 0 9.67 17.83c1.13.05 3.53.05 4.66 0a5.8 5.8 0 0 0 4.1-1.57A5.8 5.8 0 0 0 20 12.16c.05-1.13.05-3.53 0-4.66ZM18.27 17.39a4.14 4.14 0 0 1-2.33 1.18c-1.63.07-6.26.07-7.89 0a4.14 4.14 0 0 1-2.33-1.18 4.14 4.14 0 0 1-1.18-2.33c-.07-1.63-.07-6.26 0-7.89a4.14 4.14 0 0 1 1.18-2.33 4.14 4.14 0 0 1 2.33-1.18c1.63-.07 6.26-.07 7.89 0a4.14 4.14 0 0 1 2.33 1.18 4.14 4.14 0 0 1 1.18 2.33c.07 1.63.07 6.26 0 7.89a4.14 4.14 0 0 1-1.18 2.33Z" />
              </svg>
            </a>
            <a className={styles.socialLink} href="https://www.behance.net/" target="_blank" rel="noreferrer" aria-label="Behance">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.1 11.14c1.27-.62 2-1.7 2-3 0-2.27-1.85-3.64-4.95-3.64H1.5v13.98h5.12c3.29 0 5.42-1.45 5.42-4.01 0-1.77-1.05-2.91-2.94-3.33ZM4.06 6.18h1.76c1.63 0 2.5.52 2.5 1.6 0 1.07-.84 1.64-2.4 1.64H4.06V6.18Zm2.08 10.12H4.06v-3.75h2.16c1.71 0 2.67.62 2.67 1.83 0 1.24-1 1.92-2.75 1.92Zm13.42-8.92h-4.03v1.77h4.03V7.38Zm-.78 8.77c-1.18 0-2-.73-2.24-1.94h6.04c.02-.2.03-.46.03-.67 0-2.86-1.66-4.66-4.17-4.66-2.55 0-4.26 1.87-4.26 4.66 0 2.82 1.72 4.63 4.42 4.63 2.08 0 3.55-1.02 4.06-2.68l-2.13-.34c-.23.7-.82 1-1.75 1Zm-.33-5.53c1.02 0 1.68.62 1.85 1.72h-3.87c.24-1.16.95-1.72 2.02-1.72Z" />
              </svg>
            </a>
            <a className={styles.socialLink} href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.73.5.94 5.5.94 11.93c0 5.14 3.28 9.5 7.83 11.05.57.1.78-.25.78-.55v-2.05c-3.18.72-3.85-1.56-3.85-1.56-.52-1.35-1.28-1.7-1.28-1.7-1.05-.75.08-.74.08-.74 1.15.08 1.75 1.2 1.75 1.2 1.02 1.79 2.67 1.27 3.32.97.1-.76.4-1.27.73-1.56-2.55-.3-5.24-1.31-5.24-5.84 0-1.29.44-2.34 1.16-3.17-.12-.3-.5-1.5.12-3.13 0 0 .95-.31 3.12 1.21a10.6 10.6 0 0 1 5.68 0c2.17-1.52 3.12-1.21 3.12-1.21.62 1.63.24 2.83.12 3.13.72.83 1.16 1.88 1.16 3.17 0 4.55-2.7 5.54-5.26 5.83.41.37.79 1.1.79 2.22v3.29c0 .3.2.66.79.55 4.54-1.55 7.82-5.9 7.82-11.05C23.06 5.5 18.27.5 12 .5Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.footerContent}>
          <div className={styles.detailBlock}>
            <span className={styles.detailLabel}>Copyright</span>
            <p className={styles.detailValue}>© {currentYear} Ashraful Momin. All rights reserved.</p>
          </div>

          <div className={styles.detailDivider} aria-hidden="true" />

          <div className={styles.detailBlock}>
            <span className={styles.detailLabel}>Location</span>
            <p className={styles.detailValue}>Based in India, working with clients everywhere.</p>
          </div>

          <div className={styles.detailDivider} aria-hidden="true" />

          <div className={styles.detailBlock}>
            <span className={styles.detailLabel}>Stack credit</span>
            <p className={styles.detailValue}>Built with Next.js, React, and CSS Modules.</p>
          </div>
        </div>

        <h2 id="footer-title" className={styles.wordmark}>Ashraful</h2>
      </div>
    </footer>
  );
}
