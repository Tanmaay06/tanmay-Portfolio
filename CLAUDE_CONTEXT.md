# Tanmay Mhatre Portfolio — Current Claude Context

## Purpose

This file describes the current version of the Tanmay Mhatre portfolio as implemented in this workspace. Use it as the primary context when reviewing, fixing or extending the site.

The target design is a premium, editorial, monochrome developer portfolio based on the uploaded `Tanmay Mhatre — Full Stack Developer.html` reference. The implementation is in React and should preserve the reference layout rather than introduce a new visual direction.

## Active Application Stack

- React 19
- Vite 8
- JavaScript/JSX
- GSAP 3
- ScrollTrigger
- Lenis smooth scrolling
- Local CSS
- No icon dependency is required in the active implementation
- Browser-native `<dialog>` for project details
- Local Storage for theme and accent preferences

## Primary Files

- `src/App.jsx` — application entry; mounts `ExactPortfolio`
- `src/components/ExactPortfolio.jsx` — complete portfolio markup, state and interactions
- `src/components/ExactPortfolio.css` — complete visual system and responsive layouts
- `src/data/config.js` — personal and legacy portfolio configuration
- `src/main.jsx` — React DOM entry
- `index.html` — document metadata and font imports
- `package.json` — scripts and dependencies

The active UI is driven by `src/components/ExactPortfolio.jsx`. `src/data/config.js` supplies personal contact fields only for the active component. The other data arrays in `config.js` belong to older implementations and should not be treated as the source of truth for the current page.

## Run Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```

The normal Vite development address is `http://127.0.0.1:5173/`.

## Current Visual Direction

The site uses a dark charcoal base as the default theme:

- Background: `#171917`
- Text: `#f2f0e9`
- Muted text: `#9fa39a`
- Hairlines: `rgba(255,255,255,.16)`
- Default accent: lime `#d6f05b`
- Secondary accent: ivory `#f2f0e9`
- Card background: `#1d201d`
- Hero gradient: `#212421` → `#171917`
- Border radius: `4px`

The light theme uses:

- Background: `#f3f4f6`
- Text: `#14161a`
- Muted text: `#596069`
- Accent: orange `#ff5a1f`
- Secondary accent: blue `#3b6cff`

There are also five selectable palette combinations stored with the `data-pal` attribute.

### Typography

- Display/headings: Space Grotesk
- Body: Inter
- Labels and technical text: JetBrains Mono

### Layout Style

- Fixed 62px navigation header
- Maximum content width: `1240px`
- Clamp-based horizontal gutters
- Large typographic section headings
- Thin 1px hairlines between sections and cards
- Grid-based service, skill and achievement sections
- Alternating project preview/copy arrangement
- Horizontal process timeline
- Large high-contrast contact section
- Compact fixed palette/theme control

## Page Structure

The live page contains these sections:

1. Fixed navigation
2. Home hero
3. About
4. Services
5. Featured projects
6. Technical skills
7. Experience
8. Education
9. Certifications and achievements
10. Development process
11. Contact
12. Footer

## Navigation

Desktop navigation:

- Home
- About
- Services
- Projects
- Skills
- Experience
- Contact

Education, achievements and process map to the Experience active-navigation state in the reference layout.

At widths below `900px`, the header becomes a fullscreen mobile navigation overlay controlled by `mobileOpen`.

Smooth scrolling uses Lenis when motion is enabled. Navigation offsets account for the fixed header.

## Home Section

The hero contains:

- `Full Stack Developer | Software Developer`
- `TANMAY MHATRE`
- `Building Digital Experiences That Make an Impact.`
- Supporting introduction
- View Projects button
- Contact Me button
- GitHub, LinkedIn and Email destinations
- Scroll control
- Three-layer 3D stack visual

Hero behavior:

- Entrance timeline animates title lines and supporting content
- 3D deck responds to pointer movement
- Magnetic effect applies only to `.mag` buttons on fine-pointer devices
- Custom cursor tracks desktop pointer movement
- Scroll-reveal elements respect reduced-motion settings

