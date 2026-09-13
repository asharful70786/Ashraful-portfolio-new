"use client";

import Image from "next/image";
import { SharedHeading } from "./shared-heading";
import { useEffect, useState } from "react";
import styles from "./contact-section.module.css";

const imagePairs = [
  ["/generated/contact-collaboration.png", "/generated/contact-project-review.png"],
  ["/generated/contact-project-review.png", "/generated/contact-collaboration.png"],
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
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % imagePairs.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
      <div className={`${styles.imageCard} ${styles.leftImage}`}>
        <ClientImages side={0} activeIndex={activeIndex} />
      </div>
      <div className={styles.contentPanel}>
        <SharedHeading
          subheading={"Let's connect"}
          heading="Let&apos;s build a website that works as hard as you do."
          description="Tell me a bit about your business and what&apos;s not working — I&apos;ll reply personally within one business day."
          headingId="contact-title"
        />

        {isSubmitted ? (
          <div className={styles.successMessage} role="status">
            <div className={styles.successCheck}>✓</div>
            <h3>Thank you!</h3>
            <p>Your message has been received. I&apos;ll reply personally within one business day.</p>
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => setIsSubmitted(false)}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.field}>
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
            </label>
            <label className={styles.field}>
              <span>Phone</span>
              <input type="tel" name="phone" placeholder="Your phone number" autoComplete="tel" required />
            </label>
            <label className={styles.field}>
              <span>Email</span>
              <input type="email" name="email" placeholder="you@company.com" autoComplete="email" required />
            </label>
            <label className={styles.field}>
              <span>What do you need help with?</span>
              <select name="projectType" defaultValue="" required>
                <option value="" disabled>Select one</option>
                <option value="new-website">New website</option>
                <option value="redesign">Redesign</option>
                <option value="custom-software">Custom software</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </label>
            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span>Tell me a little about the project</span>
              <textarea name="projectDetails" placeholder="What are you hoping to improve?" rows="4" />
            </label>
            <button className={`${styles.submitButton} ${styles.fullWidth}`} type="submit">
              Let&apos;s Discuss My Project
            </button>
          </form>
        )}
      </div>
      <div className={`${styles.imageCard} ${styles.rightImage}`}>
        <ClientImages side={1} activeIndex={activeIndex} />
      </div>
    </section>
  );
}
