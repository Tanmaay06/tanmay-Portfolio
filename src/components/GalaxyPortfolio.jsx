import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, X, Menu, Mail, Download } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './ui/SocialIcons';
import { personal, projects, skills, education, experience, achievements } from '../data/config';
import './GalaxyPortfolio.css';

const chapters = [
  { n: '01', label: 'Approach', id: 'approach' },
  { n: '02', label: 'Capabilities', id: 'capabilities' },
  { n: '03', label: 'Projects', id: 'projects' },
  { n: '04', label: 'Journey', id: 'journey' },
  { n: '05', label: 'Contact', id: 'contact' },
];

export default function GalaxyPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame;
    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .15,
      a: Math.random() * .55 + .12, s: Math.random() * .0008 + .00015,
    }));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const star of stars) {
        star.y = (star.y + star.s) % 1;
        ctx.beginPath();
        ctx.arc(star.x * window.innerWidth, star.y * window.innerHeight, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 232, 255, ${star.a})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="galaxy-page">
      <canvas ref={canvasRef} className="galaxy-stars" aria-hidden="true" />
      <div className="galaxy-progress"><span style={{ transform: `scaleY(${progress})` }} /></div>

      <header className="galaxy-nav">
        <button className="galaxy-brand" type="button" onClick={() => go('top')} aria-label="Return to top">
          <span className="galaxy-brand__mark"><i /></span>
          <span>Tanmay Mhatre</span>
        </button>
        <nav className="galaxy-nav__links" aria-label="Main navigation">
          {chapters.map((chapter) => (
            <button key={chapter.id} type="button" onClick={() => go(chapter.id)}>
              <small>{chapter.n}</small>{chapter.label}
            </button>
          ))}
        </nav>
        <button className="galaxy-menu" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={20} />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="galaxy-menu-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="galaxy-menu-panel__inner" initial={{ y: -30 }} animate={{ y: 0 }} exit={{ y: -30 }}>
              <button className="galaxy-menu-panel__close" type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
              {chapters.map((chapter, i) => (
                <motion.button key={chapter.id} type="button" onClick={() => go(chapter.id)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }}>
                  <small>{chapter.n}</small>{chapter.label}<ArrowUpRight />
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section id="top" className="galaxy-hero">
          <div className="galaxy-orbit galaxy-orbit--one" aria-hidden="true" />
          <div className="galaxy-orbit galaxy-orbit--two" aria-hidden="true" />
          <motion.div className="galaxy-hero__copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <p className="galaxy-kicker"><span /> Computer Engineering · Mumbai</p>
            <h1>Tanmay<br /><em>Mhatre</em></h1>
            <p className="galaxy-hero__role">Full Stack Developer</p>
            <p className="galaxy-hero__intro">I build complete digital systems—from expressive interfaces and backend logic to databases and practical AI workflows.</p>
            <div className="galaxy-hero__actions">
              <button type="button" onClick={() => go('projects')}>Explore work <ArrowDown size={16} /></button>
              <button type="button" onClick={() => go('contact')}>Get in touch <ArrowUpRight size={16} /></button>
            </div>
          </motion.div>

          <motion.div className="galaxy-planet" initial={{ scale: .75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, delay: .2, ease: [0.22, 1, 0.36, 1] }} aria-label="Developer orbit">
            <div className="galaxy-planet__core"><span>TM</span></div>
            <div className="galaxy-planet__track galaxy-planet__track--a"><i>REACT</i></div>
            <div className="galaxy-planet__track galaxy-planet__track--b"><i>PYTHON</i></div>
            <div className="galaxy-planet__track galaxy-planet__track--c"><i>MYSQL</i></div>
          </motion.div>

          <button className="galaxy-scroll" type="button" onClick={() => go('approach')}><span>Scroll to explore</span><ArrowDown /></button>
        </section>

        <section id="approach" className="galaxy-approach">
          <motion.div className="galaxy-index" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>01 / Approach</motion.div>
          <motion.div className="galaxy-approach__statement" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .8 }}>
            <p>My approach</p>
            <h2>Ideas become useful<br />when every layer<br /><em>works together.</em></h2>
          </motion.div>
          <motion.div className="galaxy-approach__text" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p>I move between interface design, application logic, APIs and relational data—turning a problem into a complete, understandable system.</p>
            <div>{['Interface', 'Logic', 'Data', 'Verification'].map((item, i) => <span key={item}><small>0{i + 1}</small>{item}</span>)}</div>
          </motion.div>
        </section>

        <section id="capabilities" className="galaxy-capabilities">
          <div className="galaxy-index">02 / Capabilities</div>
          <div className="galaxy-capabilities__head">
            <p>What I work with</p>
            <h2>Across the stack,<br /><em>from pixel to query.</em></h2>
          </div>
          <div className="galaxy-capability-grid">
            {skills.map((group, index) => (
              <motion.article key={group.category} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ delay: index * .08 }}>
                <span className="galaxy-capability-grid__num">0{index + 1}</span>
                <h3>{group.category}</h3>
                <p>{group.summary}</p>
                <div>{group.items.map((item) => <span key={item.name}>{item.name}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="galaxy-projects">
          <div className="galaxy-projects__head">
            <div><p>03 / Selected work</p><h2>Built projects</h2></div>
            <span>{projects.length.toString().padStart(2, '0')} studies</span>
          </div>
          <div className="galaxy-project-list">
            {projects.map((project) => (
              <motion.article key={project.id} className="galaxy-project" initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}>
                <button type="button" onClick={() => setActiveProject(project)}>
                  <span className="galaxy-project__index">{project.code}</span>
                  <div className="galaxy-project__visual" aria-hidden="true">
                    <div className="galaxy-project__window">
                      <div className="galaxy-project__window-bar"><i /><i /><i /><b>{project.title}</b></div>
                      <div className="galaxy-project__window-body">
                        <span>{project.category}</span>
                        <strong>{project.title}</strong>
                        <div><i /><i /><i /></div>
                      </div>
                    </div>
                  </div>
                  <div className="galaxy-project__copy">
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div>{project.technologies.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                  </div>
                  <span className="galaxy-project__open"><ArrowUpRight /></span>
                </button>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="journey" className="galaxy-journey">
          <div className="galaxy-index">04 / Journey</div>
          <div className="galaxy-journey__grid">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p>About</p>
              <h2>Learning by<br /><em>building.</em></h2>
              <div className="galaxy-journey__bio">{personal.bio.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </motion.div>
            <div className="galaxy-journey__timeline">
              {education.map((item, i) => (
                <article key={item.degree}><span>0{i + 1}</span><div><small>{item.duration}</small><h3>{item.degree}</h3><p>{item.institution}</p></div></article>
              ))}
              {experience.map((item) => (
                <article key={item.company}><span>EX</span><div><small>{item.duration}</small><h3>{item.role}</h3><p>{item.company}</p></div></article>
              ))}
              {achievements.slice(0, 3).map((item, i) => (
                <article key={item.title}><span>0{i + 1}</span><div><small>{item.type}</small><h3>{item.title}</h3></div></article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="galaxy-contact">
          <motion.div className="galaxy-contact__planet" initial={{ scale: .8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} aria-hidden="true"><i /></motion.div>
          <div className="galaxy-contact__copy">
            <p>05 / Start a conversation</p>
            <h2>Let’s build<br />something <em>real.</em></h2>
            {personal.email ? <a href={`mailto:${personal.email}`}><Mail /> {personal.email}</a> : <span><Mail /> Email address available on request</span>}
          </div>
          <div className="galaxy-contact__links">
            {personal.linkedin && <a href={personal.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>}
            {personal.github && <a href={personal.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>}
            {personal.resume && <a href={personal.resume} download><Download /> Resume</a>}
          </div>
        </section>
      </main>

      <AnimatePresence>
        {activeProject && (
          <motion.div className="galaxy-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}>
            <motion.div className="galaxy-modal__panel" initial={{ y: 40, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: .96 }} onClick={(event) => event.stopPropagation()}>
              <button type="button" className="galaxy-modal__close" onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button>
              <p>{activeProject.code} / {activeProject.category}</p>
              <h2>{activeProject.title}</h2>
              <h3>{activeProject.subtitle}</h3>
              <p className="galaxy-modal__desc">{activeProject.longDescription}</p>
              <div className="galaxy-modal__features">{activeProject.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
              <div className="galaxy-modal__footer">{activeProject.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
