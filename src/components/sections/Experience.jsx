import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, ArrowRight } from 'lucide-react';
import { experience, workflowSteps } from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import './Experience.css';

export default function Experience({ onNavigate }) {
  return (
    <section id="experience" className="section--snug experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="exp-split">
          {/* Left column: Professional Timeline */}
          <div>
            <FadeInUp>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Experience &amp; Learning
              </span>
              <h2 className="section-title" id="experience-title">
                PRACTICAL EXPERIENCE.
              </h2>
              <p className="section-subtitle" style={{ marginBottom: 'var(--space-xl)' }}>
                Hands-on Python software development and structured engineering practice.
              </p>
            </FadeInUp>

            <div className="timeline" role="list">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  className="timeline__item"
                  role="listitem"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <div className="timeline__connector" aria-hidden="true">
                    <div className="timeline__dot">
                      <Briefcase size={14} />
                    </div>
                    {i < experience.length - 1 && <div className="timeline__line" />}
                  </div>

                  <div className="timeline__card card">
                    <div className="timeline__card-header">
                      <div>
                        <span className="tag tag--lime" style={{ marginBottom: '10px' }}>
                          {exp.type}
                        </span>
                        <h3 className="timeline__company">{exp.company}</h3>
                        <p className="timeline__role">{exp.role}</p>
                      </div>
                      <span className="timeline__duration">{exp.duration}</span>
                    </div>

                    <p className="timeline__desc">{exp.description}</p>

                    <div className="timeline__responsibilities">
                      <p className="timeline__resp-title">KEY RESPONSIBILITIES</p>
                      <ul className="timeline__resp-list">
                        {exp.responsibilities.map((r, ri) => (
                          <li key={ri} className="timeline__resp-item">
                            <CheckCircle2 size={14} className="timeline__resp-icon" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="timeline__skills">
                      {exp.skills.map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right column: Brivon "How I Work" 6-step Spec Table */}
          <FadeInUp delay={0.1}>
            <div className="workflow-panel">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                How I Work
              </span>
              <h3 className="workflow-panel__title">
                FROM FIRST REQUIREMENT TO DEPLOYED BUILD.
              </h3>
              <p className="workflow-panel__desc">
                A structured, repeatable six-step process for building clean full-stack applications.
              </p>

              <div className="split-fact-list">
                {workflowSteps.map((row) => (
                  <div key={row.step} className="split-fact-row">
                    <span className="split-fact-row__key">{row.step}</span>
                    <div className="split-fact-row__val">
                      <strong>{row.title}</strong>
                      <span>{row.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="workflow-panel__cta">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => onNavigate && onNavigate('contact', 'intake')}
                >
                  START A PROJECT BRIEF <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
