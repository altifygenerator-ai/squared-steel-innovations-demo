import Link from "next/link";
import { navLinks, serviceLinks, siteInfo, locationLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="ssi-footer">
      <div className="ssi-container ssi-footer-grid">
        <div>
          <Link href="/" className="ssi-brand ssi-footer-brand">
            <span className="ssi-brand-mark">
              <span />
            </span>
            <span className="ssi-brand-text">
              <span className="ssi-brand-main">Squared Steel</span>
              <span className="ssi-brand-sub">Innovations</span>
            </span>
          </Link>

          <p>
            Arkansas-focused metal building sales for carports, RV covers,
            garages, shops, barns, storage buildings, and commercial structures.
          </p>

          <a className="ssi-footer-phone" href={siteInfo.phoneHref}>
            {siteInfo.phone}
          </a>
        </div>

        <div>
          <h3>Explore</h3>
          <div className="ssi-footer-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3>Building Types</h3>
          <div className="ssi-footer-links">
            {serviceLinks.slice(0, 5).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3>Target Areas</h3>
          <div className="ssi-footer-links">
            {locationLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="ssi-container ssi-footer-bottom">
        <span>© {new Date().getFullYear()} Squared Steel Innovations.</span>
        <span>Demo concept by Hometown Web Services.</span>
      </div>
    </footer>
  );
}