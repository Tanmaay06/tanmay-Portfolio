import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import './Skills.css';

export default function Skills() {
  const categories = ['All', ...skills.map((g) => g.category)];
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? skills.flatMap((g) => g.items.map((item) => ({ ...item, category: g.category })))
      : (skills.find((g) => g.category === active)?.items ?? []).map((item) => ({
          ...item,
          category: active,
        }));

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <FadeInUp>
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                What I work with · Technical Skills
              </span>
              <h2 className="section-title" id="skills-title">
                FOUR DISCIPLINES. ONE FULL-STACK WORKFLOW.
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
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
          </div>
        </FadeInUp>

        {/* Filtered Skill Matrix */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="skills__grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            role="tabpanel"
            aria-label={`${active} skills`}
          >
            {filtered.map((skill, i) => (
              <motion.div
                key={`${skill.category}-${skill.name}`}
                className="skill-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.25 }}
                whileHover={{ y: -4 }}
              >
                <span className="skill-card__code">{skill.icon}</span>
                <div>
                  <p className="skill-card__name">{skill.name}</p>
                  <p className="skill-card__cat">{skill.category}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Brivon Bento Category Breakdown */}
        <FadeInUp delay={0.12}>
          <div className="cap-bento">
            {skills.map((group) => (
              <div key={group.category} className="cap-card">
                <div className="cap-card__top">
                  <span className="cap-card__num">{group.code} / {group.category.toUpperCase()}</span>
                </div>
                <h3 className="cap-card__title">{group.category}</h3>
                <p className="cap-card__desc">{group.summary}</p>
                <div className="cap-card__tags">
                  {group.items.map((item) => (
                    <span key={item.name} className="tag">
                      {item.name}
                    </span>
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
