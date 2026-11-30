import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowDown, Download, ExternalLink, Terminal } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { personal, typewriterRoles } from '../../data/config';
import './Hero.css';

function TypeWriter({ words, speed = 100, pause = 2000 }) {
  const [displayed, setDisplayed] = useState('');
  const [wordIdx, setWordIdx]     = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;
    if (!deleting && displayed === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && displayed === '') {
      setDeleting(false);
      setWordIdx(i => (i + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayed(prev =>
          deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIdx, words, speed, pause]);

  return (
    <span className="typewriter">
      {displayed}
      <span className="typewriter__cursor" aria-hidden="true">|</span>
    </span>
  );
}

// Animated terminal code block on the right
function CodeVisual() {
  const lines = [
    { indent: 0, text: 'const developer = {', color: 'var(--text-primary)' },
    { indent: 1, text: "name: 'Tanmay Mhatre',",    color: 'var(--accent)' },
    { indent: 1, text: "role: 'Full Stack Dev',",    color: 'var(--accent)' },
    { indent: 1, text: 'skills: [',                  color: 'var(--text-primary)' },
    { indent: 2, text: "'React', 'Python',",          color: 'var(--success, #10B981)' },
    { indent: 2, text: "'Flask', 'MySQL',",           color: 'var(--success, #10B981)' },
    { indent: 2, text: "'Git', 'REST APIs',",         color: 'var(--success, #10B981)' },
    { indent: 1, text: '],',                          color: 'var(--text-primary)' },
    { indent: 1, text: "passion: 'Building',",        color: 'var(--primary-light)' },
    { indent: 0, text: '};',                          color: 'var(--text-primary)' },
    { indent: 0, text: '',                            color: '' },
    { indent: 0, text: 'developer.build();',          color: 'var(--accent)' },
  ];

  return (
    <motion.div
      className="hero__code-card glass-card"
      initial={{ opacity: 0, x: 48, rotateY: -10 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Window chrome */}
      <div className="hero__code-header">
        <div className="hero__code-dots">
          <span style={{ background: '#FF5F57' }} />
          <span style={{ background: '#FFBD2E' }} />
          <span style={{ background: '#28CA41' }} />
        </div>
        <span className="hero__code-filename">
          <Terminal size={12} /> portfolio.js
        </span>
      </div>
      <pre className="hero__code-body" aria-label="Code visual">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="hero__code-line"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.07, duration: 0.3 }}
          >
            <span className="hero__code-linenum">{String(i + 1).padStart(2, '0')}</span>
            <span style={{ color: line.color, paddingLeft: `${line.indent * 16}px` }}>
              {line.text}
            </span>
          </motion.div>
        ))}
      </pre>

      {/* Floating badge */}
      <motion.div
        className="hero__badge glass-card"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="hero__badge-dot" />
        <span>Available for opportunities</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero section" aria-label="Hero section">
      <div className="container hero__container">
        {/* Left column */}
        <div className="hero__content">
          <motion.div
            className="hero__label"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="hero__label-dot" />
            👋 Hello World! Welcome to my portfolio
          </motion.div>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Hi, I'm <span className="gradient-text">{personal.name}</span>.
          </motion.h1>

          <motion.div
            className="hero__role"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TypeWriter words={typewriterRoles} />
          </motion.div>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {personal.tagline}
          </motion.p>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Full Stack Developer focused on creating responsive, scalable, and user-friendly web applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <a href="#projects" className="btn btn-primary" id="hero-explore-btn" onClick={e => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}>
              <ExternalLink size={16} />
              Explore My Work
            </a>
            <a href={personal.resume} download className="btn btn-outline" id="hero-resume-btn">
              <Download size={16} />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost" id="hero-contact-btn" onClick={e => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
              <Mail size={16} />
              Let's Connect
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="hero__social"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <a href={personal.github}   target="_blank" rel="noopener noreferrer" className="hero__social-btn" aria-label="GitHub"   id="hero-github-link">
              <GitHubIcon size={18} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social-btn" aria-label="LinkedIn" id="hero-linkedin-link">
              <LinkedInIcon size={18} />
            </a>
            <a href={`mailto:${personal.email}`}                                   className="hero__social-btn" aria-label="Email"    id="hero-email-link">
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right column — Code visual */}
        <div className="hero__visual">
          <CodeVisual />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll-indicator"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} />
        </motion.div>
        <span>Scroll down</span>
      </motion.div>
    </section>
  );
}
