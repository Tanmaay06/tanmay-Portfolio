import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, AlertCircle, MessageSquare } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { personal } from '../../data/config';
import { FadeInUp, SlideIn } from '../animations/Animated';
import './Contact.css';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim())    errors.name    = 'Name is required.';
  if (!form.email.trim())   errors.email   = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email.';
  if (!form.subject.trim()) errors.subject = 'Subject is required.';
  if (!form.message.trim()) errors.message = 'Message is required.';
  return errors;
}

export default function Contact() {
  const [form, setForm]   = useState(INITIAL_FORM);
  const [errors, setErrs] = useState({});
  const [status, setStatus] = useState(null); // 'info'

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrs(er => { const n = { ...er }; delete n[name]; return n; });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrs(errs); return; }

    // No backend configured — show honest info message
    setStatus('info');
  };

  const contactItems = [
    { icon: <Mail size={18}/>,        label: 'Email',    value: personal.email,              href: `mailto:${personal.email}` },
    { icon: <LinkedInIcon size={18}/>, label: 'LinkedIn', value: 'linkedin.com/in/your-profile', href: personal.linkedin },
    { icon: <GitHubIcon size={18}/>,   label: 'GitHub',   value: 'github.com/your-username',  href: personal.github },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <FadeInUp>
          <span className="section-label"><MessageSquare size={12}/> Contact</span>
          <h2 className="section-title" id="contact-title">
            Have a project in mind?<br />
            <span className="gradient-text">Let's build something amazing together.</span>
          </h2>
        </FadeInUp>

        <div className="contact__grid">
          {/* Info panel */}
          <SlideIn from="left">
            <div className="contact__info">
              <p className="contact__info-text">
                I'm open to full-time roles, internships, freelance projects, and collaborations.
                Feel free to reach out — I'd love to connect!
              </p>

              <div className="contact__items">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="contact__item card"
                    id={`contact-${item.label.toLowerCase()}-link`}
                  >
                    <div className="contact__item-icon">{item.icon}</div>
                    <div>
                      <p className="contact__item-label">{item.label}</p>
                      <p className="contact__item-value">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Form */}
          <SlideIn from="right">
            <form
              className="contact__form card"
              onSubmit={onSubmit}
              noValidate
              aria-label="Contact form"
            >
              <div className="form__row">
                <div className="form__group">
                  <label htmlFor="contact-name" className="form__label">Name <span aria-hidden="true">*</span></label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your full name"
                    className={`form__input ${errors.name ? 'form__input--error' : ''}`}
                    aria-required="true"
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && <span id="err-name" className="form__error" role="alert">{errors.name}</span>}
                </div>

                <div className="form__group">
                  <label htmlFor="contact-email" className="form__label">Email <span aria-hidden="true">*</span></label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="your@email.com"
                    className={`form__input ${errors.email ? 'form__input--error' : ''}`}
                    aria-required="true"
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && <span id="err-email" className="form__error" role="alert">{errors.email}</span>}
                </div>
              </div>

              <div className="form__group">
                <label htmlFor="contact-subject" className="form__label">Subject <span aria-hidden="true">*</span></label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  placeholder="What's this about?"
                  className={`form__input ${errors.subject ? 'form__input--error' : ''}`}
                  aria-required="true"
                  aria-describedby={errors.subject ? 'err-subject' : undefined}
                />
                {errors.subject && <span id="err-subject" className="form__error" role="alert">{errors.subject}</span>}
              </div>

              <div className="form__group">
                <label htmlFor="contact-message" className="form__label">Message <span aria-hidden="true">*</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about your project, idea, or opportunity..."
                  rows={5}
                  className={`form__input form__textarea ${errors.message ? 'form__input--error' : ''}`}
                  aria-required="true"
                  aria-describedby={errors.message ? 'err-message' : undefined}
                />
                {errors.message && <span id="err-message" className="form__error" role="alert">{errors.message}</span>}
              </div>

              {/* Status */}
              {status === 'info' && (
                <motion.div
                  className="form__status form__status--info"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                >
                  <AlertCircle size={16} />
                  <span>
                    <strong>Note:</strong> No email backend is configured yet. Please email me directly at{' '}
                    <a href={`mailto:${personal.email}`} style={{ color: 'var(--accent)' }}>{personal.email}</a>{' '}
                    or connect via LinkedIn.
                  </span>
                </motion.div>
              )}

              <motion.button
                type="submit"
                id="contact-submit-btn"
                className="btn btn-primary contact__submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={16} />
                Send Message
              </motion.button>
            </form>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
