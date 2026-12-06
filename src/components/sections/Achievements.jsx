import { motion } from 'framer-motion';
import { Award, Trophy, MessageSquare, Users, Heart, ExternalLink } from 'lucide-react';
import { certifications, achievements } from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import './Achievements.css';

const iconMap = {
  Trophy,
  MessageSquare,
  Users,
  Heart,
  Award,
};

function AchievementIcon({ name }) {
  const Icon = iconMap[name] || Award;
  return <Icon size={20} />;
}

export default function Achievements() {
  const stackFocus = [
    'REACT.JS',
    'PYTHON',
    'FLASK',
    'REST APIS',
    'MYSQL',
    'DATA ANALYSIS',
  ];

  return (
    <section id="achievements" className="section achievements" aria-labelledby="achievements-title">
      <div className="container">
        <FadeInUp>
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Certifications &amp; Recognition
              </span>
              <h2 className="section-title" id="achievements-title">
                CREDENTIALS &amp; MILESTONES.
              </h2>
            </div>
            <p className="section-subtitle">
              Verified certifications, hackathon finals, and community leadership beyond coursework.
            </p>
          </div>
        </FadeInUp>

        {/* Certifications */}
        <FadeInUp delay={0.08}>
          <h3 className="achievements__sub-title">CERTIFICATIONS</h3>
          <div className="certs__grid">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                className="cert-card card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                whileHover={{ y: -4 }}
              >
                <div className="cert-card__image">
                  <Award size={30} className="cert-card__icon" />
                  <span className="cert-card__placeholder-text">Certificate Image Placeholder</span>
                </div>
                <div className="cert-card__body">
                  <h4 className="cert-card__title">{cert.title}</h4>
                  <p className="cert-card__issuer">{cert.issuer}</p>
                  <div className="cert-card__meta">
                    <span className="tag">{cert.date}</span>
                    {cert.credentialId !== 'XXXX-XXXX' && (
                      <span className="tag">ID: {cert.credentialId}</span>
                    )}
                  </div>
                  {cert.link !== '#' && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-card__link"
                    >
                      <ExternalLink size={12} /> Verify Certificate
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </FadeInUp>

        {/* Achievements */}
        <FadeInUp delay={0.12} style={{ marginTop: 'var(--space-2xl)' }}>
          <h3 className="achievements__sub-title">ACTIVITIES &amp; ACHIEVEMENTS</h3>
          <div className="achievements__grid">
            {achievements.map((item, i) => (
              <motion.div
                key={item.id}
                className="achievement-card card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                whileHover={{ y: -3 }}
              >
                <div className="achievement-card__icon-wrap">
                  <AchievementIcon name={item.icon} />
                </div>
                <div className="achievement-card__content">
                  <div className="achievement-card__header">
                    <h4 className="achievement-card__title">{item.title}</h4>
                    <span className="tag">{item.type}</span>
                  </div>
                  <p className="achievement-card__desc">{item.description}</p>
                  <span className="achievement-card__date">{item.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeInUp>

        {/* Brivon Press/Focus Strip */}
        <div className="press-strip" aria-label="Core engineering disciplines">
          <span className="press-strip__label">Core Focus · Stack</span>
          <div className="press-strip__items">
            {stackFocus.map((name) => (
              <span key={name} className="press-strip__name">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
