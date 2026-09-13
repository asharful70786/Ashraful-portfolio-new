"use client";

import { useEffect, useRef, useState } from "react";
import { SharedHeading } from "./shared-heading";
import styles from "./video-testimonials-section.module.css";

const testimonials = [
  {
    name: "Aman",
    role: "Client testimonial",
    quote: "A thoughtful build with a clear, confident result.",
    video: "/testimonials/amanTestimonial.mp4",
  },
  {
    name: "Clinic",
    role: "Client testimonial",
    quote: "A smoother digital experience from first idea to launch.",
    video: "/testimonials/clinic.mp4",
  },
  {
    name: "Muslekha",
    role: "Client testimonial",
    quote: "Client story — video testimonial.",
    video: "/testimonials/muslekha.mp4",
  },
];

/**
 * Renders an interactive horizontal video testimonial showcase.
 *
 * @returns {React.ReactNode} The video testimonial section.
 */
export function VideoTestimonialsSection() {
  const trackRef = useRef(null);
  const videoRefs = useRef([]);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return undefined;
    }

    const card = track.querySelector("article");
    const initialScrollDistance = card ? card.offsetWidth + 16 : track.clientWidth * 0.8;

    track.scrollLeft = initialScrollDistance;

    return undefined;
  }, []);

  const handleToggleVideo = async (index) => {
    const selectedVideo = videoRefs.current[index];

    if (!selectedVideo) {
      return;
    }

    if (activeVideo === index && !selectedVideo.paused) {
      selectedVideo.pause();
      setActiveVideo(null);
      return;
    }

    videoRefs.current.forEach((video, videoIndex) => {
      if (video && videoIndex !== index) {
        video.pause();
      }
    });

    try {
      await selectedVideo.play();
      setActiveVideo(index);
    } catch {
      setActiveVideo(null);
    }
  };

  const handleScroll = (direction) => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const card = track.querySelector("article");
    const scrollDistance = card ? card.offsetWidth + 16 : track.clientWidth * 0.8;

    track.scrollBy({
      left: direction * scrollDistance,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={styles.testimonialsSection}
      id="work"
      aria-labelledby="video-testimonials-title"
    >
      <div id="testimonials" className={styles.anchorOffset} aria-hidden="true" />
      <div className={styles.header}>
        <SharedHeading
          className={styles.headingBlock}
          subheading="Client Stories"
          heading="Good work speaks. Great partners say more."
          headingId="video-testimonials-title"
        />
        <div className={styles.controls} aria-label="Testimonial navigation">
          <button
            type="button"
            onClick={() => handleScroll(-1)}
            aria-label="View previous testimonials"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m14.5 5-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => handleScroll(1)}
            aria-label="View next testimonials"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9.5 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.trackShell}>
        <div ref={trackRef} className={styles.track}>
          {testimonials.map((testimonial, index) => {
            const isPlaying = activeVideo === index;

            return (
              <article className={styles.card} key={testimonial.name}>
                <div className={styles.videoFrame}>
                  <video
                    ref={(element) => {
                      videoRefs.current[index] = element;
                    }}
                    className={styles.video}
                    src={testimonial.video}
                    preload="metadata"
                    playsInline
                    onEnded={() => setActiveVideo(null)}
                    onPause={() => {
                      if (activeVideo === index) {
                        setActiveVideo(null);
                      }
                    }}
                  >
                    Your browser does not support embedded video.
                  </video>

                  <div className={styles.videoShade} />
                  <p className={styles.quote}>“{testimonial.quote}”</p>
                  <button
                    className={`${styles.playButton} ${isPlaying ? styles.isPlaying : ""}`}
                    type="button"
                    onClick={() => handleToggleVideo(index)}
                    aria-label={`${isPlaying ? "Pause" : "Play"} video from ${testimonial.name}`}
                    aria-pressed={isPlaying}
                  >
                    {isPlaying ? (
                      <span className={styles.pauseIcon} aria-hidden="true" />
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.1 5.7v12.6c0 .78.86 1.25 1.52.82l9.15-6.3a.99.99 0 0 0 0-1.64L9.62 4.88a.99.99 0 0 0-1.52.82Z" />
                      </svg>
                    )}
                  </button>
                </div>

                <div className={styles.person}>
                  <div>
                    <h3>{testimonial.name}</h3>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
