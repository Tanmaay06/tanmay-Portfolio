import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Briefcase } from 'lucide-react';
import { GitHubIcon } from '../ui/SocialIcons';
import { projects } from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import './Projects.css';

function ProjectCard({ project, onClick }) {
  return (
    <motion.article
      className="project-card card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(project)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      onKeyDown={e => e.key === 'Enter' && onClick(project)}
    >
      {/* Image area */}
      <div className="project-card__image-wrap">
        {project.image && project.image !== `/projects/${project.title.toLowerCase().replace(/\s+/g, '-')}.png` ? (
          <img src={project.image} alt={`${project.title} screenshot`} className="project-card__image" loading="lazy" />
        ) : (
          <div className="project-card__image-placeholder" aria-label="Project screenshot placeholder">
            <span className="project-card__placeholder-initial">{project.title[0]}</span>
          </div>
        )}
        <div className="project-card__overlay">
          <span className="project-card__view-hint">Click to view details</span>
        </div>
        <span className="project-card__status tag">{project.status}</span>
      </div>

      {/* Content */}
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__subtitle">{project.subtitle}</span>
          {project.role && <span className="tag">{project.role}</span>}
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        {/* Tech tags */}
        <div className="project-card__tech">
          {project.technologies.map(tech => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>

        {/* Actions */}
        <div className="project-card__actions" onClick={e => e.stopPropagation()}>
          {project.github !== '#' && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline project-card__btn" id={`project-github-${project.id}`}>
              <GitHubIcon size={15} /> GitHub
            </a>
          )}
          {project.live !== '#' && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary project-card__btn" id={`project-live-${project.id}`}>
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <motion.div
        className="modal-content card"
        initial={{ opacity: 0, scale: 0.9, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 32 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close modal" id={`modal-close-${project.id}`}>
          <X size={20} />
        </button>

        {/* Image */}
        <div className="modal-image-wrap">
          <div className="project-card__image-placeholder modal-placeholder">
            <span className="project-card__placeholder-initial">{project.title[0]}</span>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-header">
            <div>
              <span className="project-card__subtitle">{project.subtitle}</span>
              <h2 className="modal-title">{project.title}</h2>
            </div>
            <span className="tag">{project.status}</span>
          </div>

          <p className="modal-desc">{project.longDescription}</p>

          {/* Features */}
          <div className="modal-section">
            <h3 className="modal-section-title">Key Features</h3>
            <ul className="modal-features">
              {project.features.map((f, i) => (
                <li key={i} className="modal-feature-item">
                  <span className="modal-feature-dot" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech */}
          <div className="modal-section">
            <h3 className="modal-section-title">Technologies Used</h3>
            <div className="project-card__tech">
              {project.technologies.map(tech => <span key={tech} className="tag">{tech}</span>)}
            </div>
          </div>

          {/* Role */}
          {project.role && (
            <div className="modal-section">
              <h3 className="modal-section-title">My Role</h3>
              <p className="modal-role">{project.role}</p>
            </div>
          )}

          {/* Links */}
          <div className="modal-actions">
            {project.github !== '#' && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" id={`modal-github-${project.id}`}>
                <GitHubIcon size={16} /> View on GitHub
              </a>
            )}
            {project.live !== '#' && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary" id={`modal-live-${project.id}`}>
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <FadeInUp>
          <span className="section-label"><Briefcase size={12}/> Featured Projects</span>
          <h2 className="section-title" id="projects-title">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects that demonstrate my full-stack development skills.
          </p>
        </FadeInUp>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} onClick={setSelected} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
