"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/ui/icons";

type Slide = {
  src: string;
  alt: string;
  caption: string;
};

const SLIDES: Slide[] = [
  {
    src: "/images/london-emergency-electricians-hero.png",
    alt: "Instant Services 247 electricians repairing electrics in London",
    caption: "24/7 emergency electricians across London",
  },
  {
    src: "/images/consumer-unit-closeup-london.png",
    alt: "Consumer unit being tested and upgraded by a qualified electrician",
    caption: "Consumer unit testing and replacement",
  },
  {
    src: "/images/broken-damaged-sockets-london.jpg",
    alt: "Damaged socket being repaired safely",
    caption: "Faulty sockets diagnosed and repaired",
  },
  {
    src: "/images/security-light-fitting-london.png",
    alt: "Security light being fitted outside a London property",
    caption: "Security and outdoor lighting installed",
  },
  {
    src: "/images/eicr-landlord-safety-certificate-london.jpg",
    alt: "Electrician carrying out a landlord EICR safety inspection",
    caption: "Landlord EICR safety certificates",
  },
];

const AUTOPLAY_MS = 5000;

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const goTo = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  const previous = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReducedMotion(query.matches);
      if (query.matches) setPlaying(false);
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!playing || hovered || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing, hovered, reducedMotion]);

  const current = SLIDES[index];

  return (
    <div
      className="group/slideshow relative overflow-hidden rounded-[2rem] border border-brand-900/10 bg-white p-3 shadow-lift"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent electrical work"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          previous();
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }
      }}
    >
      <div className="relative aspect-[16/11] overflow-hidden rounded-[1.5rem] bg-brand-950">
        {SLIDES.map((slide, slideIndex) => {
          const active = slideIndex === index;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} of ${SLIDES.length}`}
              aria-hidden={!active}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={slideIndex === 0}
                loading={slideIndex === 0 ? undefined : "eager"}
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
            </div>
          );
        })}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-brand-950/90 via-brand-950/35 to-transparent"
        />

        <button
          type="button"
          onClick={previous}
          className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-brand-900 shadow-card backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          aria-label="Previous image"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-brand-900 shadow-card backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          aria-label="Next image"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>

        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
          <div className="min-w-0">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-signal">
              On the job
            </p>
            <p className="mt-1 max-w-[17rem] text-sm font-bold leading-5 text-white sm:text-base">
              {current.caption}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" role="group" aria-label="Choose an image">
              {SLIDES.map((slide, slideIndex) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-current={slideIndex === index ? "true" : undefined}
                  aria-label={`Show image ${slideIndex + 1}: ${slide.caption}`}
                  onClick={() => goTo(slideIndex)}
                  className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    slideIndex === index
                      ? "w-6 bg-signal"
                      : "w-2 bg-white/55 hover:bg-white"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white ring-1 ring-inset ring-white/35 backdrop-blur transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={!playing}
            >
              {playing ? (
                <PauseIcon className="h-3.5 w-3.5" />
              ) : (
                <PlayIcon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
