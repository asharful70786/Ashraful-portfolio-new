"use client";

import { useState } from "react";
import { SharedHeading } from "./shared-heading";
import styles from "./faq-section.module.css";

const faqs = [
  {
    question: "What kinds of websites do you build?",
    answer:
      "Marketing sites, business websites, and full web applications — from a clean single-page site for a local business to a multi-page site with booking, e-commerce, or a client portal. If you're not sure which one you need, that's part of the first conversation.",
  },
  {
    question: "Do you handle both design and development?",
    answer:
      "Yes — design and development are one process here, not two hand-offs. You work with one person from the first wireframe through to the live, working site, which means fewer miscommunications and no waiting on a second team to translate the design.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most marketing websites take a few weeks from kickoff to launch; custom SaaS builds take longer depending on scope. You'll get a realistic timeline before any work starts, not after.",
  },
  {
    question: "Can you work with my existing brand assets?",
    answer:
      "Yes. If you already have a logo, brand colors, or style guide, I build around them. If you don't have those yet, that can be part of the project too.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes — every project includes a support window after launch to fix issues and make small adjustments, and ongoing support is available after that if you want it.",
  },
  {
    question: "Can you work with my existing website?",
    answer:
      "Often, yes — whether that means a redesign, adding new functionality, or fixing specific problems without a full rebuild. Send me the site and I'll tell you honestly what makes sense.",
  },
];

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
