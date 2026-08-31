"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./proof-strip.module.css";

const proofStories = [
  { number: "01", title: "Quiet geometry", detail: "Structure that makes every interaction feel instinctive.", image: "/proof-strip/quiet-geometry.jpg", alt: "Contemporary open-plan interior with clean architectural lines" },
  { number: "02", title: "Built for clarity", detail: "Clear hierarchy, considered pacing, and nothing without purpose.", image: "/proof-strip/warm-materials.jpg", alt: "Modern timber-clad home framed by trees and open sky" },
  { number: "03", title: "Warm by design", detail: "Digital experiences that feel human before they feel technical.", image: "/proof-strip/considered-light.jpg", alt: "Sunlit living room with warm wood and natural greenery" },
  { number: "04", title: "Made to last", detail: "Flexible foundations shaped for the next stage of growth.", image: "/proof-strip/natural-rhythm.jpg", alt: "Refined living space with balanced natural textures" },
  { number: "05", title: "Detail, resolved", detail: "A final layer of polish that makes the whole experience hold together.", image: "/proof-strip/lasting-detail.jpg", alt: "Bright neutral living room with an editorial arrangement of objects" },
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
          <p>Selected principles</p>
          <p className={styles.scrollCue}>
            <span className={styles.scrollLabel} aria-hidden="true">Scroll</span>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </p>
        </div>

        <div className={styles.viewport}>
          <div className={styles.track} ref={trackRef}>
            <header className={styles.introduction}>
              <p className={styles.index}>Proof of process / 2026</p>
              <h2 id="proof-title">Built with intent.<br />Refined through detail.</h2>
              <p className={styles.introductionCopy}>
                Good work is more than a polished screen. It is the alignment of
                structure, feeling, and detail—carried from the first idea to the
                final interaction.
              </p>
            </header>

            {proofStories.map((story) => (
              <article className={styles.story} key={story.title}>
                <figure className={styles.imageFrame}>
                  <Image className={styles.image} src={story.image} alt={story.alt} fill sizes="(max-width: 768px) 82vw, 58vw" />
                </figure>
                <div className={styles.caption}>
                  <p className={styles.storyNumber}>({story.number})</p>
                  <div>
                    <h3>{story.title}</h3>
                    <p>{story.detail}</p>
                  </div>
                </div>
              </article>
            ))}

            <div className={styles.closing} aria-hidden="true">
              <span>Thoughtful</span><span>from every</span><span>angle.</span>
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
