import Image from "next/image";
import portrait from "@/public/ashraful-hero.png";
import { InquiryChat } from "./inquiry-chat";
import { SiteHeader } from "./site-header";
import styles from "./hero-section.module.css";

/**
 * Renders the cinematic portfolio introduction and project inquiry.
 *
 * @returns {React.ReactNode} The homepage hero section.
 */
export function HeroSection() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <SiteHeader />

      <div className={styles.portraitPanel}>
        <Image
          className={styles.portrait}
          src={portrait}
          alt="Ashraful Momin smiling in a colorful creative studio"
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 760px) 100vw, 68vw"
        />
        <div className={styles.portraitTreatment} aria-hidden="true" />
        <div className={styles.gridLines} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Website &amp; product design for growing businesses</p>
          <div className={styles.titleRow}>
            <h1 id="hero-title">
              <span>Want more leads?</span>
              <span>It starts with a website</span>
              <span>built to get them.</span>
            </h1>
          </div>
          <p className={styles.heroDescription}>
            I design and build fast, professional websites and custom software for small and
            mid-sized businesses — strategy, design, and development handled by one person,
            start to finish, so nothing gets lost between hand-offs.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.heroPrimaryAction} href="#contact">
              Start My Project
            </a>
            <a className={styles.heroSecondaryAction} href="#work">
              See How I Work
            </a>
          </div>
        </div>
      </div>

      <aside className={styles.chatPanel} aria-label="Project inquiry">
        <div className={styles.panelGlow} aria-hidden="true" />
        <InquiryChat />
        
      </aside>
    </section>
  );
}
