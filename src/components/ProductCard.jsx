import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleFavorite, favorites } = useShop();
  const active = favorites.some((item) => item.id === product.id);

  return (
    <article
      data-stagger-item=""
      className="group overflow-hidden rounded-[2rem] border border-white/70 bg-cream/95 shadow-luxe transition-transform duration-500 ease-out will-change-transform hover:-translate-y-1 hover:shadow-[0_32px_80px_rgba(59,31,22,0.14)]"
      style={{ transform: 'translate3d(0, 0, 0)' }}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          loading="lazy"
        />
        <button
          onClick={() => toggleFavorite(product)}
          className="absolute right-4 top-4 rounded-full border border-white/70 bg-cream/95 p-3 text-chocolate shadow-lg transition-transform duration-300 hover:scale-105"
        >
          <Heart size={16} className={active ? 'fill-gold text-gold' : ''} />
        </button>
        <span className="absolute left-4 top-4 rounded-full bg-chocolate px-3 py-1 text-xs font-semibold text-cream">
          {product.badge}
        </span>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">{product.flavor}</p>
            <h3 className="mt-1 text-xl font-black text-chocolate">{product.name}</h3>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-sm font-semibold text-chocolate">
            <Star size={14} className="fill-gold text-gold" /> {product.rating}
          </div>
        </div>
        <p className="text-sm leading-7 text-chocolate/70">{product.description}</p>
        <div className="flex items-center justify-between gap-4">
          <p className="text-2xl font-black text-chocolate">${product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-2 rounded-full bg-chocolate px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01]"
          >
            <ShoppingBag size={16} /> Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
