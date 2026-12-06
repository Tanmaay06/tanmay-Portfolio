// ============================================================
//  PORTFOLIO CONFIGURATION FILE
//  Edit this file to update all personal info, links, and data
// ============================================================

export const personal = {
  name: "Tanmay Mhatre",
  firstName: "Tanmay",
  role: "Full Stack Developer",
  tagline: "Building digital experiences through code, creativity, and problem-solving.",
  bio: `I'm Tanmay, a Computer Engineering student with a strong interest in software development and building practical technology solutions.

I enjoy working across the complete application development process, from designing interactive frontend interfaces to implementing backend logic, REST APIs, and database integration.

My goal is to continuously improve my technical skills while building meaningful applications that solve real-world problems.`,
  location: "Mumbai, India",
  email: "mhatretanmay12@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanmay-mhatre-956a25310",
  github: "https://github.com/Tanmaay06",
  resume: "",                                             // Add /resume.pdf after placing a verified PDF
  avatar: "",                                             // Add /avatar.jpg after placing a verified portrait
};

export const typewriterRoles = [
  "Full Stack Developer",
  "Software Developer",
  "React Developer",
  "Problem Solver",
];

// Keep placeholders editable until exact numbers are supplied
export const stats = [
  { label: "Projects Completed", value: "04+", displayNum: "04", suffix: "+", sub: "End-to-end applications built", icon: "Code2" },
  { label: "Technologies Learned", value: "12+", displayNum: "12", suffix: "+", sub: "Frontend, backend & databases", icon: "Layers" },
  { label: "Hackathons Participated", value: "01+", displayNum: "01", suffix: "+", sub: "24-hour Top 8 finalist", icon: "Trophy" },
  { label: "Certifications Earned", value: "02", displayNum: "02", suffix: "", sub: "Python & Cyber Security", icon: "Award" },
];

export const education = [
  {
    degree: "Bachelor of Engineering — Computer Engineering",
    institution: "Education details to be confirmed",
    duration: "2022 – 2026",
    grade: "",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Education details to be confirmed",
    duration: "2019 – 2022",
    grade: "",
  },
];

