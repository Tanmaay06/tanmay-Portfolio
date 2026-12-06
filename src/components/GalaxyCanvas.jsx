import { useEffect, useRef } from 'react';

export default function GalaxyCanvas({ activeIndex, entered, slideCount }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let stopped = false;
    let nodes = [];
    let stars = [];
    const grid = 16;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    stars = Array.from({ length: 250 }, (_, i) => {
      const row = i % grid;
      const col = Math.floor(i / grid);
      return {
        gx: row / (grid - 1) - 0.5,
        gy: col / (grid - 1) - 0.5,
        tx: Math.random() * 1.6 - 0.3,
        ty: Math.random() * 1.4 - 0.2,
        delay: Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        x: 0,
        y: 0,
      };
    });

    const nodePositions = () => {
      const mobile = width < 760;
      return Array.from({ length: slideCount }, (_, i) => {
        if (mobile) {
          return [width * (0.28 + (i % 5) * 0.11), height * (0.2 + (i % 3) * 0.13)];
        }
        const angle = i / Math.max(slideCount - 1, 1) * Math.PI * 1.6 - 0.45;
        const radiusX = Math.min(width * 0.31, 480);
        const radiusY = Math.min(height * 0.34, 280);
        return [width * 0.72 + Math.cos(angle) * radiusX, height * 0.48 + Math.sin(angle) * radiusY];
      });
    };

    const draw = (time = 0) => {
      if (stopped) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#0a0a0a';
      ctx.fillRect(0, 0, width, height);

      const mobile = width < 760;
      const positions = nodePositions();
      const active = positions[activeIndex] || [width * 0.72, height * 0.48];
      const target = mobile ? [width * 0.5, height * 0.22] : [width * 0.74, height * 0.46];
      const cameraX = target[0] - active[0];
      const cameraY = target[1] - active[1];

      nodes = positions.map((position) => ({ x: position[0] + cameraX, y: position[1] + cameraY }));

      stars.forEach((star, i) => {
        if (!entered) {
          star.x = width * 0.5 + star.gx * Math.min(width, height) * 0.24;
          star.y = height * 0.42 + star.gy * Math.min(width, height) * 0.24;
        } else {
          const eased = reduced ? 1 : Math.min(1, Math.max(0, (time / 1000 - star.delay) / 1.3));
          const randomX = star.tx * width;
          const randomY = star.ty * height;
          const parallaxX = cameraX * 0.6;
          const parallaxY = cameraY * 0.6;
          let targetX = star.x * (1 - eased) + (randomX + parallaxX) * eased;
          let targetY = star.y * (1 - eased) + (randomY + parallaxY) * eased;
          if (!reduced) {
            targetX += Math.sin(time * 0.00018 + star.phase) * 7;
            targetY += Math.cos(time * 0.00015 + star.phase) * 7;
          }

          const dx = pointer.x - targetX;
          const dy = pointer.y - targetY;
          const distance = Math.hypot(dx, dy);
          if (distance < 150) {
            const pull = (1 - distance / 150) * 0.34;
            targetX += dx * pull;
            targetY += dy * pull;
          }
          star.x += (targetX - star.x) * 0.08;
          star.y += (targetY - star.y) * 0.08;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, i % 19 === 0 ? 1.45 : 0.75, 0, Math.PI * 2);
        ctx.fillStyle = i % 19 === 0 ? 'rgba(139,139,255,.82)' : 'rgba(244,244,242,.48)';
        ctx.fill();
      });

      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const touched = i === activeIndex || i + 1 === activeIndex;
        ctx.strokeStyle = touched ? 'rgba(139,139,255,.58)' : 'rgba(244,244,242,.11)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      if (pointer.x > 0) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 72);
        glow.addColorStop(0, 'rgba(139,139,255,.10)');
        glow.addColorStop(1, 'rgba(139,139,255,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 72, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const onPointer = (event) => { pointer.x = event.clientX; pointer.y = event.clientY; };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
    const onVisibility = () => {
      stopped = document.hidden;
      if (!document.hidden) { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); }
    };

    resize();
    draw(performance.now());
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [activeIndex, entered, slideCount]);

  return <canvas ref={canvasRef} className="galaxy-canvas" aria-hidden="true" />;
}
