'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Observes `.reveal-on-scroll` elements on every route change and adds
 * `.reveal-visible` when they enter the viewport.
 */
export function ScrollRevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('reveal-visible');
      } else {
        revealObserver.observe(el);
      }
    });

    return () => revealObserver.disconnect();
  }, [pathname]);

  return null;
}
