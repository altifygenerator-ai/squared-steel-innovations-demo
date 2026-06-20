"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiPhoneCall } from "react-icons/fi";
import { siteInfo } from "@/data/site";

export default function FinalCTA() {
  return (
    <section className="ssi-section" id="contact">
      <div className="ssi-container">
        <motion.div
          className="ssi-final-cta ssi-grid-bg"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <p className="ssi-eyebrow">Ready to Talk?</p>
          <h2>Ready to Price a Metal Building?</h2>
          <p>
            Whether you need a small garage, an RV cover, a shop, a barn, or a
            commercial structure, start with a quick conversation about what you
            need built and where it needs to go.
          </p>

          <div className="ssi-final-actions">
            <a className="ssi-btn ssi-btn-primary" href={siteInfo.phoneHref}>
              <FiPhoneCall aria-hidden="true" />
              Call/Text {siteInfo.phone}
            </a>
            <a className="ssi-btn ssi-btn-secondary" href={siteInfo.phoneHref}>
              Request Quote Info
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}