## About Section

Copy:

- Computer Engineering student
- Growing focus on full-stack development
- Working across React, Python, Flask and MySQL

A terminal-style card displays:

- role: software developer
- studying: computer engineering
- focus: full-stack web
- builds: practical web apps

## Services Section

Six services:

1. Frontend Development
2. Backend Development
3. Full Stack Web Development
4. Database Design
5. API Integration
6. Responsive Web Design

Each card is an SVG icon plus title and short description. On hover, the card fills with the active accent and icon movement activates.

## Projects Section

Projects currently rendered in `ExactPortfolio.jsx`:

### DhanX

- AI Personal Finance Platform
- Category: Fintech · Web
- Stack: React, Python, Flask, AI
- Tracks expense and budgeting data and presents spending insights

### Suhita

- Rural First Aid & Emergency Guide
- Category: Healthcare · Concept
- Concept: offline-first first-aid and emergency support

### AI-Professor

- AI-Powered Study Assistant
- Category: EdTech · AI
- Supports document uploads and syllabus-based study assistance

### Blood Bank Management System

- Web Application
- Category: Healthcare · Full Stack
- Stack: React, Flask, MySQL

### Aaranya Resort

- Resort Website
- Category: Web Design · Frontend
- Stack: HTML, CSS, JavaScript

Project previews use a large patterned placeholder with a numbered monogram. The project dialog is a native `<dialog>` and contains:

- Overview
- Problem statement
- Solution
- My contribution
- Main features
- Technologies
- Screenshots/links status

Known gap: real screenshots and repository/live URLs are not currently available in the project data.

## Skills Section

Categories:

- Frontend: HTML, CSS, JavaScript, React
- Backend: Python, Flask, REST APIs
- Database: MySQL
- Tools: Git, GitHub, VS Code

## Experience Section

The current rendered experience is:

- L&D Infotech Pvt. Ltd.
- Python development internship
- Duration: to be confirmed
- Practical Python development, software workflow and backend fundamentals

Do not claim exact responsibilities or dates that are not confirmed.

## Education Section

The current rendered education is:

- Bachelor’s in Computer Engineering
- 2022–2026
- Institution: to be confirmed
- Diploma in Computer Engineering
- 2019–2022
- Institution: to be confirmed

Before publishing, replace placeholders with verified institution names and dates.

## Certifications and Achievements

Current rendered items:

- Python Programming — Certification
- Cyber Security — Certification
- Inter-college hackathon — top-eight finalist
- Inter-college debate competition — participant
- Pitchethon — volunteering
- National Service Scheme — active member

Before publishing, verify issuer names, certificate dates and the exact hackathon/year where applicable.

## Development Process

Six interactive horizontal steps:

1. Understand the Problem
2. Plan the Solution
3. Design the Interface
4. Develop the Application
5. Test and Improve
6. Deliver the Final Product

Only one step is active at a time. A ScrollTrigger progress line runs across the process section.

## Contact Section

The contact section contains:

- Email
- LinkedIn
- GitHub
- Name
- Email
- Subject
- Message
- Send Message
- Inline validation feedback

Current contact state:

- `personal.email` is empty
- `personal.linkedin` is empty
- `personal.github` is empty
- The form therefore cannot currently open a real recipient draft
- `ExternalLink` intentionally renders non-clickable text when a destination is empty

## Footer

The footer contains:

- Tanmay Mhatre wordmark
- Short developer tagline
- Navigation links
- Elsewhere links
- 2026 copyright
- Back-to-top control

## Animation System

### GSAP

The component initializes GSAP ScrollTrigger and creates:

- Page entrance timeline
- Headline word reveals
- `.rv` scroll reveal animations
- Project preview clip reveals
- Skill tag stagger
- Process progress scrub
- Scroll progress indicator
- 3D hero deck pointer interaction
- Magnetic button interaction
- Custom cursor movement

