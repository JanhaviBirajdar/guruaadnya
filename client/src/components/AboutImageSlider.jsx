import React, { useEffect, useState } from 'react';
import { CURATED_PHOTOS, img } from '../data/mediaAssets.js';

const ABOUT_SLIDES = [
  {
    src: CURATED_PHOTOS.founderPortrait.src,
    caption: CURATED_PHOTOS.founderPortrait.caption,
    tag: 'Founder Care',
  },
  {
    src: CURATED_PHOTOS.founderDevotion.src,
    caption: CURATED_PHOTOS.founderDevotion.caption,
    tag: 'Guru Aadnya',
  },
  {
    src: img('d (23).jpeg'),
    caption: 'Quiet reassurance and gentle handling for recovering rescues',
    tag: 'Sanctuary',
  },
  {
    src: CURATED_PHOTOS.rescueOps.src,
    caption: CURATED_PHOTOS.rescueOps.caption,
    tag: 'Street Rescue',
  },
  {
    src: CURATED_PHOTOS.surgeryCare.src,
    caption: CURATED_PHOTOS.surgeryCare.caption,
    tag: 'Rehabilitation',
  },
  {
    src: CURATED_PHOTOS.communityOutreach.src,
    caption: CURATED_PHOTOS.communityOutreach.caption,
    tag: 'Coexistence',
  },
  {
    src: CURATED_PHOTOS.heroFeature.src,
    caption: CURATED_PHOTOS.heroFeature.caption,
    tag: 'Safe Haven',
  },
].filter((slide) => Boolean(slide.src));

export function AboutImageSlider({ intervalMs = 4000 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || ABOUT_SLIDES.length <= 1) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [paused, intervalMs]);

  const goTo = (index) => {
    setActiveIndex((index + ABOUT_SLIDES.length) % ABOUT_SLIDES.length);
  };

  const activeSlide = ABOUT_SLIDES[activeIndex] || ABOUT_SLIDES[0];

  return (
    <div
      className="about-media-stack about-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="About Guru Aadnya photo showcase"
    >
      <div className="about-main-photo about-slider-stage">
        {ABOUT_SLIDES.map((slide, idx) => (
          <img
            key={slide.src + idx}
            src={slide.src}
            alt={slide.caption}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`about-slide-img ${idx === activeIndex ? 'is-active' : ''}`}
            aria-hidden={idx !== activeIndex}
          />
        ))}

        <button
          type="button"
          className="about-slider-arrow prev"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous photo"
        >
          &#8249;
        </button>
        <button
          type="button"
          className="about-slider-arrow next"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next photo"
        >
          &#8250;
        </button>
      </div>

      <div className="about-caption-pill about-slider-caption">
        <div className="about-slider-caption-text">
          <strong>{activeSlide.tag}</strong>
          <span>{activeSlide.caption}</span>
        </div>

        <div className="about-slider-dots" role="tablist" aria-label="Choose slide">
          {ABOUT_SLIDES.map((slide, idx) => (
            <button
              key={slide.tag + idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
              className={`about-slider-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
