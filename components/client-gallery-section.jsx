import Image from "next/image";
import { SharedHeading } from "./shared-heading";
import styles from "./client-gallery-section.module.css";

const galleryCards = [
  {
    id: "field",
    title: "Retail",
    image: "/generated/industry-retail.png",
    alt: "Retail shop owner helping a customer at checkout",
  },
  {
    id: "logistics",
    title: "Logistics",
    image: "/generated/industry-logistics.png",
    alt: "Logistics worker checking inventory in a warehouse",
  },
  {
    id: "founder",
    title: "Professional Services",
    image: "/generated/industry-services.png",
    alt: "Professional services business owner in a modest office",
    isFeatured: true,
  },
  {
    id: "boardroom",
    title: "Home Services",
    image: "/generated/industry-home-service.png",
    alt: "Home-service professional reviewing work with a client",
  },
  {
    id: "analytics",
    title: "Operations",
    image: "/generated/industry-dashboard.png",
    alt: "Laptop displaying a clean analytics dashboard on a warm desk",
  },
];

/**
 * Renders the panoramic client work gallery showcasing people working from everywhere with modern systems.
 *
 * @returns {React.ReactNode} The client gallery section.
 */
export function ClientGallerySection() {
  return (
    <section
      className={styles.gallerySection}
      id="about"
      aria-labelledby="gallery-title"
    >
      <span id="gallery" aria-hidden="true" />
      <SharedHeading
        className={styles.intro}
        subheading="WHO I BUILD FOR"
        heading="Built for businesses that run on their website"
        description="From single-location clinics to logistics teams, retail brands, and home-service businesses — every project starts with how your customers actually search, decide, and book."
        headingId="gallery-title"
      />

      <div className={styles.trackShell}>
        <div className={styles.track} aria-label="Client work gallery">
          {galleryCards.map((card) => (
            <article
              key={card.id}
              className={`${styles.card} ${card.isFeatured ? styles.featuredCard : ""}`}
            >
              <div className={styles.imageFrame}>
                <Image
                  className={styles.image}
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1040px) 34vw, 22vw"
                />
                <div className={styles.cardOverlay} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
