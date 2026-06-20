"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiPhone, FiX } from "react-icons/fi";
import { navLinks, siteInfo } from "@/data/site";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="ssi-header">
      <div className="ssi-container ssi-header-shell">
        <Link href="/" className="ssi-brand" aria-label="Squared Steel home">
          <span className="ssi-brand-mark">
            <span />
          </span>
          <span className="ssi-brand-text">
            <span className="ssi-brand-main">Squared Steel</span>
            <span className="ssi-brand-sub">Innovations</span>
          </span>
        </Link>

        <nav className="ssi-desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="ssi-nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ssi-header-actions">
          <a className="ssi-icon-link" href={siteInfo.phoneHref}>
            <FiPhone aria-hidden="true" />
            <span>Call / Text</span>
          </a>
          <a className="ssi-btn ssi-btn-primary ssi-header-cta" href="#contact">
            Request a Quote
          </a>
        </div>

        <button
          className="ssi-mobile-toggle"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>

      {isOpen ? (
        <div className="ssi-mobile-panel">
          <nav className="ssi-container ssi-mobile-nav" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <a className="ssi-btn ssi-btn-primary" href={siteInfo.phoneHref}>
              Call / Text {siteInfo.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}