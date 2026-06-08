import { useEffect } from 'react';
import Lenis from 'lenis';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.75,
      easing: (value) => 1 - Math.pow(1 - value, 3),
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.12,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.15,
    });
    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);
    rafId = requestAnimationFrame(raf);
    return () => {
      lenis.off('scroll', handleScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
