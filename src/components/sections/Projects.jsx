import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X, ArrowRight } from 'lucide-react';
import { GitHubIcon } from '../ui/SocialIcons';
import { projects } from '../../data/config';
import { FadeInUp } from '../animations/Animated';
import './Projects.css';

function WorkCard({ project, onClick }) {
  const [imgError, setImgError] = useState(false);
  const hasCustomImage =
    Boolean(project.image) &&
    !project.image.startsWith('/projects/') &&
    !imgError;

  return (
    <motion.article
      className={`work-item work-item--${project.gridSize || 'md'}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(project)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick(project)}
    >
      {/* Visual Frame */}
      <div className="work-item__media">
        <span className="work-item__pill">{project.category}</span>

        {hasCustomImage ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="work-item__img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="work-item__canvas">
            <span className="work-item__monogram">{project.code}</span>
            <div className="work-item__canvas-meta">
              <span>{project.subtitle}</span>
              <span>{project.status}</span>
            </div>
          </div>
        )}

        <span className="work-item__arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={2.2} />
        </span>
      </div>

      {/* Editorial Footer */}
      <div className="work-item__body">
        <div className="work-item__head">
          <div>
            <h3 className="work-item__title">{project.title}</h3>
            <p className="work-item__subtitle">
              {project.role} · {project.subtitle}
            </p>
          </div>
          <span className="work-item__num">{project.code}</span>
        </div>

        <p className="work-item__desc">{project.description}</p>

        <div className="work-item__footer">
          <div className="work-item__tech">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="work-item__actions" onClick={(e) => e.stopPropagation()}>
            {project.github !== '#' && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost work-item__btn"
                id={`project-github-${project.id}`}
              >
                <GitHubIcon size={14} /> GitHub
              </a>
            )}
            {project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary work-item__btn"
                id={`project-live-${project.id}`}
              >
                <ExternalLink size={14} /> Live
              </a>
            )}
          </div>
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
        className="modal-content"
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
          id={`modal-close-${project.id}`}
        >
          <X size={18} />
        </button>

        <div className="modal-hero">
          <span className="tag tag--lime">{project.category}</span>
          <span className="modal-hero__num">{project.code}</span>
        </div>

        <div className="modal-body">
          <div className="modal-header">
            <div>
              <p className="modal-subtitle">{project.subtitle}</p>
              <h2 className="modal-title">{project.title}</h2>
            </div>
            <span className="tag">{project.status}</span>
          </div>

          <p className="modal-desc">{project.longDescription}</p>

          <div className="modal-section">
            <h3 className="modal-section-title">KEY FEATURES</h3>
            <ul className="modal-features">
              {project.features.map((f, i) => (
                <li key={i} className="modal-feature-item">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">TECH STACK</h3>
            <div className="work-item__tech">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.role && (
            <div className="modal-section">
              <h3 className="modal-section-title">ROLE &amp; OWNERSHIP</h3>
              <p className="modal-role">{project.role}</p>
            </div>
          )}

          <div className="modal-actions">
            {project.github !== '#' ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                id={`modal-github-${project.id}`}
              >
                <GitHubIcon size={15} /> View on GitHub
              </a>
            ) : (
              <span className="modal-placeholder-note">
                GitHub repository URL can be configured in src/data/config.js
              </span>
            )}
            {project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                id={`modal-live-${project.id}`}
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ onNavigate }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <FadeInUp>
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Selected work · Featured
              </span>
              <h2 className="section-title" id="projects-title">
                FOUR SYSTEMS BUILT END TO END.
              </h2>
            </div>
            <p className="section-subtitle">
              Click any project card to inspect architecture details, role ownership, and feature breakdowns.
            </p>
          </div>
        </FadeInUp>

        <div className="work-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className={`work-grid__cell work-grid__cell--${project.gridSize || 'md'}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <WorkCard project={project} onClick={setSelected} />
            </motion.div>
          ))}
        </div>

        <div className="projects__more">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onNavigate && onNavigate('contact', 'intake')}
          >
            HAVE A SIMILAR BUILD IN MIND? START AN INTAKE <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
