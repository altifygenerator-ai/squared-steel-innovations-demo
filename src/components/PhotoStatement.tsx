"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { galleryItems } from "@/data/site";

export default function PhotoStatement() {
  const slides = useMemo(
    () => [
      "/images/hero-building.webp",
      ...galleryItems.slice(0, 3).map((item) => item.image),
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="ssi-photo-statement" aria-label="Metal building statement">
      <div className="ssi-photo-statement-bg" aria-hidden="true">
        {slides.map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt=""
            className={
              index === activeIndex
                ? "ssi-photo-statement-image is-active"
                : "ssi-photo-statement-image"
            }
          />
        ))}
        <div className="ssi-photo-statement-overlay" />
      </div>

      <div className="ssi-container ssi-photo-statement-inner">
        <motion.div
          className="ssi-photo-statement-heading"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="ssi-eyebrow">Small to Commercial</p>
          <h2>From Simple Covers to Serious Metal Structures</h2>
        </motion.div>

        <motion.div
          className="ssi-photo-statement-copy"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
        >
          <p>
            Whether you are protecting a vehicle, adding storage, planning a
            shop, or looking at a larger commercial building, the right metal
            building starts with the way you plan to use the space.
          </p>

          <p>
            Squared Steel Innovations helps Arkansas customers talk through the
            building type, location, size direction, and options that make sense
            before moving forward.
          </p>
        </motion.div>
      </div>
    </section>
  );
}