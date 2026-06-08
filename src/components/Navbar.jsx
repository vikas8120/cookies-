import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import MagneticButton from './MagneticButton';

const links = [
  ['/', 'Home'],
  ['/cookies', 'Cookies'],
  ['/about', 'About'],
  ['/flavors', 'Flavors'],
  ['/gift-boxes', 'Gift Boxes'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
];

export default function Navbar({ onCartOpen }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cart, favorites } = useShop();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((current) => (current === next ? current : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-chocolate/10 transition-colors duration-300 ${
        scrolled ? 'bg-cream/95 shadow-lg shadow-chocolate/5' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-chocolate text-sm font-black text-cream shadow-luxe">
            C
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Kriscel Cookies</p>
            <p className="text-sm font-medium text-chocolate/70">Tasty Cookies</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-chocolate ${isActive ? 'text-chocolate' : 'text-chocolate/60'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onCartOpen}
            className="relative rounded-full border border-chocolate/10 bg-white px-4 py-3 text-chocolate shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
            aria-label="Open cart"
          >
            <ShoppingBag size={18} />
            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-chocolate">
                {cart.length}
              </span>
            )}
          </button>
          <button
            className="rounded-full border border-chocolate/10 bg-white px-4 py-3 text-chocolate shadow-sm transition-transform duration-300 hover:-translate-y-0.5 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="hidden items-center gap-3 lg:flex">
            <div className="rounded-full bg-white px-4 py-3 text-sm text-chocolate/70 shadow-sm">
              <Heart size={14} className="mr-2 inline-block text-gold" />
              {favorites.length} favorites
            </div>
            <MagneticButton onClick={onCartOpen}>View Cart</MagneticButton>
          </div>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-chocolate/10 bg-cream/95 px-4 transition-all duration-300 ease-out lg:hidden ${
          open ? 'max-h-96 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-chocolate/80 transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:bg-cream"
              >
                {label}
              </NavLink>
            ))}
          </div>
      </div>
    </header>
  );
}
