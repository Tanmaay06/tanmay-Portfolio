import { motion } from 'framer-motion';
import { Award, Trophy, MessageSquare, Users, Heart, ExternalLink } from 'lucide-react';
import { certifications, achievements } from '../../data/config';
import { FadeInUp, StaggerContainer, StaggerItem } from '../animations/Animated';
import './Achievements.css';

const iconMap = {
  Trophy, MessageSquare, Users, Heart, Award,
};

function AchievementIcon({ name }) {
  const Icon = iconMap[name] || Award;
  return <Icon size={24} />;
}

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements" aria-labelledby="achievements-title">
      <div className="container">
        <FadeInUp>
          <span className="section-label"><Award size={12}/> Certifications & Achievements</span>
          <h2 className="section-title" id="achievements-title">
            Recognition &amp; <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-subtitle">
            Certifications earned and activities that reflect my growth beyond the classroom.
          </p>
        </FadeInUp>

        {/* Certifications */}
        <FadeInUp delay={0.1} style={{ marginTop: 'var(--space-3xl)' }}>
          <h3 className="achievements__sub-title">Certifications</h3>
          <div className="certs__grid">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                className="cert-card card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                {/* Certificate image placeholder */}
                <div className="cert-card__image">
                  <Award size={36} style={{ color: 'var(--primary-light)', opacity: 0.4 }} />
                  <span className="cert-card__placeholder-text">Certificate Image</span>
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
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-card__link">
                      <ExternalLink size={12} /> Verify Certificate
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </FadeInUp>

        {/* Achievements */}
        <FadeInUp delay={0.15} style={{ marginTop: 'var(--space-3xl)' }}>
          <h3 className="achievements__sub-title">Activities &amp; Achievements</h3>
          <div className="achievements__grid">
            {achievements.map((item, i) => (
              <motion.div
                key={item.id}
                className="achievement-card card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4, borderColor: 'var(--border-hover)' }}
              >
                <div className="achievement-card__icon-wrap">
                  <AchievementIcon name={item.icon} />
                </div>
                <div className="achievement-card__content">
                  <div className="achievement-card__header">
                    <h4 className="achievement-card__title">{item.title}</h4>
                    <span className="tag achievement-card__type">{item.type}</span>
                  </div>
                  <p className="achievement-card__desc">{item.description}</p>
                  <span className="achievement-card__date">{item.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
