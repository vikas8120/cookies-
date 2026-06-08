import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { useShop } from '../context/ShopContext';

const toneClasses = {
  default: 'border-chocolate/10 bg-white text-chocolate',
  success: 'border-gold/40 bg-chocolate text-cream',
};

export default function Toaster() {
  const { toasts } = useShop();
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const nodes = listRef.current?.querySelectorAll('[data-toast]');
    if (!nodes?.length) return undefined;

    gsap.fromTo(
      nodes,
      { y: -8, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out' },
    );
    return undefined;
  }, [toasts]);

  return (
    <div ref={listRef} className="pointer-events-none fixed right-4 top-4 z-[110] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3 sm:right-6 sm:top-6">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          data-toast=""
          className={`translate-y-0 rounded-2xl border px-4 py-3 text-sm shadow-2xl transition-all duration-300 ease-out ${toneClasses[toast.tone] ?? toneClasses.default}`}
          style={{ transform: 'translate3d(0, 0, 0)' }}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
