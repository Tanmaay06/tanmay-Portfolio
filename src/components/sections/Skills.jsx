import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { skills } from '../../data/config';
import { FadeInUp, StaggerContainer, StaggerItem } from '../animations/Animated';
import './Skills.css';

// Emoji icon to SVG-like display
function SkillIcon({ icon, name }) {
  return (
    <div className="skill-card__icon" title={name} aria-label={`${name} icon`}>
      <span role="img" aria-hidden="true">{icon}</span>
    </div>
  );
}

function SkillCard({ skill }) {
  return (
    <motion.div
      className="skill-card card"
      whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(99,102,241,0.2)' }}
      transition={{ duration: 0.25 }}
    >
      <SkillIcon icon={skill.icon} name={skill.name} />
      <span className="skill-card__name">{skill.name}</span>
    </motion.div>
  );
}

export default function Skills() {
  const categories = ['All', ...skills.map(g => g.category)];
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? skills.flatMap(g => g.items)
      : skills.find(g => g.category === active)?.items ?? [];

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <FadeInUp>
          <span className="section-label"><Layers size={12}/> Technical Skills</span>
          <h2 className="section-title" id="skills-title">
            My Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies I work with to build modern, scalable, and efficient applications.
          </p>
        </FadeInUp>

        {/* Filter tabs */}
        <FadeInUp delay={0.15}>
          <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
            {categories.map(cat => (
              <button
                key={cat}
                role="tab"
                id={`skills-tab-${cat.toLowerCase()}`}
                aria-selected={active === cat}
                className={`skills__filter-btn ${active === cat ? 'skills__filter-btn--active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeInUp>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="skills__grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            role="tabpanel"
            aria-label={`${active} skills`}
          >
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
              >
                <SkillCard skill={skill} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Category breakdown */}
        <FadeInUp delay={0.2} style={{ marginTop: 'var(--space-3xl)' }}>
          <div className="skills__categories">
            {skills.map(group => (
              <div key={group.category} className="skills__category-card card">
                <h3 className="skills__category-title">{group.category}</h3>
                <div className="skills__category-tags">
                  {group.items.map(item => (
                    <span key={item.name} className="tag">{item.name}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
