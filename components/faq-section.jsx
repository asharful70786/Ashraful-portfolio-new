"use client";

import { useState } from "react";
import styles from "./faq-section.module.css";

const faqs = [
  {
    question: "What kinds of websites do you build?",
    answer:
      "I design and develop portfolio sites, service websites, and custom product pages for people who want something considered, fast, and easy to manage.",
  },
  {
    question: "Do you handle both design and development?",
    answer:
      "Yes. I keep the process unified so the visual direction, copy rhythm, and implementation all stay aligned from start to finish.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most small to mid-size sites take around two to four weeks depending on scope, content readiness, and how many sections or pages are involved.",
  },
  {
    question: "Can you work with my existing brand assets?",
    answer:
      "Absolutely. I can build within your current palette, typography, and brand cues, or refine them if the foundation needs a cleaner system.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. I can help with post-launch adjustments, content updates, and ongoing improvements so the site keeps feeling sharp after it goes live.",
  },
  {
    question: "Can you work with my existing website?",
    answer:
      "Yes. I can refine an existing site, rebuild selected sections, or create a new direction while protecting the parts that are already working.",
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
      <div className={styles.intro}>
        <p className={styles.eyebrow}>FAQ</p>
        <h2 id="faq-title" className={styles.title}>
          Frequently Asked Questions
        </h2>
        <p className={styles.lead}>
          Everything you need to know about working together, from scope and timing to launch and support.
        </p>
      </div>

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
