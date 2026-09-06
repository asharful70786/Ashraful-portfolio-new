"use client";

import Image from "next/image";
import styles from "./contact-section.module.css";

/**
 * Renders the editorial contact section with a minimal callback form.
 *
 * @returns {React.ReactNode} The contact section.
 */
export function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
      <div className={`${styles.imageCard} ${styles.leftImage}`}>
        <Image src="/cta-happy-clients-left.webp" alt="Illustrative scene of happy clients reviewing a website with Ashraful" fill sizes="(max-width: 780px) 100vw, 27vw" />
      </div>
      <div className={styles.contentPanel}>
        <p className={styles.eyebrow}>Let&apos;s connect</p>
        <h2 id="contact-title" className={styles.title}>Let&apos;s build something meaningful together.</h2>
        <p className={styles.lead}>Tell me a little about yourself and I&apos;ll be in touch soon.</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}><span>Name</span><input type="text" name="name" placeholder="Your name" autoComplete="name" required /></label>
          <label className={styles.field}><span>Phone</span><input type="tel" name="phone" placeholder="Your phone number" autoComplete="tel" required /></label>
          <button className={styles.submitButton} type="submit">Submit</button>
        </form>
      </div>
      <div className={`${styles.imageCard} ${styles.rightImage}`}>
        <Image src="/cta-happy-client-right.webp" alt="Illustrative scene of a smiling client discussing her new website with Ashraful" fill sizes="(max-width: 780px) 100vw, 27vw" />
      </div>
    </section>
  );
}
