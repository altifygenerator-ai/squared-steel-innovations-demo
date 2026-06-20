"use client";

import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

const trustItems = [
  "Arkansas Metal Buildings",
  "Small to Commercial Options",
  "Shops, Garages, RV Covers & More",
  "Designed Around Your Property",
  "Call/Text for Quote Info",
];

export default function TrustStrip() {
  return (
    <section className="ssi-trust" aria-label="Squared Steel highlights">
      <div className="ssi-container ssi-trust-grid">
        {trustItems.map((item, index) => (
          <motion.div
            className="ssi-trust-item"
            key={item}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: index * 0.04 }}
          >
            <FiCheckCircle aria-hidden="true" />
            <span>{item}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}