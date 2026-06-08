import { useMemo, useState } from 'react';
import { Check, Gift, Plus, Minus } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import MagneticButton from './MagneticButton';
import { cookiesData } from '../data/cookiesData';

const sizes = [6, 12, 24];

export default function GiftBoxBuilder() {
  const { setSavedBox, pushToast } = useShop();
  const [size, setSize] = useState(12);
  const [selected, setSelected] = useState(['Velvet Chip', 'Vanilla Cloud', 'Pistachio Lace']);
  const [success, setSuccess] = useState(false);

  const selectedProducts = useMemo(
    () => cookiesData.filter((cookie) => selected.includes(cookie.name)),
    [selected],
  );

  const price = size * 2 + selectedProducts.reduce((sum, item) => sum + item.price / 2, 0);

  const toggleFlavor = (name) => {
    setSelected((current) =>
      current.includes(name) ? current.filter((value) => value !== name) : current.length >= 6 ? current : [...current, name],
    );
  };

  const saveBox = () => {
    const box = { size, items: selectedProducts, price: Number(price.toFixed(2)) };
    setSavedBox(box);
    pushToast('Your gift box has been saved locally.', 'success');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2200);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] bg-white p-6 shadow-luxe">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-cream p-3 text-chocolate">
            <Gift />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Build your box</p>
            <h3 className="text-2xl font-black text-chocolate">Curate a gift set</h3>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3" data-stagger-group>
          {sizes.map((option) => (
            <button
              key={option}
              onClick={() => setSize(option)}
              data-stagger-item=""
              className={`rounded-3xl border p-4 text-left transition-transform duration-300 ease-out hover:-translate-y-0.5 ${
                size === option ? 'border-chocolate bg-cream' : 'border-chocolate/10 bg-white'
              }`}
            >
              <p className="text-xs uppercase tracking-[0.35em] text-gold">{option} cookies</p>
              <p className="mt-2 text-lg font-black text-chocolate">${option * 2}</p>
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2" data-stagger-group>
          {cookiesData.map((cookie) => {
            const active = selected.includes(cookie.name);
            return (
              <button
                key={cookie.id}
                onClick={() => toggleFlavor(cookie.name)}
                data-stagger-item=""
                className={`rounded-3xl border p-4 text-left transition-transform duration-300 ease-out hover:-translate-y-0.5 ${
                  active ? 'border-chocolate bg-chocolate text-white' : 'border-chocolate/10 bg-cream'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className={`text-xs uppercase tracking-[0.3em] ${active ? 'text-cream/80' : 'text-gold'}`}>
                      {cookie.flavor}
                    </p>
                    <p className="mt-1 font-bold">{cookie.name}</p>
                  </div>
                  <div className={`rounded-full p-2 ${active ? 'bg-white/15' : 'bg-cream'}`}>
                    {active ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="rounded-[2rem] bg-chocolate p-6 text-cream shadow-2xl"
        data-float=""
      >
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Live preview</p>
        <h3 className="mt-2 text-2xl font-black">Your signature box</h3>
        <div className="mt-6 rounded-[1.8rem] bg-cream p-5 text-chocolate shadow-inner">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Box size</span>
            <span className="font-black">{size}</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {Array.from({ length: Math.min(9, size) }).map((_, index) => (
              <div key={index} className="aspect-square rounded-2xl bg-gradient-to-br from-gold/30 to-vanilla/50 shadow-inner" />
            ))}
          </div>
          <p className="mt-4 text-sm text-chocolate/70">{selected.length} flavors selected</p>
          <p className="mt-2 text-3xl font-black">${price.toFixed(2)}</p>
          <MagneticButton className="mt-5 w-full" onClick={saveBox}>
            Save gift box
          </MagneticButton>
        </div>
        <div className="mt-6 flex items-center gap-3 text-sm text-cream/80">
          <Check size={16} className="text-gold" />
          Saved locally to your browser
        </div>
        {success && (
          <div className="mt-5 rounded-2xl bg-white/10 p-4 text-sm text-cream">
            Your premium gift box has been saved.
          </div>
        )}
      </div>
    </div>
  );
}
