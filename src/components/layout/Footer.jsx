import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { personal } from '../../data/config';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate }) {
  const year = CURRENT_YEAR;

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          {/* Col 1: Brand Block */}
          <div className="footer-brand">
            <button
              type="button"
              onClick={() => onNavigate('home', 'hero')}
              className="navbar__logo"
              aria-label="Back to top"
            >
              <span className="brand-mark" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M2 2H14V6H10V14H6V6H2V2Z" fill="#050507" />
                </svg>
              </span>
              <span className="navbar__logo-text">{personal.firstName.toUpperCase()}</span>
            </button>
            <p className="footer-bio">{personal.tagline}</p>
            <p className="footer-hours">
              MUMBAI · INDIA &nbsp;·&nbsp; MON–SAT · 09:00–19:00 IST
            </p>
            <div className="footer__social">
              {personal.github && <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer__social-link"><GitHubIcon size={16} /></a>}
              {personal.linkedin && <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer__social-link"><LinkedInIcon size={16} /></a>}
              {personal.email && <a href={`mailto:${personal.email}`} aria-label="Email" className="footer__social-link"><Mail size={16} /></a>}
            </div>
          </div>

          {/* Col 2: Portfolio */}
          <nav className="footer-col" aria-label="Portfolio sections">
            <p className="footer-col-title">PORTFOLIO</p>
            <ul>
              <li><button type="button" onClick={() => onNavigate('home', 'about')} className="footer-link">About Me</button></li>
              <li><button type="button" onClick={() => onNavigate('home', 'skills')} className="footer-link">Tech Stack</button></li>
              <li><button type="button" onClick={() => onNavigate('home', 'experience')} className="footer-link">Experience</button></li>
              <li><button type="button" onClick={() => onNavigate('home', 'achievements')} className="footer-link">Achievements</button></li>
            </ul>
          </nav>

          {/* Col 3: Work */}
          <nav className="footer-col" aria-label="Selected work">
            <p className="footer-col-title">WORK</p>
            <ul>
              <li><button type="button" onClick={() => onNavigate('home', 'projects')} className="footer-link">Selected Projects</button></li>
              <li><button type="button" onClick={() => onNavigate('home', 'projects')} className="footer-link">Caairmate</button></li>
              <li><button type="button" onClick={() => onNavigate('home', 'projects')} className="footer-link">DHANX AI</button></li>
              <li><button type="button" onClick={() => onNavigate('home', 'projects')} className="footer-link">AI Professor</button></li>
            </ul>
          </nav>

          {/* Col 4: Connect */}
          <nav className="footer-col" aria-label="Connect">
            <p className="footer-col-title">CONNECT</p>
            <ul>
              <li><button type="button" onClick={() => onNavigate('contact', 'intake')} className="footer-link footer-link--lime">Start a Project</button></li>
              <li><button type="button" onClick={() => onNavigate('contact', 'channels')} className="footer-link">Contact Channels</button></li>
              {personal.resume && <li><a href={personal.resume} download className="footer-link">Download Resume</a></li>}
              {personal.email && <li><a href={`mailto:${personal.email}`} className="footer-link">{personal.email}</a></li>}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} {personal.name.toUpperCase()} &nbsp;·&nbsp; FULL STACK DEVELOPER &nbsp;·&nbsp; MUMBAI, IN</p>
          <div className="footer-legal">
            <button type="button" onClick={() => onNavigate('home', 'hero')} className="footer-legal-link">INDEX</button>
            <button type="button" onClick={() => onNavigate('contact', 'intake')} className="footer-legal-link">INTAKE</button>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="footer-legal-link">GITHUB</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
