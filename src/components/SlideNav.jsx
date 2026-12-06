export default function SlideNav({ index, count, onPrev, onNext }) {
  return (
    <div className="slide-nav" aria-label="Slide controls">
      <span className="slide-nav__counter">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
      <span className="slide-nav__hint">Scroll · ← → keys</span>
      <button type="button" onClick={onPrev} aria-label="Previous slide">↑</button>
      <button type="button" onClick={onNext} aria-label="Next slide">↓</button>
    </div>
  );
}
