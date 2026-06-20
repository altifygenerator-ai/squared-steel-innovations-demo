"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiMapPin, FiPhoneCall } from "react-icons/fi";
import { siteInfo } from "@/data/site";

const heroPoints = [
  "Small shops to commercial buildings",
  "Built around your property and use",
  "Focused on Arkansas customers",
];

const buildingStrip = [
  "Shops & Garages",
  "RV Covers",
  "Carports",
  "Barns",
  "Storage Buildings",
  "Commercial Structures",
];

export default function Hero() {
  return (
    <section className="ssi-hero-v2" aria-label="Squared Steel Innovations hero">
      <div className="ssi-hero-v2-bg" aria-hidden="true">
        <img
          src="/images/hero-building.jpg"
          alt=""
          className="ssi-hero-v2-image"
        />
        <div className="ssi-hero-v2-overlay" />
      </div>

      <div className="ssi-hero-v2-slash" aria-hidden="true" />

      <div className="ssi-container ssi-hero-v2-inner">
        <motion.div
          className="ssi-hero-v2-panel"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, ease: "easeOut" }}
        >
          <p className="ssi-eyebrow">{siteInfo.category}</p>

          <h1>Metal Buildings Built Around Your Needs in Arkansas</h1>

          <p className="ssi-hero-v2-copy">
            From RV covers and garages to shops, barns, storage buildings, and
            commercial metal structures, Squared Steel Innovations helps
            Arkansas customers find the right building for the way they’ll use
            it.
          </p>

          <p className="ssi-hero-v2-area">
            <FiMapPin aria-hidden="true" />
            {siteInfo.serviceArea}
          </p>

          <div className="ssi-hero-v2-actions">
            <a className="ssi-btn ssi-btn-primary" href="#contact">
              Request Quote Info
              <FiArrowRight aria-hidden="true" />
            </a>

            <a className="ssi-btn ssi-btn-secondary" href={siteInfo.phoneHref}>
              <FiPhoneCall aria-hidden="true" />
              Call/Text {siteInfo.phone}
            </a>
          </div>

          <div className="ssi-hero-v2-points" aria-label="Business highlights">
            {heroPoints.map((point) => (
              <span className="ssi-chip" key={point}>
                {point}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="ssi-hero-v2-tag"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.58, ease: "easeOut", delay: 0.18 }}
        >
          <span>{siteInfo.tagline}</span>
          <strong>Small to Commercial</strong>
          <p>Metal building options for homes, farms, shops, and businesses.</p>
        </motion.div>
      </div>

      <div className="ssi-hero-v2-strip-wrap">
        <div className="ssi-container">
          <div className="ssi-hero-v2-strip">
            {buildingStrip.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
