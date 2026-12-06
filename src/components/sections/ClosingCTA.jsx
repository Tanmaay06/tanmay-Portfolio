import { ArrowRight } from 'lucide-react';
import './ClosingCTA.css';

export default function ClosingCTA({
  eyebrow = 'Booking · Opportunities',
  headline = 'HAVE A PROJECT OR ROLE THAT NEEDS FULL-STACK EXECUTION?',
  description = 'Available for full-time software developer roles, internships, and focused web application builds across React, Python, Flask, and MySQL.',
  primaryLabel = 'Start a Project',
  onPrimaryClick,
  secondaryLabel = 'Download Resume',
  secondaryHref,
  secondaryDownload = true,
  onSecondaryClick,
}) {
  return (
    <section className="closing-cta" aria-label="Call to action">
      <div className="container">
        <div className="closing-cta__inner">
          <span className="closing-cta__eyebrow">
            <span className="closing-cta__dot" />
            {eyebrow}
          </span>

          <h2 className="closing-cta__headline">{headline}</h2>
          <p className="closing-cta__desc">{description}</p>

          <div className="closing-cta__actions">
            <button
              type="button"
              className="btn btn-dark"
              onClick={onPrimaryClick}
            >
              {primaryLabel}
              <ArrowRight size={15} />
            </button>

            {onSecondaryClick ? (
              <button
                type="button"
                className="btn btn-ghost-on-tile"
                onClick={onSecondaryClick}
              >
                {secondaryLabel}
              </button>
            ) : secondaryHref ? (
              <a
                href={secondaryHref}
                download={secondaryDownload || undefined}
                className="btn btn-ghost-on-tile"
              >
                {secondaryLabel}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
