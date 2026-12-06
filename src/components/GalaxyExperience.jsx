import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GalaxyCanvas from './GalaxyCanvas';
import Node from './Node';
import Slide from './Slide';
import SlideNav from './SlideNav';
import { slides } from '../data/slides';

export default function GalaxyExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const wheelLock = useRef(0);
  const touchY = useRef(0);

  const currentHashIndex = useMemo(() => {
    const hash = decodeURIComponent(window.location.hash.replace('#', '').toLowerCase());
    const found = slides.findIndex((slide) => slide.id === hash);
    return found >= 0 ? found : 0;
  }, []);

  useEffect(() => setActiveIndex(currentHashIndex), [currentHashIndex]);

  useEffect(() => {
    const onPop = () => {
      const hash = decodeURIComponent(window.location.hash.replace('#', '').toLowerCase());
      const index = slides.findIndex((slide) => slide.id === hash);
      setActiveIndex(index >= 0 ? index : 0);
      setEntered(true);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => { window.removeEventListener('popstate', onPop); window.removeEventListener('hashchange', onPop); };
  }, []);

  const go = (index) => {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    setEntered(true);
    setActiveIndex(next);
    history.pushState(null, '', `#${slides[next].id}`);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onWheel = (event) => {
      if (!entered) return;
      const panel = document.querySelector('.galaxy-slide');
      if (panel && panel.scrollHeight > panel.clientHeight + 4 && ((event.deltaY > 0 && panel.scrollTop < panel.scrollHeight - panel.clientHeight - 4) || (event.deltaY < 0 && panel.scrollTop > 0))) return;
      if (Math.abs(event.deltaY) < 24 || performance.now() < wheelLock.current) return;
      wheelLock.current = performance.now() + 900;
      go(activeIndex + (event.deltaY > 0 ? 1 : -1));
    };
    const onKey = (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === 'PageDown') go(activeIndex + 1);
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'PageUp') go(activeIndex - 1);
      if (event.key === 'Home') go(0);
      if (event.key === 'End') go(slides.length - 1);
    };
    const onTouchStart = (event) => { touchY.current = event.touches[0].clientY; };
    const onTouchEnd = (event) => { const distance = touchY.current - event.changedTouches[0].clientY; if (Math.abs(distance) > 50) go(activeIndex + (distance > 0 ? 1 : -1)); };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeIndex, entered]);

  return (
    <div className="galaxy-experience">
      <GalaxyCanvas activeIndex={activeIndex} entered={entered} slideCount={slides.length} />
      <header className="galaxy-header">
        <button type="button" onClick={() => go(0)} aria-label="Go to home">TM <span>— Tanmay Mhatre</span></button>
        <div className="galaxy-header__right">
          <span>{entered ? slides[activeIndex].label : 'Portfolio · 2026'}</span>
          <button type="button" className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">{theme === 'dark' ? 'Light' : 'Dark'}</button>
          <button type="button" className="menu-button" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen}>Menu</button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="galaxy-menu-map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="galaxy-menu-map__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">Close ×</button>
            <div className="galaxy-menu-map__grid">
              {slides.map((slide, index) => (
                <button key={slide.id} type="button" className={index === activeIndex ? 'is-active' : ''} onClick={() => { setMenuOpen(false); go(index); }}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{slide.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {slides.map((slide, index) => <Node key={slide.id} slide={slide} index={index} activeIndex={activeIndex} onSelect={go} />)}
      {!entered && <div className="galaxy-intro"><p>Portfolio · 2026</p><h1>Tanmay</h1><button type="button" onClick={() => go(currentHashIndex || 0)}>Enter the galaxy</button></div>}
      {entered && <main className="galaxy-slide-shell" aria-live="polite"><AnimatePresence mode="wait"><Slide slide={slides[activeIndex]} /></AnimatePresence></main>}
      {entered && <SlideNav index={activeIndex} count={slides.length} onPrev={() => go(activeIndex - 1)} onNext={() => go(activeIndex + 1)} />}
    </div>
  );
}
