import { motion } from 'framer-motion';
import { Briefcase, CheckCircle } from 'lucide-react';
import { experience } from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <FadeInUp>
          <span className="section-label"><Briefcase size={12}/> Experience</span>
          <h2 className="section-title" id="experience-title">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle">
            Professional experience and learning milestones that shaped my development skills.
          </p>
        </FadeInUp>

        <div className="timeline" role="list">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="timeline__item"
              role="listitem"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Connector */}
              <div className="timeline__connector" aria-hidden="true">
                <div className="timeline__dot">
                  <Briefcase size={14} />
                </div>
                {i < experience.length - 1 && <div className="timeline__line" />}
              </div>

              {/* Card */}
              <div className="timeline__card card">
                <div className="timeline__card-header">
                  <div>
                    <span className="timeline__type tag">{exp.type}</span>
                    <h3 className="timeline__company">{exp.company}</h3>
                    <p className="timeline__role">{exp.role}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="timeline__duration">{exp.duration}</span>
                    <div className="timeline__skills">
                      {exp.skills.map(skill => (
                        <span key={skill} className="tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="timeline__desc">{exp.description}</p>

                <div className="timeline__responsibilities">
                  <p className="timeline__resp-title">Key Responsibilities</p>
                  <ul className="timeline__resp-list">
                    {exp.responsibilities.map((r, ri) => (
                      <li key={ri} className="timeline__resp-item">
                        <CheckCircle size={14} style={{ color: 'var(--success, #10B981)', flexShrink: 0 }} />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
