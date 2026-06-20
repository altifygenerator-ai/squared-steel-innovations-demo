"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/site";
import SectionHeading from "@/components/SectionHeading";

export default function Process() {
  return (
    <section className="ssi-section" id="process">
      <div className="ssi-container">
        <SectionHeading
          eyebrow="Quote Process"
          title="A Simple Way to Start Your Building Quote"
          text="Start with the building type, the rough size, the location, and how you plan to use it. From there, the next step is easier to understand."
          align="center"
        />

        <div className="ssi-process-grid">
          {processSteps.map((step, index) => (
            <motion.article
              className="ssi-card ssi-process-card"
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <span className="ssi-step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}