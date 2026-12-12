import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './TechOrbit.css';

const ORBIT_SKILLS = [
  {
    id: 'python',
    name: 'Python',
    ring: 'inner',
    description: 'General-purpose programming language used for backend services, scripting, and application logic.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    ring: 'inner',
    description: 'Core web programming language powering interactive client-side interfaces and application behavior.',
  },
  {
    id: 'git',
    name: 'Git',
    ring: 'inner',
    description: 'Distributed version control system for tracking code changes and collaborating across repositories.',
  },
  {
    id: 'react',
    name: 'React',
    ring: 'outer',
    description: 'Component-based UI library for building responsive, stateful web interfaces.',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    ring: 'outer',
    description: 'Backend-as-a-service platform providing managed Postgres databases, authentication, and APIs.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    ring: 'outer',
    description: 'Cloud platform for building, previewing, and deploying frontend and full-stack web applications.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    ring: 'outer',
    description: 'Relational database management system for structured data modeling and SQL queries.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    ring: 'outer',
    description: 'React framework supporting full-stack routing, server rendering, and production web builds.',
  },
];

const STAGE_SIZE = 508;
const INNER_RADIUS = 96;
const OUTER_RADIUS = 200;
const INNER_START_DEG = -90;
const OUTER_START_DEG = -54;

export default function TechOrbit({ className = '' }) {
  const rootRef = useRef(null);
  const stageWrapRef = useRef(null);

  const [scale, setScale] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [focusedId, setFocusedId] = useState(null);
  const [manualPause, setManualPause] = useState(false);

  const positionedSkills = useMemo(() => {
    const inner = ORBIT_SKILLS.filter((skill) => skill.ring === 'inner');
    const outer = ORBIT_SKILLS.filter((skill) => skill.ring === 'outer');

    const withLayout = (items, radius, startDeg) =>
      items.map((skill, index) => ({
        ...skill,
        radius,
        angle: startDeg + (index / items.length) * 360,
      }));

    return [
      ...withLayout(inner, INNER_RADIUS, INNER_START_DEG),
      ...withLayout(outer, OUTER_RADIUS, OUTER_START_DEG),
    ];
  }, []);

  const selectedSkill = useMemo(
    () => positionedSkills.find((skill) => skill.id === selectedId) ?? null,
    [positionedSkills, selectedId],
  );

  const activeRing = useMemo(() => {
    const activeId = hoveredId ?? focusedId ?? selectedId;
    if (!activeId) return null;
    return positionedSkills.find((skill) => skill.id === activeId)?.ring ?? null;
  }, [hoveredId, focusedId, selectedId, positionedSkills]);

  const isSelectionPaused = selectedId !== null && !manualPause;
  const isPaused = manualPause || selectedId !== null || hoveredId !== null || focusedId !== null;
  const isTogglePaused = manualPause || selectedId !== null;

  useLayoutEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(Math.min(1, width / STAGE_SIZE));
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (selectedId === null && focusedId === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
        setFocusedId(null);
        setManualPause(false);
        if (
          rootRef.current?.contains(document.activeElement) &&
          document.activeElement instanceof HTMLElement
        ) {
          document.activeElement.blur();
        }
      }
    };

    const handlePointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const clickedInteractiveOrbit = target.closest(
        '.tech-orbit__pill, .tech-orbit__center, .tech-orbit__caption',
      );
      if (!clickedInteractiveOrbit) {
        setSelectedId(null);
        setFocusedId(null);
        setManualPause(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [selectedId, focusedId]);

  const handlePillClick = (event, id) => {
    setSelectedId((prev) => {
      if (prev === id) {
        setManualPause(false);
        setFocusedId(null);
        event.currentTarget.blur();
        return null;
      }
      setManualPause(false);
      return id;
    });
  };

  const handleCenterClick = () => {
    if (selectedId !== null && !manualPause) {
      setManualPause(false);
      setSelectedId(null);
      return;
    }
    setManualPause((prev) => !prev);
  };

  const hitSize = Math.ceil(46 / scale);

  return (
    <div
      ref={rootRef}
      className={className ? `tech-orbit ${className}` : 'tech-orbit'}
      aria-label="Interactive technology orbit"
    >
      <div
        ref={stageWrapRef}
        className="tech-orbit__stage-wrap"
        style={{
          '--tech-orbit-scale': scale,
          '--tech-orbit-hit-h': `${hitSize}px`,
        }}
      >
        <div
          className={
            isPaused
              ? 'tech-orbit__stage tech-orbit__stage--paused'
              : 'tech-orbit__stage'
          }
        >
          <div className="tech-orbit__glow" aria-hidden="true" />

          <div
            className={
              activeRing === 'inner'
                ? 'tech-orbit__ring tech-orbit__ring--inner tech-orbit__ring--active'
                : 'tech-orbit__ring tech-orbit__ring--inner'
            }
            aria-hidden="true"
          />

          <div
            className={
              activeRing === 'outer'
                ? 'tech-orbit__ring tech-orbit__ring--outer tech-orbit__ring--active'
                : 'tech-orbit__ring tech-orbit__ring--outer'
            }
            aria-hidden="true"
          />

          <button
            type="button"
            className={
              isTogglePaused
                ? 'tech-orbit__center tech-orbit__center--paused'
                : 'tech-orbit__center'
            }
            aria-pressed={isTogglePaused}
            aria-label={isTogglePaused ? 'Resume tech orbit rotation' : 'Pause tech orbit rotation'}
            onClick={handleCenterClick}
          >
            <span className="tech-orbit__center-circle">TM</span>
          </button>

          {positionedSkills.map((skill) => {
            const isSelected = selectedId === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                className={
                  isSelected
                    ? 'tech-orbit__pill tech-orbit__pill--selected'
                    : 'tech-orbit__pill'
                }
                aria-pressed={isSelected}
                style={{
                  '--tech-orbit-base': `${skill.angle}deg`,
                  '--tech-orbit-radius': `${skill.radius}px`,
                }}
                onClick={(event) => handlePillClick(event, skill.id)}
                onMouseEnter={() => setHoveredId(skill.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === skill.id ? null : prev))}
                onFocus={(event) => {
                  if (event.currentTarget.matches(':focus-visible')) {
                    setFocusedId(skill.id);
                  }
                }}
                onBlur={() => setFocusedId((prev) => (prev === skill.id ? null : prev))}
              >
                <span className="tech-orbit__pill-body">
                  <span className="tech-orbit__dot" aria-hidden="true" />
                  <span className="tech-orbit__label">{skill.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="tech-orbit__caption" aria-live="polite">
        {selectedSkill ? (
          <p className="tech-orbit__caption-text">
            <strong className="tech-orbit__caption-name">{selectedSkill.name}</strong>
            <span className="tech-orbit__caption-sep" aria-hidden="true"> — </span>
            <span className="tech-orbit__caption-desc">{selectedSkill.description}</span>
          </p>
        ) : (
          <p className="tech-orbit__caption-hint">
            {isSelectionPaused || manualPause
              ? 'Orbit paused · Click TM to resume or select a skill'
              : 'Select a skill to inspect · Click TM to pause'}
          </p>
        )}
      </div>
    </div>
  );
}
