import Image from "next/image";
import styles from "./services-section.module.css";

const services = [
  {
    number: "01",
    title: "UI/UX Design",
    description:
      "Clear, user-focused interfaces shaped around the way people actually browse, tap, and decide.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&fm=jpg&q=80&w=1200",
    imageAlt: "Designer reviewing a user interface on a laptop in a bright workspace",
    details: ["User flows", "Wireframes", "Visual design"],
  },
  {
    number: "02",
    title: "Website Development",
    description:
      "Responsive websites built for speed, polish, and a clean handoff that supports your business goals.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&fm=jpg&q=80&w=1200",
    imageAlt: "Developer working on a website project at a desktop computer",
    details: ["Responsive build", "Performance", "CMS ready"],
  },
  {
    number: "03",
    title: "Custom SaaS Development",
    description:
      "End-to-end SaaS product builds with dashboards, auth flows, admin areas, and production-ready logic.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&fm=jpg&q=80&w=1200",
    imageAlt: "Team collaborating around software planning notes and laptops",
    details: ["Product build", "App logic", "Admin systems"],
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
        <div className={styles.titleRow}>
          <h2 id="services-title" className={styles.sectionTitle}>
            Selected Services
          </h2>
          <p className={styles.sectionLead}>
            Three focused offers for clients who want design, development, and product work handled by one person.
          </p>
        </div>
        <a className={styles.headerCta} href="#contact">
          Start a Project
        </a>
      </div>

      <div className={styles.servicesGrid} aria-label="Services offered">
        {services.map((service) => (
          <article key={service.title} className={styles.serviceCard}>
            <div className={styles.mediaFrame}>
              <Image
                className={styles.mediaImage}
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                priority={service.number === "01"}
              />
              <span className={styles.cardNumber}>{service.number}</span>
            </div>

            <div className={styles.cardBody}>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>

              <ul className={styles.detailList}>
                {service.details.map((detail) => (
                  <li key={detail} className={styles.detailItem}>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.footerRow}>
        <p className={styles.footerNote}>
          If you need a focused portfolio website, a polished web build, or a SaaS product from scratch, these are the three services I lead with.
        </p>
        <a className={styles.footerLink} href="#contact">
          Discuss your project
        </a>
      </div>
    </section>
  );
}
