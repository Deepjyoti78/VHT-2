'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function ArchitecturalMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal], [data-elevation-reveal]')
    );

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const revealIfVisible = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        el.setAttribute('data-revealed', 'true');
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px 40px 0px',
      }
    );

    targets.forEach((el) => {
      el.classList.add('arch-reveal-item');
      if (!revealIfVisible(el)) {
        observer.observe(el);
      }
    });

    const onScrollCheck = () => {
      targets.forEach((el) => {
        if (el.getAttribute('data-revealed') !== 'true' && revealIfVisible(el)) {
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener('scroll', onScrollCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
    };
  }, [pathname]);

  return null;
}
