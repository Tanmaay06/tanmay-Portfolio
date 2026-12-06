export default function Node({ slide, index, activeIndex, onSelect }) {
  const active = index === activeIndex;
  const angle = index / 10 * Math.PI * 1.6 - 0.45;
  const mobile = typeof window !== 'undefined' && window.innerWidth < 760;
  const style = mobile
    ? { left: `${28 + (index % 5) * 11}%`, top: `${20 + (index % 3) * 13}%` }
    : { left: `calc(72% + ${Math.cos(angle) * 31}vw)`, top: `calc(46% + ${Math.sin(angle) * 34}vh)` };

  return (
    <button
      type="button"
      className={`galaxy-node ${active ? 'is-active' : ''}`}
      style={style}
      onClick={() => onSelect(index)}
      aria-label={`Go to ${slide.label}`}
      aria-current={active ? 'step' : undefined}
    >
      <span className="galaxy-node__ring" aria-hidden="true" />
      <span className="galaxy-node__dot" aria-hidden="true" />
      {(active || !mobile) && <span className="galaxy-node__label">{slide.label}</span>}
    </button>
  );
}
