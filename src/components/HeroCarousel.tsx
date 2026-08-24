"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDES = [
  {
    src: "https://picsum.photos/seed/wanderlust-hero-1/1200/1400",
    alt: "Traveler overlooking a mountain valley at sunrise",
  },
  {
    src: "https://picsum.photos/seed/wanderlust-hero-2/1200/1400",
    alt: "Winding coastal road above turquoise water",
  },
  {
    src: "https://picsum.photos/seed/wanderlust-hero-3/1200/1400",
    alt: "Lantern-lit street market at dusk",
  },
];

const INTERVAL_MS = 4500;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      className="relative h-72 overflow-hidden rounded-3xl sm:h-96 lg:h-[28rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
          priority={slideIndex === 0}
        />
      ))}

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {SLIDES.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show slide ${slideIndex + 1}`}
            aria-current={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            className={`h-2 rounded-full transition-all ${
              slideIndex === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
