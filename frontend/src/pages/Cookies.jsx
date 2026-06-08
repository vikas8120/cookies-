import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import { cookiesData, cookieCategories } from '../data/cookiesData';

export default function Cookies({ onCartOpen }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');

  const visible = useMemo(() => {
    const filtered = cookiesData.filter((cookie) => {
      const matchesSearch =
        cookie.name.toLowerCase().includes(search.toLowerCase()) ||
        cookie.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || cookie.category === category || cookie.flavor === category;
      return matchesSearch && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [category, search, sort]);

  return (
    <div className="page-fade section-wrap">
      <SectionHeading
        eyebrow="Cookies"
        title="Browse the full cookie collection"
        description="Search, filter, sort, add to cart, and favorite the cookies you want to keep close."
      />
      <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <label className="flex items-center gap-3 rounded-2xl border border-chocolate/10 bg-white px-4 py-3 shadow-sm">
          <Search size={18} className="text-gold" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search cookies..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
          {['featured', 'price-low', 'price-high', 'rating'].map((value) => (
            <button
              key={value}
              onClick={() => setSort(value)}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold capitalize transition ${
                sort === value ? 'border-chocolate bg-chocolate text-white' : 'border-chocolate/10 bg-cream'
              }`}
            >
              {value.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {cookieCategories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              category === item ? 'bg-chocolate text-white' : 'bg-cream text-chocolate/70 shadow-sm'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <p className="text-sm text-chocolate/60">
          Showing <span className="font-semibold text-chocolate">{visible.length}</span> cookies
        </p>
        <button onClick={onCartOpen} className="inline-flex items-center gap-2 rounded-full bg-vanilla px-5 py-3 text-sm font-semibold text-chocolate shadow-sm">
          <SlidersHorizontal size={16} />
          Open cart
        </button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-stagger-group="">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
