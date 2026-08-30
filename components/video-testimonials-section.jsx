"use client";

import { useRef, useState } from "react";
import styles from "./video-testimonials-section.module.css";

const testimonials = [
  {
    name: "Maya Collins",
    role: "Founder, Northline",
    quote: "The final product felt clear, considered, and completely ours.",
    initials: "MC",
    accent: "mint",
    video:
      "https://videos.pexels.com/video-files/8688204/8688204-hd_1080_1920_25fps.mp4",
  },
  {
    name: "Ethan Brooks",
    role: "Product Lead, Forma",
    quote: "Ashraful made a complicated idea feel remarkably simple.",
    initials: "EB",
    accent: "gold",
    video:
      "https://videos.pexels.com/video-files/7552612/7552612-hd_1080_1920_25fps.mp4",
  },
  {
    name: "Noah Bennett",
    role: "Director, Studio Field",
    quote: "Fast, thoughtful, and polished at every stage of the build.",
    initials: "NB",
    accent: "sage",
    video:
      "https://videos.pexels.com/video-files/8246970/8246970-hd_1080_1920_25fps.mp4",
  },
  {
    name: "Ava Reynolds",
    role: "COO, Common Works",
    quote: "We left with a sharper product and a much stronger story.",
    initials: "AR",
    accent: "clay",
    video:
      "https://videos.pexels.com/video-files/8170535/8170535-hd_1080_1920_25fps.mp4",
  },
  {
    name: "Liam Carter",
    role: "Founder, Hush Labs",
    quote: "A rare mix of strong design instincts and technical care.",
    initials: "LC",
    accent: "blue",
    video:
      "https://videos.pexels.com/video-files/8246862/8246862-hd_1080_1920_25fps.mp4",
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
      id="testimonials"
      aria-labelledby="video-testimonials-title"
    >
      <div className={styles.header}>
        <div className={styles.headingBlock}>
          <h2 id="video-testimonials-title" className={styles.title}>
            Good work speaks.
            <br /> Great partners say more.
          </h2>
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

                  <span className={styles.sampleLabel}>Sample story</span>
                </div>

                <div className={styles.person}>
                  <span
                    className={`${styles.avatar} ${styles[testimonial.accent]}`}
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </span>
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

      <div className={styles.footer}>
        <p>Five collaborations. One standard: make it feel effortless.</p>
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
    </section>
  );
}
