"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArchive,
  FiBriefcase,
  FiGrid,
  FiHome,
  FiTruck,
  FiTool,
} from "react-icons/fi";
import { buildingTypes } from "@/data/site";
import SectionHeading from "@/components/SectionHeading";

const icons = [FiTool, FiTruck, FiHome, FiBriefcase, FiArchive, FiGrid];

export default function BuildingTypes() {
  return (
    <section className="ssi-section" id="building-types">
      <div className="ssi-container">
        <SectionHeading
          eyebrow="Building Types"
          title="Building Options for Homes, Farms, Shops, and Businesses"
          text="Whether you need shade for a vehicle, storage for equipment, a backyard shop, or a larger commercial structure, the right metal building starts with how you plan to use it."
        />

        <div className="ssi-building-grid">
          {buildingTypes.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.article
                className="ssi-card ssi-building-card"
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <span className="ssi-card-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link href={item.href} className="ssi-card-link">
                  View option
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}