### Lenis

Lenis provides smooth scrolling and is connected to GSAP ScrollTrigger updates. It is stopped while the project `<dialog>` is open and resumed on close.

Navigation uses `lenis.scrollTo(target, { offset: -64 })` when Lenis is active.

### Reduced Motion

- If `prefers-reduced-motion` is enabled, the page loader entrance and Lenis/GSAP scroll and pointer effects are disabled.
- CSS also disables animation and transitions in reduced-motion mode.

## Theme and Accent Controls

The fixed bottom-right palette control contains:

- Five accent palettes
- Charcoal/Dark mode
- Light mode

Preference keys in Local Storage:

- `mode`
- `pal`

The page sets:

- `document.documentElement.dataset.theme`
- `document.documentElement.dataset.pal`

## Accessibility

Existing accessible patterns:

- Semantic `header`, `nav`, `main`, `section`, `footer`
- `aria-label` on project controls and mobile menu
- `aria-expanded` on mobile and palette controls
- Native dialog for project details
- Inline form status and field errors
- Keyboard Escape handling
- Mobile menu body scroll lock
- Reduced-motion support

Potential review areas:

- Ensure form fields expose `aria-invalid` and `aria-describedby`
- Add stronger focus-visible styles
- Verify dialog focus restoration
- Audit anchor destinations before exposing the footer and hero links
- Add an explicit close label and fallback close behavior for touch browsers

## Known Remaining Placeholders

Do not replace these with invented information:

- Email address
- LinkedIn URL
- GitHub URL
- Exact internship dates
- Exact internship role if unconfirmed
- College and university name
- Degree dates beyond general 2022–2026 if unverified
- Diploma institution and exact dates if unverified
- Certification issuers
- Certificate verification IDs and URLs
- Hackathon year and organizer
- Project screenshots
- Project GitHub URLs
- Project live-demo URLs
- Availability status
- Verified project metrics or achievements

## Known Code and Maintenance Notes

- `ExactPortfolio.jsx` is dense and combines markup, state and animation setup. Future fixes should ideally be split into reusable components or hooks.
- Project data is currently embedded in `ExactPortfolio.jsx`, not in `src/data/config.js`.
- `personal` in `config.js` is the real contact source used by the active component.
- `App.css` may contain legacy reset styles but is no longer required by the active app entry. Confirm before edits.
- Old unused components remain in `src/components/`, including Galaxy-related files. They are not mounted and should not be used as the source of truth.
- GSAP animations are initialized inside effects and should be cleaned up when changing components or dependencies.
- StrictMode can cause effect setup/cleanup cycles in development. Keep animation and event cleanup defensive.
- Split titles are already rendered as `.w > span` structures by `SplitTitle`, so ScrollTrigger code must not wrap them again.
- Project data and the case-study modal need no fabricated content.
- External links should remain hidden or render plain text until real URLs are supplied.

## Suggested Fix Workflow

When Claude reviews or modifies this site:

1. Inspect `src/components/ExactPortfolio.jsx` first.
2. Inspect `src/components/ExactPortfolio.css` second.
3. Treat `src/data/config.js` personal fields as verified-contact placeholders only.
4. Preserve the uploaded reference layout and section order.
5. Do not add extra sections or remove existing reference sections.
6. Do not invent personal details or project outcomes.
7. Keep mobile behavior below 900px.
8. Preserve reduced-motion behavior.
9. Test smooth scrolling, navigation indicator, custom cursor, dialog, process controls, palette controls and form validation.
10. Run `npm run build` and `npm run lint` after changes.

## Verification Baseline

The latest known validation at the time this context file was created:

- `npm run build` previously completed successfully.
- `npm run lint` completed with 0 errors and a warning previously reported by the unused Galaxy implementation.
- Local development server uses Vite at `http://127.0.0.1:5173/`.

Claude should rerun validation after making new edits rather than assuming the baseline remains valid.
