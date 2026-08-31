"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./proof-strip.module.css";

const proofStories = [
  { number: "20+", title: "Websites shipped", detail: "From the first conversation to a polished production launch.", image: "/proof-strip/projects-shipped.jpg", alt: "Website performance dashboard displayed on a laptop" },
  { number: "05", title: "Countries served", detail: "Trusted by clients and teams working across borders.", image: "/proof-strip/global-collaboration.jpg", alt: "Bright collaborative studio workspace" },
  { number: "5.0", title: "Client rating", detail: "Earned through clear communication and dependable delivery.", image: "/proof-strip/client-confidence.jpg", alt: "Digital team working together at their computers" },
  { number: "24h", title: "Response time", detail: "Direct, thoughtful replies that keep every project moving.", image: "/proof-strip/fast-communication.jpg", alt: "Modern glass-walled office prepared for collaboration" },
  { number: "100%", title: "Custom builds", detail: "Every experience is shaped around the business—never a template.", image: "/proof-strip/custom-work.jpg", alt: "Creative digital workstation overlooking a city" },
];

/**
 * Renders a scroll-driven editorial gallery about the studio's design principles.
 *
 * @returns {React.ReactNode} The proof gallery section.
 */
export function ProofStrip() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;

    if (!section || !track || !progress) return undefined;

    const desktopQuery = window.matchMedia("(min-width: 769px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const updatePosition = () => {
      animationFrame = 0;

      if (!desktopQuery.matches || motionQuery.matches) {
        track.style.transform = "";
        progress.style.transform = "";
        return;
      }

      const sectionBounds = section.getBoundingClientRect();
      const scrollRange = sectionBounds.height - window.innerHeight;
      const rawProgress = scrollRange > 0 ? -sectionBounds.top / scrollRange : 0;
      const scrollProgress = Math.min(Math.max(rawProgress, 0), 1);
      const travelDistance = Math.max(track.scrollWidth - window.innerWidth, 0);

      track.style.transform = `translate3d(${-travelDistance * scrollProgress}px, 0, 0)`;
      progress.style.transform = `scaleX(${scrollProgress})`;
    };

    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updatePosition);
    };

    const resizeObserver = new ResizeObserver(requestUpdate);
    resizeObserver.observe(section);
    resizeObserver.observe(track);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    desktopQuery.addEventListener("change", requestUpdate);
    motionQuery.addEventListener("change", requestUpdate);
    requestUpdate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      desktopQuery.removeEventListener("change", requestUpdate);
      motionQuery.removeEventListener("change", requestUpdate);
    };
  }, []);

  return (
    <section className={styles.proofStrip} id="proof" ref={sectionRef} aria-labelledby="proof-title">
      <div className={styles.stickyFrame}>
        <div className={styles.topline}>
          <p>Proven in practice</p>
          <p className={styles.scrollCue}>
            <span className={styles.scrollLabel} aria-hidden="true">Scroll</span>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </p>
        </div>

        <div className={styles.viewport}>
          <div className={styles.track} ref={trackRef}>
            <header className={styles.introduction}>
              <p className={styles.index}>Studio proof / 2026</p>
              <h2 id="proof-title">Built on trust.<br />Proven by delivery.</h2>
              <p className={styles.introductionCopy}>
                Real outcomes, reliable partnerships, and websites made to work.
                These numbers reflect the confidence clients place in every
                project and the consistency behind each delivery.
              </p>
            </header>

            {proofStories.map((story) => (
              <article className={styles.story} key={story.title}>
                <figure className={styles.imageFrame}>
                  <Image className={styles.image} src={story.image} alt={story.alt} fill sizes="(max-width: 768px) 72vw, 44vw" />
                </figure>
                <div className={styles.caption}>
                  <p className={styles.storyNumber}>{story.number}</p>
                  <div>
                    <h3>{story.title}</h3>
                    <p>{story.detail}</p>
                  </div>
                </div>
              </article>
            ))}

            <div className={styles.closing} aria-hidden="true">
              <span>Proven</span><span>in every</span><span>delivery.</span>
            </div>
          </div>
        </div>

        <div className={styles.progressRail} aria-hidden="true">
          <span className={styles.progressBar} ref={progressRef} />
        </div>
      </div>
    </section>
  );
}
