import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function PageTransition({ children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      return undefined;
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform',
      },
    );

    return () => tween.kill();
  }, []);

  return (
    <div ref={ref} className="page-transition">
      {children}
    </div>
  );
}
