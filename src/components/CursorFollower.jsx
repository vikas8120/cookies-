import { useEffect, useRef } from 'react';

export default function CursorFollower() {
  const dotRef = useRef(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine)').matches;
    if (!pointer) return undefined;

    const dot = dotRef.current;
    if (!dot) return undefined;

    const move = () => {
      rafRef.current = 0;
      dot.style.transform = `translate3d(${targetRef.current.x}px, ${targetRef.current.y}px, 0) translate3d(-50%, -50%, 0)`;
    };

    const onMove = (event) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (!rafRef.current) rafRef.current = requestAnimationFrame(move);
    };

    const onLeave = () => {
      targetRef.current = { x: -100, y: -100 };
      if (!rafRef.current) rafRef.current = requestAnimationFrame(move);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-12 w-12 rounded-full bg-gold/15 blur-2xl md:block" style={{ transform: 'translate3d(-100px, -100px, 0)' }} />;
}
