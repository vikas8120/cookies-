import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { galleryData } from '../data/galleryData';
import GalleryLightbox from '../components/GalleryLightbox';

const filters = ['All', 'Cookies'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  const visible = useMemo(
    () => galleryData.filter((item) => filter === 'All' || item.category === filter),
    [filter],
  );

  return (
    <div className="page-fade section-wrap">
        <SectionHeading
          eyebrow="Gallery"
          title="A cookie-only visual archive"
          description="Use the filters and lightbox to browse real cookie photos."
        />
      <div className="mt-8 flex flex-wrap gap-3">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              filter === item ? 'bg-chocolate text-white' : 'bg-cream text-chocolate/70 shadow-sm'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-8 columns-1 gap-4 md:columns-2 xl:columns-3" data-stagger-group="">
        {visible.map((item) => (
          <button key={item.id} onClick={() => setActive(item)} className="mb-4 w-full overflow-hidden rounded-[1.8rem]" data-stagger-item="">
            <img src={item.image} alt={item.title} className="h-auto w-full rounded-[1.8rem] object-cover transition-transform duration-700 ease-out hover:scale-105" />
          </button>
        ))}
      </div>
      <GalleryLightbox item={active} onClose={() => setActive(null)} />
    </div>
  );
}
