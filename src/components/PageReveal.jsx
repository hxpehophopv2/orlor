import React, { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

// `ready` waits for the boot screen. clearProps lists only what the tween sets, so the page's own inline styles survive.
export default function PageReveal({ children, ready = true }) {
  const { pathname } = useLocation();
  const containerRef = useRef(null);

  // Layout effect: the start state is set before paint, so content never flashes in and then hides.
  useLayoutEffect(() => {
    if (!ready || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (pathname === '/') {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.home-title .ch', { yPercent: 110, duration: 0.7, stagger: 0.06, clearProps: 'transform' })
          .from('.course-row', { y: 16, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity' }, '-=0.3');
      } else {
        // .compare-card is skipped: it sits inside .lesson and would fade twice.
        gsap.from('.hero, .lesson', { y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [pathname, ready]);

  return <div ref={containerRef}>{children}</div>;
}
