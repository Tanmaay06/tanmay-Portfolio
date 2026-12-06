import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorDot = useRef(null);
  const cursorRing = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const dot = cursorDot.current;
    const ring = cursorRing.current;
    if (!dot || !ring) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let animFrame;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.transform = `translate(${ringX - 19}px, ${ringY - 19}px)`;
      animFrame = requestAnimationFrame(animate);
    };

    const interactiveSelector = 'a, button, select, input, textarea, [role="button"], [data-cursor-hover]';

    const onOver = (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.add('cursor-hover');
        dot.classList.add('cursor-hover');
      }
    };

    const onOut = (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.remove('cursor-hover');
        dot.classList.remove('cursor-hover');
      }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    animFrame = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <>
      <div ref={cursorDot}  className="cursor-dot"  aria-hidden="true" />
      <div ref={cursorRing} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
