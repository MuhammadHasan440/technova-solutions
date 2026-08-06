// MainLayout.jsx - Root Layout with Navbar and Footer
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';

/**
 * MainLayout - Wraps all pages with the shared Navbar and Footer.
 * Also handles:
 * - Dynamic page title updates on route change
 * - Scroll to top on navigation
 * - Theme toggle state passed to Navbar
 * - Scroll-to-top button visibility
 */
const PAGE_TITLES = {
  '/': 'TechNova Solutions - Premium Software & AI Company',
  '/about': 'About Us | TechNova Solutions',
  '/services': 'Our Services | TechNova Solutions',
  '/contact': 'Contact Us | TechNova Solutions',
  '/users': 'Our Team | TechNova Solutions',
};

function MainLayout() {
  const location = useLocation();
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  );
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Update document title on route change
  useEffect(() => {
    const title = PAGE_TITLES[location.pathname] || 'TechNova Solutions';
    document.title = title;
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Track scroll position for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync theme state with document attribute
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.getAttribute('data-theme') || 'light');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('tn-theme', newTheme);
    setTheme(newTheme);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="main-layout">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />

      {/* Scroll to Top Button */}
      <button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
}

export default MainLayout;
