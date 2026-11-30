import { Mail, Code2, Heart } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import { Link } from 'react-scroll';
import { personal, navLinks } from '../../data/config';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <Code2 size={18} />
              <span>{personal.firstName}<span style={{ color: 'var(--primary)' }}>.</span></span>
            </div>
            <p className="footer__tagline">{personal.tagline}</p>
            <div className="footer__social">
              <a href={personal.github}   target="_blank" rel="noopener noreferrer" aria-label="GitHub"   className="footer__social-link"><GitHubIcon   size={18}/></a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer__social-link"><LinkedInIcon size={18}/></a>
              <a href={`mailto:${personal.email}`}                                  aria-label="Email"    className="footer__social-link"><Mail         size={18}/></a>
            </div>
          </div>

          {/* Links */}
          <nav className="footer__nav" aria-label="Footer navigation">
            <p className="footer__nav-title">Navigation</p>
            <ul>
              {navLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} smooth duration={600} offset={-72} className="footer__nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="footer__contact">
            <p className="footer__nav-title">Get In Touch</p>
            <a href={`mailto:${personal.email}`}   className="footer__contact-item"><Mail size={14}/> {personal.email}</a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="footer__contact-item"><LinkedInIcon size={14}/> LinkedIn</a>
            <a href={personal.github}   target="_blank" rel="noopener noreferrer" className="footer__contact-item"><GitHubIcon   size={14}/> GitHub</a>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="divider" style={{ marginBottom: 'var(--space-lg)' }} />
          <p>
            &copy; {year} {personal.name}. Built with <Heart size={12} style={{ display:'inline', color:'var(--danger)', verticalAlign:'middle' }} /> and React.
          </p>
        </div>
      </div>
    </footer>
  );
}
