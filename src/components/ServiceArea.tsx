"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { locationLinks, siteInfo } from "@/data/site";
import SectionHeading from "@/components/SectionHeading";

export default function ServiceArea() {
  return (
    <section className="ssi-section ssi-service-section" id="service-area">
      <div className="ssi-container ssi-service-layout">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            eyebrow="Arkansas Service Area"
            title="Focused on Metal Building Sales Across Arkansas"
            text="Squared Steel Innovations is focused on helping Arkansas customers find the right building for their property, work, storage, or business needs."
          />

          <p className="ssi-service-copy">{siteInfo.serviceArea}</p>

          <div className="ssi-area-list">
            <span>Metal buildings</span>
            <span>Garages</span>
            <span>RV covers</span>
            <span>Shops</span>
            <span>Barns</span>
            <span>Commercial structures</span>
          </div>
        </motion.div>

        <motion.div
          className="ssi-card ssi-map-panel"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="ssi-map-panel-top">
            <FiMapPin aria-hidden="true" />
            <div>
              <span>Target Areas</span>
              <h3>Future Location Pages</h3>
            </div>
          </div>

          <div className="ssi-location-grid">
            {locationLinks.map((location) => (
              <Link
                key={location.href}
                href={location.href}
                className="ssi-location-card"
              >
                <span>Metal Buildings in</span>
                <strong>{location.label}</strong>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}