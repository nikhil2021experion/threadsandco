"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/features/cart/context/cart-context";
import { Menu, X, UserRound, Heart, ShoppingCart } from "lucide-react";

import "./header.css";
import { useWishlist } from "@/features/wishlist/context/wishlist-context";

const navigationLinks = [
  { label: "HOME", href: "/#top" },
  { label: "COLLECTIONS", href: "/#collections" },
  { label: "NEW ARRIVALS", href: "/#new-arrivals" },
];

type HeaderProps = {
  onOpenLogin: () => void;
};

export default function Header({ onOpenLogin }: HeaderProps) {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const headerActions = [
    { label: "Profile", icon: UserRound },
    { label: "Wishlist", icon: Heart },
    { label: "Cart", icon: ShoppingCart },
  ];

  const handleBrandClick = () => {
    closeMenu();

    if (window.location.pathname === "/" && window.location.hash === "#top") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Brand Logo */}
        <Link href="/#top" onClick={handleBrandClick} className="header-brand">
          <span>THREADS. & Co</span>
          <span className="header-brand-subtitle">EVERYDAY. ELEVATED.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-desktop-nav">
          {navigationLinks.map((link) => (
            <Link key={link.label} href={link.href} className="header-nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="header-right-group">
          {/* Header Actions */}
          <div className="header-actions-wrapper">
            {headerActions.map((action) => {
              const Icon = action.icon;

              if (action.label === "Wishlist" || action.label === "Cart") {
                return (
                  <Link
                    key={action.label}
                    href={action.label === "Wishlist" ? "/wishlist" : "/cart"}
                    className="header-action-btn group"
                    aria-label={action.label}
                  >
                    <span className="header-action-icon-wrapper">
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="header-action-icon"
                      />

                      {action.label === "Cart" && cartCount > 0 && (
                        <span className="cart-count-badge">
                          {cartCount > 99 ? "99+" : cartCount}
                        </span>
                      )}

                      {action.label === "Wishlist" && wishlistCount > 0 && (
                        <span className="cart-count-badge">
                          {wishlistCount > 99 ? "99+" : wishlistCount}
                        </span>
                      )}
                    </span>

                    <span className="header-action-label">
                      {action.label.toUpperCase()}
                    </span>
                  </Link>
                );
              }

              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={onOpenLogin}
                  className="header-action-btn group"
                  aria-label={action.label}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    className="header-action-icon"
                  />

                  <span className="header-action-label">
                    {action.label.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="header-mobile-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="header-mobile-nav">
          <div className="header-mobile-nav-inner">
            {navigationLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="header-mobile-link"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
