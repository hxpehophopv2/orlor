import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function PageReveal({ children }) {
  const location = useLocation();
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const ctx = gsap.context(() => {
      // We animate common elements that appear on almost every page.
      // This includes the hero section and the lesson sections.
      // We exclude .compare-card because it is nested inside .lesson and animating both causes double-fading/racing.
      gsap.from('.hero, .lesson', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'all'
      });
    }, containerRef);

    return () => ctx.revert();
  }, [location.pathname]);

  return <div ref={containerRef}>{children}</div>;
}
