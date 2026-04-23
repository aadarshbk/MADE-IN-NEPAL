import React, { useState } from "react";

const Navbar = ({ cartCount, onOpenCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="banner">✦ 100% Authentic · Made in Nepal · Worldwide Shipping ✦</div>

      {/* Main Navbar */}
      <nav className="main-nav">
        <div className="nav-container">
          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/* Logo */}
          <a href="/" className="nav-logo">
            <svg viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
              <circle cx="21" cy="21" r="20" stroke="#c9a84c" strokeWidth="1.2"/>
              <circle cx="21" cy="21" r="17" stroke="#c9a84c" strokeWidth=".5" strokeDasharray="2 2"/>
              <polygon points="21,8 30,27 12,27" fill="#2d6e45"/>
              <polygon points="21,8 23,13 19,13" fill="white" opacity=".9"/>
              <polygon points="13,17 19,27 7,27" fill="#1a4a2e"/>
              <polygon points="13,17 14.5,20 11.5,20" fill="white" opacity=".8"/>
              <polygon points="29,18 35,27 23,27" fill="#1a4a2e"/>
              <polygon points="29,18 30.5,21 27.5,21" fill="white" opacity=".8"/>
              <rect x="7" y="27" width="28" height="7" fill="#082014"/>
            </svg>
            <div className="logo-text">
              <span className="logo-tagline">Proudly Nepali · Loved Globally</span>
              <span className="logo-name">MADE IN NEPAL</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="nav-links">
            <li><a href="#food">🍜 Food</a></li>
            <li><a href="#clothing">👘 Clothing</a></li>
            <li><a href="#handicrafts">🏺 Handicrafts</a></li>
            <li><a href="#weapons">⚔️ Khukuri</a></li>
            <li><a href="#handmade">🧵 Handmade</a></li>
          </ul>

          {/* Right Side Actions */}
          <div className="nav-actions">
            <button className="action-btn search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className="action-btn user-btn" aria-label="User account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
            <button className="action-btn cart-btn" onClick={onOpenCart} aria-label="Open cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-links">
            <li><a href="#food">🍜 Food</a></li>
            <li><a href="#clothing">👘 Clothing</a></li>
            <li><a href="#handicrafts">🏺 Handicrafts</a></li>
            <li><a href="#weapons">⚔️ Khukuri</a></li>
            <li><a href="#handmade">🧵 Handmade</a></li>
          </ul>
          <div className="mobile-nav-actions">
            <button className="auth-btn login-btn">Login</button>
            <button className="auth-btn signup-btn">Sign Up</button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;