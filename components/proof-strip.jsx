import styles from "./proof-strip.module.css";

const proofPoints = [
  {
    value: "20+",
    label: "sites shipped",
    detail: "From first sketch to production",
  },
  {
    value: "05",
    label: "countries served",
    detail: "Built for teams across borders",
  },
  {
    value: "5.0",
    label: "client rating",
    detail: "Clear process, considered delivery",
  },
];

/**
 * Renders the homepage credibility section with an editorial stat grid.
 *
 * @returns {React.ReactNode} The proof strip section.
 */
export function ProofStrip() {
  return (
    <section
      className={styles.proofStrip}
      id="proof"
      aria-labelledby="proof-title"
    >
      <div className={styles.introduction}>
        <div className={styles.eyebrow}>
          <span aria-hidden="true" />
          <p>Proof in practice</p>
        </div>

        <h2 id="proof-title">
          Our Experience
          <span>in Numbers</span>
        </h2>

        <p className={styles.introductionCopy}>
          A focused studio shaped around practical websites and dependable
          execution. Every space reflects care, detail, and the kind of
          polish that feels calm from first glance.
        </p>

        <span className={styles.introductionRule} aria-hidden="true" />
      </div>

      <div className={styles.metricGrid} aria-label="Key project metrics">
        {proofPoints.map((proofPoint) => (
          <article className={styles.metricCard} key={proofPoint.label}>
            <span className={styles.metricOrb} aria-hidden="true" />
            <p className={styles.metricValue}>{proofPoint.value}</p>
            <p className={styles.metricLabel}>{proofPoint.label}</p>
            <p className={styles.metricDetail}>{proofPoint.detail}</p>
          </article>
        ))}

        <article className={`${styles.metricCard} ${styles.decorativeCard}`}>
          <span className={styles.metricOrb} aria-hidden="true" />
          <div className={styles.decorativeCopy}>
            <p className={styles.decorativeLabel}>Launch support</p>
            <p className={styles.decorativeDetail}>
              A calm handoff, thoughtful follow-through, and care that extends
              beyond the first release.
            </p>
          </div>

          <div className={styles.decorativeIllustration} aria-hidden="true">
            <span className={styles.vaseShadow} />
            <span className={styles.vaseBase} />
            <span className={styles.vaseBody} />
            <span className={`${styles.vaseStem} ${styles.stemLeft}`} />
            <span className={`${styles.vaseStem} ${styles.stemCenter}`} />
            <span className={`${styles.vaseStem} ${styles.stemRight}`} />
          </div>
        </article>
      </div>
    </section>
  );
}
