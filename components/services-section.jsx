import Image from "next/image";
import { SharedHeading } from "./shared-heading";
import styles from "./services-section.module.css";

const services = [
  {
    title: "UI/UX Design",
    description:
      "Every extra click costs you a customer. I design interfaces around how people actually browse, tap, and decide — not how it looks in a mockup.",
    image: "/generated/service-design.png",
    imageAlt: "Design team collaborating around interface sketches on a whiteboard",
  },
  {
    title: "Website Development",
    description:
      "A slow, outdated site quietly turns leads away before they ever contact you. I build fast, mobile-first websites that load in seconds and are built to convert — not just to look nice.",
    image: "/generated/service-development.png",
    imageAlt: "Laptop showing a website layout in progress on a developer's desk",
  },
  {
    title: "Custom SaaS Development",
    description:
      "If your business still runs on spreadsheets and manual workarounds, I build the internal tool or customer-facing product that replaces them — dashboards, logins, admin panels, production-ready from day one.",
    image: "/generated/service-saas.png",
    imageAlt: "Two colleagues reviewing a dashboard together on a desktop monitor",
  },
];

/**
 * Renders the services section as a full-width three-card showcase.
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
      <div className={styles.headerRow}>
        <SharedHeading
          className={styles.titleRow}
          heading="Selected Services"
          description="Three focused offers for clients who want design, development, and product work handled by one person."
          headingId="services-title"
        />
      </div>

      <div className={styles.servicesGrid} aria-label="Services offered">
        {services.map((service, index) => (
          <article key={service.title} className={styles.serviceCard}>
            <div className={styles.mediaFrame}>
              <Image
                className={styles.mediaImage}
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                priority={index === 0}
              />
            </div>

            <div className={styles.cardBody}>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.footerRow}>
        <a className={styles.footerLink} href="#contact">
          Let&apos;s Discuss My Project
        </a>
      </div>
    </section>
  );
}
