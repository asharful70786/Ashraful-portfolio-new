"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./services-section.module.css";

const services = [
  {
    title: "Space Planning",
    description:
      "Strategic layout planning to maximize comfort, functionality, and flow within your space. The goal is to create interiors that feel open, balanced, and practical for everyday living.",
    image:
      "https://images.unsplash.com/photo-1632323187625-7a4e4414338e?auto=format&fit=crop&fm=jpg&q=80&w=1200",
    imageAlt: "Cozy sunlit living room with plants and a gray sofa",
    imagePosition: "center center",
  },
  {
    title: "Business Websites",
    description:
      "Clean, conversion-ready websites that make a service brand feel established, polished, and easy to trust from the first visit.",
    image:
      "https://images.unsplash.com/photo-1667646590380-670b53b8c393?auto=format&fit=crop&fm=jpg&q=80&w=1200",
    imageAlt: "Modern biophilic office with desks, plants, and bright windows",
    imagePosition: "center center",
  },
  {
    title: "SaaS Launch Pages",
    description:
      "Focused product pages that explain value clearly, support launches, and keep the user attention on one conversion goal.",
    image:
      "https://images.unsplash.com/photo-1605858447293-8b2432084eb2?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFVuc3BsYXNofGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=80&w=1200",
    imageAlt: "Dark workspace with an iMac, keyboard, plant, and camera",
    imagePosition: "center center",
  },
];

/**
 * Renders the services section as an editorial two-column showcase.
 *
 * @returns {React.ReactNode} The services section.
 */
export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? services.length - 1 : currentIndex - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === services.length - 1 ? 0 : currentIndex + 1,
    );
  };

  return (
    <section
      className={styles.servicesSection}
      id="services"
      aria-labelledby="services-title"
    >
      <div className={styles.headingRow}>
        <p className={styles.eyebrow}>Services</p>
        <h2 id="services-title" className={styles.sectionTitle}>
          Our Services
        </h2>
      </div>

      <div className={styles.showcase} aria-label="Featured service">
        <div className={styles.mediaFrame}>
          <Image
            key={activeService.title}
            className={styles.mediaImage}
            src={activeService.image}
            alt={activeService.imageAlt}
            fill
            sizes="(max-width: 760px) 100vw, 30vw"
            style={{ objectPosition: activeService.imagePosition }}
            priority
          />
        </div>

        <div className={styles.copyColumn}>
          <p className={styles.serviceTitle}>{activeService.title}</p>
          <p className={styles.serviceDescription}>{activeService.description}</p>

          <a className={styles.learnMore} href="#contact">
            Learn More
          </a>
        </div>

        <div className={styles.controlCluster} aria-label="Service controls">
          <button
            className={styles.controlButton}
            type="button"
            onClick={handlePrevious}
            aria-label="Previous service"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            className={styles.controlButton}
            type="button"
            onClick={handleNext}
            aria-label="Next service"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
