import styles from "./stats-section.module.css";

const proofPoints = [
  { icon: "launch", value: "20+", label: "Sites shipped" },
  { icon: "globe", value: "05", label: "Countries served" },
  { icon: "star", value: "5.0", label: "Client rating" },
];

function MetricIcon({ type }) {
  if (type === "launch") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 15.5 5 19m3.5-3.5-3-3 3.7-1.2m6.3 4.2 3.5-3.5m-3.5 3.5 3 3-1.2-3.7M9 12l4.6-4.6c1.5-1.5 3.3-2.2 5.4-2.4-.2 2.1-.9 3.9-2.4 5.4L12 15m-3-3 3 3" />
        <circle cx="15.5" cy="8.5" r="1.25" />
      </svg>
    );
  }

  if (type === "globe") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <path d="M4.8 9.5h14.4M4.8 14.5h14.4M12 4.5c2 2.1 3 4.6 3 7.5s-1 5.4-3 7.5c-2-2.1-3-4.6-3-7.5s1-5.4 3-7.5Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 4Z" />
    </svg>
  );
}

/**
 * Renders the homepage stats band with key delivery metrics.
 *
 * @returns {React.ReactNode} The stats section.
 */
export function StatsSection() {
  return (
    <section
      className={styles.statsSection}
      id="stats"
      aria-labelledby="stats-title"
    >
      <div className={styles.introduction}>
        <p className={styles.eyebrow}>Proof in practice</p>
        <h2 id="stats-title">
          Numbers that back
          <span>the work.</span>
        </h2>
        <p className={styles.introductionCopy}>
          Focused digital work, delivered with the same care from first idea
          through launch.
        </p>
      </div>

      <ul className={styles.metrics} aria-label="Delivery metrics">
        {proofPoints.map((proofPoint) => (
          <li className={styles.metric} key={proofPoint.label}>
            <div className={styles.icon} aria-hidden="true">
              <MetricIcon type={proofPoint.icon} />
            </div>
            <p className={styles.metricValue}>{proofPoint.value}</p>
            <span className={styles.accent} aria-hidden="true" />
            <p className={styles.metricLabel}>{proofPoint.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
