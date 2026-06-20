"use client";

import { useEffect, useMemo, useState } from "react";
import { galleryItems } from "@/data/site";

export default function PhotoBand() {
  const slides = useMemo(
    () => galleryItems.slice(1, 5).map((item) => item.image),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="ssi-photo-band" aria-label="Metal building image break">
      {slides.map((image, index) => (
        <img
          key={`${image}-${index}`}
          src={image}
          alt=""
          className={
            index === activeIndex
              ? "ssi-photo-band-image is-active"
              : "ssi-photo-band-image"
          }
        />
      ))}

      <div className="ssi-photo-band-overlay" aria-hidden="true" />
    </section>
  );
}