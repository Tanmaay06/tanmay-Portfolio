import { useState } from 'react';
import { MapPin, GraduationCap } from 'lucide-react';
import { personal, education, stats } from '../../data/config';
import { FadeInUp, SlideIn } from '../animations/Animated';
import './About.css';

export default function About() {
  const [avatarErr, setAvatarErr] = useState(false);
  const showAvatar = Boolean(personal.avatar) && personal.avatar !== '/avatar.jpg' && !avatarErr;

  return (
    <section id="about" className="section tile-section chapter" aria-labelledby="about-title">
      <div className="container">
        <div className="chapter-grid">
          {/* Left column: Chapter Title + Avatar + Education */}
          <SlideIn from="left">
            <div className="chapter__left">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Chapter 01 · About Me
              </span>
              <h2 className="section-title" id="about-title">
                CRAFTING CODE, SOLVING REAL PROBLEMS.
              </h2>

              <div className="chapter__profile">
                <div className="chapter__avatar-box">
                  {showAvatar ? (
                    <img
                      src={personal.avatar}
                      alt={`${personal.name} profile`}
                      className="chapter__avatar"
                      onError={() => setAvatarErr(true)}
                    />
                  ) : (
                    <div className="chapter__avatar-placeholder" aria-label="Profile photo placeholder">
                      <span>{personal.firstName[0]}</span>
                    </div>
                  )}
                </div>
                <div className="chapter__profile-meta">
                  <p className="chapter__profile-name">{personal.name}</p>
                  <p className="chapter__profile-loc">
                    <MapPin size={13} /> {personal.location}
                  </p>
                  <p className="chapter__profile-role">{personal.role}</p>
                </div>
              </div>

              {/* Education list */}
              <div className="chapter__edu">
                <div className="chapter__edu-head">
                  <GraduationCap size={15} />
                  <span>EDUCATION</span>
                </div>
                <div className="split-fact-list split-fact-list--tile">
                  {education.map((edu, i) => (
                    <div key={i} className="split-fact-row">
                      <div className="split-fact-row__key">{edu.duration}</div>
                      <div className="split-fact-row__val">
                        <strong>{edu.degree}</strong>
                        <span>{edu.institution} · {edu.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideIn>

          {/* Right column: Bio + Pull Quote + Stat Tiles */}
          <SlideIn from="right">
            <div className="chapter__right">
              <div className="chapter__bio">
                {personal.bio.split('\n\n').map((para, i) => (
                  <p key={i} className="chapter__bio-para">
                    {para.trim()}
                  </p>
                ))}
              </div>

              <blockquote className="chapter__quote">
                &ldquo;GOOD SOFTWARE FEELS OBVIOUS IN HINDSIGHT — CLEAN INTERFACES, SOLID REST APIS, AND A SCHEMA THAT HOLDS UP.&rdquo;
                <footer>— {personal.name.toUpperCase()}</footer>
              </blockquote>

              <FadeInUp delay={0.1}>
                <div className="chapter__stats" aria-label="Editable achievements summary">
                  {stats.map((stat) => (
                    <div key={stat.label} className="chapter__stat-tile">
                      <span className="chapter__stat-num">
                        {stat.displayNum}
                        {stat.suffix}
                      </span>
                      <span className="chapter__stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
