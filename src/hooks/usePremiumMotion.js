import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function usePremiumMotion(scope = 'main', enabled = true, routeKey = '') {
  useLayoutEffect(() => {
    if (!enabled) return undefined;

    const root = document.querySelector(scope);
    if (!root) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    let lenis;
    let onScroll;
    let onRaf;
    let onScrollTop;

    if (prefersReducedMotion) {
      gsap.set(root.querySelectorAll('[data-reveal], [data-stagger-item], [data-hero-reveal]'), {
        opacity: 1,
        y: 0,
        clearProps: 'transform',
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      lenis = new Lenis({
        duration: isMobile ? 0.85 : 1.1,
        easing: (value) => 1 - Math.pow(1 - value, 3),
        smoothWheel: true,
        smoothTouch: true,
        syncTouch: true,
        touchMultiplier: isMobile ? 1.02 : 1.12,
        wheelMultiplier: isMobile ? 0.95 : 1.05,
      });

      onScroll = () => ScrollTrigger.update();
      onRaf = (time) => lenis.raf(time * 1000);

      lenis.on('scroll', onScroll);
      gsap.ticker.add(onRaf);
      gsap.ticker.lagSmoothing(0);

      onScrollTop = () => {
        lenis.scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
        ScrollTrigger.update();
      };

      window.addEventListener('app:scroll-top', onScrollTop);

      const hero = root.querySelector('[data-hero]');
      if (hero) {
        const heroItems = hero.querySelectorAll('[data-hero-reveal]');
        if (heroItems.length) {
          gsap.fromTo(
            heroItems,
            { y: isMobile ? 18 : 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: isMobile ? 0.55 : 0.85,
              stagger: isMobile ? 0.05 : 0.08,
              ease: 'power3.out',
              delay: 0.08,
            },
          );
        }
      }

      gsap.utils.toArray(root.querySelectorAll('[data-stagger-group]')).forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;

        gsap.fromTo(
          items,
          { y: isMobile ? 16 : 26, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: isMobile ? 0.5 : 0.75,
            stagger: isMobile ? 0.035 : 0.075,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      gsap.utils
        .toArray(root.querySelectorAll('[data-reveal]'))
        .filter((element) => !element.closest('[data-stagger-group]') && !element.closest('[data-hero]'))
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: isMobile ? 14 : 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: isMobile ? 0.5 : 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });

      gsap.utils.toArray(root.querySelectorAll('[data-float]')).forEach((element, index) => {
        gsap.to(element, {
          y: isMobile ? -4 : -10 - (index % 3) * 2,
          rotate: index % 2 === 0 ? 1.5 : -1.5,
          duration: 4.5 + (index % 4),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.18,
          overwrite: 'auto',
        });
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      ctx.revert();
      if (onScrollTop) window.removeEventListener('app:scroll-top', onScrollTop);
      if (lenis) {
        if (onScroll) lenis.off('scroll', onScroll);
        if (onRaf) gsap.ticker.remove(onRaf);
        lenis.destroy();
      }
    };
  }, [scope, enabled, routeKey]);
}
