import { personal, education, skills, experience, achievements, certifications } from './config';

const projects = [
  {
    id: 'projects-mindsaathi', label: 'MindSaathi', category: 'AI · Healthcare',
    eyebrow: '04 · SIH 2026', title: 'MindSaathi', subtitle: 'AI-powered campus mental-health support',
    problem: 'Many students struggle to find approachable, stigma-free mental-health support on campus.',
    solution: 'An AI-assisted platform designed to give students a safe first point of contact and guide them toward the right support.',
    stack: ['AI / NLP', 'Web application'], role: 'Add your exact role and contributions.',
    outcome: 'Add verified users, demo results, ranking or SIH outcome.', github: '#', live: '#', image: '',
  },
  {
    id: 'projects-pragma', label: 'PRAGMA', category: 'AI · NLP · Safety',
    eyebrow: '05 · SIH 2026 · PS ID26165', title: 'PRAGMA', subtitle: 'Oil India Limited precursor detection platform',
    problem: 'Serious incident precursors can remain buried in unstructured safety reports and field notes.',
    solution: 'An AI/NLP platform that identifies precursor patterns and presents them through a prototype website for safety teams.',
    stack: ['AI / NLP', 'Web prototype'], role: 'Add your exact role and contributions.',
    outcome: 'Add verified results, screening status or learnings.', github: '#', live: '#', image: '',
  },
  {
    id: 'projects-egreen', label: 'Egreen', category: 'Web · Dashboard',
    eyebrow: '06 · Client work', title: 'Egreen Admin Panel', subtitle: 'Refurbished-hardware operations dashboard',
    problem: 'Day-to-day operations were difficult to track without a clear administrative view.',
    solution: 'A React admin panel centralizing daily operations for a refurbished-hardware company.',
    stack: ['React', 'Dashboard UI'], role: 'Add your exact role and contribution.',
    outcome: 'Add verified impact for the client.', github: '#', live: '#', image: '',
  },
  {
    id: 'projects-quadloop', label: 'Quadloop', category: 'Startup · AI Studio',
    eyebrow: '07 · Startup', title: 'Quadloop', subtitle: 'AI and software product studio',
    problem: 'Add the client or market problem Quadloop is solving.',
    solution: 'A software startup with four co-founders, positioned as an AI and software studio.',
    stack: ['AI', 'Software', 'Studio'], role: 'Add your exact role and ownership.',
    outcome: 'Add verified milestones, clients or goals.', github: '#', live: '#', image: '',
  },
  {
    id: 'projects-dhanx', label: 'DHANX', category: 'AI · Fintech',
    eyebrow: '08 · Project', title: 'DHANX', subtitle: 'AI personal finance system',
    problem: 'Users need a clearer way to track expenses and understand spending patterns.',
    solution: 'A personal finance platform for expense tracking, budgeting and AI-powered financial insight.',
    stack: ['Technology stack — Add details'], role: 'Full Stack Developer',
    outcome: 'Add verified outcome, users or launch status.', github: '#', live: '#', image: '',
  },
  {
    id: 'projects-blood-bank', label: 'Blood Bank', category: 'Full stack · Health',
    eyebrow: '09 · Project', title: 'Blood Bank Management System', subtitle: 'Web-based healthcare operations platform',
    problem: 'Blood donors, stock, recipients and requests need a coordinated digital workflow.',
    solution: 'A full-stack system for donor registration, stock tracking, recipient management and blood requests.',
    stack: ['React', 'Python', 'Flask', 'MySQL'], role: 'Full Stack Developer',
    outcome: 'Add verified outcome or deployment status.', github: '#', live: '#', image: '',
  },
];

export const slides = [
  { id: 'hero', label: 'Home', type: 'hero', eyebrow: 'Portfolio · 2026', title: personal.name, subtitle: personal.role, intro: 'Computer Engineering student and Full Stack Developer. I build complete digital systems—from expressive interfaces and backend APIs to databases and practical AI workflows.', facts: [['Based in', personal.location], ['Focus', 'Full-stack applications · AI · Software'], ['Status', 'Open to internships and freelance work']] },
  { id: 'about', label: 'About', type: 'story', eyebrow: '01 · About', title: 'Student by day. Builder always.', intro: personal.bio, facts: [['Based in', personal.location], ['Focus', 'Web apps · AI · Startups'], ['Now', 'Building MindSaathi and PRAGMA for SIH 2026']] },
  { id: 'education', label: 'Education', type: 'list', eyebrow: '02 · Education', title: 'Studying software & systems.', items: education.map((item) => ({ title: item.degree, meta: item.duration, text: item.institution, detail: item.grade })) },
  { id: 'skills', label: 'Skills', type: 'groups', eyebrow: '03 · Skills', title: 'The stack I reach for.', groups: skills },
  { id: 'projects', label: 'Project index', type: 'project-grid', eyebrow: '04 · Selected work', title: 'Built work, one system at a time.', projects },
  ...projects.map((project, index) => ({ ...project, type: 'project', eyebrow: `${String(index + 5).padStart(2, '0')} · Project` })),
  { id: 'experience', label: 'Experience', type: 'list', eyebrow: '10 · Experience', title: 'Industry & community experience.', items: [
    ...experience.map((item) => ({ title: item.role, meta: item.duration, text: item.company, detail: item.description })),
    ...achievements.map((item) => ({ title: item.title, meta: item.date, text: item.type, detail: item.description })),
  ] },
  { id: 'achievements', label: 'Credentials', type: 'credentials', eyebrow: '11 · Achievements', title: 'Certificates & milestones.', certifications, achievements },
  { id: 'contact', label: 'Contact', type: 'contact', eyebrow: '12 · Contact', title: 'Let’s build something.', intro: 'Open to internships, freelance work and collaborations. Email is the fastest way to reach me.', links: personal },
];

export const projectSlides = projects.map((project) => project.id);
