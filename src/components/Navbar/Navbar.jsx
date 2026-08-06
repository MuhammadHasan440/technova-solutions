// Navbar.jsx - Premium Glassmorphism Navigation
import { useState, useEffect, useCallback } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import Icons from '../Icons/Icons.jsx';
import './Navbar.css';

/**
 * Navbar - Sticky glassmorphism navbar with:
 * - Responsive hamburger menu
 * - Active NavLink highlighting
 * - Dark mode toggle
 * - Smooth scroll-triggered background change
 * - Mobile menu with backdrop
 */

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
  { path: '/users', label: 'Users' },
];

function Navbar({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const isInnerPage = location.pathname !== '/';

  // Track scroll to add background blur
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const closeMobileMenu = useCallback(() => setIsMobileOpen(false), []);

  const getNavLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'nav-link--active' : ''}`;

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} ${!isScrolled && isInnerPage ? 'navbar--inner-top' : ''}`} id="navbar">
        <div className="container navbar__container">
          {/* ── Logo ── */}
          <Link to="/" className="navbar__logo" onClick={closeMobileMenu}>
            <div className="navbar__logo-icon">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="10" fill="url(#logoGrad)" />
                <path d="M10 14h20M10 20h14M10 26h20" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="28" cy="20" r="3" fill="white" />
                <defs>
                  <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
                    <stop stopColor="#FF7A00" />
                    <stop offset="1" stopColor="#FF4500" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="navbar__logo-text">
              Tech<span className="navbar__logo-accent">Nova</span>
            </span>
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="navbar__nav" aria-label="Main navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={getNavLinkClass}
                    end={link.path === '/'}
                  >
                    {link.label}
                    <span className="nav-link__underline" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Actions ── */}
          <div className="navbar__actions">
            {/* Dark Mode Toggle */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              id="theme-toggle-btn"
            >
              <span className="theme-toggle__icon">
                {theme === 'light' ? <Icons.Moon size={20} /> : <Icons.Sun size={20} />}
              </span>
            </button>

            <Link to="/contact" className="btn btn--nav btn--outline" id="nav-login-btn">
              Login
            </Link>
            <Link to="/contact" className="btn btn--nav btn--primary" id="nav-signup-btn">
              Get Started
            </Link>

            {/* Hamburger Button */}
            <button
              className={`hamburger ${isMobileOpen ? 'hamburger--open' : ''}`}
              onClick={() => setIsMobileOpen(prev => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileOpen}
              id="hamburger-btn"
            >
              <span className="hamburger__line" />
              <span className="hamburger__line" />
              <span className="hamburger__line" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Backdrop ── */}
      <div
        className={`mobile-backdrop ${isMobileOpen ? 'mobile-backdrop--visible' : ''}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* ── Mobile Menu Drawer ── */}
      <nav
        className={`mobile-menu ${isMobileOpen ? 'mobile-menu--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileOpen}
      >
        <div className="mobile-menu__header">
          <Link to="/" className="navbar__logo" onClick={closeMobileMenu}>
            <div className="navbar__logo-icon navbar__logo-icon--sm">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="10" fill="url(#logoGrad2)" />
                <path d="M10 14h20M10 20h14M10 26h20" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="28" cy="20" r="3" fill="white" />
                <defs>
                  <linearGradient id="logoGrad2" x1="0" y1="0" x2="40" y2="40">
                    <stop stopColor="#FF7A00" />
                    <stop offset="1" stopColor="#FF4500" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="navbar__logo-text">
              Tech<span className="navbar__logo-accent">Nova</span>
            </span>
          </Link>
          <button className="mobile-menu__close" onClick={closeMobileMenu} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul className="mobile-menu__links">
          {NAV_LINKS.map((link, i) => (
            <li key={link.path} style={{ animationDelay: `${i * 0.05}s` }}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`
                }
                end={link.path === '/'}
                onClick={closeMobileMenu}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mobile-menu__footer">
          <Link to="/contact" className="btn btn-outline mobile-menu__btn" onClick={closeMobileMenu}>
            Login
          </Link>
          <Link to="/contact" className="btn btn-primary mobile-menu__btn" onClick={closeMobileMenu}>
            Get Started
          </Link>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
