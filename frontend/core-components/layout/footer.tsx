import Link from "next/link";
import type { MouseEvent } from "react";
import "./footer.css";

export default function Footer() {
  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/" && window.location.hash === "#top") {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };
  return (
    <footer className="footer-container">
      <div className="footer-inner container">
        {/* Brand and Social Icons */}
        <div className="footer-top-row">
          <Link href="/#top" onClick={handleHomeClick} className="footer-brand">
            <span className="footer-brand-title">THREADS. & Co</span>
            <span className="footer-brand-subtitle">EVERYDAY. ELEVATED.</span>
          </Link>

          <div className="footer-socials">
            {/* Keep your existing Instagram, WhatsApp and Facebook SVG links here */}
          </div>
        </div>

        <div className="footer-divider" />

        {/* Navigation Links */}
        <div className="footer-nav-row">
          <nav className="footer-nav-group-primary">
            <Link href="/#top" className="footer-link">
              HOME
            </Link>
            <Link href="/#collections" className="footer-link">
              SHOP ALL
            </Link>
            <Link href="/about" className="footer-link">
              ABOUT US
            </Link>
          </nav>

          <nav className="footer-nav-group-secondary">
            <Link href="/support" className="footer-link">
              CUSTOMER SUPPORT
            </Link>
            <Link href="/contact" className="footer-link">
              CONTACT
            </Link>
            <Link href="/faqs" className="footer-link">
              FAQS
            </Link>
          </nav>
        </div>

        <div className="footer-divider" />

        {/* Copyright */}
        <div className="footer-copy-row">
          <p>© 2026 THREADS. & Co.</p>
          <p>ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
