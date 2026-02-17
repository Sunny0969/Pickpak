import React, { useState } from "react";
import "./Header.css";

const Header: React.FC = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleServices = (e: React.MouseEvent) => {
    e.preventDefault();
    setServicesOpen(!servicesOpen);
  };

  const toggleMobile = () => {
    setMobileOpen(!mobileOpen);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-item">
            <span className="top-icon">✉</span>
            <span>hello@pickpakpro.com</span>
          </div>
          <div className="top-bar-item">
            <span className="top-icon">☎</span>
            <span>+44 7404 049714</span>
          </div>
          <div className="top-bar-item">
            <span className="top-icon">🕒</span>
            <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          {/* Logo */}
          <div className="header-logo">
            <div className="logo-box">
              <span className="logo-icon">⇄</span>
              <div className="logo-text">
                <span className="logo-title">PICK PACK PRO</span>
                <span className="logo-sub">3PL FULFILLMENT PROVIDER</span>
              </div>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="menu-toggle" onClick={toggleMobile}>
            <span className={`hamburger ${mobileOpen ? "open" : ""}`}></span>
          </div>

          {/* Nav */}
          <nav className={`header-nav ${mobileOpen ? "open" : ""}`}>
            <a href="#" className="nav-link" onClick={closeMobile}>Home</a>
            <div className="nav-dropdown">
              <button
                className="nav-link dropdown-toggle"
                onClick={toggleServices}
              >
                Services
                <span className={`dropdown-arrow ${servicesOpen ? "open" : ""}`}></span>
              </button>
              {servicesOpen && (
                <div className="dropdown-menu">
                  <a href="#" onClick={closeMobile}>FBA</a>
                  <a href="#" onClick={closeMobile}>SPA</a>
                  <a href="#" onClick={closeMobile}>TikTok</a>
                  <a href="#" onClick={closeMobile}>Shopify</a>
                </div>
              )}
            </div>
            <a href="#" className="nav-link" onClick={closeMobile}>Contact</a>
            <a href="#" className="nav-link" onClick={closeMobile}>FAQ</a>
            <a href="#" className="nav-link" onClick={closeMobile}>About us</a>

            {/* Mobile CTA */}
            <button className="btn-primary mobile-btn" onClick={closeMobile}>
              Schedule
            </button>
          </nav>

          {/* Desktop CTA */}
          <button className="btn-primary desktop-btn">
            Schedule
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
