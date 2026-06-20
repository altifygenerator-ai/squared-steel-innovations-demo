"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { galleryItems } from "@/data/site";

export default function Gallery() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const scrollAmount = sliderRef.current.clientWidth * 0.82;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="ssi-gallery-showcase" id="gallery">
      <div className="ssi-container">
        <div className="ssi-gallery-showcase-header">
          <div>
            <p className="ssi-eyebrow">Building Examples</p>
            <h2>Metal Building Styles Customers Ask For</h2>
            <p>
              Browse examples of carports, RV covers, garages, shops, storage
              buildings, barns, and commercial-style metal structures.
            </p>
          </div>

          <div className="ssi-gallery-controls" aria-label="Gallery controls">
            <button
              type="button"
              aria-label="Scroll building examples left"
              onClick={() => scrollGallery("left")}
            >
              <FiChevronLeft aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Scroll building examples right"
              onClick={() => scrollGallery("right")}
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.div
          className="ssi-gallery-slider-wrap"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="ssi-gallery-slider" ref={sliderRef}>
            {galleryItems.map((item) => (
              <article className="ssi-gallery-slide" key={item.title}>
                <div className="ssi-gallery-slide-image">
                  <img src={item.image} alt={item.alt} />
                </div>

                <div className="ssi-gallery-slide-body">
                  <span>Example Type</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}