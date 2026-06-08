import { useEffect, useRef } from 'react';

export default function MagneticButton({ children, className = '', ...props }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return undefined;

    const reset = () => {
      button.style.transform = 'translate3d(0, 0, 0) scale(1)';
    };

    reset();

    return () => {
      reset();
    };
  }, []);

  const handlePointerMove = (event) => {
    const button = buttonRef.current;
    if (!button || event.pointerType !== 'mouse') return;

    const rect = button.getBoundingClientRect();
    const deltaX = (event.clientX - rect.left - rect.width / 2) * 0.08;
    const deltaY = (event.clientY - rect.top - rect.height / 2) * 0.08;
    button.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(1.03)`;
  };

  const handlePointerLeave = () => {
    const button = buttonRef.current;
    if (!button) return;
    button.style.transform = 'translate3d(0, 0, 0) scale(1)';
  };

  return (
    <button
      ref={buttonRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`group relative overflow-hidden rounded-full border border-chocolate/10 bg-chocolate px-6 py-3 text-sm font-semibold text-white shadow-luxe transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transform: 'translate3d(0, 0, 0) scale(1)' }}
      {...props}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-gold/25 via-cream/10 to-vanilla/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </button>
  );
}
