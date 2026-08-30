"use client";

import Image from "next/image";
import styles from "./contact-section.module.css";

const projectTypes = [
  "Portfolio website",
  "Business website",
  "Landing page",
  "SaaS / dashboard",
  "Other",
];

const budgetRanges = [
  "Under $1,000",
  "$1,000 - $3,000",
  "$3,000 - $5,000",
  "$5,000+",
];

/**
 * Renders the contact/work-order section with a form and visual panel.
 *
 * @returns {React.ReactNode} The contact section.
 */
export function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section
      className={styles.contactSection}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.mediaPanel}>
        <Image
          className={styles.portrait}
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&fm=jpg&q=80&w=1400"
          alt="Portrait of a smiling person with warm natural lighting"
          fill
          sizes="(max-width: 900px) 100vw, 42vw"
          priority
        />
        <div className={styles.mediaOverlay} />
        <div className={styles.mediaCaption}>
          <p>Contact / Work Order</p>
          <span>Clear brief. Fast reply. Calm process.</span>
        </div>
      </div>

      <div className={styles.contentPanel}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Start here</p>
          <h2 id="contact-title" className={styles.title}>
            We&apos;d love to hear from you
          </h2>
          <p className={styles.lead}>
            Share the basics below and I&apos;ll get back within one working day with a clear next step.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fieldRow}>
            <label className={styles.field}>
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
            </label>

            <label className={styles.field}>
              <span>Email / WhatsApp</span>
              <input
                type="text"
                name="contact"
                placeholder="Email or phone"
                autoComplete="email"
                required
              />
            </label>
          </div>

          <div className={styles.fieldRow}>
            <label className={styles.field}>
              <span>Project type</span>
              <select name="projectType" defaultValue="" required>
                <option value="" disabled>
                  Select project type
                </option>
                {projectTypes.map((projectType) => (
                  <option key={projectType} value={projectType}>
                    {projectType}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>Budget range</span>
              <select name="budgetRange" defaultValue="" required>
                <option value="" disabled>
                  Select budget range
                </option>
                {budgetRanges.map((budgetRange) => (
                  <option key={budgetRange} value={budgetRange}>
                    {budgetRange}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className={styles.field}>
            <span>Project details</span>
            <textarea
              name="details"
              rows="6"
              placeholder="Tell me what you need, the timeline, and anything that would help me understand the scope."
              required
            />
          </label>

          <div className={styles.formFooter}>
            <button className={styles.submitButton} type="submit">
              Submit Work Order
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
