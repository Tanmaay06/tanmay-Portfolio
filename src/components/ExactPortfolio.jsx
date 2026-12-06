import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { personal } from '../data/config';
import './ExactPortfolio.css';

function SplitTitle({ children }) {
  const words = String(children).trim().split(/\s+/);
  return (
    <h2 data-split>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="w"><span>{word}</span></span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </h2>
  );
}

function ExternalLink({ href, children, cur = '' }) {
  if (!href) return <span>{children}</span>;
  const external = href.startsWith('http');
  return (
    <a href={href} data-cur={cur} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
}

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Projects', 'projects'],
  ['Skills', 'skills'], ['Experience', 'experience'], ['Contact', 'contact'],
];

const services = [
  ['fe','Frontend Development','Interfaces that are fast, accessible and carefully detailed.'],
  ['be','Backend Development','Server logic and services built with Python and Flask.'],
  ['fs','Full Stack Web Development','End-to-end web applications, from UI to database.'],
  ['db','Database Design','Clear relational schemas and queries with MySQL.'],
  ['api','API Integration','Connecting frontends, services and third-party APIs.'],
  ['rs','Responsive Web Design','Layouts that work on phones, tablets and desktops.'],
];

const skills = [
  ['Frontend',['HTML','CSS','JavaScript','React','Next.js'],'Responsive interfaces, reusable components, and accessible interactions.'],
  ['Backend',['Python','Flask','REST APIs'],'Application logic and APIs that connect services and user experiences.'],
  ['Database',['MySQL','Supabase'],'Relational data models, queries, and managed application data.'],
  ['Tools',['Git','GitHub','VS Code','Vercel','Firebase','Postman','PostgreSQL'],'Version control, deployment, backend services, API testing, and daily development tools.'],
  ['Programming Languages',['C','C++','Java','Python'],'Programming foundations for application development and problem solving.'],
];

const projects = [
  { t:'DhanX', s:'AI Personal Finance Platform', c:'Fintech · Web', d:'A personal finance platform designed to manage financial activities, track expenses and provide budgeting and spending insights.', tg:['React','Python','Flask','AI'], pr:'Managing everyday money, expenses and budgets is difficult without one clear view.', so:'A personal finance platform that tracks expenses and offers budgeting and spending insights.', ft:['Expense tracking','Budget category management','Budget overview','Spending pattern insights'], contribution:'Full-stack development, financial workflow design and application interface implementation.', github:'', live:'https://dhanx.vercel.app/' },
  { t:'EMSPro', s:'Employee Management System', c:'Full Stack · Web App', d:'A full-stack employee management system built with React, Vite, Firebase Authentication, and Cloud Firestore. Administrators can manage employee records through a responsive web interface.', tg:['React','Vite','Firebase Authentication','Cloud Firestore'], pr:'Administrators need a reliable way to manage employee records, search and filter staff, and review workforce details.', so:'An authenticated admin dashboard with employee record management, validation, search, filters, and department summaries.', ft:['Admin authentication','Employee record CRUD','Field validation','Search and department/status filters','Dashboard statistics','Responsive interface'], contribution:'Full-stack implementation of the employee management interface, Firebase integration, and administrative workflows.', github:'https://github.com/Tanmaay06/FSD_2_EmployeeManagementSystem_BYTE', live:'https://fsd-2-employee-management-system-by.vercel.app/' },
  { t:'Egreen Technology', s:'Technology Website', c:'Technology · Web', d:'A responsive digital experience for presenting a technology brand and its services with clear, accessible information.', tg:['Responsive design','Frontend'], pr:'Visitors need a straightforward way to understand the offering and find relevant information.', so:'A clear web experience that organizes key information and works across screen sizes.', ft:['Clear information structure','Responsive layout','Accessible navigation'], contribution:'Interface design and responsive frontend implementation.', github:'', live:'https://egreen-technology.vercel.app/' },
  { t:'Kohinoor', s:'Brand Website', c:'Web Design · Frontend', d:'A polished website concept that introduces the brand, presents key information, and makes it easy to explore.', tg:['Web design','Responsive UI'], pr:'A brand needs a consistent online presence that is easy to browse on any device.', so:'A structured, responsive interface with clear navigation and focused content.', ft:['Brand presentation','Responsive layout','Straightforward navigation'], contribution:'Interface design and responsive frontend implementation.', github:'', live:'' },
  { t:'Aaranya Resort', s:'Resort Website', c:'Web Design · Frontend', d:'A resort website featuring modern web design, responsive layouts and interactive animations.', tg:['HTML','CSS','JavaScript'], pr:'A resort needs a website that presents the property clearly on every device.', so:'A modern resort website with responsive layouts and interactive animations.', ft:['Modern visual design','Responsive layouts','Interactive sections','Property presentation'], contribution:'Frontend implementation, responsive layout development and interaction design.', github:'', live:'https://aaranya-resort.vercel.app/' },
];

