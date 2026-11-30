import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorDot = useRef(null);
  const cursorRing = useRef(null);

  useEffect(() => {
    // Only show on pointer devices
    if (window.matchMedia('(hover: none)').matches) return;

    const dot = cursorDot.current;
    const ring = cursorRing.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animFrame;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      animFrame = requestAnimationFrame(animate);
    };

    const onEnterLink = () => {
      ring.classList.add('cursor-hover');
      dot.classList.add('cursor-hover');
    };
    const onLeaveLink = () => {
      ring.classList.remove('cursor-hover');
      dot.classList.remove('cursor-hover');
    };

    document.addEventListener('mousemove', onMove);
    animFrame = requestAnimationFrame(animate);

    const links = document.querySelectorAll('a, button, [role="button"], input, textarea, [data-cursor-hover]');
    links.forEach(el => {
      el.addEventListener('mouseenter', onEnterLink);
      el.addEventListener('mouseleave', onLeaveLink);
    });

    return () => {
      document.removeEventListener('mousemove', onMove);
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
