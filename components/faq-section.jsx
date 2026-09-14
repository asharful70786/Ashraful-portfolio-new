"use client";

import { useState } from "react";
import { faqs } from "@/app/site-config";
import { SharedHeading } from "./shared-heading";
import styles from "./faq-section.module.css";

/**
 * Renders the FAQ section as a centered accordion list.
 *
 * @returns {React.ReactNode} The FAQ section.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((currentOpenIndex) => (currentOpenIndex === index ? null : index));
  };

  return (
    <section className={styles.faqSection} id="faq" aria-labelledby="faq-title">
      <div id="pricing" className={styles.anchorOffset} aria-hidden="true" />
      <SharedHeading
        className={styles.intro}
        subheading="FAQ"
        heading="Frequently Asked Questions"
        description="Everything you need to know about working together, from scope and timing to launch and support."
        headingId="faq-title"
      />

      <div className={styles.accordion} aria-label="Frequently asked questions">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <article className={`${styles.item} ${isOpen ? styles.isOpen : ""}`} key={faq.question}>
              <button
                className={styles.questionButton}
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                id={`faq-button-${index}`}
              >
                <span>{faq.question}</span>
                <span className={styles.icon} aria-hidden="true">
                  <span className={styles.iconBar} />
                  <span className={styles.iconBarVertical} />
                </span>
              </button>

              <div
                className={styles.answerWrap}
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-button-${index}`}
              >
                <div className={styles.answerInner}>
                  <p className={styles.answer}>{faq.answer}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