const achievements = [
  ['Certification','Python Programming'],
  ['Certification','Cyber Security'],
  ['Certification','Google Data Analyst'],
];

const process = [
  ['Understand the Problem','Ask questions until the real need is clear.'],
  ['Plan the Solution','Scope features, data and architecture.'],
  ['Design the Interface','Sketch flows and shape a clear UI.'],
  ['Develop the Application','Build, integrate and iterate in small steps.'],
  ['Test and Improve','Find issues early and refine.'],
  ['Deliver the Final Product','Ship it, document it, hand it over.'],
];

const icons = {
  fe:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  be:'<rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  fs:'<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  api:'<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
  rs:'<rect x="2" y="5" width="14" height="11" rx="1"/><rect x="14" y="9" width="8" height="12" rx="1"/>',
};

function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}

export default function ExactPortfolio() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProcess, setActiveProcess] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({ n:'', e:'', s:'', m:'' });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const lenisRef = useRef(null);
  const cursorRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.removeAttribute('data-pal');
    localStorage.removeItem('mode');
    localStorage.removeItem('pal');
  }, []);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pre = document.getElementById('pre');
    if (reduced) {
      if (pre) pre.style.display = 'none';
      return undefined;
    }

    let stage;
    let moveDeck;
    let resetDeck;

    const ctx = gsap.context(() => {
      const loaderProgress = { value: 0 };
      const entrance = gsap.timeline({
        delay: 0.15,
        onComplete() { if (pre) pre.style.display = 'none'; },
      });
      entrance
        .from('#pre span', { y: 18, opacity: 0, duration: 0.6 })
        .to('#loader-progress', { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to(loaderProgress, {
          value: 100,
          duration: 1.5,
          ease: 'none',
          onUpdate() {
            const count = document.querySelector('#loader-count');
            if (count) count.textContent = `${Math.round(loaderProgress.value)}%`;
          },
        }, 0)
        .to('#pre', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=.4')
        .from('.hn .ln > span', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.1 }, '-=.45')
        .from('.hi', { y: 26, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out' }, '-=.6');

      const deck = document.querySelector('.deck');
      stage = document.querySelector('.stage');
      moveDeck = (event) => {
        if (!deck || !stage) return;
        const rect = stage.getBoundingClientRect();
        gsap.to(deck, { rotationY:((event.clientX-rect.left)/rect.width-.5)*40, rotationX:-((event.clientY-rect.top)/rect.height-.5)*30, duration:.6 });
      };
      resetDeck = () => { if (deck) gsap.to(deck, { rotationY:14, rotationX:-8, duration:1 }); };

      stage?.addEventListener('pointermove', moveDeck);
      stage?.addEventListener('pointerleave', resetDeck);

      const cleanups = [];
      if (window.matchMedia('(pointer:fine)').matches) {
        document.querySelectorAll('.mag').forEach((button) => {
          const move = (event) => {
            const rect = button.getBoundingClientRect();
            gsap.to(button, { x:(event.clientX-rect.left-rect.width/2)*.25, y:(event.clientY-rect.top-rect.height/2)*.35, duration:.4 });
          };
          const reset = () => gsap.to(button, { x:0, y:0, duration:.7, ease:'elastic.out(1,.5)' });
          button.addEventListener('pointermove', move);
          button.addEventListener('pointerleave', reset);
          cleanups.push(() => { button.removeEventListener('pointermove', move); button.removeEventListener('pointerleave', reset); });
        });
      }

      return () => {
        stage?.removeEventListener('pointermove', moveDeck);
        stage?.removeEventListener('pointerleave', resetDeck);
        cleanups.forEach((cleanup) => cleanup());
      };
    });

    return () => {
      ctx.revert();
      if (pre) {
        pre.style.display = '';
        gsap.set(pre, { yPercent: 0 });
      }
    };
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let lenis;
    let tick;
    let refresh;
    let images = [];

    const ctx = gsap.context(() => {
      lenis = new Lenis({ lerp: 0.1 });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.utils.toArray('.rv').forEach((el) => {
        gsap.from(el, { y:36, opacity:0, duration:.9, ease:'power3.out', scrollTrigger:{ trigger:el, start:'top 90%' } });
      });
      gsap.utils.toArray('[data-split]').forEach((heading) => {
        gsap.from(heading.querySelectorAll('.w > span'), { yPercent:115, duration:.9, ease:'power4.out', stagger:.05, scrollTrigger:{ trigger:heading, start:'top 88%' } });
      });
      gsap.utils.toArray('.pv').forEach((el) => {
        gsap.from(el, { clipPath:'inset(100% 0% 0% 0%)', duration:1.1, ease:'power4.out', scrollTrigger:{ trigger:el, start:'top 88%' } });
      });
      gsap.fromTo('#pl', { scaleX:0 }, { scaleX:1, ease:'none', scrollTrigger:{ trigger:'#process', start:'top 70%', end:'bottom 60%', scrub:true } });

      ScrollTrigger.create({ start:0, end:'max', onUpdate:self => { const pg = document.querySelector('#pg'); if (pg) pg.style.transform = `scaleX(${self.progress})`; } });

      const navSections = document.querySelectorAll('main section');
      Array.from(navSections).forEach((section) => {
        ScrollTrigger.create({ trigger:section, start:'top 55%', end:'bottom 55%', onToggle:self => {
          if (self.isActive) {
            const id = ['education','achievements','process'].includes(section.id) ? 'experience' : section.id;
            setActiveSection(id);
          }
        } });
      });

      refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh, { once:true });
      images = Array.from(document.querySelectorAll('img'));
      images.forEach((image) => image.addEventListener('load', refresh, { once:true }));

      return () => {
        if (refresh) {
          window.removeEventListener('load', refresh);
          images.forEach((image) => image.removeEventListener('load', refresh));
        }
        if (lenis) lenis.destroy();
        if (tick) gsap.ticker.remove(tick);
        lenisRef.current = null;
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const nav = document.querySelector('#nv');
    const ind = document.querySelector('#ind');
    if (!nav || !ind) return undefined;
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      const links = nav.querySelectorAll('a');
      links.forEach((link) => {
        const on = link.getAttribute('href') === `#${activeSection}`;
        link.classList.toggle('on', on);
        if (on) {
          ind.style.width = `${link.offsetWidth}px`;
          ind.style.transform = `translateX(${link.offsetLeft}px)`;
          ind.style.transition = 'transform .4s,width .4s';
        }
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', measure);
    };
  }, [activeSection]);

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    const moveX = gsap.quickTo(cursor, 'x', { duration: 0.35 });
    const moveY = gsap.quickTo(cursor, 'y', { duration: 0.35 });
    const move = (event) => {
      cursor.style.opacity = '1';
      moveX(event.clientX);
      moveY(event.clientY);
    };
    const over = (event) => {
      const target = event.target.closest('a,button,[data-cur]');
      if (!cursor) return;
      cursor.classList.toggle('h', !!target);
      cursor.classList.toggle('v', !!target?.dataset.cur);
      cursor.textContent = target?.dataset.cur || '';
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject || !dialogRef.current) return;
    if (!dialogRef.current.open) {
      lenisRef.current?.stop();
      dialogRef.current.showModal();
    }
  }, [selectedProject]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const openProject = (event, project) => {
    triggerRef.current = event.currentTarget;
    setSelectedProject(project);
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const go = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) lenisRef.current.scrollTo(target, { offset:-64 });
    else target.scrollIntoView({ behavior:'smooth' });
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {
      n: form.n.trim() ? '' : 'Please enter your name',
      e: /^\S+@\S+\.\S+$/.test(form.e.trim()) ? '' : 'Enter a valid email',
      s: form.s.trim() ? '' : 'Add a subject',
      m: form.m.trim().length > 9 ? '' : 'Message needs at least 10 characters',
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) { setFeedback(''); return; }
    if (!personal.email) {
      setFeedback('Thanks for reaching out. Email contact is not configured yet; please use the social links instead.');
      return;
    }
    setFeedback(`Thanks, ${form.n.trim()}. Your email app should open with the message ready.`);
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(form.s)}&body=${encodeURIComponent(`${form.m}\n\nFrom: ${form.n} (${form.e})`)}`;
  };

  const emailHref = personal.email ? `mailto:${personal.email}` : '';

  return (
    <div className={mobileOpen ? 'exact mo' : 'exact'}>
      <div id="pre"><div className="loader"><span className="mono">Tanmay Mhatre</span><div className="loader-track"><i id="loader-progress" /></div><span id="loader-count" className="mono loader-count">0%</span></div></div>
      <div id="pg" />
      <div id="cr" ref={cursorRef} />

      <header id="hd"><div className="wrap"><a className="logo" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }}>TM<i>.</i></a>
        <nav id="nv" aria-label="Primary">
          <b id="ind" />
          {navItems.map(([label,id]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'on' : ''} onClick={(e) => { e.preventDefault(); go(id); }}>{label}</a>)}
        </nav>
        <button className="btn p mag" type="button" onClick={() => go('contact')}>Let’s talk</button>
        <button id="mt" type="button" aria-expanded={mobileOpen} aria-controls="nv" onClick={() => setMobileOpen((value) => !value)}>Menu</button>
      </div></header>

      <main>
        <section id="home"><div className="wrap">
          <p className="mono hi">Full Stack Developer | Software Developer</p>
          <h1 className="hn"><span className="ln"><span>TANMAY</span></span><span className="ln"><span>MHATRE</span></span></h1>
          <div className="hg"><div>
            <p className="big hi">Building Digital Experiences That Make an Impact.</p>
            <p className="d hi">I develop meaningful digital experiences by combining engineering, creativity and technology.</p>
            <div className="cta hi"><button className="btn p mag" type="button" onClick={() => go('projects')}>View projects</button><button className="btn mag" type="button" onClick={() => go('contact')}>Contact me</button></div>
            <div className="soc hi"><ExternalLink href={personal.github}>GitHub</ExternalLink><ExternalLink href={personal.linkedin}>LinkedIn</ExternalLink><ExternalLink href={emailHref}>Email</ExternalLink></div>
            <button className="sc hi" type="button" onClick={() => go('about')}><i /><span className="mono">Scroll</span></button>
          </div>
          <div className="stage hi"><div className="deck"><div className="lay" /><div className="lay"><span className="mono">Frontend</span><b>React</b></div><div className="lay"><span className="mono">Backend</span><b>Flask · MySQL</b></div></div></div>
        </div></div></section>

        <section id="about"><div className="wrap"><div className="sh"><span className="mono">01 — About</span><SplitTitle>Engineer by training, builder by habit.</SplitTitle></div>
          <div className="ab"><div><p className="rv">I’m a <b>Computer Engineering student</b> and software developer with a growing focus on <b>full-stack development</b>.</p><p className="rv">I enjoy turning practical problems into working web applications, from the interface people touch to the backend and database that power it.</p><p className="rv">My journey so far spans frontend work with React, backend services with Python and Flask, and relational data with MySQL.</p></div>
          <div className="term rv"><div><span>role</span>: software developer</div><div><span>studying</span>: computer engineering</div><div><span>focus</span>: full-stack web</div><div><span>builds</span>: practical web apps</div></div></div></div></section>

        <section id="services"><div className="wrap"><div className="sh"><span className="mono">02 — What I do</span><SplitTitle>Services across the stack.</SplitTitle></div><div className="grid g3" id="svg">
          {services.map(([id,title,description]) => <article className="cell sv rv" key={id}><Icon name={id} /><h3>{title}</h3><p>{description}</p></article>)}
        </div></div></section>

        <section id="projects"><div className="wrap"><div className="sh"><span className="mono">03 — Featured projects</span><SplitTitle>Selected work.</SplitTitle></div><div id="pj">
          {projects.map((project,index) => <article className="pc" key={project.t}><button className="pv" type="button" data-cur="View" aria-label={`View ${project.t}`} onClick={(event) => openProject(event, project)}><span className="mono">Project preview</span><strong>{String(index+1).padStart(2,'0')}</strong></button><div className="rv"><span className="mono">{String(index+1).padStart(2,'0')} · {project.c}</span><h3>{project.t}</h3><p className="mono" style={{marginBottom:'12px'}}>{project.s}</p><p className="d">{project.d}</p><div className="tags">{project.tg.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><button className="vp" type="button" onClick={(event) => openProject(event, project)}>View project →</button></div></article>)}
        </div></div></section>

        <section id="skills"><div className="wrap"><div className="sh"><span className="mono">04 — Technical skills</span><SplitTitle>Tools I build with.</SplitTitle></div><div className="grid g2" id="skg">
          {skills.map(([title,items,description]) => <div className="cell sk rv" key={title}><span className="mono">{title}</span><p>{description}</p><div className="tags">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>)}
        </div></div></section>

        <section id="experience"><div className="wrap"><div className="sh"><span className="mono">05 — Experience</span><SplitTitle>Learning by building.</SplitTitle></div><div className="tl"><div className="ti rv"><span className="mono">Python development internship</span><h3>L&amp;D Infotech Pvt. Ltd.</h3><p>Hands-on experience with Python development and collaborative software workflows.</p></div></div></div></section>

        <section id="education"><div className="wrap"><div className="sh"><span className="mono">06 — Education</span><SplitTitle>Computer Engineering.</SplitTitle></div><div className="tl"><div className="ti rv"><span className="mono">September 2025 – May 2028</span><h3>Bachelor of Engineering in Computer Engineering</h3><p>VPPCOE, Sion · Currently pursuing an undergraduate degree in Computer Engineering.</p></div><div className="ti rv"><span className="mono">20 June 2025</span><h3>Diploma in Computer Engineering</h3><p>Navjeevan Education Society Polytechnic, Bhandup · CGPA: 89.09%</p></div><div className="ti rv"><span className="mono">23 March 2022</span><h3>Secondary School Certificate (SSC)</h3><p>Maharashtra State Board · Percentage: 80.40%</p></div></div></div></section>

        <section id="achievements"><div className="wrap"><div className="sh"><span className="mono">07 — Certifications</span><SplitTitle>Professional learning.</SplitTitle></div><div className="grid g3" id="acg">
          {achievements.map(([type,title]) => <article className="cell ac rv" key={title}><span className="mono">{type}</span><h3>{title}</h3></article>)}
        </div></div></section>

        <section id="process"><div className="wrap"><div className="sh"><span className="mono">08 — Development process</span><SplitTitle>How I build.</SplitTitle></div><div className="pr" id="prc"><i id="pl" />
          {process.map(([title,description],index) => <button className={`st${activeProcess === index ? ' on' : ''}`} type="button" key={title} aria-pressed={activeProcess === index} onClick={() => setActiveProcess(index)}><span className="st-index">{String(index+1).padStart(2,'0')}</span><span className="st-title">{title}</span><span className="st-description">{description}</span></button>)}
        </div></div></section>

        <section id="contact" className="ct"><div className="wrap"><span className="mono">09 — Contact</span><SplitTitle>Have an idea? Let’s build something great.</SplitTitle>
          <div className="ctg"><ul><li><ExternalLink href={emailHref}>Email ↗</ExternalLink></li><li><ExternalLink href={personal.linkedin}>LinkedIn ↗</ExternalLink></li><li><ExternalLink href={personal.github}>GitHub ↗</ExternalLink></li></ul>
            <form id="cf" noValidate onSubmit={submit}>
              <label htmlFor="contact-name"><span className="mono">Name</span><input id="contact-name" name="n" autoComplete="name" value={form.n} aria-invalid={!!errors.n} aria-describedby="contact-name-error" onChange={(e) => setForm({...form,n:e.target.value})} /><div id="contact-name-error" className="er">{errors.n}</div></label>
              <label htmlFor="contact-email"><span className="mono">Email</span><input id="contact-email" name="e" type="email" autoComplete="email" value={form.e} aria-invalid={!!errors.e} aria-describedby="contact-email-error" onChange={(e) => setForm({...form,e:e.target.value})} /><div id="contact-email-error" className="er">{errors.e}</div></label>
              <label className="f" htmlFor="contact-subject"><span className="mono">Subject</span><input id="contact-subject" name="s" value={form.s} aria-invalid={!!errors.s} aria-describedby="contact-subject-error" onChange={(e) => setForm({...form,s:e.target.value})} /><div id="contact-subject-error" className="er">{errors.s}</div></label>
              <label className="f" htmlFor="contact-message"><span className="mono">Message</span><textarea id="contact-message" name="m" rows="4" value={form.m} aria-invalid={!!errors.m} aria-describedby="contact-message-error" onChange={(e) => setForm({...form,m:e.target.value})} /><div id="contact-message-error" className="er">{errors.m}</div></label>
              <div className="f"><button className="btn p mag" type="submit">Send message</button></div><p id="fb" role="status" aria-live="polite">{feedback}</p></form>
          </div></div></section>
      </main>

      <footer><div className="wrap"><div className="ft"><div><button className="logo" type="button" onClick={() => go('home')}>Tanmay Mhatre<i>.</i></button><p style={{color:'var(--mut)',marginTop:'10px',maxWidth:'30ch'}}>Full-stack developer building practical, well-crafted web experiences.</p></div>
        <div><span className="mono">Navigate</span><a href="#about" onClick={(e) => {e.preventDefault();go('about')}}>About</a><a href="#projects" onClick={(e) => {e.preventDefault();go('projects')}}>Projects</a><a href="#skills" onClick={(e) => {e.preventDefault();go('skills')}}>Skills</a><a href="#contact" onClick={(e) => {e.preventDefault();go('contact')}}>Contact</a></div><div><span className="mono">Elsewhere</span><ExternalLink href={personal.github}>GitHub</ExternalLink><ExternalLink href={personal.linkedin}>LinkedIn</ExternalLink><ExternalLink href={emailHref}>Email</ExternalLink></div></div>
        <div className="bt"><span className="mono">© <span>2026</span> Tanmay Mhatre</span><button className="btn" type="button" onClick={() => go('home')}>Back to top ↑</button></div></div></footer>

      <dialog id="cs" ref={dialogRef} aria-label="Project details" onClose={() => { setSelectedProject(null); lenisRef.current?.start(); triggerRef.current?.focus(); }} onClick={(event) => { if (event.target === dialogRef.current) closeDialog(); }}>
        {selectedProject && <>
          <button className="x" type="button" onClick={closeDialog}>Close ✕</button>
          <header className="project-modal-head">
            <span className="mono">Project · {selectedProject.c}</span>
            <h2>{selectedProject.t}</h2>
            <p className="project-modal-subtitle">{selectedProject.s}</p>
          </header>
          <div className="project-modal-grid">
            <section className="project-modal-section"><h4>Overview</h4><p>{selectedProject.d}</p></section>
            <section className="project-modal-section"><h4>Problem</h4><p>{selectedProject.pr}</p></section>
            <section className="project-modal-section"><h4>Solution</h4><p>{selectedProject.so}</p></section>
            <section className="project-modal-section"><h4>My contribution</h4><p>{selectedProject.contribution}</p></section>
            <section className="project-modal-section"><h4>Key features</h4><ul>{selectedProject.ft.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
          </div>
          <div className="project-modal-footer">
            <div><h4>Technologies</h4><div className="tags">{selectedProject.tg.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
            {(selectedProject.live || selectedProject.github) && <div className="project-modal-links">
              {selectedProject.live && <a className="btn p" href={selectedProject.live} target="_blank" rel="noreferrer">Live site ↗</a>}
              {selectedProject.github && <a className="btn" href={selectedProject.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            </div>}
          </div>
        </>}
      </dialog>
    </div>
  );
}
