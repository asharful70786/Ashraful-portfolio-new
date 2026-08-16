import styles from "./services-section.module.css";

const services = [
  {
    name: "Business Websites",
    outcome:
      "Credibility-first websites that make a small business feel established, clear, and ready to book.",
    stack: "Next.js, CSS Modules, semantic content",
    timeline: "10 to 14 days",
    bestFor: "Service brands, consultants, local companies",
  },
  {
    name: "SEO Landing Pages",
    outcome:
      "Focused pages that target one offer, one audience, and one conversion goal without adding clutter.",
    stack: "Next.js, on-page SEO, modular sections",
    timeline: "7 to 10 days",
    bestFor: "Campaigns, lead generation, product launches",
  },
  {
    name: "SaaS Sites",
    outcome:
      "Polished product sites that explain the value fast and support demos, trials, or waitlist signups.",
    stack: "Next.js, CMS-ready architecture, responsive UI",
    timeline: "2 to 4 weeks",
    bestFor: "Startups, tools, subscription products",
  },
];

/**
 * Renders the services section with three outcome-led service cards.
 *
 * @returns {React.ReactNode} The services section.
 */
export function ServicesSection() {
  return (
    <section
      className={styles.servicesSection}
      id="services"
      aria-labelledby="services-title"
    >
      <div className={styles.introduction}>
        <p className={styles.eyebrow}>Services</p>
        <h2 id="services-title">Three ways to turn a site into a business asset.</h2>
        <p className={styles.introductionCopy}>
          Each service is built around a clear outcome, a practical stack, and a
          timeline that keeps the project moving without unnecessary back-and-forth.
        </p>
      </div>

      <ul className={styles.serviceGrid} aria-label="Service offerings">
        {services.map((service) => (
          <li className={styles.serviceCard} key={service.name}>
            <div className={styles.cardHeader}>
              <p className={styles.cardName}>{service.name}</p>
              <span className={styles.cardAccent} aria-hidden="true" />
            </div>

            <p className={styles.cardOutcome}>{service.outcome}</p>

            <dl className={styles.specGrid}>
              <div className={styles.specItem}>
                <dt>Stack</dt>
                <dd>{service.stack}</dd>
              </div>
              <div className={styles.specItem}>
                <dt>Timeline</dt>
                <dd>{service.timeline}</dd>
              </div>
              <div className={styles.specItem}>
                <dt>Best for</dt>
                <dd>{service.bestFor}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
