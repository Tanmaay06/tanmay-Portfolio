import { useEffect } from 'react';

export default function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      root.classList.remove('reveal-on');
      document.querySelectorAll('[data-reveal], [data-split]').forEach((element) => {
        element.classList.add('in');
      });
      return undefined;
    }

    root.classList.add('reveal-on');
    const elements = document.querySelectorAll('[data-reveal], [data-split]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -8% 0px',
    });

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-on');
    };
  }, []);
}
