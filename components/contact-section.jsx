"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./contact-section.module.css";

const imagePairs = [
  ["/cta-happy-clients-left.webp", "/cta-happy-client-right.webp"],
  ["/cta-cafe-owner.webp", "/cta-creative-owner.webp"],
  ["/cta-startup-founders.webp", "/cta-boutique-owner.webp"],
];

function ClientImages({ side, activeIndex }) {
  return imagePairs.map((pair, index) => (
    <Image
      key={pair[side]}
      src={pair[side]}
      alt=""
      aria-hidden="true"
      fill
      sizes="(max-width: 426px) calc(100vw - 36px), (max-width: 780px) 390px, 27vw"
      className={`${styles.slide} ${index === activeIndex ? styles.activeSlide : ""}`}
    />
  ));
}

/**
 * Renders the editorial contact section with a minimal callback form.
 *
 * @returns {React.ReactNode} The contact section.
 */
export function ContactSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % imagePairs.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
      <div className={`${styles.imageCard} ${styles.leftImage}`}>
        <ClientImages side={0} activeIndex={activeIndex} />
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
        <button
          className={styles.rotationButton}
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? "Resume client image slideshow" : "Pause client image slideshow"}
        >
          {isPaused ? "Resume photos" : "Pause photos"}
        </button>
      </div>
      <div className={`${styles.imageCard} ${styles.rightImage}`}>
        <ClientImages side={1} activeIndex={activeIndex} />
      </div>
    </section>
  );
}
