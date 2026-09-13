import Image from "next/image";
import { SharedHeading } from "./shared-heading";
import styles from "./client-gallery-section.module.css";

const galleryCards = [
  {
    id: "field",
    title: "On-the-go Operations",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&fm=jpg&q=80&w=800",
    alt: "Field manager managing systems on a digital tablet",
  },
  {
    id: "logistics",
    title: "Smart Logistics",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&fm=jpg&q=80&w=800",
    alt: "Warehouse supervisor tracking orders on a handheld tablet",
  },
  {
    id: "founder",
    title: "Remote Studio",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&fm=jpg&q=80&w=800",
    alt: "Creative founder running business operations on a laptop in a bright studio",
    isFeatured: true,
  },
  {
    id: "boardroom",
    title: "Executive Strategy",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&fm=jpg&q=80&w=800",
    alt: "Corporate team presenting dashboard insights around a digital display",
  },
  {
    id: "analytics",
    title: "Financial Engineering",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&fm=jpg&q=80&w=800",
    alt: "Dual screen workstation running analytics and financial monitors",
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
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <SharedHeading
        className={styles.intro}
        subheading="Global Success Stories"
        heading="Driving Impact Across Industries"
        description="Our clients work from everywhere after they work with the power of systems."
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
