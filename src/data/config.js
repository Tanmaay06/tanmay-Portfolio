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
  email: "your.email@example.com",          // TODO: Replace with actual email
  linkedin: "https://linkedin.com/in/your-profile",  // TODO: Replace with actual LinkedIn
  github: "https://github.com/your-username",         // TODO: Replace with actual GitHub
  resume: "/resume.pdf",                              // TODO: Place resume PDF in /public folder
  avatar: "/avatar.jpg",                              // TODO: Place profile photo in /public folder
};

export const typewriterRoles = [
  "Full Stack Developer",
  "Software Developer",
  "React Developer",
  "Problem Solver",
];

export const stats = [
  { label: "Projects Completed", value: "10+", icon: "Code2" },
  { label: "Technologies Learned", value: "15+", icon: "Layers" },
  { label: "Hackathons Participated", value: "2+", icon: "Trophy" },
  { label: "Certifications Earned", value: "2+", icon: "Award" },
];

export const education = [
  {
    degree: "Bachelor of Engineering — Computer Engineering",
    institution: "Your College Name",   // TODO: Replace
    duration: "2022 – 2026",             // TODO: Replace
    grade: "CGPA: X.XX",                // TODO: Replace
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Your Polytechnic Name", // TODO: Replace
    duration: "2019 – 2022",              // TODO: Replace
    grade: "Percentage: XX%",             // TODO: Replace
  },
];

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React.js",    icon: "⚛️",  level: 85 },
      { name: "JavaScript",  icon: "🟡",  level: 80 },
      { name: "HTML5",       icon: "🔶",  level: 90 },
      { name: "CSS3",        icon: "🔷",  level: 85 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Python",      icon: "🐍",  level: 80 },
      { name: "Flask",       icon: "🌶️",  level: 75 },
      { name: "REST APIs",   icon: "🔗",  level: 78 },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL",       icon: "🐬",  level: 75 },
      { name: "SQL",         icon: "📊",  level: 78 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git",         icon: "🔀",  level: 80 },
      { name: "GitHub",      icon: "🐙",  level: 82 },
      { name: "VS Code",     icon: "💙",  level: 90 },
    ],
  },
];

export const projects = [
  {
    id: 1,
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
  },
  {
    id: 2,
    title: "DHANX",
    subtitle: "AI Personal Finance System",
    description:
      "An AI-powered personal finance management platform designed to help users manage financial activities, track expenses, and understand spending patterns through intelligent insights.",
    longDescription:
      "DHANX is an AI-powered personal finance platform that empowers users to take control of their financial lives. It features intelligent expense tracking, budget management, and AI-driven spending analysis to provide actionable financial insights. The system uses machine learning to identify patterns and help users make better financial decisions.",
    role: "Developer",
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
  },
  {
    id: 3,
    title: "AI Professor",
    subtitle: "Smart Study Assistant",
    description:
      "An AI-powered study assistant that helps students understand academic concepts, process uploaded study materials, and provides syllabus-based intelligent explanations.",
    longDescription:
      "AI Professor is an intelligent study companion built using React and Python/Flask with ChromaDB for vector-based document retrieval. Students can upload PDF textbooks, lecture notes, or syllabi and ask natural language questions. The system processes documents, stores them in a vector database, and returns contextually accurate AI-powered explanations — making studying more efficient and interactive.",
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
  },
  {
    id: 4,
    title: "Blood Bank Management System",
    subtitle: "Web-Based Healthcare Platform",
    description:
      "A web-based system for managing blood donors, blood stock inventory, recipients, and blood requests with a comprehensive admin dashboard.",
    longDescription:
      "The Blood Bank Management System is a full-stack web application designed to digitize and streamline blood bank operations. It provides separate interfaces for donors, recipients, and administrators. Key features include donor registration and management, real-time blood stock tracking by type, recipient management, and a blood request workflow with status tracking.",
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
    featured: false,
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

export const certifications = [
  {
    id: 1,
    title: "Python Programming",
    issuer: "Issuing Organization",         // TODO: Add actual issuer
    date: "Month Year",                     // TODO: Add actual date
    credentialId: "XXXX-XXXX",             // TODO: Add if available
    image: "/certs/python-cert.png",        // TODO: Add certificate image
    link: "#",                              // TODO: Add verification link
  },
  {
    id: 2,
    title: "Cyber Security",
    issuer: "Issuing Organization",         // TODO: Add actual issuer
    date: "Month Year",                     // TODO: Add actual date
    credentialId: "XXXX-XXXX",             // TODO: Add if available
    image: "/certs/cyber-security-cert.png", // TODO: Add certificate image
    link: "#",                              // TODO: Add verification link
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

export const navLinks = [
  { label: "Home",         to: "hero" },
  { label: "About",        to: "about" },
  { label: "Skills",       to: "skills" },
  { label: "Projects",     to: "projects" },
  { label: "Experience",   to: "experience" },
  { label: "Achievements", to: "achievements" },
  { label: "Contact",      to: "contact" },
];
