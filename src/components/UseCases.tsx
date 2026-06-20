"use client";

import { motion } from "framer-motion";
import { FiBox, FiCheck, FiShield } from "react-icons/fi";
import { useCases } from "@/data/site";
import SectionHeading from "@/components/SectionHeading";

export default function UseCases() {
  return (
    <section className="ssi-section ssi-usecase-section">
      <div className="ssi-container ssi-usecase-layout">
        <motion.div
          className="ssi-usecase-copy-card ssi-card"
          initial={{ opacity: 0, x: -26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <span className="ssi-large-icon">
            <FiShield aria-hidden="true" />
          </span>

          <SectionHeading
            eyebrow="Built Around the Need"
            title="Built Around How You’ll Actually Use the Space"
            text="A metal building is not just a roof and walls. It might be protecting a vehicle, giving your crew a place to work, storing equipment, covering an RV, or adding useful space to your property."
          />

          <p className="ssi-panel-note">
            Squared Steel Innovations helps match the building direction to the
            need so Arkansas customers are not guessing from a few Facebook
            photos.
          </p>
        </motion.div>

        <div className="ssi-usecase-list">
          {useCases.map((item, index) => (
            <motion.article
              className="ssi-usecase-item"
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <span>
                {index % 2 === 0 ? (
                  <FiBox aria-hidden="true" />
                ) : (
                  <FiCheck aria-hidden="true" />
                )}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}