export const skills = [
  {
    category: "Frontend",
    code: "01",
    summary: "Responsive UI architecture, component systems, and interactive motion.",
    items: [
      { name: "React.js",   icon: "⚛️" },
      { name: "JavaScript", icon: "JS" },
      { name: "HTML5",      icon: "H5" },
      { name: "CSS3",       icon: "C3" },
    ],
  },
  {
    category: "Backend",
    code: "02",
    summary: "RESTful API design, server routing, business logic, and AI workflows.",
    items: [
      { name: "Python",     icon: "PY" },
      { name: "Flask",      icon: "FL" },
      { name: "REST APIs",  icon: "API" },
    ],
  },
  {
    category: "Database",
    code: "03",
    summary: "Relational schema modeling, structured queries, and data integrity.",
    items: [
      { name: "MySQL",      icon: "MY" },
      { name: "SQL",        icon: "SQL" },
    ],
  },
  {
    category: "Tools",
    code: "04",
    summary: "Version control, collaborative workflows, and daily engineering environment.",
    items: [
      { name: "Git",        icon: "GIT" },
      { name: "GitHub",     icon: "GH" },
      { name: "VS Code",    icon: "VS" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    code: "01",
    category: "LEAD · CAPSTONE",
    title: "Caairmate",
    subtitle: "Diploma Final Year Project",
    description:
      "A diploma final-year project focused on developing a practical software solution. Served as Project Lead, overseeing design, development, and delivery of the complete application.",
    longDescription:
      "Caairmate is a comprehensive software solution developed as a diploma final-year project. As Project Lead, I was responsible for the complete application lifecycle — from requirement analysis and system design to implementation and testing. The project demonstrates end-to-end development skills across frontend, backend, and database layers.",
    role: "Project Lead",
    technologies: ["Technology Stack — TBD"],  // TODO: Add actual tech stack
    features: [
      "Project overview and documentation",
      "Full application development lifecycle",
      "Team coordination and task management",
      "System design and architecture",
    ],
    github: "#",          // TODO: Replace with actual GitHub URL
    live: "#",            // TODO: Replace with live project URL or remove
    image: "/projects/caairmate.png",   // TODO: Add project screenshot
    status: "Completed",
    featured: true,
    gridSize: "lg",
  },
  {
    id: 2,
    code: "02",
    category: "AI · FINTECH",
    title: "DHANX",
    subtitle: "AI Personal Finance System",
    description:
      "An AI-powered personal finance management platform designed to help users manage financial activities, track expenses, and understand spending patterns through intelligent insights.",
    longDescription:
      "DHANX is an AI-powered personal finance platform that empowers users to take control of their financial lives. It features intelligent expense tracking, budget management, and AI-driven spending analysis to provide actionable financial insights and help users make better financial decisions.",
    role: "Full Stack Developer",
    technologies: ["Technology Stack — TBD"],  // TODO: Add actual tech stack
    features: [
      "Expense tracking and categorization",
      "AI-powered financial insights",
      "Budget management and alerts",
      "Spending pattern analysis",
    ],
    github: "#",          // TODO: Replace with actual GitHub URL
    live: "#",            // TODO: Replace
    image: "/projects/dhanx.png",        // TODO: Add project screenshot
    status: "Completed",
    featured: true,
    gridSize: "md",
  },
  {
    id: 3,
    code: "03",
    category: "AI · EDTECH",
    title: "AI Professor",
    subtitle: "Smart Study Assistant",
    description:
      "An AI-powered study assistant that helps students understand academic concepts, process uploaded study materials, and provides syllabus-based intelligent explanations.",
    longDescription:
      "AI Professor is an intelligent study companion built using React and Python/Flask with ChromaDB for vector-based document retrieval. Students can upload PDF textbooks, lecture notes, or syllabi and ask natural language questions. The system processes documents, stores them in a vector database, and returns contextually accurate AI-powered explanations.",
    role: "Developer",
    technologies: ["React", "Python", "Flask", "ChromaDB"],  // TODO: Add all dependencies
    features: [
      "AI-powered study assistant and Q&A",
      "PDF and document processing",
      "Syllabus-based contextual learning",
      "Vector-based knowledge retrieval",
    ],
    github: "#",          // TODO: Replace with actual GitHub URL
    live: "#",            // TODO: Replace
    image: "/projects/ai-professor.png", // TODO: Add project screenshot
    status: "Completed",
    featured: true,
    gridSize: "md",
  },
  {
    id: 4,
    code: "04",
    category: "FULL STACK · HEALTH",
    title: "Blood Bank Management System",
    subtitle: "Web-Based Healthcare Platform",
    description:
      "A web-based system for managing blood donors, blood stock inventory, recipients, and blood requests with a comprehensive admin dashboard.",
    longDescription:
      "The Blood Bank Management System is a full-stack web application designed to digitize and streamline blood bank operations. It provides separate interfaces for donors, recipients, and administrators, including donor registration, real-time blood stock tracking by type, recipient management, and a blood request tracking workflow.",
    role: "Full Stack Developer",
    technologies: ["React", "Python", "Flask", "MySQL"],
    features: [
      "Donor registration and management",
      "Real-time blood stock inventory",
      "Recipient management system",
      "Blood request tracking workflow",
    ],
    github: "#",          // TODO: Replace with actual GitHub URL
    live: "#",            // TODO: Replace
    image: "/projects/blood-bank.png",   // TODO: Add project screenshot
    status: "Completed",
    featured: true,
    gridSize: "lg",
  },
];

export const experience = [
  {
    id: 1,
    company: "L&D Infotech Pvt. Ltd.",
    role: "Python Developer Intern",        // TODO: Confirm exact role/designation
    duration: "Month Year – Month Year",    // TODO: Add actual duration
    type: "Internship",
    description:
      "Gained practical experience in Python development during an internship at L&D Infotech Pvt. Ltd. Worked on real-world Python projects and enhanced understanding of software development workflows.",
    responsibilities: [
      "Developed Python-based applications and scripts",        // TODO: Customize
      "Learned industry best practices for software development",
      "Collaborated with the development team on live projects",
      "Gained hands-on experience with backend development",
    ],
    skills: ["Python", "Problem Solving", "Software Development"],
    logo: "/logos/lnd-infotech.png",        // TODO: Add company logo
  },
];

export const workflowSteps = [
  { step: "Step 01", title: "Discovery",    detail: "Problem framing, user requirements & scope alignment" },
  { step: "Step 02", title: "Architecture", detail: "Database schema, REST API contracts & component map" },
  { step: "Step 03", title: "Interface",    detail: "Responsive React UI with accessible interactions" },
  { step: "Step 04", title: "Backend",      detail: "Python & Flask API endpoints + MySQL integration" },
  { step: "Step 05", title: "Verification", detail: "Edge-case testing, validation & performance checks" },
  { step: "Step 06", title: "Delivery",     detail: "Clean Git history, documentation & live deployment" },
];

export const certifications = [
  {
    id: 1,
    title: "Python Programming",
    issuer: "Issuing Organization",          // TODO: Add actual issuer
    date: "Month Year",                      // TODO: Add actual date
    credentialId: "XXXX-XXXX",               // TODO: Add if available
    image: "/certs/python-cert.png",         // TODO: Add certificate image
    link: "#",                               // TODO: Add verification link
  },
  {
    id: 2,
    title: "Cyber Security",
    issuer: "Issuing Organization",          // TODO: Add actual issuer
    date: "Month Year",                      // TODO: Add actual date
    credentialId: "XXXX-XXXX",               // TODO: Add if available
    image: "/certs/cyber-security-cert.png", // TODO: Add certificate image
    link: "#",                               // TODO: Add verification link
  },
];

export const achievements = [
  {
    id: 1,
    title: "24-Hour Hackathon — Top 8 Finalist",
    description:
      "Achieved top 8 finalist position in a 24-hour inter-college hackathon, competing against teams from multiple colleges.",
    icon: "Trophy",
    type: "Competition",
    date: "Year",   // TODO: Add actual year
  },
  {
    id: 2,
    title: "Inter-College Debate Competition",
    description:
      "Participated in an inter-college debate competition, demonstrating strong communication and analytical thinking skills.",
    icon: "MessageSquare",
    type: "Activity",
    date: "Year",   // TODO: Add actual year
  },
  {
    id: 3,
    title: "Pitchethon — Volunteer",
    description:
      "Volunteered at the Pitchethon inter-college event, contributing to the organization and smooth execution of the program.",
    icon: "Users",
    type: "Volunteering",
    date: "Year",   // TODO: Add actual year
  },
  {
    id: 4,
    title: "NSS Volunteering",
    description:
      "Actively participated in National Service Scheme (NSS) volunteering activities, contributing to community service and social causes.",
    icon: "Heart",
    type: "Volunteering",
    date: "Ongoing",
  },
];

// Brivon Contact & Intake Template Data
export const contactChannels = [
  {
    code: "01 / PROJECT BRIEF",
    title: "FOR WEB & APP BUILDS.",
    value: "your.email@example.com",
    meta: "Full Stack · React + Flask · 24–48hr reply target",
    href: "#intake",
    highlight: false,
  },
  {
    code: "02 / HIRING & ROLES",
    title: "FOR RECRUITERS & TEAMS.",
    value: "linkedin.com/in/your-profile",
    meta: "Internships · Junior SDE · Full Stack Roles",
    href: "https://linkedin.com/in/your-profile",
    highlight: true,
  },
  {
    code: "03 / CODE & OPEN SOURCE",
    title: "FOR COLLABORATIONS.",
    value: "github.com/your-username",
    meta: "Hackathons · Repositories · Technical Reviews",
    href: "https://github.com/your-username",
    highlight: false,
  },
];

export const intakeTiers = [
  "Full Stack Web App — React + Flask + MySQL",
  "Frontend / Interactive Landing Page",
  "Backend REST API & Database Integration",
  "AI / Document Assistant Integration",
  "Internship or Full-Time Software Role",
  "Not sure — please advise",
];

export const workingFacts = [
  { label: "Location",     value: "Mumbai, Maharashtra, India" },
  { label: "Work Mode",    value: "On-site (Mumbai) · Hybrid · Remote" },
  { label: "Primary Stack", value: "React.js · Python · Flask · MySQL" },
  { label: "Availability", value: "Open for Internships, SDE Roles & Projects" },
];

export const navLinks = [
  { label: "Index",        to: "hero" },
  { label: "About",        to: "introduction" },
  { label: "Capabilities", to: "capabilities" },
  { label: "Work",         to: "projects" },
  { label: "Stack",        to: "tech" },
  { label: "Experience",   to: "experience" },
  { label: "Contact",      to: "contact" },
];
