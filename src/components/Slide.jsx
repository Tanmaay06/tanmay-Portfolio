import { useState } from 'react';
import { motion } from 'framer-motion';

function Facts({ facts = [] }) {
  return <dl className="slide-facts">{facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>;
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', type: 'Project', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.';
    if (!form.message.trim()) next.message = 'Add a short message.';
    setErrors(next);
    if (!Object.keys(next).length) setSent(true);
  };

  if (sent) return <div className="contact-success"><strong>Message ready.</strong><p>The form is local until an email service is connected.</p><button type="button" onClick={() => setSent(false)}>Write another</button></div>;

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />{errors.name && <small>{errors.name}</small>}</label>
      <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />{errors.email && <small>{errors.email}</small>}</label>
      <label>Project type<select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}><option>Project</option><option>Internship</option><option>Freelance</option><option>Collaboration</option></select></label>
      <label>Message<textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />{errors.message && <small>{errors.message}</small>}</label>
      <button type="submit">Send brief ↗</button>
    </form>
  );
}

export default function Slide({ slide }) {
  return (
    <motion.article
      className={`galaxy-slide galaxy-slide--${slide.type}`}
      key={slide.id}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.48, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <p className="slide-eyebrow"><span />{slide.eyebrow}</p>
      {slide.type === 'hero' && <><h1>{slide.title}</h1><h2>{slide.subtitle}</h2><p className="slide-intro">{slide.intro}</p></>}
      {slide.type === 'story' && <><h1>{slide.title}</h1><p className="slide-intro">{slide.intro}</p><Facts facts={slide.facts} /></>}
      {slide.type === 'list' && <><h1>{slide.title}</h1><div className="slide-list">{slide.items.map((item, i) => <div key={`${item.title}-${i}`}><small>{item.meta}</small><h2>{item.title}</h2><p>{item.text}</p>{item.detail && <p className="slide-detail">{item.detail}</p>}</div>)}</div></>}
      {slide.type === 'groups' && <><h1>{slide.title}</h1><div className="slide-groups">{slide.groups.map((group) => <section key={group.category}><h2>{group.category}</h2><p>{group.summary}</p><div>{group.items.map((item) => <span key={item.name}>{item.name}</span>)}</div></section>)}</div></>}
      {slide.type === 'project' && <><h1>{slide.title}</h1><p className="slide-subtitle">{slide.subtitle}</p><dl className="project-facts"><div><dt>Problem</dt><dd>{slide.problem}</dd></div><div><dt>Solution</dt><dd>{slide.solution}</dd></div><div><dt>Stack</dt><dd>{slide.stack.join(' · ')}</dd></div><div><dt>My role</dt><dd>{slide.role}</dd></div><div><dt>Outcome</dt><dd>{slide.outcome}</dd></div></dl>{(slide.github !== '#' || slide.live !== '#') && <div className="slide-links">{slide.github !== '#' && <a href={slide.github}>GitHub ↗</a>}{slide.live !== '#' && <a href={slide.live}>Live demo ↗</a>}</div>}</>}
      {slide.type === 'contact' && <><h1>{slide.title}</h1><p className="slide-intro">{slide.intro}</p><div className="slide-links">{slide.links.email && <a href={`mailto:${slide.links.email}`}>Email ↗</a>}{slide.links.linkedin && <a href={slide.links.linkedin}>LinkedIn ↗</a>}{slide.links.github && <a href={slide.links.github}>GitHub ↗</a>}{slide.links.resume && <a href={slide.links.resume} download>Resume ↓</a>}</div><ContactForm /></>}
      {slide.type === 'project-grid' && <><h1>{slide.title}</h1><div className="project-grid">{slide.projects.map((project) => <button type="button" key={project.id} onClick={() => { const hash = `#${project.id}`; window.location.hash = hash; }}><small>{project.category}</small><h2>{project.title}</h2><p>{project.subtitle}</p><span>Open project ↗</span></button>)}</div></>}
      {slide.type === 'credentials' && <><h1>{slide.title}</h1><div className="credential-grid">{slide.certifications.map((cert) => <article key={cert.title}><small>Certificate</small><h2>{cert.title}</h2><p>{cert.issuer}</p><p>{cert.date}</p></article>)}{slide.achievements.map((item) => <article key={item.title}><small>{item.type}</small><h2>{item.title}</h2><p>{item.description}</p></article>)}</div></>}
    </motion.article>
  );
}
