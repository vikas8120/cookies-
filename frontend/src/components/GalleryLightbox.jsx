import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function GalleryLightbox({ item, onClose }) {
  const [renderedItem, setRenderedItem] = useState(item);
  const [visible, setVisible] = useState(Boolean(item));

  useEffect(() => {
    if (item) {
      setRenderedItem(item);
      requestAnimationFrame(() => setVisible(true));
      return undefined;
    }

    setVisible(false);
    const timer = window.setTimeout(() => setRenderedItem(null), 240);
    return () => window.clearTimeout(timer);
  }, [item]);

  if (!renderedItem) return null;

  return (
    <div
      className={`fixed inset-0 z-[90] flex items-center justify-center bg-chocolate/60 p-4 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        className={`relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl transform-gpu transition-transform duration-300 ease-out ${
          visible ? 'scale-100' : 'scale-[0.96]'
        }`}
      >
        <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-cream/95 p-2 shadow transition-transform hover:scale-105">
          <X size={18} />
        </button>
        <img src={renderedItem.image} alt={renderedItem.title} className="h-[70vh] w-full object-cover" />
        <div className="p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">{renderedItem.category}</p>
          <h3 className="mt-2 text-2xl font-black text-chocolate">{renderedItem.title}</h3>
        </div>
      </div>
    </div>
  );
}
