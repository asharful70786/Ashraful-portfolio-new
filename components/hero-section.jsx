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
          <div className={styles.availability}>
            <span aria-hidden="true" />
            Available for select projects
          </div>
          <div className={styles.titleRow}>
            <h1 id="hero-title">ashraful</h1>
            <span>digital studio</span>
          </div>
          <p>I design and build websites that turn attention into business.</p>
        </div>
      </div>

      <aside className={styles.chatPanel} aria-label="Project inquiry">
        <div className={styles.panelGlow} aria-hidden="true" />
        <InquiryChat />
        <a className={styles.scrollCue} href="#services">
          Scroll to explore
          <span aria-hidden="true">⌄</span>
        </a>
      </aside>
    </section>
  );
}
