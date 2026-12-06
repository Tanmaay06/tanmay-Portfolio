import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navLinks, personal } from '../../data/config';
import './Navbar.css';

export default function Navbar({ route, activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 24
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (to) => {
    setMenuOpen(false);
    if (to === 'contact') {
      onNavigate('contact', 'contact-hero');
    } else {
      onNavigate('home', to);
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
        <div className="navbar__inner">
          {/* Brivon-style Lime Geometric Mark + Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home', 'hero')}
            className="navbar__logo"
            aria-label="Go to landing page top"
          >
            <span className="brand-mark" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M2 2H14V6H10V14H6V6H2V2Z" fill="#050507" />
              </svg>
            </span>
            <span className="navbar__logo-text">{personal.firstName.toUpperCase()}</span>
          </button>

          {/* Desktop nav */}
          <nav className="navbar__links" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                route === 'contact'
                  ? link.to === 'contact'
                  : activeSection === link.to;

              return (
                <button
                  key={link.to}
                  type="button"
                  onClick={() => handleNavClick(link.to)}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      className="navbar__link-indicator"
                      layoutId="nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Primary Lime CTA + Hamburger */}
          <div className="navbar__actions">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('contact', 'intake');
              }}
              className="btn btn-primary navbar__cta-btn"
              id="navbar-start-project-btn"
            >
              Start a Project
              <ArrowRight size={14} />
            </button>

            <button
              type="button"
              className="navbar__hamburger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              id="hamburger-btn"
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-overlay"
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              key="mobile-menu"
              className="mobile-menu"
              role="navigation"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="mobile-menu__header">
                <span className="navbar__logo-text">{personal.firstName.toUpperCase()}</span>
                <button
                  type="button"
                  className="navbar__hamburger"
                  style={{ display: 'flex' }}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <ul className="mobile-menu__links">
                {navLinks.map((link, i) => {
                  const isActive =
                    route === 'contact'
                      ? link.to === 'contact'
                      : activeSection === link.to;
                  return (
                    <motion.li
                      key={link.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(link.to)}
                        className={`mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`}
                      >
                        <span className="mobile-menu__num">0{i + 1}</span>
                        {link.label}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mobile-menu__footer">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate('contact', 'intake');
                  }}
                  className="btn btn-primary mobile-menu__cta"
                >
                  Start a Project <ArrowRight size={14} />
                </button>
                <a
                  href={personal.resume}
                  download
                  className="btn btn-outline mobile-menu__cta"
                  id="mobile-resume-btn"
                >
                  Download Resume
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
