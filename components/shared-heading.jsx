import styles from "./shared-heading.module.css";

/**
 * Renders the shared subheading, heading, and description pattern.
 *
 * @param {object} props - Heading content and accessibility options.
 * @param {React.ReactNode} [props.subheading] - Small label shown above the heading.
 * @param {string} props.heading - Main heading text.
 * @param {string} [props.description] - Supporting description below the heading.
 * @param {string} [props.headingId] - ID used to connect the heading to its section.
 * @param {string} [props.className] - Additional class names for the wrapper.
 * @returns {React.ReactNode} The shared heading block.
 */
export function SharedHeading({
  subheading,
  heading,
  description,
  headingId,
  className = "",
}) {
  return (
    <div className={`${styles.sharedHeading} ${className}`.trim()}>
      {subheading ? <p className={styles.subheading}>{subheading}</p> : null}
      <h2 id={headingId} className={styles.heading}>
        {heading}
      </h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </div>
  );
}
