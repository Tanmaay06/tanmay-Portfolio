import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { Menu, X, Code2 } from 'lucide-react';
import { navLinks, personal } from '../../data/config';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeSection, setActive]  = useState('hero');

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="hero" smooth duration={600} className="navbar__logo" aria-label="Go to top">
            <div className="navbar__logo-icon">
              <Code2 size={18} />
            </div>
            <span className="navbar__logo-text">{personal.firstName}</span>
            <span className="navbar__logo-dot">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="navbar__links" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth
                duration={600}
                offset={-72}
                spy
                onSetActive={() => setActive(link.to)}
                className={`navbar__link ${activeSection === link.to ? 'navbar__link--active' : ''}`}
                aria-current={activeSection === link.to ? 'section' : undefined}
              >
                {link.label}
                {activeSection === link.to && (
                  <motion.span
                    className="navbar__link-indicator"
                    layoutId="nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="navbar__actions">
            <a
              href={personal.resume}
              download
              className="btn btn-primary navbar__resume-btn"
              id="navbar-resume-btn"
            >
              Resume
            </a>
            <button
              className="navbar__hamburger"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              id="hamburger-btn"
            >
              <AnimatePresence mode="wait">
                {menuOpen
                  ? <motion.span key="close"  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={22} /></motion.span>
                  : <motion.span key="menu"   initial={{ rotate: 90, opacity: 0 }}  animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={22} /></motion.span>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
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
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            >
              <div className="mobile-menu__header">
                <span className="navbar__logo-text">{personal.firstName}<span className="navbar__logo-dot">.</span></span>
                <button className="navbar__hamburger" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>

              <ul className="mobile-menu__links">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      to={link.to}
                      smooth
                      duration={600}
                      offset={-72}
                      onClick={() => setMenuOpen(false)}
                      className={`mobile-menu__link ${activeSection === link.to ? 'mobile-menu__link--active' : ''}`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <a href={personal.resume} download className="btn btn-primary mobile-menu__resume" id="mobile-resume-btn">
                Download Resume
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
