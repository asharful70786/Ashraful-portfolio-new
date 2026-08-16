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
  {
    value: "24h",
    label: "response time",
    detail: "Fast replies, direct communication",
  },
  {
    value: "100%",
    label: "custom builds",
    detail: "No templates, only tailored work",
  },
];

/**
 * Renders the homepage credibility section with a wide editorial stats grid.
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

        <h2 id="proof-title">Built on Trust, Scale, and Repeat Client Confidence</h2>

        <p className={styles.introductionCopy}>
          A focused studio shaped around practical websites and dependable
          execution. Every space reflects care, detail, and the kind of polish
          that feels calm from first glance.
        </p>
      </div>

      <dl className={styles.metrics} aria-label="Key project metrics">
        {proofPoints.map((proofPoint) => (
          <div className={styles.metricCard} key={proofPoint.label}>
            <dt className={styles.metricValue}>{proofPoint.value}</dt>
            <dd className={styles.metricDivider} aria-hidden="true" />
            <dd className={styles.metricLabel}>{proofPoint.label}</dd>
            <dd className={styles.metricDetail}>{proofPoint.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
