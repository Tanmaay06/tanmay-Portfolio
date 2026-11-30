# 🚀 Tanmay Mhatre — Personal Portfolio Website

A premium, interactive, dark-themed developer portfolio crafted for **Tanmay Mhatre** (Computer Engineering Student & Full Stack Developer). Built with React.js, Vite, Framer Motion, and modern CSS glassmorphism.

---

## ✨ Features & Highlights

- **Aesthetic Visual Design**: Futuristic deep black / charcoal theme with neon indigo, cyan, and violet accents. Ambient glow effects and subtle glassmorphic surfaces.
- **Interactive Hero Section**:
  - Live animated typewriter rotating across roles (*Full Stack Developer*, *Software Developer*, *React Developer*, *Problem Solver*).
  - Realistic interactive code terminal card previewing developer data structures.
  - Quick action buttons (Explore My Work, Download Resume, Let's Connect) with direct social links.
  - Animated scroll-down indicator.
- **Glassmorphic Navigation Bar**:
  - Sticky header that blurs dynamically as you scroll.
  - Active section tracking with animated indicator.
  - Fully responsive slide-in mobile navigation drawer.
- **About Me Section**:
  - Personal background and engineering journey.
  - Interactive education cards.
  - Dynamic animated stat counters (Projects Completed, Technologies Learned, Hackathons, Certifications).
- **Skills Dashboard**:
  - Tabbed category filter (*All, Frontend, Backend, Database, Tools*).
  - Animated skill badges with hover elevation and tech details.
- **Featured Projects Showcase**:
  - Interactive cards featuring **Caairmate**, **DHANX (AI Finance)**, **AI Professor (Smart Study Assistant)**, and **Blood Bank Management System**.
  - 3D tilt and smooth zoom hover effects.
  - **Interactive Project Modal**: Opens comprehensive details, role description, key feature lists, and repository/live demo links.
- **Experience & Learning Timeline**:
  - Vertical connected milestone timeline for internships and learning journeys (e.g. *L&D Infotech Pvt. Ltd.*).
- **Certifications & Achievements**:
  - Visually appealing cards for certifications (Python Programming, Cyber Security).
  - Achievement highlight badges (Hackathon Finalist, Debate Competition, Pitchethon, NSS Volunteer).
- **Interactive Contact Section**:
  - Functional contact form with real-time field validation (name, email, subject, message).
  - User feedback mechanism that cleanly communicates message status without pretending unconfigured mail APIs sent messages.
  - Direct links to GitHub, LinkedIn, and Email.
- **Micro-Interactions & UX**:
  - Magnetic dual-ring custom desktop cursor.
  - Interactive canvas particle starfield background.
  - Scroll reading progress indicator at top.
  - Smooth animated Back to Top button.
  - Smooth initial page loading screen.
  - `prefers-reduced-motion` compliance.

---

## 📁 Project Architecture & Structure

```
d:\PROJECTS\Tanmay Portfolio
├── public/
│   ├── favicon.svg             # Gradient SVG browser favicon
│   └── resume.pdf              # [Place your actual resume PDF here]
├── src/
│   ├── assets/                 # Image assets, screenshots, avatars
│   ├── components/
│   │   ├── animations/
│   │   │   └── Animated.jsx    # Framer Motion reusable wrappers (FadeInUp, SlideIn, etc.)
│   │   ├── layout/
│   │   │   ├── Navbar.jsx      # Sticky navbar & mobile drawer
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.jsx      # Global footer with social links
│   │   │   └── Footer.css
│   │   ├── sections/
│   │   │   ├── Hero.jsx        # First-screen experience & terminal visual
│   │   │   ├── Hero.css
│   │   │   ├── About.jsx       # Bio, education & animated statistics
│   │   │   ├── About.css
│   │   │   ├── Skills.jsx      # Filterable skills matrix
│   │   │   ├── Skills.css
│   │   │   ├── Projects.jsx    # Showcase cards & interactive detail modal
│   │   │   ├── Projects.css
│   │   │   ├── Experience.jsx  # Vertical timeline
│   │   │   ├── Experience.css
│   │   │   ├── Achievements.jsx# Certifications & Hackathon highlights
│   │   │   ├── Achievements.css
│   │   │   ├── Contact.jsx     # Validated contact form
│   │   │   └── Contact.css
│   │   └── ui/
│   │       ├── CustomCursor.jsx       # Smooth magnetic desktop cursor
│   │       ├── ParticleBackground.jsx # HTML5 Canvas particle system
│   │       ├── BackToTop.jsx          # Floating scroll-to-top button
│   │       ├── ScrollProgress.jsx     # Top horizontal progress bar
│   │       ├── PageLoader.jsx         # Initializing loading animation
│   │       └── SocialIcons.jsx        # SVG icons for GitHub & LinkedIn
│   ├── data/
│   │   └── config.js           # ⚙️ SINGLE SOURCE OF TRUTH FOR ALL DATA
│   ├── styles/
│   │   ├── globals.css         # Theme tokens, typography, utilities
│   │   └── cursor.css          # Cursor styling
│   ├── App.jsx                 # Root component composition
│   └── main.jsx                # React DOM mount point
├── index.html                  # SEO & Open Graph meta tags
├── package.json
└── vite.config.js
```

---

## ⚙️ How to Personalize (Single Config File)

All data, links, text, projects, and contact info are centralized in:
📂 **`src/data/config.js`**

Open `src/data/config.js` to update:
1. **Personal Information**:
   ```javascript
   export const personal = {
     name: "Tanmay Mhatre",
     role: "Full Stack Developer | Software Developer",
     email: "your.email@example.com",
     github: "https://github.com/your-username",
     linkedin: "https://linkedin.com/in/your-profile",
     resumeUrl: "/resume.pdf", // Place your PDF in the /public folder
     ...
   };
   ```
2. **Statistics**:
   Update numerical values for `stats` array (projects completed, certifications, etc.).
3. **Projects**:
   Add or update repository links (`github: 'https://github.com/...'`), live demo links, descriptions, and technology tags.
4. **Experience & Education**:
   Update dates, institution names, and roles in `experiences` and `education`.
5. **Certifications & Achievements**:
   Add certificate verification links and hackathon details in `certifications` and `achievements`.

---

## 🛠️ Local Development & Scripts

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

### Deploy to Vercel (Recommended)
1. Push this repository to GitHub.
2. Visit [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset: **Vite** (auto-detected).
5. Click **Deploy**.

### Deploy to Netlify
1. Connect your repository on [Netlify](https://www.netlify.com/).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click **Deploy Site**.

### Deploy to GitHub Pages
1. In `vite.config.js`, set `base: '/<repository-name>/'`.
2. Run `npm run build` and publish the `dist` folder via `gh-pages` package or GitHub Actions.
