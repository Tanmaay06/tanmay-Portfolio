import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, User } from 'lucide-react';
import { personal, education, stats } from '../../data/config';
import { FadeInUp, SlideIn, StaggerContainer, StaggerItem } from '../animations/Animated';
import './About.css';

function AnimatedCounter({ target, label, icon }) {
  const [count, setCount]   = useState(0);
  const [started, setStart] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStart(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    // Parse numeric part (handles "10+" etc.)
    const numeric = parseInt(target, 10);
    const suffix  = target.replace(/[0-9]/g, '');
    if (isNaN(numeric)) { setCount(target); return; }

    let start = 0;
    const duration = 1800;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) { setCount(`${numeric}${suffix}`); clearInterval(timer); }
      else                  { setCount(`${Math.floor(start)}${suffix}`); }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <div ref={ref} className="about__stat card">
      <div className="about__stat-value">{started ? count : '0'}</div>
      <div className="about__stat-label">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        {/* Header */}
        <FadeInUp>
          <span className="section-label"><User size={12}/> About Me</span>
          <h2 className="section-title" id="about-title">
            Crafting Code,<br />
            <span className="gradient-text">Solving Problems</span>
          </h2>
        </FadeInUp>

        <div className="about__grid">
          {/* Left — Avatar + Education */}
          <SlideIn from="left">
            <div className="about__left">
              {/* Avatar */}
              <div className="about__avatar-wrapper">
                {personal.avatar && personal.avatar !== '/avatar.jpg' ? (
                  <img src={personal.avatar} alt={`${personal.name} profile photo`} className="about__avatar" />
                ) : (
                  <div className="about__avatar-placeholder" aria-label="Profile photo placeholder">
                    <span>{personal.firstName[0]}</span>
                  </div>
                )}
                <div className="about__avatar-ring" aria-hidden="true" />
                <motion.div
                  className="about__avatar-badge glass-card"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <MapPin size={12} style={{ color: 'var(--accent)' }} />
                  <span>{personal.location}</span>
                </motion.div>
              </div>

              {/* Education */}
              <div className="about__education card">
                <div className="about__education-title">
                  <GraduationCap size={16} style={{ color: 'var(--primary)' }} />
                  <span>Education</span>
                </div>
                {education.map((edu, i) => (
                  <div key={i} className="about__edu-item">
                    <p className="about__edu-degree">{edu.degree}</p>
                    <p className="about__edu-inst">{edu.institution}</p>
                    <div className="about__edu-meta">
                      <span className="tag">{edu.duration}</span>
                      <span className="tag">{edu.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Right — Bio + Stats */}
          <SlideIn from="right">
            <div className="about__right">
              <div className="about__bio">
                {personal.bio.split('\n\n').map((para, i) => (
                  <p key={i} className="about__bio-para">{para.trim()}</p>
                ))}
              </div>

              {/* Stats */}
              <div className="about__stats">
                {stats.map((stat) => (
                  <AnimatedCounter
                    key={stat.label}
                    target={stat.value}
                    label={stat.label}
                    icon={stat.icon}
                  />
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
