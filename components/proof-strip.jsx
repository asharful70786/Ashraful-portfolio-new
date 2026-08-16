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
 * Renders the homepage credibility band with key delivery metrics.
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
          Small studio.
          <span>Serious output.</span>
        </h2>

        <p className={styles.introductionCopy}>
          Direct collaboration, thoughtful execution, and websites built to
          perform long after launch.
        </p>
      </div>

      <dl className={styles.metrics}>
        {proofPoints.map((proofPoint, index) => (
          <div className={styles.metric} key={proofPoint.label}>
            <dt>
              {proofPoint.label}
              <span className={styles.metricIndex} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </dt>
            <dd className={styles.metricValue}>{proofPoint.value}</dd>
            <dd className={styles.metricDetail}>{proofPoint.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
