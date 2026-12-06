import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  contactChannels,
  intakeTiers,
  personal,
  workingFacts,
} from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import ClosingCTA from './ClosingCTA';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  brand: '',
  email: '',
  role: '',
  tier: intakeTiers[0],
  dates: '',
  where: '',
  brief: '',
  refs: '',
};

function validateIntake(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Your name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.brief.trim()) {
    errors.brief = 'Please share a short paragraph about your project or opportunity.';
  }
  if (form.refs.trim() && !/^https?:\/\/.+/i.test(form.refs.trim())) {
    errors.refs = 'Please include http:// or https:// for reference links.';
  }
  return errors;
}

export function ThreeChannels({ onSelectIntake }) {
  return (
    <section id="channels" className="section--snug channels-section" aria-labelledby="channels-title">
      <div className="container">
        <FadeInUp>
          <div className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Three channels
            </span>
            <h2 className="section-title" id="channels-title">
              PICK THE RIGHT DOOR TO COME THROUGH.
            </h2>
            <p className="section-subtitle">
              Whether you have a full-stack application brief, an engineering role, or a collaboration note.
            </p>
          </div>
        </FadeInUp>

        <div className="channel-grid">
          {contactChannels.map((ch) => {
            const isAnchor = ch.href.startsWith('#');
            return (
              <a
                key={ch.code}
                href={ch.href}
                target={isAnchor ? undefined : '_blank'}
                rel={isAnchor ? undefined : 'noopener noreferrer'}
                onClick={(e) => {
                  if (isAnchor && onSelectIntake) {
                    e.preventDefault();
                    onSelectIntake();
                  }
                }}
                className="channel-card"
              >
                <div className="channel-card__top">
                  <span className={`channel-card__code ${ch.highlight ? 'channel-card__code--lime' : ''}`}>
                    {ch.code}
                  </span>
                  <ArrowUpRight size={16} className="channel-card__arrow" />
                </div>
                <h3 className="channel-card__title">{ch.title}</h3>
                <p className="channel-card__value">{ch.value}</p>
                <p className="channel-card__meta">{ch.meta}</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function IntakeFormSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const buildBriefText = (data) =>
    [
      `Name: ${data.name}`,
      `Brand / Team: ${data.brand || 'Not specified'}`,
      `Email: ${data.email}`,
      `Role: ${data.role || 'Not specified'}`,
      `Project Scope: ${data.tier}`,
      `Working Dates / Timeline: ${data.dates || 'Flexible'}`,
      `Where the Work Lands: ${data.where || 'Not specified'}`,
      `Reference Link: ${data.refs || 'None'}`,
      '',
      'Brief:',
      data.brief,
    ].join('\n');

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validateIntake(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmittedDraft({ ...form });
  };

  const handleCopy = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(submittedDraft));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedDraft
    ? `mailto:${personal.email}?subject=${encodeURIComponent(
        `Project Intake: ${submittedDraft.tier} — ${submittedDraft.name}`
      )}&body=${encodeURIComponent(buildBriefText(submittedDraft))}`
    : `mailto:${personal.email}`;

  return (
    <section id="intake" className="section intake-section" aria-labelledby="intake-title">
      <div className="container--narrow">
        <FadeInUp>
          <div className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              New project intake
            </span>
            <h2 className="section-title" id="intake-title">
              TELL ME THE SHAPE OF THE BRIEF.
            </h2>
            <p className="section-subtitle">
              Share your project scope, target dates, or engineering role details. Expect a direct, thoughtful reply within 24–48 working hours.
            </p>
          </div>
        </FadeInUp>

        <form className="form-card" onSubmit={onSubmit} noValidate aria-label="New project intake form">
          {/* Row 1 */}
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="f-name" className="form-label">
                YOUR NAME <span className="form-req">*</span>
              </label>
              <input
                id="f-name"
                name="name"
                type="text"
                value={form.name}
                onChange={onChange}
                placeholder="Aarav Sharma"
                className={`form-control ${errors.name ? 'form-control--error' : ''}`}
                aria-required="true"
                aria-describedby={errors.name ? 'err-f-name' : undefined}
              />
              {errors.name && (
                <span id="err-f-name" className="form-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="f-brand" className="form-label">
                BRAND / COMPANY / TEAM
              </label>
              <input
                id="f-brand"
                name="brand"
                type="text"
                value={form.brand}
                onChange={onChange}
                placeholder="Studio · Mumbai"
                className="form-control"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="f-email" className="form-label">
                EMAIL <span className="form-req">*</span>
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="name@company.com"
                className={`form-control ${errors.email ? 'form-control--error' : ''}`}
                aria-required="true"
                aria-describedby={errors.email ? 'err-f-email' : undefined}
              />
              {errors.email && (
                <span id="err-f-email" className="form-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="f-role" className="form-label">
                YOUR ROLE
              </label>
              <input
                id="f-role"
                name="role"
                type="text"
                value={form.role}
                onChange={onChange}
                placeholder="Founder · Engineering Manager · Recruiter"
                className="form-control"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="f-tier" className="form-label">
                PROBABLE SCOPE
              </label>
              <select
                id="f-tier"
                name="tier"
                value={form.tier}
                onChange={onChange}
                className="form-control form-select"
              >
                {intakeTiers.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="f-dates" className="form-label">
                WORKING DATES / TIMELINE
              </label>
              <input
                id="f-dates"
                name="dates"
                type="text"
                value={form.dates}
                onChange={onChange}
                placeholder="Immediate · 4 weeks · Summer internship"
                className="form-control"
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="form-row form-row--full">
            <div className="form-field">
              <label htmlFor="f-where" className="form-label">
                WHERE THE WORK LANDS
              </label>
              <input
                id="f-where"
                name="where"
                type="text"
                value={form.where}
                onChange={onChange}
                placeholder="Web application · SaaS dashboard · REST API · Internal tool"
                className="form-control"
              />
            </div>
          </div>

          {/* Row 5 */}
          <div className="form-row form-row--full">
            <div className="form-field">
              <label htmlFor="f-brief" className="form-label">
                THE BRIEF — ONE PARAGRAPH <span className="form-req">*</span>
              </label>
              <textarea
                id="f-brief"
                name="brief"
                value={form.brief}
                onChange={onChange}
                placeholder="What are we building, what problem does it solve, and what does success look like? Bullet points are welcome."
                className={`form-control form-textarea ${errors.brief ? 'form-control--error' : ''}`}
                aria-required="true"
                aria-describedby={errors.brief ? 'err-f-brief' : undefined}
              />
              {errors.brief && (
                <span id="err-f-brief" className="form-error" role="alert">
                  {errors.brief}
                </span>
              )}
            </div>
          </div>

          {/* Row 6 */}
          <div className="form-row form-row--full">
            <div className="form-field">
              <label htmlFor="f-refs" className="form-label">
                REFERENCE LINK (OPTIONAL)
              </label>
              <input
                id="f-refs"
                name="refs"
                type="url"
                value={form.refs}
                onChange={onChange}
                placeholder="https://... Figma, GitHub repo, or job description"
                className={`form-control ${errors.refs ? 'form-control--error' : ''}`}
                aria-describedby={errors.refs ? 'err-f-refs' : undefined}
              />
              {errors.refs && (
                <span id="err-f-refs" className="form-error" role="alert">
                  {errors.refs}
                </span>
              )}
            </div>
          </div>

          {/* Honest Feedback Panel after submission */}
          {submittedDraft && (
            <motion.div
              className="intake-status"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
            >
              <div className="intake-status__head">
                <AlertCircle size={16} />
                <span>
                  <strong>Brief validated — no mail backend is configured on this static site yet.</strong>{' '}
                  Use one of the options below to deliver your formatted note directly:
                </span>
              </div>
              <div className="intake-status__actions">
                <a href={mailtoHref} className="btn btn-primary intake-status__btn">
                  <Mail size={14} /> Open in Email App
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-ghost intake-status__btn"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied Brief' : 'Copy Formatted Brief'}
                </button>
              </div>
            </motion.div>
          )}

          {/* Form Footer */}
          <div className="form-actions">
            <p className="form-disclaimer">
              By submitting, your brief is formatted locally for direct email delivery. No newsletter signup. No third-party tracking.
            </p>
            <button type="submit" id="intake-submit-btn" className="btn btn-primary">
              {submittedDraft ? 'Brief Formatted' : 'Send First Note'}
              <ArrowRight size={15} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

// Landing page embedded Contact section (Channels + #intake)
export default function ContactSection({ onOpenFullContact }) {
  const scrollToIntake = () => {
    const el = document.getElementById('intake');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="contact" className="contact-wrapper">
      <ThreeChannels onSelectIntake={scrollToIntake} />
      <IntakeFormSection />
      {onOpenFullContact && (
        <div className="contact-wrapper__sublink">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onOpenFullContact}
          >
            OPEN DEDICATED CONTACT &amp; INTAKE PAGE <ArrowUpRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

// Dedicated 6-Section Brivon contact.html#intake Page View
export function ContactPage({ onNavigate }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="contact-page">
      {/* 1. Brivon Contact Hero */}
      <section id="contact-hero" className="hero contact-hero" aria-label="Contact hero">
        <div className="hero__glow-lime" aria-hidden="true" />
        <div className="hero__glow-cobalt" aria-hidden="true" />

        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                REPLY WITHIN 24–48 WORKING HOURS
              </span>

              <h1 className="hero__headline">
                SEND A REAL FIRST NOTE,{' '}
                <span className="lime-text">GET A REAL REPLY.</span>
              </h1>

              <p className="hero__subcopy">
                Every inquiry is read personally by {personal.name}. Whether you have an application
                to build, a backend API problem to solve, or an internship/full-time developer role,
                share the outline below.
              </p>

              <div className="hero__actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => scrollToSection('intake')}
                >
                  New Project <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => scrollToSection('channels')}
                >
                  Other Ways to Reach Me
                </button>
              </div>

              <div className="hero-meta">
                <div className="hero-meta__facts">
                  <span>24–48HR · TARGET REPLY</span>
                  <span className="muted-slash">·</span>
                  <span>MUMBAI · IST TIMEZONE</span>
                  <span className="muted-slash">·</span>
                  <span>FULL STACK · REACT + PYTHON</span>
                </div>
              </div>
            </div>

            {/* Right Media Card */}
            <div className="contact-hero__card">
              <div className="floating-tag floating-tag--tl">
                <span className="tag tag--lime">INBOX</span>
                <span className="floating-tag__text">TANMAY · MUMBAI</span>
              </div>

              <div className="contact-hero__center">
                <p className="contact-hero__monogram">{personal.firstName.toUpperCase()}</p>
                <p className="contact-hero__caption">
                  Computer Engineering · Full Stack Development
                </p>
              </div>

              <div className="floating-tag floating-tag--br">
                <span>{personal.email.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Channels */}
      <ThreeChannels onSelectIntake={() => scrollToSection('intake')} />

      {/* 3. New Project Intake (#intake) */}
      <IntakeFormSection />

      {/* 4. Reverse Paper Section: Location & Availability */}
      <section className="section--snug tile-section" aria-label="Location and availability">
        <div className="container">
          <div className="chapter-grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Availability &amp; Location
              </span>
              <h2 className="section-title">
                BASED IN MUMBAI. READY FOR REMOTE OR ON-SITE.
              </h2>
              <p className="section-subtitle" style={{ margin: '1rem 0 1.5rem' }}>
                Open to collaborating with product teams, startups, and engineering leads on full-stack web builds.
              </p>

              <div className="split-fact-list split-fact-list--tile">
                {workingFacts.map((fact) => (
                  <div key={fact.label} className="split-fact-row">
                    <span className="split-fact-row__key">{fact.label}</span>
                    <div className="split-fact-row__val">
                      <strong>{fact.value}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 'var(--space-lg)' }}>
                <button
                  type="button"
                  className="btn btn-ghost-on-tile"
                  onClick={() => scrollToSection('intake')}
                >
                  Send a first note <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="tile-location-card">
              <div className="tile-location-card__badge">
                <MapPin size={14} /> MUMBAI · MAHARASHTRA · INDIA
              </div>
              <div className="tile-location-card__body">
                <p className="tile-location-card__big">IST (UTC+5:30)</p>
                <p className="tile-location-card__sub">
                  Flexible overlap for teams across India, Europe, and US time zones.
                </p>
              </div>
              <span className="tag tag--lime tile-location-card__corner">
                AVAILABLE FOR WORK
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Credentials & Links Kit */}
      <section className="section--snug presskit-section" aria-label="Credentials and links">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Credentials &amp; Profile Kit
            </span>
            <h2 className="section-title">
              EVERYTHING A HIRING TEAM NEEDS IN ONE PLACE.
            </h2>
          </div>

          <div className="channel-grid">
            <a href={personal.resume} download className="channel-card">
              <div className="channel-card__top">
                <span className="channel-card__code">01 / RESUME · PDF</span>
                <Download size={16} className="channel-card__arrow" />
              </div>
              <h3 className="channel-card__title">CURRICULUM VITAE.</h3>
              <p className="channel-card__meta">Education, technical stack, L&amp;D Infotech internship &amp; projects.</p>
            </a>

            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="channel-card">
              <div className="channel-card__top">
                <span className="channel-card__code channel-card__code--lime">02 / GITHUB</span>
                <ArrowUpRight size={16} className="channel-card__arrow" />
              </div>
              <h3 className="channel-card__title">SOURCE REPOSITORIES.</h3>
              <p className="channel-card__meta">Inspect Caairmate, DHANX, AI Professor &amp; Blood Bank codebases.</p>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('home', 'projects')}
              className="channel-card channel-card--btn"
            >
              <div className="channel-card__top">
                <span className="channel-card__code">03 / CASE STUDIES</span>
                <ArrowRight size={16} className="channel-card__arrow" />
              </div>
              <h3 className="channel-card__title">PORTFOLIO INDEX.</h3>
              <p className="channel-card__meta">Return to the landing page to explore projects, skills &amp; milestones.</p>
            </button>
          </div>
        </div>
      </section>

      {/* 6. Final Note Electric Lime CTA */}
      <ClosingCTA
        eyebrow="Final note"
        headline="SEND A REAL NOTE. I WILL SEND A REAL ONE BACK."
        description="No automated forms into a void. Fill out the brief above or open your mail client directly."
        primaryLabel="Open the Form"
        onPrimaryClick={() => scrollToSection('intake')}
        secondaryLabel="Or Write Directly"
        secondaryHref={`mailto:${personal.email}`}
        secondaryDownload={false}
      />
    </div>
  );
}
