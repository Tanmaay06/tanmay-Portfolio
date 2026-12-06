import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { personal, stats, typewriterRoles } from '../../data/config';
import './Hero.css';

function TypeWriter({ words, speed = 85, pause = 2000 }) {
  const [displayed, setDisplayed] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;
    if (!deleting && displayed === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && displayed === '') {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % words.length);
      }, 60);
    } else {
      timeout = setTimeout(() => {
        setDisplayed((prev) =>
          deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIdx, words, speed, pause]);

  return (
    <span className="typewriter">
      {displayed}
      <span className="typewriter__cursor" aria-hidden="true">_</span>
    </span>
  );
}

function StatCounter({ displayNum, suffix, label, sub }) {
  const [val, setVal] = useState('0');
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStart(true); },
      { threshold: 0.35 }
    );
    function setStart(v) { setStarted(v); }
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const numeric = parseInt(displayNum, 10);
    if (isNaN(numeric)) return;

    let current = 0;
    const step = Math.max(1, Math.ceil(numeric / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= numeric) {
        setVal(displayNum);
        clearInterval(timer);
      } else {
        setVal(String(current).padStart(2, '0'));
      }
    }, 40);
    return () => clearInterval(timer);
  }, [started, displayNum]);

  const renderedVal = isNaN(parseInt(displayNum, 10)) ? displayNum : val;

  return (
    <div ref={ref} className="stat-cell">
      <div className="stat-cell__num">
        <span>{started ? renderedVal : '00'}</span>
        {suffix && <span className="stat-cell__suffix">{suffix}</span>}
      </div>
      <div className="stat-cell__label">{label}</div>
      <div className="stat-cell__sub">{sub}</div>
    </div>
  );
}

function DeveloperStudioCard({ onNavigate }) {
  const nodes = [
    { label: 'ABOUT', section: 'introduction', left: '54%', top: '16%' },
    { label: 'WORK', section: 'projects', left: '78%', top: '38%' },
    { label: 'SKILLS', section: 'skills', left: '88%', top: '70%' },
    { label: 'CONTACT', section: 'contact', left: '36%', top: '82%' },
  ];

  return (
    <motion.div
      className="galaxy-visual"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.1, delay: 0.15 }}
      aria-label="Portfolio constellation"
    >
      <svg className="galaxy-visual__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 84 C18 62, 28 66, 38 58 S52 20, 54 16" />
        <path d="M38 58 C54 54, 63 42, 78 38" />
        <path d="M78 38 C84 54, 86 64, 88 70" />
        <path d="M38 58 C34 70, 32 76, 36 82" />
        <path d="M78 38 C58 30, 43 34, 38 58" />
      </svg>

      <div className="galaxy-visual__home">
        <span className="galaxy-visual__ring" />
        <span className="galaxy-visual__dot" />
        <span className="galaxy-visual__home-label">HOME</span>
      </div>

      {nodes.map((node) => (
        <button
          key={node.label}
          type="button"
          className="galaxy-visual__node"
          style={{ left: node.left, top: node.top }}
          aria-label={`Navigate to ${node.label.toLowerCase()}`}
          onClick={() => onNavigate('home', node.section)}
        >
          <span />
          <b>{node.label}</b>
        </button>
      ))}

      <span className="galaxy-visual__star galaxy-visual__star--one" />
      <span className="galaxy-visual__star galaxy-visual__star--two" />
      <span className="galaxy-visual__star galaxy-visual__star--three" />
    </motion.div>
  );
}

export default function Hero({ onNavigate }) {
  return (
    <section id="hero" className="hero" aria-label="Landing hero">
      <div className="hero__glow-lime" aria-hidden="true" />
      <div className="hero__glow-cobalt" aria-hidden="true" />

      <div className="container">
        <div className="hero-grid">
          {/* Left column */}
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="eyebrow-dot" />
              MUMBAI · INDIA · COMPUTER ENGINEERING
            </motion.div>

            <motion.h1
              className="hero__headline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              HI, I'M TANMAY MHATRE.{' '}
              <span className="lime-text">BUILDING</span>{' '}
              DIGITAL WORK{' '}
              <span className="muted-slash">/</span>{' '}
              END TO END.
            </motion.h1>

            <motion.div
              className="hero__role-pill"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <span className="hero__role-prefix">ROLE &gt;</span>
              <TypeWriter words={typewriterRoles} />
            </motion.div>

            <motion.p
              className="hero__subcopy"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
            >
              {personal.tagline} Full Stack Developer focused on creating responsive React
              interfaces, scalable Python &amp; Flask APIs, and structured MySQL databases.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <button
                type="button"
                className="btn btn-primary"
                id="hero-explore-btn"
                onClick={() => onNavigate('home', 'projects')}
              >
                Explore My Work
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                id="hero-contact-btn"
                onClick={() => onNavigate('contact', 'intake')}
              >
                Start a Project
              </button>

              {personal.resume && (
                <a href={personal.resume} download className="btn btn-ghost" id="hero-resume-btn">
                  <Download size={14} /> Resume
                </a>
              )}
            </motion.div>

            {/* Meta Strip + Socials */}
            <motion.div
              className="hero-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
            >
              <div className="hero-meta__facts">
                <span>FULL STACK · REACT + FLASK</span>
                <span className="muted-slash">·</span>
                <span>24HR HACKATHON TOP 8</span>
              </div>

              <div className="hero__social">
                {personal.github && <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hero__social-btn" aria-label="GitHub" id="hero-github-link"><GitHubIcon size={16} /></a>}
                {personal.linkedin && <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social-btn" aria-label="LinkedIn" id="hero-linkedin-link"><LinkedInIcon size={16} /></a>}
                {personal.email && <a href={`mailto:${personal.email}`} className="hero__social-btn" aria-label="Email" id="hero-email-link"><Mail size={16} /></a>}
              </div>
            </motion.div>
          </div>

          {/* Right column */}
          <DeveloperStudioCard onNavigate={onNavigate} />
        </div>

        {/* 4-Cell Brivon Stat Strip */}
        <div className="stat-strip" aria-label="Portfolio statistics">
          {stats.map((item) => (
            <StatCounter
              key={item.label}
              displayNum={item.displayNum}
              suffix={item.suffix}
              label={item.label}
              sub={item.sub}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="hero__scroll-wrap">
          <button
            type="button"
            className="hero__scroll-indicator"
            onClick={() => onNavigate('home', 'projects')}
            aria-label="Scroll to selected work"
          >
            <span>SCROLL TO WORK</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={14} />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
