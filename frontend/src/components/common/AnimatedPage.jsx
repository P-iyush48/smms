// AnimatedPage.jsx
// A reusable wrapper that fades and slides page content in when it appears.
//
// Why GSAP here? A short, consistent entrance makes page changes feel smooth
// and polished. It is one of the few animations we add on purpose.
//
// Accessibility: users who turn on "reduce motion" in their OS settings
// see the page instantly, with no movement.

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function AnimatedPage({ children, className = '' }) {
  // A ref points to the real HTML element so GSAP can animate it.
  const containerRef = useRef(null);

  // useGSAP runs the animation and automatically cleans it up
  // when the component unmounts. This prevents memory leaks.
  useGSAP(
    () => {
      const userPrefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (userPrefersReducedMotion) return;

      gsap.from(containerRef.current, {
        opacity: 0,
        y: 16,           // Start 16px below the final position
        duration: 0.5,   // Half a second
        ease: 'power2.out',
        clearProps: 'all', // Remove leftover inline styles after the animation
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export default AnimatedPage;