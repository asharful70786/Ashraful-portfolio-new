import Image from "next/image";
import styles from "./proof-strip.module.css";

const proofImages = [
  { image: "/proof-strip/projects-shipped.jpg", alt: "Website performance dashboard displayed on a laptop" },
  { image: "/proof-strip/global-collaboration.jpg", alt: "Bright collaborative studio workspace" },
  { image: "/proof-strip/client-confidence.jpg", alt: "Digital team working together at their computers" },
];

const proofMetrics = [
  { number: "20+", label: "Websites shipped" },
  { number: "05", label: "Countries served" },
  { number: "5.0", label: "Client rating" },
  { number: "24h", label: "Response time" },
];

/**
 * Renders the studio introduction, staggered photographs, and portfolio metrics.
 * @param {object} _props - Unused section component props.
 * @returns {React.ReactNode} The portfolio proof section.
 */
export function ProofStrip(_props) {
  return (
    <section className={styles.proofStrip} id="proof" aria-labelledby="proof-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Behind the work</p>
          <div className={styles.introduction}>
            <h2 id="proof-title">Built on trust. Proven by delivery.</h2>
            <p>
              Thoughtful design, dependable development, and a personal approach.
              I help businesses turn their ideas into websites that work beautifully
              and build lasting confidence with their customers.
            </p>
          </div>
        </header>

        <div className={styles.gallery}>
          {proofImages.map((photo, index) => (
            <div className={styles.photoColumn} key={photo.image}>
              <figure className={styles.imageFrame}>
                <Image
                  className={styles.image}
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 600px) calc(100vw - 48px), 33vw"
                />
              </figure>
              {index === 0 && (
                <a className={styles.storyLink} href="#testimonials">
                  Discover client stories
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>

        <dl className={styles.metrics}>
          {proofMetrics.map((metric) => (
            <div className={styles.metric} key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.number}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
